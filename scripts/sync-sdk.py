#!/usr/bin/env python3
"""Sync an external.zip SDK build into this repository, then run npm pack separately."""

import argparse
import fnmatch
from io import BytesIO
import json
from pathlib import Path, PurePosixPath
import shutil
import stat
import tempfile
from xml.dom import minidom
import zipfile


ROOT = Path(__file__).resolve().parents[1]
PRESERVED = {
    "package.json",
    "bundler.js",
    "bundler.d.ts",
    "integrations",
    "README.md",
    "licenseDefault.js",
    "legal.txt",
    "THIRD_PARTY_NOTICES",
}
VENDOR_DOCS = (
    "vendor/formator/THIRD_PARTY_NOTICES.md",
    "vendor/formator/licenses/README.md",
)


def relative_path(value):
    path = PurePosixPath(value)
    if path.is_absolute() or ".." in path.parts or "\\" in value:
        raise ValueError(f"Unsafe path: {value}")
    return path


def remove_generated(path):
    if path.is_symlink() or path.is_file():
        path.unlink()
    elif path.is_dir():
        shutil.rmtree(path)


def clean_template_metadata(path):
    # Keep the original namespace prefixes used by Office compatibility markup.
    fields = {
        "docProps/core.xml": ("creator", "lastModifiedBy"),
        "xl/workbook.xml": ("absPath",),
    }
    output = BytesIO()
    with zipfile.ZipFile(path) as source, zipfile.ZipFile(output, "w") as target:
        for entry in source.infolist():
            data = source.read(entry)
            if entry.filename in fields:
                with minidom.parseString(data) as xml:
                    for field in fields[entry.filename]:
                        for node in xml.getElementsByTagNameNS("*", field):
                            parent = node.parentNode
                            parent.removeChild(node)
                            # Remove empty Excel compatibility wrappers around absPath.
                            while parent.localName in {"Choice", "AlternateContent"}:
                                if parent.getElementsByTagName("*"):
                                    break
                                node, parent = parent, parent.parentNode
                                parent.removeChild(node)
                    data = xml.toxml(encoding="UTF-8", standalone=True)
            target.writestr(entry, data)
    path.write_bytes(output.getvalue())


