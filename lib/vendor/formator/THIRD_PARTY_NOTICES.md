# 第三方库、规则与许可

下表列出文档转换与公式排版涉及的第三方组件。各组件适用的许可和署名见[许可文件说明](./licenses/README.md)。

| 组件                           | 固定版本 / 来源                                            | 用途                                        | 许可                                                                            |
| ------------------------------ | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| Vue                            | 3.5.22                                                     | 页面状态与组件                              | MIT                                                                             |
| MathJax                        | 4.1.3（浏览器运行时，随 vendor 分发）                       | LaTeX / MathML 排版、独立 SVG、自动折行、TeX → MathML | Apache-2.0                                                              |
| MathJax 字体扩展               | mathjax-newcm-font 4.1.3、mathjax-mhchem-font-extension 4.1.3 | 长尾字形与 mhchem 字形的动态分块            | Apache-2.0                                                                      |
| MathLive                       | 0.111.1                                                    | 可编辑公式、设置和粘贴 LaTeX                | MIT                                                                             |
| fflate                         | 0.8.2                                                      | ZIP 压缩与解压    | MIT                                                                             |
| TEI Stylesheets                | 34da0f4c8f7d956fca3449dc7347181d034d0416                   | OMML ↔ MathML                              | 上游 CC BY-SA 3.0 / BSD-2-Clause 双重许可；本项目按 BSD-2-Clause 路线保留声明   |
| transpect mml2tex              | 0774daa0329bb14a648c0c2e8d7930712b74ed09                   | MathML → LaTeX                              | BSD-2-Clause                                                                    |
| transpect xslt-util            | [5d78dff](./sef/profile.json) | mml2tex 依赖                                | BSD-2-Clause                                                                    |
| SaxonJS 浏览器运行时 | 2.7.0                                                      | 执行 SEF/XSLT                               | **Saxonica 专有许可，非开源**；原始未修改运行时随应用分发，保留其许可与免责声明 |

MathJax 的 mhchem、physics 和 mathtools 扩展与运行时使用同一版本。字体资源位于 `vendor/mathjax/fonts/`，语音引擎资源位于 `vendor/mathjax/sre/`。TEI 和 transpect 转换规则的来源和版本见 [SEF 资源清单](./sef/profile.json)。

## 项目来源

- https://github.com/vuejs/core
- https://github.com/mathjax/MathJax-src
- https://github.com/arnog/mathlive
- https://github.com/101arrowz/fflate
- https://github.com/TEIC/Stylesheets/tree/34da0f4c8f7d956fca3449dc7347181d034d0416
- https://github.com/transpect/mml2tex/tree/0774daa0329bb14a648c0c2e8d7930712b74ed09
- https://github.com/transpect/xslt-util/tree/5d78dff50bf197e7973c5dcf92b921e08c4ae6cc
- https://www.saxonica.com/saxon-js/