def sync_sdk(archive_path, *, runtime_only=False):
    lib = ROOT / "lib"
    extra_dirs = () if runtime_only else ("docs", "examples", "shared")
    vendor_docs = VENDOR_DOCS if runtime_only else ()
    package = json.loads((lib / "package.json").read_text())
    previous = json.loads((lib / "manifest.json").read_text())
    managed_paths = []
    for value in previous["runtimeFiles"] + previous["runtimeDirectories"]:
        path = relative_path(value)
        if len(path.parts) != 1:
            raise ValueError(f"Expected a top-level Runtime path: {value}")
        managed_paths.append(path.name)

    with tempfile.TemporaryDirectory(prefix="fylar-sdk-sync-") as temporary:
        with zipfile.ZipFile(archive_path) as archive:
            for entry in archive.infolist():
                path = relative_path(entry.filename)
                if not path.parts or path.parts[0] != "external":
                    raise ValueError(f"Expected external/ archive root: {entry.filename}")
                if stat.S_ISLNK(entry.external_attr >> 16):
                    raise ValueError(f"Archive symlinks are not supported: {entry.filename}")
                if not runtime_only or path.is_relative_to("external/lib"):
                    archive.extract(entry, temporary)

        source = Path(temporary) / "external"
        incoming = source / "lib"
        for name in ["UI.js", "UI.runtime.js", "UI.d.ts", "style.css", "manifest.json"]:
            if not (incoming / name).is_file():
                raise ValueError(f"Missing external/lib/{name}")
        for name in extra_dirs:
            if not (source / name).is_dir():
                raise ValueError(f"Missing external/{name}/")

        manifest = json.loads((incoming / "manifest.json").read_text())
        paths = list(manifest["entries"].values()) + list(manifest["internalChunks"].values())
        for value in manifest["runtime"].values():
            paths.extend(value if isinstance(value, list) else [value])
        for value in paths:
            if not (incoming / relative_path(value)).exists():
                raise ValueError(f"Missing Runtime resource: {value}")

        (incoming / "vendor/formator/readme.md").unlink(missing_ok=True)
        for sample in (incoming / "locale-assets/deploy/sample").rglob("blank.*"):
            if sample.suffix in {".docx", ".xlsx", ".pptx"}:
                clean_template_metadata(sample)

        destinations = [lib / name for name in managed_paths + ["package.json"]]
        destinations.extend(lib / name for name in vendor_docs)
        if not runtime_only:
            (source / "examples/full-evaluation/README.md").unlink(missing_ok=True)
            destinations.append(ROOT / "examples/full-evaluation/assets")
        for name in ("lib", *extra_dirs):
            for path in (source / name).rglob("*"):
                if name == "lib" and path.relative_to(incoming).parts[0] in PRESERVED:
                    continue
                destinations.append(ROOT / path.relative_to(source))
        for destination in destinations:
            for path in [destination, *destination.parents]:
                if path == ROOT:
                    break
                if path.is_symlink():
                    raise ValueError(f"Refusing to modify a symlink destination: {path}")

        # vendor/ is replaced as a unit. Keep the reviewed docs alongside new assets.
        for name in vendor_docs:
            if (lib / name).is_file():
                (incoming / name).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(lib / name, incoming / name)

        runtime_files = sorted(
            f"./{path.name}"
            for path in incoming.iterdir()
            if path.is_file() and path.suffix != ".ts"
            and (path.name not in PRESERVED or path.name == "licenseDefault.js")
        )
        runtime_directories = sorted(
            f"./{path.name}"
            for path in incoming.iterdir()
            if path.is_dir() and path.name not in PRESERVED
        )
        manifest.update(
            name=package["name"], version=package["version"],
            runtimeFiles=runtime_files, runtimeDirectories=runtime_directories,
        )
        manifest["runtime"]["wasmFiles"] = sorted(
            f"./{path.relative_to(incoming).as_posix()}" for path in incoming.rglob("*.wasm")
        )
        for name in runtime_files + [f"{name}/" for name in runtime_directories]:
            name = name.removeprefix("./")
            if not any(fnmatch.fnmatchcase(name, pattern) for pattern in package["files"]):
                package["files"].append(name)

        current_names = {path.name for path in incoming.iterdir()}
        for name in managed_paths:
            if name not in current_names and name not in PRESERVED:
                remove_generated(lib / name)
        for path in incoming.iterdir():
            if path.name in PRESERVED or path.name == "manifest.json":
                continue
            destination = lib / path.name
            if path.is_dir():
                remove_generated(destination)
                shutil.copytree(path, destination)
            else:
                shutil.copy2(path, destination)

        if not runtime_only:
            remove_generated(ROOT / "examples/full-evaluation/assets")
        for name in extra_dirs:
            shutil.copytree(source / name, ROOT / name, dirs_exist_ok=True)
        (lib / "package.json").write_text(json.dumps(package, indent=2) + "\n")
        (lib / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")

    print(f"Synced {archive_path} into {lib if runtime_only else ROOT}")
    print(f"Package: {package['name']}@{package['version']}")
    print(f"Runtime: {len(runtime_files)} files, {len(runtime_directories)} directories")
    print(f"Rebuild the local package with: cd {lib} && npm pack")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path, help="Path to the new external.zip")
    parser.add_argument(
        "--runtime-only", action="store_true",
        help="Update lib/ only, keeping local vendor docs and skipping docs/, examples/ and shared/.",
    )
    arguments = parser.parse_args()
    try:
        sync_sdk(arguments.archive, runtime_only=arguments.runtime_only)
    except (OSError, ValueError, KeyError, zipfile.BadZipFile) as error:
        parser.exit(1, f"Sync failed: {error}\n")
