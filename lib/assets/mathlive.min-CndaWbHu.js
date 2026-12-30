var Gp = Object.defineProperty, Zp = Object.defineProperties, Yp = Object.getOwnPropertyDescriptors, Un = Object.getOwnPropertySymbols, $0 = Object.prototype.hasOwnProperty, O0 = Object.prototype.propertyIsEnumerable, qs = (e, t, i) => t in e ? Gp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: i }) : e[t] = i, f = (e, t) => {
  for (var i in t || (t = {})) $0.call(t, i) && qs(e, i, t[i]);
  if (Un) for (var i of Un(t)) O0.call(t, i) && qs(e, i, t[i]);
  return e;
}, y = (e, t) => Zp(e, Yp(t)), Vs = (e) => typeof e == "symbol" ? e : e + "", Xn = (e, t) => {
  var i = {};
  for (var r in e) $0.call(e, r) && t.indexOf(r) < 0 && (i[r] = e[r]);
  if (e != null && Un) for (var r of Un(e)) t.indexOf(r) < 0 && O0.call(e, r) && (i[r] = e[r]);
  return i;
};
function Je() {
  return "window" in globalThis && "document" in globalThis;
}
function P0() {
  return "matchMedia" in window ? window.matchMedia("(pointer: coarse)").matches : "ontouchstart" in window || navigator.maxTouchPoints > 0;
}
function Qp() {
  try {
    return window.self !== window.top;
  } catch {
    return !0;
  }
}
function fs() {
  return typeof navigator.vibrate == "function";
}
function Mr() {
  var e, t;
  if (!Je()) return "other";
  let i = (t = (e = navigator.userAgentData) == null ? void 0 : e.platform) != null ? t : navigator.platform;
  return /^mac/i.test(i) ? navigator.maxTouchPoints === 5 ? "ios" : "macos" : /^win/i.test(i) ? "windows" : /android/i.test(navigator.userAgent) ? "android" : /iphone|ipod|ipad/i.test(navigator.userAgent) ? "ios" : /\bcros\b/i.test(navigator.userAgent) ? "chromeos" : "other";
}
function em() {
  if (!Je()) return !0;
  if (/firefox/i.test(navigator.userAgent)) {
    let e = navigator.userAgent.match(/firefox\/(\d+)/i);
    return e ? parseInt(e[1]) >= 78 : !1;
  }
  if (/trident/i.test(navigator.userAgent)) return !1;
  if (/edge/i.test(navigator.userAgent)) {
    let e = navigator.userAgent.match(/edg\/(\d+)/i);
    return e ? parseInt(e[1]) >= 79 : !1;
  }
  return !0;
}
function js() {
  return HTMLElement.prototype.hasOwnProperty("popover");
}
var tm = { id: "dvorak", locale: "en", displayName: "Dvorak", virtualLayout: "dvorak", platform: "", score: 0, mapping: { KeyA: ["a", "A", "å", "Å"], KeyB: ["x", "X", "≈", "˛"], KeyC: ["j", "J", "∆", "Ô"], KeyD: ["e", "E", "´", "´"], KeyE: [".", ">", "≥", "˘"], KeyF: ["u", "U", "¨", "¨"], KeyG: ["i", "I", "ˆ", "ˆ"], KeyH: ["d", "D", "∂", "Î"], KeyI: ["c", "C", "ç", "Ç"], KeyJ: ["h", "H", "˙", "Ó"], KeyK: ["t", "T", "†", "ˇ"], KeyL: ["n", "N", "˜", "˜"], KeyM: ["m", "M", "µ", "Â"], KeyN: ["b", "B", "∫", "ı"], KeyO: ["r", "R", "®", "‰"], KeyP: ["l", "L", "¬", "Ò"], KeyQ: ["'", '"', "æ", "Æ"], KeyR: ["p", "P", "π", "∏"], KeyS: ["o", "O", "ø", "Ø"], KeyT: ["y", "Y", "¥", "Á"], KeyU: ["g", "G", "©", "˝"], KeyV: ["k", "K", "˚", ""], KeyW: [",", "<", "≤", "¯"], KeyX: ["q", "Q", "œ", "Œ"], KeyY: ["f", "F", "ƒ", "Ï"], KeyZ: [";", ":", "…", "Ú"], Digit1: ["1", "!", "¡", "⁄"], Digit2: ["2", "@", "™", "€"], Digit3: ["3", "#", "£", "‹"], Digit4: ["4", "$", "¢", "›"], Digit5: ["5", "%", "∞", "ﬁ"], Digit6: ["6", "^", "§", "ﬂ"], Digit7: ["7", "&", "¶", "‡"], Digit8: ["8", "*", "•", "°"], Digit9: ["9", "(", "ª", "·"], Digit0: ["0", ")", "º", "‚"], Space: [" ", " ", " ", " "], Minus: ["[", "{", "“", "”"], Equal: ["]", "}", "‘", "’"], BracketLeft: ["/", "?", "÷", "¿"], BracketRight: ["=", "+", "≠", "±"], Backslash: ["\\", "|", "«", "»"], Semicolon: ["s", "S", "ß", "Í"], Quote: ["-", "_", "–", "—"], Backquote: ["`", "~", "`", "`"], Comma: ["w", "W", "∑", "„"], Period: ["v", "V", "√", "◊"], Slash: ["z", "Z", "Ω", "¸"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], Numpad1: ["1", "1", "1", "1"], Numpad2: ["2", "2", "2", "2"], Numpad3: ["3", "3", "3", "3"], Numpad4: ["4", "4", "4", "4"], Numpad5: ["5", "5", "5", "5"], Numpad6: ["6", "6", "6", "6"], Numpad7: ["7", "7", "7", "7"], Numpad8: ["8", "8", "8", "8"], Numpad9: ["9", "9", "9", "9"], Numpad0: ["0", "0", "0", "0"], NumpadDecimal: [".", ".", ".", "."], IntlBackslash: ["§", "±", "§", "±"], NumpadEqual: ["=", "=", "=", "="], AudioVolumeUp: ["", "=", "", "="] } }, zl = { id: "apple.en-intl", displayName: "English (international)", virtualLayout: "qwerty", platform: "apple", locale: "en", score: 0, mapping: { KeyA: ["a", "A", "å", "Å"], KeyB: ["b", "B", "∫", "ı"], KeyC: ["c", "C", "ç", "Ç"], KeyD: ["d", "D", "∂", "Î"], KeyE: ["e", "E", "´", "´"], KeyF: ["f", "F", "ƒ", "Ï"], KeyG: ["g", "G", "©", "˝"], KeyH: ["h", "H", "˙", "Ó"], KeyI: ["i", "I", "ˆ", "ˆ"], KeyJ: ["j", "J", "∆", "Ô"], KeyK: ["k", "K", "˚", ""], KeyL: ["l", "L", "¬", "Ò"], KeyM: ["m", "M", "µ", "Â"], KeyN: ["n", "N", "˜", "˜"], KeyO: ["o", "O", "ø", "Ø"], KeyP: ["p", "P", "π", "∏"], KeyQ: ["q", "Q", "œ", "Œ"], KeyR: ["r", "R", "®", "‰"], KeyS: ["s", "S", "ß", "Í"], KeyT: ["t", "T", "†", "ˇ"], KeyU: ["u", "U", "¨", "¨"], KeyV: ["v", "V", "√", "◊"], KeyW: ["w", "W", "∑", "„"], KeyX: ["x", "X", "≈", "˛"], KeyY: ["y", "Y", "¥", "Á"], KeyZ: ["z", "Z", "Ω", "¸"], Digit1: ["1", "!", "¡", "⁄"], Digit2: ["2", "@", "™", "€"], Digit3: ["3", "#", "£", "‹"], Digit4: ["4", "$", "¢", "›"], Digit5: ["5", "%", "∞", "ﬁ"], Digit6: ["6", "^", "§", "ﬂ"], Digit7: ["7", "&", "¶", "‡"], Digit8: ["8", "*", "•", "°"], Digit9: ["9", "(", "ª", "·"], Digit0: ["0", ")", "º", "‚"], Space: [" ", " ", " ", " "], Minus: ["-", "_", "–", "—"], Equal: ["=", "+", "≠", "±"], BracketLeft: ["[", "{", "“", "”"], BracketRight: ["]", "}", "‘", "’"], Backslash: ["\\", "|", "«", "»"], Semicolon: [";", ":", "…", "Ú"], Quote: ["'", '"', "æ", "Æ"], Backquote: ["`", "˜", "`", "`"], Comma: [",", "<", "≤", "¯"], Period: [".", ">", "≥", "˘"], Slash: ["/", "?", "÷", "¿"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], Numpad1: ["1", "1", "1", "1"], Numpad2: ["2", "2", "2", "2"], Numpad3: ["3", "3", "3", "3"], Numpad4: ["4", "4", "4", "4"], Numpad5: ["5", "5", "5", "5"], Numpad6: ["6", "6", "6", "6"], Numpad7: ["7", "7", "7", "7"], Numpad8: ["8", "8", "8", "8"], Numpad9: ["9", "9", "9", "9"], Numpad0: ["0", "0", "0", "0"], NumpadDecimal: [".", ".", ".", "."], IntlBackslash: ["§", "±", "§", "±"], NumpadEqual: ["=", "=", "=", "="], AudioVolumeUp: ["", "=", "", "="] } }, I0 = { id: "windows.en-intl", displayName: "English (international)", platform: "windows", virtualLayout: "qwerty", locale: "en", score: 0, mapping: { KeyA: ["a", "A", "á", "Á"], KeyB: ["b", "B", "", ""], KeyC: ["c", "C", "©", "¢"], KeyD: ["d", "D", "ð", "Ð"], KeyE: ["e", "E", "é", "É"], KeyF: ["f", "F", "", ""], KeyG: ["g", "G", "", ""], KeyH: ["h", "H", "", ""], KeyI: ["i", "I", "í", "Í"], KeyJ: ["j", "J", "", ""], KeyK: ["k", "K", "", ""], KeyL: ["l", "L", "ø", "Ø"], KeyM: ["m", "M", "µ", ""], KeyN: ["n", "N", "ñ", "Ñ"], KeyO: ["o", "O", "ó", "Ó"], KeyP: ["p", "P", "ö", "Ö"], KeyQ: ["q", "Q", "ä", "Ä"], KeyR: ["r", "R", "®", ""], KeyS: ["s", "S", "ß", "§"], KeyT: ["t", "T", "þ", "Þ"], KeyU: ["u", "U", "ú", "Ú"], KeyV: ["v", "V", "", ""], KeyW: ["w", "W", "å", "Å"], KeyX: ["x", "X", "", ""], KeyY: ["y", "Y", "ü", "Ü"], KeyZ: ["z", "Z", "æ", "Æ"], Digit1: ["1", "!", "¡", "¹"], Digit2: ["2", "@", "²", ""], Digit3: ["3", "#", "³", ""], Digit4: ["4", "$", "¤", "£"], Digit5: ["5", "%", "€", ""], Digit6: ["6", "^", "¼", ""], Digit7: ["7", "&", "½", ""], Digit8: ["8", "*", "¾", ""], Digit9: ["9", "(", "‘", ""], Digit0: ["0", ")", "’", ""], Space: [" ", " ", "", ""], Minus: ["-", "_", "¥", ""], Equal: ["=", "+", "×", "÷"], BracketLeft: ["[", "{", "«", ""], BracketRight: ["]", "}", "»", ""], Backslash: ["\\", "|", "¬", "¦"], Semicolon: [";", ":", "¶", "°"], Quote: ["'", '"', "´", "¨"], Backquote: ["`", "~", "", ""], Comma: [",", "<", "ç", "Ç"], Period: [".", ">", "", ""], Slash: ["/", "?", "¿", ""], NumpadDivide: ["/", "/", "", ""], NumpadMultiply: ["*", "*", "", ""], NumpadSubtract: ["-", "-", "", ""], NumpadAdd: ["+", "+", "", ""], IntlBackslash: ["\\", "|", "", ""] } }, N0 = { id: "linux.en", displayName: "English", platform: "linux", virtualLayout: "qwerty", locale: "en", score: 0, mapping: { KeyA: ["a", "A", "a", "A"], KeyB: ["b", "B", "b", "B"], KeyC: ["c", "C", "c", "C"], KeyD: ["d", "D", "d", "D"], KeyE: ["e", "E", "e", "E"], KeyF: ["f", "F", "f", "F"], KeyG: ["g", "G", "g", "G"], KeyH: ["h", "H", "h", "H"], KeyI: ["i", "I", "i", "I"], KeyJ: ["j", "J", "j", "J"], KeyK: ["k", "K", "k", "K"], KeyL: ["l", "L", "l", "L"], KeyM: ["m", "M", "m", "M"], KeyN: ["n", "N", "n", "N"], KeyO: ["o", "O", "o", "O"], KeyP: ["p", "P", "p", "P"], KeyQ: ["q", "Q", "q", "Q"], KeyR: ["r", "R", "r", "R"], KeyS: ["s", "S", "s", "S"], KeyT: ["t", "T", "t", "T"], KeyU: ["u", "U", "u", "U"], KeyV: ["v", "V", "v", "V"], KeyW: ["w", "W", "w", "W"], KeyX: ["x", "X", "x", "X"], KeyY: ["y", "Y", "y", "Y"], KeyZ: ["z", "Z", "z", "Z"], Digit1: ["1", "!", "1", "!"], Digit2: ["2", "@", "2", "@"], Digit3: ["3", "#", "3", "#"], Digit4: ["4", "$", "4", "$"], Digit5: ["5", "%", "5", "%"], Digit6: ["6", "^", "6", "^"], Digit7: ["7", "&", "7", "&"], Digit8: ["8", "*", "8", "*"], Digit9: ["9", "(", "9", "("], Digit0: ["0", ")", "0", ")"], Space: [" ", " ", " ", " "], Minus: ["-", "_", "-", "_"], Equal: ["=", "+", "=", "+"], BracketLeft: ["[", "{", "[", "{"], BracketRight: ["]", "}", "]", "}"], Backslash: ["\\", "|", "\\", "|"], Semicolon: [";", ":", ";", ":"], Quote: ["'", '"', "'", '"'], Backquote: ["`", "~", "`", "~"], Comma: [",", "<", ",", "<"], Period: [".", ">", ".", ">"], Slash: ["/", "?", "/", "?"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], Numpad1: ["1", "1", "1", "1"], Numpad2: ["2", "2", "2", "2"], Numpad3: ["3", "3", "3", "3"], Numpad4: ["4", "4", "4", "4"], Numpad5: ["5", "5", "5", "5"], Numpad6: ["6", "6", "6", "6"], Numpad7: ["7", "7", "7", "7"], Numpad8: ["8", "8", "8", "8"], Numpad9: ["9", "9", "9", "9"], Numpad0: ["0", "0", "0", "0"], NumpadDecimal: ["", ".", "", "."], IntlBackslash: ["<", ">", "|", "¦"], NumpadEqual: ["=", "=", "=", "="], NumpadComma: [".", ".", ".", "."], NumpadParenLeft: ["(", "(", "(", "("], NumpadParenRight: [")", ")", ")", ")"] } }, im = { id: "apple.french", locale: "fr", displayName: "French", platform: "apple", virtualLayout: "azerty", score: 0, mapping: { KeyA: ["q", "Q", "‡", "Ω"], KeyB: ["b", "B", "ß", "∫"], KeyC: ["c", "C", "©", "¢"], KeyD: ["d", "D", "∂", "∆"], KeyE: ["e", "E", "ê", "Ê"], KeyF: ["f", "F", "ƒ", "·"], KeyG: ["g", "G", "ﬁ", "ﬂ"], KeyH: ["h", "H", "Ì", "Î"], KeyI: ["i", "I", "î", "ï"], KeyJ: ["j", "J", "Ï", "Í"], KeyK: ["k", "K", "È", "Ë"], KeyL: ["l", "L", "¬", "|"], KeyM: [",", "?", "∞", "¿"], KeyN: ["n", "N", "~", "ı"], KeyO: ["o", "O", "œ", "Œ"], KeyP: ["p", "P", "π", "∏"], KeyQ: ["a", "A", "æ", "Æ"], KeyR: ["r", "R", "®", "‚"], KeyS: ["s", "S", "Ò", "∑"], KeyT: ["t", "T", "†", "™"], KeyU: ["u", "U", "º", "ª"], KeyV: ["v", "V", "◊", "√"], KeyW: ["z", "Z", "Â", "Å"], KeyX: ["x", "X", "≈", "⁄"], KeyY: ["y", "Y", "Ú", "Ÿ"], KeyZ: ["w", "W", "‹", "›"], Digit1: ["&", "1", "", "´"], Digit2: ["é", "2", "ë", "„"], Digit3: ['"', "3", "“", "”"], Digit4: ["'", "4", "‘", "’"], Digit5: ["(", "5", "{", "["], Digit6: ["§", "6", "¶", "å"], Digit7: ["è", "7", "«", "»"], Digit8: ["!", "8", "¡", "Û"], Digit9: ["ç", "9", "Ç", "Á"], Digit0: ["à", "0", "ø", "Ø"], Space: [" ", " ", " ", " "], Minus: [")", "°", "}", "]"], Equal: ["-", "_", "—", "–"], BracketLeft: ["^", "¨", "ô", "Ô"], BracketRight: ["$", "*", "€", "¥"], Backslash: ["`", "£", "@", "#"], Semicolon: ["m", "M", "µ", "Ó"], Quote: ["ù", "%", "Ù", "‰"], Backquote: ["<", ">", "≤", "≥"], Comma: [";", ".", "…", "•"], Period: [":", "/", "÷", "\\"], Slash: ["=", "+", "≠", "±"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], NumpadDecimal: [",", ".", ",", "."], IntlBackslash: ["@", "#", "•", "Ÿ"], NumpadEqual: ["=", "=", "=", "="] } }, rm = { id: "windows.french", locale: "fr", displayName: "French", virtualLayout: "azerty", platform: "windows", score: 0, mapping: { KeyA: ["q", "Q", "", ""], KeyB: ["b", "B", "", ""], KeyC: ["c", "C", "", ""], KeyD: ["d", "D", "", ""], KeyE: ["e", "E", "€", ""], KeyF: ["f", "F", "", ""], KeyG: ["g", "G", "", ""], KeyH: ["h", "H", "", ""], KeyI: ["i", "I", "", ""], KeyJ: ["j", "J", "", ""], KeyK: ["k", "K", "", ""], KeyL: ["l", "L", "", ""], KeyM: [",", "?", "", ""], KeyN: ["n", "N", "", ""], KeyO: ["o", "O", "", ""], KeyP: ["p", "P", "", ""], KeyQ: ["a", "A", "", ""], KeyR: ["r", "R", "", ""], KeyS: ["s", "S", "", ""], KeyT: ["t", "T", "", ""], KeyU: ["u", "U", "", ""], KeyV: ["v", "V", "", ""], KeyW: ["z", "Z", "", ""], KeyX: ["x", "X", "", ""], KeyY: ["y", "Y", "", ""], KeyZ: ["w", "W", "", ""], Digit1: ["&", "1", "", ""], Digit2: ["é", "2", "~", ""], Digit3: ['"', "3", "#", ""], Digit4: ["'", "4", "{", ""], Digit5: ["(", "5", "[", ""], Digit6: ["-", "6", "|", ""], Digit7: ["è", "7", "`", ""], Digit8: ["_", "8", "\\", ""], Digit9: ["ç", "9", "^", ""], Digit0: ["à", "0", "@", ""], Space: [" ", " ", "", ""], Minus: [")", "°", "]", ""], Equal: ["=", "+", "}", ""], BracketLeft: ["^", "¨", "", ""], BracketRight: ["$", "£", "¤", ""], Backslash: ["*", "µ", "", ""], Semicolon: ["m", "M", "", ""], Quote: ["ù", "%", "", ""], Backquote: ["²", "", "", ""], Comma: [";", ".", "", ""], Period: [":", "/", "", ""], Slash: ["!", "§", "", ""], NumpadDivide: ["/", "/", "", ""], NumpadMultiply: ["*", "*", "", ""], NumpadSubtract: ["-", "-", "", ""], NumpadAdd: ["+", "+", "", ""], IntlBackslash: ["<", ">", "", ""] } }, am = { id: "linux.french", locale: "fr", displayName: "French", virtualLayout: "azerty", platform: "linux", score: 0, mapping: { KeyA: ["q", "Q", "@", "Ω"], KeyB: ["b", "B", "”", "’"], KeyC: ["c", "C", "¢", "©"], KeyD: ["d", "D", "ð", "Ð"], KeyE: ["e", "E", "€", "¢"], KeyF: ["f", "F", "đ", "ª"], KeyG: ["g", "G", "ŋ", "Ŋ"], KeyH: ["h", "H", "ħ", "Ħ"], KeyI: ["i", "I", "→", "ı"], KeyJ: ["j", "J", "̉", "̛"], KeyK: ["k", "K", "ĸ", "&"], KeyL: ["l", "L", "ł", "Ł"], KeyM: [",", "?", "́", "̋"], KeyN: ["n", "N", "n", "N"], KeyO: ["o", "O", "ø", "Ø"], KeyP: ["p", "P", "þ", "Þ"], KeyQ: ["a", "A", "æ", "Æ"], KeyR: ["r", "R", "¶", "®"], KeyS: ["s", "S", "ß", "§"], KeyT: ["t", "T", "ŧ", "Ŧ"], KeyU: ["u", "U", "↓", "↑"], KeyV: ["v", "V", "“", "‘"], KeyW: ["z", "Z", "«", "<"], KeyX: ["x", "X", "»", ">"], KeyY: ["y", "Y", "←", "¥"], KeyZ: ["w", "W", "ł", "Ł"], Digit1: ["&", "1", "¹", "¡"], Digit2: ["é", "2", "~", "⅛"], Digit3: ['"', "3", "#", "£"], Digit4: ["'", "4", "{", "$"], Digit5: ["(", "5", "[", "⅜"], Digit6: ["-", "6", "|", "⅝"], Digit7: ["è", "7", "`", "⅞"], Digit8: ["_", "8", "\\", "™"], Digit9: ["ç", "9", "^", "±"], Digit0: ["à", "0", "@", "°"], Enter: ["\r", "\r", "\r", "\r"], Escape: ["\x1B", "\x1B", "\x1B", "\x1B"], Backspace: ["\b", "\b", "\b", "\b"], Tab: ["	", "", "	", ""], Space: [" ", " ", " ", " "], Minus: [")", "°", "]", "¿"], Equal: ["=", "+", "}", "̨"], BracketLeft: ["̂", "̈", "̈", "̊"], BracketRight: ["$", "£", "¤", "̄"], Backslash: ["*", "µ", "̀", "̆"], Semicolon: ["m", "M", "µ", "º"], Quote: ["ù", "%", "̂", "̌"], Backquote: ["²", "~", "¬", "¬"], Comma: [";", ".", "─", "×"], Period: [":", "/", "·", "÷"], Slash: ["!", "§", "̣", "̇"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], NumpadDecimal: ["", ".", "", "."], IntlBackslash: ["<", ">", "|", "¦"] } }, nm = { id: "apple.german", locale: "de", displayName: "German", virtualLayout: "qwertz", platform: "apple", score: 0, mapping: { KeyA: ["a", "A", "å", "Å"], KeyB: ["b", "B", "∫", "‹"], KeyC: ["c", "C", "ç", "Ç"], KeyD: ["d", "D", "∂", "™"], KeyE: ["e", "E", "€", "‰"], KeyF: ["f", "F", "ƒ", "Ï"], KeyG: ["g", "G", "©", "Ì"], KeyH: ["h", "H", "ª", "Ó"], KeyI: ["i", "I", "⁄", "Û"], KeyJ: ["j", "J", "º", "ı"], KeyK: ["k", "K", "∆", "ˆ"], KeyL: ["l", "L", "@", "ﬂ"], KeyM: ["m", "M", "µ", "˘"], KeyN: ["n", "N", "~", "›"], KeyO: ["o", "O", "ø", "Ø"], KeyP: ["p", "P", "π", "∏"], KeyQ: ["q", "Q", "«", "»"], KeyR: ["r", "R", "®", "¸"], KeyS: ["s", "S", "‚", "Í"], KeyT: ["t", "T", "†", "˝"], KeyU: ["u", "U", "¨", "Á"], KeyV: ["v", "V", "√", "◊"], KeyW: ["w", "W", "∑", "„"], KeyX: ["x", "X", "≈", "Ù"], KeyY: ["z", "Z", "Ω", "ˇ"], KeyZ: ["y", "Y", "¥", "‡"], Digit1: ["1", "!", "¡", "¬"], Digit2: ["2", '"', "“", "”"], Digit3: ["3", "§", "¶", "#"], Digit4: ["4", "$", "¢", "£"], Digit5: ["5", "%", "[", "ﬁ"], Digit6: ["6", "&", "]", "^"], Digit7: ["7", "/", "|", "\\"], Digit8: ["8", "(", "{", "˜"], Digit9: ["9", ")", "}", "·"], Digit0: ["0", "=", "≠", "¯"], Space: [" ", " ", " ", " "], Minus: ["ß", "?", "¿", "˙"], Equal: ["´", "`", "'", "˚"], BracketLeft: ["ü", "Ü", "•", "°"], BracketRight: ["+", "*", "±", ""], Backslash: ["#", "'", "‘", "’"], Semicolon: ["ö", "Ö", "œ", "Œ"], Quote: ["ä", "Ä", "æ", "Æ"], Backquote: ["<", ">", "≤", "≥"], Comma: [",", ";", "∞", "˛"], Period: [".", ":", "…", "÷"], Slash: ["-", "_", "–", "—"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], NumpadDecimal: [",", ",", ".", "."], IntlBackslash: ["^", "°", "„", "“"], NumpadEqual: ["=", "=", "=", "="] } }, om = { id: "windows.german", locale: "de", displayName: "German", platform: "windows", virtualLayout: "qwertz", score: 0, mapping: { KeyA: ["a", "A", "", ""], KeyB: ["b", "B", "", ""], KeyC: ["c", "C", "", ""], KeyD: ["d", "D", "", ""], KeyE: ["e", "E", "€", ""], KeyF: ["f", "F", "", ""], KeyG: ["g", "G", "", ""], KeyH: ["h", "H", "", ""], KeyI: ["i", "I", "", ""], KeyJ: ["j", "J", "", ""], KeyK: ["k", "K", "", ""], KeyL: ["l", "L", "", ""], KeyM: ["m", "M", "µ", ""], KeyN: ["n", "N", "", ""], KeyO: ["o", "O", "", ""], KeyP: ["p", "P", "", ""], KeyQ: ["q", "Q", "@", ""], KeyR: ["r", "R", "", ""], KeyS: ["s", "S", "", ""], KeyT: ["t", "T", "", ""], KeyU: ["u", "U", "", ""], KeyV: ["v", "V", "", ""], KeyW: ["w", "W", "", ""], KeyX: ["x", "X", "", ""], KeyY: ["z", "Z", "", ""], KeyZ: ["y", "Y", "", ""], Digit1: ["1", "!", "", ""], Digit2: ["2", '"', "²", ""], Digit3: ["3", "§", "³", ""], Digit4: ["4", "$", "", ""], Digit5: ["5", "%", "", ""], Digit6: ["6", "&", "", ""], Digit7: ["7", "/", "{", ""], Digit8: ["8", "(", "[", ""], Digit9: ["9", ")", "]", ""], Digit0: ["0", "=", "}", ""], Space: [" ", " ", "", ""], Minus: ["ß", "?", "\\", "ẞ"], Equal: ["´", "`", "", ""], BracketLeft: ["ü", "Ü", "", ""], BracketRight: ["+", "*", "~", ""], Backslash: ["#", "'", "", ""], Semicolon: ["ö", "Ö", "", ""], Quote: ["ä", "Ä", "", ""], Backquote: ["^", "°", "", ""], Comma: [",", ";", "", ""], Period: [".", ":", "", ""], Slash: ["-", "_", "", ""], NumpadDivide: ["/", "/", "", ""], NumpadMultiply: ["*", "*", "", ""], NumpadSubtract: ["-", "-", "", ""], NumpadAdd: ["+", "+", "", ""], IntlBackslash: ["<", ">", "|", ""] } }, lm = { id: "linux.german", locale: "de", displayName: "German", platform: "windows", virtualLayout: "qwertz", score: 0, mapping: { KeyA: ["a", "A", "æ", "Æ"], KeyB: ["b", "B", "“", "‘"], KeyC: ["c", "C", "¢", "©"], KeyD: ["d", "D", "ð", "Ð"], KeyE: ["e", "E", "€", "€"], KeyF: ["f", "F", "đ", "ª"], KeyG: ["g", "G", "ŋ", "Ŋ"], KeyH: ["h", "H", "ħ", "Ħ"], KeyI: ["i", "I", "→", "ı"], KeyJ: ["j", "J", "̣", "̇"], KeyK: ["k", "K", "ĸ", "&"], KeyL: ["l", "L", "ł", "Ł"], KeyM: ["m", "M", "µ", "º"], KeyN: ["n", "N", "”", "’"], KeyO: ["o", "O", "ø", "Ø"], KeyP: ["p", "P", "þ", "Þ"], KeyQ: ["q", "Q", "@", "Ω"], KeyR: ["r", "R", "¶", "®"], KeyS: ["s", "S", "ſ", "ẞ"], KeyT: ["t", "T", "ŧ", "Ŧ"], KeyU: ["u", "U", "↓", "↑"], KeyV: ["v", "V", "„", "‚"], KeyW: ["w", "W", "ł", "Ł"], KeyX: ["x", "X", "«", "‹"], KeyY: ["z", "Z", "←", "¥"], KeyZ: ["y", "Y", "»", "›"], Digit1: ["1", "!", "¹", "¡"], Digit2: ["2", '"', "²", "⅛"], Digit3: ["3", "§", "³", "£"], Digit4: ["4", "$", "¼", "¤"], Digit5: ["5", "%", "½", "⅜"], Digit6: ["6", "&", "¬", "⅝"], Digit7: ["7", "/", "{", "⅞"], Digit8: ["8", "(", "[", "™"], Digit9: ["9", ")", "]", "±"], Digit0: ["0", "=", "}", "°"], Enter: ["\r", "\r", "\r", "\r"], Escape: ["\x1B", "\x1B", "\x1B", "\x1B"], Backspace: ["\b", "\b", "\b", "\b"], Tab: ["	", "", "	", ""], Space: [" ", " ", " ", " "], Minus: ["ß", "?", "\\", "¿"], Equal: ["́", "̀", "̧", "̨"], BracketLeft: ["ü", "Ü", "̈", "̊"], BracketRight: ["+", "*", "~", "¯"], Backslash: ["#", "'", "’", "̆"], Semicolon: ["ö", "Ö", "̋", "̣"], Quote: ["ä", "Ä", "̂", "̌"], Backquote: ["̂", "°", "′", "″"], Comma: [",", ";", "·", "×"], Period: [".", ":", "…", "÷"], Slash: ["-", "_", "–", "—"], PrintScreen: ["", "", "", ""], PageUp: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], Numpad1: ["", "1", "", "1"], Numpad2: ["", "2", "", "2"], Numpad3: ["", "3", "", "3"], Numpad4: ["", "4", "", "4"], Numpad5: ["", "5", "", "5"], Numpad6: ["", "6", "", "6"], Numpad7: ["", "7", "", "7"], Numpad8: ["", "8", "", "8"], Numpad9: ["", "9", "", "9"], Numpad0: ["", "0", "", "0"], NumpadDecimal: ["", ",", "", ","], IntlBackslash: ["<", ">", "|", "̱"], AltRight: ["\r", "\r", "\r", "\r"], MetaRight: [".", ".", ".", "."] } }, sm = { id: "apple.spanish", locale: "es", displayName: "Spanish ISO", platform: "apple", virtualLayout: "qwerty", score: 0, mapping: { KeyA: ["a", "A", "å", "Å"], KeyB: ["b", "B", "ß", ""], KeyC: ["c", "C", "©", " "], KeyD: ["d", "D", "∂", "∆"], KeyE: ["e", "E", "€", "€"], KeyF: ["f", "F", "ƒ", "ﬁ"], KeyG: ["g", "G", "", "ﬂ"], KeyH: ["h", "H", "™", " "], KeyI: ["i", "I", " ", " "], KeyJ: ["j", "J", "¶", "¯"], KeyK: ["k", "K", "§", "ˇ"], KeyL: ["l", "L", " ", "˘"], KeyM: ["m", "M", "µ", "˚"], KeyN: ["n", "N", " ", "˙"], KeyO: ["o", "O", "ø", "Ø"], KeyP: ["p", "P", "π", "∏"], KeyQ: ["q", "Q", "œ", "Œ"], KeyR: ["r", "R", "®", " "], KeyS: ["s", "S", "∫", " "], KeyT: ["t", "T", "†", "‡"], KeyU: ["u", "U", " ", " "], KeyV: ["v", "V", "√", "◊"], KeyW: ["w", "W", "æ", "Æ"], KeyX: ["x", "X", "∑", "›"], KeyY: ["y", "Y", "¥", " "], KeyZ: ["z", "Z", "Ω", "‹"], Digit1: ["1", "!", "|", "ı"], Digit2: ["2", '"', "@", "˝"], Digit3: ["3", "·", "#", "•"], Digit4: ["4", "$", "¢", "£"], Digit5: ["5", "%", "∞", "‰"], Digit6: ["6", "&", "¬", " "], Digit7: ["7", "/", "÷", "⁄"], Digit8: ["8", "(", "“", "‘"], Digit9: ["9", ")", "”", "’"], Digit0: ["0", "=", "≠", "≈"], Space: [" ", " ", " ", " "], Minus: ["'", "?", "´", "¸"], Equal: ["¡", "¿", "‚", "˛"], BracketLeft: ["`", "^", "[", "ˆ"], BracketRight: ["+", "*", "]", "±"], Backslash: ["ç", "Ç", "}", "»"], Semicolon: ["ñ", "Ñ", "~", "˜"], Quote: ["´", "¨", "{", "«"], Backquote: ["<", ">", "≤", "≥"], Comma: [",", ";", "„", ""], Period: [".", ":", "…", "…"], Slash: ["-", "_", "–", "—"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], Numpad1: ["1", "1", "1", "1"], Numpad2: ["2", "2", "2", "2"], Numpad3: ["3", "3", "3", "3"], Numpad4: ["4", "4", "4", "4"], Numpad5: ["5", "5", "5", "5"], Numpad6: ["6", "6", "6", "6"], Numpad7: ["7", "7", "7", "7"], Numpad8: ["8", "8", "8", "8"], Numpad9: ["9", "9", "9", "9"], Numpad0: ["0", "0", "0", "0"], NumpadDecimal: [",", ",", ",", ","], IntlBackslash: ["º", "ª", "\\", "°"] } }, um = { id: "windows.spanish", locale: "es", displayName: "Spanish", platform: "windows", virtualLayout: "qwerty", score: 0, mapping: { KeyA: ["a", "A", "", ""], KeyB: ["b", "B", "", ""], KeyC: ["c", "C", "", ""], KeyD: ["d", "D", "", ""], KeyE: ["e", "E", "€", ""], KeyF: ["f", "F", "", ""], KeyG: ["g", "G", "", ""], KeyH: ["h", "H", "", ""], KeyI: ["i", "I", "", ""], KeyJ: ["j", "J", "", ""], KeyK: ["k", "K", "", ""], KeyL: ["l", "L", "", ""], KeyM: ["m", "M", "", ""], KeyN: ["n", "N", "", ""], KeyO: ["o", "O", "", ""], KeyP: ["p", "P", "", ""], KeyQ: ["q", "Q", "", ""], KeyR: ["r", "R", "", ""], KeyS: ["s", "S", "", ""], KeyT: ["t", "T", "", ""], KeyU: ["u", "U", "", ""], KeyV: ["v", "V", "", ""], KeyW: ["w", "W", "", ""], KeyX: ["x", "X", "", ""], KeyY: ["y", "Y", "", ""], KeyZ: ["z", "Z", "", ""], Digit1: ["1", "!", "|", ""], Digit2: ["2", '"', "@", ""], Digit3: ["3", "·", "#", ""], Digit4: ["4", "$", "~", ""], Digit5: ["5", "%", "€", ""], Digit6: ["6", "&", "¬", ""], Digit7: ["7", "/", "", ""], Digit8: ["8", "(", "", ""], Digit9: ["9", ")", "", ""], Digit0: ["0", "=", "", ""], Space: [" ", " ", "", ""], Minus: ["'", "?", "", ""], Equal: ["¡", "¿", "", ""], BracketLeft: ["`", "^", "[", ""], BracketRight: ["+", "*", "]", ""], Backslash: ["ç", "Ç", "}", ""], Semicolon: ["ñ", "Ñ", "", ""], Quote: ["´", "¨", "{", ""], Backquote: ["º", "ª", "\\", ""], Comma: [",", ";", "", ""], Period: [".", ":", "", ""], Slash: ["-", "_", "", ""], NumpadDivide: ["/", "/", "", ""], NumpadMultiply: ["*", "*", "", ""], NumpadSubtract: ["-", "-", "", ""], NumpadAdd: ["+", "+", "", ""], IntlBackslash: ["<", ">", "", ""] } }, cm = { id: "linux.spanish", locale: "es", displayName: "Spanish", platform: "linux", virtualLayout: "qwerty", score: 0, mapping: { KeyA: ["a", "A", "æ", "Æ"], KeyB: ["b", "B", "”", "’"], KeyC: ["c", "C", "¢", "©"], KeyD: ["d", "D", "ð", "Ð"], KeyE: ["e", "E", "€", "¢"], KeyF: ["f", "F", "đ", "ª"], KeyG: ["g", "G", "ŋ", "Ŋ"], KeyH: ["h", "H", "ħ", "Ħ"], KeyI: ["i", "I", "→", "ı"], KeyJ: ["j", "J", "̉", "̛"], KeyK: ["k", "K", "ĸ", "&"], KeyL: ["l", "L", "ł", "Ł"], KeyM: ["m", "M", "µ", "º"], KeyN: ["n", "N", "n", "N"], KeyO: ["o", "O", "ø", "Ø"], KeyP: ["p", "P", "þ", "Þ"], KeyQ: ["q", "Q", "@", "Ω"], KeyR: ["r", "R", "¶", "®"], KeyS: ["s", "S", "ß", "§"], KeyT: ["t", "T", "ŧ", "Ŧ"], KeyU: ["u", "U", "↓", "↑"], KeyV: ["v", "V", "“", "‘"], KeyW: ["w", "W", "ł", "Ł"], KeyX: ["x", "X", "»", ">"], KeyY: ["y", "Y", "←", "¥"], KeyZ: ["z", "Z", "«", "<"], Digit1: ["1", "!", "|", "¡"], Digit2: ["2", '"', "@", "⅛"], Digit3: ["3", "·", "#", "£"], Digit4: ["4", "$", "~", "$"], Digit5: ["5", "%", "½", "⅜"], Digit6: ["6", "&", "¬", "⅝"], Digit7: ["7", "/", "{", "⅞"], Digit8: ["8", "(", "[", "™"], Digit9: ["9", ")", "]", "±"], Digit0: ["0", "=", "}", "°"], Enter: ["\r", "\r", "\r", "\r"], Escape: ["\x1B", "\x1B", "\x1B", "\x1B"], Backspace: ["\b", "\b", "\b", "\b"], Tab: ["	", "", "	", ""], Space: [" ", " ", " ", " "], Minus: ["'", "?", "\\", "¿"], Equal: ["¡", "¿", "̃", "~"], BracketLeft: ["̀", "̂", "[", "̊"], BracketRight: ["+", "*", "]", "̄"], Backslash: ["ç", "Ç", "}", "̆"], Semicolon: ["ñ", "Ñ", "~", "̋"], Quote: ["́", "̈", "{", "{"], Backquote: ["º", "ª", "\\", "\\"], Comma: [",", ";", "─", "×"], Period: [".", ":", "·", "÷"], Slash: ["-", "_", "̣", "̇"], NumpadDivide: ["/", "/", "/", "/"], NumpadMultiply: ["*", "*", "*", "*"], NumpadSubtract: ["-", "-", "-", "-"], NumpadAdd: ["+", "+", "+", "+"], NumpadEnter: ["\r", "\r", "\r", "\r"], Numpad1: ["", "1", "", "1"], Numpad2: ["", "2", "", "2"], Numpad3: ["", "3", "", "3"], Numpad4: ["", "4", "", "4"], Numpad5: ["", "5", "", "5"], Numpad6: ["", "6", "", "6"], Numpad7: ["", "7", "", "7"], Numpad8: ["", "8", "", "8"], Numpad9: ["", "9", "", "9"], Numpad0: ["", "0", "", "0"], NumpadDecimal: ["", ".", "", "."], IntlBackslash: ["<", ">", "|", "¦"], NumpadEqual: ["=", "=", "=", "="], NumpadComma: [".", ".", ".", "."], NumpadParenLeft: ["(", "(", "(", "("], NumpadParenRight: [")", ")", ")", ")"] } };
function R0(e) {
  let t = e.split("+"), i = { shift: !1, alt: !1, cmd: !1, win: !1, meta: !1, ctrl: !1, key: t.pop() };
  return t.includes("shift") && (i.shift = !0), t.includes("alt") && (i.alt = !0), t.includes("ctrl") && (i.ctrl = !0), t.includes("cmd") && (i.cmd = !0), t.includes("win") && (i.win = !0), t.includes("meta") && (i.meta = !0), i;
}
function or(e) {
  let t = "";
  return e.shift && (t += "shift+"), e.alt && (t += "alt+"), e.ctrl && (t += "ctrl+"), e.cmd && (t += "cmd+"), e.win && (t += "win+"), e.meta && (t += "meta+"), t + e.key;
}
var dm = { enter: "[Enter]", escape: "[Escape]", backspace: "[Backspace]", tab: "[Tab]", space: "[Space]", pausebreak: "[Pause]", insert: "[Insert]", home: "[Home]", pageup: "[PageUp]", delete: "[Delete]", end: "[End]", pagedown: "[PageDown]", right: "[ArrowRight]", left: "[ArrowLeft]", down: "[ArrowDown]", up: "[ArrowUp]", numpad0: "[Numpad0]", numpad1: "[Numpad1]", numpad2: "[Numpad2]", numpad3: "[Numpad3]", numpad4: "[Numpad4]", numpad5: "[Numpad5]", numpad6: "[Numpad6]", numpad7: "[Numpad7]", numpad8: "[Numpad8]", numpad9: "[Numpad9]", numpad_divide: "[NumpadDivide]", numpad_multiply: "[NumpadMultiply]", numpad_subtract: "[NumpadSubtract]", numpad_add: "[NumpadAdd]", numpad_decimal: "[NumpadDecimal]", numpad_separator: "[NumpadComma]", capslock: "[Capslock]", f1: "[F1]", f2: "[F2]", f3: "[F3]", f4: "[F4]", f5: "[F5]", f6: "[F6]", f7: "[F7]", f8: "[F8]", f9: "[F9]", f10: "[F10]", f11: "[F11]", f12: "[F12]", f13: "[F13]", f14: "[F14]", f15: "[F15]", f16: "[F16]", f17: "[F17]", f18: "[F18]", f19: "[F19]" }, vr = [], Oi;
function gs() {
  switch (Mr()) {
    case "macos":
    case "ios":
      return "apple";
    case "windows":
      return "windows";
  }
  return "linux";
}
function Ie(e) {
  (!e.platform || e.platform === gs()) && vr.push(e);
}
function hm(e, t) {
  var i;
  let r = { shift: !1, alt: !1, cmd: !1, win: !1, meta: !1, ctrl: !1, key: "" };
  if (!e) return r;
  for (let [a, n] of Object.entries(t.mapping)) {
    if (n[0] === e) return r.key = `[${a}]`, r;
    if (n[1] === e) return r.shift = !0, r.key = `[${a}]`, r;
    if (n[2] === e) return r.alt = !0, r.key = `[${a}]`, r;
    if (n[3] === e) return r.shift = !0, r.alt = !0, r.key = `[${a}]`, r;
  }
  return r.key = (i = dm[e]) != null ? i : "", r;
}
function pm(e) {
  if (e.code) return e;
  let t = Object.entries(oa().mapping), i = !1, r = !1, a = "";
  for (let n = 0; n < 4; n++) {
    for (let [o, l] of t) if (l[n] === e.key) {
      a = o, n === 3 ? (i = !0, r = !0) : n === 2 ? i = !0 : n === 1 && (r = !0);
      break;
    }
    if (a) break;
  }
  return new KeyboardEvent(e.type, y(f({}, e), { altKey: i, shiftKey: r, code: a }));
}
function mm(e) {
  var t, i;
  if (!e || e.key === "Unidentified" || e.key === "Dead") return;
  let r = e.shiftKey && e.altKey ? 3 : e.altKey ? 2 : e.shiftKey ? 1 : 0;
  for (let a of vr) ((t = a.mapping[e.code]) == null ? void 0 : t[r]) === e.key ? a.score += 1 : (i = a.mapping[e.code]) != null && i[r] && (a.score = 0);
  vr.sort((a, n) => n.score - a.score);
}
function q0(e) {
  Oi = vr.find((t) => e.startsWith(t.locale));
}
function fm(e) {
  return Oi = vr.find((t) => t.id === e), Oi;
}
function oa() {
  return Oi ?? vr[0];
}
function gm() {
  switch (gs()) {
    case "apple":
      return zl;
    case "windows":
      return I0;
    case "linux":
      return N0;
  }
  return zl;
}
switch (gs()) {
  case "apple":
    Ie(zl), Ie(im), Ie(sm), Ie(nm);
    break;
  case "windows":
    Ie(I0), Ie(rm), Ie(um), Ie(om);
    break;
  case "linux":
    Ie(N0), Ie(am), Ie(cm), Ie(lm);
    break;
}
Ie(tm);
function xb(e) {
  fm(e);
}
function _b(e) {
  q0(e);
}
function xe(e) {
  return Array.isArray(e);
}
var bm = { en: { "keyboard.tooltip.symbols": "Symbols", "keyboard.tooltip.greek": "Greek Letters", "keyboard.tooltip.numeric": "Numeric", "keyboard.tooltip.alphabetic": "Roman Letters", "tooltip.copy to clipboard": "Copy to Clipboard", "tooltip.cut to clipboard": "Cut to Clipboard", "tooltip.paste from clipboard": "Paste from Clipboard", "tooltip.redo": "Redo", "tooltip.toggle virtual keyboard": "Toggle Virtual Keyboard", "tooltip.menu": "Menu", "tooltip.undo": "Undo", "menu.borders": "Borders", "menu.insert matrix": "Insert Matrix", "menu.array.add row above": "Add Row Before", "menu.array.add row below": "Add Row After", "menu.array.add column after": "Add Column After", "menu.array.add column before": "Add Column Before", "menu.array.delete row": "Delete Row", "menu.array.delete rows": "Delete Selected Rows", "menu.array.delete column": "Delete Column", "menu.array.delete columns": "Delete Selected Columns", "menu.mode": "Mode", "menu.mode-math": "Math", "menu.mode-text": "Text", "menu.mode-latex": "LaTeX", "menu.insert": "Insert", "menu.insert.abs": "Absolute Value", "menu.insert.abs-template": "\\left|x\\right|", "menu.insert.nth-root": "n<sup>th</sup> Root", "menu.insert.nth-root-template": "\\sqrt[n]{x}", "menu.insert.log-base": "Logarithm base a", "menu.insert.log-base-template": "\\log_a(x)", "menu.insert.heading-calculus": "Calculus", "menu.insert.derivative": "Derivative", "menu.insert.derivative-template": "\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}", "menu.insert.nth-derivative": "n<sup>th</sup> derivative", "menu.insert.nth-derivative-template": "\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}", "menu.insert.integral": "Integral", "menu.insert.integral-template": "$\\int_a^b f(x)\\,\\mathrm{d}x$", "menu.insert.sum": "Sum", "menu.insert.sum-template": "$\\sum_{i=1}^n x_i$", "menu.insert.product": "Product", "menu.insert.product-template": "\\prod_{i=1}^n x_i", "menu.insert.heading-complex-numbers": "Complex Numbers", "menu.insert.modulus": "Modulus", "menu.insert.modulus-template": "\\lvert z \\rvert", "menu.insert.argument": "Argument", "menu.insert.argument-template": "\\arg(z)", "menu.insert.real-part": "Real Part", "menu.insert.real-part-template": "\\Re(z)", "menu.insert.imaginary-part": "Imaginary Part", "menu.insert.imaginary-part-template": "\\Im(z)", "menu.insert.conjugate": "Conjugate", "menu.insert.conjugate-template": "\\overline{z}", "tooltip.blackboard": "Blackboard", "tooltip.bold": "Bold", "tooltip.italic": "Italic", "tooltip.fraktur": "Fraktur", "tooltip.script": "Script", "tooltip.caligraphic": "Caligraphic", "tooltip.typewriter": "Typewriter", "tooltip.roman-upright": "Roman Upright", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Font Style", "menu.accent": "Accent", "menu.decoration": "Decoration", "menu.color": "Color", "menu.background-color": "Background", "menu.cut": "Cut", "menu.copy": "Copy", "menu.copy-as-latex": "Copy as LaTeX", "menu.copy-as-typst": "Copy as Typst", "menu.copy-as-ascii-math": "Copy as ASCII Math", "menu.copy-as-mathml": "Copy as MathML", "menu.paste": "Paste", "menu.select-all": "Select All", "color.red": "Red", "color.orange": "Orange", "color.yellow": "Yellow", "color.lime": "Lime", "color.green": "Green", "color.teal": "Teal", "color.cyan": "Cyan", "color.blue": "Blue", "color.indigo": "Indigo", "color.purple": "Purple", "color.magenta": "Magenta", "color.black": "Black", "color.dark-grey": "Dark Grey", "color.grey": "Grey", "color.light-grey": "Light Grey", "color.white": "White" }, ar: { "keyboard.tooltip.symbols": "حرف او رمز", "keyboard.tooltip.greek": "حروف يونانية", "keyboard.tooltip.numeric": "الرقمية", "keyboard.tooltip.alphabetic": "رموز الاحرف الرومانية", "tooltip.copy to clipboard": "نسخ إلى الحافظة", "tooltip.cut to clipboard": "قص إلى الحافظة", "tooltip.paste from clipboard": "لصق من الحافظة", "tooltip.redo": "الإعادة", "tooltip.toggle virtual keyboard": "تبديل لوحة المفاتيح الإفتراضية", "tooltip.undo": "إلغاء", "menu.insert matrix": "أدخل المصفوفة", "menu.borders": "محددات المصفوفة", "menu.array.add row above": "أضف صفًا بعد ذلك", "menu.array.add row below": "أضف الصف قبل", "menu.array.add column after": "أضف العمود بعد ذلك", "menu.array.add column before": "أضف العمود قبل", "menu.array.delete row": "احذف صف", "menu.array.delete rows": "حذف الصفوف المحددة", "menu.array.delete column": "حذف العمود", "menu.array.delete columns": "حذف الأعمدة المحددة", "menu.mode": "وضع", "menu.mode-math": "رياضيات", "menu.mode-text": "نص", "menu.mode-latex": "لاتكس", "tooltip.blackboard": "سبورة", "tooltip.bold": "عريض", "tooltip.italic": "مائل", "tooltip.fraktur": "فراكتور", "tooltip.script": "سكريبت", "tooltip.caligraphic": "كاليجرافيك", "tooltip.typewriter": "آلة كاتبة", "tooltip.roman-upright": "روماني مستقيم", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "نمط الخط", "menu.accent": "تشكيل", "menu.decoration": "زخرفة", "menu.color": "لون", "menu.background-color": "الخلفية", "menu.cut": "قص", "menu.copy": "نسخ", "menu.copy-as-latex": "نسخ كـ LaTeX", "menu.copy-as-ascii-math": "نسخ كـ ASCII Math", "menu.copy-as-mathml": "نسخ كـ MathML", "menu.paste": "لصق", "menu.select-all": "تحديد الكل", "color.red": "أحمر", "color.orange": "برتقالي", "color.yellow": "أصفر", "color.lime": "ليموني", "color.green": "أخضر", "color.teal": "سماوي", "color.cyan": "سماوي فاتح", "color.blue": "أزرق", "color.indigo": "نيلي", "color.purple": "بنفسجي", "color.magenta": "أرجواني", "color.black": "أسود", "color.dark-grey": "رمادي غامق", "color.grey": "رمادي", "color.light-grey": "رمادي فاتح", "color.white": "أبيض" }, de: { "keyboard.tooltip.symbols": "Symbole", "keyboard.tooltip.greek": "Griechische Buchstaben", "keyboard.tooltip.numeric": "Numerisch", "keyboard.tooltip.alphabetic": "Römische Buchstaben", "tooltip.copy to clipboard": "In die Zwischenablage kopieren", "tooltip.redo": "Wiederholen", "tooltip.toggle virtual keyboard": "Virtuelle Tastatur umschalten", "tooltip.undo": "Widerrufen", "menu.insert matrix": "Matrix einfügen", "menu.borders": "Matrixtrennzeichen", "menu.array.add row above": "Zeile hinzufügen nach", "menu.array.add row below": "Zeile hinzufügen vor", "menu.array.add column after": "Spalte hinzufügen nach", "menu.array.add column before": "Spalte hinzufügen vor", "menu.array.delete row": "Zeile löschen", "menu.array.delete rows": "Ausgewählte Zeilen löschen", "menu.array.delete column": "Spalte löschen", "menu.array.delete columns": "Ausgewählte Spalten löschen", "menu.mode": "Modus", "menu.mode-math": "Mathematik", "menu.mode-text": "Text", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "Tafel", "tooltip.bold": "Fett", "tooltip.italic": "Kursiv", "tooltip.fraktur": "Fraktur", "tooltip.script": "Skript", "tooltip.caligraphic": "Kalligraphie", "tooltip.typewriter": "Schreibmaschine", "tooltip.roman-upright": "Römisch aufrecht", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Schriftstil", "menu.accent": "Akzent", "menu.decoration": "Dekoration", "menu.color": "Farbe", "menu.background-color": "Hintergrund", "menu.cut": "Ausschneiden", "menu.copy": "Kopieren", "menu.copy-as-latex": "Als LaTeX kopieren", "menu.copy-as-ascii-math": "Als ASCII Math kopieren", "menu.copy-as-mathml": "Als MathML kopieren", "menu.paste": "Einfügen", "menu.select-all": "Alles auswählen", "color.red": "Rot", "color.orange": "Orange", "color.yellow": "Gelb", "color.lime": "Limette", "color.green": "Grün", "color.teal": "Blaugrün", "color.cyan": "Cyan", "color.blue": "Blau", "color.indigo": "Indigo", "color.purple": "Lila", "color.magenta": "Magenta", "color.black": "Schwarz", "color.dark-grey": "Dunkelgrau", "color.grey": "Grau", "color.light-grey": "Hellgrau", "color.white": "Weiß" }, el: { "keyboard.tooltip.symbols": "σύμβολα", "keyboard.tooltip.greek": "ελληνικά γράμματα", "keyboard.tooltip.numeric": "Αριθμητικός", "keyboard.tooltip.alphabetic": "Ρωμαϊκά γράμματα", "tooltip.copy to clipboard": "Αντιγραφή στο πρόχειρο", "tooltip.redo": "Ξανακάνω", "tooltip.toggle virtual keyboard": "Εναλλαγή εικονικού πληκτρολογίου", "tooltip.undo": "Ξεκάνω", "menu.insert matrix": "Εισαγωγή μήτρα", "menu.borders": "Οριοθέτες μήτρα", "menu.array.add row above": "Προσθήκη σειράς μετά", "menu.array.add row below": "Προσθήκη σειράς πριν", "menu.array.add column after": "Προσθήκη στήλης μετά", "menu.array.add column before": "Προσθήκη στήλης πριν", "menu.array.delete row": "Διαγραφή σειράς", "menu.array.delete rows": "Διαγραφή επιλεγμένων σειρών", "menu.array.delete column": "Διαγραφή στήλης", "menu.array.delete columns": "Διαγραφή επιλεγμένων στηλών", "menu.mode": "Λειτουργία", "menu.mode-math": "Μαθηματικά", "menu.mode-text": "Κείμενο", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "Πίνακας", "tooltip.bold": "Έντονη", "tooltip.italic": "Πλάγια", "tooltip.fraktur": "Φράκτουρ", "tooltip.script": "Σενάριο", "tooltip.caligraphic": "Καλλιγραφική", "tooltip.typewriter": "Μηχανή γραφής", "tooltip.roman-upright": "Ρωμαϊκό Κατακόρυφο", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Στυλ γραμματοσειράς", "menu.accent": "Τόνος", "menu.decoration": "Διακόσμηση", "menu.color": "Χρώμα", "menu.background-color": "Χρώμα φόντου", "menu.cut": "Αποκοπή", "menu.copy": "Αντιγραφή", "menu.copy-as-latex": "Αντιγραφή ως LaTeX", "menu.copy-as-ascii-math": "Αντιγραφή ως ASCII Math", "menu.copy-as-mathml": "Αντιγραφή ως MathML", "menu.paste": "Επικόλληση", "menu.select-all": "Επιλογή όλων", "color.red": "Κόκκινο", "color.orange": "Πορτοκαλί", "color.yellow": "Κίτρινο", "color.lime": "Λαχανί", "color.green": "Πράσινο", "color.teal": "Κυανό", "color.cyan": "Γαλάζιο", "color.blue": "Μπλε", "color.indigo": "Ινδικό", "color.purple": "Μωβ", "color.magenta": "Ματζέντα", "color.black": "Μαύρο", "color.dark-grey": "Σκούρο Γκρι", "color.grey": "Γκρι", "color.light-grey": "Ανοιχτό Γκρι", "color.white": "Λευκό" }, es: { "keyboard.tooltip.symbols": "Símbolos", "keyboard.tooltip.greek": "Letras griegas", "keyboard.tooltip.numeric": "Numérico", "keyboard.tooltip.alphabetic": "Letras romanas", "tooltip.copy to clipboard": "Copiar al portapapeles", "tooltip.redo": "Rehacer", "tooltip.toggle virtual keyboard": "Alternar teclado virtual", "tooltip.undo": "Deshacer", "menu.insert matrix": "Añadir Matriz", "menu.borders": "Delimitadores de Matriz", "menu.array.add row above": "Añadir Línea Antes", "menu.array.add row below": "Añadir Línea Despues", "menu.array.add column after": "Añadir Columna Despues", "menu.array.add column before": "Añadir Columna Antes", "menu.array.delete row": "Borrar Línea", "menu.array.delete rows": "Borrar Líneas Seleccionadas", "menu.array.delete column": "Borrar Columna", "menu.array.delete columns": "Borrar Columnas Seleccionadas", "menu.mode": "Modo", "menu.mode-math": "Matemáticas", "menu.mode-text": "Texto", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "Pizarra", "tooltip.bold": "Negrita", "tooltip.italic": "Cursiva", "tooltip.fraktur": "Fraktur", "tooltip.script": "Script", "tooltip.caligraphic": "Caligráfico", "tooltip.typewriter": "Máquina de escribir", "tooltip.roman-upright": "Romano Vertical", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Estilo de fuente", "menu.accent": "Acento", "menu.decoration": "Decoración", "menu.color": "Color", "menu.background-color": "Fondo", "menu.cut": "Cortar", "menu.copy": "Copiar", "menu.copy-as-latex": "Copiar como LaTeX", "menu.copy-as-ascii-math": "Copiar como ASCII Math", "menu.copy-as-mathml": "Copiar como MathML", "menu.paste": "Pegar", "menu.select-all": "Seleccionar todo", "color.red": "Rojo", "color.orange": "Naranja", "color.yellow": "Amarillo", "color.lime": "Lima", "color.green": "Verde", "color.teal": "Verde azulado", "color.cyan": "Cian", "color.blue": "Azul", "color.indigo": "Índigo", "color.purple": "Morado", "color.magenta": "Magenta", "color.black": "Negro", "color.dark-grey": "Gris oscuro", "color.grey": "Gris", "color.light-grey": "Gris claro", "color.white": "Blanco" }, fr: { "keyboard.tooltip.symbols": "Symboles", "keyboard.tooltip.greek": "Lettres grecques", "keyboard.tooltip.numeric": "Numérique", "keyboard.tooltip.alphabetic": "Lettres romaines", "tooltip.menu": "Menu", "tooltip.copy to clipboard": "Copier dans le presse-papiers", "tooltip.redo": "Rétablir", "tooltip.toggle virtual keyboard": "Afficher/Masquer le clavier virtuel", "tooltip.undo": "Annuler", "menu.insert matrix": "Insérer une Matrice", "menu.borders": "Bords", "menu.array.add row above": "Ajouter une Ligne Avant", "menu.array.add row below": "Ajouter une Ligne Après", "menu.array.add column before": "Ajouter une Colonne Avant", "menu.array.add column after": "Ajouter une Colonne Après", "menu.array.delete row": "Enlever une Ligne", "menu.array.delete rows": "Enlever les Lignes Sélectionées", "menu.array.delete column": "Enlever une Colone", "menu.array.delete columns": "Enlever les Colonnes Sélectionées", "menu.mode": "Mode", "menu.mode-math": "Math", "menu.mode-text": "Text", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "Tableau noir", "tooltip.bold": "Gras", "tooltip.italic": "Italique", "tooltip.fraktur": "Fraktur", "tooltip.script": "Script", "tooltip.caligraphic": "Calligraphique", "tooltip.typewriter": "Machine à écrire", "tooltip.roman-upright": "Romain droit", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Style de police", "menu.accent": "Accent", "menu.decoration": "Décoration", "menu.color": "Couleur", "menu.background-color": "Arrière-plan", "menu.cut": "Couper", "menu.copy": "Copier", "menu.copy-as-latex": "Copier en LaTeX", "menu.copy-as-ascii-math": "Copier en ASCII Math", "menu.copy-as-mathml": "Copier en MathML", "menu.paste": "Coller", "menu.select-all": "Sélectionner tout", "color.red": "Rouge", "color.orange": "Orange", "color.yellow": "Jaune", "color.lime": "Citron vert", "color.green": "Vert", "color.teal": "Turquoise", "color.cyan": "Cyan", "color.blue": "Bleu", "color.indigo": "Indigo", "color.purple": "Violet", "color.magenta": "Magenta", "color.black": "Noir", "color.dark-grey": "Gris foncé", "color.grey": "Gris", "color.light-grey": "Gris clair", "color.white": "Blanc" }, he: { "keyboard.tooltip.symbols": "סמלים", "keyboard.tooltip.greek": "אותיות יווניות", "keyboard.tooltip.numeric": "מספרי", "keyboard.tooltip.alphabetic": "מכתבים רומיים", "tooltip.copy to clipboard": "העתק ללוח", "tooltip.redo": "לַעֲשׂוֹת שׁוּב", "tooltip.toggle virtual keyboard": "החלף את המקלדת הווירטואלית", "tooltip.undo": "לבטל", "menu.insert matrix": "הכנס מטריקס", "menu.borders": "מפרידי מטריקס", "menu.array.add row above": "הוסף שורה אחרי", "menu.array.add row below": "הוסף שורה לפני", "menu.array.add column after": "הוסף עמודה אחרי", "menu.array.add column before": "הוסף עמודה לפני", "menu.array.delete row": "מחק שורה", "menu.array.delete rows": "מחק שורות שנבחרו", "menu.array.delete column": "מחק עמודה", "menu.array.delete columns": "מחק עמודות שנבחרו", "menu.mode": "מצב", "menu.mode-math": "מתמטיקה", "menu.mode-text": "טקסט", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "לוח שחור", "tooltip.bold": "מודגש", "tooltip.italic": "נטוי", "tooltip.fraktur": "פרקטור", "tooltip.script": "כתב", "tooltip.caligraphic": "קליגרפי", "tooltip.typewriter": "מכונת כתיבה", "tooltip.roman-upright": "רומי ישר", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "סגנון גופן", "menu.accent": "צליל", "menu.decoration": "קישוט", "menu.color": "צבע", "menu.background-color": "רקע", "menu.cut": "גזור", "menu.copy": "העתק", "menu.copy-as-latex": "העתק כ־LaTeX", "menu.copy-as-ascii-math": "העתק כ־ASCII Math", "menu.copy-as-mathml": "העתק כ־MathML", "menu.paste": "הדבק", "menu.select-all": "בחר הכל", "color.red": "אדום", "color.orange": "כתום", "color.yellow": "צהוב", "color.lime": "ירוק ליים", "color.green": "ירוק", "color.teal": "טיל", "color.cyan": "ציאן", "color.blue": "כחול", "color.indigo": "אינדיגו", "color.purple": "סגול", "color.magenta": "מגנטה", "color.black": "שחור", "color.dark-grey": "אפור כהה", "color.grey": "אפור", "color.light-grey": "אפור בהיר", "color.white": "לבן" }, it: { "keyboard.tooltip.symbols": "Simboli", "keyboard.tooltip.greek": "Lettere greche", "keyboard.tooltip.numeric": "Numerico", "keyboard.tooltip.alphabetic": "Lettere romane", "tooltip.copy to clipboard": "Copia negli appunti", "tooltip.cut to clipboard": "Taglia negli appunti", "tooltip.paste from clipboard": "Incolla dagli appunti", "tooltip.redo": "Ripeti", "tooltip.toggle virtual keyboard": "Attiva/disattiva tastiera virtuale", "tooltip.menu": "Menu", "tooltip.undo": "Annulla", "menu.borders": "Delimitatori", "menu.insert matrix": "Inserisci matrice", "menu.array.add row above": "Aggiungi riga sopra", "menu.array.add row below": "Aggiungi riga sotto", "menu.array.add column after": "Aggiungi colonna dopo", "menu.array.add column before": "Aggiungi colonna prima", "menu.array.delete row": "Elimina riga", "menu.array.delete rows": "Elimina righe selezionate", "menu.array.delete column": "Elimina colonna", "menu.array.delete columns": "Elimina colonne selezionate", "menu.mode": "Modalità", "menu.mode-math": "Matematica", "menu.mode-text": "Testo", "menu.mode-latex": "LaTeX", "menu.insert": "Inserisci", "menu.insert.abs": "Valore assoluto", "menu.insert.abs-template": "\\left|x\\right|", "menu.insert.nth-root": "Radice n-esima", "menu.insert.nth-root-template": "\\sqrt[n]{x}", "menu.insert.log-base": "Logaritmo in base a", "menu.insert.log-base-template": "\\log_a(x)", "menu.insert.heading-calculus": "Calcolo", "menu.insert.derivative": "Derivata", "menu.insert.derivative-template": "\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}", "menu.insert.nth-derivative": "Derivata n-esima", "menu.insert.nth-derivative-template": "\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}", "menu.insert.integral": "Integrale", "menu.insert.integral-template": "$\\int_a^b f(x)\\,\\mathrm{d}x$", "menu.insert.sum": "Somma", "menu.insert.sum-template": "$\\sum_{i=1}^n x_i$", "menu.insert.product": "Prodotto", "menu.insert.product-template": "\\prod_{i=1}^n x_i", "menu.insert.heading-complex-numbers": "Numeri complessi", "menu.insert.modulus": "Modulo", "menu.insert.modulus-template": "\\lvert z \\rvert", "menu.insert.argument": "Argomento", "menu.insert.argument-template": "\\arg(z)", "menu.insert.real-part": "Parte reale", "menu.insert.real-part-template": "\\Re(z)", "menu.insert.imaginary-part": "Parte immaginaria", "menu.insert.imaginary-part-template": "\\Im(z)", "menu.insert.conjugate": "Coniugato", "menu.insert.conjugate-template": "\\overline{z}", "tooltip.blackboard": "Lavagna", "tooltip.bold": "Grassetto", "tooltip.italic": "Corsivo", "tooltip.fraktur": "Fraktur", "tooltip.script": "Script", "tooltip.caligraphic": "Calligrafico", "tooltip.typewriter": "Macchina da scrivere", "tooltip.roman-upright": "Romano diritto", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Stile carattere", "menu.accent": "Accento", "menu.decoration": "Decorazione", "menu.color": "Colore", "menu.background-color": "Sfondo", "menu.cut": "Taglia", "menu.copy": "Copia", "menu.copy-as-latex": "Copia come LaTeX", "menu.copy-as-ascii-math": "Copia come ASCII Math", "menu.copy-as-mathml": "Copia come MathML", "menu.paste": "Incolla", "menu.select-all": "Seleziona tutto", "color.red": "Rosso", "color.orange": "Arancione", "color.yellow": "Giallo", "color.lime": "Lime", "color.green": "Verde", "color.teal": "Verde acqua", "color.cyan": "Ciano", "color.blue": "Blu", "color.indigo": "Indaco", "color.purple": "Viola", "color.magenta": "Magenta", "color.black": "Nero", "color.dark-grey": "Grigio scuro", "color.grey": "Grigio", "color.light-grey": "Grigio chiaro", "color.white": "Bianco" }, ja: { "keyboard.tooltip.symbols": "記号", "keyboard.tooltip.greek": "ギリシア文字", "keyboard.tooltip.numeric": "数値", "keyboard.tooltip.alphabetic": "ローマ字", "tooltip.copy to clipboard": "クリップボードにコピー", "tooltip.cut to clipboard": "クリップボードに切り取り", "tooltip.paste from clipboard": "クリップボードから貼り付け", "tooltip.redo": "やり直し", "tooltip.toggle virtual keyboard": "仮想キーボードの切り替え", "tooltip.menu": "メニュー", "tooltip.undo": "元に戻す", "menu.borders": "行列の区切り文字", "menu.insert matrix": "行列を挿入", "menu.array.add row above": "後に行を追加", "menu.array.add row below": "前に行を追加", "menu.array.add column after": "後に列を追加", "menu.array.add column before": "前に列を追加", "menu.array.delete row": "行を削除", "menu.array.delete rows": "選択した行を削除", "menu.array.delete column": "列を削除", "menu.array.delete columns": "選択した列を削除", "menu.mode": "モード", "menu.mode-math": "数式", "menu.mode-text": "テキスト", "menu.mode-latex": "LaTeX", "menu.insert": "挿入", "menu.insert.abs": "絶対値", "menu.insert.nth-root": "n 乗根", "menu.insert.log-base": "底が a の対数", "menu.insert.heading-calculus": "微積分", "menu.insert.derivative": "導関数", "menu.insert.nth-derivative": "n 階導関数", "menu.insert.integral": "積分", "menu.insert.sum": "総和", "menu.insert.product": "総積", "menu.insert.heading-complex-numbers": "複素数", "menu.insert.modulus": "絶対値", "menu.insert.argument": "偏角", "menu.insert.real-part": "実部", "menu.insert.imaginary-part": "虚部", "menu.insert.conjugate": "共役複素数", "tooltip.blackboard": "黒板", "tooltip.bold": "太字", "tooltip.italic": "イタリック体", "tooltip.fraktur": "フラクトゥール", "tooltip.script": "スクリプト", "tooltip.caligraphic": "カリグラフィック", "tooltip.typewriter": "タイプライター", "tooltip.roman-upright": "ローマ直立", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "フォントスタイル", "menu.accent": "アクセント", "menu.decoration": "装飾", "menu.color": "色", "menu.background-color": "背景", "menu.cut": "切り取り", "menu.copy": "コピー", "menu.copy-as-latex": "LaTeX としてコピー", "menu.copy-as-typst": "Typst としてコピー", "menu.copy-as-ascii-math": "ASCII Math としてコピー", "menu.copy-as-mathml": "MathML としてコピー", "menu.paste": "貼り付け", "menu.select-all": "すべて選択", "color.red": "赤", "color.orange": "オレンジ", "color.yellow": "黄色", "color.lime": "ライム", "color.green": "緑", "color.teal": "ティール", "color.cyan": "シアン", "color.blue": "青", "color.indigo": "インディゴ", "color.purple": "紫", "color.magenta": "マゼンタ", "color.black": "黒", "color.dark-grey": "濃いグレー", "color.grey": "グレー", "color.light-grey": "薄いグレー", "color.white": "白" }, ko: { "keyboard.tooltip.symbols": "기호", "keyboard.tooltip.greek": "그리스 문자", "keyboard.tooltip.numeric": "숫자", "keyboard.tooltip.alphabetic": "로마 문자", "tooltip.copy to clipboard": "클립 보드에 복사", "tooltip.redo": "다시 실행", "tooltip.toggle virtual keyboard": "가상 키보드 전환", "tooltip.undo": "실행 취소", "menu.insert matrix": "행렬 삽입", "menu.borders": "행렬 구분 기호", "menu.array.add row above": "뒤에 행 추가", "menu.array.add row below": "앞에 행 추가", "menu.array.add column after": "뒤에 열 추가", "menu.array.add column before": "앞에 열 추가", "menu.array.delete row": "행 삭제", "menu.array.delete rows": "선택한 행 삭제", "menu.array.delete column": "열 삭제", "menu.array.delete columns": "선택한 열 삭제", "menu.mode": "모드", "menu.mode-math": "수식", "menu.mode-text": "텍스트", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "칠판", "tooltip.bold": "굵게", "tooltip.italic": "이탤릭", "tooltip.fraktur": "프랙투어", "tooltip.script": "첨자", "tooltip.caligraphic": "필기체", "tooltip.typewriter": "타자기", "tooltip.roman-upright": "일반 로마자", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "글꼴 스타일", "menu.accent": "발음 기호", "menu.decoration": "장식", "menu.color": "색상", "menu.background-color": "배경", "menu.cut": "잘라내기", "menu.copy": "복사", "menu.copy-as-latex": "LaTeX로 복사", "menu.copy-as-ascii-math": "ASCIIMath로 복사", "menu.copy-as-mathml": "MathML로 복사", "menu.paste": "붙여넣기", "menu.select-all": "모두 선택", "color.red": "빨강", "color.orange": "주황", "color.yellow": "노랑", "color.lime": "라임", "color.green": "초록", "color.teal": "청록", "color.cyan": "청색", "color.blue": "파랑", "color.indigo": "남색", "color.purple": "보라", "color.magenta": "자홍", "color.black": "검정", "color.dark-grey": "진한 회색", "color.grey": "회색", "color.light-grey": "연한 회색", "color.white": "흰색" }, pl: { "keyboard.tooltip.symbols": "Symbolika", "keyboard.tooltip.greek": "Litery greckie", "keyboard.tooltip.numeric": "Numeryczne", "keyboard.tooltip.alphabetic": "Litery rzymskie", "tooltip.copy to clipboard": "Kopiuj do Schowka", "tooltip.cut to clipboard": "Wytnij ze Schowka", "tooltip.paste from clipboard": "Wklej ze Schowka", "tooltip.redo": "Przywróć", "tooltip.toggle virtual keyboard": "Przełącz klawiaturę wirtualną", "tooltip.menu": "Menu", "tooltip.undo": "Cofnij", "menu.borders": "Ograniczniki macierzy", "menu.insert matrix": "Wstaw macierz", "menu.array.add row above": "Dodaj wiersz przed", "menu.array.add row below": "Dodaj wiersz po", "menu.array.add column after": "Dodaj kolumnę po", "menu.array.add column before": "Dodaj kolumnę przed", "menu.array.delete row": "Usuń wiersz", "menu.array.delete rows": "Usuń wybrane wiersze", "menu.array.delete column": "Usuń kolumnę", "menu.array.delete columns": "Usuń wybrane kolumny", "menu.mode": "Tryb", "menu.mode-math": "Formuła", "menu.mode-text": "Tekst", "menu.mode-latex": "LaTeX", "menu.insert": "Wstaw", "menu.insert.abs": "Wartość bezwzględna", "menu.insert.abs-template": "\\left|x\\right|", "menu.insert.nth-root": "Pierwiastek n-tego stopnia", "menu.insert.nth-root-template": "\\sqrt[n]{x}", "menu.insert.log-base": "Logarytm o podstawie a", "menu.insert.log-base-template": "\\log_a(x)", "menu.insert.heading-calculus": "Rachunek różniczkowy i całkowy", "menu.insert.derivative": "Pochodna", "menu.insert.derivative-template": "\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}", "menu.insert.nth-derivative": "Pochodna n-tego rzędu", "menu.insert.nth-derivative-template": "\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}", "menu.insert.integral": "Całka", "menu.insert.integral-template": "$\\int_a^b f(x)\\,\\mathrm{d}x$", "menu.insert.sum": "Suma", "menu.insert.sum-template": "$\\sum_{i=1}^n x_i$", "menu.insert.product": "Iloczyn", "menu.insert.product-template": "\\prod_{i=1}^n x_i", "menu.insert.heading-complex-numbers": "Liczby zespolone", "menu.insert.modulus": "Moduł", "menu.insert.modulus-template": "\\lvert z \\rvert", "menu.insert.argument": "Argument", "menu.insert.argument-template": "\\arg(z)", "menu.insert.real-part": "Część rzeczywista", "menu.insert.real-part-template": "\\Re(z)", "menu.insert.imaginary-part": "Część urojona", "menu.insert.imaginary-part-template": "\\Im(z)", "menu.insert.conjugate": "Sprzężenie", "menu.insert.conjugate-template": "\\overline{z}", "tooltip.blackboard": "Tablica", "tooltip.bold": "Pogrubienie", "tooltip.italic": "Kursywa", "tooltip.fraktur": "Fraktura", "tooltip.script": "Skrypt", "tooltip.caligraphic": "Kaligraficzny", "tooltip.typewriter": "Maszynowy", "tooltip.roman-upright": "Rzymski prosto", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Styl czcionki", "menu.accent": "Akcent", "menu.decoration": "Dekoracja", "menu.color": "Kolor", "menu.background-color": "Tło", "menu.cut": "Wytnij", "menu.copy": "Kopiuj", "menu.copy-as-latex": "Kopiuj jako LaTeX", "menu.copy-as-ascii-math": "Kopiuj jako ASCII Math", "menu.copy-as-mathml": "Kopiuj jako MathML", "menu.paste": "Wklej", "menu.select-all": "Zaznacz wszystko", "color.red": "Czerwony", "color.orange": "Pomarańczowy", "color.yellow": "Żółty", "color.lime": "Limetkowy", "color.green": "Zielony", "color.teal": "Turkusowy", "color.cyan": "Cyjan", "color.blue": "Niebieski", "color.indigo": "Indygo", "color.purple": "Fioletowy", "color.magenta": "Magenta", "color.black": "Czarny", "color.dark-grey": "Ciemnoszary", "color.grey": "Szary", "color.light-grey": "Jasnoszary", "color.white": "Biały" }, pt: { "keyboard.tooltip.symbols": "Símbolos", "keyboard.tooltip.greek": "Letras gregas", "keyboard.tooltip.numeric": "Numérico", "keyboard.tooltip.alphabetic": "Letras romanas", "tooltip.copy to clipboard": "Copiar para área de transferência", "tooltip.redo": "Refazer", "tooltip.toggle virtual keyboard": "Alternar teclado virtual", "tooltip.undo": "Desfazer", "menu.insert matrix": "Inserir Matriz", "menu.borders": "Delimitadores de matriz", "menu.array.add row above": "Adicionar linha depois", "menu.array.add row below": "Adicionar linha antes", "menu.array.add column after": "Adicionar coluna depois", "menu.array.add column before": "Adicionar coluna antes", "menu.array.delete row": "Excluir linha", "menu.array.delete rows": "Excluir linhas selecionadas", "menu.array.delete column": "Apagar Coluna", "menu.array.delete columns": "Excluir Colunas Selecionadas", "menu.mode": "Modo", "menu.mode-math": "Fórmula", "menu.mode-text": "Texto", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "Quadro Negro", "tooltip.bold": "Negrito", "tooltip.italic": "Itálico", "tooltip.fraktur": "Fraktur", "tooltip.script": "Script", "tooltip.caligraphic": "Caligráfico", "tooltip.typewriter": "Máquina de Escrever", "tooltip.roman-upright": "Romano Vertical", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Estilo da Fonte", "menu.accent": "Acento", "menu.decoration": "Decoração", "menu.color": "Cor", "menu.background-color": "Cor de Fundo", "menu.cut": "Recortar", "menu.copy": "Copiar", "menu.copy-as-latex": "Copiar como LaTeX", "menu.copy-as-ascii-math": "Copiar como ASCII Math", "menu.copy-as-mathml": "Copiar como MathML", "menu.paste": "Colar", "menu.select-all": "Selecionar Tudo", "color.red": "Vermelho", "color.orange": "Laranja", "color.yellow": "Amarelo", "color.lime": "Verde Lima", "color.green": "Verde", "color.teal": "Verde-azulado", "color.cyan": "Ciano", "color.blue": "Azul", "color.indigo": "Índigo", "color.purple": "Roxo", "color.magenta": "Magenta", "color.black": "Preto", "color.dark-grey": "Cinza Escuro", "color.grey": "Cinza", "color.light-grey": "Cinza Claro", "color.white": "Branco" }, uk: { "keyboard.tooltip.symbols": "Символи", "keyboard.tooltip.greek": "Грецькі літери", "keyboard.tooltip.numeric": "Числовий", "keyboard.tooltip.alphabetic": "Римські літери", "tooltip.copy to clipboard": "Копіювати в буфер обміну", "tooltip.cut to clipboard": "Вирізати в буфер обміну", "tooltip.paste from clipboard": "Вставити з буфера обміну", "tooltip.redo": "Повторити", "tooltip.toggle virtual keyboard": "Переключити віртуальну клавіатуру", "tooltip.menu": "Меню", "tooltip.undo": "Скасувати", "menu.borders": "Межі", "menu.insert matrix": "Вставити матрицю", "menu.array.add row above": "Додати рядок перед", "menu.array.add row below": "Додати рядок після", "menu.array.add column after": "Додати стовпець після", "menu.array.add column before": "Додати стовпець перед", "menu.array.delete row": "Видалити рядок", "menu.array.delete rows": "Видалити вибрані рядки", "menu.array.delete column": "Видалити стовпець", "menu.array.delete columns": "Видалити вибрані стовпці", "menu.mode": "Режим", "menu.mode-math": "Математика", "menu.mode-text": "Текст", "menu.mode-latex": "LaTeX", "menu.insert": "Вставити", "menu.insert.abs": "Абсолютне значення", "menu.insert.abs-template": "\\left|x\\right|", "menu.insert.nth-root": "Корінь n-го степеня", "menu.insert.nth-root-template": "\\sqrt[n]{x}", "menu.insert.log-base": "Логарифм за основою a", "menu.insert.log-base-template": "\\log_a(x)", "menu.insert.heading-calculus": "Обчислення", "menu.insert.derivative": "Похідна", "menu.insert.derivative-template": "\\dfrac{\\mathrm{d}}{\\mathrm{d}x}f(x)\\bigm|_{x=a}", "menu.insert.nth-derivative": "Похідна n-го порядку", "menu.insert.nth-derivative-template": "\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}f(x)\\bigm|_{x=a}", "menu.insert.integral": "Інтеграл", "menu.insert.integral-template": "$\\int_a^b f(x)\\,\\mathrm{d}x$", "menu.insert.sum": "Сума", "menu.insert.sum-template": "$\\sum_{i=1}^n x_i$", "menu.insert.product": "Добуток", "menu.insert.product-template": "\\prod_{i=1}^n x_i", "menu.insert.heading-complex-numbers": "Комплексні числа", "menu.insert.modulus": "Модуль", "menu.insert.modulus-template": "\\lvert z \\rvert", "menu.insert.argument": "Аргумент", "menu.insert.argument-template": "\\arg(z)", "menu.insert.real-part": "Дійсна частина", "menu.insert.real-part-template": "\\Re(z)", "menu.insert.imaginary-part": "Уявна частина", "menu.insert.imaginary-part-template": "\\Im(z)", "menu.insert.conjugate": "Спряжене число", "menu.insert.conjugate-template": "\\overline{z}", "tooltip.blackboard": "Дошка", "tooltip.bold": "Жирний", "tooltip.italic": "Курсив", "tooltip.fraktur": "Фрактурний", "tooltip.script": "Рукописний", "tooltip.caligraphic": "Каліграфічний", "tooltip.typewriter": "Друкарський", "tooltip.roman-upright": "Прямий римський", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "Стиль шрифту", "menu.accent": "Акцент", "menu.decoration": "Оформлення", "menu.color": "Колір", "menu.background-color": "Фон", "menu.cut": "Вирізати", "menu.copy": "Копіювати", "menu.copy-as-latex": "Копіювати як LaTeX", "menu.copy-as-ascii-math": "Копіювати як ASCII Math", "menu.copy-as-mathml": "Копіювати як MathML", "menu.paste": "Вставити", "menu.select-all": "Вибрати все", "color.red": "Червоний", "color.orange": "Помаранчевий", "color.yellow": "Жовтий", "color.lime": "Лаймовий", "color.green": "Зелений", "color.teal": "Бірюзовий", "color.cyan": "Синьо-зелений", "color.blue": "Синій", "color.indigo": "Індиго", "color.purple": "Фіолетовий", "color.magenta": "Пурпурний", "color.black": "Чорний", "color.dark-grey": "Темно-сірий", "color.grey": "Сірий", "color.light-grey": "Світло-сірий", "color.white": "Білий" }, "zh-cn": { "keyboard.tooltip.symbols": "符号", "keyboard.tooltip.greek": "希腊字母", "keyboard.tooltip.numeric": "数字", "keyboard.tooltip.alphabetic": "罗马字母", "tooltip.copy to clipboard": "复制到剪贴板", "tooltip.redo": "重做", "tooltip.toggle virtual keyboard": "切换虚拟键盘", "tooltip.undo": "撤消", "menu.insert matrix": "插入矩阵", "menu.borders": "矩阵分隔符", "menu.array.add row above": "在后面添加行", "menu.array.add row below": "在前面添加行", "menu.array.add column after": "在后面添加列r", "menu.array.add column before": "在前面添加列", "menu.array.delete row": "删除行", "menu.array.delete rows": "删除选定行", "menu.array.delete column": "删除列", "menu.array.delete columns": "删除选定的列", "menu.mode": "模式", "menu.mode-math": "数学", "menu.mode-text": "文本", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "黑板", "tooltip.bold": "粗体", "tooltip.italic": "斜体", "tooltip.fraktur": "Fraktur", "tooltip.script": "脚本", "tooltip.caligraphic": "草书", "tooltip.typewriter": "打字机", "tooltip.roman-upright": "罗马直立", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "字体样式", "menu.accent": "重音", "menu.decoration": "装饰", "menu.color": "颜色", "menu.background-color": "背景", "menu.cut": "剪切", "menu.copy": "复制", "menu.copy-as-latex": "复制为 LaTeX", "menu.copy-as-ascii-math": "复制为 ASCII Math", "menu.copy-as-mathml": "复制为 MathML", "menu.paste": "粘贴", "menu.select-all": "全选", "color.red": "红色", "color.orange": "橙色", "color.yellow": "黄色", "color.lime": "绿黄色", "color.green": "绿色", "color.teal": "青色", "color.cyan": "蓝绿色", "color.blue": "蓝色", "color.indigo": "靛蓝色", "color.purple": "紫色", "color.magenta": "洋红色", "color.black": "黑色", "color.dark-grey": "深灰色", "color.grey": "灰色", "color.light-grey": "浅灰色", "color.white": "白色" }, "zh-tw": { "keyboard.tooltip.symbols": "符號", "keyboard.tooltip.greek": "希臘字母", "keyboard.tooltip.numeric": "數字", "keyboard.tooltip.alphabetic": "羅馬字母", "tooltip.copy to clipboard": "複製到剪貼板", "tooltip.redo": "重做", "tooltip.toggle virtual keyboard": "切換虛擬鍵盤", "tooltip.undo": "撤消", "menu.insert matrix": "插入矩陣", "menu.borders": "矩陣分隔符", "menu.array.add row above": "在後面添加行", "menu.array.add row below": "在前面添加行", "menu.array.add column after": "在後面添加列", "menu.array.add column before": "在前面添加列", "menu.array.delete row": "刪除行", "menu.array.delete rows": "刪除選定行", "menu.array.delete column": "刪除列", "menu.array.delete columns": "刪除選定的列", "menu.mode": "模式", "menu.mode-math": "數學", "menu.mode-text": "文本", "menu.mode-latex": "LaTeX", "tooltip.blackboard": "黑板", "tooltip.bold": "粗體", "tooltip.italic": "斜體", "tooltip.fraktur": "Fraktur", "tooltip.script": "腳本", "tooltip.caligraphic": "草書", "tooltip.typewriter": "打字機", "tooltip.roman-upright": "羅馬直立", "tooltip.row-by-col": "%@ × %@", "menu.font-style": "字體樣式", "menu.accent": "重音", "menu.decoration": "裝飾", "menu.color": "顏色", "menu.background-color": "背景", "menu.cut": "剪下", "menu.copy": "複製", "menu.copy-as-latex": "複製為 LaTeX", "menu.copy-as-ascii-math": "複製為 ASCII Math", "menu.copy-as-mathml": "複製為 MathML", "menu.paste": "貼上", "menu.select-all": "全選", "color.red": "紅色", "color.orange": "橙色", "color.yellow": "黃色", "color.lime": "綠黃色", "color.green": "綠色", "color.teal": "青色", "color.cyan": "藍綠色", "color.blue": "藍色", "color.indigo": "靛藍色", "color.purple": "紫色", "color.magenta": "洋紅色", "color.black": "黑色", "color.dark-grey": "深灰色", "color.grey": "灰色", "color.light-grey": "淺灰色", "color.white": "白色" } }, O = { strings: bm, _locale: "", _dirty: !1, _subscribers: [], _numberFormatter: void 0, get locale() {
  return O._locale || (O._locale = Je() ? navigator.language.slice(0, 5) : "en-US"), O._locale;
}, set locale(e) {
  O._locale = e, O._numberFormatter = void 0, O.dirty = !0;
}, get numberFormatter() {
  if (!O._numberFormatter) try {
    O._numberFormatter = new Intl.NumberFormat(O.locale);
  } catch {
    try {
      O._numberFormatter = new Intl.NumberFormat(O.locale.slice(0, 2));
    } catch {
      O._numberFormatter = new Intl.NumberFormat("en-US");
    }
  }
  return O._numberFormatter;
}, merge(e, t) {
  if (typeof e == "string" && t) O.strings[e] = f(f({}, O.strings[e]), t), O.dirty = !0;
  else for (let i of Object.keys(e)) O.merge(i, e[i]);
}, get dirty() {
  return O._dirty;
}, set dirty(e) {
  O._dirty || O._dirty === e || (O._dirty = !0, setTimeout(() => {
    O._dirty = !1, this._subscribers.forEach((t) => t == null ? void 0 : t());
  }, 0));
}, subscribe(e) {
  return O._subscribers.push(e), O._subscribers.length - 1;
}, unsubscribe(e) {
  e < 0 || e >= O._subscribers.length || (O._subscribers[e] = void 0);
}, update(e) {
  let t = e.querySelectorAll("[data-l10n-tooltip]");
  for (let i of t) {
    let r = i.getAttribute("data-l10n-tooltip");
    if (r) {
      let a = P(r);
      a && i.setAttribute("data-tooltip", a);
    }
  }
  t = e.querySelectorAll("[data-l10n-arial-label]");
  for (let i of t) {
    let r = i.getAttribute("data-l10n-arial-label");
    if (r) {
      let a = P(r);
      a && i.setAttribute("aria-label", a);
    }
  }
} };
function P(e, ...t) {
  if (e === void 0) return;
  let i = "", r = O.locale;
  O.strings[r] && (i = O.strings[r][e]);
  let a = r.slice(0, 2);
  if (!i && O.strings[a] && (i = O.strings[a][e]), i || (i = O.strings.en[e]), !i) return;
  let n = /(%@|%([0-9]+)\$@)/g, o = n.exec(i), l = 0;
  for (; o; ) {
    if (t[l++]) {
      let s = o[2] ? parseInt(o[2], 10) - 1 : l - 1, u = t[s];
      typeof u == "number" && (u = O.numberFormatter.format(u)), i = i.replace(o[1], u);
    }
    o = n.exec(i);
  }
  return i = i.replace(/%%/g, "%"), i;
}
var ym = { m0: "#3F3D99", m1: "#993D71", m2: "#998B3D", m3: "#3D9956", m4: "#3D5A99", m5: "#993D90", m6: "#996D3D", m7: "#43993D", m8: "#3D7999", m9: "#843D99" }, vm = { blue: "#0072BD", orange: "#D95319", yellow: "#EDB120", purple: "#7E2F8E", green: "#77AC30", cyan: "#4DBEEE", red: "#A2142F" }, Bi = { red: "#fbbbb6", orange: "#ffe0c2", yellow: "#fff1c2", lime: "#d0e8b9", green: "#bceac4", teal: "#b9f1f1", cyan: "#b8e5c9", blue: "#b6d9fb", indigo: "#d1c2f0", purple: "#e3baf8", magenta: "#f9c8e0", black: "#353535", "dark-grey": "#8C8C8C", grey: "#D0D0D0", "light-grey": "#F0F0F0", white: "#ffffff" }, Ti = { red: "#d7170b", orange: "#fe8a2b", yellow: "#ffc02b", lime: "#63b215", green: "#21ba3a", teal: "#17cfcf", cyan: "#13a7ec", blue: "#0d80f2", indigo: "#63c", purple: "#a219e6", magenta: "#eb4799", black: "#000", "dark-grey": "#666", grey: "#A6A6A6", "light-grey": "#d4d5d2", white: "#ffffff" }, V0 = { Red: "red", Orange: "orange", Yellow: "yellow", LimeGreen: "lime", Green: "green", TealBlue: "teal", Blue: "blue", Violet: "indigo", Purple: "purple", Magenta: "magenta", Black: "black", Gray: "grey", White: "white" }, xm = { Apricot: "#FBB982", Aquamarine: "#00B5BE", Bittersweet: "#C04F17", Black: "#221E1F", Blue: "#2D2F92", BlueGreen: "#00B3B8", BlueViolet: "#473992", BrickRed: "#B6321C", Brown: "#792500", BurntOrange: "#F7921D", CadetBlue: "#74729A", CarnationPink: "#F282B4", Cerulean: "#00A2E3", CornflowerBlue: "#41B0E4", Cyan: "#00AEEF", Dandelion: "#FDBC42", DarkOrchid: "#A4538A", Emerald: "#00A99D", ForestGreen: "#009B55", Fuchsia: "#8C368C", Goldenrod: "#FFDF42", Gray: "#949698", Green: "#00A64F", GreenYellow: "#DFE674", JungleGreen: "#00A99A", Lavender: "#F49EC4", Limegreen: "#8DC73E", Magenta: "#EC008C", Mahogany: "#A9341F", Maroon: "#AF3235", Melon: "#F89E7B", MidnightBlue: "#006795", Mulberry: "#A93C93", NavyBlue: "#006EB8", OliveGreen: "#3C8031", Orange: "#F58137", OrangeRed: "#ED135A", Orchid: "#AF72B0", Peach: "#F7965A", Periwinkle: "#7977B8", PineGreen: "#008B72", Plum: "#92268F", ProcessBlue: "#00B0F0", Purple: "#99479B", RawSienna: "#974006", Red: "#ED1B23", RedOrange: "#F26035", RedViolet: "#A1246B", Rhodamine: "#EF559F", RoyalBlue: "#0071BC", RoyalPurple: "#613F99", RubineRed: "#ED017D", Salmon: "#F69289", SeaGreen: "#3FBC9D", Sepia: "#671800", SkyBlue: "#46C5DD", SpringGreen: "#C6DC67", Tan: "#DA9D76", TealBlue: "#00AEB3", Thistle: "#D883B7", Turquoise: "#00B4CE", Violet: "#58429B", VioletRed: "#EF58A0", White: "#FFFFFF", WildStrawberry: "#EE2967", Yellow: "#FFF200", YellowGreen: "#98CC70", YellowOrange: "#FAA21A" };
function ho(e) {
  var t, i, r, a, n, o;
  let l = e.split("!"), s, u, c, d = 255, h = 255, p = 255, m = -1, b = l.length > 0 && l[0].startsWith("-");
  b && (l[0] = l[0].slice(1));
  for (let v = 0; v < l.length; v++) {
    s = d, u = h, c = p;
    let g = (t = l[v].trim().match(/^([A-Za-z\d-]+)/)) == null ? void 0 : t[1], w = g == null ? void 0 : g.toLowerCase(), A = g && (o = (n = (a = (r = (i = Ti[w]) != null ? i : Ti[V0[g]]) != null ? r : vm[g]) != null ? a : xm[g]) != null ? n : ym[g]) != null ? o : l[v].trim(), L = A.match(/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i);
    if (L != null && L[1] && L[2] && L[3]) d = Math.max(0, Math.min(255, Number.parseInt(L[1], 16))), h = Math.max(0, Math.min(255, Number.parseInt(L[2], 16))), p = Math.max(0, Math.min(255, Number.parseInt(L[3], 16)));
    else if (L = A.match(/^#([\da-f]{3})$/i), L != null && L[1]) {
      let k = Number.parseInt(L[1][0], 16), _ = Number.parseInt(L[1][1], 16), C = Number.parseInt(L[1][2], 16);
      d = Math.max(0, Math.min(255, k * 16 + k)), h = Math.max(0, Math.min(255, _ * 16 + _)), p = Math.max(0, Math.min(255, C * 16 + C));
    } else if (L = A.match(/^rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i), L != null && L[1] && L[2] && L[3]) d = Math.max(0, Math.min(255, Number.parseInt(L[1]))), h = Math.max(0, Math.min(255, Number.parseInt(L[2]))), p = Math.max(0, Math.min(255, Number.parseInt(L[3])));
    else return;
    m >= 0 && (d = (1 - m) * d + m * s, h = (1 - m) * h + m * u, p = (1 - m) * p + m * c, m = -1), v + 1 < l.length && (m = Math.max(0, Math.min(100, Number.parseInt(l[++v]))) / 100);
  }
  return m >= 0 && (d = m * d + (1 - m) * s, h = m * h + (1 - m) * u, p = m * p + (1 - m) * c), b && (d = 255 - d, h = 255 - h, p = 255 - p), "#" + ("00" + Math.round(d).toString(16)).slice(-2) + ("00" + Math.round(h).toString(16)).slice(-2) + ("00" + Math.round(p).toString(16)).slice(-2);
}
function bs(e) {
  var t, i;
  return e = e.trim(), (i = (t = Bi[e.toLowerCase()]) != null ? t : Bi[V0[e]]) != null ? i : ho(e);
}
function _m(e) {
  if (!e || e[0] !== "#") return;
  e = e.slice(1);
  let t;
  return e.length <= 4 ? (t = { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16) }, e.length === 4 && (t.a = parseInt(e[3] + e[3], 16) / 255)) : (t = { r: parseInt(e[0] + e[1], 16), g: parseInt(e[2] + e[3], 16), b: parseInt(e[4] + e[5], 16) }, e.length === 8 && (t.a = parseInt(e[6] + e[7], 16) / 255)), t && t.a === void 0 && (t.a = 1), t;
}
function Ao(e, t, i) {
  return i < 0 && (i += 6), i >= 6 && (i -= 6), i < 1 ? (t - e) * i + e : i < 3 ? t : i < 4 ? (t - e) * (4 - i) + e : e;
}
function wm(e) {
  let [t, i, r] = [e.h, e.s, e.l];
  t = (t + 360) % 360 / 60, r = Math.max(0, Math.min(r, 1)), i = Math.max(0, Math.min(i, 1));
  let a = r <= 0.5 ? r * (i + 1) : r + i - r * i, n = r * 2 - a;
  return { r: Math.round(255 * Ao(n, a, t + 2)), g: Math.round(255 * Ao(n, a, t)), b: Math.round(255 * Ao(n, a, t - 2)) };
}
function Bo(e) {
  return e < 0 ? 0 : e > 255 ? 255 : Math.round(e);
}
function km(e) {
  let { r: t, g: i, b: r } = e, a = ((1 << 24) + (Bo(t) << 16) + (Bo(i) << 8) + Bo(r)).toString(16).slice(1);
  return a[0] === a[1] && a[2] === a[3] && a[4] === a[5] && a[6] === a[7] && (a = a[0] + a[2] + a[4]), "#" + a;
}
function Mm(e) {
  let { r: t, g: i, b: r } = e;
  t = t / 255, i = i / 255, r = r / 255;
  let a = Math.min(t, i, r), n = Math.max(t, i, r), o = n - a, l, s;
  n === a ? l = 0 : t === n ? l = (i - r) / o : i === n ? l = 2 + (r - t) / o : r === n && (l = 4 + (t - i) / o), l = Math.min(l * 60, 360), l < 0 && (l += 360);
  let u = (a + n) / 2;
  return n === a ? s = 0 : u <= 0.5 ? s = o / (n + a) : s = o / (2 - n - a), { h: l, s, l: u };
}
function Sm(e) {
  let t = _m(e);
  if (!t) return e;
  let { h: i, s: r, l: a } = Mm(t);
  return r += 0.1, a -= 0.1, km(wm({ h: i, s: r, l: a }));
}
var j0 = { 60: "\\lt", 62: "\\gt", 111: "o", 38: "\\&", 123: "\\lbrace", 125: "\\rbrace", 91: "\\lbrack", 93: "\\rbrack", 58: "\\colon", 160: "~", 172: "\\neg", 183: "\\cdot", 188: "\\frac{1}{4}", 189: "\\frac{1}{2}", 190: "\\frac{3}{4}", 8304: "^{0}", 8305: "^{i}", 185: "^{1}", 178: "^{2}", 179: "^{3}", 8224: "\\dagger", 8225: "\\ddagger", 8230: "\\ldots", 8308: "^{4}", 8309: "^{5}", 8310: "^{6}", 8311: "^{7}", 8312: "^{8}", 8313: "^{9}", 8314: "^{+}", 8315: "^{-}", 8316: "^{=}", 8319: "^{n}", 8320: "_{0}", 8321: "_{1}", 8322: "_{2}", 8323: "_{3}", 8324: "_{4}", 8325: "_{5}", 8326: "_{6}", 8327: "_{7}", 8328: "_{8}", 8329: "_{9}", 8330: "_{+}", 8331: "_{-}", 8332: "_{=}", 8336: "_{a}", 8337: "_{e}", 8338: "_{o}", 8339: "_{x}", 8242: "\\prime", 39: "\\prime", 8592: "\\gets", 8594: "\\to", 9651: "\\triangle", 9661: "\\triangledown", 8715: "\\owns", 8727: "\\ast", 8739: "\\vert", 8741: "\\Vert", 8743: "\\land", 8744: "\\lor", 8901: "\\cdot", 8904: "\\bowtie", 8800: "\\ne", 8804: "\\le", 8805: "\\ge", 8869: "\\bot", 10178: "\\perp", 10231: "\\biconditional", 10232: "\\impliedby", 10233: "\\implies", 10234: "\\iff", 8450: "\\mathbb{C}", 8469: "\\mathbb{N}", 8473: "\\mathbb{P}", 8474: "\\mathbb{Q}", 8477: "\\mathbb{R}", 8484: "\\mathbb{Z}", 8461: "\\mathbb{H}", 8476: "\\Re", 8465: "\\Im", 42: "\\ast", 11036: "\\square", 9633: "\\square", 8720: "\\coprod", 8716: "\\not\\ni", 9671: "\\diamond", 8846: "\\uplus", 8851: "\\sqcap", 8852: "\\sqcup", 8768: "\\wr", 8750: "\\oint", 8226: "\\textbullet", 8722: "-", 978: "\\Upsilon" }, Kl = { 119893: 8462, 119965: 8492, 119968: 8496, 119969: 8497, 119971: 8459, 119972: 8464, 119975: 8466, 119976: 8499, 119981: 8475, 119994: 8495, 119996: 8458, 120004: 8500, 120070: 8493, 120075: 8460, 120076: 8465, 120085: 8476, 120093: 8488, 120122: 8450, 120127: 8461, 120133: 8469, 120135: 8473, 120136: 8474, 120137: 8477, 120145: 8484 }, H0 = [{ start: 119808, len: 26, offset: 65, style: "bold" }, { start: 119834, len: 26, offset: 97, style: "bold" }, { start: 120488, len: 25, offset: 913, style: "bold" }, { start: 120514, len: 25, offset: 945, style: "bold" }, { start: 119860, len: 26, offset: 65, style: "italic" }, { start: 119886, len: 26, offset: 97, style: "italic" }, { start: 120546, len: 25, offset: 913, style: "italic" }, { start: 120572, len: 25, offset: 945, style: "italic" }, { start: 119912, len: 26, offset: 65, style: "bolditalic" }, { start: 119938, len: 26, offset: 97, style: "bolditalic" }, { start: 120604, len: 25, offset: 913, style: "bolditalic" }, { start: 120630, len: 25, offset: 945, style: "bolditalic" }, { start: 120782, len: 10, offset: 48, variant: "main", style: "bold" }, { start: 119964, len: 26, offset: 65, variant: "script" }, { start: 119990, len: 26, offset: 97, variant: "script" }, { start: 120016, len: 26, offset: 65, variant: "script", style: "bold" }, { start: 120042, len: 26, offset: 97, variant: "script", style: "bold" }, { start: 120068, len: 26, offset: 65, variant: "fraktur" }, { start: 120094, len: 26, offset: 97, variant: "fraktur" }, { start: 120172, len: 26, offset: 65, variant: "fraktur", style: "bold" }, { start: 120198, len: 26, offset: 97, variant: "fraktur", style: "bold" }, { start: 120120, len: 26, offset: 65, variant: "double-struck" }, { start: 120146, len: 26, offset: 97, variant: "double-struck" }, { start: 120792, len: 10, offset: 48, variant: "double-struck" }, { start: 120432, len: 26, offset: 65, variant: "monospace" }, { start: 120458, len: 26, offset: 97, variant: "monospace" }, { start: 120822, len: 10, offset: 48, variant: "monospace" }, { start: 120224, len: 26, offset: 65, variant: "sans-serif" }, { start: 120250, len: 26, offset: 97, variant: "sans-serif" }, { start: 120276, len: 26, offset: 65, variant: "sans-serif", style: "bold" }, { start: 120302, len: 26, offset: 97, variant: "sans-serif", style: "bold" }, { start: 120328, len: 26, offset: 65, variant: "sans-serif", style: "italic" }, { start: 120354, len: 26, offset: 97, variant: "sans-serif", style: "italic" }, { start: 120380, len: 26, offset: 65, variant: "sans-serif", style: "bolditalic" }, { start: 120406, len: 26, offset: 97, variant: "sans-serif", style: "bolditalic" }, { start: 120662, len: 25, offset: 913, variant: "sans-serif", style: "bold" }, { start: 120688, len: 25, offset: 945, variant: "sans-serif", style: "bold" }, { start: 120720, len: 25, offset: 913, variant: "sans-serif", style: "bolditalic" }, { start: 120746, len: 25, offset: 945, variant: "sans-serif", style: "bolditalic" }, { start: 120803, len: 10, offset: 48, variant: "sans-serif" }, { start: 120812, len: 10, offset: 48, variant: "sans-serif", style: "bold" }];
function $l(e, t, i) {
  if (!/[A-Za-z\d]/.test(e) || (i === "up" && (i = void 0), !t && !i)) return;
  let r = e.codePointAt(0);
  if (r === void 0) return e;
  for (let a of H0) if ((!t || a.variant === t) && (!i || a.style === i) && r >= a.offset && r < a.offset + a.len) {
    let n = a.start + r - a.offset;
    return String.fromCodePoint(Kl[n] || n);
  }
}
function Cm(e) {
  var t;
  if ((e < 119808 || e > 120831) && (e < 8448 || e > 8527)) return { char: String.fromCodePoint(e) };
  for (let i in Kl) if (Kl[i] === e) {
    e = (t = i.codePointAt(0)) != null ? t : 0;
    break;
  }
  for (let i of H0) if (e >= i.start && e < i.start + i.len) return { char: String.fromCodePoint(e - i.start + i.offset), variant: i.variant, style: i.style };
  return { char: String.fromCodePoint(e) };
}
function Lm(e) {
  var t;
  if ("{}<>[]$&*#^_%:'˜".includes(e) || e.length > 1) return;
  let i = (t = e.codePointAt(0)) != null ? t : 0, r = j0[i];
  if (r) return r;
  let { char: a, variant: n, style: o } = Cm(i);
  if (!(!n && !o)) {
    switch (r = a, n) {
      case "double-struck":
        r = `\\mathbb{${r}}`;
        break;
      case "fraktur":
        r = `\\mathfrak{${r}}`;
        break;
      case "script":
        r = `\\mathscr{${r}}`;
        break;
      case "sans-serif":
        r = `\\mathsf{${r}}`;
        break;
      case "monospace":
        r = `\\mathtt{${r}}`;
        break;
      case "calligraphic":
        r = `\\mathcal{${r}}`;
        break;
    }
    switch (o) {
      case "bold":
        r = `\\mathbf{${r}}`;
        break;
      case "italic":
        r = `\\mathit{${r}}`;
        break;
      case "bolditalic":
        r = `\\mathbfit{${r}}`;
        break;
    }
    return r;
  }
}
function T(e) {
  return e ? Array.isArray(e) ? e : typeof e == "object" && "group" in e ? e.group : [] : [];
}
var la = {}, Jn = f({}, j0), pr = {}, ys = {}, Dm = { darr: "\\downarrow", dArr: "\\Downarrow", Darr: "\\Downarrow", lang: "\\langle", rang: "\\rangle", uarr: "\\uparrow", uArr: "\\Uparrow", Uarr: "\\Uparrow", C: "\\mathbb{C}", H: "\\mathbb{H}", N: "\\mathbb{N}", Q: "\\mathbb{Q}", R: "\\mathbb{R}", Z: "\\mathbb{Z}", alef: "\\aleph", alefsym: "\\aleph", Alpha: "\\mathrm{A}", Beta: "\\mathrm{B}", bull: "\\bullet", Chi: "\\mathrm{X}", clubs: "\\clubsuit", cnums: "\\mathbb{C}", Complex: "\\mathbb{C}", Dagger: "\\ddagger", diamonds: "\\diamondsuit", doublecap: "\\Cap", doublecup: "\\Cup", empty: "\\emptyset", Epsilon: "\\mathrm{E}", Eta: "\\mathrm{H}", exist: "\\exists", hArr: "\\Leftrightarrow", harr: "\\leftrightarrow", Harr: "\\Leftrightarrow", hearts: "\\heartsuit", image: "\\Im", infin: "\\infty", Iota: "\\mathrm{I}", isin: "\\in", Kappa: "\\mathrm{K}", larr: "\\leftarrow", Larr: "\\Leftarrow", lArr: "\\Leftarrow", lrarr: "\\leftrightarrow", Lrarr: "\\Leftrightarrow", lrArr: "\\Leftrightarrow", Mu: "\\mathrm{M}", natnums: "\\mathbb{N}", Nu: "\\mathrm{N}", Omicron: "\\mathrm{O}", part: "\\partial", plusmn: "\\pm", rarr: "\\rightarrow", Rarr: "\\Rightarrow", rArr: "\\Rightarrow", real: "\\Re", reals: "\\mathbb{R}", Reals: "\\mathbb{R}", restriction: "\\upharpoonright", Rho: "\\mathrm{P}", sdot: "\\cdot", sect: "\\S", spades: "\\spadesuit", sub: "\\subset", sube: "\\subseteq", supe: "\\supseteq", Tau: "\\mathrm{T}", thetasym: "\\vartheta", varcoppa: "\\coppa", weierp: "\\wp", Zeta: "\\mathrm{Z}" }, Em = { varGamma: "\\mathit{\\Gamma}", varDelta: "\\mathit{\\Delta}", varTheta: "\\mathit{\\Theta}", varLambda: "\\mathit{\\Lambda}", varXi: "\\mathit{\\Xi}", varPi: "\\mathit{\\Pi}", varSigma: "\\mathit{\\Sigma}", varUpsilon: "\\mathit{\\Upsilon}", varPhi: "\\mathit{\\Phi}", varPsi: "\\mathit{\\Psi}", varOmega: "\\mathit{\\Omega}", pmod: { def: "\\quad(\\operatorname{mod}\\ #1)", args: 1, expand: !1, captureSelection: !1 }, mod: { def: "\\quad\\operatorname{mod}\\,\\,#1", args: 1, expand: !1 }, bmod: { def: "\\;\\mathbin{\\operatorname{mod }}", expand: !1 } }, Am = { bra: { def: "\\mathinner{\\langle{#1}|}", args: 1, captureSelection: !1 }, ket: { def: "\\mathinner{|{#1}\\rangle}", args: 1, captureSelection: !1 }, braket: { def: "\\mathinner{\\langle{#1}\\rangle}", args: 1, captureSelection: !1 }, set: { def: "\\mathinner{\\lbrace #1 \\rbrace}", args: 1, captureSelection: !1 }, Bra: { def: "\\left\\langle #1\\right|", args: 1, captureSelection: !1 }, Ket: { def: "\\left|#1\\right\\rangle", args: 1, captureSelection: !1 }, Braket: { def: "\\left\\langle{#1}\\right\\rangle", args: 1, captureSelection: !1 }, Set: { def: "\\left\\lbrace #1 \\right\\rbrace", args: 1, captureSelection: !1 } }, Bm = { strut: { primitive: !0, def: "\\phantom{\\rule[0.3\\baselineskip]{0}{0.7\\baselineskip}}", args: 0, captureSelection: !0 }, iff: { primitive: !0, captureSelection: !0, def: "\\;\\Longleftrightarrow\\;" }, nicefrac: "^{#1}\\!\\!/\\!_{#2}", phase: { def: "\\enclose{phasorangle}{#1}", args: 1, captureSelection: !1 }, rd: "\\mathrm{d}", rD: "\\mathrm{D}", odif: "\\mathrm{d}", doubleStruckCapitalN: "\\mathbb{N}", doubleStruckCapitalR: "\\mathbb{R}", doubleStruckCapitalQ: "\\mathbb{Q}", doubleStruckCapitalZ: "\\mathbb{Z}", doubleStruckCapitalP: "\\mathbb{P}", scriptCapitalE: "\\mathscr{E}", scriptCapitalH: "\\mathscr{H}", scriptCapitalL: "\\mathscr{L}", gothicCapitalC: "\\mathfrak{C}", gothicCapitalH: "\\mathfrak{H}", gothicCapitalI: "\\mathfrak{I}", gothicCapitalR: "\\mathfrak{R}", imaginaryI: "\\mathrm{i}", imaginaryJ: "\\mathrm{j}", exponentialE: "\\mathrm{e}", differentialD: "\\mathrm{d}", capitalDifferentialD: "\\mathrm{D}", mathstrut: { def: "\\vphantom{(}", primitive: !0 }, angl: "\\enclose{actuarial}{#1}", angln: "\\enclose{actuarial}{n}", anglr: "\\enclose{actuarial}{r}", anglk: "\\enclose{actuarial}{k}", mathtools: { primitive: !0, package: { ordinarycolon: ":", vcentcolon: "\\mathrel{\\mathop\\ordinarycolon}", dblcolon: '{\\mathop{\\char"2237}}', coloneqq: '{\\mathop{\\char"2254}}', Coloneqq: '{\\mathop{\\char"2A74}}', coloneq: '{\\mathop{\\char"2254}}', Coloneq: '{\\mathop{\\char"2A74}}', eqqcolon: '{\\mathop{\\char"2255}}', Eqqcolon: '{\\mathop{\\char"3D\\char"2237}}', eqcolon: '{\\mathop{\\char"2255}}', Eqcolon: '{\\mathop{\\char"3D\\char"2237}}', colonapprox: '{\\mathop{\\char"003A\\char"2248}}', Colonapprox: '{\\mathop{\\char"2237\\char"2248}}', colonsim: '{\\mathop{\\char"3A\\char"223C}}', Colonsim: '{\\mathop{\\char"2237\\char"223C}}', colondash: "\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}", Colondash: "\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}", dashcolon: "\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}", Dashcolon: "\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}" } }, ratio: "\\vcentcolon", coloncolon: "\\dblcolon", colonequals: "\\coloneq", coloncolonequals: "\\Coloneq", equalscolon: "\\eqcolon", equalscoloncolon: "\\Eqcolon", colonminus: "\\colondash", coloncolonminus: "\\Colondash", minuscolon: "\\dashcolon", minuscoloncolon: "\\Dashcolon", coloncolonapprox: "\\Colonapprox", coloncolonsim: "\\Colonsim", simcolon: "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}", Simcolon: "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}", simcoloncolon: "\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}", approxcolon: "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}", Approxcolon: "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}", approxcoloncolon: "\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}", notni: "\\mathrel{\\char`∌}", limsup: "\\operatorname*{lim\\,sup}", liminf: "\\operatorname*{lim\\,inf}", injlim: "\\operatorname*{inj\\,lim}", projlim: "\\operatorname*{proj\\,lim}", varlimsup: "\\operatorname*{\\overline{lim}}", varliminf: "\\operatorname*{\\underline{lim}}", varinjlim: "\\operatorname*{\\underrightarrow{lim}}", varprojlim: "\\operatorname*{\\underleftarrow{lim}}", argmin: "\\operatorname*{arg\\,min}", argmax: "\\operatorname*{arg\\,max}", plim: "\\mathop{\\operatorname{plim}}\\limits", tripledash: { def: "\\vphantom{-}\\raise{4mu}{\\mkern1.5mu\\rule{2mu}{1.5mu}\\mkern{2.25mu}\\rule{2mu}{1.5mu}\\mkern{2.25mu}\\rule{2mu}{1.5mu}\\mkern{2mu}}", expand: !0 }, "braket.sty": { package: Am }, "amsmath.sty": { package: Em, primitive: !0 }, "texvc.sty": { package: Dm, primitive: !1 } }, lr = { " ": 32, "\\!": 33, "\\#": 35, "\\$": 36, "\\%": 37, "\\&": 38, "\\_": 95, "-": 45, "\\textunderscore": 95, "\\euro": 8364, "\\maltese": 10016, "\\{": 123, "\\}": 125, "\\textbraceleft": 123, "\\textbraceright": 125, "\\lbrace": 123, "\\rbrace": 125, "\\lbrack": 91, "\\rbrack": 93, "\\nobreakspace": 160, "\\ldots": 8230, "\\textellipsis": 8230, "\\backslash": 92, "`": 8216, "'": 8217, "``": 8220, "''": 8221, "\\degree": 176, "\\textasciicircum": 94, "\\textasciitilde": 126, "\\textasteriskcentered": 42, "\\textbackslash": 92, "\\textbullet": 8226, "\\textdollar": 36, "\\textsterling": 163, "\\textdagger": 8224, "\\textdaggerdbl": 8225, "–": 8211, "—": 8212, "‘": 8216, "’": 8217, "“": 8220, "”": 8221, '"': 8221, "\\ss": 223, "\\ae": 230, "\\oe": 339, "\\AE": 198, "\\OE": 338, "\\O": 216, "\\i": 305, "\\j": 567, "\\aa": 229, "\\AA": 197 }, Tm = /[\w!@*()-=+{}\[\]\\';:?/.,~<>`|$%#&^" ]/, Ol, sa;
em() ? (Ol = new RegExp("\\p{Letter}", "u"), sa = new RegExp("[0-9\\p{Letter}]", "u")) : (Ol = /[a-zA-ZаАбБвВгГдДеЕёЁжЖзЗиИйЙкКлЛмМнНоОпПрРсСтТуУфФхХцЦчЧшШщЩъЪыЫьЬэЭюЮяĄąĆćĘęŁłŃńÓóŚśŹźŻżàâäôéèëêïîçùûüÿæœÀÂÄÔÉÈËÊÏÎŸÇÙÛÜÆŒößÖẞìíòúÌÍÒÚáñÁÑ]/, sa = /[\da-zA-ZаАбБвВгГдДеЕёЁжЖзЗиИйЙкКлЛмМнНоОпПрРсСтТуУфФхХцЦчЧшШщЩъЪыЫьЬэЭюЮяĄąĆćĘęŁłŃńÓóŚśŹźŻżàâäôéèëêïîçùûüÿæœÀÂÄÔÉÈËÊÏÎŸÇÙÛÜÆŒößÖẞìíòúÌÍÒÚáñÁÑ]/);
function Pl(e, t, i = "mord", r) {
  t !== void 0 && (la[e] = { definitionType: "symbol", type: i, variant: r, codepoint: t }, Jn[t] || (Jn[t] = e));
}
function _e(e, t, i) {
  if (typeof e == "string") {
    for (let r = 0; r < e.length; r++) {
      let a = e.charAt(r);
      Pl(a, a.codePointAt(0));
    }
    return;
  }
  for (let [r, a, n, o] of e) Pl(r, a, n ?? t, o ?? i);
}
function W0(e, t) {
  for (let i = e; i <= t; i++) Pl(String.fromCodePoint(i), i);
}
function Fm(e) {
  var t;
  return (t = ys[e]) != null ? t : null;
}
function zm(e, t) {
  var i, r;
  if (t.length === 0 || t === "\\" || !t.startsWith("\\")) return [];
  let a = [];
  for (let o in pr) o.startsWith(t) && !pr[o].infix && a.push({ match: o, frequency: (i = pr[o].frequency) != null ? i : 0 });
  for (let o in la) o.startsWith(t) && a.push({ match: o, frequency: (r = la[o].frequency) != null ? r : 0 });
  let n = t.substring(1);
  for (let o of Object.keys(e.options.macros)) o.startsWith(n) && a.push({ match: "\\" + o, frequency: 0 });
  return a.sort((o, l) => {
    var s, u;
    return o.frequency === l.frequency ? o.match.length === l.match.length ? o.match < l.match ? -1 : 1 : o.match.length - l.match.length : ((s = l.frequency) != null ? s : 0) - ((u = o.frequency) != null ? u : 0);
  }), a.map((o) => o.match);
}
function Hs(e) {
  let t = "auto", i = e.match(/:([^=]+)/);
  return i && (t = i[1].trim()), t;
}
function Gn(e) {
  if (!e) return [];
  let t = [], i = e.split("]");
  if (i[0].startsWith("[")) {
    t.push({ isOptional: !0, type: Hs(i[0].slice(1)) });
    for (let r = 1; r <= i.length; r++) t.push(...Gn(i[r]));
  } else if (i = e.split("}"), i[0].startsWith("{")) {
    t.push({ isOptional: !1, type: Hs(i[0].slice(1)) });
    for (let r = 1; r <= i.length; r++) t.push(...Gn(i[r]));
  }
  return t;
}
function U0(e) {
  if (!e) return "";
  let t = "", i = !0;
  for (let r of e) typeof r.value == "string" ? t += r.value : i = !1;
  return i ? t : "";
}
function At(e, t, i) {
  typeof e == "string" && (e = [e]);
  let r = { tabular: !0, rootOnly: !1, params: Gn(t), createAtom: i };
  for (let a of e) ys[a] = r;
}
function vs(e, t, i) {
  var r;
  typeof e == "string" && (e = [e]);
  let a = { tabular: (r = i == null ? void 0 : i.tabular) != null ? r : !1, rootOnly: !0, params: [], createAtom: t };
  for (let n of e) ys[n] = a;
}
function S(e, t, i) {
  var r, a;
  i || (i = {});
  let n = { definitionType: "function", params: Gn(t), ifMode: i.ifMode, isFunction: (r = i.isFunction) != null ? r : !1, applyMode: i.applyMode, infix: (a = i.infix) != null ? a : !1, parse: i.parse, createAtom: i.createAtom, applyStyle: i.applyStyle, serialize: i.serialize, render: i.render };
  if (typeof e == "string") pr["\\" + e] = n;
  else for (let o of e) pr["\\" + o] = n;
}
var To;
function xs(e) {
  return To || (To = po(Bm)), To;
}
function Ws(e, t) {
  var i, r, a, n;
  if (typeof e == "string") {
    let o = 0, l = e;
    return /(^|[^\\])#1/.test(l) && (o = 1), /(^|[^\\])#2/.test(l) && (o = 2), /(^|[^\\])#3/.test(l) && (o = 3), /(^|[^\\])#4/.test(l) && (o = 4), /(^|[^\\])#5/.test(l) && (o = 5), /(^|[^\\])#6/.test(l) && (o = 6), /(^|[^\\])#7/.test(l) && (o = 7), /(^|[^\\])#8/.test(l) && (o = 8), /(^|[^\\])#9/.test(l) && (o = 9), { expand: (i = t == null ? void 0 : t.expand) != null ? i : !0, captureSelection: (r = t == null ? void 0 : t.captureSelection) != null ? r : !0, args: o, def: l };
  }
  return f({ expand: (a = t == null ? void 0 : t.expand) != null ? a : !0, captureSelection: (n = t == null ? void 0 : t.captureSelection) != null ? n : !0, args: 0 }, e);
}
function po(e) {
  if (!e) return {};
  let t = {};
  for (let i of Object.keys(e)) {
    let r = e[i];
    if (r == null) delete t[i];
    else if (typeof r == "object" && "package" in r) for (let a of Object.keys(r.package)) t[a] = Ws(r.package[a], { expand: !r.primitive, captureSelection: r.captureSelection });
    else t[i] = Ws(r);
  }
  return t;
}
function ve(e, t = "math") {
  if (!e || e.length === 0) return null;
  let i = null;
  if (e.startsWith("\\")) {
    if (i = pr[e], i) return !i.ifMode || i.ifMode === t ? i : null;
    t === "math" ? i = la[e] : lr[e] && (i = { definitionType: "symbol", type: "mord", codepoint: lr[e] });
  } else if (t === "math") {
    if (i = la[e], !i && e.length === 1) {
      let r = X0("math", e.codePointAt(0));
      return r.startsWith("\\") ? y(f({}, ve(r, "math")), { command: r }) : null;
    }
  } else lr[e] ? i = { definitionType: "symbol", type: "mord", codepoint: lr[e] } : t === "text" && (i = { definitionType: "symbol", type: "mord", codepoint: e.codePointAt(0) });
  return i ?? null;
}
function mo(e, t) {
  if (!e.startsWith("\\")) return null;
  let i = e.slice(1);
  return t[i];
}
function X0(e, t) {
  return t === void 0 ? "" : e === "math" && Jn[t] ? Jn[t] : e === "text" && Object.keys(lr).find((r) => lr[r] === t) || String.fromCodePoint(t);
}
var je = [0, 0.68889, 0, 0, 0.72222], ui = [0, 0.68889, 0, 0, 0.66667], Fo = [0, 0.68889, 0, 0, 0.77778], Ca = [0, 0.68889, 0, 0, 0.61111], Us = [0.16667, 0.68889, 0, 0, 0.77778], Lr = [0, 0.68889, 0, 0, 0.55556], J = [0, 0, 0, 0, 0.25], Xs = [0, 0.825, 0, 0, 2.33334], Js = [0, 0.9, 0, 0, 2.33334], La = [0, 0.68889, 0, 0, 0.54028], zo = [-0.03598, 0.46402, 0, 0, 0.5], Le = [-0.13313, 0.36687, 0, 0, 1], Da = [0.01354, 0.52239, 0, 0, 1], Gs = [0.01354, 0.52239, 0, 0, 1.11111], Zs = [0, 0.54986, 0, 0, 1], Ea = [0, 0.69224, 0, 0, 0.5], Ko = [0, 0.43056, 0, 0, 1], Ft = [0.08198, 0.58198, 0, 0, 0.77778], Aa = [0.19444, 0.69224, 0, 0, 0.41667], Ba = [0.1808, 0.675, 0, 0, 1], Ys = [0.19444, 0.69224, 0, 0, 0.83334], Qs = [0.13667, 0.63667, 0, 0, 1], eu = [-0.064, 0.437, 0, 0, 1.334], zt = [0.08167, 0.58167, 0, 0, 0.77778], Dr = [0, 0.69224, 0, 0, 0.72222], $o = [0, 0.69224, 0, 0, 0.66667], Ta = [-0.13313, 0.36687, 0, 0, 0.77778], tu = [0.06062, 0.54986, 0, 0, 0.77778], Fa = [0, 0.69224, 0, 0, 0.77778], Vi = [0.25583, 0.75583, 0, 0, 0.77778], rt = [0.25142, 0.75726, 0, 0, 0.77778], ji = [0.20576, 0.70576, 0, 0, 0.77778], Ze = [0.30274, 0.79383, 0, 0, 0.77778], Er = [0.22958, 0.72958, 0, 0, 0.77778], iu = [0.1808, 0.675, 0, 0, 0.77778], at = [0.13667, 0.63667, 0, 0, 0.77778], ze = [0.13597, 0.63597, 0, 0, 0.77778], Kt = [0.03517, 0.54986, 0, 0, 0.77778], Hi = [0, 0.675, 0, 0, 0.77778], ru = [0.19444, 0.69224, 0, 0, 0.61111], au = [0, 0.54986, 0, 0, 0.76042], nu = [0, 0.54986, 0, 0, 0.66667], $t = [0.0391, 0.5391, 0, 0, 0.77778], ou = [0.03517, 0.54986, 0, 0, 1.33334], lu = [0.38569, 0.88569, 0, 0, 0.77778], za = [0.23222, 0.74111, 0, 0, 0.77778], su = [0.19444, 0.69224, 0, 0, 0.77778], uu = [0, 0.37788, 0, 0, 0.5], Ka = [0, 0.54986, 0, 0, 0.72222], cu = [0, 0.69224, 0, 0, 0.83334], du = [0.11111, 0.69224, 0, 0, 0.66667], Wi = [0.26167, 0.75726, 0, 0, 0.77778], hu = [0.48256, 0.98256, 0, 0, 0.77778], pu = [0.28481, 0.79383, 0, 0, 0.77778], mu = [0.08167, 0.58167, 0, 0, 0.22222], fu = [0.08167, 0.58167, 0, 0, 0.38889], gu = [0, 0.43056, 0.04028, 0, 0.66667], bu = [0.41951, 0.91951, 0, 0, 0.77778], yu = [0.24982, 0.74947, 0, 0, 0.38865], vu = [0.08319, 0.58283, 0, 0, 0.75623], xu = [0, 0.10803, 0, 0, 0.27764], Oo = [0, 0.47534, 0, 0, 0.50181], Ar = [0.18906, 0.47534, 0, 0, 0.50181], _u = [0, 0.69141, 0, 0, 0.50181], wu = [0.24982, 0.74947, 0, 0, 0.27764], Po = [0, 0.69141, 0, 0, 0.21471], $a = [0.25, 0.75, 0, 0, 0.44722], He = [0, 0.64444, 0, 0, 0.575], Ui = [0.08556, 0.58556, 0, 0, 0.89444], Oa = [0, 0.69444, 0, 0, 0.89444], Pa = [0, 0.68611, 0, 0, 0.9], Io = [0, 0.68611, 0, 0, 0.86944], Ot = [0.25, 0.75, 0, 0, 0.575], Ia = [0.25, 0.75, 0, 0, 0.31944], ci = [0, 0.69444, 0, 0, 0.63889], Xi = [0, 0.69444, 0, 0, 0.31944], ku = [0, 0.44444, 0, 0, 0.63889], Mu = [0, 0.44444, 0, 0, 0.51111], Pt = [0, 0.69444, 0, 0, 0.575], Ye = [0.13333, 0.63333, 0, 0, 0.89444], Su = [0, 0.44444, 0, 0, 0.31944], Cu = [0, 0.69444, 0, 0, 0.86944], Lu = [0, 0.68611, 0, 0, 0.69166], Na = [0, 0.68611, 0, 0, 0.83055], No = [0, 0.68611, 0, 0, 0.89444], Ro = [0, 0.69444, 0, 0, 0.60278], Du = [0.19444, 0.69444, 0, 0, 0.51111], Eu = [0, 0.69444, 0, 0, 0.83055], nt = [-0.10889, 0.39111, 0, 0, 1.14999], Au = [0.19444, 0.69444, 0, 0, 0.575], Br = [0.19444, 0.69444, 0, 0, 1.14999], Bu = [0.19444, 0.69444, 0, 0, 0.70277], Tu = [0.05556, 0.75, 0, 0, 0.575], qo = [0, 0.68611, 0, 0, 0.95833], Fu = [0.08556, 0.58556, 0, 0, 0.76666], Vo = [-0.02639, 0.47361, 0, 0, 0.575], zu = [0, 0.44444, 0, 0, 0.89444], di = [0, 0.55556, 0, 0, 0.76666], Ku = [-0.10889, 0.39111, 0, 0, 0.89444], jo = [222e-5, 0.50222, 0, 0, 0.89444], It = [0.19667, 0.69667, 0, 0, 0.89444], $u = [0.08556, 0.58556, 0, 0, 1.14999], Ho = [0, 0.69444, 0, 0, 0.70277], Ra = [-0.02778, 0.47222, 0, 0, 0.575], qa = [0.25, 0.75, 0, 0, 0.51111], Ou = [-0.13889, 0.36111, 0, 0, 1.14999], Pu = [0.19444, 0.69444, 0, 0, 1.02222], Va = [0.12963, 0.69444, 0, 0, 0.89444], Iu = [0.19444, 0.69444, 0, 0, 0.44722], Nt = [0, 0.64444, 0.13167, 0, 0.59111], Nu = [0.19444, 0.64444, 0.13167, 0, 0.59111], Wo = [0, 0.68611, 0.17208, 0, 0.8961], Ru = [0.19444, 0.44444, 0.105, 0, 0.53222], qu = [0, 0.44444, 0.085, 0, 0.82666], Vu = [0, 0.69444, 0.06709, 0, 0.59111], ja = [0, 0.69444, 0.12945, 0, 0.35555], ju = [0, 0.69444, 0, 0, 0.94888], Uo = [0, 0.69444, 0.11472, 0, 0.59111], Hu = [0, 0.68611, 0.10778, 0, 0.88555], Wu = [0, 0.69444, 0.07939, 0, 0.62055], Ha = [0, 0.69444, 0.12417, 0, 0.30667], Rt = [0, 0.64444, 0.13556, 0, 0.51111], Uu = [0.19444, 0.64444, 0.13556, 0, 0.51111], Wa = [0, 0.68333, 0.16389, 0, 0.74333], Xu = [0.19444, 0.43056, 0.08847, 0, 0.46], Ju = [0, 0.43056, 0.07514, 0, 0.71555], Gu = [0, 0.69444, 0.06646, 0, 0.51111], Zu = [0, 0.69444, 0, 0, 0.83129], Yu = [0, 0.69444, 0.1225, 0, 0.51111], Qu = [0, 0.68333, 0.09403, 0, 0.76666], ec = [0, 0.68333, 0.11111, 0, 0.76666], tc = [0, 0.69444, 0.06961, 0, 0.51444], gt = [0, 0.69444, 0, 0, 0.27778], Ji = [0.25, 0.75, 0, 0, 0.38889], We = [0, 0.64444, 0, 0, 0.5], hi = [0, 0.69444, 0, 0, 0.77778], pi = [0, 0.68333, 0, 0, 0.75], Tr = [0, 0.68333, 0, 0, 0.77778], ic = [0, 0.68333, 0, 0, 0.68056], Fr = [0, 0.68333, 0, 0, 0.72222], bt = [0.25, 0.75, 0, 0, 0.5], Ua = [0.25, 0.75, 0, 0, 0.27778], ge = [0, 0.69444, 0, 0, 0.5], Gi = [0, 0.69444, 0, 0, 0.55556], Xo = [0, 0.43056, 0, 0, 0.44445], zr = [0, 0.43056, 0, 0, 0.5], rc = [0.19444, 0.43056, 0, 0, 0.55556], ac = [0, 0.43056, 0, 0, 0.55556], Ue = [0.08333, 0.58333, 0, 0, 0.77778], nc = [0, 0.43056, 0, 0, 0.27778], oc = [0, 0.66786, 0, 0, 0.27778], lc = [0, 0.69444, 0, 0, 0.75], sc = [0, 0.66786, 0, 0, 0.5], uc = [0, 0.68333, 0, 0, 0.625], Jo = [0.19444, 0.69444, 0, 0, 0.44445], Kr = [0, 0.69444, 0, 0, 0.72222], cc = [0.19444, 0.69444, 0, 0, 0.5], $r = [0.19444, 0.69444, 0, 0, 1], dc = [0.011, 0.511, 0, 0, 1.126], Go = [0.19444, 0.69444, 0, 0, 0.61111], Zo = [0.05556, 0.75, 0, 0, 0.5], hc = [0, 0.68333, 0, 0, 0.83334], pc = [0.0391, 0.5391, 0, 0, 0.66667], Yo = [-0.05555, 0.44445, 0, 0, 0.5], mc = [0, 0.43056, 0, 0, 0.77778], mi = [0, 0.55556, 0, 0, 0.66667], Xa = [-0.03625, 0.46375, 0, 0, 0.77778], fc = [-0.01688, 0.48312, 0, 0, 0.77778], gc = [0.0391, 0.5391, 0, 0, 1], qt = [0, 0.69444, 0, 0, 0.61111], Ja = [-0.03472, 0.46528, 0, 0, 0.5], Ga = [0.25, 0.75, 0, 0, 0.44445], bc = [-0.14236, 0.35764, 0, 0, 1], Za = [0.244, 0.744, 0, 0, 0.412], yc = [0.19444, 0.69444, 0, 0, 0.88889], Ya = [0.12963, 0.69444, 0, 0, 0.77778], vc = [0.19444, 0.69444, 0, 0, 0.38889], xc = [0.011, 0.511, 0, 0, 1.638], _c = [0.19444, 0.69444, 0, 0, 0], Qa = [0, 0.44444, 0, 0, 0.575], Or = [0.19444, 0.44444, 0, 0, 0.575], wc = [0, 0.68611, 0, 0, 0.75555], kc = [0, 0.69444, 0, 0, 0.66759], Mc = [0, 0.68611, 0, 0, 0.80555], Sc = [0, 0.68611, 0.08229, 0, 0.98229], Cc = [0, 0.68611, 0, 0, 0.76666], Lc = [0, 0.44444, 0, 0, 0.58472], Dc = [0.19444, 0.44444, 0, 0, 0.6118], Pr = [0.19444, 0.43056, 0, 0, 0.5], Ec = [0, 0.68333, 0.02778, 0.08334, 0.76278], Ac = [0, 0.68333, 0.08125, 0.05556, 0.83125], Bc = [0, 0.43056, 0, 0.05556, 0.48472], Tc = [0.19444, 0.43056, 0, 0.08334, 0.51702], Fc = [0.25, 0.75, 0, 0, 0.42778], ke = [0, 0.69444, 0, 0, 0.55], yt = [0, 0.69444, 0, 0, 0.73334], Vt = [0, 0.69444, 0, 0, 0.79445], zc = [0, 0.69444, 0, 0, 0.51945], Qo = [0, 0.69444, 0, 0, 0.70278], Kc = [0, 0.69444, 0, 0, 0.76389], $c = [0.25, 0.75, 0, 0, 0.34306], el = [0, 0.69444, 0, 0, 0.56111], Oc = [0, 0.69444, 0, 0, 0.25556], Pc = [0.19444, 0.45833, 0, 0, 0.56111], Ic = [0, 0.45833, 0, 0, 0.56111], en = [0, 0.69444, 0, 0, 0.30556], Nc = [0, 0.69444, 0, 0, 0.58056], Rc = [0, 0.69444, 0, 0, 0.67223], tl = [0, 0.69444, 0, 0, 0.85556], il = [0, 0.69444, 0, 0, 0.55834], ot = [0, 0.65556, 0.11156, 0, 0.5], rl = [0, 0.69444, 0.08094, 0, 0.70834], al = [0.17014, 0, 0, 0, 0.44445], qc = [0, 0.69444, 0.0799, 0, 0.5], Vc = [0, 0.69444, 0, 0, 0.73752], jc = [0, 0.69444, 0.09205, 0, 0.5], Hc = [0, 0.69444, 0.09031, 0, 0.77778], nl = [0, 0.69444, 0.07816, 0, 0.27778], Wc = [0, 0.69444, 316e-5, 0, 0.5], Uc = [0.19444, 0.69444, 0, 0, 0.83334], Xc = [0.05556, 0.75, 0, 0, 0.83334], Jc = [0, 0.75, 0, 0, 0.5], Gc = [0.125, 0.08333, 0, 0, 0.27778], Zc = [0, 0.08333, 0, 0, 0.27778], lt = [0, 0.65556, 0, 0, 0.5], ol = [0, 0.69444, 0, 0, 0.47222], vt = [0, 0.69444, 0, 0, 0.66667], Yc = [0, 0.69444, 0, 0, 0.59722], ll = [0, 0.69444, 0, 0, 0.54167], sl = [0, 0.69444, 0, 0, 0.70834], Qc = [0.25, 0.75, 0, 0, 0.28889], ul = [0, 0.69444, 0, 0, 0.51667], ed = [0, 0.44444, 0, 0, 0.44445], td = [0.19444, 0.44444, 0, 0, 0.51667], id = [0, 0.44444, 0, 0, 0.38333], rd = [0, 0.44444, 0, 0, 0.51667], ad = [0, 0.69444, 0, 0, 0.83334], nd = [0.35001, 0.85, 0, 0, 0.45834], od = [0.35001, 0.85, 0, 0, 0.57778], ld = [0.35001, 0.85, 0, 0, 0.41667], sd = [0.35001, 0.85, 0, 0, 0.58334], tn = [0, 0.72222, 0, 0, 0.55556], ud = [1e-5, 0.6, 0, 0, 0.66667], cd = [1e-5, 0.6, 0, 0, 0.77778], dd = [0.25001, 0.75, 0, 0, 0.94445], hd = [0.306, 0.805, 0.19445, 0, 0.47222], pd = [0.30612, 0.805, 0.19445, 0, 0.47222], Zi = [0.25001, 0.75, 0, 0, 0.83334], Yi = [0.35001, 0.85, 0, 0, 0.47222], cl = [0.25001, 0.75, 0, 0, 1.11111], md = [0.65002, 1.15, 0, 0, 0.59722], fd = [0.65002, 1.15, 0, 0, 0.81111], gd = [0.65002, 1.15, 0, 0, 0.47222], bd = [0.65002, 1.15, 0, 0, 0.66667], rn = [0, 0.75, 0, 0, 1], yd = [0.55001, 1.05, 0, 0, 1.27778], vd = [0.862, 1.36, 0.44445, 0, 0.55556], xd = [0.86225, 1.36, 0.44445, 0, 0.55556], Qi = [0.55001, 1.05, 0, 0, 1.11111], an = [0.65002, 1.15, 0, 0, 0.52778], _d = [0.65002, 1.15, 0, 0, 0.61111], dl = [0.55001, 1.05, 0, 0, 1.51112], wd = [0.95003, 1.45, 0, 0, 0.73611], kd = [0.95003, 1.45, 0, 0, 1.04445], Md = [0.95003, 1.45, 0, 0, 0.52778], nn = [0.95003, 1.45, 0, 0, 0.75], on = [0, 0.75, 0, 0, 1.44445], ln = [0.95003, 1.45, 0, 0, 0.58334], Sd = [1.25003, 1.75, 0, 0, 0.79167], Cd = [1.25003, 1.75, 0, 0, 1.27778], Ld = [1.25003, 1.75, 0, 0, 0.58334], sn = [1.25003, 1.75, 0, 0, 0.80556], un = [0, 0.825, 0, 0, 1.8889], cn = [1.25003, 1.75, 0, 0, 0.63889], dn = [0.64502, 1.155, 0, 0, 0.875], Dd = [1e-5, 0.6, 0, 0, 0.875], hl = [-99e-5, 0.601, 0, 0, 0.66667], hn = [0.64502, 1.155, 0, 0, 0.66667], Ed = [1e-5, 0.9, 0, 0, 0.88889], Ad = [0.65002, 1.15, 0, 0, 0.88889], Bd = [0.90001, 0, 0, 0, 0.88889], Td = [-499e-5, 0.605, 0, 0, 1.05556], pn = [0, 0.12, 0, 0, 0.45], z = [0, 0.61111, 0, 0, 0.525], Qe = [0.08333, 0.69444, 0, 0, 0.525], Fd = [-0.08056, 0.53055, 0, 0, 0.525], zd = [-0.05556, 0.55556, 0, 0, 0.525], Be = [0, 0.43056, 0, 0, 0.525], Ir = [0.22222, 0.43056, 0, 0, 0.525], Kd = [0, 0, 0, 0, 0.525], Km = { "AMS-Regular": { 32: J, 65: je, 66: ui, 67: je, 68: je, 69: ui, 70: Ca, 71: Fo, 72: Fo, 73: [0, 0.68889, 0, 0, 0.38889], 74: [0.16667, 0.68889, 0, 0, 0.5], 75: Fo, 76: ui, 77: [0, 0.68889, 0, 0, 0.94445], 78: je, 79: Us, 80: Ca, 81: Us, 82: je, 83: Lr, 84: ui, 85: je, 86: je, 87: [0, 0.68889, 0, 0, 1], 88: je, 89: je, 90: ui, 107: Lr, 160: J, 165: [0, 0.675, 0.025, 0, 0.75], 174: [0.15559, 0.69224, 0, 0, 0.94666], 240: Lr, 295: La, 710: Xs, 732: Js, 770: Xs, 771: Js, 989: zt, 1008: gu, 8245: [0, 0.54986, 0, 0, 0.275], 8463: La, 8487: je, 8498: Lr, 8502: ui, 8503: [0, 0.68889, 0, 0, 0.44445], 8504: ui, 8513: [0, 0.68889, 0, 0, 0.63889], 8592: zo, 8594: zo, 8602: Le, 8603: Le, 8606: Da, 8608: Da, 8610: Gs, 8611: Gs, 8619: Zs, 8620: Zs, 8621: [-0.13313, 0.37788, 0, 0, 1.38889], 8622: Le, 8624: Ea, 8625: Ea, 8630: Ko, 8631: Ko, 8634: Ft, 8635: Ft, 8638: Aa, 8639: Aa, 8642: Aa, 8643: Aa, 8644: Ba, 8646: Ba, 8647: Ba, 8648: Ys, 8649: Ba, 8650: Ys, 8651: Da, 8652: Da, 8653: Le, 8654: Le, 8655: Le, 8666: Qs, 8667: Qs, 8669: [-0.13313, 0.37788, 0, 0, 1], 8672: eu, 8674: eu, 8705: [0, 0.825, 0, 0, 0.5], 8708: Lr, 8709: zt, 8717: [0, 0.43056, 0, 0, 0.42917], 8722: zo, 8724: [0.08198, 0.69224, 0, 0, 0.77778], 8726: zt, 8733: Fa, 8736: Dr, 8737: Dr, 8738: [0.03517, 0.52239, 0, 0, 0.72222], 8739: mu, 8740: [0.25142, 0.74111, 0, 0, 0.27778], 8741: fu, 8742: [0.25142, 0.74111, 0, 0, 0.5], 8756: $o, 8757: $o, 8764: Ta, 8765: [-0.13313, 0.37788, 0, 0, 0.77778], 8769: Ta, 8770: Xa, 8774: Ze, 8776: fc, 8778: zt, 8782: tu, 8783: tu, 8785: Ft, 8786: Ft, 8787: Ft, 8790: Fa, 8791: Er, 8796: [0.08198, 0.91667, 0, 0, 0.77778], 8806: Vi, 8807: Vi, 8808: rt, 8809: rt, 8812: [0.25583, 0.75583, 0, 0, 0.5], 8814: ji, 8815: ji, 8816: Ze, 8817: Ze, 8818: Er, 8819: Er, 8822: iu, 8823: iu, 8828: at, 8829: at, 8830: Er, 8831: Er, 8832: ji, 8833: ji, 8840: Ze, 8841: Ze, 8842: ze, 8843: ze, 8847: Kt, 8848: Kt, 8858: Ft, 8859: Ft, 8861: Ft, 8862: Hi, 8863: Hi, 8864: Hi, 8865: Hi, 8872: [0, 0.69224, 0, 0, 0.61111], 8873: Dr, 8874: [0, 0.69224, 0, 0, 0.88889], 8876: Ca, 8877: Ca, 8878: je, 8879: je, 8882: Kt, 8883: Kt, 8884: at, 8885: at, 8888: [0, 0.54986, 0, 0, 1.11111], 8890: rc, 8891: ru, 8892: ru, 8901: [0, 0.54986, 0, 0, 0.27778], 8903: zt, 8905: zt, 8906: zt, 8907: Fa, 8908: Fa, 8909: [-0.03598, 0.46402, 0, 0, 0.77778], 8910: au, 8911: au, 8912: Kt, 8913: Kt, 8914: nu, 8915: nu, 8916: $o, 8918: $t, 8919: $t, 8920: ou, 8921: ou, 8922: lu, 8923: lu, 8926: at, 8927: at, 8928: Ze, 8929: Ze, 8934: za, 8935: za, 8936: za, 8937: za, 8938: ji, 8939: ji, 8940: Ze, 8941: Ze, 8994: su, 8995: su, 9416: [0.15559, 0.69224, 0, 0, 0.90222], 9484: Ea, 9488: Ea, 9492: uu, 9496: uu, 9585: [0.19444, 0.68889, 0, 0, 0.88889], 9586: [0.19444, 0.74111, 0, 0, 0.88889], 9632: Hi, 9633: Hi, 9650: Ka, 9651: Ka, 9654: Kt, 9660: Ka, 9661: Ka, 9664: Kt, 9674: du, 9733: [0.19444, 0.69224, 0, 0, 0.94445], 10003: cu, 10016: cu, 10731: du, 10846: [0.19444, 0.75583, 0, 0, 0.61111], 10877: at, 10878: at, 10885: Vi, 10886: Vi, 10887: ze, 10888: ze, 10889: Wi, 10890: Wi, 10891: hu, 10892: hu, 10901: at, 10902: at, 10933: rt, 10934: rt, 10935: Wi, 10936: Wi, 10937: Wi, 10938: Wi, 10949: Vi, 10950: Vi, 10955: pu, 10956: pu, 57350: mu, 57351: fu, 57352: zt, 57353: gu, 57356: rt, 57357: rt, 57358: bu, 57359: Ze, 57360: Ze, 57361: bu, 57366: rt, 57367: rt, 57368: rt, 57369: rt, 57370: ze, 57371: ze }, "Caligraphic-Regular": { 32: J, 65: [0, 0.68333, 0, 0.19445, 0.79847], 66: [0, 0.68333, 0.03041, 0.13889, 0.65681], 67: [0, 0.68333, 0.05834, 0.13889, 0.52653], 68: [0, 0.68333, 0.02778, 0.08334, 0.77139], 69: [0, 0.68333, 0.08944, 0.11111, 0.52778], 70: [0, 0.68333, 0.09931, 0.11111, 0.71875], 71: [0.09722, 0.68333, 0.0593, 0.11111, 0.59487], 72: [0, 0.68333, 965e-5, 0.11111, 0.84452], 73: [0, 0.68333, 0.07382, 0, 0.54452], 74: [0.09722, 0.68333, 0.18472, 0.16667, 0.67778], 75: [0, 0.68333, 0.01445, 0.05556, 0.76195], 76: [0, 0.68333, 0, 0.13889, 0.68972], 77: [0, 0.68333, 0, 0.13889, 1.2009], 78: [0, 0.68333, 0.14736, 0.08334, 0.82049], 79: [0, 0.68333, 0.02778, 0.11111, 0.79611], 80: [0, 0.68333, 0.08222, 0.08334, 0.69556], 81: [0.09722, 0.68333, 0, 0.11111, 0.81667], 82: [0, 0.68333, 0, 0.08334, 0.8475], 83: [0, 0.68333, 0.075, 0.13889, 0.60556], 84: [0, 0.68333, 0.25417, 0, 0.54464], 85: [0, 0.68333, 0.09931, 0.08334, 0.62583], 86: [0, 0.68333, 0.08222, 0, 0.61278], 87: [0, 0.68333, 0.08222, 0.08334, 0.98778], 88: [0, 0.68333, 0.14643, 0.13889, 0.7133], 89: [0.09722, 0.68333, 0.08222, 0.08334, 0.66834], 90: [0, 0.68333, 0.07944, 0.13889, 0.72473], 160: J }, "Fraktur-Regular": { 32: J, 33: [0, 0.69141, 0, 0, 0.29574], 34: Po, 38: [0, 0.69141, 0, 0, 0.73786], 39: [0, 0.69141, 0, 0, 0.21201], 40: yu, 41: yu, 42: [0, 0.62119, 0, 0, 0.27764], 43: vu, 44: xu, 45: vu, 46: xu, 47: [0.24982, 0.74947, 0, 0, 0.50181], 48: Oo, 49: Oo, 50: Oo, 51: Ar, 52: Ar, 53: Ar, 54: _u, 55: Ar, 56: _u, 57: Ar, 58: [0, 0.47534, 0, 0, 0.21606], 59: [0.12604, 0.47534, 0, 0, 0.21606], 61: [-0.13099, 0.36866, 0, 0, 0.75623], 63: [0, 0.69141, 0, 0, 0.36245], 65: [0, 0.69141, 0, 0, 0.7176], 66: [0, 0.69141, 0, 0, 0.88397], 67: [0, 0.69141, 0, 0, 0.61254], 68: [0, 0.69141, 0, 0, 0.83158], 69: [0, 0.69141, 0, 0, 0.66278], 70: [0.12604, 0.69141, 0, 0, 0.61119], 71: [0, 0.69141, 0, 0, 0.78539], 72: [0.06302, 0.69141, 0, 0, 0.7203], 73: [0, 0.69141, 0, 0, 0.55448], 74: [0.12604, 0.69141, 0, 0, 0.55231], 75: [0, 0.69141, 0, 0, 0.66845], 76: [0, 0.69141, 0, 0, 0.66602], 77: [0, 0.69141, 0, 0, 1.04953], 78: [0, 0.69141, 0, 0, 0.83212], 79: [0, 0.69141, 0, 0, 0.82699], 80: [0.18906, 0.69141, 0, 0, 0.82753], 81: [0.03781, 0.69141, 0, 0, 0.82699], 82: [0, 0.69141, 0, 0, 0.82807], 83: [0, 0.69141, 0, 0, 0.82861], 84: [0, 0.69141, 0, 0, 0.66899], 85: [0, 0.69141, 0, 0, 0.64576], 86: [0, 0.69141, 0, 0, 0.83131], 87: [0, 0.69141, 0, 0, 1.04602], 88: [0, 0.69141, 0, 0, 0.71922], 89: [0.18906, 0.69141, 0, 0, 0.83293], 90: [0.12604, 0.69141, 0, 0, 0.60201], 91: wu, 93: wu, 94: [0, 0.69141, 0, 0, 0.49965], 97: [0, 0.47534, 0, 0, 0.50046], 98: [0, 0.69141, 0, 0, 0.51315], 99: [0, 0.47534, 0, 0, 0.38946], 100: [0, 0.62119, 0, 0, 0.49857], 101: [0, 0.47534, 0, 0, 0.40053], 102: [0.18906, 0.69141, 0, 0, 0.32626], 103: [0.18906, 0.47534, 0, 0, 0.5037], 104: [0.18906, 0.69141, 0, 0, 0.52126], 105: [0, 0.69141, 0, 0, 0.27899], 106: [0, 0.69141, 0, 0, 0.28088], 107: [0, 0.69141, 0, 0, 0.38946], 108: [0, 0.69141, 0, 0, 0.27953], 109: [0, 0.47534, 0, 0, 0.76676], 110: [0, 0.47534, 0, 0, 0.52666], 111: [0, 0.47534, 0, 0, 0.48885], 112: [0.18906, 0.52396, 0, 0, 0.50046], 113: [0.18906, 0.47534, 0, 0, 0.48912], 114: [0, 0.47534, 0, 0, 0.38919], 115: [0, 0.47534, 0, 0, 0.44266], 116: [0, 0.62119, 0, 0, 0.33301], 117: [0, 0.47534, 0, 0, 0.5172], 118: [0, 0.52396, 0, 0, 0.5118], 119: [0, 0.52396, 0, 0, 0.77351], 120: [0.18906, 0.47534, 0, 0, 0.38865], 121: [0.18906, 0.47534, 0, 0, 0.49884], 122: [0.18906, 0.47534, 0, 0, 0.39054], 160: J, 8216: Po, 8217: Po, 58112: [0, 0.62119, 0, 0, 0.49749], 58113: [0, 0.62119, 0, 0, 0.4983], 58114: [0.18906, 0.69141, 0, 0, 0.33328], 58115: [0.18906, 0.69141, 0, 0, 0.32923], 58116: [0.18906, 0.47534, 0, 0, 0.50343], 58117: [0, 0.69141, 0, 0, 0.33301], 58118: [0, 0.62119, 0, 0, 0.33409], 58119: [0, 0.47534, 0, 0, 0.50073] }, "Main-Bold": { 32: J, 33: [0, 0.69444, 0, 0, 0.35], 34: Ro, 35: [0.19444, 0.69444, 0, 0, 0.95833], 36: Tu, 37: [0.05556, 0.75, 0, 0, 0.95833], 38: Oa, 39: Xi, 40: $a, 41: $a, 42: [0, 0.75, 0, 0, 0.575], 43: Ye, 44: [0.19444, 0.15556, 0, 0, 0.31944], 45: id, 46: [0, 0.15556, 0, 0, 0.31944], 47: Ot, 48: He, 49: He, 50: He, 51: He, 52: He, 53: He, 54: He, 55: He, 56: He, 57: He, 58: Su, 59: [0.19444, 0.44444, 0, 0, 0.31944], 60: Ui, 61: Ku, 62: Ui, 63: [0, 0.69444, 0, 0, 0.54305], 64: Oa, 65: Io, 66: [0, 0.68611, 0, 0, 0.81805], 67: Na, 68: [0, 0.68611, 0, 0, 0.88194], 69: wc, 70: [0, 0.68611, 0, 0, 0.72361], 71: [0, 0.68611, 0, 0, 0.90416], 72: Pa, 73: [0, 0.68611, 0, 0, 0.43611], 74: [0, 0.68611, 0, 0, 0.59444], 75: [0, 0.68611, 0, 0, 0.90138], 76: Lu, 77: [0, 0.68611, 0, 0, 1.09166], 78: Pa, 79: [0, 0.68611, 0, 0, 0.86388], 80: [0, 0.68611, 0, 0, 0.78611], 81: [0.19444, 0.68611, 0, 0, 0.86388], 82: [0, 0.68611, 0, 0, 0.8625], 83: [0, 0.68611, 0, 0, 0.63889], 84: [0, 0.68611, 0, 0, 0.8], 85: [0, 0.68611, 0, 0, 0.88472], 86: [0, 0.68611, 0.01597, 0, 0.86944], 87: [0, 0.68611, 0.01597, 0, 1.18888], 88: Io, 89: [0, 0.68611, 0.02875, 0, 0.86944], 90: [0, 0.68611, 0, 0, 0.70277], 91: Ia, 92: Ot, 93: Ia, 94: Pt, 95: [0.31, 0.13444, 0.03194, 0, 0.575], 97: [0, 0.44444, 0, 0, 0.55902], 98: ci, 99: Mu, 100: ci, 101: [0, 0.44444, 0, 0, 0.52708], 102: [0, 0.69444, 0.10903, 0, 0.35139], 103: [0.19444, 0.44444, 0.01597, 0, 0.575], 104: ci, 105: Xi, 106: [0.19444, 0.69444, 0, 0, 0.35139], 107: [0, 0.69444, 0, 0, 0.60694], 108: Xi, 109: [0, 0.44444, 0, 0, 0.95833], 110: ku, 111: Qa, 112: [0.19444, 0.44444, 0, 0, 0.63889], 113: [0.19444, 0.44444, 0, 0, 0.60694], 114: [0, 0.44444, 0, 0, 0.47361], 115: [0, 0.44444, 0, 0, 0.45361], 116: [0, 0.63492, 0, 0, 0.44722], 117: ku, 118: [0, 0.44444, 0.01597, 0, 0.60694], 119: [0, 0.44444, 0.01597, 0, 0.83055], 120: [0, 0.44444, 0, 0, 0.60694], 121: [0.19444, 0.44444, 0.01597, 0, 0.60694], 122: Mu, 123: Ot, 124: Ia, 125: Ot, 126: [0.35, 0.34444, 0, 0, 0.575], 160: J, 163: [0, 0.69444, 0, 0, 0.86853], 168: Pt, 172: [0, 0.44444, 0, 0, 0.76666], 176: Cu, 177: Ye, 184: [0.17014, 0, 0, 0, 0.51111], 198: [0, 0.68611, 0, 0, 1.04166], 215: Ye, 216: [0.04861, 0.73472, 0, 0, 0.89444], 223: Yc, 230: [0, 0.44444, 0, 0, 0.83055], 247: Ye, 248: [0.09722, 0.54167, 0, 0, 0.575], 305: Su, 338: [0, 0.68611, 0, 0, 1.16944], 339: zu, 567: [0.19444, 0.44444, 0, 0, 0.35139], 710: Pt, 711: [0, 0.63194, 0, 0, 0.575], 713: [0, 0.59611, 0, 0, 0.575], 714: Pt, 715: Pt, 728: Pt, 729: Xi, 730: Cu, 732: Pt, 733: Pt, 915: Lu, 916: qo, 920: No, 923: Mc, 926: Cc, 928: Pa, 931: Na, 933: No, 934: Na, 936: No, 937: Na, 8211: [0, 0.44444, 0.03194, 0, 0.575], 8212: [0, 0.44444, 0.03194, 0, 1.14999], 8216: Xi, 8217: Xi, 8220: Ro, 8221: Ro, 8224: Du, 8225: Du, 8242: [0, 0.55556, 0, 0, 0.34444], 8407: [0, 0.72444, 0.15486, 0, 0.575], 8463: kc, 8465: Eu, 8467: [0, 0.69444, 0, 0, 0.47361], 8472: [0.19444, 0.44444, 0, 0, 0.74027], 8476: Eu, 8501: Ho, 8592: nt, 8593: Au, 8594: nt, 8595: Au, 8596: nt, 8597: Ot, 8598: Br, 8599: Br, 8600: Br, 8601: Br, 8636: nt, 8637: nt, 8640: nt, 8641: nt, 8656: nt, 8657: Bu, 8658: nt, 8659: Bu, 8660: nt, 8661: [0.25, 0.75, 0, 0, 0.70277], 8704: ci, 8706: [0, 0.69444, 0.06389, 0, 0.62847], 8707: ci, 8709: Tu, 8711: qo, 8712: Fu, 8715: Fu, 8722: Ye, 8723: Ye, 8725: Ot, 8726: Ot, 8727: Ra, 8728: Vo, 8729: Vo, 8730: [0.18, 0.82, 0, 0, 0.95833], 8733: zu, 8734: [0, 0.44444, 0, 0, 1.14999], 8736: Dr, 8739: Ia, 8741: Ot, 8743: di, 8744: di, 8745: di, 8746: di, 8747: [0.19444, 0.69444, 0.12778, 0, 0.56875], 8764: Ku, 8768: [0.19444, 0.69444, 0, 0, 0.31944], 8771: jo, 8776: [0.02444, 0.52444, 0, 0, 0.89444], 8781: jo, 8801: jo, 8804: It, 8805: It, 8810: $u, 8811: $u, 8826: Ui, 8827: Ui, 8834: Ui, 8835: Ui, 8838: It, 8839: It, 8846: di, 8849: It, 8850: It, 8851: di, 8852: di, 8853: Ye, 8854: Ye, 8855: Ye, 8856: Ye, 8857: Ye, 8866: Ho, 8867: Ho, 8868: Oa, 8869: Oa, 8900: Vo, 8901: [-0.02639, 0.47361, 0, 0, 0.31944], 8902: Ra, 8968: qa, 8969: qa, 8970: qa, 8971: qa, 8994: Ou, 8995: Ou, 9651: Pu, 9657: Ra, 9661: Pu, 9667: Ra, 9711: Br, 9824: Va, 9825: Va, 9826: Va, 9827: Va, 9837: [0, 0.75, 0, 0, 0.44722], 9838: Iu, 9839: Iu, 10216: $a, 10217: $a, 10815: Pa, 10927: It, 10928: It, 57376: _c }, "Main-BoldItalic": { 32: J, 33: [0, 0.69444, 0.11417, 0, 0.38611], 34: Wu, 35: [0.19444, 0.69444, 0.06833, 0, 0.94444], 37: [0.05556, 0.75, 0.12861, 0, 0.94444], 38: [0, 0.69444, 0.08528, 0, 0.88555], 39: ja, 40: [0.25, 0.75, 0.15806, 0, 0.47333], 41: [0.25, 0.75, 0.03306, 0, 0.47333], 42: [0, 0.75, 0.14333, 0, 0.59111], 43: [0.10333, 0.60333, 0.03306, 0, 0.88555], 44: [0.19444, 0.14722, 0, 0, 0.35555], 45: [0, 0.44444, 0.02611, 0, 0.41444], 46: [0, 0.14722, 0, 0, 0.35555], 47: [0.25, 0.75, 0.15806, 0, 0.59111], 48: Nt, 49: Nt, 50: Nt, 51: Nt, 52: Nu, 53: Nt, 54: Nt, 55: Nu, 56: Nt, 57: Nt, 58: [0, 0.44444, 0.06695, 0, 0.35555], 59: [0.19444, 0.44444, 0.06695, 0, 0.35555], 61: [-0.10889, 0.39111, 0.06833, 0, 0.88555], 63: Uo, 64: [0, 0.69444, 0.09208, 0, 0.88555], 65: [0, 0.68611, 0, 0, 0.86555], 66: [0, 0.68611, 0.0992, 0, 0.81666], 67: [0, 0.68611, 0.14208, 0, 0.82666], 68: [0, 0.68611, 0.09062, 0, 0.87555], 69: [0, 0.68611, 0.11431, 0, 0.75666], 70: [0, 0.68611, 0.12903, 0, 0.72722], 71: [0, 0.68611, 0.07347, 0, 0.89527], 72: Wo, 73: [0, 0.68611, 0.15681, 0, 0.47166], 74: [0, 0.68611, 0.145, 0, 0.61055], 75: [0, 0.68611, 0.14208, 0, 0.89499], 76: [0, 0.68611, 0, 0, 0.69777], 77: [0, 0.68611, 0.17208, 0, 1.07277], 78: Wo, 79: [0, 0.68611, 0.09062, 0, 0.85499], 80: [0, 0.68611, 0.0992, 0, 0.78721], 81: [0.19444, 0.68611, 0.09062, 0, 0.85499], 82: [0, 0.68611, 0.02559, 0, 0.85944], 83: [0, 0.68611, 0.11264, 0, 0.64999], 84: [0, 0.68611, 0.12903, 0, 0.7961], 85: [0, 0.68611, 0.17208, 0, 0.88083], 86: [0, 0.68611, 0.18625, 0, 0.86555], 87: [0, 0.68611, 0.18625, 0, 1.15999], 88: [0, 0.68611, 0.15681, 0, 0.86555], 89: [0, 0.68611, 0.19803, 0, 0.86555], 90: [0, 0.68611, 0.14208, 0, 0.70888], 91: [0.25, 0.75, 0.1875, 0, 0.35611], 93: [0.25, 0.75, 0.09972, 0, 0.35611], 94: Vu, 95: [0.31, 0.13444, 0.09811, 0, 0.59111], 97: [0, 0.44444, 0.09426, 0, 0.59111], 98: [0, 0.69444, 0.07861, 0, 0.53222], 99: [0, 0.44444, 0.05222, 0, 0.53222], 100: [0, 0.69444, 0.10861, 0, 0.59111], 101: [0, 0.44444, 0.085, 0, 0.53222], 102: [0.19444, 0.69444, 0.21778, 0, 0.4], 103: Ru, 104: [0, 0.69444, 0.09426, 0, 0.59111], 105: [0, 0.69326, 0.11387, 0, 0.35555], 106: [0.19444, 0.69326, 0.1672, 0, 0.35555], 107: [0, 0.69444, 0.11111, 0, 0.53222], 108: [0, 0.69444, 0.10861, 0, 0.29666], 109: [0, 0.44444, 0.09426, 0, 0.94444], 110: [0, 0.44444, 0.09426, 0, 0.64999], 111: [0, 0.44444, 0.07861, 0, 0.59111], 112: [0.19444, 0.44444, 0.07861, 0, 0.59111], 113: Ru, 114: [0, 0.44444, 0.11111, 0, 0.50167], 115: [0, 0.44444, 0.08167, 0, 0.48694], 116: [0, 0.63492, 0.09639, 0, 0.385], 117: [0, 0.44444, 0.09426, 0, 0.62055], 118: [0, 0.44444, 0.11111, 0, 0.53222], 119: [0, 0.44444, 0.11111, 0, 0.76777], 120: [0, 0.44444, 0.12583, 0, 0.56055], 121: [0.19444, 0.44444, 0.105, 0, 0.56166], 122: [0, 0.44444, 0.13889, 0, 0.49055], 126: [0.35, 0.34444, 0.11472, 0, 0.59111], 160: J, 168: [0, 0.69444, 0.11473, 0, 0.59111], 176: ju, 184: [0.17014, 0, 0, 0, 0.53222], 198: [0, 0.68611, 0.11431, 0, 1.02277], 216: [0.04861, 0.73472, 0.09062, 0, 0.88555], 223: [0.19444, 0.69444, 0.09736, 0, 0.665], 230: qu, 248: [0.09722, 0.54167, 0.09458, 0, 0.59111], 305: [0, 0.44444, 0.09426, 0, 0.35555], 338: [0, 0.68611, 0.11431, 0, 1.14054], 339: qu, 567: [0.19444, 0.44444, 0.04611, 0, 0.385], 710: Vu, 711: [0, 0.63194, 0.08271, 0, 0.59111], 713: [0, 0.59444, 0.10444, 0, 0.59111], 714: [0, 0.69444, 0.08528, 0, 0.59111], 715: [0, 0.69444, 0, 0, 0.59111], 728: [0, 0.69444, 0.10333, 0, 0.59111], 729: ja, 730: ju, 732: Uo, 733: Uo, 915: [0, 0.68611, 0.12903, 0, 0.69777], 916: [0, 0.68611, 0, 0, 0.94444], 920: [0, 0.68611, 0.09062, 0, 0.88555], 923: [0, 0.68611, 0, 0, 0.80666], 926: [0, 0.68611, 0.15092, 0, 0.76777], 928: Wo, 931: [0, 0.68611, 0.11431, 0, 0.82666], 933: Hu, 934: [0, 0.68611, 0.05632, 0, 0.82666], 936: Hu, 937: [0, 0.68611, 0.0992, 0, 0.82666], 8211: [0, 0.44444, 0.09811, 0, 0.59111], 8212: [0, 0.44444, 0.09811, 0, 1.18221], 8216: ja, 8217: ja, 8220: [0, 0.69444, 0.16772, 0, 0.62055], 8221: Wu }, "Main-Italic": { 32: J, 33: Ha, 34: tc, 35: [0.19444, 0.69444, 0.06616, 0, 0.81777], 37: [0.05556, 0.75, 0.13639, 0, 0.81777], 38: [0, 0.69444, 0.09694, 0, 0.76666], 39: Ha, 40: [0.25, 0.75, 0.16194, 0, 0.40889], 41: [0.25, 0.75, 0.03694, 0, 0.40889], 42: [0, 0.75, 0.14917, 0, 0.51111], 43: [0.05667, 0.56167, 0.03694, 0, 0.76666], 44: [0.19444, 0.10556, 0, 0, 0.30667], 45: [0, 0.43056, 0.02826, 0, 0.35778], 46: [0, 0.10556, 0, 0, 0.30667], 47: [0.25, 0.75, 0.16194, 0, 0.51111], 48: Rt, 49: Rt, 50: Rt, 51: Rt, 52: Uu, 53: Rt, 54: Rt, 55: Uu, 56: Rt, 57: Rt, 58: [0, 0.43056, 0.0582, 0, 0.30667], 59: [0.19444, 0.43056, 0.0582, 0, 0.30667], 61: [-0.13313, 0.36687, 0.06616, 0, 0.76666], 63: Yu, 64: [0, 0.69444, 0.09597, 0, 0.76666], 65: [0, 0.68333, 0, 0, 0.74333], 66: [0, 0.68333, 0.10257, 0, 0.70389], 67: [0, 0.68333, 0.14528, 0, 0.71555], 68: [0, 0.68333, 0.09403, 0, 0.755], 69: [0, 0.68333, 0.12028, 0, 0.67833], 70: [0, 0.68333, 0.13305, 0, 0.65277], 71: [0, 0.68333, 0.08722, 0, 0.77361], 72: Wa, 73: [0, 0.68333, 0.15806, 0, 0.38555], 74: [0, 0.68333, 0.14028, 0, 0.525], 75: [0, 0.68333, 0.14528, 0, 0.76888], 76: [0, 0.68333, 0, 0, 0.62722], 77: [0, 0.68333, 0.16389, 0, 0.89666], 78: Wa, 79: Qu, 80: [0, 0.68333, 0.10257, 0, 0.67833], 81: [0.19444, 0.68333, 0.09403, 0, 0.76666], 82: [0, 0.68333, 0.03868, 0, 0.72944], 83: [0, 0.68333, 0.11972, 0, 0.56222], 84: [0, 0.68333, 0.13305, 0, 0.71555], 85: Wa, 86: [0, 0.68333, 0.18361, 0, 0.74333], 87: [0, 0.68333, 0.18361, 0, 0.99888], 88: [0, 0.68333, 0.15806, 0, 0.74333], 89: [0, 0.68333, 0.19383, 0, 0.74333], 90: [0, 0.68333, 0.14528, 0, 0.61333], 91: [0.25, 0.75, 0.1875, 0, 0.30667], 93: [0.25, 0.75, 0.10528, 0, 0.30667], 94: Gu, 95: [0.31, 0.12056, 0.09208, 0, 0.51111], 97: [0, 0.43056, 0.07671, 0, 0.51111], 98: [0, 0.69444, 0.06312, 0, 0.46], 99: [0, 0.43056, 0.05653, 0, 0.46], 100: [0, 0.69444, 0.10333, 0, 0.51111], 101: [0, 0.43056, 0.07514, 0, 0.46], 102: [0.19444, 0.69444, 0.21194, 0, 0.30667], 103: Xu, 104: [0, 0.69444, 0.07671, 0, 0.51111], 105: [0, 0.65536, 0.1019, 0, 0.30667], 106: [0.19444, 0.65536, 0.14467, 0, 0.30667], 107: [0, 0.69444, 0.10764, 0, 0.46], 108: [0, 0.69444, 0.10333, 0, 0.25555], 109: [0, 0.43056, 0.07671, 0, 0.81777], 110: [0, 0.43056, 0.07671, 0, 0.56222], 111: [0, 0.43056, 0.06312, 0, 0.51111], 112: [0.19444, 0.43056, 0.06312, 0, 0.51111], 113: Xu, 114: [0, 0.43056, 0.10764, 0, 0.42166], 115: [0, 0.43056, 0.08208, 0, 0.40889], 116: [0, 0.61508, 0.09486, 0, 0.33222], 117: [0, 0.43056, 0.07671, 0, 0.53666], 118: [0, 0.43056, 0.10764, 0, 0.46], 119: [0, 0.43056, 0.10764, 0, 0.66444], 120: [0, 0.43056, 0.12042, 0, 0.46389], 121: [0.19444, 0.43056, 0.08847, 0, 0.48555], 122: [0, 0.43056, 0.12292, 0, 0.40889], 126: [0.35, 0.31786, 0.11585, 0, 0.51111], 160: J, 168: [0, 0.66786, 0.10474, 0, 0.51111], 176: Zu, 184: [0.17014, 0, 0, 0, 0.46], 198: [0, 0.68333, 0.12028, 0, 0.88277], 216: [0.04861, 0.73194, 0.09403, 0, 0.76666], 223: [0.19444, 0.69444, 0.10514, 0, 0.53666], 230: Ju, 248: [0.09722, 0.52778, 0.09194, 0, 0.51111], 338: [0, 0.68333, 0.12028, 0, 0.98499], 339: Ju, 710: Gu, 711: [0, 0.62847, 0.08295, 0, 0.51111], 713: [0, 0.56167, 0.10333, 0, 0.51111], 714: [0, 0.69444, 0.09694, 0, 0.51111], 715: [0, 0.69444, 0, 0, 0.51111], 728: [0, 0.69444, 0.10806, 0, 0.51111], 729: [0, 0.66786, 0.11752, 0, 0.30667], 730: Zu, 732: [0, 0.66786, 0.11585, 0, 0.51111], 733: Yu, 915: [0, 0.68333, 0.13305, 0, 0.62722], 916: [0, 0.68333, 0, 0, 0.81777], 920: Qu, 923: [0, 0.68333, 0, 0, 0.69222], 926: [0, 0.68333, 0.15294, 0, 0.66444], 928: Wa, 931: [0, 0.68333, 0.12028, 0, 0.71555], 933: ec, 934: [0, 0.68333, 0.05986, 0, 0.71555], 936: ec, 937: [0, 0.68333, 0.10257, 0, 0.71555], 8211: [0, 0.43056, 0.09208, 0, 0.51111], 8212: [0, 0.43056, 0.09208, 0, 1.02222], 8216: Ha, 8217: Ha, 8220: [0, 0.69444, 0.1685, 0, 0.51444], 8221: tc, 8463: La }, "Main-Regular": { 32: J, 33: gt, 34: ge, 35: Uc, 36: Zo, 37: Xc, 38: hi, 39: gt, 40: Ji, 41: Ji, 42: Jc, 43: Ue, 44: [0.19444, 0.10556, 0, 0, 0.27778], 45: [0, 0.43056, 0, 0, 0.33333], 46: [0, 0.10556, 0, 0, 0.27778], 47: bt, 48: We, 49: We, 50: We, 51: We, 52: We, 53: We, 54: We, 55: We, 56: We, 57: We, 58: nc, 59: [0.19444, 0.43056, 0, 0, 0.27778], 60: $t, 61: Ta, 62: $t, 63: ol, 64: hi, 65: pi, 66: [0, 0.68333, 0, 0, 0.70834], 67: Fr, 68: [0, 0.68333, 0, 0, 0.76389], 69: ic, 70: [0, 0.68333, 0, 0, 0.65278], 71: [0, 0.68333, 0, 0, 0.78472], 72: pi, 73: [0, 0.68333, 0, 0, 0.36111], 74: [0, 0.68333, 0, 0, 0.51389], 75: Tr, 76: uc, 77: [0, 0.68333, 0, 0, 0.91667], 78: pi, 79: Tr, 80: ic, 81: [0.19444, 0.68333, 0, 0, 0.77778], 82: [0, 0.68333, 0, 0, 0.73611], 83: [0, 0.68333, 0, 0, 0.55556], 84: Fr, 85: pi, 86: [0, 0.68333, 0.01389, 0, 0.75], 87: [0, 0.68333, 0.01389, 0, 1.02778], 88: pi, 89: [0, 0.68333, 0.025, 0, 0.75], 90: [0, 0.68333, 0, 0, 0.61111], 91: Ua, 92: bt, 93: Ua, 94: ge, 95: [0.31, 0.12056, 0.02778, 0, 0.5], 97: zr, 98: Gi, 99: Xo, 100: Gi, 101: Xo, 102: [0, 0.69444, 0.07778, 0, 0.30556], 103: [0.19444, 0.43056, 0.01389, 0, 0.5], 104: Gi, 105: oc, 106: [0.19444, 0.66786, 0, 0, 0.30556], 107: [0, 0.69444, 0, 0, 0.52778], 108: gt, 109: [0, 0.43056, 0, 0, 0.83334], 110: ac, 111: zr, 112: rc, 113: [0.19444, 0.43056, 0, 0, 0.52778], 114: [0, 0.43056, 0, 0, 0.39167], 115: [0, 0.43056, 0, 0, 0.39445], 116: [0, 0.61508, 0, 0, 0.38889], 117: ac, 118: [0, 0.43056, 0.01389, 0, 0.52778], 119: [0, 0.43056, 0.01389, 0, 0.72222], 120: [0, 0.43056, 0, 0, 0.52778], 121: [0.19444, 0.43056, 0.01389, 0, 0.52778], 122: Xo, 123: bt, 124: Ua, 125: bt, 126: [0.35, 0.31786, 0, 0, 0.5], 160: J, 163: [0, 0.69444, 0, 0, 0.76909], 167: Jo, 168: sc, 172: [0, 0.43056, 0, 0, 0.66667], 176: lc, 177: Ue, 182: Go, 184: al, 198: [0, 0.68333, 0, 0, 0.90278], 215: Ue, 216: [0.04861, 0.73194, 0, 0, 0.77778], 223: ge, 230: [0, 0.43056, 0, 0, 0.72222], 247: Ue, 248: [0.09722, 0.52778, 0, 0, 0.5], 305: nc, 338: [0, 0.68333, 0, 0, 1.01389], 339: mc, 567: [0.19444, 0.43056, 0, 0, 0.30556], 710: ge, 711: [0, 0.62847, 0, 0, 0.5], 713: [0, 0.56778, 0, 0, 0.5], 714: ge, 715: ge, 728: ge, 729: oc, 730: lc, 732: sc, 733: ge, 915: uc, 916: hc, 920: Tr, 923: [0, 0.68333, 0, 0, 0.69445], 926: [0, 0.68333, 0, 0, 0.66667], 928: pi, 931: Fr, 933: Tr, 934: Fr, 936: Tr, 937: Fr, 8211: [0, 0.43056, 0.02778, 0, 0.5], 8212: [0, 0.43056, 0.02778, 0, 1], 8216: gt, 8217: gt, 8220: ge, 8221: ge, 8224: Jo, 8225: Jo, 8230: [0, 0.12, 0, 0, 1.172], 8242: [0, 0.55556, 0, 0, 0.275], 8407: [0, 0.71444, 0.15382, 0, 0.5], 8463: La, 8465: Kr, 8467: [0, 0.69444, 0, 0.11111, 0.41667], 8472: [0.19444, 0.43056, 0, 0.11111, 0.63646], 8476: Kr, 8501: qt, 8592: Le, 8593: cc, 8594: Le, 8595: cc, 8596: Le, 8597: bt, 8598: $r, 8599: $r, 8600: $r, 8601: $r, 8614: [0.011, 0.511, 0, 0, 1], 8617: dc, 8618: dc, 8636: Le, 8637: Le, 8640: Le, 8641: Le, 8652: [0.011, 0.671, 0, 0, 1], 8656: Le, 8657: Go, 8658: Le, 8659: Go, 8660: Le, 8661: [0.25, 0.75, 0, 0, 0.61111], 8704: Gi, 8706: [0, 0.69444, 0.05556, 0.08334, 0.5309], 8707: Gi, 8709: Zo, 8711: hc, 8712: pc, 8715: pc, 8722: Ue, 8723: Ue, 8725: bt, 8726: bt, 8727: Ja, 8728: Yo, 8729: Yo, 8730: [0.2, 0.8, 0, 0, 0.83334], 8733: mc, 8734: Ko, 8736: Dr, 8739: Ua, 8741: bt, 8743: mi, 8744: mi, 8745: mi, 8746: mi, 8747: [0.19444, 0.69444, 0.11111, 0, 0.41667], 8764: Ta, 8768: [0.19444, 0.69444, 0, 0, 0.27778], 8771: Xa, 8773: [-0.022, 0.589, 0, 0, 1], 8776: fc, 8781: Xa, 8784: [-0.133, 0.67, 0, 0, 0.778], 8801: Xa, 8804: ze, 8805: ze, 8810: gc, 8811: gc, 8826: $t, 8827: $t, 8834: $t, 8835: $t, 8838: ze, 8839: ze, 8846: mi, 8849: ze, 8850: ze, 8851: mi, 8852: mi, 8853: Ue, 8854: Ue, 8855: Ue, 8856: Ue, 8857: Ue, 8866: qt, 8867: qt, 8868: hi, 8869: hi, 8872: [0.249, 0.75, 0, 0, 0.867], 8900: Yo, 8901: [-0.05555, 0.44445, 0, 0, 0.27778], 8902: Ja, 8904: [5e-3, 0.505, 0, 0, 0.9], 8942: [0.03, 0.9, 0, 0, 0.278], 8943: [-0.19, 0.31, 0, 0, 1.172], 8945: [-0.1, 0.82, 0, 0, 1.282], 8968: Ga, 8969: Ga, 8970: Ga, 8971: Ga, 8994: bc, 8995: bc, 9136: Za, 9137: Za, 9651: yc, 9657: Ja, 9661: yc, 9667: Ja, 9711: $r, 9824: Ya, 9825: Ya, 9826: Ya, 9827: Ya, 9837: [0, 0.75, 0, 0, 0.38889], 9838: vc, 9839: vc, 10216: Ji, 10217: Ji, 10222: Za, 10223: Za, 10229: [0.011, 0.511, 0, 0, 1.609], 10230: xc, 10231: [0.011, 0.511, 0, 0, 1.859], 10232: [0.024, 0.525, 0, 0, 1.609], 10233: [0.024, 0.525, 0, 0, 1.638], 10234: [0.024, 0.525, 0, 0, 1.858], 10236: xc, 10815: pi, 10927: ze, 10928: ze, 57376: _c }, "Math-BoldItalic": { 32: J, 48: Qa, 49: Qa, 50: Qa, 51: Or, 52: Or, 53: Or, 54: He, 55: Or, 56: He, 57: Or, 65: Io, 66: [0, 0.68611, 0.04835, 0, 0.8664], 67: [0, 0.68611, 0.06979, 0, 0.81694], 68: [0, 0.68611, 0.03194, 0, 0.93812], 69: [0, 0.68611, 0.05451, 0, 0.81007], 70: [0, 0.68611, 0.15972, 0, 0.68889], 71: [0, 0.68611, 0, 0, 0.88673], 72: Sc, 73: [0, 0.68611, 0.07778, 0, 0.51111], 74: [0, 0.68611, 0.10069, 0, 0.63125], 75: [0, 0.68611, 0.06979, 0, 0.97118], 76: wc, 77: [0, 0.68611, 0.11424, 0, 1.14201], 78: [0, 0.68611, 0.11424, 0, 0.95034], 79: [0, 0.68611, 0.03194, 0, 0.83666], 80: [0, 0.68611, 0.15972, 0, 0.72309], 81: [0.19444, 0.68611, 0, 0, 0.86861], 82: [0, 0.68611, 421e-5, 0, 0.87235], 83: [0, 0.68611, 0.05382, 0, 0.69271], 84: [0, 0.68611, 0.15972, 0, 0.63663], 85: [0, 0.68611, 0.11424, 0, 0.80027], 86: [0, 0.68611, 0.25555, 0, 0.67778], 87: [0, 0.68611, 0.15972, 0, 1.09305], 88: [0, 0.68611, 0.07778, 0, 0.94722], 89: [0, 0.68611, 0.25555, 0, 0.67458], 90: [0, 0.68611, 0.06979, 0, 0.77257], 97: [0, 0.44444, 0, 0, 0.63287], 98: [0, 0.69444, 0, 0, 0.52083], 99: [0, 0.44444, 0, 0, 0.51342], 100: [0, 0.69444, 0, 0, 0.60972], 101: [0, 0.44444, 0, 0, 0.55361], 102: [0.19444, 0.69444, 0.11042, 0, 0.56806], 103: [0.19444, 0.44444, 0.03704, 0, 0.5449], 104: kc, 105: [0, 0.69326, 0, 0, 0.4048], 106: [0.19444, 0.69326, 0.0622, 0, 0.47083], 107: [0, 0.69444, 0.01852, 0, 0.6037], 108: [0, 0.69444, 88e-4, 0, 0.34815], 109: [0, 0.44444, 0, 0, 1.0324], 110: [0, 0.44444, 0, 0, 0.71296], 111: Lc, 112: [0.19444, 0.44444, 0, 0, 0.60092], 113: [0.19444, 0.44444, 0.03704, 0, 0.54213], 114: [0, 0.44444, 0.03194, 0, 0.5287], 115: [0, 0.44444, 0, 0, 0.53125], 116: [0, 0.63492, 0, 0, 0.41528], 117: [0, 0.44444, 0, 0, 0.68102], 118: [0, 0.44444, 0.03704, 0, 0.56666], 119: [0, 0.44444, 0.02778, 0, 0.83148], 120: [0, 0.44444, 0, 0, 0.65903], 121: [0.19444, 0.44444, 0.03704, 0, 0.59028], 122: [0, 0.44444, 0.04213, 0, 0.55509], 160: J, 915: [0, 0.68611, 0.15972, 0, 0.65694], 916: qo, 920: [0, 0.68611, 0.03194, 0, 0.86722], 923: Mc, 926: [0, 0.68611, 0.07458, 0, 0.84125], 928: Sc, 931: [0, 0.68611, 0.05451, 0, 0.88507], 933: [0, 0.68611, 0.15972, 0, 0.67083], 934: Cc, 936: [0, 0.68611, 0.11653, 0, 0.71402], 937: [0, 0.68611, 0.04835, 0, 0.8789], 945: [0, 0.44444, 0, 0, 0.76064], 946: [0.19444, 0.69444, 0.03403, 0, 0.65972], 947: [0.19444, 0.44444, 0.06389, 0, 0.59003], 948: [0, 0.69444, 0.03819, 0, 0.52222], 949: [0, 0.44444, 0, 0, 0.52882], 950: [0.19444, 0.69444, 0.06215, 0, 0.50833], 951: [0.19444, 0.44444, 0.03704, 0, 0.6], 952: [0, 0.69444, 0.03194, 0, 0.5618], 953: [0, 0.44444, 0, 0, 0.41204], 954: [0, 0.44444, 0, 0, 0.66759], 955: [0, 0.69444, 0, 0, 0.67083], 956: [0.19444, 0.44444, 0, 0, 0.70787], 957: [0, 0.44444, 0.06898, 0, 0.57685], 958: [0.19444, 0.69444, 0.03021, 0, 0.50833], 959: Lc, 960: [0, 0.44444, 0.03704, 0, 0.68241], 961: Dc, 962: [0.09722, 0.44444, 0.07917, 0, 0.42361], 963: [0, 0.44444, 0.03704, 0, 0.68588], 964: [0, 0.44444, 0.13472, 0, 0.52083], 965: [0, 0.44444, 0.03704, 0, 0.63055], 966: [0.19444, 0.44444, 0, 0, 0.74722], 967: [0.19444, 0.44444, 0, 0, 0.71805], 968: [0.19444, 0.69444, 0.03704, 0, 0.75833], 969: [0, 0.44444, 0.03704, 0, 0.71782], 977: [0, 0.69444, 0, 0, 0.69155], 981: [0.19444, 0.69444, 0, 0, 0.7125], 982: [0, 0.44444, 0.03194, 0, 0.975], 1009: Dc, 1013: [0, 0.44444, 0, 0, 0.48333], 57649: [0, 0.44444, 0, 0, 0.39352], 57911: [0.19444, 0.44444, 0, 0, 0.43889] }, "Math-Italic": { 32: J, 48: zr, 49: zr, 50: zr, 51: Pr, 52: Pr, 53: Pr, 54: We, 55: Pr, 56: We, 57: Pr, 65: [0, 0.68333, 0, 0.13889, 0.75], 66: [0, 0.68333, 0.05017, 0.08334, 0.75851], 67: [0, 0.68333, 0.07153, 0.08334, 0.71472], 68: [0, 0.68333, 0.02778, 0.05556, 0.82792], 69: [0, 0.68333, 0.05764, 0.08334, 0.7382], 70: [0, 0.68333, 0.13889, 0.08334, 0.64306], 71: [0, 0.68333, 0, 0.08334, 0.78625], 72: Ac, 73: [0, 0.68333, 0.07847, 0.11111, 0.43958], 74: [0, 0.68333, 0.09618, 0.16667, 0.55451], 75: [0, 0.68333, 0.07153, 0.05556, 0.84931], 76: [0, 0.68333, 0, 0.02778, 0.68056], 77: [0, 0.68333, 0.10903, 0.08334, 0.97014], 78: [0, 0.68333, 0.10903, 0.08334, 0.80347], 79: Ec, 80: [0, 0.68333, 0.13889, 0.08334, 0.64201], 81: [0.19444, 0.68333, 0, 0.08334, 0.79056], 82: [0, 0.68333, 773e-5, 0.08334, 0.75929], 83: [0, 0.68333, 0.05764, 0.08334, 0.6132], 84: [0, 0.68333, 0.13889, 0.08334, 0.58438], 85: [0, 0.68333, 0.10903, 0.02778, 0.68278], 86: [0, 0.68333, 0.22222, 0, 0.58333], 87: [0, 0.68333, 0.13889, 0, 0.94445], 88: [0, 0.68333, 0.07847, 0.08334, 0.82847], 89: [0, 0.68333, 0.22222, 0, 0.58056], 90: [0, 0.68333, 0.07153, 0.08334, 0.68264], 97: [0, 0.43056, 0, 0, 0.52859], 98: [0, 0.69444, 0, 0, 0.42917], 99: [0, 0.43056, 0, 0.05556, 0.43276], 100: [0, 0.69444, 0, 0.16667, 0.52049], 101: [0, 0.43056, 0, 0.05556, 0.46563], 102: [0.19444, 0.69444, 0.10764, 0.16667, 0.48959], 103: [0.19444, 0.43056, 0.03588, 0.02778, 0.47697], 104: [0, 0.69444, 0, 0, 0.57616], 105: [0, 0.65952, 0, 0, 0.34451], 106: [0.19444, 0.65952, 0.05724, 0, 0.41181], 107: [0, 0.69444, 0.03148, 0, 0.5206], 108: [0, 0.69444, 0.01968, 0.08334, 0.29838], 109: [0, 0.43056, 0, 0, 0.87801], 110: [0, 0.43056, 0, 0, 0.60023], 111: Bc, 112: [0.19444, 0.43056, 0, 0.08334, 0.50313], 113: [0.19444, 0.43056, 0.03588, 0.08334, 0.44641], 114: [0, 0.43056, 0.02778, 0.05556, 0.45116], 115: [0, 0.43056, 0, 0.05556, 0.46875], 116: [0, 0.61508, 0, 0.08334, 0.36111], 117: [0, 0.43056, 0, 0.02778, 0.57246], 118: [0, 0.43056, 0.03588, 0.02778, 0.48472], 119: [0, 0.43056, 0.02691, 0.08334, 0.71592], 120: [0, 0.43056, 0, 0.02778, 0.57153], 121: [0.19444, 0.43056, 0.03588, 0.05556, 0.49028], 122: [0, 0.43056, 0.04398, 0.05556, 0.46505], 160: J, 915: [0, 0.68333, 0.13889, 0.08334, 0.61528], 916: [0, 0.68333, 0, 0.16667, 0.83334], 920: Ec, 923: [0, 0.68333, 0, 0.16667, 0.69445], 926: [0, 0.68333, 0.07569, 0.08334, 0.74236], 928: Ac, 931: [0, 0.68333, 0.05764, 0.08334, 0.77986], 933: [0, 0.68333, 0.13889, 0.05556, 0.58333], 934: [0, 0.68333, 0, 0.08334, 0.66667], 936: [0, 0.68333, 0.11, 0.05556, 0.61222], 937: [0, 0.68333, 0.05017, 0.08334, 0.7724], 945: [0, 0.43056, 37e-4, 0.02778, 0.6397], 946: [0.19444, 0.69444, 0.05278, 0.08334, 0.56563], 947: [0.19444, 0.43056, 0.05556, 0, 0.51773], 948: [0, 0.69444, 0.03785, 0.05556, 0.44444], 949: [0, 0.43056, 0, 0.08334, 0.46632], 950: [0.19444, 0.69444, 0.07378, 0.08334, 0.4375], 951: [0.19444, 0.43056, 0.03588, 0.05556, 0.49653], 952: [0, 0.69444, 0.02778, 0.08334, 0.46944], 953: [0, 0.43056, 0, 0.05556, 0.35394], 954: [0, 0.43056, 0, 0, 0.57616], 955: [0, 0.69444, 0, 0, 0.58334], 956: [0.19444, 0.43056, 0, 0.02778, 0.60255], 957: [0, 0.43056, 0.06366, 0.02778, 0.49398], 958: [0.19444, 0.69444, 0.04601, 0.11111, 0.4375], 959: Bc, 960: [0, 0.43056, 0.03588, 0, 0.57003], 961: Tc, 962: [0.09722, 0.43056, 0.07986, 0.08334, 0.36285], 963: [0, 0.43056, 0.03588, 0, 0.57141], 964: [0, 0.43056, 0.1132, 0.02778, 0.43715], 965: [0, 0.43056, 0.03588, 0.02778, 0.54028], 966: [0.19444, 0.43056, 0, 0.08334, 0.65417], 967: [0.19444, 0.43056, 0, 0.05556, 0.62569], 968: [0.19444, 0.69444, 0.03588, 0.11111, 0.65139], 969: [0, 0.43056, 0.03588, 0, 0.62245], 977: [0, 0.69444, 0, 0.08334, 0.59144], 981: [0.19444, 0.69444, 0, 0.08334, 0.59583], 982: [0, 0.43056, 0.02778, 0, 0.82813], 1009: Tc, 1013: [0, 0.43056, 0, 0.05556, 0.4059], 57649: [0, 0.43056, 0, 0.02778, 0.32246], 57911: [0.19444, 0.43056, 0, 0.08334, 0.38403] }, "SansSerif-Bold": { 32: J, 33: [0, 0.69444, 0, 0, 0.36667], 34: il, 35: [0.19444, 0.69444, 0, 0, 0.91667], 36: [0.05556, 0.75, 0, 0, 0.55], 37: [0.05556, 0.75, 0, 0, 1.02912], 38: [0, 0.69444, 0, 0, 0.83056], 39: en, 40: Fc, 41: Fc, 42: [0, 0.75, 0, 0, 0.55], 43: [0.11667, 0.61667, 0, 0, 0.85556], 44: [0.10556, 0.13056, 0, 0, 0.30556], 45: [0, 0.45833, 0, 0, 0.36667], 46: [0, 0.13056, 0, 0, 0.30556], 47: [0.25, 0.75, 0, 0, 0.55], 48: ke, 49: ke, 50: ke, 51: ke, 52: ke, 53: ke, 54: ke, 55: ke, 56: ke, 57: ke, 58: [0, 0.45833, 0, 0, 0.30556], 59: [0.10556, 0.45833, 0, 0, 0.30556], 61: [-0.09375, 0.40625, 0, 0, 0.85556], 63: zc, 64: yt, 65: yt, 66: yt, 67: Qo, 68: Vt, 69: [0, 0.69444, 0, 0, 0.64167], 70: qt, 71: yt, 72: Vt, 73: [0, 0.69444, 0, 0, 0.33056], 74: zc, 75: Kc, 76: Nc, 77: [0, 0.69444, 0, 0, 0.97778], 78: Vt, 79: Vt, 80: Qo, 81: [0.10556, 0.69444, 0, 0, 0.79445], 82: Qo, 83: qt, 84: yt, 85: Kc, 86: [0, 0.69444, 0.01528, 0, 0.73334], 87: [0, 0.69444, 0.01528, 0, 1.03889], 88: yt, 89: [0, 0.69444, 0.0275, 0, 0.73334], 90: Rc, 91: $c, 93: $c, 94: ke, 95: [0.35, 0.10833, 0.03056, 0, 0.55], 97: [0, 0.45833, 0, 0, 0.525], 98: el, 99: [0, 0.45833, 0, 0, 0.48889], 100: el, 101: [0, 0.45833, 0, 0, 0.51111], 102: [0, 0.69444, 0.07639, 0, 0.33611], 103: [0.19444, 0.45833, 0.01528, 0, 0.55], 104: el, 105: Oc, 106: [0.19444, 0.69444, 0, 0, 0.28611], 107: [0, 0.69444, 0, 0, 0.53056], 108: Oc, 109: [0, 0.45833, 0, 0, 0.86667], 110: Ic, 111: [0, 0.45833, 0, 0, 0.55], 112: Pc, 113: Pc, 114: [0, 0.45833, 0.01528, 0, 0.37222], 115: [0, 0.45833, 0, 0, 0.42167], 116: [0, 0.58929, 0, 0, 0.40417], 117: Ic, 118: [0, 0.45833, 0.01528, 0, 0.5], 119: [0, 0.45833, 0.01528, 0, 0.74445], 120: [0, 0.45833, 0, 0, 0.5], 121: [0.19444, 0.45833, 0.01528, 0, 0.5], 122: [0, 0.45833, 0, 0, 0.47639], 126: [0.35, 0.34444, 0, 0, 0.55], 160: J, 168: ke, 176: yt, 180: ke, 184: [0.17014, 0, 0, 0, 0.48889], 305: [0, 0.45833, 0, 0, 0.25556], 567: [0.19444, 0.45833, 0, 0, 0.28611], 710: ke, 711: [0, 0.63542, 0, 0, 0.55], 713: [0, 0.63778, 0, 0, 0.55], 728: ke, 729: en, 730: yt, 732: ke, 733: ke, 915: Nc, 916: [0, 0.69444, 0, 0, 0.91667], 920: tl, 923: Rc, 926: yt, 928: Vt, 931: Vt, 933: tl, 934: Vt, 936: tl, 937: Vt, 8211: [0, 0.45833, 0.03056, 0, 0.55], 8212: [0, 0.45833, 0.03056, 0, 1.10001], 8216: en, 8217: en, 8220: il, 8221: il }, "SansSerif-Italic": { 32: J, 33: [0, 0.69444, 0.05733, 0, 0.31945], 34: Wc, 35: [0.19444, 0.69444, 0.05087, 0, 0.83334], 36: [0.05556, 0.75, 0.11156, 0, 0.5], 37: [0.05556, 0.75, 0.03126, 0, 0.83334], 38: [0, 0.69444, 0.03058, 0, 0.75834], 39: nl, 40: [0.25, 0.75, 0.13164, 0, 0.38889], 41: [0.25, 0.75, 0.02536, 0, 0.38889], 42: [0, 0.75, 0.11775, 0, 0.5], 43: [0.08333, 0.58333, 0.02536, 0, 0.77778], 44: Gc, 45: [0, 0.44444, 0.01946, 0, 0.33333], 46: Zc, 47: [0.25, 0.75, 0.13164, 0, 0.5], 48: ot, 49: ot, 50: ot, 51: ot, 52: ot, 53: ot, 54: ot, 55: ot, 56: ot, 57: ot, 58: [0, 0.44444, 0.02502, 0, 0.27778], 59: [0.125, 0.44444, 0.02502, 0, 0.27778], 61: [-0.13, 0.37, 0.05087, 0, 0.77778], 63: [0, 0.69444, 0.11809, 0, 0.47222], 64: [0, 0.69444, 0.07555, 0, 0.66667], 65: vt, 66: [0, 0.69444, 0.08293, 0, 0.66667], 67: [0, 0.69444, 0.11983, 0, 0.63889], 68: [0, 0.69444, 0.07555, 0, 0.72223], 69: [0, 0.69444, 0.11983, 0, 0.59722], 70: [0, 0.69444, 0.13372, 0, 0.56945], 71: [0, 0.69444, 0.11983, 0, 0.66667], 72: rl, 73: [0, 0.69444, 0.13372, 0, 0.27778], 74: [0, 0.69444, 0.08094, 0, 0.47222], 75: [0, 0.69444, 0.11983, 0, 0.69445], 76: ll, 77: [0, 0.69444, 0.08094, 0, 0.875], 78: rl, 79: [0, 0.69444, 0.07555, 0, 0.73611], 80: [0, 0.69444, 0.08293, 0, 0.63889], 81: [0.125, 0.69444, 0.07555, 0, 0.73611], 82: [0, 0.69444, 0.08293, 0, 0.64584], 83: [0, 0.69444, 0.09205, 0, 0.55556], 84: [0, 0.69444, 0.13372, 0, 0.68056], 85: [0, 0.69444, 0.08094, 0, 0.6875], 86: [0, 0.69444, 0.1615, 0, 0.66667], 87: [0, 0.69444, 0.1615, 0, 0.94445], 88: [0, 0.69444, 0.13372, 0, 0.66667], 89: [0, 0.69444, 0.17261, 0, 0.66667], 90: [0, 0.69444, 0.11983, 0, 0.61111], 91: [0.25, 0.75, 0.15942, 0, 0.28889], 93: [0.25, 0.75, 0.08719, 0, 0.28889], 94: qc, 95: [0.35, 0.09444, 0.08616, 0, 0.5], 97: [0, 0.44444, 981e-5, 0, 0.48056], 98: [0, 0.69444, 0.03057, 0, 0.51667], 99: [0, 0.44444, 0.08336, 0, 0.44445], 100: [0, 0.69444, 0.09483, 0, 0.51667], 101: [0, 0.44444, 0.06778, 0, 0.44445], 102: [0, 0.69444, 0.21705, 0, 0.30556], 103: [0.19444, 0.44444, 0.10836, 0, 0.5], 104: [0, 0.69444, 0.01778, 0, 0.51667], 105: [0, 0.67937, 0.09718, 0, 0.23889], 106: [0.19444, 0.67937, 0.09162, 0, 0.26667], 107: [0, 0.69444, 0.08336, 0, 0.48889], 108: [0, 0.69444, 0.09483, 0, 0.23889], 109: [0, 0.44444, 0.01778, 0, 0.79445], 110: [0, 0.44444, 0.01778, 0, 0.51667], 111: [0, 0.44444, 0.06613, 0, 0.5], 112: [0.19444, 0.44444, 0.0389, 0, 0.51667], 113: [0.19444, 0.44444, 0.04169, 0, 0.51667], 114: [0, 0.44444, 0.10836, 0, 0.34167], 115: [0, 0.44444, 0.0778, 0, 0.38333], 116: [0, 0.57143, 0.07225, 0, 0.36111], 117: [0, 0.44444, 0.04169, 0, 0.51667], 118: [0, 0.44444, 0.10836, 0, 0.46111], 119: [0, 0.44444, 0.10836, 0, 0.68334], 120: [0, 0.44444, 0.09169, 0, 0.46111], 121: [0.19444, 0.44444, 0.10836, 0, 0.46111], 122: [0, 0.44444, 0.08752, 0, 0.43472], 126: [0.35, 0.32659, 0.08826, 0, 0.5], 160: J, 168: [0, 0.67937, 0.06385, 0, 0.5], 176: Vc, 184: al, 305: [0, 0.44444, 0.04169, 0, 0.23889], 567: [0.19444, 0.44444, 0.04169, 0, 0.26667], 710: qc, 711: [0, 0.63194, 0.08432, 0, 0.5], 713: [0, 0.60889, 0.08776, 0, 0.5], 714: jc, 715: ge, 728: [0, 0.69444, 0.09483, 0, 0.5], 729: [0, 0.67937, 0.07774, 0, 0.27778], 730: Vc, 732: [0, 0.67659, 0.08826, 0, 0.5], 733: jc, 915: [0, 0.69444, 0.13372, 0, 0.54167], 916: ad, 920: [0, 0.69444, 0.07555, 0, 0.77778], 923: qt, 926: [0, 0.69444, 0.12816, 0, 0.66667], 928: rl, 931: [0, 0.69444, 0.11983, 0, 0.72222], 933: Hc, 934: [0, 0.69444, 0.04603, 0, 0.72222], 936: Hc, 937: [0, 0.69444, 0.08293, 0, 0.72222], 8211: [0, 0.44444, 0.08616, 0, 0.5], 8212: [0, 0.44444, 0.08616, 0, 1], 8216: nl, 8217: nl, 8220: [0, 0.69444, 0.14205, 0, 0.5], 8221: Wc }, "SansSerif-Regular": { 32: J, 33: [0, 0.69444, 0, 0, 0.31945], 34: ge, 35: Uc, 36: Zo, 37: Xc, 38: [0, 0.69444, 0, 0, 0.75834], 39: gt, 40: Ji, 41: Ji, 42: Jc, 43: Ue, 44: Gc, 45: [0, 0.44444, 0, 0, 0.33333], 46: Zc, 47: bt, 48: lt, 49: lt, 50: lt, 51: lt, 52: lt, 53: lt, 54: lt, 55: lt, 56: lt, 57: lt, 58: [0, 0.44444, 0, 0, 0.27778], 59: [0.125, 0.44444, 0, 0, 0.27778], 61: [-0.13, 0.37, 0, 0, 0.77778], 63: ol, 64: vt, 65: vt, 66: vt, 67: ci, 68: [0, 0.69444, 0, 0, 0.72223], 69: Yc, 70: [0, 0.69444, 0, 0, 0.56945], 71: vt, 72: sl, 73: gt, 74: ol, 75: [0, 0.69444, 0, 0, 0.69445], 76: ll, 77: [0, 0.69444, 0, 0, 0.875], 78: sl, 79: [0, 0.69444, 0, 0, 0.73611], 80: ci, 81: [0.125, 0.69444, 0, 0, 0.73611], 82: [0, 0.69444, 0, 0, 0.64584], 83: Gi, 84: [0, 0.69444, 0, 0, 0.68056], 85: [0, 0.69444, 0, 0, 0.6875], 86: [0, 0.69444, 0.01389, 0, 0.66667], 87: [0, 0.69444, 0.01389, 0, 0.94445], 88: vt, 89: [0, 0.69444, 0.025, 0, 0.66667], 90: qt, 91: Qc, 93: Qc, 94: ge, 95: [0.35, 0.09444, 0.02778, 0, 0.5], 97: [0, 0.44444, 0, 0, 0.48056], 98: ul, 99: ed, 100: ul, 101: ed, 102: [0, 0.69444, 0.06944, 0, 0.30556], 103: [0.19444, 0.44444, 0.01389, 0, 0.5], 104: ul, 105: [0, 0.67937, 0, 0, 0.23889], 106: [0.19444, 0.67937, 0, 0, 0.26667], 107: [0, 0.69444, 0, 0, 0.48889], 108: [0, 0.69444, 0, 0, 0.23889], 109: [0, 0.44444, 0, 0, 0.79445], 110: rd, 111: [0, 0.44444, 0, 0, 0.5], 112: td, 113: td, 114: [0, 0.44444, 0.01389, 0, 0.34167], 115: id, 116: [0, 0.57143, 0, 0, 0.36111], 117: rd, 118: [0, 0.44444, 0.01389, 0, 0.46111], 119: [0, 0.44444, 0.01389, 0, 0.68334], 120: [0, 0.44444, 0, 0, 0.46111], 121: [0.19444, 0.44444, 0.01389, 0, 0.46111], 122: [0, 0.44444, 0, 0, 0.43472], 126: [0.35, 0.32659, 0, 0, 0.5], 160: J, 168: [0, 0.67937, 0, 0, 0.5], 176: vt, 184: al, 305: [0, 0.44444, 0, 0, 0.23889], 567: [0.19444, 0.44444, 0, 0, 0.26667], 710: ge, 711: [0, 0.63194, 0, 0, 0.5], 713: [0, 0.60889, 0, 0, 0.5], 714: ge, 715: ge, 728: ge, 729: [0, 0.67937, 0, 0, 0.27778], 730: vt, 732: [0, 0.67659, 0, 0, 0.5], 733: ge, 915: ll, 916: ad, 920: hi, 923: qt, 926: vt, 928: sl, 931: Kr, 933: hi, 934: Kr, 936: hi, 937: Kr, 8211: [0, 0.44444, 0.02778, 0, 0.5], 8212: [0, 0.44444, 0.02778, 0, 1], 8216: gt, 8217: gt, 8220: ge, 8221: ge }, "Script-Regular": { 32: J, 65: [0, 0.7, 0.22925, 0, 0.80253], 66: [0, 0.7, 0.04087, 0, 0.90757], 67: [0, 0.7, 0.1689, 0, 0.66619], 68: [0, 0.7, 0.09371, 0, 0.77443], 69: [0, 0.7, 0.18583, 0, 0.56162], 70: [0, 0.7, 0.13634, 0, 0.89544], 71: [0, 0.7, 0.17322, 0, 0.60961], 72: [0, 0.7, 0.29694, 0, 0.96919], 73: [0, 0.7, 0.19189, 0, 0.80907], 74: [0.27778, 0.7, 0.19189, 0, 1.05159], 75: [0, 0.7, 0.31259, 0, 0.91364], 76: [0, 0.7, 0.19189, 0, 0.87373], 77: [0, 0.7, 0.15981, 0, 1.08031], 78: [0, 0.7, 0.3525, 0, 0.9015], 79: [0, 0.7, 0.08078, 0, 0.73787], 80: [0, 0.7, 0.08078, 0, 1.01262], 81: [0, 0.7, 0.03305, 0, 0.88282], 82: [0, 0.7, 0.06259, 0, 0.85], 83: [0, 0.7, 0.19189, 0, 0.86767], 84: [0, 0.7, 0.29087, 0, 0.74697], 85: [0, 0.7, 0.25815, 0, 0.79996], 86: [0, 0.7, 0.27523, 0, 0.62204], 87: [0, 0.7, 0.27523, 0, 0.80532], 88: [0, 0.7, 0.26006, 0, 0.94445], 89: [0, 0.7, 0.2939, 0, 0.70961], 90: [0, 0.7, 0.24037, 0, 0.8212], 160: J }, "Size1-Regular": { 32: J, 40: nd, 41: nd, 47: od, 91: ld, 92: od, 93: ld, 123: sd, 125: sd, 160: J, 710: tn, 732: tn, 770: tn, 771: tn, 8214: [-99e-5, 0.601, 0, 0, 0.77778], 8593: ud, 8595: ud, 8657: cd, 8659: cd, 8719: dd, 8720: dd, 8721: [0.25001, 0.75, 0, 0, 1.05556], 8730: [0.35001, 0.85, 0, 0, 1], 8739: [-599e-5, 0.606, 0, 0, 0.33333], 8741: [-599e-5, 0.606, 0, 0, 0.55556], 8747: pd, 8748: hd, 8749: hd, 8750: pd, 8896: Zi, 8897: Zi, 8898: Zi, 8899: Zi, 8968: Yi, 8969: Yi, 8970: Yi, 8971: Yi, 9168: hl, 10216: Yi, 10217: Yi, 10752: cl, 10753: cl, 10754: cl, 10756: Zi, 10758: Zi }, "Size2-Regular": { 32: J, 40: md, 41: md, 47: fd, 91: gd, 92: fd, 93: gd, 123: bd, 125: bd, 160: J, 710: rn, 732: rn, 770: rn, 771: rn, 8719: yd, 8720: yd, 8721: [0.55001, 1.05, 0, 0, 1.44445], 8730: [0.65002, 1.15, 0, 0, 1], 8747: xd, 8748: vd, 8749: vd, 8750: xd, 8896: Qi, 8897: Qi, 8898: Qi, 8899: Qi, 8968: an, 8969: an, 8970: an, 8971: an, 10216: _d, 10217: _d, 10752: dl, 10753: dl, 10754: dl, 10756: Qi, 10758: Qi }, "Size3-Regular": { 32: J, 40: wd, 41: wd, 47: kd, 91: Md, 92: kd, 93: Md, 123: nn, 125: nn, 160: J, 710: on, 732: on, 770: on, 771: on, 8730: [0.95003, 1.45, 0, 0, 1], 8968: ln, 8969: ln, 8970: ln, 8971: ln, 10216: nn, 10217: nn }, "Size4-Regular": { 32: J, 40: Sd, 41: Sd, 47: Cd, 91: Ld, 92: Cd, 93: Ld, 123: sn, 125: sn, 160: J, 710: un, 732: un, 770: un, 771: un, 8730: [1.25003, 1.75, 0, 0, 1], 8968: cn, 8969: cn, 8970: cn, 8971: cn, 9115: dn, 9116: Dd, 9117: dn, 9118: dn, 9119: Dd, 9120: dn, 9121: hn, 9122: hl, 9123: hn, 9124: hn, 9125: hl, 9126: hn, 9127: Ed, 9128: Ad, 9129: Bd, 9130: [0, 0.3, 0, 0, 0.88889], 9131: Ed, 9132: Ad, 9133: Bd, 9143: [0.88502, 0.915, 0, 0, 1.05556], 10216: sn, 10217: sn, 57344: Td, 57345: Td, 57680: pn, 57681: pn, 57682: pn, 57683: pn }, "Typewriter-Regular": { 32: Kd, 33: z, 34: z, 35: z, 36: Qe, 37: Qe, 38: z, 39: z, 40: Qe, 41: Qe, 42: [0, 0.52083, 0, 0, 0.525], 43: Fd, 44: [0.13889, 0.125, 0, 0, 0.525], 45: Fd, 46: [0, 0.125, 0, 0, 0.525], 47: Qe, 48: z, 49: z, 50: z, 51: z, 52: z, 53: z, 54: z, 55: z, 56: z, 57: z, 58: Be, 59: [0.13889, 0.43056, 0, 0, 0.525], 60: zd, 61: [-0.19549, 0.41562, 0, 0, 0.525], 62: zd, 63: z, 64: z, 65: z, 66: z, 67: z, 68: z, 69: z, 70: z, 71: z, 72: z, 73: z, 74: z, 75: z, 76: z, 77: z, 78: z, 79: z, 80: z, 81: [0.13889, 0.61111, 0, 0, 0.525], 82: z, 83: z, 84: z, 85: z, 86: z, 87: z, 88: z, 89: z, 90: z, 91: Qe, 92: Qe, 93: Qe, 94: z, 95: [0.09514, 0, 0, 0, 0.525], 96: z, 97: Be, 98: z, 99: Be, 100: z, 101: Be, 102: z, 103: Ir, 104: z, 105: z, 106: [0.22222, 0.61111, 0, 0, 0.525], 107: z, 108: z, 109: Be, 110: Be, 111: Be, 112: Ir, 113: Ir, 114: Be, 115: Be, 116: [0, 0.55358, 0, 0, 0.525], 117: Be, 118: Be, 119: Be, 120: Be, 121: Ir, 122: Be, 123: Qe, 124: Qe, 125: Qe, 126: z, 127: z, 160: Kd, 176: z, 184: [0.19445, 0, 0, 0, 0.525], 305: Be, 567: Ir, 711: [0, 0.56597, 0, 0, 0.525], 713: [0, 0.56555, 0, 0, 0.525], 714: z, 715: z, 728: z, 730: z, 770: z, 771: z, 776: z, 915: z, 916: z, 920: z, 923: z, 926: z, 928: z, 931: z, 933: z, 934: z, 936: z, 937: z, 8216: z, 8217: z, 8242: z, 9251: [0.11111, 0.21944, 0, 0, 0.525] } }, $m = /[\u3040-\u309F]|[\u30A0-\u30FF]|[\u4E00-\u9FAF]|[\uAC00-\uD7AF]/, xr = 10, it = 0.25, Om = 1.2, Ct = 0.431, $d = { slant: [0.25, 0.25, 0.25], space: [0, 0, 0], stretch: [0, 0, 0], shrink: [0, 0, 0], xHeight: [Ct, Ct, Ct], quad: [1, 1.171, 1.472], extraSpace: [0, 0, 0], num1: [0.5, 0.732, 0.925], num2: [0.394, 0.384, 0.5], num3: [0.444, 0.471, 0.504], denom1: [0.686, 0.752, 1.025], denom2: [0.345, 0.344, 0.532], sup1: [0.413, 0.503, 0.504], sup2: [0.363, 0.431, 0.404], sup3: [0.289, 0.286, 0.294], sub1: [0.15, 0.143, 0.2], sub2: [0.247, 0.286, 0.4], supDrop: [0.386, 0.353, 0.494], subDrop: [0.05, 0.071, 0.1], delim1: [2.39, 1.7, 1.98], delim2: [1.01, 1.157, 1.42], axisHeight: [it, it, it], defaultRuleThickness: [0.04, 0.049, 0.049], bigOpSpacing1: [0.111, 0.111, 0.111], bigOpSpacing2: [0.166, 0.166, 0.166], bigOpSpacing3: [0.2, 0.2, 0.2], bigOpSpacing4: [0.6, 0.611, 0.611], bigOpSpacing5: [0.1, 0.143, 0.143], sqrtRuleThickness: [0.04, 0.04, 0.04] }, Il = [0, 0.5, 0.7, 0.8, 0.9, 1, 1.2, 1.44, 1.728, 2.074, 2.488], _s = 5, Od = { " ": " ", "​": " ", Å: "A", Ç: "C", Ð: "D", Þ: "o", å: "a", ç: "c", ð: "d", þ: "o", А: "A", Б: "B", В: "B", Г: "F", Д: "A", Е: "E", Ж: "K", З: "3", И: "N", Й: "N", К: "K", Л: "N", М: "M", Н: "H", О: "O", П: "N", Р: "P", С: "C", Т: "T", У: "y", Ф: "O", Х: "X", Ц: "U", Ч: "h", Ш: "W", Щ: "W", Ъ: "B", Ы: "X", Ь: "B", Э: "3", Ю: "X", Я: "R", а: "a", б: "b", в: "a", г: "r", д: "y", е: "e", ж: "m", з: "e", и: "n", й: "n", к: "n", л: "n", м: "m", н: "n", о: "o", п: "n", р: "p", с: "c", т: "o", у: "y", ф: "b", х: "x", ц: "n", ч: "n", ш: "w", щ: "w", ъ: "a", ы: "m", ь: "a", э: "e", ю: "m", я: "r" };
function sr(e, t) {
  e === void 0 && (e = 77);
  let i = Km[t][e];
  if (i) return { defaultMetrics: !1, depth: i[0], height: i[1], italic: i[2], skew: i[3], width: i[4] };
  if (e === 11034) return { defaultMetrics: !0, depth: 0.2, height: 0.8, italic: 0, skew: 0, width: 0.8 };
  let r = String.fromCodePoint(e);
  if (r in Od) e = Od[r].codePointAt(0);
  else if ($m.test(r)) return e = 77, { defaultMetrics: !0, depth: 0.2, height: 0.9, italic: 0, skew: 0, width: 1 };
  return { defaultMetrics: !0, depth: 0.2, height: 0.7, italic: 0, skew: 0, width: 0.8 };
}
var Nl = { overrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], overleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], underrightarrow: [["rightarrow"], 0.888, 522, "xMaxYMin"], underleftarrow: [["leftarrow"], 0.888, 522, "xMinYMin"], xrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"], longrightarrow: [["rightarrow"], 1.469, 522, "xMaxYMin"], xleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"], longleftarrow: [["leftarrow"], 1.469, 522, "xMinYMin"], Overrightarrow: [["doublerightarrow"], 0.888, 560, "xMaxYMin"], xRightarrow: [["doublerightarrow"], 1.526, 560, "xMaxYMin"], xLeftarrow: [["doubleleftarrow"], 1.526, 560, "xMinYMin"], overleftharpoon: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoonup: [["leftharpoon"], 0.888, 522, "xMinYMin"], xleftharpoondown: [["leftharpoondown"], 0.888, 522, "xMinYMin"], overrightharpoon: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoonup: [["rightharpoon"], 0.888, 522, "xMaxYMin"], xrightharpoondown: [["rightharpoondown"], 0.888, 522, "xMaxYMin"], xlongequal: [["longequal"], 0.888, 334, "xMinYMin"], xtwoheadleftarrow: [["twoheadleftarrow"], 0.888, 334, "xMinYMin"], xtwoheadrightarrow: [["twoheadrightarrow"], 0.888, 334, "xMaxYMin"], overleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], overbrace: [["leftbrace", "midbrace", "rightbrace"], 1.6, 548], underbrace: [["leftbraceunder", "midbraceunder", "rightbraceunder"], 1.6, 548], underleftrightarrow: [["leftarrow", "rightarrow"], 0.888, 522], xleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522], longleftrightarrow: [["leftarrow", "rightarrow"], 1.75, 522], xLeftrightarrow: [["doubleleftarrow", "doublerightarrow"], 1.75, 560], xrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716], longrightleftharpoons: [["leftharpoondownplus", "rightharpoonplus"], 1.75, 716], xleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716], longleftrightharpoons: [["leftharpoonplus", "rightharpoondownplus"], 1.75, 716], xhookleftarrow: [["leftarrow", "righthook"], 1.08, 522], xhookrightarrow: [["lefthook", "rightarrow"], 1.08, 522], overlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], underlinesegment: [["leftlinesegment", "rightlinesegment"], 0.888, 522], overgroup: [["leftgroup", "rightgroup"], 0.888, 342], undergroup: [["leftgroupunder", "rightgroupunder"], 0.888, 342], xmapsto: [["leftmapsto", "rightarrow"], 1.5, 522], xtofrom: [["leftToFrom", "rightToFrom"], 1.75, 528], xleftrightarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901], longleftrightarrows: [["baraboveleftarrow", "rightarrowabovebar"], 1.75, 901], xRightleftharpoons: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716], longRightleftharpoons: [["baraboveshortleftharpoon", "rightharpoonaboveshortbar"], 1.75, 716], xLeftrightharpoons: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716], longLeftrightharpoons: [["shortbaraboveleftharpoon", "shortrightharpoonabovebar"], 1.75, 716] }, Rl = { widehat1: [1062, 239, 0.24], widehat2: [2364, 300, 0.3], widehat3: [2364, 360, 0.36], widehat4: [2364, 420, 0.42], widecheck1: [1062, 239, 0.24], widecheck2: [2364, 300, 0.3], widecheck3: [2364, 360, 0.36], widecheck4: [2364, 420, 0.42], widetilde1: [600, 260, 0.26], widetilde2: [1033, 286, 0.286], widetilde3: [2339, 306, 0.306], widetilde4: [2340, 312, 0.34], overarc: [1061, 159, 0.3], underarc: [1061, 159, 0.3] }, Pd = { doubleleftarrow: `M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`, doublerightarrow: `M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`, leftarrow: `M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`, leftbrace: `M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`, leftbraceunder: `M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`, overarc: "M529 0c179 0 524 115 524 115 5 1 9 5 9 10 0 1-1 2-1 3l-4 22c-1 5-5 9-11 9h-2s-338-93-512-92c-174 0-513 92-513 92h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13 0 0 342-115 520-115z", underarc: `m 529 160
  c -179 0 -524 -115 -524 -115
  c -5 -1 -9 -5 -9 -10
  c 0 -1 1 -2 1 -3
  l 4 -22
  c 1 -5 5 -9 11 -9
  h 2
  s 338 93 512 92
  c 174 0 513 -92 513 -92
  h 2
  c 5 0 9 4 11 9
  l 5 22
  c 1 6 -2 12 -8 13
  c 0 0 -342 115 -520 115
  z
  `, leftgroup: `M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`, leftgroupunder: `M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`, leftharpoon: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`, leftharpoonplus: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`, leftharpoondown: `M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`, leftharpoondownplus: `M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`, lefthook: `M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`, leftlinesegment: `M40 281 V428 H0 V94 H40 V241 H400000 v40z
M40 281 V428 H0 V94 H40 V241 H400000 v40z`, leftmapsto: `M40 281 V448H0V74H40V241H400000v40z
M40 281 V448H0V74H40V241H400000v40z`, leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`, longequal: `M0 50 h400000 v40H0z m0 194h40000v40H0z
M0 50 h400000 v40H0z m0 194h40000v40H0z`, midbrace: `M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`, midbraceunder: `M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`, oiintSize1: `M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`, oiintSize2: `M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`, oiiintSize1: `M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`, oiiintSize2: `M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`, rightarrow: `M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`, rightbrace: `M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`, rightbraceunder: `M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`, rightgroup: `M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`, rightgroupunder: `M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`, rightharpoon: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`, rightharpoonplus: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`, rightharpoondown: `M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`, rightharpoondownplus: `M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`, righthook: `M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`, rightlinesegment: `M399960 241 V94 h40 V428 h-40 V281 H0 v-40z
M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`, rightToFrom: `M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`, twoheadleftarrow: `M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`, twoheadrightarrow: `M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`, widetilde1: `M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`, widetilde2: `M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`, widetilde3: `M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`, widetilde4: `M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`, vec: `M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`, widehat1: `M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`, widehat2: `M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widehat3: `M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widehat4: `M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`, widecheck1: `M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`, widecheck2: `M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, widecheck3: `M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, widecheck4: `M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`, baraboveleftarrow: `M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`, rightarrowabovebar: `M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`, baraboveshortleftharpoon: `M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`, rightharpoonaboveshortbar: `M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`, shortbaraboveleftharpoon: `M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`, shortrightharpoonabovebar: `M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z` };
function Pm(e) {
  if (Rl[e]) {
    let [u, c, d] = Rl[e], h = `<span class="ML__stretchy" style="height:${d}em"><svg width="100%" height="${d}em" viewBox="0 0 ${u} ${c}" preserveAspectRatio="none" ><path fill="currentcolor" d="${Pd[e]}"></path></svg></span>`;
    return `<span style="display:inline-block;height:${Math.floor(100 * d / 2) / 100}em;min-width:0">${h}</span>`;
  }
  let [t, i, r, a] = Nl[e], n, o, l = r / 1e3;
  t.length === 3 ? (n = ["slice-1-of-3", "slice-2-of-3", "slice-3-of-3"], o = ["xMinYMin", "xMidYMin", "xMaxYMin"]) : t.length === 2 ? (n = ["slice-1-of-2", "slice-2-of-2"], o = ["xMinYMin", "xMaxYMin"]) : (n = ["slice-1-of-1"], o = [a]);
  let s = t.map((u, c) => `<span class="${n[c]}" style=height:${l}em><svg width=400em height=${l}em viewBox="0 0 400000 ${r}" preserveAspectRatio="${o[c]} slice"><path fill="currentcolor" d="${Pd[u]}"></path></svg></span>`).join("");
  return `<span style="display:inline-block;height:${l}em;min-width:${i}em;">${s}</span>`;
}
function Im(e) {
  return Nl[e] ? Nl[e][2] / 1e3 : Rl[e][2];
}
function Nm(e) {
  let t = [];
  for (let i = 0; i < e.length; i++) {
    let r = e.charCodeAt(i);
    if (r === 13 && e.charCodeAt(i + 1) === 10 && (r = 10, i++), (r === 13 || r === 12) && (r = 10), r === 0 && (r = 65533), r >= 55296 && r <= 56319) {
      let a = e.charCodeAt(i + 1);
      if (a >= 56320 && a <= 57343) {
        let n = r - 55296, o = a - 56320;
        r = 2 ** 16 + n * 2 ** 10 + o, i++;
      }
    }
    t.push(r);
  }
  return t;
}
var Kn = 8205, Rm = [[Kn, 1], [65038, 2], [127995, 5], [129456, 4], [917536, 96]], mn, Id = [127462, 127487];
function Nd(e) {
  var t;
  if (mn === void 0) {
    mn = {};
    for (let i of Rm) for (let r = i[0]; r <= i[0] + i[1] - 1; r++) mn[r] = !0;
  }
  return (t = mn[e]) != null ? t : !1;
}
function qm(e) {
  return e >= Id[0] && e <= Id[1];
}
function J0(e) {
  if (/^[\u0020-\u00FF]*$/.test(e)) return e;
  let t = [], i = Nm(e), r = 0;
  for (; r < i.length; ) {
    let a = i[r++], n = i[r];
    if (n === Kn) {
      let o = r - 1;
      for (r += 2; i[r] === Kn; ) r += 2;
      t.push(String.fromCodePoint(...i.slice(o, r - o + 1)));
    } else if (Nd(n)) {
      let o = r - 1;
      for (; Nd(i[r]); ) r += i[r] === Kn ? 2 : 1;
      t.push(String.fromCodePoint(...i.slice(o, 2 * r - o - 1)));
    } else qm(a) ? (r += 1, t.push(String.fromCodePoint(...i.slice(r - 2, 2)))) : t.push(String.fromCodePoint(a));
  }
  return t;
}
var Vm = class {
  constructor(e) {
    this.obeyspaces = !1, this.pos = 0, this.s = J0(e);
  }
  end() {
    return this.pos >= this.s.length;
  }
  get() {
    return this.pos < this.s.length ? this.s[this.pos++] : "";
  }
  peek() {
    return this.s[this.pos];
  }
  match(e) {
    let t = typeof this.s == "string" ? e.exec(this.s.slice(this.pos)) : e.exec(this.s.slice(this.pos).join(""));
    return t != null && t[0] ? (this.pos += t[0].length, t[0]) : "";
  }
  next() {
    if (this.end()) return null;
    if (!this.obeyspaces && this.match(/^[ \f\n\r\t\v\u00A0\u2028\u2029]+/) || this.obeyspaces && this.match(/^[ \f\n\r\t\v\u00A0\u2028\u2029]/)) return "<space>";
    let e = this.get();
    if (e === "\\") {
      if (!this.end()) {
        let t = this.match(/^[a-zA-Z\*]+/);
        return t ? this.match(/^[ \f\n\r\t\v\u00A0\u2028\u2029]*/) : t = this.get(), "\\" + t;
      }
    } else {
      if (e === "{") return "<{>";
      if (e === "}") return "<}>";
      if (e === "^") {
        if (this.peek() === "^") {
          this.get();
          let t = this.match(/^(\^(\^(\^(\^[\da-f])?[\da-f])?[\da-f])?[\da-f])?[\da-f]{2}/);
          if (t) return String.fromCodePoint(Number.parseInt(t.slice(t.lastIndexOf("^") + 1), 16));
        }
        return e;
      } else if (e === "#") {
        if (!this.end()) {
          let t = !1;
          if (/[\d?@]/.test(this.peek()) && (t = !0, this.pos + 1 < this.s.length)) {
            let i = this.s[this.pos + 1];
            t = /[^\dA-Za-z]/.test(i);
          }
          return t ? "#" + this.get() : "#";
        }
      } else if (e === "$") return this.peek() === "$" ? (this.get(), "<$$>") : "<$>";
    }
    return e;
  }
};
function jm(e, t) {
  var i, r, a, n;
  let o = [], l = e.next();
  if (l && l !== "\\relax") {
    if (l === "\\noexpand") l = e.next(), l && o.push(l);
    else if (l === "\\obeyspaces") e.obeyspaces = !0;
    else if (l === "\\bgroup") o.push("<{>");
    else if (l === "\\egroup") o.push("<}>");
    else if (l === "\\string") {
      if (l = e.next(), l) if (l.startsWith("\\")) for (let s of l) o.push(s === "\\" ? "\\backslash" : s);
      else l === "<{>" ? o.push("\\{") : l === "<space>" ? o.push("~") : l === "<}>" && o.push("\\}");
    } else if (l === "\\csname") {
      for (; e.peek() === "<space>"; ) e.next();
      let s = "", u = !1, c = [];
      do {
        if (c.length === 0) if (/^#[\d?@]$/.test(e.peek())) {
          let d = e.get().slice(1);
          c = ua((r = (i = t == null ? void 0 : t(d)) != null ? i : t == null ? void 0 : t("?")) != null ? r : "\\placeholder{}", t), l = c[0];
        } else l = e.next(), c = l ? [l] : [];
        u = c.length === 0, !u && l === "\\endcsname" && (u = !0, c.shift()), u || (u = l === "<$>" || l === "<$$>" || l === "<{>" || l === "<}>" || typeof l == "string" && l.length > 1 && l.startsWith("\\")), u || (s += c.shift());
      } while (!u);
      s && o.push("\\" + s), o.push(...c);
    } else if (l !== "\\endcsname") if (l.length > 1 && l.startsWith("#")) {
      let s = l.slice(1);
      o.push(...ua((n = (a = t == null ? void 0 : t(s)) != null ? a : t == null ? void 0 : t("?")) != null ? n : "\\placeholder{}", t));
    } else o.push(l);
  }
  return o;
}
function ua(e, t = null) {
  if (!e) return [];
  let i = [], r = "";
  for (let o of e.toString().split(/\r?\n/)) {
    r && i.push(r), r = " ";
    let l = o.match(/((?:\\%)|[^%])*/);
    l !== null && i.push(l[0]);
  }
  let a = new Vm(i.join("")), n = [];
  do
    n.push(...jm(a, t));
  while (!a.end());
  return n;
}
function N(e) {
  let t = "", i = [];
  for (let r of e) r && (t && /^[a-zA-Z\*]/.test(r) && i.push(t), i.push(r), /^\\[a-zA-Z]+\*?[\"\'][^\ ]+$/.test(r) && i.push(" "), t = /\\[a-zA-Z]+\*?$/.test(r) ? " " : "");
  return i.join("");
}
function Q(e, ...t) {
  return e.startsWith("\\"), t.length === 0 ? e : N([e, ...t.map((i) => `{${i}}`)]);
}
function fi(e) {
  return N(e.map((t) => {
    var i;
    return (i = { "<space>": " ", "<$$>": "$$", "<$>": "$", "<{>": "{", "<}>": "}" }[t]) != null ? i : t;
  }));
}
var G0 = class Zr {
  constructor(t) {
    Zr._registry[t] = this;
  }
  static createAtom(t, i, r) {
    return Zr._registry[t].createAtom(i, ve(i, t), r);
  }
  static serialize(t, i) {
    var r;
    if (!t || t.length === 0) return "";
    if ((r = i.skipStyles) != null && r) {
      let a = [];
      for (let n of Z0(t)) {
        let o = Zr._registry[n[0].mode];
        a.push(...o.serialize(n, i));
      }
      return N(a);
    }
    return N(Wm(t, i));
  }
  static getFont(t, i, r) {
    return Zr._registry[t].getFont(i, r);
  }
};
G0._registry = {};
var qe = G0;
function Z0(e) {
  let t = [], i = [], r = "NONE";
  for (let a of e) a.type !== "first" && (a.mode !== r ? (i.length > 0 && t.push(i), i = [a], r = a.mode) : i.push(a));
  return i.length > 0 && t.push(i), t;
}
function ql(e) {
  if ((e == null ? void 0 : e.mode) !== "math") return "";
  let { style: t } = e;
  return !t || !t.variantStyle ? "" : t.variantStyle === "bold" || t.variantStyle === "bolditalic" ? "bold" : "";
}
function Vl(e) {
  if (!e) return "";
  let { style: t } = e;
  if (!t) return "";
  let i = t.variant;
  return i === void 0 && (i = "normal"), !["calligraphic", "fraktur", "double-struck", "script", "monospace", "sans-serif"].includes(i) && t.variantStyle && (i += "-" + t.variantStyle), i;
}
function Bt(e, t) {
  let i = [], r = [], a;
  for (let n of e) {
    if (n.type === "first") continue;
    let o;
    t === "variant" ? o = Vl(n) : t === "bold" ? o = ql(n) : o = n.style[t], o === a ? r.push(n) : (r.length > 0 && i.push(r), r = [n], a = o);
  }
  return r.length > 0 && i.push(r), i;
}
function Rd(e, t) {
  var i;
  let { parent: r } = e[0], a = r == null ? void 0 : r.style.color, n = [];
  for (let o of Z0(e)) {
    let l = t.defaultMode;
    for (let s of Bt(o, "color")) {
      let u = s[0].style, c = qe._registry[s[0].mode].serialize(s, y(f({}, t), { defaultMode: l === "text" ? "text" : "math" }));
      !t.skipStyles && u.color && u.color !== "none" && (!r || a !== u.color) ? n.push(Q("\\textcolor", (i = u.verbatimColor) != null ? i : u.color, N(c))) : n.push(N(c));
    }
  }
  return n;
}
function Hm(e, t) {
  let { parent: i } = e[0], r = i == null ? void 0 : i.style.backgroundColor;
  return Bt(e, "backgroundColor").map((a) => {
    var n;
    if (a.length > 0 || a[0].type !== "box") {
      let o = a[0].style;
      if (o.backgroundColor && o.backgroundColor !== "none" && (!i || r !== o.backgroundColor)) return Q("\\colorbox", (n = o.verbatimBackgroundColor) != null ? n : o.backgroundColor, N(Rd(a, y(f({}, t), { defaultMode: "text" }))));
    }
    return N(Rd(a, t));
  });
}
function Wm(e, t) {
  if (e.length === 0) return [];
  let { parent: i } = e[0], r = i == null ? void 0 : i.style.fontSize, a = [];
  for (let n of Bt(e, "fontSize")) {
    let o = n[0].style.fontSize, l = Hm(n, t);
    l && (o && o !== "auto" && (!i || r !== o) ? a.push(["", "\\tiny", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"][o], ...l) : a.push(...l));
  }
  return a;
}
function jl(e) {
  return e ? { mord: "ord", mbin: "bin", mop: "op", mrel: "rel", mopen: "open", mclose: "close", mpunct: "punct", minner: "inner", spacing: "ignore", latex: "latex", composition: "inner", error: "inner", placeholder: "ord", supsub: "ignore" }[e] : void 0;
}
function ba(e) {
  if (e.length === 0) return "ord";
  let t = jl(e[0].type), i = jl(e[e.length - 1].type);
  return t && t === i ? t : "ord";
}
function Nr(e, t) {
  if (typeof e == "string") return e;
  if (typeof e == "number") {
    let i = Math.ceil(100 * e) / 100;
    return i === 0 ? "0" : i.toString() + (t ?? "");
  }
  return "";
}
var B = class Y0 {
  constructor(t, i) {
    var r, a, n, o, l;
    if (typeof t == "number" ? this.value = String.fromCodePoint(t) : typeof t == "string" ? this.value = t : xe(t) ? this.children = t.filter((u) => u !== null) : t && t instanceof Y0 && (this.children = [t]), this.children) for (let u of this.children) u.parent = this;
    this.type = (r = i == null ? void 0 : i.type) != null ? r : "ignore", this.isSelected = (i == null ? void 0 : i.isSelected) === !0, i != null && i.caret && (this.caret = i.caret), this.classes = (a = i == null ? void 0 : i.classes) != null ? a : "", this.isTight = (n = i == null ? void 0 : i.isTight) != null ? n : !1, i != null && i.attributes && (this.attributes = i.attributes);
    let s = i == null ? void 0 : i.fontFamily;
    i != null && i.style && this.value && (s = (l = qe.getFont((o = i.mode) != null ? o : "math", this, y(f({ variant: "normal" }, i.style), { letterShapeStyle: i.letterShapeStyle }))) != null ? l : void 0), s || (s = "Main-Regular"), this._height = 0, this._depth = 0, this._width = 0, this.hasExplicitWidth = !1, this.skew = 0, this.italic = 0, this.maxFontSize = 0, this.scale = 1, (i == null ? void 0 : i.maxFontSize) !== void 0 && (this.maxFontSize = i.maxFontSize), Um(this, s);
  }
  set atomID(t) {
    t === void 0 || t.length === 0 || (this.id = t);
  }
  selected(t) {
    if (this.isSelected !== t && (this.isSelected = t, this.children)) for (let i of this.children) i.selected(t);
  }
  setStyle(t, i, r) {
    if (i === void 0) return;
    let a = Nr(i, r);
    a.length > 0 && (this.cssProperties || (this.cssProperties = {}), this.cssProperties[t] = a);
  }
  setTop(t) {
    Number.isFinite(t) && Math.abs(t) > 0.01 && (this.cssProperties || (this.cssProperties = {}), this.cssProperties.top = Nr(t, "em"), this.height -= t, this.depth += t);
  }
  get left() {
    var t;
    return (t = this.cssProperties) != null && t["margin-left"] ? Number.parseFloat(this.cssProperties["margin-left"]) : 0;
  }
  set left(t) {
    Number.isFinite(t) && (t === 0 ? this.cssProperties && delete this.cssProperties["margin-left"] : (this.cssProperties || (this.cssProperties = {}), this.cssProperties["margin-left"] = Nr(t, "em")));
  }
  set right(t) {
    Number.isFinite(t) && (t === 0 ? this.cssProperties && delete this.cssProperties["margin-right"] : (this.cssProperties || (this.cssProperties = {}), this.cssProperties["margin-right"] = Nr(t, "em")));
  }
  set bottom(t) {
    Number.isFinite(t) && (t === 0 ? this.cssProperties && delete this.cssProperties["margin-bottom"] : (this.cssProperties || (this.cssProperties = {}), this.cssProperties["margin-bottom"] = Nr(t, "em")));
  }
  get width() {
    return this._width * this.scale;
  }
  set width(t) {
    this._width = t, this.hasExplicitWidth = !0;
  }
  set softWidth(t) {
  }
  get height() {
    return this._height * this.scale;
  }
  set height(t) {
    this._height = t;
  }
  get depth() {
    return this._depth * this.scale;
  }
  set depth(t) {
    this._depth = t;
  }
  wrap(t) {
    let i = t.parent;
    if (!i) return this;
    t.isPhantom && this.setStyle("opacity", 0);
    let r = t.color;
    r && r !== i.color && this.setStyle("color", r);
    let a = t.backgroundColor;
    this.isSelected && (a = Sm(a)), a && a !== i.backgroundColor && (this.setStyle("background-color", a), this.setStyle("--bg-color", a), this.setStyle("display", "inline-block"), this.setStyle("position", "relative"), this.classes = this.classes ? `${this.classes} ML__bg` : "ML__bg");
    let n = t.scalingFactor;
    return this.scale = n, this.skew *= n, this.italic *= n, this;
  }
  toMarkup() {
    var t, i, r;
    let a = this.value ? Xm(this.value) : "";
    if (this.children) for (let h of this.children) a += h.toMarkup();
    let n = "";
    if (this.svgBody) n = Pm(this.svgBody);
    else if (this.svgOverlay) {
      n = '<span style="', n += "display: inline-block;", n += `height:${Math.floor(100 * (this.height + this.depth)) / 100}em;`, n += `vertical-align:${Math.floor(100 * this.depth) / 100}em;`, n += '">', n += a, n += "</span>", n += '<svg style="position:absolute;overflow:visible;', n += `height:${Math.floor(100 * (this.height + this.depth)) / 100}em;`;
      let h = (t = this.cssProperties) == null ? void 0 : t.padding;
      h ? (n += `top:${h};`, n += `left:${h};`, n += `width:calc(100% - 2 * ${h} );`) : n += "top:0;left:0;width:100%;", n += "z-index:2;", this.svgFilter && (n += `filter:${this.svgFilter.replace(/["&<>]/g, (p) => `&#${p.charCodeAt(0)};`)};`), n += '"', this.svgStyle && (n += this.svgStyle), n += ` viewBox="0 0 ${Math.floor(100 * this.width) / 100} ${Math.floor(100 * (this.height + this.depth)) / 100}"`, n += `>${this.svgOverlay}</svg>`;
    }
    let o = [], l = this.classes.split(" ");
    l.push((i = { latex: "ML__raw-latex", placeholder: "ML__placeholder", error: "ML__error" }[this.type]) != null ? i : ""), this.caret === "latex" && l.push("ML__latex-caret"), this.isSelected && l.push("ML__selected");
    let s = l.length === 1 ? l[0] : l.filter((h, p, m) => h.length > 0 && m.indexOf(h) === p).join(" ");
    if (s.length > 0 && o.push(`class=${er(`"${s}"`)}`), this.id && o.push(` data-atom-id=${er(this.id)}`), this.cssId && o.push(` id=${er(`"${this.cssId.replace(/ /g, "-")}"`)}`), this.attributes && o.push(...Object.keys(this.attributes).map((h) => `${pl(h)}=${er(this.attributes[h])}`)), this.htmlData) {
      let h = this.htmlData.split(",");
      for (let p of h) {
        let m = p.match(/([^=]+)=(.+$)/);
        if (m) {
          let b = pl(m[1]);
          if (b) if (b === "href") {
            let v = new URL(m[2]);
            if (v.protocol !== "http:" && v.protocol !== "https:") throw new Error(`Invalid URL: ${m[2]}`);
            o.push(`href="${Q0(m[2])}"`);
          } else o.push(`data-${b}=${er(m[2])}`);
        } else {
          let b = pl(p);
          b && o.push(`data-${b} `);
        }
      }
    }
    let u = (r = this.cssProperties) != null ? r : {};
    this.hasExplicitWidth && u.width === void 0 && (u.width = `${Math.ceil(this._width * 100) / 100}em`);
    let c = Object.keys(u).map((h) => `${h}:${u[h]}`);
    if (this.scale !== void 0 && this.scale !== 1 && (a.length > 0 || n.length > 0) && c.push(`font-size: ${Math.ceil(this.scale * 1e4) / 100}%`), this.htmlStyle) for (let h of this.htmlStyle.split(";")) {
      let p = h.match(/([^:]+):(.+$)/);
      if (p) {
        let m = p[1].trim().replace(/ /g, "-");
        m && c.push(`${m}:${p[2]}`);
      }
    }
    c.length > 0 && o.push(`style=${er(c.join(";"))}`);
    let d = "";
    return o.length > 0 || n.length > 0 ? d = `<span ${o.join(" ")}>${a}${n}</span>` : d = a, this.caret === "text" ? d += '<span class="ML__text-caret"></span>' : this.caret === "math" && (d += '<span class="ML__caret"></span>'), d;
  }
  tryCoalesceWith(t) {
    if (this.svgBody || !this.value || t.svgBody || !t.value) return !1;
    let i = this.children && this.children.length > 0, r = t.children && t.children.length > 0;
    if (i || r) return !1;
    if (t.cssProperties || this.cssProperties) {
      for (let s of ["border", "border-left", "border-right", "border-right-width", "left", "margin", "margin-left", "margin-right", "padding", "position", "width"]) if (t.cssProperties && s in t.cssProperties || this.cssProperties && s in this.cssProperties) return !1;
    }
    let a = this.cssProperties ? Object.keys(this.cssProperties).length : 0, n = t.cssProperties ? Object.keys(t.cssProperties).length : 0;
    if (a !== n) return !1;
    if (a > 0) {
      for (let s of Object.keys(this.cssProperties)) if (this.cssProperties[s] !== t.cssProperties[s]) return !1;
    }
    let o = this.classes.trim().replace(/\s+/g, " ").split(" "), l = t.classes.trim().replace(/\s+/g, " ").split(" ");
    if (o.length !== l.length) return !1;
    o.sort(), l.sort();
    for (let [s, u] of o.entries()) if (u === "ML__vertical-separator" || u !== l[s]) return !1;
    return this.value += t.value, this.height = Math.max(this.height, t.height), this.depth = Math.max(this.depth, t.depth), this._width = this._width + t._width, this.maxFontSize = Math.max(this.maxFontSize, t.maxFontSize), this.italic = t.italic, !0;
  }
};
function Hl(e) {
  if (!e || e.length === 0) return [];
  e[0].children = Hl(e[0].children);
  let t = [e[0]];
  for (let i = 1; i < e.length; i++) t[t.length - 1].tryCoalesceWith(e[i]) || (e[i].children = Hl(e[i].children), t.push(e[i]));
  return t;
}
function fo(e) {
  return e.children && (e.children = Hl(e.children)), e;
}
function go(e, t) {
  if (!e) return new B(null, t);
  let i = new B(null, { classes: "ML__strut", type: "ignore" });
  i.setStyle("height", Math.max(0, e.height), "em");
  let r = [i];
  if (e.depth !== 0) {
    let a = new B(null, { classes: "ML__strut--bottom", type: "ignore" });
    a.setStyle("height", e.height + e.depth, "em"), a.setStyle("vertical-align", -e.depth, "em"), r.push(a);
  }
  return r.push(e), new B(r, y(f({}, t), { type: "lift" }));
}
function $n(e) {
  let t = Im(e) / 2, i = new B(null, { maxFontSize: 0 });
  return i.height = t + 0.166, i.depth = t - 0.166, i.svgBody = e, i;
}
function Um(e, t) {
  var i;
  if (e.type === "latex") {
    e.height = 0.9, e.depth = 0.2, e._width = 1;
    return;
  }
  if (e.value) {
    e.height = -1 / 0, e.depth = -1 / 0, e._width = 0, e.skew = -1 / 0, e.italic = -1 / 0;
    for (let r = 0; r < e.value.length; r++) {
      let a = sr(e.value.codePointAt(r), t);
      e.height = Math.max(e.height, a.height), e.depth = Math.max(e.depth, a.depth), e._width += a.width, e.skew = a.skew, e.italic = a.italic;
    }
    return;
  }
  if (e.children && e.children.length > 0) {
    let r = -1 / 0, a = -1 / 0, n = 0;
    for (let o of e.children) o.height > r && (r = o.height), o.depth > a && (a = o.depth), n = Math.max(n, (i = o.maxFontSize) != null ? i : 0);
    e.height = r, e.depth = a, e._width = e.children.reduce((o, l) => o + l.width, 0), e.maxFontSize = n;
  }
}
function Xm(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function pl(e) {
  if (e = e.trim().replace(/ /g, "-"), e.length === 0) throw new Error("Invalid empty attribute name");
  if (/[\x20\x09\x0a\x0c\x0d"'>/=\x00-\x1f]/.test(e)) throw new Error(`Invalid attribute name "${e}"`);
  return e;
}
function Q0(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function er(e) {
  if (e = e.trim(), e.length >= 2 && (e.startsWith('"') && e.endsWith('"') || e.startsWith("'") && e.endsWith("'"))) e = e.slice(1, -1);
  else if (e.length === 0) throw new Error("Invalid empty attribute value");
  return `"${Q0(e)}"`;
}
function Jm(e) {
  if ("individualShift" in e) {
    let t = e.individualShift, i = t[0];
    if (i == null) return [null, 0];
    let r = [i], a = -i.shift - i.box.depth, n = a;
    for (let o = 1; o < t.length; o++) {
      let l = t[o], s = -l.shift - n - l.box.depth, u = s - (i.box.height + i.box.depth);
      n = n + s, r.push(u), r.push(l), i = l;
    }
    return [r, a];
  }
  if ("top" in e) {
    let t = e.top;
    for (let i of e.children) t -= typeof i == "number" ? i : i.box.height + i.box.depth;
    return [e.children, t];
  } else {
    if ("bottom" in e) return [e.children, -e.bottom];
    if ("firstBaseline" in e) {
      let t = e.firstBaseline[0];
      if (typeof t == "number") throw new Error("First child must be an element.");
      return [e.firstBaseline, -t.box.depth];
    } else if ("shift" in e) {
      let t = e.children[0];
      if (typeof t == "number") throw new Error("First child must be an element.");
      return [e.children, -t.box.depth - e.shift];
    }
  }
  return [null, 0];
}
function Gm(e) {
  var t;
  let [i, r] = Jm(e);
  if (!i) return [[], 0, 0];
  let a = new B(null, { classes: "ML__pstrut" }), n = 0;
  for (let m of i) if (typeof m != "number") {
    let b = m.box;
    n = Math.max(n, b.maxFontSize, b.height);
  }
  n += 2, a.height = n, a.setStyle("height", n, "em");
  let o = [], l = r, s = r, u = r, c = 0;
  for (let m of i) {
    if (typeof m == "number") u += m;
    else {
      let b = m.box, v = (t = m.classes) != null ? t : [], g = new B([a, b], { classes: v.join(" "), style: m.style });
      b.setStyle("height", b.height + b.depth, "em"), b.setStyle("display", "inline-block"), g.setStyle("top", -n - u - b.depth, "em"), m.marginLeft && g.setStyle("margin-left", m.marginLeft, "em"), m.marginRight && g.setStyle("margin-right", m.marginRight, "em"), o.push(g), u += b.height + b.depth, c = Math.max(c, g.width);
    }
    l = Math.min(l, u), s = Math.max(s, u);
  }
  o.forEach((m) => {
    m.softWidth = c;
  });
  let d = new B(o, { classes: "ML__vlist" });
  if (d.softWidth = c, d.height = s, d.setStyle("height", s, "em"), l >= 0) return [[new B(d, { classes: "ML__vlist-r" })], s, -l];
  let h = new B(new B(null), { classes: "ML__vlist" });
  h.height = -l, h.setStyle("height", -l, "em");
  let p = new B(8203, { classes: "ML__vlist-s", maxFontSize: 0 });
  return p.softWidth = 0, p.height = 0, p.depth = 0, [[new B([d, p], { classes: "ML__vlist-r" }), new B(h, { classes: "ML__vlist-r" })], s, -l];
}
var pe = class extends B {
  constructor(e, t) {
    var i;
    let [r, a, n] = Gm(e);
    super(r.length === 1 ? r[0] : r, { type: t == null ? void 0 : t.type, classes: ((i = t == null ? void 0 : t.classes) != null ? i : "") + " ML__vlist-t" + (r.length === 2 ? " ML__vlist-t2" : "") }), this.height = a, this.depth = n, this.softWidth = r.reduce((o, l) => Math.max(o, l.width), 0);
  }
};
function Zm(e, t) {
  var i, r, a, n, o;
  let l = e.metrics, s = new B(t.base), u = (i = t.baseShift) != null ? i : 0, c = (r = t.slant) != null ? r : 0, d = 0, h = 0;
  t.above && (d = (a = t.aboveShift) != null ? a : Math.max(l.bigOpSpacing1, l.bigOpSpacing3 - t.above.depth)), t.below && (h = (n = t.belowShift) != null ? n : Math.max(l.bigOpSpacing2, l.bigOpSpacing4 - t.below.height));
  let p = null;
  if (t.below && t.above) {
    let m = l.bigOpSpacing5 + t.below.height + t.below.depth + h + s.depth + u;
    p = new pe({ bottom: m, children: [l.bigOpSpacing5, { box: t.below, marginLeft: -c, classes: ["ML__center"] }, h, { box: s, classes: ["ML__center"] }, d, { box: t.above, marginLeft: c, classes: ["ML__center"] }, l.bigOpSpacing5] }).wrap(e);
  } else if (t.below && !t.above) p = new pe({ top: s.height - u, children: [l.bigOpSpacing5, { box: t.below, marginLeft: -c, classes: ["ML__center"] }, h, { box: s, classes: ["ML__center"] }] }).wrap(e);
  else if (!t.below && t.above) {
    let m = s.depth + u;
    p = new pe({ bottom: m, children: [{ box: s, classes: ["ML__center"] }, d, { box: t.above, marginLeft: c, classes: ["ML__center"] }, l.bigOpSpacing5] }).wrap(e);
  } else {
    let m = s.depth + u;
    p = new pe({ bottom: m, children: [{ box: s }, l.bigOpSpacing5] }).wrap(e);
  }
  return new B(p, { type: (o = t.type) != null ? o : "op" });
}
var Ym = /^-?(\d+|\d*\.\d+)(px|em|rem|ex|ch|pt|pc|cm|mm|in|vw|vh|%)?$/, Qm = /^([a-zA-Z]+|#[0-9a-fA-F]{3,8}|(rgba?|hsla?)\(\s*[-\d.,%\s/]*\s*\)|var\(--[\w-]+\))$/, ef = /^(none|hidden|solid|dashed|dotted|double|groove|ridge|inset|outset)$/;
function ws(e) {
  let t = [], i = 0, r = "";
  for (let a of e.trim()) {
    if (a === "(" ? i += 1 : a === ")" && (i -= 1), i < 0) return;
    /\s/.test(a) && i === 0 ? (r && t.push(r), r = "") : r += a;
  }
  if (i === 0) return r && t.push(r), t;
}
function ks(e) {
  return Ym.test(e);
}
function Ms(e) {
  return Qm.test(e);
}
function tf(e) {
  if (!e) return;
  let t = e.trim();
  return ks(t) ? t : void 0;
}
function Zn(e) {
  if (!e) return;
  let t = ws(e);
  if (!(!t || t.length !== 1)) return Ms(t[0]) ? t[0] : void 0;
}
function eh(e) {
  if (!e) return;
  let t = ws(e);
  if (!t || t.length === 0 || t.length > 3) return;
  let i = 0, r = 0, a = 0;
  for (let n of t) if (ks(n)) i += 1;
  else if (ef.test(n)) r += 1;
  else if (Ms(n)) a += 1;
  else return;
  if (!(i > 1 || r > 1 || a > 1)) return t.join(" ");
}
function rf(e) {
  if (!e) return;
  let t = ws(e);
  if (!t || t.length < 2 || t.length > 4) return;
  let i = 0, r = 0;
  for (let a of t) if (ks(a)) i += 1;
  else if (Ms(a)) r += 1;
  else return;
  if (!(i < 2 || i > 3 || r > 1)) return t.join(" ");
}
function af(e) {
  if (!e) return;
  let t = e.trim();
  return /^[A-Za-z0-9 _'",-]+$/.test(t) ? t : void 0;
}
var Ss = 7, Yn = 6, bo = 5, Ci = 4, mr = 3, Ne = 2, Ei = 1, De = 0, jt = class {
  constructor(e, t, i) {
    this.id = e, this.sizeDelta = t, this.cramped = i;
    let r = { "-4": 2, "-3": 1, 0: 0 }[t];
    this.metrics = Object.keys($d).reduce((a, n) => y(f({}, a), { [n]: $d[n][r] }), {});
  }
  getFontSize(e) {
    return Math.max(1, e + this.sizeDelta);
  }
  get sup() {
    return dt[[De, Ei, De, Ei, Ne, mr, Ne, mr][this.id]];
  }
  get sub() {
    return dt[[De, De, De, De, Ne, Ne, Ne, Ne][this.id]];
  }
  get fracNum() {
    return dt[[De, Ei, De, Ei, Ne, mr, Ci, bo][this.id]];
  }
  get fracDen() {
    return dt[[De, De, De, De, Ne, Ne, Ci, Ci][this.id]];
  }
  get cramp() {
    return dt[[De, De, Ne, Ne, Ci, Ci, Yn, Yn][this.id]];
  }
  get isTight() {
    return this.sizeDelta < 0;
  }
}, Rr = { 7: new jt(Ss, 0, !1), 6: new jt(Yn, 0, !0), 5: new jt(bo, 0, !1), 4: new jt(Ci, 0, !0), 3: new jt(mr, -3, !1), 2: new jt(Ne, -3, !0), 1: new jt(Ei, -4, !1), 0: new jt(De, -4, !0) }, dt = y(f({}, Rr), { displaystyle: Rr[Ss], textstyle: Rr[bo], scriptstyle: Rr[mr], scriptscriptstyle: Rr[Ei] });
function th(e, t) {
  var i;
  if (!e) return 0;
  let r = { pt: 1, mm: 7227 / 2540, cm: 7227 / 254, ex: 35271 / 8192, px: 3 / 4, em: xr, bp: 803 / 800, dd: 1238 / 1157, pc: 12, in: 72.27, mu: 10 / 18 }[(i = e.unit) != null ? i : "pt"];
  if (Number.isFinite(t)) {
    let a = 10 ** t;
    return Math.round(e.dimension / xr * r * a) / a;
  }
  return e.dimension * r;
}
function ih(e, t) {
  if (e === null) return 0;
  let i = th(e) / xr;
  if (Number.isFinite(t)) {
    let r = 10 ** t;
    return Math.round(i * r) / r;
  }
  return i;
}
function ml(e) {
  var t;
  return `${e.dimension}${(t = e.unit) != null ? t : "pt"}`;
}
function nf(e) {
  let t = ml(e.glue);
  return e.grow && e.grow.dimension !== 0 && (t += ` plus ${ml(e.grow)}`), e.shrink && e.shrink.dimension !== 0 && (t += ` minus ${ml(e.shrink)}`), t;
}
function be(e) {
  var t, i;
  if (e == null) return null;
  let r = "";
  if ("dimension" in e && (r = `${e.dimension}${(t = e.unit) != null ? t : "pt"}`), "glue" in e && (r = nf(e)), "number" in e) if (!("base" in e) || e.base === "decimal") r = Number(e.number).toString();
  else if (e.base === "alpha") r = `\`${String.fromCodePoint(e.number)}`;
  else {
    let a = Math.round(e.number) >>> 0;
    e.base === "hexadecimal" ? (r = Number(a).toString(16).toUpperCase(), a <= 255 ? r = r.padStart(2, "0") : a <= 65535 ? r = r.padStart(4, "0") : a <= 16777215 ? r = r.padStart(6, "0") : r = r.padStart(8, "0"), r = `"${r}`) : e.base === "octal" && (r = Number(a).toString(8), a <= 63 ? r = r.padStart(2, "0") : a <= 30583 ? r = r.padStart(4, "0") : r = r.padStart(8, "0"), r = `'${r}`);
  }
  return "register" in e && ("factor" in e && (e.factor === -1 ? r = "-" : e.factor !== 1 && (r = Number(e.factor).toString())), "global" in e && e.global && (r += "\\global"), r += `\\${e.register}`), "string" in e && (r = e.string), (i = e.relax) != null && i && (r += "\\relax"), r;
}
function ut(e, t) {
  return e == null ? null : "number" in e ? y(f({}, e), { number: e.number * t }) : "register" in e ? "factor" in e && e.factor ? y(f({}, e), { factor: e.factor * t }) : y(f({}, e), { factor: t }) : "dimension" in e ? y(f({}, e), { dimension: e.dimension * t }) : "glue" in e ? e.shrink && e.grow ? { glue: ut(e.glue, t), shrink: ut(e.shrink, t), grow: ut(e.grow, t) } : e.shrink ? { glue: ut(e.glue, t), shrink: ut(e.shrink, t) } : e.grow ? { glue: ut(e.glue, t), grow: ut(e.grow, t) } : { glue: ut(e.glue, t) } : null;
}
var of = { "p@": { dimension: 1 }, "z@": { dimension: 0 }, maxdimen: { dimension: 16383.99999 }, hfuzz: { dimension: 0.1 }, vfuzz: { dimension: 0.1 }, overfullrule: { dimension: 5 }, hsize: { dimension: 6.5, unit: "in" }, vsize: { dimension: 8.9, unit: "in" }, parindent: { dimension: 20 }, maxdepth: { dimension: 4 }, splitmaxdepth: { register: "maxdimen" }, boxmaxdepth: { register: "maxdimen" }, delimitershortfall: { dimension: 5 }, nulldelimiterspace: { dimension: 1.2, unit: "pt" }, scriptspace: { dimension: 0.5 }, topskip: { dimension: 10 }, splittopskip: { dimension: 10 }, normalbaselineskip: { dimension: 12 }, normallineskip: { dimension: 1 }, normallineskiplimit: { dimension: 0 }, jot: { dimension: 3 }, doublerulesep: { dimension: 2 }, arrayrulewidth: { dimension: 0.4 }, arraycolsep: { dimension: 5 }, fboxsep: { dimension: 3 }, fboxrule: { dimension: 0.4 }, "z@skip": { glue: { dimension: 0 }, shrink: { dimension: 0 }, grow: { dimension: 0 } }, hideskip: { glue: { dimension: -1e3 }, grow: { dimension: 1, unit: "fill" } }, "@flushglue": { glue: { dimension: 0 }, grow: { dimension: 1, unit: "fill" } }, parskip: { glue: { dimension: 0 }, grow: { dimension: 1 } }, abovedisplayskip: { glue: { dimension: 12 }, grow: { dimension: 3 }, shrink: { dimension: 9 } }, abovedisplayshortskip: { glue: { dimension: 0 }, grow: { dimension: 3 } }, belowdisplayskip: { glue: { dimension: 12 }, grow: { dimension: 3 }, shrink: { dimension: 9 } }, belowdisplayshortskip: { glue: { dimension: 7 }, grow: { dimension: 3 }, shrink: { dimension: 4 } }, parfillskip: { glue: { dimension: 0 }, grow: { dimension: 1, unit: "fil" } }, thinmuskip: { glue: { dimension: 3, unit: "mu" } }, medmuskip: { glue: { dimension: 4, unit: "mu" }, grow: { dimension: 2, unit: "mu" }, shrink: { dimension: 4, unit: "mu" } }, thickmuskip: { glue: { dimension: 5, unit: "mu" }, grow: { dimension: 5, unit: "mu" } }, smallskipamount: { glue: { dimension: 3 }, grow: { dimension: 1 }, shrink: { dimension: 1 } }, medskipamount: { glue: { dimension: 6 }, grow: { dimension: 2 }, shrink: { dimension: 3 } }, bigskipamount: { glue: { dimension: 12 }, grow: { dimension: 2 }, shrink: { dimension: 4 } }, pretolerance: 100, tolerance: 200, hbadness: 1e3, vbadness: 1e3, linepenalty: 10, hyphenpenalty: 50, exhyphenpenalty: 50, binoppenalty: 700, relpenalty: 500, clubpenalty: 150, widowpenalty: 150, displaywidowpenalty: 50, brokenpenalty: 100, predisplaypenalty: 1e4, doublehyphendemerits: 1e4, finalhyphendemerits: 5e3, adjdemerits: 1e4, tracinglostchars: 1, uchyph: 1, delimiterfactor: 901, defaulthyphenchar: "\\-", defaultskewchar: -1, newlinechar: -1, showboxbreadth: 5, showboxdepth: 3, errorcontextlines: 5, interdisplaylinepenalty: 100, interfootnotelinepenalty: 100, baselineSkip: 1.2, arraystretch: 1, month: (/* @__PURE__ */ new Date()).getMonth() + 1, day: (/* @__PURE__ */ new Date()).getDate(), year: (/* @__PURE__ */ new Date()).getFullYear() };
function rh() {
  return f({}, of);
}
function Cs() {
  return { registers: rh(), smartFence: !1, renderPlaceholder: void 0, placeholderSymbol: "▢", letterShapeStyle: O.locale.startsWith("fr") ? "french" : "tex", minFontScale: 0, maxMatrixCols: 10, colorMap: ho, backgroundColorMap: bs, getMacro: (e) => mo(e, xs()) };
}
var W = class ah {
  constructor(t, i) {
    var r, a, n, o, l, s, u, c, d, h, p, m, b, v, g;
    let w;
    t != null && t.parent ? (this.parent = t.parent, w = t.parent, this.registers = {}) : (w = f(f({}, Cs()), (r = t == null ? void 0 : t.from) != null ? r : {}), this.registers = w.registers), w.atomIdsSettings && (this.atomIdsSettings = f({}, w.atomIdsSettings)), this.renderPlaceholder = w.renderPlaceholder, this.isPhantom = (o = (n = t == null ? void 0 : t.isPhantom) != null ? n : (a = this.parent) == null ? void 0 : a.isPhantom) != null ? o : !1, this.letterShapeStyle = w.letterShapeStyle, this.minFontScale = w.minFontScale, this.maxMatrixCols = w.maxMatrixCols, i != null && i.color && i.color !== "none" ? this.color = i.color : this.color = (s = (l = this.parent) == null ? void 0 : l.color) != null ? s : "", i != null && i.backgroundColor && i.backgroundColor !== "none" ? this.backgroundColor = i.backgroundColor : this.backgroundColor = (c = (u = this.parent) == null ? void 0 : u.backgroundColor) != null ? c : "", i != null && i.fontSize && i.fontSize !== "auto" && i.fontSize !== ((d = this.parent) == null ? void 0 : d.size) ? this.size = i.fontSize : this.size = (p = (h = this.parent) == null ? void 0 : h.size) != null ? p : _s;
    let A = (b = (m = this.parent) == null ? void 0 : m.mathstyle) != null ? b : dt.displaystyle;
    if (typeof (t == null ? void 0 : t.mathstyle) == "string") {
      if (w instanceof ah) switch (t.mathstyle) {
        case "cramp":
          A = A.cramp;
          break;
        case "superscript":
          A = A.sup;
          break;
        case "subscript":
          A = A.sub;
          break;
        case "numerator":
          A = A.fracNum;
          break;
        case "denominator":
          A = A.fracDen;
          break;
      }
      switch (t.mathstyle) {
        case "textstyle":
          A = dt.textstyle;
          break;
        case "displaystyle":
          A = dt.displaystyle;
          break;
        case "scriptstyle":
          A = dt.scriptstyle;
          break;
        case "scriptscriptstyle":
          A = dt.scriptscriptstyle;
          break;
      }
    }
    this.mathstyle = A, this.smartFence = w.smartFence, this.placeholderSymbol = w.placeholderSymbol, this.colorMap = (v = w.colorMap) != null ? v : ((L) => L), this.backgroundColorMap = (g = w.backgroundColorMap) != null ? g : ((L) => L), this.getMacro = w.getMacro, this.parent !== void 0 || this.registers;
  }
  makeID() {
    if (!this.atomIdsSettings) return;
    if (this.atomIdsSettings.overrideID) return this.atomIdsSettings.overrideID;
    if (typeof this.atomIdsSettings.seed != "number") return `${Date.now().toString(36).slice(-2)}${Math.floor(Math.random() * 1e5).toString(36)}`;
    let t = this.atomIdsSettings.seed.toString(36);
    return this.atomIdsSettings.seed += 1, t;
  }
  scale(t) {
    return t * this.effectiveFontSize;
  }
  get scalingFactor() {
    return this.parent ? this.effectiveFontSize / this.parent.effectiveFontSize : 1;
  }
  get isDisplayStyle() {
    return this.mathstyle.id === Ss || this.mathstyle.id === Yn;
  }
  get isCramped() {
    return this.mathstyle.cramped;
  }
  get isTight() {
    return this.mathstyle.isTight;
  }
  get metrics() {
    return this.mathstyle.metrics;
  }
  get effectiveFontSize() {
    return Math.max(Il[Math.max(1, this.size + this.mathstyle.sizeDelta)], this.minFontScale);
  }
  getRegister(t) {
    if (this.registers && t in this.registers) return this.registers[t];
    if (this.parent) return this.parent.getRegister(t);
  }
  getRegisterAsNumber(t) {
    let i = this.getRegister(t);
    if (typeof i == "number") return i;
    if (typeof i == "string") return Number(i);
  }
  getRegisterAsGlue(t) {
    if (this.registers && t in this.registers) {
      let i = this.registers[t];
      return typeof i == "object" && "glue" in i ? i : typeof i == "object" && "dimension" in i ? { glue: { dimension: i.dimension } } : typeof i == "number" ? { glue: { dimension: i } } : void 0;
    }
    if (this.parent) return this.parent.getRegisterAsGlue(t);
  }
  getRegisterAsEm(t, i) {
    return ih(this.getRegisterAsDimension(t), i);
  }
  getRegisterAsDimension(t) {
    if (this.registers && t in this.registers) {
      let i = this.registers[t];
      return typeof i == "object" && "glue" in i ? i.glue : typeof i == "object" && "dimension" in i ? i : typeof i == "number" ? { dimension: i } : void 0;
    }
    if (this.parent) return this.parent.getRegisterAsDimension(t);
  }
  setRegister(t, i) {
    if (i === void 0) {
      delete this.registers[t];
      return;
    }
    this.registers[t] = i;
  }
  evaluate(t) {
    if (!t || !("register" in t)) return t;
    let i = this;
    if ("global" in t && t.global) for (; i.parent; ) i = i.parent;
    let r = 1;
    "factor" in t && t.factor !== 1 && t.factor !== void 0 && (r = t.factor);
    let a = i.getRegister(t.register);
    if (a === void 0) return;
    if (typeof a == "string") return { string: Number(a).toString() + a };
    if (typeof a == "number") return { number: r * a };
    let n = i.evaluate(a);
    if (n !== void 0) return "string" in n ? { string: Number(a).toString() + n.string } : "number" in n ? { number: r * n.number } : "dimension" in n ? y(f({}, n), { dimension: r * n.dimension }) : "glue" in n ? y(f({}, n), { glue: y(f({}, n.glue), { dimension: r * n.glue.dimension }), shrink: n.shrink ? y(f({}, n.shrink), { dimension: r * n.shrink.dimension }) : void 0, grow: n.grow ? y(f({}, n.grow), { dimension: r * n.grow.dimension }) : void 0 }) : t;
  }
  toDimension(t) {
    let i = this.evaluate(t);
    if (i === void 0) return null;
    if ("dimension" in i) return i;
    if ("glue" in i) return i.glue;
    if ("number" in i) return { dimension: i.number };
    if ("string" in i) {
      let r = parseFloat(i.string), a = i.string.match(/(mm|cm|ex|px|em|bp|dd|pc|in|mu)$/);
      return a ? { dimension: r, unit: a[0] } : { dimension: r };
    }
    return null;
  }
  toEm(t, i) {
    if (t === null) return 0;
    let r = this.toDimension(t);
    return r === null ? 0 : th(r, i) / xr;
  }
  toNumber(t) {
    if (t === null) return null;
    let i = this.evaluate(t);
    return i === void 0 ? null : "number" in i ? i.number : "dimension" in i ? i.dimension : "glue" in i ? i.glue.dimension : "string" in i ? Number(i.string) : null;
  }
  toColor(t) {
    var i, r, a;
    if (t === null) return null;
    let n = this.evaluate(t);
    return n === void 0 ? null : "string" in n && (a = (r = (i = this.colorMap) == null ? void 0 : i.call(this, n.string)) != null ? r : Zn(n.string)) != null ? a : null;
  }
  toBackgroundColor(t) {
    var i, r, a;
    if (t === null) return null;
    let n = this.evaluate(t);
    return n === void 0 ? null : "string" in n && (a = (r = (i = this.backgroundColorMap) == null ? void 0 : i.call(this, n.string)) != null ? r : Zn(n.string)) != null ? a : null;
  }
}, _r = ["body", "above", "below", "subscript", "superscript"];
function wi(e) {
  return typeof e == "string" && _r.includes(e);
}
function Dt(e) {
  return e !== void 0 && Array.isArray(e) && e.length === 2;
}
var M = class xt {
  constructor(t) {
    this.isRoot = !1;
    var i, r, a, n, o, l, s;
    this.type = t.type, typeof t.value == "string" && (this.value = t.value), this.command = (r = (i = t.command) != null ? i : this.value) != null ? r : "", this.mode = (a = t.mode) != null ? a : "math", t.isFunction && (this.isFunction = !0), (t.isRoot || this.type === "root") && (this.isRoot = !0), t.limits && (this.subsupPlacement = t.limits), this.style = f({}, (n = t.style) != null ? n : {}), this.displayContainsHighlight = (o = t.displayContainsHighlight) != null ? o : !1, this.captureSelection = (l = t.captureSelection) != null ? l : !1, this.skipBoundary = (s = t.skipBoundary) != null ? s : !1, t.verbatimLatex !== void 0 && t.verbatimLatex !== null && (this.verbatimLatex = t.verbatimLatex), t.args && (this.args = t.args), t.body && (this.body = t.body), this._changeCounter = 0;
  }
  static createBox(t, i, r) {
    var a;
    if (!i) return null;
    let n = lf(i), o = [];
    for (let s of n) {
      let u = s[0].style, c = sf(t, s, { style: { color: u.color, backgroundColor: u.backgroundColor, fontSize: u.fontSize } });
      c && o.push(c);
    }
    if (o.length === 0) return null;
    let l = ((a = r == null ? void 0 : r.classes) != null ? a : "").trim();
    return o.length === 1 && !l && !(r != null && r.type) ? o[0].wrap(t) : new B(o, { classes: l, type: r == null ? void 0 : r.type }).wrap(t);
  }
  static serialize(t, i) {
    return qe.serialize(t, i);
  }
  static commonAncestor(t, i) {
    if (t === i || t.parent === i.parent) return t.parent;
    let r = /* @__PURE__ */ new WeakSet(), { parent: a } = t;
    for (; a; ) r.add(a), a = a.parent;
    for (a = i.parent; a; ) {
      if (r.has(a)) return a;
      a = a.parent;
    }
  }
  static fromJson(t) {
    return typeof t == "string" ? new xt({ type: "mord", value: t, mode: "math" }) : new xt(t);
  }
  toJson() {
    if (this._json) return this._json;
    let t = {};
    if (this.type && (t.type = this.type), this.mode !== "math" && (t.mode = this.mode), this.command && this.command !== this.value && (t.command = this.command), this.value !== void 0 && (t.value = this.value), this.style && Object.keys(this.style).length > 0 && (t.style = f({}, this.style)), this.verbatimLatex !== void 0 && (t.verbatimLatex = this.verbatimLatex), this.subsupPlacement && (t.subsupPlacement = this.subsupPlacement), this.explicitSubsupPlacement && (t.explicitSubsupPlacement = !0), this.isFunction && (t.isFunction = !0), this.displayContainsHighlight && (t.displayContainsHighlight = !0), this.skipBoundary && (t.skipBoundary = !0), this.captureSelection && (t.captureSelection = !0), this.args && (t.args = uf(this.args)), this._branches) for (let i of Object.keys(this._branches)) this._branches[i] && (t[i] = this._branches[i].filter((r) => r.type !== "first").map((r) => r.toJson()));
    return t.type === "mord" && Object.keys(t).length === 2 && "value" in t ? t.value : (this._json = t, t);
  }
  get changeCounter() {
    return this.parent ? this.parent.changeCounter : this._changeCounter;
  }
  set isDirty(t) {
    t && (this._json = void 0, this.parent || this._changeCounter++, "verbatimLatex" in this && (this.verbatimLatex = void 0), this._children = void 0, this.parent && (this.parent.isDirty = !0));
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    return i != null && i.serialize ? i.serialize(this, t) : this.body && this.command ? N([Q(this.command, this.bodyToLatex(t)), this.supsubToLatex(t)]) : this.body ? N([this.bodyToLatex(t), this.supsubToLatex(t)]) : !this.value || this.value === "​" ? "" : this.command;
  }
  bodyToLatex(t) {
    var i;
    let r = (i = t.defaultMode) != null ? i : this.mode === "math" ? "math" : "text";
    return qe.serialize(this.body, y(f({}, t), { defaultMode: r }));
  }
  aboveToLatex(t) {
    return qe.serialize(this.above, t);
  }
  belowToLatex(t) {
    return qe.serialize(this.below, t);
  }
  supsubToLatex(t) {
    let i = "";
    if (t = y(f({}, t), { defaultMode: "math" }), this.branch("subscript") !== void 0) {
      let r = qe.serialize(this.subscript, t);
      r.length === 0 ? i += "_{}" : r.length === 1 ? /^[0-9]$/.test(r) ? i += `_${r}` : i += `_{${r}}` : i += `_{${r}}`;
    }
    if (this.branch("superscript") !== void 0) {
      let r = qe.serialize(this.superscript, t);
      r.length === 0 ? i += "^{}" : r.length === 1 ? r === "′" ? i += "^\\prime " : r === "″" ? i += "^\\doubleprime " : /^[0-9]$/.test(r) ? i += `^${r}` : i += `^{${r}}` : i += `^{${r}}`;
    }
    return i;
  }
  get treeDepth() {
    let t = 1, i = this.parent;
    for (; i; ) i = i.parent, t += 1;
    return t;
  }
  get inCaptureSelection() {
    let t = this;
    for (; t; ) {
      if (t.captureSelection) return !0;
      t = t.parent;
    }
    return !1;
  }
  get parentPrompt() {
    let t = this.parent;
    for (; t; ) {
      if (t.type === "prompt" && !t.captureSelection) return t;
      t = t.parent;
    }
    return null;
  }
  branch(t) {
    if (wi(t) && this._branches) return this._branches[t];
  }
  get branches() {
    if (!this._branches) return [];
    let t = [];
    for (let i of _r) this._branches[i] && t.push(i);
    return t;
  }
  createBranch(t) {
    return wi(t), wi(t) ? (this._branches ? this._branches[t] || (this._branches[t] = [this.makeFirstAtom(t)]) : this._branches = { [t]: [this.makeFirstAtom(t)] }, this.isDirty = !0, this._branches[t]) : [];
  }
  get row() {
    return Dt(this.parentBranch) ? this.parentBranch[0] : -1;
  }
  get col() {
    return Dt(this.parentBranch) ? this.parentBranch[1] : -1;
  }
  get body() {
    var t;
    return (t = this._branches) == null ? void 0 : t.body;
  }
  set body(t) {
    this.setChildren(t, "body");
  }
  get superscript() {
    var t;
    return (t = this._branches) == null ? void 0 : t.superscript;
  }
  set superscript(t) {
    this.setChildren(t, "superscript");
  }
  get subscript() {
    var t;
    return (t = this._branches) == null ? void 0 : t.subscript;
  }
  set subscript(t) {
    this.setChildren(t, "subscript");
  }
  get above() {
    var t;
    return (t = this._branches) == null ? void 0 : t.above;
  }
  set above(t) {
    this.setChildren(t, "above");
  }
  get below() {
    var t;
    return (t = this._branches) == null ? void 0 : t.below;
  }
  set below(t) {
    this.setChildren(t, "below");
  }
  applyStyle(t, i) {
    this.isDirty = !0, i != null && i.unstyledOnly ? (t.color && !this.style.color && (this.style.color = t.color), t.backgroundColor && !this.style.backgroundColor && (this.style.backgroundColor = t.backgroundColor), t.fontFamily && !this.style.fontFamily && (this.style.fontFamily = t.fontFamily), t.fontShape && !this.style.fontShape && (this.style.fontShape = t.fontShape), t.fontSeries && !this.style.fontSeries && (this.style.fontSeries = t.fontSeries), t.fontSize && !this.style.fontSize && (this.style.fontSize = t.fontSize), t.variant && !this.style.variant && (this.style.variant = t.variant), t.variantStyle && !this.style.variantStyle && (this.style.variantStyle = t.variantStyle)) : this.style = f(f({}, this.style), t), this.style.fontFamily === "none" && delete this.style.fontFamily, this.style.fontShape === "auto" && delete this.style.fontShape, this.style.fontSeries === "auto" && delete this.style.fontSeries, this.style.color === "none" && (delete this.style.color, delete this.style.verbatimColor), this.style.backgroundColor === "none" && (delete this.style.backgroundColor, delete this.style.verbatimBackgroundColor), this.style.fontSize === "auto" && delete this.style.fontSize;
    for (let r of this.children) r.applyStyle(t, i);
  }
  getInitialBaseElement() {
    var t, i, r;
    return this.hasEmptyBranch("body") ? this : ((t = this.body) == null || t[0].type, (r = (i = this.body[1]) == null ? void 0 : i.getInitialBaseElement()) != null ? r : this);
  }
  getFinalBaseElement() {
    return this.hasEmptyBranch("body") ? this : this.body[this.body.length - 1].getFinalBaseElement();
  }
  isCharacterBox() {
    return this.type === "leftright" || this.type === "genfrac" || this.type === "subsup" || this.type === "delim" || this.type === "array" || this.type === "surd" ? !1 : this.getFinalBaseElement().type === "mord";
  }
  hasEmptyBranch(t) {
    let i = this.branch(t);
    return i ? (i.length > 0, i[0].type, i.length === 1) : !0;
  }
  setChildren(t, i) {
    var r;
    if (!t || (wi(i), !wi(i))) return;
    let a = ((r = t[0]) == null ? void 0 : r.type) === "first" ? [...t] : [this.makeFirstAtom(i), ...t];
    this._branches ? this._branches[i] = a : this._branches = { [i]: a };
    for (let n of t) n.parent = this, n.parentBranch = i;
    this.isDirty = !0;
  }
  makeFirstAtom(t) {
    let i = new xt({ type: "first", mode: this.mode });
    return i.parent = this, i.parentBranch = t, i;
  }
  addChild(t, i) {
    t.type, this.createBranch(i).push(t), this.isDirty = !0, t.parent = this, t.parentBranch = i;
  }
  addChildBefore(t, i) {
    i.parentBranch;
    let r = this.createBranch(i.parentBranch);
    r.splice(r.indexOf(i), 0, t), this.isDirty = !0, t.parent = this, t.parentBranch = i.parentBranch;
  }
  addChildAfter(t, i) {
    i.parentBranch;
    let r = this.createBranch(i.parentBranch);
    r.splice(r.indexOf(i) + 1, 0, t), this.isDirty = !0, t.parent = this, t.parentBranch = i.parentBranch;
  }
  addChildren(t, i) {
    let r = this.createBranch(i);
    for (let a of t) a.parent = this, a.parentBranch = i, r.push(a);
    this.isDirty = !0;
  }
  addChildrenAfter(t, i) {
    t.length === 0 || t[0].type, i.parentBranch;
    let r = this.createBranch(i.parentBranch);
    r.splice(r.indexOf(i) + 1, 0, ...t), this.isDirty = !0;
    for (let a of t) a.parent = this, a.parentBranch = i.parentBranch;
    return t[t.length - 1];
  }
  removeBranch(t) {
    let i = this.branch(t);
    if (wi(t) && (this._branches[t] = void 0), !i) return [];
    for (let n of i) n.parent = void 0, n.parentBranch = void 0;
    i[0].type;
    let [r, ...a] = i;
    return this.isDirty = !0, a;
  }
  removeChild(t) {
    if (t.parent, t.type === "first") return;
    let i = this.branch(t.parentBranch), r = i.indexOf(t);
    i.splice(r, 1), this.isDirty = !0, t.parent = void 0, t.parentBranch = void 0;
  }
  get siblings() {
    return this.parent ? this.parent.branch(this.parentBranch) : [];
  }
  get firstSibling() {
    return this.siblings[0];
  }
  get lastSibling() {
    let { siblings: t } = this;
    return t[t.length - 1];
  }
  get isFirstSibling() {
    return this === this.firstSibling;
  }
  get isLastSibling() {
    return this === this.lastSibling;
  }
  get hasNoSiblings() {
    return this.siblings.length === 1;
  }
  get leftSibling() {
    this.parent;
    let t = this.parent.branch(this.parentBranch);
    return t[t.indexOf(this) - 1];
  }
  get rightSibling() {
    this.parent;
    let t = this.parent.branch(this.parentBranch);
    return t[t.indexOf(this) + 1];
  }
  get hasChildren() {
    return !!(this._branches && this.children.length > 0);
  }
  get firstChild() {
    return this.hasChildren, this.children[0];
  }
  get lastChild() {
    this.hasChildren;
    let { children: t } = this;
    return t[t.length - 1];
  }
  get children() {
    if (this._children) return this._children;
    if (!this._branches) return [];
    let t = [];
    for (let i of _r) if (this._branches[i]) for (let r of this._branches[i]) t.push(...r.children), t.push(r);
    return this._children = t, t;
  }
  render(t) {
    if (this.type === "first" && !t.atomIdsSettings) return null;
    let i = ve(this.command, this.mode);
    if (i != null && i.render) return i.render(this, t);
    let r = new W({ parent: t }, this.style), a = this.createBox(r, { classes: this.parent ? "" : "ML__base" });
    return a ? (!this.subsupPlacement && (this.superscript || this.subscript) && (a = this.attachSupsub(r, { base: a })), a.wrap(r)) : null;
  }
  attachSupsub(t, i) {
    var r;
    let a = i.base, n = this.superscript, o = this.subscript;
    if (!n && !o) return a;
    let l = null, s = null, u = (r = i.isCharacterBox) != null ? r : this.isCharacterBox(), c = 0;
    if (n) {
      let b = new W({ parent: t, mathstyle: "superscript" });
      l = xt.createBox(b, n), u || (c = a.height - t.metrics.supDrop * b.scalingFactor);
    }
    let d = 0;
    if (o) {
      let b = new W({ parent: t, mathstyle: "subscript" });
      s = xt.createBox(b, o), u || (d = a.depth + t.metrics.subDrop * b.scalingFactor);
    }
    let h;
    t.isDisplayStyle ? h = t.metrics.sup1 : t.isCramped ? h = t.metrics.sup3 : h = t.metrics.sup2;
    let p = 0.5 / xr / t.scalingFactor, m = null;
    if (s && l) {
      c = Math.max(c, h, l.depth + 0.25 * t.metrics.xHeight), d = Math.max(d, t.metrics.sub2);
      let b = t.metrics.defaultRuleThickness;
      if (c - l.depth - (s.height - d) < 4 * b) {
        d = 4 * b - (c - l.depth) + s.height;
        let g = 0.8 * t.metrics.xHeight - (c - l.depth);
        g > 0 && (c += g, d -= g);
      }
      let v = this.type === "extensible-symbol" && a.italic ? -a.italic : 0;
      m = new pe({ individualShift: [{ box: s, shift: d, marginLeft: v }, { box: l, shift: -c }] });
    } else s && !l ? (d = Math.max(d, t.metrics.sub1, s.height - 0.8 * Ct), m = new pe({ shift: d, children: [{ box: s, marginRight: p, marginLeft: this.isCharacterBox() ? -a.italic : 0 }] })) : !s && l && (c = Math.max(c, h, l.depth + 0.25 * Ct), m = new pe({ shift: -c, children: [{ box: l, marginRight: p }] }));
    return new B([a, new B(m, { caret: this.caret, isSelected: this.isSelected, classes: "ML__msubsup" })], { type: i.type });
  }
  attachLimits(t, i) {
    let r = this.superscript ? xt.createBox(new W({ parent: t, mathstyle: "superscript" }, this.style), this.superscript) : null, a = this.subscript ? xt.createBox(new W({ parent: t, mathstyle: "subscript" }, this.style), this.subscript) : null;
    return !r && !a ? i.base.wrap(t) : Zm(t, y(f({}, i), { above: r, below: a }));
  }
  bind(t, i) {
    if (!i || t.isPhantom || this.value === "​") return i;
    let r = this.parent;
    for (; r && !r.captureSelection; ) r = r.parent;
    return r != null && r.captureSelection || (this.id || (this.id = t.makeID()), i.atomID = this.id), i;
  }
  createBox(t, i) {
    var r, a, n, o;
    let l = (r = this.value) != null ? r : this.body, s = (a = i == null ? void 0 : i.boxType) != null ? a : jl(this.type), u = (n = i == null ? void 0 : i.classes) != null ? n : "";
    this.mode === "text" && (u += " ML__text");
    let c = typeof l == "string" || l === void 0 ? new B(l ?? null, { type: s, isSelected: this.isSelected, mode: this.mode, maxFontSize: t.scalingFactor, style: y(f({ variant: "normal" }, this.style), { fontSize: Math.max(1, t.size + t.mathstyle.sizeDelta) }), letterShapeStyle: t.letterShapeStyle, classes: u }) : (o = xt.createBox(t, l, { type: s, classes: u })) != null ? o : new B(null);
    return t.isTight && (c.isTight = !0), (this.mode !== "math" || this.style.variant === "main") && (c.italic = 0), c.right = c.italic, this.bind(t, c), this.caret && !this.superscript && !this.subscript && (c.caret = this.caret), c;
  }
  isDigit() {
    var t;
    return this.type === "mord" && this.value ? /^[\d,\.]$/.test(this.value) : this.type === "group" && ((t = this.body) == null ? void 0 : t.length) === 2 ? this.body[0].type === "first" && this.body[1].value === "," : !1;
  }
  asDigit() {
    var t;
    return this.type === "mord" && this.value && /^[\d,\.]$/.test(this.value) ? this.value : this.type === "group" && ((t = this.body) == null ? void 0 : t.length) === 2 && this.body[0].type === "first" && this.body[1].value === "," ? "." : "";
  }
};
function lf(e) {
  let t, i = [], r = [];
  for (let a of e) {
    if (a.type === "first") {
      r.push(a);
      continue;
    }
    if (!t && !a.style) r.push(a);
    else {
      let n = a.style;
      t && n.color === t.color && n.backgroundColor === t.backgroundColor && n.fontSize === t.fontSize ? r.push(a) : (r.length > 0 && i.push(r), r = [a], t = n);
    }
  }
  return r.length > 0 && i.push(r), i;
}
function sf(e, t, i) {
  var r, a, n, o, l;
  if (!t || t.length === 0) return null;
  let s = new W({ parent: e }, i.style), u = !((r = s.atomIdsSettings) != null && r.groupNumbers), c = [];
  if (t.length === 1) {
    let h = t[0], p = h.render(s);
    p && (u && h.isSelected && p.selected(!0), c = [p]);
  } else {
    let h = "", p = !0;
    for (let m of t) {
      (a = s.atomIdsSettings) != null && a.groupNumbers && h && (p && m.isDigit() || !p && fl(m)) && (s.atomIdsSettings.overrideID = h);
      let b = m.render(s);
      s.atomIdsSettings && (s.atomIdsSettings.overrideID = void 0), b && ((n = s.atomIdsSettings) != null && n.groupNumbers && ((m.isDigit() || fl(m)) && (!h || p !== m.isDigit()) && (p = m.isDigit(), h = (o = m.id) != null ? o : ""), h && (!(m.isDigit() || fl(m)) || !m.hasEmptyBranch("superscript") || !m.hasEmptyBranch("subscript")) && (h = "")), u && m.isSelected && b.selected(!0), c.push(b));
    }
  }
  if (c.length === 0) return null;
  let d = new B(c, y(f({ isTight: s.isTight }, i), { type: (l = i.type) != null ? l : "lift" }));
  return d.isSelected = c.every((h) => h.isSelected), d.wrap(s);
}
function fl(e) {
  return e.mode === "text";
}
function uf(e) {
  return e.map((t) => t === null ? "<null>" : Array.isArray(t) && t[0] instanceof M ? { atoms: t.map((i) => i.toJson()) } : typeof t == "object" && "group" in t ? { group: t.group.map((i) => i.toJson()) } : t);
}
var Sr = class nh extends M {
  constructor(t, i, r) {
    super({ type: "text", command: t, mode: "text", displayContainsHighlight: !0 }), this.value = i, this.verbatimLatex = i, this.applyStyle(r);
  }
  static fromJson(t) {
    return new nh(t.command, t.value, t.style);
  }
  render(t) {
    let i = this.createBox(t);
    return this.caret && (i.caret = this.caret), i;
  }
  _serialize(t) {
    var i;
    return (i = this.verbatimLatex) != null ? i : X0("text", this.value.codePointAt(0));
  }
};
function cf(e, t) {
  if (e.direction === t.direction) {
    let i = e.ranges.length;
    if (t.ranges.length === i) {
      let r = 0;
      for (; r < i && df(e.ranges[r], t.ranges[r]) === "equal"; ) r++;
      return r === i ? "equal" : "different";
    }
  }
  return "different";
}
function df(e, t) {
  return e[0] === t[0] && e[1] === t[1] ? "equal" : "different";
}
function we(e) {
  let t = 1 / 0, i = -1 / 0;
  for (let r of e.ranges) t = Math.min(t, r[0], r[1]), i = Math.max(i, r[0], r[1]);
  return [t, i];
}
function Zt(e) {
  return typeof e == "number" && !Number.isNaN(e);
}
function Qn(e) {
  return Array.isArray(e) && e.length === 2;
}
function On(e) {
  return e != null && typeof e == "object" && "ranges" in e && Array.isArray(e.ranges);
}
function hf(e, t) {
  let i = e.at(t), r;
  if (i) {
    r = i.mode;
    let a = i.parent;
    for (; !r && a; ) a && (r = a.mode), a = a.parent;
  }
  return r;
}
function pf(e, t) {
  if (!t) return "";
  if (typeof t == "string") return t;
  if (!e || t.after === void 0) return t.value;
  let i = !1, r = !1, a = !1, n = !1, o = !1, l = !1, s = !1, u = !1, c = !1, d = !1, h = !1, p = !1, m = !1, b = !1, v = !1, g = e[0], w = 0;
  for (; g != null && g.type && /^(subsup|placeholder)$/.test(g.type); ) w += 1, g = e[w];
  return i = !g || g.type === "first", g && (b = g.mode === "text", r = !b && g.type === "mord" && Ol.test(g.value), a = !b && g.type === "mord" && /\d+$/.test(g.value), n = !b && g.isFunction, o = g.type === "genfrac", l = g.type === "surd", s = g.type === "mbin", u = g.type === "mrel", c = g.type === "mop" || g.type === "operator" || g.type === "extensible-symbol", d = g.type === "mpunct" || g.type === "minner", h = g.type === "array", p = g.type === "mopen", m = g.type === "mclose" || g.type === "leftright", v = g.type === "space"), t.after.includes("nothing") && i || t.after.includes("letter") && r || t.after.includes("digit") && a || t.after.includes("function") && n || t.after.includes("frac") && o || t.after.includes("surd") && l || t.after.includes("binop") && s || t.after.includes("relop") && u || t.after.includes("operator") && c || t.after.includes("punct") && d || t.after.includes("array") && h || t.after.includes("openfence") && p || t.after.includes("closefence") && m || t.after.includes("text") && b || t.after.includes("space") && v ? t.value : "";
}
function Ls(e, t, i) {
  return i ? pf(e, i[t]) : "";
}
var oh = { "&": "\\&", "%": "\\%", $: "\\$", "''": "^{\\doubleprime}", "'''": "^{\\prime\\prime\\prime}", "''''": "^{\\prime\\prime\\prime\\prime}", alpha: "\\alpha", delta: "\\delta", Delta: "\\Delta", pi: "\\pi", Pi: "\\Pi", theta: "\\theta", Theta: "\\Theta", ii: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\imaginaryI" }, jj: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\imaginaryJ" }, ee: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\exponentialE" }, nabla: "\\nabla", grad: "\\nabla", del: "\\partial", deg: { after: "digit+space", value: "\\degree" }, infty: "\\infty", "∞": "\\infty", oo: { after: "nothing+digit+frac+surd+binop+relop+punct+array+openfence+closefence+space", value: "\\infty" }, "∑": "\\sum", sum: "\\sum_{#?}^{#?}", int: "\\int_{#?}^{#?}", prod: "\\prod_{#?}^{#?}", sqrt: "\\sqrt{#?}", "∆": "\\differentialD", "∂": "\\differentialD", sin: "\\sin", cos: "\\cos", tan: "\\tan", arccos: "\\arccos", arcsin: "\\arcsin", arctan: "\\arctan", arctg: "\\operatorname{arctg}", arcsec: "\\operatorname{arcsec}", arccsc: "\\operatorname{arccsc}", arsinh: "\\operatorname{arsinh}", arccosh: "\\operatorname{arccosh}", arcosh: "\\operatorname{arcosh}", artanh: "\\operatorname{artanh}", arctanh: "\\operatorname{arctanh}", arcsech: "\\operatorname{arcsech}", arccsch: "\\operatorname{arccsch}", ch: "\\operatorname{ch}", cosec: "\\operatorname{cosec}", cosh: "\\cosh", cot: "\\cot", cotg: "\\operatorname{cotg}", coth: "\\coth", csc: "\\csc", ctg: "\\operatorname{ctg}", cth: "\\operatorname{cth}", sec: "\\sec", sech: "\\operatorname{sech}", sinh: "\\sinh", sh: "\\operatorname{sh}", tanh: "\\tanh", tg: "\\operatorname{tg}", th: "\\operatorname{th}", arg: "\\arg", lg: "\\lg", lb: "\\operatorname{lb}", log: "\\log_{#?}", ln: "\\ln", exp: "\\exp", lim: "\\lim_{#?\\to#?}", dx: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\differentialD x" }, dy: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\differentialD y" }, dt: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\differentialD t" }, AA: "\\forall", EE: "\\exists", "!EE": "\\nexists", "&&": "\\land", xin: { after: "nothing+text+relop+punct+openfence+space", value: "x \\in" }, sint: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\sin t" }, in: { after: "nothing+letter+closefence", value: "\\in" }, "!in": "\\notin", NN: "\\mathbb{N}", ZZ: "\\mathbb{Z}", QQ: "\\mathbb{Q}", RR: "\\mathbb{R}", CC: "\\mathbb{C}", xx: "\\times", "+-": "\\pm", "≠": "\\ne", "!=": "\\ne", "≥": "\\ge", ">=": "\\ge", "≤": "\\le", "<=": "\\le", "<<": "\\ll", ">>": "\\gg", "~~": "\\approx", "≈": "\\approx", "?=": "\\questeq", "÷": "\\div", "¬": "\\neg", ":=": "\\coloneq", "::": "\\Colon", "(:": "\\langle", ":)": "\\rangle", beta: "\\beta", chi: "\\chi", epsilon: "\\epsilon", varepsilon: "\\varepsilon", eta: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\eta" }, gamma: "\\gamma", Gamma: "\\Gamma", iota: "\\iota", kappa: "\\kappa", lambda: "\\lambda", Lambda: "\\Lambda", mu: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\mu" }, nu: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\nu" }, µ: "\\mu", phi: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\phi" }, Phi: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\Phi" }, varphi: "\\varphi", psi: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\psi" }, Psi: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\Psi" }, rho: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\rho" }, sigma: "\\sigma", Sigma: "\\Sigma", tau: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\tau" }, vartheta: "\\vartheta", upsilon: "\\upsilon", xi: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space", value: "\\xi" }, Xi: { after: "nothing+digit+function+frac+surd+binop+relop+punct+array+openfence+closefence+space+text", value: "\\Xi" }, zeta: "\\zeta", omega: "\\omega", Omega: "\\Omega", Ω: "\\omega", forall: "\\forall", exists: "\\exists", "!exists": "\\nexists", ":.": "\\therefore", liminf: "\\liminf_{#?}", limsup: "\\limsup_{#?}", argmin: "\\operatorname*{arg~min}_{#?}", argmax: "\\operatorname*{arg~max}_{#?}", det: "\\det", mod: "\\bmod{#?}", "(mod": "\\pmod{#?}", max: "\\max", min: "\\min", erf: "\\operatorname{erf}", erfc: "\\operatorname{erfc}", bessel: "\\operatorname{bessel}", mean: "\\operatorname{mean}", median: "\\operatorname{median}", fft: "\\operatorname{fft}", lcm: "\\operatorname{lcm}", gcd: "\\gcd", randomReal: "\\operatorname{randomReal}", randomInteger: "\\operatorname{randomInteger}", Re: "\\operatorname{Re}", Im: "\\operatorname{Im}", mm: { after: "nothing+digit+operator", value: "\\operatorname{mm}" }, cm: { after: "nothing+digit+operator", value: "\\operatorname{cm}" }, km: { after: "nothing+digit+operator", value: "\\operatorname{km}" }, kg: { after: "nothing+digit+operator", value: "\\operatorname{kg}" }, ft: { after: "nothing+digit+operator", value: "\\operatorname{ft}" }, inch: { after: "nothing+digit+operator", value: "\\operatorname{inch}" }, mi: { after: "nothing+digit+operator", value: "\\operatorname{mi}" }, "...": "\\ldots", "+...": "+\\cdots", "-...": "-\\cdots", "->...": "\\to\\cdots", "-->...": "\\longrightarrow\\cdots", "->": "\\to", "|->": "\\mapsto", "-->": "\\longrightarrow", "<--": "\\longleftarrow", "=>": "\\Rightarrow", "==>": "\\Longrightarrow", "<=>": "\\iff", "<->": "\\leftrightarrow", "(.)": "\\odot", "(+)": "\\oplus", "(/)": "\\oslash", "(*)": "\\otimes", "(-)": "\\ominus", "||": "\\Vert", "*": "\\cdot", "**": "\\star", "***": "\\ast", "//": "\\slash", "\\\\": "\\backslash", setminus: "\\backslash", "|><": "\\ltimes", "><|": "\\rtimes", "|><|": "\\bowtie", "-:": "\\div", divide: "\\div", "@": "\\circ", "^^": "\\wedge", "^^^": "\\bigwedge", vv: "\\vee", vvv: "\\bigvee", nn: "\\cap", nnn: "\\bigcap", uu: "\\cup", uuu: "\\bigcup", "-=": "\\equiv", "~=": "\\cong", lt: "<", "lt=": "\\leq", gt: ">", "gt=": "\\geq", "-<": "\\prec", "-lt": "\\prec", "-<=": "\\preceq", ">-=": "\\succeq", prop: "\\propto", diamond: "\\diamond", square: "\\square", iff: "\\iff", sub: "\\subset", sup: "\\supset", sube: "\\subseteq", supe: "\\supseteq", uarr: "\\uparrow", darr: "\\downarrow", rarr: "\\rightarrow", rArr: "\\Rightarrow", larr: "\\leftarrow", lArr: "\\Leftarrow", harr: "\\leftrightarrow", hArr: "\\Leftrightarrow", aleph: "\\aleph", and: "\\land", or: "\\lor", not: "\\neg", "_|_": "\\bot", TT: "\\top", "|--": "\\vdash", "|==": "\\models", "|__": "\\lfloor", "__|": "\\rfloor", "|~": "\\lceil", "~|": "\\rceil", ">->": "\\rightarrowtail", "->>": "\\twoheadrightarrow", ">->>": "\\twoheadrightarrowtail", times: "\\times", of: "\\circ", infinity: "\\infty", defint: "\\int_{#?}^{#?}", approaches: "\\to", ceil: "\\left\\lceil#?\\right\\rceil", floor: "\\left\\lfloor#?\\right\\rfloor", union: "\\cup", asterisk: "\\ast", frac: "\\frac{#?}{#?}", cbrt: "\\sqrt[3]{#?}", nthroot: "\\sqrt[#?]{#?}" };
function ca(e, t) {
  var i;
  let r = (i = t == null ? void 0 : t.format) != null ? i : "auto";
  return r === "auto" && ([r, e] = mf(e)), r === "ascii-math" ? (e = e.replace(/\u2061/gu, ""), e = e.replace(/\u3016/gu, "{"), e = e.replace(/\u3017/gu, "}"), e = e.replace(/([^\\])sinx/g, "$1\\sin x"), e = e.replace(/([^\\])cosx/g, "$1\\cos x "), e = e.replace(/\u2013/g, "-"), ["ascii-math", Ke(e, { inlineShortcuts: t == null ? void 0 : t.inlineShortcuts })]) : ["latex", e];
}
function Ke(e, t) {
  var i;
  if (e = e.trim(), !e) return "";
  let r = (i = t.inlineShortcuts) != null ? i : oh;
  if (e.startsWith("^") || e.startsWith("_")) {
    let { match: l, rest: s } = gi(e.slice(1), { inlineShortcuts: r, noWrap: !0 });
    return `${e[0]}{${l}}${Ke(s, t)}`;
  }
  let a = e.match(/^(sqrt|\u221A)(.*)/);
  if (a) {
    let { match: l, rest: s } = gi(a[2], { inlineShortcuts: r, noWrap: !0 });
    return `\\sqrt{${l ?? "\\placeholder{}"}}${Ke(s, t)}`;
  }
  if (a = e.match(/^(\\cbrt|\u221B)(.*)/), a) {
    let { match: l, rest: s } = gi(a[2], { inlineShortcuts: r, noWrap: !0 });
    return `\\sqrt[3]{${l ?? "\\placeholder{}"}}${Ke(s, t)}`;
  }
  if (a = e.match(/^abs(.*)/), a) {
    let { match: l, rest: s } = gi(a[1], { inlineShortcuts: r, noWrap: !0 });
    return `\\left|${l ?? "\\placeholder{}"}\\right|${Ke(s, t)}`;
  }
  if (a = e.match(/^["”“](.*?)["”“](.*)/), a) return `\\text{${a[1]}}${Ke(a[2], t)}`;
  if (a = e.match(/^([^a-zA-Z0-9\(\{\[\_\^\\\s"]+)(.*)/), a) return `${Vd(a[1], r)}${Ke(a[2], t)}`;
  if (/^([fgh])[^a-zA-Z]/.test(e)) {
    let { rest: l, match: s } = gi(e.slice(1), { inlineShortcuts: r, noWrap: !0 }), u = "";
    return e[1] === "(" ? u = `${e[0]}\\left(${s}\\right)` : u = e[0] + s, u + Ke(l, t);
  }
  if (a = e.match(/^([a-zA-Z]+)(.*)/), a) return Vd(a[1], r) + Ke(a[2], t);
  let { match: n, rest: o } = gi(e, { inlineShortcuts: r, noWrap: !0 });
  if (n && o[0] === "/") {
    let l = gi(o.slice(1), { inlineShortcuts: r, noWrap: !0 });
    if (l.match) return `\\frac{${n}}{${l.match}}${Ke(l.rest, t)}`;
  } else return e.startsWith("(") ? "\\left(" + n + "\\right)" + Ke(o, t) : n + Ke(o, t);
  return a = e.match(/^(\s+)(.*)$/), a ? " " + Ke(a[2], t) : e;
}
var qd = { "[": "\\lbrack", "]": "\\rbrack", "{": "\\lbrace", "}": "\\rbrace" };
function gi(e, t) {
  var i, r;
  let a = "";
  e = e.trim();
  let n = e, o = e.charAt(0), l = { "(": ")", "{": "}", "[": "]" }[o];
  if (l) {
    let s = 1, u = 1;
    for (; u < e.length && s > 0; ) e[u] === o && s++, e[u] === l && s--, u++;
    if (s === 0) {
      let c = Ke(e.substring(1, u - 1), t);
      t.noWrap && o === "(" ? a = c : a = `\\left${(i = qd[o]) != null ? i : o}${c}\\right${(r = qd[l]) != null ? r : l}`, n = e.slice(Math.max(0, u));
    } else a = e.substring(1, u), n = "";
  } else {
    let s = e.match(/^([a-zA-Z]+)/);
    if (s) {
      let u = Ls(null, e, t.inlineShortcuts);
      if (u) return u = u.replace("_{#?}", ""), u = u.replace("^{#?}", ""), { match: u, rest: e.slice(u.length) };
    }
    if (s = e.match(/^([a-zA-Z])/), s) return { match: s[1], rest: e.slice(1) };
    if (s = e.match(/^(-)?\d+(\.\d*)?/), s) return { match: s[0], rest: e.slice(s[0].length) };
    /^\\(left|right)/.test(e) || (s = e.match(/^(\\[a-zA-Z]+)/), s && (n = e.slice(s[1].length), a = s[1]));
  }
  return { match: a, rest: n };
}
function Vd(e, t) {
  let i = Ls(null, e, t);
  return i ? (i = i.replace("_{#?}", ""), i = i.replace("^{#?}", ""), i += " ") : i = e, i;
}
var lh = [["\\[", "\\]"], ["\\(", "\\)"], ["$$", "$$"], ["$", "$"], ["\\begin{math}", "\\end{math}"], ["\\begin{displaymath}", "\\end{displaymath}"], ["\\begin{equation}", "\\end{equation}"], ["\\begin{equation*}", "\\end{equation*}"]];
function Ds(e) {
  let t = e.trim();
  for (let i of lh) if (t.startsWith(i[0]) && t.endsWith(i[1])) return [!0, t.substring(i[0].length, t.length - i[1].length)];
  return [!1, e];
}
function mf(e) {
  if (e = e.trim(), e.length <= 1) return ["latex", e];
  let t;
  return [t, e] = Ds(e), t ? ["latex", e] : e.startsWith("`") && e.endsWith("`") ? (e = e.substring(1, e.length - 1), ["ascii-math", e]) : e.includes("\\") ? ["latex", e] : /\$.+\$/.test(e) ? ["latex", `\\text{${e}}`] : [void 0, e];
}
var ff = "$$", gf = "$$", bf = (e, t, i) => (lh.some((r) => t.startsWith(r[0]) && t.endsWith(r[1])) || (t = `${ff} ${t} ${gf}`), t), sh = class Pn {
  constructor(t) {
    Pn._modes[t] = this;
  }
  static onPaste(t, i, r) {
    var a;
    if (!i.contentEditable && i.userSelect === "none") return i.model.announce("plonk"), !1;
    if (typeof r == "string") {
      let o = new DataTransfer();
      o.setData("text/plain", r), r = o;
    }
    let n = new ClipboardEvent("paste", { clipboardData: r, cancelable: !0 });
    return (a = i.host) != null && a.dispatchEvent(n) ? Pn._modes[t].onPaste(i, r) : !1;
  }
  static copyToClipboard(t, i) {
    if (!t.contentEditable && t.userSelect === "none") {
      t.model.announce("plonk");
      return;
    }
    let r = t.model, a = r.selectionIsCollapsed ? [0, r.lastOffset] : we(r.selection), n = r.getValue(a, i);
    navigator.clipboard.writeText(n).then(() => {
    }, () => t.model.announce("plonk"));
  }
  static onCopy(t, i) {
    var r;
    if (!i.clipboardData) return;
    if (!t.contentEditable && t.userSelect === "none") {
      t.model.announce("plonk");
      return;
    }
    let a = t.model, n = a.selectionIsCollapsed ? [0, a.lastOffset] : we(a.selection), o = a.getAtoms(n);
    if (o.every((l) => l.mode === "text" || !l.mode)) i.clipboardData.setData("text/plain", o.filter((l) => l instanceof Sr).map((l) => l.value).join(""));
    else if (o.every((l) => l.mode === "latex")) i.clipboardData.setData("text/plain", a.getAtoms(n, { includeChildren: !0 }).map((l) => {
      var s;
      return (s = l.value) != null ? s : "";
    }).join(""));
    else {
      let l;
      o.length === 1 && o[0].verbatimLatex !== void 0 ? l = o[0].verbatimLatex : l = a.getValue(n, "latex-expanded"), i.clipboardData.setData("application/x-latex", l);
      try {
        i.clipboardData.setData("text/plain", t.options.onExport(t, l, n));
      } catch {
      }
      if (o.length === 1) {
        let s = o[0];
        (s.type === "root" || s.type === "group") && (o = s.body.filter((u) => u.type !== "first"));
      }
      try {
        i.clipboardData.setData("application/json+mathlive", JSON.stringify(o.map((s) => s.toJson())));
      } catch {
      }
      if ((r = window[Symbol.for("io.cortexjs.compute-engine")]) != null && r.ComputeEngine) {
        let s = globalThis.MathfieldElement.computeEngine;
        if (s) try {
          let u = s.jsonSerializationOptions;
          s.jsonSerializationOptions = { metadata: ["latex"] };
          let c = s.parse(a.getValue(n, "latex-unstyled"));
          s.jsonSerializationOptions = u;
          let d = JSON.stringify(c.json);
          d && i.clipboardData.setData("application/json", d);
        } catch {
        }
      }
    }
    i.preventDefault();
  }
  static insert(t, i, r = {}) {
    var a;
    let n = r.mode === "auto" ? t.mode : (a = r.mode) != null ? a : t.mode;
    return Pn._modes[n].insert(t, i, r);
  }
  onPaste(t, i) {
    return !1;
  }
  insert(t, i, r) {
    return !1;
  }
};
sh._modes = {};
var Y = sh, yf = [{ key: "left", command: "moveToPreviousChar" }, { key: "right", command: "moveToNextChar" }, { key: "up", command: "moveUp" }, { key: "down", command: "moveDown" }, { key: "shift+[ArrowLeft]", command: "extendSelectionBackward" }, { key: "shift+[ArrowRight]", command: "extendSelectionForward" }, { key: "shift+[ArrowUp]", command: "extendSelectionUpward" }, { key: "shift+[ArrowDown]", command: "extendSelectionDownward" }, { key: "[Backspace]", command: "deleteBackward" }, { key: "[Delete]", command: "deleteForward" }, { key: "shift+[Backspace]", command: "deleteForward" }, { key: "alt+[Backspace]", command: "deletePreviousWord" }, { key: "alt+[Delete]", command: "deleteNextWord" }, { key: "ctrl+[Backspace]", command: "deleteToGroupStart" }, { key: "ctrl+[Delete]", command: "deleteToGroupEnd" }, { key: "ctrl+shift+[Backspace]", command: "deleteToGroupEnd" }, { key: "alt+[ArrowLeft]", command: "moveToPreviousWord" }, { key: "alt+[ArrowRight]", command: "moveToNextWord" }, { key: "shift+alt+[ArrowLeft]", command: "extendToPreviousWord" }, { key: "shift+alt+[ArrowRight]", command: "extendToNextWord" }, { key: "ctrl+[ArrowLeft]", command: "moveToGroupStart" }, { key: "ctrl+[ArrowRight]", command: "moveToGroupEnd" }, { key: "shift+ctrl+[ArrowLeft]", command: "extendToGroupStart" }, { key: "shift+ctrl+[ArrowRight]", command: "extendToGroupEnd" }, { key: "[Home]", command: "moveToMathfieldStart" }, { key: "cmd+[ArrowLeft]", command: "moveToMathfieldStart" }, { key: "shift+[Home]", command: "extendToMathFieldStart" }, { key: "shift+cmd+[ArrowLeft]", command: "extendToMathFieldStart" }, { key: "[End]", command: "moveToMathfieldEnd" }, { key: "cmd+[ArrowRight]", command: "moveToMathfieldEnd" }, { key: "shift+[End]", command: "extendToMathFieldEnd" }, { key: "shift+cmd+[ArrowRight]", command: "extendToMathFieldEnd" }, { key: "[Pageup]", command: "moveToGroupStart" }, { key: "[Pagedown]", command: "moveToGroupEnd" }, { key: "[Tab]", command: "moveToNextGroup" }, { key: "shift+[Tab]", command: "moveToPreviousGroup" }, { key: "[Escape]", ifMode: "math", command: ["switchMode", "latex"] }, { key: "[Escape]", ifMode: "text", command: ["switchMode", "latex"] }, { key: "[Escape]", ifMode: "latex", command: ["complete", "complete", { selectItem: "true" }] }, { key: "\\", ifMode: "math", command: ["switchMode", "latex", "", "\\"] }, { key: "[IntlBackslash]", ifMode: "math", command: ["switchMode", "latex", "", "\\"] }, { key: "[Tab]", ifMode: "latex", command: ["complete", "accept-suggestion"] }, { key: "[Return]", ifMode: "latex", command: ["complete", "accept-all"] }, { key: "[Enter]", ifMode: "latex", command: ["complete", "accept-all"] }, { key: "shift+[Escape]", ifMode: "latex", command: ["complete", "reject"] }, { key: "[ArrowDown]", ifMode: "latex", command: "nextSuggestion" }, { key: "[ArrowUp]", ifMode: "latex", command: "previousSuggestion" }, { key: "ctrl+a", ifPlatform: "!macos", command: "selectAll" }, { key: "cmd+a", command: "selectAll" }, { key: "[Cut]", command: "cutToClipboard" }, { key: "[Copy]", command: "copyToClipboard" }, { key: "[Paste]", command: "pasteFromClipboard" }, { key: "[Clear]", command: "deleteBackward" }, { key: "[Undo]", command: "undo" }, { key: "[Redo]", command: "redo" }, { key: "[EraseEof]", command: "deleteToGroupEnd" }, { key: "ctrl+x", ifPlatform: "ios", command: "cutToClipboard" }, { key: "cmd+x", ifPlatform: "ios", command: "cutToClipboard" }, { key: "ctrl+c", ifPlatform: "ios", command: "copyToClipboard" }, { key: "cmd+c", ifPlatform: "ios", command: "copyToClipboard" }, { key: "ctrl+v", ifPlatform: "ios", command: "pasteFromClipboard" }, { key: "cmd+v", ifPlatform: "ios", command: "pasteFromClipboard" }, { key: "ctrl+z", ifPlatform: "!macos", command: "undo" }, { key: "cmd+z", command: "undo" }, { key: "ctrl+y", ifPlatform: "!macos", command: "redo" }, { key: "shift+cmd+y", command: "redo" }, { key: "shift+ctrl+z", ifPlatform: "!macos", command: "redo" }, { key: "shift+cmd+z", command: "redo" }, { key: "ctrl+b", ifPlatform: "macos", command: "moveToPreviousChar" }, { key: "ctrl+f", ifPlatform: "macos", command: "moveToNextChar" }, { key: "ctrl+p", ifPlatform: "macos", command: "moveUp" }, { key: "ctrl+n", ifPlatform: "macos", command: "moveDown" }, { key: "ctrl+a", ifPlatform: "macos", command: "moveToMathfieldStart" }, { key: "ctrl+e", ifPlatform: "macos", command: "moveToMathfieldEnd" }, { key: "shift+ctrl+b", ifPlatform: "macos", command: "extendSelectionBackward" }, { key: "shift+ctrl+f", ifPlatform: "macos", command: "extendSelectionForward" }, { key: "shift+ctrl+p", ifPlatform: "macos", command: "extendSelectionUpward" }, { key: "shift+ctrl+n", ifPlatform: "macos", command: "extendSelectionDownward" }, { key: "shift+ctrl+a", ifPlatform: "macos", command: "extendToMathFieldStart" }, { key: "shift+ctrl+e", ifPlatform: "macos", command: "extendToMathFieldEnd" }, { key: "alt+ctrl+b", ifPlatform: "macos", command: "moveToPreviousWord" }, { key: "alt+ctrl+f", ifPlatform: "macos", command: "moveToNextWord" }, { key: "shift+alt+ctrl+b", ifPlatform: "macos", command: "extendToPreviousWord" }, { key: "shift+alt+ctrl+f", ifPlatform: "macos", command: "extendToNextWord" }, { key: "ctrl+h", ifPlatform: "macos", command: "deleteBackward" }, { key: "ctrl+d", ifPlatform: "macos", command: "deleteForward" }, { key: "ctrl+l", ifPlatform: "macos", command: "scrollIntoView" }, { key: "ctrl+[Digit2]", ifMode: "math", command: ["insert", "\\sqrt{#0}"] }, { key: "ctrl+[Digit5]", ifMode: "math", command: "moveToOpposite" }, { key: "ctrl+[Digit6]", ifMode: "math", command: "moveToSuperscript" }, { key: "ctrl+[Return]", ifMode: "math", command: "addRowAfter" }, { key: "ctrl+[Enter]", ifMode: "math", command: "addRowAfter" }, { key: "cmd+[Return]", ifMode: "math", command: "addRowAfter" }, { key: "cmd+[Enter]", ifMode: "math", command: "addRowAfter" }, { key: "alt+p", ifMode: "math", command: ["insert", "\\pi"] }, { key: "alt+v", ifMode: "math", command: ["insert", "\\sqrt{#0}"] }, { key: "alt+shift+v", ifMode: "math", command: ["insert", "\\sqrt[#0]{#1}"] }, { key: "alt+o", ifMode: "math", command: ["insert", "\\emptyset"] }, { key: "alt+d", ifMode: "math", command: ["insert", "\\differentialD"] }, { key: "shift+alt+o", ifMode: "math", command: ["insert", "\\varnothing"] }, { key: "shift+alt+d", ifMode: "math", command: ["insert", "\\partial"] }, { key: "alt+[Backslash]", ifMode: "math", command: ["insert", "\\backslash"] }, { key: "[NumpadDivide]", ifMode: "math", command: ["insert", "\\frac{#@}{#?}"] }, { key: "alt+[NumpadDivide]", ifMode: "math", command: ["insert", "\\frac{#?}{#@}"] }, { key: "shift+alt+k", command: "toggleKeystrokeCaption" }, { key: "alt+[Space]", command: "toggleContextMenu" }, { key: "alt+shift+[Space]", command: "toggleVirtualKeyboard" }, { key: "alt+ctrl+[ArrowUp]", command: ["speak", "all", { withHighlighting: !1 }] }, { key: "alt+ctrl+[ArrowDown]", command: ["speak", "selection", { withHighlighting: !1 }] }, { key: "shift+[Quote]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["switchMode", "text", "", ""] }, { key: "shift+[Quote]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "text", command: ["switchMode", "math", "", ""] }, { key: "shift+alt+[KeyT]", ifMode: "math", command: ["switchMode", "text"] }, { key: "shift+alt+[KeyT]", ifMode: "text", command: ["switchMode", "math"] }, { key: "/", ifMode: "math", command: ["insert", "\\frac{#@}{#?}"] }, { key: "alt+/", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "/"] }, { key: "alt+shift+/", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "/"] }, { key: "alt+[BracketLeft]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "\\left\\lbrack #0 \\right\\rbrack"] }, { key: "ctrl+[Minus]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: "moveToSubscript" }, { key: "shift+alt+[BracketLeft]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "\\left\\lbrace #0 \\right\\rbrace"] }, { key: "ctrl+;", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: "addRowAfter" }, { key: "cmd+;", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: "addRowAfter" }, { key: "shift+ctrl+;", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: "addRowBefore" }, { key: "shift+cmd+;", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: "addRowBefore" }, { key: "alt+[Tab]", ifMode: "math", command: "addColumnAfter" }, { key: "shift+alt+[Tab]", ifMode: "math", command: "addColumnBefore" }, { key: "alt+[Enter]", ifMode: "math", command: "addRowAfter" }, { key: "shift+alt+[Enter]", ifMode: "math", command: "addRowBefore" }, { key: "alt+[Return]", ifMode: "math", command: "addRowAfter" }, { key: "shift+alt+[Return]", ifMode: "math", command: "addRowBefore" }, { key: "shift+[Backspace]", ifMode: "math", command: "removeColumn" }, { key: "shift+[Delete]", ifMode: "math", command: "removeRow" }, { key: "shift+alt+[Backspace]", ifMode: "math", command: "removeRow" }, { key: "alt+[Digit5]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "$\\infty"] }, { key: "alt+[Digit9]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "("] }, { key: "alt+[Digit0]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", ")"] }, { key: "alt+|", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "|"] }, { key: "shift+[Backquote]", ifLayout: ["apple.en-intl", "windows.en-intl", "linux.en"], ifMode: "math", command: ["insert", "\\~"] }, { key: "[Backquote]", ifLayout: ["windows.french", "linux.french"], ifMode: "math", command: ["insert", "^2"] }, { key: "[Backquote]", ifLayout: ["windows.german", "linux.german"], ifMode: "math", command: ["insert", "^"] }, { key: "[IntlBackslash]", ifLayout: ["apple.german"], ifMode: "math", command: ["insert", "^"] }], vf = { "\\sqrt": ["alt+v", "ctrl+[Digit2]"], "\\pi": "alt+p", "\\infty": "alt+[Digit5]", "\\differentialD": "alt+d", "\\partial": "shift+alt+d", "\\frac": "Slash", "\\emptyset": "alt+o", "\\varnothing": "shift+alt+o", "\\~": "~" };
function ct(e) {
  var t;
  return ((t = e.element) == null ? void 0 : t.mathfield) === e;
}
function xf(e) {
  var t, i;
  return (i = (t = e.querySelector(".ML__caret")) != null ? t : e.querySelector(".ML__text-caret")) != null ? i : e.querySelector(".ML__latex-caret");
}
function In(e) {
  let t = xf(e);
  if (!t) return null;
  let i = t.getBoundingClientRect();
  return { x: i.right, y: i.bottom, height: i.height };
}
function _f(e) {
  var t;
  if (!e.parent) return "root";
  let i = (t = e.parent.id) != null ? t : "";
  return i += typeof e.parentBranch == "string" ? "-" + e.parentBranch : `-${e.parentBranch[0]}/${e.parentBranch[0]}`, i;
}
function uh(e, t, i) {
  if (!t) return null;
  let r = e.field.getBoundingClientRect(), a = t.right - t.left, n = t.bottom - t.top, o = Math.ceil(t.left - r.left + e.field.scrollLeft * i), l = Math.ceil(t.top - r.top);
  return { left: o, right: o + a, top: l, bottom: l + n };
}
function Wl(e) {
  let t = e, i = t.getBoundingClientRect();
  for (; i.bottom === i.top && t.parentElement instanceof Element && (t = t.parentElement, i = t.getBoundingClientRect(), i.bottom === i.top); ) ;
  let r = getComputedStyle(t), a = parseInt(r.marginRight), n = i.right - i.left, o = i.bottom - i.top;
  if (n === 0 || !Number.isFinite(n)) {
    let s = parseFloat(r.width);
    Number.isFinite(s) && s > 0 ? n = s : t instanceof HTMLElement && t.offsetWidth > 0 && (n = t.offsetWidth);
  }
  if (o === 0 || !Number.isFinite(o)) {
    let s = parseFloat(r.height);
    Number.isFinite(s) && s > 0 ? o = s : t instanceof HTMLElement && t.offsetHeight > 0 && (o = t.offsetHeight);
  }
  let l = { top: i.top - 1, bottom: i.top - 1 + o, left: i.left, right: i.left + n - 1 + a };
  if (e.children.length === 0 || e.tagName.toUpperCase() === "SVG") return l;
  for (let s of e.children) if (s.nodeType === 1 && "atomId" in s.dataset && !s.classList.contains("ML__pstrut")) {
    let u = Wl(s);
    l.left = Math.min(l.left, u.left), l.right = Math.max(l.right, u.right), l.top = Math.min(l.top, u.top), l.bottom = Math.max(l.bottom, u.bottom);
  }
  return l;
}
function Pi(e, t) {
  var i, r;
  if (!t.id) return null;
  let a = (r = (i = e.atomBoundsCache) == null ? void 0 : i.get(t.id)) != null ? r : null;
  if (a !== null) return a;
  let n = e.field.querySelectorAll(`[data-atom-id="${t.id}"]`), o = Array.from(n);
  if (t.type === "prompt") {
    for (let l of o) if (l.classList.contains("ML__prompt-atom")) {
      let s = l.querySelector(".ML__prompt");
      if (s) {
        let u = Wl(s);
        a ? (a.left = Math.min(a.left, u.left), a.right = Math.max(a.right, u.right), a.top = Math.min(a.top, u.top), a.bottom = Math.max(a.bottom, u.bottom)) : a = u;
      }
    }
  }
  for (let l of o) {
    let s = Wl(l);
    a ? (a.left = Math.min(a.left, s.left), a.right = Math.max(a.right, s.right), a.top = Math.min(a.top, s.top), a.bottom = Math.max(a.bottom, s.bottom)) : a = s;
  }
  return e.atomBoundsCache && (a ? e.atomBoundsCache.set(t.id, a) : e.atomBoundsCache.delete(t.id)), a ?? null;
}
function wf(e, t) {
  let [i, r] = t, a = null;
  for (let n = i; n <= r; n++) {
    let o = Pi(e, e.model.at(n));
    o && (a ? (a.top = Math.min(a.top, o.top), a.bottom = Math.max(a.bottom, o.bottom), a.left = Math.min(a.left, o.left), a.right = Math.max(a.right, o.right)) : a = o);
  }
  return a ?? { top: 0, bottom: 0, left: 0, right: 0 };
}
function kf(e, t, i) {
  let r = /* @__PURE__ */ new Map(), a = e.field, n = a.offsetWidth, o = Math.floor(a.getBoundingClientRect().width) / n;
  o = isNaN(o) ? 1 : o;
  for (let l of e.model.getAtoms(t, { includeChildren: !0 })) {
    if (i != null && i.excludeAtomsWithBackground && l.style.backgroundColor) continue;
    let s = uh(e, Pi(e, l), o);
    if (s) {
      let u = _f(l);
      if (r.has(u)) {
        let c = r.get(u);
        r.set(u, { left: Math.min(c.left, s.left), right: Math.max(c.right, s.right), top: Math.min(c.top, s.top), bottom: Math.max(c.bottom, s.bottom) });
      } else r.set(u, s);
    }
  }
  return [...r.values()];
}
function ch(e, t) {
  return e.model.selection.ranges.reduce((i, r) => i.concat(...kf(e, r, t)), []);
}
function Es(e, t) {
  return e === "*" || t === "none" ? !0 : t === "same-origin" ? !window.origin || e === window.origin : typeof t == "function" ? t(e) : !1;
}
function dh(e) {
  let t = 0, i = 0, r = e.offsetWidth, a = e.offsetHeight;
  for (; e instanceof HTMLElement; ) t += e.offsetTop, i += e.offsetLeft, e = e.offsetParent;
  return new DOMRect(i, t, r, a);
}
function hh(e, t) {
  if (!e) return;
  let i = e.model.at(t);
  if (!i) return;
  let r = {}, a = Pi(e, i);
  a && (r.bounds = new DOMRect(a.left, a.top, a.right - a.left, a.bottom - a.top)), r.depth = i.treeDepth - 2, r.style = i.style;
  let n = i;
  for (; n; ) {
    if (n.command === "\\htmlData" && n.args && typeof n.args[0] == "string") {
      let o = n.args[0].split(",");
      for (let l of o) {
        let s = l.match(/([^=]+)=(.+$)/);
        if (s) {
          let u = s[1].trim().replace(/ /g, "-");
          u && (r.data || (r.data = {}), r.data[u] = s[2]);
        } else {
          let u = l.trim().replace(/ /g, "-");
          u && (r.data || (r.data = {}), r.data[u] = void 0);
        }
      }
    }
    (n.command === "\\htmlId" || n.command === "\\cssId") && !r.id && n.args && typeof n.args[0] == "string" && (r.id = n.args[0]), n = n.parent;
  }
  return (i.mode === "math" || i.mode === "text") && (r.latex = M.serialize([i], { defaultMode: "math" })), r;
}
function Mf(e, t) {
  let i = e.model.at(t);
  for (; i; ) {
    if (i.command === "\\href") {
      let r = i.args[0];
      if (typeof r == "string") return r;
    }
    i = i.parent;
  }
  return "";
}
var Sf = `@keyframes ML__caret-blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}
:host {
  display: block;
}
.ML__container {
  display: inline-flex;
  flex-flow: row;
  justify-content: space-between;
  align-items: flex-end;
  min-height: 39px;
  /* Need some room for the virtual keyboard toggle */
  width: 100%;
  padding: 4px;
  box-sizing: border-box;
  /* This attribute is necessary to work around a Firefox issue where
  where clicking multiple times on the border leads to a focused mathfield that cannot be edited until focus is lost and regained (also fixes the multiple cursor issue on firefox that can occur with the same sequence of events).
  */
  pointer-events: auto;
  /* Prevent the browser from trying to interpret touch gestures in the field */
  /* "Disabling double-tap to zoom removes the need for browsers to
        delay the generation of click events when the user taps the screen." */
  touch-action: none;
  --_caret-color: var(--caret-color, hsl(var(--_hue), 40%, 49%));
  --_selection-color: var(--selection-color, #000);
  --_selection-background-color: var(--selection-background-color, hsl(var(--_hue), 70%, 85%));
  --_text-highlight-background-color: var(--highlight-text, hsla(var(--_hue), 40%, 50%, 0.1));
  --_contains-highlight-background-color: var(--contains-highlight-background-color, hsl(var(--_hue), 40%, 95%));
  --_smart-fence-color: var(--smart-fence-color, currentColor);
  --_smart-fence-opacity: var(--smart-fence-opacity, 0.5);
  --_contains-highlight-color: var(--contains-highlight-color, var(--_caret-color));
  --_latex-color: var(--latex-color, hsl(var(--_hue), 80%, 40%));
  --_correct-color: var(--correct-color, #10a000);
  --_incorrect-color: var(--incorrect-color, #a01b00);
  --_composition-background-color: var(--composition-background-color, #fff1c2);
  --_composition-text-color: var(--composition-text-color, black);
  --_composition-underline-color: var(--composition-underline-color, transparent);
  --_tooltip-border: var(--tooltip-border, 1px solid transparent);
  --_tooltip-border-radius: var(--tooltip-border-radius, 8px);
  --_tooltip-background-color: var(--tooltip-background-color, #616161);
  --_tooltip-color: var(--tooltip-color, #fff);
  --_tooltip-box-shadow: var(--tooltip-box-shadow, 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2));
}
@media (prefers-color-scheme: dark) {
  .ML__container {
    --_contains-highlight-color: var(--contains-highlight-color, hsl(var(--_hue), 85%, 75%));
    --_caret-color: var(--caret-color, hsl(var(--_hue), 65%, 55%));
    --_selection-color: var(--selection-color, #fff);
    --_selection-background-color: var(--selection-background-color, hsl(var(--_hue), 65%, 55%));
    --_text-highlight-background-color: var(--text-highlight-background-color, hsla(var(--_hue), 40%, 50%, 0.6));
    --_contains-highlight-background-color: var(--contains-highlight-background-color, hsl(var(--_hue), 5%, 34%));
    --_latex-color: var(--primary, hsl(var(--_hue), 40%, 50%));
    --_composition-background-color: #69571c;
    --_composition-text-color: white;
    --_placeholder-color: hsl(var(--_hue), 60%, 69%);
    --_smart-fence-color: var(--smart-fence-color, #fff);
    --_smart-fence-opacity: var(--smart-fence-opacity, 0.7);
  }
}
@media (forced-colors: active) {
  .ML__container {
    --_caret-color: white;
    --_selection-color: white;
    --_smart-fence-color: white;
    --_latex-color: white;
    --_correct-color: white;
    --_incorrect-color: white;
    --_composition-text-color: white;
  }
}
@media (hover: none) and (pointer: coarse) {
  :host(:not(:focus)) .ML__container {
    pointer-events: none;
  }
}
/* This is the actual field content (formula) */
.ML__content {
  display: flex;
  align-items: center;
  align-self: center;
  position: relative;
  overflow: hidden;
  padding: 2px 3px 2px 1px;
  width: 100%;
  /* Encourage the browser to use the GPU to render the field.
     Weirdly, this is required for prompts to be rendered correctly. 
   */
  isolation: isolate;
  text-shadow: var(--text-shadow);
}
.ML__content .ML__latex {
  text-shadow: var(--text-shadow);
}
.ML__content .ML__sqrt-line {
  box-shadow: var(--text-shadow);
}
.ML__content .ML__frac-line {
  box-shadow: var(--text-shadow);
}
/* Container for the virtual keyboard toggle and menu toggle buttons */
.ML__toggles {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 0;
  align-self: flex-start;
}
/* Vertical layout modifier */
.ML__toggles--vertical {
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.ML__toggles--vertical .ML__virtual-keyboard-toggle,
.ML__toggles--vertical .ML__menu-toggle {
  margin-right: 0;
}
.ML__virtual-keyboard-toggle,
.ML__menu-toggle {
  box-sizing: border-box;
  display: flex;
  align-self: center;
  align-items: center;
  flex-shrink: 0;
  flex-direction: column;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  margin-right: 4px;
  cursor: pointer;
  /* Avoid some weird blinking with :hover */
  border-radius: 8px;
  border: 1px solid transparent;
  transition: background 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
  color: hsl(var(--_hue), 40%, 50%);
  fill: currentColor;
  background: transparent;
}
.ML__virtual-keyboard-toggle:hover,
.ML__menu-toggle:hover {
  background: hsla(0, 0%, 70%, 0.3);
  color: #333;
  fill: currentColor;
}
.ML__virtual-keyboard-toggle > span,
.ML__menu-toggle > span {
  display: flex;
  align-self: center;
  align-items: center;
}
@media (pointer: coarse) {
  .ML__virtual-keyboard-toggle,
  .ML__menu-toggle {
    min-width: 60px;
    min-height: 60px;
  }
}
/* The invisible element used to capture keyboard events. We're just trying
 really hard to make sure it doesn't show. */
.ML__keyboard-sink {
  display: inline-block;
  resize: none;
  outline: none;
  border: none;
  pointer-events: none;
  /* Need these for Microsoft Edge */
  position: fixed;
  clip: rect(0 0 0 0);
  /* Need this to prevent iOS Safari from auto-zooming */
  font-size: 1em;
  font-family: KaTeX_Main;
  line-height: 0.5;
  /* On Chromium, if this is 0, no keyboard events are received */
  /* Preferred over clip */
  clip-path: inset(50%);
}
[part='placeholder'] {
  color: var(--neutral-400);
}
.ML__composition {
  background: var(--_composition-background-color);
  color: var(--_composition-text-color);
  text-decoration: underline var(--_composition-underline-color);
}
.ML__caret {
  display: inline-block;
}
.ML__caret::after {
  content: '';
  visibility: hidden;
  width: 0;
  display: inline-block;
  height: 0.76em;
  --_caret-width: clamp(2px, 0.08em, 10px);
  border: none;
  border-radius: calc(var(--_caret-width) / 2);
  border-right: var(--_caret-width) solid var(--_caret-color);
  margin-right: calc(-1 * var(--_caret-width));
  position: relative;
  left: -0.045em;
  bottom: -0.05em;
  animation: ML__caret-blink 1.05s step-end forwards infinite;
}
.ML__text-caret::after {
  content: '';
  visibility: hidden;
  width: 0;
  display: inline-block;
  height: 0.76em;
  --_caret-width: clamp(2px, 0.08em, 10px);
  border: none;
  border-radius: calc(var(--_caret-width) / 2);
  border-right: var(--_caret-width) solid var(--_caret-color);
  margin-right: calc(-1 * var(--_caret-width));
  position: relative;
  left: -0.045em;
  bottom: -0.05em;
  animation: ML__caret-blink 1.05s step-end forwards infinite;
}
.ML__latex-caret::after {
  content: '';
  visibility: hidden;
  --_caret-width: clamp(2px, 0.08em, 10px);
  border: none;
  border-radius: calc(var(--_caret-width) / 2);
  border-right: var(--_caret-width) solid var(--_latex-color);
  margin-right: calc(-1 * var(--_caret-width));
  position: relative;
  left: -0.019em;
  animation: ML__caret-blink 1.05s step-end forwards infinite;
}
.ML__focused .ML__latex-caret::after,
.ML__focused .ML__text-caret::after,
.ML__focused .ML__caret::after {
  visibility: visible;
}
.ML__focused .ML__text {
  background: var(--_text-highlight-background-color);
}
/* When using smartFence, the anticipated closing fence is displayed
with this style */
.ML__smart-fence__close {
  opacity: var(--_smart-fence-opacity);
  color: var(--_smart-fence-color);
}
.ML__focused .ML__selected,
.ML__focused .ML__selected .ML__contains-caret,
.ML__focused .ML__selected .ML__smart-fence__close,
.ML__focused .ML__selected .ML__placeholder {
  color: var(--_selection-color);
  opacity: 1;
}
.ML__empty-line-anchor::after {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 20px;
  border-radius: 2px;
  background: transparent;
  opacity: 0;
  pointer-events: none;
}
.ML__focused .ML__empty-line-anchor.ML__selected::after {
  background: var(--_selection-background-color);
  opacity: 1;
}
.ML__selection {
  box-sizing: border-box;
  background: transparent;
}
:host(:focus) .ML__selection {
  background: var(--_selection-background-color) !important;
}
.ML__contains-caret.ML__close,
.ML__contains-caret.ML__open,
.ML__contains-caret > .ML__close,
.ML__contains-caret > .ML__open,
.ML__contains-caret .ML__sqrt-sign,
.ML__contains-caret .ML__sqrt-line {
  color: var(--_contains-highlight-color);
}
.ML__contains-highlight {
  box-sizing: border-box;
  background: transparent;
}
.ML__focused .ML__contains-highlight {
  background: var(--_contains-highlight-background-color);
}
.ML__raw-latex {
  font-family: 'Berkeley Mono', 'IBM Plex Mono', 'Source Code Pro', Consolas, 'Roboto Mono', Menlo, 'Bitstream Vera Sans Mono', 'DejaVu Sans Mono', Monaco, Courier, monospace;
  font-weight: 400;
  font-size: 0.8em;
  letter-spacing: -0.05em;
  color: var(--_latex-color);
}
.ML__suggestion {
  color: var(--neutral-500);
}
.ML__virtual-keyboard-toggle.is-visible.is-pressed:hover {
  background: hsl(var(--_hue), 25%, 35%);
  color: #fafafa;
  fill: currentColor;
}
.ML__virtual-keyboard-toggle.is-pressed,
.ML__virtual-keyboard-toggle.is-active:hover,
.ML__virtual-keyboard-toggle.is-active {
  background: hsl(var(--_hue), 25%, 35%);
  color: #fafafa;
  fill: currentColor;
}
/* Add an attribute 'data-tooltip' to automatically show a
   tooltip over a element on hover.
*/
[data-tooltip] {
  position: relative;
}
[data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  display: block;
  z-index: 2;
  pointer-events: none;
  right: auto;
  top: calc(-100% - 4px);
  width: max-content;
  max-width: 200px;
  padding: 8px 8px;
  border-radius: 4px;
  background: #616161;
  color: #fff;
  box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2);
  text-align: center;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-style: normal;
  font-weight: 400;
  font-size: 13px;
  /* Phone */
  opacity: 0;
  transform: scale(0.5);
}
@media only screen and (max-width: 767px) {
  [data-tooltip]::after {
    padding: 8px 16px;
    font-size: 16px;
  }
}
menu [data-tooltip]::after {
  left: 100%;
  top: 0%;
}
menu .ML__base {
  cursor: default;
}
/** Don't display if we're tracking, i.e. have the pointer down */
.tracking [data-tooltip]:hover::after {
  /* Use visibility, not display. Display will remove the after from the DOM, and the override below will not work */
  visibility: hidden;
}
/** But do display if tracking and inside a menu */
.tracking menu li[data-tooltip]:hover::after,
[data-tooltip]:hover::after {
  visibility: visible;
  opacity: 1;
  transform: scale(1);
  transition-property: opacity, scale;
  transition-duration: 0.15s;
  transition-delay: 1s;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}
.ML__prompt {
  border-radius: 2px;
}
.ML__editablePromptBox {
  outline: 1px solid #acacac;
  border-radius: 2px;
  z-index: -1;
}
.ML__focused .ML__focusedPromptBox {
  outline: highlight auto 1px;
}
.ML__lockedPromptBox {
  background-color: rgba(142, 142, 141, 0.4);
  z-index: -1;
}
.ML__correctPromptBox {
  outline: 1px solid var(--_correct-color);
  box-shadow: 0 0 5px var(--_correct-color);
}
.ML__incorrectPromptBox {
  outline: 1px solid var(--_incorrect-color);
  box-shadow: 0 0 5px var(--_incorrect-color);
}
.variant-submenu {
  display: flex;
  flex-direction: column;
  padding: 8px;
}
.variant-submenu [part='menu-item'].ML__xl {
  font-size: 2rem;
  text-align: center;
  margin: 0;
}
.ML__center-menu .label {
  text-align: center;
}
.insert-matrix-submenu {
  /* Grid doesn't work on Safari */
  --_menu-item-size: 25px;
  width: calc(5 * var(--_menu-item-size));
  display: flex;
  flex-wrap: wrap;
  padding: 8px;
  align-content: center;
  justify-content: center;
}
.insert-matrix-submenu [part='menu-item'] {
  width: var(--_menu-item-size);
  height: var(--_menu-item-size);
  font-size: 21px;
  border: none;
  border-radius: 0;
  line-height: 21px;
  text-align: center;
  padding: 0;
  margin: 0;
}
.border-submenu [part='menu-item'] {
  font-size: 2rem;
  line-height: 1.2;
  text-align: center;
}
.swatches-submenu {
  --_swatch-size: 2rem;
  --_columns: 4;
  display: flex;
  flex-flow: wrap;
  padding: 8px;
  max-width: calc(var(--_columns) * (var(--_swatch-size) + 18px) + 16px);
  box-sizing: border-box;
}
.menu-swatch {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: fit-content;
  height: fit-content;
  margin: 2px;
  padding: 0;
  background: var(--neutral-200);
}
.menu-swatch > .label {
  padding: 0;
  margin: 0;
  line-height: 0;
}
.menu-swatch > .label > span {
  display: inline-block;
  margin: 6px;
  min-width: var(--_swatch-size);
  min-height: var(--_swatch-size);
  border-radius: 50%;
}
.menu-swatch.active {
  background: var(--neutral-100);
  z-index: 1;
  scale: 1.4;
}
.menu-swatch.active > .label > span {
  border-radius: 2px;
}
.menu-swatch .ui-checkmark,
.menu-swatch .ui-mixedmark {
  position: absolute;
  margin: 0;
  padding: 0;
  color: white;
}
.menu-swatch.dark-contrast .ui-checkmark,
.menu-swatch.dark-contrast .ui-mixedmark {
  color: #000;
}
.ML__insert-template {
  font-size: 1em;
}
.ML__insert-label {
  opacity: 0.5;
  margin-left: 2ex;
}
`, Cf = `.ML__container {
  min-height: auto !important;
  --_hue: var(--hue, 212);
  --_placeholder-color: var(--placeholder-color, hsl(var(--_hue), 40%, 49%));
  --_placeholder-opacity: var(--placeholder-opacity, 0.4);
  --_text-font-family: var(--text-font-family, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif);
}
.ML__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
.ML__is-inline {
  display: inline-block;
}
.ML__base {
  visibility: inherit;
  display: inline-block;
  position: relative;
  cursor: text;
  padding: 0;
  margin: 0;
  box-sizing: content-box;
  border: 0;
  outline: 0;
  vertical-align: baseline;
  font-weight: inherit;
  font-family: inherit;
  font-style: inherit;
  text-decoration: none;
  width: min-content;
}
.ML__strut,
.ML__strut--bottom {
  display: inline-block;
  min-height: 0.5em;
}
.ML__small-delim {
  font-family: KaTeX_Main;
}
/* Text mode */
.ML__text {
  font-family: var(--_text-font-family);
  white-space: pre;
}
/* Use cmr for 'math upright' */
.ML__cmr {
  font-family: KaTeX_Main;
  font-style: normal;
}
.ML__mathit {
  font-family: KaTeX_Math;
  /* The KaTeX_Math font is italic by default, so the font-style below is only 
     useful when a fallback font is used
  */
  font-style: italic;
}
.ML__mathbf {
  font-family: KaTeX_Main;
  font-weight: bold;
}
/* Lowercase greek symbols should stick to math font when \\mathbf is applied 
   to match TeX idiosyncratic behavior */
.lcGreek.ML__mathbf {
  font-family: KaTeX_Math;
}
.ML__mathbfit {
  font-family: KaTeX_Math;
  font-weight: bold;
  font-style: italic;
}
.ML__ams {
  font-family: KaTeX_AMS;
}
/* Blackboard */
.ML__bb {
  font-family: KaTeX_AMS;
}
.ML__cal {
  font-family: KaTeX_Caligraphic;
}
.ML__frak {
  font-family: KaTeX_Fraktur;
}
.ML__tt {
  font-family: KaTeX_Typewriter;
}
.ML__script {
  font-family: KaTeX_Script;
}
.ML__sans {
  font-family: KaTeX_SansSerif;
}
.ML__series_ul {
  font-weight: 100;
}
.ML__series_el {
  font-weight: 100;
}
.ML__series_l {
  font-weight: 200;
}
.ML__series_sl {
  font-weight: 300;
}
.ML__series_sb {
  font-weight: 500;
}
.ML__bold {
  font-weight: 700;
}
.ML__series_eb {
  font-weight: 800;
}
.ML__series_ub {
  font-weight: 900;
}
.ML__series_uc {
  font-stretch: ultra-condensed;
}
.ML__series_ec {
  font-stretch: extra-condensed;
}
.ML__series_c {
  font-stretch: condensed;
}
.ML__series_sc {
  font-stretch: semi-condensed;
}
.ML__series_sx {
  font-stretch: semi-expanded;
}
.ML__series_x {
  font-stretch: expanded;
}
.ML__series_ex {
  font-stretch: extra-expanded;
}
.ML__series_ux {
  font-stretch: ultra-expanded;
}
.ML__it {
  font-style: italic;
}
.ML__shape_ol {
  -webkit-text-stroke: 1px black;
  text-stroke: 1px black;
  color: transparent;
}
.ML__shape_sc {
  font-variant: small-caps;
}
.ML__shape_sl {
  font-style: oblique;
}
/* First level emphasis */
.ML__emph {
  color: #bc2612;
}
/* Second level emphasis */
.ML__emph .ML__emph {
  color: #0c7f99;
}
.ML__highlight {
  color: #007cb2;
  background: #edd1b0;
}
.ML__center {
  text-align: center;
}
.ML__left {
  text-align: left;
}
.ML__right {
  text-align: right;
}
.ML__label_padding {
  padding: 0 0.5em;
}
.ML__frac-line {
  width: 100%;
  min-height: 1px;
}
.ML__frac-line:after {
  content: '';
  display: block;
  /* A custom bar thickness, for example from \`\\genfrac\`, sets the
       \`--frac-line-thickness\` variable on the element. The bar then fills
       the element, so \`--frac-line-margin\` is set to 0. */
  margin-top: var(--frac-line-margin, max(-1px, -0.04em));
  min-height: var(--frac-line-thickness, max(1px, 0.04em));
  /* Ensure the line is visible when printing even if "turn off background images" is on*/
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  /* There's a bug since Chrome 62 where 
      sub-pixel border lines don't draw at some zoom 
      levels (110%, 90%). 
      Setting the min-height used to work around it, but that workaround
      broke in Chrome 84 or so.
      Setting the background (and the min-height) seems to work for now.
      */
  background: currentColor;
  box-sizing: content-box;
  /* Vuetify sets the box-sizing to inherit 
            causes the fraction line to not draw at all sizes (see #26) */
  /* On some versions of Firefox on Windows, the line fails to 
            draw at some zoom levels, but setting the transform triggers
            the hardware accelerated path, which works */
  transform: translate(0, 0);
  forced-color-adjust: preserve-parent-color;
}
@media (forced-colors: active) {
  .ML__frac-line {
    min-height: 0px;
  }
}
.ML__sqrt {
  display: inline-block;
}
.ML__sqrt-sign {
  display: inline-block;
  position: relative;
}
.ML__sqrt-line {
  display: inline-block;
  height: max(1px, 0.04em);
  width: 100%;
}
.ML__sqrt-line:before {
  content: '';
  display: block;
  margin-top: min(-1px, -0.04em);
  min-height: max(1px, 0.04em);
  /* Ensure the line is visible when printing even if "turn off background images" is on*/
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  background: currentColor;
  /* On some versions of Firefox on Windows, the line fails to 
            draw at some zoom levels, but setting the transform triggers
            the hardware accelerated path, which works */
  transform: translate(0, 0);
  forced-color-adjust: preserve-parent-color;
}
@media (forced-colors: active) {
  .ML__sqrt-line:after {
    background: white !important;
  }
}
.ML__sqrt-line:after {
  border-bottom-width: 1px;
  content: ' ';
  display: block;
  margin-top: -0.1em;
}
.ML__sqrt-index {
  margin-left: 0.27777778em;
  margin-right: -0.55555556em;
}
.ML__delim-size1 {
  font-family: KaTeX_Size1;
}
.ML__delim-size2 {
  font-family: KaTeX_Size2;
}
.ML__delim-size3 {
  font-family: KaTeX_Size3;
}
.ML__delim-size4 {
  font-family: KaTeX_Size4;
}
.ML__delim-mult .delim-size1 > span {
  font-family: KaTeX_Size1;
}
.ML__delim-mult .delim-size4 > span {
  font-family: KaTeX_Size4;
}
.ML__accent-body {
  font-family: KaTeX_Main;
}
.ML__accent-combining-char {
  position: relative;
  left: 0.24em;
}
/** The markup for a LaTeX formula, either in an editable mathfield or 
    in a static display.
*/
.ML__latex {
  display: inline-block;
  direction: ltr;
  text-align: left;
  text-indent: 0;
  text-rendering: auto;
  font-family: inherit;
  font-style: normal;
  font-size-adjust: none;
  font-stretch: normal;
  font-variant-caps: normal;
  letter-spacing: normal;
  line-height: 1.2;
  word-wrap: normal;
  word-spacing: normal;
  white-space: nowrap;
  text-shadow: none;
  -webkit-user-select: none;
  user-select: none;
  width: min-content;
  forced-color-adjust: preserve-parent-color;
}
.ML__latex .style-wrap {
  position: relative;
}
.ML__latex .ML__mfrac {
  display: inline-block;
}
.ML__latex .ML__left-right {
  display: inline-block;
}
.ML__latex .ML__vlist-t {
  display: inline-table;
  table-layout: fixed;
  border-collapse: collapse;
}
.ML__latex .ML__vlist-r {
  display: table-row;
}
.ML__latex .ML__vlist {
  display: table-cell;
  vertical-align: bottom;
  position: relative;
}
.ML__latex .ML__vlist > span {
  display: block;
  height: 0;
  position: relative;
}
.ML__latex .ML__vlist > span > span {
  display: inline-block;
}
.ML__latex .ML__vlist > span > .ML__pstrut {
  overflow: hidden;
  width: 0;
}
.ML__latex .ML__vlist-t2 {
  margin-right: -2px;
}
.ML__latex .ML__vlist-s {
  display: table-cell;
  vertical-align: bottom;
  font-size: 1px;
  width: 2px;
  min-width: 2px;
}
.ML__latex .ML__msubsup {
  text-align: left;
}
.ML__latex .ML__negativethinspace {
  display: inline-block;
  margin-left: -0.16667em;
  height: 0.71em;
}
.ML__latex .ML__thinspace {
  display: inline-block;
  width: 0.16667em;
  height: 0.71em;
}
.ML__latex .ML__mediumspace {
  display: inline-block;
  width: 0.22222em;
  height: 0.71em;
}
.ML__latex .ML__thickspace {
  display: inline-block;
  width: 0.27778em;
  height: 0.71em;
}
.ML__latex .ML__enspace {
  display: inline-block;
  width: 0.5em;
  height: 0.71em;
}
.ML__latex .ML__quad {
  display: inline-block;
  width: 1em;
  height: 0.71em;
}
.ML__latex .ML__qquad {
  display: inline-block;
  width: 2em;
  height: 0.71em;
}
.ML__latex .ML__llap,
.ML__latex .ML__rlap {
  width: 0;
  position: relative;
  display: inline-block;
}
.ML__latex .ML__llap > .ML__inner,
.ML__latex .ML__rlap > .ML__inner {
  position: absolute;
}
.ML__latex .ML__llap > .ML__fix,
.ML__latex .ML__rlap > .ML__fix {
  display: inline-block;
}
.ML__latex .ML__llap > .ML__inner {
  right: 0;
}
.ML__latex .ML__rlap > .ML__inner {
  left: 0;
}
.ML__latex .ML__rule {
  display: inline-block;
  border: solid 0;
  position: relative;
  box-sizing: border-box;
}
.ML__latex .overline .overline-line,
.ML__latex .underline .underline-line {
  width: 100%;
}
.ML__latex .overline .overline-line:before,
.ML__latex .underline .underline-line:before {
  content: '';
  border-bottom-style: solid;
  border-bottom-width: max(1px, 0.04em);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  display: block;
}
.ML__latex .overline .overline-line:after,
.ML__latex .underline .underline-line:after {
  border-bottom-style: solid;
  border-bottom-width: max(1px, 0.04em);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  content: '';
  display: block;
  margin-top: -1px;
}
.ML__latex .ML__stretchy {
  display: block;
  position: absolute;
  width: 100%;
  left: 0;
  overflow: hidden;
}
.ML__latex .ML__stretchy:before,
.ML__latex .ML__stretchy:after {
  content: '';
}
.ML__latex .ML__stretchy svg {
  display: block;
  position: absolute;
  width: 100%;
  height: inherit;
  fill: currentColor;
  stroke: currentColor;
  fill-rule: nonzero;
  fill-opacity: 1;
  stroke-width: 1;
  stroke-linecap: butt;
  stroke-linejoin: miter;
  stroke-miterlimit: 4;
  stroke-dasharray: none;
  stroke-dashoffset: 0;
  stroke-opacity: 1;
}
.ML__latex .slice-1-of-2 {
  display: inline-flex;
  position: absolute;
  left: 0;
  width: 50.2%;
  overflow: hidden;
}
.ML__latex .slice-2-of-2 {
  display: inline-flex;
  position: absolute;
  right: 0;
  width: 50.2%;
  overflow: hidden;
}
.ML__latex .slice-1-of-3 {
  display: inline-flex;
  position: absolute;
  left: 0;
  width: 25.1%;
  overflow: hidden;
}
.ML__latex .slice-2-of-3 {
  display: inline-flex;
  position: absolute;
  left: 25%;
  width: 50%;
  overflow: hidden;
}
.ML__latex .slice-3-of-3 {
  display: inline-flex;
  position: absolute;
  right: 0;
  width: 25.1%;
  overflow: hidden;
}
.ML__latex .slice-1-of-1 {
  display: inline-flex;
  position: absolute;
  width: 100%;
  left: 0;
  overflow: hidden;
}
.ML__latex .ML__nulldelimiter {
  display: inline-block;
}
.ML__latex .ML__op-group {
  display: inline-block;
}
.ML__latex .ML__op-symbol {
  position: relative;
}
.ML__latex .ML__op-symbol.ML__small-op {
  font-family: KaTeX_Size1;
}
.ML__latex .ML__op-symbol.ML__large-op {
  font-family: KaTeX_Size2;
}
.ML__latex:has(.ML__center_environment),
.ML__latex:has(.ML__multiline_environment),
.ML__latex:has(.ML__align_environment),
.ML__latex:has(.ML__eqnarray_environment),
.ML__latex:has(.ML__gather_environment) {
  width: 100%;
}
.ML__latex .ML__multiline_environment {
  display: inline-flex;
  width: 100%;
}
.ML__latex .ML__center_environment {
  display: inline-flex;
  width: 100%;
  justify-content: center;
}
.ML__latex .ML__align_environment,
.ML__latex .ML__eqnarray_environment,
.ML__latex .ML__gather_environment {
  display: inline-block;
}
.ML__latex .ML__mtable .ML__vertical-separator {
  display: inline-block;
  min-width: 1px;
  box-sizing: border-box;
}
.ML__latex .ML__mtable .ML__arraycolsep {
  display: inline-block;
}
.ML__latex .ML__mtable .col-align-m > .ML__vlist-t {
  text-align: center;
}
.ML__latex .ML__mtable .col-align-c > .ML__vlist-t {
  text-align: center;
}
.ML__latex .ML__mtable .col-align-l > .ML__vlist-t {
  text-align: left;
}
.ML__latex .ML__mtable .col-align-r > .ML__vlist-t {
  text-align: right;
}
[data-href] {
  cursor: pointer;
}
.ML__error {
  display: inline-block;
  background-image: radial-gradient(ellipse at center, hsl(341, 100%, 40%), rgba(0, 0, 0, 0) 70%);
  background-color: hsla(341, 100%, 40%, 0.1);
  background-repeat: repeat-x;
  background-size: 3px 3px;
  padding-bottom: 3px;
  background-position: 0 100%;
}
.ML__error > .ML__error {
  background: transparent;
  padding: 0;
}
.ML__placeholder {
  color: var(--_placeholder-color);
  opacity: var(--_placeholder-opacity);
  padding-left: 0.4ex;
  padding-right: 0.4ex;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
}
.ML__notation {
  position: absolute;
  box-sizing: border-box;
  line-height: 0;
}
/* This class is used to implement the \`\\mathtip\` and \`\\texttip\` commands
   For UI elements, see \`[data-ML__tooltip]\`
*/
.ML__tooltip-container {
  position: relative;
  transform: scale(0);
}
.ML__tooltip-container .ML__tooltip-content {
  position: fixed;
  display: inline-table;
  visibility: hidden;
  z-index: 2;
  width: max-content;
  max-width: 400px;
  padding: 12px 12px;
  border: var(--_tooltip-border);
  border-radius: var(--_tooltip-border-radius);
  background: var(--_tooltip-background-color);
  --_selection-color: var(--_tooltip-color);
  color: var(--_tooltip-color);
  box-shadow: var(--_tooltip-box-shadow);
  opacity: 0;
  transition: opacity 0.15s cubic-bezier(0.4, 0, 1, 1);
}
.ML__tooltip-container .ML__tooltip-content .ML__text {
  white-space: normal;
}
.ML__tooltip-container .ML__tooltip-content .ML__base {
  display: contents;
}
.ML__tooltip-container:hover .ML__tooltip-content {
  visibility: visible;
  opacity: 1;
  font-size: 0.75em;
  transform: scale(1) translate(0, 3em);
}
.ML__bg {
  background-color: transparent !important;
}
.ML__bg::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--bg-color);
  z-index: -1;
  box-sizing: border-box;
}
`, Lf = `#mathlive-environment-popover.is-visible {
  visibility: visible;
}
#mathlive-environment-popover {
  --_environment-panel-height: var(--environment-panel-height, 70px);
  --_accent-color: var(--accent-color, #aaa);
  --_background: var(--environment-panel-background, #fff);
  --_button-background: var(--environment-panel-button-background, white);
  --_button-background-hover: var(--environment-panel-button-background-hover, #f5f5f7);
  --_button-background-active: var(--environment-panel-button-background-active, #f5f5f7);
  --_button-text: var(--environment-panel-button-text, #e3e4e8);
  position: absolute;
  width: calc(var(--_environment-panel-height) * 2);
  height: var(--_environment-panel-height);
  border-radius: 4px;
  border: 1.5px solid var(--_accent-color);
  background-color: var(--_background);
  box-shadow: 0 0 30px 0 var(--environment-shadow, rgba(0, 0, 0, 0.4));
  pointer-events: all;
  visibility: hidden;
}
#mathlive-environment-popover .MLEP__array-buttons {
  height: calc(var(--_environment-panel-height) * 5/4);
  width: calc(var(--_environment-panel-height) * 5/4);
  margin-left: calc(0px - var(--_environment-panel-height) * 0.16);
  margin-top: calc(0px - var(--_environment-panel-height) * 0.19);
}
#mathlive-environment-popover .MLEP__array-buttons .font {
  fill: white;
}
#mathlive-environment-popover .MLEP__array-buttons circle {
  fill: #7f7f7f;
  transition: fill 300ms;
}
#mathlive-environment-popover .MLEP__array-buttons .MLEP__array-insert-background {
  fill-opacity: 1;
  fill: var(--_background);
  stroke: var(--_accent-color);
  stroke-width: 3px;
}
#mathlive-environment-popover .MLEP__array-buttons line {
  stroke: var(--_accent-color);
  stroke-opacity: 0;
  stroke-width: 40;
  pointer-events: none;
  transition: stroke-opacity 300ms;
  stroke-linecap: round;
}
#mathlive-environment-popover .MLEP__array-buttons g[data-command]:hover circle {
  fill: var(--_accent-color);
}
#mathlive-environment-popover .MLEP__array-buttons g[data-command]:hover line {
  stroke-opacity: 1;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls {
  height: 100%;
  width: 50%;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options {
  width: var(--_environment-panel-height);
  height: var(--_environment-panel-height);
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  justify-content: space-around;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg {
  pointer-events: all;
  margin-top: 2px;
  width: calc(var(--_environment-panel-height) / 3 * 28 / 24);
  height: calc(var(--_environment-panel-height) / 3 - 2px);
  border-radius: calc(var(--_environment-panel-height) / 25);
  background-color: var(--_button-background);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg:hover {
  background-color: var(--_button-background-hover);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg path,
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg line {
  stroke: var(--_button-text);
  stroke-width: 2;
  stroke-linecap: round;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg rect,
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg path {
  fill-opacity: 0;
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active {
  pointer-events: none;
  background-color: var(--_button-background-active);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active path,
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active line {
  stroke: var(--_accent-color);
}
#mathlive-environment-popover .MLEP__environment-delimiter-controls .MLEP__array-delimiter-options svg.active circle {
  fill: var(--_accent-color);
}
`, Df = `/* The element that display info while in latex mode */
#mathlive-suggestion-popover {
  --_suggestion-zindex: var(--suggestion-zindex, 100);
  background-color: rgba(97, 97, 97);
  color: #fff;
  text-align: center;
  border-radius: 8px;
  position: fixed;
  z-index: var(--_suggestion-zindex);
  display: none;
  flex-direction: column;
  justify-content: center;
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22);
}
#mathlive-suggestion-popover.top-tip::after {
  content: '';
  position: absolute;
  top: -15px;
  left: calc(50% - 15px);
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-bottom: 15px solid rgba(97, 97, 97);
  font-size: 1rem;
}
#mathlive-suggestion-popover.bottom-tip::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: calc(50% - 15px);
  width: 0;
  height: 0;
  border-left: 15px solid transparent;
  border-right: 15px solid transparent;
  border-top: 15px solid rgba(97, 97, 97);
  font-size: 1rem;
}
#mathlive-suggestion-popover.is-animated {
  transition: all 0.2s cubic-bezier(0.64, 0.09, 0.08, 1);
  animation: ML__fade-in cubic-bezier(0, 0, 0.2, 1) 0.15s;
}
#mathlive-suggestion-popover.is-visible {
  display: flex;
}
@keyframes ML__fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
/* The wrapper class for the entire content of the popover panel */
#mathlive-suggestion-popover ul {
  display: flex;
  flex-flow: column;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: flex-start;
  max-height: 400px;
  overflow-y: auto;
}
#mathlive-suggestion-popover li {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin: 8px;
  padding: 8px;
  width: calc(100% - 16px - 16px);
  column-gap: 1em;
  border-radius: 8px;
  cursor: pointer;
  /* Since the content can be clicked on, provide feedback on hover */
}
#mathlive-suggestion-popover li a {
  color: #5ea6fd;
  padding-top: 0.3em;
  margin-top: 0.4em;
  display: block;
}
#mathlive-suggestion-popover li a:hover {
  color: #5ea6fd;
  text-decoration: underline;
}
#mathlive-suggestion-popover li:hover,
#mathlive-suggestion-popover li.is-pressed,
#mathlive-suggestion-popover li.is-active {
  background: rgba(255, 255, 255, 0.1);
}
/* The command inside a popover (inside a #mathlive-suggestion-popover) */
.ML__popover__command {
  font-size: 1.6rem;
  font-family: KaTeX_Main;
}
.ML__popover__current {
  background: #5ea6fd;
  color: #fff;
}
.ML__popover__latex {
  font-family: 'IBM Plex Mono', 'Source Code Pro', Consolas, 'Roboto Mono', Menlo, 'Bitstream Vera Sans Mono', 'DejaVu Sans Mono', Monaco, Courier, monospace;
  align-self: center;
}
/* The keyboard shortcuts for a symbol as displayed in the popover */
.ML__popover__keybinding {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 0.8em;
  opacity: 0.7;
}
/* Style for the character that joins the modifiers of a keyboard shortcut 
(usually a "+" sign)*/
.ML__shortcut-join {
  opacity: 0.5;
}
`, Ef = `/* The element that displays the keys as the user type them */
#mathlive-keystroke-caption-panel {
  visibility: hidden;
  /*min-width: 160px;*/
  /*background-color: rgba(97, 97, 200, .95);*/
  background: var(--secondary, hsl(var(--_hue), 19%, 26%));
  border-color: var(--secondary-border, hsl(0, 0%, 91%));
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
  text-align: center;
  border-radius: 6px;
  padding: 16px;
  position: absolute;
  z-index: 1;
  display: flex;
  flex-direction: row-reverse;
  justify-content: center;
  --keystroke: white;
  --on-keystroke: #555;
  --keystroke-border: #f7f7f7;
}
@media (prefers-color-scheme: dark) {
  body:not([theme='light']) #mathlive-keystroke-caption-panel {
    --keystroke: hsl(var(--_hue), 50%, 30%);
    --on-keystroke: hsl(0, 0%, 98%);
    --keystroke-border: hsl(var(--_hue), 50%, 25%);
  }
}
body[theme='dark'] #mathlive-keystroke-caption-panel {
  --keystroke: hsl(var(--_hue), 50%, 30%);
  --on-keystroke: hsl(0, 0%, 98%);
  --keystroke-border: hsl(var(--_hue), 50%, 25%);
}
#mathlive-keystroke-caption-panel > span {
  min-width: 14px;
  /*height: 8px;*/
  margin: 0 8px 0 0;
  padding: 4px;
  background-color: var(--keystroke);
  color: var(--on-keystroke);
  fill: currentColor;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 1em;
  border-radius: 6px;
  border: 2px solid var(--keystroke-border);
  /*box-shadow: 0 7px 14px rgba(0,0,0,0.25), 0 5px 5px rgba(0,0,0,0.22);*/
}
`, Af = `.ML__keyboard {
  --_keyboard-height: 0;
  --_keyboard-zindex: var(--keyboard-zindex, 105);
  --_accent-color: var(--keyboard-accent-color, #0c75d8);
  --_background: var(--keyboard-background, #cacfd7);
  --_border: var(--keyboard-border, #ddd);
  --_padding-horizontal: var(--keyboard-padding-horizontal, 0px);
  --_padding-top: var(--keyboard-padding-top, 5px);
  --_padding-bottom: var(--keyboard-padding-bottom, 0px);
  --_row-padding-left: var(--keyboard-row-padding-left, 0px);
  --_row-padding-right: var(--keyboard-row-padding-right, 0px);
  --_toolbar-text: var(--keyboard-toolbar-text, #2c2e2f);
  --_toolbar-text-active: var(--keyboard-toolbar-text-active, var(--_accent-color));
  --_toolbar-background: var(--keyboard-toolbar-background, transparent);
  --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #eee);
  --_toolbar-background-selected: var(--keyboard-toolbar-background-selected, transparent);
  --_toolbar-font-size: var(--keyboard-toolbar-font-size, '135%');
  --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #fff);
  --_keycap-background: var(--keycap-background, #f0f0f0);
  --_keycap-background-hover: var(--keycap-background-hover, #f5f5f7);
  --_keycap-background-active: var(--keycap-background-active, var(--_accent-color));
  --_keycap-background-pressed: var(--keycap-background-pressed, var(--_accent-color));
  --_keycap-border: var(--keycap-border, #e5e6e9);
  --_keycap-border-bottom: var(--keycap-border-bottom, #8d8f92);
  --_keycap-text: var(--keycap-text, #000);
  --_keycap-text-active: var(--keycap-text-active, #fff);
  --_keycap-text-hover: var(--keycap-text-hover, var(--_keycap-text));
  --_keycap-text-pressed: var(--keycap-text-pressed, #fff);
  --_keycap-shift-text: var(--keycap-shift-text, var(--_accent-color));
  --_keycap-primary-background: var(--keycap-primary-background, var(--_accent-color));
  --_keycap-primary-text: var(--keycap-primary-text, #ddd);
  --_keycap-primary-background-hover: var(--keycap-primary-background-hover, #0d80f2);
  --_keycap-secondary-background: var(--keycap-secondary-background, #a0a9b8);
  --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #7d8795);
  --_keycap-secondary-text: var(--keycap-secondary-text, #060707);
  --_keycap-secondary-border: var(--keycap-secondary-border, #c5c9d0);
  --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, #989da6);
  --_keycap-height: var(--keycap-height, 60px);
  /* Keycap width (incl. margin) */
  --_keycap-max-width: var(--keycap-max-width, 100px);
  --_keycap-gap: var(--keycap-gap, 8px);
  --_keycap-font-size: var(--keycap-font-size, clamp(16px, 4cqw, 24px));
  --_keycap-small-font-size: var(--keycap-small-font-size, calc(var(--keycap-font-size) * 0.8));
  --_keycap-extra-small-font-size: var(--keycap-extra-small-font-size, calc(var(--keycap-font-size) / 1.42));
  --_variant-panel-background: var(--variant-panel-background, #f0f0f0);
  --_variant-keycap-text: var(--variant-keycap-text, var(--_keycap-text));
  --_variant-keycap-text-active: var(--variant-keycap-text-active, var(--_keycap-text-active));
  --_variant-keycap-background-active: var(--variant-keycap-background-active, var(--_accent-color));
  --_variant-keycap-length: var(--variant-keycap-length, 70px);
  --_variant-keycap-font-size: var(--variant-keycap-font-size, 30px);
  --_variant-keycap-aside-font-size: var(--variant-keycap-aside-font-size, 12px);
  --_keycap-shift-font-size: var(--keycap-shift-font-size, 16px);
  --_keycap-shift-color: var(--keycap-shift-color, var(--_accent-color));
  --_box-placeholder-color: var(--box-placeholder-color, var(--_accent-color));
  --_box-placeholder-pressed-color: var(--box-placeholder-pressed-color, var(--keycap-text-pressed));
  --_keycap-glyph-size: var(--keycap-glyph-size, 20px);
  --_keycap-glyph-size-lg: var(--keycap-glyph-size-lg, 24px);
  --_keycap-glyph-size-xl: var(--keycap-glyph-size-xl, 50px);
}
.is-math-mode .MLK__rows .if-text-mode,
.is-text-mode .MLK__rows .if-math-mode {
  display: none;
}
.if-can-undo,
.if-can-redo,
.if-can-copy,
.if-can-cut,
.if-can-paste {
  opacity: 0.4;
  pointer-events: none;
}
.can-undo .if-can-undo,
.can-redo .if-can-redo,
.can-copy .if-can-copy,
.can-cut .if-can-cut,
.can-paste .if-can-paste {
  opacity: 1;
  pointer-events: all;
}
body > .ML__keyboard {
  position: fixed;
  --_padding-bottom: calc(var(--keyboard-padding-bottom, 0px) + env(safe-area-inset-bottom, 0));
}
body > .ML__keyboard.is-visible > .MLK__backdrop {
  box-shadow: 0 -5px 6px rgba(0, 0, 0, 0.08);
  border-top: 1px solid var(--_border);
}
body > .ML__keyboard.backdrop-is-transparent.is-visible > .MLK__backdrop {
  box-shadow: none;
  border: none;
}
body > .ML__keyboard.is-visible.animate > .MLK__backdrop {
  transition: 0.28s cubic-bezier(0, 0, 0.2, 1);
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 1, 1);
}
.ML__keyboard {
  position: relative;
  overflow: hidden;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
  z-index: var(--_keyboard-zindex);
  box-sizing: border-box;
  outline: none;
  border: none;
  margin: 0;
  padding: 0;
  line-height: 1;
  overflow-wrap: unset;
  text-align: left;
  vertical-align: baseline;
  cursor: auto;
  white-space: pre;
  box-shadow: none;
  opacity: 1;
  transform: none;
  pointer-events: none;
}
.ML__keyboard :where(div) {
  box-sizing: border-box;
  outline: none;
  border: none;
  margin: 0;
  padding: 0;
  line-height: 1;
  overflow-wrap: unset;
  text-align: left;
  vertical-align: baseline;
  cursor: auto;
  white-space: pre;
  box-shadow: none;
  transform: none;
}
.MLK__backdrop {
  position: absolute;
  bottom: calc(-1 * var(--_keyboard-height));
  width: 100%;
  height: var(--_keyboard-height);
  box-sizing: border-box;
  padding-top: var(--_padding-top);
  padding-bottom: var(--_padding-bottom);
  padding-left: var(--_padding-horizontal);
  padding-right: var(--_padding-horizontal);
  opacity: 0;
  visibility: hidden;
  transform: translate(0, 0);
  background: var(--_background);
}
.backdrop-is-transparent .MLK__backdrop {
  background: transparent;
}
/* If a custom layout has a custom container/backdrop
  (backdrop-is-transparent), make sure to let pointer event go through. */
.backdrop-is-transparent .MLK__plate {
  background: transparent;
  pointer-events: none;
}
/* If a custom layout has a custom container/backdrop, make sure to 
   allow pointer events on it. */
.backdrop-is-transparent .MLK__layer > div > div {
  pointer-events: all;
}
.ML__keyboard.is-visible > .MLK__backdrop {
  transform: translate(0, calc(-1 * var(--_keyboard-height)));
  opacity: 1;
  visibility: visible;
}
.caps-lock-indicator {
  display: none;
  width: 8px;
  height: 8px;
  background: #0cbc0c;
  box-shadow: inset 0 0 4px 0 #13ca13, 0 0 4px 0 #a9ef48;
  border-radius: 8px;
  right: 8px;
  top: 8px;
  position: absolute;
}
.ML__keyboard.is-caps-lock .caps-lock-indicator {
  display: block;
}
.ML__keyboard.is-caps-lock .shift {
  background: var(--_keycap-background-active);
  color: var(--_keycap-text-active);
}
.MLK__plate {
  position: absolute;
  top: var(--_padding-top);
  left: var(--_padding-horizontal);
  width: calc(100% - 2 * var(--_padding-horizontal));
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  container-type: inline-size;
  touch-action: none;
  -webkit-user-select: none;
  user-select: none;
  pointer-events: all;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 16px;
  /* Size of toolbar labels */
  font-weight: 400;
  text-shadow: none;
}
.ML__box-placeholder {
  color: var(--_box-placeholder-color);
}
.MLK__tex {
  font-family: KaTeX_Main, KaTeX_Math, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
}
.MLK__tex-math {
  font-family: KaTeX_Math, KaTeX_Main, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
  font-style: italic;
}
.MLK__layer {
  display: none;
  outline: none;
}
.MLK__layer.is-visible {
  display: flex;
  flex-flow: column;
}
/* Keyboard layouts are made or rows of keys... */
.MLK__rows {
  --_keycap-width: var(--keycap-width, min(var(--_keycap-max-width), 10cqw));
  display: flex;
  flex-flow: column;
  align-items: center;
  border-collapse: separate;
  clear: both;
  border: 0;
  margin: 0;
  margin-bottom: var(--_keycap-gap);
  gap: var(--_keycap-gap);
  /* If the styling include, e.g., some shadows, they will be
  cut off by the overflow. In that case, set the padding to 
  compensate. */
  padding-left: var(--_row-padding-left);
  padding-right: var(--_row-padding-right);
  overflow: visible;
  touch-action: none;
}
.MLK__rows > .MLK__row {
  display: flex;
  flex-flow: row;
  justify-content: center;
  width: 100%;
  gap: var(--_keycap-gap);
  margin: 0;
  padding: 0;
  /* For the alignment of the text on some modifiers (e.g. shift) */
  /* Extra spacing between two adjacent keys */
}
.MLK__rows > .MLK__row .tex {
  font-family: KaTeX_Math, KaTeX_Main, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
}
.MLK__rows > .MLK__row .tex-math {
  font-family: KaTeX_Math, 'Cambria Math', 'Asana Math', OpenSymbol, Symbola, STIX, Times, serif !important;
}
.MLK__rows > .MLK__row .big-op {
  font-size: calc(1.25 * var(--_keycap-font-size));
}
.MLK__rows > .MLK__row .small {
  font-size: var(--_keycap-small-font-size);
}
.MLK__rows > .MLK__row .bottom {
  justify-content: flex-end;
}
.MLK__rows > .MLK__row .left {
  align-items: flex-start;
  padding-left: 12px;
}
.MLK__rows > .MLK__row .right {
  align-items: flex-end;
  padding-right: 12px;
}
.MLK__rows > .MLK__row .w0 {
  width: 0;
}
.MLK__rows > .MLK__row .w5 {
  width: calc(0.5 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w15 {
  width: calc(1.5 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w20 {
  width: calc(2 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w40 {
  width: calc(4 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .w50 {
  width: calc(5 * var(--_keycap-width) - var(--_keycap-gap));
}
.MLK__rows > .MLK__row .MLK__keycap.w50 {
  font-size: 80%;
  padding-top: 10px;
  font-weight: 100;
}
.MLK__rows > .MLK__row .separator {
  background: transparent;
  border: none;
  pointer-events: none;
}
.MLK__rows > .MLK__row .horizontal-rule {
  height: 6px;
  margin-top: 3px;
  margin-bottom: 0;
  width: 100%;
  border-radius: 0;
  border-top: var(--_horizontal-rule);
}
.MLK__rows > .MLK__row .ghost {
  background: var(--_toolbar-background);
  border: none;
  color: var(--_toolbar-text);
}
.MLK__rows > .MLK__row .ghost:hover {
  background: var(--_toolbar-background-hover);
}
.MLK__rows > .MLK__row .bigfnbutton {
  font-size: var(--_keycap-extra-small-font-size);
}
.MLK__rows > .MLK__row .shift,
.MLK__rows > .MLK__row .action {
  color: var(--_keycap-secondary-text);
  background: var(--_keycap-secondary-background);
  border-color: var(--_keycap-secondary-border);
  border-bottom-color: var(--_keycap-secondary-border-bottom);
  line-height: 0.8;
  font-size: min(1rem, var(--_keycap-small-font-size));
  font-weight: 600;
  padding: 8px 12px 8px 12px;
}
.MLK__rows > .MLK__row .shift:hover,
.MLK__rows > .MLK__row .action:hover {
  background: var(--_keycap-secondary-background-hover);
}
.MLK__rows > .MLK__row .action.primary {
  background: var(--_keycap-primary-background);
  color: var(--_keycap-primary-text);
}
.MLK__rows > .MLK__row .action.primary:hover {
  background: var(--_keycap-primary-background-hover);
  color: var(--_keycap-primary-text);
}
.MLK__rows > .MLK__row .shift.selected,
.MLK__rows > .MLK__row .action.selected {
  color: var(--_toolbar-text-active);
}
.MLK__rows > .MLK__row .shift.selected.is-pressed,
.MLK__rows > .MLK__row .action.selected.is-pressed,
.MLK__rows > .MLK__row .shift.selected.is-active,
.MLK__rows > .MLK__row .action.selected.is-active {
  color: white;
}
.MLK__rows > .MLK__row .warning {
  background: #cd0030;
  color: white;
}
.MLK__rows > .MLK__row .warning svg.svg-glyph {
  width: var(--_keycap-glyph-size-lg);
  height: var(--_keycap-glyph-size-lg);
  min-height: var(--_keycap-glyph-size-lg);
}
/** A regular keycap
 * Use the :where() pseudo-class to give it a very low specifity, 
 * so that it can be overriden by custom style.
 */
:where(.MLK__rows > .MLK__row div) {
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: space-evenly;
  width: calc(var(--_keycap-width) - var(--_keycap-gap));
  height: var(--_keycap-height);
  box-sizing: border-box;
  padding: 0;
  vertical-align: top;
  text-align: center;
  float: left;
  color: var(--_keycap-text);
  fill: currentColor;
  font-size: var(--_keycap-font-size);
  background: var(--_keycap-background);
  border: 1px solid var(--_keycap-border);
  border-bottom-color: var(--_keycap-border-bottom);
  border-radius: 6px;
  cursor: pointer;
  touch-action: none;
  /* Keys with a variants panel */
  position: relative;
  overflow: hidden;
  -webkit-user-select: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
:where(.MLK__rows > .MLK__row div):hover {
  overflow: visible;
  background: var(--_keycap-background-hover);
  color: var(--_keycap-text-hover);
}
:where(.MLK__rows > .MLK__row div) .ML__latex {
  pointer-events: none;
  touch-action: none;
}
:where(.MLK__rows > .MLK__row div) svg.svg-glyph {
  margin: 8px 0;
  width: var(--_keycap-glyph-size);
  height: var(--_keycap-glyph-size);
  min-height: var(--_keycap-glyph-size);
}
:where(.MLK__rows > .MLK__row div) svg.svg-glyph-lg {
  margin: 8px 0;
  width: var(--_keycap-glyph-size-lg);
  height: var(--_keycap-glyph-size-lg);
  min-height: var(--_keycap-glyph-size-lg);
}
:where(.MLK__rows > .MLK__row div).MLK__tex-math {
  font-size: 25px;
}
:where(.MLK__rows > .MLK__row div).is-pressed {
  background: var(--_keycap-background-pressed);
  color: var(--_keycap-text-pressed);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active,
:where(.MLK__rows > .MLK__row div).action.is-active,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed,
:where(.MLK__rows > .MLK__row div).action.is-pressed {
  z-index: calc(var(--_keyboard-zindex) - 5);
}
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active aside,
:where(.MLK__rows > .MLK__row div).action.is-active aside,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed aside,
:where(.MLK__rows > .MLK__row div).action.is-pressed aside {
  display: none;
}
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active .MLK__shift,
:where(.MLK__rows > .MLK__row div).action.is-active .MLK__shift,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed .MLK__shift,
:where(.MLK__rows > .MLK__row div).action.is-pressed .MLK__shift {
  display: none;
}
:where(.MLK__rows > .MLK__row div).shift.is-pressed,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-pressed,
:where(.MLK__rows > .MLK__row div).action.is-pressed {
  background: var(--_keycap-background-pressed);
  color: var(--_keycap-text-pressed);
}
:where(.MLK__rows > .MLK__row div).shift.is-active,
:where(.MLK__rows > .MLK__row div).MLK__keycap.is-active,
:where(.MLK__rows > .MLK__row div).action.is-active {
  background: var(--_keycap-background-active);
  color: var(--_keycap-text-active);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
:where(.MLK__rows > .MLK__row div) small {
  color: var(--_keycap-secondary-text);
}
:where(.MLK__rows > .MLK__row div) aside {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-size: 10px;
  line-height: 10px;
  color: var(--_keycap-secondary-text);
}
/* Add an attribute 'data-tooltip' to display a tooltip on hover.
Note there are a different set of tooltip rules for the keyboard toggle
(it's in a different CSS tree) */
.ML__keyboard [data-tooltip] {
  position: relative;
}
.ML__keyboard [data-tooltip]::after {
  position: absolute;
  display: inline-table;
  content: attr(data-tooltip);
  top: inherit;
  bottom: 100%;
  width: max-content;
  max-width: 200px;
  padding: 8px 8px;
  background: #616161;
  color: #fff;
  text-align: center;
  z-index: 2;
  box-shadow: 0 2px 2px 0 rgba(0, 0, 0, 0.14), 0 1px 5px 0 rgba(0, 0, 0, 0.12), 0 3px 1px -2px rgba(0, 0, 0, 0.2);
  border-radius: 2px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
  font-weight: 400;
  font-size: 12px;
  transition: all 0.15s cubic-bezier(0.4, 0, 1, 1) 1s;
  opacity: 0;
  transform: scale(0.5);
}
.ML__keyboard [data-tooltip]:hover {
  position: relative;
}
.ML__keyboard [data-tooltip]:hover::after {
  opacity: 1;
  transform: scale(1);
}
.MLK__toolbar {
  align-self: center;
  display: flex;
  flex-flow: row;
  justify-content: space-between;
  width: 100%;
  max-width: 996px;
  min-height: 32px;
  /* Icons for undo/redo, etc. */
}
.MLK__toolbar svg {
  height: 20px;
  width: 20px;
}
.MLK__toolbar > .left {
  position: relative;
  display: flex;
  justify-content: flex-start;
  flex-flow: row;
}
.MLK__toolbar > .right {
  display: flex;
  justify-content: flex-end;
  flex-flow: row;
}
.MLK__toolbar > div > div {
  /* "button" in the toolbar */
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--_toolbar-text);
  fill: currentColor;
  background: var(--_toolbar-background);
  font-size: var(--_toolbar-font-size);
  padding: 4px 15px;
  cursor: pointer;
  width: max-content;
  min-width: 42px;
  min-height: 34px;
  border: none;
  padding-left: 10px;
  padding-right: 10px;
  padding-bottom: 8px;
  padding-top: 8px;
  margin-top: 0;
  margin-bottom: 4px;
  margin-left: 4px;
  margin-right: 4px;
  border-radius: 8px;
  box-shadow: none;
  border-bottom: 2px solid transparent;
}
.MLK__toolbar > div > div:not(.disabled):not(.selected):hover {
  background: var(--_toolbar-background-hover);
}
.MLK__toolbar > div > div.disabled svg,
.MLK__toolbar > div > div.disabled:hover svg,
.MLK__toolbar > div > div.disabled.is-pressed svg {
  color: var(--_toolbar-text);
  opacity: 0.2;
}
.MLK__toolbar > div > div:hover,
.MLK__toolbar > div > div:active,
.MLK__toolbar > div > div.is-pressed,
.MLK__toolbar > div > div.is-active {
  color: var(--_toolbar-text-active);
}
.MLK__toolbar > div > div.selected {
  color: var(--_toolbar-text-active);
  background: var(--_toolbar-background-selected);
  border-radius: 0;
  border-bottom-color: var(--_toolbar-text-active);
  padding-bottom: 4px;
  margin-bottom: 8px;
}
/* This is the element that displays variants on press+hold */
.MLK__variant-panel {
  visibility: hidden;
  position: fixed;
  display: flex;
  flex-flow: row wrap-reverse;
  justify-content: center;
  align-content: center;
  margin: 0;
  padding: 0;
  bottom: auto;
  top: 0;
  box-sizing: content-box;
  transform: none;
  z-index: calc(var(--_keyboard-zindex) + 1);
  touch-action: none;
  max-width: 350px;
  background: var(--_variant-panel-background);
  text-align: center;
  border-radius: 6px;
  padding: 6px;
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22);
  transition: none;
}
.MLK__variant-panel.is-visible {
  visibility: visible;
}
.MLK__variant-panel.compact {
  --_variant-keycap-length: var(--variant-keycap-length, 50px);
  --_variant-keycap-font-size: var(--variant-keycap-font-size, 24px);
  --_variant-keycap-aside-font-size: var(--variant-keycap-aside-font-size, 10px);
}
.MLK__variant-panel .item {
  display: flex;
  flex-flow: column;
  align-items: center;
  justify-content: center;
  font-size: var(--_variant-keycap-font-size);
  height: var(--_variant-keycap-length);
  width: var(--_variant-keycap-length);
  margin: 0;
  box-sizing: border-box;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  pointer-events: all;
  cursor: pointer;
  color: var(--_variant-keycap-text);
  fill: currentColor;
}
@media (max-height: 412px) {
  .MLK__variant-panel .item {
    --_variant-keycap-font-size: var(--variant-keycap-font-size, 24px);
    --_variant-keycap-length: var(--variant-keycap-length, 50px);
  }
}
.MLK__variant-panel .item .ML__latex {
  pointer-events: none;
}
.MLK__variant-panel .item:hover {
  color: var(--_keycap-text-hover);
}
.MLK__variant-panel .item.is-active {
  background: var(--_variant-keycap-background-active);
  color: var(--_variant-keycap-text-active);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
.MLK__variant-panel .item.is-pressed {
  background: var(--_variant-keycap-background-pressed);
  color: var(--_variant-keycap-text-pressed);
  --_box-placeholder-color: var(--_box-placeholder-pressed-color);
}
.MLK__variant-panel .item.small {
  font-size: var(--_keycap-small-font-size);
}
.MLK__variant-panel .item.swatch-button {
  box-sizing: border-box;
  background: #fbfbfb;
}
.MLK__variant-panel .item.swatch-button > span {
  display: inline-block;
  margin: 6px;
  width: calc(100% - 12px);
  height: calc(100% - 12px);
  border-radius: 50%;
}
.MLK__variant-panel .item.swatch-button:hover {
  background: #f0f0f0;
}
.MLK__variant-panel .item.swatch-button:hover > span {
  border-radius: 2px;
}
.MLK__variant-panel .item.box > div,
.MLK__variant-panel .item.box > span {
  border: 1px dashed rgba(0, 0, 0, 0.24);
}
.MLK__variant-panel .item .warning {
  min-height: 60px;
  min-width: 60px;
  background: #cd0030;
  color: white;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
}
.MLK__variant-panel .item .warning.is-pressed,
.MLK__variant-panel .item .warning.is-active {
  background: red;
}
.MLK__variant-panel .item .warning svg.svg-glyph {
  width: var(--_keycap-glyph-size-xl);
  height: var(--_keycap-glyph-size-xl);
}
.MLK__variant-panel .item aside {
  font-size: var(--_variant-keycap-aside-font-size);
  line-height: 12px;
  opacity: 0.78;
  padding-top: 2px;
  width: 100%;
  text-align: center;
  text-wrap: wrap;
}
.MLK__keycap {
  position: relative;
}
.MLK__shift {
  display: block;
  position: absolute;
  right: 4px;
  top: 4px;
  font-size: var(--_keycap-shift-font-size);
  color: var(--_keycap-shift-color);
}
.hide-shift .MLK__shift {
  display: none;
}
@media (max-width: 414px) {
  .MLK__variant-panel {
    max-width: 350px;
    --_variant-keycap-font-size: var(--variant-keycap-font-size, 24px);
    --_variant-keycap-length: var(--variant-keycap-length, 50px);
  }
}
/* @xs breakpoint: iPhone 5 */
@container (max-width: 414px) {
  .MLK__rows {
    --_keycap-gap: max(var(--_keycap-gap, 2px), 2px);
    --_keycap-height: var(--keycap-height, 42px);
    --_keycap-width: var(--keycap-width, min(min(var(--_keycap-max-width)), 10cqw), 62px));
  }
  .MLK__toolbar > div > div {
    font-size: 100%;
    margin-left: 2px;
    margin-right: 2px;
  }
  .MLK__rows .shift,
  .MLK__rows .action {
    font-size: 65%;
  }
  .MLK__rows .warning svg.svg-glyph {
    width: 14px;
    height: 14px;
    min-height: 14px;
  }
}
@container (max-width: 744px) {
  .MLK__rows {
    --_keycap-gap: max(var(--keycap-gap, 2px), 2px);
    --_keycap-height: var(--keycap-height, 52px);
    --_keycap-width: var(--keycap-width, min(min(var(--_keycap-max-width), 10cqw), 62px));
  }
  .MLK__toolbar > div > div {
    padding-left: 0;
    padding-right: 0;
  }
  .MLK__tooltip::after {
    padding: 8px 16px;
    font-size: 16px;
  }
  .MLK__rows > .MLK__row > div.fnbutton {
    font-size: 16px;
  }
  .MLK__rows > .MLK__row > div.bigfnbutton {
    font-size: calc(var(--_keycap-extra-small-font-size) / 1.55);
  }
  .MLK__rows > .MLK__row > div.small {
    font-size: 13px;
  }
  .MLK__rows > .MLK__row > div > aside {
    display: none;
  }
  .MLK__shift {
    display: none;
  }
}
/* Medium breakpoint: larger phones */
@container (max-width: 768px) {
  .MLK__rows {
    --_keycap-height: var(--keycap-height, 42px);
  }
  .MLK__rows > .MLK__row > div > small {
    font-size: 14px;
  }
}
@media (max-height: 768px) {
  .MLK__rows {
    --_keycap-height: var(--keycap-height, 42px);
  }
  .MLK__rows > .MLK__row > div > small {
    font-size: 14px;
  }
}
@container (max-width: 1444px) {
  .MLK__rows .if-wide {
    display: none;
  }
}
@media (prefers-color-scheme: dark) {
  .ML__keyboard {
    --_accent-color: var(--keyboard-accent-color, #0b5c9c);
    --_background: var(--keyboard-background, #151515);
    --_border: var(--keyboard-border, transparent);
    --_toolbar-text: var(--keyboard-toolbar-text, #e3e4e8);
    --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #303030);
    --keyboard-toolbar-background-hover: #303030;
    --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #303030);
    --_keycap-background: var(--keycap-background, #1f2022);
    --_keycap-background-hover: var(--keycap-background-hover, #2f3032);
    --_keycap-border: var(--_keycap-border, transparent);
    --_keycap-border-bottom: var(--_keycap-border-bottom, transparent);
    --_keycap-text: var(--keycap-text, #e3e4e8);
    --_keycap-secondary-background: var(--keycap-secondary-background, #3d4144);
    --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #4d5154);
    --_keycap-secondary-text: var(--keycap-secondary-text, #e7ebee);
    --keycap-secondary-border: transparent;
    --keycap-secondary-border-bottom: transparent;
    --_keycap-secondary-border: var(--keycap-secondary-border, transparent);
    --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, transparent);
    --_variant-panel-background: var(--variant-panel-background, #303030);
    --_variant-keycap-text-active: var(--variant-keycap-text-active, #fff);
  }
}
/* Same as the media query, but with a class */
[theme='dark'] .ML__keyboard {
  --_accent-color: var(--keyboard-accent-color, #0b5c9c);
  --_background: var(--keyboard-background, #151515);
  --_border: var(--keyboard-border, transparent);
  --_toolbar-text: var(--keyboard-toolbar-text, #e3e4e8);
  --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #303030);
  --keyboard-toolbar-background-hover: #303030;
  --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #303030);
  --_keycap-background: var(--keycap-background, #1f2022);
  --_keycap-background-hover: var(--keycap-background-hover, #2f3032);
  --_keycap-border: var(--_keycap-border, transparent);
  --_keycap-border-bottom: var(--_keycap-border-bottom, transparent);
  --_keycap-text: var(--keycap-text, #e3e4e8);
  --_keycap-secondary-background: var(--keycap-secondary-background, #3d4144);
  --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #4d5154);
  --_keycap-secondary-text: var(--keycap-secondary-text, #e7ebee);
  --keycap-secondary-border: transparent;
  --keycap-secondary-border-bottom: transparent;
  --_keycap-secondary-border: var(--keycap-secondary-border, transparent);
  --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, transparent);
  --_variant-panel-background: var(--variant-panel-background, #303030);
  --_variant-keycap-text-active: var(--variant-keycap-text-active, #fff);
}
[theme='light'] .ML__keyboard {
  --_accent-color: var(--keyboard-accent-color, #0c75d8);
  --_background: var(--keyboard-background, #cacfd7);
  --_border: var(--keyboard-border, #ddd);
  --_toolbar-text: var(--keyboard-toolbar-text, #2c2e2f);
  --_toolbar-background: var(--keyboard-toolbar-background, transparent);
  --_toolbar-background-hover: var(--keyboard-toolbar-background-hover, #eee);
  --_toolbar-background-selected: var(--keyboard-toolbar-background-selected, transparent);
  --_horizontal-rule: var(--keyboard-horizontal-rule, 1px solid #fff);
  --_keycap-background: var(--keycap-background, white);
  --_keycap-background-hover: var(--keycap-background-hover, #f5f5f7);
  --_keycap-background-active: var(--keycap-background-active, var(--_accent-color));
  --_keycap-background-pressed: var(--keycap-background-pressed, var(--_accent-color));
  --_keycap-border: var(--_keycap-border, #e5e6e9);
  --_keycap-border-bottom: var(--_keycap-border-bottom, #8d8f92);
  --_keycap-text: var(--keycap-text, #000);
  --_keycap-text-active: var(--keycap-text-active, #fff);
  --_keycap-text-hover: var(--keycap-text-hover, var(--_keycap-text));
  --_keycap-text-pressed: var(--keycap-text-pressed, #fff);
  --_keycap-shift-text: var(--keycap-shift-text, var(--_accent-color));
  --_keycap-secondary-background: var(--keycap-secondary-background, #a0a9b8);
  --_keycap-secondary-background-hover: var(--keycap-secondary-background-hover, #7d8795);
  --_keycap-secondary-text: var(--keycap-secondary-text, #060707);
  --_keycap-secondary-border: var(--keycap-secondary-border, #c5c9d0);
  --_keycap-secondary-border-bottom: var(--keycap-secondary-border-bottom, #989da6);
  --_variant-panel-background: var(--variant-panel-background, #f0f0f0);
  --_variant-keycap-text: var(--variant-keycap-textvar, var(--_keycap-text));
  --_variant-keycap-text-active: var(--variant-keycap-text-active, var(--_keycap-text-active));
  --_variant-keycap-background-active: var(--variant-keycap-background-active, var(--_accent-color));
}
`, Bf = `:host {
  --primary-color: #5898ff;
  --primary-color-dimmed: #c0c0f0;
  --primary-color-dark: var(--blue-500);
  --primary-color-light: var(--blue-100);
  --primary-color-reverse: #ffffff;
  --secondary-color: #ff8a65;
  --secondary-color-dimmed: #f0d5c5;
  --secondary-color-dark: var(--orange-500);
  --secondary-color-light: var(--orange-100);
  --secondary-color-reverse: #ffffff;
  --link-color: #5898ff;
  --link-color-dimmed: #c5c5c5;
  --link-color-dark: #121212;
  --link-color-light: #e2e2e2;
  --link-color-reverse: #ffffff;
  --semantic-blue: var(--blue-700);
  --semantic-red: var(--red-400);
  --semantic-orange: var(--orange-400);
  --semantic-green: var(--green-700);
  --neutral-100: #f5f5f5;
  --neutral-200: #eeeeee;
  --neutral-300: #e0e0e0;
  --neutral-400: #bdbdbd;
  --neutral-500: #9e9e9e;
  --neutral-600: #757575;
  --neutral-700: #616161;
  --neutral-800: #424242;
  --neutral-900: #212121;
  --red-25: #fff8f7;
  --red-50: #fff1ef;
  --red-100: #ffeae6;
  --red-200: #ffcac1;
  --red-300: #ffa495;
  --red-400: #ff7865;
  --red-500: #f21c0d;
  --red-600: #e50018;
  --red-700: #d30024;
  --red-800: #bd002c;
  --red-900: #a1002f;
  --orange-25: #fffbf8;
  --orange-50: #fff7f1;
  --orange-100: #fff3ea;
  --orange-200: #ffe1c9;
  --orange-300: #ffcca2;
  --orange-400: #ffb677;
  --orange-500: #fe9310;
  --orange-600: #f58700;
  --orange-700: #ea7c00;
  --orange-800: #dc6d00;
  --orange-900: #ca5b00;
  --brown-25: #fff8ef;
  --brown-50: #fff1df;
  --brown-100: #ffe9ce;
  --brown-200: #ebcca6;
  --brown-300: #cdaf8a;
  --brown-400: #af936f;
  --brown-500: #856a47;
  --brown-600: #7f5e34;
  --brown-700: #78511f;
  --brown-800: #6e4200;
  --brown-900: #593200;
  --yellow-25: #fffdf9;
  --yellow-50: #fffcf2;
  --yellow-100: #fffaec;
  --yellow-200: #fff2ce;
  --yellow-300: #ffe8ab;
  --yellow-400: #ffdf85;
  --yellow-500: #ffcf33;
  --yellow-600: #f1c000;
  --yellow-700: #dfb200;
  --yellow-800: #c9a000;
  --yellow-900: #ad8a00;
  --lime-25: #f4ffee;
  --lime-50: #e9ffdd;
  --lime-100: #ddffca;
  --lime-200: #a8fb6f;
  --lime-300: #94e659;
  --lime-400: #80d142;
  --lime-500: #63b215;
  --lime-600: #45a000;
  --lime-700: #268e00;
  --lime-800: #007417;
  --lime-900: #005321;
  --green-25: #f5fff5;
  --green-50: #ebffea;
  --green-100: #e0ffdf;
  --green-200: #a7ffa7;
  --green-300: #5afa65;
  --green-400: #45e953;
  --green-500: #17cf36;
  --green-600: #00b944;
  --green-700: #00a34a;
  --green-800: #008749;
  --green-900: #00653e;
  --teal-25: #f3ffff;
  --teal-50: #e6fffe;
  --teal-100: #d9fffe;
  --teal-200: #8dfffe;
  --teal-300: #57f4f4;
  --teal-400: #43e5e5;
  --teal-500: #17cfcf;
  --teal-600: #00c2c0;
  --teal-700: #00b5b1;
  --teal-800: #00a49e;
  --teal-900: #009087;
  --cyan-25: #f7fcff;
  --cyan-50: #eff8ff;
  --cyan-100: #e7f5ff;
  --cyan-200: #c2e6ff;
  --cyan-300: #95d5ff;
  --cyan-400: #61c4ff;
  --cyan-500: #13a7ec;
  --cyan-600: #069eda;
  --cyan-700: #0095c9;
  --cyan-800: #0088b2;
  --cyan-900: #0a7897;
  --blue-25: #f7faff;
  --blue-50: #eef5ff;
  --blue-100: #e5f1ff;
  --blue-200: #bfdbff;
  --blue-300: #92c2ff;
  --blue-400: #63a8ff;
  --blue-500: #0d80f2;
  --blue-600: #0077db;
  --blue-700: #006dc4;
  --blue-800: #0060a7;
  --blue-900: #005086;
  --indigo-25: #f8f7ff;
  --indigo-50: #f1efff;
  --indigo-100: #eae7ff;
  --indigo-200: #ccc3ff;
  --indigo-300: #ac99ff;
  --indigo-400: #916aff;
  --indigo-500: #63c;
  --indigo-600: #5a21b2;
  --indigo-700: #4e0b99;
  --indigo-800: #3b0071;
  --indigo-900: #220040;
  --purple-25: #fbf7ff;
  --purple-50: #f8f0ff;
  --purple-100: #f4e8ff;
  --purple-200: #e4c4ff;
  --purple-300: #d49aff;
  --purple-400: #c36aff;
  --purple-500: #a219e6;
  --purple-600: #9000c4;
  --purple-700: #7c009f;
  --purple-800: #600073;
  --purple-900: #3d0043;
  --magenta-25: #fff8fb;
  --magenta-50: #fff2f6;
  --magenta-100: #ffebf2;
  --magenta-200: #ffcddf;
  --magenta-300: #ffa8cb;
  --magenta-400: #ff7fb7;
  --magenta-500: #eb4799;
  --magenta-600: #da3689;
  --magenta-700: #c82179;
  --magenta-800: #b00065;
  --magenta-900: #8a004c;
}
@media (prefers-color-scheme: dark) {
  :host {
    --semantic-blue: var(--blue-700);
    --semantic-red: var(--red-400);
    --semantic-orange: var(--orange-400);
    --semantic-green: var(--green-700);
    --semantic-bg-blue: var(--blue-25);
    --semantic-bg-red: var(--red-25);
    --semantic-bg-orange: var(--orange-25);
    --semantic-bg-green: var(--green-25);
    --neutral-100: #121212;
    --neutral-200: #424242;
    --neutral-300: #616161;
    --neutral-400: #757575;
    --neutral-500: #9e9e9e;
    --neutral-600: #bdbdbd;
    --neutral-700: #e0e0e0;
    --neutral-800: #eeeeee;
    --neutral-900: #f5f5f5;
  }
}
:host([theme='dark']) {
  --semantic-blue: var(--blue-700);
  --semantic-red: var(--red-400);
  --semantic-orange: var(--orange-400);
  --semantic-green: var(--green-700);
  --semantic-bg-blue: var(--blue-25);
  --semantic-bg-red: var(--red-25);
  --semantic-bg-orange: var(--orange-25);
  --semantic-bg-green: var(--green-25);
  --neutral-100: #121212;
  --neutral-200: #424242;
  --neutral-300: #616161;
  --neutral-400: #757575;
  --neutral-500: #9e9e9e;
  --neutral-600: #bdbdbd;
  --neutral-700: #e0e0e0;
  --neutral-800: #eeeeee;
  --neutral-900: #f5f5f5;
}
/* @media (prefers-color-scheme: dark) {
  :host {
      --label-color: #fff;
      --active-label-color: #000;
      --menu-bg: #525252;
      --active-bg: #5898ff;
      --active-bg-dimmed: #5c5c5c;
  }
} */
:host {
  --ui-font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  --ui-font-size: 14px;
  --ui-line-height: 1.5;
  --ui-letter-spacing: 0.007em;
  --mono-font-family: 'Berkeley Mono', 'JetBrains Mono', 'IBM Plex Mono', 'Source Code Pro', Menlo, Monaco, 'Courier New', monospace;
  --ui-layer-1: var(--neutral-100);
  --ui-layer-2: var(--neutral-200);
  --ui-layer-3: var(--neutral-300);
  --ui-layer-4: var(--neutral-400);
  --ui-layer-5: var(--neutral-500);
  --ui-layer-6: var(--neutral-600);
  --ui-border-color: var(--primary-color);
  --ui-border-radius: 4px;
  --ui-text: var(--neutral-900);
  --ui-text-secondary: var(--neutral-700);
  --ui-text-placeholder: var(--neutral-500);
  --ui-text-muted: var(--neutral-300);
  /** A field is a UI element in which a user can type data, for
  * example an input or textarea element.
  */
  --ui-field-bg: var(--neutral-100);
  --ui-field-bg-hover: var(--neutral-100);
  --ui-field-bg-disabled: var(--neutral-300);
  --ui-field-bg-invalid: var(--red-100);
  --ui-field-bg-focus: var(--neutral-100);
  --ui-field-border: 0.5px solid var(--border-color);
  --ui-field-border-hover: 0.5px solid var(--border-color);
  --ui-field-border-disabled: 0.5px solid var(--border-color);
  --ui-field-border-invalid: 0.5px solid var(--border-color);
  --ui-field-border-focus: 0.5px solid var(--border-color);
  --ui-menu-bg: var(--neutral-100);
  --ui-menu-text: var(--neutral-900);
  --ui-menu-bg-hover: var(--neutral-200);
  --ui-menu-text-hover: var(--neutral-900);
  /** The \`active\` state is used for the state of menu items
  * when they are selected.
  */
  --ui-menu-bg-active: var(--primary-color);
  --ui-menu-text-active: var(--primary-color-reverse);
  /** The \`active-muted\` set is used for the state of
  * submenus when they are open.
  */
  --ui-menu-bg-active-muted: var(--neutral-300);
  --ui-menu-text-active-muted: var(--neutral-900);
  /* --ui-menu-shadow: 0 1px 2px 0 rgba(60, 64, 67, 0.302),
0 2px 6px 2px rgba(60, 64, 67, 0.149); */
  --ui-menu-shadow: 0 0 2px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 0, 0, 0.2);
  --ui-menu-divider: 0.5px solid #c7c7c7;
  /* var(--neutral-300); */
  --ui-menu-z-index: 10000;
  --page-bg: var(--neutral-100);
  --content-bg: var(--neutral-200);
}
@media (prefers-color-scheme: dark) {
  :host {
    --ui-menu-bg: var(--neutral-200);
  }
}
:host([theme='dark']) {
  --ui-menu-bg: var(--neutral-200);
}
/* PingFang SC is a macOS font. Microsoft Yahei is a Windows font. 
  Noto  is a Linux/Android font.
*/
:lang(zh-cn),
:lang(zh-sg),
:lang(zh-my),
:lang(zh) {
  --ui-font-family: -apple-system, system-ui, 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Noto Sans SC', 'Noto Sans', 'Microsoft Yahei UI', 'Microsoft YaHei New', 'Microsoft Yahei', '微软雅黑', SimSun, '宋体', STXihei, '华文细黑', sans-serif;
}
:lang(zh-tw),
:lang(zh-hk),
:lang(zh-mo) {
  --ui-font-family: -apple-system, system-ui, 'Noto Sans', 'Microsoft JhengHei UI', 'Microsoft JhengHei', '微軟正黑體', '新細明體', 'PMingLiU', '細明體', 'MingLiU', sans-serif;
}
:lang(ja),
:lang(ja-jp),
:lang(ja-jp-mac) {
  --ui-font-family: -apple-system, system-ui, 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', 'Noto Sans CJK JP', 'Noto Sans JP', 'Noto Sans', '游ゴシック', '游ゴシック体', YuGothic, 'Yu Gothic', 'メイリオ', Meiryo, 'ＭＳ Ｐゴシック', 'MS PGothic', sans-serif;
}
:lang(ko),
:lang(ko-kr),
:lang(ko-kr-std) {
  --ui-font-family: -apple-system, system-ui, 'Noto Sans CJK KR', 'Noto Sans KR', 'Noto Sans', 'Malgun Gothic', '맑은 고딕', 'Apple SD Gothic Neo', '애플 SD 산돌고딕 Neo', 'Apple SD 산돌고딕 Neo', '돋움', Dotum, sans-serif;
}
:lang(ko-kr-apple) {
  --ui-font-family: -apple-system, system-ui, 'Noto Sans CJK KR', 'Noto Sans KR', 'Noto Sans', 'Apple SD Gothic Neo', '애플 SD 산돌고딕 Neo', 'Apple SD 산돌고딕 Neo', '돋움', Dotum, sans-serif;
}
:lang(zh-cn),
:lang(zh-sg),
:lang(zh-my),
:lang(zh),
:lang(zh-tw),
:lang(zh-hk),
:lang(zh-mo),
:lang(ja),
:lang(ja-jp),
:lang(ja-jp-mac),
:lang(ko),
:lang(ko-kr),
:lang(ko-kr-std),
:lang(ko-kr-apple) {
  --ui-font-size: 1rem;
  --ui-line-height: 1.7;
  --ui-letter-spacing: 0;
}
:dir(rtl) {
  --ui-line-height: auto;
  --ui-letter-spacing: 0;
}
`, Tf = `.ui-menu *,
.ui-menu ::before,
.ui-menu ::after {
  box-sizing: border-box;
}
.ui-menu {
  display: none;
  color-scheme: light dark;
  -webkit-user-select: none;
  /* Important: Safari iOS doesn't respect user-select */
  user-select: none;
  cursor: default;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: rgba(0 0 0 0);
  --active-label-color: #fff;
  /* ui-menu-text-active */
  --label-color: #121212;
  /* ui-menu-text */
  --menu-bg: #e2e2e2;
  /* ui-menu-background */
  --active-bg: #5898ff;
  /* ui-menu-background-active */
  --active-bg-dimmed: #c5c5c5;
  /* ui-menu-background-active-muted */
}
/** Use the :where pseudo selector to make the specificity of the
 * selector 0, so that it can be overridden by the user.
 */
:where(.ui-menu-container) {
  position: absolute;
  overflow: visible;
  width: auto;
  height: auto;
  z-index: 10000;
  border-radius: 8px;
  background: var(--ui-menu-bg);
  box-shadow: var(--ui-menu-shadow);
  list-style: none;
  padding: 6px 0 6px 0;
  margin: 0;
  user-select: none;
  cursor: default;
  color: var(--ui-menu-text);
  font-weight: normal;
  font-style: normal;
  text-shadow: none;
  text-transform: none;
  letter-spacing: 0;
  outline: none;
  opacity: 1;
  /* The [popover] elements have a 1px solid black border. Ugh. */
  border: none;
  width: fit-content;
  height: fit-content;
}
:where(.ui-menu-container > li) {
  display: flex;
  flex-flow: row;
  align-items: center;
  padding: 1px 7px 1px 7px;
  margin-top: 0;
  margin-left: 6px;
  margin-right: 6px;
  border-radius: 4px;
  white-space: nowrap;
  position: relative;
  outline: none;
  fill: currentColor;
  user-select: none;
  cursor: default;
  text-align: left;
  color: inherit;
  font-family: var(--ui-font-family);
  font-size: var(--ui-font-size);
  line-height: var(--ui-line-height);
  letter-spacing: var(--ui-letter-spacing);
}
:where(.ui-menu-container > li > .label) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  appearance: none;
  background: none;
  outline: none;
  width: 100%;
  margin: 0;
  padding: 1px 2px 1px 1px;
  overflow: visible;
  border: 1px solid transparent;
  white-space: nowrap;
  text-align: start;
  align-content: center;
}
:where(.ui-menu-container > li:has(.heading)) {
  margin-top: 0.5em;
}
:where(.ui-menu-container > li > .label.heading) {
  font-weight: bold;
  opacity: 0.4;
}
:where(.ui-menu-container > li.indent > .label) {
  margin-inline-start: 12px;
}
:where(.ui-menu-container > li > .label.indent) {
  margin-inline-start: 12px;
}
:where(.ui-menu-container > li[role='divider']) {
  border-bottom: 1px solid var(--ui-menu-divider);
  border-radius: 0;
  padding: 0;
  margin-left: 15px;
  margin-right: 15px;
  padding-top: 5px;
  margin-bottom: 5px;
  width: calc(100% - 30px);
  /** 100% - (margin-left + margin-right) */
}
:where(.ui-menu-container > li[aria-disabled='true']) {
  opacity: 0.5;
}
:where(.ui-menu-container > li.active) {
  background: var(--ui-menu-bg-active);
  background: -apple-system-control-accent;
  color: var(--ui-menu-text-active);
}
:where(.ui-menu-container > li.active.is-submenu-open) {
  background: var(--ui-menu-bg-active-muted);
  color: inherit;
}
:where(.ui-menu-container > li[aria-haspopup='true'] > .label) {
  padding-inline-end: 0;
}
:where(.ui-menu-container > li[aria-haspopup='true'].active::after) {
  color: var(--ui-menu-text-active);
}
/** Keyboard shortcut */
:where(.ui-menu-container > li > kbd) {
  font-family: var(--ui-font-family);
  margin-inline-start: 12px;
  opacity: 0.4;
}
:where(.ui-menu-container > li.active > kbd) {
  opacity: 0.85;
}
.ui-trailing-chevron {
  display: flex;
  margin-inline-start: 24px;
  width: 10px;
  height: 10px;
  margin-bottom: 4px;
}
.ui-trailing-chevron:dir(rtl) {
  transform: scaleX(-1);
}
.ui-checkmark {
  display: flex;
  margin-inline-end: -11px;
  margin-inline-start: -4px;
  margin-top: 2px;
  width: 16px;
  height: 16px;
}
.ui-mixedmark {
  display: flex;
  margin-inline-end: -11px;
  margin-inline-start: -4px;
  margin-top: 2px;
  width: 16px;
  height: 16px;
}
`, ki;
function Yt(e) {
  let t = "";
  switch (e) {
    case "mathfield-element":
      t = `
    :host { display: inline-block; background-color: field; color: fieldtext; border-width: 1px; border-style: solid; border-color: #acacac; border-radius: 2px;}
    :host([hidden]) { display: none; }
    :host([disabled]), :host([disabled]:focus), :host([disabled]:focus-within) { outline: none; opacity:  .5; }
    :host(:focus), :host(:focus-within) {
      outline: Highlight auto 1px;    /* For Firefox */
      outline: -webkit-focus-ring-color auto 1px;
    }
    :host([readonly]:focus), :host([readonly]:focus-within),
    :host([read-only]:focus), :host([read-only]:focus-within) {
      outline: none;
    }`;
      break;
    case "core":
      t = Cf;
      break;
    case "mathfield":
      t = Sf;
      break;
    case "environment-popover":
      t = Lf;
      break;
    case "suggestion-popover":
      t = Df;
      break;
    case "keystroke-caption":
      t = Ef;
      break;
    case "virtual-keyboard":
      t = Af;
      break;
    case "ui":
      t = Bf;
      break;
    case "menu":
      t = Tf;
      break;
  }
  return t;
}
function Li(e) {
  return ki || (ki = {}), ki[e] || (ki[e] = new CSSStyleSheet(), ki[e].replaceSync(Yt(e))), ki[e];
}
var St;
function Et(e) {
  var t;
  try {
    if (!("adoptedStyleSheets" in document)) {
      if (window.document.getElementById(`mathlive-style-${e}`)) return;
      let i = window.document.createElement("style");
      i.id = `mathlive-style-${e}`, i.append(window.document.createTextNode(Yt(e))), window.document.head.appendChild(i);
      return;
    }
    if (St || (St = {}), ((t = St[e]) != null ? t : 0) !== 0) St[e] += 1;
    else {
      let i = Li(e);
      document.adoptedStyleSheets = [...document.adoptedStyleSheets, i], St[e] = 1;
    }
  } catch (i) {
    console.error("Error injecting stylesheet", e, i);
  }
}
function ri(e) {
  if ("adoptedStyleSheets" in document && St != null && St[e] && (St[e] -= 1, St[e] <= 0)) {
    let t = ki[e];
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((i) => i !== t);
  }
}
var yo = class ph extends M {
  constructor(t) {
    var i;
    super(y(f({}, t), { type: "accent", body: (i = t.body) != null ? i : void 0 })), t.accentChar ? this.accent = t.accentChar : this.svgAccent = t == null ? void 0 : t.svgAccent, this.skipBoundary = !0, this.captureSelection = !0;
  }
  static fromJson(t) {
    return new ph(t);
  }
  toJson() {
    return y(f({}, super.toJson()), { accentChar: this.accent, svgAccent: this.svgAccent });
  }
  render(t) {
    var i;
    let r = new W({ parent: t, mathstyle: "cramp" }, this.style), a = (i = M.createBox(r, this.body)) != null ? i : new B("□", { style: this.style }), n = 0;
    !this.hasEmptyBranch("body") && this.body.length === 2 && this.body[1].isCharacterBox() && (n = a.skew);
    let o = Math.min(a.height, Ct), l;
    if (this.svgAccent) l = $n(this.svgAccent), o = r.metrics.bigOpSpacing1 - o;
    else if (this.accent) {
      let c = new B(this.accent, { fontFamily: "Main-Regular" });
      c.italic = 0;
      let d = this.accent === 8407 || this.accent === 8411 || this.accent === 8412 ? " ML__accent-combining-char" : "";
      l = new B(c, { classes: "ML__accent-body" + d });
    }
    let s = (a.width - l.width) / 2 + a.left + 2 * n;
    l = new pe({ shift: 0, children: [{ box: new B(a) }, -o, { box: l, marginLeft: s, classes: ["ML__center"] }] });
    let u = new B(l, { type: "ord" });
    return this.caret && (u.caret = this.caret), this.bind(r, u.wrap(r)), this.attachSupsub(r, { base: u });
  }
}, vo = { "(": ")", "{": "}", "[": "]", "|": "|", "\\lbrace": "\\rbrace", "\\lparen": "\\rparen", "\\{": "\\}", "\\langle": "\\rangle", "\\lfloor": "\\rfloor", "\\lceil": "\\rceil", "\\vert": "\\vert", "\\lvert": "\\rvert", "\\Vert": "\\Vert", "\\lVert": "\\rVert", "\\lbrack": "\\rbrack", "\\ulcorner": "\\urcorner", "\\llcorner": "\\lrcorner", "\\lgroup": "\\rgroup", "\\lmoustache": "\\rmoustache" }, eo = Object.fromEntries(Object.entries(vo).map(([e, t]) => [t, e]));
function xo(e) {
  var t;
  return (t = { "[": 91, "]": 93, "(": 40, ")": 41, "\\mid": 8739, "|": 8739, "∣": 8739, "∥": 8741, "\\|": 8739, "\\{": 123, "\\}": 125, "\\lbrace": 123, "\\rbrace": 125, "\\lparen": 40, "\\rparen": 41, "\\lbrack": 91, "\\rbrack": 93, "\\vert": 8739, "\\lvert": 8739, "\\mvert": 8739, "\\rvert": 8739, "\\Vert": 8741, "\\lVert": 8741, "\\mVert": 8741, "\\rVert": 8741, "\\parallel": 8741, "\\shortparallel": 8741, "\\langle": 10216, "\\rangle": 10217, "\\lfloor": 8970, "\\rfloor": 8971, "\\lceil": 8968, "\\rceil": 8969, "\\ulcorner": 9484, "\\urcorner": 9488, "\\llcorner": 9492, "\\lrcorner": 9496, "\\lgroup": 10222, "\\rgroup": 10223, "\\lmoustache": 9136, "\\rmoustache": 9137, "\\surd": 8730 }[e]) != null ? t : e.codePointAt(0);
}
function Ff(e, t, i, r) {
  var a;
  let n = new B(xo(e), { fontFamily: "Main-Regular", isSelected: r.isSelected, classes: "ML__small-delim " + ((a = r.classes) != null ? a : "") }).wrap(t);
  return i && n.setTop((1 - t.scalingFactor) * it), n;
}
function mh(e, t, i, r, a) {
  var n, o;
  let l = new W({ parent: r, mathstyle: "textstyle" }, a == null ? void 0 : a.style), s = new B(xo(e), { fontFamily: `Size${t}-Regular`, isSelected: a.isSelected, classes: ((n = a.classes) != null ? n : "") + ` ML__delim-size${t}`, type: (o = a.type) != null ? o : "ignore" }).wrap(l);
  return i && s.setTop((1 - l.scalingFactor) * it), s;
}
function fh(e, t, i, r, a) {
  var n;
  let o, l, s, u;
  o = s = u = xo(e), l = null;
  let c = "Size1-Regular";
  e === "\\vert" || e === "\\lvert" || e === "\\rvert" || e === "\\mvert" || e === "\\mid" ? s = o = u = 8739 : e === "\\Vert" || e === "\\lVert" || e === "\\rVert" || e === "\\mVert" || e === "\\|" ? s = o = u = 8741 : e === "\\uparrow" ? s = u = 9168 : e === "\\Uparrow" ? s = u = 8214 : e === "\\downarrow" ? o = s = 9168 : e === "\\Downarrow" ? o = s = 8214 : e === "\\updownarrow" ? (o = 8593, s = 9168, u = 8595) : e === "\\Updownarrow" ? (o = 8657, s = 8214, u = 8659) : e === "[" || e === "\\lbrack" ? (o = 9121, s = 9122, u = 9123, c = "Size4-Regular") : e === "]" || e === "\\rbrack" ? (o = 9124, s = 9125, u = 9126, c = "Size4-Regular") : e === "\\lfloor" || e === "⌊" ? (s = o = 9122, u = 9123, c = "Size4-Regular") : e === "\\lceil" || e === "⌈" ? (o = 9121, s = u = 9122, c = "Size4-Regular") : e === "\\rfloor" || e === "⌋" ? (s = o = 9125, u = 9126, c = "Size4-Regular") : e === "\\rceil" || e === "⌉" ? (o = 9124, s = u = 9125, c = "Size4-Regular") : e === "(" || e === "\\lparen" ? (o = 9115, s = 9116, u = 9117, c = "Size4-Regular") : e === ")" || e === "\\rparen" ? (o = 9118, s = 9119, u = 9120, c = "Size4-Regular") : e === "\\{" || e === "\\lbrace" ? (o = 9127, l = 9128, u = 9129, s = 9130, c = "Size4-Regular") : e === "\\}" || e === "\\rbrace" ? (o = 9131, l = 9132, u = 9133, s = 9130, c = "Size4-Regular") : e === "\\lgroup" || e === "⟮" ? (o = 9127, u = 9129, s = 9130, c = "Size4-Regular") : e === "\\rgroup" || e === "⟯" ? (o = 9131, u = 9133, s = 9130, c = "Size4-Regular") : e === "\\lmoustache" || e === "⎰" ? (o = 9127, u = 9133, s = 9130, c = "Size4-Regular") : e === "\\rmoustache" || e === "⎱" ? (o = 9131, u = 9129, s = 9130, c = "Size4-Regular") : e === "\\surd" ? (o = 57345, u = 9143, s = 57344, c = "Size4-Regular") : e === "\\ulcorner" ? (o = 9484, s = u = 32) : e === "\\urcorner" ? (o = 9488, s = u = 32) : e === "\\llcorner" ? (u = 9492, s = o = 32) : e === "\\lrcorner" && (o = 9496, s = o = 32);
  let d = sr(o, c), h = d.height + d.depth, p = sr(s, c), m = p.height + p.depth, b = sr(u, c), v = b.height + b.depth, g = 0, w = 1;
  if (l !== null) {
    let $ = sr(l, c);
    g = $.height + $.depth, w = 2;
  }
  let A = h + v + g, L = Math.max(0, Math.ceil((t - A) / (w * m))), k = A + L * w * m, _ = it;
  i && (_ = _ * r.scalingFactor);
  let C = k / 2 - _, D = [];
  D.push({ box: new B(u, { fontFamily: c }) }), D.push(-8e-3);
  let F = new B(s, { fontFamily: c });
  if (l === null) for (let $ = 0; $ < L; $++) D.push({ box: F });
  else {
    for (let $ = 0; $ < L; $++) D.push({ box: F });
    D.push(-8e-3), D.push({ box: new B(l, { fontFamily: c }) }), D.push(-8e-3);
    for (let $ = 0; $ < L; $++) D.push({ box: F });
  }
  D.push(-8e-3), D.push({ box: new B(o, { fontFamily: c }) });
  let j = "";
  c === "Size1-Regular" ? j = " delim-size1" : c === "Size4-Regular" && (j = " delim-size4");
  let x = new pe({ bottom: C, children: D }, { classes: j });
  return new B(x, y(f({}, a ?? {}), { classes: ((n = a == null ? void 0 : a.classes) != null ? n : "") + " ML__delim-mult" }));
}
var gh = /* @__PURE__ */ new Set(["(", ")", "\\lparen", "\\rparen", "[", "]", "\\lbrack", "\\rbrack", "\\{", "\\}", "\\lbrace", "\\rbrace", "\\lfloor", "\\rfloor", "\\lceil", "\\rceil", "\\surd", "⌊", "⌋", "⌈", "⌉"]), zf = /* @__PURE__ */ new Set(["\\uparrow", "\\downarrow", "\\updownarrow", "\\Uparrow", "\\Downarrow", "\\Updownarrow", "|", "\\|", "\\vert", "\\Vert", "\\lvert", "\\rvert", "\\lVert", "\\rVert", "\\mvert", "\\mid", "\\lgroup", "\\rgroup", "\\lmoustache", "\\rmoustache", "⟮", "⟯", "⎰", "⎱"]), bh = /* @__PURE__ */ new Set(["<", ">", "\\langle", "\\rangle", "/", "\\backslash", "\\lt", "\\gt"]), Kf = [0, 1.2, 1.8, 2.4, 3];
function $f(e, t, i, r) {
  return e === void 0 || e === "." ? Ii(i, r.classes) : (e === "<" || e === "\\lt" || e === "⟨" ? e = "\\langle" : (e === ">" || e === "\\gt" || e === "⟩") && (e = "\\rangle"), gh.has(e) || bh.has(e) ? mh(e, t, !1, i, r) : zf.has(e) ? fh(e, Kf[t], !1, i, r) : null);
}
var Of = [{ type: "small", mathstyle: "scriptscriptstyle" }, { type: "small", mathstyle: "scriptstyle" }, { type: "small", mathstyle: "textstyle" }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }], Pf = [{ type: "small", mathstyle: "scriptscriptstyle" }, { type: "small", mathstyle: "scriptscriptstyle" }, { type: "small", mathstyle: "textstyle" }, { type: "stack" }], If = [{ type: "small", mathstyle: "scriptscriptstyle" }, { type: "small", mathstyle: "scriptstyle" }, { type: "small", mathstyle: "textstyle" }, { type: "large", size: 1 }, { type: "large", size: 2 }, { type: "large", size: 3 }, { type: "large", size: 4 }, { type: "stack" }];
function Nf(e) {
  return e.type === "small" ? "Main-Regular" : e.type === "large" ? "Size" + e.size + "-Regular" : (e.type, "Size4-Regular");
}
function Rf(e, t, i, r) {
  let a = { "-4": 0, "-3": 1, 0: 2 }[r.mathstyle.sizeDelta];
  for (let n = a; n < i.length && i[n].type !== "stack"; n++) {
    let o = sr(e, Nf(i[n]));
    if (o.defaultMetrics) return { type: "small", mathstyle: "scriptstyle" };
    let l = o.height + o.depth;
    if (i[n].type === "small" && (i[n].mathstyle === "scriptscriptstyle" ? l *= Math.max(Il[Math.max(1, r.size - 2)], r.minFontScale) : i[n].mathstyle === "scriptstyle" && (l *= Math.max(Il[Math.max(1, r.size - 1)], r.minFontScale))), l > t) return i[n];
  }
  return i[i.length - 1];
}
function to(e, t, i, r, a, n) {
  if (!t || t.length === 0 || t === ".") return Ii(a);
  t === "<" || t === "\\lt" ? t = "\\langle" : (t === ">" || t === "\\gt") && (t = "\\rangle");
  let o;
  bh.has(t) ? o = Of : gh.has(t) ? o = If : o = Pf;
  let l = Rf(xo(t), i, o, a), s = new W({ parent: a, mathstyle: l.mathstyle }, n == null ? void 0 : n.style);
  return l.type === "small" ? Ff(t, s, r, y(f({}, n), { type: e })) : l.type === "large" ? mh(t, l.size, r, s, y(f({}, n), { type: e })) : (l.type, fh(t, i, r, s, y(f({}, n), { type: e })));
}
function da(e, t, i, r, a, n) {
  if (t === ".") return Ii(a, n == null ? void 0 : n.classes);
  let o = it * a.scalingFactor, l = 901, s = 5 / xr, u = Math.max(i - o, r + o), c = Math.max(u / 500 * l, 2 * u - s);
  return to(e, t, c, !0, a, n);
}
function Ii(e, t) {
  let i = new B(null, { classes: " ML__nulldelimiter " + (t ?? ""), type: "ignore" });
  return i.width = e.getRegisterAsEm("nulldelimiterspace"), i.wrap(new W({ parent: e, mathstyle: "textstyle" }));
}
var Ve = class yh extends M {
  constructor(t) {
    var i;
    super({ type: "placeholder", command: "\\placeholder", mode: (i = t == null ? void 0 : t.mode) != null ? i : "math", style: t == null ? void 0 : t.style }), this.captureSelection = !0;
  }
  static fromJson(t) {
    return new yh(t);
  }
  toJson() {
    return super.toJson();
  }
  render(t) {
    let i;
    return this.value = t.placeholderSymbol, typeof t.renderPlaceholder == "function" ? i = t.renderPlaceholder(t) : i = this.createBox(t), this.caret && (i.classes += " ML__placeholder-selected"), i;
  }
  _serialize(t) {
    return t.skipPlaceholders ? "" : "\\placeholder{}";
  }
}, vh = ["matrix", "matrix*", "pmatrix", "pmatrix*", "bmatrix", "bmatrix*", "Bmatrix", "Bmatrix*", "vmatrix", "vmatrix*", "Vmatrix", "Vmatrix*"], Ul = ["cases", "dcases", "rcases"], xh = ["align", "align*", "aligned", "gather", "gather*", "gathered", "split"], qf = ["array", "subequations", "eqnarray"];
function Vf(e) {
  return xh.includes(e) || Ul.includes(e) || Ul.includes(e) || vh.includes(e) || qf.includes(e);
}
function _h(e) {
  return vh.includes(e);
}
function jf(e) {
  return Ul.includes(e);
}
function Hf(e) {
  return xh.includes(e);
}
function Wf(e, t, i) {
  let r = 0;
  for (let u of i.columns) "align" in u && (r += 1);
  r = Math.max(r, i.minColumns);
  let a = 0, n = [];
  for (let u of t) {
    a = Math.max(a, Math.min(u.length, r));
    let c = 0;
    for (; c < u.length; ) {
      let d = [], h = Math.min(u.length, c + r);
      for (; c < h; ) d.push(Jf(u[c], e.mode)), c += 1;
      if (d.length < i.minColumns) for (; d.length < i.minColumns; ) d.push([new M({ type: "first", mode: e.mode })]);
      n.push(d);
    }
  }
  !e.isMultiline && n.length > 0 && n[n.length - 1].length === 1 && Gf(n[n.length - 1][0]) && n.pop();
  let o = [];
  for (let u of n) {
    if (u.length !== a) for (let c = u.length; c < a; c++) e.isMultiline ? u.push([new M({ type: "first", mode: e.mode })]) : u.push([new M({ type: "first", mode: e.mode }), new Ve()]);
    o.push(u);
  }
  let l = 0, s = 0;
  for (let u of o) {
    s = 0;
    for (let c of u) {
      for (let d of c) d.parent = e, d.parentBranch = [l, s];
      s += 1;
    }
    l += 1;
  }
  return e.isDirty = !0, o;
}
function Uf(e) {
  return e.length > 0 && e.every((t) => t.type === "first");
}
function Xf(e, t, i) {
  let r = new B(null, { classes: "ML__empty-line-anchor" }), a = e[0];
  a && (a.id || (a.id = t.makeID()), r.atomID = a.id), r.setStyle("display", "inline-block"), r.setStyle("width", 0), r.setStyle("position", "relative"), r.setStyle("height", Math.max(0, i.height + i.depth), "em"), r.setStyle("vertical-align", -i.depth, "em"), r.height = i.height, r.depth = i.depth;
  let n = e.find((o) => o.caret);
  return n != null && n.caret && (r.caret = n.caret), e.some((o) => o.isSelected) && r.selected(!0), r;
}
function Jf(e, t) {
  return e.length === 0 ? [new M({ type: "first", mode: t })] : e[0].type !== "first" ? [new M({ type: "first", mode: t }), ...e] : (e.slice(1).some((i) => i.type === "first"), e);
}
function Gf(e) {
  return e.length === 1 && e[0].type === "first";
}
var q = class wh extends M {
  get isMultiline() {
    let t = this.environmentName;
    return ["lines", "multline", "multline*", "align", "split", "gather", "gathered"].includes(t);
  }
  constructor(t, i, r, a = {}) {
    var n, o, l, s;
    if (super({ type: "array", isRoot: a.isRoot }), this.environmentName = t, a.columns) a.columns.length === 0 ? this.colFormat = [{ align: "l" }] : this.colFormat = [...a.columns];
    else if (a.minColumns) {
      let u = [];
      for (let c = 0; c < a.minColumns; c++) u.push({ align: "l" });
      this.colFormat = u;
    } else this.colFormat = [{ align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }, { align: "l" }];
    this.minColumns = (n = a.minColumns) != null ? n : 1, this.minRows = (o = a.minRows) != null ? o : 1, this.maxRows = (l = a.maxRows) != null ? l : 1 / 0, this._rows = Wf(this, i, { columns: this.colFormat, minColumns: this.minColumns, minRows: this.minRows, maxRows: this.maxRows }), this.rowGaps = r, a.arraycolsep !== void 0 && (this.arraycolsep = a.arraycolsep), this.colSeparationType = a.colSeparationType, a.arraystretch !== void 0 && (this.arraystretch = a.arraystretch), a.mathstyleName && (this.mathstyleName = a.mathstyleName), a.leftDelim && (this.leftDelim = a.leftDelim), a.rightDelim && (this.rightDelim = a.rightDelim), this.classes = (s = a.classes) != null ? s : [];
  }
  static fromJson(t) {
    return new wh(t.environmentName, t.array, t.rowGaps, t);
  }
  toJson() {
    let t = y(f({}, super.toJson()), { environmentName: this.environmentName, array: this._rows.map((i) => i.map((r) => r.map((a) => a.toJson()))), rowGaps: this.rowGaps, columns: this.colFormat, colSeparationType: this.colSeparationType, minColumns: this.minColumns, minRows: this.minRows, maxRows: this.maxRows });
    return this.arraystretch !== void 0 && (t.arraystretch = this.arraystretch), this.arraycolsep !== void 0 && (t.arraycolsep = this.arraycolsep), this.leftDelim && (t.leftDelim = this.leftDelim), this.rightDelim && (t.rightDelim = this.rightDelim), this.isRoot && (t.isRoot = !0), t.minColumns = this.minColumns, t.minRows = this.minRows, t.maxRows = this.maxRows, this.mathstyleName && (t.mathstyleName = this.mathstyleName), this.classes.length > 0 && (t.classes = this.classes), t;
  }
  branch(t) {
    var i;
    if (Dt(t)) return (i = this._rows[t[0]][t[1]]) != null ? i : void 0;
  }
  createBranch(t) {
    var i;
    return Dt(t) ? (this.isDirty = !0, (i = this.branch(t)) != null ? i : []) : [];
  }
  get rowCount() {
    return this._rows.length;
  }
  get colCount() {
    return this._rows[0].length;
  }
  get maxColumns() {
    return this.colFormat.filter((t) => !!t.align).length;
  }
  removeBranch(t) {
    if (wi(t)) return super.removeBranch(t);
    let [i, ...r] = this.branch(t);
    return i.type, this._rows[t[0]][t[1]] = void 0, r.forEach((a) => {
      a.parent = void 0, a.parentBranch = void 0;
    }), this.isDirty = !0, r;
  }
  get hasChildren() {
    return this.children.length > 0;
  }
  get children() {
    let t = [];
    for (let i of this._rows) for (let r of i) if (r) for (let a of r) t.push(...a.children), t.push(a);
    return [...t, ...super.children];
  }
  render(t) {
    var i, r, a, n, o, l;
    let s = new W({ parent: t, mathstyle: this.mathstyleName }, this.style), u = s.getRegisterAsEm("arrayrulewidth"), c = s.getRegisterAsEm("arraycolsep"), d = s.getRegisterAsEm("doublerulesep"), h = (r = (i = this.arraystretch) != null ? i : s.getRegisterAsNumber("arraystretch")) != null ? r : 1, p = typeof this.arraycolsep == "number" ? this.arraycolsep : c;
    this.colSeparationType === "small" && (p = 0.2778 * (new W({ parent: t, mathstyle: "scriptstyle" }).scalingFactor / t.scalingFactor));
    let m = h * Om, b = 0.7 * m, v = 0.3 * m, g = 0, w = [], A = 0, L = this._rows.length;
    for (let V = 0; V < L; ++V) {
      let ee = this._rows[V];
      A = Math.max(A, ee.length);
      let le = new W({ parent: s, mathstyle: this.mathstyleName }, this.style), me = b / le.scalingFactor, ft = v / le.scalingFactor, ae = { cells: [], height: 0, depth: 0, pos: 0 };
      for (let si of ee) {
        let Tt = this.isMultiline && si && Uf(si) ? Xf(si, le, { height: b / le.scalingFactor, depth: v / le.scalingFactor }) : (a = M.createBox(le, si, { type: "ignore" })) != null ? a : new B(null, { type: "ignore" });
        ft = Math.max(ft, Tt.depth), me = Math.max(me, Tt.height), ae.cells.push(Tt);
      }
      let fe = (n = ih(this.rowGaps[V])) != null ? n : 0;
      fe > 0 && (fe += v, ft = Math.max(ft, fe), fe = 0), V < L - 1 && !_h(this.environmentName) && this.environmentName !== "cases" && this.environmentName !== "array" && (ft += s.getRegisterAsEm("jot")), ae.height = me, ae.depth = ft, g += me, ae.pos = g, g += ft + fe, w.push(ae);
    }
    let k = this.environmentName === "array" && !this.isMultiline ? w[0].height : g / 2 + it, _ = [];
    for (let V = 0; V < A; V++) {
      let ee = [];
      for (let le of w) {
        let me = le.cells[V];
        me && (me.depth = le.depth, me.height = le.height, ee.push({ box: me, shift: le.pos - k }));
      }
      ee.length > 0 && _.push(new pe({ individualShift: ee }));
    }
    let C = [], D = !1, F = !1, j = 0, x = !this.leftDelim, { colFormat: $ } = this;
    for (let V of $) {
      if ("align" in V && j >= _.length) break;
      if ("align" in V) D ? C.push(gn(2 * p)) : (F || x) && C.push(gn(p)), C.push(new B(_[j], { classes: "col-align-" + V.align })), j++, D = !0, F = !1, x = !1;
      else if ("gap" in V) {
        if (typeof V.gap == "number") C.push(gn(V.gap));
        else {
          let ee = Zf(t, w, k, V.gap);
          ee && C.push(ee);
        }
        D = !1, F = !1, x = !1;
      } else if ("separator" in V) {
        let ee = new B(null, { classes: "ML__vertical-separator" });
        ee.height = g, ee.setStyle("height", g, "em"), ee.setStyle("border-right", `${u}em ${V.separator} currentColor`), ee.setStyle("vertical-align", -(g - k), "em");
        let le = 0;
        F ? le = d - u : D && (le = p - u), ee.left = le, C.push(ee), D = !1, F = !0, x = !1;
      }
    }
    D && !this.rightDelim && C.push(gn(p));
    let U = new B(C, { classes: ["ML__mtable", ...this.classes].join(" ") });
    if (this.environmentName === "array" && !this.isMultiline && (U.height = w[0].height, U.depth = g - w[0].height), (!this.leftDelim || this.leftDelim === ".") && (!this.rightDelim || this.rightDelim === ".")) return this.caret && (U.caret = this.caret), this.bind(t, U);
    let K = U.height, R = U.depth, H = this.bind(t, new B([this.bind(t, da("open", (o = this.leftDelim) != null ? o : ".", K, R, s, { isSelected: this.isSelected })), U, this.bind(t, da("close", (l = this.rightDelim) != null ? l : ".", K, R, s, { isSelected: this.isSelected }))], { type: "ord" }));
    return H ? (H.setStyle("display", "inline-block"), this.caret && (H.caret = this.caret), this.bind(t, this.attachSupsub(t, { base: H }))) : null;
  }
  _serialize(t) {
    var i;
    let r = [];
    if (this.environmentName === "lines" && this._rows.length > 1 ? r.push("\\displaylines{") : this.environmentName !== "lines" && r.push(`\\begin{${this.environmentName}}`), this.environmentName === "array") {
      if (r.push("{"), this.colFormat !== void 0) for (let a of this.colFormat) "align" in a && typeof a.align == "string" ? r.push(a.align) : "separator" in a && a.separator === "solid" ? r.push("|") : "separator" in a && a.separator === "dashed" && r.push(":");
      r.push("}");
    }
    for (let a = 0; a < this._rows.length; a++) {
      for (let n = 0; n < this._rows[a].length; n++) n > 0 && r.push(" & "), r.push(M.serialize(this._rows[a][n], t));
      if (a < this._rows.length - 1) {
        let n = this.rowGaps[a];
        n != null && n.dimension ? r.push(`\\\\[${n.dimension} ${(i = n.unit) != null ? i : "pt"}] `) : r.push("\\\\ ");
      }
    }
    return this.environmentName === "lines" && this._rows.length > 1 ? r.push("}") : this.environmentName !== "lines" && r.push(`\\end{${this.environmentName}}`), N(r);
  }
  forEachCell(t) {
    for (let i = 0; i < this.rowCount; i++) for (let r = 0; r < this.colCount; r++) t(this._rows[i][r], i, r);
  }
  getCell(t, i) {
    var r;
    return (r = this._rows[t]) == null ? void 0 : r[i];
  }
  setCell(t, i, r) {
    this.type === "array" && Array.isArray(this._rows) && this._rows[t][i];
    for (let n of this._rows[t][i]) n.parent = void 0, n.parentBranch = void 0;
    let a = [new M({ type: "first", mode: this.mode }), ...r.filter((n) => n.type !== "first")];
    this._rows[t][i] = a, bi(this), this.isDirty = !0;
  }
  addRowBefore(t) {
    this.type === "array" && Array.isArray(this._rows), this._rows.splice(t, 0, Array.from({ length: this.colCount }, () => fn(this, !this.isMultiline))), bi(this), this.isDirty = !0;
  }
  addRowAfter(t) {
    this.type === "array" && Array.isArray(this._rows), this._rows.splice(t + 1, 0, Array.from({ length: this.colCount }, () => fn(this, !this.isMultiline))), bi(this), this.isDirty = !0;
  }
  removeRow(t) {
    this.type === "array" && Array.isArray(this._rows) && this.rowCount > t;
    let i = this._rows.splice(t, 1);
    for (let r of i) for (let a of r) if (a) for (let n of a) n.parent = void 0, n.parentBranch = void 0;
    bi(this), this.isDirty = !0;
  }
  addColumnBefore(t) {
    this.type === "array" && Array.isArray(this._rows);
    for (let i of this._rows) i.splice(t, 0, fn(this));
    bi(this), this.isDirty = !0;
  }
  addColumnAfter(t) {
    this.type === "array" && Array.isArray(this._rows);
    for (let i of this._rows) i.splice(t + 1, 0, fn(this));
    bi(this), this.isDirty = !0;
  }
  addColumn() {
    this.addColumnAfter(this.colCount - 1);
  }
  removeColumn(t) {
    this.type === "array" && Array.isArray(this._rows) && this.colCount > t;
    for (let i of this._rows) {
      let r = i.splice(t, 1);
      for (let a of r) if (a) for (let n of a) n.parent = void 0, n.parentBranch = void 0;
    }
    bi(this), this.isDirty = !0;
  }
  get cells() {
    let t = [];
    for (let i of this._rows) for (let r of i) r && t.push(r.filter((a) => a.type !== "first"));
    return t;
  }
  get rows() {
    return this._rows;
  }
};
function fn(e, t = !1) {
  let i = new M({ type: "first", mode: e.mode });
  i.parent = e;
  let r = [i];
  if (t) {
    let a = new Ve();
    a.parent = e, r.push(a);
  }
  return r;
}
function bi(e) {
  for (let t = 0; t < e.rowCount; t++) for (let i = 0; i < e.colCount; i++) {
    let r = e.getCell(t, i);
    if (r) for (let a of r) a && (a.parent = e, a.parentBranch = [t, i]);
  }
}
function gn(e) {
  let t = new B(null, { classes: "ML__arraycolsep" });
  return t.width = e, t;
}
function Zf(e, t, i, r) {
  if (!r) return null;
  let a = [];
  for (let n of t) {
    let o = M.createBox(e, r, { type: "ignore" });
    o && (o.depth = n.depth, o.height = n.height, a.push({ box: o, shift: n.pos - i }));
  }
  return new pe({ individualShift: a }).wrap(e);
}
var ai = class kh extends M {
  constructor(t) {
    super({ mode: t.mode, command: t.command, style: t.style, body: t.body, type: "box" }), this.framecolor = t.framecolor, this.backgroundcolor = t.backgroundcolor, this.padding = t.padding, this.offset = t.offset, this.border = t.border;
  }
  static fromJson(t) {
    return new kh(t);
  }
  toJson() {
    return y(f({}, super.toJson()), { framecolor: this.framecolor, backgroundcolor: this.backgroundcolor, padding: this.padding, offset: this.offset, border: this.border });
  }
  render(t) {
    var i, r, a, n;
    let o = M.createBox(t, this.body, { type: "lift" });
    if (!o) return null;
    let l = t.toEm((i = this.offset) != null ? i : { dimension: 0 });
    o.depth += l, o.setStyle("display", "inline-block"), o.setStyle("position", "relative"), o.setStyle("height", Math.floor(100 * o.height + o.depth) / 100, "em"), o.setStyle("vertical-align", -Math.floor(100 * o.height) / 100, "em");
    let s = new W({ parent: t }, this.style), u = s.toEm((r = this.padding) != null ? r : { register: "fboxsep" }), c = new B(null, { classes: "ML__box" });
    c.height = o.height + u, c.depth = o.depth + u, c.setStyle("box-sizing", "border-box"), c.setStyle("position", "absolute"), c.setStyle("top", -u + 0.3, "em"), c.setStyle("left", 0), c.setStyle("height", c.height + c.depth, "em"), c.setStyle("width", "100%"), this.backgroundcolor && c.setStyle("background-color", (a = s.toBackgroundColor(this.backgroundcolor)) != null ? a : "transparent"), this.framecolor && c.setStyle("border", `${s.getRegisterAsEm("fboxrule", 2)}em solid ${(n = s.toColor(this.framecolor)) != null ? n : "black"}`);
    let d = eh(this.border);
    d && c.setStyle("border", d);
    let h = new B([c, o], { type: "lift" });
    return h.setStyle("display", "inline-block"), h.setStyle("position", "relative"), h.setStyle("line-height", 0), h.height = o.height + u + (l > 0 ? l : 0), h.depth = o.depth + u + (l < 0 ? -l : 0), h.setStyle("padding-left", u, "em"), h.setStyle("padding-right", u, "em"), h.setStyle("height", Math.floor(100 * (o.height + o.depth + 2 * u + Math.abs(l))) / 100, "em"), h.setStyle("margin-top", -u, "em"), h.setStyle("top", Math.floor(100 * (o.depth - o.height + 2 * u - l)) / 100, "em"), h.setStyle("vertical-align", Math.floor(100 * (o.depth + 2 * u)) / 100, "em"), this.caret && (h.caret = this.caret), this.attachSupsub(t, { base: h });
  }
  _serialize(t) {
    return t.skipStyles ? N([this.bodyToLatex(t), this.supsubToLatex(t)]) : super._serialize(t);
  }
}, Mh = class Sh extends M {
  constructor(t, i) {
    var r;
    super({ type: "composition", mode: (r = i == null ? void 0 : i.mode) != null ? r : "math", value: t });
  }
  static fromJson(t) {
    return new Sh(t.value, t);
  }
  toJson() {
    return super.toJson();
  }
  render(t) {
    let i = new B(this.value, { classes: "ML__composition", type: "composition" });
    return this.bind(t, i), this.caret && (i.caret = this.caret), i;
  }
  _serialize(t) {
    return "";
  }
}, Mi = class Ch extends M {
  constructor(t) {
    super({ type: "error", value: t, command: t, mode: "math" }), this.verbatimLatex = t;
  }
  static fromJson(t) {
    return new Ch(t.command);
  }
  toJson() {
    return super.toJson();
  }
  render(t) {
    let i = this.createBox(t, { classes: "ML__error" });
    return this.caret && (i.caret = this.caret), i;
  }
}, Lh = class Dh extends M {
  constructor(t, i) {
    super({ type: "group", mode: i }), this.body = t, this.boxType = t.length > 1 ? "ord" : "ignore", this.skipBoundary = !0, this.displayContainsHighlight = !1, (t == null ? void 0 : t.length) === 1 && t[0].command === "," && (this.captureSelection = !0);
  }
  static fromJson(t) {
    return new Dh(t.body, t.mode);
  }
  render(t) {
    let i = M.createBox(t, this.body, { type: this.boxType });
    return i ? (this.caret && (i.caret = this.caret), this.bind(t, i)) : null;
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    return i != null && i.serialize ? i.serialize(this, t) : `{${this.bodyToLatex(t)}}`;
  }
}, se = class Eh extends M {
  constructor(t, i, r) {
    super({ type: "leftright", style: r.style, displayContainsHighlight: !0 }), this.variant = t, this.body = i, this.leftDelim = r.leftDelim, this.rightDelim = r.rightDelim;
  }
  static fromJson(t) {
    var i;
    return new Eh((i = t.variant) != null ? i : "", t.body, t);
  }
  toJson() {
    let t = super.toJson();
    return this.variant && (t.variant = this.variant), this.leftDelim && (t.leftDelim = this.leftDelim), this.rightDelim && (t.rightDelim = this.rightDelim), t;
  }
  _serialize(t) {
    var i, r;
    let a = this.matchingRightDelim();
    return this.variant === "left...right" ? N(["\\left", (i = this.leftDelim) != null ? i : ".", this.bodyToLatex(t), "\\right", a]) : this.variant === "mleft...mright" ? N(["\\mleft", (r = this.leftDelim) != null ? r : ".", this.bodyToLatex(t), "\\mright", a]) : N([!this.leftDelim || this.leftDelim === "." ? "" : this.leftDelim, this.bodyToLatex(t), a]);
  }
  matchingRightDelim() {
    var t, i;
    if (this.rightDelim && this.rightDelim !== "?") return this.rightDelim;
    let r = (t = this.leftDelim) != null ? t : ".";
    return (i = vo[r]) != null ? i : r;
  }
  render(t) {
    var i, r;
    let a = new W({ parent: t }, this.style);
    this.body;
    let n = new W({ parent: t, mathstyle: "textstyle" }, this.style), o = (i = M.createBox(a, this.body, { type: "inner" })) != null ? i : new B(null, { type: "inner" }), l = o.height / n.scalingFactor, s = o.depth / n.scalingFactor, u = [];
    if (this.leftDelim && u.push(this.bind(n, da("open", this.leftDelim, l, s, n, { isSelected: this.isSelected, classes: "ML__open" + (this.containsCaret ? " ML__contains-caret" : ""), mode: this.mode, style: this.style }))), o && (Ah(o.children, this, a, l, s), u.push(o)), this.rightDelim) {
      let p = this.containsCaret ? " ML__contains-caret" : "", m = this.rightDelim;
      m === "?" && (a.smartFence ? (m = this.matchingRightDelim(), p += " ML__smart-fence__close") : m = "."), u.push(this.bind(n, da("close", m, l, s, n, { isSelected: this.isSelected, classes: p + " ML__close", mode: this.mode, style: this.style })));
    }
    let c = this.variant === "mleft...mright", d = this.leftSibling;
    d && (!c && d.isFunction && (c = !0), !c && d.type === "subsup" && (r = d.leftSibling) != null && r.isFunction && (c = !0));
    let h = new B(u, { type: c ? "close" : "inner", classes: "ML__left-right" });
    return h.setStyle("margin-top", `${-o.depth}em`), h.setStyle("height", `${o.height + o.depth}em`), this.caret && (h.caret = this.caret), this.bind(a, h.wrap(a));
  }
};
function Ah(e, t, i, r, a) {
  if (e) for (let n = 0; n < e.length; n++) {
    let o = e[n];
    o.type === "middle" ? (e[n] = t.bind(i, da("inner", o.value, r, a, i, { isSelected: t.isSelected })), e[n].caret = o.caret, e[n].isSelected = o.isSelected, e[n].cssId = o.cssId, e[n].htmlData = o.htmlData, e[n].htmlStyle = o.htmlStyle, e[n].attributes = o.attributes, e[n].cssProperties = o.cssProperties) : o.children && Ah(o.children, t, i, r, a);
  }
}
var Bh = class Th extends M {
  constructor(t, i) {
    var r;
    super({ type: "macro", command: t, style: i.style }), this.body = i.body, i.captureSelection === void 0 ? i.args ? this.captureSelection = !1 : this.captureSelection = !0 : this.captureSelection = i.captureSelection, this.macroArgs = i.args, this.expand = (r = i.expand) != null ? r : !1;
  }
  static fromJson(t) {
    return new Th(t.command, t);
  }
  toJson() {
    let t = super.toJson();
    return this.expand && (t.expand = !0), this.captureSelection !== void 0 && (t.captureSelection = this.captureSelection), this.macroArgs && (t.args = this.macroArgs), t;
  }
  _serialize(t) {
    var i;
    return t.expandMacro && this.expand ? this.bodyToLatex(t) : this.command + ((i = this.macroArgs) != null ? i : "");
  }
  applyStyle(t, i) {
    let r = {};
    t.color && (r.color = t.color), t.backgroundColor && (r.backgroundColor = t.backgroundColor), super.applyStyle(r, i);
  }
  render(t) {
    let i = M.createBox(t, this.body, { type: "lift" });
    return i ? (this.caret && (i.caret = this.caret), this.bind(t, i)) : null;
  }
}, Yf = class Fh extends M {
  constructor() {
    super({ type: "macro-argument" });
  }
  static fromJson(t) {
    return new Fh();
  }
  toJson() {
    return super.toJson();
  }
  _serialize(t) {
    return "";
  }
  render(t) {
    return null;
  }
}, zh = class Kh extends M {
  constructor(t, i, r = !1, a, n) {
    var o;
    super({ type: "prompt", mode: (o = n == null ? void 0 : n.mode) != null ? o : "math", style: n == null ? void 0 : n.style, command: "\\placeholder" }), this.body = a, this.correctness = i, this.placeholderId = t, this.locked = r, this.captureSelection = this.locked;
  }
  static fromJson(t) {
    return new Kh(t.placeholderId, t.correctness, t.locked, t.body, t);
  }
  toJson() {
    let t = super.toJson();
    return this.placeholderId && (t.placeholderId = this.placeholderId), this.body || delete t.body, this.body && (t.body = this.body.filter((i) => i.type !== "first").map((i) => i.toJson())), this.correctness && (t.correctness = this.correctness), t.locked = this.locked, t;
  }
  render(t) {
    var i, r, a, n, o;
    let l = new W({ parent: t }), s = l.getRegisterAsEm("fboxsep"), u = s, c = s, d = M.createBox(t, this.body);
    if (!d) return null;
    let h = !this.body || this.body.length === 0 || this.body.every((F) => F.type === "first") ? new Ve({ mode: this.mode, style: this.style }).render(new W({ parent: t, isPhantom: !0 })) : null, p = (i = h == null ? void 0 : h.height) != null ? i : l.metrics.xHeight, m = (r = h == null ? void 0 : h.depth) != null ? r : p / 2, b = Math.max((a = d.height) != null ? a : 0, p), v = Math.max((n = d.depth) != null ? n : 0, m);
    d.setStyle("vertical-align", `calc(-${b}em + 2px)`), this.correctness === "correct" ? d.setStyle("color", "var(--correct-color, var(--ML__correct-color))") : this.correctness === "incorrect" && d.setStyle("color", "var(--incorrect-color, var(--ML__incorrect-color))");
    let g = b + v + 2 * c - 2 * u, w = new B(d, { type: "ord" });
    w.setStyle("display", "inline-block"), w.height = b, w.depth = v, w.setStyle("height", b + v, "em"), w.setStyle("vertical-align", -c, "em"), ((o = d.width) != null ? o : 0) < g && (w.width = g, w.setStyle("width", g, "em"));
    let A = "ML__prompt ";
    this.locked ? A += " ML__lockedPromptBox " : A += " ML__editablePromptBox ", this.correctness === "correct" ? A += " ML__correctPromptBox " : this.correctness === "incorrect" && (A += " ML__incorrectPromptBox "), this.containsCaret && (A += " ML__focusedPromptBox ");
    let L = new B(null, { classes: A, attributes: { part: "prompt" } });
    L.height = w.height + c, L.depth = w.depth + c, L.width = w.width + 2 * u, L.setStyle("position", "absolute"), L.setStyle("height", w.height + w.depth + 2 * c, "em"), u === 0 && L.setStyle("width", "100%"), u !== 0 && (L.setStyle("width", `calc(100% + ${2 * u}em)`), L.setStyle("top", s, "em"), L.setStyle("left", -u, "em"));
    let k = "";
    this.correctness === "incorrect" && (k += '<line x1="3%"  y1="97%" x2="97%" y2="3%" stroke-width="0.5" stroke="var(--incorrect-color, var(--ML__incorrect-color))" stroke-linecap="round" />'), k && (L.svgOverlay = k);
    let _ = new B([L, w], { classes: "ML__prompt-atom" });
    w.setStyle("line-height", 1), _.setStyle("position", "relative"), _.setStyle("display", "inline-block"), _.setStyle("line-height", 0), _.height = b + c + 0.2, _.depth = v + c, _.left = u, _.right = u, _.setStyle("height", b + 2 * c, "em"), _.setStyle("top", v - b - c / 2, "em"), _.setStyle("vertical-align", w.depth, "em"), _.setStyle("margin-left", 0.5, "em"), _.setStyle("margin-right", 0.5, "em"), this.caret && (_.caret = this.caret);
    let C = this.attachSupsub(t, { base: _ }), D = this.bind(l, C);
    return D && this.id && (L.atomID = this.id, w.atomID = this.id, _.atomID = this.id), D;
  }
  _serialize(t) {
    var i;
    let r = (i = this.bodyToLatex(t)) != null ? i : "";
    if (t.skipPlaceholders) return r;
    let a = "\\placeholder";
    return this.placeholderId && (a += `[${this.placeholderId}]`), this.correctness === "correct" ? a += "[correct]" : this.correctness === "incorrect" && (a += "[incorrect]"), this.locked && (a += "[locked]"), Q(a, r);
  }
}, _o = class $h extends M {
  constructor(t) {
    super({ type: "subsup", style: t == null ? void 0 : t.style }), this.subsupPlacement = "auto";
  }
  get children() {
    if (!this._children) {
      let t = [], i = this.branch("subscript");
      if (i) for (let a of i) t.push(...a.children), t.push(a);
      let r = this.branch("superscript");
      if (r) for (let a of r) t.push(...a.children), t.push(a);
      this._children = t;
    }
    return this._children;
  }
  static fromJson(t) {
    let i = new $h(t);
    for (let r of _r) t[r] && i.setChildren(t[r], r);
    return i;
  }
  render(t) {
    var i;
    let r = new W({ parent: t, isPhantom: !0 }), a = this.leftSibling, n = (i = a.render(r)) != null ? i : new B(null), o = new B(null);
    return o.height = n.height, o.depth = n.depth, this.attachSupsub(t, { base: o, isCharacterBox: a.isCharacterBox(), type: "ignore" });
  }
  _serialize(t) {
    return this.supsubToLatex(t);
  }
};
function tr(e) {
  return e ? !/^(<$$>|<$>|<space>|<{>|<}>|#[0-9\?]|\\.+)$/.test(e) : !1;
}
var Oh = class {
  constructor(e, t, i) {
    this.errors = [], this.index = 0, this.endCount = 0;
    var r, a, n, o;
    i != null || (i = {}), this.tokens = e, this.context = t instanceof W && !(i != null && i.parseMode) && !i.mathstyle ? t : new W({ from: t, mathstyle: i.mathstyle }, i.style), this.args = (r = i.args) != null ? r : void 0, this.smartFence = this.context.smartFence, this.parsingContext = { parent: void 0, mathlist: [], style: (a = i.style) != null ? a : {}, parseMode: (n = i.parseMode) != null ? n : "math", mathstyle: (o = i.mathstyle) != null ? o : "displaystyle", tabular: !1 };
  }
  beginContext(e) {
    var t, i, r, a, n, o;
    if (e != null && e.root) {
      this.parsingContext = { parent: this.parsingContext.parent, mathlist: [], style: {}, parseMode: (t = e == null ? void 0 : e.mode) != null ? t : "math", mathstyle: (i = e == null ? void 0 : e.mathstyle) != null ? i : "displaystyle", tabular: (r = e == null ? void 0 : e.tabular) != null ? r : !1 };
      return;
    }
    let l = this.parsingContext, s = { parent: l, mathlist: [], style: f({}, l.style), parseMode: (a = e == null ? void 0 : e.mode) != null ? a : l.parseMode, mathstyle: (n = e == null ? void 0 : e.mathstyle) != null ? n : l.mathstyle, tabular: (o = e == null ? void 0 : e.tabular) != null ? o : !1 };
    this.parsingContext = s;
  }
  endContext() {
    this.parsingContext = this.parsingContext.parent;
  }
  onError(e) {
    this.errors.push(f({ before: fi(this.tokens.slice(this.index, this.index + 10)), after: fi(this.tokens.slice(Math.max(0, this.index - 10), this.index)) }, e));
  }
  get mathlist() {
    return this.parsingContext.mathlist;
  }
  set mathlist(e) {
    this.parsingContext.mathlist = e;
  }
  get parseMode() {
    return this.parsingContext.parseMode;
  }
  set parseMode(e) {
    this.parsingContext.parseMode = e;
  }
  get tabularMode() {
    return this.parsingContext.tabular;
  }
  get style() {
    let e = this.parsingContext;
    for (; e; ) {
      if (e.style) return f({}, e.style);
      e = e.parent;
    }
    return {};
  }
  set style(e) {
    this.parsingContext.style = e;
  }
  end() {
    return this.endCount++, this.index >= this.tokens.length || this.endCount > 1e3;
  }
  next() {
    this.index += 1;
  }
  get() {
    return this.endCount = 0, this.index < this.tokens.length ? this.tokens[this.index++] : "";
  }
  peek() {
    return this.tokens[this.index];
  }
  expandUnicode() {
    if (!this.peek() || this.parseMode !== "math") return;
    let e = Lm(this.peek());
    e && this.tokens.splice(this.index, 1, ...ua(e));
  }
  match(e) {
    return this.tokens[this.index] === e ? (this.index++, !0) : !1;
  }
  lastSubsupAtom() {
    let e;
    return this.mathlist.length > 0 && (e = this.mathlist[this.mathlist.length - 1], e.type === "subsup" || e.subsupPlacement !== void 0) || (e = new _o({ style: this.style }), this.mathlist.push(e)), e;
  }
  hasPattern(e) {
    return e.test(this.tokens[this.index]);
  }
  hasInfixCommand() {
    var e;
    let { index: t } = this;
    if (t < this.tokens.length && this.tokens[t].startsWith("\\")) {
      let i = ve(this.tokens[t], this.parseMode);
      return !i || i.definitionType === "symbol" || i.ifMode && !i.ifMode.includes(this.parseMode) ? !1 : (e = i.infix) != null ? e : !1;
    }
    return !1;
  }
  matchColumnSeparator() {
    return !this.tabularMode || this.peek() !== "&" ? !1 : (this.index++, !0);
  }
  matchRowSeparator() {
    if (!this.tabularMode) return !1;
    let e = this.peek();
    return e !== "\\\\" && e !== "\\cr" && e !== "\\tabularnewline" ? !1 : (this.index++, !0);
  }
  placeholder() {
    var e;
    let t = (e = this.args) == null ? void 0 : e.call(this, "?");
    return t ? Ae(t, { parseMode: this.parseMode, mathstyle: "textstyle" }) : [new Ve({ mode: this.parseMode, style: this.style })];
  }
  skipWhitespace() {
    for (; this.match("<space>"); ) ;
  }
  skipUntilToken(e) {
    let t = this.tokens[this.index];
    for (; t && t !== e; ) t = this.tokens[++this.index];
    t === e && this.index++;
  }
  skipFiller() {
    for (; this.match("\\relax") || this.match("<space>"); ) ;
  }
  matchKeyword(e) {
    let t = this.index, i = this.end(), r = "";
    for (; !i; ) {
      let n = this.get();
      tr(n) ? (r += n, i = this.end() || r.length >= e.length) : i = !0;
    }
    let a = e.toUpperCase() === r.toUpperCase();
    return a || (this.index = t), a;
  }
  scanString() {
    let e = "";
    for (; !this.end(); ) {
      let t = this.peek();
      if (t === "]") return e;
      if (t === "<space>") e += " ";
      else if (t.startsWith("\\")) this.onError({ code: "unexpected-command-in-string" }), e += t.substring(1);
      else if (tr(t)) e += t;
      else return e;
      this.next();
    }
    return e;
  }
  scanBalancedString() {
    let e = "", t = this.end(), i = 1;
    for (; !t; ) {
      let r = this.get();
      r === "<space>" ? e += " " : r === "<{>" ? (e += "{", i += 1) : r === "<}>" ? (i -= 1, i > 0 ? e += "}" : this.index -= 1) : r === "<$>" ? e += "$" : r === "<$$>" ? e += "$$" : e += r, t = i === 0 || this.end();
    }
    return e;
  }
  scanLiteralGroup() {
    var e;
    if (!this.match("<{>")) return "";
    let t = "", i = 1;
    for (; i > 0 && !this.end(); ) {
      let r = this.get();
      r === "<}>" ? (i -= 1, i > 0 && (t += "}")) : r === "<{>" ? (i += 1, t += "{") : (/\\[a-zA-Z]+$/.test(t) && /^[a-zA-Z]/.test(r) && (t += " "), t += (e = { "<space>": " ", "<$$>": "$$", "<$>": "$" }[r]) != null ? e : r);
    }
    return t;
  }
  scanNumber(e = !0) {
    var t, i;
    let r = !1, a = this.peek();
    for (; a === "<space>" || a === "+" || a === "-"; ) this.get(), a === "-" && (r = !r), a = this.peek();
    e = !!e;
    let n = 10, o = /\d/;
    if (this.match("'")) n = 8, o = /[0-7]/, e = !0;
    else if (this.match('"')) n = 16, o = /[\dA-F]/, e = !0;
    else if (this.match("x")) n = 16, o = /[\dA-Fa-f]/, e = !0;
    else if (this.match("`")) return a = this.get(), a ? a.length === 2 && a.startsWith("\\") ? { number: (r ? -1 : 1) * ((t = a.codePointAt(1)) != null ? t : 0), base: "alpha" } : { number: (r ? -1 : 1) * ((i = a.codePointAt(0)) != null ? i : 0), base: "alpha" } : null;
    let l = "";
    for (; this.hasPattern(o); ) l += this.get();
    if (!e && (this.match(".") || this.match(","))) for (l += "."; this.hasPattern(o); ) l += this.get();
    let s = e ? Number.parseInt(l, n) : Number.parseFloat(l);
    return Number.isNaN(s) ? null : { number: r ? -s : s, base: n === 16 ? "hexadecimal" : n === 8 ? "octal" : "decimal" };
  }
  scanRegister() {
    var e;
    let t = this.index, i = this.scanNumber(!1);
    if (this.skipWhitespace(), this.match("\\relax")) return i;
    let r = !1;
    if (i === null) for (; ; ) {
      let n = this.peek();
      if (n === "-") r = !r;
      else if (n !== "+") break;
      this.next(), this.skipWhitespace();
    }
    if (this.match("\\global")) {
      this.skipWhitespace();
      let n = this.get();
      return n.startsWith("\\") ? i ? { register: n, global: !0, factor: (r ? -1 : 1) * i.number } : r ? { register: n, global: !0, factor: -1 } : { register: n, global: !0 } : (this.index = t, null);
    }
    let a = this.get();
    return a != null && a.startsWith("\\") ? (a = a.substring(1), this.context.registers[a] ? !r || i !== null ? { register: a, factor: (r ? -1 : 1) * ((e = i == null ? void 0 : i.number) != null ? e : 1) } : { register: a } : (this.index = t, null)) : (this.index = t, null);
  }
  scanValue() {
    let e = this.scanRegister();
    if (e) return e;
    let t = this.index, i = this.scanGlueOrDimen();
    if (i && ("unit" in i || "glue" in i && "unit" in i.glue)) return i;
    this.index = t;
    let r = this.scanNumber();
    if (r) return r;
    if (this.end() || !tr(this.peek())) return null;
    let a = this.scanString();
    return a.length > 0 ? { string: a } : null;
  }
  scanDimen() {
    let e = this.scanNumber(!1);
    if (e === null) return null;
    let t = e.number;
    this.skipWhitespace(), this.matchKeyword("true"), this.skipWhitespace();
    let i;
    return this.matchKeyword("pt") ? i = "pt" : this.matchKeyword("mm") ? i = "mm" : this.matchKeyword("cm") ? i = "cm" : this.matchKeyword("ex") ? i = "ex" : this.matchKeyword("px") ? i = "px" : this.matchKeyword("em") ? i = "em" : this.matchKeyword("bp") ? i = "bp" : this.matchKeyword("dd") ? i = "dd" : this.matchKeyword("pc") ? i = "pc" : this.matchKeyword("in") ? i = "in" : this.matchKeyword("mu") && (i = "mu"), i ? { dimension: t, unit: i } : { dimension: t };
  }
  scanGlueOrDimen() {
    let e = this.scanDimen();
    if (e === null) return null;
    if (this.skipWhitespace(), this.match("\\relax")) return e;
    let t = { glue: e };
    if (this.matchKeyword("plus")) {
      let i = this.scanDimen();
      if (i) t.grow = i;
      else return t;
    }
    if (this.skipWhitespace(), this.match("\\relax")) return t;
    if (this.skipWhitespace(), this.matchKeyword("minus")) {
      let i = this.scanDimen();
      if (i) t.shrink = i;
      else return t;
    }
    return !t.grow && !t.shrink ? e : t;
  }
  scanColspec() {
    this.skipWhitespace();
    let e = [];
    for (; !this.end() && !(this.peek() === "<}>" || this.peek() === "]"); ) {
      let t = this.get();
      t === "c" || t === "r" || t === "l" ? e.push({ align: t }) : t === "|" ? e.push({ separator: "solid" }) : t === ":" ? e.push({ separator: "dashed" }) : t === "@" && (this.match("<{>") && (this.beginContext({ mode: "math" }), e.push({ gap: this.scan((i) => i === "<}>") }), this.endContext()), this.match("<}>") || this.onError({ code: "unbalanced-braces" }));
    }
    return e;
  }
  scanModeSet() {
    let e;
    if (this.match("\\(") && (e = "textstyle"), !e && this.match("\\[") && (e = "displaystyle"), !e) return null;
    this.beginContext({ mode: "math", mathstyle: e });
    let t = this.scan((i) => i === (e === "displaystyle" ? "\\]" : "\\)"));
    return this.match(e === "displaystyle" ? "\\]" : "\\)") || this.onError({ code: "unbalanced-mode-shift" }), this.endContext(), t;
  }
  scanModeShift() {
    let e = "";
    if (this.match("<$>") && (e = "<$>"), !e && this.match("<$$>") && (e = "<$$>"), !e) return null;
    this.beginContext({ mode: "math", mathstyle: e === "<$>" ? "textstyle" : "displaystyle" });
    let t = this.scan((i) => i === e);
    return this.match(e) || this.onError({ code: "unbalanced-mode-shift" }), this.endContext(), t;
  }
  scanEnvironment() {
    if (!this.match("\\begin")) return null;
    let e = this.scanArgument("string");
    if (!e) return null;
    let t = Fm(e);
    if (!t) return this.onError({ code: "unknown-environment", arg: e }), null;
    let i = [];
    if (t.params) for (let l of t.params) if (l.isOptional) i.push(this.scanOptionalArgument(l.type));
    else {
      let s = this.scanArgument(l.type);
      s || this.onError({ code: "missing-argument", arg: e }), i.push(s);
    }
    this.beginContext({ tabular: t.tabular, root: t.rootOnly });
    let r = [], a = [], n = [], o = !1;
    do
      if (this.end() && (this.onError({ code: "unbalanced-environment", arg: e }), o = !0), !o && this.match("\\end") && (this.scanArgument("string") !== e && this.onError({ code: "unbalanced-environment", arg: e }), o = !0), !o) if (this.matchColumnSeparator()) n.push(this.mathlist), this.mathlist = [];
      else if (this.matchRowSeparator()) {
        n.push(this.mathlist), this.mathlist = [];
        let l = null;
        this.skipWhitespace(), this.match("[") && (l = this.scanDimen(), this.skipWhitespace(), this.match("]")), a.push(l ?? { dimension: 0 }), r.push(n), n = [];
      } else this.mathlist.push(...this.scan((l) => ["<}>", "&", "\\end", "\\cr", "\\\\", "\\tabularnewline"].includes(l)));
    while (!o);
    return n.push(this.mathlist), n.length > 0 && r.push(n), this.endContext(), t.rootOnly && (this.index = this.tokens.length), t.createAtom(e, r, a, i, this.context.maxMatrixCols);
  }
  scanExpression() {
    let e = this.mathlist;
    if (this.mathlist = [], this.parseExpression()) {
      let t = this.mathlist;
      return this.mathlist = e, t;
    }
    return this.mathlist = e, null;
  }
  scan(e) {
    this.beginContext(), e || (e = (o) => o === "<}>");
    let t = "", i = null, r = [], a = null;
    for (; !this.end() && !e(this.peek()); ) this.hasInfixCommand() && !t ? (t = this.get(), i = ve(t, "math"), i && (r = this.scanArguments(i)[1]), a = this.mathlist, this.mathlist = []) : this.parseExpression();
    let n;
    return t ? (r.unshift(this.mathlist), a && r.unshift(a), n = [i.createAtom({ command: t, args: r, style: this.style, mode: this.parseMode })]) : n = this.mathlist, this.endContext(), n;
  }
  scanGroup() {
    let e = this.index;
    if (!this.match("<{>")) return null;
    let t = this.scan((r) => r === "<}>");
    if (this.match("<}>") || this.onError({ code: "unbalanced-braces" }), t.length === 1 && t[0].type === "placeholder") return t[0];
    let i = new Lh(t, this.parseMode);
    return i.verbatimLatex = fi(this.tokens.slice(e, this.index)), i;
  }
  scanSmartFence() {
    if (this.skipWhitespace(), !this.match("(")) return null;
    this.beginContext();
    let e = 1;
    for (; !this.end() && e !== 0; ) this.match("(") && (e += 1), this.match(")") && (e -= 1), e !== 0 && this.parseExpression();
    let t = new se("", this.mathlist, { leftDelim: "(", rightDelim: e === 0 ? ")" : "?" });
    return this.endContext(), t;
  }
  scanDelim() {
    this.skipWhitespace();
    let e = this.peek();
    if (!e) return this.onError({ code: "unexpected-end-of-string" }), null;
    if (!tr(e) && !e.startsWith("\\")) return null;
    this.next();
    let t = ve(e, "math");
    return t ? t.definitionType === "function" && t.ifMode && !t.ifMode.includes(this.parseMode) ? (this.onError({ code: "unexpected-delimiter", arg: e }), null) : t.definitionType === "symbol" && (t.type === "mopen" || t.type === "mclose") || /^(\.|\?|\||<|>|\\vert|\\Vert|\\\||\\surd|\\uparrow|\\downarrow|\\Uparrow|\\Downarrow|\\updownarrow|\\Updownarrow|\\mid|\\mvert|\\mVert)$/.test(e) ? e : (this.onError({ code: "unexpected-delimiter", arg: e }), null) : (this.onError({ code: "unknown-command", arg: e }), null);
  }
  scanLeftRight() {
    var e;
    if (this.match("\\right")) return this.onError({ code: "unbalanced-braces" }), new Mi("\\right");
    if (this.match("\\mright")) return this.onError({ code: "unbalanced-braces" }), new Mi("\\mright");
    let t = "\\right";
    if (!this.match("\\left")) {
      if (!this.match("\\mleft")) return null;
      t = "\\mright";
    }
    let i = this.scanDelim();
    if (!i) return this.onError({ code: "unexpected-delimiter" }), new Mi(t === "\\right" ? "\\left" : "\\mleft");
    for (this.beginContext(); !this.end() && !this.match(t); ) this.parseExpression();
    let r = this.mathlist;
    this.endContext();
    let a = (e = this.scanDelim()) != null ? e : ".";
    return new se(t === "\\right" ? "left...right" : "mleft...mright", r, { leftDelim: i, rightDelim: a, style: this.style });
  }
  parseSupSub() {
    if (this.parseMode !== "math") return !1;
    let e = this.peek();
    if (e !== "^" && e !== "_" && e !== "'") return !1;
    let t = this.lastSubsupAtom();
    for (; e === "^" || e === "_" || e === "'"; ) this.match("'") ? this.match("'") ? t.addChild(new M({ type: "mord", command: "\\doubleprime", mode: "math", value: "′′" }), "superscript") : t.addChild(new M({ type: "mord", command: "\\prime", mode: "math", value: "′" }), "superscript") : (this.match("^") || this.match("_")) && t.addChildren(T(this.scanArgument("expression")), e === "_" ? "subscript" : "superscript"), e = this.peek();
    return !0;
  }
  parseLimits() {
    if (this.parseMode !== "math") return !1;
    let e = this.match("\\limits"), t = !e && this.match("\\nolimits"), i = !t && !e && this.match("\\displaylimits");
    if (!e && !t && !i) return !1;
    let r = this.mathlist.length > 0 ? this.mathlist[this.mathlist.length - 1] : null;
    return r === null ? !1 : (r.explicitSubsupPlacement = !0, e && (r.subsupPlacement = "over-under"), t && (r.subsupPlacement = "adjacent"), i && (r.subsupPlacement = "auto"), !0);
  }
  scanArguments(e) {
    if (!(e != null && e.params)) return [void 0, []];
    let t, i = [], r = e.infix ? 2 : 0;
    for (; r < e.params.length; ) {
      let a = e.params[r];
      a.type === "rest" ? i.push(this.scan((n) => ["<}>", "&", "\\end", "\\cr", "\\\\", "\\tabularnewline", "\\right"].includes(n))) : a.isOptional ? i.push(this.scanOptionalArgument(a.type)) : a.type.endsWith("*") ? t = a.type.slice(0, -1) : i.push(this.scanArgument(a.type)), r += 1;
    }
    return [t, i];
  }
  scanSymbolOrLiteral() {
    let e = this.peek();
    if (!e) return null;
    this.next();
    let t;
    if (tr(e)) {
      let i = qe.createAtom(this.parseMode, e, f({}, this.style));
      return i ? [i] : null;
    }
    if (t = this.scanMacro(e), t) return [t];
    if (e.startsWith("\\")) {
      let i = ve(e, this.parseMode);
      if (!i) return this.onError({ code: "unknown-command", arg: e }), [new Mi(e)];
      if (i.definitionType === "symbol") {
        let r = f({}, this.style);
        i.variant && (r.variant = i.variant), t = new M({ type: i.type, command: e, style: r, value: String.fromCodePoint(i.codepoint), mode: this.parseMode, verbatimLatex: e });
      } else {
        if (i.applyMode || i.applyStyle || i.infix) return this.onError({ code: "invalid-command", arg: e }), [new Mi(e)];
        i.createAtom && (t = i.createAtom({ command: e, args: [], style: this.style, mode: this.parseMode }));
      }
    }
    return t ? [t] : null;
  }
  scanArgument(e) {
    var t, i;
    this.skipFiller();
    let r = this.parseMode;
    if (e === "auto" && (e = r), !this.match("<{>")) {
      if (e === "string") return this.scanString();
      if (e === "value") return this.scanValue();
      if (e === "delim") return (t = this.scanDelim()) != null ? t : ".";
      if (e === "expression") return this.scanExpression();
      if (e === "math") {
        e !== r && this.beginContext({ mode: "math" });
        let n = this.scanSymbolOrLiteral();
        return e !== r && this.endContext(), n;
      }
      if (e === "text") {
        e !== r && this.beginContext({ mode: "text" });
        let n = this.scanSymbolOrLiteral();
        return e !== r && this.endContext(), n;
      }
      return e === "balanced-string" ? null : e === "rest" ? this.scan((n) => ["<}>", "&", "\\end", "\\cr", "\\\\", "\\tabularnewline", "\\right"].includes(n)) : null;
    }
    if (e === "text") {
      this.beginContext({ mode: "text" });
      do
        this.mathlist.push(...this.scan());
      while (!this.match("<}>") && !this.end());
      let n = this.mathlist;
      return this.endContext(), { group: n };
    }
    if (e === "math") {
      this.beginContext({ mode: "math" });
      do
        this.mathlist.push(...this.scan());
      while (!this.match("<}>") && !this.end());
      let n = this.mathlist;
      return this.endContext(), { group: n };
    }
    if (e === "rest") {
      let n = this.scan();
      return this.match("<}>") || this.onError({ code: "unbalanced-braces" }), { group: n };
    }
    let a = null;
    if (e === "expression") {
      this.beginContext({ mode: "math" });
      do
        this.mathlist.push(...this.scan());
      while (!this.match("<}>") && !this.end());
      let n = this.mathlist;
      return this.endContext(), { group: n };
    }
    return e === "string" ? a = this.scanString() : e === "balanced-string" ? a = this.scanBalancedString() : e === "colspec" ? a = this.scanColspec() : e === "value" ? a = this.scanValue() : e === "delim" && (a = this.peek() === "<}>" ? "." : (i = this.scanDelim()) != null ? i : "."), this.skipUntilToken("<}>"), a;
  }
  scanOptionalArgument(e) {
    if (e = e === "auto" ? this.parseMode : e, this.skipFiller(), !this.match("[")) return null;
    let t = null;
    for (; !this.end() && !this.match("]"); ) if (e === "string") t = this.scanString();
    else if (e === "value") t = this.scanValue();
    else if (e === "colspec") t = this.scanColspec();
    else if (e === "bbox") {
      let i = {}, r = this.scanString().toLowerCase().trim().split(/,(?![^(]*\)(?:(?:[^(]*\)){2})*[^"]*$)/);
      for (let a of r) {
        let n = a.match(/^\s*([\d.]+)\s*([a-z]{2})/);
        if (n) i.padding = { dimension: Number.parseFloat(n[1]), unit: n[2] };
        else {
          let o = a.match(/^\s*border\s*:\s*(.*)/);
          o ? i.border = o[1] : i.backgroundcolor = { string: a };
        }
      }
      t = i;
    } else e === "math" && (this.beginContext({ mode: "math" }), t = this.mathlist.concat(this.scan((i) => i === "]")), this.endContext());
    return t;
  }
  scanSymbolOrCommand(e) {
    var t, i, r;
    if (e === "\\placeholder") {
      let l = this.scanOptionalArgument("string"), s = this.scanOptionalArgument("math"), u = M.serialize(s, { defaultMode: "math" }), c = [], d;
      !d && u === "correct" ? d = "correct" : !d && u === "incorrect" ? d = "incorrect" : u !== "" && (c = s);
      let h = this.scanOptionalArgument("string") === "locked", p = this.scanArgument("auto"), m;
      return p && Array.isArray(p) && p.length > 0 ? m = p : p && typeof p == "object" && "group" in p ? m = p.group : m = c, l ? [new zh(l, d, h, m ?? c, { mode: this.parseMode, style: this.style })] : [new Ve({ mode: this.parseMode, style: this.style })];
    }
    if (e === "\\renewcommand" || e === "\\newcommand" || e === "\\providecommand" || e === "\\def") {
      let l = this.index, s = this.scanLiteralGroup() || this.next();
      if (!s) return null;
      if (this.context.registers[s.substring(1)]) {
        let u = this.scanArgument("string");
        u !== null && (this.context.registers[s.substring(1)] = u);
        let c = N([e, fi(this.tokens.slice(l, this.index))]);
        return [new M({ type: "text", value: "", verbatimLatex: c })];
      }
    }
    let a = this.scanMacro(e);
    if (a) return [a];
    let n = ve(e, this.parseMode);
    if (!n) return this.parseMode === "text" ? (/[a-zA-Z]/.test((t = this.peek()) != null ? t : "") && (e += " "), [...e].map((l) => new M({ type: "text", value: l, mode: "text", style: this.style }))) : (this.onError({ code: "unknown-command", arg: e }), [new Mi(e)]);
    let o = this.index;
    if (n.definitionType === "symbol") {
      let l = f({}, this.style);
      n.variant && (l.variant = n.variant), a = new M({ type: n.type, command: e, style: l, value: String.fromCodePoint(n.codepoint), mode: this.parseMode });
    } else {
      if (n.ifMode && !n.ifMode.includes(this.parseMode)) return [];
      let l = this.parseMode;
      n.applyMode && (this.parseMode = n.applyMode);
      let s, u = [];
      if (n.parse ? u = n.parse(this) : [s, u] = this.scanArguments(n), this.parseMode = l, n.applyMode && !n.applyStyle && !n.createAtom) return T(u[0]);
      if (n.infix) return this.onError({ code: "too-many-infix-commands", arg: e }), null;
      if (typeof n.createAtom == "function") a = n.createAtom({ command: e, args: u, style: this.style, mode: this.parseMode }), s && (a.body = T(this.scanArgument(s)));
      else if (typeof n.applyStyle == "function") {
        let c = n.applyStyle(this.style, e, u, this.context), d = this.parseMode;
        if (n.applyMode && (this.parseMode = n.applyMode), s) {
          let h = this.style;
          this.style = c;
          let p = this.scanArgument(s);
          return this.style = h, this.parseMode = d, T(p);
        }
        this.style = c;
      } else a = new M({ type: "mord", command: (i = n.command) != null ? i : e, style: f({}, this.style), value: e, mode: (r = n.applyMode) != null ? r : this.parseMode });
    }
    if (!a) return null;
    if (a instanceof M && a.verbatimLatex === void 0 && !/^\\(llap|rlap|class|cssId|htmlData)$/.test(e)) {
      let l = N([e, fi(this.tokens.slice(o, this.index))]);
      l && (a.verbatimLatex = l);
    }
    if (a.verbatimLatex === null && (a.verbatimLatex = void 0), a.isFunction && this.smartFence) {
      let l = this.scanSmartFence();
      if (l) return [a, l];
    }
    return [a];
  }
  scanSymbolCommandOrLiteral() {
    this.expandUnicode();
    let e = this.get();
    if (!e) return null;
    if (tr(e)) {
      let t = qe.createAtom(this.parseMode, e, f({}, this.style));
      if (!t) return null;
      if (t.isFunction && this.smartFence) {
        let i = this.scanSmartFence();
        if (i) return [t, i];
      }
      return [t];
    }
    return e.startsWith("\\") ? this.scanSymbolOrCommand(e) : e === "<space>" ? this.parseMode === "text" ? [new Sr(" ", " ", this.style)] : null : (e === "<}>" ? this.onError({ latex: "", code: "unbalanced-braces" }) : this.onError({ latex: "", code: "unexpected-token", arg: e }), null);
  }
  scanMacro(e) {
    var t;
    let i = this.context.getMacro(e);
    if (!i) return null;
    let r = this.index, a = i.args, n = { "?": (t = this.args) == null ? void 0 : t.call(this, "?") };
    for (let o = 1; o <= a; o++) {
      let l = this.scanLiteralGroup();
      if (!l) {
        let s = this.index;
        this.scanExpression(), l = fi(this.tokens.slice(s, this.index));
      }
      n[o] = l;
    }
    return new Bh(e, { expand: i.expand, captureSelection: i.captureSelection, args: r === this.index ? null : fi(this.tokens.slice(r, this.index)), style: this.parsingContext.style, body: Ae(i.def, { context: this.context, parseMode: this.parseMode, args: (o) => n[o], mathstyle: this.parsingContext.mathstyle, style: this.parsingContext.style }) });
  }
  parseExpression() {
    var e, t, i, r;
    let a = (r = (i = (t = (e = this.scanEnvironment()) != null ? e : this.scanModeShift()) != null ? t : this.scanModeSet()) != null ? i : this.scanGroup()) != null ? r : this.scanLeftRight();
    if (a === null) {
      if (this.parseSupSub() || this.parseLimits()) return !0;
      a = this.scanSymbolCommandOrLiteral();
    }
    return a ? (xe(a) ? this.mathlist.push(...a) : this.mathlist.push(a), !0) : !1;
  }
};
function Ae(e, t) {
  var i, r, a, n;
  let o = (i = t == null ? void 0 : t.args) != null ? i : void 0, l = new Oh(ua(e, o), t == null ? void 0 : t.context, { args: o, mathstyle: (r = t == null ? void 0 : t.mathstyle) != null ? r : "displaystyle", parseMode: (a = t == null ? void 0 : t.parseMode) != null ? a : "math", style: (n = t == null ? void 0 : t.style) != null ? n : {} }), s = [];
  for (; !l.end(); ) s.push(...l.scan(() => !1));
  return s;
}
function Ph(e, t) {
  var i;
  let r = new Oh(ua(e, null), t == null ? void 0 : t.context, { mathstyle: "displaystyle", parseMode: (i = t == null ? void 0 : t.parseMode) != null ? i : "math" });
  for (; !r.end(); ) r.scan();
  return r.errors;
}
var Ih = class Nh extends M {
  constructor(t, i) {
    super({ type: "chem" }, { command: t, mode: "math" });
    let r = ne.go(E.go(i, t === "\\pu" ? "pu" : "ce"), !1);
    this.body = Ae(r), this._verbatimLatex = t + "{" + i + "}", this.arg = i, this.captureSelection = !0;
  }
  static fromJson(t) {
    return new Nh(t.command, t.arg);
  }
  set verbatimLatex(t) {
  }
  get verbatimLatex() {
    return this._verbatimLatex;
  }
  toJson() {
    return y(f({}, super.toJson()), { arg: this.arg });
  }
  render(t) {
    let i = M.createBox(t, this.body, { type: "inner" });
    return this.caret && (i.caret = this.caret), this.bind(t, i);
  }
  _serialize(t) {
    return this.verbatimLatex, this.verbatimLatex;
  }
};
S(["ce", "pu"], "{chemformula:balanced-string}", { createAtom: (e) => {
  var t;
  return new Ih(e.command, (t = e.args[0]) != null ? t : "");
} });
var E = { go: function(e, t) {
  if (!e) return [];
  t === void 0 && (t = "ce");
  var i = "0", r = {};
  r.parenthesisLevel = 0, e = e.replace(/\n/g, " "), e = e.replace(/[\u2212\u2013\u2014\u2010]/g, "-"), e = e.replace(/[\u2026]/g, "...");
  for (var a, n = 10, o = []; ; ) {
    a !== e ? (n = 10, a = e) : n--;
    var l = E.stateMachines[t], s = l.transitions[i] || l.transitions["*"];
    e: for (var u = 0; u < s.length; u++) {
      var c = E.patterns.match_(s[u].pattern, e);
      if (c) {
        for (var d = s[u].task, h = 0; h < d.action_.length; h++) {
          var p;
          if (l.actions[d.action_[h].type_]) p = l.actions[d.action_[h].type_](r, c.match_, d.action_[h].option);
          else if (E.actions[d.action_[h].type_]) p = E.actions[d.action_[h].type_](r, c.match_, d.action_[h].option);
          else throw ["MhchemBugA", "mhchem bug A. Please report. (" + d.action_[h].type_ + ")"];
          E.concatArray(o, p);
        }
        if (i = d.nextState || i, e.length > 0) {
          if (d.revisit || (e = c.remainder), !d.toContinue) break e;
        } else return o;
      }
    }
    if (n <= 0) throw ["MhchemBugU", "mhchem bug U. Please report."];
  }
}, concatArray: function(e, t) {
  if (t) if (Object.prototype.toString.call(t) === "[object Array]") for (var i = 0; i < t.length; i++) e.push(t[i]);
  else e.push(t);
}, patterns: { patterns: { empty: /^$/, else: /^./, else2: /^./, space: /^\s/, "space A": /^\s(?=[A-Z\\$])/, space$: /^\s$/, "a-z": /^[a-z]/, x: /^x/, x$: /^x$/, i$: /^i$/, letters: /^(?:[a-zA-Z\u03B1-\u03C9\u0391-\u03A9?@]|(?:\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))))+/, "\\greek": /^\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))/, "one lowercase latin letter $": /^(?:([a-z])(?:$|[^a-zA-Z]))$/, "$one lowercase latin letter$ $": /^\$(?:([a-z])(?:$|[^a-zA-Z]))\$$/, "one lowercase greek letter $": /^(?:\$?[\u03B1-\u03C9]\$?|\$?\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega)\s*\$?)(?:\s+|\{\}|(?![a-zA-Z]))$/, digits: /^[0-9]+/, "-9.,9": /^[+\-]?(?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))/, "-9.,9 no missing 0": /^[+\-]?[0-9]+(?:[.,][0-9]+)?/, "(-)(9.,9)(e)(99)": function(e) {
  var t = e.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))?(\((?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))\))?(?:(?:([eE])|\s*(\*|x|\\times|\u00D7)\s*10\^)([+\-]?[0-9]+|\{[+\-]?[0-9]+\}))?/);
  return t && t[0] ? { match_: t.slice(1), remainder: e.substr(t[0].length) } : null;
}, "(-)(9)^(-9)": function(e) {
  var t = e.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+)?)\^([+\-]?[0-9]+|\{[+\-]?[0-9]+\})/);
  return t && t[0] ? { match_: t.slice(1), remainder: e.substr(t[0].length) } : null;
}, "state of aggregation $": function(e) {
  var t = E.patterns.findObserveGroups(e, "", /^\([a-z]{1,3}(?=[\),])/, ")", "");
  if (t && t.remainder.match(/^($|[\s,;\)\]\}])/)) return t;
  var i = e.match(/^(?:\((?:\\ca\s?)?\$[amothc]\$\))/);
  return i ? { match_: i[0], remainder: e.substr(i[0].length) } : null;
}, "_{(state of aggregation)}$": /^_\{(\([a-z]{1,3}\))\}/, "{[(": /^(?:\\\{|\[|\()/, ")]}": /^(?:\)|\]|\\\})/, ", ": /^[,;]\s*/, ",": /^[,;]/, ".": /^[.]/, ". ": /^([.\u22C5\u00B7\u2022])\s*/, "...": /^\.\.\.(?=$|[^.])/, "* ": /^([*])\s*/, "^{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "^{", "", "", "}");
}, "^($...$)": function(e) {
  return E.patterns.findObserveGroups(e, "^", "$", "$", "");
}, "^a": /^\^([0-9]+|[^\\_])/, "^\\x{}{}": function(e) {
  return E.patterns.findObserveGroups(e, "^", /^\\[a-zA-Z]+\{/, "}", "", "", "{", "}", "", !0);
}, "^\\x{}": function(e) {
  return E.patterns.findObserveGroups(e, "^", /^\\[a-zA-Z]+\{/, "}", "");
}, "^\\x": /^\^(\\[a-zA-Z]+)\s*/, "^(-1)": /^\^(-?\d+)/, "'": /^'/, "_{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "_{", "", "", "}");
}, "_($...$)": function(e) {
  return E.patterns.findObserveGroups(e, "_", "$", "$", "");
}, _9: /^_([+\-]?[0-9]+|[^\\])/, "_\\x{}{}": function(e) {
  return E.patterns.findObserveGroups(e, "_", /^\\[a-zA-Z]+\{/, "}", "", "", "{", "}", "", !0);
}, "_\\x{}": function(e) {
  return E.patterns.findObserveGroups(e, "_", /^\\[a-zA-Z]+\{/, "}", "");
}, "_\\x": /^_(\\[a-zA-Z]+)\s*/, "^_": /^(?:\^(?=_)|\_(?=\^)|[\^_]$)/, "{}": /^\{\}/, "{...}": function(e) {
  return E.patterns.findObserveGroups(e, "", "{", "}", "");
}, "{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "{", "", "", "}");
}, "$...$": function(e) {
  return E.patterns.findObserveGroups(e, "", "$", "$", "");
}, "${(...)}$": function(e) {
  return E.patterns.findObserveGroups(e, "${", "", "", "}$");
}, "$(...)$": function(e) {
  return E.patterns.findObserveGroups(e, "$", "", "", "$");
}, "=<>": /^[=<>]/, "#": /^[#\u2261]/, "+": /^\+/, "-$": /^-(?=[\s_},;\]/]|$|\([a-z]+\))/, "-9": /^-(?=[0-9])/, "- orbital overlap": /^-(?=(?:[spd]|sp)(?:$|[\s,;\)\]\}]))/, "-": /^-/, "pm-operator": /^(?:\\pm|\$\\pm\$|\+-|\+\/-)/, operator: /^(?:\+|(?:[\-=<>]|<<|>>|\\approx|\$\\approx\$)(?=\s|$|-?[0-9]))/, arrowUpDown: /^(?:v|\(v\)|\^|\(\^\))(?=$|[\s,;\)\]\}])/, "\\bond{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "\\bond{", "", "", "}");
}, "->": /^(?:<->|<-->|->|<-|<=>>|<<=>|<=>|[\u2192\u27F6\u21CC])/, CMT: /^[CMT](?=\[)/, "[(...)]": function(e) {
  return E.patterns.findObserveGroups(e, "[", "", "", "]");
}, "1st-level escape": /^(&|\\\\|\\hline)\s*/, "\\,": /^(?:\\[,\ ;:])/, "\\x{}{}": function(e) {
  return E.patterns.findObserveGroups(e, "", /^\\[a-zA-Z]+\{/, "}", "", "", "{", "}", "", !0);
}, "\\x{}": function(e) {
  return E.patterns.findObserveGroups(e, "", /^\\[a-zA-Z]+\{/, "}", "");
}, "\\ca": /^\\ca(?:\s+|(?![a-zA-Z]))/, "\\x": /^(?:\\[a-zA-Z]+\s*|\\[_&{}%])/, orbital: /^(?:[0-9]{1,2}[spdfgh]|[0-9]{0,2}sp)(?=$|[^a-zA-Z])/, others: /^[\/~|]/, "\\frac{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "\\frac{", "", "", "}", "{", "", "", "}");
}, "\\overset{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "\\overset{", "", "", "}", "{", "", "", "}");
}, "\\underset{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "\\underset{", "", "", "}", "{", "", "", "}");
}, "\\underbrace{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "\\underbrace{", "", "", "}_", "{", "", "", "}");
}, "\\color{(...)}0": function(e) {
  return E.patterns.findObserveGroups(e, "\\color{", "", "", "}");
}, "\\color{(...)}{(...)}1": function(e) {
  return E.patterns.findObserveGroups(e, "\\color{", "", "", "}", "{", "", "", "}");
}, "\\color(...){(...)}2": function(e) {
  return E.patterns.findObserveGroups(e, "\\color", "\\", "", /^(?=\{)/, "{", "", "", "}");
}, "\\ce{(...)}": function(e) {
  return E.patterns.findObserveGroups(e, "\\ce{", "", "", "}");
}, oxidation$: /^(?:[+-][IVX]+|\\pm\s*0|\$\\pm\$\s*0)$/, "d-oxidation$": /^(?:[+-]?\s?[IVX]+|\\pm\s*0|\$\\pm\$\s*0)$/, "roman numeral": /^[IVX]+/, "1/2$": /^[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+(?:\$[a-z]\$|[a-z])?$/, amount: function(e) {
  var t;
  if (t = e.match(/^(?:(?:(?:\([+\-]?[0-9]+\/[0-9]+\)|[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+|[+\-]?[0-9]+[.,][0-9]+|[+\-]?\.[0-9]+|[+\-]?[0-9]+)(?:[a-z](?=\s*[A-Z]))?)|[+\-]?[a-z](?=\s*[A-Z])|\+(?!\s))/), t) return { match_: t[0], remainder: e.substr(t[0].length) };
  var i = E.patterns.findObserveGroups(e, "", "$", "$", "");
  return i && (t = i.match_.match(/^\$(?:\(?[+\-]?(?:[0-9]*[a-z]?[+\-])?[0-9]*[a-z](?:[+\-][0-9]*[a-z]?)?\)?|\+|-)\$$/), t) ? { match_: t[0], remainder: e.substr(t[0].length) } : null;
}, amount2: function(e) {
  return this.amount(e);
}, "(KV letters),": /^(?:[A-Z][a-z]{0,2}|i)(?=,)/, formula$: function(e) {
  if (e.match(/^\([a-z]+\)$/)) return null;
  var t = e.match(/^(?:[a-z]|(?:[0-9\ \+\-\,\.\(\)]+[a-z])+[0-9\ \+\-\,\.\(\)]*|(?:[a-z][0-9\ \+\-\,\.\(\)]+)+[a-z]?)$/);
  return t ? { match_: t[0], remainder: e.substr(t[0].length) } : null;
}, uprightEntities: /^(?:pH|pOH|pC|pK|iPr|iBu)(?=$|[^a-zA-Z])/, "/": /^\s*(\/)\s*/, "//": /^\s*(\/\/)\s*/, "*": /^\s*[*.]\s*/ }, findObserveGroups: function(e, t, i, r, a, n, o, l, s, u) {
  var c = function(g, w) {
    if (typeof w == "string") return g.indexOf(w) !== 0 ? null : w;
    var A = g.match(w);
    return A ? A[0] : null;
  }, d = function(g, w, A) {
    for (var L = 0; w < g.length; ) {
      var k = g.charAt(w), _ = c(g.substr(w), A);
      if (_ !== null && L === 0) return { endMatchBegin: w, endMatchEnd: w + _.length };
      if (k === "{") L++;
      else if (k === "}") {
        if (L === 0) throw ["ExtraCloseMissingOpen", "Extra close brace or missing open brace"];
        L--;
      }
      w++;
    }
    return null;
  }, h = c(e, t);
  if (h === null || (e = e.substr(h.length), h = c(e, i), h === null)) return null;
  var p = d(e, h.length, r || a);
  if (p === null) return null;
  var m = e.substring(0, r ? p.endMatchEnd : p.endMatchBegin);
  if (n || o) {
    var b = this.findObserveGroups(e.substr(p.endMatchEnd), n, o, l, s);
    if (b === null) return null;
    var v = [m, b.match_];
    return { match_: u ? v.join("") : v, remainder: b.remainder };
  } else return { match_: m, remainder: e.substr(p.endMatchEnd) };
}, match_: function(e, t) {
  var i = E.patterns.patterns[e];
  if (i === void 0) throw ["MhchemBugP", "mhchem bug P. Please report. (" + e + ")"];
  if (typeof i == "function") return E.patterns.patterns[e](t);
  var r = t.match(i);
  if (r) {
    var a;
    return r[2] ? a = [r[1], r[2]] : r[1] ? a = r[1] : a = r[0], { match_: a, remainder: t.substr(r[0].length) };
  }
  return null;
} }, actions: { "a=": function(e, t) {
  e.a = (e.a || "") + t;
}, "b=": function(e, t) {
  e.b = (e.b || "") + t;
}, "p=": function(e, t) {
  e.p = (e.p || "") + t;
}, "o=": function(e, t) {
  e.o = (e.o || "") + t;
}, "q=": function(e, t) {
  e.q = (e.q || "") + t;
}, "d=": function(e, t) {
  e.d = (e.d || "") + t;
}, "rm=": function(e, t) {
  e.rm = (e.rm || "") + t;
}, "text=": function(e, t) {
  e.text_ = (e.text_ || "") + t;
}, insert: function(e, t, i) {
  return { type_: i };
}, "insert+p1": function(e, t, i) {
  return { type_: i, p1: t };
}, "insert+p1+p2": function(e, t, i) {
  return { type_: i, p1: t[0], p2: t[1] };
}, copy: function(e, t) {
  return t;
}, rm: function(e, t) {
  return { type_: "rm", p1: t || "" };
}, text: function(e, t) {
  return E.go(t, "text");
}, "{text}": function(e, t) {
  var i = ["{"];
  return E.concatArray(i, E.go(t, "text")), i.push("}"), i;
}, "tex-math": function(e, t) {
  return E.go(t, "tex-math");
}, "tex-math tight": function(e, t) {
  return E.go(t, "tex-math tight");
}, bond: function(e, t, i) {
  return { type_: "bond", kind_: i || t };
}, "color0-output": function(e, t) {
  return { type_: "color0", color: t[0] };
}, ce: function(e, t) {
  return E.go(t);
}, "1/2": function(e, t) {
  var i = [];
  t.match(/^[+\-]/) && (i.push(t.substr(0, 1)), t = t.substr(1));
  var r = t.match(/^([0-9]+|\$[a-z]\$|[a-z])\/([0-9]+)(\$[a-z]\$|[a-z])?$/);
  return r[1] = r[1].replace(/\$/g, ""), i.push({ type_: "frac", p1: r[1], p2: r[2] }), r[3] && (r[3] = r[3].replace(/\$/g, ""), i.push({ type_: "tex-math", p1: r[3] })), i;
}, "9,9": function(e, t) {
  return E.go(t, "9,9");
} }, createTransitions: function(e) {
  var t, i, r, a, n = {};
  for (t in e) for (i in e[t]) for (r = i.split("|"), e[t][i].stateArray = r, a = 0; a < r.length; a++) n[r[a]] = [];
  for (t in e) for (i in e[t]) for (r = e[t][i].stateArray || [], a = 0; a < r.length; a++) {
    var o = e[t][i];
    if (o.action_) {
      o.action_ = [].concat(o.action_);
      for (var l = 0; l < o.action_.length; l++) typeof o.action_[l] == "string" && (o.action_[l] = { type_: o.action_[l] });
    } else o.action_ = [];
    for (var s = t.split("|"), u = 0; u < s.length; u++) if (r[a] === "*") for (var c in n) n[c].push({ pattern: s[u], task: o });
    else n[r[a]].push({ pattern: s[u], task: o });
  }
  return n;
}, stateMachines: {} };
E.stateMachines = { ce: { transitions: E.createTransitions({ empty: { "*": { action_: "output" } }, else: { "0|1|2": { action_: "beginsWithBond=false", revisit: !0, toContinue: !0 } }, oxidation$: { 0: { action_: "oxidation-output" } }, CMT: { r: { action_: "rdt=", nextState: "rt" }, rd: { action_: "rqt=", nextState: "rdt" } }, arrowUpDown: { "0|1|2|as": { action_: ["sb=false", "output", "operator"], nextState: "1" } }, uprightEntities: { "0|1|2": { action_: ["o=", "output"], nextState: "1" } }, orbital: { "0|1|2|3": { action_: "o=", nextState: "o" } }, "->": { "0|1|2|3": { action_: "r=", nextState: "r" }, "a|as": { action_: ["output", "r="], nextState: "r" }, "*": { action_: ["output", "r="], nextState: "r" } }, "+": { o: { action_: "d= kv", nextState: "d" }, "d|D": { action_: "d=", nextState: "d" }, q: { action_: "d=", nextState: "qd" }, "qd|qD": { action_: "d=", nextState: "qd" }, dq: { action_: ["output", "d="], nextState: "d" }, 3: { action_: ["sb=false", "output", "operator"], nextState: "0" } }, amount: { "0|2": { action_: "a=", nextState: "a" } }, "pm-operator": { "0|1|2|a|as": { action_: ["sb=false", "output", { type_: "operator", option: "\\pm" }], nextState: "0" } }, operator: { "0|1|2|a|as": { action_: ["sb=false", "output", "operator"], nextState: "0" } }, "-$": { "o|q": { action_: ["charge or bond", "output"], nextState: "qd" }, d: { action_: "d=", nextState: "d" }, D: { action_: ["output", { type_: "bond", option: "-" }], nextState: "3" }, q: { action_: "d=", nextState: "qd" }, qd: { action_: "d=", nextState: "qd" }, "qD|dq": { action_: ["output", { type_: "bond", option: "-" }], nextState: "3" } }, "-9": { "3|o": { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "3" } }, "- orbital overlap": { o: { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "2" }, d: { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "2" } }, "-": { "0|1|2": { action_: [{ type_: "output", option: 1 }, "beginsWithBond=true", { type_: "bond", option: "-" }], nextState: "3" }, 3: { action_: { type_: "bond", option: "-" } }, a: { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "2" }, as: { action_: [{ type_: "output", option: 2 }, { type_: "bond", option: "-" }], nextState: "3" }, b: { action_: "b=" }, o: { action_: { type_: "- after o/d", option: !1 }, nextState: "2" }, q: { action_: { type_: "- after o/d", option: !1 }, nextState: "2" }, "d|qd|dq": { action_: { type_: "- after o/d", option: !0 }, nextState: "2" }, "D|qD|p": { action_: ["output", { type_: "bond", option: "-" }], nextState: "3" } }, amount2: { "1|3": { action_: "a=", nextState: "a" } }, letters: { "0|1|2|3|a|as|b|p|bp|o": { action_: "o=", nextState: "o" }, "q|dq": { action_: ["output", "o="], nextState: "o" }, "d|D|qd|qD": { action_: "o after d", nextState: "o" } }, digits: { o: { action_: "q=", nextState: "q" }, "d|D": { action_: "q=", nextState: "dq" }, q: { action_: ["output", "o="], nextState: "o" }, a: { action_: "o=", nextState: "o" } }, "space A": { "b|p|bp": {} }, space: { a: { nextState: "as" }, 0: { action_: "sb=false" }, "1|2": { action_: "sb=true" }, "r|rt|rd|rdt|rdq": { action_: "output", nextState: "0" }, "*": { action_: ["output", "sb=true"], nextState: "1" } }, "1st-level escape": { "1|2": { action_: ["output", { type_: "insert+p1", option: "1st-level escape" }] }, "*": { action_: ["output", { type_: "insert+p1", option: "1st-level escape" }], nextState: "0" } }, "[(...)]": { "r|rt": { action_: "rd=", nextState: "rd" }, "rd|rdt": { action_: "rq=", nextState: "rdq" } }, "...": { "o|d|D|dq|qd|qD": { action_: ["output", { type_: "bond", option: "..." }], nextState: "3" }, "*": { action_: [{ type_: "output", option: 1 }, { type_: "insert", option: "ellipsis" }], nextState: "1" } }, ". |* ": { "*": { action_: ["output", { type_: "insert", option: "addition compound" }], nextState: "1" } }, "state of aggregation $": { "*": { action_: ["output", "state of aggregation"], nextState: "1" } }, "{[(": { "a|as|o": { action_: ["o=", "output", "parenthesisLevel++"], nextState: "2" }, "0|1|2|3": { action_: ["o=", "output", "parenthesisLevel++"], nextState: "2" }, "*": { action_: ["output", "o=", "output", "parenthesisLevel++"], nextState: "2" } }, ")]}": { "0|1|2|3|b|p|bp|o": { action_: ["o=", "parenthesisLevel--"], nextState: "o" }, "a|as|d|D|q|qd|qD|dq": { action_: ["output", "o=", "parenthesisLevel--"], nextState: "o" } }, ", ": { "*": { action_: ["output", "comma"], nextState: "0" } }, "^_": { "*": {} }, "^{(...)}|^($...$)": { "0|1|2|as": { action_: "b=", nextState: "b" }, p: { action_: "b=", nextState: "bp" }, "3|o": { action_: "d= kv", nextState: "D" }, q: { action_: "d=", nextState: "qD" }, "d|D|qd|qD|dq": { action_: ["output", "d="], nextState: "D" } }, "^a|^\\x{}{}|^\\x{}|^\\x|'": { "0|1|2|as": { action_: "b=", nextState: "b" }, p: { action_: "b=", nextState: "bp" }, "3|o": { action_: "d= kv", nextState: "d" }, q: { action_: "d=", nextState: "qd" }, "d|qd|D|qD": { action_: "d=" }, dq: { action_: ["output", "d="], nextState: "d" } }, "_{(state of aggregation)}$": { "d|D|q|qd|qD|dq": { action_: ["output", "q="], nextState: "q" } }, "_{(...)}|_($...$)|_9|_\\x{}{}|_\\x{}|_\\x": { "0|1|2|as": { action_: "p=", nextState: "p" }, b: { action_: "p=", nextState: "bp" }, "3|o": { action_: "q=", nextState: "q" }, "d|D": { action_: "q=", nextState: "dq" }, "q|qd|qD|dq": { action_: ["output", "q="], nextState: "q" } }, "=<>": { "0|1|2|3|a|as|o|q|d|D|qd|qD|dq": { action_: [{ type_: "output", option: 2 }, "bond"], nextState: "3" } }, "#": { "0|1|2|3|a|as|o": { action_: [{ type_: "output", option: 2 }, { type_: "bond", option: "#" }], nextState: "3" } }, "{}": { "*": { action_: { type_: "output", option: 1 }, nextState: "1" } }, "{...}": { "0|1|2|3|a|as|b|p|bp": { action_: "o=", nextState: "o" }, "o|d|D|q|qd|qD|dq": { action_: ["output", "o="], nextState: "o" } }, "$...$": { a: { action_: "a=" }, "0|1|2|3|as|b|p|bp|o": { action_: "o=", nextState: "o" }, "as|o": { action_: "o=" }, "q|d|D|qd|qD|dq": { action_: ["output", "o="], nextState: "o" } }, "\\bond{(...)}": { "*": { action_: [{ type_: "output", option: 2 }, "bond"], nextState: "3" } }, "\\frac{(...)}": { "*": { action_: [{ type_: "output", option: 1 }, "frac-output"], nextState: "3" } }, "\\overset{(...)}": { "*": { action_: [{ type_: "output", option: 2 }, "overset-output"], nextState: "3" } }, "\\underset{(...)}": { "*": { action_: [{ type_: "output", option: 2 }, "underset-output"], nextState: "3" } }, "\\underbrace{(...)}": { "*": { action_: [{ type_: "output", option: 2 }, "underbrace-output"], nextState: "3" } }, "\\color{(...)}{(...)}1|\\color(...){(...)}2": { "*": { action_: [{ type_: "output", option: 2 }, "color-output"], nextState: "3" } }, "\\color{(...)}0": { "*": { action_: [{ type_: "output", option: 2 }, "color0-output"] } }, "\\ce{(...)}": { "*": { action_: [{ type_: "output", option: 2 }, "ce"], nextState: "3" } }, "\\,": { "*": { action_: [{ type_: "output", option: 1 }, "copy"], nextState: "1" } }, "\\x{}{}|\\x{}|\\x": { "0|1|2|3|a|as|b|p|bp|o|c0": { action_: ["o=", "output"], nextState: "3" }, "*": { action_: ["output", "o=", "output"], nextState: "3" } }, others: { "*": { action_: [{ type_: "output", option: 1 }, "copy"], nextState: "3" } }, else2: { a: { action_: "a to o", nextState: "o", revisit: !0 }, as: { action_: ["output", "sb=true"], nextState: "1", revisit: !0 }, "r|rt|rd|rdt|rdq": { action_: ["output"], nextState: "0", revisit: !0 }, "*": { action_: ["output", "copy"], nextState: "3" } } }), actions: { "o after d": function(e, t) {
  var i;
  if ((e.d || "").match(/^[0-9]+$/)) {
    var r = e.d;
    e.d = void 0, i = this.output(e), e.b = r;
  } else i = this.output(e);
  return E.actions["o="](e, t), i;
}, "d= kv": function(e, t) {
  e.d = t, e.dType = "kv";
}, "charge or bond": function(e, t) {
  if (e.beginsWithBond) {
    var i = [];
    return E.concatArray(i, this.output(e)), E.concatArray(i, E.actions.bond(e, t, "-")), i;
  } else e.d = t;
}, "- after o/d": function(e, t, i) {
  var r = E.patterns.match_("orbital", e.o || ""), a = E.patterns.match_("one lowercase greek letter $", e.o || ""), n = E.patterns.match_("one lowercase latin letter $", e.o || ""), o = E.patterns.match_("$one lowercase latin letter$ $", e.o || ""), l = t === "-" && (r && r.remainder === "" || a || n || o);
  l && !e.a && !e.b && !e.p && !e.d && !e.q && !r && n && (e.o = "$" + e.o + "$");
  var s = [];
  return l ? (E.concatArray(s, this.output(e)), s.push({ type_: "hyphen" })) : (r = E.patterns.match_("digits", e.d || ""), i && r && r.remainder === "" ? (E.concatArray(s, E.actions["d="](e, t)), E.concatArray(s, this.output(e))) : (E.concatArray(s, this.output(e)), E.concatArray(s, E.actions.bond(e, t, "-")))), s;
}, "a to o": function(e) {
  e.o = e.a, e.a = void 0;
}, "sb=true": function(e) {
  e.sb = !0;
}, "sb=false": function(e) {
  e.sb = !1;
}, "beginsWithBond=true": function(e) {
  e.beginsWithBond = !0;
}, "beginsWithBond=false": function(e) {
  e.beginsWithBond = !1;
}, "parenthesisLevel++": function(e) {
  e.parenthesisLevel++;
}, "parenthesisLevel--": function(e) {
  e.parenthesisLevel--;
}, "state of aggregation": function(e, t) {
  return { type_: "state of aggregation", p1: E.go(t, "o") };
}, comma: function(e, t) {
  var i = t.replace(/\s*$/, ""), r = i !== t;
  return r && e.parenthesisLevel === 0 ? { type_: "comma enumeration L", p1: i } : { type_: "comma enumeration M", p1: i };
}, output: function(e, t, i) {
  var r;
  if (!e.r) r = [], !e.a && !e.b && !e.p && !e.o && !e.q && !e.d && !i || (e.sb && r.push({ type_: "entitySkip" }), !e.o && !e.q && !e.d && !e.b && !e.p && i !== 2 ? (e.o = e.a, e.a = void 0) : !e.o && !e.q && !e.d && (e.b || e.p) ? (e.o = e.a, e.d = e.b, e.q = e.p, e.a = e.b = e.p = void 0) : e.o && e.dType === "kv" && E.patterns.match_("d-oxidation$", e.d || "") ? e.dType = "oxidation" : e.o && e.dType === "kv" && !e.q && (e.dType = void 0), r.push({ type_: "chemfive", a: E.go(e.a, "a"), b: E.go(e.b, "bd"), p: E.go(e.p, "pq"), o: E.go(e.o, "o"), q: E.go(e.q, "pq"), d: E.go(e.d, e.dType === "oxidation" ? "oxidation" : "bd"), dType: e.dType }));
  else {
    var a;
    e.rdt === "M" ? a = E.go(e.rd, "tex-math") : e.rdt === "T" ? a = [{ type_: "text", p1: e.rd || "" }] : a = E.go(e.rd);
    var n;
    e.rqt === "M" ? n = E.go(e.rq, "tex-math") : e.rqt === "T" ? n = [{ type_: "text", p1: e.rq || "" }] : n = E.go(e.rq), r = { type_: "arrow", r: e.r, rd: a, rq: n };
  }
  for (var o in e) o !== "parenthesisLevel" && o !== "beginsWithBond" && delete e[o];
  return r;
}, "oxidation-output": function(e, t) {
  var i = ["{"];
  return E.concatArray(i, E.go(t, "oxidation")), i.push("}"), i;
}, "frac-output": function(e, t) {
  return { type_: "frac-ce", p1: E.go(t[0]), p2: E.go(t[1]) };
}, "overset-output": function(e, t) {
  return { type_: "overset", p1: E.go(t[0]), p2: E.go(t[1]) };
}, "underset-output": function(e, t) {
  return { type_: "underset", p1: E.go(t[0]), p2: E.go(t[1]) };
}, "underbrace-output": function(e, t) {
  return { type_: "underbrace", p1: E.go(t[0]), p2: E.go(t[1]) };
}, "color-output": function(e, t) {
  return { type_: "color", color1: t[0], color2: E.go(t[1]) };
}, "r=": function(e, t) {
  e.r = t;
}, "rdt=": function(e, t) {
  e.rdt = t;
}, "rd=": function(e, t) {
  e.rd = t;
}, "rqt=": function(e, t) {
  e.rqt = t;
}, "rq=": function(e, t) {
  e.rq = t;
}, operator: function(e, t, i) {
  return { type_: "operator", kind_: i || t };
} } }, a: { transitions: E.createTransitions({ empty: { "*": {} }, "1/2$": { 0: { action_: "1/2" } }, else: { 0: { nextState: "1", revisit: !0 } }, "$(...)$": { "*": { action_: "tex-math tight", nextState: "1" } }, ",": { "*": { action_: { type_: "insert", option: "commaDecimal" } } }, else2: { "*": { action_: "copy" } } }), actions: {} }, o: { transitions: E.createTransitions({ empty: { "*": {} }, "1/2$": { 0: { action_: "1/2" } }, else: { 0: { nextState: "1", revisit: !0 } }, letters: { "*": { action_: "rm" } }, "\\ca": { "*": { action_: { type_: "insert", option: "circa" } } }, "\\x{}{}|\\x{}|\\x": { "*": { action_: "copy" } }, "${(...)}$|$(...)$": { "*": { action_: "tex-math" } }, "{(...)}": { "*": { action_: "{text}" } }, else2: { "*": { action_: "copy" } } }), actions: {} }, text: { transitions: E.createTransitions({ empty: { "*": { action_: "output" } }, "{...}": { "*": { action_: "text=" } }, "${(...)}$|$(...)$": { "*": { action_: "tex-math" } }, "\\greek": { "*": { action_: ["output", "rm"] } }, "\\,|\\x{}{}|\\x{}|\\x": { "*": { action_: ["output", "copy"] } }, else: { "*": { action_: "text=" } } }), actions: { output: function(e) {
  if (e.text_) {
    var t = { type_: "text", p1: e.text_ };
    for (var i in e) delete e[i];
    return t;
  }
} } }, pq: { transitions: E.createTransitions({ empty: { "*": {} }, "state of aggregation $": { "*": { action_: "state of aggregation" } }, i$: { 0: { nextState: "!f", revisit: !0 } }, "(KV letters),": { 0: { action_: "rm", nextState: "0" } }, formula$: { 0: { nextState: "f", revisit: !0 } }, "1/2$": { 0: { action_: "1/2" } }, else: { 0: { nextState: "!f", revisit: !0 } }, "${(...)}$|$(...)$": { "*": { action_: "tex-math" } }, "{(...)}": { "*": { action_: "text" } }, "a-z": { f: { action_: "tex-math" } }, letters: { "*": { action_: "rm" } }, "-9.,9": { "*": { action_: "9,9" } }, ",": { "*": { action_: { type_: "insert+p1", option: "comma enumeration S" } } }, "\\color{(...)}{(...)}1|\\color(...){(...)}2": { "*": { action_: "color-output" } }, "\\color{(...)}0": { "*": { action_: "color0-output" } }, "\\ce{(...)}": { "*": { action_: "ce" } }, "\\,|\\x{}{}|\\x{}|\\x": { "*": { action_: "copy" } }, else2: { "*": { action_: "copy" } } }), actions: { "state of aggregation": function(e, t) {
  return { type_: "state of aggregation subscript", p1: E.go(t, "o") };
}, "color-output": function(e, t) {
  return { type_: "color", color1: t[0], color2: E.go(t[1], "pq") };
} } }, bd: { transitions: E.createTransitions({ empty: { "*": {} }, x$: { 0: { nextState: "!f", revisit: !0 } }, formula$: { 0: { nextState: "f", revisit: !0 } }, else: { 0: { nextState: "!f", revisit: !0 } }, "-9.,9 no missing 0": { "*": { action_: "9,9" } }, ".": { "*": { action_: { type_: "insert", option: "electron dot" } } }, "a-z": { f: { action_: "tex-math" } }, x: { "*": { action_: { type_: "insert", option: "KV x" } } }, letters: { "*": { action_: "rm" } }, "'": { "*": { action_: { type_: "insert", option: "prime" } } }, "${(...)}$|$(...)$": { "*": { action_: "tex-math" } }, "{(...)}": { "*": { action_: "text" } }, "\\color{(...)}{(...)}1|\\color(...){(...)}2": { "*": { action_: "color-output" } }, "\\color{(...)}0": { "*": { action_: "color0-output" } }, "\\ce{(...)}": { "*": { action_: "ce" } }, "\\,|\\x{}{}|\\x{}|\\x": { "*": { action_: "copy" } }, else2: { "*": { action_: "copy" } } }), actions: { "color-output": function(e, t) {
  return { type_: "color", color1: t[0], color2: E.go(t[1], "bd") };
} } }, oxidation: { transitions: E.createTransitions({ empty: { "*": {} }, "roman numeral": { "*": { action_: "roman-numeral" } }, "${(...)}$|$(...)$": { "*": { action_: "tex-math" } }, else: { "*": { action_: "copy" } } }), actions: { "roman-numeral": function(e, t) {
  return { type_: "roman numeral", p1: t || "" };
} } }, "tex-math": { transitions: E.createTransitions({ empty: { "*": { action_: "output" } }, "\\ce{(...)}": { "*": { action_: ["output", "ce"] } }, "{...}|\\,|\\x{}{}|\\x{}|\\x": { "*": { action_: "o=" } }, else: { "*": { action_: "o=" } } }), actions: { output: function(e) {
  if (e.o) {
    var t = { type_: "tex-math", p1: e.o };
    for (var i in e) delete e[i];
    return t;
  }
} } }, "tex-math tight": { transitions: E.createTransitions({ empty: { "*": { action_: "output" } }, "\\ce{(...)}": { "*": { action_: ["output", "ce"] } }, "{...}|\\,|\\x{}{}|\\x{}|\\x": { "*": { action_: "o=" } }, "-|+": { "*": { action_: "tight operator" } }, else: { "*": { action_: "o=" } } }), actions: { "tight operator": function(e, t) {
  e.o = (e.o || "") + "{" + t + "}";
}, output: function(e) {
  if (e.o) {
    var t = { type_: "tex-math", p1: e.o };
    for (var i in e) delete e[i];
    return t;
  }
} } }, "9,9": { transitions: E.createTransitions({ empty: { "*": {} }, ",": { "*": { action_: "comma" } }, else: { "*": { action_: "copy" } } }), actions: { comma: function() {
  return { type_: "commaDecimal" };
} } }, pu: { transitions: E.createTransitions({ empty: { "*": { action_: "output" } }, space$: { "*": { action_: ["output", "space"] } }, "{[(|)]}": { "0|a": { action_: "copy" } }, "(-)(9)^(-9)": { 0: { action_: "number^", nextState: "a" } }, "(-)(9.,9)(e)(99)": { 0: { action_: "enumber", nextState: "a" } }, space: { "0|a": {} }, "pm-operator": { "0|a": { action_: { type_: "operator", option: "\\pm" }, nextState: "0" } }, operator: { "0|a": { action_: "copy", nextState: "0" } }, "//": { d: { action_: "o=", nextState: "/" } }, "/": { d: { action_: "o=", nextState: "/" } }, "{...}|else": { "0|d": { action_: "d=", nextState: "d" }, a: { action_: ["space", "d="], nextState: "d" }, "/|q": { action_: "q=", nextState: "q" } } }), actions: { enumber: function(e, t) {
  var i = [];
  return t[0] === "+-" || t[0] === "+/-" ? i.push("\\pm ") : t[0] && i.push(t[0]), t[1] && (E.concatArray(i, E.go(t[1], "pu-9,9")), t[2] && (t[2].match(/[,.]/) ? E.concatArray(i, E.go(t[2], "pu-9,9")) : i.push(t[2])), (t[3] || t[4]) && (t[3] === "e" || t[4] === "*" ? i.push({ type_: "cdot" }) : i.push({ type_: "times" }))), t[5] && i.push("10^{" + t[5] + "}"), i;
}, "number^": function(e, t) {
  var i = [];
  return t[0] === "+-" || t[0] === "+/-" ? i.push("\\pm ") : t[0] && i.push(t[0]), E.concatArray(i, E.go(t[1], "pu-9,9")), i.push("^{" + t[2] + "}"), i;
}, operator: function(e, t, i) {
  return { type_: "operator", kind_: i || t };
}, space: function() {
  return { type_: "pu-space-1" };
}, output: function(e) {
  var t, i = E.patterns.match_("{(...)}", e.d || "");
  i && i.remainder === "" && (e.d = i.match_);
  var r = E.patterns.match_("{(...)}", e.q || "");
  if (r && r.remainder === "" && (e.q = r.match_), e.d && (e.d = e.d.replace(/\u00B0C|\^oC|\^{o}C/g, "{}^{\\circ}C"), e.d = e.d.replace(/\u00B0F|\^oF|\^{o}F/g, "{}^{\\circ}F")), e.q) {
    e.q = e.q.replace(/\u00B0C|\^oC|\^{o}C/g, "{}^{\\circ}C"), e.q = e.q.replace(/\u00B0F|\^oF|\^{o}F/g, "{}^{\\circ}F");
    var a = { d: E.go(e.d, "pu"), q: E.go(e.q, "pu") };
    e.o === "//" ? t = { type_: "pu-frac", p1: a.d, p2: a.q } : (t = a.d, a.d.length > 1 || a.q.length > 1 ? t.push({ type_: " / " }) : t.push({ type_: "/" }), E.concatArray(t, a.q));
  } else t = E.go(e.d, "pu-2");
  for (var n in e) delete e[n];
  return t;
} } }, "pu-2": { transitions: E.createTransitions({ empty: { "*": { action_: "output" } }, "*": { "*": { action_: ["output", "cdot"], nextState: "0" } }, "\\x": { "*": { action_: "rm=" } }, space: { "*": { action_: ["output", "space"], nextState: "0" } }, "^{(...)}|^(-1)": { 1: { action_: "^(-1)" } }, "-9.,9": { 0: { action_: "rm=", nextState: "0" }, 1: { action_: "^(-1)", nextState: "0" } }, "{...}|else": { "*": { action_: "rm=", nextState: "1" } } }), actions: { cdot: function() {
  return { type_: "tight cdot" };
}, "^(-1)": function(e, t) {
  e.rm += "^{" + t + "}";
}, space: function() {
  return { type_: "pu-space-2" };
}, output: function(e) {
  var t = [];
  if (e.rm) {
    var i = E.patterns.match_("{(...)}", e.rm || "");
    i && i.remainder === "" ? t = E.go(i.match_, "pu") : t = { type_: "rm", p1: e.rm };
  }
  for (var r in e) delete e[r];
  return t;
} } }, "pu-9,9": { transitions: E.createTransitions({ empty: { 0: { action_: "output-0" }, o: { action_: "output-o" } }, ",": { 0: { action_: ["output-0", "comma"], nextState: "o" } }, ".": { 0: { action_: ["output-0", "copy"], nextState: "o" } }, else: { "*": { action_: "text=" } } }), actions: { comma: function() {
  return { type_: "commaDecimal" };
}, "output-0": function(e) {
  var t = [];
  if (e.text_ = e.text_ || "", e.text_.length > 4) {
    var i = e.text_.length % 3;
    i === 0 && (i = 3);
    for (var r = e.text_.length - 3; r > 0; r -= 3) t.push(e.text_.substr(r, 3)), t.push({ type_: "1000 separator" });
    t.push(e.text_.substr(0, i)), t.reverse();
  } else t.push(e.text_);
  for (var a in e) delete e[a];
  return t;
}, "output-o": function(e) {
  var t = [];
  if (e.text_ = e.text_ || "", e.text_.length > 4) {
    for (var i = e.text_.length - 3, r = 0; r < i; r += 3) t.push(e.text_.substr(r, 3)), t.push({ type_: "1000 separator" });
    t.push(e.text_.substr(r));
  } else t.push(e.text_);
  for (var a in e) delete e[a];
  return t;
} } } };
var ne = { go: function(e, t) {
  if (!e) return "";
  for (var i = "", r = !1, a = 0; a < e.length; a++) {
    var n = e[a];
    typeof n == "string" ? i += n : (i += ne._go2(n), n.type_ === "1st-level escape" && (r = !0));
  }
  return !t && !r && i && (i = "{" + i + "}"), i;
}, _goInner: function(e) {
  return e && ne.go(e, !0);
}, _go2: function(e) {
  var t;
  switch (e.type_) {
    case "chemfive":
      t = "";
      var i = { a: ne._goInner(e.a), b: ne._goInner(e.b), p: ne._goInner(e.p), o: ne._goInner(e.o), q: ne._goInner(e.q), d: ne._goInner(e.d) };
      i.a && (i.a.match(/^[+\-]/) && (i.a = "{" + i.a + "}"), t += i.a + "\\,"), (i.b || i.p) && (t += "{\\vphantom{X}}", t += "^{\\hphantom{" + (i.b || "") + "}}_{\\hphantom{" + (i.p || "") + "}}", t += "{\\vphantom{X}}", t += "^{\\smash[t]{\\vphantom{2}}\\llap{" + (i.b || "") + "}}", t += "_{\\vphantom{2}\\llap{\\smash[t]{" + (i.p || "") + "}}}"), i.o && (i.o.match(/^[+\-]/) && (i.o = "{" + i.o + "}"), t += i.o), e.dType === "kv" ? ((i.d || i.q) && (t += "{\\vphantom{X}}"), i.d && (t += "^{" + i.d + "}"), i.q && (t += "_{\\smash[t]{" + i.q + "}}")) : e.dType === "oxidation" ? (i.d && (t += "{\\vphantom{X}}", t += "^{" + i.d + "}"), i.q && (t += "{\\vphantom{X}}", t += "_{\\smash[t]{" + i.q + "}}")) : (i.q && (t += "{\\vphantom{X}}", t += "_{\\smash[t]{" + i.q + "}}"), i.d && (t += "{\\vphantom{X}}", t += "^{" + i.d + "}"));
      break;
    case "rm":
      t = "\\mathrm{" + e.p1 + "}";
      break;
    case "text":
      e.p1.match(/[\^_]/) ? (e.p1 = e.p1.replace(" ", "~").replace("-", "\\text{-}"), t = "\\mathrm{" + e.p1 + "}") : t = "\\text{" + e.p1 + "}";
      break;
    case "roman numeral":
      t = "\\mathrm{" + e.p1 + "}";
      break;
    case "state of aggregation":
      t = "\\mskip2mu " + ne._goInner(e.p1);
      break;
    case "state of aggregation subscript":
      t = "\\mskip1mu " + ne._goInner(e.p1);
      break;
    case "bond":
      if (t = ne._getBond(e.kind_), !t) throw ["MhchemErrorBond", "mhchem Error. Unknown bond type (" + e.kind_ + ")"];
      break;
    case "frac":
      var r = "\\frac{" + e.p1 + "}{" + e.p2 + "}";
      t = "\\mathchoice{\\textstyle" + r + "}{" + r + "}{" + r + "}{" + r + "}";
      break;
    case "pu-frac":
      var a = "\\frac{" + ne._goInner(e.p1) + "}{" + ne._goInner(e.p2) + "}";
      t = "\\mathchoice{\\textstyle" + a + "}{" + a + "}{" + a + "}{" + a + "}";
      break;
    case "tex-math":
      t = e.p1 + " ";
      break;
    case "frac-ce":
      t = "\\frac{" + ne._goInner(e.p1) + "}{" + ne._goInner(e.p2) + "}";
      break;
    case "overset":
      t = "\\overset{" + ne._goInner(e.p1) + "}{" + ne._goInner(e.p2) + "}";
      break;
    case "underset":
      t = "\\underset{" + ne._goInner(e.p1) + "}{" + ne._goInner(e.p2) + "}";
      break;
    case "underbrace":
      t = "\\underbrace{" + ne._goInner(e.p1) + "}_{" + ne._goInner(e.p2) + "}";
      break;
    case "color":
      t = "{\\color{" + e.color1 + "}{" + ne._goInner(e.color2) + "}}";
      break;
    case "color0":
      t = "\\color{" + e.color + "}";
      break;
    case "arrow":
      var n = { rd: ne._goInner(e.rd), rq: ne._goInner(e.rq) }, o = ne._getArrow(e.r);
      n.rd || n.rq ? e.r === "<=>" || e.r === "<=>>" || e.r === "<<=>" || e.r === "<-->" ? (o = "\\long" + o, n.rd && (o = "\\overset{" + n.rd + "}{" + o + "}"), n.rq && (e.r === "<-->" ? o = "\\underset{\\lower2mu{" + n.rq + "}}{" + o + "}" : o = "\\underset{\\lower6mu{" + n.rq + "}}{" + o + "}"), o = " {}\\mathrel{" + o + "}{} ") : (n.rq && (o += "[{" + n.rq + "}]"), o += "{" + n.rd + "}", o = " {}\\mathrel{\\x" + o + "}{} ") : o = " {}\\mathrel{\\long" + o + "}{} ", t = o;
      break;
    case "operator":
      t = ne._getOperator(e.kind_);
      break;
    case "1st-level escape":
      t = e.p1 + " ";
      break;
    case "space":
      t = " ";
      break;
    case "entitySkip":
      t = "~";
      break;
    case "pu-space-1":
      t = "~";
      break;
    case "pu-space-2":
      t = "\\mkern3mu ";
      break;
    case "1000 separator":
      t = "\\mkern2mu ";
      break;
    case "commaDecimal":
      t = "{,}";
      break;
    case "comma enumeration L":
      t = "{" + e.p1 + "}\\mkern6mu ";
      break;
    case "comma enumeration M":
      t = "{" + e.p1 + "}\\mkern3mu ";
      break;
    case "comma enumeration S":
      t = "{" + e.p1 + "}\\mkern1mu ";
      break;
    case "hyphen":
      t = "\\text{-}";
      break;
    case "addition compound":
      t = "\\,{\\cdot}\\,";
      break;
    case "electron dot":
      t = "\\mkern1mu \\bullet\\mkern1mu ";
      break;
    case "KV x":
      t = "{\\times}";
      break;
    case "prime":
      t = "\\prime ";
      break;
    case "cdot":
      t = "\\cdot ";
      break;
    case "tight cdot":
      t = "\\mkern1mu{\\cdot}\\mkern1mu ";
      break;
    case "times":
      t = "\\times ";
      break;
    case "circa":
      t = "{\\sim}";
      break;
    case "^":
      t = "uparrow";
      break;
    case "v":
      t = "downarrow";
      break;
    case "ellipsis":
      t = "\\ldots ";
      break;
    case "/":
      t = "/";
      break;
    case " / ":
      t = "\\,/\\,";
      break;
    default:
      throw ["MhchemBugT", "mhchem bug T. Please report."];
  }
  return t;
}, _getArrow: function(e) {
  switch (e) {
    case "->":
      return "rightarrow";
    case "→":
      return "rightarrow";
    case "⟶":
      return "rightarrow";
    case "<-":
      return "leftarrow";
    case "<->":
      return "leftrightarrow";
    case "<-->":
      return "leftrightarrows";
    case "<=>":
      return "rightleftharpoons";
    case "⇌":
      return "rightleftharpoons";
    case "<=>>":
      return "Rightleftharpoons";
    case "<<=>":
      return "Leftrightharpoons";
    default:
      throw ["MhchemBugT", "mhchem bug T. Please report."];
  }
}, _getBond: function(e) {
  switch (e) {
    case "-":
      return "{-}";
    case "1":
      return "{-}";
    case "=":
      return "{=}";
    case "2":
      return "{=}";
    case "#":
      return "{\\equiv}";
    case "3":
      return "{\\equiv}";
    case "~":
      return "{\\tripledash}";
    case "~-":
      return "{\\rlap{\\lower.1em{-}}\\raise.1em{\\tripledash}}";
    case "~=":
      return "{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{\\tripledash}}-}";
    case "~--":
      return "{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{\\tripledash}}-}";
    case "-~-":
      return "{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{-}}\\tripledash}";
    case "...":
      return "{{\\cdot}{\\cdot}{\\cdot}}";
    case "....":
      return "{{\\cdot}{\\cdot}{\\cdot}{\\cdot}}";
    case "->":
      return "{\\rightarrow}";
    case "<-":
      return "{\\leftarrow}";
    case "<":
      return "{<}";
    case ">":
      return "{>}";
    default:
      throw ["MhchemBugT", "mhchem bug T. Please report."];
  }
}, _getOperator: function(e) {
  switch (e) {
    case "+":
      return " {}+{} ";
    case "-":
      return " {}-{} ";
    case "=":
      return " {}={} ";
    case "<":
      return " {}<{} ";
    case ">":
      return " {}>{} ";
    case "<<":
      return " {}\\ll{} ";
    case ">>":
      return " {}\\gg{} ";
    case "\\pm":
      return " {}\\pm{} ";
    case "\\approx":
      return " {}\\approx{} ";
    case "$\\approx$":
      return " {}\\approx{} ";
    case "v":
      return " \\downarrow{} ";
    case "(v)":
      return " \\downarrow{} ";
    case "^":
      return " \\uparrow{} ";
    case "(^)":
      return " \\uparrow{} ";
    default:
      throw ["MhchemBugT", "mhchem bug T. Please report."];
  }
} }, Rh = class qh extends M {
  constructor(t) {
    super(y(f({}, t), { type: "delim" })), this.value = t.delim, this.size = t.size;
  }
  static fromJson(t) {
    return new qh(t);
  }
  toJson() {
    return y(f({}, super.toJson()), { delim: this.value, size: this.size });
  }
  render(t) {
    return new B(this.value, { type: "middle" });
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    return i != null && i.serialize ? i.serialize(this, t) : Q(this.command, this.value);
  }
}, Vh = class jh extends M {
  constructor(t) {
    super(y(f({}, t), { type: "sizeddelim", value: t.delim })), this.delimType = t.delimType, this.size = t.size;
  }
  static fromJson(t) {
    return new jh(t);
  }
  toJson() {
    return y(f({}, super.toJson()), { delim: this.value, size: this.size, delimType: this.delimType });
  }
  render(t) {
    let i = $f(this.value, this.size, t, { classes: { open: "ML__open", close: "ML__close" }[this.delimType], type: this.delimType, isSelected: this.isSelected });
    return i ? (i = this.bind(t, i), this.caret && (i.caret = this.caret), i) : null;
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    return i != null && i.serialize ? i.serialize(this, t) : Q(this.command, this.value);
  }
};
function qr(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var ya = class Hh extends M {
  constructor(t, i, r, a) {
    var n, o, l, s, u, c;
    super({ type: "enclose", command: t, style: a.style }), this.body = i, r.updiagonalarrow && (r.updiagonalstrike = !1), r.box && (r.left = !1, r.right = !1, r.bottom = !1, r.top = !1), this.notation = r, this.shadow = (n = a.shadow) != null ? n : "none", this.strokeWidth = (o = tf(a.strokeWidth)) != null ? o : "0.06em", this.strokeStyle = /^(solid|dashed|dotted|double|none)$/.test((l = a.strokeStyle) != null ? l : "") ? a.strokeStyle : "solid", this.svgStrokeStyle = a.svgStrokeStyle, this.strokeColor = (s = Zn(a.strokeColor)) != null ? s : "currentColor", this.backgroundcolor = (u = Zn(a.backgroundcolor)) != null ? u : "transparent", this.borderStyle = (c = eh(a.borderStyle)) != null ? c : `${this.strokeWidth} ${this.strokeStyle} ${this.strokeColor}`, this.padding = a.padding, this.captureSelection = !1;
  }
  static fromJson(t) {
    return new Hh(t.command, t.body, t.notation, t);
  }
  toJson() {
    return y(f({}, super.toJson()), { notation: this.notation, shadow: this.shadow, strokeWidth: this.strokeWidth, strokeStyle: this.strokeStyle, svgStrokeStyle: this.svgStrokeStyle, strokeColor: this.strokeColor, borderStyle: this.borderStyle, padding: this.padding });
  }
  _serialize(t) {
    var i;
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let r = ve(this.command, this.mode);
    if (r != null && r.serialize) return r.serialize(this, t);
    let a = (i = this.command) != null ? i : "";
    if (this.command === "\\enclose") {
      a += "{" + Object.keys(this.notation).join(" ") + "}";
      let n = "", o = "";
      this.backgroundcolor && this.backgroundcolor !== "transparent" && (n += o + 'mathbackground="' + this.backgroundcolor + '"', o = ","), this.shadow && this.shadow !== "auto" && (n += o + 'shadow="' + this.shadow + '"', o = ","), this.strokeWidth || this.strokeStyle !== "solid" ? (n += o + this.borderStyle, o = ",") : this.strokeColor && this.strokeColor !== "currentColor" && (n += o + 'mathcolor="' + this.strokeColor + '"', o = ","), n && (a += `[${n}]`);
    }
    return Q(a, this.bodyToLatex(t));
  }
  render(t) {
    var i, r, a, n;
    let o = new W({ parent: t }, this.style), l = M.createBox(o, this.body);
    if (!l) return null;
    let s = Qf(this.borderStyle), u = o.toEm(!this.padding || this.padding === "auto" ? { register: "fboxsep" } : { string: this.padding });
    l.setStyle("position", "relative"), l.setStyle("display", "inline-block"), l.setStyle("height", l.height + l.depth, "em"), l.setStyle("width", l.width, "em");
    let c = new B(null, { classes: "ML__notation" }), d = l.height + l.depth + 2 * u, h = l.width + 2 * u, p = "", m = Math.min(u * 0.2, 0.05);
    if (this.notation.horizontalstrike) {
      let g = 2 * u + l.height - Ct / 2;
      p += this.line((u + m).toString(), g.toString(), (u + l.width - m).toString(), g.toString());
    }
    if (this.notation.verticalstrike) {
      let g = u + l.width / 2;
      p += this.line(g.toString(), (u + m).toString(), g.toString(), (d - u - m).toString());
    }
    if (this.notation.updiagonalstrike && (p += this.line((u + m).toString(), (d - u - m).toString(), (u + l.width - m).toString(), (u + m).toString())), this.notation.downdiagonalstrike && (p += this.line((u + m).toString(), (u + m).toString(), (u + l.width - m).toString(), (d - u - m).toString())), this.notation.updiagonalarrow) {
      p += this.line(u.toString(), (2 * u + l.depth + l.height).toString(), (u + l.width).toString(), u.toString());
      let g = 0.03 * Math.sqrt(h * h + d * d) * 1, w = l.width * g, A = (l.depth + l.height) * g, L = u + l.width, k = u;
      k + A - 0.4 * w < 0 && (k = 0.4 * w - A), p += '<polygon points="', p += `${L},${k} ${L - w - 0.4 * A},${k + A - 0.4 * w} `, p += `${L - 0.7 * w},${k + 0.7 * A} ${L - w + 0.4 * A},${k + A + 0.4 * w} `, p += `${L},${k}`, p += `" stroke='none' fill="${qr((i = this.strokeColor) != null ? i : "")}"`, p += "/>";
    }
    let b = 0;
    if (this.notation.phasorangle) {
      let g = jd(o), w = (l.height + l.depth + 2 * g + 2 * u).toString(), A = (l.height + l.depth) / 2;
      p += this.line(u.toString(), w, (u + A + l.width).toString(), w), p += this.line(u.toString(), w, (u + A).toString(), (u - g).toString()), d += g, b = A, l.left += d / 2 - u;
    }
    if (this.notation.longdiv) {
      let g = jd(o);
      d += g, p += this.line(u.toString(), u.toString(), (u + l.width).toString(), u.toString());
      let w = 0.3;
      b = w + g, l.left += w + g, l.setTop(u + g), p += '<path d="', p += `M ${u} ${u}  a${w} ${(l.depth + l.height + 2 * g) / 2}, 0, 1, 1, 0 ${l.depth + l.height + 2 * g} "`, p += ` stroke-width="${e1(o)}" stroke="${qr((r = this.strokeColor) != null ? r : "")}" fill="none"`, p += "/>";
    }
    if (c.width = l.width + 2 * u + b, c.height = l.height + 2 * u, c.depth = l.depth, c.setStyle("box-sizing", "border-box"), c.setStyle("left", `calc(-1 * ${s} - ${u}em)`), c.setStyle("height", `calc( ${l.height + l.depth + 2 * u}em + ${s})`), c.setStyle("top", "0em"), c.setStyle("width", `calc(${l.width + 2 * u}em + ${s})`), this.backgroundcolor && c.setStyle("background-color", this.backgroundcolor), this.notation.box && c.setStyle("border", this.borderStyle), this.notation.actuarial && (c.setStyle("border-top", this.borderStyle), c.setStyle("border-right", this.borderStyle)), this.notation.madruwb && (c.setStyle("border-bottom", this.borderStyle), c.setStyle("border-right", this.borderStyle)), this.notation.roundedbox && (c.setStyle("border-radius", "8px"), c.setStyle("border", this.borderStyle)), this.notation.circle && (c.setStyle("border-radius", "50%"), c.setStyle("border", this.borderStyle)), this.notation.top && c.setStyle("border-top", this.borderStyle), this.notation.left && c.setStyle("border-left", this.borderStyle), this.notation.right && c.setStyle("border-right", this.borderStyle), this.notation.bottom && c.setStyle("border-bottom", this.borderStyle), p) {
      if (this.shadow === "auto") c.svgFilter = "drop-shadow(0 0 .5px rgba(255, 255, 255, .7)) drop-shadow(1px 1px 2px #333)";
      else if (this.shadow && this.shadow !== "none") {
        let w = rf(this.shadow);
        w && (c.svgFilter = `drop-shadow(${w})`);
      }
      let g = ` stroke-width="${qr((a = this.strokeWidth) != null ? a : "")}" stroke="${qr((n = this.strokeColor) != null ? n : "")}"`;
      g += ' stroke-linecap="round"', this.svgStrokeStyle && (g += ` stroke-dasharray="${qr(this.svgStrokeStyle)}"`), c.svgStyle = g, c.svgOverlay = p;
    }
    let v = new B([c, l]);
    return v.setStyle("position", "relative"), v.setStyle("height", `${Math.floor(100 * (c.depth + c.height)) / 100}em`), v.setStyle("display", "inline-block"), v.height = c.height, v.depth = c.depth, v.width = c.width - 2 * u, v.left = u, v.right = u, this.caret && (v.caret = this.caret), v.wrap(o);
  }
  line(t, i, r, a) {
    return `<line x1="${bn(t)}"  y1="${bn(i)}" x2="${bn(r)}" y2="${bn(a)}" vector-effect="non-scaling-stroke"></line>`;
  }
};
function bn(e) {
  return typeof e == "number" ? `${Math.floor(100 * e) / 100}%` : e;
}
function Qf(e) {
  if (!e) return "1px";
  let t = e.match(/([0-9][a-zA-Z\%]+)/);
  return t === null ? "1px" : t[1];
}
function e1(e) {
  return (Math.floor(100 * e.metrics.sqrtRuleThickness / e.scalingFactor) / 100 / 10).toString() + "em";
}
function jd(e) {
  let t = e.isDisplayStyle ? Ct : e.metrics.defaultRuleThickness;
  return e.metrics.defaultRuleThickness + e.scalingFactor * t / 4;
}
var Nn = { fractionNavigationOrder: "numerator-denominator" }, li = class Wh extends M {
  constructor(t, i, r) {
    var a, n, o;
    super(y(f({}, r), { type: "genfrac", displayContainsHighlight: !0 })), this.above = t, this.below = i, this.hasBarLine = (a = r == null ? void 0 : r.hasBarLine) != null ? a : !0, this.continuousFraction = (n = r == null ? void 0 : r.continuousFraction) != null ? n : !1, this.align = (o = r == null ? void 0 : r.align) != null ? o : "center", this.numerPrefix = r == null ? void 0 : r.numerPrefix, this.denomPrefix = r == null ? void 0 : r.denomPrefix, this.mathstyleName = r == null ? void 0 : r.mathstyleName, this.leftDelim = r == null ? void 0 : r.leftDelim, this.rightDelim = r == null ? void 0 : r.rightDelim, this.barThickness = r == null ? void 0 : r.barThickness;
  }
  static fromJson(t) {
    return new Wh(t.above, t.below, t);
  }
  toJson() {
    let t = {};
    return this.continuousFraction && (t.continuousFraction = !0), this.align !== "center" && (t.align = this.align), this.numerPrefix && (t.numerPrefix = this.numerPrefix), this.denomPrefix && (t.denomPrefix = this.denomPrefix), this.leftDelim && (t.leftDelim = this.leftDelim), this.rightDelim && (t.rightDelim = this.rightDelim), this.hasBarLine || (t.hasBarLine = !1), this.barThickness && (t.barThickness = this.barThickness), this.mathstyleName && (t.mathstyleName = this.mathstyleName), f(f({}, super.toJson()), t);
  }
  get children() {
    if (this._children) return this._children;
    let t = [];
    if (Nn.fractionNavigationOrder === "denominator-numerator") {
      for (let i of this.below) t.push(...i.children), t.push(i);
      for (let i of this.above) t.push(...i.children), t.push(i);
    } else {
      for (let i of this.above) t.push(...i.children), t.push(i);
      for (let i of this.below) t.push(...i.children), t.push(i);
    }
    return this._children = t, t;
  }
  render(t) {
    var i, r;
    let a = new W({ parent: t, mathstyle: this.mathstyleName }, this.style), n = a.metrics, o = new W({ parent: a, mathstyle: this.continuousFraction ? "" : "numerator" }, this.style), l = this.numerPrefix ? new B([new B(this.numerPrefix), M.createBox(o, this.above)], { isTight: o.isTight, type: "ignore" }) : (i = M.createBox(o, this.above, { type: "ignore" })) != null ? i : new B(null, { type: "ignore" }), s = new W({ parent: a, mathstyle: this.continuousFraction ? "" : "denominator" }, this.style), u = this.denomPrefix ? new B([new B(this.denomPrefix), M.createBox(s, this.below, { type: "ignore" })]) : (r = M.createBox(s, this.below, { type: "ignore" })) != null ? r : new B(null, { type: "ignore" }), c = 0;
    this.hasBarLine && (c = this.barThickness ? a.toEm(this.barThickness) : n.defaultRuleThickness);
    let d, h = 0, p;
    a.isDisplayStyle ? (d = o.metrics.num1, h = c > 0 ? 3 * c : 7 * c, p = s.metrics.denom1) : (c > 0 ? (d = o.metrics.num2, h = c) : (d = o.metrics.num3, h = 3 * n.defaultRuleThickness), p = s.metrics.denom2);
    let m = [];
    this.isSelected && m.push("ML__selected");
    let b = l.depth, v = u.height, g;
    if (c <= 0) {
      let C = d - b - (v - p);
      C < h && (d += (h - C) / 2, p += (h - C) / 2), g = new pe({ individualShift: [{ box: l, shift: -d, classes: [...m, yn(this.align)] }, { box: u, shift: p, classes: [...m, yn(this.align)] }] }).wrap(a);
    } else {
      let C = new B(null, { classes: "ML__frac-line", mode: this.mode, style: this.style });
      C.softWidth = Math.max(l.width, u.width), C.height = c / 2, C.depth = c / 2, this.barThickness && (C.setStyle("--frac-line-thickness", c, "em"), C.setStyle("--frac-line-margin", "0"));
      let D = it + c / 2;
      d < h + b + D && (d = h + b + D);
      let F = it - c / 2;
      p < h + v - F && (p = h + v - F), g = new pe({ individualShift: [{ box: u, shift: p, classes: [...m, yn(this.align)] }, { box: C, shift: -F, classes: m }, { box: l, shift: -d, classes: [...m, yn(this.align)] }] }).wrap(a);
    }
    let w = a.isDisplayStyle ? n.delim1 : n.delim2, A = this.leftDelim ? this.bind(t, to("open", this.leftDelim, w, !0, t, { style: this.style, mode: this.mode, isSelected: this.isSelected })) : Ii(a, "ML__open"), L = null;
    this.continuousFraction ? L = new B(null, { type: "close" }) : this.rightDelim ? L = this.bind(t, to("close", this.rightDelim, w, !0, t, { style: this.style, mode: this.mode, isSelected: this.isSelected })) : L = Ii(a, "ML__close");
    let k = new B([A, g, L], { isTight: a.isTight, type: "inner", classes: "ML__mfrac" }), _ = this.bind(t, k);
    return this.caret && (_.caret = this.caret), this.attachSupsub(t, { base: _ });
  }
};
function yn(e) {
  var t;
  return (t = { left: "ML__left", right: "ML__right", center: "ML__center" }[e]) != null ? t : "ML__center";
}
var ye = class Uh extends M {
  constructor(t, i) {
    var r;
    super({ type: "latex", value: t, mode: "latex" }), this.isSuggestion = (r = i == null ? void 0 : i.isSuggestion) != null ? r : !1, this.isError = !1;
  }
  static fromJson(t) {
    let i = new Uh(t.value);
    return t.isSuggestion && (i.isSuggestion = !0), t.isError && (i.isError = !0), i;
  }
  toJson() {
    let t = {};
    return this.isSuggestion && (t.isSuggestion = !0), this.isError && (t.isError = !0), f({ type: "latex", value: this.value }, t);
  }
  render(t) {
    let i = new B(this.value, { classes: this.isSuggestion ? "ML__suggestion" : this.isError ? "ML__error" : "", type: "latex", maxFontSize: 1 });
    return i ? (this.caret && (i.caret = this.caret), this.bind(t, i)) : null;
  }
}, ea = class Xh extends M {
  constructor(t = "") {
    super({ type: "latexgroup", mode: "latex" }), this.body = [...t].map((i) => new ye(i)), this.skipBoundary = !0;
  }
  static fromJson(t) {
    return new Xh();
  }
  toJson() {
    return super.toJson();
  }
  render(t) {
    let i = M.createBox(t, this.body);
    return i ? (this.caret && (i.caret = this.caret), this.bind(t, i)) : null;
  }
  _serialize(t) {
    var i, r;
    return (r = (i = this.body) == null ? void 0 : i.map((a) => a.value).join("")) != null ? r : "";
  }
}, As = class Jh extends M {
  constructor(t, i) {
    super(y(f({}, i), { type: "extensible-symbol", isFunction: i == null ? void 0 : i.isFunction })), this.value = t, this.variant = i == null ? void 0 : i.variant, this.subsupPlacement = i == null ? void 0 : i.limits;
  }
  static fromJson(t) {
    return new Jh(t.symbol, t);
  }
  toJson() {
    let t = super.toJson();
    return this.variant && (t.variant = this.variant), this.subsupPlacement && (t.limits = this.subsupPlacement), this.value && (t.symbol = this.value), t;
  }
  render(t) {
    var i;
    let r = t.isDisplayStyle && this.value !== "\\smallint", a = new B(this.value, { fontFamily: r ? "Size2-Regular" : "Size1-Regular", classes: "ML__op-symbol " + (r ? "ML__large-op" : "ML__small-op"), type: "op", maxFontSize: t.scalingFactor, isSelected: this.isSelected });
    if (!a) return null;
    a.right = a.italic;
    let n = (a.height - a.depth) / 2 - it * t.scalingFactor, o = a.italic;
    a.setTop(n);
    let l = a;
    if (this.superscript || this.subscript) {
      let s = (i = this.subsupPlacement) != null ? i : "auto";
      s === "auto" && t.isDisplayStyle && (s = "over-under"), l = s === "over-under" ? this.attachLimits(t, { base: a, baseShift: n, slant: o }) : this.attachSupsub(t, { base: a });
    }
    return new B(this.bind(t, l), { type: "op", caret: this.caret, isSelected: this.isSelected, classes: "ML__op-group" }).wrap(t);
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    if (i != null && i.serialize) return i.serialize(this, t);
    let r = [];
    return r.push(this.command), this.explicitSubsupPlacement && (this.subsupPlacement === "over-under" && r.push("\\limits"), this.subsupPlacement === "adjacent" && r.push("\\nolimits"), this.subsupPlacement === "auto" && r.push("\\displaylimits")), r.push(this.supsubToLatex(t)), N(r);
  }
}, Ri = class Gh extends M {
  constructor(t) {
    let i = t.body;
    super(y(f({}, t), { type: "overlap", body: typeof i == "string" ? [new M({ value: i })] : i, style: t == null ? void 0 : t.style })), this.skipBoundary = !0, this.align = t == null ? void 0 : t.align, this.boxType = t == null ? void 0 : t.boxType;
  }
  static fromJson(t) {
    return new Gh(t);
  }
  toJson() {
    let t = {};
    return this.align && (t.align = this.align), this.boxType && (t.boxType = this.boxType), f(f({}, super.toJson()), t);
  }
  render(t) {
    let i = M.createBox(t, this.body, { classes: "ML__inner" });
    return i ? (this.caret && (i.caret = this.caret), this.bind(t, new B([i, new B(null, { classes: "ML__fix" })], { classes: this.align === "right" ? "ML__rlap" : "ML__llap", type: this.boxType }))) : null;
  }
}, Ge = class Zh extends M {
  constructor(t) {
    var i, r, a, n;
    super({ type: "overunder", command: t.command, style: t.style, mode: t.mode, body: t.body, skipBoundary: (i = t.skipBoundary) != null ? i : !0 }), this.subsupPlacement = t.supsubPlacement, this.svgAbove = t.svgAbove, this.svgBelow = t.svgBelow, this.svgBody = t.svgBody, this.above = t.above, this.below = t.below, this.boxType = (r = t.boxType) != null ? r : "ord", this.paddedBody = (a = t.paddedBody) != null ? a : !1, this.paddedLabels = (n = t.paddedLabels) != null ? n : !1;
  }
  static fromJson(t) {
    return new Zh(t);
  }
  toJson() {
    let t = super.toJson();
    return this.skipBoundary || (t.skipBoundary = !1), this.subsupPlacement && (t.subsupPlacement = this.subsupPlacement), this.svgAbove && (t.svgAbove = this.svgAbove), this.svgBelow && (t.svgBelow = this.svgBelow), this.svgBody && (t.svgBody = this.svgBody), this.boxType !== "ord" && (t.boxType = this.boxType), this.paddedBody && (t.paddedBody = !0), this.paddedLabels && (t.paddedLabels = !0), t;
  }
  render(t) {
    let i = this.svgBody ? $n(this.svgBody) : M.createBox(t, this.body, { type: "ignore" }), r = new W({ parent: t, mathstyle: "scriptstyle" }, this.style), a = null;
    this.svgAbove ? a = $n(this.svgAbove) : this.above && (a = M.createBox(r, this.above, { type: "ignore" }));
    let n = null;
    this.svgBelow ? n = $n(this.svgBelow) : this.below && (n = M.createBox(r, this.below, { type: "ignore" })), this.paddedBody && (i = new B([Ii(t, "ML__open"), i, Ii(t, "ML__close")], { type: "ignore" }));
    let o = t1(t, { base: i, above: a, below: n, type: this.boxType === "bin" || this.boxType === "rel" ? this.boxType : "ord", paddedAboveBelow: this.paddedLabels });
    return o ? (this.subsupPlacement === "over-under" ? o = this.attachLimits(t, { base: o, type: o.type }) : o = this.attachSupsub(t, { base: o }), this.caret && (o.caret = this.caret), this.bind(t, o)) : null;
  }
};
function t1(e, t) {
  if (!t.base) return null;
  if (!t.above && !t.below) {
    let l = new B(t.base, { type: t.type });
    return l.setStyle("position", "relative"), l;
  }
  let i = 0;
  t.above && (i = e.metrics.bigOpSpacing5);
  let r = null, a = t.base, n = 0, o = ["ML__center"];
  if (t.paddedAboveBelow && o.push("ML__label_padding"), t.below && t.above) {
    let l = e.metrics.bigOpSpacing5 + t.below.height + t.below.depth + a.depth + n;
    r = new pe({ bottom: l, children: [e.metrics.bigOpSpacing5, { box: t.below, classes: o }, { box: a, classes: ["ML__center"] }, i, { box: t.above, classes: o }, e.metrics.bigOpSpacing5] });
  } else t.below ? r = new pe({ top: a.height - n, children: [e.metrics.bigOpSpacing5, { box: t.below, classes: o }, { box: a, classes: ["ML__center"] }] }) : t.above && (r = new pe({ bottom: a.depth + n, children: [{ box: a, classes: ["ML__center"] }, i, { box: t.above, classes: o }, e.metrics.bigOpSpacing5] }));
  return new B(r, { type: t.type });
}
var Cr = class Yh extends M {
  constructor(t) {
    var i, r, a, n;
    super(y(f({}, t), { type: "phantom" })), this.captureSelection = !0, this.isInvisible = (i = t.isInvisible) != null ? i : !1, this.smashDepth = (r = t.smashDepth) != null ? r : !1, this.smashHeight = (a = t.smashHeight) != null ? a : !1, this.smashWidth = (n = t.smashWidth) != null ? n : !1;
  }
  static fromJson(t) {
    return new Yh(t);
  }
  toJson() {
    let t = {};
    return this.isInvisible && (t.isInvisible = !0), this.smashDepth && (t.smashDepth = !0), this.smashHeight && (t.smashHeight = !0), this.smashWidth && (t.smashWidth = !0), f(f({}, super.toJson()), t);
  }
  render(t) {
    let i = new W({ parent: t, isPhantom: !0 });
    if (!this.smashDepth && !this.smashHeight && !this.smashWidth) return this.isInvisible, M.createBox(i, this.body, { classes: "ML__inner" });
    let r = M.createBox(this.isInvisible ? i : t, this.body);
    if (!r) return null;
    if (this.smashWidth) {
      let a = new B(null, { classes: "ML__fix" });
      return new B([r, a], { classes: "ML__rlap" }).wrap(t);
    }
    if (!this.smashHeight && !this.smashDepth) return r;
    if (this.smashHeight && (r.height = 0), this.smashDepth && (r.depth = 0), r.children) for (let a of r.children) this.smashHeight && (a.height = 0), this.smashDepth && (a.depth = 0);
    return new pe({ firstBaseline: [{ box: r }] }, { type: r.type }).wrap(t);
  }
}, va = class Qh extends M {
  constructor(t) {
    var i;
    super(f({ type: "spacing" }, t)), this.width = t == null ? void 0 : t.width, this._braced = (i = t == null ? void 0 : t.braced) != null ? i : !1;
  }
  static fromJson(t) {
    return new Qh(t);
  }
  toJson() {
    let t = super.toJson();
    return this.width !== void 0 && (t.width = this.width), this._braced && (t.braced = !0), t;
  }
  render(t) {
    var i;
    if (this.command === "space") return new B(this.mode === "math" ? null : " ");
    let r;
    if (this.width !== void 0) r = new B(null, { classes: "ML__mspace" }), r.left = t.toEm(this.width);
    else {
      let a = (i = { "\\qquad": "ML__qquad", "\\quad": "ML__quad", "\\enspace": "ML__enspace", "\\;": "ML__thickspace", "\\:": "ML__mediumspace", "\\>": "ML__mediumspace", "\\,": "ML__thinspace", "\\!": "ML__negativethinspace" }[this.command]) != null ? i : "ML__mediumspace";
      r = new B(null, { classes: a });
    }
    return r = this.bind(t, r), this.caret && (r.caret = this.caret), r;
  }
  _serialize(t) {
    var i;
    if (!t.expandMacro && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let r = ve(this.command, this.mode);
    if (r != null && r.serialize) return r.serialize(this, t);
    let a = (i = this.command) != null ? i : "";
    return this.width === void 0 ? a : this._braced && !("register" in this.width) ? `${a}{${be(this.width)}}` : `${a}${be(this.width)}`;
  }
}, ep = class tp extends M {
  constructor(t) {
    var i;
    super(y(f({}, t), { type: "surd", mode: (i = t.mode) != null ? i : "math", style: t.style, displayContainsHighlight: !0, body: t.body })), this.above = t.index;
  }
  static fromJson(t) {
    return new tp(y(f({}, t), { index: t.above }));
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    if (i != null && i.serialize) return i.serialize(this, t);
    let r = this.command, a = this.bodyToLatex(t);
    return this.above && !this.hasEmptyBranch("above") ? Q(`${r}[${this.aboveToLatex(t)}]`, a) : /^[0-9]$/.test(a) ? `${r}${a}` : Q(r, a);
  }
  get children() {
    if (this._children) return this._children;
    let t = [];
    if (this.above) for (let i of this.above) t.push(...i.children), t.push(i);
    if (this.body) for (let i of this.body) t.push(...i.children), t.push(i);
    return this._children = t, t;
  }
  render(t) {
    var i;
    let r = new W({ parent: t, mathstyle: "cramp" }, this.style), a = (i = M.createBox(r, this.body, { type: "inner" })) != null ? i : new B(null), n = r.scalingFactor, o = r.metrics.defaultRuleThickness / n, l = t.isDisplayStyle ? Ct : o, s = new B(null, { classes: "ML__sqrt-line", style: this.style });
    s.height = o, s.softWidth = a.width;
    let u = n * (o + l / 4), c = Math.max(n * 2 * l, a.height + a.depth) + u + o, d = new W({ parent: t }, this.style), h = this.bind(d, new B(to("inner", "\\surd", c, !1, d, { isSelected: this.isSelected }), { isSelected: this.isSelected, classes: "ML__sqrt-sign", style: this.style }));
    if (!h) return null;
    let p = h.height + h.depth - o;
    p > a.height + a.depth + u && (u = (u + p - (a.height + a.depth)) / 2), h.setTop(h.height - a.height - u);
    let m = this.bind(t, new pe({ firstBaseline: [{ box: new B(a) }, u - 2 * o, { box: s }, o] })), b = M.createBox(new W({ parent: t, mathstyle: "scriptscriptstyle" }), this.above, { type: "ignore" });
    if (!b) {
      let w = new B([h, m], { classes: this.containsCaret ? "ML__contains-caret" : "", type: "inner" });
      return w.setStyle("display", "inline-block"), w.setStyle("height", w.height + w.depth, "em"), this.caret && (w.caret = this.caret), this.bind(t, w);
    }
    let v = new pe({ shift: -0.6 * (Math.max(h.height, m.height) - Math.max(h.depth, m.depth)), children: [{ box: b }] }), g = new B([new B(v, { classes: "ML__sqrt-index", type: "ignore" }), h, m], { type: "inner", classes: this.containsCaret ? "ML__contains-caret" : "" });
    return g.height = h.height, g.depth = h.depth, this.caret && (g.caret = this.caret), this.bind(t, g);
  }
}, i1 = class extends B {
  constructor(e) {
    super(null, { type: "skip" }), this._width = e;
  }
  toMarkup() {
    return `<span style="display:inline-block;width:${Math.ceil(this.width * 100) / 100}em"></span>`;
  }
};
function Rn(e, t) {
  if (!e.parent) return;
  let i = e.parent.children, r = i.indexOf(e), a = r - 1;
  for (; a >= 0 && i[a].type === "ignore"; ) a -= 1;
  if (a < 0 && e.parent.parent && e.parent.type === "lift") {
    Rn(e.parent, t);
    return;
  }
  r > 0 && i[r - 1].type === "skip" ? i[r - 1].width += t : i.splice(r, 0, new i1(t));
}
var r1 = { ord: { op: 3, bin: 4, rel: 5, inner: 3 }, op: { ord: 3, op: 3, rel: 5, inner: 3 }, bin: { ord: 4, op: 4, open: 4, inner: 4 }, rel: { ord: 5, op: 5, open: 5, inner: 5 }, close: { op: 3, bin: 4, rel: 5, inner: 3 }, punct: { ord: 3, op: 3, rel: 3, open: 3, punct: 3, inner: 3 }, inner: { ord: 3, op: 3, bin: 4, rel: 5, open: 3, punct: 3, inner: 3 } }, a1 = { ord: { op: 3 }, op: { ord: 3, op: 3 }, close: { op: 3 }, inner: { op: 3 } };
function n1(e) {
  ta(e, (t, i) => {
    i.type === "bin" && (!t || /^(middle|bin|op|rel|open|punct)$/.test(t.type)) && (i.type = "ord"), (t == null ? void 0 : t.type) === "bin" && /^(rel|close|punct)$/.test(i.type) && (t.type = "ord"), i.type !== "ignore" && (t = i);
  });
}
function xa(e, t) {
  if (!e.children) return e;
  let i = e.children;
  n1(i);
  let r = t.getRegisterAsEm("thinmuskip"), a = t.getRegisterAsEm("medmuskip"), n = t.getRegisterAsEm("thickmuskip");
  return ta(i, (o, l) => {
    var s, u, c;
    if (!o) return;
    let d = o.type, h = l.isTight ? (s = a1[d]) != null ? s : null : (u = r1[d]) != null ? u : null, p = (c = h == null ? void 0 : h[l.type]) != null ? c : null;
    p === 3 && Rn(l, r), p === 4 && Rn(l, a), p === 5 && Rn(l, n);
  }), e;
}
function ta(e, t, i = void 0) {
  if (!e) return i;
  e = [...e];
  for (let r of e) r.type === "lift" ? i = ta(r.children, t, i) : r.type === "ignore" ? ta(r.children, t) : (t(i, r), ta(r.children, t), i = r);
  return i;
}
var Bs = class ip extends M {
  constructor(t) {
    super({ type: "tooltip", command: t.command, mode: t.mode, style: t.style, body: t.body, displayContainsHighlight: !0 }), this.tooltip = new M({ type: "root", mode: t.content, body: t.tooltip, style: {} }), this.skipBoundary = !0, this.captureSelection = !1;
  }
  static fromJson(t) {
    return new ip(y(f({}, t), { tooltip: ii(t.tooltip) }));
  }
  toJson() {
    var t;
    let i = (t = this.tooltip.body) == null ? void 0 : t.filter((r) => r.type !== "first").map((r) => r.toJson());
    return y(f({}, super.toJson()), { tooltip: i });
  }
  render(t) {
    let i = M.createBox(t, this.body);
    if (!i) return null;
    let r = new W({ parent: t, mathstyle: "displaystyle" }, { fontSize: _s }), a = fo(xa(new B(this.tooltip.render(r), { classes: "ML__tooltip-content" }), r)), n = new B([a, i], { classes: "ML__tooltip-container" });
    return this.caret && (n.caret = this.caret), this.bind(t, n);
  }
}, qi = class rp extends M {
  constructor(t, i) {
    super(y(f({}, i), { type: "operator", isFunction: i == null ? void 0 : i.isFunction })), this.value = t, this.variant = i == null ? void 0 : i.variant, this.variantStyle = i == null ? void 0 : i.variantStyle, this.subsupPlacement = i == null ? void 0 : i.limits;
  }
  static fromJson(t) {
    return new rp(t.symbol, t);
  }
  toJson() {
    let t = super.toJson();
    return this.variant && (t.variant = this.variant), this.variantStyle && (t.variantStyle = this.variantStyle), this.subsupPlacement && (t.limits = this.subsupPlacement), this.value && (t.symbol = this.value), t;
  }
  render(t) {
    var i;
    let r = new B(this.value, { type: "op", mode: "math", maxFontSize: t.scalingFactor, style: { variant: this.variant, variantStyle: this.variantStyle }, isSelected: this.isSelected, letterShapeStyle: t.letterShapeStyle }), a = r;
    if (this.superscript || this.subscript) {
      let n = (i = this.subsupPlacement) != null ? i : "auto";
      a = n === "over-under" || n === "auto" && t.isDisplayStyle ? this.attachLimits(t, { base: r }) : this.attachSupsub(t, { base: r });
    }
    return new B(this.bind(t, a), { type: "op", caret: this.caret, isSelected: this.isSelected, classes: "ML__op-group" }).wrap(t);
  }
  _serialize(t) {
    if (!(t.expandMacro || t.skipStyles || t.skipPlaceholders) && typeof this.verbatimLatex == "string") return this.verbatimLatex;
    let i = ve(this.command, this.mode);
    if (i != null && i.serialize) return i.serialize(this, t);
    let r = [this.command];
    return this.explicitSubsupPlacement && (this.subsupPlacement === "over-under" && r.push("\\limits"), this.subsupPlacement === "adjacent" && r.push("\\nolimits"), this.subsupPlacement === "auto" && r.push("\\displaylimits")), r.push(this.supsubToLatex(t)), N(r);
  }
};
function ii(e) {
  if (xe(e)) return e.map((r) => ii(r));
  if (typeof e == "string") return M.fromJson(e);
  e = f({}, e);
  for (let r of _r) e[r] && (e[r] = ii(e[r]));
  e.args && (e.args = o1(e.args)), e.array && (e.array = ii(e.array));
  let t = e.type, i;
  t === "accent" && (i = yo.fromJson(e)), t === "array" && (i = q.fromJson(e)), t === "box" && (i = ai.fromJson(e)), t === "chem" && (i = Ih.fromJson(e)), t === "composition" && (i = Mh.fromJson(e)), t === "delim" && (i = Rh.fromJson(e)), t === "enclose" && (i = ya.fromJson(e)), t === "error" && (i = Mi.fromJson(e)), t === "extensible-symbol" && (i = As.fromJson(e)), t === "genfrac" && (i = li.fromJson(e)), t === "group" && (i = Lh.fromJson(e)), t === "latex" && (i = ye.fromJson(e)), t === "latexgroup" && (i = ea.fromJson(e)), t === "leftright" && (i = se.fromJson(e)), t === "macro" && (i = Bh.fromJson(e)), t === "macro-argument" && (i = Yf.fromJson(e)), t === "operator" && (i = qi.fromJson(e)), t === "overlap" && (i = Ri.fromJson(e)), t === "overunder" && (i = Ge.fromJson(e)), t === "placeholder" && (i = Ve.fromJson(e)), t === "prompt" && (i = zh.fromJson(e)), t === "phantom" && (i = Cr.fromJson(e)), t === "sizeddelim" && (i = Vh.fromJson(e)), t === "spacing" && (i = va.fromJson(e)), t === "subsup" && (i = _o.fromJson(e)), t === "surd" && (i = ep.fromJson(e)), t === "text" && (i = Sr.fromJson(e)), t === "tooltip" && (i = Bs.fromJson(e)), i || (i = M.fromJson(e));
  for (let r of _r) e[r] && i.setChildren(e[r], r);
  return e.verbatimLatex !== void 0 && (i.verbatimLatex = e.verbatimLatex), e.subsupPlacement && (i.subsupPlacement = e.subsupPlacement), e.explicitSubsupPlacement && (i.explicitSubsupPlacement = !0), e.isFunction && (i.isFunction = !0), e.skipBoundary && (i.skipBoundary = !0), e.captureSelection && (i.captureSelection = !0), i;
}
function o1(e) {
  if (e) {
    if (typeof e == "string") return e;
    if (Array.isArray(e)) return e.map((t) => t === "<null>" ? null : typeof t == "object" && "group" in t ? { group: t.group.map((i) => ii(i)) } : typeof t == "object" && "atoms" in t ? t.atoms.map((i) => ii(i)) : t);
  }
}
function Ts(e, t) {
  !e || !t || (xe(e) ? e.forEach((i) => Ts(i, t)) : typeof e == "object" && e.applyStyle(t, { unstyledOnly: !0 }));
}
function Xl(e, t, i, r) {
  function a(o, l) {
    for (let s of n) if (s.style[o] !== l) return !1;
    return !0;
  }
  if (t = e.normalizeRange(t), t[0] === t[1]) return !1;
  let n = e.getAtoms(t, { includeChildren: !0 });
  r.operation === "toggle" && (i.color && a("color", i.color) && (i.color = "none", delete i.verbatimColor), i.backgroundColor && a("backgroundColor", i.backgroundColor) && (i.backgroundColor = "none", delete i.verbatimBackgroundColor), i.fontFamily && a("fontFamily", i.fontFamily) && (i.fontFamily = "none"), i.fontSeries && a("fontSeries", i.fontSeries) && (i.fontSeries = "auto"), i.fontShape && a("fontShape", i.fontShape) && (i.fontShape = "auto"), i.fontSize && a("fontSize", i.fontSize) && (i.fontSize = _s), i.variant && a("variant", i.variant) && (i.variant = "normal"), i.variantStyle && a("variantStyle", i.variantStyle) && (i.variantStyle = ""));
  for (let o of n) o.applyStyle(i);
  return !0;
}
function l1(e) {
  return { up: "italic", bold: "bolditalic", italic: "italic", bolditalic: "bolditalic", "": "italic" }[e ?? ""];
}
function wo(e) {
  return { up: "up", bold: "bold", italic: void 0, bolditalic: "bold", "": void 0 }[e ?? ""];
}
var Hd = { acute: 714, grave: 715, dot: 729, ddot: 168, dddot: 8411, ddddot: 8412, mathring: 730, tilde: 126, bar: 713, breve: 728, check: 711, hat: 94, vec: 8407 };
S(Object.keys(Hd), "{body:auto}", { createAtom: (e) => new yo(y(f({}, e), { body: T(e.args[0]), accentChar: Hd[e.command.slice(1)] })) });
S(["widehat", "widecheck", "widetilde"], "{body:auto}", { createAtom: (e) => {
  let t = U0(T(e.args[0]));
  return new yo(y(f({}, e), { body: T(e.args[0]), svgAccent: e.command.slice(1) + (t.length > 5 ? "4" : ["1", "1", "2", "2", "3", "3"][t.length]) }));
} });
S(["overarc", "overparen", "wideparen"], "{body:auto}", { createAtom: (e) => new yo(y(f({}, e), { body: T(e.args[0]), svgAccent: "overarc" })) });
S(["underarc", "underparen"], "{body:auto}", { createAtom: (e) => new Ge(y(f({}, e), { body: T(e.args[0]), svgBelow: "underarc" })) });
S("utilde", "{body:auto}", { createAtom: (e) => {
  let t = T(e.args[0]), i = U0(t), r = "widetilde" + (i.length > 5 ? "4" : ["1", "1", "2", "2", "3", "3"][i.length]);
  return new Ge(y(f({}, e), { body: t, svgBelow: r, boxType: ba(t) }));
} });
S("^", "{:string}", { createAtom: (e) => {
  var t;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: e.args[0] && (t = { a: "â", e: "ê", i: "î", o: "ô", u: "û", A: "Â", E: "Ê", I: "Î", O: "Ô", U: "Û" }[e.args[0]]) != null ? t : "^" }));
} });
S("`", "{:string}", { createAtom: (e) => {
  var t;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: e.args[0] && (t = { a: "à", e: "è", i: "ì", o: "ò", u: "ù", A: "À", E: "È", I: "Ì", O: "Ò", U: "Ù" }[e.args[0]]) != null ? t : "`" }));
} });
S("'", "{:string}", { createAtom: (e) => {
  var t;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: e.args[0] && (t = { a: "á", e: "é", i: "í", o: "ó", u: "ú", A: "Á", E: "É", I: "Í", O: "Ó", U: "Ú" }[e.args[0]]) != null ? t : "'" }));
} });
S('"', "{:string}", { createAtom: (e) => {
  var t, i;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: (t = e.args) != null && t[0] ? (i = { a: "ä", e: "ë", i: "ï", o: "ö", u: "ü", A: "Ä", E: "Ë", I: "Ë", O: "Ö", U: "Ü" }[e.args[0]]) != null ? i : '"' + e.args[0] : '"' }));
} });
S(".", "{:string}", { createAtom: (e) => {
  var t, i;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: (t = e.args) != null && t[0] ? (i = { a: "ȧ", e: "ė", i: "̇i", o: "ȯ", u: "̇u", A: "Ȧ", E: "Ė", I: "İ", O: "Ȯ", U: "̇U" }[e.args[0]]) != null ? i : "." + e.args[0] : "." }));
} });
S("=", "{:string}", { createAtom: (e) => {
  var t, i;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: (t = e.args) != null && t[0] ? (i = { a: "ā", e: "ē", i: "ī", o: "ō", u: "ū", A: "Ā", E: "Ē", I: "Ī", O: "Ō", U: "Ū" }[e.args[0]]) != null ? i : "=" + e.args[0] : "=" }));
} });
S("~", "{:string}", { createAtom: (e) => {
  var t;
  return new M(y(f({ type: "mord" }, e), { isFunction: !1, limits: "adjacent", value: e.args[0] && (t = { n: "ñ", N: "Ñ", a: "ã", o: "õ", A: "Ã", O: "Õ" }[e.args[0]]) != null ? t : "´" }));
} });
S("c", "{:string}", { createAtom: (e) => {
  var t;
  return new M(y(f({}, e), { type: "mord", isFunction: !1, limits: "adjacent", value: e.args[0] && (t = { c: "ç", C: "Ç" }[e.args[0]]) != null ? t : "" }));
} });
var s1 = /* @__PURE__ */ new Set(["downdiagonalstrike", "updiagonalstrike", "verticalstrike", "horizontalstrike", "updiagonalarrow", "right", "bottom", "left", "top", "circle", "roundedbox", "madruwb", "actuarial", "box", "phasorangle", "longdiv"]);
function u1(e, t) {
  let i = [], r = 0, a = !1, n = "";
  for (let o of e) o === '"' ? a = !a : !a && o === "(" ? r += 1 : !a && o === ")" && (r = Math.max(0, r - 1)), o === t && r === 0 && !a ? (n.length > 0 && i.push(n), n = "") : n += o;
  return n.length > 0 && i.push(n), i;
}
S("enclose", "{notation:string}[style:string]{body:auto}", { createAtom: (e) => {
  var t, i;
  let r = e.args, a = { strokeColor: "currentColor", strokeWidth: "", strokeStyle: "solid", backgroundcolor: "transparent", padding: "auto", shadow: "none", svgStrokeStyle: void 0, borderStyle: void 0, style: (t = e.style) != null ? t : {} };
  if (r[1]) {
    let o = u1(r[1], ",");
    for (let l of o) {
      let s = l.match(/^\s*([a-z]*)\s*=\s*"(.*)"\s*$/);
      if (s) s[1] === "mathbackground" ? a.backgroundcolor = s[2] : s[1] === "mathcolor" ? a.strokeColor = s[2] : s[1] === "padding" ? a.padding = s[2] : s[1] === "shadow" && (a.shadow = s[2]);
      else {
        let u = l.match(/\s*(\S+)\s+(\S+)\s+(.*)/);
        u && (a.strokeWidth = u[1], a.strokeStyle = u[2], a.strokeColor = u[3]);
      }
    }
    a.strokeStyle === "dashed" ? a.svgStrokeStyle = "5,5" : a.strokeStyle === "dotted" && (a.svgStrokeStyle = "1,5");
  }
  a.borderStyle = `${a.strokeWidth} ${a.strokeStyle} ${a.strokeColor}`;
  let n = {};
  return ((i = r[0]) != null ? i : "").split(/[, ]/).filter((o) => o.length > 0).forEach((o) => {
    let l = o.toLowerCase();
    s1.has(l) && (n[l] = !0);
  }), new ya(e.command, T(r[2]), n, a);
} });
S("cancel", "{body:auto}", { createAtom: (e) => {
  var t;
  return new ya(e.command, T(e.args[0]), { updiagonalstrike: !0 }, { strokeColor: "currentColor", strokeWidth: "", strokeStyle: "solid", borderStyle: "1px solid currentColor", backgroundcolor: "transparent", padding: "auto", shadow: "none", style: (t = e.style) != null ? t : {} });
} });
S("bcancel", "{body:auto}", { createAtom: (e) => {
  var t;
  return new ya(e.command, T(e.args[0]), { downdiagonalstrike: !0 }, { strokeColor: "currentColor", strokeWidth: "", strokeStyle: "solid", borderStyle: "1px solid currentColor", backgroundcolor: "transparent", padding: "auto", shadow: "none", style: (t = e.style) != null ? t : {} });
} });
S("xcancel", "{body:auto}", { createAtom: (e) => {
  var t;
  return new ya(e.command, T(e.args[0]), { updiagonalstrike: !0, downdiagonalstrike: !0 }, { strokeColor: "currentColor", strokeWidth: "", strokeStyle: "solid", borderStyle: "1px solid currentColor", backgroundcolor: "transparent", padding: "auto", shadow: "none", style: (t = e.style) != null ? t : {} });
} });
vs(["math", "displaymath"], $e);
vs("center", $e);
At(["multline", "multline*"], "", $e);
S("displaylines", "", { parse: (e) => {
  if (e.skipWhitespace(), !e.match("<{>")) return [];
  let t = [], i = [];
  e.mathlist.length > 0 && t.push([e.mathlist]), e.beginContext({ tabular: !0, root: !0 });
  do {
    if (e.end() || e.match("<}>")) break;
    e.matchColumnSeparator() || e.matchRowSeparator() ? (t.push([i]), i = []) : i.push(...e.scan((a) => ["<}>", "&", "\\cr", "\\\\", "\\tabularnewline"].includes(a)));
  } while (!0);
  e.endContext(), t.push([i]);
  let r = e.scan();
  return r.length > 0 && t.push([r]), t;
}, createAtom: (e) => new q("lines", e.args, [], { leftDelim: ".", rightDelim: ".", columns: [{ align: "l" }], classes: ["ML__multiline_environment"], isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1 }) });
At("split", "", $e);
At(["gather", "gather*", "gathered"], "", $e);
At(["equation", "equation*", "subequations"], "", $e);
vs(["align", "align*", "eqnarray"], $e, { tabular: !0 });
At(["aligned"], "", $e);
At("array", "{columns:colspec}", (e, t, i, r) => new q(e, t, i, { columns: r[0], mathstyleName: "textstyle" }));
At(["matrix", "pmatrix", "bmatrix", "Bmatrix", "vmatrix", "Vmatrix", "matrix*", "pmatrix*", "bmatrix*", "Bmatrix*", "vmatrix*", "Vmatrix*"], "[columns:colspec]", $e);
At(["smallmatrix", "smallmatrix*"], "[columns:colspec]", $e);
At(["cases", "dcases", "rcases"], "", $e);
function $e(e, t = [[[]]], i = [], r = [], a) {
  switch (e) {
    case "math":
      return new q(e, t, i, { mathstyleName: "textstyle", isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1, maxRows: 1 });
    case "displaymath":
      return new q(e, t, i, { mathstyleName: "textstyle", isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1, maxRows: 1 });
    case "center":
      return new q(e, t, i, { columns: [{ align: "c" }], classes: ["ML__center_environment"], isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1, maxRows: 1 });
    case "multline":
    case "multline*":
      return new q(e, t, i, { columns: [{ align: "m" }], leftDelim: ".", rightDelim: ".", isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1 });
    case "split":
      return new q(e, t, i, { columns: [{ align: "r" }, { align: "l" }], minColumns: 2, minRows: 1, isRoot: !1 });
    case "gather":
    case "gather*":
      return new q(e, t, i, { columns: [{ gap: 0.25 }, { align: "c" }, { gap: 0 }], minColumns: 1, maxColumns: 1, minRows: 1, isRoot: !0, classes: ["ML__gather_environment"] });
    case "gathered":
      return new q(e, t, i, { columns: [{ gap: 0.25 }, { align: "c" }, { gap: 0 }], minColumns: 1, maxColumns: 1, minRows: 1 });
    case "equation":
    case "equation*":
    case "subequations":
      return new q(e, t, i, { columns: [{ align: "c" }], isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1 });
    case "aligned": {
      let n = 0;
      for (let s of t) n = Math.max(n, s.length);
      let o = [{ gap: 0 }, { align: "r" }, { gap: 0.25 }, { align: "l" }], l = 2;
      for (; l < n; ) o.push({ gap: 1 }, { align: "r" }, { gap: 0.25 }, { align: "l" }), l += 2;
      return o.push({ gap: 0 }), new q(e, t, i, { arraycolsep: 0, columns: o, minColumns: 2, minRows: 1, isRoot: e !== "aligned" });
    }
    case "eqnarray":
      return new q(e, t, i, { arraycolsep: 0, columns: [{ gap: 0 }, { align: "r" }, { align: "c" }, { align: "l" }], minColumns: 3, maxColumns: 3, minRows: 1, isRoot: !0, classes: ["ML__eqnarray_environment"] });
    case "align":
    case "align*":
      return new q(e, t, i, { arraycolsep: 0, columns: [{ gap: 0 }, { align: "r" }, { gap: 0.25 }, { align: "l" }], minColumns: 2, maxColumns: 2, minRows: 1, isRoot: !0, classes: ["ML__align_environment"] });
    case "pmatrix":
    case "pmatrix*":
      return new q(e, t, i, { mathstyleName: "textstyle", leftDelim: "(", rightDelim: ")", columns: yi(r[0], a) });
    case "bmatrix":
    case "bmatrix*":
      return new q(e, t, i, { mathstyleName: "textstyle", leftDelim: "[", rightDelim: "]", columns: yi(r[0], a) });
    case "Bmatrix":
    case "Bmatrix*":
      return new q(e, t, i, { mathstyleName: "textstyle", leftDelim: "\\lbrace", rightDelim: "\\rbrace", columns: yi(r[0], a) });
    case "vmatrix":
    case "vmatrix*":
      return new q(e, t, i, { mathstyleName: "textstyle", leftDelim: "\\vert", rightDelim: "\\vert", columns: yi(r[0], a) });
    case "Vmatrix":
    case "Vmatrix*":
      return new q(e, t, i, { mathstyleName: "textstyle", leftDelim: "\\Vert", rightDelim: "\\Vert", columns: yi(r[0], a) });
    case "matrix":
    case "matrix*":
      return new q(e, t, i, { mathstyleName: "textstyle", leftDelim: ".", rightDelim: ".", columns: yi(r == null ? void 0 : r[0], a) });
    case "smallmatrix":
    case "smallmatrix*":
      return new q(e, t, i, { mathstyleName: "scriptstyle", columns: yi(r == null ? void 0 : r[0], a), colSeparationType: "small", arraystretch: 0.5 });
    case "cases":
    case "dcases":
      return new q(e, t, i, { mathstyleName: e === "dcases" ? "displaystyle" : "textstyle", arraystretch: 1.2, leftDelim: "\\lbrace", rightDelim: ".", columns: Wd() });
    case "rcases":
      return new q(e, t, i, { arraystretch: 1.2, leftDelim: ".", rightDelim: "\\rbrace", columns: Wd() });
    case "lines":
      return new q(e, t, i, { leftDelim: ".", rightDelim: ".", columns: [{ align: "l" }], isRoot: !0, minColumns: 1, maxColumns: 1, minRows: 1 });
  }
  return new q(e, t, i, { mathstyleName: "textstyle" });
}
function yi(e, t = 10) {
  return e ?? Array(t).fill({ align: "c" });
}
function Wd(e = 10) {
  let t = [];
  for (let i = 0; i < e; i++) i > 0 && t.push({ gap: 1 }), t.push({ align: "l" });
  return t;
}
S(["overrightarrow", "overleftarrow", "Overrightarrow", "overleftharpoon", "overrightharpoon", "overleftrightarrow", "overlinesegment", "overgroup"], "{:auto}", { createAtom: (e) => {
  var t;
  return new Ge(y(f({}, e), { body: T((t = e.args) == null ? void 0 : t[0]), skipBoundary: !1, supsubPlacement: "over-under", paddedBody: !0, boxType: "rel", svgAbove: e.command.slice(1) }));
} });
S("overbrace", "{:auto}", { createAtom: (e) => new Ge(y(f({}, e), { body: T(e.args[0]), skipBoundary: !1, supsubPlacement: "over-under", paddedBody: !0, boxType: "ord", svgAbove: e.command.slice(1) })) });
S(["underrightarrow", "underleftarrow", "underleftrightarrow", "underlinesegment", "undergroup"], "{:auto}", { createAtom: (e) => new Ge(y(f({}, e), { body: T(e.args[0]), skipBoundary: !1, supsubPlacement: "over-under", paddedBody: !0, boxType: "rel", svgBelow: e.command.slice(1) })) });
S(["underbrace"], "{:auto}", { createAtom: (e) => new Ge(y(f({}, e), { body: T(e.args[0]), skipBoundary: !1, supsubPlacement: "over-under", paddedBody: !0, boxType: "ord", svgBelow: e.command.slice(1) })) });
S(["xrightarrow", "longrightarrow", "xleftarrow", "longleftarrow", "xRightarrow", "xLeftarrow", "xleftharpoonup", "xleftharpoondown", "xrightharpoonup", "xrightharpoondown", "xlongequal", "xtwoheadleftarrow", "xtwoheadrightarrow", "xleftrightarrow", "longleftrightarrow", "xLeftrightarrow", "xrightleftharpoons", "longrightleftharpoons", "xleftrightharpoons", "xhookleftarrow", "xhookrightarrow", "xmapsto", "xtofrom", "xleftrightarrows", "longleftrightarrows", "xRightleftharpoons", "longRightleftharpoons", "xLeftrightharpoons", "longLeftrightharpoons"], "[:auto]{:auto}", { createAtom: (e) => {
  var t, i, r, a, n;
  return new Ge(y(f({}, e), { svgBody: e.command.slice(1), above: ((i = T((t = e.args) == null ? void 0 : t[1])) == null ? void 0 : i.length) === 0 ? void 0 : T((r = e.args) == null ? void 0 : r[1]), below: (n = T((a = e.args) == null ? void 0 : a[0])) != null ? n : null, skipBoundary: !1, supsubPlacement: "over-under", paddedBody: !0, paddedLabels: !0, boxType: "rel" }));
}, serialize: (e, t) => e.command + (e.hasEmptyBranch("below") ? "" : `[${e.belowToLatex(t)}]`) + `{${e.aboveToLatex(t)}}${e.supsubToLatex(t)}` });
S(["arccos", "arcsin", "arctan", "arctg", "arcctg", "arg", "ch", "cos", "cosh", "cot", "cotg", "coth", "ctg", "cth", "csc", "cosec", "deg", "dim", "exp", "gcd", "hom", "inf", "ker", "lb", "lg", "ln", "log", "Pr", "sec", "sh", "sin", "sinh", "sup", "tan", "tanh", "tg", "th", "arcsec", "arccsc", "arsinh", "arcosh", "artanh", "arcsech", "arccsch"], "", { isFunction: !0, ifMode: "math", createAtom: (e) => new qi(e.command.slice(1), y(f({}, e), { limits: "adjacent", isFunction: !0, variant: "main", variantStyle: "up" })) });
S(["liminf", "limsup"], "", { ifMode: "math", createAtom: (e) => new qi({ "\\liminf": "lim inf", "\\limsup": "lim sup" }[e.command], y(f({}, e), { limits: "over-under", variant: "main" })) });
S(["lim", "mod"], "", { ifMode: "math", createAtom: (e) => new qi(e.command.slice(1), y(f({}, e), { limits: "over-under", variant: "main" })) });
S(["det", "max", "min"], "", { ifMode: "math", isFunction: !0, createAtom: (e) => new qi(e.command.slice(1), y(f({}, e), { limits: "over-under", isFunction: !0, variant: "main" })) });
S("ang", "{:math}", { ifMode: "math", createAtom: (e) => new M(y(f({}, e), { body: T(e.args[0]) })), serialize: (e, t) => `\\ang{${e.bodyToLatex(t)}}`, render: (e, t) => {
  let i = e.createBox(t), r = i.caret;
  i.caret = void 0;
  let a = new B("°", { style: y(f({}, e.style), { variant: "normal", variantStyle: "up" }) });
  return new B([i, a], { type: "inner", isSelected: e.isSelected, caret: r });
} });
S("sqrt", "[index:auto]{radicand:expression}", { ifMode: "math", createAtom: (e) => new ep(y(f({}, e), { body: T(e.args[1]), index: e.args[0] ? T(e.args[0]) : void 0 })) });
S(["frac", "dfrac", "tfrac", "binom", "dbinom", "tbinom"], "{:expression}{:expression}", { ifMode: "math", createAtom: (e) => {
  let t = f({}, e), i = e.command, r = e.args;
  switch (i) {
    case "\\dfrac":
    case "\\frac":
    case "\\tfrac":
      t.hasBarLine = !0;
      break;
    case "\\atopfrac":
      t.hasBarLine = !1;
      break;
    case "\\dbinom":
    case "\\binom":
    case "\\tbinom":
      t.hasBarLine = !1, t.leftDelim = "(", t.rightDelim = ")";
      break;
    case "\\cfrac":
      t.hasBarLine = !0, t.continuousFraction = !0;
      break;
  }
  switch (i) {
    case "\\dfrac":
    case "\\dbinom":
      t.mathstyleName = "displaystyle";
      break;
    case "\\tfrac":
    case "\\tbinom":
      t.mathstyleName = "textstyle";
      break;
  }
  return new li(r[0] ? T(r[0]) : [new Ve()], r[1] ? T(r[1]) : [new Ve()], t);
}, serialize: (e, t) => {
  let i = e.aboveToLatex(t), r = e.belowToLatex(t);
  return /^[0-9]$/.test(i) && /^[0-9]$/.test(r) ? `${e.command}${i}${r}` : Q(e.command, i, r);
} });
S(["cfrac"], "[:string]{:expression}{:expression}", { ifMode: "math", createAtom: (e) => {
  let t = f({}, e), i = e.args;
  return t.hasBarLine = !0, t.continuousFraction = !0, i[0] === "r" && (t.align = "right"), i[0] === "l" && (t.align = "left"), new li(i[1] ? T(i[1]) : [new Ve()], i[2] ? T(i[2]) : [new Ve()], t);
}, serialize: (e, t) => {
  let i = e.aboveToLatex(t), r = e.belowToLatex(t);
  return Q(e.command, i, r);
} });
var Ud = ["displaystyle", "textstyle", "scriptstyle", "scriptscriptstyle"];
S("genfrac", "{left-delim:delim}{right-delim:delim}{thickness:value}{mathstyle:string}{numerator:expression}{denominator:expression}", { ifMode: "math", createAtom: (e) => {
  let [t, i, r, a, n, o] = e.args, l = f({}, e);
  t && t !== "." && (l.leftDelim = t), i && i !== "." && (l.rightDelim = i), r ? (l.barThickness = r, l.hasBarLine = !c1(r)) : l.hasBarLine = !0;
  let s = a == null ? void 0 : a.trim();
  return s && /^[0-3]$/.test(s) && (l.mathstyleName = Ud[Number(s)]), new li(n ? T(n) : [new Ve()], o ? T(o) : [new Ve()], l);
}, serialize: (e, t) => {
  var i, r, a;
  let n = e.mathstyleName ? Ud.indexOf(e.mathstyleName) : -1;
  return Q(e.command, (i = e.leftDelim) != null ? i : "", (r = e.rightDelim) != null ? r : "", (a = be(e.barThickness)) != null ? a : "", n >= 0 ? n.toString() : "", e.aboveToLatex(t), e.belowToLatex(t));
} });
function c1(e) {
  return "dimension" in e ? e.dimension === 0 : "glue" in e ? e.glue.dimension === 0 : "number" in e ? e.number === 0 : "string" in e ? parseFloat(e.string) === 0 : !1;
}
S(["brace", "brack"], "", { infix: !0, createAtom: (e) => new li(T(e.args[0]), T(e.args[1]), y(f({}, e), { hasBarLine: !1, leftDelim: e.command === "\\brace" ? "\\lbrace" : "\\lbrack", rightDelim: e.command === "\\brace" ? "\\rbrace" : "\\rbrack" })), serialize: (e, t) => N([e.aboveToLatex(t), e.command, e.belowToLatex(t)]) });
S(["over", "atop", "choose"], "", { infix: !0, createAtom: (e) => {
  let t, i, r = e.args;
  return e.command === "\\choose" && (t = "(", i = ")"), new li(T(r[0]), T(r[1]), y(f({}, e), { hasBarLine: e.command === "\\over", leftDelim: t, rightDelim: i }));
}, serialize: (e, t) => N([e.aboveToLatex(t), e.command, e.belowToLatex(t)]) });
S(["overwithdelims", "atopwithdelims"], "{numer:auto}{denom:auto}{left-delim:delim}{right-delim:delim}", { infix: !0, createAtom: (e) => {
  var t, i;
  let r = e.args;
  return new li(T(r[0]), T(r[1]), y(f({}, e), { leftDelim: (t = r[2]) != null ? t : ".", rightDelim: (i = r[3]) != null ? i : ".", hasBarLine: !1 }));
}, serialize: (e, t) => `${e.aboveToLatex(t)} ${e.command}${e.leftDelim}${e.rightDelim}${e.belowToLatex(t)}` });
S("pdiff", "{numerator}{denominator}", { ifMode: "math", createAtom: (e) => new li(T(e.args[0]), T(e.args[1]), y(f({}, e), { hasBarLine: !0, numerPrefix: "∂", denomPrefix: "∂" })), serialize: (e, t) => N([e.aboveToLatex(t), e.command, e.belowToLatex(t)]) });
S(["sum", "prod", "bigcup", "bigcap", "coprod", "bigvee", "bigwedge", "biguplus", "bigotimes", "bigoplus", "bigodot", "bigsqcup", "intop"], "", { ifMode: "math", createAtom: (e) => new As({ coprod: "∐", bigvee: "⋁", bigwedge: "⋀", biguplus: "⨄", bigcap: "⋂", bigcup: "⋃", intop: "∫", prod: "∏", sum: "∑", bigotimes: "⨂", bigoplus: "⨁", bigodot: "⨀", bigsqcup: "⨆", smallint: "∫" }[e.command.slice(1)], y(f({}, e), { limits: "auto", variant: "main" })) });
S("smallint", "", { ifMode: "math", createAtom: (e) => new qi("∫", y(f({}, e), { limits: "adjacent", variant: "main" })) });
var Xd = { int: "∫", iint: "∬", iiint: "∭", oint: "∮", oiint: "∯", oiiint: "∰", intclockwise: "∱", varointclockwise: "∲", ointctrclockwise: "∳", intctrclockwise: "⨑", sqcup: "⊔", sqcap: "⊓", uplus: "⊎", wr: "≀", amalg: "⨿", Cap: "⋒", Cup: "⋓", doublecap: "⋒", doublecup: "⋓" };
S(Object.keys(Xd), "", { ifMode: "math", createAtom: (e) => {
  let t = e.command, i = Xd[t.slice(1)];
  return new As(i, y(f({}, e), { limits: "adjacent", variant: { "⋒": "ams", "⋓": "ams" }[i] }));
} });
S(["Re", "Im"], "", { ifMode: "math", createAtom: (e) => new qi({ "\\Re": "ℜ", "\\Im": "ℑ" }[e.command], y(f({}, e), { limits: "adjacent", isFunction: !0, variant: "fraktur" })) });
S("middle", "{:delim}", { ifMode: "math", createAtom: (e) => {
  var t;
  return new Rh(y(f({}, e), { delim: (t = e.args[0]) != null ? t : "|", size: 1 }));
} });
S("the", "{:value}", { createAtom: (e) => new M(y(f({}, e), { captureSelection: !0, verbatimLatex: null })), render: (e, t) => {
  var i;
  let r = new W({ parent: t }, e.style), a = "";
  e.isSelected && (a += " ML__selected");
  let n = r.evaluate(e.args[0]);
  return new B(((i = be(n)) != null ? i : "").split("").map((o) => new B(o, { type: "ord", classes: a, mode: e.mode, isSelected: e.isSelected, style: f({ variant: "main" }, e.style) })), { type: "lift", style: e.style, caret: e.caret, isSelected: e.isSelected, classes: a }).wrap(r);
}, serialize: (e) => {
  var t;
  return `\\the${(t = be(e.args[0])) != null ? t : "\\relax"}`;
} });
S("mathtip", "{:auto}{:math}", { createAtom: (e) => new Bs(y(f({}, e), { body: T(e.args[0]), tooltip: T(e.args[1]), content: "math" })), serialize: (e, t) => t.skipStyles ? e.bodyToLatex(t) : `\\mathtip{${e.bodyToLatex(t)}}{${M.serialize([e.tooltip], y(f({}, t), { defaultMode: "math" }))}}` });
S("texttip", "{:auto}{:text}", { createAtom: (e) => new Bs(y(f({}, e), { body: T(e.args[0]), tooltip: T(e.args[1]), content: "text" })), serialize: (e, t) => t.skipStyles ? e.bodyToLatex(t) : `\\texttip{${e.bodyToLatex(t)}}{${M.serialize([e.tooltip], y(f({}, t), { defaultMode: "text" }))}}` });
S("error", "{:math}", { createAtom: (e) => new M(y(f({}, e), { body: T(e.args[0]) })), serialize: (e, t) => `\\error{${e.bodyToLatex(t)}}`, render: (e, t) => e.createBox(t, { classes: "ML__error" }) });
S("ensuremath", "{:math}", { createAtom: (e) => new M(y(f({}, e), { body: T(e.args[0]) })), serialize: (e, t) => `${e.command}{${e.bodyToLatex(y(f({}, t), { defaultMode: "math" }))}}` });
S("color", "{:value}", { applyStyle: (e, t, i, r) => {
  var a, n;
  return y(f({}, e), { verbatimColor: (a = be(i[0])) != null ? a : void 0, color: r.toColor((n = i[0]) != null ? n : { string: "red" }) });
} });
S("textcolor", "{:value}{content:auto*}", { applyStyle: (e, t, i, r) => {
  var a, n;
  return y(f({}, e), { verbatimColor: (a = be(i[0])) != null ? a : void 0, color: r.toColor((n = i[0]) != null ? n : { string: "red" }) });
} });
S("boxed", "{content:math}", { createAtom: (e) => new ai(y(f({}, e), { body: T(e.args[0]), framecolor: { string: "black" } })) });
S("colorbox", "{:value}{:text*}", { applyStyle: (e, t, i, r) => {
  var a, n;
  return y(f({}, e), { verbatimBackgroundColor: (a = be(i[0])) != null ? a : void 0, backgroundColor: r.toBackgroundColor((n = i[0]) != null ? n : { string: "yellow" }) });
} });
S("fcolorbox", "{frame-color:value}{background-color:value}{content:text}", { applyMode: "text", createAtom: (e) => {
  var t, i;
  return new ai(y(f({}, e), { body: T(e.args[2]), framecolor: (t = e.args[0]) != null ? t : { string: "blue" }, backgroundcolor: (i = e.args[1]) != null ? i : { string: "yellow" } }));
}, serialize: (e, t) => {
  var i, r;
  return t.skipStyles ? e.bodyToLatex(y(f({}, t), { defaultMode: "text" })) : Q(e.command, (i = be(e.framecolor)) != null ? i : "", (r = be(e.backgroundcolor)) != null ? r : "", e.bodyToLatex(y(f({}, t), { defaultMode: "text" })));
} });
S("bbox", "[:bbox]{body:auto}", { createAtom: (e) => {
  var t;
  let i = e.args[0], r = T(e.args[1]);
  return i ? new ai(y(f({}, e), { body: r, padding: i.padding, border: i.border, backgroundcolor: (t = i.backgroundcolor) != null ? t : void 0 })) : new ai(y(f({}, e), { body: r }));
}, serialize: (e, t) => {
  var i, r;
  if (t.skipStyles) return e.bodyToLatex(t);
  let a = e.command;
  if (Number.isFinite(e.padding) || e.border !== void 0 || e.backgroundcolor !== void 0) {
    let n = [];
    e.padding && n.push((i = be(e.padding)) != null ? i : ""), e.border && n.push(`border: ${e.border}`), e.backgroundcolor && n.push((r = be(e.backgroundcolor)) != null ? r : ""), a += `[${n.join(",")}]`;
  }
  return Q(a, e.bodyToLatex(t));
} });
S(["displaystyle", "textstyle", "scriptstyle", "scriptscriptstyle"], "{:rest}", { createAtom: (e) => new M(y(f({}, e), { body: T(e.args[0]) })), render: (e, t) => {
  let i = new W({ parent: t, mathstyle: e.command.slice(1) }, e.style), r = M.createBox(i, e.body, { type: "lift" });
  return e.caret && (r.caret = e.caret), e.bind(t, r);
}, serialize: (e, t) => t.skipStyles ? e.bodyToLatex(t) : `{${N([e.command, e.bodyToLatex(t)])}}` });
S(["tiny", "scriptsize", "footnotesize", "small", "normalsize", "large", "Large", "LARGE", "huge", "Huge"], "", { applyStyle: (e, t) => y(f({}, e), { fontSize: { "\\tiny": 1, "\\scriptsize": 2, "\\footnotesize": 3, "\\small": 4, "\\normalsize": 5, "\\large": 6, "\\Large": 7, "\\LARGE": 8, "\\huge": 9, "\\Huge": 10 }[t] }) });
S("fontseries", "{:string}", { ifMode: "text", applyStyle: (e, t, i) => {
  var r;
  return y(f({}, e), { fontSeries: (r = i[0]) != null ? r : "auto" });
} });
S("fontshape", "{:string}", { ifMode: "text", applyStyle: (e, t, i) => {
  var r;
  return y(f({}, e), { fontShape: (r = i[0]) != null ? r : "auto" });
} });
S("fontfamily", "{:string}", { ifMode: "text", applyStyle: (e, t, i) => {
  var r;
  return y(f({}, e), { fontFamily: (r = i[0]) != null ? r : "roman" });
} });
S("selectfont", "", { ifMode: "text", applyStyle: (e) => e });
S("bf", "{:rest*}", { applyStyle: (e) => y(f({}, e), { fontSeries: "b", fontShape: "n", fontFamily: "roman" }) });
S(["boldsymbol", "bm", "bold"], "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variantStyle: "bold" }) });
S("bfseries", "{:rest*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontSeries: "b" }) });
S("mdseries", "{:rest*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontSeries: "m" }) });
S("upshape", "{:rest*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "n" }) });
S("slshape", "{:rest*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "sl" }) });
S("scshape", "{:rest*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "sc" }) });
S("textbf", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontSeries: "b" }) });
S("textmd", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontSeries: "m" }) });
S("textup", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "n" }) });
S("textnormal", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "n", fontSeries: "m" }) });
S("textsl", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "sl" }) });
S("textit", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "it" }) });
S("textsc", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontShape: "sc" }) });
S("textrm", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontFamily: "roman" }) });
S("textsf", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontFamily: "sans-serif" }) });
S("texttt", "{:text*}", { applyMode: "text", applyStyle: (e) => y(f({}, e), { fontFamily: "monospace" }) });
S("mathbf", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "normal", variantStyle: "bold" }) });
S("mathit", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "main", variantStyle: "italic" }) });
S("mathnormal", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "normal", variantStyle: "italic" }) });
S("mathbfit", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "main", variantStyle: "bolditalic" }) });
S("mathrm", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "normal", variantStyle: "up" }) });
S("mathsf", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "sans-serif", variantStyle: "up" }) });
S("mathtt", "{:math*}", { applyMode: "math", applyStyle: (e) => y(f({}, e), { variant: "monospace", variantStyle: "up" }) });
S("it", "{:rest*}", { applyStyle: (e) => y(f({}, e), { fontSeries: "m", fontShape: "it", fontFamily: "roman", variantStyle: "italic" }) });
S("rmfamily", "{:rest*}", { applyStyle: (e) => y(f({}, e), { fontFamily: "roman" }) });
S("sffamily", "{:rest*}", { applyStyle: (e) => y(f({}, e), { fontFamily: "sans-serif" }) });
S("ttfamily", "{:rest*}", { applyStyle: (e) => y(f({}, e), { fontFamily: "monospace" }) });
S(["Bbb", "mathbb"], "{:math*}", { applyStyle: (e) => y(f({}, e), { variant: "double-struck", variantStyle: wo(e.variantStyle) }) });
S(["frak", "mathfrak"], "{:math*}", { applyStyle: (e) => y(f({}, e), { variant: "fraktur", variantStyle: wo(e.variantStyle) }) });
S("mathcal", "{:math*}", { applyStyle: (e) => y(f({}, e), { variant: "calligraphic", variantStyle: wo(e.variantStyle) }) });
S("mathscr", "{:math*}", { applyStyle: (e) => y(f({}, e), { variant: "script", variantStyle: wo(e.variantStyle) }) });
S("mbox", "{:text}", { ifMode: "math", createAtom: (e) => new M(y(f({}, e), { type: "mord", body: T(e.args[0]), mode: "math" })), serialize: (e, t) => Q("\\mbox", e.bodyToLatex(y(f({}, t), { defaultMode: "text" }))) });
S("text", "{:text}", { ifMode: "math", applyMode: "text" });
S(["class", "htmlClass"], "{name:string}{content:auto*}", { createAtom: (e) => new M(y(f({}, e), { type: "mord", body: T(e.args[1]) })), serialize: (e, t) => !e.args[0] || t.skipStyles ? e.bodyToLatex(t) : `${e.command}{${e.args[0]}}{${e.bodyToLatex(t)}}`, render: (e, t) => {
  var i;
  return e.createBox(t, { classes: (i = e.args[0]) != null ? i : "", boxType: "lift" });
} });
S(["cssId", "htmlId"], "{id:string}{content:auto*}", { createAtom: (e) => new M(y(f({}, e), { type: "mord", body: T(e.args[1]) })), serialize: (e, t) => {
  var i;
  return !((i = e.args) != null && i[0]) || t.skipStyles ? e.bodyToLatex(t) : `${e.command}{${e.args[0]}}{${e.bodyToLatex(t)}}`;
}, render: (e, t) => {
  var i;
  let r = e.createBox(t);
  return r.cssId = (i = e.args[0]) != null ? i : "", r;
} });
S("htmlData", "{data:string}{content:auto*}", { createAtom: (e) => new M(y(f({}, e), { type: "mord", body: T(e.args[1]) })), serialize: (e, t) => {
  var i;
  return !((i = e.args) != null && i[0]) || t.skipStyles ? e.bodyToLatex(t) : `\\htmlData{${e.args[0]}}{${e.bodyToLatex(t)}}`;
}, render: (e, t) => {
  var i;
  let r = e.createBox(t);
  return r.htmlData = (i = e.args[0]) != null ? i : "", r;
} });
S(["style", "htmlStyle"], "{data:string}{content:auto*}", { createAtom: (e) => new M(y(f({}, e), { type: "mord", body: T(e.args[1]) })), serialize: (e, t) => {
  var i;
  return !((i = e.args) != null && i[0]) || t.skipStyles ? e.bodyToLatex(t) : `${e.command}{${e.args[0]}}{${e.bodyToLatex(t)}}`;
}, render: (e, t) => {
  var i;
  let r = e.createBox(t);
  return r.htmlStyle = (i = e.args[0]) != null ? i : "", r;
} });
S("href", "{url:string}{content:auto*}", { createAtom: (e) => new M(y(f({}, e), { type: "mord", body: T(e.args[1]) })), render: (e, t) => {
  var i;
  let r = e.createBox(t), a = (i = e.args[0]) != null ? i : "";
  return a && (r.htmlData = `href=${a}`), r;
} });
S("em", "{:rest}", { createAtom: (e) => new M(y(f({}, e), { body: T(e.args[0]) })), serialize: (e, t) => t.skipStyles ? e.bodyToLatex(t) : `{\\em ${e.bodyToLatex(t)}}`, render: (e, t) => e.createBox(t, { classes: "ML__emph", boxType: "lift" }) });
S("emph", "{:auto}", { createAtom: (e) => new M(y(f({}, e), { body: T(e.args[1]) })), serialize: (e, t) => t.skipStyles ? e.bodyToLatex(t) : `\\emph{${e.bodyToLatex(t)}}`, render: (e, t) => e.createBox(t, { classes: "ML__emph", boxType: "lift" }) });
var Jd = { "\\bigl": { mclass: "mopen", size: 1 }, "\\Bigl": { mclass: "mopen", size: 2 }, "\\biggl": { mclass: "mopen", size: 3 }, "\\Biggl": { mclass: "mopen", size: 4 }, "\\bigr": { mclass: "mclose", size: 1 }, "\\Bigr": { mclass: "mclose", size: 2 }, "\\biggr": { mclass: "mclose", size: 3 }, "\\Biggr": { mclass: "mclose", size: 4 }, "\\bigm": { mclass: "mrel", size: 1 }, "\\Bigm": { mclass: "mrel", size: 2 }, "\\biggm": { mclass: "mrel", size: 3 }, "\\Biggm": { mclass: "mrel", size: 4 }, "\\big": { mclass: "mord", size: 1 }, "\\Big": { mclass: "mord", size: 2 }, "\\bigg": { mclass: "mord", size: 3 }, "\\Bigg": { mclass: "mord", size: 4 } };
S(["bigl", "Bigl", "biggl", "Biggl", "bigr", "Bigr", "biggr", "Biggr", "bigm", "Bigm", "biggm", "Biggm", "big", "Big", "bigg", "Bigg"], "{:delim}", { createAtom: (e) => {
  var t;
  return new Vh(y(f({}, e), { delim: (t = e.args[0]) != null ? t : ".", size: Jd[e.command].size, delimType: Jd[e.command].mclass }));
}, serialize: (e, t) => N([e.command, /^[a-zA-Z]/.test(e.value) ? `{${e.value}}` : e.value]) });
S(["hspace", "hspace*"], "{width:value}", { createAtom: (e) => {
  var t;
  return new va(y(f({}, e), { width: (t = e.args[0]) != null ? t : { dimension: 0 } }));
} });
S(["mkern", "kern", "mskip", "hskip", "mspace"], "{width:value}", { createAtom: (e) => {
  var t;
  return new va(y(f({}, e), { width: (t = e.args[0]) != null ? t : { dimension: 0 } }));
} });
S("mathchoice", "{:math}{:math}{:math}{:math}", { createAtom: (e) => new M(e), render: (e, t) => {
  let i = 0, r = t.mathstyle.id;
  (r === bo || r === Ci) && (i = 1), (r === mr || r === Ne) && (i = 2), (r === Ei || r === De) && (i = 3);
  let a = T(e.args[i]);
  return M.createBox(t, a);
}, serialize: (e, t) => `\\mathchoice{${M.serialize(e.args[0], t)}}{${M.serialize(e.args[1], t)}}{${M.serialize(e.args[2], t)}}{${M.serialize(e.args[3], t)}}` });
S("mathop", "{:auto}", { createAtom: (e) => new M(y(f({}, e), { type: "mop", body: T(e.args[0]), limits: "over-under", isFunction: !0, captureSelection: !0 })), render: (e, t) => {
  var i;
  let r = M.createBox(t, e.body);
  if (e.superscript || e.subscript) {
    let a = (i = e.subsupPlacement) != null ? i : "auto";
    r = a === "over-under" || a === "auto" && t.isDisplayStyle ? e.attachLimits(t, { base: r }) : e.attachSupsub(t, { base: r });
  }
  return e.caret && (r.caret = e.caret), new B(e.bind(t, r), { type: "op", isSelected: e.isSelected, classes: "ML__op-group" });
}, serialize: (e, t) => {
  let i = [Q(e.command, e.bodyToLatex(t))];
  return e.explicitSubsupPlacement && (e.subsupPlacement === "over-under" && i.push("\\limits"), e.subsupPlacement === "adjacent" && i.push("\\nolimits"), e.subsupPlacement === "auto" && i.push("\\displaylimits")), i.push(e.supsubToLatex(t)), N(i);
} });
S(["mathbin", "mathrel", "mathopen", "mathclose", "mathpunct", "mathord", "mathinner"], "{:auto}", { createAtom: (e) => new M(y(f({}, e), { type: { "\\mathbin": "mbin", "\\mathrel": "mrel", "\\mathopen": "mopen", "\\mathclose": "mclose", "\\mathpunct": "mpunct", "\\mathord": "mord", "\\mathinner": "minner" }[e.command], body: T(e.args[0]) })) });
S(["operatorname", "operatorname*"], "{operator:math}", { createAtom: (e) => {
  let t = T(e.args[0]).map((i) => {
    var r;
    return i.type !== "first" && (i.type = "mord", i.value = (r = { "∗": "*", "−": "-" }[i.value]) != null ? r : i.value, i.isFunction = !1, !i.style.variant && !i.style.variantStyle && (i.style.variant = "main", i.style.variantStyle = "up")), i;
  });
  return new M(y(f({}, e), { type: "mop", body: t, isFunction: !0, limits: e.command === "\\operatorname" ? "adjacent" : "over-under" }));
}, render: (e, t) => {
  var i;
  let r = M.createBox(t, e.body);
  if (e.superscript || e.subscript) {
    let a = (i = e.subsupPlacement) != null ? i : "auto";
    r = a === "over-under" || a === "auto" && t.isDisplayStyle ? e.attachLimits(t, { base: r }) : e.attachSupsub(t, { base: r });
  }
  return e.caret && (r.caret = e.caret), new B(e.bind(t, r), { type: "op", isSelected: e.isSelected, classes: "ML__op-group" });
}, serialize: (e, t) => {
  let i = [Q(e.command, e.bodyToLatex(t))];
  return e.explicitSubsupPlacement && (e.subsupPlacement === "over-under" && i.push("\\limits"), e.subsupPlacement === "adjacent" && i.push("\\nolimits"), e.subsupPlacement === "auto" && i.push("\\displaylimits")), i.push(e.supsubToLatex(t)), N(i);
} });
S(["char", "unicode"], "{charcode:value}", { createAtom: (e) => new M(y(f({}, e), { type: e.mode === "text" ? "text" : "mord" })), serialize: (e) => {
  var t;
  return `${e.command}${be((t = e.args[0]) != null ? t : { number: 10067, base: "hexadecimal" })}`;
}, render: (e, t) => {
  let i = t.evaluate(e.args[0]);
  return (!i || !("number" in i)) && (i = { number: 10067, base: "hexadecimal" }), e.value = String.fromCodePoint(i.number), e.createBox(t);
} });
S("rule", "[raise:value]{width:value}{thickness:value}", { createAtom: (e) => new M(e), render: (e, t) => {
  var i, r, a;
  let n = new W({ parent: t, mathstyle: "textstyle" }, e.style), o = n.toEm((i = e.args[0]) != null ? i : { dimension: 0 }), l = n.toEm((r = e.args[1]) != null ? r : { dimension: 10 }), s = n.toEm((a = e.args[2]) != null ? a : { dimension: 10 }), u = new B(null, { classes: "ML__rule", type: "ord" });
  return u.width = l, u.height = s + o, u.depth = -o, u.setStyle("border-right-width", l, "em"), u.setStyle("border-top-width", s, "em"), u.setStyle("border-color", e.style.color), u.setStyle("vertical-align", o, "em"), e.isSelected && u.setStyle("opacity", "50%"), e.bind(n, u), e.caret && (u.caret = e.caret), u.wrap(t);
}, serialize: (e) => `\\rule${e.args[0] ? `[${be(e.args[0])}]` : ""}{${be(e.args[1])}}{${be(e.args[2])}}` });
S(["overline", "underline"], "{:auto}", { createAtom: (e) => new M(y(f({}, e), { body: T(e.args[0]) })), render: (e, t) => {
  let i = e.command.substring(1), r = new W({ parent: t, mathstyle: "cramp" }, e.style), a = M.createBox(r, e.body);
  if (!a) return null;
  let n = r.metrics.defaultRuleThickness / r.scalingFactor, o = new B(null, { classes: i + "-line" });
  o.height = n, o.maxFontSize = n * 1.125 * r.scalingFactor;
  let l;
  return i === "overline" ? l = new pe({ shift: 0, children: [{ box: a }, 3 * n, { box: o }, n] }) : l = new pe({ top: a.height, children: [n, { box: o }, 3 * n, { box: a }] }), e.caret && (l.caret = e.caret), new B(l, { classes: i, type: "ignore" });
} });
S("overset", "{:auto}{base:auto}", { createAtom: (e) => {
  let t = T(e.args[1]);
  return new Ge(y(f({}, e), { above: T(e.args[0]), body: t, skipBoundary: !1, boxType: ba(t) }));
}, serialize: (e, t) => Q(e.command, e.aboveToLatex(t), e.bodyToLatex(t)) });
S("underset", "{:auto}{base:auto}", { createAtom: (e) => {
  let t = T(e.args[1]);
  return new Ge(y(f({}, e), { below: T(e.args[0]), body: t, skipBoundary: !1, boxType: ba(t) }));
}, serialize: (e, t) => Q(e.command, e.belowToLatex(t), e.bodyToLatex(t)) });
S("overunderset", "{above:auto}{below:auto}{base:auto}", { createAtom: (e) => {
  let t = T(e.args[2]);
  return new Ge(y(f({}, e), { above: T(e.args[0]), below: T(e.args[1]), body: t, skipBoundary: !1, boxType: ba(t) }));
}, serialize: (e, t) => Q(e.command, e.belowToLatex(t), e.bodyToLatex(t)) });
S(["stackrel", "stackbin"], "[below:auto]{above:auto}{base:auto}", { createAtom: (e) => new Ge(y(f({}, e), { body: T(e.args[2]), above: T(e.args[1]), below: T(e.args[0]), skipBoundary: !1, boxType: e.command === "\\stackrel" ? "rel" : "bin" })), serialize: (e, t) => Q(e.command, e.aboveToLatex(t), e.bodyToLatex(t)) });
S("smash", "[:string]{:auto}", { createAtom: (e) => {
  var t, i, r, a;
  return new Cr(y(f({}, e), { body: T(e.args[1]), smashHeight: (i = (t = e.args[0]) == null ? void 0 : t.includes("t")) != null ? i : !0, smashDepth: (a = (r = e.args[0]) == null ? void 0 : r.includes("b")) != null ? a : !0 }));
} });
S("vphantom", "{:auto}", { createAtom: (e) => new Cr(y(f({}, e), { body: T(e.args[0]), isInvisible: !0, smashWidth: !0 })) });
S("hphantom", "{:auto}", { createAtom: (e) => new Cr(y(f({}, e), { body: T(e.args[0]), isInvisible: !0, smashHeight: !0, smashDepth: !0 })) });
S("phantom", "{:auto}", { createAtom: (e) => new Cr(y(f({}, e), { body: T(e.args[0]), isInvisible: !0 })) });
S("mathstrut", "", { createAtom: (e) => new Cr(y(f({}, e), { body: [new M({ value: "(" })], isInvisible: !0 })) });
S("not", "{:math}", { createAtom: (e) => {
  let t = T(e.args[0]);
  return t.length === 0 ? new M(y(f({}, e), { type: "mrel", value: "" })) : new M(y(f({}, e), { body: [new Ri(y(f({}, e), { body: "", align: "right" })), ...t], captureSelection: !0 }));
}, serialize: (e, t) => {
  let i = e.args[0], r = i && typeof i == "object" && "group" in i;
  return e.value !== "" ? r ? `\\not{${M.serialize(i.group, t)}}` : `\\not${M.serialize(i, t)}` : r ? "\\not{}" : "\\not";
}, render: (e, t) => {
  if (e.value) return e.createBox(t);
  let i = e.args[0] && typeof e.args[0] == "object" && "group" in e.args[0] ? "ord" : ba(T(e.args[0])), r = M.createBox(t, e.body, { type: i });
  return e.caret && (r.caret = e.caret), e.bind(t, r);
} });
S(["ne", "neq"], "", { createAtom: (e) => new M(y(f({}, e), { type: "mrel", body: [new Ri(y(f({}, e), { body: "", align: "right", boxType: "rel" })), new M(y(f({}, e), { value: "=" }))], captureSelection: !0 })), serialize: (e) => e.command });
S("rlap", "{:auto}", { createAtom: (e) => new Ri(y(f({}, e), { body: T(e.args[0]), align: "right" })) });
S("llap", "{:auto}", { createAtom: (e) => new Ri(y(f({}, e), { body: T(e.args[0]), align: "left" })) });
S("mathrlap", "{:math}", { createAtom: (e) => new Ri(y(f({}, e), { body: T(e.args[0]), align: "right" })) });
S("mathllap", "{:math}", { createAtom: (e) => new Ri(y(f({}, e), { body: T(e.args[0]), align: "left" })) });
S("raisebox", "{:value}{:text}", { createAtom: (e) => {
  var t;
  return new ai(y(f({}, e), { body: T(e.args[1]), padding: { dimension: 0 }, offset: (t = e.args[0]) != null ? t : { dimension: 0 } }));
}, serialize: (e, t) => {
  var i;
  return Q("\\raisebox", (i = be(e.offset)) != null ? i : "0pt", e.bodyToLatex(t));
} });
S("raise", "{:value}{:auto}", { createAtom: (e) => {
  var t;
  return new ai(y(f({}, e), { body: T(e.args[1]), padding: { dimension: 0 }, offset: (t = e.args[0]) != null ? t : { dimension: 0 } }));
}, serialize: (e, t) => {
  var i;
  return Q("\\raise", (i = be(e.offset)) != null ? i : "0pt", e.bodyToLatex(t));
} });
S("lower", "{:value}{:auto}", { createAtom: (e) => {
  var t;
  return new ai(y(f({}, e), { body: T(e.args[1]), padding: { dimension: 0 }, offset: (t = ut(e.args[0], -1)) != null ? t : { dimension: 0 } }));
}, serialize: (e, t) => {
  var i, r;
  return Q("\\lower", (r = be(ut((i = e.offset) != null ? i : { dimension: 0 }, -1))) != null ? r : "0pt", e.bodyToLatex(t));
} });
_e("0123456789/@.?!");
W0(65, 90);
W0(97, 122);
_e([["\\forall", 8704], ["\\exists", 8707], ["\\nexists", 8708, "mord", "ams"], ["\\mid", 8739, "mrel"], ["\\top", 8868], ["\\bot", 8869]]);
_e([["\\#", 35], ["\\&", 38], ["\\parallelogram", 9649], ["\\spadesuit", 9824], ["\\heartsuit", 9825], ["\\diamondsuit", 9826], ["\\clubsuit", 9827], ["\\flat", 9837], ["\\natural", 9838], ["\\sharp", 9839]]);
_e([["\\backslash", 92], ["\\nabla", 8711], ["\\partial", 8706], ["\\ell", 8467], ["\\hbar", 8463], ["\\pounds", 163], ["\\euro", 8364]]);
_e([["\\rightarrow", 8594], ["\\to", 8594], ["\\leftarrow", 8592], ["\\gets", 8592], ["\\Rightarrow", 8658], ["\\Leftarrow", 8656], ["\\longrightarrow", 10230], ["\\longleftarrow", 10229], ["\\Longrightarrow", 10233], ["\\implies", 10233], ["\\Longleftarrow", 10232], ["\\impliedby", 10232], ["\\longleftrightarrow", 10231], ["\\biconditional", 10231], ["\\Longleftrightarrow", 10234], ["\\mapsto", 8614], ["\\longmapsto", 10236], ["\\uparrow", 8593], ["\\downarrow", 8595], ["\\Uparrow", 8657], ["\\Downarrow", 8659], ["\\updownarrow", 8597], ["\\Updownarrow", 8661], ["\\hookrightarrow", 8618], ["\\hookleftarrow", 8617], ["\\rightharpoonup", 8640], ["\\leftharpoonup", 8636], ["\\rightharpoondown", 8641], ["\\leftharpoondown", 8637], ["\\searrow", 8600], ["\\nearrow", 8599], ["\\swarrow", 8601], ["\\nwarrow", 8598], ["\\originalof", 8886], ["\\laplace", 8886], ["\\imageof", 8887], ["\\Laplace", 8887]], "mrel");
_e([["\\mapsfrom", 8612, "mrel"], ["\\Mapsfrom", 10502, "mrel"], ["\\MapsTo", 10503, "mrel"], ["\\Yup", 8516, "mord"], ["\\lightning", 8623, "mrel"], ["\\leftarrowtriangle", 8701, "mrel"], ["\\rightarrowtriangle", 8702, "mrel"], ["\\leftrightarrowtriangle", 8703, "mrel"], ["\\boxdot", 8865, "mbin"], ["\\bigtriangleup", 9651, "mbin"], ["\\bigtriangledown", 9661, "mbin"], ["\\boxbar", 9707, "mbin"], ["\\Lbag", 10181, "mopen"], ["\\Rbag", 10182, "mclose"], ["\\llbracket", 10214, "mopen"], ["\\rrbracket", 10215, "mclose"], ["\\longmapsfrom", 10235, "mrel"], ["\\Longmapsfrom", 10237, "mrel"], ["\\Longmapsto", 10238, "mrel"], ["\\boxslash", 10692, "mbin"], ["\\boxbslash", 10693, "mbin"], ["\\boxast", 10694, "mbin"], ["\\boxcircle", 10695, "mbin"], ["\\boxbox", 10696, "mbin"], ["\\fatsemi", 10783, "mop"], ["\\leftslice", 10918, "mrel"], ["\\rightslice", 10919, "mrel"], ["\\interleave", 10996, "mbin"], ["\\biginterleave", 11004, "mop"], ["\\sslash", 11005, "mbin"], ["\\talloblong", 11006, "mbin"]]);
_e([["\\lbrace", 123, "mopen"], ["\\rbrace", 125, "mclose"], ["\\lparen", 40, "mopen"], ["\\rparen", 41, "mclose"], ["\\langle", 10216, "mopen"], ["\\rangle", 10217, "mclose"], ["\\lfloor", 8970, "mopen"], ["\\rfloor", 8971, "mclose"], ["\\lceil", 8968, "mopen"], ["\\rceil", 8969, "mclose"], ["\\vert", 8739], ["\\lvert", 8739, "mopen"], ["\\rvert", 8739, "mclose"], ["\\|", 8741], ["\\Vert", 8741], ["\\mVert", 8741], ["\\lVert", 8741, "mopen"], ["\\rVert", 8741, "mclose"], ["\\lbrack", 91, "mopen"], ["\\rbrack", 93, "mclose"], ["\\{", 123, "mopen"], ["\\}", 125, "mclose"], ["(", 40, "mopen"], [")", 41, "mclose"], ["[", 91, "mopen"], ["]", 93, "mclose"], ["\\ulcorner", 9484, "mopen", "ams"], ["\\urcorner", 9488, "mclose", "ams"], ["\\llcorner", 9492, "mopen", "ams"], ["\\lrcorner", 9496, "mclose", "ams"], ["\\lgroup", 10222, "mopen"], ["\\rgroup", 10223, "mclose"], ["\\lmoustache", 9136, "mopen"], ["\\rmoustache", 9137, "mclose"]]);
_e([["\\dashrightarrow", 8674], ["\\dashleftarrow", 8672], ["\\Rrightarrow", 8667], ["\\Lleftarrow", 8666], ["\\leftrightarrows", 8646], ["\\rightleftarrows", 8644], ["\\curvearrowright", 8631], ["\\curvearrowleft", 8630], ["\\rightrightarrows", 8649], ["\\leftleftarrows", 8647], ["\\upuparrows", 8648], ["\\downdownarrows", 8650], ["\\vartriangle", 9651], ["\\triangleq", 8796], ["\\vartriangleleft", 8882], ["\\trianglelefteq", 8884], ["\\ntriangleleft", 8938], ["\\ntrianglelefteq", 8940], ["\\vartriangleright", 8883], ["\\trianglerighteq", 8885], ["\\ntriangleright", 8939], ["\\ntrianglerighteq", 8941], ["\\blacktriangleleft", 9664], ["\\blacktriangleright", 9654], ["\\leftarrowtail", 8610], ["\\rightarrowtail", 8611], ["\\looparrowright", 8620], ["\\looparrowleft", 8619], ["\\twoheadleftarrow", 8606], ["\\twoheadrightarrow", 8608], ["\\twoheadrightarrowtail", 10518], ["\\rightleftharpoons", 8652], ["\\leftrightharpoons", 8651], ["\\Rsh", 8625], ["\\Lsh", 8624], ["\\circlearrowright", 8635], ["\\circlearrowleft", 8634], ["\\restriction", 8638], ["\\upharpoonright", 8638], ["\\upharpoonleft", 8639], ["\\downharpoonright", 8642], ["\\downharpoonleft", 8643], ["\\rightsquigarrow", 8669], ["\\leadsto", 8669], ["\\leftrightsquigarrow", 8621], ["\\multimap", 8888], ["\\nleftarrow", 8602], ["\\nrightarrow", 8603], ["\\nRightarrow", 8655], ["\\nLeftarrow", 8653], ["\\nleftrightarrow", 8622], ["\\nLeftrightarrow", 8654], ["\\nvrightarrow", 8696], ["\\nvtwoheadrightarrow", 10496], ["\\nvrightarrowtail", 10516], ["\\nvtwoheadrightarrowtail", 10519], ["\\shortparallel", 8741], ["\\nless", 8814], ["\\nleqslant", 57360], ["\\lneq", 10887], ["\\lneqq", 8808], ["\\nleqq", 57361], ["\\lvertneqq", 57356], ["\\lnsim", 8934], ["\\lnapprox", 10889], ["\\nprec", 8832], ["\\npreceq", 8928], ["\\precnsim", 8936], ["\\precnapprox", 10937], ["\\nsim", 8769], ["\\nshortmid", 57350], ["\\nmid", 8740], ["\\nvdash", 8876], ["\\nvDash", 8877], ["\\ngtr", 8815], ["\\ngeqslant", 57359], ["\\ngeqq", 57358], ["\\gneq", 10888], ["\\gneqq", 8809], ["\\gvertneqq", 57357], ["\\gnsim", 8935], ["\\gnapprox", 10890], ["\\nsucc", 8833], ["\\nsucceq", 8929], ["\\succnsim", 8937], ["\\succnapprox", 10938], ["\\ncong", 8774], ["\\nshortparallel", 57351], ["\\nparallel", 8742], ["\\nVDash", 8879], ["\\nsupseteqq", 57368], ["\\supsetneq", 8843], ["\\varsupsetneq", 57371], ["\\supsetneqq", 10956], ["\\varsupsetneqq", 57369], ["\\nVdash", 8878], ["\\precneqq", 10933], ["\\succneqq", 10934], ["\\nsubseteqq", 57366], ["\\leqslant", 10877], ["\\geqslant", 10878], ["\\gtrsim", 8819], ["\\approxeq", 8778], ["\\thickapprox", 8776], ["\\lessapprox", 10885], ["\\gtrapprox", 10886], ["\\precapprox", 10935], ["\\succapprox", 10936], ["\\thicksim", 8764], ["\\succsim", 8831], ["\\precsim", 8830], ["\\backsim", 8765], ["\\eqsim", 8770], ["\\backsimeq", 8909], ["\\lesssim", 8818], ["\\nleq", 8816], ["\\ngeq", 8817], ["\\smallsmile", 8995], ["\\smallfrown", 8994], ["\\leqq", 8806], ["\\eqslantless", 10901], ["\\lll", 8920], ["\\lessgtr", 8822], ["\\lesseqgtr", 8922], ["\\lesseqqgtr", 10891], ["\\risingdotseq", 8787], ["\\fallingdotseq", 8786], ["\\subseteqq", 10949], ["\\Subset", 8912], ["\\sqsubset", 8847], ["\\preccurlyeq", 8828], ["\\curlyeqprec", 8926], ["\\vDash", 8872], ["\\Vvdash", 8874], ["\\bumpeq", 8783], ["\\Bumpeq", 8782], ["\\geqq", 8807], ["\\eqslantgtr", 10902], ["\\ggg", 8921], ["\\gtrless", 8823], ["\\gtreqless", 8923], ["\\gtreqqless", 10892], ["\\supseteqq", 10950], ["\\Supset", 8913], ["\\sqsupset", 8848], ["\\succcurlyeq", 8829], ["\\curlyeqsucc", 8927], ["\\Vdash", 8873], ["\\shortmid", 8739], ["\\between", 8812], ["\\pitchfork", 8916], ["\\varpropto", 8733], ["\\backepsilon", 8717], ["\\llless", 8920], ["\\gggtr", 8921], ["\\doteqdot", 8785], ["\\Doteq", 8785], ["\\eqcirc", 8790], ["\\circeq", 8791], ["\\therefore", 8756], ["\\because", 8757]], "mrel", "ams");
_e([["+", 43], ["-", 8722], ["−", 8722], ["\\pm", 177], ["\\mp", 8723], ["*", 8727], ["\\times", 215], ["\\div", 247], ["\\divides", 8739], ["\\cdot", 8901], ["\\cap", 8745], ["\\cup", 8746], ["\\setminus", 8726], ["\\land", 8743], ["\\wedge", 8743], ["\\lor", 8744], ["\\vee", 8744], ["\\circ", 8728], ["\\bigcirc", 9711], ["\\bullet", 8729], ["\\oplus", 8853], ["\\ominus", 8854], ["\\otimes", 8855], ["\\odot", 8857], ["\\oslash", 8856], ["\\bigtriangleup", 9651], ["\\bigtriangledown", 9661], ["\\triangleleft", 9667], ["\\triangleright", 9657], ["\\And", 38], ["\\dagger", 8224], ["\\dag", 8224], ["\\ddag", 8225], ["\\ddagger", 8225], ["\\ast", 8727], ["\\star", 8902], ["\\bigstar", 9733], ["\\diamond", 8900]], "mbin");
_e([["\\lhd", 8882], ["\\rhd", 8883], ["\\lessdot", 8918], ["\\gtrdot", 8919], ["\\ltimes", 8905], ["\\rtimes", 8906], ["\\leftthreetimes", 8907], ["\\rightthreetimes", 8908], ["\\intercal", 8890], ["\\dotplus", 8724], ["\\doublebarwedge", 10846], ["\\divideontimes", 8903], ["\\centerdot", 8901], ["\\smallsetminus", 8726], ["\\barwedge", 8892], ["\\veebar", 8891], ["\\nor", 8891], ["\\curlywedge", 8911], ["\\curlyvee", 8910], ["\\boxminus", 8863], ["\\boxplus", 8862], ["\\boxtimes", 8864], ["\\boxdot", 8865], ["\\circleddash", 8861], ["\\circledast", 8859], ["\\circledcirc", 8858], ["\\unlhd", 8884], ["\\unrhd", 8885]], "mbin", "ams");
_e([["\\surd", 8730], ["\\S", 167], ["\\infty", 8734], ["\\prime", 8242], ["\\doubleprime", 8243], ["\\angle", 8736], ["`", 8216], ["\\$", 36], ["\\%", 37], ["\\_", 95], ["\\alpha", 945], ["\\beta", 946], ["\\gamma", 947], ["\\delta", 948], ["\\epsilon", 1013], ["\\varepsilon", 949], ["\\zeta", 950], ["\\eta", 951], ["\\theta", 952], ["\\vartheta", 977], ["\\iota", 953], ["\\kappa", 954], ["\\varkappa", 1008, "mord", "ams"], ["\\lambda", 955], ["\\mu", 956], ["\\nu", 957], ["\\xi", 958], ["\\omicron", 111], ["\\pi", 960], ["\\varpi", 982], ["\\rho", 961], ["\\varrho", 1009], ["\\sigma", 963], ["\\varsigma", 962], ["\\tau", 964], ["\\phi", 981], ["\\varphi", 966], ["\\upsilon", 965], ["\\chi", 967], ["\\psi", 968], ["\\omega", 969], ["\\Gamma", 915], ["\\Delta", 916], ["\\Theta", 920], ["\\Lambda", 923], ["\\Xi", 926], ["\\Pi", 928], ["\\Sigma", 931], ["\\Upsilon", 933], ["\\Phi", 934], ["\\Psi", 936], ["\\Omega", 937], ["\\digamma", 989, "mord", "ams"], ["\\varkappa", 1008, "mord", "ams"], ["\\coppa", 985, "mord", "ams"], ["\\koppa", 985, "mord", "ams"], ["\\Coppa", 984, "mord", "ams"], ["\\Koppa", 984, "mord", "ams"], ["\\sampi", 993, "mord", "ams"], ["\\Sampi", 992, "mord", "ams"], ["\\emptyset", 8709]]);
_e([["=", 61], ["<", 60], ["\\lt", 60], [">", 62], ["\\gt", 62], ["\\le", 8804], ["\\leq", 8804], ["\\ge", 8805], ["\\geq", 8805], ["\\ll", 8810], ["\\gg", 8811], ["\\coloneq", 8788], ["\\coloneqq", 8788], ["\\colonequals", 8788], ["\\measeq", 8797], ["\\eqdef", 8798], ["\\questeq", 8799], [":", 58], ["\\cong", 8773], ["\\equiv", 8801], ["\\prec", 8826], ["\\preceq", 10927], ["\\succ", 8827], ["\\succeq", 10928], ["\\perp", 10178], ["\\propto", 8733], ["\\Colon", 8759], ["\\smile", 8995], ["\\frown", 8994], ["\\sim", 8764], ["\\doteq", 8784], ["\\bowtie", 8904], ["\\Join", 8904], ["\\asymp", 8781], ["\\sqsubseteq", 8849], ["\\sqsupseteq", 8850], ["\\approx", 8776], ["\\~", 126], ["\\leftrightarrow", 8596], ["\\Leftrightarrow", 8660], ["\\models", 8872], ["\\vdash", 8866], ["\\dashv", 8867], ["\\roundimplies", 10608], ["\\in", 8712], ["\\notin", 8713], ["\\ni", 8715], ["\\owns", 8715], ["\\subset", 8834], ["\\supset", 8835], ["\\subseteq", 8838], ["\\supseteq", 8839], ["\\differencedelta", 8710], ["\\mvert", 8739], ["\\parallel", 8741], ["\\simeq", 8771]], "mrel");
_e([["\\lnot", 172], ["\\neg", 172], ["\\triangle", 9651], ["\\subsetneq", 8842], ["\\varsubsetneq", 57370], ["\\subsetneqq", 10955], ["\\varsubsetneqq", 57367], ["\\nsubset", 8836], ["\\nsupset", 8837], ["\\nsubseteq", 8840], ["\\nsupseteq", 8841]], "mrel", "ams");
_e([["\\wp", 8472], ["\\aleph", 8501]]);
_e([["\\blacktriangle", 9650], ["\\hslash", 8463], ["\\Finv", 8498], ["\\Game", 8513], ["\\eth", 240], ["\\mho", 8487], ["\\Bbbk", 107], ["\\yen", 165], ["\\square", 9633], ["\\Box", 9633], ["\\blacksquare", 9632], ["\\circledS", 9416], ["\\circledR", 174], ["\\triangledown", 9661], ["\\blacktriangledown", 9660], ["\\checkmark", 10003], ["\\diagup", 9585], ["\\measuredangle", 8737], ["\\sphericalangle", 8738], ["\\backprime", 8245], ["\\backdoubleprime", 8246], ["\\Diamond", 9674], ["\\lozenge", 9674], ["\\blacklozenge", 10731], ["\\varnothing", 8709], ["\\complement", 8705], ["\\maltese", 10016], ["\\beth", 8502], ["\\daleth", 8504], ["\\gimel", 8503]], "mord", "ams");
_e([["\\ ", 160], ["~", 160]], "space");
S(["!", ",", ":", ";", ">", "enskip", "enspace", "quad", "qquad"], "", { createAtom: (e) => new va(e) });
S("space", "", { createAtom: (e) => new va(e) });
_e([["\\colon", 58], ["\\cdotp", 8901], ["\\vdots", 8942, "mord"], ["\\ldotp", 46], [",", 44], [";", 59]], "mpunct");
_e([["\\cdots", 8943], ["\\ddots", 8945], ["\\ldots", 8230], ["\\mathellipsis", 8230]], "minner");
_e([["\\/", 47], ["|", 8739, "mord"], ["\\imath", 305], ["\\jmath", 567], ["\\degree", 176], ["'", 8242], ['"', 8221]]);
var gl = { main: ["Main-Regular", "ML__cmr"], "main-italic": ["Main-Italic", "ML__cmr ML__it"], "main-bold": ["Main-Bold", "ML__cmr ML__bold"], "main-bolditalic": ["Main-BoldItalic", "ML__cmr ML__bold ML__it"], normal: ["Main-Regular", "ML__cmr"], "normal-bold": ["Main-Bold", "ML__mathbf"], "normal-italic": ["Math-Italic", "ML__mathit"], "normal-bolditalic": ["Math-BoldItalic", "ML__mathbfit"], roman: ["Main-Regular", "ML__cmr"], "roman-bold": ["Main-Bold", "ML__mathbf"], "roman-italic": ["Math-Italic", "ML__mathit"], "roman-bolditalic": ["Math-BoldItalic", "ML__mathbfit"], ams: ["AMS-Regular", "ML__ams"], "ams-bold": ["AMS-Regular", "ML__ams ML__bold"], "ams-italic": ["AMS-Regular", "ML__ams ML__it"], "ams-bolditalic": ["AMS-Regular", "ML__ams ML__bold ML__it"], "sans-serif": ["SansSerif-Regular", "ML__sans"], "sans-serif-bold": ["SansSerif-Regular", "ML__sans ML__bold"], "sans-serif-italic": ["SansSerif-Regular", "ML__sans ML__it"], "sans-serif-bolditalic": ["SansSerif-Regular", "ML__sans ML__bold ML__it"], calligraphic: ["Caligraphic-Regular", "ML__cal"], "calligraphic-bold": ["Caligraphic-Regular", "ML__cal ML__bold"], "calligraphic-italic": ["Caligraphic-Regular", "ML__cal ML__it"], "calligraphic-bolditalic": ["Caligraphic-Regular", "ML__cal ML__bold ML__it"], script: ["Script-Regular", "ML__script"], "script-bold": ["Script-Regular", "ML__script ML__bold"], "script-italic": ["Script-Regular", "ML__script ML__it"], "script-bolditalic": ["Script-Regular", "ML__script ML__bold ML__it"], fraktur: ["Fraktur-Regular", "ML__frak"], "fraktur-bold": ["Fraktur-Regular", "ML__frak ML__bold"], "fraktur-italic": ["Fraktur-Regular", "ML__frak ML__it"], "fraktur-bolditalic": ["Fraktur-Regular", "ML__frak ML__bold ML__it"], monospace: ["Typewriter-Regular", "ML__tt"], "monospace-bold": ["Typewriter-Regular", "ML__tt ML__bold"], "monospace-italic": ["Typewriter-Regular", "ML__tt ML__it"], "monospace-bolditalic": ["Typewriter-Regular", "ML__tt ML__bold ML__it"], "double-struck": ["AMS-Regular", "ML__bb"], "double-struck-bold": ["AMS-Regular", "ML__bb ML__bold"], "double-struck-italic": ["AMS-Regular", "ML__bb ML_italic"], "double-struck-bolditalic": ["AMS-Regular", "ML__bb ML_bolditalic"] }, Jl = { "double-struck": /^[A-Z ]$/, script: /^[A-Z ]$/, calligraphic: /^[\dA-Z ]$/, fraktur: /^[\dA-Za-z ]$|^[!"#$%&'()*+,\-./:;=?[]^’‘]$/, monospace: /^[\dA-Za-z ]$|^[!"&'()*+,\-./:;=?@[\]^_~\u0131\u0237\u0393\u0394\u0398\u039B\u039E\u03A0\u03A3\u03A5\u03A8\u03A9]$/, "sans-serif": /^[\dA-Za-z ]$|^[!"&'()*+,\-./:;=?@[\]^_~\u0131\u0237\u0393\u0394\u0398\u039B\u039E\u03A0\u03A3\u03A5\u03A8\u03A9]$/ }, ap = /^[\u03B1-\u03C9]|\u03D1|\u03D5|\u03D6|\u03F1|\u03F5]$/, d1 = /^[\u0393|\u0394\u0398\u039B\u039E\u03A0\u03A3\u03A5\u03A6\u03A8\u03A9]$/, h1 = [/^[a-z]$/, /^[A-Z]$/, ap, d1], p1 = { iso: ["it", "it", "it", "it"], tex: ["it", "it", "it", "up"], french: ["it", "up", "up", "up"], upright: ["up", "up", "up", "up"] }, m1 = class extends qe {
  constructor() {
    super("math");
  }
  createAtom(e, t, i) {
    var r, a, n, o, l, s;
    if (t === null) return new M({ type: "mord", mode: "math", command: e, value: e, style: i });
    let u;
    try {
      u = (n = (a = globalThis.MathfieldElement) == null ? void 0 : a.isFunction((r = t.command) != null ? r : e)) != null ? n : !1;
    } catch {
      u = !1;
    }
    if (t.definitionType === "symbol") {
      let d = new M({ type: (o = t.type) != null ? o : "mord", mode: "math", command: (l = t.command) != null ? l : e, value: String.fromCodePoint(t.codepoint), isFunction: u, style: i });
      return e.startsWith("\\") && (d.verbatimLatex = e), d;
    }
    let c = new M({ type: "mord", mode: "math", command: (s = t.command) != null ? s : e, value: e, isFunction: u, style: i });
    return e.startsWith("\\") && (c.verbatimLatex = e), c;
  }
  serialize(e, t) {
    let i = f1(e, y(f({}, t), { defaultMode: "math" }));
    return i.length === 0 || t.defaultMode !== "text" ? i : ["$ ", ...i, " $"];
  }
  getFont(e, t) {
    var i, r, a;
    if (t.variant, t.fontFamily) {
      let c = t.fontFamily;
      t.fontSeries === "b" && t.fontShape === "it" ? c += "-bolditalic" : t.fontSeries === "b" ? c += "-bold" : t.fontShape === "it" && (c += "-italic");
      let d = (i = gl[c]) != null ? i : gl[t.fontFamily];
      if (!d) return console.error(`Unknown font family variant: ${c}`), null;
      let [h, p] = d;
      return p && (e.classes += " " + p), h;
    }
    let { variant: n } = t, { variantStyle: o } = t;
    if (n === "normal" && !o && /[\u00A3\u0131\u0237]/.test(e.value) && (n = "main", o = "italic"), n === "normal" && !o && e.value.length === 1) {
      let c = !1;
      h1.forEach((d, h) => {
        var p;
        d.test(e.value) && p1[(p = t.letterShapeStyle) != null ? p : "tex"][h] === "it" && (c = !0);
      }), c && (o = l1(o));
    }
    o === "up" && (o = void 0);
    let l = o ? n + "-" + o : n, [s, u] = gl[l];
    if (Jl[n] && !Jl[n].test(e.value)) {
      let c = $l(e.value, n, o);
      return c || (c = (r = $l(e.value, n)) != null ? r : e.value, e.classes += (a = { bold: " ML__bold", italic: " ML__it", "bold-italic": " ML__bold ML__it" }[o ?? ""]) != null ? a : ""), e.value = c, null;
    }
    return ap.test(e.value) && (e.classes += " lcGreek"), u && (e.classes += " " + u), s;
  }
};
function f1(e, t) {
  return Bt(e, "bold").map((i) => {
    if (ql(i[0]) !== "bold" || ql(i[0].parent) === "bold") return N(vn(i, t));
    let r = N(i.map((a) => {
      var n;
      return (n = a.value) != null ? n : "";
    }));
    return /^[a-zA-Z0-9]+$/.test(r) ? Q("\\mathbf", N(vn(i, t))) : Q("\\bm", N(vn(i, t)));
  });
}
function vn(e, t) {
  let { parent: i } = e[0], r = Vl(i);
  return Bt(e, "variant").map((a) => {
    let n = Vl(a[0]), o = "";
    n && n !== r && (o = { calligraphic: "\\mathcal", "calligraphic-uo": "\\mathcal", fraktur: "\\mathfrak", "fraktur-uo": "\\mathfrak", "double-struck": "\\mathbb", "double-struck-uo": "\\mathbb", script: "\\mathscr", "script-uo": "\\mathscr", monospace: "\\mathtt", "monospace-uo": "\\mathtt", "sans-serif": "\\mathsf", "sans-serif-uo": "\\mathsf", normal: "", "normal-up": "\\mathrm", "normal-italic": "\\mathnormal", "normal-bold": "", "normal-bolditalic": "\\mathbfit", ams: "", "ams-up": "\\mathrm", "ams-italic": "\\mathit", "ams-bold": "", "ams-bolditalic": "\\mathbfit", main: "", "main-up": "\\mathrm", "main-italic": "\\mathit", "main-bold": "", "main-bolditalic": "\\mathbfit" }[n]);
    let l = "", s = a[a.length - 1], u = o && a.length > 0 && (s.branch("subscript") !== void 0 || s.branch("superscript") !== void 0);
    u && (l = s.supsubToLatex(t));
    let c = N(a.map((d, h) => {
      if (u && h === a.length - 1) {
        let p = ve(d.command, d.mode);
        return p != null && p.serialize ? p.serialize(d, t) : d.body && d.command ? Q(d.command, d.bodyToLatex(t)) : d.body ? d.bodyToLatex(t) : !d.value || d.value === "​" ? "" : d.command || d.value;
      }
      return d._serialize(t);
    }));
    return o ? Q(o, c) + l : c;
  });
}
new m1();
function g1(e, t) {
  return e.map((i) => i._serialize(t));
}
function b1(e, t) {
  return Bt(e, "fontShape").map((i) => {
    let r = g1(i, t), { fontShape: a } = i[0].style, n = "";
    return a === "it" && (n = "\\textit"), a === "sl" && (n = "\\textsl"), a === "sc" && (n = "\\textsc"), a === "n" && (n = "\\textup"), !n && a ? `{${Q("\\fontshape", a)}${N(r)}}` : n ? Q(n, N(r)) : N(r);
  });
}
function y1(e, t) {
  return Bt(e, "fontSeries").map((i) => {
    let r = b1(i, t), { fontSeries: a } = i[0].style, n = "";
    return a === "b" && (n = "\\textbf"), a === "l" && (n = "\\textlf"), a === "m" && (n = "\\textmd"), a && !n ? `{${Q("\\fontseries", a)}${N(r)}}` : n ? Q(n, N(r)) : N(r);
  });
}
function v1(e, t) {
  return Bt(e, "fontSize").map((i) => {
    var r, a;
    let n = y1(i, t), o = (a = ["", "\\tiny", "\\scriptsize", "\\footnotesize", "\\small", "\\normalsize", "\\large", "\\Large", "\\LARGE", "\\huge", "\\Huge"][(r = i[0].style.fontSize) != null ? r : ""]) != null ? a : "";
    return o ? `${o} ${N(n)}` : N(n);
  });
}
function x1(e, t, i) {
  return Bt(e, "fontFamily").map((r) => {
    var a;
    i = i && !r.every((s) => s.style.fontFamily || s.style.fontShape || s.style.fontSeries || s.style.fontSize);
    let n = v1(r, t), { fontFamily: o } = r[0].style, l = (a = { roman: "textrm", monospace: "texttt", "sans-serif": "textsf" }[o ?? ""]) != null ? a : "";
    return l ? `\\${l}{${N(n)}}` : o ? `{\\fontfamily{${r[0].style.fontFamily}} ${N(n)}}` : i ? `\\text{${N(n)}}` : N(n);
  });
}
var Gd = { roman: "", "sans-serif": "ML__sans", monospace: "ML__tt" }, _1 = class extends qe {
  constructor() {
    super("text");
  }
  createAtom(e, t, i) {
    return t && t.definitionType === "symbol" ? new Sr(e, String.fromCodePoint(t.codepoint), i ?? {}) : null;
  }
  serialize(e, t) {
    return x1(e, y(f({}, t), { defaultMode: "text" }), t.defaultMode !== "text");
  }
  getFont(e, t) {
    var i, r, a, n, o;
    let { fontFamily: l } = t;
    if (Gd[l]) e.classes += " " + Gd[l];
    else if (l) {
      let s = af(l);
      s && e.setStyle("font-family", s);
    }
    if (t.fontShape && (e.classes += " ", e.classes += (i = { it: "ML__it", sl: "ML__shape_sl", sc: "ML__shape_sc", ol: "ML__shape_ol" }[t.fontShape]) != null ? i : ""), t.fontSeries) {
      let s = t.fontSeries.match(/(.?[lbm])?(.?[cx])?/);
      s && (e.classes += " ", e.classes += (a = { ul: "ML__series_ul", el: "ML__series_el", l: "ML__series_l", sl: "ML__series_sl", m: "", sb: "ML__series_sb", b: "ML__bold", eb: "ML__series_eb", ub: "ML__series_ub" }[(r = s[1]) != null ? r : ""]) != null ? a : "", e.classes += " ", e.classes += (o = { uc: "ML__series_uc", ec: "ML__series_ec", c: "ML__series_c", sc: "ML__series_sc", n: "", sx: "ML__series_sx", x: "ML__series_x", ex: "ML__series_ex", ux: "ML__series_ux" }[(n = s[2]) != null ? n : ""]) != null ? o : "");
    }
    return "Main-Regular";
  }
};
new _1();
var w1 = class extends qe {
  constructor() {
    super("latex");
  }
  createAtom(e) {
    return new ye(e);
  }
  serialize(e, t) {
    return e.filter((i) => i instanceof ye && !i.isSuggestion).map((i) => i.value);
  }
  getFont() {
    return null;
  }
};
new w1();
function Fs(e) {
  var t;
  let i = /macos|ios/.test(Mr()), r = e.split("+"), a = "";
  for (let n of r) a && (a += i ? " " : '<span class="ML__shortcut-join">+</span>'), n.startsWith("[Key") ? a += n.slice(4, 5) : n.startsWith("Key") ? a += n.slice(3, 4) : n.startsWith("[Digit") ? a += n.slice(6, 7) : n.startsWith("Digit") ? a += n.slice(5, 6) : a += (t = { cmd: "⌘", meta: i ? "⌘" : "Ctrl", shift: i ? "⇧" : "Shift", alt: i ? "⌥" : "Alt", ctrl: i ? "⌃" : "Ctrl", "\n": i ? "⏎" : "Return", "[return]": i ? "⏎" : "Return", "[enter]": i ? "⌤" : "Enter", "[tab]": i ? "⇥" : "Tab", "[escape]": "Esc", "[backspace]": i ? "⌫" : "Backspace", "[delete]": i ? "⌦" : "Del", "[pageup]": i ? "⇞" : "Page Up", "[pagedown]": i ? "⇟" : "Page Down", "[home]": i ? "⤒" : "Home", "[end]": i ? "⤓" : "End", "[space]": "Space", "[equal]": "=", "[minus]": "-", "[comma]": ",", "[slash]": "/", "[backslash]": "\\", "[bracketleft]": "[", "[bracketright]": "]", semicolon: ";", period: ".", comma: ",", minus: "-", equal: "=", quote: "'", backslash: "\\", intlbackslash: "\\", backquote: "`", slash: "/", numpadmultiply: "* &#128290;", numpaddivide: "/ &#128290;", numpadsubtract: "- &#128290;", numpadadd: "+ &#128290;", numpaddecimal: ". &#128290;", numpadcomma: ", &#128290;", help: "help", left: "⇠", up: "⇡", right: "⇢", down: "⇣", "[arrowleft]": "⇠", "[arrowup]": "⇡", "[arrowright]": "⇢", "[arrowdown]": "⇣" }[n.toLowerCase()]) != null ? t : n.toUpperCase();
  return a;
}
function io(e) {
  if (e instanceof MouseEvent || e instanceof PointerEvent) return { x: e.clientX, y: e.clientY };
  if (typeof TouchEvent < "u" && e instanceof TouchEvent) {
    let t = [...e.touches].reduce((r, a) => ({ x: r.x + a.clientX, y: r.y + a.clientY }), { x: 0, y: 0 }), i = e.touches.length;
    return { x: t.x / i, y: t.y / i };
  }
}
function Ai(e) {
  let t = { alt: !1, control: !1, shift: !1, meta: !1 };
  return (e instanceof MouseEvent || e instanceof PointerEvent || typeof TouchEvent < "u" && e instanceof TouchEvent || e instanceof KeyboardEvent) && (e.altKey && (t.alt = !0), e.ctrlKey && (t.control = !0), e.metaKey && (t.meta = !0), e.shiftKey && (t.shift = !0)), t;
}
function k1(e, t) {
  return !e && t || e && !t ? !1 : !e || !t ? !0 : e.alt === t.alt && e.control === t.control && e.shift === t.shift && e.meta === t.meta;
}
var M1 = /* @__PURE__ */ new Set(["Backquote", "Digit0", "Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9", "Minus", "Equal", "IntlYen", "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT", "KeyY", "KeyU", "KeyI", "KeyO", "KeyP", "BracketLeft", "BracketRight", "Backslash", "KeyA", "KeyS", "KeyD", "KeyF", "KeyG", "KeyH", "KeyJ", "KeyK", "KeyL", "Semicolon", "Quote", "IntlBackslash", "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB", "KeyN", "KeyM", "Comma", "Period", "Slash", "IntlRo", "Space", "Numpad0", "Numpad1", "Numpad2", "Numpad3", "Numpad4", "Numpad5", "Numpad6", "Numpad7", "Numpad8", "Numpad9", "NumpadAdd", "NumpadComma", "NumpadDecimal", "NumpadDivide", "NumpadEqual", "NumpadHash", "NumpadMultiply", "NumpadParenLeft", "NumpadParenRight", "NumpadStar", "NumpadSubstract"]);
function ha(e) {
  return e.ctrlKey || e.metaKey || ["Dead", "Process"].includes(e.key) ? !1 : e.code === "" ? !0 : M1.has(e.code);
}
function wr() {
  var e;
  let t = document.activeElement;
  for (; (e = t == null ? void 0 : t.shadowRoot) != null && e.activeElement; ) t = t.shadowRoot.activeElement;
  return t;
}
var tt = class _t {
  static get scrim() {
    return _t._scrim || (_t._scrim = new _t()), _t._scrim;
  }
  static open(t) {
    _t.scrim.open(t);
  }
  static close() {
    _t.scrim.close();
  }
  static get state() {
    return _t.scrim.state;
  }
  static get element() {
    return _t.scrim.element;
  }
  constructor(t) {
    var i, r;
    this.lightDismiss = (i = t == null ? void 0 : t.lightDismiss) != null ? i : !0, this.translucent = (r = t == null ? void 0 : t.translucent) != null ? r : !1, this.state = "closed";
  }
  get element() {
    if (this._element) return this._element;
    let t = document.createElement("div");
    return t.setAttribute("role", "presentation"), t.style.position = "fixed", t.style.contain = "content", t.style.top = "0", t.style.left = "0", t.style.right = "0", t.style.bottom = "0", t.style.zIndex = "var(--scrim-zindex, 10099)", t.style.outline = "none", this.translucent ? (t.style.background = "rgba(255, 255, 255, .2)", t.style.backdropFilter = "contrast(40%)") : t.style.background = "transparent", this._element = t, t;
  }
  open(t) {
    var i;
    if (this.state !== "closed") return;
    this.state = "opening", this.onDismiss = t == null ? void 0 : t.onDismiss, this.savedActiveElement = wr();
    let { element: r } = this;
    ((i = t == null ? void 0 : t.root) != null ? i : document.body).appendChild(r), r.addEventListener("click", this), document.addEventListener("touchmove", this, !1), document.addEventListener("scroll", this, !1);
    let a = window.innerWidth - document.documentElement.clientWidth;
    this.savedMarginRight = document.body.style.marginRight, this.savedOverflow = document.body.style.overflow, document.body.style.overflow = "hidden";
    let n = Number.parseFloat(getComputedStyle(document.body).marginRight);
    document.body.style.marginRight = `${n + a}px`;
    let o = document.querySelector(".MLK__plate");
    if (o instanceof HTMLElement) {
      this.savedMlkPaddingRight = o.style.paddingRight;
      let l = Number.parseFloat(getComputedStyle(o).paddingRight);
      o.style.paddingRight = `${l + a}px`;
    }
    t != null && t.child && r.append(t.child), this.state = "open";
  }
  close() {
    var t, i, r, a, n;
    if (this.state !== "open") {
      this.element.parentElement;
      return;
    }
    this.state = "closing", typeof this.onDismiss == "function" && this.onDismiss(), this.onDismiss = void 0;
    let { element: o } = this;
    o.removeEventListener("click", this), document.removeEventListener("touchmove", this, !1), document.removeEventListener("scroll", this, !1), o.remove(), document.body.style.overflow = (t = this.savedOverflow) != null ? t : "", document.body.style.marginRight = (i = this.savedMarginRight) != null ? i : "";
    let l = document.querySelector(".MLK__plate");
    l instanceof HTMLElement && (l.style.paddingRight = (r = this.savedMlkPaddingRight) != null ? r : ""), wr() !== this.savedActiveElement && ((n = (a = this.savedActiveElement) == null ? void 0 : a.focus) == null || n.call(a)), o.innerHTML = "", this.state = "closed";
  }
  handleEvent(t) {
    this.lightDismiss && (t.target === this._element && t.type === "click" ? (this.close(), t.preventDefault(), t.stopPropagation()) : t.target === document && (t.type === "touchmove" || t.type === "scroll") && (this.close(), t.preventDefault(), t.stopPropagation()));
  }
};
function S1(e, t, i) {
  let r = null, a = null, n = !1, o = !1, l = !1, s = new AbortController(), u = s.signal;
  return e.addEventListener("keydown", (c) => {
    if (n || c.key === "Process" || c.code === "CapsLock" || /(Control|Meta|Alt|Shift)(Left|Right)/.test(c.code)) {
      r = null;
      return;
    }
    r = c, a = null, i.onKeystroke(c) ? e.textContent = "" : r = null;
  }, { capture: !0, signal: u }), e.addEventListener("keypress", (c) => {
    n || (r && a && i.onKeystroke(r), a = c);
  }, { capture: !0, signal: u }), e.addEventListener("compositionstart", (c) => {
    e.textContent = "", n = !0, i.onCompositionStart(c.data);
  }, { capture: !0, signal: u }), e.addEventListener("compositionupdate", (c) => {
    n && i.onCompositionUpdate(c.data);
  }, { capture: !0, signal: u }), e.addEventListener("compositionend", (c) => {
    e.textContent = "", n && (n = !1, i.onCompositionEnd(c.data));
  }, { capture: !0, signal: u }), e.addEventListener("beforeinput", (c) => c.stopImmediatePropagation(), { signal: u }), e.addEventListener("input", (c) => {
    var d;
    if (!n && (e.textContent = "", c.inputType !== "insertCompositionText")) {
      if (c.inputType === "insertFromPaste") {
        c.preventDefault(), c.stopPropagation();
        return;
      }
      i.onInput((d = c.data) != null ? d : ""), c.preventDefault(), c.stopPropagation();
    }
  }, { signal: u }), e.addEventListener("paste", (c) => {
    e.focus({ preventScroll: !0 }), e.textContent = "", i.onPaste(c) || c.preventDefault(), c.stopImmediatePropagation();
  }, { signal: u }), e.addEventListener("cut", (c) => i.onCut(c), { capture: !0, signal: u }), e.addEventListener("copy", (c) => i.onCopy(c), { capture: !0, signal: u }), e.addEventListener("blur", (c) => {
    var d, h;
    if (((h = (d = c.relatedTarget) == null ? void 0 : d._mathfield) == null ? void 0 : h.element) === t) {
      e.focus({ preventScroll: !0 }), c.preventDefault(), c.stopPropagation();
      return;
    }
    let p = !1, m = c.relatedTarget;
    for (; m; ) {
      if (m.classList.contains("ML__keyboard")) {
        p = !0;
        break;
      }
      m = m.parentElement;
    }
    if (p) {
      e.focus({ preventScroll: !0 }), c.preventDefault(), c.stopPropagation();
      return;
    }
    let b = tt.state;
    if (b === "open" || b === "opening") {
      c.preventDefault(), c.stopPropagation();
      return;
    }
    if (c.relatedTarget === c.target.getRootNode().host) {
      c.preventDefault(), c.stopPropagation();
      return;
    }
    l || o || (l = !0, r = null, a = null, i.onBlur(), l = !1);
  }, { capture: !0, signal: u }), e.addEventListener("focus", (c) => {
    l || o || (o = !0, i.onFocus(), o = !1);
  }, { capture: !0, signal: u }), { dispose: () => s.abort(), cancelComposition: () => {
    n && (typeof e.blur == "function" && e.blur(), requestAnimationFrame(() => e.focus({ preventScroll: !0 })));
  }, blur: () => {
    typeof e.blur == "function" && (l = !0, e.blur(), l = !1);
  }, focus: () => {
    !o && typeof e.focus == "function" && (o = !0, e.focus({ preventScroll: !0 }), o = !1);
  }, hasFocus: () => wr() === e, setAriaLabel: (c) => e.setAttribute("aria-label", c), setAriaReadOnly: (c) => {
    c ? e.setAttribute("aria-readonly", "true") : e.removeAttribute("aria-readonly");
  }, setValue: (c) => {
    var d;
    e.textContent !== c && (e.textContent = c, e.style.left = "-1000px", (d = window.getSelection()) == null || d.selectAllChildren(e));
  }, moveTo: (c, d) => {
    e.style.top = `${d}px`, e.style.left = `${c}px`;
  } };
}
function nr(e) {
  var t;
  if (!e || !ha(e)) return "";
  let i;
  return e.key === "Unidentified" && e.target && (i = e.target.value), i = (t = i ?? e.key) != null ? t : e.code, /^(Dead|Return|Enter|Tab|Escape|Delete|PageUp|PageDown|Home|End|Help|ArrowLeft|ArrowRight|ArrowUp|ArrowDown)$/.test(i) && (i = ""), i;
}
function np(e) {
  e = pm(e);
  let t = [];
  return e.ctrlKey && t.push("ctrl"), e.metaKey && t.push("meta"), e.altKey && t.push("alt"), e.shiftKey && t.push("shift"), t.length === 0 ? `[${e.code}]` : (t.push(`[${e.code}]`), t.join("+"));
}
function C1(e) {
  if (Je()) {
    let t = Mr(), i = e.startsWith("!"), r = e.endsWith(t);
    if (i && !r || !i && r) return !0;
  }
  return e === "!other" ? !1 : e === "other";
}
function L1(e, t, i) {
  if (e.length === 0) return "";
  let r = or(R0(np(i))), a = or({ key: i.key, shift: i.shiftKey, alt: i.altKey, ctrl: i.ctrlKey, meta: i.metaKey || i.ctrlKey && /macos|ios/.test(Mr()), cmd: !1, win: !1 });
  for (let n = e.length - 1; n >= 0; n--) if ((e[n].key === r || e[n].key === a) && (!e[n].ifMode || e[n].ifMode === t)) return e[n].command;
  return "";
}
function Zd(e) {
  let t = e;
  return xe(t) && (t = t.length > 0 ? t[0] + "(" + t.slice(1).join("") + ")" : ""), t;
}
function D1(e, t) {
  let i = [];
  if (typeof t == "string") {
    let n = vf[t];
    xe(n) ? i = n.slice() : n && i.push(n);
  }
  let r = Zd(t), a = new RegExp("^" + r.replace("\\", "\\\\").replace("|", "\\|").replace("*", "\\*").replace("$", "\\$").replace("^", "\\^") + "([^*a-zA-Z]|$)");
  for (let n of e) a.test(Zd(n.command)) && i.push(n.key);
  return i.map(Fs);
}
function E1(e, t) {
  if (e.ifPlatform && !/^!?(macos|windows|android|ios|chromeos|other)$/.test(e.ifPlatform)) throw new Error(`Unexpected platform "${e.ifPlatform}" for keybinding ${e.key}`);
  if (e.ifLayout !== void 0 && (t.score === 0 || !e.ifLayout.includes(t.id))) return;
  let i = R0(e.key), r = e.ifPlatform;
  if (i.cmd) {
    if (r && r !== "macos" && r !== "ios") throw new Error('Unexpected "cmd" modifier with platform "' + r + `"
"cmd" modifier can only be used with macOS or iOS platform.`);
    r || (r = Mr() === "ios" ? "ios" : "macos"), i.win = !1, i.cmd = !1, i.meta = !0;
  }
  if (i.win) {
    if (r && r !== "windows") throw new Error('Unexpected "win" modifier with platform "' + r + `"
"win" modifier can only be used with Windows platform.`);
    r = "windows", i.win = !1, i.cmd = !1, i.meta = !0;
  }
  if (r && !C1(r)) return;
  if (/^\[.+\]$/.test(i.key)) return y(f({}, e), { key: or(i) });
  let a = hm(i.key, t);
  if (!a) return y(f({}, e), { key: or(i) });
  if (a.shift && i.shift || a.alt && i.alt) throw new Error(`The keybinding ${e.key} (${Gl(e.command)}) is conflicting with the key combination ${or(a)} using the ${t.displayName} keyboard layout`);
  return a.shift = a.shift || i.shift, a.alt = a.alt || i.alt, a.meta = i.meta, a.ctrl = i.ctrl, y(f({}, e), { key: or(a) });
}
function Gl(e) {
  if (Array.isArray(e)) {
    let t = [...e];
    return t.shift() + "(" + t.map((i) => typeof i == "string" ? `"${i}"` : i.toString()).join(", ") + ")";
  }
  return e;
}
function A1(e, t) {
  let i = [], r = [];
  for (let a of e) try {
    let n = E1(a, t);
    if (!n) continue;
    let o = r.find((l) => l.key === n.key && l.ifMode === n.ifMode);
    if (o) throw new Error(`Ambiguous key binding ${a.key} (${Gl(a.command)}) matches ${o.key} (${Gl(o.command)}) with the ${t.displayName} keyboard layout`);
    r.push(n);
  } catch (n) {
    n instanceof Error && i.push(n.message);
  }
  return [r, i];
}
var B1 = class extends Y {
  constructor() {
    super("latex");
  }
  createAtom(e) {
    return new ye(e);
  }
  onPaste(e, t) {
    if (!t) return !1;
    let i = typeof t == "string" ? t : t.getData("application/x-latex") || t.getData("text/plain");
    return i && e.model.contentWillChange({ inputType: "insertFromPaste", data: i }) ? (e.stopCoalescingUndo(), e.stopRecording(), this.insert(e.model, i) && (e.startRecording(), e.snapshot("paste"), e.model.contentDidChange({ inputType: "insertFromPaste" }), ue(e)), e.startRecording(), !0) : !1;
  }
  insert(e, t, i) {
    if (!e.contentWillChange({ data: t, inputType: "insertText" })) return !1;
    i || (i = {}), i.insertionMode || (i.insertionMode = "replaceSelection"), i.selectionMode || (i.selectionMode = "placeholder");
    let { silenceNotifications: r } = e;
    i.silenceNotifications && (e.silenceNotifications = !0);
    let a = e.silenceNotifications;
    e.silenceNotifications = !0, i.insertionMode === "replaceSelection" && !e.selectionIsCollapsed ? e.deleteAtoms(we(e.selection)) : i.insertionMode === "replaceAll" ? (e.root.setChildren([], "body"), e.position = 0) : i.insertionMode === "insertBefore" ? e.collapseSelection("backward") : i.insertionMode === "insertAfter" && e.collapseSelection("forward");
    let n = [];
    for (let s of t) Tm.test(s) && n.push(new ye(s));
    let o = e.at(e.position);
    if (o instanceof ea && (o = o.lastChild), !(o.parent instanceof ea)) {
      let s = new ea();
      o.parent.addChildAfter(s, o), o = s.firstChild;
    }
    let l = o.parent.addChildrenAfter(n, o);
    return e.silenceNotifications = a, i.selectionMode === "before" || (i.selectionMode === "item" ? e.setSelection(e.anchor, e.offsetOf(l)) : l && (e.position = e.offsetOf(l))), e.contentDidChange({ data: t, inputType: "insertText" }), e.silenceNotifications = r, !0;
  }
};
function zs(e) {
  return e.atoms.find((t) => t.type === "latexgroup");
}
function pa(e) {
  var t, i;
  let r = zs(e);
  return (i = (t = r == null ? void 0 : r.body) == null ? void 0 : t.filter((a) => a.type === "latex")) != null ? i : [];
}
function op(e, t) {
  var i;
  let r = 0, a = !1, n = Number.isFinite(t == null ? void 0 : t.before) ? (i = t == null ? void 0 : t.before) != null ? i : 0 : e.lastOffset;
  for (; r <= n && !a; ) {
    let s = e.at(r);
    a = s instanceof ye && s.isSuggestion, a || r++;
  }
  if (!a) return [void 0, void 0];
  let o = r, l = !1;
  for (; o <= n && !l; ) {
    let s = e.at(o);
    l = !(s instanceof ye && s.isSuggestion), l || o++;
  }
  return [r - 1, o - 1];
}
new B1();
function T1(e, t) {
  e.flushInlineShortcutBuffer(), e.stopCoalescingUndo();
  let i = Zl(e, t), { model: r } = e;
  return r.selectionIsCollapsed ? (e.defaultStyle.fontSeries && i.fontSeries === e.defaultStyle.fontSeries && (i.fontSeries = "auto"), i.fontShape && i.fontShape === e.defaultStyle.fontShape && (i.fontShape = "auto"), i.color && i.color === e.defaultStyle.color && (i.color = "none"), i.backgroundColor && i.backgroundColor === e.defaultStyle.backgroundColor && (i.backgroundColor = "none"), i.fontSize && i.fontSize === e.defaultStyle.fontSize && (i.fontSize = "auto"), e.defaultStyle = f(f({}, e.defaultStyle), i)) : e.model.deferNotifications({ content: !0, type: "insertText" }, () => {
    r.selection.ranges.forEach((a) => Xl(r, a, i, { operation: "toggle" })), e.snapshot("style-change");
  }), !0;
}
Se({ applyStyle: T1 }, { target: "mathfield", canUndo: !0, changeContent: !0 });
function Zl(e, t) {
  var i, r, a, n, o, l, s, u, c, d;
  let h = {};
  if (typeof t.color == "string") {
    let m = (r = e.colorMap((i = t.color) != null ? i : t.verbatimColor)) != null ? r : "none";
    m !== t.color && (h.verbatimColor = (a = t.verbatimColor) != null ? a : t.color), h.color = m;
  }
  if (typeof t.backgroundColor == "string") {
    let m = (o = e.backgroundColorMap((n = t.backgroundColor) != null ? n : t.verbatimBackgroundColor)) != null ? o : "none";
    m !== t.backgroundColor && (h.verbatimBackgroundColor = (l = t.verbatimBackgroundColor) != null ? l : t.backgroundColor), h.backgroundColor = m;
  }
  typeof t.fontFamily == "string" && (h.fontFamily = t.fontFamily), typeof t.series == "string" && (h.fontSeries = t.series), typeof t.fontSeries == "string" && (h.fontSeries = t.fontSeries.toLowerCase()), h.fontSeries && (h.fontSeries = (s = { bold: "b", medium: "m", normal: "m" }[h.fontSeries]) != null ? s : h.fontSeries), typeof t.shape == "string" && (h.fontShape = t.shape), typeof t.fontShape == "string" && (h.fontShape = t.fontShape.toLowerCase()), h.fontShape && (h.fontShape = (u = { italic: "it", up: "n", upright: "n", normal: "n" }[h.fontShape]) != null ? u : h.fontShape), t.variant && (h.variant = t.variant.toLowerCase()), t.variantStyle !== void 0 && (h.variantStyle = typeof t.variantStyle == "string" && t.variantStyle !== "" ? t.variantStyle.toLowerCase() : t.variantStyle);
  let p = (c = t.size) != null ? c : t.fontSize;
  return typeof p == "number" ? h.fontSize = Math.max(1, Math.min(10, p)) : typeof p == "string" && (h.fontSize = (d = { size1: 1, size2: 2, size3: 3, size4: 4, size5: 5, size6: 6, size7: 7, size8: 8, size9: 9, size10: 10 }[p.toLowerCase()]) != null ? d : { tiny: 1, scriptsize: 2, footnotesize: 3, small: 4, normal: 5, normalsize: 5, large: 6, Large: 7, LARGE: 8, huge: 9, Huge: 10 }[p]), h;
}
function Ks(e, t, i) {
  var r, a;
  let n = e.model;
  if (n.mode === "latex") return {};
  let o = e.styleBias;
  if (o === "none") return e.defaultStyle;
  if (n.mode === "text") return (a = (r = n.at(o === "right" ? i.after : i.before)) == null ? void 0 : r.style) != null ? a : e.defaultStyle;
  if (n.mode === "math") {
    let l = n.at(o === "right" ? i.after : i.before);
    return f(l ? y(f({}, l.style), { variant: "normal" }) : { variant: "normal" }, e.defaultStyle);
  }
  return {};
}
function Fi(e) {
  let t = e.options.onInsertStyle;
  if (t === null) return {};
  t === void 0 && (t = Ks);
  let i = e.model, r = e.styleBias, a = i.at(i.position), n = Yd(i, a, r), o = Yd(i, a.rightSibling, r);
  return t(e, i.position, { before: n, after: o });
}
function Yd(e, t, i) {
  var r;
  return !t || t.type === "first" && i !== "right" ? -1 : t.type !== "group" ? e.offsetOf(t) : !t.body || t.body.length < 2 ? -1 : ((r = t.body) == null ? void 0 : r.length) === 1 || i !== "right" ? e.offsetOf(t.body[0]) : e.offsetOf(t.body[t.body.length - 1]);
}
function ko(e) {
  let t = pa(e.model).filter((i) => i.isSuggestion);
  if (t.length !== 0) {
    e.model.position = e.model.offsetOf(t[0].leftSibling);
    for (let i of t) i.parent.removeChild(i);
  }
}
function _a(e, t) {
  var i;
  let { model: r } = e;
  ko(e);
  for (let c of pa(r)) c.isError = !1;
  if (!r.selectionIsCollapsed || e.options.popoverPolicy === "off") {
    kr(e);
    return;
  }
  let a = [], n = r.at(r.position);
  for (; n && n instanceof ye && /^[a-zA-Z\*]$/.test(n.value); ) n = n.leftSibling;
  if (n && n instanceof ye && n.value === "\\") for (a.push(n), n = n.rightSibling; n && n instanceof ye && /^[a-zA-Z\*]$/.test(n.value); ) a.push(n), n = n.rightSibling;
  let o = a.map((c) => c.value).join(""), l = zm(e, o);
  if (l.length === 0) {
    if (/^\\[a-zA-Z\*]+$/.test(o)) for (let c of a) c.isError = !0;
    kr(e);
    return;
  }
  let s = (i = t == null ? void 0 : t.atIndex) != null ? i : 0;
  e.suggestionIndex = s < 0 ? l.length - 1 : s % l.length;
  let u = l[e.suggestionIndex];
  if (u !== o) {
    let c = a[a.length - 1];
    c.parent.addChildrenAfter([...u.slice(o.length - u.length)].map((d) => new ye(d, { isSuggestion: !0 })), c), zi(e, { interactive: !0 });
  }
  z1(e, l);
}
function bl(e) {
  let [t, i] = op(e, { before: e.position });
  if (t === void 0 || i === void 0) return !1;
  let r = !1;
  return e.getAtoms([t, i]).forEach((a) => {
    a.isSuggestion && (a.isSuggestion = !1, r = !0);
  }), r;
}
function ni(e, t = "accept", i) {
  var r, a;
  kr(e);
  let n = zs(e.model);
  if (!n) return !1;
  if (t === "accept-suggestion" || t === "accept-all") {
    let u = pa(e.model).filter((c) => c.isSuggestion);
    if (u.length !== 0) {
      for (let c of u) c.isSuggestion = !1;
      e.model.position = e.model.offsetOf(u[u.length - 1]);
    }
    if (t === "accept-suggestion") return u.length !== 0;
  }
  let o = pa(e.model).filter((u) => !u.isSuggestion).map((u) => u.value).join(""), l = n.leftSibling;
  if (n.parent.removeChild(n), e.model.position = e.model.offsetOf(l), e.switchMode((r = i == null ? void 0 : i.mode) != null ? r : "math"), t === "reject") return !0;
  let s = f({}, Fi(e));
  return !/^[a-zA-Z0-9]$/.test(o) && e.styleBias !== "none" && (s.variant = "normal", s.variantStyle = void 0), Y.insert(e.model, o, { selectionMode: (a = i == null ? void 0 : i.selectItem) != null && a ? "item" : "placeholder", format: "latex", mode: "math", style: s }), e.snapshot(), e.model.announce("replacement"), e.switchMode("math"), !0;
}
function Mo(e) {
  var t;
  let i = document.getElementById(e);
  return i ? i.dataset.refcount = Number(Number.parseInt((t = i.dataset.refcount) != null ? t : "0") + 1).toString() : (i = document.createElement("div"), i.setAttribute("aria-hidden", "true"), i.dataset.refcount = "1", i.id = e, document.body.append(i)), i;
}
function wa(e) {
  var t;
  let i = document.getElementById(e);
  if (!i) return;
  let r = Number.parseInt((t = i.getAttribute("data-refcount")) != null ? t : "0");
  r <= 1 ? i.remove() : i.dataset.refcount = Number(r - 1).toString();
}
function Qd(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function F1(e, t) {
  let i = new W({ from: e.context }), r = new M({ mode: "math", type: "root", body: Ae(t, { context: i }) }), a = fo(xa(new B(r.render(i), { classes: "ML__base" }), i));
  return go(a, { classes: "ML__latex" }).toMarkup();
}
function z1(e, t) {
  var i;
  if (t.length === 0) {
    kr(e);
    return;
  }
  let r = "";
  for (let [n, o] of t.entries()) {
    let l = o, s = F1(e, o), u = D1(e.keybindings, l).join("<br>");
    r += `<li role="button" data-command="${Qd(l)}" ${n === e.suggestionIndex ? "class=ML__popover__current" : ""}><span class="ML__popover__latex">${Qd(l)}</span><span class="ML__popover__command">${s}</span>`, u && (r += `<span class="ML__popover__keybinding">${u}</span>`), r += "</li>";
  }
  let a = K1(e, `<ul>${r}</ul>`);
  Yl() && ((i = a.querySelector(".ML__popover__current")) == null || i.scrollIntoView({ block: "nearest", inline: "nearest" })), setTimeout(() => {
    var n;
    a && !Yl() && (a.classList.add("is-visible"), So(e), (n = a.querySelector(".ML__popover__current")) == null || n.scrollIntoView({ block: "nearest", inline: "nearest" }));
  }, 32);
}
function Yl() {
  let e = document.getElementById("mathlive-suggestion-popover");
  return e ? e.classList.contains("is-visible") : !1;
}
function So(e, t) {
  var i, r, a;
  if (!e.element || e.element.mathfield !== e || !Yl()) return;
  if (((i = e.model.at(e.model.position)) == null ? void 0 : i.type) !== "latex") {
    kr(e);
    return;
  }
  if (t != null && t.deferred) {
    setTimeout(() => So(e), 32);
    return;
  }
  let n = In(e.field);
  if (!n) return;
  let o = window.innerHeight || document.documentElement.clientHeight || document.body.clientHeight, l = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth, s = window.innerWidth - document.documentElement.clientWidth, u = window.innerHeight - document.documentElement.clientHeight, c = (a = (r = window.mathVirtualKeyboard) == null ? void 0 : r.boundingRect.height) != null ? a : 0, d = document.getElementById("mathlive-suggestion-popover");
  n.x + d.offsetWidth / 2 > l - s ? d.style.left = `${l - d.offsetWidth - s}px` : n.x - d.offsetWidth / 2 < 0 ? d.style.left = "0" : d.style.left = `${n.x - d.offsetWidth / 2}px`;
  let h = n.y - n.height;
  o - u - c - n.y < h ? (d.classList.add("ML__popover--reverse-direction"), d.classList.remove("top-tip"), d.classList.add("bottom-tip"), d.style.top = `${n.y - n.height - d.offsetHeight - 15}px`) : (d.classList.remove("ML__popover--reverse-direction"), d.classList.add("top-tip"), d.classList.remove("bottom-tip"), d.style.top = `${n.y + 15}px`);
}
function kr(e) {
  e.suggestionIndex = 0, document.getElementById("mathlive-suggestion-popover") && wa("mathlive-suggestion-popover");
}
function K1(e, t) {
  let i = document.getElementById("mathlive-suggestion-popover");
  return i ? wa("mathlive-suggestion-popover") : (Et("suggestion-popover"), Et("core")), i = Mo("mathlive-suggestion-popover"), i.addEventListener("pointerdown", (r) => r.preventDefault()), i.addEventListener("click", (r) => {
    let a = r.target;
    for (; a && !a.dataset.command; ) a = a.parentElement;
    a && (ni(e, "reject"), Y.insert(e.model, a.dataset.command, { selectionMode: "placeholder", format: "latex", mode: "math" }), e.dirty = !0, e.focus());
  }), i.innerHTML = globalThis.MathfieldElement.createHTML(t), i;
}
function $1() {
  document.getElementById("mathlive-suggestion-popover") && (wa("mathlive-suggestion-popover"), ri("suggestion-popover"), ri("core"));
}
function O1() {
  let e = String(new Error().stack).replace(/^Error.*\n/, "").split(`
`);
  if (e.length === 0) return console.error(`Can't use relative paths to specify assets location because the sourcefile location could not be determined (unexpected stack trace format "${new Error().stack}").`), "";
  let t = e[1], i = t.match(/http.*\.ts[\?:]/);
  return i && (t = e[2]), i = t.match(/(https?:.*):[0-9]+:[0-9]+/), i || (i = t.match(/at (.*(\.ts))[\?:]/), i || (i = t.match(/at (.*(\.mjs|\.js))[\?:]/))), i ? i[1] : (console.error(e), console.error(`Can't use relative paths to specify assets location because the source file location could not be determined (unexpected location "${t}").`), "");
}
var Ht = null, e0, t0, yl = ((t0 = (e0 = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : e0.currentScript) == null ? void 0 : t0.src) || O1();
async function lp(e) {
  if (/^(?:[a-z+]+:)?\/\//i.test(e)) {
    try {
      return new URL(e).href;
    } catch {
    }
    if (e.startsWith("//")) try {
      return new URL(`${window.location.protocol}${e}`).href;
    } catch {
    }
    return e;
  }
  if (Ht === null) try {
    let t = await fetch(yl, { method: "HEAD" });
    t.status === 200 && (Ht = t.url, Ht = Ht.replace(/\/\+esm$/, "/"), Ht.includes("jsdelivr.net/") && (Ht += "/"));
  } catch {
    console.error(`Invalid URL "${e}" (relative to "${yl}")`);
  }
  return new URL(e, Ht ?? yl).href;
}
function P1(e, t, i = {}) {
  return new FontFace(e, `url(${t}.woff2) format('woff2')`, i);
}
var Re = "not-loaded";
async function I1() {
  return Re = "not-loaded", ka();
}
async function ka() {
  var e;
  if (Re === "not-loaded") {
    if (Re = "loading", (e = getComputedStyle(document.documentElement).getPropertyValue("--ML__static-fonts")) != null ? e : !1) {
      Re = "ready";
      return;
    }
    if (document.body.classList.remove("ML__fonts-did-not-load"), "fonts" in document) {
      let t = ["KaTeX_Main", "KaTeX_Math", "KaTeX_AMS", "KaTeX_Caligraphic", "KaTeX_Fraktur", "KaTeX_SansSerif", "KaTeX_Script", "KaTeX_Typewriter", "KaTeX_Size1", "KaTeX_Size2", "KaTeX_Size3", "KaTeX_Size4"], i = Array.from(document.fonts).map((n) => n.family);
      if (t.every((n) => i.includes(n))) {
        Re = "ready";
        return;
      }
      if (!globalThis.MathfieldElement.fontsDirectory) {
        Re = "not-loaded";
        return;
      }
      let r = await lp(globalThis.MathfieldElement.fontsDirectory);
      if (!r) {
        document.body.classList.add("ML__fonts-did-not-load"), Re = "error";
        return;
      }
      r.endsWith("/") && (r = r.slice(0, -1));
      let a = [["KaTeX_Main-Regular"], ["KaTeX_Main-BoldItalic", { style: "italic", weight: "bold" }], ["KaTeX_Main-Bold", { weight: "bold" }], ["KaTeX_Main-Italic", { style: "italic" }], ["KaTeX_Math-Italic", { style: "italic" }], ["KaTeX_Math-BoldItalic", { style: "italic", weight: "bold" }], ["KaTeX_AMS-Regular"], ["KaTeX_Caligraphic-Regular"], ["KaTeX_Caligraphic-Bold", { weight: "bold" }], ["KaTeX_Fraktur-Regular"], ["KaTeX_Fraktur-Bold", { weight: "bold" }], ["KaTeX_SansSerif-Regular"], ["KaTeX_SansSerif-Bold", { weight: "bold" }], ["KaTeX_SansSerif-Italic", { style: "italic" }], ["KaTeX_Script-Regular"], ["KaTeX_Typewriter-Regular"], ["KaTeX_Size1-Regular"], ["KaTeX_Size2-Regular"], ["KaTeX_Size3-Regular"], ["KaTeX_Size4-Regular"]].map((n) => P1(n[0].replace(/-[a-zA-Z]+$/, ""), `${r}/${n[0]}`, n[1]));
      try {
        (await Promise.all(a.map((n) => {
          try {
            return n.load();
          } catch {
          }
        }))).forEach((n) => document.fonts.add(n)), Re = "ready";
        return;
      } catch (n) {
        console.error(`MathLive 0.111.1: The math fonts could not be loaded from "${r}"`, { cause: n }), document.body.classList.add("ML__fonts-did-not-load");
      }
      Re = "error";
    }
  }
}
function N1(e, t = 0) {
  let i = 3735928559 ^ t, r = 1103547991 ^ t;
  for (let a = 0; a < e.length; a++) {
    let n = e.charCodeAt(a);
    i = Math.imul(i ^ n, 2654435761), r = Math.imul(r ^ n, 1597334677);
  }
  return i = Math.imul(i ^ i >>> 16, 2246822507), i ^= Math.imul(r ^ r >>> 13, 3266489909), r = Math.imul(r ^ r >>> 16, 2246822507), r ^= Math.imul(i ^ i >>> 13, 3266489909), 4294967296 * (2097151 & r) + (i >>> 0);
}
function ue(e, t) {
  !e || e.dirty || !e.field || (e.resizeObserver.unobserve(e.field), e.dirty = !0, requestAnimationFrame(() => {
    ct(e) && e.dirty && (e.atomBoundsCache = /* @__PURE__ */ new Map(), zi(e, t), e.resizeObserver.observe(e.field), e.resizeObserverStarted = !0);
  }));
}
function R1(e, t) {
  var i;
  t = t ?? {};
  let r = new W({ from: y(f({}, e.context), { atomIdsSettings: { seed: t.forHighlighting ? N1(M.serialize([e.model.root], { expandMacro: !1, defaultMode: e.options.defaultMode })) : "random", groupNumbers: (i = t.forHighlighting) != null ? i : !1 }, letterShapeStyle: e.options.letterShapeStyle }), mathstyle: e.options.defaultMode === "inline-math" ? "textstyle" : "displaystyle" }), a = e.model.root.render(r);
  return go(xa(a, r), { classes: e.hasEditablePrompts ? "ML__latex ML__prompting" : "ML__latex", attributes: { translate: "no", "aria-hidden": "true" } });
}
function sp(e, t) {
  try {
    let { model: i } = e;
    i.root.caret = void 0, i.root.isSelected = !1, i.root.containsCaret = !0;
    for (let r of i.atoms) r.caret = void 0, r.isSelected = !1, r.containsCaret = !1;
    if (i.selectionIsCollapsed) {
      let r = i.at(i.position);
      r.caret = e.model.mode;
      let a = r.parent;
      for (; a; ) a.containsCaret = !0, a = a.parent;
    } else {
      let r = i.getAtoms(i.selection, { includeChildren: !0, includeFirstAtoms: !0 });
      for (let a of r) a.isSelected = !0;
    }
    return R1(e, t).toMarkup();
  } catch (i) {
    return console.error(i), '<span class="ML__latex" translate="no" aria-hidden="true">🚫</span>';
  }
}
function zi(e, t) {
  if (!ct(e)) return;
  t != null || (t = {});
  let i = e.element.querySelector("[part=virtual-keyboard-toggle]");
  i && (i.style.display = e.hasEditableContent ? "" : "none");
  let r = e.field;
  if (!r) return;
  let a = e.isSelectionEditable && e.hasFocus(), n = r.classList.contains("ML__focused");
  n && !a ? r.classList.remove("ML__focused") : !n && a && r.classList.add("ML__focused");
  let o = sp(e, t), l = e.element.querySelector("[part=menu-toggle]");
  if (l) {
    let s = !1;
    (e.disabled || e.readOnly && !e.hasEditableContent || e.userSelect === "none") && (s = !0), !s && e.element.offsetWidth < 50 && (s = !0), l.style.display = s ? "none" : "";
  }
  if (e.model.atoms.length <= 1) {
    let s = e.options.contentPlaceholder;
    s && (o += `<span part=placeholder class="ML__content-placeholder">${he(s)}</span>`);
  }
  r.innerHTML = globalThis.MathfieldElement.createHTML(o), ro(e, t.interactive), e.updateToggleLayout(), e.dirty = !1;
}
function ro(e, t) {
  var i;
  let r = e.field;
  if (!r) return;
  for (let u of r.querySelectorAll(".ML__selection, .ML__contains-highlight")) u.remove();
  if (!(t != null && t) && Re !== "error" && Re !== "ready") {
    setTimeout(() => {
      Re === "ready" ? ro(e) : setTimeout(() => ro(e), 128);
    }, 32);
    return;
  }
  let a = e.model;
  (i = e.atomBoundsCache) == null || i.clear();
  let n, o = () => {
    if (n !== void 0) return n;
    let u = r.offsetWidth, c = r.getBoundingClientRect().width;
    return n = Math.floor(c) / u, isNaN(n) && (n = 1), n;
  };
  if (a.selectionIsCollapsed) {
    So(e, { deferred: !0 });
    let u = a.at(a.position);
    for (; u && u.type !== "prompt" && !(u.containsCaret && u.displayContainsHighlight); ) u = u.parent;
    if (u != null && u.containsCaret && u.displayContainsHighlight) {
      let c = o(), d = uh(e, Pi(e, u), c);
      if (d) {
        d.left /= c, d.right /= c, d.top /= c, d.bottom /= c;
        let h = document.createElement("div");
        h.classList.add("ML__contains-highlight"), h.style.position = "absolute", h.style.left = `${d.left + 1}px`, h.style.top = `${Math.ceil(d.top)}px`, h.style.width = `${Math.ceil(d.right - d.left)}px`, h.style.height = `${Math.ceil(d.bottom - d.top)}px`, r.insertBefore(h, r.childNodes[0]);
      }
    }
    return;
  }
  let l = o(), s = q1(ch(e, { excludeAtomsWithBackground: !0 }));
  for (let u of s) {
    u.left /= l, u.right /= l, u.top /= l, u.bottom /= l;
    let c = document.createElement("div");
    c.classList.add("ML__selection"), c.style.position = "absolute", c.style.left = `${u.left}px`, c.style.top = `${u.top}px`, c.style.width = `${Math.ceil(u.right - u.left)}px`, c.style.height = `${Math.max(1, Math.ceil(u.bottom - u.top - 1))}px`, r.insertBefore(c, r.childNodes[0]);
  }
}
function q1(e) {
  let t = [];
  for (let i of e) {
    let r = !1;
    for (let a of t) if (i.left === a.left && i.right === a.right && i.top === a.top && i.bottom === a.bottom) {
      r = !0;
      break;
    }
    r || t.push(i);
  }
  e = t, t = [];
  for (let i of e) {
    let r = 0;
    for (let a of e) if (i.left >= a.left && i.right <= a.right && i.top >= a.top && i.bottom <= a.bottom && (r += 1, r > 1)) break;
    r === 1 && t.push(i);
  }
  return t;
}
function up(e) {
  if (!e) return;
  let t = e.model, i = t.selection, r = M.serialize([t.root], { expandMacro: !1, defaultMode: e.options.defaultMode });
  Y.insert(t, r, { insertionMode: "replaceAll", selectionMode: "after", format: "latex", silenceNotifications: !0, mode: "math" });
  let a = t.silenceNotifications;
  t.silenceNotifications = !0, t.selection = i, t.silenceNotifications = a, ue(e);
}
function i0() {
  for (let e of document.querySelectorAll(".ML__mathfield")) "_mathfield" in e && up(e._mathfield);
}
var $s = 3, ht;
function Se(e, t) {
  t = f({ target: "mathfield", canUndo: !1, audioFeedback: void 0, changeContent: !1, changeSelection: !1 }, t ?? {}), ht || (ht = {});
  for (let i of Object.keys(e)) ht[i], ht[i] = y(f({}, t), { fn: e[i] });
}
function Os(e) {
  let t;
  if (Array.isArray(e)) {
    if (e[0] === "performWithFeedback") return Os(e[1]);
    t = e[0];
  } else t = e;
  return ht[t];
}
function fr(e) {
  var t;
  return (t = Os(e)) == null ? void 0 : t.target;
}
function V1(e, t) {
  var i, r;
  if (t = ma(t), !t) return !1;
  let a, n = [], o = !1, l = !1;
  xe(t) ? (a = t[0], n = t.slice(1)) : a = t;
  let s = ht[a], u = s == null ? void 0 : s.target;
  if (u === "model") {
    if (!e.isSelectionEditable && s != null && s.changeContent) return e.model.announce("plonk"), !1;
    /^(delete|add)/.test(a) && (a !== "deleteBackward" && e.flushInlineShortcutBuffer(), e.snapshot(a)), /^complete/.test(a) || ko(e), ht[a].fn(e.model, ...n), _a(e), l = !0, o = !0;
  } else if (u === "virtual-keyboard") l = (r = (i = window.mathVirtualKeyboard) == null ? void 0 : i.executeCommand(t)) != null ? r : !1, o = !0;
  else if (ht[a]) {
    if (!e.isSelectionEditable && s != null && s.changeContent) return e.model.announce("plonk"), !1;
    /^(undo|redo)/.test(a) && e.flushInlineShortcutBuffer(), l = ht[a].fn(e, ...n), o = !0;
  } else throw new Error(`Unknown command "${a}"`);
  return u !== "virtual-keyboard" && (!e.model.selectionIsCollapsed || s != null && s.changeSelection && a !== "deleteBackward") && (e.flushInlineShortcutBuffer(), s != null && s.changeContent || e.stopCoalescingUndo(), e.defaultStyle = {}), l && (s != null && s.changeSelection && o ? (e.dirty = !0, e.scrollIntoView()) : ue(e)), o;
}
function j1(e, t) {
  var i;
  if (!e) return !1;
  e.focus(), Rs.keypressVibration && fs() && navigator.vibrate($s);
  let r = Os(t);
  globalThis.MathfieldElement.playSound((i = r == null ? void 0 : r.audioFeedback) != null ? i : "keypress");
  let a = e.executeCommand(t);
  return e.scrollIntoView(), a;
}
Se({ performWithFeedback: (e, t) => j1(e, t) });
function H1(e) {
  return _a(e, { atIndex: e.suggestionIndex + 1 }), !1;
}
function W1(e) {
  return _a(e, { atIndex: e.suggestionIndex - 1 }), !1;
}
Se({ complete: ni }, { target: "mathfield", audioFeedback: "return", canUndo: !0, changeContent: !0, changeSelection: !0 });
Se({ dispatchEvent: (e, t, i) => {
  var r, a;
  return (a = (r = e.host) == null ? void 0 : r.dispatchEvent(new CustomEvent(t, { detail: i }))) != null ? a : !1;
} }, { target: "mathfield" });
Se({ nextSuggestion: H1, previousSuggestion: W1 }, { target: "mathfield", audioFeedback: "keypress", changeSelection: !0 });
function ma(e) {
  if (!e) return;
  if (xe(e) && e.length > 0) {
    let i = e[0];
    return i = i.replace(/-\w/g, (r) => r[1].toUpperCase()), i === "performWithFeedback" && e.length === 2 ? [i, ma(e[1])] : [i, ...e.slice(1)];
  }
  if (typeof e != "string") return;
  let t = e.trim().match(/^([a-zA-Z0-9-]+)\((.*)\)$/);
  if (t) {
    let i = t[1].replace(/-\w/g, (a) => a[1].toUpperCase()), r = t[2].split(",").map((a) => a.trim());
    return [i, ...r.map((a) => {
      if (/"[^"]*"/.test(a) || /'[^']*'/.test(a)) return a.slice(1, -1);
      if (/^true$/.test(a)) return !0;
      if (/^false$/.test(a)) return !1;
      if (/^[-]?\d+$/.test(a)) return parseInt(a, 10);
      if (/^\{.*\}$/.test(a)) try {
        return JSON.parse(a);
      } catch {
        return console.error("Invalid argument:", a), a;
      }
      return ma(a);
    })];
  }
  return e.replace(/-\w/g, (i) => i[1].toUpperCase());
}
var ao = "mathlive#virtual-keyboard-message";
function Ps(e) {
  var t;
  return e.type !== "message" ? !1 : ((t = e.data) == null ? void 0 : t.type) === ao;
}
var U1 = class cp {
  constructor() {
    this.targetOrigin = window.origin, this.originValidator = "none", this.targetWindow = window.top, this._boundingRect = new DOMRect(0, 0, 0, 0), this._isShifted = !1, window.addEventListener("message", this), this.sendMessage("proxy-created"), this.listeners = {};
  }
  static get singleton() {
    return this._singleton || (this._singleton = new cp()), this._singleton;
  }
  getKeycap(t) {
  }
  setKeycap(t, i) {
    this.sendMessage("update-setting", { setKeycap: { keycap: t, value: i } });
  }
  set alphabeticLayout(t) {
    this.sendMessage("update-setting", { alphabeticLayout: t });
  }
  set layouts(t) {
    this.sendMessage("update-setting", { layouts: t });
  }
  get normalizedLayouts() {
    return [];
  }
  set editToolbar(t) {
    this.sendMessage("update-setting", { editToolbar: t });
  }
  set container(t) {
    throw new Error("Container inside an iframe cannot be changed");
  }
  show(t) {
    this.dispatchEvent(new CustomEvent("before-virtual-keyboard-toggle", { detail: { visible: !0 }, bubbles: !0, cancelable: !0, composed: !0 })) && (this.sendMessage("show", t), this.dispatchEvent(new Event("virtual-keyboard-toggle")));
  }
  hide(t) {
    this.dispatchEvent(new CustomEvent("before-virtual-keyboard-toggle", { detail: { visible: !1 }, bubbles: !0, cancelable: !0, composed: !0 })) && (this.sendMessage("hide", t), this.dispatchEvent(new Event("virtual-keyboard-toggle")));
  }
  get isShifted() {
    return this._isShifted;
  }
  get visible() {
    return this._boundingRect.height > 0;
  }
  set visible(t) {
    t ? this.show() : this.hide();
  }
  get boundingRect() {
    return this._boundingRect;
  }
  executeCommand(t) {
    return this.sendMessage("execute-command", { command: t }), !0;
  }
  updateToolbar(t) {
    this.sendMessage("update-toolbar", t);
  }
  update(t) {
    this.sendMessage("update-setting", t);
  }
  connect() {
    this.sendMessage("connect");
  }
  disconnect() {
    this.sendMessage("disconnect");
  }
  addEventListener(t, i, r) {
    this.listeners[t] || (this.listeners[t] = /* @__PURE__ */ new Set()), this.listeners[t].has(i) || this.listeners[t].add(i);
  }
  dispatchEvent(t) {
    return !this.listeners[t.type] || this.listeners[t.type].size === 0 ? !0 : (this.listeners[t.type].forEach((i) => {
      typeof i == "function" ? i(t) : i == null || i.handleEvent(t);
    }), !t.defaultPrevented);
  }
  removeEventListener(t, i, r) {
    this.listeners[t] && this.listeners[t].delete(i);
  }
  handleEvent(t) {
    if (Ps(t)) {
      if (!Es(t.origin, this.originValidator)) throw new DOMException(`Message from unknown origin (${t.origin}) cannot be handled`, "SecurityError");
      this.handleMessage(t.data);
    }
  }
  handleMessage(t) {
    let { action: i } = t;
    if (i === "execute-command") {
      let { command: r } = t;
      fr(r) === "virtual-keyboard" && this.executeCommand(r);
      return;
    }
    if (i === "synchronize-proxy") {
      this._boundingRect = t.boundingRect, this._isShifted = t.isShifted;
      return;
    }
    if (i === "geometry-changed") {
      this._boundingRect = t.boundingRect, this.dispatchEvent(new Event("geometrychange"));
      return;
    }
  }
  sendMessage(t, i = {}) {
    if (!this.targetWindow) throw new DOMException("A frame does not have access to the top window and can't communicate with the keyboard.", "SecurityError");
    this.targetWindow.postMessage(f({ type: ao, action: t }, i), this.targetOrigin);
  }
}, X1 = { numeric: { label: "123", labelClass: "MLK__tex-math", tooltip: "keyboard.tooltip.numeric", rows: [[{ latex: "x", shift: "y", variants: ["y", "z", "t", "r", "x^2", "x^n", "x^{#?}", "x_n", "x_i", "x_{#?}", { latex: "f(#?)", class: "small" }, { latex: "g(#?)", class: "small" }] }, { latex: "n", shift: "a", variants: ["i", "j", "p", "k", "a", "u"] }, "[separator-5]", "[7]", "[8]", "[9]", "[/]", "[separator-5]", { latex: "\\exponentialE", shift: "\\ln", variants: ["\\exp", "\\times 10^{#?}", "\\ln", "\\log_{10}", "\\log", "\\lg", "\\operatorname{lb}"] }, { latex: "\\imaginaryI", variants: ["\\Re", "\\Im", "\\imaginaryJ", "\\Vert #0 \\Vert"] }, { latex: "\\pi", shift: "\\sin", variants: ["\\prod", { latex: "\\theta", aside: "theta" }, { latex: "\\rho", aside: "rho" }, { latex: "\\tau", aside: "tau" }, "\\sin", "\\cos", "\\tan"] }], [{ label: "<", latex: "<", class: "hide-shift", shift: { latex: "\\le", label: "≤" } }, { label: ">", latex: ">", class: "hide-shift", shift: { latex: "\\ge", label: "≥" } }, "[separator-5]", "[4]", "[5]", "[6]", "[*]", "[separator-5]", { class: "hide-shift", latex: "#@^2}", shift: "#@^{\\prime}}" }, { latex: "#@^{#0}}", class: "hide-shift", shift: "#@_{#?}" }, { class: "hide-shift", latex: "\\sqrt{#0}", shift: { latex: "\\sqrt[#0]{#?}}" } }], ["[(]", "[)]", "[separator-5]", "[1]", "[2]", "[3]", "[-]", "[separator-5]", { latex: "\\int^{\\infty}_{0}\\!#?\\,\\mathrm{d}x", class: "small hide-shift", shift: "\\int", variants: [{ latex: "\\int_{#?}^{#?}", class: "small" }, { latex: "\\int", class: "small" }, { latex: "\\iint", class: "small" }, { latex: "\\iiint", class: "small" }, { latex: "\\oint", class: "small" }, "\\mathrm{d}x", { latex: "\\dfrac{\\mathrm{d}}{\\mathrm{d} x}", class: "small" }, { latex: "\\frac{\\partial}{\\partial x}", class: "small" }, "\\partial"] }, { class: "hide-shift", latex: "\\forall", shift: "\\exists" }, { label: "[backspace]", width: 1 }], [{ label: "[shift]", width: 2 }, "[separator-5]", "[0]", "[.]", "[=]", "[+]", "[separator-5]", "[left]", "[right]", { label: "[action]", width: 1 }]] }, greek: { label: "&alpha;&beta;&gamma;", labelClass: "MLK__tex-math", tooltip: "keyboard.tooltip.greek", rows: [[{ label: "<i>&#x03c6;</i>", class: "MLK__tex hide-shift", insert: "\\varphi", aside: "phi var.", shift: "\\Phi" }, { label: "<i>&#x03c2;</i>", class: "MLK__tex hide-shift", insert: "\\varsigma", aside: "sigma var.", shift: "\\Sigma" }, { label: "<i>&#x03f5;</i>", class: "MLK__tex hide-shift", insert: "\\epsilon", aside: "epsilon", shift: '\\char"0190' }, { label: "<i>&rho;</i>", class: "MLK__tex hide-shift", insert: "\\rho", aside: "rho", shift: '\\char"3A1' }, { label: "<i>&tau;</i>", class: "MLK__tex hide-shift", insert: "\\tau", aside: "tau", shift: '\\char"3A4' }, { label: "<i>&upsilon;</i>", class: "MLK__tex hide-shift", insert: "\\upsilon", aside: "upsilon", shift: "\\Upsilon" }, { label: "<i>&theta;</i>", class: "MLK__tex hide-shift", insert: "\\theta", aside: "theta", shift: "\\Theta" }, { label: "<i>&iota;</i>", class: "MLK__tex hide-shift", insert: "\\iota", aside: "iota", shift: '\\char"399' }, { label: "<i>&omicron;</i>", class: "MLK__tex hide-shift", insert: "\\omicron", aside: "omicron", shift: '\\char"39F' }, { label: "<i>&pi;</i>", class: "MLK__tex hide-shift", insert: "\\pi", aside: "pi", shift: "\\Pi" }], ["[separator-5]", { label: "<i>&alpha;</i>", class: "MLK__tex hide-shift", insert: "\\alpha", aside: "alpha", shift: '\\char"391' }, { label: "<i>&sigma;</i>", class: "MLK__tex hide-shift", insert: "\\sigma", aside: "sigma", shift: "\\Sigma" }, { label: "<i>&delta;</i>", class: "MLK__tex hide-shift", insert: "\\delta", aside: "delta", shift: "\\Delta" }, { latex: "\\phi", class: "MLK__tex hide-shift", insert: "\\phi", aside: "phi", shift: "\\Phi" }, { label: "<i>&gamma;</i>", class: "MLK__tex hide-shift", insert: "\\gamma", aside: "gamma", shift: "\\Gamma" }, { label: "<i>&eta;</i>", class: "MLK__tex hide-shift", insert: "\\eta", aside: "eta", shift: '\\char"397' }, { label: "<i>&xi;</i>", class: "MLK__tex hide-shift", insert: "\\xi", aside: "xi", shift: "\\Xi" }, { label: "<i>&kappa;</i>", class: "MLK__tex hide-shift", insert: "\\kappa", aside: "kappa", shift: "\\Kappa" }, { label: "<i>&lambda;</i>", class: "MLK__tex hide-shift", insert: "\\lambda", aside: "lambda", shift: "\\Lambda" }, "[separator-5]"], ["[shift]", { label: "<i>&zeta;</i>", class: "MLK__tex hide-shift", insert: "\\zeta", aside: "zeta", shift: '\\char"396' }, { label: "<i>&chi;</i>", class: "MLK__tex hide-shift", insert: "\\chi", aside: "chi", shift: '\\char"3A7' }, { label: "<i>&psi;</i>", class: "MLK__tex hide-shift", insert: "\\psi", aside: "psi", shift: "\\Psi" }, { label: "<i>&omega;</i>", class: "MLK__tex hide-shift", insert: "\\omega", aside: "omega", shift: "\\Omega" }, { label: "<i>&beta;</i>", class: "MLK__tex hide-shift", insert: "\\beta", aside: "beta", shift: '\\char"392' }, { label: "<i>&nu;</i>", class: "MLK__tex hide-shift", insert: "\\nu", aside: "nu", shift: '\\char"39D' }, { label: "<i>&mu;</i>", class: "MLK__tex hide-shift", insert: "\\mu", aside: "mu", shift: '\\char"39C' }, "[backspace]"], ["[separator]", { label: "<i>&#x03b5;</i>", class: "MLK__tex", insert: "\\varepsilon", aside: "epsilon var." }, { label: "<i>&#x03d1;</i>", class: "MLK__tex", insert: "\\vartheta", aside: "theta var." }, { label: "<i>&#x3f0;</i>", class: "MLK__tex", insert: "\\varkappa", aside: "kappa var." }, { label: "<i>&#x03d6;</i>", class: "MLK__tex", insert: "\\varpi", aside: "pi var." }, { label: "<i>&#x03f1;</i>", class: "MLK__tex", insert: "\\varrho", aside: "rho var." }, "[left]", "[right]", "[action]"]] }, symbols: { label: "&infin;≠∈", labelClass: "MLK__tex", tooltip: "keyboard.tooltip.symbols", rows: [[{ latex: "\\sin", shift: "\\sin^{-1}", variants: [{ class: "small", latex: "\\sinh" }, { class: "small", latex: "\\sin^{-1}" }, { class: "small", latex: "\\operatorname{arsinh}" }] }, "\\ln", { latex: "\\mathrm{abs}", insert: "\\mathrm{abs}\\left(#0\\right)" }, { latex: "\\rightarrow", shift: "\\Rightarrow", variants: [{ latex: "\\implies", aside: "implies" }, { latex: "\\to", aside: "to" }, "\\dashv", { latex: "\\roundimplies", aside: "round implies" }] }, { latex: "\\exists", variants: ["\\nexists"], shift: "\\nexists" }, { latex: "\\in", shift: "\\notin", variants: ["\\notin", "\\owns"] }, "\\cup", { latex: "\\overrightarrow{#@}", shift: "\\overleftarrow{#@}", variants: ["\\overleftarrow{#@}", "\\bar{#@}", "\\vec{#@}", "\\hat{#@}", "\\check{#@}", "\\dot{#@}", "\\ddot{#@}", "\\mathring{#@}", "\\breve{#@}", "\\acute{#@}", "\\tilde{#@}", "\\grave{#@}"] }, { class: "small hide-shift", latex: "\\lim_{#?}", shift: "\\lim_{x\\to\\infty}", variants: [{ class: "small", latex: "\\liminf_{#?}" }, { class: "small", latex: "\\limsup_{#?}" }] }, "\\exponentialE"], [{ latex: "\\cos", shift: "\\cos^{-1}", variants: [{ class: "small", latex: "\\cosh" }, { class: "small", latex: "\\cos^{-1}" }, { class: "small", latex: "\\operatorname{arcosh}" }] }, { latex: "\\log", shift: "\\log_{10}", variants: ["\\log_{#0}", "\\log_{10}"] }, "\\left\\vert#0\\right\\vert", { latex: "\\larr", shift: "\\lArr", variants: [{ latex: "\\impliedby", aside: "implied by" }, { latex: "\\gets", aside: "gets" }, "\\lArr", "\\vdash", { latex: "\\models", aside: "models" }] }, { latex: "\\forall", shift: "\\lnot", variants: [{ latex: "\\land", aside: "and" }, { latex: "\\lor", aside: "or" }, { latex: "\\oplus", aside: "xor" }, { latex: "\\lnot", aside: "not" }, { latex: "\\downarrow", aside: "nor" }, { latex: "\\uparrow", aside: "nand" }, { latex: "\\curlywedge", aside: "nor" }, { latex: "\\bar\\curlywedge", aside: "nand" }] }, { latex: "\\ni", shift: "\\not\\owns" }, "\\cap", { latex: "\\overline{#@}", shift: "\\underline{#@}", variants: ["\\overbrace{#@}", "\\overlinesegment{#@}", "\\overleftrightarrow{#@}", "\\overrightarrow{#@}", "\\overleftarrow{#@}", "\\overgroup{#@}", "\\underbrace{#@}", "\\underlinesegment{#@}", "\\underleftrightarrow{#@}", "\\underrightarrow{#@}", "\\underleftarrow{#@}", "\\undergroup{#@}"] }, { class: "hide-shift small", latex: "\\int", shift: "\\iint", variants: [{ latex: "\\int_{#?}^{#?}", class: "small" }, { latex: "\\int", class: "small" }, { latex: "\\smallint", class: "small" }, { latex: "\\iint", class: "small" }, { latex: "\\iiint", class: "small" }, { latex: "\\oint", class: "small" }, "\\intop", "\\iiint", "\\oiint", "\\oiiint", "\\intclockwise", "\\varointclockwise", "\\ointctrclockwise", "\\intctrclockwise"] }, { latex: "\\pi", shift: "\\tau", variants: ["\\tau"] }], [{ latex: "\\tan", shift: "\\tan^{-1}", variants: [{ class: "small", latex: "\\tanh" }, { class: "small", latex: "\\tan^{-1}" }, { class: "small", latex: "\\operatorname{artanh}" }, { class: "small", latex: "\\arctan" }, { class: "small", latex: "\\operatorname{arctg}" }, { class: "small", latex: "\\operatorname{tg}" }] }, { latex: "\\exp", insert: "\\exp\\left(#0\\right)", variants: ["\\exponentialE^{#0}"] }, "\\left\\Vert#0\\right\\Vert", { latex: "\\lrArr", shift: "\\leftrightarrow", variants: [{ latex: "\\iff", aside: "if and only if" }, "\\leftrightarrow", "\\leftrightarrows", "\\Leftrightarrow", { latex: "^\\biconditional", aside: "biconditional" }] }, { latex: "\\vert", shift: "!" }, { latex: "#@^{\\complement}", aside: "complement", variants: [{ latex: "\\setminus", aside: "set minus" }, { latex: "\\smallsetminus", aside: "small set minus" }] }, { latex: "\\subset", shift: "\\subseteq", variants: ["\\subset", "\\subseteq", "\\subsetneq", "\\varsubsetneq", "\\subsetneqq", "\\nsubset", "\\nsubseteq", "\\supset", "\\supseteq", "\\supsetneq", "\\supsetneqq", "\\nsupset", "\\nsupseteq"] }, { latex: "#@^{\\prime}", shift: "#@^{\\doubleprime}", variants: ["#@^{\\doubleprime}", "#@\\degree"] }, { latex: "\\mathrm{d}", shift: "\\partial", variants: ["\\mathrm{d}x", { latex: "\\dfrac{\\mathrm{d}}{\\mathrm{d} x}", class: "small" }, { latex: "\\frac{\\partial}{\\partial x}", class: "small" }, "\\partial"] }, { latex: "\\infty", variants: ["\\aleph_0", "\\aleph_1", "\\omega", "\\mathfrak{m}"] }], [{ label: "[shift]", width: 2 }, { class: "box", latex: ",", shift: ";", variants: [";", "?"] }, { class: "box", latex: "\\colon", shift: "\\Colon", variants: [{ latex: "\\Colon", aside: "such that", class: "box" }, { latex: ":", aside: "ratio", class: "box" }, { latex: "\\vdots", aside: "", class: "box" }, { latex: "\\ddots", aside: "", class: "box" }, { latex: "\\ldotp", aside: "low dot", class: "box" }, { latex: "\\cdotp", aside: "center dot", class: "box" }, { latex: "\\ldots", aside: "low ellipsis", class: "box" }, { latex: "\\cdots", aside: "center ellipsis", class: "box" }, { latex: "\\therefore", aside: "therefore", class: "box" }, { latex: "\\because", aside: "because", class: "box" }] }, { class: "box", latex: "\\cdot", aside: "centered dot", shift: "\\ast", variants: ["\\circ", "\\bigcirc", "\\bullet", "\\odot", "\\oslash", "\\circledcirc", "\\ast", "\\star", "\\times", "\\doteq", "\\doteqdot"] }, "[separator]", "[left]", "[right]", { label: "[backspace]", width: 1, class: "action hide-shift" }, { label: "[action]", width: 1 }]] }, compact: { label: "compact", rows: [["[+]", "[-]", "[*]", "[/]", "[=]", "[.]", "[(]", "[)]", "\\sqrt{#0}", "#@^{#?}"], ["[1]", "[2]", "[3]", "[4]", "[5]", "[6]", "[7]", "[8]", "[9]", "[0]"], ["[hr]"], ["[undo]", "[redo]", "[separator]", "[separator]", "[separator]", "[left]", "[right]", { label: "[backspace]", class: "action hide-shift" }, "[hide-keyboard]"]] }, minimalist: { label: "minimalist", layers: [{ style: `
          div.minimalist-backdrop {
            display: flex;
            justify-content: center;
          }          
          div.minimalist-container {
            --keycap-height: 40px;
            --keycap-max-width: 53px;
            --keycap-small-font-size: 12px;
            background: var(--keyboard-background);
            padding: 20px 20px 0px 20px;
            border-top-left-radius: 8px;
            border-top-right-radius: 8px;
            border: 1px solid var(--keyboard-border);
            box-shadow: 0 0 32px rgb(0 0 0 / 30%);
          }        
        `, backdrop: "minimalist-backdrop", container: "minimalist-container", rows: [["+", "-", "\\times", { latex: "\\frac{#@}{#0}", class: "small" }, "=", "[.]", "(", ")", { latex: "\\sqrt{#0}", class: "small" }, { latex: "#@^{#?}", class: "small" }], ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"], ["[hr]"], ["[undo]", "[redo]", "[separator]", "[separator]", "[separator]", "[left]", "[right]", { label: "[backspace]", class: "action hide-shift" }, "[hide-keyboard]"]] }] }, "numeric-only": { label: "123", labelClass: "MLK__tex-math", tooltip: "keyboard.tooltip.numeric", id: "numeric-only", rows: [["7", "8", "9", "[separator]", { label: "[backspace]", width: 2 }], ["4", "5", "6", "[separator]", "[separator]", "[separator]"], ["1", "2", "3", "[separator]", "[separator]", "[separator]"], ["0", { label: "[.]", variants: [] }, "-", "[separator]", "[left]", "[right]"]] } }, qn = { 0: ["\\varnothing", "\\infty"], 1: ["\\frac{1}{#@}", "#@^{-1}", "\\times 10^{#?}", "\\phi", "\\imaginaryI"], 2: ["\\frac{1}{2}", "#@^2", "\\sqrt2", "\\exponentialE"], 3: ["\\frac{1}{3}", "#@^3", "\\sqrt3", "\\pi"], 4: ["\\frac{1}{4}", "#@^4"], 5: ["\\frac{1}{5}", "#@^5", "\\sqrt5"], 6: ["\\frac{1}{6}", "#@^6"], 7: ["\\frac{1}{7}", "#@^7"], 8: ["\\frac{1}{8}", "#@^8"], 9: ["\\frac{1}{9}", "#@^9"], ".": [".", ",", ";", "\\colon"], ",": ["{,}", ".", ";", "\\colon"], a: [{ latex: "\\aleph", aside: "aleph" }, { latex: "\\forall", aside: "for all" }, "å", "à", "á", "â", "ä", "æ"], A: [{ latex: "\\aleph", aside: "aleph" }, { latex: "\\forall", aside: "for all" }, "Å", "À", "Á", "Â", "Ä", "Æ"], b: [{ latex: "\\beth", aside: "beth" }], c: [{ latex: "\\C", aside: "set of complex numbers" }, "ç"], d: [{ latex: "\\daleth", aside: "daleth" }], e: [{ latex: "\\exponentialE", aside: "exponential e" }, { latex: "\\exists", aside: "there is" }, { latex: "\\nexists", aside: "there isn’t" }, "è", "é", "ê", "ë"], E: [{ latex: "\\exponentialE", aside: "exponential e" }, { latex: "\\exists", aside: "there is" }, { latex: "\\nexists", aside: "there isn’t" }, "È", "É", "Ê", "Ë"], g: [{ latex: "\\gimel", aside: "gimel" }], h: [{ latex: "\\hbar", aside: "h bar" }, { latex: "\\hslash", aside: "h slash" }], i: [{ latex: "\\imaginaryI", aside: "imaginary i" }, "ì", "í", "î", "ï"], I: [{ latex: "\\imaginaryI", aside: "imaginary i" }, "Ì", "Í", "Î", "Ï"], j: [{ latex: "\\imaginaryJ", aside: "imaginary j" }], l: [{ latex: "\\ell", aside: "ell" }], n: [{ latex: "\\mathbb{N}", aside: "set of natural numbers" }, "ñ"], o: ["ø", "œ", "ò", "ó", "ô", "ö"], O: ["ø", "Œ", "Ò", "Ó", "Ô", "Ö"], p: [{ latex: "\\mathbb{P}", aside: "set of primes" }], q: [{ latex: "\\mathbb{Q}", aside: "set of rational numbers" }], r: [{ latex: "\\mathbb{R}", aside: "set of real numbers" }], u: ["ù", "ú", "û", "ü"], U: ["Ù", "Ú", "Û", "Ü"], z: [{ latex: "\\mathbb{Z}", aside: "set of integers" }], y: ["ý", "ÿ"], Y: ["Ÿ"], space: [{ latex: '\\char"203A\\!\\char"2039', insert: "\\!", aside: "negative thin space<br>⁻³⧸₁₈ em" }, { latex: '\\char"203A\\,\\char"2039', insert: "\\,", aside: "thin space<br>³⧸₁₈ em" }, { latex: '\\char"203A\\:\\char"2039', insert: "\\:", aside: "medium space<br>⁴⧸₁₈ em" }, { latex: '\\char"203A\\;\\char"2039', insert: "\\;", aside: "thick space<br>⁵⧸₁₈ em" }, { latex: '\\char"203A\\ \\char"2039', insert: "\\ ", aside: "⅓ em" }, { latex: '\\char"203A\\enspace\\char"2039', insert: "\\enspace", aside: "½ em" }, { latex: '\\char"203A\\quad\\char"2039', insert: "\\quad", aside: "1 em" }, { latex: '\\char"203A\\qquad\\char"2039', insert: "\\qquad", aside: "2 em" }] }, ia;
function dp(e, t) {
  var i, r, a, n, o;
  let l = oi.singleton;
  if (!l) return;
  let s = cr(e), u = "";
  if (window.mathVirtualKeyboard.isShifted) {
    let g = (i = l.getKeycap(s == null ? void 0 : s.id)) == null ? void 0 : i.shift;
    typeof g == "object" && "variants" in g && (u = (r = g.variants) != null ? r : "");
  } else u = (n = (a = l.getKeycap(s == null ? void 0 : s.id)) == null ? void 0 : a.variants) != null ? n : "";
  if (typeof u == "string" && !Ql(u) || Array.isArray(u) && u.length === 0) {
    t == null || t();
    return;
  }
  let c = {}, d = "";
  for (let g of G1(u)) {
    let w = Is(g), A = Date.now().toString(36).slice(-2) + Math.floor(Math.random() * 1e5).toString(36);
    c[A] = w;
    let [L, k] = Co(w);
    d += `<div id=${A} class="item ${k}">${L}</div>`;
  }
  let h = document.createElement("div");
  h.setAttribute("aria-hidden", "true"), h.className = "MLK__variant-panel", h.style.height = "auto";
  let p = Object.keys(c).length, m = 5;
  p === 1 ? m = 1 : p === 2 || p === 4 ? m = 2 : p === 3 || p === 5 || p === 6 ? m = 3 : p >= 7 && p < 14 && (m = 4), h.style.width = `calc(var(--variant-keycap-length) * ${m} + 12px)`, h.innerHTML = Rs.createHTML(d), tt.open({ root: (o = l == null ? void 0 : l.container) == null ? void 0 : o.querySelector(".ML__keyboard"), child: h }), ia = new AbortController();
  let { signal: b } = ia, v = e == null ? void 0 : e.getBoundingClientRect();
  if (v) {
    v.top - h.clientHeight < 0 && (h.style.width = "auto", p <= 6 ? h.style.height = "56px" : p <= 12 ? h.style.height = "108px" : p <= 18 ? h.style.height = "205px" : h.classList.add("compact"));
    let g = Math.max(0, Math.min(window.innerWidth - h.offsetWidth, (v.left + v.right - h.offsetWidth) / 2)), w = v.top - h.clientHeight + 5;
    h.style.left = `${g}px`, h.style.top = `${w}px`, h.classList.add("is-visible"), requestAnimationFrame(() => {
      var A;
      h.addEventListener("pointerup", (L) => {
        let k = cr(L.target);
        !(k != null && k.id) || !c[k.id] || (es(c[k.id]), ur(), t == null || t(), L.preventDefault());
      }, { capture: !0, passive: !1, signal: b }), h.addEventListener("pointerenter", (L) => {
        let k = cr(L.target);
        !(k != null && k.id) || !c[k.id] || k.classList.add("is-active");
      }, { capture: !0, signal: b }), h.addEventListener("pointerleave", (L) => {
        let k = cr(L.target);
        L.target && "tagName" in L.target && typeof L.target.tagName == "string" && L.target.tagName.toUpperCase() === "ASIDE" || !(k != null && k.id) || !c[k.id] || k.classList.remove("is-active");
      }, { capture: !0, signal: b }), (A = l.getKeycap(s == null ? void 0 : s.id)) != null && A.stickyVariantPanel ? window.addEventListener("pointerdown", (L) => {
        if (!(L.target instanceof Node)) return;
        let k = h.contains(L.target);
        L.target === h || k || (ur(), t == null || t());
      }, { signal: b }) : (window.addEventListener("pointercancel", () => {
        ur(), t == null || t();
      }, { signal: b }), window.addEventListener("pointerup", () => {
        ur(), t == null || t();
      }, { signal: b }));
    });
  }
}
function ur() {
  ia == null || ia.abort(), ia = null, tt.state === "open" && tt.close();
}
function J1(e) {
  if (e === "foreground-color") {
    let t = [];
    for (let i of Object.keys(Ti)) t.push({ class: "swatch-button", label: '<span style="border: 3px solid ' + Ti[i] + '"></span>', command: ["applyStyle", { color: i }] });
    return t;
  }
  if (e === "background-color") {
    let t = [];
    for (let i of Object.keys(Bi)) t.push({ class: "swatch-button", label: '<span style="background:' + Bi[i] + '"></span>', command: ["applyStyle", { backgroundColor: i }] });
    return t;
  }
}
function Ql(e) {
  return qn[e] !== void 0;
}
function G1(e) {
  var t;
  return typeof e != "string" ? e : (qn[e] || (qn[e] = (t = J1(e)) != null ? t : []), qn[e]);
}
function Z1(e) {
  return typeof e == "string" ? e : Object.entries(e).map(([t, i]) => `${t}:${i} !important`).join(";");
}
function Y1(e) {
  return Object.keys(e).map((t) => `${t} {${Z1(e[t])}}`).join("");
}
function Vr(e) {
  if (!e) return "";
  let t = new W(), i = new M({ mode: "math", type: "root", body: Ae(e, { context: t, args: (a) => a === "@" ? "{\\class{ML__box-placeholder}{\\blacksquare}}" : "\\placeholder{}" }) }), r = fo(xa(new B(i.render(t), { classes: "ML__base" }), t));
  return go(r, { classes: "ML__latex" }).toMarkup();
}
function xn(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Q1(e) {
  return e.replace(/<\/?[^>]+(>|$)/g, " ");
}
function eg(e) {
  var t, i, r, a;
  let n = (a = (r = (i = (t = e.tooltip) != null ? t : typeof e.label == "string" ? Q1(e.label) : void 0) != null ? i : e.insert) != null ? r : e.latex) != null ? a : e.key;
  return n && n.replace(/\s+/g, " ").trim() || null;
}
function tg(e) {
  if (typeof e > "u" || e === null) return null;
  try {
    return JSON.stringify(e);
  } catch {
    return null;
  }
}
function ig(e) {
  var t, i;
  let r = (i = (t = e.insert) != null ? t : e.latex) != null ? i : e.key;
  return r ?? null;
}
function ra(e) {
  if (Array.isArray(e)) return e.map((i) => ra(i)).flat();
  let t = typeof e == "string" ? { markup: e } : e;
  return "rows" in t && Array.isArray(t.rows) && (t.rows = t.rows.map((i) => i.map((r) => Is(r)))), t.id != null || (t.id = "ML__layer_" + Date.now().toString(36).slice(-2) + Math.floor(Math.random() * 1e5).toString(36)), [t];
}
function rg() {
  var e, t;
  let i = window.mathVirtualKeyboard.alphabeticLayout;
  if (i === "auto") {
    let o = oa();
    o && (i = o.virtualLayout), (!i || i === "auto") && (i = (e = { fr: "azerty", be: "azerty", al: "qwertz", ba: "qwertz", cz: "qwertz", de: "qwertz", hu: "qwertz", sk: "qwertz", ch: "qwertz" }[O.locale.slice(0, 2)]) != null ? e : "qwerty");
  }
  let r = { qwerty: ["qwertyuiop", " asdfghjkl ", "^zxcvbnm~"], azerty: ["azertyuiop", "qsdfghjklm", "^ wxcvbn ~"], qwertz: ["qwertzuiop", " asdfghjkl ", "^yxcvbnm~"], dvorak: ["^  pyfgcrl ", "aoeuidhtns", "qjkxbmwvz~"], colemak: [" qwfpgjluy ", "arstdhneio", "^zxcvbkm~"] }, a = (t = r[i]) != null ? t : r.qwerty, n = i === "azerty" ? [[{ label: "1", variants: "1" }, { label: "2", shift: { latex: "é" }, variants: "2" }, { label: "3", shift: { latex: "ù" }, variants: "3" }, { label: "4", variants: "4" }, { label: "5", shift: { label: "(", latex: "(" }, variants: "5" }, { label: "6", shift: { label: ")", latex: ")" }, variants: "6" }, { label: "7", shift: { latex: "è" }, variants: "7" }, { label: "8", shift: { latex: "ê" }, variants: "8" }, { label: "9", shift: { latex: "ç" }, variants: "9" }, { label: "0", shift: { latex: "à" }, variants: "0" }]] : [[{ label: "1", variants: "1" }, { label: "2", variants: "2" }, { label: "3", variants: "3" }, { label: "4", variants: "4" }, { label: "5", shift: { latex: "\\frac{#@}{#?}" }, variants: "5" }, { label: "6", shift: { latex: "#@^#?" }, variants: "6" }, { label: "7", variants: "7" }, { label: "8", shift: { latex: "\\times" }, variants: "8" }, { label: "9", shift: { label: "(", latex: "(" }, variants: "9" }, { label: "0", shift: { label: ")", latex: ")" }, variants: "0" }]];
  for (let o of a) {
    let l = [];
    for (let s of o) /[a-z]/.test(s) ? l.push({ label: s, class: "hide-shift", shift: { label: s.toUpperCase(), variants: Ql(s.toUpperCase()) ? s.toUpperCase() : void 0 }, variants: Ql(s) ? s : void 0 }) : s === "~" ? i !== "dvorak" ? l.push("[backspace]") : l.push({ label: "[backspace]", width: 1 }) : s === "^" ? l.push("[shift]") : s === " " && l.push("[separator-5]");
    n.push(l);
  }
  return n.push(["[-]", "[+]", "[=]", { label: " ", width: 1.5 }, { label: ",", shift: ";", variants: ".", class: "hide-shift" }, "[.]", "[left]", "[right]", { label: "[action]", width: 1.5 }]), { label: "abc", labelClass: "MLK__tex-math", tooltip: "keyboard.tooltip.alphabetic", layers: ra({ rows: n }) };
}
function hp(e) {
  if (e === "alphabetic") return rg();
  if (typeof e == "string") return hp(X1[e]);
  let t;
  if ("rows" in e && Array.isArray(e.rows)) {
    let a = e, { rows: n } = a, o = Xn(a, ["rows"]);
    t = y(f({}, o), { layers: ra({ rows: e.rows }) });
  } else if ("markup" in e && typeof e.markup == "string") {
    let a = e, { markup: n } = a, o = Xn(a, ["markup"]);
    t = y(f({}, o), { layers: ra(e.markup) });
  } else t = f({}, e), "layers" in e ? t.layers = ra(e.layers) : console.error('MathLive 0.111.1: provide either a "rows", "markup" or "layers" property');
  let i = !1, r = !1;
  for (let a of t.layers) if (a.rows) for (let n of a.rows.flat()) {
    gr(n) && (i = !0);
    let o = n.command;
    typeof o == "string" && ["undo", "redo", "cut", "copy", "paste"].includes(o) && (r = !0);
  }
  return (!("displayShiftedKeycaps" in e) || e.displayShiftedKeycaps === void 0) && (t.displayShiftedKeycaps = i), (!("displayEditToolbar" in e) || e.displayEditToolbar === void 0) && (t.displayEditToolbar = !r), t;
}
function ag(e, t) {
  var i, r;
  let a = '<div class="left">';
  if (e.normalizedLayouts.length > 1) for (let [n, o] of e.normalizedLayouts.entries()) {
    let l = o, s = [n === t ? "selected" : "layer-switch"];
    l.tooltip && s.push("MLK__tooltip"), l.labelClass && s.push(...l.labelClass.split(" ")), a += `<div class="${s.join(" ")}"`, l.tooltip && (a += " data-tooltip='" + ((i = P(l.tooltip)) != null ? i : l.tooltip) + "' "), n !== t && (a += `data-layer="${l.layers[0].id}"`), a += `>${(r = l.label) != null ? r : "untitled"}</div>`;
  }
  return a += "</div>", a;
}
function ng(e, t) {
  let i = "";
  if (e.editToolbar === "none") return "";
  let r = [];
  t.selectionIsCollapsed ? r.push("undo", "redo", "pasteFromClipboard") : r.push("cutToClipboard", "copyToClipboard", "pasteFromClipboard");
  let a = { undo: `<div class='action ${t.canUndo === !1 ? "disabled" : ""}'
          data-command='"undo"'
          data-tooltip='${P("tooltip.undo")}'>
          <svg><use xlink:href='#svg-undo' /></svg>
      </div>`, redo: `<div class='action ${t.canRedo === !1 ? "disabled" : ""}'
          data-command='"redo"'
          data-tooltip='${P("tooltip.redo")}'>
          <svg><use xlink:href='#svg-redo' /></svg>
      </div>`, cutToClipboard: `
        <div class='action'
            data-command='"cutToClipboard"'
            data-tooltip='${P("tooltip.cut to clipboard")}'>
            <svg><use xlink:href='#svg-cut' /></svg>
        </div>
    `, copyToClipboard: `
        <div class='action'
            data-command='"copyToClipboard"'
            data-tooltip='${P("tooltip.copy to clipboard")}'>
            <svg><use xlink:href='#svg-copy' /></svg>
        </div>
    `, pasteFromClipboard: `
        <div class='action'
            data-command='"pasteFromClipboard"'
            data-tooltip='${P("tooltip.paste from clipboard")}'>
            <svg><use xlink:href='#svg-paste' /></svg>
        </div>
    ` };
  return i += r.map((n) => a[n]).join(""), i;
}
function og(e) {
  for (let t of e) lg(t);
}
function lg(e) {
  let t = oi.singleton;
  if (!t) return;
  let i = {};
  if (!e.id) {
    if (e.hasAttribute("data-label") && (i.label = e.dataset.label), e.hasAttribute("data-latex") && (i.latex = e.dataset.latex), e.hasAttribute("data-key") && (i.key = e.dataset.key), e.hasAttribute("data-insert") && (i.insert = e.dataset.insert), e.hasAttribute("data-variants") && (i.variants = e.dataset.variants), e.hasAttribute("data-aside") && (i.aside = e.dataset.aside), e.className && (i.class = e.className), !i.label && !i.latex && !i.key && !i.insert && (i.latex = e.innerText, i.label = e.innerHTML), e.hasAttribute("data-command")) try {
      i.command = JSON.parse(e.dataset.command);
    } catch (r) {
    }
    e.id = t.registerKeycap(i);
  }
  if (!e.innerHTML) {
    let [r] = Co(i);
    e.innerHTML = globalThis.MathfieldElement.createHTML(r);
  }
}
function sg() {
  Et("virtual-keyboard"), Et("core"), ka();
}
function ug() {
  ri("core"), ri("virtual-keyboard");
}
var cg = `<svg xmlns="http://www.w3.org/2000/svg" style="display: none;">

<symbol id="svg-delete-backward" viewBox="0 0 576 512">
  <path d="M432.1 208.1L385.9 256L432.1 303C442.3 312.4 442.3 327.6 432.1 336.1C423.6 346.3 408.4 346.3 399 336.1L352 289.9L304.1 336.1C295.6 346.3 280.4 346.3 271 336.1C261.7 327.6 261.7 312.4 271 303L318.1 256L271 208.1C261.7 199.6 261.7 184.4 271 175C280.4 165.7 295.6 165.7 304.1 175L352 222.1L399 175C408.4 165.7 423.6 165.7 432.1 175C442.3 184.4 442.3 199.6 432.1 208.1V208.1zM512 64C547.3 64 576 92.65 576 128V384C576 419.3 547.3 448 512 448H205.3C188.3 448 172 441.3 160 429.3L9.372 278.6C3.371 272.6 0 264.5 0 256C0 247.5 3.372 239.4 9.372 233.4L160 82.75C172 70.74 188.3 64 205.3 64L512 64zM528 128C528 119.2 520.8 112 512 112H205.3C201 112 196.9 113.7 193.9 116.7L54.63 256L193.9 395.3C196.9 398.3 201 400 205.3 400H512C520.8 400 528 392.8 528 384V128z"/>
</symbol>

<symbol id="svg-shift" viewBox="0 0 384 512">
  <path d="M2.438 252.3C7.391 264.2 19.06 272 32 272h80v160c0 26.51 21.49 48 48 48h64C250.5 480 272 458.5 272 432v-160H352c12.94 0 24.61-7.797 29.56-19.75c4.953-11.97 2.219-25.72-6.938-34.88l-160-176C208.4 35.13 200.2 32 192 32S175.6 35.13 169.4 41.38l-160 176C.2188 226.5-2.516 240.3 2.438 252.3zM192 86.63L313.4 224H224v208H160V224H70.63L192 86.63z"/>
</symbol>

<symbol id="svg-commit" viewBox="0 0 512 512">
  <path d="M135 432.1l-128-128C2.344 300.3 0 294.2 0 288s2.344-12.28 7.031-16.97l128-128c9.375-9.375 24.56-9.375 33.94 0s9.375 24.56 0 33.94L81.94 264H464v-208C464 42.75 474.8 32 488 32S512 42.75 512 56V288c0 13.25-10.75 24-24 24H81.94l87.03 87.03c9.375 9.375 9.375 24.56 0 33.94S144.4 442.3 135 432.1z"/>
</symbol>


<symbol id="circle-plus" viewBox="0 0 512 512"><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM232 344c0 13.3 10.7 24 24 24s24-10.7 24-24V280h64c13.3 0 24-10.7 24-24s-10.7-24-24-24H280V168c0-13.3-10.7-24-24-24s-24 10.7-24 24v64H168c-13.3 0-24 10.7-24 24s10.7 24 24 24h64v64z"/></symbol>

<symbol id="svg-command" viewBox="0 0 640 512">
  <path d="M34.495 36.465l211.051 211.05c4.686 4.686 4.686 12.284 0 16.971L34.495 475.535c-4.686 4.686-12.284 4.686-16.97 0l-7.071-7.07c-4.686-4.686-4.686-12.284 0-16.971L205.947 256 10.454 60.506c-4.686-4.686-4.686-12.284 0-16.971l7.071-7.07c4.686-4.687 12.284-4.687 16.97 0zM640 468v-10c0-6.627-5.373-12-12-12H300c-6.627 0-12 5.373-12 12v10c0 6.627 5.373 12 12 12h328c6.627 0 12-5.373 12-12z"/>
</symbol>

<symbol id="svg-undo" viewBox="0 0 512 512">
  <path d="M20 8h10c6.627 0 12 5.373 12 12v110.625C85.196 57.047 165.239 7.715 256.793 8.001 393.18 8.428 504.213 120.009 504 256.396 503.786 393.181 392.834 504 256 504c-63.926 0-122.202-24.187-166.178-63.908-5.113-4.618-5.354-12.561-.482-17.433l7.069-7.069c4.503-4.503 11.749-4.714 16.482-.454C150.782 449.238 200.935 470 256 470c117.744 0 214-95.331 214-214 0-117.744-95.331-214-214-214-82.862 0-154.737 47.077-190.289 116H180c6.627 0 12 5.373 12 12v10c0 6.627-5.373 12-12 12H20c-6.627 0-12-5.373-12-12V20c0-6.627 5.373-12 12-12z"/>
</symbol>
<symbol id="svg-redo" viewBox="0 0 512 512">
  <path d="M492 8h-10c-6.627 0-12 5.373-12 12v110.625C426.804 57.047 346.761 7.715 255.207 8.001 118.82 8.428 7.787 120.009 8 256.396 8.214 393.181 119.166 504 256 504c63.926 0 122.202-24.187 166.178-63.908 5.113-4.618 5.354-12.561.482-17.433l-7.069-7.069c-4.503-4.503-11.749-4.714-16.482-.454C361.218 449.238 311.065 470 256 470c-117.744 0-214-95.331-214-214 0-117.744 95.331-214 214-214 82.862 0 154.737 47.077 190.289 116H332c-6.627 0-12 5.373-12 12v10c0 6.627 5.373 12 12 12h160c6.627 0 12-5.373 12-12V20c0-6.627-5.373-12-12-12z"/>
</symbol>
<symbol id="svg-arrow-left" viewBox="0 0 320 512">
  <path d="M206.7 464.6l-183.1-191.1C18.22 267.1 16 261.1 16 256s2.219-11.97 6.688-16.59l183.1-191.1c9.152-9.594 24.34-9.906 33.9-.7187c9.625 9.125 9.938 24.37 .7187 33.91L73.24 256l168 175.4c9.219 9.5 8.906 24.78-.7187 33.91C231 474.5 215.8 474.2 206.7 464.6z"/>
</symbol>
<symbol id="svg-arrow-right" viewBox="0 0 320 512">
  <path d="M113.3 47.41l183.1 191.1c4.469 4.625 6.688 10.62 6.688 16.59s-2.219 11.97-6.688 16.59l-183.1 191.1c-9.152 9.594-24.34 9.906-33.9 .7187c-9.625-9.125-9.938-24.38-.7187-33.91l168-175.4L78.71 80.6c-9.219-9.5-8.906-24.78 .7187-33.91C88.99 37.5 104.2 37.82 113.3 47.41z"/>
</symbol>
<symbol id="svg-tab" viewBox="0 0 448 512">
  <path d="M32 217.1c0-8.8 7.2-16 16-16h144v-93.9c0-7.1 8.6-10.7 13.6-5.7l143.5 143.1c6.3 6.3 6.3 16.4 0 22.7L205.6 410.4c-5 5-13.6 1.5-13.6-5.7v-93.9H48c-8.8 0-16-7.2-16-16v-77.7m-32 0v77.7c0 26.5 21.5 48 48 48h112v61.9c0 35.5 43 53.5 68.2 28.3l143.6-143c18.8-18.8 18.8-49.2 0-68L228.2 78.9c-25.1-25.1-68.2-7.3-68.2 28.3v61.9H48c-26.5 0-48 21.6-48 48zM436 64h-8c-6.6 0-12 5.4-12 12v360c0 6.6 5.4 12 12 12h8c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12z"/>
</symbol>
<symbol id="svg-paste" viewBox="0 0 512 512"><path d="M160 32c11.6 0 21.3 8.2 23.5 19.2C185 58.6 191.6 64 199.2 64H208c8.8 0 16 7.2 16 16V96H96V80c0-8.8 7.2-16 16-16h8.8c7.6 0 14.2-5.4 15.7-12.8C138.7 40.2 148.4 32 160 32zM64 64h2.7C65 69 64 74.4 64 80V96c0 17.7 14.3 32 32 32H224c17.7 0 32-14.3 32-32V80c0-5.6-1-11-2.7-16H256c17.7 0 32 14.3 32 32h32c0-35.3-28.7-64-64-64H210.6c-9-18.9-28.3-32-50.6-32s-41.6 13.1-50.6 32H64C28.7 32 0 60.7 0 96V384c0 35.3 28.7 64 64 64H192V416H64c-17.7 0-32-14.3-32-32V96c0-17.7 14.3-32 32-32zM288 480c-17.7 0-32-14.3-32-32V192c0-17.7 14.3-32 32-32h96v56c0 22.1 17.9 40 40 40h56V448c0 17.7-14.3 32-32 32H288zM416 165.3L474.7 224H424c-4.4 0-8-3.6-8-8V165.3zM448 512c35.3 0 64-28.7 64-64V235.9c0-12.7-5.1-24.9-14.1-33.9l-59.9-59.9c-9-9-21.2-14.1-33.9-14.1H288c-35.3 0-64 28.7-64 64V448c0 35.3 28.7 64 64 64H448z"/></symbol>
<symbol id="svg-cut" viewBox="0 0 512 512"><path d="M485.6 444.2L333.6 314.9C326.9 309.2 326.1 299.1 331.8 292.4C337.5 285.6 347.6 284.8 354.4 290.5L506.4 419.8C513.1 425.5 513.9 435.6 508.2 442.4C502.5 449.1 492.4 449.9 485.6 444.2zM485.7 67.76C492.5 62.07 502.5 62.94 508.2 69.69C513.9 76.45 513.1 86.55 506.3 92.24L208.5 343.1C218.3 359.7 224 379.2 224 400C224 461.9 173.9 512 112 512C50.14 512 0 461.9 0 400C0 338.1 50.14 288 112 288C141.5 288 168.4 299.4 188.4 318.1L262.2 256L188.4 193.9C168.4 212.6 141.5 224 112 224C50.14 224 0 173.9 0 112C0 50.14 50.14 0 112 0C173.9 0 224 50.14 224 112C224 132.8 218.3 152.3 208.5 168.9L287 235.1L485.7 67.76zM32 112C32 156.2 67.82 192 112 192C156.2 192 192 156.2 192 112C192 67.82 156.2 32 112 32C67.82 32 32 67.82 32 112zM112 480C156.2 480 192 444.2 192 400C192 355.8 156.2 320 112 320C67.82 320 32 355.8 32 400C32 444.2 67.82 480 112 480z"/></symbol>
<symbol id="svg-copy" viewBox="0 0 512 512"><path d="M272 416C263.2 416 256 423.2 256 432V448c0 17.67-14.33 32-32 32H64c-17.67 0-32-14.33-32-32V192c0-17.67 14.33-32 32-32h112C184.8 160 192 152.8 192 144C192 135.2 184.8 128 176 128H63.99c-35.35 0-64 28.65-64 64l.0098 256C0 483.3 28.65 512 64 512h160c35.35 0 64-28.65 64-64v-16C288 423.2 280.8 416 272 416zM502.6 86.63l-77.25-77.25C419.4 3.371 411.2 0 402.7 0H288C252.7 0 224 28.65 224 64v256c0 35.35 28.65 64 64 64h160c35.35 0 64-28.65 64-64V109.3C512 100.8 508.6 92.63 502.6 86.63zM416 45.25L466.7 96H416V45.25zM480 320c0 17.67-14.33 32-32 32h-160c-17.67 0-32-14.33-32-32V64c0-17.67 14.33-32 32-32h96l.0026 64c0 17.67 14.33 32 32 32H480V320z"/>
</symbol>
<symbol id="svg-angle-double-right" viewBox="0 0 512 512"><path d="M470.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 256 265.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160zm-352 160l160-160c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L210.7 256 73.4 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0z"/>
</symbol>
<symbol id="svg-angle-double-left" viewBox="0 0 512 512"><path d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160zm352-160l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L301.3 256 438.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0z"/>
</symbol>
<symbol id="svg-trash" viewBox="0 0 448 512">
  <path d="M336 64l-33.6-44.8C293.3 7.1 279.1 0 264 0h-80c-15.1 0-29.3 7.1-38.4 19.2L112 64H24C10.7 64 0 74.7 0 88v2c0 3.3 2.7 6 6 6h26v368c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48V96h26c3.3 0 6-2.7 6-6v-2c0-13.3-10.7-24-24-24h-88zM184 32h80c5 0 9.8 2.4 12.8 6.4L296 64H152l19.2-25.6c3-4 7.8-6.4 12.8-6.4zm200 432c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16V96h320v368zm-176-44V156c0-6.6 5.4-12 12-12h8c6.6 0 12 5.4 12 12v264c0 6.6-5.4 12-12 12h-8c-6.6 0-12-5.4-12-12zm-80 0V156c0-6.6 5.4-12 12-12h8c6.6 0 12 5.4 12 12v264c0 6.6-5.4 12-12 12h-8c-6.6 0-12-5.4-12-12zm160 0V156c0-6.6 5.4-12 12-12h8c6.6 0 12 5.4 12 12v264c0 6.6-5.4 12-12 12h-8c-6.6 0-12-5.4-12-12z"/>
</symbol>
<symbol id="svg-keyboard-down" viewBox="0 0 576 512"><path d="M64 48c-8.8 0-16 7.2-16 16V240c0 8.8 7.2 16 16 16H512c8.8 0 16-7.2 16-16V64c0-8.8-7.2-16-16-16H64zM0 64C0 28.7 28.7 0 64 0H512c35.3 0 64 28.7 64 64V240c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V64zM159 359c9.4-9.4 24.6-9.4 33.9 0l95 95 95-95c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9L305 505c-4.5 4.5-10.6 7-17 7s-12.5-2.5-17-7L159 393c-9.4-9.4-9.4-24.6 0-33.9zm1-167c0-8.8 7.2-16 16-16H400c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H176c-8.8 0-16-7.2-16-16V192zM120 88h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H120c-8.8 0-16-7.2-16-16V104c0-8.8 7.2-16 16-16zm64 16c0-8.8 7.2-16 16-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H200c-8.8 0-16-7.2-16-16V104zm96-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H280c-8.8 0-16-7.2-16-16V104c0-8.8 7.2-16 16-16zm64 16c0-8.8 7.2-16 16-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H360c-8.8 0-16-7.2-16-16V104zm96-16h16c8.8 0 16 7.2 16 16v16c0 8.8-7.2 16-16 16H440c-8.8 0-16-7.2-16-16V104c0-8.8 7.2-16 16-16z"/></symbol>
</svg>`;
function dg(e) {
  e.resetKeycapRegistry(), sg();
  let t = document.createElement("div");
  t.className = "ML__keyboard";
  let i = document.createElement("div");
  i.className = "MLK__plate", i.innerHTML = globalThis.MathfieldElement.createHTML(cg + e.normalizedLayouts.map((o, l) => hg(e, o, l)).join(""));
  let r = document.createElement("div");
  r.className = "MLK__backdrop", r.appendChild(i), t.appendChild(r), t.addEventListener("pointerdown", mg, { passive: !1 });
  let a = t.querySelectorAll(".ML__edit-toolbar");
  if (a) for (let o of a) o.addEventListener("click", (l) => {
    var s, u;
    let c = l.target, d = "";
    for (; c && !d; ) d = (s = c == null ? void 0 : c.getAttribute("data-command")) != null ? s : "", c = (u = c == null ? void 0 : c.parentElement) != null ? u : null;
    d && e.executeCommand(JSON.parse(d));
  });
  og(t.querySelectorAll(".MLK__keycap, .action, .fnbutton, .bigfnbutton"));
  let n = t.querySelectorAll(".MLK__layer");
  n.length > 0;
  for (let o of n) o.addEventListener("pointerdown", (l) => l.preventDefault());
  return e.currentLayer = e.latentLayer, t;
}
function hg(e, t, i) {
  var r;
  let a = [];
  if (!("layers" in t)) return "";
  for (let n of t.layers) a.push(`<div tabindex="-1" class="MLK__layer" id="${n.id}">`), (e.normalizedLayouts.length > 1 || t.displayEditToolbar) && (a.push("<div class='MLK__toolbar' role='toolbar'>"), a.push(ag(e, i)), ((r = t.displayEditToolbar) == null || r) && a.push('<div class="ML__edit-toolbar right"></div>'), a.push("</div>")), a.push(pg(e, n)), a.push("</div>");
  return a.join("");
}
function pg(e, t) {
  if (typeof t == "string") return t;
  let i = "";
  if (typeof t.style == "string" ? i += `<style>${t.style}</style>` : typeof t.style == "object" && (i += `<style>${Y1(t.style)}</style>`), t.backdrop && (i += `<div class='${t.backdrop}'>`), t.container && (i += `<div class='${t.container}'>`), t.rows) {
    i += "<div class=MLK__rows>";
    for (let r of t.rows) {
      i += '<div dir="ltr" class=MLK__row>';
      for (let a of r) if (a) {
        let n = e.registerKeycap(a), [o, l] = Co(a);
        /(^|\s)separator/.test(l) ? i += `<div class="${l}"` : i += `<div tabindex="-1" id="${n}" class="${l}"`, a.tooltip && (i += ` data-tooltip="${xn(a.tooltip)}"`);
        let s = eg(a);
        s && (i += ` aria-label="${xn(s)}"`);
        let u = tg(a.command);
        u && (i += ` data-command="${xn(u)}"`);
        let c = ig(a);
        c && (i += ` data-keycap-value="${xn(c)}"`), i += `>${o}</div>`;
      }
      i += "</div>";
    }
    i += "</div>";
  } else t.markup && (i += t.markup);
  return t.container && (i += "</div>"), t.backdrop && (i += "</div>"), i;
}
function Co(e, t = { shifted: !1 }) {
  var i, r, a, n, o, l, s;
  let u = "", c = (i = e.class) != null ? i : "";
  if (t.shifted && gr(e) && (c += " is-active"), t.shifted && "shift" in e) typeof e.shift == "string" ? u = Vr(e.shift) : typeof e.shift == "object" && (u = e.shift.label ? e.shift.label : (r = Vr(e.shift.latex || e.shift.insert || "") || e.shift.key) != null ? r : ""), typeof e.shift == "object" && (c = (n = (a = e.shift.class) != null ? a : e.class) != null ? n : "");
  else {
    if (u = e.label ? e.label : (o = Vr(e.latex || e.insert || "") || e.key) != null ? o : "", e.shift) {
      let d;
      typeof e.shift == "string" ? d = Vr(e.shift) : e.shift.label ? d = e.shift.label : d = (l = Vr(e.shift.latex || e.shift.insert || "") || e.shift.key) != null ? l : "", u += `<span class="MLK__shift">${d}</span>`;
    }
    e.aside && (u += `<aside>${e.aside}</aside>`);
  }
  return e.layer && !/layer-switch/.test(c) && (c += " layer-switch"), /(^|\s)(separator|action|shift|fnbutton|bigfnbutton)($|\s)/.test(c) || (c += " MLK__keycap"), !/\bw[0-9]+\b/.test(c) && e.width && (c += (s = { 0: " w0", 0.5: " w5", 1.5: " w15", 2: " w20", 5: " w50" }[e.width]) != null ? s : ""), [u, c || "MLK__keycap"];
}
var wt = { "[left]": { class: "action hide-shift", label: "<svg class=svg-glyph><use xlink:href=#svg-arrow-left /></svg>", command: "performWithFeedback(moveToPreviousChar)", shift: { label: "<svg class=svg-glyph><use xlink:href=#svg-angle-double-left /></svg>", command: "performWithFeedback(extendSelectionBackward)" } }, "[right]": { class: "action hide-shift", label: "<svg class=svg-glyph><use xlink:href=#svg-arrow-right /></svg>", command: "performWithFeedback(moveToNextChar)", shift: { label: "<svg class=svg-glyph><use xlink:href=#svg-angle-double-right /></svg>", command: "performWithFeedback(extendSelectionForward)" } }, "[up]": { class: "action hide-shift", label: "↑", command: "performWithFeedback(moveUp)", shift: { label: "↟", command: "performWithFeedback(extendSelectionUpward)" } }, "[down]": { class: "action hide-shift", label: "↓", command: "performWithFeedback(moveDown)", shift: { label: "↡", command: "performWithFeedback(extendSelectionDownward)" } }, "[return]": { class: "action hide-shift", command: "performWithFeedback(commit)", shift: { command: "performWithFeedback(addRowAfter)" }, width: 1.5, label: "<svg class=svg-glyph><use xlink:href=#svg-commit /></svg>" }, "[action]": { class: "action hide-shift", command: "performWithFeedback(commit)", shift: { label: "<svg class=svg-glyph><use xlink:href=#circle-plus /></svg>", command: "performWithFeedback(addRowAfter)" }, width: 1.5, label: "<svg class=svg-glyph><use xlink:href=#svg-commit /></svg>" }, "[hr]": { class: "separator horizontal-rule" }, "[hide-keyboard]": { class: "action", command: ["hideVirtualKeyboard"], width: 1.5, label: "<svg class=svg-glyph-lg><use xlink:href=#svg-keyboard-down /></svg>" }, "[.]": { variants: ".", command: "performWithFeedback(insertDecimalSeparator)", shift: ",", class: "big-op hide-shift", label: "." }, "[,]": { variants: ",", command: "performWithFeedback(insertDecimalSeparator)", shift: ".", class: "big-op hide-shift", label: "," }, "[+]": { variants: [{ latex: "\\sum_{#0}^{#0}", class: "small" }, "\\oplus"], latex: "+", label: "+", class: "big-op hide-shift", shift: { latex: "\\sum", insert: "\\sum", class: "small" } }, "[-]": { variants: ["\\pm", "\\ominus"], latex: "-", label: "&#x2212;", shift: "\\pm", class: "big-op hide-shift" }, "[/]": { class: "big-op hide-shift", shift: { class: "", latex: "\\frac{1}{#@}" }, variants: ["/", "\\div", "\\%", "\\oslash"], latex: "\\frac{#@}{#?}", label: "&divide;" }, "[*]": { variants: [{ latex: "\\prod_{#0}^{#0}", class: "small" }, "\\otimes", "\\cdot"], latex: "\\cdot", label: "&times;", shift: { latex: "\\times" }, class: "big-op hide-shift" }, "[=]": { variants: ["\\neq", "\\equiv", "\\varpropto", "\\thickapprox", "\\lt", "\\gt", "\\le", "\\ge"], latex: "=", label: "=", shift: { label: "≠", latex: "\\ne" }, class: "big-op hide-shift" }, "[backspace]": { class: "action bottom right hide-shift", width: 1.5, command: "performWithFeedback(deleteBackward)", label: "<svg class=svg-glyph><use xlink:href=#svg-delete-backward /></svg>", shift: { class: "action warning", label: "<svg class=svg-glyph><use xlink:href=#svg-trash /></svg>", command: "deleteAll" } }, "[undo]": { class: "ghost if-can-undo", command: "undo", label: "<svg class=svg-glyph><use xlink:href=#svg-undo /></svg>", tooltip: "tooltip.undo" }, "[redo]": { class: "ghost  if-can-redo", command: "redo", label: "<svg class=svg-glyph><use xlink:href=#svg-redo /></svg>", tooltip: "tooltip.redo" }, "[(]": { variants: [{ latex: "\\lbrack", key: "[" }, "\\langle", "\\lfloor", "\\lceil", { latex: "\\lbrace", key: "{" }], key: "(", label: "(", shift: { label: "[", key: "[" }, class: "hide-shift" }, "[)]": { variants: [{ latex: "\\rbrack", key: "]" }, "\\rangle", "\\rfloor", "\\rceil", { latex: "\\rbrace", key: "}" }], key: ")", label: ")", shift: { label: "]", latex: "\\rbrack" }, class: "hide-shift" }, "[0]": { variants: "0", latex: "0", label: "0", shift: "\\infty", class: "hide-shift" }, "[1]": { variants: "1", latex: "1", label: "1", shift: "#@^{-1}", class: "hide-shift" }, "[2]": { variants: "2", latex: "2", label: "2", shift: "#@^2", class: "hide-shift" }, "[3]": { variants: "3", latex: "3", label: "3", shift: "#@^3", class: "hide-shift" }, "[4]": { variants: "4", latex: "4", label: "4", shift: "#@^4", class: "hide-shift" }, "[5]": { variants: "5", latex: "5", label: "5", shift: "#@^5", class: "hide-shift" }, "[6]": { variants: "6", latex: "6", label: "6", shift: "#@^6", class: "hide-shift" }, "[7]": { variants: "7", latex: "7", label: "7", shift: "#@^7", class: "hide-shift" }, "[8]": { variants: "8", latex: "8", label: "8", shift: "#@^8", class: "hide-shift" }, "[9]": { variants: "9", latex: "9", label: "9", shift: "#@^9", class: "hide-shift" }, "[separator-5]": { class: "separator", width: 0.5 }, "[separator]": { class: "separator" }, "[separator-10]": { class: "separator" }, "[separator-15]": { class: "separator", width: 1.5 }, "[separator-20]": { class: "separator", width: 2 }, "[separator-50]": { class: "separator", width: 5 }, "[shift]": { class: "shift bottom left", width: 1.5, label: "<span class=caps-lock-indicator></span><svg class=svg-glyph><use xlink:href=#svg-shift /></svg>" }, "[foreground-color]": { variants: "foreground-color", command: ["applyStyle", { color: "red" }], label: "<span style='border-radius: 50%;width:22px;height:22px; border: 3px solid #cc2428; box-sizing: border-box'>" }, "[background-color]": { variants: "background-color", command: ["applyStyle", { backgroundColor: "yellow" }], label: "<span style='border-radius: 50%;width:22px;height:22px; background:#fff590; box-sizing: border-box'></span>" } };
function Is(e) {
  var t;
  if (typeof e == "string") {
    if (e === "[.]" && globalThis.MathfieldElement.decimalSeparator === "," && (e = "[,]"), !wt[e]) return { latex: e };
    e = { label: e };
  }
  let i;
  return "label" in e && e.label && wt[e.label] && (i = y(f(f({}, wt[e.label]), e), { label: wt[e.label].label })), "key" in e && e.key && wt[e.key] && (i = y(f(f({}, wt[e.key]), e), { key: wt[e.key].key })), i ? (i.command === "insertDecimalSeparator" && (i.label = (t = globalThis.MathfieldElement.decimalSeparator) != null ? t : "."), (i.tooltip === void 0 || i.tooltip === null || i.tooltip === !1) && delete i.tooltip, (i.tooltip === void 0 || i.tooltip === null || i.tooltip === !1) && delete i.tooltip, (i.aside === void 0 || i.aside === null || i.aside === !1) && delete i.aside, (i.variants === void 0 || i.variants === null || i.variants === !1) && delete i.variants, (i.shift === void 0 || i.shift === null || i.shift === !1) && delete i.shift, i) : e;
}
var aa;
function mg(e) {
  var t, i, r, a;
  if (e.button !== 0) return;
  let n = oi.singleton;
  if (!n) return;
  let o = e.target;
  for (; o && !o.getAttribute("data-layer"); ) o = o.parentElement;
  if (o) {
    n.currentLayer = (t = o.getAttribute("data-layer")) != null ? t : "", e.preventDefault();
    return;
  }
  let l = cr(e.target);
  if (!(l != null && l.id)) return;
  let s = n.getKeycap(l.id);
  if (!s) return;
  e.type;
  let u = n;
  if (!u.connectedMathfieldWindow) {
    let h = (i = window.focusedMathfield) == null ? void 0 : i.call(window);
    if (h) {
      let p = (a = (r = h.element) == null ? void 0 : r.ownerDocument) == null ? void 0 : a.defaultView;
      p && p !== window && (u.connectedMathfieldWindow = p);
    }
  }
  let c = new AbortController(), d = c.signal;
  l.classList.add("is-pressed"), l.addEventListener("pointerenter", _n(c), { capture: !0, signal: d }), l.addEventListener("pointerleave", _n(c), { capture: !0, signal: d }), l.addEventListener("pointercancel", _n(c), { signal: d }), l.addEventListener("pointerup", _n(c), { signal: d }), gr(s) && (l.classList.add("is-active"), n.shiftPressCount++), s.variants && (aa && clearTimeout(aa), aa = setTimeout(() => {
    l.classList.contains("is-pressed") && (l.classList.remove("is-pressed"), l.classList.add("is-active"), e.target && "releasePointerCapture" in e.target && e.target.releasePointerCapture(e.pointerId), dp(l, () => {
      c.abort(), l == null || l.classList.remove("is-active");
    }));
  }, s.stickyVariantPanel ? 0 : 300)), e.preventDefault();
}
function _n(e) {
  return (t) => {
    let i = cr(t.target);
    if (!(i != null && i.id)) return;
    let r = oi.singleton;
    if (!r) return;
    let a = r.getKeycap(i.id);
    if (a) {
      if (t.type === "pointerenter" && t.target === i && t.isPrimary && i.classList.add("is-pressed"), t.type === "pointercancel") {
        i.classList.remove("is-pressed"), gr(a) && (r.shiftPressCount--, i.classList.toggle("is-active", r.isShifted)), e.abort();
        return;
      }
      if (t.type === "pointerleave" && t.target === i) {
        i.classList.remove("is-pressed"), gr(a) && (r.shiftPressCount--, i.classList.toggle("is-active", r.isShifted));
        return;
      }
      if (t.type === "pointerup") {
        aa && clearTimeout(aa), gr(a) ? i.classList.toggle("is-active", r.isShifted) : i.classList.contains("is-pressed") && (i.classList.remove("is-pressed"), r.isShifted && a.shift ? typeof a.shift == "string" ? r.executeCommand(["insert", a.shift, { focus: !0, feedback: !0, scrollIntoView: !0, mode: "math", format: "latex" }]) : es(a.shift) : es(a), r.shiftPressCount === 1 && !t.shiftKey && (r.shiftPressCount = 0)), e.abort(), t.preventDefault();
        return;
      }
    }
  };
}
function es(e) {
  let t = e.command;
  !t && e.insert && (t = ["insert", e.insert, { focus: !0, feedback: !0, scrollIntoView: !0, mode: "math", format: "latex" }]), !t && e.key && (t = ["typedText", e.key, { focus: !0, feedback: !0, simulateKeystroke: !0 }]), !t && e.latex && (t = ["insert", e.latex, { focus: !0, feedback: !0, scrollIntoView: !0, mode: "math", format: "latex" }]), t || (t = ["typedText", e.label, { focus: !0, feedback: !0, simulateKeystroke: !0 }]), oi.singleton && oi.singleton.executeCommand(t);
}
function fg(e) {
  if (e.nodeType !== 1) return !1;
  let t = e.classList;
  return t.contains("MLK__keycap") || t.contains("shift") || t.contains("action") || t.contains("fnbutton") || t.contains("bigfnbutton");
}
function cr(e) {
  if (!e) return;
  let t = e;
  for (; t && !fg(t); ) t = t.parentElement;
  return t ?? void 0;
}
function gr(e) {
  return !!e.class && /(^|\s)shift($|\s)/.test(e.class);
}
var oi = class pp {
  constructor() {
    this.originalContainerBottomPadding = null, this.keycapRegistry = {}, this._shiftPressCount = 0, this.isSandbox = !1;
    var t;
    this.targetOrigin = window.origin, this.originValidator = "none", this._alphabeticLayout = "auto", this._layouts = Object.freeze(["default"]), this._editToolbar = "default", this._container = void 0, this._visible = !1, this._rebuilding = !1, this.observer = new ResizeObserver((i) => {
      this.adjustBoundingRect(), this.dispatchEvent(new Event("geometrychange")), this.sendMessage("geometry-changed", { boundingRect: this.boundingRect });
    }), this.listeners = {};
    try {
      (t = window.top) == null || t.addEventListener("message", this);
    } catch {
      window.addEventListener("message", this);
    }
    P0() && document.addEventListener("focusin", (i) => {
      let r = i.target;
      r != null && r.isConnected && setTimeout(() => {
        let a = r0();
        a && a.mathVirtualKeyboardPolicy === "auto" && a.hasEditableContent && this.show({ animate: !0 });
      }, 300);
    }), document.addEventListener("focusout", (i) => {
      i.target instanceof Ni && i.target.mathVirtualKeyboardPolicy !== "manual" && setTimeout(() => {
        r0() || this.hide();
      }, 300);
    });
  }
  get currentLayer() {
    var t, i, r;
    return (r = (i = (t = this._element) == null ? void 0 : t.querySelector(".MLK__layer.is-visible")) == null ? void 0 : i.id) != null ? r : "";
  }
  set currentLayer(t) {
    var i;
    if (!this._element) {
      this.latentLayer = t;
      return;
    }
    let r = t ? this._element.querySelector(`#${t}.MLK__layer`) : null;
    r || (r = this._element.querySelector(".MLK__layer")), r && ((i = this._element.querySelector(".MLK__layer.is-visible")) == null || i.classList.remove("is-visible"), r.classList.add("is-visible")), this.render();
  }
  get shiftPressCount() {
    return this._shiftPressCount;
  }
  set shiftPressCount(t) {
    var i;
    this._shiftPressCount = t > 2 || t < 0 ? 0 : t, (i = this._element) == null || i.classList.toggle("is-caps-lock", this.shiftPressCount === 2), this.render();
  }
  get isShifted() {
    return this._shiftPressCount > 0;
  }
  resetKeycapRegistry() {
    this.keycapRegistry = {};
  }
  registerKeycap(t) {
    let i = "ML__k" + Date.now().toString(36).slice(-2) + Math.floor(Math.random() * 1e5).toString(36);
    return this.keycapRegistry[i] = t, i;
  }
  setKeycap(t, i) {
    wt[t] = Is(i), this.rebuild();
  }
  getKeycap(t) {
    var i;
    return t ? (i = wt[t]) != null ? i : this.keycapRegistry[t] : void 0;
  }
  getLayer(t) {
    let i = this.normalizedLayouts;
    for (let r of i) for (let a of r.layers) if (a.id === t) return a;
  }
  get alphabeticLayout() {
    return this._alphabeticLayout;
  }
  set alphabeticLayout(t) {
    this._alphabeticLayout = t, this._normalizedLayouts = void 0, this.rebuild();
  }
  get layouts() {
    return this._layouts;
  }
  set layouts(t) {
    this.updateNormalizedLayouts(t), this.rebuild();
  }
  updateNormalizedLayouts(t) {
    let i = Array.isArray(t) ? [...t] : [t], r = i.findIndex((a) => a === "default");
    r >= 0 && i.splice(r, 1, "numeric", "symbols", "alphabetic", "greek"), this._layouts = Object.freeze(i), this._normalizedLayouts = i.map((a) => hp(a));
  }
  get normalizedLayouts() {
    return this._normalizedLayouts || this.updateNormalizedLayouts(this._layouts), this._normalizedLayouts;
  }
  get editToolbar() {
    return this._editToolbar;
  }
  set editToolbar(t) {
    this._editToolbar = t, this.rebuild();
  }
  get container() {
    return this._container === void 0 ? window.document.body : this._container;
  }
  set container(t) {
    this._container = t, this.rebuild();
  }
  static get singleton() {
    if (this._singleton === void 0) try {
      this._singleton = new pp();
    } catch {
      this._singleton = null;
    }
    return this._singleton;
  }
  get style() {
    return this._style;
  }
  addEventListener(t, i, r) {
    this.listeners[t] || (this.listeners[t] = /* @__PURE__ */ new Set()), this.listeners[t].has(i) || this.listeners[t].add(i);
  }
  dispatchEvent(t) {
    return !this.listeners[t.type] || this.listeners[t.type].size === 0 ? !0 : (this.listeners[t.type].forEach((i) => {
      typeof i == "function" ? i(t) : i == null || i.handleEvent(t);
    }), !t.defaultPrevented);
  }
  removeEventListener(t, i, r) {
    this.listeners[t] && this.listeners[t].delete(i);
  }
  get element() {
    return this._element;
  }
  set element(t) {
    var i;
    this._element !== t && ((i = this._element) == null || i.remove(), this._element = t);
  }
  get visible() {
    return this._visible;
  }
  set visible(t) {
    t ? this.show() : this.hide();
  }
  get boundingRect() {
    var t;
    if (!this._visible) return new DOMRect();
    let i = (t = this._element) == null ? void 0 : t.getElementsByClassName("MLK__plate")[0];
    return i ? i.getBoundingClientRect() : new DOMRect();
  }
  adjustBoundingRect() {
    if (!this._element) return;
    let t = this.boundingRect.height;
    if (this.container === document.body) {
      this._element.style.setProperty("--_keyboard-height", `calc(${t}px + var(--_padding-top) + var(--_padding-bottom))`);
      let i = t - 1;
      this.container.style.paddingBottom = this.originalContainerBottomPadding ? `calc(${this.originalContainerBottomPadding} + ${i}px)` : `${i}px`;
    } else this._element.style.setProperty("--_keyboard-height", `${t}px`);
  }
  rebuild() {
    if (this._rebuilding || !this._element) return;
    this._rebuilding = !0;
    let t = this.currentLayer;
    requestAnimationFrame(() => {
      this._rebuilding = !1, this._element && (this._element.remove(), this._element = void 0), this.visible && (this.buildAndAttachElement(), this.currentLayer = t, this.render(), this.adjustBoundingRect(), this._element.classList.add("is-visible"));
    });
  }
  render() {
    var t;
    if (!this._element) return;
    let i = this.getLayer(this.currentLayer);
    this._element.classList.toggle("backdrop-is-transparent", !!(i && (i.backdrop || i.container)));
    let r = this._element.querySelectorAll(".MLK__layer.is-visible .MLK__keycap, .MLK__layer.is-visible .action, .fnbutton, .MLK__layer.is-visible .bigfnbutton, .MLK__layer.is-visible .shift");
    if (!r) return;
    let a = this.isShifted;
    for (let n of r) {
      let o = this.getKeycap(n.id);
      if (o) {
        let [l, s] = Co(o, { shifted: a });
        n.innerHTML = globalThis.MathfieldElement.createHTML(l), n.className = s, a && typeof o.shift == "object" && (t = o.shift) != null && t.tooltip ? n.dataset.tooltip = o.shift.tooltip : !a && o.tooltip && (n.dataset.tooltip = o.tooltip);
      }
    }
  }
  show(t) {
    var i;
    if (this._visible) return;
    let r = this.container;
    if (r && window.mathVirtualKeyboard && this.stateWillChange(!0)) {
      if (this._element || (this.buildAndAttachElement(), this.adjustBoundingRect()), !this._visible) {
        let a = this._element.getElementsByClassName("MLK__plate")[0];
        if (a && this.observer.observe(a), r === window.document.body) {
          let n = r.style.paddingBottom;
          this.originalContainerBottomPadding = n;
          let o = a.offsetHeight - 1;
          r.style.paddingBottom = n ? `calc(${n} + ${o}px)` : `${o}px`;
        }
        window.addEventListener("mouseup", this), window.addEventListener("blur", this), window.addEventListener("keydown", this, { capture: !0 }), window.addEventListener("keyup", this, { capture: !0 }), (i = this._element) == null || i.classList.toggle("is-caps-lock", this.shiftPressCount === 2), this.currentLayer = this.latentLayer;
      }
      this._visible = !0, t != null && t.animate ? requestAnimationFrame(() => {
        this._element && (this._element.classList.add("animate"), this._element.addEventListener("transitionend", () => {
          var a;
          return (a = this._element) == null ? void 0 : a.classList.remove("animate");
        }, { once: !0 }), this._element.classList.add("is-visible"), this.stateChanged());
      }) : (this._element.classList.add("is-visible"), this.stateChanged());
    }
  }
  hide(t) {
    var i;
    let r = this.container;
    if (r && this._visible && this.stateWillChange(!1)) {
      if (this._visible = !1, this._element) {
        this.latentLayer = this.currentLayer;
        let a = this._element.getElementsByClassName("MLK__plate")[0];
        a && this.observer.unobserve(a), window.removeEventListener("mouseup", this), window.removeEventListener("blur", this), window.removeEventListener("keydown", this, { capture: !0 }), window.removeEventListener("keyup", this, { capture: !0 }), window.removeEventListener("contextmenu", this, { capture: !0 }), ur(), ug(), (i = this._element) == null || i.remove(), this._element = void 0, this.originalContainerBottomPadding !== null && (r.style.paddingBottom = this.originalContainerBottomPadding);
      }
      this.stateChanged();
    }
  }
  get height() {
    var t, i;
    return (i = (t = this.element) == null ? void 0 : t.offsetHeight) != null ? i : 0;
  }
  buildAndAttachElement() {
    var t;
    this.element, this.element = dg(this), window.addEventListener("contextmenu", this, { capture: !0 }), this.element.addEventListener("contextmenu", (i) => {
      i.shiftKey || ((i.ctrlKey || i.button === 2) && dp(i.target), i.preventDefault(), i.stopPropagation());
    }, { capture: !0 }), (t = this.container) == null || t.appendChild(this.element);
  }
  handleEvent(t) {
    if (Ps(t)) {
      if (!Es(t.origin, this.originValidator)) throw new DOMException(`Message from unknown origin (${t.origin}) cannot be handled`, "SecurityError");
      if (t.data.action === "disconnect") {
        if (this._visible) return;
        this.connectedMathfieldWindow = void 0;
      } else t.data.action !== "update-setting" && t.data.action !== "proxy-created" && t.data.action !== "execute-command" && (t.source, this.connectedMathfieldWindow = t.source);
      this.handleMessage(t.data, t.source);
    }
    if (this._element) switch (t.type) {
      case "mouseup":
      case "blur":
        document.body.style.userSelect = "", this.shiftPressCount = 0;
        break;
      case "contextmenu":
        t.button !== 2 && t.preventDefault();
        break;
      case "keydown": {
        t.key === "Shift" && !t.repeat && (this.shiftPressCount = 1);
        break;
      }
      case "keyup": {
        (t.key === "Shift" || !t.getModifierState("Shift") && this.shiftPressCount !== 2) && (this.shiftPressCount = 0);
        break;
      }
    }
  }
  handleMessage(t, i) {
    let { action: r } = t;
    if (r === "execute-command") {
      let { command: a } = t, n = fr(a);
      if (window === window.top && i !== window || i === window && n !== "virtual-keyboard") return;
      this.executeCommand(a);
      return;
    }
    if ((r === "connect" || r === "show") && this.sendMessage("synchronize-proxy", { boundingRect: this.boundingRect, alphabeticLayout: this._alphabeticLayout, layouts: this._layouts, editToolbar: this._editToolbar }, i), r !== "disconnect" && !this.isSandbox) {
      if (r === "show") {
        typeof t.animate < "u" ? this.show({ animate: t.animate }) : this.show();
        return;
      }
      if (r === "hide") {
        typeof t.animate < "u" ? this.hide({ animate: t.animate }) : this.hide();
        return;
      }
      if (r === "update-setting") {
        if (t.alphabeticLayout && (this.alphabeticLayout = t.alphabeticLayout), t.layouts && (this.layouts = t.layouts), t.editToolbar && (this.editToolbar = t.editToolbar), t.setKeycap) {
          let { keycap: a, value: n } = t.setKeycap;
          this.setKeycap(a, n), this.render();
        }
        return;
      }
      if (r === "proxy-created") {
        this.sendMessage("synchronize-proxy", { boundingRect: this.boundingRect, alphabeticLayout: this._alphabeticLayout, layouts: this._layouts, editToolbar: this._editToolbar }, i);
        return;
      }
    }
  }
  sendMessage(t, i, r) {
    if (i.command && this.dispatchEvent(new CustomEvent("math-virtual-keyboard-command", { detail: i.command })), r || (r = this.connectedMathfieldWindow), this.targetOrigin === null || this.targetOrigin === "null" || r === window) {
      window.dispatchEvent(new MessageEvent("message", { source: window, origin: window.origin, data: f({ type: ao, action: t }, i) }));
      return;
    }
    if (r) r.postMessage(f({ type: ao, action: t }, i), { targetOrigin: this.targetOrigin });
    else if (t === "execute-command" && Array.isArray(i.command) && i.command[0] === "insert") {
      let a = i.command[1].split("");
      for (let n of a) this.dispatchEvent(new KeyboardEvent("keydown", { key: n, bubbles: !0 })), this.dispatchEvent(new KeyboardEvent("keyup", { key: n, bubbles: !0 }));
    }
  }
  stateWillChange(t) {
    return this.dispatchEvent(new CustomEvent("before-virtual-keyboard-toggle", { detail: { visible: t }, bubbles: !0, cancelable: !0, composed: !0 }));
  }
  stateChanged() {
    this.dispatchEvent(new Event("virtual-keyboard-toggle")), this._visible || (this.dispatchEvent(new Event("geometrychange")), this.sendMessage("geometry-changed", { boundingRect: this.boundingRect }));
  }
  focus() {
    this.sendMessage("focus", {});
  }
  blur() {
    this.sendMessage("blur", {});
  }
  updateToolbar(t) {
    let i = this._element;
    if (!i) return;
    i.classList.toggle("is-math-mode", t.mode === "math"), i.classList.toggle("is-text-mode", t.mode === "text"), i.classList.toggle("can-undo", t.canUndo), i.classList.toggle("can-redo", t.canRedo), i.classList.toggle("can-copy", !t.selectionIsCollapsed), i.classList.toggle("can-cut", !t.selectionIsCollapsed), i.classList.toggle("can-paste", !0);
    let r = i.querySelectorAll(".ML__edit-toolbar");
    if (r) for (let a of r) a.innerHTML = ng(this, t);
  }
  update(t) {
    this._style = t.style, this.updateToolbar(t);
  }
  connect() {
    this.connectedMathfieldWindow = window;
  }
  disconnect() {
    this._visible || (this.connectedMathfieldWindow = void 0);
  }
  executeCommand(t) {
    if (t = ma(t), !t) return !1;
    let i, r = [], a = fr(t);
    return xe(t) ? (i = t[0], i === "performWithFeedback" && (a = fr(t.slice(1))), r = t.slice(1)) : i = t, a === "virtual-keyboard" ? ht[i].fn(void 0, ...r) : (this.sendMessage("execute-command", { command: t }), !1);
  }
  dispose() {
    window.removeEventListener("mouseup", this), window.removeEventListener("blur", this), window.removeEventListener("message", this);
  }
};
function r0() {
  let e = wr(), t = null;
  for (; e; ) {
    if ("host" in e && e.host instanceof Ni) {
      t = e.host;
      break;
    }
    e = e.parentNode;
  }
  return t;
}
Je() && !("mathVirtualKeyboard" in window) && (window === window.top ? mp() : Object.defineProperty(window, "mathVirtualKeyboard", { get: () => U1.singleton, configurable: !0 }));
function mp() {
  let e = oi.singleton;
  return window.mathVirtualKeyboard !== e && Object.defineProperty(window, "mathVirtualKeyboard", { get: () => e }), e;
}
function no(e) {
  let t = {};
  for (let i of Object.keys(e)) switch (i) {
    case "scriptDepth":
      let r = e.scriptDepth;
      if (xe(r)) t.scriptDepth = [r[0], r[1]];
      else if (typeof r == "number") t.scriptDepth = [r, r];
      else if (typeof r == "string") {
        let [n, o] = r.split(",").map((l) => parseInt(l.trim()));
        t.scriptDepth = [n, o];
      } else throw new TypeError("Unexpected value for scriptDepth");
      break;
    case "mathVirtualKeyboardPolicy":
      let a = e.mathVirtualKeyboardPolicy.toLowerCase();
      if (a === "sandboxed") {
        let n = mp();
        n && (n.isSandbox = !0), a = "manual";
      }
      t.mathVirtualKeyboardPolicy = a;
      break;
    case "letterShapeStyle":
      e.letterShapeStyle === "auto" ? O.locale.startsWith("fr") ? t.letterShapeStyle = "french" : t.letterShapeStyle = "tex" : t.letterShapeStyle = e.letterShapeStyle;
      break;
    case "defaultMode":
      ["text", "math", "inline-math"].includes(e.defaultMode) ? t.defaultMode = e.defaultMode : (console.error('MathLive 0.111.1:  valid values for defaultMode are "text", "math" or "inline-math"'), t.defaultMode = "math");
      break;
    case "macros":
      t.macros = po(e.macros);
      break;
    default:
      xe(e[i]) ? t[i] = [...e[i]] : typeof e[i] == "object" && !(e[i] instanceof Element) && i !== "computeEngine" ? t[i] = f({}, e[i]) : t[i] = e[i];
  }
  return t;
}
function Di(e, t) {
  let i;
  typeof t == "string" ? i = [t] : t === void 0 ? i = Object.keys(e) : i = t;
  let r = {};
  for (let a of i) e[a] === null ? r[a] = null : xe(e[a]) ? r[a] = [...e[a]] : typeof e[a] == "object" && !(e[a] instanceof Element) && a !== "computeEngine" ? r[a] = f({}, e[a]) : r[a] = e[a];
  return typeof t == "string" ? r[t] : r;
}
function Vn() {
  return { readOnly: !1, defaultMode: "math", macros: {}, registers: {}, colorMap: ho, backgroundColorMap: bs, letterShapeStyle: O.locale.startsWith("fr") ? "french" : "tex", minFontScale: 0, maxMatrixCols: 10, smartMode: !1, smartFence: !0, smartSuperscript: !0, scriptDepth: [1 / 0, 1 / 0], removeExtraneousParentheses: !0, isImplicitFunction: (e) => ["\\sin", "\\cos", "\\tan", "\\arcsin", "\\arccos", "\\arctan", "\\arcsec", "\\arccsc", "\\arsinh", "\\arcosh", "\\artanh", "\\arcsech", "\\arccsch", "\\arg", "\\ch", "\\cosec", "\\cosh", "\\cot", "\\cotg", "\\coth", "\\csc", "\\ctg", "\\cth", "\\sec", "\\sinh", "\\sh", "\\tanh", "\\tg", "\\th", "\\lg", "\\lb", "\\log", "\\ln"].includes(e), mathModeSpace: "", placeholderSymbol: "▢", contentPlaceholder: "", popoverPolicy: "auto", environmentPopoverPolicy: "off", keybindings: yf, inlineShortcuts: oh, inlineShortcutTimeout: 0, mathVirtualKeyboardPolicy: "auto", originValidator: "none", onInsertStyle: Ks, onInlineShortcut: () => "", onScrollIntoView: null, onExport: bf, value: "" };
}
function a0(e) {
  return e.defaultMode === "inline-math" ? "math" : e.defaultMode;
}
var fp = "<mo>&#x2061;</mo>", oo = "<mo>&#8290;</mo>";
function Me(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function Z(e, t) {
  return !e || !t.generateID ? "" : ` extid="${e}"`;
}
function gg(e, t, i) {
  var r, a, n, o, l, s, u, c;
  let d = !1;
  t = t ?? e.atoms.length;
  let h = "", p = "", m = e.atoms[e.index], b = (r = m.style) == null ? void 0 : r.variant, v = (a = m.style) == null ? void 0 : a.variantStyle, g = "";
  if (m.value && (b || v)) {
    let A = (n = $l(m.value, b, v)) != null ? n : m.value;
    if (A !== m.value) return e.index += 1, h = `<mi${Z(m.id, i)}>${A}</mi>`, pt(h, e, i) || (e.mathML += h, e.lastType = "mi"), !0;
    g = (o = { upnormal: "normal", boldnormal: "bold", italicmain: "italic", bolditalicmain: "bold-italic", "updouble-struck": "double-struck", "double-struck": "double-struck", boldfraktur: "bold-fraktur", calligraphic: "script", upcalligraphic: "script", script: "script", boldscript: "bold-script", boldcalligraphic: "bold-script", fraktur: "fraktur", "upsans-serif": "sans-serif", "boldsans-serif": "bold-sans-serif", "italicsans-serif": "sans-serif-italic", "bolditalicsans-serif": "sans-serif-bold-italic", monospace: "monospace" }[(v ?? "") + (b ?? "")]) != null ? o : "", g && (g = ` mathvariant="${g}"`);
  }
  let w = { "\\exponentialE": "&#x02147;", "\\imaginaryI": "&#x2148;", "\\differentialD": "&#x2146;", "\\capitalDifferentialD": "&#x2145;", "\\alpha": "&#x03b1;", "\\pi": "&#x03c0;", "\\infty": "&#x221e;", "\\forall": "&#x2200;", "\\nexists": "&#x2204;", "\\exists": "&#x2203;", "\\hbar": "ℏ", "\\cdotp": "⋅", "\\ldots": "…", "\\cdots": "⋯", "\\ddots": "⋱", "\\vdots": "⋮", "\\ldotp": "." };
  if (m.command === "!") return e.index += 1, h = "<mo>!</mo>", pt(h, e, i) || (e.mathML += h, e.lastType = "mo"), !0;
  if (w[m.command]) {
    e.index += 1;
    let A = `<mi${Z(m.id, i)}${g}>${w[m.command]}</mi>`;
    return (e.lastType === "mi" || e.lastType === "mn" || e.lastType === "mtext" || e.lastType === "fence") && (A = oo + A), pt(A, e, i) || (e.mathML += A, e.lastType = "mi"), !0;
  }
  if (m.command === "\\operatorname") p = br(m.body), e.index += 1;
  else if (b || v) for (; e.index < t && (m.type === "mord" || m.type === "macro") && !m.isDigit() && b === ((s = (l = m.style) == null ? void 0 : l.variant) != null ? s : "") && v === ((c = (u = m.style) == null ? void 0 : u.variantStyle) != null ? c : ""); ) p += br([m]), e.index += 1, m = e.atoms[e.index];
  else (m.type === "mord" || m.type === "macro") && !m.isDigit() && (p += br([m]), e.index += 1);
  if (p.length > 0) {
    d = !0, h = `<mi${g}>${p}</mi>`;
    let A = e.lastType;
    h.endsWith(">f</mi>") || h.endsWith(">g</mi>") ? (h += fp, e.lastType = "applyfunction") : e.lastType = /^<mo>(.*)<\/mo>$/.test(h) ? "mo" : "mi", pt(h, e, i) || ((A === "mi" || A === "mn" || A === "mtext" || A === "fence") && (h = oo + h), e.mathML += h);
  }
  return d;
}
function gp(e) {
  return e.index < e.atoms.length && e.atoms[e.index].superscript && e.atoms[e.index].type === "subsup";
}
function bp(e) {
  let t = -1, i = e.index, r = !1, a = !1;
  for (; i < e.atoms.length && !r && !a; ) {
    let n = e.atoms[i];
    r = !n.isDigit(), a = !r && n.superscript !== void 0, i++;
  }
  return a && (t = i - 1), t;
}
function pt(e, t, i) {
  var r;
  let a = t.atoms[t.index - 1];
  if (!a) return !1;
  if (!a.superscript && !a.subscript) if (((r = t.atoms[t.index]) == null ? void 0 : r.type) === "subsup") a = t.atoms[t.index], t.index += 1;
  else return !1;
  let n = t.lastType;
  t.lastType = "";
  let o = X(a.superscript, i);
  t.lastType = "";
  let l = X(a.subscript, i);
  if (t.lastType = n, !o && !l) return !1;
  let s = "";
  return o && l ? s = `<msubsup>${e}${l}${o}</msubsup>` : o ? s = `<msup>${e}${o}</msup>` : l && (s = `<msub>${e}${l}</msub>`), t.mathML += s, t.lastType = "", !0;
}
function bg(e, t, i) {
  t = t ?? e.atoms.length;
  let r = e.index, a = "", n = bp(e);
  for (n >= 0 && n < t && (t = n); e.index < t && e.atoms[e.index].mode === "text"; ) a += e.atoms[e.index].value ? e.atoms[e.index].value : " ", e.index += 1;
  return a.length > 0 ? (a = `<mtext ${Z(e.atoms[r].id, i)}>${Me(a)}</mtext>`, n < 0 && gp(e) && (n = e.index, e.index += 1), pt(a, e, i) || (e.mathML += a, e.lastType = "mtext"), !0) : !1;
}
function yg(e, t, i) {
  t = t ?? e.atoms.length;
  let r = e.index, a = "", n = bp(e);
  for (n >= 0 && n < t && (t = n); e.index < t && e.atoms[e.index].isDigit(); ) a += e.atoms[e.index].asDigit(), e.index += 1;
  return a.length <= 0 ? !1 : (a = "<mn" + Z(e.atoms[r].id, i) + ">" + a + "</mn>", n < 0 && gp(e) && (n = e.index, e.index += 1), pt(a, e, i) || (e.mathML += a, e.lastType = "mn"), !0);
}
function vg(e, t, i) {
  let r = !1;
  t = t ?? e.atoms.length;
  let a = "", n = "";
  if (e.index < t && e.atoms[e.index].type === "mopen") {
    let o = !1, l = 0, s = e.index, u = -1, c = s + 1;
    for (; c < t && !o; ) e.atoms[c].type === "mopen" ? l += 1 : e.atoms[c].type === "mclose" && (l -= 1), l === -1 && (o = !0, u = c), c += 1;
    o && (a = "<mrow>", a += Ki(e.atoms[s], i), a += X(e.atoms, i, s + 1, u), a += Ki(e.atoms[u], i), a += "</mrow>", e.index = u + 1, (e.lastType === "mi" || e.lastType === "mn" || e.lastType === "mfrac" || e.lastType === "fence") && (e.mathML += oo), pt(a, e, i) && (r = !0, e.lastType = "", a = ""), n = "fence");
  }
  return a.length > 0 && (r = !0, e.mathML += a, e.lastType = n), r;
}
function xg(e, t, i) {
  let r = !1;
  t = t ?? e.atoms.length;
  let a = "", n = "", o = e.atoms[e.index];
  if (!o) return !1;
  let l = { "\\ne": "&ne;", "\\neq": "&ne;", "\\pm": "&#177;", "\\times": "&#215;", "\\colon": ":", "\\vert": "|", "\\Vert": "∥", "\\mid": "∣", "\\{": "{", "\\}": "}", "\\lbrace": "{", "\\rbrace": "}", "\\lbrack": "[", "\\rbrack": "]", "\\lparen": "(", "\\rparen": ")", "\\langle": "⟨", "\\rangle": "⟩", "\\lfloor": "⌊", "\\rfloor": "⌋", "\\lceil": "⌈", "\\rceil": "⌉" };
  if (l[o.command]) {
    e.index += 1;
    let s = `<mo${Z(o.id, i)}>${l[o.command]}</mo>`;
    return pt(s, e, i) || (e.mathML += s, e.lastType = "mo"), !0;
  }
  if (e.index < t && (o.type === "mbin" || o.type === "mrel")) a += ts(e.atoms[e.index], i), e.index += 1, n = "mo";
  else if (e.index < t && (o.type === "mop" || o.type === "operator" || o.type === "extensible-symbol")) {
    if (o.subsupPlacement === "over-under" && (o.superscript || o.subscript)) {
      let s = Ki(o, i);
      return o.superscript && o.subscript ? (a += "<munderover>" + s, a += X(o.subscript, i), a += X(o.superscript, i), a += "</munderover>") : o.superscript ? (a += "<mover>" + s, a += X(o.superscript, i), a += "</mover>") : o.subscript && (a += "<munder>" + s, a += X(o.subscript, i), a += "</munder>"), e.mathML += a, e.lastType = "mo", e.index += 1, !0;
    }
    {
      let s = e.atoms[e.index], u = s.value === "\\operatorname", c = u ? '<mi class="MathML-Unit"' + Z(s.id, i) + ">" + br(s.value) + "</mi>" : Ki(s, i);
      a += c, !u && !/^<mo>(.*)<\/mo>$/.test(c) ? (a += fp, n = "applyfunction") : n = u ? "mi" : "mo";
    }
    (e.lastType === "mi" || e.lastType === "mn") && !/^<mo>(.*)<\/mo>$/.test(a) && (a = oo + a), e.index += 1;
  }
  return a.length > 0 && (r = !0, pt(a, e, i) || (e.mathML += a, e.lastType = n)), r;
}
function X(e, t, i, r) {
  t != null || (t = {});
  let a = { atoms: [], index: i ?? 0, mathML: "", lastType: "" };
  if (typeof e == "number" || typeof e == "boolean") a.mathML = e.toString();
  else if (typeof e == "string") a.mathML = e;
  else if (e instanceof M) a.mathML = ts(e, t);
  else if (Array.isArray(e)) {
    a.atoms = e;
    let n = 0;
    for (r = r || (e ? e.length : 0); a.index < r; ) if (bg(a, r, t) || yg(a, r, t) || gg(a, r, t) || xg(a, r, t) || vg(a, r, t)) n += 1;
    else if (a.index < r) {
      let o = ts(a.atoms[a.index], t);
      a.lastType === "mn" && o.length > 0 && a.atoms[a.index].type === "genfrac" && (o = "<mo>&#x2064;</mo>" + o), a.atoms[a.index].type === "genfrac" ? a.lastType = "mfrac" : a.lastType = "", a.index += 1, pt(o, a, t) ? n += 1 : o.length > 0 && (a.mathML += o, n += 1);
    }
    n > 1 && (a.mathML = "<mrow>" + a.mathML + "</mrow>");
  }
  return a.mathML;
}
function Ki(e, t) {
  let i = "", r = br(e.value);
  return r && (i = "<mo" + Z(e.id, t) + ">" + r + "</mo>"), i;
}
function br(e) {
  if (!e) return "";
  if (typeof e == "string") return Me(e);
  if (!Array.isArray(e) && typeof e.body == "string") return Me(e.body);
  let t = "";
  for (let i of e) typeof i.value == "string" && (t += i.value);
  return Me(t);
}
function ts(e, t) {
  var i, r, a, n, o, l, s, u, c, d, h, p, m, b, v, g, w, A, L, k, _, C, D;
  if (e.mode === "text") return `<mi${Z(e.id, t)}>${Me(e.value)}</mi>`;
  let F = { widehat: "^", widecheck: "ˇ", widetilde: "~", utilde: "~", overleftarrow: "←", underleftarrow: "←", xleftarrow: "←", longleftarrow: "←", overrightarrow: "→", underrightarrow: "→", xrightarrow: "→", longrightarrow: "→", underbrace: "⏟", overbrace: "⏞", overgroup: "⏠", undergroup: "⏡", overleftrightarrow: "↔", underleftrightarrow: "↔", xleftrightarrow: "↔", Overrightarrow: "⇒", xRightarrow: "⇒", overleftharpoon: "↼", xleftharpoonup: "↼", overrightharpoon: "⇀", xrightharpoonup: "⇀", xLeftarrow: "⇐", xLeftrightarrow: "⇔", xhookleftarrow: "↩", xhookrightarrow: "↪", xmapsto: "↦", xrightharpoondown: "⇁", xleftharpoondown: "↽", xrightleftharpoons: "⇌", longrightleftharpoons: "⇌", xleftrightharpoons: "⇋", xtwoheadleftarrow: "↞", xtwoheadrightarrow: "↠", xlongequal: "=", xtofrom: "⇄", xleftrightarrows: "⇄", xRightleftharpoons: "⇌", longRightleftharpoons: "⇌", xLeftrightharpoons: "⇋", longLeftrightharpoons: "⇋" }, j = { "\\!": -3 / 18, "\\ ": 6 / 18, "\\,": 3 / 18, "\\:": 4 / 18, "\\>": 4 / 18, "\\;": 5 / 18, "\\enspace": 0.5, "\\quad": 1, "\\qquad": 2, "\\enskip": 0.5 }, x = "", $ = "", U, K, R, H, V, ee, { command: le } = e;
  if (e.command === "\\error") return `<merror${Z(e.id, t)}>${X(e.body, t)}</merror>`;
  let me = { "\\vert": "|", "\\Vert": "∥", "\\mid": "∣", "\\lbrack": "[", "\\rbrack": "]", "\\{": "{", "\\}": "}", "\\lbrace": "{", "\\rbrace": "}", "\\lparen": "(", "\\rparen": ")", "\\langle": "⟨", "\\rangle": "⟩", "\\lfloor": "⌊", "\\rfloor": "⌋", "\\lceil": "⌈", "\\rceil": "⌉" }, ft = { "\\vec": "&#x20d7;", "\\acute": "&#x00b4;", "\\grave": "&#x0060;", "\\dot": "&#x02d9;", "\\ddot": "&#x00a8;", "\\tilde": "&#x007e;", "\\bar": "&#x00af;", "\\breve": "&#x02d8;", "\\check": "&#x02c7;", "\\hat": "&#x005e;" };
  switch (e.type) {
    case "first":
      break;
    case "error":
      if (e.command === "\\\\") break;
      x = `<merror${Z(e.id, t)}>${X(e.body, t)}</merror>`;
      break;
    case "group":
    case "root":
      x = X(e.body, t);
      break;
    case "array":
      let ae = e;
      if ((ae.leftDelim && ae.leftDelim !== "." || ae.rightDelim && ae.rightDelim !== ".") && (x += "<mrow>", ae.leftDelim && ae.leftDelim !== "." && (x += `<mo>${Me(me[ae.leftDelim] || ae.leftDelim)}</mo>`)), x += "<mtable", ae.colFormat) {
        for (x += ' columnalign="', R = 0; R < ae.colFormat.length; R++) {
          let Ce = ae.colFormat[R];
          "align" in Ce && (x += { l: "left", c: "center", r: "right" }[Ce.align] + " ");
        }
        x += '"';
      }
      for (x += ">", K = 0; K < ae.rows.length; K++) {
        for (x += "<mtr>", U = 0; U < ae.rows[K].length; U++) x += "<mtd>" + X(ae.rows[K][U], t) + "</mtd>";
        x += "</mtr>";
      }
      x += "</mtable>", (ae.leftDelim && ae.leftDelim !== "." || ae.rightDelim && ae.rightDelim !== ".") && (ae.rightDelim && ae.rightDelim !== "." && (x += `<mo>${Me(me[ae.rightDelim] || ae.rightDelim)}</mo>`), x += "</mrow>");
      break;
    case "genfrac":
      let fe = e;
      if ((fe.leftDelim || fe.rightDelim) && (x += "<mrow>"), fe.leftDelim && fe.leftDelim !== "." && (x += "<mo" + Z(e.id, t) + ">" + Me(me[fe.leftDelim] || fe.leftDelim) + "</mo>"), fe.hasBarLine) {
        let Ce = fe.barThickness;
        Ce && "dimension" in Ce ? x += `<mfrac linethickness="${be(Ce)}">` : x += "<mfrac>", x += X(e.above, t) || "<mi>&nbsp;</mi>", x += X(e.below, t) || "<mi>&nbsp;</mi>", x += "</mfrac>";
      } else x += "<mtable" + Z(e.id, t) + ">", x += "<mtr>" + X(e.above, t) + "</mtr>", x += "<mtr>" + X(e.below, t) + "</mtr>", x += "</mtable>";
      fe.rightDelim && fe.rightDelim !== "." && (x += "<mo" + Z(e.id, t) + ">" + Me(me[fe.rightDelim] || fe.rightDelim) + "</mo>"), (fe.leftDelim || fe.rightDelim) && (x += "</mrow>");
      break;
    case "surd":
      e.hasEmptyBranch("above") ? (x += "<msqrt" + Z(e.id, t) + ">", x += X(e.body, t), x += "</msqrt>") : (x += "<mroot" + Z(e.id, t) + ">", x += X(e.body, t), x += X(e.above, t), x += "</mroot>");
      break;
    case "leftright":
      let si = e, Tt = si.leftDelim;
      x = "<mrow>", Tt && Tt !== "." && (x += `<mo${Z(e.id, t)}>${Me((i = me[Tt]) != null ? i : Tt)}</mo>`), e.body && (x += X(e.body, t));
      let Ma = si.matchingRightDelim();
      Ma && Ma !== "." && (x += `<mo${Z(e.id, t)}>${Me((r = me[Ma]) != null ? r : Ma)}</mo>`), x += "</mrow>";
      break;
    case "sizeddelim":
    case "delim":
      x += `<mo${Z(e.id, t)}>${Me(me[e.value] || e.value)}</mo>`;
      break;
    case "accent":
      let Jp = e;
      x += '<mover accent="true"' + Z(e.id, t) + ">", x += X(e.body, t), x += "<mo>" + (ft[le] || Jp.accent) + "</mo>", x += "</mover>";
      break;
    case "line":
    case "overlap":
      break;
    case "overunder":
      let Oe = e;
      V = e.above, H = e.below, (Oe.svgAbove || V) && (Oe.svgBelow || H) ? ee = e.body : V && V.length > 0 ? (ee = e.body, (n = (a = e.body) == null ? void 0 : a[0]) != null && n.below ? (H = e.body[0].below, ee = e.body[0].body) : ((l = (o = e.body) == null ? void 0 : o[0]) == null ? void 0 : l.type) === "first" && (u = (s = e.body) == null ? void 0 : s[1]) != null && u.below && (H = e.body[1].below, ee = e.body[1].body)) : H && H.length > 0 && (ee = e.body, (d = (c = e.body) == null ? void 0 : c[0]) != null && d.above ? (V = e.body[0].above, ee = e.body[0].body) : ((p = (h = e.body) == null ? void 0 : h[0]) == null ? void 0 : p.type) === "first" && (b = (m = e.body) == null ? void 0 : m[1]) != null && b.above && (V = e.body[1].above, ee = e.body[1].body)), (Oe.svgAbove || V) && (Oe.svgBelow || H) ? (x += `<munderover ${Z(e.id, t)}>`, x += (v = F[Oe.svgBody]) != null ? v : X(ee, t), x += (g = F[Oe.svgBelow]) != null ? g : X(H, t), x += (w = F[Oe.svgAbove]) != null ? w : X(V, t), x += "</munderover>") : Oe.svgAbove || V ? (x += `<mover ${Z(e.id, t)}>` + ((A = F[Oe.svgBody]) != null ? A : X(ee, t)), x += (L = F[Oe.svgAbove]) != null ? L : X(V, t), x += "</mover>") : (Oe.svgBelow || H) && (x += `<munder ${Z(e.id, t)}>` + ((k = F[Oe.svgBody]) != null ? k : X(ee, t)), x += (_ = F[Oe.svgBelow]) != null ? _ : X(H, t), x += "</munder>");
      break;
    case "placeholder":
      x += "?";
      break;
    case "mord": {
      if (x = typeof e.value == "string" ? e.value : le, x.length > 0 && x.startsWith("\\")) typeof e.value == "string" && e.value.charCodeAt(0) > 255 ? x = String.fromCodePoint(e.value.codePointAt(0)) : typeof e.value == "string" && (x = e.value.charAt(0));
      else if (e.command === "\\char") {
        let Eo = (C = e.args) == null ? void 0 : C[0];
        if (Eo !== void 0 && "number" in Eo) {
          let Sa = Eo.number;
          typeof Sa == "number" && Sa >= 0 && Sa <= 1114111 && (x = String.fromCodePoint(Sa));
        }
      } else typeof e.value == "string" ? x = e.value : (console.error("Did not expect this"), x = "");
      let Ce = /\d/.test(x) ? "mn" : "mi";
      x = `<${Ce}${Z(e.id, t)}>${Me(x)}</${Ce}>`;
      break;
    }
    case "mbin":
    case "mrel":
    case "minner":
      x = Ki(e, t);
      break;
    case "mpunct":
      x = '<mo separator="true"' + Z(e.id, t) + ">" + le + "</mo>";
      break;
    case "mop":
    case "operator":
    case "extensible-symbol":
      e.value !== "​" && (x = "<mo" + Z(e.id, t) + ">", x += le === "\\operatorname" ? e.body : le || e.body, x += "</mo>");
      break;
    case "box":
      let Lo = e;
      x = '<menclose notation="box"', Lo.backgroundcolor && "string" in Lo.backgroundcolor && (x += ' mathbackground="' + Me(Lo.backgroundcolor.string) + '"'), x += Z(e.id, t) + ">" + X(e.body, t) + "</menclose>";
      break;
    case "spacing":
      x += '<mspace width="' + ((D = j[le]) != null ? D : 0) + 'em"/>';
      break;
    case "enclose":
      let Do = e;
      x = '<menclose notation="';
      for (let Ce in Do.notation) Object.prototype.hasOwnProperty.call(Do.notation, Ce) && Do.notation[Ce] && (x += $ + Me(Ce), $ = " ");
      x += Z(e.id, t) + '">' + X(e.body, t) + "</menclose>";
      break;
    case "prompt":
      x = '<menclose notation="roundexbox""">' + X(e.body, t) + "</menclose>";
      break;
    case "space":
      x += "&nbsp;";
      break;
    case "subsup":
      break;
    case "phantom":
      break;
    case "composition":
      break;
    case "rule":
      break;
    case "chem":
      break;
    case "mopen":
      x += Ki(e, t);
      break;
    case "mclose":
      x += Ki(e, t);
      break;
    case "macro":
      {
        let Ce = e.command + br(e.macroArgs);
        Ce && (x += `<mo ${Z(e.id, t)}>${Ce}</mo>`);
      }
      break;
    case "latexgroup":
      x += X(e.body, t);
      break;
    case "latex":
      x += "<mtext" + Z(e.id, t) + ">" + Me(e.value) + "</mtext>";
      break;
    case "tooltip":
      x += X(e.body, t);
      break;
    case "text":
      x += `<mtext ${Z(e.id, t)}x>${Me(e.value)}</mtext>`;
      break;
    default:
      if (e.command === "\\displaystyle") return `<mrow ${Z(e.id, t)} displaystyle="true">${X(e.body, t)}</mrow>`;
      if (e.command === "\\textstyle") return `<mrow ${Z(e.id, t)} displaystyle="false">${X(e.body, t)}</mrow>`;
  }
  return x;
}
var ir = { "\\alpha": "alpha ", "\\mu": "mew ", "\\sigma": "sigma ", "\\pi": "pie ", "\\imaginaryI": "imaginary eye ", "\\imaginaryJ": "imaginary jay ", "\\sum": "Summation ", "\\prod": "Product ", "+": "plus ", "-": "minus ", ";": '<break time="150ms"/> semi-colon <break time="150ms"/>', ",": '<break time="150ms"/> comma  <break time="150ms"/>', "|": '<break time="150ms"/>Vertical bar<break time="150ms"/>', "(": '<break time="150ms"/>Open paren. <break time="150ms"/>', ")": '<break time="150ms"/> Close paren. <break time="150ms"/>', "=": "equals ", "<": "is less than ", "\\lt": "is less than ", "<=": "is less than or equal to ", "\\le": "is less than or equal to ", "\\gt": "is greater than ", ">": "is greater than ", "\\pm": "plus or minus", "\\mp": "minus or plus", "\\ge": "is greater than or equal to ", "\\geq": "is greater than or equal to ", "\\leq": "is less than or equal to ", "\\ne": "is not equal to ", "\\neq": "is not equal to ", "!": "factorial ", "\\sin": "sine ", "\\cos": "cosine ", "​": "", "−": "minus ", ":": '<break time="150ms"/> such that <break time="200ms"/> ', "\\colon": '<break time="150ms"/> such that <break time="200ms"/> ', "\\hbar": "etch bar ", "\\iff": '<break time="200ms"/>if, and only if, <break time="200ms"/>', "\\Longleftrightarrow": '<break time="200ms"/>if, and only if, <break time="200ms"/>', "\\land": "and ", "\\lor": "or ", "\\neg": "not ", "\\div": "divided by ", "\\forall": "for all ", "\\exists": "there exists ", "\\nexists": "there does not exists ", "\\in": "element of ", "\\N": 'the set <break time="150ms"/><say-as interpret-as="character">n</say-as>', "\\C": 'the set <break time="150ms"/><say-as interpret-as="character">c</say-as>', "\\Z": 'the set <break time="150ms"/><say-as interpret-as="character">z</say-as>', "\\Q": 'the set <break time="150ms"/><say-as interpret-as="character">q</say-as>', "\\infty": "infinity ", "\\nabla": "nabla ", "\\partial": "partial derivative of ", "\\cdot": "times ", "\\cdots": "dot dot dot ", "\\Rightarrow": "implies ", "\\lparen": '<break time="150ms"/>open paren<break time="150ms"/>', "\\rparen": '<break time="150ms"/>close paren<break time="150ms"/>', "\\lbrace": '<break time="150ms"/>open brace<break time="150ms"/>', "\\{": '<break time="150ms"/>open brace<break time="150ms"/>', "\\rbrace": '<break time="150ms"/>close brace<break time="150ms"/>', "\\}": '<break time="150ms"/>close brace<break time="150ms"/>', "\\langle": '<break time="150ms"/>left angle bracket<break time="150ms"/>', "\\rangle": '<break time="150ms"/>right angle bracket<break time="150ms"/>', "\\lfloor": '<break time="150ms"/>open floor<break time="150ms"/>', "\\rfloor": '<break time="150ms"/>close floor<break time="150ms"/>', "\\lceil": '<break time="150ms"/>open ceiling<break time="150ms"/>', "\\rceil": '<break time="150ms"/>close ceiling<break time="150ms"/>', "\\vert": '<break time="150ms"/>vertical bar<break time="150ms"/>', "\\mvert": '<break time="150ms"/>divides<break time="150ms"/>', "\\lvert": '<break time="150ms"/>left vertical bar<break time="150ms"/>', "\\rvert": '<break time="150ms"/>right vertical bar<break time="150ms"/>', "\\lbrack": '<break time="150ms"/> open square bracket <break time="150ms"/>', "\\rbrack": '<break time="150ms"/> close square bracket <break time="150ms"/>', mm: "millimeters", cm: "centimeters", km: "kilometers", kg: "kilograms" }, vl = { array: "array", matrix: "matrix", pmatrix: "parenthesis matrix", bmatrix: "square brackets matrix", Bmatrix: "braces matrix", vmatrix: "bars matrix", Vmatrix: "double bars matrix", "matrix*": "matrix", smallmatrix: "small matrix" };
function _g(e) {
  let t = "";
  return e.startsWith("\\") && (t = " " + e.replace("\\", "") + " "), t;
}
function jr(e) {
  let t = 0;
  if (xe(e)) for (let i of e) i.type !== "first" && (t += 1);
  return t === 1;
}
function wg(e) {
  if (xe(e)) {
    for (let t of e) if (t.type !== "first" && t.id) return t.id.toString();
  }
  return "";
}
function n0(e) {
  let t = "";
  if (xe(e)) for (let i of e) i.type !== "first" && typeof i.value == "string" && (t += i.value);
  return t;
}
function kg(e) {
  return e ? e.map((t) => t.value).join("") : "";
}
function wn(e) {
  if (e && !e.some((t) => t.type !== "first" && t.value === void 0)) return e.map((t) => t.value).join("");
}
function is(e) {
  return `<emphasis>${e}</emphasis>`;
}
function Mg(e, t) {
  var i;
  let r = "", a = !1, n = !1;
  for (let o = 0; o < t.length; o++) t[o].type !== "first" && (t[o].mode !== "text" && (n = !1), o < t.length - 2 && t[o].type === "mopen" && t[o + 2].type === "mclose" && t[o + 1].type === "mord" ? (r += " of ", r += is(I(e, t[o + 1])), o += 2) : t[o].mode === "text" ? n ? r += (i = t[o].value) != null ? i : " " : (n = !0, r += I("text", t[o])) : t[o].isDigit() ? a ? r += t[o].asDigit() : (a = !0, r += I(e, t[o])) : (a = !1, r += I(e, t[o])));
  return r;
}
function o0(e) {
  return e ? globalThis.MathfieldElement.textToSpeechMarkup ? e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : e : "";
}
function I(e, t) {
  var i, r, a, n, o, l, s, u;
  function c(g) {
    return globalThis.MathfieldElement.textToSpeechMarkup ? /[a-z]/.test(g) ? ` <say-as interpret-as="character">${g}</say-as>` : /[A-Z]/.test(g) ? `capital <say-as interpret-as="character">${g.toLowerCase()}</say-as>` : g : /[a-z]/.test(g) ? " '" + g.toUpperCase() + "'" : /[A-Z]/.test(g) ? " 'capital " + g.toUpperCase() + "'" : g;
  }
  if (!t) return "";
  if (xe(t)) return Mg(e, t);
  let d = "";
  if (t.id && e === "math" && (d += '<mark name="' + t.id.toString() + '"/>'), t.mode === "text") return d + o0(t.value);
  let h = "", p = "", m = "", b = !1, { command: v } = t;
  switch (v) {
    case "\\vec":
      return "vector " + I(e, t.body);
    case "\\acute":
      return I(e, t.body) + " acute";
    case "\\grave":
      return I(e, t.body) + " grave";
    case "\\dot":
      return "dot over" + I(e, t.body);
    case "\\ddot":
      return "double dot over" + I(e, t.body);
    case "\\mathring":
      return "ring over" + I(e, t.body);
    case "\\tilde":
    case "\\widetilde":
      return "tilde over" + I(e, t.body);
    case "\\bar":
      return I(e, t.body) + " bar";
    case "\\breve":
      return I(e, t.body) + " breve";
    case "\\check":
    case "\\widecheck":
      return "check over " + I(e, t.body);
    case "\\hat":
    case "\\widehat":
      return "hat over" + I(e, t.body);
    case "\\overarc":
    case "\\overparen":
    case "\\wideparen":
      return "arc over " + I(e, t.body);
    case "\\underarc":
    case "\\underparen":
      return "arc under " + I(e, t.body);
    case "\\mathop":
      return (i = wn(t.body)) != null ? i : I(e, t.body);
    case "\\mathit":
      return (r = wn(t.body)) != null ? r : I(e, t.body);
    case "\\mathrm":
      return (a = wn(t.body)) != null ? a : I(e, t.body);
    case "\\mathbb":
      return "blackboard" + ((n = wn(t.body)) != null ? n : I(e, t.body));
  }
  switch (t.type) {
    case "prompt":
      let g = t.body.length > 1 ? 'start input . <break time="500ms"/> ' + I(e, t.body) + '. <break time="500ms"/> end input' : "blank";
      d += ' <break time="300ms"/> ' + g + '. <break time="700ms"/>' + ((o = t.correctness) != null ? o : "") + ' . <break time="700ms"/> ';
      break;
    case "array":
      let w = t.rows, A = t.environmentName;
      if (Object.keys(vl).includes(A)) {
        d += ` begin ${vl[A]} `;
        for (let _ = 0; _ < w.length; _++) {
          _ > 0 && (d += ","), d += ` row ${_ + 1} `;
          for (let C = 0; C < w[_].length; C++) C > 0 && (d += ","), d += ` column ${C + 1}: `, d += I("math", w[_][C]);
        }
        d += ` end ${vl[A]} `;
      }
      break;
    case "group":
      v === "\\ne" ? d += " not equal " : (v === "\\not" && (d += " not "), d += I("math", t.body));
      break;
    case "root":
      d += I("math", t.body);
      break;
    case "genfrac":
      if (h = I("math", t.above), p = I("math", t.below), jr(t.above) && jr(t.below)) {
        let _ = { "1/2": " half ", "1/3": " one third ", "2/3": " two third", "1/4": " one quarter ", "3/4": " three quarter ", "1/5": " one fifth ", "2/5": " two fifths ", "3/5": " three fifths ", "4/5": " four fifths ", "1/6": " one sixth ", "5/6": " five sixths ", "1/8": " one eight ", "3/8": " three eights ", "5/8": " five eights ", "7/8": " seven eights ", "1/9": " one ninth ", "2/9": " two ninths ", "4/9": " four ninths ", "5/9": " five ninths ", "7/9": " seven ninths ", "8/9": " eight ninths " }[n0(t.above) + "/" + n0(t.below)];
        _ ? d = _ : d += h + " over " + p;
      } else d += ' the fraction <break time="150ms"/>' + h + ' over <break time="150ms"/>' + p + '.<break time="150ms"/> End fraction.<break time="150ms"/>';
      break;
    case "surd":
      if (m = I("math", t.body), t.hasEmptyBranch("above")) d += jr(t.body) ? " the square root of " + m + " , " : ' the square root of <break time="200ms"/>' + m + '. <break time="200ms"/> End square root';
      else {
        let _ = I("math", t.above);
        _ = _.trim();
        let C = _.replace(/<mark([^/]*)\/>/g, "");
        C === "3" ? d += ' the cube root of <break time="200ms"/>' + m + '. <break time="200ms"/> End cube root' : C === "n" ? d += ' the nth root of <break time="200ms"/>' + m + '. <break time="200ms"/> End root' : d += ' the root with index: <break time="200ms"/>' + _ + ', of <break time="200ms"/>' + m + '. <break time="200ms"/> End root';
      }
      break;
    case "leftright":
      {
        let _ = t;
        d += (l = _.leftDelim ? ir[_.leftDelim] : void 0) != null ? l : _.leftDelim, d += I("math", t.body), d += (s = _.rightDelim ? ir[_.rightDelim] : void 0) != null ? s : _.rightDelim;
      }
      break;
    case "rule":
      break;
    case "overunder":
      break;
    case "overlap":
      break;
    case "macro":
      let L = v.replace(/^\\/g, ""), k = xs()[L];
      k != null && k.expand ? d += I("math", t.body) : d += `${L} `;
      break;
    case "placeholder":
      d += "placeholder ";
      break;
    case "delim":
    case "sizeddelim":
    case "mord":
    case "minner":
    case "mbin":
    case "mrel":
    case "mpunct":
    case "mopen":
    case "mclose": {
      if (v === "\\mathbin" || v === "\\mathrel" || v === "\\mathopen" || v === "\\mathclose" || v === "\\mathpunct" || v === "\\mathord" || v === "\\mathinner") {
        d = I(e, t.body);
        break;
      }
      let _ = t.isDigit() ? t.asDigit() : t.value, C = t.command;
      if ((t.type === "delim" || t.type === "sizeddelim") && (C = t.value, _ = C), e === "text") d += o0(_);
      else {
        if (t.type === "mbin" && (d += '<break time="150ms"/>'), _) {
          let D = ir[_] || (C ? ir[C.trim()] : "");
          if (D) d += " " + D;
          else {
            let F = C ? _g(C.trim()) : "";
            d += F || c(_);
          }
        } else d += I("math", t.body);
        t.type === "mbin" && (d += '<break time="150ms"/>');
      }
      break;
    }
    case "mop":
    case "operator":
    case "extensible-symbol":
      if (t.value !== "​") {
        let _ = t.command;
        if (_ === "\\sum") if (!t.hasEmptyBranch("superscript") && !t.hasEmptyBranch("subscript")) {
          let C = I("math", t.superscript);
          C = C.trim();
          let D = I("math", t.subscript);
          D = D.trim(), d += ' the summation from <break time="200ms"/>' + D + '<break time="200ms"/> to  <break time="200ms"/>' + C + '<break time="200ms"/> of <break time="150ms"/>', b = !0;
        } else if (t.hasEmptyBranch("subscript")) d += " the summation of";
        else {
          let C = I("math", t.subscript);
          C = C.trim(), d += ' the summation from <break time="200ms"/>' + C + '<break time="200ms"/> of <break time="150ms"/>', b = !0;
        }
        else if (_ === "\\prod") if (!t.hasEmptyBranch("superscript") && !t.hasEmptyBranch("subscript")) {
          let C = I("math", t.superscript);
          C = C.trim();
          let D = I("math", t.subscript);
          D = D.trim(), d += ' the product from <break time="200ms"/>' + D + '<break time="200ms"/> to <break time="200ms"/>' + C + '<break time="200ms"/> of <break time="150ms"/>', b = !0;
        } else if (t.hasEmptyBranch("subscript")) d += " the product  of ";
        else {
          let C = I("math", t.subscript);
          C = C.trim(), d += ' the product from <break time="200ms"/>' + C + '<break time="200ms"/> of <break time="150ms"/>', b = !0;
        }
        else if (_ === "\\int") if (!t.hasEmptyBranch("superscript") && !t.hasEmptyBranch("subscript")) {
          let C = I("math", t.superscript);
          C = C.trim();
          let D = I("math", t.subscript);
          D = D.trim(), d += ' the integral from <break time="200ms"/>' + is(D) + '<break time="200ms"/> to <break time="200ms"/>' + is(C) + ' <break time="200ms"/> of ', b = !0;
        } else d += ' the integral of <break time="200ms"/> ';
        else if (_ === "\\operatorname" || _ === "\\operatorname*") d += kg(t.body) + " ";
        else if (typeof t.value == "string") {
          let C = (u = ir[t.value]) != null ? u : t.command ? ir[t.command] : void 0;
          d += C || " " + t.value;
        } else t.command && (t.command === "\\mathop" ? d += I("math", t.body) : d += t.command.startsWith("\\") ? " " + t.command.slice(1) : " " + t.command);
      }
      break;
    case "enclose":
      m = I("math", t.body), d += " crossed out " + m + ". End crossed out.";
      break;
  }
  if (!b && !t.hasEmptyBranch("superscript")) {
    let g = I(e, t.superscript);
    g = g.trim();
    let w = g.replace(/<[^>]*>/g, "");
    if (jr(t.superscript)) {
      if (e === "math") {
        let A = wg(t.superscript);
        A && (d += '<mark name="' + A + '"/>');
      }
      w === "′" ? d += " prime " : w === "2" ? d += " squared " : w === "3" ? d += " cubed " : Number.isNaN(Number.parseInt(w)) ? d += " to the " + g + "; " : d += ' to the <say-as interpret-as="ordinal">' + w + "</say-as> power; ";
    } else Number.isNaN(Number.parseInt(w)) ? d += " raised to the " + g + "; " : d += ' raised to the <say-as interpret-as="ordinal">' + w + "</say-as> power; ";
  }
  if (!b && !t.hasEmptyBranch("subscript")) {
    let g = I("math", t.subscript);
    g = g.trim(), d += jr(t.subscript) ? " sub " + g : " subscript " + g + ". End subscript. ";
  }
  return d;
}
function $i(e) {
  var t, i;
  let r = globalThis.MathfieldElement;
  if (r.textToSpeechRules === "sre" && ("sre" in window || "SRE" in window)) {
    let n = X(e);
    if (n) {
      r.textToSpeechMarkup && (r.textToSpeechRulesOptions = (t = r.textToSpeechRulesOptions) != null ? t : {}, r.textToSpeechRulesOptions = y(f({}, r.textToSpeechRulesOptions), { markup: r.textToSpeechMarkup }), r.textToSpeechRulesOptions.markup === "ssml" && (r.textToSpeechRulesOptions = y(f({}, r.textToSpeechRulesOptions), { markup: "ssml_step" })), r.textToSpeechRulesOptions = y(f({}, r.textToSpeechRulesOptions), { rate: r.speechEngineRate }));
      let o = (i = window.SRE) != null ? i : globalThis.sre.System.getInstance();
      r.textToSpeechRulesOptions && o.setupEngine(r.textToSpeechRulesOptions);
      let l = "";
      try {
        l = o.toSpeech(n);
      } catch (s) {
        console.error("MathLive 0.111.1: `SRE.toSpeech()` runtime error", s);
      }
      return l;
    }
    return "";
  }
  let a = I("math", e);
  if (r.textToSpeechMarkup === "ssml") {
    let n = "";
    r.speechEngineRate && (n = '<prosody rate="' + r.speechEngineRate + '">'), a = '<?xml version="1.0"?><speak version="1.1" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="en-US"><amazon:auto-breaths>' + n + "<p><s>" + a + "</s></p>" + (n ? "</prosody>" : "") + "</amazon:auto-breaths></speak>";
  } else r.textToSpeechMarkup === "mac" && Mr() === "macos" ? a = a.replace(/<mark([^/]*)\/>/g, "").replace(/<emphasis>/g, "[[emph+]]").replace(/<\/emphasis>/g, "").replace(/<break time="(\d*)ms"\/>/g, "[[slc $1]]").replace(/<say-as[^>]*>/g, "").replace(/<\/say-as>/g, "") : a = a.replace(/<[^>]*>/g, "").replace(/\s{2,}/g, " ");
  return a;
}
function Qt(e, t) {
  return typeof e == "string" ? e + $i(t) : $i(e);
}
var l0 = "math input field";
function rs(e, t) {
  var i;
  if (e === t) return "";
  if (e.nodeType === Node.TEXT_NODE) return (i = e.textContent) != null ? i : "";
  let r = "";
  for (let a of Array.from(e.childNodes)) r += rs(a, t);
  return r;
}
function yp(e) {
  var t;
  if (!e) return l0;
  let i = e.getRootNode(), r = (u) => (u ?? "").replace(/\s+/g, " ").trim(), a = e.getAttribute("aria-labelledby");
  if (a && typeof i.getElementById == "function") {
    let u = r(a.split(/\s+/).map((c) => i.getElementById(c)).map((c) => c ? rs(c, e) : "").join(" "));
    if (u) return u;
  }
  let n = r(e.getAttribute("aria-label"));
  if (n) return n;
  let o = [];
  if (e.id && typeof i.querySelectorAll == "function") for (let u of Array.from(i.querySelectorAll("label[for]"))) u.getAttribute("for") === e.id && o.push(u);
  let l = (t = e.parentElement) == null ? void 0 : t.closest("label");
  return l && o.push(l), r(o.map((u) => rs(u, e)).join(" ")) || r(e.getAttribute("title")) || l0;
}
function as(e) {
  var t;
  let i;
  if (e.parent.type === "prompt") e.parentBranch === "body" && (i = "prompt");
  else if (e.parentBranch === "body") {
    if (e.type === "first" && (e.parent.type === "root" ? i = "mathfield" : e.parent.type === "surd" ? i = "radicand" : e.parent.type === "genfrac" ? i = "fraction" : e.parent.type === "sizeddelim" && (i = "delimiter"), i)) return i;
    e.type === "subsup" ? e.superscript && e.subscript ? i = "superscript and subscript" : e.superscript ? i = "superscript" : e.subscript && (i = "subscript") : e.type && (i = (t = { accent: "accented", array: "array", box: "box", chem: "chemical formula", delim: "delimiter", enclose: "cross out", "extensible-symbol": "extensible symbol", error: "error", first: "first", genfrac: "fraction", group: "group", latex: "LaTeX", leftright: "delimiter", line: "line", subsup: "subscript-superscript", operator: "operator", overunder: "over-under", placeholder: "placeholder", rule: "rule", sizeddelim: "delimiter", space: "space", spacing: "spacing", surd: "square root", text: "text", prompt: "prompt", root: "math field", mop: "operator" }[e.type]) != null ? t : "parent");
  } else if (e.parent.type === "genfrac") {
    if (e.parentBranch === "above") return "numerator";
    if (e.parentBranch === "below") return "denominator";
  } else e.parent.type === "surd" ? e.parentBranch === "above" && (i = "index") : e.parentBranch === "superscript" ? i = "superscript" : e.parentBranch === "subscript" && (i = "subscript");
  return i ?? "parent";
}
function Sg(e, t, i, r) {
  let a = "";
  if (t === "plonk") {
    globalThis.MathfieldElement.playSound("plonk"), e.flushInlineShortcutBuffer();
    return;
  }
  if (t === "delete") a = Qt("deleted: ", r);
  else if (t === "focus" || t.includes("move")) a = Cg(e.model, i), a += Lg(e.model);
  else if (t === "replacement") a = Qt(e.model.at(e.model.position));
  else if (t === "line") {
    let n = Qt(e.model.root).trim(), o = yp(e.host);
    e.keyboardDelegate.setAriaLabel(n ? `${o}: ${n}` : o);
  } else a = r ? Qt(t + " ", r) : t;
  if (a && e.ariaLiveText) {
    let n = e.ariaLiveText.textContent.includes(" ") ? "   " : "   ";
    e.ariaLiveText.textContent = a + n;
  }
}
function Cg(e, t) {
  if (Number.isNaN(t)) return "";
  let i = e.at(t);
  if (!i || i.treeDepth <= e.at(e.position).treeDepth) return "";
  let r = "", a = i.parent, n = e.at(e.position).parent;
  for (; a !== e.root && a !== n; ) r += `out of ${as(a)};`, a = a.parent;
  return r;
}
function Lg(e) {
  if (!e.selectionIsCollapsed) return `selected: ${Qt(e.getAtoms(e.selection))}`;
  let t = "", i = e.at(e.position);
  if (i.isFirstSibling && (t = `start of ${as(i)}: `), i.isLastSibling) {
    if (!i.isFirstSibling) {
      if (!i.parent.parent) return `${Qt(i)}; end of mathfield`;
      t = `${Qt(i)}; end of ${as(i)}`;
    }
  } else t += Qt(i);
  return t;
}
function Dg(e, t) {
  let i = e.at(e.position);
  if (i.type === "composition") i.value = t;
  else {
    let { caret: r } = i;
    i.caret = void 0;
    let a = new Mh(t, { mode: i.mode });
    a.caret = r, i.parent.addChildAfter(a, i), e.position += 1;
  }
}
function Eg(e) {
  let t = e.at(e.position);
  t.type === "composition" && (t.parent.removeChild(t), e.position -= 1);
}
function Ag(e) {
  let t = e.at(e.position);
  for (; t && !Dt(t.parentBranch); ) t = t.parent;
  return [t.firstSibling, t.lastSibling];
}
function Bg(e, t) {
  let i = e.at(e.position);
  for (; i && !(i.parent instanceof q); ) i = i.parent;
  if ((i == null ? void 0 : i.type) === "array" && i.environmentName, !i || !(i.parent instanceof q)) {
    let r = e.at(e.position);
    if (i = r, !i.parent.parent) {
      let a = e.extractAtoms([e.position, e.lastOffset]), n = e.extractAtoms([0, e.position]), o;
      return t.endsWith("column") ? (n.length === 0 && (n = Mn()), a.length === 0 && (a = Mn()), o = $e("split", [[n, a]]), e.root = o, Hr(o, 0, 0) ? rr(e, o, 0, 0) : Hr(o, 0, 1) ? rr(e, o, 0, 1) : e.position = e.offsetOf(r)) : (o = $e("lines", [[n], [a]]), e.root = o, rr(e, o, 1, 0)), [void 0, [0, 0]];
    }
    if (i.parent instanceof se) {
      let a = i.parent, n = e.extractAtoms([e.position, e.offsetOf(a.lastChild)]), o = e.extractAtoms([e.offsetOf(a.firstChild), e.position]);
      o.length === 0 && (o = Mn()), n.length === 0 && (n = Mn());
      let l = "pmatrix", s = a.leftDelim, u = a.rightDelim;
      s === "(" && (u === ")" || u === "?") ? l = "pmatrix" : (s === "[" || s === "\\lbrack") && (u === "]" || u === "\\rbrack" || u === "?") ? l = "bmatrix" : s === "\\vert" && u === "\\vert" ? l = "vmatrix" : s === "\\Vert" && u === "\\Vert" ? l = "Vmatrix" : (s === "{" || s === "\\lbrace") && (u === "." || u === "?") && (l = "cases");
      let c = $e(l, t.endsWith("column") ? [[o, n]] : [[o], [n]]);
      return a.parent.addChildBefore(c, a), a.parent.removeChild(a), Hr(c, 0, 0) ? rr(e, c, 0, 0) : t.endsWith("column") ? Hr(c, 0, 1) ? rr(e, c, 0, 1) : e.position = e.offsetOf(i) : Hr(c, 1, 0) ? rr(e, c, 1, 0) : e.position = e.offsetOf(i), [void 0, [0, 0]];
    }
  }
  return i && i.parent instanceof q ? [i.parent, i.parentBranch] : [void 0, [0, 0]];
}
function Hr(e, t, i) {
  let r = e.getCell(t, i);
  return (r == null ? void 0 : r.length) !== 2 ? !1 : r[1].type === "placeholder";
}
function Tg(e, t, i, r) {
  let a = t.getCell(i, r);
  return a ? [e.offsetOf(a[0]), e.offsetOf(a[a.length - 1])] : -1;
}
function rr(e, t, i, r) {
  let a = Tg(e, t, i, r);
  typeof a != "number" && e.setSelection(a);
}
function kn(e, t, i, r, a) {
  let n = t.getCell(i, r);
  n && e.setPositionHandlingPlaceholder(e.offsetOf(n[a === "start" ? 0 : n.length - 1]));
}
function fa(e, t) {
  let [i, [r, a]] = Bg(e, t);
  if (i) switch (t) {
    case "after row":
      i.addRowAfter(r), kn(e, i, r + 1, 0, "end");
      break;
    case "after column":
      if (i.maxColumns <= i.colCount) {
        e.announce("plonk");
        return;
      }
      i.addColumnAfter(a), kn(e, i, r, a + 1, "end");
      break;
    case "before row":
      i.addRowBefore(r), kn(e, i, r, 0, "start");
      break;
    case "before column":
      if (i.maxColumns <= i.colCount) {
        e.announce("plonk");
        return;
      }
      i.addColumnBefore(a), kn(e, i, r, a, "start");
      break;
  }
}
function vp(e) {
  var t;
  let i = e.at(e.position);
  if (!Dt(i.parentBranch) && i.parent !== e.root && e.root.type !== "root") return e.announce("plonk"), !1;
  if (!e.contentWillChange({ inputType: "insertText" })) return !1;
  if ((t = e.parentEnvironment) != null && t.isMultiline) {
    e.selectionIsCollapsed || e.deleteAtoms(we(e.selection));
    let [r, a] = Ag(e), n = e.extractAtoms([e.position, e.offsetOf(a)]), o = e.extractAtoms([e.offsetOf(r), e.position]), l = r.parent, [s, u] = r.parentBranch;
    return l.setCell(s, u, o), fa(e, "after row"), l.setCell(s + 1, u, n), e.position = e.offsetOf(l.getCell(s + 1, u)[0]), e.contentDidChange({ inputType: "insertText" }), !0;
  }
  return fa(e, "after row"), e.contentDidChange({ inputType: "insertText" }), !0;
}
function Fg(e) {
  return e.contentWillChange({ inputType: "insertText" }) ? (fa(e, "before row"), e.contentDidChange({ inputType: "insertText" }), !0) : !1;
}
function xp(e) {
  return e.contentWillChange({ inputType: "insertText" }) ? (fa(e, "after column"), e.contentDidChange({ inputType: "insertText" }), !0) : !1;
}
function zg(e) {
  return e.contentWillChange({ inputType: "insertText" }) ? (fa(e, "before column"), e.contentDidChange({ inputType: "insertText" }), !0) : !1;
}
function _p(e, t) {
  if (!e.contentWillChange({})) return !1;
  e.mathfield.snapshot();
  let i = ".", r = ".";
  switch (t) {
    case "pmatrix":
    case "pmatrix*":
      i = "(", r = ")";
      break;
    case "bmatrix":
    case "bmatrix*":
      i = "[", r = "]";
      break;
    case "Bmatrix":
    case "Bmatrix*":
      i = "\\lbrace", r = "\\rbrace";
      break;
    case "vmatrix":
    case "vmatrix*":
      i = "\\vert", r = "\\vert";
      break;
    case "Vmatrix":
    case "Vmatrix*":
      i = "\\Vert", r = "\\Vert";
      break;
    case "matrix":
    case "matrix*":
      i = ".", r = ".";
      break;
    case "cases":
    case "dcases":
      i = "\\lbrace";
      break;
    case "rcases":
      r = "\\rbrace";
      break;
  }
  let a = e.at(e.position), n = a.type === "array" ? a : e.parentEnvironment;
  return n.environmentName = t, n.leftDelim = i, n.rightDelim = r, e.contentDidChange({}), !0;
}
function wp(e, t) {
  let i = e.at(e.position);
  for (; i && !(Array.isArray(i.parentBranch) && i.parent instanceof q); ) i = i.parent;
  if (Array.isArray(i == null ? void 0 : i.parentBranch) && (i == null ? void 0 : i.parent) instanceof q) {
    let r = i.parent, a = i.parentBranch, n;
    switch (t) {
      case "row":
        if (r.rowCount > 1) {
          r.removeRow(a[0]);
          let o = r.getCell(Math.max(0, a[0] - 1), a[1]);
          n = e.offsetOf(o[o.length - 1]);
        }
        break;
      case "column":
        if (r.colCount > r.minColumns) {
          r.removeColumn(a[1]);
          let o = r.getCell(a[0], Math.max(0, a[1] - 1));
          n = e.offsetOf(o[o.length - 1]);
        }
        break;
    }
    n !== void 0 && e.setPositionHandlingPlaceholder(n);
  }
}
function Kg(e) {
  return e.contentWillChange({ inputType: "deleteContent" }) ? (wp(e, "row"), e.contentDidChange({ inputType: "deleteContent" }), !0) : !1;
}
function $g(e) {
  return e.contentWillChange({ inputType: "deleteContent" }) ? (wp(e, "column"), e.contentDidChange({ inputType: "deleteContent" }), !0) : !1;
}
Se({ addRowAfter: vp, addColumnAfter: xp, addRowBefore: Fg, addColumnBefore: zg, removeRow: Kg, removeColumn: $g, setEnvironment: _p }, { target: "model", canUndo: !0, changeContent: !0, changeSelection: !0 });
function Mn() {
  return [new Ve()];
}
var kp = class Mp {
  constructor(t) {
    this.recording = !1, this.model = t, this.reset();
  }
  reset() {
    this.stack = [], this.index = -1, this.lastOp = "";
  }
  startRecording() {
    this.recording = !0;
  }
  stopRecording() {
    this.recording = !1;
  }
  canUndo() {
    return this.index - 1 >= 0;
  }
  canRedo() {
    return this.stack.length - 1 > this.index;
  }
  stopCoalescing(t) {
    t && this.index >= 0 && (this.stack[this.index].selection = t), this.lastOp = "";
  }
  undo() {
    if (!this.canUndo()) return !1;
    let t = this.stack[this.index - 1];
    return this.index -= 1, this.lastOp = "", this.model.setState(t, { silenceNotifications: !1, type: "undo" }), !0;
  }
  redo() {
    if (!this.canRedo()) return !1;
    let t = this.stack[this.index + 1];
    return this.index += 1, this.lastOp = "", this.model.setState(t, { silenceNotifications: !1, type: "redo" }), !0;
  }
  pop() {
    this.canUndo() && (this.stack.splice(this.index, this.stack.length - this.index), this.index -= 1);
  }
  snapshot(t) {
    return this.recording ? (t && t === this.lastOp && this.pop(), this.stack.splice(this.index + 1, this.stack.length - this.index - 1), this.stack.push(this.model.getState()), this.index += 1, this.stack.length > Mp.maximumDepth && (this.stack.shift(), this.index -= 1), this.lastOp = t ?? "", !0) : !1;
  }
};
kp.maximumDepth = 1e3;
var Og = kp;
function na(e, t, i, r) {
  var a, n, o, l, s, u;
  let c = i.parent;
  if (Dt(r) && i instanceof q && i.isMultiline && Ng(e, i, r[0], t)) return !0;
  if (c && i instanceof se) {
    let d = !r && t === "forward" || r === "body" && t === "backward", h = d ? e.offsetOf(i.firstChild) : e.offsetOf(i.lastChild);
    return d ? i.rightDelim !== "?" && i.rightDelim !== "." ? (i.leftDelim = ".", i.isDirty = !0) : (c.addChildrenAfter(i.removeBranch("body"), i), c.removeChild(i), h--) : i.leftDelim !== "?" && i.leftDelim !== "." ? (i.rightDelim = ".", i.isDirty = !0) : (c.addChildrenAfter(i.removeBranch("body"), i), c.removeChild(i), h--), e.position = h, !0;
  }
  if (c && i.type === "surd") {
    if (t === "forward" && !r || t === "backward" && r === "body") {
      let d = i.leftSibling;
      i.hasChildren && c.addChildrenAfter(i.removeBranch("body"), i), c.removeChild(i), e.position = e.offsetOf(d);
    } else t === "forward" && r === "body" ? e.position = e.offsetOf(i) : !r && t === "backward" ? i.hasChildren ? e.position = e.offsetOf(i.lastChild) : (e.position = Math.max(0, e.offsetOf(i) - 1), c.removeChild(i)) : r === "above" && (i.hasEmptyBranch("above") && i.removeBranch("above"), t === "backward" ? e.position = e.offsetOf(i.leftSibling) : e.position = e.offsetOf(i.body[0]));
    return !0;
  }
  if (c && (i.type === "box" || i.type === "enclose")) {
    let d = r && t === "backward" || !r && t === "forward" ? i.leftSibling : i.lastChild;
    return c.addChildrenAfter(i.removeBranch("body"), i), c.removeChild(i), e.position = e.offsetOf(d), !0;
  }
  if (i.type === "genfrac" || i.type === "overunder") {
    if (!r) return i.type === "overunder" && i.hasEmptyBranch("body") || i.type === "genfrac" && i.hasEmptyBranch("below") && i.hasEmptyBranch("above") ? !1 : (e.position = e.offsetOf(t === "forward" ? i.firstChild : i.lastChild), !0);
    let d = Ni.fractionNavigationOrder === "numerator-denominator" ? "above" : "below", h = d === "above" ? "below" : "above";
    if (c && (t === "forward" && r === d || t === "backward" && r === h)) {
      let p = i.removeBranch(d), m = i.removeBranch(h);
      return c.addChildrenAfter([...p, ...m], i), c.removeChild(i), e.position = e.offsetOf(p.length > 0 ? p[p.length - 1] : m[0]), !0;
    }
    return t === "backward" ? e.position = e.offsetOf(i.leftSibling) : e.position = e.offsetOf(i), !0;
  }
  if (i.type === "extensible-symbol" || i.type === "subsup" || i.type === "operator") {
    if (!r && t === "forward") return !1;
    if (!r) {
      if (i.subscript || i.superscript) {
        let d = t === "forward" ? (o = (a = i.subscript) == null ? void 0 : a[0]) != null ? o : (n = i.superscript) == null ? void 0 : n[0] : (u = (l = i.superscript) == null ? void 0 : l[0].lastSibling) != null ? u : (s = i.subscript) == null ? void 0 : s[0].lastSibling;
        return d && (e.position = e.offsetOf(d)), !0;
      }
      return !1;
    }
    if (!i.hasChildren && i.type === "subsup") {
      let d = t === "forward" ? e.offsetOf(i) : Math.max(0, e.offsetOf(i) - 1);
      return i.parent.removeChild(i), e.position = d, !0;
    }
    if (r && i.hasEmptyBranch(r)) {
      if (i.removeBranch(r), i.type === "subsup" && !i.subscript && !i.superscript) {
        let d = t === "forward" ? e.offsetOf(i) : Math.max(0, e.offsetOf(i) - 1);
        return i.parent.removeChild(i), e.position = d, !0;
      }
      return r === "subscript" && t === "backward" ? e.position = e.offsetOf(i.firstChild) - 1 : r === "superscript" && t === "backward" ? i.subscript ? e.position = e.offsetOf(i.subscript[0].lastSibling) : e.position = e.offsetOf(i.firstChild) - 1 : e.position = e.offsetOf(i), !0;
    }
    if (r === "subscript") if (t === "backward") {
      let d = e.offsetOf(i.firstChild) - 1;
      e.position = d;
    } else i.superscript ? e.position = e.offsetOf(i.superscript[0]) : e.position = e.offsetOf(i);
    else r === "superscript" && (t === "backward" && i.subscript ? e.position = e.offsetOf(i.subscript[0].lastSibling) : t === "backward" ? e.position = e.offsetOf(i.firstChild) - 1 : e.position = e.offsetOf(i));
    return !0;
  }
  if ((c == null ? void 0 : c.type) === "genfrac" && !r && i.type !== "first") {
    let d = e.offsetOf(i.leftSibling);
    return c.removeChild(i), c.hasEmptyBranch("above") && c.hasEmptyBranch("below") ? (d = e.offsetOf(c.leftSibling), c.parent.removeChild(c), e.announce("delete", void 0, [c]), e.position = d, !0) : (e.announce("delete", void 0, [i]), e.position = d, !0);
  }
  if (t === "backward" && ((c == null ? void 0 : c.command) === "\\ln" || (c == null ? void 0 : c.command) === "\\log") && i.parentBranch !== "body") {
    let d = e.offsetOf(c.leftSibling);
    return c.parent.removeChild(c), e.announce("delete", void 0, [c]), e.position = d, !0;
  }
  return !1;
}
function Pg(e) {
  return !e.mathfield.isSelectionEditable || !e.contentWillChange({ inputType: "deleteContentBackward" }) ? !1 : e.selectionIsCollapsed ? e.deferNotifications({ content: !0, selection: !0, type: "deleteContentBackward" }, () => {
    var t;
    let i = e.at(e.position);
    if (i && na(e, "backward", i)) return;
    if (i != null && i.isFirstSibling) {
      if (na(e, "backward", i.parent, i.parentBranch)) return;
      i = null;
    }
    if (!i) {
      e.announce("plonk");
      return;
    }
    let r = i.parent;
    if (e.position = e.offsetOf(i.leftSibling), r.removeChild(i), e.announce("delete", void 0, [i]), r.type === "latexgroup" && r.hasEmptyBranch("body")) {
      let a = e.offsetOf(r.leftSibling);
      (t = r.parent) == null || t.removeChild(r), e.position = Math.max(0, a);
    }
    e.root.hasEmptyBranch("body") && e.mathfield.flushInlineShortcutBuffer();
  }) : Lt(e, we(e.selection), "deleteContentBackward");
}
function Ig(e) {
  return !e.mathfield.isSelectionEditable || !e.contentWillChange({ inputType: "deleteContentForward" }) ? !1 : e.selectionIsCollapsed ? e.deferNotifications({ content: !0, selection: !0, type: "deleteContentForward" }, () => {
    var t, i, r;
    let a = e.at(e.position).rightSibling;
    if (a && na(e, "forward", a)) return;
    if (a) {
      if (e.at(e.position).isLastSibling && na(e, "forward", a.parent, a.parentBranch)) return;
    } else {
      if (a = e.at(e.position), a.isLastSibling && na(e, "forward", a.parent, a.parentBranch)) return;
      a = void 0;
    }
    if (e.position === e.lastOffset || !a) {
      e.announce("plonk");
      return;
    }
    let n = a.parent;
    n.removeChild(a);
    let o = (t = e.at(e.position)) == null ? void 0 : t.rightSibling;
    for (; (o == null ? void 0 : o.type) === "subsup"; ) o.parent.removeChild(o), o = (i = e.at(e.position)) == null ? void 0 : i.rightSibling;
    if (e.announce("delete", void 0, [a]), n.type === "latexgroup" && n.hasEmptyBranch("body")) {
      let l = e.offsetOf(n.leftSibling);
      (r = n.parent) == null || r.removeChild(n), e.position = Math.max(0, l);
    }
    e.root.hasEmptyBranch("body") && e.mathfield.flushInlineShortcutBuffer();
  }) : Lt(e, we(e.selection), "deleteContentForward");
}
function Lt(e, t, i) {
  let r = e.getAtoms(t);
  if (r.length > 0 && r[0].parent) {
    let a = r[0];
    for (; a && !(a instanceof q); ) a = a.parent;
    let n = r[r.length - 1];
    for (; n && !(n instanceof q); ) n = n.parent;
    if (a && a instanceof q) {
      let c = a;
      if (c && n === c && c.isMultiline) {
        let [d, h] = [Math.min(e.position, e.anchor), Math.max(e.position, e.anchor)], [p, m] = e.at(d).parentBranch, [b, v] = e.at(h).parentBranch;
        if (b - p + 1 >= 2) return e.deferNotifications({ content: !0, selection: !0, type: i }, () => {
          var g;
          let w = c.getCell(p, m), A = c.getCell(b, v);
          if (!w || !A) return;
          e.extractAtoms([d, h]);
          let L = c.getCell(p, m);
          c.getCell(b, v);
          for (let _ = b - 1; _ > p; _--) c.removeRow(_);
          if (p !== b) {
            let _ = c.getCell(p + 1, m);
            if (L && _) {
              let C = [...L.filter((D) => D.type !== "first"), ..._.filter((D) => D.type !== "first")];
              c.setCell(p, m, C), c.removeRow(p + 1);
            }
          }
          let k = c.getCell(p, m);
          if (k) {
            let _ = L ? L.filter((C) => C.type !== "first").length : 0;
            e.position = e.offsetOf((g = k[_]) != null ? g : k[0]);
          } else e.position = d;
          c.isDirty = !0;
        });
      }
    }
    let o = r[0].parent.firstChild;
    o.type === "first" && (o = o.rightSibling);
    let l = r[r.length - 1].parent.lastChild, s = r[0];
    s.type === "first" && (s = s.rightSibling);
    let u = r[r.length - 1];
    if (s === o && u === l) {
      let c = r[0].parent;
      c.parent && c.type !== "prompt" && (t = [e.offsetOf(c.leftSibling), e.offsetOf(c)]);
    }
    if (r.length === 1 && r[0].type === "placeholder" && r[0].parent.type === "genfrac") {
      let c = r[0].parent, d = r[0].parentBranch === "below" ? "above" : "below", h = e.offsetOf(c.leftSibling);
      return e.deferNotifications({ content: !0, selection: !0, type: i }, () => {
        var p, m;
        let b = c.removeBranch(d);
        if (b.length === 1 && b[0].type === "placeholder") (m = c.parent) == null || m.removeChild(c), e.position = Math.max(0, h);
        else {
          let v = c.parent.addChildrenAfter(b, c);
          (p = c.parent) == null || p.removeChild(c), e.position = e.offsetOf(v);
        }
      });
    }
  }
  return e.deferNotifications({ content: !0, selection: !0, type: i }, () => {
    let a = /* @__PURE__ */ new Map();
    if (r.length > 0) {
      let o = r[0], l = r[r.length - 1], s = /* @__PURE__ */ new Set(), u = o.parent;
      for (; u; ) (u.type === "surd" || u.type === "box" || u.type === "enclose" || u.type === "leftright" || u.type === "genfrac" || u.type === "overunder") && u.parent && s.add(u), u = u.parent;
      let c = /* @__PURE__ */ new Set();
      for (u = l.parent; u; ) (u.type === "surd" || u.type === "box" || u.type === "enclose" || u.type === "leftright" || u.type === "genfrac" || u.type === "overunder") && u.parent && c.add(u), u = u.parent;
      for (let d of r) for (u = d.parent; u; ) {
        if ((u.type === "surd" || u.type === "box" || u.type === "enclose" || u.type === "leftright" || u.type === "genfrac" || u.type === "overunder") && u.parent) {
          a.has(u) || a.set(u, { containsStart: s.has(u), containsEnd: c.has(u) });
          break;
        }
        u = u.parent;
      }
    }
    let n = Math.min(...t);
    e.deleteAtoms(t);
    for (let [o, l] of a) {
      if (!o.parent) continue;
      let s = l.containsStart !== l.containsEnd;
      if (o.type === "surd" || o.type === "box" || o.type === "enclose" || o.type === "leftright") {
        let u = o.branch("body");
        if (!u || u.length === 0 || u.length === 1 && u[0].type === "placeholder") {
          let c = e.offsetOf(o.leftSibling);
          o.parent.removeChild(o), e.position = Math.max(0, c);
        } else if (s && !l.containsStart && l.containsEnd) {
          let c = e.offsetOf(o.leftSibling), d = o.removeBranch("body");
          d && d.length > 0 && o.parent.addChildrenAfter(d, o), o.parent.removeChild(o), e.position = Math.max(0, c);
        }
      }
      if (o.type === "genfrac") {
        let u = o.branch("above"), c = o.branch("below"), d = !u || u.length === 0 || u.length === 1 && u[0].type === "placeholder", h = !c || c.length === 0 || c.length === 1 && c[0].type === "placeholder";
        if (d && h) {
          let p = e.offsetOf(o.leftSibling);
          o.parent.removeChild(o), e.position = Math.max(0, p);
        } else if (d && !h) {
          let p = e.offsetOf(o.leftSibling), m = o.removeBranch("below");
          m && m.length > 0 && o.parent.addChildrenAfter(m, o), o.parent.removeChild(o), e.position = Math.max(0, p);
        } else if (!d && h) {
          let p = e.offsetOf(o.leftSibling), m = o.removeBranch("above");
          m && m.length > 0 && o.parent.addChildrenAfter(m, o), o.parent.removeChild(o), e.position = Math.max(0, p);
        } else if (s && !l.containsStart && l.containsEnd && !d && !h) {
          let p = e.offsetOf(o.leftSibling), m = o.removeBranch("above");
          m && m.length > 0 && o.parent.addChildrenAfter(m, o), o.parent.removeChild(o), e.position = Math.max(0, p);
        }
      }
    }
    a.size === 0 && (e.position = n), e.root.hasEmptyBranch("body") && e.mathfield.flushInlineShortcutBuffer();
  });
}
function Ng(e, t, i, r) {
  if (!(t instanceof q) || !t.isMultiline || t.rows.length === 1 || t.rows[i].length > 1) return !1;
  let a = t.getCell(i, 0);
  if (!a) return !1;
  if (t.removeRow(i), r === "backward") {
    let n = t.getCell(i - 1, 0);
    if (!n) return e.position = e.offsetOf(t), !0;
    n.length > 0 ? e.position = e.offsetOf(n[n.length - 1]) : e.position = e.offsetOf(t), t.setCell(i - 1, 0, [...n, ...a]);
  } else {
    let n = t.getCell(i, 0);
    if (!n) return e.position = e.offsetOf(t), !0;
    n.length > 0 ? e.position = e.offsetOf(n[0]) : e.position = e.offsetOf(t), t.setCell(i, 0, [...a, ...n]);
  }
  return !0;
}
function Rg(e, t, i) {
  var r, a;
  if (e.at(t).mode !== "text") return t;
  let n = i === "backward" ? -1 : 1, o;
  if (sa.test(e.at(t).value)) {
    let l = t, s;
    do
      s = e.at(l).mode === "text" && sa.test(e.at(l).value), l += n;
    while (e.at(l) && s);
    o = e.at(l) ? l - 2 * n : l - n;
  } else if (/\s/.test(e.at(t).value)) {
    let l = t;
    for (; ((r = e.at(l)) == null ? void 0 : r.mode) === "text" && /\s/.test(e.at(l).value); ) l += n;
    if (!e.at(l)) o = l - n;
    else {
      let s = !0;
      do
        s = e.at(l).mode === "text" && !/\s/.test(e.at(l).value), l += n;
      while (e.at(l) && s);
      o = e.at(l) ? l - 2 * n : l - n;
    }
  } else {
    let l = t;
    for (; ((a = e.at(l)) == null ? void 0 : a.mode) === "text" && !/\s/.test(e.at(l).value); ) l += n;
    o = e.at(l) ? l : l - n;
    let s = !0;
    for (; e.at(l) && s; ) s = e.at(l).mode === "text" && /\s/.test(e.at(l).value), s && (o = l), l += n;
    o = e.at(l) ? l - 2 * n : l - n;
  }
  return o - (n > 0 ? 0 : 1);
}
function ei(e, t, i) {
  var r, a, n, o, l, s, u, c;
  let d = e.position;
  (r = i == null ? void 0 : i.extend) != null && r || e.collapseSelection(t);
  let h = e.at(e.position);
  if (t === "forward" && (h.type === "subsup" ? (h = h.rightSibling, h || (h = e.at(e.position + 1))) : h = e.at(e.position + 1)), !h) return e.announce("plonk"), !1;
  let p = e.offsetOf(h);
  if (h instanceof Sr) p = Rg(e, p, t);
  else if (h instanceof ye) if (h.isSuggestion) for (; h && h instanceof ye; ) h.isSuggestion = !1, p = e.offsetOf(h), h = h.rightSibling;
  else if (t === "forward") {
    if (h = h.rightSibling, !h || !(h instanceof ye)) return e.announce("plonk"), !1;
    for (; h && h instanceof ye && /[a-zA-Z\*]/.test(h.value); ) p = e.offsetOf(h), h = h.rightSibling;
  } else {
    if (h = h.leftSibling, !h || !(h instanceof ye)) return e.announce("plonk"), !1;
    for (; h && h instanceof ye && /[a-zA-Z\*]/.test(h.value); ) p = e.offsetOf(h), h = h.leftSibling;
  }
  else if (t === "forward" && h.type === "mopen") {
    let m = 0;
    do
      h.type === "mopen" ? m += 1 : h.type === "mclose" && (m -= 1), h = h.rightSibling;
    while (!h.isLastSibling && m !== 0);
    p = e.offsetOf(h.leftSibling);
  } else if (t === "backward" && h.type === "mclose") {
    let m = 0;
    do
      h.type === "mopen" ? m += 1 : h.type === "mclose" && (m -= 1), h = h.leftSibling;
    while (!h.isFirstSibling && m !== 0);
    p = e.offsetOf(h);
  } else if (t === "backward") if (h.type === "first") for (; p > 0 && h.type === "first"; ) p -= 1, h = e.at(p);
  else {
    let m = h.type;
    h.type === "subsup" && (p = e.offsetOf(e.at(p).leftSibling)), p -= 1;
    let b = (a = e.at(p)) == null ? void 0 : a.type;
    for (; p >= 0 && b === m; ) ((n = e.at(p)) == null ? void 0 : n.type) === "subsup" ? p = e.offsetOf(e.at(p).leftSibling) : p -= 1, b = e.at(p).type;
  }
  else {
    let { type: m } = h, b = (o = e.at(p)) == null ? void 0 : o.type, { lastOffset: v } = e;
    for (; p <= v && (b === m || b === "subsup"); ) {
      for (; ((l = e.at(p).rightSibling) == null ? void 0 : l.type) === "subsup"; ) p = e.offsetOf(e.at(p).rightSibling);
      p += 1, b = (s = e.at(p)) == null ? void 0 : s.type;
    }
    p -= 1;
  }
  if ((u = i == null ? void 0 : i.extend) != null && u) {
    if (!e.setSelection(e.anchor, p)) return e.announce("plonk"), !1;
    e.announce("move", d);
  } else {
    if (p === e.position) return e.announce("plonk"), !1;
    (c = i == null ? void 0 : i.delete) != null && c ? t === "forward" ? Lt(e, [d, p], "deleteWordForward") : (Lt(e, [d, p], "deleteWordBackward"), e.position = p) : (e.position = p, e.announce("move", d));
  }
  return e.mathfield.stopCoalescingUndo(), !0;
}
function mt(e, t, i) {
  var r, a;
  if (i = i ?? { extend: !1 }, e.mathfield.styleBias = t === "backward" ? "right" : "left", t !== "forward") {
    let [l, s] = op(e);
    l !== void 0 && s !== void 0 && e.deleteAtoms([l, s]);
  }
  if (t === "upward") return Vg(e, i);
  if (t === "downward") return jg(e, i);
  if (i.extend) {
    let l = jn(e, e.position, t);
    l < 0 && (l = 0), l > e.lastOffset && (l = e.lastOffset);
    let s = e.setSelection(e.anchor, l);
    return e.mathfield.stopCoalescingUndo(), s;
  }
  if (e.selectionIsPlaceholder) {
    e.collapseSelection(t);
    let l = mt(e, t);
    return e.mathfield.stopCoalescingUndo(), l;
  }
  let n = e.position, o = n;
  if (e.collapseSelection(t) ? (n = e.position, Sp(e, n) || (n = jn(e, n, t))) : n = jn(e, n, t), n < 0 || n > e.lastOffset) {
    let l = !0;
    return e.silenceNotifications || (l = (a = (r = e.mathfield.host) == null ? void 0 : r.dispatchEvent(new CustomEvent("move-out", { detail: { direction: t }, cancelable: !0, bubbles: !0, composed: !0 }))) != null ? a : !0), l && e.announce("plonk"), l;
  }
  return e.setPositionHandlingPlaceholder(n), e.mathfield.stopCoalescingUndo(), e.announce("move", o), !0;
}
function jn(e, t, i) {
  return t = t + (i === "forward" ? 1 : -1), t < 0 || t > e.lastOffset || Sp(e, t) ? t : jn(e, t, i);
}
function Sp(e, t) {
  var i;
  let r = e.at(t), a = r.parent;
  for (; a && !a.inCaptureSelection; ) a = a.parent;
  return !(a != null && a.inCaptureSelection || (i = r.parent) != null && i.skipBoundary && (!r.isFirstSibling && r.isLastSibling || r.type === "first") || e.mathfield.hasEditablePrompts && !r.parentPrompt);
}
function qg(e, t, i) {
  let r = 1 / 0, a = 0;
  for (; a < t.length; a++) {
    let n = t[a], o = e.getHTMLElement(n);
    if (!o) continue;
    let l = dh(o).right, s = Math.abs(i - l);
    if (s <= r) r = s;
    else break;
  }
  return t[a - 1];
}
function lo(e, t, i, r, a) {
  let n = e.mathfield.hasEditablePrompts, o = n ? i.filter((u) => u.type === "prompt" && !u.captureSelection) : i, l = dh(e.mathfield.getHTMLElement(t)).right, s = e.offsetOf(qg(e.mathfield, o, l)) - (n ? 1 : 0);
  if (r) {
    let [u, c] = e.selection.ranges[0], d;
    s < (a === "up" ? u : c) ? d = { ranges: [[s, c]], direction: "backward" } : d = { ranges: [[u, s]], direction: "forward" }, e.setSelection(d);
  } else e.setPositionHandlingPlaceholder(s);
  e.announce(`move ${a}`);
}
function Vg(e, t) {
  var i, r;
  let a = (i = t == null ? void 0 : t.extend) != null ? i : !1;
  a || e.collapseSelection("backward");
  let n = () => {
    var s, u;
    let c = !0;
    return e.silenceNotifications || (c = (u = (s = e.mathfield.host) == null ? void 0 : s.dispatchEvent(new CustomEvent("move-out", { detail: { direction: "upward" }, cancelable: !0, bubbles: !0, composed: !0 }))) != null ? u : !0), e.announce(c ? "line" : "plonk"), c;
  }, o = e.at(e.position), l = o;
  for (; l && l.parentBranch !== "below" && !(Array.isArray(l.parentBranch) && l.parent instanceof q); ) l = l.parent;
  if (Array.isArray(l == null ? void 0 : l.parentBranch) && l.parent instanceof q) {
    let s = l.parent;
    if (l.parentBranch[0] < 1) return n();
    let u = l.parentBranch[0] - 1, c = s.getCell(u, l.parentBranch[1]);
    if (!c.some((d) => d.type === "prompt" && !d.captureSelection) && e.mathfield.hasEditablePrompts) return n();
    lo(e, o, c, a, "up");
  } else if (l) {
    let s = (r = l.parent.branch("above")) != null ? r : l.parent.createBranch("above");
    if (!s.some((u) => u.type === "prompt" && u.placeholderId) && e.mathfield.hasEditablePrompts) return n();
    lo(e, o, s, a, "up");
  } else return n();
  return e.mathfield.stopCoalescingUndo(), !0;
}
function jg(e, t) {
  var i, r;
  let a = (i = t == null ? void 0 : t.extend) != null ? i : !1;
  a || e.collapseSelection("forward");
  let n = () => {
    var s, u;
    let c = !0;
    return e.silenceNotifications || (c = (u = (s = e.mathfield.host) == null ? void 0 : s.dispatchEvent(new CustomEvent("move-out", { detail: { direction: "downward" }, cancelable: !0, bubbles: !0, composed: !0 }))) != null ? u : !0), e.announce(c ? "line" : "plonk"), c;
  }, o = e.at(e.position), l = o;
  for (; l && l.parentBranch !== "above" && !(Dt(l.parentBranch) && l.parent instanceof q); ) l = l.parent;
  if (Dt(l == null ? void 0 : l.parentBranch) && l.parent instanceof q) {
    let s = l.parent;
    if (l.parentBranch[0] + 1 > s.rows.length - 1) return n();
    let u = l.parentBranch[0] + 1, c = s.getCell(u, l.parentBranch[1]);
    if (!c.some((d) => d.type === "prompt" && !d.captureSelection) && e.mathfield.hasEditablePrompts) return n();
    lo(e, o, c, a, "down");
  } else if (l) {
    let s = (r = l.parent.branch("below")) != null ? r : l.parent.createBranch("below");
    if (!s.some((u) => u.type === "prompt") && e.mathfield.hasEditablePrompts) return n();
    lo(e, o, s, a, "down");
  } else return n();
  return !0;
}
function Cp(e) {
  let t = e.position, i = e.at(t).parent;
  return i != null && i.parent ? (e.position = e.offsetOf(i), e.mathfield.stopCoalescingUndo(), e.announce("move", t), !0) : (e.announce("plonk"), !1);
}
function Hg(e) {
  let t = 0, i = e.at(e.position), r = !1;
  for (; i; ) i.hasEmptyBranch("superscript") ? i.hasEmptyBranch("subscript") || (r = !1) : (t += 1, r = !0), i = i.parent;
  return r ? t : 0;
}
function Wg(e) {
  let t = 0, i = e.at(e.position), r = !1;
  for (; i; ) i.hasEmptyBranch("subscript") ? i.hasEmptyBranch("superscript") || (r = !1) : (t += 1, r = !0), i = i.parent;
  return r ? t : 0;
}
function s0(e) {
  if (e.collapseSelection(), Hg(e) >= e.mathfield.options.scriptDepth[1]) return e.announce("plonk"), !1;
  let t = e.at(e.position);
  if (t.subsupPlacement === void 0) {
    let i = t.rightSibling;
    (i == null ? void 0 : i.type) !== "subsup" && (i = new _o({ style: t.style }), t.parent.addChildAfter(i, t)), t = i;
  }
  return t.createBranch("superscript"), e.setSelection(e.getSiblingsRange(e.offsetOf(t.superscript[0]))), !0;
}
function u0(e) {
  if (e.collapseSelection(), Wg(e) >= e.mathfield.options.scriptDepth[0]) return e.announce("plonk"), !1;
  let t = e.at(e.position);
  if (t.subsupPlacement === void 0) {
    let i = t.rightSibling;
    (i == null ? void 0 : i.type) !== "subsup" && (i = new _o({ style: t.style }), t.parent.addChildAfter(i, t)), t = i;
  }
  return t.createBranch("subscript"), e.setSelection(e.getSiblingsRange(e.offsetOf(t.subscript[0]))), !0;
}
function Ug() {
  function e(s) {
    let u = [], c = [];
    return [...s.querySelectorAll(`input, select, textarea, a[href], button,
        [tabindex], audio[controls], video[controls],
        [contenteditable]:not([contenteditable="false"]), details>summary`)].filter(t).forEach((d, h) => {
      let p = r(d);
      p === 0 ? u.push(d) : c.push({ documentOrder: h, tabIndex: p, node: d });
    }), c.sort((d, h) => d.tabIndex === h.tabIndex ? d.documentOrder - h.documentOrder : d.tabIndex - h.tabIndex).map((d) => d.node).concat(u);
  }
  function t(s) {
    return !(!i(s) || a(s) || r(s) < 0);
  }
  function i(s) {
    return !(s.disabled || s.type === "hidden" && s.tagName.toUpperCase() === "INPUT" || l(s));
  }
  function r(s) {
    var u;
    let c = Number.parseInt((u = s.getAttribute("tabindex")) != null ? u : "NaN", 10);
    return Number.isNaN(c) ? s.contentEditable === "true" || (s.nodeName === "AUDIO" || s.nodeName === "VIDEO") && s.getAttribute("tabindex") === null ? 0 : s.tabIndex : c;
  }
  function a(s) {
    return s.tagName.toUpperCase() === "INPUT" && s.type === "radio" && !o(s);
  }
  function n(s, u) {
    for (let c of s) if (c.checked && c.form === u) return c;
    return null;
  }
  function o(s) {
    var u;
    if (!s.name) return !0;
    let c = ((u = s.form) != null ? u : s.ownerDocument).querySelectorAll('input[type="radio"][name="' + s.name + '"]'), d = n(c, s.form);
    return !d || d === s;
  }
  function l(s) {
    if (!Je() || s === document.activeElement || s.contains(document.activeElement)) return !1;
    if (getComputedStyle(s).visibility === "hidden") return !0;
    let u = s.getBoundingClientRect();
    if (u.width === 0 || u.height === 0) return !0;
    for (; s; ) {
      if (getComputedStyle(s).display === "none") return !0;
      s = s.parentElement;
    }
    return !1;
  }
  return Je() ? e(document.body) : [];
}
function Ee(e, t, i = "forward") {
  let r = e.position;
  if (xe(t)) {
    let a = e.offsetOf(t[0]), n = e.offsetOf(t[t.length - 1]);
    return i === "forward" ? e.setSelection(a, n) : e.setSelection(n, a), e.announce("move", r), e.mathfield.stopCoalescingUndo(), !0;
  }
  return i === "forward" ? Ee(e, [t.leftSibling, t]) : Ee(e, [t, t.leftSibling]);
}
function et(e, t) {
  let i = e.position;
  if (typeof t == "number" && (t = e.at(t)), t.type === "prompt") e.setSelection(e.offsetOf(t.firstChild), e.offsetOf(t.lastChild));
  else {
    let r = e.offsetOf(t);
    t.type === "placeholder" ? e.setSelection(r - 1, r) : e.position = r;
  }
  return e.announce("move", i), e.mathfield.stopCoalescingUndo(), !0;
}
function dr(e, t) {
  var i, r;
  let a = t === "forward" ? 1 : -1;
  e.at(e.anchor).type === "placeholder" && mt(e, t);
  let n, o = e.at(e.anchor).parentPrompt;
  o ? t === "forward" ? n = e.offsetOf(o) + 1 : n = e.offsetOf(o.leftSibling) : n = Math.max(e.position + a, 0);
  let l = ns(e, n, t);
  if (!l || t === "forward" && e.offsetOf(l) < n || t === "backward" && e.offsetOf(l) > n) {
    if (!((r = (i = e.mathfield.host) == null ? void 0 : i.dispatchEvent(new CustomEvent("move-out", { detail: { direction: t }, cancelable: !0, bubbles: !0, composed: !0 }))) == null || r)) return e.announce("plonk"), !1;
    let s = Ug();
    if (!document.activeElement || s.length <= 1) return e.announce("plonk"), !1;
    let u = s.indexOf(document.activeElement) + a;
    return u < 0 && (u = s.length - 1), u >= s.length && (u = 0), s[u].focus(), e.mathfield.stopCoalescingUndo(), !0;
  }
  return et(e, l), !0;
}
function ns(e, t = 0, i = "forward") {
  return e.findAtom((r) => r.type === "placeholder" || r.type === "prompt" || !e.mathfield.readOnly && r.treeDepth > 2 && r.isFirstSibling && r.isLastSibling, t, i);
}
Se({ moveToOpposite: (e) => {
  let t = { superscript: "subscript", subscript: "superscript", above: "below", below: "above" }, i = e.at(e.position), { parent: r } = i;
  if (!r) return e.announce("plonk"), !1;
  let a = i.parentBranch, n;
  if (typeof a == "string" && (n = t[a]), !n) {
    let l = i.subsupPlacement ? u0(e) : s0(e);
    return e.mathfield.stopCoalescingUndo(), l;
  }
  r.branch(n) || r.createBranch(n);
  let o = e.setSelection(e.getBranchRange(e.offsetOf(r), n));
  return e.mathfield.stopCoalescingUndo(), o;
}, moveBeforeParent: (e) => {
  let { parent: t } = e.at(e.position);
  return t ? (e.position = e.offsetOf(t), e.mathfield.stopCoalescingUndo(), !0) : (e.announce("plonk"), !1);
}, moveAfterParent: (e) => Cp(e), moveToNextChar: (e) => mt(e, "forward"), moveToPreviousChar: (e) => mt(e, "backward"), moveUp: (e) => mt(e, "upward"), moveDown: (e) => mt(e, "downward"), moveToNextWord: (e) => ei(e, "forward"), moveToPreviousWord: (e) => ei(e, "backward"), moveToGroupStart: (e) => {
  let t = e.offsetOf(e.at(e.position).firstSibling);
  return t === e.position ? (e.announce("plonk"), !1) : (e.position = t, e.mathfield.stopCoalescingUndo(), !0);
}, moveToGroupEnd: (e) => {
  let t = e.offsetOf(e.at(e.position).lastSibling);
  return t === e.position ? (e.announce("plonk"), !1) : (e.position = t, e.mathfield.stopCoalescingUndo(), !0);
}, moveToNextGroup: (e) => {
  var t, i, r, a;
  if (e.position === e.lastOffset && e.anchor === e.lastOffset) return dr(e, "forward");
  let n = e.at(e.position);
  if (n.mode === "text") {
    if (e.selectionIsCollapsed) {
      let d = n;
      for (; (d == null ? void 0 : d.mode) === "text"; ) d = d.leftSibling;
      let h = n;
      for (; ((t = h.rightSibling) == null ? void 0 : t.mode) === "text"; ) h = h.rightSibling;
      if (d && h) return Ee(e, [d, h]);
    }
    if (n.rightSibling.mode === "text") {
      let d = n;
      for (; (d == null ? void 0 : d.mode) === "text"; ) d = d.rightSibling;
      return d ? (et(e, (i = d.leftSibling) != null ? i : d), e.mathfield.switchMode("math"), !0) : et(e, e.lastOffset);
    }
  }
  let o = e.at(e.anchor).parentPrompt, l = o ? e.offsetOf(o) + 1 : Math.max(e.position + 1, 0), s = ns(e, l, "forward");
  if (s && e.offsetOf(s) < l) return dr(e, "forward");
  if (s) return et(e, s);
  let u = c0(e, n, (d) => d.type === "leftright" || d.type === "text", "forward");
  if (u) {
    if (u.mode === "text") {
      let d = u;
      for (; (d == null ? void 0 : d.mode) === "text"; ) d = d.rightSibling;
      return Ee(e, [(r = u.leftSibling) != null ? r : u, (a = d.leftSibling) != null ? a : d]);
    }
    return Ee(e, u);
  }
  let c = n.parent;
  if (c) {
    if (c.type === "leftright" || c.type === "surd") return Ee(e, c);
    if (n.parentBranch === "subscript" && c.superscript) return Ee(e, c.superscript);
    if (n.parentBranch === "above" && c.below) return Ee(e, c.below);
    if (n.parentBranch === "superscript" || n.parentBranch === "subscript") return et(e, c);
    if (n.parentBranch === "above" || n.parentBranch === "below") return Ee(e, c);
  }
  return et(e, e.lastOffset);
}, moveToPreviousGroup: (e) => {
  var t;
  if (e.position === 0 && e.anchor === 0) return dr(e, "backward");
  let i = e.at(e.position), r = i.mode;
  if (r === "text") {
    if (e.selectionIsCollapsed) {
      let l = i;
      for (; (l == null ? void 0 : l.mode) === "text"; ) l = l.leftSibling;
      let s = i;
      for (; ((t = s.rightSibling) == null ? void 0 : t.mode) === "text"; ) s = s.rightSibling;
      if (l && s) return Ee(e, [l, s]);
    }
    for (; (i == null ? void 0 : i.mode) === "text"; ) i = i.leftSibling;
    return i ? et(e, i) : et(e, 0);
  }
  let a = e.at(e.anchor).parentPrompt, n = a ? e.offsetOf(a.leftSibling) : Math.max(e.position - 1, 0), o = ns(e, n, "backward");
  if (o && e.offsetOf(o) > n) return dr(e, "backward");
  if (o) return et(e, o);
  if (r === "math") {
    let l = c0(e, i, (u) => u.type === "leftright" || u.type === "text", "backward");
    if (l) {
      if (l.mode === "text") {
        let u = l;
        for (; (u == null ? void 0 : u.mode) === "text"; ) u = u.leftSibling;
        return Ee(e, [l, u]);
      }
      return Ee(e, l);
    }
    let s = i.parent;
    if (s) {
      if (s.type === "leftright" || s.type === "surd") return Ee(e, s);
      if (i.parentBranch === "superscript" && s.subscript) return Ee(e, s.subscript);
      if (i.parentBranch === "below" && s.above) return Ee(e, s.above);
      if (i.parentBranch === "superscript" || i.parentBranch === "subscript") return et(e, s);
      if (i.parentBranch === "above" || i.parentBranch === "below") return Ee(e, s);
    }
    return et(e, 0);
  }
  return !1;
}, moveToMathfieldStart: (e) => e.selectionIsCollapsed && e.position === 0 ? (e.announce("plonk"), !1) : (e.position = 0, e.mathfield.stopCoalescingUndo(), !0), moveToMathfieldEnd: (e) => e.selectionIsCollapsed && e.position === e.lastOffset ? (e.announce("plonk"), !1) : (e.position = e.lastOffset, e.mathfield.stopCoalescingUndo(), !0), moveToSuperscript: s0, moveToSubscript: u0 }, { target: "model", changeSelection: !0 });
Se({ moveToNextPlaceholder: (e) => dr(e, "forward"), moveToPreviousPlaceholder: (e) => dr(e, "backward") }, { target: "model", changeSelection: !0, audioFeedback: "return" });
function c0(e, t, i, r) {
  if (r === "forward") {
    let n = t.rightSibling;
    for (; n && !i(n); ) n = n.rightSibling;
    return n;
  }
  let a = t.leftSibling;
  for (; a && !i(a); ) a = a.leftSibling;
  return a;
}
function Sn(e, t, i) {
  typeof t == "function" && (i = t, t = 1 / 0), t === void 0 && (t = 1 / 0);
  let r = e.position, a = !1, n = "";
  for (; !a; ) {
    let o = e.at(r);
    a = t === 0 || o === void 0 || o.type === "first" || o.mode !== "math" || !(o.type && /mord|mpunct|operator/.test(o.type) || o.type === "mop" && /[a-zA-Z ]+/.test(o.value)) || !o.hasEmptyBranch("superscript") || !o.hasEmptyBranch("subscript") || typeof i == "function" && !i(o), a || (o.mode = "text", o.command = o.value, o.verbatimLatex = void 0, n += o.value), r -= 1, t -= 1;
  }
  e.contentDidChange({ data: n, inputType: "insertText" });
}
function Wr(e, t, i) {
  typeof t == "function" && (i = t, t = 1 / 0), t === void 0 && (t = 1 / 0);
  let r = e.position, a = !1, n = [];
  for (; !a; ) {
    let o = e.at(r);
    a = t === 0 || !o || o.type === "first" || o.isFirstSibling || o.mode !== "text" || o.value === " " || typeof i == "function" && !i(o), a || (n.push(M.serialize([o], { defaultMode: "math" })), o.mode = "math"), r -= 1, t -= 1;
  }
  Ns(e), e.contentDidChange({ data: N(n), inputType: "insertText" });
}
function Ns(e) {
  var t;
  let i = e.position - 1;
  for (; i >= 0 && ((t = e.at(i)) == null ? void 0 : t.mode) === "math"; ) i -= 1;
  if (!(i < 0) && e.at(i).mode === "text" && e.at(i).value === " " && e.at(i - 1).mode === "math") {
    e.at(i - 1).parent.removeChild(e.at(i - 1));
    let r = e.silenceNotifications;
    e.silenceNotifications = !0, e.position -= 1, e.silenceNotifications = r, e.contentDidChange({ inputType: "deleteContent" });
  }
}
function Xg(e) {
  let t = "", i = e.position, r = !1;
  for (; !r; ) {
    let a = e.at(i);
    r = !(a && (a.mode === "text" || a.mode === "math" && a.type && /mord|mpunct/.test(a.type))), r || (t = a.value + t), i -= 1;
  }
  return t;
}
function Jg(e, t, i) {
  let { model: r } = e;
  if (r.mode === "latex" || !r.at(r.position).isLastSibling || !i || !ha(i)) return !1;
  let a = nr(i);
  if (!r.selectionIsCollapsed) return !!(e.model.mode === "text" && /[/_^]/.test(a));
  let n = Xg(r) + a;
  if (e.model.mode === "text") {
    if (t === "Esc" || /[/\\]/.test(a)) return !0;
    if (/[\^_]/.test(a)) return /(^|\s)[a-zA-Z][^_]$/.test(n) && Wr(r, 1), !0;
    let o = { ")": "(", "}": "{", "]": "[" }[a], { parent: l } = r.at(r.position);
    if (o && l instanceof se && l.leftDelim === o) return !0;
    if (/(^|[^a-zA-Z])(a|I) $/.test(n)) return !1;
    if (/[$€£₤₺¥¤฿¢₡₧₨₹₩₱]/u.test(a)) return !0;
    if (/(^|[^a-zA-Z'’])[a-zA-Z] $/.test(n)) return Wr(r, 1), !1;
    if (/\D\.[^\d\s]$/.test(n)) {
      Wr(r, 1);
      let s = r.at(r.position);
      return s.value = "⋅", s.style.variant = "normal", s.command = "\\cdot", s.verbatimLatex = void 0, r.contentDidChange({ data: "\\cdot", inputType: "insertText" }), !0;
    }
    if (/(^|\s)[a-zA-Z][^a-zA-Z]$/.test(n) || /\.\d$/.test(n) || /\([\d+\-.]$/.test(n)) return Wr(r, 1), !0;
    if (/\([a-z][,;]$/.test(n)) return Wr(r, 2), !0;
    if (/[\d+\-=><*|]$/.test(a)) return Ns(r), !0;
  } else {
    if (t === "[Space]") return Sn(r, void 0, (o) => /[a-z][:,;.]$/.test(o.value)), !0;
    if (/[a-zA-Z]{3,}$/.test(n) && !/(dxd|abc|xyz|uvw)$/.test(n)) return Sn(r, void 0, (o) => /[a-zA-Z]/.test(o.value)), !0;
    if (/(^|\W)(if)$/i.test(n)) return Sn(r, 1), !0;
    if (/(\u0393|\u0394|\u0398|\u039B|\u039E|\u03A0|\u03A3|\u03A5|\u03A6|\u03A8|\u03A9|[\u03B1-\u03C9]|\u03D1|\u03D5|\u03D6|\u03F1|\u03F5){3,}$/u.test(n) && !/(αβγ)$/.test(n)) return Sn(r, void 0, (o) => /(:|,|;|.|\u0393|\u0394|\u0398|\u039B|\u039E|\u03A0|\u03A3|\u03A5|\u03A6|\u03A8|\u03A9|[\u03B1-\u03C9]|\u03D1|\u03D5|\u03D6|\u03F1|\u03F5)/u.test(o.value)), !0;
    if (a === "?" || a === "." && !/[\d-+]\.$/.test(n)) return !0;
  }
  return !1;
}
function Gg(e, t) {
  if (!e.isSelectionEditable || !e.keystrokeCaptionVisible) return;
  let i = Lp(), r = e.element.getBoundingClientRect();
  i.style.left = `${r.left}px`, i.style.top = `${r.top - 64}px`, i.innerHTML = globalThis.MathfieldElement.createHTML("<span>" + (Fs(t) || t) + "</span>" + i.innerHTML), i.style.visibility = "visible", setTimeout(() => {
    i.childNodes.length > 0 && i.childNodes[i.childNodes.length - 1].remove(), i.childNodes.length === 0 && (i.style.visibility = "hidden");
  }, 3e3);
}
function Zg(e) {
  if (e.keystrokeCaptionVisible = !e.keystrokeCaptionVisible, e.keystrokeCaptionVisible) {
    let t = Lp();
    t.innerHTML = "";
  } else {
    let t = Mo("mathlive-keystroke-caption-panel");
    t.style.visibility = "hidden";
  }
  return !1;
}
function Lp() {
  return document.getElementById("mathlive-keystroke-caption-panel") || (Et("keystroke-caption"), Et("core"), Mo("mathlive-keystroke-caption-panel"));
}
function Yg() {
  document.getElementById("mathlive-keystroke-caption-panel") && (wa("mathlive-keystroke-caption-panel"), ri("core"), ri("keystroke-caption"));
}
function Dp(e, t) {
  var i, r, a, n;
  let { model: o } = e, l = np(t);
  if (t.isTrusted) {
    mm(t);
    let v = oa();
    e.keyboardLayout !== v.id && (e.keyboardLayout = v.id, e._keybindings = void 0);
  }
  if (clearTimeout(e.inlineShortcutBufferFlushTimer), e.inlineShortcutBufferFlushTimer = 0, Gg(e, l), t.isTrusted && t.defaultPrevented) return e.flushInlineShortcutBuffer(), !1;
  let s, u = 0, c = "", d = 0, h = e.inlineShortcutBuffer, p = !1;
  if (e.isSelectionEditable && o.selectionIsPlaceholder && ha(t) && (e.flushInlineShortcutBuffer(), o.deleteAtoms(we(o.selection)), e.snapshot("delete"), p = !0), e.isSelectionEditable) {
    if (o.mode === "math" && (!o.selectionIsPlaceholder || p)) if (l === "[Backspace]") e.undoManager.lastOp === "insert-shortcut" ? c = "undo" : h.pop();
    else if (!ha(t)) e.flushInlineShortcutBuffer();
    else {
      let v = nr(t), g = [...(r = (i = h[h.length - 1]) == null ? void 0 : i.keystrokes) != null ? r : [], v];
      h.push({ state: o.getState(), keystrokes: g, leftSiblings: t4(e) }), u = 0;
      let w = "";
      for (; !s && u < g.length; ) d = h.length - (g.length - u), w = g.slice(u).join(""), s = Ls(h[d].leftSiblings, w, e.options.inlineShortcuts), !s && /^[a-zA-Z][a-zA-Z0-9]+?([_\^][a-zA-Z0-9\*\+\-]+?)?$/.test(w) && (s = e.options.onInlineShortcut(e, w)), u += 1;
      e.flushInlineShortcutBuffer({ defer: !0 });
    }
    e.options.smartMode && (s ? e.switchMode("math") : Jg(e, l, t) && (e.switchMode({ math: "text", text: "math" }[o.mode]), c = ""));
  }
  if (!s) {
    if (c || (c = L1(e.keybindings, o.mode, t)), !c && (l === "[Enter]" || l === "[Return]")) {
      let v = !0;
      return o.contentWillChange({ inputType: "insertLineBreak" }) && (e.host && (v = e.host.dispatchEvent(new Event("change", { bubbles: !0, composed: !0 }))), !v && t.preventDefault ? (t.preventDefault(), t.stopPropagation()) : ((a = o.parentEnvironment) != null && a.isMultiline && e.executeCommand("addRowAfter"), o.contentDidChange({ inputType: "insertLineBreak" }))), v;
    }
    if (l === "[Space]" && o.mode === "latex" && ni(e, "accept-all")) return e.dirty = !0, e.scrollIntoView(), t.preventDefault && (t.preventDefault(), t.stopPropagation()), !1;
    if ((!c || l === "[Space]") && o.mode === "math") {
      if (l === "[Space]") {
        if (e.styleBias = "none", e.flushInlineShortcutBuffer(), e.options.mathModeSpace) return Y.insert(o, e.options.mathModeSpace, { format: "latex", mode: "math" }), e.snapshot("insert-space"), c = "", e.dirty = !0, e.scrollIntoView(), t.preventDefault && (t.preventDefault(), t.stopPropagation()), !1;
        let v = o.at(o.position + 1), g = o.at(o.position - 1);
        if ((v == null ? void 0 : v.mode) === "text" || (g == null ? void 0 : g.mode) === "text") return Y.insert(o, " ", { mode: "text" }), e.snapshot("insert-space"), e.dirty = !0, e.scrollIntoView(), !1;
      }
      (n = o.at(o.position)) != null && n.isDigit() && globalThis.MathfieldElement.decimalSeparator === "," && nr(t) === "," && (c = "insertDecimalSeparator");
    }
  }
  if (!s && !c) {
    if (o.mathfield.smartFence) {
      if (Ep(o, nr(t), Fi(e))) return e.dirty = !0, e.scrollIntoView(), t.preventDefault && t.preventDefault(), !1;
    } else {
      let { parent: v } = o.at(o.position);
      if (v instanceof se && v.rightDelim === "?" && o.at(o.position).isLastSibling && /^[)}\]|]$/.test(l)) return e.snapshot(), v.isDirty = !0, v.rightDelim = l, o.position += 1, o.selectionDidChange(), o.contentDidChange({ data: nr(t), inputType: "insertText" }), e.snapshot("insert-fence"), e.dirty = !0, e.scrollIntoView(), t.preventDefault && t.preventDefault(), !1;
      if (!o.selectionIsCollapsed) {
        let g = nr(t);
        if (g === "(" || g === "{" || g === "[") {
          let w = { "(": "(", "{": "\\lbrace", "[": "\\lbrack" }[g], A = { "(": ")", "{": "\\rbrace", "[": "\\rbrack" }[g], [L, k] = we(o.selection);
          return e.snapshot(), o.position = k, Y.insert(o, A, { format: "latex" }), o.position = L, Y.insert(o, w, { format: "latex" }), o.setSelection(L + 1, k + 1), o.contentDidChange({ data: g, inputType: "insertText" }), e.snapshot("insert-fence"), e.dirty = !0, e.scrollIntoView(), t.preventDefault && t.preventDefault(), !1;
        }
      }
    }
    return !0;
  }
  let m = o.at(Math.max(o.position, o.anchor)), { parent: b } = m;
  if (c === "moveAfterParent" && b instanceof se && m.isLastSibling && e.options.smartFence && b.rightDelim === "?" && (e.snapshot(), b.rightDelim = b.matchingRightDelim(), b.isDirty = !0, o.contentDidChange({ inputType: "insertText" }), e.snapshot("insert-fence")), e.keyboardDelegate.cancelComposition(), c) e.executeCommand(c);
  else if (s) {
    let v = Fi(e);
    o.setState(h[d].state);
    let g = h[h.length - 1].keystrokes;
    g = g.slice(u - 1);
    for (let w of g) Y.insert(o, w, { silenceNotifications: !0, style: v });
    e.snapshot("insert-shortcut"), o.setState(h[d].state), o.deferNotifications({ content: !0, selection: !0, data: s, type: "insertText" }, () => (Y.insert(o, s, { format: "latex", style: v }), Ns(e.model), s.endsWith(" ") && (e.switchMode("text"), Y.insert(o, " ", { style: v, mode: "text" })), e.snapshot(), o.selectionIsCollapsed || e.flushInlineShortcutBuffer(), !0)), e.dirty = !0, o.announce("replacement");
  }
  return e.scrollIntoView(), t.preventDefault && t.preventDefault(), !1;
}
function Qg(e) {
  var t, i;
  let { position: r } = e, a = r, n = [];
  for (; a > 0; ) {
    let m = e.at(a), b = m.value;
    if (m.type === "mord" || m.type === "mbin" && (b === "+" || b === "-" || b === "−")) n.unshift(m), a--;
    else break;
  }
  if (n.length === 0) return null;
  let o = n.map((m) => m.value).join(""), l = ((i = (t = globalThis.MathfieldElement) == null ? void 0 : t.decimalSeparator) != null ? i : ".") === "." ? "\\." : ",", s = new RegExp(`^(\\d+(?:${l}\\d*)?)[eE]([+\\-−]?)(\\d+)$`), u = o.match(s);
  if (!u) return null;
  let c = u[1], d = u[2], h = u[3], p = d + h;
  return { startOffset: a, endOffset: r, significand: c, exponent: p };
}
function e4(e, t) {
  var i;
  let r = (i = globalThis.MathfieldElement) == null ? void 0 : i.scientificNotationTemplate;
  if (!r || r === "" || !r.includes("#1") || !r.includes("#2")) return null;
  let a = r.replace("#1", e);
  return a = a.replace("#2", t), a;
}
function d0(e) {
  let { model: t } = e;
  if (t.mode !== "math") return !1;
  let i = Qg(t);
  if (!i) return !1;
  let r = e4(i.significand, i.exponent);
  return r ? (t.deferNotifications({ content: !0, selection: !0, type: "insertText" }, () => {
    t.selection = { ranges: [[i.startOffset, i.endOffset]], direction: "forward" }, Y.insert(t, r, { insertionMode: "replaceSelection", selectionMode: "after" });
  }), e.snapshot("format-scientific-notation"), e.dirty = !0, e.scrollIntoView(), !0) : !1;
}
function os(e, t, i) {
  let { model: r } = e;
  if (!e.isSelectionEditable) {
    r.announce("plonk");
    return;
  }
  i != null || (i = {}), i.focus && e.focus(), i.feedback && (globalThis.MathfieldElement.keypressVibration && fs() && navigator.vibrate($s), globalThis.MathfieldElement.playSound("keypress")), typeof i.mode == "string" && (e.switchMode(i.mode), e.snapshot());
  let a = J0(t), n = window.mathVirtualKeyboard;
  if (n != null && n.isShifted && (a = typeof a == "string" ? a.toUpperCase() : a.map((o) => o.toUpperCase())), i.simulateKeystroke) {
    let o = !0;
    for (let l of a) Dp(e, new KeyboardEvent("keypress", { key: l })) && (o = !1);
    if (o) return;
  }
  if (r.mode === "latex") {
    if (r.deferNotifications({ content: !0, selection: !0, data: t, type: "insertText" }, () => {
      ko(e);
      for (let o of a) Y.insert(r, o, { insertionMode: "replaceSelection" });
      e.snapshot("insert-latex"), _a(e);
    }), t === "}") {
      let o = pa(r).map((s) => s.value).join(""), l = o.match(/^\\([a-zA-Z]+)/);
      if (l) {
        let s = "\\" + l[1], u = ve(s, "math");
        if ((u == null ? void 0 : u.definitionType) === "function") {
          let c = u.params.filter((d) => !d.isOptional).length;
          if (c > 0) {
            let d = 0, h = 0, p = !0;
            for (let m = 0; m < o.length; m++) {
              let b = o[m];
              if (p) {
                if (b === "\\" || /[a-zA-Z]/.test(b)) continue;
                p = !1;
              }
              b === "{" ? d++ : b === "}" && (d--, d === 0 && h++);
            }
            if (d === 0 && h === c && ni(e, "accept-all")) {
              e.dirty = !0, e.scrollIntoView();
              return;
            }
          }
        }
      }
    }
  } else if (r.mode === "text") {
    let o = f(f({}, r4(r)), e.defaultStyle);
    for (let l of a) Y.insert(r, l, { style: o, insertionMode: "replaceSelection" });
    e.snapshot("insert-text");
  } else if (r.mode === "math") for (let o of a) i4(e, o);
  e.dirty = !0, e.scrollIntoView();
}
function t4(e) {
  let t = e.model, i = [], r = t.at(Math.min(t.position, t.anchor));
  for (; r.type !== "first"; ) i.push(r), r = r.leftSibling;
  return i;
}
function i4(e, t) {
  let i = e.model;
  /\d/.test(t) || d0(e);
  let r = { "^": "moveToSuperscript", _: "moveToSubscript", " ": e.options.mathModeSpace ? ["insert", e.options.mathModeSpace] : "moveAfterParent" }[t];
  if (r === "moveAfterParent") {
    let s = i.at(Math.max(i.position, i.anchor)), { parent: u } = s;
    u instanceof se && s.isLastSibling && e.options.smartFence && u.rightDelim === "?" && (e.snapshot(), u.rightDelim = u.matchingRightDelim(), u.isDirty = !0, i.contentDidChange({ inputType: "insertText" }), e.snapshot("insert-fence"));
  }
  if (r) {
    e.executeCommand(r);
    return;
  }
  let a = f({}, Fi(e));
  !/[a-zA-Z0-9]/.test(t) && e.styleBias !== "none" && (a.variant = "normal", a.variantStyle = void 0);
  let n = i.at(i.position), o = i.selectionIsPlaceholder;
  if (/\d/.test(t) && e.options.smartSuperscript && n.parentBranch === "superscript" && n.parent.type !== "mop" && n.parent.type !== "operator" && n.parent.type !== "extensible-symbol" && n.hasNoSiblings) {
    if (!Y.insert(i, t, { style: a, insertionMode: "replaceSelection", selectionMode: o ? "after" : "placeholder" })) {
      e.undoManager.pop();
      return;
    }
    e.snapshot("insert-mord"), Cp(i);
    return;
  }
  let l = t;
  if (l === "{" ? l = "\\lbrace" : l === "}" ? l = "\\rbrace" : l === "&" ? l = "\\&" : l === "#" ? l = "\\#" : l === "$" ? l = "\\$" : l === "%" ? l = "\\%" : l === "~" ? l = "\\~" : l === "\\" && (l = "\\backslash"), !!Y.insert(i, l, { style: a, insertionMode: "replaceSelection", selectionMode: o ? "after" : "placeholder" }) && (e.snapshot(`insert-${i.at(i.position).type}`), /\d/.test(t))) {
    let s = e.options.inlineShortcutTimeout > 0 ? e.options.inlineShortcutTimeout : 1e3;
    clearTimeout(e.scientificNotationTimer), e.scientificNotationTimer = setTimeout(() => {
      d0(e);
    }, s);
  }
}
function r4(e) {
  var t, i, r, a;
  if (e.selectionIsCollapsed) return (i = (t = e.at(e.position)) == null ? void 0 : t.style) != null ? i : {};
  let n = we(e.selection)[0];
  return (a = (r = e.at(n + 1)) == null ? void 0 : r.style) != null ? a : {};
}
function Ep(e, t, i) {
  var r;
  if (!t || e.mode !== "math") return !1;
  let a = e.at(e.position), { parent: n } = a, o = { "(": "(", ")": ")", "{": "\\lbrace", "}": "\\rbrace", "[": "\\lbrack", "]": "\\rbrack", "|": "|" }[t];
  if (!o) return !1;
  let l = eo[o], s = vo[o];
  if (!e.selectionIsCollapsed) {
    e.mathfield.snapshot();
    let [u, c] = we(e.selection), d = e.extractAtoms([u, c]);
    d = d.filter((p) => p.type !== "first");
    let h = n.addChildrenAfter([new se("left...right", d, { leftDelim: o, rightDelim: s })], e.at(u));
    return e.setSelection(e.offsetOf(h.firstChild), e.offsetOf(h.lastChild)), e.mathfield.snapshot("insert-fence"), e.contentDidChange({ data: o, inputType: "insertText" }), !0;
  }
  if (o === "|") {
    let u = n instanceof se ? n.leftDelim + n.rightDelim : "";
    if (u === "\\lbrace\\rbrace" || u === "\\{\\}" || u === "\\lbrace?") return e.mathfield.snapshot(), Y.insert(e, "\\,\\middle\\vert\\,", { format: "latex", style: i }), e.mathfield.snapshot("insert-fence"), e.contentDidChange({ data: o, inputType: "insertText" }), !0;
  }
  if (s) {
    if (n instanceof se && n.firstChild === a && (n.leftDelim === "?" || n.leftDelim === ".")) return n.leftDelim = o, n.isDirty = !0, e.mathfield.snapshot(), e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
    if (!(n instanceof se)) {
      let h = a;
      for (; h && !(h.type === "mclose" && h.value === s); ) h = h.rightSibling;
      if (h) {
        e.mathfield.snapshot();
        let p = e.extractAtoms([e.offsetOf(a), e.offsetOf(h)]);
        p.pop(), p = p.filter((b) => b.type !== "first");
        let m = new se("left...right", p, { leftDelim: o, rightDelim: s });
        return n.addChildrenAfter([m], a), e.position = e.offsetOf(m.firstChild), e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
      }
    }
    let u = e.offsetOf(a.lastSibling), c;
    for (c = e.position; c <= u; c++) {
      let h = e.at(c);
      if (h instanceof se && (h.leftDelim === "?" || h.leftDelim === ".") && h0(o, h.rightDelim)) break;
    }
    let d = e.at(c);
    if (c <= u && d instanceof se) {
      d.leftDelim = o, e.mathfield.snapshot();
      let h = e.extractAtoms([e.position, c - 1]);
      return h = h.filter((p) => p.type !== "first"), d.addChildren(h, d.parentBranch), e.position += 1, e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
    }
    if (n instanceof se && (n.leftDelim === "?" || n.leftDelim === ".") && h0(o, n.rightDelim)) {
      n.isDirty = !0, n.leftDelim = o, e.mathfield.snapshot();
      let h = e.extractAtoms([e.offsetOf(a.firstSibling), e.position]);
      for (let p of h) n.parent.addChildBefore(p, n);
      return e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
    }
    if (!(n instanceof se && n.leftDelim === "|")) {
      if (o === "(") {
        let h = e.position - 1, p = !1;
        for (; h >= 0; ) {
          let m = e.at(h);
          if (m.type === "first") break;
          if (m.type === "mord" && m.value && /^[\d]$/.test(m.value)) {
            h -= 1;
            continue;
          }
          if (m.type === "group" && ((r = m.body) == null ? void 0 : r.length) === 2 && m.body[0].type === "first" && m.body[1].value === ",") {
            p = !0;
            break;
          }
          if (m.type === "mord" && (m.value === "," || m.value === ".")) {
            p = !0;
            break;
          }
          break;
        }
        if (p) return !1;
      }
      if (e.mathfield.snapshot(), Y.insert(e, `\\left${o}\\right?`, { format: "latex", style: i }), a.lastSibling.type !== "first") {
        let h = e.offsetOf(a.lastSibling), p = e.extractAtoms([e.position, h]);
        e.at(e.position).body = p, e.position -= 1;
      }
      return e.mathfield.snapshot("insert-fence"), !0;
    }
  }
  if (l) {
    if (o === ")") {
      let m = e.position - 1, b = !1;
      for (; m >= 0; ) {
        let v = e.at(m);
        if (v.type === "first") break;
        if (v.type === "mord" && v.value && /^[\d]$/.test(v.value)) {
          b = !0, m -= 1;
          continue;
        }
        break;
      }
      if (b && e.at(m).type === "mopen" && e.at(m).value === "(") return !1;
    }
    let u = a;
    for (; u; ) {
      if (u.type === "mopen" && u.value === l) {
        e.mathfield.snapshot();
        let m = u.leftSibling, b = e.extractAtoms([e.offsetOf(u.leftSibling), e.offsetOf(a)]);
        [, ...b] = b;
        let v = new se("left...right", b, { leftDelim: l, rightDelim: o });
        return n.addChildrenAfter([v], m), e.position = e.offsetOf(v), e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
      }
      u = u.leftSibling;
    }
    if (n instanceof se && a.isLastSibling && xl(n.leftDelim, o)) return e.mathfield.snapshot(), n.isDirty = !0, n.rightDelim = o, e.position += 1, e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
    let c = e.offsetOf(a.firstSibling), d;
    for (d = e.position; d >= c; d--) {
      let m = e.at(d);
      if (m instanceof se && (m.rightDelim === "?" || m.rightDelim === ".") && xl(m.leftDelim, o)) break;
    }
    let h = e.at(d);
    if (d >= c && h instanceof se) return e.mathfield.snapshot(), h.rightDelim = o, h.addChildren(e.extractAtoms([d, e.position]), h.parentBranch), e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
    if (n instanceof se && (n.rightDelim === "?" || n.rightDelim === ".") && xl(n.leftDelim, o)) return e.mathfield.snapshot(), n.isDirty = !0, n.rightDelim = o, n.parent.addChildren(e.extractAtoms([e.position, e.offsetOf(a.lastSibling)]), n.parentBranch), e.position = e.offsetOf(n), e.contentDidChange({ data: o, inputType: "insertText" }), e.mathfield.snapshot("insert-fence"), !0;
    let p = n.parent;
    return p instanceof se && (p.rightDelim === "?" || p.rightDelim === ".") && e.at(e.position).isLastSibling ? (e.position = e.offsetOf(p), Ep(e, o, i)) : !1;
  }
  return !1;
}
function xl(e, t) {
  return e ? ["(", "\\lparen", "{", "\\{", "\\lbrace", "[", "\\lbrack"].includes(e) ? [")", "\\rparen", "}", "\\}", "\\rbrace", "]", "\\rbrack"].includes(t) : vo[e] === t : !0;
}
function h0(e, t) {
  return t ? [")", "\\rparen", "}", "\\}", "\\rbrace", "]", "\\rbrack"].includes(t) ? ["(", "\\lparen", "{", "\\{", "\\lbrace", "[", "\\lbrack"].includes(e) : eo[t] === e : !0;
}
Se({ scrollIntoView: (e) => (e.scrollIntoView(), !0), scrollToStart: (e) => (e.field.scroll(0, 0), !0), scrollToEnd: (e) => {
  let t = e.field.getBoundingClientRect();
  return e.field.scroll(t.left - window.scrollX, 0), !0;
}, toggleKeystrokeCaption: Zg, toggleContextMenu: (e) => {
  let t = e.toggleContextMenu();
  return t || e.model.announce("plonk"), t;
}, plonk: (e) => (e.model.announce("plonk"), !0), switchMode: (e, t, i, r) => (e.switchMode(t, i, r), !0) });
Se({ undo: (e) => (e.undo(), !0), redo: (e) => (e.redo(), !0) }, { target: "mathfield", changeContent: !0 });
Se({ insert: (e, t, i) => e.insert(t, i), typedText: (e, t, i) => (os(e, t, i), !0), insertDecimalSeparator: (e) => {
  let t = e.model;
  return t.mode === "math" && globalThis.MathfieldElement.decimalSeparator === "," && t.at(Math.max(t.position, t.anchor)).isDigit() ? (e.insert("{,}", { format: "latex" }), e.snapshot("insert-mord"), !0) : (e.insert("."), !0);
}, commit: (e) => {
  var t, i;
  let r = e.model;
  return r.contentWillChange({ inputType: "insertLineBreak" }) && ((t = e.host) == null || t.dispatchEvent(new Event("change", { bubbles: !0, composed: !0 })), (i = r.parentEnvironment) != null && i.isMultiline && e.executeCommand("addRowAfter"), r.contentDidChange({ inputType: "insertLineBreak" })), !0;
}, insertPrompt: (e, t, i) => {
  let r = e.getPrompts(), a = "prompt-" + Date.now().toString(36).slice(-2) + Math.floor(Math.random() * 1e5).toString(36), n = 0;
  for (; r.includes(a) && n < 100; ) {
    if (n === 99) return console.error("could not find a unique ID after 100 tries"), !1;
    a = "prompt-" + Date.now().toString(36).slice(-2) + Math.floor(Math.random() * 1e5).toString(36), n++;
  }
  return e.insert(`\\placeholder[${t ?? a}]{}`, i), !0;
} }, { target: "mathfield", canUndo: !0, changeContent: !0, changeSelection: !0 });
Se({ copyToClipboard: (e) => (e.focus(), e.model.selectionIsCollapsed && e.select(), "queryCommandSupported" in document && document.queryCommandSupported("copy") && document.execCommand("copy") || e.element.querySelector(".ML__keyboard-sink").dispatchEvent(new ClipboardEvent("copy", { bubbles: !0, composed: !0 })), !1) }, { target: "mathfield" });
Se({ cutToClipboard: (e) => (e.focus(), "queryCommandSupported" in document && document.queryCommandSupported("cut") && document.execCommand("cut") || e.element.querySelector(".ML__keyboard-sink").dispatchEvent(new ClipboardEvent("cut", { bubbles: !0, composed: !0 })), !0), pasteFromClipboard: (e) => (e.focus(), "queryCommandSupported" in document && document.queryCommandSupported("paste") ? (document.execCommand("paste"), !0) : (navigator.clipboard.readText().then((t) => {
  t && e.model.contentWillChange({ inputType: "insertFromPaste", data: t }) ? (e.stopCoalescingUndo(), e.stopRecording(), e.insert(t, { mode: e.model.mode }) && (_a(e), e.startRecording(), e.snapshot("paste"), e.model.contentDidChange({ inputType: "insertFromPaste" }), ue(e))) : e.model.announce("plonk"), e.startRecording();
}).catch(() => {
  e.model.announce("plonk"), e.startRecording();
}), !0)) }, { target: "mathfield", canUndo: !0, changeContent: !0, changeSelection: !0 });
function ls(e) {
  let [t, i] = we(e.selection);
  if (t = p0(e, t, "backward"), i = p0(e, i, "forward"), t === i) {
    let r = e.at(t);
    if (r.type === "leftright") return e.setSelection(e.offsetOf(r.firstChild) - 1, i);
    if (r.type === "first" && (r.parent.type === "leftright" || r.parent.type === "surd")) return e.setSelection(t - 1, e.offsetOf(r.parent.lastChild) + 1);
    e.setSelection(t - 1, i);
  } else e.setSelection(t, i);
  return !0;
}
function p0(e, t, i) {
  var r;
  let a = e.at(t);
  if (!a) return t;
  let n = i === "forward" ? 1 : -1;
  if (a.mode === "text") {
    for (; a && !(a.mode !== "text" || !sa.test(a.value)); ) t += n, a = e.at(t);
    return i === "backward" ? t - 1 : t;
  }
  if (a.mode === "latex") {
    if (/[a-zA-Z\\*]/.test(a.value)) if (i === "backward") for (; (a == null ? void 0 : a.mode) === "latex" && a.value !== "\\" && /[a-zA-Z]/.test(a.value); ) t += n, a = e.at(t);
    else for (; (a == null ? void 0 : a.mode) === "latex" && /[a-zA-Z\\*]/.test(a.value); ) t += n, a = e.at(t);
    else if (a.value === "{") {
      if (i === "forward") {
        for (; (a == null ? void 0 : a.mode) === "latex" && a.value !== "}"; ) t += n, a = e.at(t);
        return t;
      }
      return t - 1;
    } else if (a.value === "}") {
      if (i === "backward") {
        for (; (a == null ? void 0 : a.mode) === "latex" && a.value !== "{"; ) t += n, a = e.at(t);
        return t - 1;
      }
      return t;
    }
    return t - 1;
  }
  if (a.mode === "math") {
    if (a.isDigit()) {
      for (; (r = e.at(t + n)) != null && r.isDigit(); ) t += n;
      return i === "backward" ? t - 1 : t;
    }
    if (a.style.variant || a.style.variantStyle) {
      let o = a.style.variant, l = a.style.variantStyle;
      for (; ; ) {
        let s = e.at(t + n);
        if (!s || s.style.variant !== o || s.style.variantStyle !== l) break;
        t += n;
      }
      return i === "backward" ? t - 1 : t;
    }
    return t;
  }
  return t;
}
Se({ selectGroup: (e) => {
  let t = ls(e);
  return t || e.announce("plonk"), t;
}, selectAll: (e) => e.setSelection(0, e.lastOffset), extendSelectionForward: (e) => mt(e, "forward", { extend: !0 }), extendSelectionBackward: (e) => mt(e, "backward", { extend: !0 }), extendToNextWord: (e) => ei(e, "forward", { extend: !0 }), extendToPreviousWord: (e) => ei(e, "backward", { extend: !0 }), extendSelectionUpward: (e) => mt(e, "upward", { extend: !0 }), extendSelectionDownward: (e) => mt(e, "downward", { extend: !0 }), extendToNextBoundary: (e) => ei(e, "forward", { extend: !0 }), extendToPreviousBoundary: (e) => ei(e, "backward", { extend: !0 }), extendToGroupStart: (e) => {
  let t = e.setSelection(e.anchor, e.offsetOf(e.at(e.position).firstSibling));
  return t || e.announce("plonk"), t;
}, extendToGroupEnd: (e) => {
  let t = e.setSelection(e.anchor, e.offsetOf(e.at(e.position).lastSibling));
  return t || e.announce("plonk"), t;
}, extendToMathFieldStart: (e) => {
  let t = e.setSelection(e.anchor, 0);
  return t || e.announce("plonk"), t;
}, extendToMathFieldEnd: (e) => {
  let t = e.setSelection(e.anchor, e.lastOffset);
  return t || e.announce("plonk"), t;
} }, { target: "model", changeSelection: !0 });
var vi = null, Ur = 0, so = class Xe {
  static start(t, i, r, a) {
    var n;
    Xe.element = t, (n = Xe.controller) == null || n.abort(), Xe.controller = new AbortController();
    let o = { signal: Xe.controller.signal };
    "PointerEvent" in window ? (t.addEventListener("pointermove", r, o), t.addEventListener("pointerup", a, o), t.addEventListener("pointercancel", a, o), ss(i) && (Xe.pointerId = i.pointerId, t.setPointerCapture(i.pointerId))) : (window.addEventListener("mousemove", r, o), window.addEventListener("blur", a, o), window.addEventListener("mouseup", a, o));
  }
  static stop() {
    var t;
    (t = Xe.controller) == null || t.abort(), Xe.controller = void 0, typeof Xe.pointerId == "number" && (Xe.element.releasePointerCapture(Xe.pointerId), Xe.pointerId = void 0);
  }
};
function ss(e) {
  return e !== null && globalThis.PointerEvent !== void 0 && e instanceof PointerEvent;
}
function _l(e, t, i) {
  return e >= i.left && e <= i.right && t >= i.top && t <= i.bottom;
}
function m0(e, t, i) {
  return e < t ? t : e > i ? i : e;
}
function f0(e, t) {
  var i, r, a, n, o, l;
  if (t.buttons > 1) return;
  e.atomBoundsCache ? e.atomBoundsCache.clear() : e.atomBoundsCache = /* @__PURE__ */ new Map();
  let s = e, u, c = !1, d = !1, h = "none", p = !1, m = !1, b = t.clientX, v = t.clientY, g = Date.now(), w = s.field, A = setInterval(() => {
    p ? w.scroll({ top: 0, left: w.scrollLeft - 16 }) : m && w.scroll({ top: 0, left: w.scrollLeft + 16 });
  }, 32);
  function L() {
    so.stop(), c = !1, clearInterval(A), e.element.classList.remove("tracking"), t && t.preventDefault();
  }
  function k(K) {
    if (!s.hasFocus()) {
      L();
      return;
    }
    let R = K.clientX, H = K.clientY, V = ss(K) && K.pointerType === "touch" ? 20 : 5;
    if (Date.now() < g + 500 && Math.abs(b - R) < V && Math.abs(v - H) < V) {
      K.preventDefault(), K.stopPropagation();
      return;
    }
    let ee = w.getBoundingClientRect();
    m = R > ee.right, p = R < ee.left;
    let le = u;
    ss(K) && (K.isPrimary || (le = Hn(s, K.clientX, K.clientY, { bias: 0 })));
    let me = Hn(s, R, H, { bias: R <= b ? R === b ? 0 : -1 : 1 });
    le >= 0 && me >= 0 && (s.model.extendSelectionTo(le, me), ue(e)), d && ls(s.model);
  }
  vi && Math.abs(vi.x - b) < 5 && Math.abs(vi.y - v) < 5 && Date.now() < vi.time + 500 ? (Ur += 1, vi.time = g) : (vi = { x: b, y: v, time: g }, Ur = 1);
  let _ = w.getBoundingClientRect(), C = (r = (i = e.container) == null ? void 0 : i.getBoundingClientRect()) != null ? r : e.element.getBoundingClientRect(), D = (n = (a = e.element) == null ? void 0 : a.getBoundingClientRect()) != null ? n : C, F = _l(b, v, _), j = !F && C ? _l(b, v, C) : !1, x = !F && !j && D ? _l(b, v, D) : !1, $ = F ? b : j || x ? m0(b, _.left, _.right) : b, U = F ? v : j || x ? m0(v, _.top, _.bottom) : v;
  if (F || j || x) {
    if (e.flushInlineShortcutBuffer(), u = Hn(e, $, U, { bias: 0 }), u !== e.model.anchor) {
      let K = e.defaultStyle.variantStyle;
      e.defaultStyle = K !== void 0 ? { variantStyle: K } : {}, e.styleBias = "left";
    }
    if (u >= 0) {
      if (e.element.classList.add("tracking"), t.shiftKey) {
        let K = e.model.selectionIsCollapsed;
        e.model.extendSelectionTo(e.model.anchor, u), bl(e.model) || K ? h = "all" : h = "selection";
      } else if (e.model.at(u).type === "placeholder" || e.model.at(u).type === "prompt") {
        let K = e.model.at(u);
        K.hasChildren && K.firstChild ? e.model.position = e.model.offsetOf(K.firstChild) : e.model.setSelection(u - 1, u), h = "selection";
      } else if (((o = e.model.at(u).rightSibling) == null ? void 0 : o.type) === "placeholder" || ((l = e.model.at(u).rightSibling) == null ? void 0 : l.type) === "prompt") {
        let K = e.model.at(u).rightSibling;
        K.hasChildren && K.firstChild ? e.model.position = e.model.offsetOf(K.firstChild) : e.model.setSelection(u, u + 1), h = "selection";
      } else {
        let K = e.model.at(u);
        if (K.captureSelection && K.hasChildren && K.body && K.body.length > 0) {
          let R = K.body.find((H) => H.type !== "first");
          R && (R.type === "placeholder" || R.type === "prompt") && R.hasChildren && R.firstChild ? (e.model.position = e.model.offsetOf(R.firstChild), h = "selection") : (e.model.position = u, bl(e.model) ? h = "all" : h = "selection");
        } else e.model.position = u, bl(e.model) ? h = "all" : h = "selection";
      }
      t.detail === 3 || Ur > 2 ? (L(), (t.detail === 3 || Ur === 3) && (e.model.selection = { ranges: [[0, e.model.lastOffset]] }, h = "all")) : c || (c = !0, so.start(w, t, k, L), (t.detail === 2 || Ur === 2) && (d = !0, ls(e.model), h = "all"));
    }
    e.hasFocus() || (h = "none", e.onFocus(), e.model.announce("line"));
  } else vi = null;
  e.stopCoalescingUndo(), h !== "none" && (e.model.selectionIsCollapsed && (h = "all"), ue(e)), t.preventDefault();
}
function a4(e, t, i) {
  if (e >= i.left && e <= i.right && t >= i.top && t <= i.bottom) return 0;
  let r = e - (i.left + i.right) / 2, a = t - (i.top + i.bottom) / 2;
  return r * r + a * a;
}
function Yr(e, t, i, r, a) {
  if (!i.id) return [1 / 0, null];
  if (t.has(i.id)) return t.get(i.id);
  let n = Pi(e, i);
  if (!n) return [1 / 0, null];
  let o = [1 / 0, null], l = e.model;
  if (i instanceof q) {
    let s = -1, u = 1 / 0;
    for (let d = 0; d < i.rows.length; d++) {
      let h = i.rows[d];
      if (!h || h.length === 0) continue;
      let p = 1 / 0, m = -1 / 0;
      for (let b of h) if (b) for (let v of b) {
        let g = Pi(e, v);
        g && (p = Math.min(p, g.top), m = Math.max(m, g.bottom));
      }
      if (p !== 1 / 0 && m !== -1 / 0) {
        let b;
        a < p ? b = p - a : a > m ? b = a - m : b = 0, b < u && (u = b, s = d);
      }
    }
    let c = s >= 0 ? [i.rows[s]] : i.rows;
    for (let d of c) for (let h of d) if (h) for (let p of h) {
      let m = Yr(e, t, p, r, a);
      m[0] <= o[0] && (o = m);
    }
    if (!i.isMultiline) for (let d of i.children) {
      let h = Yr(e, t, d, r, a);
      h[0] <= o[0] && (o = h);
    }
  } else if (i.hasChildren && !i.captureSelection && r >= n.left && r <= n.right) {
    let s = i.children;
    for (let u of s) {
      let c = Yr(e, t, u, r, a);
      c[0] <= o[0] && (o = c);
    }
    for (let u of i.branches) {
      let c = i.branch(u);
      if (!c || c.length === 0) continue;
      let d = [l.offsetOf(c[0]), l.offsetOf(c[c.length - 1])], h = wf(e, d);
      if (a >= h.top && a <= h.bottom) for (let p of c) {
        let m = Yr(e, t, p, r, a);
        m[0] <= o[0] && (o = m);
      }
    }
  }
  return o[1] || (o = [a4(r, a, n), i]), t.set(i.id, o), o;
}
function n4(e, t, i) {
  let [, r] = Yr(e, /* @__PURE__ */ new Map(), e.model.root, t, i);
  return r;
}
function Hn(e, t, i, r) {
  var a;
  let n = e.field.querySelector(".ML__latex").getBoundingClientRect();
  if (!n) return 0;
  if (t > n.right || i > n.bottom + 8) return e.model.lastOffset;
  if (t < n.left || i < n.top - 8) return 0;
  r = r ?? {}, r.bias = (a = r.bias) != null ? a : 0;
  let o = n4(e, t, i), l = [], s = o;
  for (; s; ) l.unshift(s), s = s.parent;
  for (let c of l) if (c.captureSelection) {
    o = c;
    break;
  }
  let u = e.model.offsetOf(o);
  if (u < 0) return -1;
  if (o.leftSibling) {
    let c = o.type === "placeholder" || o.type === "prompt";
    if (r.bias === 0 && !c) {
      let d = Pi(e, o);
      d && t < (d.left + d.right) / 2 && (u = e.model.offsetOf(o.leftSibling));
    } else r.bias < 0 && (u = e.model.offsetOf(o.leftSibling));
  }
  return u;
}
var o4 = class extends Y {
  constructor() {
    super("math");
  }
  onPaste(e, t) {
    if (!t || !e.model.contentWillChange({ data: typeof t == "string" ? t : null, dataTransfer: typeof t == "string" ? null : t, inputType: "insertFromPaste" })) return !1;
    let i = "", r = "auto", a = typeof t != "string" ? t.getData("application/json+mathlive") : "";
    if (a) try {
      let n = JSON.parse(a);
      if (n && Array.isArray(n)) {
        e.snapshot();
        let o = ii(n), { model: l } = e;
        l.selectionIsCollapsed || l.deleteAtoms(we(l.selection));
        let s = l.at(l.position);
        if (s.parent instanceof q) {
          s.parentBranch;
          let u = [], c = [];
          o[0].type === "first" && o.shift(), o[o.length - 1].type === "first" && o.pop();
          for (let m of o) m.type === "first" && c.length > 0 ? (u.push(c), c = [m]) : c.push(m);
          c.length > 0 && u.push(c);
          let d = Number(s.parentBranch[0]), h = Number(s.parentBranch[1]), p = s.parent.maxColumns;
          for (; s.parent.colCount - h < u.length && s.parent.colCount < p; ) s.parent.addColumn();
          s.parent.addChildrenAfter(u[0], s);
          for (let m = 1; m < u.length; m++) h++, h >= p && (h = 0, s.parent.addRowAfter(d), d++), s.parent.setCell(d, h, u[m]);
        } else s.parent.addChildrenAfter(o.filter((u) => u.type !== "first"), s);
        return l.position = l.offsetOf(o[o.length - 1]), l.contentDidChange({ inputType: "insertFromPaste" }), ue(e), !0;
      }
    } catch {
    }
    if (a = typeof t != "string" ? t.getData("application/json") : "", a && globalThis.MathfieldElement.computeEngine) try {
      let n = JSON.parse(a);
      if (typeof n == "object" && "latex" in n && n.latex && (i = n.latex), !i) {
        let o = globalThis.MathfieldElement.computeEngine.box(n);
        o && !o.has("Error") && (i = o.latex);
      }
      i || (r = "latex");
    } catch {
    }
    if (!i && typeof t != "string" && (i = t.getData("application/x-latex"), i && (r = "latex")), i || (i = typeof t == "string" ? t : t.getData("text/plain")), i) {
      let n;
      return [n, i] = Ds(i), r === "auto" && n && (r = "latex"), e.stopCoalescingUndo(), e.stopRecording(), this.insert(e.model, i, { format: r }) && (e.startRecording(), e.snapshot("paste"), ue(e)), e.startRecording(), !0;
    }
    return !1;
  }
  insert(e, t, i) {
    var r, a, n, o;
    let l = typeof t == "string" ? t : (a = (r = globalThis.MathfieldElement.computeEngine) == null ? void 0 : r.box(t).latex) != null ? a : "";
    if (!i.silenceNotifications && !e.contentWillChange({ data: l, inputType: "insertText" })) return !1;
    i.insertionMode || (i.insertionMode = "replaceSelection"), i.selectionMode || (i.selectionMode = "placeholder"), i.format || (i.format = "auto");
    let { silenceNotifications: s } = e;
    i.silenceNotifications && (e.silenceNotifications = !0);
    let u = e.silenceNotifications;
    e.silenceNotifications = !0;
    let c = { "?": "\\placeholder{}", "@": "\\placeholder{}" };
    c[0] = i.insertionMode === "replaceAll" ? "" : e.getValue(e.selection, "latex-unstyled"), i.insertionMode === "replaceSelection" ? e.deleteAtoms(we(e.selection)) : i.insertionMode === "replaceAll" ? e.deleteAtoms() : i.insertionMode === "insertBefore" ? e.collapseSelection("backward") : i.insertionMode === "insertAfter" && e.collapseSelection("forward");
    let d = e.at(e.position);
    d && !d.isLastSibling && ((n = e.at(e.position + 1)) == null ? void 0 : n.type) === "placeholder" ? e.deleteAtoms([e.position, e.position + 1]) : (d == null ? void 0 : d.type) === "placeholder" && e.deleteAtoms([e.position - 1, e.position]);
    let h = -1;
    c[0] ? c["@"] = c[0] : typeof t == "string" && /(^|[^\\])#@/.test(t) && (h = l4(e), h >= 0 && (c["@"] = e.getValue(h, e.position, "latex"))), c[0] || (c[0] = c["?"]);
    let p = !1, m = (k) => (p = !0, c[k]), [b, v] = g0(e, t, m, i);
    if (!v) return !1;
    let g = v.length === 1 && v[0].type === "genfrac", w = e.at(e.position);
    g && h >= 0 && typeof e.mathfield.options.isImplicitFunction == "function" && w && e.mathfield.options.isImplicitFunction(w.command) && (c["@"] = c["?"], p = !1, [b, v] = g0(e, t, m, i));
    let A = e.position;
    if (v.length === 1 && v[0].isRoot) e.root = v[0];
    else {
      let k = e.at(e.position), _ = (o = k == null ? void 0 : k.parent) != null ? o : e.root, C = _.hasEmptyBranch("body");
      if (g && b !== "latex" && e.mathfield.options.removeExtraneousParentheses && _ instanceof se && _.leftDelim === "(" && C) {
        let F = _.parent, j = _.parentBranch;
        F.removeChild(_), F.setChildren(v, j);
      }
      let D = e.at(e.position);
      if (D) D.parent.addChildrenAfter(v, D);
      else {
        let F = _.branch("body"), j = F == null ? void 0 : F[0];
        j ? _.addChildrenAfter(v, j) : _.setChildren(v, "body");
      }
      if (h >= 0) {
        e.deleteAtoms([h, A]);
        let F = e.root.branch("body");
        if (F) for (let j of F) j.parent !== e.root && (j.parent = e.root, j.parentBranch = "body");
      }
      b === "latex" && typeof t == "string" && (_ == null ? void 0 : _.type) === "root" && C && !p && (_.verbatimLatex = t);
    }
    e.silenceNotifications = u;
    let L = v[v.length - 1];
    if (i.selectionMode === "placeholder") {
      let k;
      if (v.length === 1 && v[0].type === "genfrac") {
        let _ = v[0].branch("above");
        if (k = _ == null ? void 0 : _.find((C) => C.type === "placeholder"), !k) {
          let C = v[0].branch("below");
          k = C == null ? void 0 : C.find((D) => D.type === "placeholder");
        }
      }
      if (k || (k = v.flatMap((_) => [_, ..._.children]).find((_) => _.type === "placeholder")), k) {
        let _ = e.offsetOf(k);
        e.setSelection(_ - 1, _), e.announce("move");
      } else if (L) {
        let _ = L.body, C = L.hasEmptyBranch("body");
        _ && C ? e.setSelection(e.offsetOf(_[0]), e.offsetOf(_[_.length - 1]) + 1) : e.position = e.offsetOf(L);
      }
    } else i.selectionMode === "before" || (i.selectionMode === "after" ? L && (e.position = e.offsetOf(L)) : i.selectionMode === "item" && e.setSelection(e.anchor, e.offsetOf(L)));
    return e.contentDidChange({ data: l, inputType: "insertText" }), e.silenceNotifications = s, !0;
  }
};
function g0(e, t, i, r) {
  var a;
  let n, o = [];
  if (typeof t != "string") {
    let l = globalThis.MathfieldElement.computeEngine;
    if (!l) return ["latex", []];
    [n, t] = ["latex", l.box(t).latex], o = Ae(t, { context: e.mathfield.context });
  } else typeof t == "string" && r.format === "ascii-math" ? ([n, t] = ca(t, { format: "ascii-math", inlineShortcuts: e.mathfield.options.inlineShortcuts }), o = Ae(t, { context: e.mathfield.context }), n !== "latex" && e.mathfield.options.removeExtraneousParentheses && (o = o.map((l) => uo(l)))) : (r.format === "auto" || (a = r.format) != null && a.startsWith("latex")) && (r.format === "auto" && ([n, t] = ca(t, { format: "auto", inlineShortcuts: e.mathfield.options.inlineShortcuts })), r.format === "latex" && ([, t] = Ds(t)), o = Ae(t, { context: e.mathfield.context, args: i }), r.format !== "latex" && e.mathfield.options.removeExtraneousParentheses && (o = o.map((l) => uo(l))));
  return Ts(o, r.style), [n ?? "latex", o];
}
function uo(e) {
  var t;
  if (e instanceof se && e.leftDelim !== "(" && e.rightDelim === ")") {
    let i = (t = e.body) == null ? void 0 : t.filter((r) => r.type !== "first");
    if ((i == null ? void 0 : i.length) === 1 && i[0].type === "genfrac") return i[0];
  }
  for (let i of e.branches) e.hasEmptyBranch(i) || e.setChildren(e.branch(i).map((r) => uo(r)), i);
  return e instanceof q && e.forEachCell((i, r, a) => {
    e.setCell(r, a, i.map((n) => uo(n)));
  }), e;
}
function l4(e) {
  let t = e.at(e.position);
  if (!t) return -1;
  if (t.mode === "text") {
    for (; !t.isFirstSibling && t.mode === "text"; ) t = t.leftSibling;
    return e.offsetOf(t);
  }
  let i = t, r = !1;
  if (t.type === "mclose") {
    let a = eo[t.value];
    for (; !t.isFirstSibling && !(t.type === "mopen" && t.value === a); ) {
      let n = t.leftSibling;
      if (!n) break;
      t = n;
    }
    if (!t.isFirstSibling) {
      let n = t.leftSibling;
      n && (t = n);
    }
    r = !0;
  } else if (t.type === "leftright") {
    let a = t.leftSibling;
    a && (t = a), r = !0;
  }
  if (r) for (; !t.isFirstSibling && (t.isFunction || b0(t)); ) {
    let a = t.leftSibling;
    if (!a) break;
    t = a;
  }
  else {
    let a = [];
    for (; !t.isFirstSibling && (b0(t) || a.length > 0); ) {
      t.type === "mclose" && a.unshift(t.value), t.type === "mopen" && a.length > 0 && t.value === eo[a[0]] && a.shift();
      let n = t.leftSibling;
      if (!n) break;
      t = n;
    }
  }
  return i === t ? -1 : e.offsetOf(t);
}
function s4(e) {
  if (e.type === "mord" && e.value === "e") {
    let t = e.leftSibling;
    if (t && t.isDigit()) return !0;
  }
  if (e.type === "mbin" && (e.value === "+" || e.value === "-" || e.value === "−")) {
    let t = e.leftSibling, i = e.rightSibling;
    if ((t == null ? void 0 : t.type) === "mord" && t.value === "e" && i && i.isDigit()) {
      let r = t.leftSibling;
      if (r && r.isDigit()) return !0;
    }
  }
  if (e.type === "subsup") {
    let t = e.leftSibling;
    if (t && t.isDigit() && t.value === "0") {
      let i = t.leftSibling;
      if (i && i.isDigit() && i.value === "1") {
        let r = i.leftSibling;
        if ((r == null ? void 0 : r.type) === "mbin" && (r.value === "×" || r.value === "\\times")) {
          let a = r.leftSibling;
          if (a && a.isDigit()) return !0;
        }
      }
    }
  }
  if (e.isDigit() && e.value === "0") {
    let t = e.leftSibling, i = e.rightSibling;
    if (t && t.isDigit() && t.value === "1" && (i == null ? void 0 : i.type) === "subsup") {
      let r = t.leftSibling;
      if ((r == null ? void 0 : r.type) === "mbin" && (r.value === "×" || r.value === "\\times")) {
        let a = r.leftSibling;
        if (a && a.isDigit()) return !0;
      }
    }
  }
  if (e.isDigit() && e.value === "1") {
    let t = e.rightSibling;
    if (t && t.isDigit() && t.value === "0") {
      let i = t.rightSibling;
      if ((i == null ? void 0 : i.type) === "subsup") {
        let r = e.leftSibling;
        if ((r == null ? void 0 : r.type) === "mbin" && (r.value === "×" || r.value === "\\times")) {
          let a = r.leftSibling;
          if (a && a.isDigit()) return !0;
        }
      }
    }
  }
  if (e.type === "mbin" && (e.value === "×" || e.value === "\\times")) {
    let t = e.leftSibling, i = e.rightSibling;
    if (t && t.isDigit() && i && i.isDigit() && i.value === "1") {
      let r = i.rightSibling;
      if (r && r.isDigit() && r.value === "0") {
        let a = r.rightSibling;
        if ((a == null ? void 0 : a.type) === "subsup") return !0;
      }
    }
  }
  return !1;
}
function b0(e) {
  return e.isDigit() || s4(e) ? !0 : e.type && /^(mord|surd|subsup|leftright|mop|mclose)$/.test(e.type) ? e.type !== "extensible-symbol" : !1;
}
new o4();
var u4 = class extends Y {
  constructor() {
    super("text");
  }
  onPaste(e, t) {
    if (!t) return !1;
    let i = typeof t == "string" ? t : t.getData("text/plain");
    return i && e.model.contentWillChange({ inputType: "insertFromPaste", data: i }) ? (e.stopCoalescingUndo(), e.stopRecording(), this.insert(e.model, i) && (e.model.contentDidChange({ inputType: "insertFromPaste" }), e.startRecording(), e.snapshot("paste"), ue(e)), e.startRecording(), !0) : !1;
  }
  insert(e, t, i = {}) {
    if (!e.contentWillChange({ data: t, inputType: "insertText" })) return !1;
    i.insertionMode || (i.insertionMode = "replaceSelection"), i.selectionMode || (i.selectionMode = "placeholder"), i.format || (i.format = "auto");
    let { silenceNotifications: r } = e;
    i.silenceNotifications && (e.silenceNotifications = !0);
    let a = e.silenceNotifications;
    e.silenceNotifications = !0, i.insertionMode === "replaceSelection" && !e.selectionIsCollapsed ? e.deleteAtoms(we(e.selection)) : i.insertionMode === "replaceAll" ? (e.root.setChildren([], "body"), e.position = 0) : i.insertionMode === "insertBefore" ? e.collapseSelection("backward") : i.insertionMode === "insertAfter" && e.collapseSelection("forward");
    let n = c4(t, e.mathfield.context);
    if (Ts(n, i.style), !n) return !1;
    let o = e.at(e.position), l = o.parent.addChildrenAfter(n, o);
    return e.silenceNotifications = a, i.selectionMode === "before" || (i.selectionMode === "item" ? e.setSelection(e.anchor, e.offsetOf(l)) : l && (e.position = e.offsetOf(l))), e.contentDidChange({ data: t, inputType: "insertText" }), e.silenceNotifications = r, !0;
  }
};
function c4(e, t) {
  if (e.includes("$")) {
    let i = [], r = 0, a = !1, n = "";
    for (; r < e.length; ) e[r] === "$" ? r + 1 < e.length && e[r + 1] === "$" ? (!a && n ? (i.push(Cn(n)), n = "") : a && n && (i.push(n), n = ""), i.push("$$"), a = !a, r += 2) : (!a && n ? (i.push(Cn(n)), n = "") : a && n && (i.push(n), n = ""), i.push("$"), a = !a, r += 1) : (n += e[r], r += 1);
    return n && (a ? i.push(n) : i.push(Cn(n))), Ae(i.join(""), { context: t, parseMode: "text" });
  }
  return Ae(Cn(e), { context: t, parseMode: "text" });
}
function Cn(e) {
  return e = e.replace(/\\/g, "\\textbackslash "), e = e.replace(/#/g, "\\#"), e = e.replace(/%/g, "\\%"), e = e.replace(/&/g, "\\&"), e = e.replace(/_/g, "\\_"), e = e.replace(/{/g, "\\textbraceleft "), e = e.replace(/}/g, "\\textbraceright "), e = e.replace(/lbrace/g, "\\textbraceleft "), e = e.replace(/rbrace/g, "\\textbraceright "), e = e.replace(/\^/g, "\\textasciicircum "), e = e.replace(/~/g, "\\textasciitilde "), e = e.replace(/£/g, "\\textsterling "), e;
}
new u4();
function Xt(e) {
  return { value: e.model.getValue(), selectionIsCollapsed: e.model.selectionIsCollapsed, canUndo: e.canUndo(), canRedo: e.canRedo(), style: d4(e.model), mode: e.model.mode };
}
function d4(e) {
  var t;
  if (e.selectionIsCollapsed) return (t = e.at(e.position)) == null ? void 0 : t.style;
  let i = e.getAtoms(e.selection);
  if (i.length === 0) return {};
  let r = f({}, i[0].style);
  for (let a of i) for (let [n, o] of Object.entries(a.style)) r[n] !== o && delete r[n];
  return r;
}
var re = 4, Fe = 20, ce = 2 * (Fe + re), Ln = (e, t) => `
  <line x1="${e + Fe}" y1="${t + Fe}" 
    x2="${e > t ? e + Fe : 7 * Fe + 10 * re}" 
    y2="${e < t ? t + Fe : 7 * Fe + 10 * re}"/>
  <svg id="plus" viewBox="0 0 40 40" x="${e}" y="${t}" width="40" height="40">
    <circle class="cls-2" cx="20" cy="20" r="20"/>
    <path class="font" d="m33.33,20c0,1.84-1.49,3.34-3.33,3.34h-6.67v6.66c0,1.84-1.49,3.34-3.33,3.34s-3.34-1.5-3.34-3.34v-6.66h-6.66c-1.84,0-3.34-1.5-3.34-3.34s1.5-3.33,3.34-3.33h6.66v-6.67c0-1.84,1.5-3.33,3.34-3.33s3.33,1.49,3.33,3.33v6.67h6.67c1.84,0,3.33,1.49,3.33,3.33Z"/>
  </svg>`, y0 = (e, t) => `
  <line x1="${e + Fe}" y1="${t + Fe}" 
    x2="${e > t ? e + Fe : 7 * Fe + 10 * re}" 
    y2="${e < t ? t + Fe : 7 * Fe + 10 * re}"/>
  <svg id="minus" viewBox="0 0 40 40" x="${e}" y="${t}" width="40" height="40">
    <circle class="cls-2" cx="20" cy="20" r="20"/>
    <path class="font" d="m33.33,20c0,1.84-1.49,3.33-3.33,3.33H10c-1.84,0-3.34-1.49-3.34-3.33s1.5-3.34,3.34-3.34h20c1.84,0,3.33,1.5,3.33,3.34Z"/>
  </svg>`, Dn = (e, t, i) => `
  <svg id="arrow" viewBox="0 0 40 40" x="${e}" y="${t}" width="40" height="40">
    <circle class="cls-2" cx="20" cy="20" r="20"/>
    <g transform="rotate(${i})" transform-origin="20 20">
      <path class="font" d="m17.7,7.23h4.6c.52,0,.94.42.94.94v13.82c0,.52.42.94.94.94h3.39c.83,0,1.25,1.01.66,1.6l-7.56,7.56c-.37.37-.96.37-1.32,0l-7.56-7.56c-.59-.59-.17-1.6.66-1.6h3.39c.52,0,.94-.42.94-.94v-13.82c0-.52.42-.94.94-.94Z"/>
    </g>  
  </svg>`, h4 = `
<svg class="MLEP__array-buttons" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
viewBox=
"-2 -2 ${8 * Fe + 10 * re + 5} ${8 * Fe + 10 * re + 5}">
  <rect 
      class="MLEP__array-insert-background rows"
      x="0" 
      y="${ce + re}" 
      height="${3 * ce}" 
      width="${ce}" 
      rx="${ce / 2}"/>
      <rect 
      class="MLEP__array-insert-background columns"
      x="${ce + re}" 
      y="0" 
      height="${ce}" 
      width="${3 * ce}" 
      rx="${ce / 2}"/>
  <g data-command='"moveDown"'>
  ${Dn(2 * (re + ce), 2 * re + 3 * ce, 0)}
  </g>
  <g data-command='"moveUp"'>
  ${Dn(2 * (re + ce), 2 * re + ce, 180)}
  </g>
  <g data-command='"moveToNextWord"'>
  ${Dn(2 * re + 3 * ce, 2 * (re + ce), -90)}
  </g>
  <g data-command='"moveToPreviousWord"'>
  ${Dn(2 * re + ce, 2 * (re + ce), 90)}
  </g>
  <g>

  <g data-command='"addColumnBefore"'>
  ${Ln(2 * re + ce, re)}
  </g>
  <g data-command='"removeColumn"'>
  ${y0(2 * re + 2 * ce, re)}
  </g>
  <g data-command='"addColumnAfter"'>
  ${Ln(2 * re + 3 * ce, re)}
  </g>
  <g data-command='"addRowBefore"'>
  ${Ln(re, 2 * re + ce)}
  </g>
  <g data-command='"removeRow"'>
  ${y0(re, 2 * re + 2 * ce)}
  </g>
  <g data-command='"addRowAfter"'>
    ${Ln(re, 2 * re + 3 * ce)}
  </g>
</svg>`, p4 = (e) => `
<svg id="matrix" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","matrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/></svg>`, m4 = (e) => `
<svg id="pmatrix" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
data-command='["setEnvironment","pmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m6,4c-3.96,4.6-3.96,11.4,0,16"/>
  <path class="cls-2" d="m22,4c3.96,4.6,3.96,11.4,0,16"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/></svg>`, Ap = (e) => `
<svg id="Bmatrix" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","Bmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m6,4c-1.1,0-2,.9-2,2v3c0,1.66-.9,3-2,3,1.1,0,2,1.34,2,3v3c0,1.1.9,2,2,2"/>
  <path class="cls-2" d="m22,4c1.1,0,2,.9,2,2v3c0,1.66.9,3,2,3-1.1,0-2,1.34-2,3v3c0,1.1-.9,2-2,2"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
</svg>`, f4 = (e) => `
<svg id="bmatrix" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","bmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m6,4h-3v16h3"/>
  <path class="cls-2" d="m22,4h3v16h-3"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
</svg>`, g4 = (e) => `
<svg id="vmatrix" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","vmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
  <line class="cls-2" x1="4" y1="4" x2="4" y2="20"/>
  <line class="cls-2" x1="24" y1="4" x2="24" y2="20"/>
</svg>`, b4 = (e) => `
<svg id="Vmatrix" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="-3.5 -3 35 30" 
  data-command='["setEnvironment","Vmatrix"]'>
  <rect class="cls-1" width="28" height="24"/>
  <circle cx="10" cy="8" r="1"/>
  <circle cx="14" cy="12" r="1"/>
  <circle cx="18" cy="16" r="1"/>
  <line class="cls-2" x1="6" y1="4" x2="6" y2="20"/>
  <line class="cls-2" x1="22" y1="4" x2="22" y2="20"/>
  <line class="cls-2" x1="2" y1="4" x2="2" y2="20"/>
  <line class="cls-2" x1="26" y1="4" x2="26" y2="20"/>
</svg>`, y4 = (e) => `
<svg id="cases" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","cases"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m10,4c-1.1,0-2,.9-2,2v3c0,1.66-.9,3-2,3,1.1,0,2,1.34,2,3v3c0,1.1.9,2,2,2"/>
  <circle cx="13" cy="8" r="1"/>
  <circle cx="13" cy="16" r="1"/>
  <circle cx="21" cy="8" r="1"/>
  <circle cx="21" cy="16" r="1"/>
</svg>`, v4 = (e) => `
<svg id="rcases" class="${e}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 24" 
  data-command='["setEnvironment","rcases"]'>
  <rect class="cls-1" width="28" height="24"/>
  <path class="cls-2" d="m18,20c1.1,0,2-.9,2-2v-3c0-1.66.9-3,2-3-1.1,0-2-1.34-2-3v-3c0-1.1-.9-2-2-2"/>
  <circle cx="15" cy="8" r="1"/>
  <circle cx="15" cy="16" r="1"/>
  <circle cx="7" cy="8" r="1"/>
  <circle cx="7" cy="16" r="1"/>
</svg>`, wl = { matrix: p4, pmatrix: m4, bmatrix: f4, Bmatrix: Ap, vmatrix: g4, Vmatrix: b4 }, kl = { cases: y4, rcases: v4, Bmatrix: Ap };
function x4(e) {
  var t, i;
  let r = (t = e.model.parentEnvironment) == null ? void 0 : t.rows;
  if (!r) return;
  let a = 0;
  r.forEach((p) => {
    (!a || p.length > a) && (a = p.length);
  });
  let n = document.getElementById("mathlive-environment-popover");
  n || (n = Mo("mathlive-environment-popover"), Et("environment-popover"), Et("core"), n.setAttribute("aria-hidden", "true"));
  let o, l = n.querySelector(".MLEP__environment-controls");
  l ? o = l : (o = document.createElement("div"), n.innerHTML = "", n.appendChild(o)), o.className = "MLEP__environment-controls", o.style.display = "flex", o.style.width = "100%", o.style.height = "100%", o.style.boxSizing = "border-box", o.innerHTML = h4;
  let s = [], u = "", c = e.model.parentEnvironment.environmentName;
  if (_h(c)) {
    let p = w4(c);
    u = wl[p]("active");
    let m = wl, { [p]: b } = m, v = Xn(m, [Vs(p)]);
    s = Object.values(v).map((g) => g("inactive"));
  } else if (jf(c)) {
    let p = k4(c);
    u = kl[p]("active");
    let m = kl, { [p]: b } = m, v = Xn(m, [Vs(p)]);
    s = Object.values(v).map((g) => g("inactive"));
  } else Hf(c) && (u = wl.matrix("active"), s = Object.values(kl).map((p) => p("inactive")));
  let d = document.createElement("div");
  d.className = "MLEP__environment-delimiter-controls", d.style.display = "flex", d.style.flexDirection = "column", d.innerHTML = `
  <div class='MLEP__array-delimiter-options'>
  ${u}
  ${s.join("")}
  </div>`, u && o.appendChild(d), o.querySelectorAll("[data-command]").forEach((p) => {
    let m = p.dataset.command, b = m;
    try {
      b = JSON.parse(m);
    } catch {
    }
    p.addEventListener("mousedown", (v) => v.preventDefault()), b && p.addEventListener("click", () => e.executeCommand(b));
  });
  let h = (i = e.field) == null ? void 0 : i.getBoundingClientRect();
  h && (n.style.top = `${window.scrollY + (h.top - n.clientHeight - 15)}px`, n.style.left = `${h.left + 20}px`, n.classList.add("is-visible"));
}
function us() {
  let e = document.getElementById("mathlive-environment-popover");
  e == null || e.classList.remove("is-visible");
}
function _4() {
  document.getElementById("mathlive-environment-popover") && (wa("mathlive-environment-popover"), ri("environment-popover"), ri("core"));
}
function En(e) {
  if (!e.hasFocus()) return;
  let t = !1;
  if (e.model.mode === "math") {
    let i = e.model.parentEnvironment;
    if (i != null && i.rows && Vf(i.environmentName)) {
      let r = e.options.environmentPopoverPolicy;
      t = r === "auto" || r === "on";
    }
  }
  t ? x4(e) : us();
}
function w4(e) {
  return e.replace("*", "");
}
function k4(e) {
  return e === "dcases" ? "cases" : e;
}
function Bp(e) {
  let t = getComputedStyle(e).direction;
  return t === "ltr" || t === "rtl" ? t : "ltr";
}
function v0(e, t, i) {
  return t === "left" || t === "leading" && i === "ltr" || t === "trailing" && i === "rtl" ? e.left : e.right;
}
function Ml(e, t, i, r) {
  return i === "middle" ? e - t / 2 : i === "start" && r === "rtl" || i === "end" && r === "ltr" || i === "top" || i === "right" ? Math.max(0, e - t) : e;
}
function M4(e, t, i, r) {
  return i === "middle" ? e - t / 2 : i === "start" && r === "ltr" || i === "end" && r === "rtl" || i === "top" || i === "right" ? e : e - t;
}
function S4(e, t) {
  var i, r, a;
  let n = (i = Bp(e)) != null ? i : "ltr";
  e.style.position = "fixed", e.style.left = "", e.style.top = "", e.style.right = "", e.style.bottom = "", e.style.height = "", e.style.width = "";
  let o = e.getBoundingClientRect(), l = Number.isFinite(t.maxHeight) ? Math.min(t.maxHeight, window.innerHeight) : window.innerHeight, s = Math.min(l, (r = t.height) != null ? r : o.height), u = Ml(t.location.y, s, t.verticalPos, n);
  u + s > window.innerHeight - 8 && (t.alternateLocation ? (u = Ml(t.alternateLocation.y, s, t.verticalPos, n), u + s > window.innerHeight - 8 && (u = void 0)) : u = void 0), Number.isFinite(u) || (u = Math.max(8, window.innerHeight - 8 - s), 8 + s > window.innerHeight - 8 && (e.style.bottom = "8px")), s = Math.min(u + s, window.innerHeight - 8) - u;
  let c = Number.isFinite(t.maxWidth) ? Math.min(t.maxWidth, window.innerWidth) : window.innerWidth, d = Math.min(c, (a = t.width) != null ? a : o.width), h = Ml(t.location.x, d, t.horizontalPos, n);
  h + d > window.innerWidth - 8 && (t.alternateLocation ? (h = M4(t.alternateLocation.x, d, t.verticalPos, n), h + d > window.innerWidth - 8 && (h = void 0)) : h = void 0), Number.isFinite(h) || (h = Math.max(8, window.innerWidth - 8 - d), 8 + d > window.innerWidth - 8 && (e.style.right = "8px")), d = Math.min(h + d, window.innerWidth - 8) - h, n === "rtl" ? e.style.right = `${Math.ceil(window.innerWidth - h - d).toString()}px` : e.style.left = `${Math.ceil(h).toString()}px`, e.style.top = `${Math.ceil(u).toString()}px`, s !== o.height && (e.style.height = `${Math.ceil(s).toString()}px`), d !== o.width && (e.style.width = `${Math.ceil(d).toString()}px`);
}
function C4(e, t) {
  return Math.hypot(t.x - e.x, t.y - e.y);
}
function hr(e) {
  return "submenu" in e;
}
function kt(e) {
  return "type" in e && e.type === "command" || "onMenuSelect" in e || "id" in e;
}
function cs(e) {
  return "type" in e && e.type === "divider";
}
function Sl(e) {
  return "type" in e && e.type === "heading";
}
var x0 = {};
function Cl(e) {
  let t = x0[e];
  if (!t) {
    let i;
    switch (e) {
      case "checkmark":
        i = `<span aria-hidden="true" class="ui-checkmark"><svg  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="currentColor" d="M435.848 83.466L172.804 346.51l-96.652-96.652c-4.686-4.686-12.284-4.686-16.971 0l-28.284 28.284c-4.686 4.686-4.686 12.284 0 16.971l133.421 133.421c4.686 4.686 12.284 4.686 16.971 0l299.813-299.813c4.686-4.686 4.686-12.284 0-16.971l-28.284-28.284c-4.686-4.686-12.284-4.686-16.97 0z"></path></svg>
      </span>`;
        break;
      case "trailing-chevron":
        i = '<span aria-hidden="true" class="ui-trailing-chevron"><svg focusable="false" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path fill="currentColor" d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z"></path></svg></span>';
        break;
      case "mixedmark":
        i = '<span aria-hidden="true" class="ui-mixedmark"><svg xmlns="http://www.w3.org/2000/svg" width="16" viewBox="0 0 512 512"><path fill="currentColor" d="M0 256c0-13.3 10.7-24 24-24H488c13.3 0 24 10.7 24 24s-10.7 24-24 24H24c-13.3 0-24-10.7-24-24z"/></svg></span>';
    }
    if (i) {
      let r = document.createElement("template");
      r.innerHTML = i, x0[e] = r, t = r;
    }
  }
  if (t) {
    if ("content" in t) return t.content.cloneNode(!0);
    let i = document.createElement("svg");
    return i.innerHTML = t.innerHTML, i;
  }
}
var _0 = 80, Tp = class {
  constructor(e, t) {
    this._className = "", this._element = null;
    var i;
    this.parentMenu = t, this._declaration = e, Object.freeze(this._declaration), hr(e) ? (this.type = "submenu", this.submenu = new Fp(e.submenu, { parentMenu: t, submenuClass: e.submenuClass, columnCount: e.columnCount })) : this.type = (i = e.type) != null ? i : "command", this.hasCheck = kt(e) && e.checked !== void 0;
  }
  get rootMenu() {
    return this.parentMenu.rootMenu;
  }
  get abortController() {
    return this._abortController || (this._abortController = new AbortController()), this._abortController;
  }
  dispose() {
    var e, t;
    (e = this._abortController) == null || e.abort(), this._abortController = void 0, (t = this._element) == null || t.remove(), this._element = null, this.submenu && this.submenu.dispose(), this.submenu = void 0;
  }
  get menuItem() {
    return this._declaration;
  }
  get label() {
    var e;
    return (e = this._label) != null ? e : "";
  }
  set label(e) {
    e === void 0 && (e = ""), e !== this._label && (this._label = e, this.dirty = !0);
  }
  get visible() {
    return this._visible;
  }
  set visible(e) {
    e !== this._visible && (this._visible = e, this.dirty = !0);
  }
  get enabled() {
    return this._enabled;
  }
  set enabled(e) {
    this._enabled = e, this.element && (e ? this.element.removeAttribute("aria-disabled") : this.element.setAttribute("aria-disabled", "true")), this.dirty = !0;
  }
  get checked() {
    return this._checked;
  }
  set checked(e) {
    this._checked = e, this.dirty = !0;
  }
  get tooltip() {
    return this._tooltip;
  }
  set tooltip(e) {
    e !== this._tooltip && (this._tooltip = e, this.dirty = !0);
  }
  get ariaLabel() {
    return this._ariaLabel;
  }
  set ariaLabel(e) {
    e !== this._ariaLabel && (this._ariaLabel = e, this.dirty = !0);
  }
  get active() {
    var e, t;
    return (t = (e = this.element) == null ? void 0 : e.classList.contains("active")) != null ? t : !1;
  }
  set active(e) {
    this.element && this.element.classList.toggle("active", e);
  }
  updateState(e) {
    var t, i, r;
    let a = this._declaration;
    if (cs(a)) {
      this.enabled = !1, this.checked = !1;
      return;
    }
    Sl(a) && (this.enabled = !1, this.checked = !1, this.visible = !0), kt(a) && (this.checked = (t = xi(a.checked, e)) != null ? t : !1), (kt(a) || hr(a)) && (this.enabled = (i = xi(a.enabled, e)) != null ? i : !0, this.visible = (r = xi(a.visible, e)) != null ? r : !0, this.visible && this.enabled && this.submenu && (this.submenu.updateState(e), this.submenu.visible || (this.visible = !1))), (kt(a) || Sl(a) || hr(a)) && (this.label = xi(a.label, e), this._className = xi(a.class, e), this.tooltip = xi(a.tooltip, e), this.ariaLabel = xi(a.ariaLabel, e)), this._element && this.updateElement();
  }
  set dirty(e) {
    e && this.parentMenu && (this.parentMenu.dirty = !0);
  }
  updateElement() {
    var e;
    if (!this.visible || !this.element) return;
    let t = this.element;
    t.textContent = "", t.className = "", t.className = (e = this._className) != null ? e : "", this.enabled ? t.removeAttribute("aria-disabled") : t.setAttribute("aria-disabled", "true"), this.checked === !0 ? (t.setAttribute("aria-checked", "true"), t.append(Cl("checkmark"))) : this.checked === "mixed" ? (t.setAttribute("aria-checked", "mixed"), t.append(Cl("mixedmark"))) : t.removeAttribute("aria-checked"), this.ariaLabel && t.setAttribute("aria-label", this.ariaLabel);
    let i = document.createElement("span");
    if (i.className = this.parentMenu.hasCheck ? "label indent" : "label", this.type === "heading" && i.classList.add("heading"), i.innerHTML = this.label, t.append(i), this._tooltip && t.setAttribute("data-tooltip", this._tooltip), kt(this._declaration) && this._declaration.keyboardShortcut) {
      let r = document.createElement("kbd");
      r.innerHTML = Fs(this._declaration.keyboardShortcut), t.append(r);
    }
    this.type === "submenu" && t.append(Cl("trailing-chevron"));
  }
  get element() {
    if (this._element) return this._element;
    if (cs(this._declaration)) {
      let i = document.createElement("li");
      return i.setAttribute("part", "menu-divider"), i.setAttribute("role", "divider"), this._element = i, i;
    }
    let e = document.createElement("li");
    this._element = e, (kt(this._declaration) || Sl(this._declaration) || hr(this._declaration)) && e.setAttribute("part", "menu-item"), e.setAttribute("tabindex", "-1"), this.hasCheck ? e.setAttribute("role", "menuitemcheckbox") : e.setAttribute("role", "menuitem"), this.type === "submenu" && (e.setAttribute("aria-haspopup", "true"), e.setAttribute("aria-expanded", "false"));
    let t = this.abortController.signal;
    return e.addEventListener("pointerenter", this, { signal: t }), e.addEventListener("pointerleave", this, { signal: t }), e.addEventListener("pointerup", this, { signal: t }), e.addEventListener("click", this, { signal: t }), this._element;
  }
  dispatchSelect() {
    var e;
    if (!kt(this._declaration)) return;
    let t = new CustomEvent("menu-select", { cancelable: !0, bubbles: !0, detail: { modifiers: this.rootMenu.modifiers, id: this._declaration.id, data: this._declaration.data } });
    this.parentMenu.dispatchEvent(t) && typeof this._declaration.onMenuSelect == "function" && this._declaration.onMenuSelect({ target: (e = this.parentMenu.host) != null ? e : void 0, modifiers: this.rootMenu.modifiers, id: this._declaration.id, data: this._declaration.data });
  }
  handleEvent(e) {
    var t;
    if (!(!this.visible || !this.enabled)) {
      if (e.type === "click") {
        this.rootMenu.state === "modal" && this.select(), e.stopPropagation(), e.preventDefault();
        return;
      }
      if (e.type === "pointerenter") {
        let i = e;
        this.rootMenu.cancelDelayedOperation(), this.parentMenu.isSubmenuOpen && (t = this.parentMenu.activeMenuItem) != null && t.movingTowardSubmenu(i) ? this.rootMenu.scheduleOperation(() => {
          this.parentMenu.activeMenuItem = this, this.openSubmenu();
        }) : (this.parentMenu.activeMenuItem = this, this.openSubmenu({ withDelay: !0 }));
        return;
      }
      if (e.type === "pointerleave") {
        this.rootMenu.activeSubmenu === this.parentMenu && (this.parentMenu.activeMenuItem = null);
        return;
      }
      if (e.type === "pointerup") {
        this.rootMenu.state !== "modal" && this.select(), e.stopPropagation(), e.preventDefault();
        return;
      }
    }
  }
  select() {
    if (this.rootMenu.cancelDelayedOperation(), this.type === "submenu") {
      this.openSubmenu();
      return;
    }
    this.active = !1, setTimeout(() => {
      this.active = !0, setTimeout(() => {
        this.active = !1, this.rootMenu.hide(), this.dispatchSelect();
      }, _0);
    }, _0);
  }
  openSubmenu(e) {
    var t;
    if (this.type !== "submenu" || !this.element) return;
    if ((t = e == null ? void 0 : e.withDelay) != null && t) {
      this.rootMenu.scheduleOperation(() => this.openSubmenu());
      return;
    }
    let i = this.element.getBoundingClientRect(), r = Bp(this.element);
    this.submenu.show({ container: this.rootMenu.element.parentNode, location: { x: v0(i, "trailing", r), y: i.top - 4 }, alternateLocation: { x: v0(i, "leading", r), y: i.top - 4 } });
  }
  movingTowardSubmenu(e) {
    if (!this.element || this.type !== "submenu") return !1;
    let t = this.rootMenu.lastMoveEvent;
    if (!t) return !1;
    let i = e.timeStamp - t.timeStamp;
    if (i > 500) return !1;
    let r = e.clientX - t.clientX;
    if (L4(r, t.clientY - e.clientY, i) <= 0.2) return !1;
    let a = "right";
    if (this.submenu.element) {
      let n = this.submenu.element.getBoundingClientRect(), o = this.element.getBoundingClientRect();
      n.left < o.left + o.width / 2 && (a = "left");
    }
    return a === "right" ? r > 0 : r < 0;
  }
};
function L4(e, t, i) {
  return Math.hypot(e, t) / i;
}
function xi(e, t) {
  return e === void 0 || typeof e != "function" ? e : (t != null || (t = { alt: !1, control: !1, shift: !1, meta: !1 }), e(t));
}
var Fp = class Qr {
  constructor(t, i) {
    this._element = null, this._activeMenuItem = null, this._dirty = !0;
    var r, a;
    this.parentMenu = (r = i == null ? void 0 : i.parentMenu) != null ? r : null, this._submenuClass = i == null ? void 0 : i.submenuClass, this.columnCount = (a = i == null ? void 0 : i.columnCount) != null ? a : 1, this.isSubmenuOpen = !1, this.menuItems = t;
  }
  get children() {
    return Object.freeze([...this._menuItems]);
  }
  set menuItems(t) {
    let i = this.parentMenu;
    this.dispose(), this.parentMenu = i, t = [...t], this._menuItems = t.map((r) => r.onCreate ? r.onCreate(r, this) : new Tp(r, this)), this.hasCheck = void 0, this.dirty = !0;
  }
  dispose() {
    var t;
    this.hide(), this._element && this._element.remove(), this._abortController && this._abortController.abort(), (t = this._menuItems) == null || t.forEach((i) => i.dispose()), this._menuItems = [], this._activeMenuItem = null, this.parentMenu = null;
  }
  handleEvent(t) {
    if (t.type === "wheel" && this._element) {
      let i = t;
      this._element.scrollBy(0, i.deltaY), t.stopPropagation();
    }
  }
  dispatchEvent(t) {
    return this.rootMenu.dispatchEvent(t);
  }
  get host() {
    return this.rootMenu.host;
  }
  get rootMenu() {
    return this.parentMenu.rootMenu;
  }
  updateState(t) {
    var i, r, a;
    this._menuItems.forEach((u) => u.updateState(t));
    let n = this.hasCheck;
    this.hasCheck = this._menuItems.some((u) => u.visible && u.hasCheck), this.hasCheck !== n && this._menuItems.forEach((u) => u.updateState(t));
    let o, l = 0;
    for (let u of this._menuItems) u.type === "heading" ? (o && l === 0 && (o.visible = !1), o = u, l = 0) : u.type === "divider" && o ? (o.visible = l > 0, o = void 0, l = 0) : o && u.visible && (l += 1);
    o && (o.visible = l > 0);
    let s = !0;
    for (let u of this._menuItems) u.type === "divider" ? (u.visible = !s, s = !0) : u.visible && (s = !1);
    (i = this.activeMenuItem) != null && i.visible || (this.activeMenuItem = null), !((r = this.activeMenuItem) != null && r.enabled) && ((a = this.activeMenuItem) == null ? void 0 : a.type) === "submenu" && this._activeMenuItem.submenu.hide(), this._dirty = !1;
  }
  get enabled() {
    return this.updateIfDirty(), this._menuItems.some((t) => t.type !== "divider" && t.visible && t.enabled);
  }
  get visible() {
    return this.updateIfDirty(), this._menuItems.some((t) => t.type !== "divider" && t.visible);
  }
  set dirty(t) {
    this._dirty !== t && t && this.parentMenu && (this._dirty = !0, this.parentMenu.dirty = !0);
  }
  updateIfDirty() {
    this._dirty && this.updateState(this.rootMenu.modifiers);
  }
  updateElement() {
    var t;
    if (this._element) {
      this._element.textContent = "";
      for (let { element: i, visible: r } of this._menuItems) i && r && this._element.append(i);
      (t = this._element.querySelector("li:first-of-type")) == null || t.setAttribute("tabindex", "0");
    }
  }
  get element() {
    if (this._element) return this._element;
    let t = document.createElement("menu");
    t.setAttribute("role", "menu"), t.setAttribute("tabindex", "-1"), t.setAttribute("aria-orientation", "vertical"), t.setAttribute("part", "ui-menu-container"), this._submenuClass && t.classList.add(this._submenuClass), t.classList.add("ui-menu-container"), this._abortController || (this._abortController = new AbortController());
    let i = this._abortController.signal;
    return t.addEventListener("focus", this, { signal: i }), t.addEventListener("wheel", this, { passive: !0, signal: i }), this._element = t, this.updateElement(), t;
  }
  get activeMenuItem() {
    return this._activeMenuItem;
  }
  set activeMenuItem(t) {
    var i, r, a, n;
    if (this.rootMenu.cancelDelayedOperation(), t !== this._activeMenuItem) {
      if (this.activeMenuItem) {
        let o = this.activeMenuItem;
        o.active = !1, (i = o.submenu) == null || i.hide();
      }
      if (!((r = t == null ? void 0 : t.visible) == null || r)) {
        this._activeMenuItem = null;
        return;
      }
      this._activeMenuItem = t, t && (t.active = !0);
    }
    t ? (a = t.element) == null || a.focus({ preventScroll: !0 }) : (n = this._element) == null || n.focus({ preventScroll: !0 });
  }
  get firstMenuItem() {
    this.updateIfDirty();
    let t = 0, i = !1, r = this._menuItems;
    for (; !i && t <= r.length - 1; ) {
      let a = r[t];
      i = a.type !== "divider" && a.visible && a.enabled, t += 1;
    }
    return i ? r[t - 1] : null;
  }
  get lastMenuItem() {
    this.updateIfDirty();
    let t = this._menuItems, i = t.length - 1, r = !1;
    for (; !r && i >= 0; ) {
      let a = t[i];
      r = a.type !== "divider" && a.visible && a.enabled, i -= 1;
    }
    return r ? t[i + 1] : null;
  }
  nextMenuItem(t) {
    if (t === 0) return this._activeMenuItem;
    if (!this._activeMenuItem) return t > 0 ? this.firstMenuItem : this.lastMenuItem;
    if (!this.firstMenuItem || !this.lastMenuItem || !this._activeMenuItem) return null;
    this.updateIfDirty();
    let i = this._menuItems.indexOf(this.firstMenuItem), r = this._menuItems.indexOf(this.lastMenuItem), a = this._menuItems.indexOf(this._activeMenuItem), n = 1;
    for (; a >= i && a <= r; ) {
      a += t > 0 ? 1 : -1;
      let o = this._menuItems[a];
      if (!o) break;
      if (o.visible && o.enabled) {
        if (n === Math.abs(t)) return this._menuItems[a];
        n += 1;
      }
    }
    return t > 0 ? this.lastMenuItem : this.firstMenuItem;
  }
  getMenuItemColumn(t) {
    this.updateIfDirty();
    let i = this._menuItems.filter((r) => r.visible && r.enabled).indexOf(t);
    return i < 0 ? -1 : i % this.columnCount;
  }
  static get collator() {
    return Qr._collator || (Qr._collator = new Intl.Collator(void 0, { usage: "search", sensitivity: "base" })), Qr._collator;
  }
  findMenuItem(t) {
    var i;
    this.updateIfDirty();
    let r = this._menuItems.filter((l) => l.type !== "divider" && l.visible && l.enabled);
    if (r.length === 0) return null;
    let a = Math.max(...r.map((l) => l.label.length)) - t.length;
    if (a < 0) return null;
    let n = null, o = 0;
    for (; o < a && !n; ) n = (i = r.find((l) => Qr.collator.compare(t, l.label.substring(o, t.length)) === 0)) != null ? i : null, o++;
    return n;
  }
  show(t) {
    return !this.visible || !t.container ? !1 : (this.updateElement(), t.container.appendChild(this.element), js() && (this.element.popover = "manual", this.element.showPopover()), t.location && S4(this.element, { location: t.location, alternateLocation: t.alternateLocation, verticalPos: "bottom", horizontalPos: "start" }), w0(), this.element.focus({ preventScroll: !0 }), k0(), this.parentMenu && (this.parentMenu.openSubmenu = this), !0);
  }
  hide() {
    var t, i, r, a, n, o;
    this.openSubmenu = null, this.activeMenuItem = null, this.parentMenu && (this.parentMenu.openSubmenu = null), !(!((t = this._element) != null && t.isConnected) || !this._element.parentElement) && (js() && (i = this._element) != null && i.popover && this._element.hidePopover(), w0(), (a = (r = this.parentMenu) == null ? void 0 : r.element) == null || a.focus(), (o = (n = this._element) == null ? void 0 : n.parentNode) == null || o.removeChild(this._element), k0());
  }
  set openSubmenu(t) {
    var i, r, a, n;
    let o = t !== null;
    ((i = this.activeMenuItem) == null ? void 0 : i.type) === "submenu" && ((r = this.activeMenuItem.element) == null || r.setAttribute("aria-expanded", o.toString())), (n = (a = this.activeMenuItem) == null ? void 0 : a.element) == null || n.classList.toggle("is-submenu-open", o), this.isSubmenuOpen = o;
  }
};
function w0() {
  document.addEventListener("focusin", ti, !0), document.addEventListener("focusout", ti, !0), document.addEventListener("focus", ti, !0), document.addEventListener("blur", ti, !0);
}
function ti(e) {
  e.stopImmediatePropagation(), e.preventDefault();
}
function k0() {
  document.removeEventListener("focusin", ti, !0), document.removeEventListener("focusout", ti, !0), document.removeEventListener("focus", ti, !0), document.removeEventListener("blur", ti, !0);
}
var zp = class Kp extends Fp {
  constructor(t, i) {
    var r;
    super(t), this.state = "closed", this.typingBufferResetTimer = 0, this.hysteresisTimer = 0, this._updating = !1, this._host = (r = i == null ? void 0 : i.host) != null ? r : null, this.isDynamic = t.some($p), this._modifiers = { shift: !1, control: !1, alt: !1, meta: !1 }, this.typingBuffer = "", this.state = "closed";
  }
  get modifiers() {
    return this._modifiers;
  }
  set modifiers(t) {
    k1(this._modifiers, t) || (this._modifiers = t, this.dirty = !0);
  }
  get activeSubmenu() {
    let t = this;
    for (; t.isSubmenuOpen; ) t = t.activeMenuItem.submenu;
    return t;
  }
  set dirty(t) {
    this._updating || this._dirty !== t && (this._dirty = !0, t && setTimeout(() => {
      this.updateState(this.modifiers), this.updateElement();
    }));
  }
  updateState(t) {
    this._updating = !0, this.modifiers = t ?? this.modifiers, super.updateState(this.modifiers), this._updating = !1;
  }
  handleKeyupEvent(t) {
    this.isDynamic && (this.modifiers = Ai(t)), t.stopImmediatePropagation();
  }
  handleKeydownEvent(t) {
    var i, r, a;
    if (t.key === "Tab" || t.key === "Escape") {
      this.hide();
      return;
    }
    this.isDynamic && (this.modifiers = Ai(t));
    let n = !0, o = this.activeSubmenu, l = o.activeMenuItem;
    switch (t.key) {
      case " ":
      case "Space":
      case "Return":
      case "Enter":
        l == null || l.select(Ai(t));
        break;
      case "ArrowRight":
        if ((l == null ? void 0 : l.type) === "submenu") l.select(Ai(t)), this.activeSubmenu.activeMenuItem = this.activeSubmenu.firstMenuItem;
        else if (!l) o.activeMenuItem = o.firstMenuItem;
        else {
          let s = (i = o.getMenuItemColumn(l)) != null ? i : -1;
          if (s >= 0 && s < ((r = o.columnCount) != null ? r : 1) - 1) {
            let u = o.nextMenuItem(1);
            u && (o.activeMenuItem = u);
          }
        }
        break;
      case "ArrowLeft":
        if (o === this.rootMenu) l || (o.activeMenuItem = o.firstMenuItem);
        else if ((l && (a = o.getMenuItemColumn(l)) != null ? a : -1) <= 0 || !l) {
          o.hide();
          let s = o.parentMenu.activeMenuItem;
          if (s) {
            let { element: u } = s;
            u == null || u.focus(), u == null || u.classList.remove("is-submenu-open");
          }
        } else {
          let s = o.nextMenuItem(-1);
          s && (o.activeMenuItem = s);
        }
        break;
      case "ArrowDown":
        o.activeMenuItem = o.nextMenuItem(o.columnCount);
        break;
      case "ArrowUp":
        o.activeMenuItem = o.nextMenuItem(-o.columnCount);
        break;
      case "Home":
      case "PageUp":
        o.activeMenuItem = o.firstMenuItem;
        break;
      case "End":
      case "PageDown":
        o.activeMenuItem = o.lastMenuItem;
        break;
      case "Backspace":
        if (this.typingBuffer && (this.typingBuffer = this.typingBuffer.slice(0, -1), this.typingBuffer)) {
          clearTimeout(this.typingBufferResetTimer);
          let s = o.findMenuItem(this.typingBuffer);
          s && (o.activeMenuItem = s), this.typingBufferResetTimer = setTimeout(() => {
            this.typingBuffer = "";
          }, 500);
        }
        break;
      default:
        if (ha(t)) {
          isFinite(this.typingBufferResetTimer) && clearTimeout(this.typingBufferResetTimer), this.typingBuffer += t.key;
          let s = o.findMenuItem(this.typingBuffer);
          s && (o.activeMenuItem = s), this.typingBufferResetTimer = setTimeout(() => {
            this.typingBuffer = "";
          }, 500);
        } else n = !1;
    }
    n && (t.preventDefault(), t.stopPropagation());
  }
  handleEvent(t) {
    if (t.type === "keydown") this.handleKeydownEvent(t);
    else if (t.type === "keyup") this.handleKeyupEvent(t);
    else if (t.type === "pointermove") this.lastMoveEvent = t;
    else if (t.type === "pointerup") Number.isFinite(this.rootMenu._openTimestamp) && Date.now() - this.rootMenu._openTimestamp < 120 ? this.state = "modal" : this.state === "modal" && t.target === this.scrim && this.hide();
    else if (t.type === "contextmenu") {
      t.preventDefault(), t.stopPropagation();
      return;
    }
    super.handleEvent(t);
  }
  dispatchEvent(t) {
    return this._host ? this._host.dispatchEvent(t) : !0;
  }
  get host() {
    return this._host;
  }
  get scrim() {
    return tt.element;
  }
  connectScrim(t) {
    let i = this.scrim;
    i.addEventListener("pointerup", this, !0), i.addEventListener("contextmenu", this), i.addEventListener("keydown", this), i.addEventListener("keyup", this), i.addEventListener("pointermove", this), tt.open({ root: t, onDismiss: () => this.hide() });
  }
  disconnectScrim() {
    let t = this.scrim;
    t.removeEventListener("pointerup", this, !0), t.removeEventListener("contextmenu", this), t.removeEventListener("keydown", this), t.removeEventListener("keyup", this), t.removeEventListener("pointermove", this), tt.state === "open" && tt.scrim.close();
  }
  get rootMenu() {
    return this;
  }
  show(t) {
    return this._onDismiss = t == null ? void 0 : t.onDismiss, t != null && t.modifiers && (this.modifiers = t.modifiers), this.updateState(), this.connectScrim(t == null ? void 0 : t.target), super.show(y(f({}, t), { container: this.scrim })) ? (this._openTimestamp = Date.now(), this.state = "open", !0) : (this.disconnectScrim(), !1);
  }
  hide() {
    this.cancelDelayedOperation(), this.state !== void 0 && (this.state !== "closed" && (this.activeMenuItem = null, tt.element.parentElement.focus(), super.hide(), this.state = "closed", this.disconnectScrim()), this._onDismiss && (this._onDismiss(), this._onDismiss = void 0));
  }
  scheduleOperation(t) {
    this.cancelDelayedOperation();
    let i = Kp.SUBMENU_DELAY;
    if (i <= 0) {
      t();
      return;
    }
    this.hysteresisTimer = setTimeout(() => {
      this.hysteresisTimer = 0, t();
    }, i);
  }
  cancelDelayedOperation() {
    this.hysteresisTimer && (clearTimeout(this.hysteresisTimer), this.hysteresisTimer = 0);
  }
};
zp.SUBMENU_DELAY = 120;
var M0 = zp;
function $p(e) {
  return cs(e) ? !1 : typeof e.label == "function" || typeof e.ariaLabel == "function" || typeof e.tooltip == "function" || (kt(e) || hr(e)) && (typeof e.enabled == "function" || typeof e.visible == "function") || kt(e) && typeof e.checked == "function" ? !0 : hr(e) ? e.submenu.some($p) : !1;
}
var co = class {
};
co.DELAY = 300, co.MAX_DISTANCE = 10;
function D4(e) {
  return new Promise((t, i) => {
    let r = io(e);
    r || t(!1);
    let a = r, n = setTimeout(() => {
      o.abort(), t(C4(a, r) < co.MAX_DISTANCE);
    }, co.DELAY), o = new AbortController(), l = o.signal;
    for (let s of ["pointermove", "pointerup", "pointercancel"]) window.addEventListener(s, (u) => {
      if (u.type === "pointerup" || u.type === "pointercancel") clearTimeout(n), o.abort(), t(!1);
      else if (u.type === "pointermove") {
        let c = io(u);
        c && (a = c);
      }
    }, { passive: !0, signal: l });
  });
}
async function S0(e, t, i) {
  if (e.defaultPrevented) return !1;
  if (e.type === "contextmenu") {
    let r = e;
    if (e.preventDefault(), e.stopPropagation(), i.show({ target: t, location: io(r), modifiers: Ai(r) })) return !0;
  }
  if (e.type === "keydown") {
    let r = e;
    if (r.code === "ContextMenu" || r.code === "F10" && r.shiftKey) {
      let a = t == null ? void 0 : t.getBoundingClientRect();
      if (C0(t) && a && i.show({ target: t, location: { x: Math.ceil(a.left + a.width / 2), y: Math.ceil(a.top + a.height / 2) }, modifiers: Ai(r) })) return e.preventDefault(), e.stopPropagation(), !0;
    }
  }
  if (e.type === "pointerdown" && e.pointerType !== "mouse" && e.button === 0) {
    let r = e.target;
    for (; r && t !== r; ) r = r.parentNode;
    if (!r || !i.visible) return !1;
    let a = io(e);
    if (await D4(e)) return i.state !== "closed" || !C0(t) ? !1 : (i.show({ target: t, location: a }), !0);
  }
  return !1;
}
function C0(e) {
  return e.dispatchEvent(new Event("contextmenu", { cancelable: !0 }));
}
var st = { "\\ne": "≠", "\\neq": "≠", "−": "-", "-": "-", "\\alpha": "alpha", "\\beta": "beta", "\\gamma": "gamma", "\\delta": "delta", "\\epsilon": "epsilon", "\\varepsilon": "varepsilon", "\\zeta": "zeta", "\\eta": "eta", "\\theta": "theta", "\\vartheta": "vartheta", "\\iota": "iota", "\\kappa": "kappa", "\\lambda": "lambda", "\\mu": "mu", "\\nu": "nu", "\\xi": "xi", "\\pi": "pi", "\\rho": "rho", "\\sigma": "sigma", "\\tau": "tau", "\\upsilon": "upsilon", "\\phi": "phi", "\\varphi": "varphi", "\\chi": "chi", "\\psi": "psi", "\\omega": "omega", "\\Gamma": "Gamma", "\\Delta": "Delta", "\\Theta": "Theta", "\\Lambda": "Lambda", "\\Xi": "Xi", "\\Pi": "Pi", "\\Sigma": "Sigma", "\\Phi": "Phi", "\\Psi": "Psi", "\\Omega": "Omega", "\\exponentialE": "e", "\\imaginaryI": "i", "\\imaginaryJ": "j", "\\!": " ", "\\,": " ", "\\:": " ", "\\>": " ", "\\;": " ", "\\enskip": " ", "\\enspace": " ", "\\qquad": " ", "\\quad": " ", "\\infty": "oo", "\\R": "RR", "\\mathbb{R}": "RR", "\\N": "NN", "\\mathbb{N}": "NN", "\\Z": "ZZ", "\\mathbb{Z}": "ZZ", "\\Q": "QQ", "\\mathbb{Q}": "QQ", "\\C": "CC", "\\mathbb{C}": "CC", "\\emptyset": "O/", "\\varnothing": "O/", "\\varDelta": "Delta", "\\varTheta": "Theta", "\\varLambda": "Lambda", "\\varXi": "Xi", "\\varPi": "Pi", "\\varSigma": "Sigma", "\\varUpsilon": "Upsilon", "\\varPhi": "Phi", "\\varPsi": "Psi", "\\varOmega": "Omega" }, Xr = { "\\pm": "+-", "\\colon": " : ", "\\sum": " sum ", "\\prod": " prod ", "\\bigcap": " nnn ", "\\bigcup": " uuu ", "\\int": " int ", "\\oint": " oint ", "\\ge": ">=", "\\le": "<=", "\\ne": "!=", "\\neq": "!=", "\\lt": "<", "\\gt": ">", "\\gets": "<-", "\\to": "->", "\\land": " and ", "\\lor": " or ", "\\lnot": " not ", "\\forall": " AA ", "\\exists": " EE ", "\\in": " in ", "\\notin": " !in ", "\\mapsto": "|->", "\\implies": "=>", "\\iff": "<=>", "\\cdot": " * ", "\\ast": " ** ", "\\star": " *** ", "\\times": " * ", "\\div": " -: ", "\\ltimes": " |>< ", "\\rtimes": " ><| ", "\\bowtie": " |><| ", "\\circ": "@" }, An = { "\\vert": "|", "\\Vert": "||", "\\mid": "|", "\\lbrack": "[", "\\rbrack": "]", "\\lbrace": "{", "\\rbrace": "}", "\\lparen": "(", "\\rparen": ")", "\\langle": "(:", "\\rangle": ":)" };
function E4(e) {
  let t = "";
  for (let i of e) {
    let r = t[t.length - 1];
    r !== void 0 && (/\d$/.test(r) && /^\d/.test(i) || /[a-zA-Z]$/.test(r) && /^[a-zA-Z]/.test(i)) && (t += " "), t += i;
  }
  return t;
}
function oe(e, t) {
  var i, r, a, n, o, l, s, u, c, d, h, p, m, b, v, g, w, A, L;
  if (!e) return "";
  if (xe(e)) {
    if (e.length === 0) return "";
    if (e[0].mode === "latex") return e.map((x) => oe(x)).join("");
    if (e[0].mode === "text") {
      let x = 0, $ = "";
      for (; ((i = e[x]) == null ? void 0 : i.mode) === "text"; ) $ += e[x].body ? oe(e[x].body, t) : e[x].value, x++;
      return t != null && t.plain ? $ + oe(e.slice(x), t) : `"${$}" ${oe(e.slice(x))}`;
    }
    let F = 0, j = [];
    for (; ((r = e[F]) == null ? void 0 : r.mode) === "math"; ) {
      let x = "";
      for (; ((a = e[F]) == null ? void 0 : a.type) === "mord" && /\d/.test(e[F].value); ) x += e[F++].value;
      x ? j.push(x) : j.push(oe(e[F++], t));
    }
    return j.push(oe(e.slice(F), t)), E4(j);
  }
  if (e.mode === "text") return t != null && t.plain ? e.value : `"${e.value}"`;
  let k = "", { command: _ } = e, C;
  if (_ === "\\placeholder") return `(${oe(e.body, t)})`;
  let D = M.serialize([e], { expandMacro: !1, defaultMode: "math" });
  switch (e.type) {
    case "accent":
      let F = { "\\vec": "vec", "\\dot": "dot", "\\ddot": "ddot", "\\bar": "bar", "\\hat": "hat", "\\acute": "acute;", "\\grave": "grave", "\\tilde": "tilde", "\\breve": "breave", "\\check": "check" }[_];
      k = `${F ?? ""} ${oe(e.body, t)} `;
      break;
    case "first":
      return "";
    case "latexgroup":
      return e.body.map((x) => x.value).join("");
    case "group":
    case "root":
      k = (n = st[_]) != null ? n : oe(e.body, t);
      break;
    case "genfrac":
      {
        let x = e;
        (x.leftDelim || x.rightDelim) && (k = x.leftDelim === "." || !x.leftDelim ? "{:" : x.leftDelim), x.hasBarLine ? (k += "(", k += oe(x.above, t), k += ")/(", k += oe(x.below, t), k += ")") : (k += "((", k += oe(x.above, t), k += ") choose (", k += oe(x.below, t), k += "))"), (x.leftDelim || x.rightDelim) && (k += x.rightDelim === "." || !x.rightDelim ? "{:" : x.rightDelim);
      }
      break;
    case "surd":
      e.hasEmptyBranch("above") ? k += `sqrt(${oe(e.body, t)})` : k += `root(${oe(e.above, t)})(${oe(e.body, t)})`;
      break;
    case "latex":
      k = e.value;
      break;
    case "leftright":
      {
        let x = e, $ = x.leftDelim;
        $ && An[$] && ($ = An[$]), k += $ === "." || !$ ? "{:" : $, k += oe(x.body, t);
        let U = x.matchingRightDelim();
        U && An[U] && (U = An[U]), k += U === "." || !U ? ":}" : U;
      }
      break;
    case "sizeddelim":
    case "delim":
      k = e.value;
      break;
    case "overlap":
      break;
    case "overunder":
      break;
    case "mord":
      if (st[D]) return st[D];
      k = (s = (l = (o = st[_]) != null ? o : _) != null ? l : _) != null ? s : typeof e.value == "string" ? e.value : "", k.startsWith("\\") && (k += " "), C = _ ? _.match(/{?\\char"([\dabcdefABCDEF]+)}?/) : null, C ? k = String.fromCodePoint(Number.parseInt("0x" + C[1])) : k.length > 0 && k.startsWith("\\") && (k = typeof e.value == "string" ? e.value.charAt(0) : e.command), k = A4(k, e.style);
      break;
    case "mbin":
    case "mrel":
    case "minner":
      k = (d = (c = (u = st[D]) != null ? u : st[_]) != null ? c : Xr[_]) != null ? d : e.value;
      break;
    case "mopen":
    case "mclose":
      k = e.value;
      break;
    case "mpunct":
      k = (h = Xr[_]) != null ? h : _;
      break;
    case "mop":
    case "operator":
    case "extensible-symbol":
      e.value !== "​" && (Xr[_] ? k = Xr[_] : k = _ === "\\operatorname" ? oe(e.body, t) : (p = e.value) != null ? p : _, k += " ");
      break;
    case "array":
      let j = e.environmentName;
      if (e.isMultiline) k = e.rows.map((x) => x.map(($) => oe($, t)).join("")).join(`
`);
      else {
        let x = (m = { bmatrix: ["[", "]"], "bmatrix*": ["[", "]"] }[j]) != null ? m : ["(", ")"], $ = [], U = e.rows;
        for (let R of U) {
          let H = [];
          for (let V of R) H.push(oe(V, t));
          $.push(x[0] + H.join(",") + x[1]);
        }
        let K = (b = { bmatrix: ["[", "]"], "bmatrix*": ["[", "]"], cases: ["{", ":}"] }[j]) != null ? b : ["(", ")"];
        k = K[0] + $.join(",") + K[1];
      }
      break;
    case "box":
      break;
    case "spacing":
      k = (g = (v = st[D]) != null ? v : st[_]) != null ? g : " ";
      break;
    case "enclose":
      k = "(" + oe(e.body, t) + ")";
      break;
    case "space":
      k = " ";
      break;
    case "subsup":
      k = "";
      break;
    case "macro":
      k = (L = (A = (w = st[D]) != null ? w : st[_]) != null ? A : Xr[_]) != null ? L : oe(e.body, t);
      break;
  }
  if (!e.hasEmptyBranch("subscript")) {
    k += "_";
    let F = oe(e.subscript, t);
    k += F.length !== 1 ? `(${F})` : F;
  }
  if (!e.hasEmptyBranch("superscript")) {
    k += "^";
    let F = oe(e.superscript, t);
    k += F.length !== 1 ? `(${F})` : F;
  }
  return k;
}
function A4(e, t) {
  if (!t) return e;
  let i = e;
  return t.variant === "double-struck" && (i = `bbb "${i}"`), t.variant === "script" && (i = `cc "${i}"`), t.variant === "fraktur" && (i = `fr "${i}"`), t.variant === "sans-serif" && (i = `sf "${i}"`), t.variant === "monospace" && (i = `tt "${i}"`), t.variantStyle === "bold" && (i = `bb "${i}"`), t.color ? `color({${t.color}})(${i})` : i;
}
function he(e, t) {
  var i;
  let r = y(f({}, Cs()), { renderPlaceholder: () => new B(160, { maxFontSize: 1 }) });
  if (t != null && t.letterShapeStyle && (t == null ? void 0 : t.letterShapeStyle) !== "auto" && (r.letterShapeStyle = t.letterShapeStyle), t != null && t.macros) {
    let u = po(t == null ? void 0 : t.macros);
    r.getMacro = (c) => mo(c, u);
  }
  t != null && t.registers && (r.registers = f(f({}, r.registers), t.registers));
  let a = (i = t == null ? void 0 : t.defaultMode) != null ? i : "math", n = "math", o = "displaystyle";
  a === "inline-math" ? o = "textstyle" : a === "math" ? o = "displaystyle" : a === "text" && (o = "textstyle", n = "text");
  let l = new W({ from: r }), s = new M({ type: "root", mode: n, body: Ae(e, { context: l, parseMode: n, mathstyle: o }) }).render(l);
  return s ? (fo(xa(s, l)), go(s, { classes: "ML__latex" }).toMarkup()) : "";
}
function wb(e, t) {
  let i = f({}, Cs());
  if (t != null && t.macros) {
    let r = po(t.macros);
    i.getMacro = (a) => mo(a, r);
  }
  return Ph(e, { context: i });
}
function Op(e, t = {}) {
  return X(Ae(e, { parseMode: "math", args: () => "", mathstyle: "displaystyle" }), t);
}
function Pp(e) {
  let t = Ae(e, { parseMode: "math", mathstyle: "displaystyle" });
  return $i(t);
}
function kb(e, t = "math") {
  return oe(new M({ type: "root", body: Ae(e, { parseMode: t }) }));
}
function B4(e) {
  return ca(e, { format: "ascii-math" })[1];
}
function ds(e) {
  if (typeof e == "string") {
    let t = T4(e);
    if (!t) throw new Error(`Invalid color: ${e}`);
    return t;
  }
  return "C" in e ? z4(e) : "a" in e ? Ip(e) : e;
}
function yr(e) {
  return e < 0 ? 0 : e > 255 ? 255 : Math.round(e);
}
function T4(e) {
  if (!e || e[0] !== "#") return;
  e = e.slice(1);
  let t;
  return e.length <= 4 ? (t = { r: parseInt(e[0] + e[0], 16), g: parseInt(e[1] + e[1], 16), b: parseInt(e[2] + e[2], 16) }, e.length === 4 && (t.a = parseInt(e[3] + e[3], 16) / 255)) : (t = { r: parseInt(e[0] + e[1], 16), g: parseInt(e[2] + e[3], 16), b: parseInt(e[4] + e[5], 16) }, e.length === 8 && (t.a = parseInt(e[6] + e[7], 16) / 255)), typeof (t == null ? void 0 : t.a) > "u" && (t.a = 1), t;
}
function hs(e) {
  let [t, i, r] = [e.L, e.C, e.H], a = r * Math.PI / 180, n = { L: t, a: i * Math.cos(a), b: i * Math.sin(a) };
  return e.alpha !== void 0 && (n.alpha = e.alpha), n;
}
function F4(e) {
  let [t, i, r] = [e.L, e.a, e.b], a = Math.sqrt(i * i + r * r), n = Math.atan2(r, i) * 180 / Math.PI, o = { L: t, C: a, H: n };
  return e.alpha !== void 0 && (o.alpha = e.alpha), o;
}
function Ll(e) {
  let [t, i, r] = [e.L, e.a, e.b], a = Math.pow(0.9999999984505198 * t + 0.39633779217376786 * i + 0.2158037580607588 * r, 3), n = Math.pow(1.00000000888176 * t - 0.10556134232365635 * i - 0.0638541747717059 * r, 3), o = Math.pow(t * 1.000000054672411 - 0.0894841820949657 * i - 1.2914855378640917 * r, 3), l = 4.076741661347994 * a - 3.307711590408193 * n + 0.230969928729428 * o, s = -1.2684380040921763 * a + 2.6097574006633715 * n - 0.3413193963102197 * o, u = -0.004196086541837188 * a - 0.7034186144594493 * n + 1.7076147009309444 * o, c = (d) => {
    let h = Math.abs(d);
    return h <= 31308e-7 ? d * 12.92 : (Math.sign(d) || 1) * (1.055 * Math.pow(h, 1 / 2.4) - 0.055);
  };
  return [c(l), c(s), c(u)];
}
function Dl(e) {
  let [t, i, r] = e;
  return t >= 0 && t <= 1 && i >= 0 && i <= 1 && r >= 0 && r <= 1;
}
function El(e, t) {
  let [i, r, a] = e;
  return i = yr(i * 255), r = yr(r * 255), a = yr(a * 255), t !== void 0 ? { r: i, g: r, b: a, alpha: t } : { r: i, g: r, b: a };
}
function Ip(e) {
  let [t, i, r] = Ll(e);
  if (Dl([t, i, r])) return El([t, i, r], e.alpha);
  let a = F4(e);
  if (a.C = 0, [t, i, r] = Ll(hs(a)), !Dl([t, i, r])) return El([t, i, r], e.alpha);
  let n = 0, o = e.L, l = (n + o) / 2;
  a.C = l;
  let s = 0.36 / Math.pow(2, 12);
  for (; o - n > s; ) l = (n + o) / 2, a.C = l, [t, i, r] = Ll(hs(a)), Dl([t, i, r]) ? n = l : o = l;
  return El([t, i, r], e.alpha);
}
function z4(e) {
  return Ip(hs(e));
}
function L0(e, t) {
  let i = ds(e), r = ds(t), a = 0.56, n = 0.57, o = 0.62, l = 0.65, s = 0.022, u = 1.414, c = 0.1, d = 5e-4, h = 1.14, p = 0.027, m = 1.14, b = 0.027;
  function v(C) {
    return C >= s ? C : C + (s - C) ** u;
  }
  function g(C) {
    return (C < 0 ? -1 : 1) * Math.pow(Math.abs(C), 2.4);
  }
  let w = v(g(r.r / 255) * 0.2126729 + g(r.g / 255) * 0.7151522 + g(r.b / 255) * 0.072175), A = v(g(i.r / 255) * 0.2126729 + g(i.g / 255) * 0.7151522 + g(i.b / 255) * 0.072175), L, k, _;
  return Math.abs(A - w) < d ? k = 0 : A > w ? (L = A ** a - w ** n, k = L * h) : (L = A ** l - w ** o, k = L * m), Math.abs(k) < c ? _ = 0 : k > 0 ? _ = k - b : _ = k + p, _ * 100;
}
function Np(e, t, i) {
  i != null || (i = "#fff"), t != null || (t = "#000");
  let r = L0(e, i), a = L0(e, t);
  return Math.abs(r) > Math.abs(a) ? i : t;
}
function K4(e) {
  let t = ds(e), i = ((1 << 24) + (yr(t.r) << 16) + (yr(t.g) << 8) + yr(t.b)).toString(16).slice(1);
  return t.alpha !== void 0 && t.alpha < 1 && (i += ("00" + Math.round(t.alpha * 255).toString(16)).slice(-2)), i[0] === i[1] && i[2] === i[3] && i[4] === i[5] && i[6] === i[7] && (i = i[0] + i[2] + i[4] + (t.alpha !== void 0 && t.alpha < 1 ? i[6] : "")), "#" + i;
}
function te(e) {
  let t = Rp(e), i = "";
  for (let r of t) {
    if (typeof r.value != "string") return "";
    i += r.value;
  }
  return i;
}
function Rp(e) {
  let t = e.model.selection.ranges;
  if (t.length !== 1) return [];
  let i = e.model.getAtoms(t[0]);
  return i.length === 1 && i[0].isRoot && (i = i[0].children), i.filter((r) => r.type !== "first");
}
function $4(e, t) {
  let i = Rp(e);
  if (i.length !== 1) return !1;
  let r = Jl[t];
  return r ? !!r.test(i[0].value) : !1;
}
function O4(e) {
  return [Bl(e, "double-struck", "mathbb", "tooltip.blackboard"), Bl(e, "fraktur", "mathfrak", "tooltip.fraktur"), Bl(e, "calligraphic", "mathcal", "tooltip.caligraphic"), Tl(e, "up", "mathrm", "tooltip.roman-upright"), Tl(e, "bold", "bm", "tooltip.bold"), Tl(e, "italic", "mathit", "tooltip.italic")];
}
function P4(e) {
  return [{ id: "accent-vec", class: "ML__center-menu", label: () => he(`\\vec{${te(e)}}`), visible: () => te(e).length === 1, onMenuSelect: () => e.insert("\\vec{#@}", { selectionMode: "item" }) }, { id: "accent-overrightarrow", class: "ML__center-menu", label: () => he(`\\overrightarrow{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\overrightarrow{#@}", { selectionMode: "item" }) }, { id: "accent-overleftarrow", class: "ML__center-menu", label: () => he(`\\overleftarrow{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\overleftarrow{#@}", { selectionMode: "item" }) }, { id: "accent-dot", class: "ML__center-menu", label: () => he(`\\dot{${te(e)}}`), visible: () => te(e).length === 1, onMenuSelect: () => e.insert("\\dot{#@}", { selectionMode: "item" }) }, { id: "accent-ddot", class: "ML__center-menu", label: () => he(`\\ddot{${te(e)}}`), visible: () => te(e).length === 1, onMenuSelect: () => e.insert("\\ddot{#@}", { selectionMode: "item" }) }, { id: "accent-bar", class: "ML__center-menu", label: () => he(`\\bar{${te(e)}}`), visible: () => te(e).length === 1, onMenuSelect: () => e.insert("\\bar{#@}", { selectionMode: "item" }) }, { id: "accent-overline", class: "ML__center-menu", label: () => he(`\\overline{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\overline{#@}", { selectionMode: "item" }) }, { id: "accent-overgroup", class: "ML__center-menu", label: () => he(`\\overgroup{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\overgroup{#@}", { selectionMode: "item" }) }, { id: "accent-overbrace", class: "ML__center-menu", label: () => he(`\\overbrace{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\overbrace{#@}", { selectionMode: "item" }) }, { id: "accent-underline", class: "ML__center-menu", label: () => he(`\\underline{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\underline{#@}", { selectionMode: "item" }) }, { id: "accent-undergroup", class: "ML__center-menu", label: () => he(`\\undergroup{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\undergroup{#@}", { selectionMode: "item" }) }, { id: "accent-underbrace", class: "ML__center-menu", label: () => he(`\\underbrace{${te(e)}}`), visible: () => te(e).length > 0, onMenuSelect: () => e.insert("\\underbrace{#@}", { selectionMode: "item" }) }];
}
function I4(e) {
  return [{ id: "decoration-boxed", label: () => he(`\\boxed{${e.getValue(e.model.selection)}}}`), onMenuSelect: () => e.insert("\\boxed{#@}", { selectionMode: "item" }) }, { id: "decoration-red-box", label: () => he(`\\bbox[5px, border: 2px solid red]{${e.getValue(e.model.selection)}}`), onMenuSelect: () => e.insert("\\bbox[5px, border: 2px solid red]{#@}", { selectionMode: "item" }) }, { id: "decoration-dashed-black-box", label: () => he(`\\bbox[5px, border: 2px dashed black]{${e.getValue(e.model.selection)}}`), onMenuSelect: () => e.insert("\\bbox[5px, border: 2px dashed black]{#@}", { selectionMode: "item" }) }];
}
function N4(e) {
  let t = [];
  for (let i of Object.keys(Bi)) t.push({ id: `background-color-${i}`, class: (K4(Np(Bi[i])) === "#000" ? "dark-contrast" : "light-contrast") + " menu-swatch", label: `<span style="background:${Bi[i]} "></span>`, ariaLabel: () => {
    var r;
    return (r = P(i)) != null ? r : i;
  }, checked: () => {
    var r;
    return (r = { some: "mixed", all: !0 }[e.queryStyle({ backgroundColor: i })]) != null ? r : !1;
  }, onMenuSelect: () => e.applyStyle({ backgroundColor: i }, { operation: "toggle" }) });
  return t;
}
function R4(e) {
  let t = [];
  for (let i of Object.keys(Ti)) t.push({ id: `color-${i}`, class: (Np(Ti[i]) === "#000" ? "dark-contrast" : "light-contrast") + " menu-swatch", label: `<span style="background:${Ti[i]} "></span>`, ariaLabel: () => {
    var r;
    return (r = P(i)) != null ? r : i;
  }, checked: () => {
    var r;
    return (r = { some: "mixed", all: !0 }[e.queryStyle({ color: i })]) != null ? r : !1;
  }, onMenuSelect: () => e.applyStyle({ color: i }, { operation: "toggle" }) });
  return t;
}
var q4 = class extends Tp {
  constructor(e, t, i, r) {
    super(e, t), this.row = i, this.col = r;
  }
  set active(e) {
    let t = this.parentMenu.children;
    if (e) for (let i of t) i.element.classList.toggle("active", i.row <= this.row && i.col <= this.col);
    else for (let i of t) i.element.classList.remove("active");
  }
};
function V4(e) {
  let t = [];
  for (let i = 1; i <= 5; i++) for (let r = 1; r <= 5; r++) t.push({ id: `insert-matrix-${i}x${r}`, onCreate: (a, n) => new q4(a, n, i, r), label: "☐", tooltip: () => P("tooltip.row-by-col", i, r), data: { row: i, col: r }, onMenuSelect: () => {
    e.insert(`\\begin{pmatrix}${Array(i).fill(Array(r).fill("#?").join(" & ")).join("\\\\")}\\end{pmatrix}`, { selectionMode: "item" });
  } });
  return t;
}
function j4(e) {
  return [{ label: () => P("menu.array.add row above"), id: "add-row-above", onMenuSelect: () => e.executeCommand("addRowBefore"), keyboardShortcut: "shift+alt+[Return]", visible: () => {
    if (!e.isSelectionEditable || !_i(e)) return !1;
    let [t] = Wt(e), [i] = ar(e);
    return t !== i;
  } }, { label: () => P("menu.array.add row below"), id: "add-row-below", onMenuSelect: () => e.executeCommand("addRowAfter"), keyboardShortcut: "alt+[Return]", visible: () => {
    if (!e.isSelectionEditable || !_i(e)) return !1;
    let [t] = Wt(e), [i] = ar(e);
    return t !== i;
  } }, { label: () => P("menu.array.add column before"), id: "add-column-before", onMenuSelect: () => e.executeCommand("addColumnBefore"), visible: () => {
    if (!e.isSelectionEditable || !_i(e)) return !1;
    let [t, i] = Wt(e), [r, a] = ar(e);
    return i !== a;
  }, keyboardShortcut: "shift+alt+[Tab]", enabled: () => {
    let t = e.model.parentEnvironment;
    if (!t) return !1;
    let [i] = Al(e);
    return i < t.maxColumns;
  } }, { label: () => P("menu.array.add column after"), id: "add-column-after", onMenuSelect: () => e.executeCommand("addColumnAfter"), keyboardShortcut: "alt+[Tab]", visible: () => {
    if (!e.isSelectionEditable || !_i(e)) return !1;
    let [t, i] = Wt(e), [r, a] = ar(e);
    return i !== a;
  } }, { type: "divider" }, { label: () => P("menu.array.delete row"), id: "delete-row", onMenuSelect: () => e.executeCommand("removeRow"), enabled: () => {
    let [t] = Wt(e), [i] = Al(e);
    return i > t;
  }, visible: () => {
    if (!e.isSelectionEditable || !_i(e)) return !1;
    let [t] = Wt(e), [i] = ar(e);
    return t !== i;
  } }, { label: () => P("menu.array.delete column"), id: "delete-column", onMenuSelect: () => e.executeCommand("removeColumn"), enabled: () => {
    let [t, i] = Wt(e), [r, a] = Al(e);
    return a > i;
  }, visible: () => {
    if (!e.isSelectionEditable || !_i(e)) return !1;
    let [t, i] = Wt(e), [r, a] = ar(e);
    return i !== a;
  } }, { type: "divider" }, { label: () => P("menu.borders"), visible: () => (H4(e) || _i(e)) && e.isSelectionEditable, submenu: [{ label: " ⋱ ", id: "environment-no-border", onMenuSelect: () => Jr(e, "matrix") }, { label: "(⋱)", id: "environment-parentheses", onMenuSelect: () => Jr(e, "pmatrix") }, { label: "[⋱]", id: "environment-brackets", onMenuSelect: () => Jr(e, "bmatrix") }, { label: "|⋱|", id: "environment-bar", onMenuSelect: () => Jr(e, "vmatrix") }, { label: "{⋱}", id: "environment-braces", onMenuSelect: () => Jr(e, "Bmatrix") }], submenuClass: "border-submenu" }, { type: "divider" }, { label: () => P("menu.insert matrix"), id: "insert-matrix", visible: () => e.isSelectionEditable, submenu: V4(e), submenuClass: "insert-matrix-submenu", columnCount: 5 }, { type: "divider" }, { label: () => P("menu.insert"), id: "insert", submenu: W4(e) }, { type: "divider" }, { label: () => P("menu.mode"), id: "mode", visible: () => e.isSelectionEditable && e.model.selectionIsCollapsed, submenu: [{ label: () => P("menu.mode-math"), id: "mode-math", onMenuSelect: () => {
    ni(e, "accept-all"), e.executeCommand(["switchMode", "math"]);
  }, checked: () => e.model.mode === "math" }, { label: () => P("menu.mode-text"), id: "mode-text", onMenuSelect: () => {
    ni(e, "accept-all"), e.executeCommand(["switchMode", "text"]);
  }, checked: () => e.model.mode === "text" }, { label: () => P("menu.mode-latex"), id: "mode-latex", onMenuSelect: () => e.executeCommand(["switchMode", "latex"]), checked: () => e.model.mode === "latex" }] }, { type: "divider" }, { label: () => P("menu.font-style"), id: "variant", visible: () => e.isSelectionEditable, submenu: O4(e), submenuClass: "variant-submenu" }, { label: () => P("menu.color"), id: "color", visible: () => e.isSelectionEditable, submenu: R4(e), columnCount: 4, submenuClass: "swatches-submenu" }, { label: () => P("menu.background-color"), id: "background-color", visible: () => e.isSelectionEditable, submenu: N4(e), columnCount: 4, submenuClass: "swatches-submenu" }, { label: () => P("menu.accent"), id: "accent", visible: () => e.isSelectionEditable, submenu: P4(e), submenuClass: "variant-submenu" }, { label: () => P("menu.decoration"), id: "decoration", visible: () => e.isSelectionEditable && te(e).length > 0, submenu: I4(e), submenuClass: "variant-submenu" }, { type: "divider" }, { label: () => P("menu.cut"), id: "cut", onMenuSelect: () => e.executeCommand("cutToClipboard"), visible: () => !e.options.readOnly && e.isSelectionEditable, keyboardShortcut: "meta+X" }, { label: () => P("menu.copy"), id: "copy", submenu: [{ label: () => P("menu.copy-as-latex"), id: "copy-latex", onMenuSelect: () => Y.copyToClipboard(e, "latex"), keyboardShortcut: "meta+C" }, { label: () => P("menu.copy-as-typst"), id: "copy-latex", onMenuSelect: () => Y.copyToClipboard(e, "typst") }, { label: () => P("menu.copy-as-ascii-math"), id: "copy-ascii-math", onMenuSelect: () => Y.copyToClipboard(e, "ascii-math") }, { label: () => P("menu.copy-as-mathml"), id: "copy-math-ml", onMenuSelect: () => Y.copyToClipboard(e, "math-ml") }] }, { label: () => P("menu.paste"), id: "paste", onMenuSelect: () => e.executeCommand("pasteFromClipboard"), visible: () => e.hasEditableContent, keyboardShortcut: "meta+V" }, { label: () => P("menu.select-all"), id: "select-all", keyboardShortcut: "meta+A", onMenuSelect: () => e.executeCommand("selectAll") }];
}
function _i(e) {
  var t, i;
  let r = (i = (t = e.model.parentEnvironment) == null ? void 0 : t.environmentName) != null ? i : "";
  return ["array", "matrix", "pmatrix", "bmatrix", "vmatrix", "Bmatrix", "cases", "dcases", "rcases"].includes(r);
}
function H4(e) {
  let t = e.model.at(e.model.position);
  if (t.type !== "array") return !1;
  let i = t.environmentName;
  return ["matrix", "pmatrix", "bmatrix", "vmatrix", "Bmatrix"].includes(i);
}
function Al(e) {
  var t;
  let i = (t = e.model.parentEnvironment) == null ? void 0 : t.rows;
  return i ? [i.length, i.reduce((r, a) => Math.max(r, a.length), 0)] : [0, 0];
}
function Wt(e) {
  let t = e.model.parentEnvironment;
  return t ? [t.minRows, t.minColumns] : [0, 0];
}
function ar(e) {
  let t = e.model.parentEnvironment;
  return t ? [t.maxRows, t.maxColumns] : [0, 0];
}
function Jr(e, t) {
  ko(e), e.flushInlineShortcutBuffer(), _p(e.model, t), ue(e);
}
function Bl(e, t, i, r) {
  return { id: `variant-${t}`, label: () => {
    var a;
    return te(e).length < 12 ? he(`\\${i}{${te(e)}}`) : (a = P(r)) != null ? a : r;
  }, class: "ML__xl", tooltip: () => {
    var a;
    return (a = P(r)) != null ? a : r;
  }, visible: () => $4(e, t), checked: () => {
    var a;
    return (a = { some: "mixed", all: !0 }[e.queryStyle({ variant: t })]) != null ? a : !1;
  }, onMenuSelect: () => e.applyStyle({ variant: t }, { operation: "toggle" }) };
}
function Tl(e, t, i, r) {
  return { id: `variant-style-${t}`, label: () => {
    var a;
    let n = te(e);
    return n.length > 0 && n.length < 12 ? he(`\\${i}{${te(e)}}`) : (a = P(r)) != null ? a : r;
  }, class: () => {
    let a = te(e);
    return a.length > 0 && a.length < 12 ? "ML__xl" : "";
  }, tooltip: () => {
    var a;
    return (a = P(r)) != null ? a : r;
  }, visible: !0, checked: () => {
    var a;
    return (a = { some: "mixed", all: !0 }[e.queryStyle({ variantStyle: t })]) != null ? a : !1;
  }, onMenuSelect: () => e.applyStyle({ variantStyle: t }, { operation: "toggle" }) };
}
function W4(e) {
  return [{ label: () => Pe("abs"), id: "insert-abs", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("|#?|") }, { label: () => Pe("nth-root"), id: "insert-nth-root", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\sqrt[#?]{#?}") }, { label: () => Pe("log-base"), id: "insert-log-base", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\log_{#?}{#?}") }, { type: "heading", label: () => P("menu.insert.heading-calculus") }, { label: () => Pe("derivative"), id: "insert-derivative", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\dfrac{\\mathrm{d}}{\\mathrm{d}x}#?\\bigm|_{x=#?}") }, { label: () => Pe("nth-derivative"), id: "insert-nth-derivative", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\dfrac{\\mathrm{d}^#?}{\\mathrm{d}x^#?}#?\\bigm|_{x=#?}") }, { label: () => Pe("integral"), id: "insert-integral", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\int_#?^#?#?\\,\\mathrm{d}#?") }, { label: () => Pe("sum"), id: "insert-sum", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\sum_#?^#?#?") }, { label: () => Pe("product"), id: "insert-product", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\prod_#?^#?#?") }, { type: "heading", label: () => P("menu.insert.heading-complex-numbers") }, { label: () => Pe("modulus"), id: "insert-modulus", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\lvert#?\\rvert") }, { label: () => Pe("argument"), id: "insert-argument", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\arg(#?)") }, { label: () => Pe("real-part"), id: "insert-real-part", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\Re(#?)") }, { label: () => Pe("imaginary-part"), id: "insert-imaginary-part", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\Im(#?)") }, { label: () => Pe("conjugate"), id: "insert-conjugate", visible: () => e.isSelectionEditable, onMenuSelect: () => e.insert("\\overline{#?}") }];
}
function Pe(e) {
  return `<span class='ML__insert-template'> ${he(P(`menu.insert.${e}-template`))}</span><span class="ML__insert-label">${P(`menu.insert.${e}`)}</span>`;
}
var Te = { "\\ne": "!=", "\\neq": "!=", "−": "-", "-": "-", "\\alpha": "alpha", "\\beta": "beta", "\\gamma": "gamma", "\\delta": "delta", "\\epsilon": "epsilon.alt", "\\varepsilon": "epsilon", "\\zeta": "zeta", "\\eta": "eta", "\\theta": "theta.alt", "\\vartheta": "theta", "\\iota": "iota", "\\kappa": "kappa", "\\lambda": "lambda", "\\mu": "mu", "\\nu": "nu", "\\xi": "xi", "\\pi": "pi", "\\rho": "rho", "\\sigma": "sigma", "\\tau": "tau", "\\upsilon": "upsilon", "\\phi": "phi.alt", "\\varphi": "phi", "\\chi": "chi", "\\psi": "psi", "\\omega": "omega", "\\Gamma": "Gamma", "\\Delta": "Delta", "\\Theta": "Theta", "\\Lambda": "Lambda", "\\Xi": "Xi", "\\Pi": "Pi", "\\Sigma": "Sigma", "\\Phi": "Phi", "\\Psi": "Psi", "\\Omega": "Omega", "\\exponentialE": "e", "\\imaginaryI": "i", "\\imaginaryJ": "j", "\\!": " #h(-1em/6) ", "\\,": " thin ", "\\:": " med ", "\\>": " med ", "\\;": " thick ", "\\enskip": "space.en", "\\enspace": "space.en", "\\qquad": "space.quad space.quad", "\\quad": "space.quad", "\\infty": "infinity", "\\R": "RR", "\\mathbb{R}": "RR", "\\N": "NN", "\\mathbb{N}": "NN", "\\Z": "ZZ", "\\mathbb{Z}": "ZZ", "\\Q": "QQ", "\\mathbb{Q}": "QQ", "\\C": "CC", "\\mathbb{C}": "CC", "\\emptyset": "emptyset", "\\varnothing": "nothing", "\\varDelta": "Delta", "\\varTheta": "Theta", "\\varLambda": "Lambda", "\\varXi": "Xi", "\\varPi": "Pi", "\\varSigma": "Sigma", "\\varUpsilon": "Upsilon", "\\varPhi": "Phi", "\\varPsi": "Psi", "\\varOmega": "Omega", "\\vert": " | ", "\\Vert": " || ", "\\mid": " divides ", "\\lbrack": " bracket.l ", "\\rbrack": " bracket.r ", "\\lbrace": " brace.l ", "\\rbrace": " brace.r ", "\\lparen": " paren.l ", "\\rparen": " paren.r ", "\\langle": " angle.l ", "\\rangle": " angle.r ", "\\differentialD": " dif ", "\\diamond": " diamond.stroked.small ", "\\square": " square.stroked.small ", "\\lceil": " ceil.l ", "\\rceil": " ceil.r ", "\\lfloor": " floor.l ", "\\rfloor": " floor.r ", "\\aleph": " aleph ", "\\bet": " bet ", "\\gimel": " gimel ", "\\dalet": " dalet ", "\\mod": " mod ", "\\equiv": " equiv ", "\\subset": " subset ", "\\supset": " supset ", "\\subseteq": " subset.eq ", "\\supseteq": " supset.eq ", "\\subsetneq": " subset.neq ", "\\supsetneq": " supset.neq ", "\\supsetneqq": " supset.neq ", "\\nsubset": " subset.not ", "\\nsupset": " supset.not ", "\\nsubseteq": " subset.eq.not ", "\\nsupseteq": " supset.eq.not ", "\\approx": " approx ", "\\uparrow": " arrow.t ", "\\downarrow": " arrow.b ", "\\rightarrow": " arrow.r ", "\\leftarrow": " arrow.l ", "\\longmapsto": " mapsto.long ", "\\longmapsfrom": " arrow.l.bar.long ", "/": "\\/", "&": "&" }, D0 = { "[": " bracket.l ", "]": " bracket.r ", "{": " brace.l ", "}": " brace.r ", "(": " paren.l ", ")": " paren.r ", "<": " angle.l ", ">": " angle.r ", ".": "" }, E0 = { " bracket.l ": "[", " bracket.r ": "]", " brace.l ": "{", " brace.r ": "}", " paren.l ": "(", " paren.r ": ")", " angle.l ": " angle.l ", " angle.r ": " angle.r " }, Gr = { "\\pm": "plus.minus", "\\colon": " : ", "\\sum": " sum ", "\\prod": " product ", "\\bigcap": " inter.big ", "\\bigcup": " union.big ", "\\int": " integral ", "\\iint": " integral.double ", "\\iiint": " integral.triple ", "\\intop": " integral ", "\\oint": " integral.cont ", "\\oiint": " integral.surf ", "\\oiiint": " integral.vol ", "\\setminus": " without ", "\\vdots": " without ", "\\ddots": " dots.down ", "\\ge": ">=", "\\le": "<=", "\\ne": "!=", "\\neq": "!=", "\\lt": "<", "\\gt": ">", "\\gets": "<-", "\\to": "->", "\\land": " and ", "\\lor": " or ", "\\lnot": " not ", "\\forall": " forall ", "\\exists": " exists ", "\\in": " in ", "\\notin": " in.not ", "\\mapsto": "|->", "\\implies": "==>", "\\iff": "<==>", "\\cdot": " dot.op ", "\\ast": " * ", "\\star": " star.op ", "\\times": " times ", "\\div": " div ", "\\ltimes": " times.l ", "\\rtimes": " times.r ", "\\bowtie": " ⋈ ", "\\circ": " circle.stroked.small " }, U4 = { underarc: "underparen", underparen: "underparen", underbrace: "underbrace", underline: "underline", overarc: "overparen", overparen: "overparen", overbrace: "overbrace", overline: "overline", cancel: "cancel", displaystyle: "display", textstyle: "inline" }, X4 = { longrightarrow: (e) => `arrow.r.long^(${ie(e.above)})`, longleftarrow: (e) => `arrow.l.long^(${ie(e.above)})` };
function J4(e) {
  let t = "";
  for (let i of e) {
    let r = t[t.length - 1];
    r !== void 0 && (/\d$/.test(r) && /^\d/.test(i) || /[a-zA-Z]$/.test(r) && /^[a-zA-Z]/.test(i)) && (t += " "), t += i;
  }
  return t;
}
function ie(e) {
  var t, i, r, a, n, o, l, s, u, c, d, h, p, m, b, v, g, w, A, L, k, _, C;
  if (!e) return "";
  if (xe(e)) {
    if (e.length === 0) return "";
    if (e[0].mode === "latex") return e.map((K) => ie(K)).join("");
    if (e[0].mode === "text") {
      let K = 0, R = "";
      for (; ((t = e[K]) == null ? void 0 : t.mode) === "text"; ) R += e[K].body ? ie(e[K].body) : e[K].value, K++;
      return ` "${R}" ${ie(e.slice(K))}`;
    }
    let $ = 0, U = [];
    for (; ((i = e[$]) == null ? void 0 : i.mode) === "math"; ) {
      let K = "";
      for (; ((r = e[$]) == null ? void 0 : r.type) === "mord" && /\d/.test(e[$].value); ) K += e[$++].value;
      K ? U.push(K) : U.push(ie(e[$++]));
    }
    return U.push(ie(e.slice($))), J4(U);
  }
  if (e.mode === "text") return `"${e.value}"`;
  let D = "", { command: F } = e, j;
  if (F === "\\placeholder") return `"${ie(e.body)}"`;
  let x = M.serialize([e], { expandMacro: !0, defaultMode: "math" });
  switch (e.type) {
    case "accent":
      let $ = { "\\vec": "arrow", "\\dot": "dot", "\\ddot": "dot.double", "\\bar": "overline", "\\hat": "hat", "\\acute": "acute", "\\grave": "grave", "\\tilde": "tilde", "\\breve": "breve", "\\check": "caron" }[F];
      D = `${$ ?? ""}(${ie(e.body)}) `;
      break;
    case "first":
      return "";
    case "latexgroup":
      return e.body.map((K) => K.value).join("");
    case "group":
    case "root":
      D = (a = Te[F]) != null ? a : ie(e.body);
      break;
    case "genfrac":
      {
        let K = e;
        K.hasBarLine ? (D += "(", D += ie(K.above), D += ")/(", D += ie(K.below), D += ")") : D += `binom(${ie(K.above)}, ${ie(K.below)})`;
      }
      break;
    case "surd":
      e.hasEmptyBranch("above") ? D += `sqrt(${ie(e.body)})` : D += `root(${ie(e.above)}, ${ie(e.body)})`;
      break;
    case "latex":
      D = e.value;
      break;
    case "leftright":
      {
        let K = e, R = K.leftDelim;
        R && Te[R] && (R = Te[R]);
        let H = K.matchingRightDelim();
        H && Te[H] && (H = Te[H]), R && (R = (n = D0[R]) != null ? n : R), H && (H = (o = D0[H]) != null ? o : H), R && H ? D = `lr(${(l = E0[R]) != null ? l : R}${ie(K.body)}${(s = E0[H]) != null ? s : H})` : D = `lr(${R}${ie(K.body)}${H})`;
      }
      break;
    case "sizeddelim":
    case "delim":
      D = e.value;
      break;
    case "overlap":
      break;
    case "mord":
      if (Te[x]) return Te[x];
      D = (d = (c = (u = Te[F]) != null ? u : F) != null ? c : F) != null ? d : typeof e.value == "string" ? e.value : "", D.startsWith("\\") && (D += " "), j = F ? F.match(/{?\\char"([\dabcdefABCDEF]+)}?/) : null, j ? D = String.fromCodePoint(Number.parseInt("0x" + j[1])) : D.length > 0 && D.startsWith("\\") && (D = typeof e.value == "string" ? e.value.charAt(0) : e.command), D = G4(D, e.style), D = ` ${D} `;
      break;
    case "mbin":
    case "mrel":
    case "minner":
      D = (m = (p = (h = Te[x]) != null ? h : Te[F]) != null ? p : Gr[F]) != null ? m : e.value;
      break;
    case "mopen":
    case "mclose":
      D = (b = Te[x]) != null ? b : e.value;
      break;
    case "mpunct":
      D = (v = Gr[F]) != null ? v : F;
      break;
    case "mop":
    case "operator":
    case "extensible-symbol":
      e.value !== "​" && (Gr[F] ? D = Gr[F] : D = F === "\\operatorname" ? ie(e.body) : (g = e.value) != null ? g : F, D += " ");
      break;
    case "array":
      let U = e.environmentName;
      if (e.isMultiline) D = e.rows.map((K) => K.map((R) => ie(R)).join("")).join(`
`);
      else {
        let K = e.rows, R = K.map((V) => V.map(ie).join(", ")), H = { pmatrix: '"("', bmatrix: '"["', "bmatrix*": '"["', Bmatrix: '"{"', vmatrix: '"|"', matrix: "#none" }[U];
        H ? D = `mat(delim: ${H}, ${R.join(" ; ")})` : U === "cases" || U === "rcases" ? D = `cases(reverse: #${U === "rcases"}, ${R.join(", ")})` : U === "aligned" ? D = K.map((V) => V.map(ie).join(" & ")).join(" \\ ") : D = K.map((V) => V.map(ie).join("")).join("");
      }
      break;
    case "box":
      break;
    case "spacing":
      D = (A = (w = Te[x]) != null ? w : Te[F]) != null ? A : " ";
      break;
    case "space":
      D = " ";
      break;
    case "subsup":
      D = (L = e.leftSibling) != null && L.value ? "" : '""';
      break;
    case "macro":
      D = (C = (_ = (k = Te[x]) != null ? k : Te[F]) != null ? _ : Gr[F]) != null ? C : ie(e.body);
      break;
  }
  if (!D) {
    let $ = U4[e.command.slice(1)];
    $ && (D = `${$}(${ie(e.body)})`);
  }
  if (!D) {
    let $ = X4[e.command.slice(1)];
    $ && (D = $(e));
  }
  if (!e.hasEmptyBranch("subscript")) {
    D += "_";
    let $ = ie(e.subscript);
    D += $.length !== 1 ? `(${$})` : $;
  }
  if (!e.hasEmptyBranch("superscript")) {
    D += "^";
    let $ = ie(e.superscript);
    D += $.length !== 1 ? `(${$})` : $;
  }
  return D;
}
function G4(e, t) {
  if (!t) return e;
  let i = e;
  return t.variant === "double-struck" && (i = `bb(${i})`), t.variant === "script" && (i = `cal(${i})`), t.variant === "fraktur" && (i = `frak(${i})`), t.variant === "sans-serif" && (i = `sans(${i})`), t.variant === "monospace" && (i = `mono(${i})`), t.variantStyle === "bold" && (i = `bold(${i})`), i;
}
var Z4 = class {
  constructor(e, t, i) {
    this.mathfield = e, this.mode = t, this.silenceNotifications = !1, this._selection = { ranges: [[0, 0]], direction: "none" }, this._anchor = 0, this._position = 0, this.root = i;
  }
  dispose() {
    this.mathfield = void 0;
  }
  getState() {
    let e = { ranges: [...this._selection.ranges] };
    return this.selection.direction && this.selection.direction !== "none" && (e.direction = this.selection.direction), { content: this.root.toJson(), selection: e, mode: this.mode };
  }
  setState(e, t) {
    var i;
    let r = this.silenceNotifications;
    this.silenceNotifications = (i = t == null ? void 0 : t.silenceNotifications) != null ? i : !0;
    let a = {};
    if ((t == null ? void 0 : t.type) === "undo" && (a = { inputType: "historyUndo" }), (t == null ? void 0 : t.type) === "redo" && (a = { inputType: "historyRedo" }), this.contentWillChange(a)) {
      let n = this.silenceNotifications;
      this.silenceNotifications = !0, this.mode = e.mode, this.root = ii(e.content), this.selection = e.selection, this.silenceNotifications = n, this.contentDidChange(a), this.selectionDidChange();
    }
    this.silenceNotifications = r;
  }
  get atoms() {
    return this.root.children;
  }
  get selection() {
    return this._selection;
  }
  set selection(e) {
    this.setSelection(e);
  }
  setSelection(e, t) {
    return !this.mathfield.contentEditable && this.mathfield.userSelect === "none" ? !1 : this.deferNotifications({ selection: !0, content: !0 }, () => {
      var i, r, a, n;
      let o = this.normalizeSelection(e, t);
      if (o === void 0) throw new TypeError("Invalid selection");
      if (o.ranges.length === 1 && o.ranges[0][0] === o.ranges[0][1]) {
        let h = o.ranges[0][0];
        if (!this.mathfield.dirty && !((i = this.at(h)) != null && i.parentPrompt) && this.mathfield.hasEditablePrompts) {
          if ((r = this.at(h - 1)) != null && r.parentPrompt) {
            this._anchor = this.normalizeOffset(h - 1), this._position = this._anchor, this._selection = this.normalizeSelection(this._anchor);
            return;
          }
          if ((a = this.at(h + 1)) != null && a.parentPrompt) {
            this._anchor = this.normalizeOffset(h + 1), this._position = this._anchor, this._selection = this.normalizeSelection(this._anchor);
            return;
          }
          this._anchor = 0, this._position = 0, this._selection = { ranges: [[0, 0]] };
          return;
        }
        this._anchor = h, this._position = h, this._selection = o;
        return;
      }
      let l = we(o);
      l = Y4(this, l), o.direction === "backward" ? [this._position, this._anchor] = l : [this._anchor, this._position] = l;
      let s = l[0] + 1;
      for (; s <= this.lastOffset && ((n = this.at(s)) == null ? void 0 : n.type) === "first" && s < l[1]; ) s += 1;
      let u = s <= this.lastOffset ? this.at(s) : this.at(l[1]), c = this.at(l[1]), d = M.commonAncestor(u, c);
      (d == null ? void 0 : d.type) === "array" && u.parent === d && c.parent === d ? this._selection = { ranges: [l], direction: o.direction } : this._selection = { ranges: [l], direction: o.direction }, this._position >= 0 && this._position <= this.lastOffset;
    });
  }
  setPositionHandlingPlaceholder(e) {
    var t;
    let i = this.at(e);
    (i == null ? void 0 : i.type) === "placeholder" ? this.setSelection(e - 1, e) : ((t = i == null ? void 0 : i.rightSibling) == null ? void 0 : t.type) === "placeholder" ? this.setSelection(e, e + 1) : this.position = e, i instanceof ye && i.isSuggestion && (i.isSuggestion = !1), this.mathfield.stopCoalescingUndo();
  }
  get position() {
    return this._position;
  }
  set position(e) {
    this.setSelection(e, e);
  }
  get anchor() {
    return this._anchor;
  }
  get selectionIsCollapsed() {
    return this._anchor === this._position;
  }
  get selectionIsPlaceholder() {
    return Math.abs(this._anchor - this._position) === 1 ? this.at(Math.max(this._anchor, this._position)).type === "placeholder" : !1;
  }
  collapseSelection(e = "forward") {
    return this._anchor === this._position ? !1 : (e === "backward" ? this.position = Math.min(this._anchor, this._position) : this.position = Math.max(this._anchor, this._position), !0);
  }
  get lastOffset() {
    return this.atoms.length - 1;
  }
  at(e) {
    return this.atoms[e];
  }
  offsetOf(e) {
    return this.atoms.indexOf(e);
  }
  getSiblingsRange(e) {
    let t = this.at(e), { parent: i } = t;
    if (!i) return [0, this.lastOffset];
    let r = t.parent.branch(t.parentBranch);
    return [this.offsetOf(r[0]), this.offsetOf(r[r.length - 1])];
  }
  getBranchRange(e, t) {
    let i = this.at(e).branch(t);
    return [this.offsetOf(i[0]), this.offsetOf(i[i.length - 1])];
  }
  getCellRange(e) {
    var t, i;
    this.getParentCell(e);
    let r = this.at(e);
    if (r) {
      for (; r && ((t = r.parent) == null ? void 0 : t.type) !== "array"; ) r = r.parent;
      if (((i = r == null ? void 0 : r.parent) == null ? void 0 : i.type) === "array") return [this.offsetOf(r.firstSibling), this.offsetOf(r.lastSibling)];
    }
  }
  getAtoms(e, t, i) {
    let r = i ?? {};
    if (On(e)) {
      if (r = t ?? {}, e.ranges.length > 1) return e.ranges.reduce((d, h) => [...d, ...this.getAtoms(h, r)], []);
      e = e.ranges[0];
    }
    let a, n;
    if (Zt(e)) {
      if (a = e, !Zt(t)) return [];
      n = t;
    } else [a, n] = e, Object.keys(r).length === 0 && (r = t ?? {});
    if (!Number.isFinite(a)) return [];
    r.includeChildren === void 0 && (r.includeChildren = !1), a < 0 && (a = this.lastOffset - a + 1), n < 0 && (n = this.lastOffset + n + 1);
    let o = Math.min(a, n), l = Math.max(a, n), s = o === 0 ? 0 : o + 1, u = l;
    if (!r.includeChildren && o === 0 && l === this.lastOffset) return [this.root];
    let c = [];
    for (let d = s; d <= u; d++) {
      let h = this.atoms[d];
      A0(this, h, s, u, r.includeFirstAtoms) && c.push(h);
    }
    return r.includeChildren || (c = c.filter((d) => {
      let h = !1, { parent: p } = d;
      for (; p && !h; ) h = A0(this, p, s, u, r.includeFirstAtoms), p = p.parent;
      return !h;
    })), c;
  }
  findAtom(e, t = 0, i = "forward") {
    let r, a = this.lastOffset;
    if (i === "forward") {
      for (let n = t; n <= a; n++) if (r = this.atoms[n], e(r)) return r;
      for (let n = 0; n < t; n++) if (r = this.atoms[n], e(r)) return r;
      return;
    }
    for (let n = t; n >= 0; n--) if (r = this.atoms[n], e(r)) return r;
    for (let n = a; n > t; n--) if (r = this.atoms[n], e(r)) return r;
  }
  extractAtoms(e) {
    var t;
    let i = this.getAtoms(e);
    i.length === 1 && !i[0].parent && i[0].isRoot && (i[0] instanceof q ? i = i[0].rows.flatMap((r) => r.flatMap((a) => a)) : i = [...(t = i[0].body) != null ? t : i[0].children], i = i.filter((r) => r.type !== "first"));
    for (let r of i) r.parent.removeChild(r);
    return i;
  }
  deleteAtoms(e) {
    if (e != null || (e = [0, -1]), this.extractAtoms(e), e[0] === 0 && e[1] === -1 && this.root instanceof q) for (; this.root.rowCount > 1; ) this.root.removeRow(1);
    this.position = e[0];
  }
  atomToString(e, t) {
    let i = t ?? "latex";
    if (i.startsWith("latex")) return M.serialize([e], { expandMacro: i === "latex-expanded", skipStyles: i === "latex-unstyled", skipPlaceholders: i === "latex-without-placeholders", defaultMode: this.mathfield.options.defaultMode });
    if (i === "math-ml") return X(e);
    if (i === "spoken") return $i(e);
    if (i === "spoken-text") {
      let r = globalThis.MathfieldElement.textToSpeechMarkup;
      globalThis.MathfieldElement.textToSpeechMarkup = "";
      let a = $i(e);
      return globalThis.MathfieldElement.textToSpeechMarkup = r, a;
    }
    if (i === "spoken-ssml" || i === "spoken-ssml-with-highlighting") {
      let r = globalThis.MathfieldElement.textToSpeechMarkup;
      globalThis.MathfieldElement.textToSpeechMarkup = "ssml";
      let a = $i(e);
      return globalThis.MathfieldElement.textToSpeechMarkup = r, a;
    }
    return i === "typst" ? ie(e) : i === "plain-text" ? oe(e, { plain: !0 }) : i === "ascii-math" ? oe(e) : (console.error(`MathLive 0.111.1: Unexpected format "${i}`), "");
  }
  getValue(e, t, i) {
    if (e === void 0) return this.atomToString(this.root, "latex");
    if (typeof e == "string") return this.atomToString(this.root, e);
    let r, a;
    if (Zt(e) && Zt(t) ? (r = [this.normalizeRange([e, t])], a = i) : Qn(e) ? (r = [this.normalizeRange(e)], a = t) : On(e) ? (r = e.ranges, a = t) : (r = [this.normalizeRange([0, -1])], a = "latex"), a != null || (a = "latex"), a.startsWith("latex")) {
      let n = { expandMacro: a === "latex-expanded", skipStyles: a === "latex-unstyled", skipPlaceholders: a === "latex-without-placeholders", defaultMode: this.mathfield.options.defaultMode };
      return N(r.map((o) => M.serialize(this.getAtoms(o), n)));
    }
    return r.map((n) => this.getAtoms(n).map((o) => this.atomToString(o, a)).join("")).join("");
  }
  extendSelectionTo(e, t) {
    return !this.mathfield.contentEditable && this.mathfield.userSelect === "none" ? !1 : this.deferNotifications({ selection: !0 }, () => {
      let i = this.normalizeRange([e, t]), [r, a] = i, n = /* @__PURE__ */ new Set(["genfrac", "subsup", "accent", "box", "overlap", "overunder"]), { parent: o } = this.at(a);
      if (o != null && o.type && n.has(o.type)) for (; o != null && o.type && n.has(o.type) && Wn(this, o, [r, a]); ) a = this.offsetOf(o), o = o.parent;
      for (o = this.at(r).parent; o != null && o.type && n.has(o.type) && Wn(this, o, [r, a]); ) r = this.offsetOf(o.leftSibling), o = o.parent;
      if (o = this.at(a).parent, o != null && o.type && n.has(o.type)) for (; o != null && o.type && n.has(o.type) && Wn(this, o, [r, a]); ) a = this.offsetOf(o), o = o.parent;
      this._position = this.normalizeOffset(t), this._selection = { ranges: [[r, a]], direction: "none" };
    });
  }
  announce(e, t, i = []) {
    var r, a;
    ((a = (r = this.mathfield.host) == null ? void 0 : r.dispatchEvent(new CustomEvent("announce", { detail: { command: e, previousPosition: t, atoms: i }, cancelable: !0, bubbles: !0, composed: !0 }))) == null || a) && Sg(this.mathfield, e, t, i);
  }
  deferNotifications(e, t) {
    let i = this._selection, r = this._anchor, a = this._position, n = this.silenceNotifications;
    this.silenceNotifications = !0;
    let o = this.root.changeCounter;
    t(), this.silenceNotifications = n;
    let l = r !== this._anchor || a !== this._position || cf(this._selection, i) === "different";
    e.selection && l && this.selectionDidChange();
    let s = this.root.changeCounter !== o;
    return e.content && s && this.contentDidChange({ inputType: e.type }), s || l;
  }
  normalizeOffset(e) {
    return e > 0 ? e = Math.min(e, this.lastOffset) : e < 0 && (e = this.lastOffset + e + 1), e;
  }
  normalizeRange(e) {
    let [t, i] = e;
    return t = this.normalizeOffset(t), i = this.normalizeOffset(i), t < i ? [t, i] : [i, t];
  }
  normalizeSelection(e, t) {
    var i;
    let r;
    if (Zt(e)) {
      let a = this.normalizeOffset(e);
      if (Zt(t)) {
        let n = this.normalizeOffset(t);
        r = a <= n ? { ranges: [[a, n]], direction: "none" } : { ranges: [[n, a]], direction: "backward" };
      } else r = { ranges: [[a, a]], direction: "none" };
    } else if (Qn(e)) {
      let a = this.normalizeOffset(e[0]), n = this.normalizeOffset(e[1]);
      r = a <= n ? { ranges: [[a, n]], direction: "none" } : { ranges: [[n, a]], direction: "backward" };
    } else On(e) && (r = { ranges: e.ranges.map((a) => this.normalizeRange(a)), direction: (i = e.direction) != null ? i : "none" });
    return r;
  }
  get parentEnvironment() {
    let e = this.at(this.position).parent;
    if (e) {
      for (; e.parent && e.type !== "array"; ) e = e.parent;
      if (e.type === "array") return e;
    }
  }
  get parentCell() {
    return this.getParentCell(this.position);
  }
  getParentCell(e) {
    var t, i;
    let r = this.at(e);
    if (r) {
      for (; r && ((t = r.parent) == null ? void 0 : t.type) !== "array"; ) r = r.parent;
      if (((i = r == null ? void 0 : r.parent) == null ? void 0 : i.type) === "array") return r.parentBranch;
    }
  }
  contentWillChange(e = {}) {
    if (this.silenceNotifications || !this.mathfield) return !0;
    let t = this.silenceNotifications;
    this.silenceNotifications = !0;
    let i = this.mathfield.onContentWillChange(e);
    return this.silenceNotifications = t, i;
  }
  contentDidChange(e) {
    var t;
    if (window.mathVirtualKeyboard.visible && window.mathVirtualKeyboard.update(Xt(this.mathfield)), this.silenceNotifications || !((t = this.mathfield) != null && t.host)) return;
    let i = this.silenceNotifications;
    this.silenceNotifications = !0, setTimeout(() => {
      var r;
      !this.mathfield || !ct(this.mathfield) || !this.mathfield.host || this.mathfield.host.dispatchEvent(new InputEvent("input", y(f({}, e), { data: e.data ? e.data : (r = e.inputType) != null ? r : "", bubbles: !0, composed: !0 })));
    }, 0), this.silenceNotifications = i;
  }
  selectionDidChange() {
    if (!this.mathfield) return;
    let e = this.silenceNotifications;
    e || (this.silenceNotifications = !0, this.mathfield.onSelectionDidChange()), this.silenceNotifications = e;
  }
};
function A0(e, t, i, r, a) {
  let n = e.offsetOf(t);
  if (n < i || n > r) return !1;
  if (!t.hasChildren) return !0;
  let o = a ? t.firstChild : qp(t);
  if (!o) return !0;
  let l = a ? t.lastChild : Vp(t);
  if (!l) return !0;
  let s = e.offsetOf(o);
  if (s >= i && s <= r) {
    let u = e.offsetOf(l);
    if (u >= i && u <= r) return !0;
  }
  return !1;
}
function Wn(e, t, i) {
  if (!(t != null && t.hasChildren)) return !1;
  let [r, a] = i, n = qp(t);
  if (!n) return !1;
  let o = Vp(t);
  if (!o) return !1;
  let l = e.offsetOf(n), s = e.offsetOf(o);
  return l >= r && l <= a && s >= l && s <= a;
}
function Y4(e, t) {
  let [i, r] = t, a = r + 1;
  if (a > e.lastOffset) return t;
  let n = e.at(a);
  return Q4(e, n, i, r) && (r = e.offsetOf(n)), [i, r];
}
function Q4(e, t, i, r) {
  if ((t == null ? void 0 : t.type) !== "subsup" || !Wn(e, t, [i, r])) return !1;
  let a = t.leftSibling;
  if (!a) return !1;
  let n = e.offsetOf(a);
  return n > i && n <= r;
}
function qp(e) {
  for (let t of e.children) if (t.type !== "first") return t;
}
function Vp(e) {
  let { children: t } = e;
  for (let i = t.length - 1; i >= 0; i--) if (t[i].type !== "first") return t[i];
}
Se({ deleteAll: (e) => e.contentWillChange({ inputType: "deleteContent" }) && Lt(e, [0, -1], "deleteContent"), deleteForward: (e) => Ig(e), deleteBackward: (e) => Pg(e), deleteNextWord: (e) => e.contentWillChange({ inputType: "deleteWordForward" }) && ei(e, "forward", { delete: !0 }), deletePreviousWord: (e) => e.contentWillChange({ inputType: "deleteWordBackward" }) && ei(e, "backward", { delete: !0 }), deleteToGroupStart: (e) => {
  if (!e.contentWillChange({ inputType: "deleteSoftLineBackward" })) return !1;
  let t = e.offsetOf(e.at(e.position).firstSibling);
  return t === e.position ? (e.announce("plonk"), !1) : (e.deferNotifications({ content: !0, selection: !0, type: "deleteSoftLineBackward" }, () => e.deleteAtoms([e.anchor, t])), e.position = t, !0);
}, deleteToGroupEnd: (e) => {
  if (!e.contentWillChange({ inputType: "deleteSoftLineForward" })) return !1;
  let t = e.offsetOf(e.at(e.position).lastSibling);
  return t === e.position ? (e.announce("plonk"), !1) : (e.deferNotifications({ content: !0, selection: !0, type: "deleteSoftLineForward" }, () => e.deleteAtoms([e.anchor, t])), !0);
}, deleteToMathFieldStart: (e) => e.contentWillChange({ inputType: "deleteHardLineBackward" }) && Lt(e, [e.anchor, 0], "deleteHardLineBackward"), deleteToMathFieldEnd: (e) => e.contentWillChange({ inputType: "deleteHardLineForward" }) && Lt(e, [e.anchor, -1], "deleteHardLineForward") }, { target: "model", audioFeedback: "delete", canUndo: !0, changeContent: !0, changeSelection: !0 });
var eb = `<svg xmlns="http://www.w3.org/2000/svg" style="width: 21px;"  viewBox="0 0 576 512" role="img" aria-label="${P("tooltip.toggle virtual keyboard")}"><path d="M528 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h480c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm16 336c0 8.823-7.177 16-16 16H48c-8.823 0-16-7.177-16-16V112c0-8.823 7.177-16 16-16h480c8.823 0 16 7.177 16 16v288zM168 268v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm-336 80v-24c0-6.627-5.373-12-12-12H84c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm384 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zM120 188v-24c0-6.627-5.373-12-12-12H84c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm96 0v-24c0-6.627-5.373-12-12-12h-24c-6.627 0-12 5.373-12 12v24c0 6.627 5.373 12 12 12h24c6.627 0 12-5.373 12-12zm-96 152v-8c0-6.627-5.373-12-12-12H180c-6.627 0-12 5.373-12 12v8c0 6.627 5.373 12 12 12h216c6.627 0 12-5.373 12-12z"/></svg>`, tb = `<svg xmlns="http://www.w3.org/2000/svg" style="height: 18px;" viewBox="0 0 448 512" role="img" aria-label="${P("tooltip.menu")}"><path d="M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"/></svg>`, ib = class Jt {
  constructor(t, i) {
    this.focusBlurInProgress = !1, this.programmaticFocusInProgress = !1, this.connectedToVirtualKeyboard = !1;
    var r, a, n;
    this.options = f(y(f({}, Vn()), { macros: xs(), registers: rh() }), no(i)), this.eventController = new AbortController();
    let o = this.eventController.signal;
    i.eventSink && (this.host = i.eventSink), this.element = t, t.mathfield = this, this.blurred = !0, this.keystrokeCaptionVisible = !1, this.suggestionIndex = 0, this.inlineShortcutBuffer = [], this.inlineShortcutBufferFlushTimer = 0, this.scientificNotationTimer = 0, this.defaultStyle = {}, this.styleBias = "left", this.options.defaultMode === "inline-math" ? this.element.classList.add("ML__is-inline") : this.element.classList.remove("ML__is-inline"), this.dirty = !1;
    let l = (a = (r = i.value) != null ? r : this.element.textContent) != null ? a : "";
    l = l.trim();
    let s = a0(this.options), u = Ae(l, { context: this.context }), c;
    u.length === 1 && u[0].isRoot ? c = u[0] : c = new M({ type: "root", mode: s, body: u }), this.model = new Z4(this, s, c), this.undoManager = new Og(this.model);
    let d = [];
    if (d.push("<span contenteditable=true role=textbox aria-autocomplete=none aria-multiline=false part=keyboard-sink class=ML__keyboard-sink autocapitalize=off autocomplete=off autocorrect=off spellcheck=false inputmode=none tabindex=0></span>"), d.push('<span part=container class=ML__container  style="visibility:hidden">'), d.push("<span part=content class=ML__content>"), d.push(sp(this)), d.push("</span>"), d.push("<div class=ML__toggles>"), window.mathVirtualKeyboard && (d.push(`<div part=virtual-keyboard-toggle class=ML__virtual-keyboard-toggle role=button ${this.hasEditableContent ? "" : 'style="display:none;"'} data-l10n-tooltip="tooltip.toggle virtual keyboard">`), d.push(eb), d.push("</div>")), d.push('<div part=menu-toggle class=ML__menu-toggle role=button data-l10n-tooltip="tooltip.menu">'), d.push(tb), d.push("</div>"), d.push("</div>"), d.push("</span>"), d.push("<span class=ML__sr-only>"), d.push("<span role=status aria-live=assertive aria-atomic=true></span>"), d.push("</span>"), this.element.innerHTML = globalThis.MathfieldElement.createHTML(d.join("")), !this.element.children) {
      console.error("%cMathLive 0.111.1: Something went wrong and the mathfield could not be created.%c\nIf you are using Vue, this may be because you are using the runtime-only build of Vue. Make sure to include `runtimeCompiler: true` in your Vue configuration. There may a warning from Vue in the log above.", "color:red;font-family:system-ui;font-size:1.2rem;font-weight:bold", "color:inherit;font-family:system-ui;font-size:inherit;font-weight:inherit");
      return;
    }
    this._l10Subscription = O.subscribe(() => O.update(this.element)), O.update(this.element), this.container = this.element.querySelector("[part=container]"), this.field = this.container.querySelector("[part=content]"), this.field.addEventListener("click", (b) => b.stopImmediatePropagation(), { capture: !1, signal: o }), this.field.addEventListener("wheel", this, { passive: !1, signal: o });
    let h = this.element;
    if ("PointerEvent" in window ? h.addEventListener("pointerdown", this, { signal: o }) : h.addEventListener("mousedown", this, { signal: o }), this.host) {
      let b = (v) => {
        v.target === this.host && this.handleEvent(v);
      };
      "PointerEvent" in window ? this.host.addEventListener("pointerdown", b, { signal: o }) : this.host.addEventListener("mousedown", b, { signal: o });
    }
    let p = this.element.querySelector("[part=virtual-keyboard-toggle]");
    p == null || p.addEventListener("pointerdown", (b) => {
      b.currentTarget === p && (window.mathVirtualKeyboard.visible ? window.mathVirtualKeyboard.hide() : (window.mathVirtualKeyboard.show({ animate: !0 }), window.mathVirtualKeyboard.update(Xt(this)), setTimeout(() => this.scrollIntoView(), 300)), b.preventDefault(), b.stopPropagation(), this.hasFocus() || this.focus({ preventScroll: !0 }));
    }, { signal: o }), this.field.addEventListener("contextmenu", this, { signal: o });
    let m = this.element.querySelector("[part=menu-toggle]");
    m == null || m.addEventListener("pointerdown", (b) => {
      if (b.currentTarget !== m) return;
      let v = this.menu;
      if (v.state !== "closed") return;
      this.element.classList.add("tracking");
      let g = m.getBoundingClientRect();
      v.modifiers = Ai(b), v.show({ target: m, location: { x: g.left, y: g.bottom }, onDismiss: () => this.element.classList.remove("tracking") }), b.preventDefault(), b.stopPropagation();
    }, { signal: o }), (this.disabled || this.readOnly && !this.hasEditableContent || this.userSelect === "none") && (m.style.display = "none"), this.ariaLiveText = (n = this.element.querySelector("[role=status]")) != null ? n : void 0, this.keyboardDelegate = S1(this.element.querySelector(".ML__keyboard-sink"), this.element, this), this.updateAccessibleName(), this.updateAccessibleReadOnly(), window.addEventListener("resize", this, { signal: o }), document.addEventListener("scroll", this, { signal: o }), this.resizeObserver = new ResizeObserver((b) => {
      if (this.resizeObserverStarted) {
        this.resizeObserverStarted = !1;
        return;
      }
      this.updateToggleLayout(), ue(this);
    }), this.resizeObserverStarted = !0, this.resizeObserver.observe(this.field), this.resizeObserver.observe(this.container), setTimeout(() => this.updateToggleLayout(), 100), window.mathVirtualKeyboard.addEventListener("virtual-keyboard-toggle", this, { signal: o }), Oi && !O.locale.startsWith(Oi.locale) && q0(O.locale), Re !== "ready" && document.fonts.ready.then(() => ro(this)), t.querySelector("[part=container]").style.removeProperty("visibility"), this.undoManager.startRecording(), this.undoManager.snapshot("set-value"), ue(this);
  }
  connectToVirtualKeyboard() {
    this.connectedToVirtualKeyboard || (this.connectedToVirtualKeyboard = !0, window.addEventListener("message", this, { signal: this.eventController.signal }), window.mathVirtualKeyboard.connect(), window.mathVirtualKeyboard.visible && window.mathVirtualKeyboard.update(Xt(this)), En(this));
  }
  disconnectFromVirtualKeyboard() {
    this.connectedToVirtualKeyboard && (window.removeEventListener("message", this), window.mathVirtualKeyboard.disconnect(), this.connectedToVirtualKeyboard = !1, us());
  }
  showMenu(t) {
    var i, r;
    let a = (r = (i = t == null ? void 0 : t.location) != null ? i : In(this.field)) != null ? r : void 0, n = t == null ? void 0 : t.modifiers, o = this.element.querySelector("[part=container]");
    return this._menu.show({ target: o, location: a, modifiers: n });
  }
  get colorMap() {
    return (t) => {
      var i, r, a;
      return (a = (r = (i = this.options).colorMap) == null ? void 0 : r.call(i, t)) != null ? a : ho(t);
    };
  }
  get backgroundColorMap() {
    return (t) => {
      var i, r, a, n, o, l;
      return (l = (o = (r = (i = this.options).backgroundColorMap) == null ? void 0 : r.call(i, t)) != null ? o : (n = (a = this.options).colorMap) == null ? void 0 : n.call(a, t)) != null ? l : bs(t);
    };
  }
  get smartFence() {
    var t;
    return (t = this.options.smartFence) != null ? t : !1;
  }
  get readOnly() {
    var t;
    return (t = this.options.readOnly) != null ? t : !1;
  }
  updateAccessibleName() {
    var t;
    (t = this.keyboardDelegate) == null || t.setAriaLabel(yp(this.host));
  }
  updateAccessibleReadOnly() {
    var t;
    (t = this.keyboardDelegate) == null || t.setAriaReadOnly(this.readOnly && !this.hasEditablePrompts);
  }
  get disabled() {
    var t, i;
    return (i = (t = this.host) == null ? void 0 : t.disabled) != null ? i : !1;
  }
  get contentEditable() {
    return this.host ? this.host.getAttribute("contenteditable") !== "false" : !1;
  }
  get userSelect() {
    if (!this.host) return "";
    let t = getComputedStyle(this.host);
    return t.getPropertyValue("user-select") || t.getPropertyValue("-webkit-user-select");
  }
  get hasEditableContent() {
    return this.disabled || !this.contentEditable ? !1 : !this.readOnly || this.hasEditablePrompts;
  }
  get hasEditablePrompts() {
    return this.readOnly && !this.disabled && this.contentEditable && this.model.findAtom((t) => t.type === "prompt" && !t.locked) !== void 0;
  }
  get isSelectionEditable() {
    if (this.disabled || !this.contentEditable) return !1;
    if (!this.readOnly) return !0;
    let t = this.model.at(this.model.anchor), i = this.model.at(this.model.position), r = M.commonAncestor(t, i);
    return !!((r == null ? void 0 : r.type) === "prompt" || r != null && r.parentPrompt);
  }
  get letterShapeStyle() {
    var t;
    return (t = this.options.letterShapeStyle) != null ? t : "tex";
  }
  get minFontScale() {
    return this.options.minFontScale;
  }
  get maxMatrixCols() {
    return this.options.maxMatrixCols;
  }
  queryStyle(t) {
    let i = Zl(this, t);
    "verbatimColor" in i && delete i.verbatimColor, "verbatimBackgroundColor" in i && delete i.verbatimBackgroundColor;
    let r = Object.keys(i).length;
    if (r === 0) return "all";
    if (r > 1) {
      for (let u of Object.keys(i)) {
        let c = this.queryStyle({ [u]: i[u] });
        if (c === "none") return "none";
        if (c === "some") return "some";
      }
      return "all";
    }
    let a = Object.keys(i)[0], n = i[a];
    if (this.model.selectionIsCollapsed) return Fi(this)[a] === n ? "all" : "none";
    let o = this.model.getAtoms(this.model.selection, { includeChildren: !0 }), l = o.length;
    if (l === 0) return "none";
    let s = 0;
    for (let u of o) {
      if (u.type === "first") {
        l -= 1;
        continue;
      }
      u.style[a] === n && (s += 1);
    }
    return s === 0 ? "none" : s === l ? "all" : "some";
  }
  get keybindings() {
    var t, i;
    if (this._keybindings) return this._keybindings;
    let [r, a] = A1(this.options.keybindings, (t = oa()) != null ? t : gm());
    return ((i = oa()) == null ? void 0 : i.score) > 0 && (this._keybindings = r, a.length > 0 && console.error("MathLive 0.111.1: Invalid keybindings for current keyboard layout", a)), r;
  }
  get menu() {
    return this._menu != null || (this._menu = new M0(j4(this), { host: this.host })), this._menu;
  }
  set menuItems(t) {
    this._menu ? this._menu.menuItems = t : this._menu = new M0(t, { host: this.host });
  }
  setOptions(t) {
    var i;
    this.options = f(f({}, this.options), no(t)), this._keybindings = void 0, this.options.defaultMode === "inline-math" ? this.element.classList.add("ML__is-inline") : this.element.classList.remove("ML__is-inline");
    let r = this.options.defaultMode;
    r === "inline-math" && (r = "math"), ((i = this.model.root.firstChild) == null ? void 0 : i.mode) !== r && (this.model.root.firstChild.mode = r), this.options.readOnly && this.hasFocus() && window.mathVirtualKeyboard.visible && this.executeCommand("hideVirtualKeyboard"), "readOnly" in t && this.updateAccessibleReadOnly();
    let a = M.serialize([this.model.root], { expandMacro: !1, defaultMode: this.options.defaultMode });
    ("macros" in t || this.model.getValue() !== a) && up(this), ("value" in t || "registers" in t || "colorMap" in t || "backgroundColorMap" in t || "letterShapeStyle" in t || "minFontScale" in t || "maxMatrixCols" in t || "readOnly" in t || "contentPlaceholder" in t || "placeholderSymbol" in t) && ue(this);
  }
  getOptions(t) {
    return Di(this.options, t);
  }
  getOption(t) {
    return Di(this.options, t);
  }
  async handleEvent(t) {
    var i, r, a;
    if (ct(this)) {
      if (Ps(t)) {
        if (!Es(t.origin, (i = this.options.originValidator) != null ? i : "none")) throw new DOMException(`Message from unknown origin (${t.origin}) cannot be handled`, "SecurityError");
        let { action: n } = t.data;
        if (n === "execute-command") {
          let o = ma(t.data.command);
          if (!o || fr(o) === "virtual-keyboard") return;
          this.executeCommand(o);
        } else n === "update-state" || (n === "focus" ? this.focus({ preventScroll: !0 }) : n === "blur" && this.blur());
        return;
      }
      switch (t.type) {
        case "focus":
          this.programmaticFocusInProgress || this.onFocus({ suppressEvents: !0 });
          break;
        case "blur":
          this.onBlur({ dispatchEvents: !1 });
          break;
        case "mousedown":
          this.userSelect !== "none" && !((r = t.target) != null && r.closest("[part=virtual-keyboard-toggle],[part=menu-toggle]")) && f0(this, t);
          break;
        case "pointerdown":
          !t.defaultPrevented && this.userSelect !== "none" && !((a = t.target) != null && a.closest("[part=virtual-keyboard-toggle],[part=menu-toggle]")) && (f0(this, t), t.shiftKey === !1 && await S0(t, this.container, this.menu) && so.stop());
          break;
        case "contextmenu":
          this.userSelect !== "none" && t.shiftKey === !1 && await S0(t, this.container, this.menu) && so.stop();
          break;
        case "virtual-keyboard-toggle":
          this.hasFocus() && En(this), this.hasFocus() && this.options.mathVirtualKeyboardPolicy !== "manual" && (this.focusBlurInProgress = !0, this.keyboardDelegate.blur(), this.keyboardDelegate.focus(), this.focusBlurInProgress = !1);
          break;
        case "resize":
          this.geometryChangeTimer && cancelAnimationFrame(this.geometryChangeTimer), this.geometryChangeTimer = requestAnimationFrame(() => ct(this) && this.onGeometryChange());
          break;
        case "scroll":
          this.geometryChangeTimer && cancelAnimationFrame(this.geometryChangeTimer), this.geometryChangeTimer = requestAnimationFrame(() => ct(this) && this.onGeometryChange());
          break;
        case "wheel":
          this.onWheel(t);
          break;
        case "message":
          break;
        default:
          t.type;
      }
    }
  }
  updateToggleLayout() {
    if (!this.element || !this.host) return;
    let t = this.element.querySelector(".ML__toggles");
    if (!t) return;
    let i = this.host.offsetHeight, r = t.classList.contains("ML__toggles--vertical");
    i >= 100 && !r ? t.classList.add("ML__toggles--vertical") : i < 100 && r && t.classList.remove("ML__toggles--vertical");
  }
  dispose() {
    if (!ct(this)) return;
    Jt._globallyFocusedMathfield === this && (Jt._globallyFocusedMathfield = void 0), O.unsubscribe(this._l10Subscription), this.keyboardDelegate.dispose(), this.keyboardDelegate = void 0, this.eventController.abort(), this.eventController = void 0, this.resizeObserver.disconnect(), window.mathVirtualKeyboard.removeEventListener("virtual-keyboard-toggle", this), this.disconnectFromVirtualKeyboard(), this.model.dispose();
    let t = this.element;
    delete t.mathfield, this.element = void 0, this.host = void 0, this.field = void 0, this.ariaLiveText = void 0, Yg(), $1(), _4();
  }
  flushInlineShortcutBuffer(t) {
    if (t != null || (t = { defer: !1 }), !t.defer) {
      this.inlineShortcutBuffer.length = 0, clearTimeout(this.inlineShortcutBufferFlushTimer), this.inlineShortcutBufferFlushTimer = 0;
      return;
    }
    this.options.inlineShortcutTimeout > 0 && (clearTimeout(this.inlineShortcutBufferFlushTimer), this.inlineShortcutBufferFlushTimer = setTimeout(() => this.flushInlineShortcutBuffer(), this.options.inlineShortcutTimeout));
  }
  executeCommand(t) {
    return fr(t) === "virtual-keyboard" ? (this.focus({ preventScroll: !0 }), window.mathVirtualKeyboard.executeCommand(t), requestAnimationFrame(() => window.mathVirtualKeyboard.update(Xt(this))), !1) : V1(this, t);
  }
  get errors() {
    return Ph(this.model.getValue(), { context: this.context });
  }
  getValue(t, i, r) {
    return this.model.getValue(t, i, r);
  }
  setValue(t, i) {
    var r;
    i = i ?? { mode: "math" }, i.insertionMode === void 0 && (i.insertionMode = "replaceAll"), (i.format === void 0 || i.format === "auto") && (i.format = "latex"), (i.mode === void 0 || i.mode === "auto") && (i.mode = (r = hf(this.model, this.model.position)) != null ? r : "math");
    let a = this.undoManager.canUndo();
    Y.insert(this.model, t, i) && (ue(this), a || this.undoManager.reset(), this.undoManager.snapshot("set-value"));
  }
  scrollIntoView() {
    var t;
    if (!this.element) return;
    if (this.host) {
      if (this.options.onScrollIntoView) this.options.onScrollIntoView(this);
      else if (this.host.scrollIntoView({ block: "nearest", inline: "nearest" }), window.mathVirtualKeyboard.visible && window.mathVirtualKeyboard.container === window.document.body) {
        let a = window.mathVirtualKeyboard.boundingRect, n = this.host.getBoundingClientRect();
        n.bottom > a.top && ((t = window.document.scrollingElement) == null || t.scrollBy(0, n.bottom - a.top + 8));
      }
    }
    this.dirty && zi(this, { interactive: !0 });
    let i = this.field.getBoundingClientRect(), r = null;
    if (this.model.selectionIsCollapsed) r = In(this.field);
    else {
      let a = ch(this);
      if (a.length > 0) {
        let n = -1 / 0, o = 1 / 0, l = -1 / 0;
        for (let u of a) u.right > n && (n = u.right), u.top < o && (o = u.top), u.bottom > l && (l = u.bottom);
        let s = l - o;
        r = { x: n + i.left - this.field.scrollLeft, y: o + i.top - this.field.scrollTop, height: s };
      }
    }
    if (this.host && r) {
      let a = this.host.getBoundingClientRect(), n = 20, o = r.y, l = r.y + r.height, s = this.host.scrollTop;
      o < a.top + n ? s = o - a.top + this.host.scrollTop - n : l > a.bottom - n && (s = l - a.bottom + this.host.scrollTop + n), s !== this.host.scrollTop && this.host.scroll({ top: s, behavior: "auto" });
    }
    if (r) {
      let a = r.x - window.scrollX, n = this.field.scrollLeft;
      a < i.left ? n = a - i.left + this.field.scrollLeft - 20 : a > i.right && (n = a - i.right + this.field.scrollLeft + 20), this.field.scroll({ top: this.field.scrollTop, left: n });
    }
  }
  insert(t, i) {
    if (typeof t != "string" || t.length === 0 && ((i == null ? void 0 : i.insertionMode) === "insertBefore" || (i == null ? void 0 : i.insertionMode) === "insertAfter") || t.length === 0 && this.model.selectionIsCollapsed) return !1;
    if (this.flushInlineShortcutBuffer(), i = i ?? { mode: "math" }, i.focus && this.focus(), i.feedback && (globalThis.MathfieldElement.keypressVibration && fs() && navigator.vibrate($s), globalThis.MathfieldElement.playSound("keypress")), t === "\\\\") vp(this.model);
    else if (t === "&") xp(this.model);
    else if (this.model.selectionIsCollapsed) {
      let r = f({}, Fi(this));
      !/^[a-zA-Z0-9]$/.test(t) && this.styleBias !== "none" && (r.variant = "normal", r.variantStyle = void 0), Y.insert(this.model, t, f({ style: r }, i));
    } else Y.insert(this.model, t, i);
    return this.snapshot(`insert-${this.model.at(this.model.position).type}`), ue(this), i.scrollIntoView && this.scrollIntoView(), !0;
  }
  switchMode(t, i = "", r = "") {
    if (this.model.mode === t || !this.hasEditableContent || !this.contentEditable || this.disabled) return;
    let { model: a } = this, n = a.mode;
    if (a.mode = t, this.host && !this.host.dispatchEvent(new Event("mode-change", { bubbles: !0, composed: !0, cancelable: !0 }))) {
      a.mode = n;
      return;
    }
    a.mode = n, a.deferNotifications({ content: !!r || !!i, selection: !0, type: "insertText" }, () => {
      let o = a.at(a.position), l = (d, h) => {
        if (!d) return;
        let p = a.mode === "math" ? Ae(ca(d, { format: "ascii-math" })[1], { context: this.context }) : [...d].map((m) => new Sr(m, m, {}));
        if (h.select) {
          let m = o.parent.addChildrenAfter(p, o);
          a.setSelection(a.offsetOf(p[0].leftSibling), a.offsetOf(m));
        } else a.position = a.offsetOf(o.parent.addChildrenAfter(p, o));
        c = !0;
      }, s = (d, h) => {
        let p = new ea(d);
        o.parent.addChildAfter(p, o), h.select ? a.setSelection(a.offsetOf(p.firstChild), a.offsetOf(p.lastChild)) : a.position = a.offsetOf(p.lastChild), c = !0;
      }, u = () => {
        let d = t === "latex" ? "latex" : t === "math" ? "plain-text" : "ascii-math", h = we(a.selection), p = this.model.getValue(h, d), m = this.model.extractAtoms(h);
        return m.length === 1 && m[0].type === "placeholder" && (p = r), o = a.at(h[0]), p;
      }, c = !1;
      if (this.flushInlineShortcutBuffer(), this.stopCoalescingUndo(), ni(this, "accept"), a.selectionIsCollapsed) l(i, { select: !1 }), a.mode = t, t === "latex" ? s(r, { select: !1 }) : l(r, { select: !1 });
      else {
        let d = u();
        a.mode = t, t === "latex" ? s(d, { select: !0 }) : l(d, { select: !0 });
      }
      return ue(this), this.undoManager.snapshot(t === "latex" ? "insert-latex" : "insert"), c;
    }), a.mode = t, window.mathVirtualKeyboard.update(Xt(this));
  }
  hasFocus() {
    return !this.blurred;
  }
  focus(t) {
    var i;
    this.disabled || this.focusBlurInProgress || (this.hasFocus() || (this.programmaticFocusInProgress = !0, this.onFocus(), this.model.announce("line")), (i = t == null ? void 0 : t.preventScroll) != null && i || this.scrollIntoView());
  }
  blur() {
    this.disconnectFromVirtualKeyboard(), this.hasFocus() && this.keyboardDelegate.blur();
  }
  select() {
    this.model.selection = { ranges: [[0, this.model.lastOffset]] }, this.focus();
  }
  applyStyle(t, i = {}) {
    var r;
    let a, n = "set", o = !1;
    Qn(i) ? a = i : (i.operation === "toggle" && (n = "toggle"), a = i.range, o = (r = i.silenceNotifications) != null ? r : !1), a && (a = this.model.normalizeRange(a)), a && a[0] === a[1] && (a = void 0);
    let l = Zl(this, t);
    if (a === void 0 && this.model.selectionIsCollapsed) {
      if (n === "set") {
        let c = f({}, this.defaultStyle);
        "color" in l && delete c.verbatimColor, "backgroundColor" in l && delete c.verbatimBackgroundColor, this.defaultStyle = f(f({}, c), l), this.styleBias = "none";
        return;
      }
      let s = Fi(this), u = f({}, this.defaultStyle);
      for (let c of Object.keys(l)) s[c] === l[c] ? (c === "color" && delete u.verbatimColor, c === "backgroundColor" && delete u.verbatimBackgroundColor, delete u[c]) : u[c] = l[c];
      this.defaultStyle = u, this.styleBias = "none";
      return;
    }
    this.model.deferNotifications({ content: !o, type: "insertText" }, () => {
      if (a === void 0) for (let s of this.model.selection.ranges) Xl(this.model, s, l, { operation: n });
      else Xl(this.model, a, l, { operation: n });
    }), ue(this);
  }
  toggleContextMenu() {
    var t;
    let i = this.menu;
    if (!i.visible) return !1;
    if (i.state === "open") return i.hide(), !0;
    let r = (t = hh(this, this.model.position)) == null ? void 0 : t.bounds;
    if (!r) return !1;
    let a = { x: r.right, y: r.bottom };
    return i.show({ target: this.element.querySelector("[part=container]"), location: a, onDismiss: () => {
      var n;
      return (n = this.element) == null ? void 0 : n.focus();
    } }), !0;
  }
  getPrompt(t) {
    return this.model.findAtom((r) => r.type === "prompt" && r.placeholderId === t);
  }
  getPromptValue(t, i) {
    let r = this.getPrompt(t);
    if (!r) return "";
    let a = this.model.offsetOf(r.firstChild), n = this.model.offsetOf(r.lastChild);
    return this.model.getValue(a, n, i);
  }
  getPrompts(t) {
    return this.model.atoms.filter((i) => i.type !== "prompt" ? !1 : t ? !(t.id && i.placeholderId !== t.id || t.locked && i.locked !== t.locked || t.correctness === "undefined" && i.correctness || t.correctness && i.correctness !== t.correctness) : !0).map((i) => i.placeholderId);
  }
  setPromptValue(t, i, r) {
    if (i !== void 0) {
      let a = this.getPrompt(t);
      if (!a) {
        console.error(`MathLive 0.111.1: unknown prompt ${t}`);
        return;
      }
      let n = this.model.getBranchRange(this.model.offsetOf(a), "body");
      this.model.setSelection(n), this.insert(i, y(f({}, r), { insertionMode: "replaceSelection" }));
    }
    r != null && r.silenceNotifications && (this.valueOnFocus = this.getValue()), ue(this);
  }
  setPromptState(t, i, r) {
    let a = this.getPrompt(t);
    if (!a) {
      console.error(`MathLive 0.111.1: unknown prompt ${t}`);
      return;
    }
    i === "undefined" ? a.correctness = void 0 : typeof i == "string" && (a.correctness = i), typeof r == "boolean" && (a.locked = r, a.captureSelection = r), ue(this);
  }
  getPromptState(t) {
    let i = this.getPrompt(t);
    return i ? [i.correctness, i.locked] : (console.error(`MathLive 0.111.1: unknown prompt ${t}`), [void 0, !0]);
  }
  getPromptRange(t) {
    let i = this.getPrompt(t);
    return i ? this.model.getBranchRange(this.model.offsetOf(i), "body") : (console.error(`MathLive 0.111.1: unknown prompt ${t}`), [0, 0]);
  }
  canUndo() {
    return this.undoManager.canUndo();
  }
  canRedo() {
    return this.undoManager.canRedo();
  }
  popUndoStack() {
    this.undoManager.pop(), window.mathVirtualKeyboard.visible && window.mathVirtualKeyboard.update(Xt(this));
  }
  snapshot(t) {
    var i;
    this.undoManager.snapshot(t) && (window.mathVirtualKeyboard.visible && window.mathVirtualKeyboard.update(Xt(this)), (i = this.host) == null || i.dispatchEvent(new CustomEvent("undo-state-change", { bubbles: !0, composed: !0, detail: { type: "snapshot" } })));
  }
  stopCoalescingUndo() {
    this.undoManager.stopCoalescing(this.model.selection);
  }
  stopRecording() {
    this.undoManager.stopRecording();
  }
  startRecording() {
    this.undoManager.startRecording();
  }
  undo() {
    var t;
    this.undoManager.undo() && ((t = this.host) == null || t.dispatchEvent(new CustomEvent("undo-state-change", { bubbles: !0, composed: !0, detail: { type: "undo" } })));
  }
  redo() {
    var t;
    this.undoManager.redo() && ((t = this.host) == null || t.dispatchEvent(new CustomEvent("undo-state-change", { bubbles: !0, composed: !0, detail: { type: "redo" } })));
  }
  resetUndo() {
    var t;
    (t = this.undoManager) == null || t.reset();
  }
  onSelectionDidChange() {
    var t, i;
    let r = this.model;
    if (r.mathfield.hasFocus() && this.keyboardDelegate.setValue(r.getValue(r.selection, "latex-expanded")), r.selectionIsCollapsed) {
      let a = zs(r), n = r.position, o = r.at(n), l = (t = o.mode) != null ? t : a0(this.options);
      if (a && (n < r.offsetOf(a.firstChild) || n > r.offsetOf(a.lastChild))) {
        ni(this, "accept", { mode: l });
        let s = r.offsetOf(o);
        s >= 0 && (r.position = s);
      } else {
        let s = r.at(n + 1);
        (s == null ? void 0 : s.type) === "first" && s.mode === "latex" ? r.position = n + 1 : a && (s == null ? void 0 : s.mode) !== "latex" ? r.position = n - 1 : this.switchMode(l);
      }
    }
    (i = this.host) == null || i.dispatchEvent(new Event("selection-change", { bubbles: !0, composed: !0 })), window.mathVirtualKeyboard.visible && window.mathVirtualKeyboard.update(Xt(this)), En(this);
  }
  onContentWillChange(t) {
    var i, r, a;
    return (a = (r = this.host) == null ? void 0 : r.dispatchEvent(new InputEvent("beforeinput", y(f({}, t), { data: t.data ? t.data : (i = t.inputType) != null ? i : "", cancelable: !0, bubbles: !0, composed: !0 })))) != null ? a : !0;
  }
  onFocus(t) {
    if (this.disabled || this.focusBlurInProgress || !this.blurred) return;
    let i = Jt._globallyFocusedMathfield;
    i && i !== this && ct(i) && !i.disabled && i.hasFocus() && i.onBlur({ dispatchEvents: !0 }), this.focusBlurInProgress = !0, this.blurred = !1, this.updateAccessibleName(), this.updateAccessibleReadOnly(), Jt._globallyFocusedMathfield = this, this.stopCoalescingUndo(), this.valueOnFocus = this.model.getValue(), this.hasEditablePrompts && !this.model.at(this.model.anchor).parentPrompt && this.executeCommand("moveToNextPlaceholder"), zi(this, { interactive: !0 });
    let r = wr();
    setTimeout(() => {
      var a, n, o, l, s;
      if (!ct(this)) return;
      let u = wr(), c = ((a = this.element) == null ? void 0 : a.contains(u)) || ((o = (n = this.element) == null ? void 0 : n.shadowRoot) == null ? void 0 : o.contains(u));
      if (Jt._globallyFocusedMathfield !== this || u !== r && !c) {
        this.focusBlurInProgress = !1, this.programmaticFocusInProgress = !1, this.onBlur({ dispatchEvents: !1 });
        return;
      }
      if ((l = t == null ? void 0 : t.suppressEvents) != null && l) {
        let d = new AbortController(), h = d.signal, p = (m) => {
          m.preventDefault(), m.stopPropagation();
        };
        for (let m of ["focus", "focusin"]) (s = this.host) == null || s.addEventListener(m, p, { capture: !0, signal: h });
        this.focusBlurInProgress = !1, this.keyboardDelegate.focus(), this.connectToVirtualKeyboard(), setTimeout(() => d.abort(), 0);
      } else this.focusBlurInProgress = !1, this.keyboardDelegate.focus(), this.connectToVirtualKeyboard(), setTimeout(() => {
        this.programmaticFocusInProgress = !1;
      }, 0);
    }, 60);
  }
  onBlur(t) {
    var i, r, a, n;
    if (!(this.focusBlurInProgress || this.blurred) && (this.focusBlurInProgress = !0, this.stopCoalescingUndo(), this.blurred = !0, Jt._globallyFocusedMathfield === this && (Jt._globallyFocusedMathfield = void 0), this.ariaLiveText && (this.ariaLiveText.textContent = ""), kr(this), this.model.getValue() !== this.valueOnFocus && ((i = this.host) == null || i.dispatchEvent(new Event("change", { bubbles: !0, composed: !0 }))), this.disconnectFromVirtualKeyboard(), ((r = t == null ? void 0 : t.dispatchEvents) == null || r) && ((a = this.host) == null || a.dispatchEvent(new Event("blur", { bubbles: !1, composed: !0 })), (n = this.host) == null || n.dispatchEvent(new UIEvent("focusout", { bubbles: !0, composed: !0 }))), ue(this), this.focusBlurInProgress = !1, us(), Rs.restoreFocusWhenDocumentFocused)) {
      let o = new AbortController(), l = o.signal;
      window.addEventListener("blur", () => {
        window.addEventListener("focus", () => {
          ct(this) && this.focus({ preventScroll: !0 });
        }, { once: !0, signal: l });
      }, { once: !0, signal: l }), document.addEventListener("focusin", () => o.abort(), { once: !0 }), document.addEventListener("click", () => o.abort(), { once: !0 });
    }
  }
  onInput(t) {
    os(this, t);
  }
  onKeystroke(t) {
    return Dp(this, t);
  }
  onCompositionStart(t) {
    Lt(this.model, we(this.model.selection), "insertText");
    let i = In(this.field);
    i && requestAnimationFrame(() => {
      zi(this), this.keyboardDelegate.moveTo(i.x, i.y - i.height);
    });
  }
  onCompositionUpdate(t) {
    Dg(this.model, t), ue(this);
  }
  onCompositionEnd(t) {
    Eg(this.model), os(this, t, { simulateKeystroke: !0 });
  }
  onCut(t) {
    if (!this.isSelectionEditable) {
      this.model.announce("plonk");
      return;
    }
    this.model.contentWillChange({ inputType: "deleteByCut" }) && (this.stopCoalescingUndo(), t.clipboardData ? Y.onCopy(this, t) : Y.copyToClipboard(this, "latex"), Lt(this.model, we(this.model.selection), "deleteByCut"), this.snapshot("cut"), ue(this));
  }
  onCopy(t) {
    t.clipboardData ? Y.onCopy(this, t) : Y.copyToClipboard(this, "latex");
  }
  onPaste(t) {
    let i = this.isSelectionEditable;
    return i && (i = Y.onPaste(this.model.at(this.model.position).mode, this, t.clipboardData)), i || this.model.announce("plonk"), t.preventDefault(), t.stopPropagation(), i;
  }
  onGeometryChange() {
    var t;
    (t = this._menu) == null || t.hide(), So(this), En(this);
  }
  onWheel(t) {
    let i = 5 * t.deltaX;
    if (!Number.isFinite(i) || i === 0) return;
    let r = this.field;
    i < 0 && r.scrollLeft === 0 || i > 0 && r.offsetWidth + r.scrollLeft >= r.scrollWidth || (r.scrollBy({ top: 0, left: i }), t.preventDefault(), t.stopPropagation());
  }
  getHTMLElement(t) {
    let i = t;
    for (; !i.id && i.hasChildren; ) i = t.children[0];
    return this.field.querySelector(`[data-atom-id="${i.id}"]`);
  }
  get context() {
    var t, i;
    return { registers: (t = this.options.registers) != null ? t : {}, smartFence: this.smartFence, letterShapeStyle: this.letterShapeStyle, minFontScale: this.minFontScale, maxMatrixCols: this.maxMatrixCols, placeholderSymbol: (i = this.options.placeholderSymbol) != null ? i : "▢", colorMap: (r) => this.colorMap(r), backgroundColorMap: (r) => this.backgroundColorMap(r), getMacro: (r) => mo(r, this.options.macros), atomIdsSettings: { seed: "random", groupNumbers: !1 } };
  }
};
Se({ speak: (e, t, i) => rb(e, t, i) }, { target: "mathfield" });
function rb(e, t, i) {
  var r;
  i = i ?? { withHighlighting: !1 };
  let { model: a } = e;
  function n(c) {
    let d = null;
    switch (c) {
      case "all":
        d = a.root;
        break;
      case "selection":
        d = a.getAtoms(a.selection);
        break;
      case "left": {
        d = a.getAtoms(a.offsetOf(a.at(a.position).leftSibling), a.position);
        break;
      }
      case "right": {
        d = a.getAtoms(a.position, a.offsetOf(a.at(a.position).rightSibling));
        break;
      }
      case "group":
        d = a.getAtoms(a.getSiblingsRange(a.position));
        break;
      case "parent": {
        let { parent: h } = a.at(a.position);
        h != null && h.parent ? d = h : d = a.root;
        break;
      }
      default:
        d = a.root;
    }
    return d;
  }
  function o(c) {
    let d = "";
    switch (c) {
      case "all":
        console.error("Internal failure: speak all failed");
        break;
      case "selection":
        d = "no selection";
        break;
      case "left":
        d = "at start";
        break;
      case "right":
        d = "at end";
        break;
      case "group":
        console.error("Internal failure: speak group failed");
        break;
      case "parent":
        d = "no parent";
        break;
      default:
        console.error('unknown speak_ param value: "' + c + '"');
        break;
    }
    return d;
  }
  let l = globalThis.MathfieldElement, s = n(t);
  if (s === null) return (r = l.speakHook) == null || r.call(l, o(t)), !1;
  (i.withHighlighting || l.speechEngine === "amazon") && (l.textToSpeechMarkup = globalThis.sre && l.textToSpeechRules === "sre" ? "ssml_step" : "ssml");
  let u = $i(s);
  return Je() && i.withHighlighting ? (Gt().readAloudMathfield = e, zi(e, { forHighlighting: !0 }), l.readAloudHook && l.readAloudHook(e.field, u)) : l.speakHook && l.speakHook(u), !1;
}
function ab(e) {
  var t, i;
  if (!Je()) return;
  let r = globalThis.MathfieldElement;
  if (!r.speechEngine || r.speechEngine === "local") {
    let a = new SpeechSynthesisUtterance(e);
    globalThis.speechSynthesis.speak(a);
  } else if (r.speechEngine === "amazon") if (!("AWS" in window)) console.error("MathLive 0.111.1: AWS SDK not loaded. See https://www.npmjs.com/package/aws-sdk");
  else {
    let a = new globalThis.AWS.Polly({ apiVersion: "2016-06-10" }), n = { OutputFormat: "mp3", VoiceId: (t = r.speechEngineVoice) != null ? t : "Joanna", Engine: ["Amy", "Emma", "Brian", "Ivy", "Joanna", "Kendra", "Kimberly", "Salli", "Joey", "Justin", "Matthew"].includes((i = r.speechEngineVoice) != null ? i : "Joanna") ? "neural" : "standard", Text: e, TextType: "ssml" };
    a.synthesizeSpeech(n, (o, l) => {
      if (o) console.trace(`MathLive 0.111.1: \`polly.synthesizeSpeech()\` error: ${o}`);
      else if (l != null && l.AudioStream) {
        let s = new Uint8Array(l.AudioStream), u = new Blob([s.buffer], { type: "audio/mpeg" }), c = URL.createObjectURL(u);
        new Audio(c).play().catch((d) => console.error(d));
      }
    });
  }
  else r.speechEngine === "google" && console.error("MathLive 0.111.1: The Google speech engine is not supported yet. Please come again.");
}
function jp(e) {
  if (e && (e.classList.remove("ML__highlight"), e.children)) for (let t of e.children) jp(t);
}
function ps(e, t) {
  var i;
  e && (!t || ((i = e.dataset) == null ? void 0 : i.atomId) === t ? (e.classList.add("ML__highlight"), e.children && e.children.length > 0 && [...e.children].forEach((r) => {
    r instanceof HTMLElement && ps(r);
  })) : (e.classList.remove("ML__highlight"), e.children && e.children.length > 0 && [...e.children].forEach((r) => {
    r instanceof HTMLElement && ps(r, t);
  })));
}
function nb(e, t) {
  var i;
  if (!Je()) return;
  if (globalThis.MathfieldElement.speechEngine !== "amazon") {
    console.error("MathLive 0.111.1: Use Amazon TTS Engine for synchronized highlighting"), typeof globalThis.MathfieldElement.speakHook == "function" && globalThis.MathfieldElement.speakHook(t);
    return;
  }
  if (!globalThis.AWS) {
    console.error("MathLive 0.111.1: AWS SDK not loaded. See https://www.npmjs.com/package/aws-sdk");
    return;
  }
  let r = new globalThis.AWS.Polly({ apiVersion: "2016-06-10" }), a = { OutputFormat: "json", VoiceId: (i = globalThis.MathfieldElement.speechEngineVoice) != null ? i : "Joanna", Engine: "standard", Text: t, TextType: "ssml", SpeechMarkTypes: ["ssml"] };
  Gt().readAloudElement = e, r.synthesizeSpeech(a, (n, o) => {
    if (n) {
      console.trace(`MathLive 0.111.1: \`polly.synthesizeSpeech()\` error: ${n}`);
      return;
    }
    if (!(o != null && o.AudioStream)) return;
    let l = new TextDecoder("utf-8").decode(new Uint8Array(o.AudioStream));
    Gt().readAloudMarks = l.split(`
`).map((s) => s ? JSON.parse(s) : {}), Gt().readAloudTokens = [];
    for (let s of Gt().readAloudMarks) s.value && Gt().readAloudTokens.push(s.value);
    Gt().readAloudCurrentMark = "", a.OutputFormat = "mp3", a.SpeechMarkTypes = [], r.synthesizeSpeech(a, (s, u) => {
      if (s) {
        console.trace(`MathLive 0.111.1: \`polly.synthesizeSpeech("${t}") error:${s}`);
        return;
      }
      if (!(u != null && u.AudioStream)) return;
      let c = new Uint8Array(u.AudioStream), d = new Blob([c.buffer], { type: "audio/mpeg" }), h = URL.createObjectURL(d), p = Gt();
      p.readAloudAudio ? p.readAloudAudio.pause() : (p.readAloudAudio = new Audio(), p.readAloudAudio.addEventListener("ended", () => {
        let m = p.readAloudMathfield;
        p.readAloudStatus = "ended", document.body.dispatchEvent(new Event("read-aloud-status-change", { bubbles: !0, composed: !0 })), m ? (zi(m), p.readAloudElement = null, p.readAloudMathfield = null, p.readAloudTokens = [], p.readAloudMarks = [], p.readAloudCurrentMark = "") : jp(p.readAloudElement);
      }), p.readAloudAudio.addEventListener("timeupdate", () => {
        let m = "", b = p.readAloudAudio.currentTime * 1e3 + 100;
        for (let v of p.readAloudMarks) v.time < b && (m = v.value);
        p.readAloudCurrentMark !== m && (p.readAloudCurrentToken = m, m && m === p.readAloudFinalToken ? p.readAloudAudio.pause() : (p.readAloudCurrentMark = m, ps(p.readAloudElement, p.readAloudCurrentMark)));
      })), p.readAloudAudio.src = h, p.readAloudStatus = "playing", document.body.dispatchEvent(new Event("read-aloud-status-change", { bubbles: !0, composed: !0 })), p.readAloudAudio.play();
    });
  });
}
Je() || console.error('MathLive 0.111.1: this version of the MathLive library is for use in the browser. A subset of the API is available on the server side in the "mathlive-ssr" library. If using server side rendering (with React for example) you may want to do a dynamic import of the MathLive library inside a `useEffect()` call.');
var G = /* @__PURE__ */ new WeakMap(), ob = 0.5, Ut = { letterShapeStyle: "mf.letterShapeStyle = ...", horizontalSpacingScale: 'Removed. Use `"thinmuskip"`, `"medmuskip"`, and `"thickmuskip"` registers ', macros: "mf.macros = ...", registers: "mf.registers = ...", backgroundColorMap: "mf.backgroundColorMap = ...", colorMap: "mf.colorMap = ...", enablePopover: "mf.popoverPolicy = ...", mathModeSpace: "mf.mathModeSpace = ...", placeholderSymbol: "mf.placeholderSymbol = ...", readOnly: "mf.readOnly = ...", removeExtraneousParentheses: "mf.removeExtraneousParentheses = ...", scriptDepth: "mf.scriptDepth = ...", smartFence: "mf.smartFence = ...", smartMode: "mf.smartMode = ...", smartSuperscript: "mf.smartSuperscript = ...", inlineShortcutTimeout: "mf.inlineShortcutTimeout = ...", inlineShortcuts: "mf.inlineShortcuts = ...", keybindings: "mf.keybindings = ...", virtualKeyboardMode: "mf.mathVirtualKeyboardPolicy = ...", customVirtualKeyboardLayers: "mathVirtualKeyboard.layers = ...", customVirtualKeyboards: "mathVirtualKeyboard.layouts = ...", keypressSound: "mathVirtualKeyboard.keypressSound = ...", keypressVibration: "mathVirtualKeyboard.keypressVibration = ...", plonkSound: "mathVirtualKeyboard.plonkSound = ...", virtualKeyboardContainer: "mathVirtualKeyboard.container = ...", virtualKeyboardLayout: "mathVirtualKeyboard.alphabeticLayout = ...", virtualKeyboardTheme: "No longer supported", virtualKeyboardToggleGlyph: "No longer supported", virtualKeyboardToolbar: "mathVirtualKeyboard.editToolbar = ...", virtualKeyboards: "Use `mathVirtualKeyboard.layouts`", speechEngine: "`MathfieldElement.speechEngine`", speechEngineRate: "`MathfieldElement.speechEngineRate`", speechEngineVoice: "`MathfieldElement.speechEngineVoice`", textToSpeechMarkup: "`MathfieldElement.textToSpeechMarkup`", textToSpeechRules: "`MathfieldElement.textToSpeechRules`", textToSpeechRulesOptions: "`MathfieldElement.textToSpeechRulesOptions`", readAloudHook: "`MathfieldElement.readAloudHook`", speakHook: "`MathfieldElement.speakHook`", computeEngine: "`MathfieldElement.computeEngine`", fontsDirectory: "`MathfieldElement.fontsDirectory`", soundsDirectory: "`MathfieldElement.soundsDirectory`", createHTML: "`MathfieldElement.createHTML`", onExport: "`mf.onExport`", onInlineShortcut: "`mf.onInlineShortcut`", onScrollIntoView: "`mf.onScrollIntoView`", locale: "MathfieldElement.locale = ...", strings: "MathfieldElement.strings = ...", decimalSeparator: "MathfieldElement.decimalSeparator = ...", fractionNavigationOrder: "MathfieldElement.fractionNavigationOrder = ..." }, de = class Si extends HTMLElement {
  constructor(t) {
    if (super(), this._observer = null, t) {
      let i = [];
      for (let r of Object.keys(t)) if (Ut[r]) if (Ut[r].startsWith("mf.")) if (Ut[r].startsWith(`mf.${r}`)) i.push(`Option \`${r}\` cannot be used as a constructor option. Use ${Ut[r]}`);
      else {
        let a = Ut[r].match(/([a-zA-Z]+) =/);
        i.push(`Option \`${r}\` has been renamed \`${a[1]}\``);
      }
      else i.push(`Option \`${r}\` cannot be used as a constructor option. Use ${Ut[r]}`);
      if (i.length > 0) {
        for (let r of i) ;
        console.groupEnd();
      }
    }
    if (Tn() && (this._internals = this.attachInternals(), this._internals.role = "group"), this.attachShadow({ mode: "open", delegatesFocus: !0 }), this.shadowRoot && "adoptedStyleSheets" in this.shadowRoot) {
      this.shadowRoot.adoptedStyleSheets = [Li("core"), Li("mathfield"), Li("mathfield-element"), Li("ui"), Li("menu")], this.shadowRoot.appendChild(document.createElement("span"));
      let i = document.createElement("slot");
      i.style.display = "none", this.shadowRoot.appendChild(i);
    } else this.shadowRoot.innerHTML = "<style>" + Yt("core") + Yt("mathfield") + Yt("mathfield-element") + Yt("ui") + Yt("menu") + '</style><span></span><slot style="display:none"></slot>';
    t && this._setOptions(t);
  }
  static get formAssociated() {
    return Tn();
  }
  static get optionsAttributes() {
    return { "default-mode": "string", "letter-shape-style": "string", "min-font-scale": "number", "max-matrix-cols": "number", "popover-policy": "string", "math-mode-space": "string", "read-only": "boolean", "remove-extraneous-parentheses": "on/off", "smart-fence": "on/off", "smart-mode": "on/off", "smart-superscript": "on/off", "inline-shortcut-timeout": "string", "script-depth": "string", placeholder: "string", "virtual-keyboard-target-origin": "string", "math-virtual-keyboard-policy": "string" };
  }
  static get observedAttributes() {
    return [...Object.keys(this.optionsAttributes), "contenteditable", "disabled", "readonly", "read-only", "aria-label", "aria-labelledby", "title"];
  }
  static get fontsDirectory() {
    return this._fontsDirectory;
  }
  static set fontsDirectory(t) {
    t !== this._fontsDirectory && (this._fontsDirectory = t, I1());
  }
  get fontsDirectory() {
    throw new Error("Use MathfieldElement.fontsDirectory instead");
  }
  set fontsDirectory(t) {
    throw new Error("Use MathfieldElement.fontsDirectory instead");
  }
  static get soundsDirectory() {
    return this._soundsDirectory;
  }
  static set soundsDirectory(t) {
    this._soundsDirectory = t, this.audioBuffers = {};
  }
  get soundsDirectory() {
    throw new Error("Use MathfieldElement.soundsDirectory instead");
  }
  set soundsDirectory(t) {
    throw new Error("Use MathfieldElement.soundsDirectory instead");
  }
  static get keypressSound() {
    return this._keypressSound;
  }
  static set keypressSound(t) {
    var i, r, a;
    this.audioBuffers = {}, t === null ? this._keypressSound = { spacebar: null, return: null, delete: null, default: null } : typeof t == "string" ? this._keypressSound = { spacebar: t, return: t, delete: t, default: t } : typeof t == "object" && "default" in t && (this._keypressSound = { spacebar: (i = t.spacebar) != null ? i : t.default, return: (r = t.return) != null ? r : t.default, delete: (a = t.delete) != null ? a : t.default, default: t.default });
  }
  static get plonkSound() {
    return this._plonkSound;
  }
  static set plonkSound(t) {
    this.audioBuffers = {}, this._plonkSound = t;
  }
  static get audioContext() {
    return this._audioContext || (this._audioContext = new AudioContext()), this._audioContext;
  }
  static get speechEngine() {
    return this._speechEngine;
  }
  static set speechEngine(t) {
    this._speechEngine = t;
  }
  static get speechEngineRate() {
    return this._speechEngineRate;
  }
  static set speechEngineRate(t) {
    this._speechEngineRate = t;
  }
  static get speechEngineVoice() {
    return this._speechEngineVoice;
  }
  static set speechEngineVoice(t) {
    this._speechEngineVoice = t;
  }
  static get textToSpeechMarkup() {
    return this._textToSpeechMarkup;
  }
  static set textToSpeechMarkup(t) {
    this._textToSpeechMarkup = t;
  }
  static get textToSpeechRules() {
    return this._textToSpeechRules;
  }
  static set textToSpeechRules(t) {
    this._textToSpeechRules = t;
  }
  static get textToSpeechRulesOptions() {
    return this._textToSpeechRulesOptions;
  }
  static set textToSpeechRulesOptions(t) {
    this._textToSpeechRulesOptions = t;
  }
  static get locale() {
    return O.locale;
  }
  static set locale(t) {
    t === "auto" && (t = navigator.language.slice(0, 5)), O.locale = t;
  }
  get locale() {
    throw new Error("Use MathfieldElement.locale instead");
  }
  set locale(t) {
    throw new Error("Use MathfieldElement.locale instead");
  }
  static get strings() {
    return O.strings;
  }
  static set strings(t) {
    O.merge(t);
  }
  get strings() {
    throw new Error("Use MathfieldElement.strings instead");
  }
  set strings(t) {
    throw new Error("Use MathfieldElement.strings instead");
  }
  static get decimalSeparator() {
    return this._decimalSeparator;
  }
  static set decimalSeparator(t) {
    this._decimalSeparator = t, this._computeEngine;
  }
  get decimalSeparator() {
    throw new Error("Use MathfieldElement.decimalSeparator instead");
  }
  set decimalSeparator(t) {
    throw new Error("Use MathfieldElement.decimalSeparator instead");
  }
  static set scientificNotationTemplate(t) {
    this._scientificNotationTemplate = t;
  }
  static get scientificNotationTemplate() {
    return this._scientificNotationTemplate;
  }
  static get fractionNavigationOrder() {
    return Nn.fractionNavigationOrder;
  }
  static set fractionNavigationOrder(t) {
    if (t !== "numerator-denominator" && t !== "denominator-numerator") throw new Error("Invalid value");
    Nn.fractionNavigationOrder !== t && (Nn.fractionNavigationOrder = t, i0());
  }
  static get computeEngine() {
    var t, i;
    if (this._computeEngine === void 0) {
      let r = window[Symbol.for("io.cortexjs.compute-engine")], a = r == null ? void 0 : r.ComputeEngine;
      if (!a) return null;
      if (this._computeEngine = new a(), this._computeEngine && this.decimalSeparator === ",") {
        let [n, o] = String((t = r == null ? void 0 : r.version) != null ? t : "").split(".").map((l) => parseInt(l, 10));
        (n > 0 || n === 0 && o >= 58) && (this._computeEngine.latexOptions = y(f({}, this._computeEngine.latexOptions), { decimalSeparator: "{,}" }));
      }
    }
    return (i = this._computeEngine) != null ? i : null;
  }
  static set computeEngine(t) {
    this._computeEngine = t;
  }
  get computeEngine() {
    throw new Error("Use MathfieldElement.computeEngine instead");
  }
  set computeEngine(t) {
    throw new Error("Use MathfieldElement.computeEngine instead");
  }
  static get isFunction() {
    return typeof this._isFunction != "function" ? () => !1 : this._isFunction;
  }
  static set isFunction(t) {
    this._isFunction = t, i0();
  }
  static async loadSound(t) {
    delete this.audioBuffers[t];
    let i = "";
    switch (t) {
      case "keypress":
        i = this._keypressSound.default;
        break;
      case "return":
        i = this._keypressSound.return;
        break;
      case "spacebar":
        i = this._keypressSound.spacebar;
        break;
      case "delete":
        i = this._keypressSound.delete;
        break;
      case "plonk":
        i = this.plonkSound;
        break;
    }
    if (typeof i != "string") return;
    i = i.trim();
    let r = this.soundsDirectory;
    if (!(r == null || r === "null" || i === "none" || i === "null")) try {
      let a = await (await fetch(await lp(`${r}/${i}`))).arrayBuffer(), n = await this.audioContext.decodeAudioData(a);
      this.audioBuffers[t] = n;
    } catch {
    }
  }
  static async playSound(t) {
    if ((this.audioContext.state === "suspended" || this.audioContext.state === "interrupted") && await this.audioContext.resume(), this.audioBuffers[t] || await this.loadSound(t), !this.audioBuffers[t]) return;
    let i = this.audioContext.createBufferSource();
    i.buffer = this.audioBuffers[t];
    let r = this.audioContext.createGain();
    r.gain.value = ob, i.connect(r).connect(this.audioContext.destination), i.start();
  }
  showMenu(t) {
    var i, r;
    return (r = (i = this._mathfield) == null ? void 0 : i.showMenu(t)) != null ? r : !1;
  }
  get mathVirtualKeyboard() {
    throw new Error("The `mathVirtualKeyboard` property is not available on the MathfieldElement. Use `window.mathVirtualKeyboard` instead.");
  }
  onPointerDown() {
    window.addEventListener("pointerup", (t) => {
      let i = this._mathfield;
      if (i && t.target === this && !i.disabled) {
        this.dispatchEvent(new MouseEvent("click", { altKey: t.altKey, button: t.button, buttons: t.buttons, clientX: t.clientX, clientY: t.clientY, ctrlKey: t.ctrlKey, metaKey: t.metaKey, movementX: t.movementX, movementY: t.movementY, relatedTarget: t.relatedTarget, screenX: t.screenX, screenY: t.screenY, shiftKey: t.shiftKey }));
        let r = this.getOffsetFromPoint(t.clientX, t.clientY);
        r >= 0 && Si.openUrl(Mf(i, r)), t.pointerType === "touch" && this.selectionIsCollapsed && (this.position = r);
      }
    }, { once: !0 });
  }
  getPromptValue(t, i) {
    var r, a;
    return (a = (r = this._mathfield) == null ? void 0 : r.getPromptValue(t, i)) != null ? a : "";
  }
  setPromptValue(t, i, r) {
    var a;
    (a = this._mathfield) == null || a.setPromptValue(t, i, r);
  }
  getPromptRange(t) {
    var i, r;
    return (r = (i = this._mathfield) == null ? void 0 : i.getPromptRange(t)) != null ? r : null;
  }
  getPrompts(t) {
    var i, r;
    return (r = (i = this._mathfield) == null ? void 0 : i.getPrompts(t)) != null ? r : [];
  }
  get hasEditableContent() {
    var t, i;
    return (i = (t = this._mathfield) == null ? void 0 : t.hasEditableContent) != null ? i : !1;
  }
  get form() {
    var t;
    return (t = this._internals) == null ? void 0 : t.form;
  }
  get name() {
    var t;
    return (t = this.getAttribute("name")) != null ? t : "";
  }
  get type() {
    return this.localName;
  }
  get mode() {
    var t, i;
    return (i = (t = this._mathfield) == null ? void 0 : t.model.mode) != null ? i : this.defaultMode === "text" ? "text" : "math";
  }
  set mode(t) {
    var i;
    (i = this._mathfield) == null || i.switchMode(t);
  }
  get errors() {
    var t, i;
    return (i = (t = this._mathfield) == null ? void 0 : t.errors) != null ? i : [];
  }
  _getOptions(t) {
    return this._mathfield ? Di(this._mathfield.options, t) : G.has(this) ? f({}, Di(f(f({}, Vn()), no(G.get(this).options)), t)) : null;
  }
  getOptions(t) {
    return this._mathfield ? Di(this._mathfield.options, t) : G.has(this) ? Di(f(f({}, Vn()), no(G.get(this).options)), t) : null;
  }
  reflectAttributes() {
    let t = Vn(), i = this._getOptions();
    Object.keys(Si.optionsAttributes).forEach((r) => {
      let a = r === "placeholder" ? "contentPlaceholder" : Mt(r);
      Si.optionsAttributes[r] === "on/off" ? t[a] !== i[a] ? this.setAttribute(r, i[a] ? "on" : "off") : this.removeAttribute(r) : t[a] !== i[a] && (Si.optionsAttributes[r] === "boolean" ? i[a] ? this.setAttribute(r, "") : this.removeAttribute(r) : (typeof i[a] == "string" || typeof i[a] == "number") && this.setAttribute(r, i[a].toString()));
    });
  }
  getOption(t) {
    return this._getOptions([t])[t];
  }
  _getOption(t) {
    return this._getOptions([t])[t];
  }
  _setOptions(t) {
    if (this._mathfield) this._mathfield.setOptions(t);
    else if (G.has(this)) {
      let i = f(f({}, G.get(this).options), t);
      G.set(this, y(f({}, G.get(this)), { selection: { ranges: i.readOnly ? [[0, 0]] : [[0, -1]] }, options: i }));
    } else G.set(this, { value: void 0, selection: { ranges: [[0, 0]] }, options: t, menuItems: void 0 });
    this.reflectAttributes();
  }
  setOptions(t) {
    for (let i of Object.keys(t)) Ut[i] && `${i}${Ut[i]}`;
    console.groupEnd(), this._setOptions(t);
  }
  executeCommand(...t) {
    var i, r;
    let a;
    if (t.length === 1 ? a = t[0] : a = [t[0], ...t.slice(1)], a) return (r = (i = this._mathfield) == null ? void 0 : i.executeCommand(a)) != null ? r : !1;
    throw new Error("Invalid selector");
  }
  getValue(t, i, r) {
    var a, n;
    if (this._mathfield) return this._mathfield.model.getValue(t, i, r);
    if (G.has(this)) {
      let o, l, s;
      if (On(t) ? ([o, l] = t.ranges[0], s = i) : Qn(t) ? ([o, l] = t, s = i) : Zt(t) && Zt(i) ? (o = t, l = i, s = r) : (o = 0, l = -1, s = t), (s === void 0 || s === "latex") && o === 0 && l === -1) return (n = (a = G.get(this).value) != null ? a : this.textContent) != null ? n : "";
    }
    return "";
  }
  setValue(t, i) {
    if (this._mathfield && t !== void 0) {
      if (this._mathfield.model.getValue() === t) return;
      i != null || (i = { silenceNotifications: !0, mode: "math" }), this._mathfield.setValue(t, i);
      return;
    }
    if (G.has(this)) {
      let a = G.get(this).options;
      G.set(this, { value: t, selection: { ranges: [[-1, -1]], direction: "forward" }, options: a, menuItems: void 0 });
      return;
    }
    let r = Bn(this);
    G.set(this, { value: t, selection: { ranges: [[-1, -1]], direction: "forward" }, options: r, menuItems: void 0 });
  }
  hasFocus() {
    var t, i;
    return (i = (t = this._mathfield) == null ? void 0 : t.hasFocus()) != null ? i : !1;
  }
  focus() {
    var t;
    this.disabled || (t = this._mathfield) == null || t.focus();
  }
  blur() {
    var t;
    (t = this._mathfield) == null || t.blur();
  }
  select() {
    var t;
    (t = this._mathfield) == null || t.select();
  }
  insert(t, i) {
    var r, a;
    return (a = (r = this._mathfield) == null ? void 0 : r.insert(t, i)) != null ? a : !1;
  }
  applyStyle(t, i) {
    var r;
    return (r = this._mathfield) == null ? void 0 : r.applyStyle(t, i);
  }
  queryStyle(t) {
    var i, r;
    return (r = (i = this._mathfield) == null ? void 0 : i.queryStyle(t)) != null ? r : "none";
  }
  getOffsetFromPoint(t, i, r) {
    return this._mathfield ? Hn(this._mathfield, t, i, r) : -1;
  }
  getElementInfo(t) {
    return hh(this._mathfield, t);
  }
  resetUndo() {
    var t;
    (t = this._mathfield) == null || t.resetUndo();
  }
  canUndo() {
    return this._mathfield ? this._mathfield.canUndo() : !1;
  }
  canRedo() {
    return this._mathfield ? this._mathfield.canRedo() : !1;
  }
  handleEvent(t) {
    var i, r, a, n, o;
    if (tt.state !== "closed" || ((r = (i = this._mathfield) == null ? void 0 : i.menu) == null ? void 0 : r.state) !== "closed" || (t.type === "pointerdown" && this.onPointerDown(), t.type === "focus") || t.type !== "blur") return;
    let l = P0();
    l && (a = window == null ? void 0 : window.mathVirtualKeyboard) != null && a.visible || ((n = tt.scrim) == null ? void 0 : n.state) !== "closed" || l && Qp() || (o = this._mathfield) == null || o.onBlur({ dispatchEvents: !1 });
  }
  connectedCallback() {
    var t, i, r, a;
    let n = this.shadowRoot, o = n.host, l = window.getComputedStyle(this).userSelect !== "none";
    if (l) o.addEventListener("pointerdown", this, !0);
    else {
      let c = n.querySelector("span");
      c.style.pointerEvents = "none";
    }
    o.addEventListener("focus", this, !0), o.addEventListener("blur", this, !0), this._observer = new MutationObserver(() => {
      var c;
      this.value = (c = this.textContent) != null ? c : "";
    }), this._observer.observe(this, { childList: !0, characterData: !0, subtree: !0 }), Tn() || this.hasAttribute("role") || this.setAttribute("role", "group"), l && !this.hasAttribute("contenteditable") && this.setAttribute("contenteditable", "true"), this.hasAttribute("tabindex") || this.setAttribute("tabindex", "0");
    let s = n.querySelector("slot:not([name])");
    if (s) try {
      this._style = s.assignedElements().filter((c) => c.tagName.toLowerCase() === "style").map((c) => c.textContent).join("");
    } catch (c) {
      console.error(c);
    }
    if (this._style) {
      let c = document.createElement("style");
      c.textContent = this._style, n.appendChild(c);
    }
    let u = "";
    if (this.hasAttribute("value") ? u = this.getAttribute("value") : u = (t = s == null ? void 0 : s.assignedNodes().map((c) => c.nodeType === 3 ? c.textContent : "").join("").trim()) != null ? t : "", this._mathfield = new ib(n.querySelector(":host > span"), y(f({}, (r = (i = G.get(this)) == null ? void 0 : i.options) != null ? r : Bn(this)), { eventSink: this, value: u })), !G.has(this)) {
      this.upgradeProperty("disabled"), this.upgradeProperty("readonly");
      for (let c of Object.keys(Si.optionsAttributes)) this.upgradeProperty(Mt(c));
    }
    if (!((a = this._mathfield) != null && a.model)) {
      this._mathfield = null;
      return;
    }
    if (G.has(this)) {
      let c = this._mathfield, d = G.get(this), h = d.menuItems;
      c.model.deferNotifications({ content: !1, selection: !1 }, () => {
        let p = d.value;
        p !== void 0 && c.setValue(p), c.model.selection = d.selection, G.delete(this);
      }), h && (this.menuItems = h);
    }
    window.queueMicrotask(() => {
      this.isConnected && this.dispatchEvent(new Event("mount", { cancelable: !1, bubbles: !0, composed: !0 }));
    }), ka();
  }
  disconnectedCallback() {
    var t, i, r;
    if (this.shadowRoot.host.removeEventListener("pointerdown", this, !0), !this._mathfield) return;
    (t = this._observer) == null || t.disconnect(), this._observer = null, this._mathfield.hasFocus() && this._mathfield.onBlur({ dispatchEvents: !0 }), window.queueMicrotask(() => this.dispatchEvent(new Event("unmount", { cancelable: !1, bubbles: !0, composed: !0 })));
    let a = Di(this._mathfield.options, Object.keys(Si.optionsAttributes).map((n) => Mt(n)));
    G.set(this, { value: this._mathfield.getValue(), selection: this._mathfield.model.selection, menuItems: (r = (i = this._mathfield.menu) == null ? void 0 : i.menuItems) != null ? r : void 0, options: a }), this._mathfield.dispose(), this._mathfield = null;
  }
  upgradeProperty(t) {
    if (this.hasOwnProperty(t)) {
      let i = this[t];
      delete this[t], (t === "readonly" || t === "read-only") && (t = "readOnly"), this[t] = i;
    }
  }
  attributeChangedCallback(t, i, r) {
    var a;
    if (i === r) return;
    let n = r !== null;
    switch (t) {
      case "contenteditable":
        ue(this._mathfield);
        break;
      case "aria-label":
      case "aria-labelledby":
      case "title":
        (a = this._mathfield) == null || a.updateAccessibleName();
        break;
      case "placeholder":
        r === !1 && (r = ""), this.placeholder = r;
        break;
      case "disabled":
        this.disabled = n;
        break;
      case "read-only":
      case "readonly":
        this.readOnly = n;
        break;
    }
  }
  get readonly() {
    return this.hasAttribute("readonly") || this.hasAttribute("read-only");
  }
  set readonly(t) {
    let i = !!t;
    i ? this.setAttribute("readonly", "") : (this.removeAttribute("readonly"), this.removeAttribute("read-only")), this._setOptions({ readOnly: i });
  }
  get disabled() {
    return this.hasAttribute("disabled");
  }
  set disabled(t) {
    var i;
    let r = !!t;
    r ? this.setAttribute("disabled", "") : this.removeAttribute("disabled"), Tn() ? this._internals.ariaDisabled = r ? "true" : "false" : this.setAttribute("aria-disabled", r ? "true" : "false"), r && (i = this._mathfield) != null && i.hasFocus && window.mathVirtualKeyboard.visible && this._mathfield.executeCommand("hideVirtualKeyboard");
  }
  get value() {
    return this.getValue();
  }
  set value(t) {
    this.setValue(t);
  }
  get defaultMode() {
    return this._getOption("defaultMode");
  }
  set defaultMode(t) {
    this._setOptions({ defaultMode: t });
  }
  get macros() {
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    return this._getOption("macros");
  }
  set macros(t) {
    this._setOptions({ macros: t });
  }
  get registers() {
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    let t = this;
    return new Proxy({}, { get: (i, r) => {
      if (typeof r == "string") return t._getOption("registers")[r];
    }, set(i, r, a) {
      return typeof r != "string" ? !1 : (t._setOptions({ registers: y(f({}, t._getOption("registers")), { [r]: a }) }), !0);
    }, ownKeys: () => Reflect.ownKeys(t._getOption("registers")), getOwnPropertyDescriptor: (i, r) => {
      let a = t._getOption("registers")[r];
      if (a !== void 0) return { configurable: !0, enumerable: !0, value: a, writable: !0 };
    } });
  }
  set registers(t) {
    this._setOptions({ registers: t });
  }
  get colorMap() {
    return this._getOption("colorMap");
  }
  set colorMap(t) {
    this._setOptions({ colorMap: t });
  }
  get backgroundColorMap() {
    return this._getOption("backgroundColorMap");
  }
  set backgroundColorMap(t) {
    this._setOptions({ backgroundColorMap: t });
  }
  get letterShapeStyle() {
    return this._getOption("letterShapeStyle");
  }
  set letterShapeStyle(t) {
    this._setOptions({ letterShapeStyle: t });
  }
  get minFontScale() {
    return this._getOption("minFontScale");
  }
  set minFontScale(t) {
    this._setOptions({ minFontScale: t });
  }
  get maxMatrixCols() {
    return this._getOption("maxMatrixCols");
  }
  set maxMatrixCols(t) {
    this._setOptions({ maxMatrixCols: t });
  }
  get smartMode() {
    return this._getOption("smartMode");
  }
  set smartMode(t) {
    this._setOptions({ smartMode: t });
  }
  get smartFence() {
    return this._getOption("smartFence");
  }
  set smartFence(t) {
    this._setOptions({ smartFence: t });
  }
  get smartSuperscript() {
    return this._getOption("smartSuperscript");
  }
  set smartSuperscript(t) {
    this._setOptions({ smartSuperscript: t });
  }
  get scriptDepth() {
    return this._getOption("scriptDepth");
  }
  set scriptDepth(t) {
    this._setOptions({ scriptDepth: t });
  }
  get removeExtraneousParentheses() {
    return this._getOption("removeExtraneousParentheses");
  }
  set removeExtraneousParentheses(t) {
    this._setOptions({ removeExtraneousParentheses: t });
  }
  get mathModeSpace() {
    return this._getOption("mathModeSpace");
  }
  set mathModeSpace(t) {
    this._setOptions({ mathModeSpace: t });
  }
  get placeholderSymbol() {
    return this._getOption("placeholderSymbol");
  }
  set placeholderSymbol(t) {
    this._setOptions({ placeholderSymbol: t });
  }
  get placeholder() {
    return this._getOption("contentPlaceholder");
  }
  set placeholder(t) {
    this._setOptions({ contentPlaceholder: t });
  }
  get popoverPolicy() {
    return this._getOption("popoverPolicy");
  }
  set popoverPolicy(t) {
    this._setOptions({ popoverPolicy: t });
  }
  get environmentPopoverPolicy() {
    return this._getOption("environmentPopoverPolicy");
  }
  set environmentPopoverPolicy(t) {
    this._setOptions({ environmentPopoverPolicy: t });
  }
  get menuItems() {
    var t;
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    return (t = this._mathfield.menu._menuItems.map((i) => i.menuItem)) != null ? t : [];
  }
  set menuItems(t) {
    var i;
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    if (this._mathfield) {
      let r = (i = this._mathfield.element) == null ? void 0 : i.querySelector("[part=menu-toggle]");
      r && (r.style.display = t.length === 0 ? "none" : ""), this._mathfield.menu.menuItems = t;
    }
  }
  get mathVirtualKeyboardPolicy() {
    return this._getOption("mathVirtualKeyboardPolicy");
  }
  set mathVirtualKeyboardPolicy(t) {
    this._setOptions({ mathVirtualKeyboardPolicy: t });
  }
  get inlineShortcuts() {
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    return this._getOption("inlineShortcuts");
  }
  set inlineShortcuts(t) {
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    this._setOptions({ inlineShortcuts: t });
  }
  get inlineShortcutTimeout() {
    return this._getOption("inlineShortcutTimeout");
  }
  set inlineShortcutTimeout(t) {
    this._setOptions({ inlineShortcutTimeout: t });
  }
  get keybindings() {
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    return this._getOption("keybindings");
  }
  set keybindings(t) {
    if (!this._mathfield) throw new Error("Mathfield not mounted");
    this._setOptions({ keybindings: t });
  }
  get onInsertStyle() {
    let t = this._getOption("onInsertStyle");
    return t === void 0 ? Ks : t;
  }
  set onInsertStyle(t) {
    this._setOptions({ onInsertStyle: t });
  }
  get onInlineShortcut() {
    return this._getOption("onInlineShortcut");
  }
  set onInlineShortcut(t) {
    this._setOptions({ onInlineShortcut: t });
  }
  get onScrollIntoView() {
    return this._getOption("onScrollIntoView");
  }
  set onScrollIntoView(t) {
    this._setOptions({ onScrollIntoView: t });
  }
  get onExport() {
    return this._getOption("onExport");
  }
  set onExport(t) {
    this._setOptions({ onExport: t });
  }
  get readOnly() {
    return this._getOption("readOnly");
  }
  set readOnly(t) {
    this._setOptions({ readOnly: t });
  }
  get isSelectionEditable() {
    var t, i;
    return (i = (t = this._mathfield) == null ? void 0 : t.isSelectionEditable) != null ? i : !1;
  }
  setPromptState(t, i, r) {
    var a;
    (a = this._mathfield) == null || a.setPromptState(t, i, r);
  }
  getPromptState(t) {
    var i, r;
    return (r = (i = this._mathfield) == null ? void 0 : i.getPromptState(t)) != null ? r : [void 0, !0];
  }
  get selection() {
    return this._mathfield ? this._mathfield.model.selection : G.has(this) ? G.get(this).selection : { ranges: [[0, 0]], direction: "forward" };
  }
  set selection(t) {
    if (typeof t == "number" && (t = { ranges: [[t, t]] }), this._mathfield) {
      this._mathfield.model.selection = t, ue(this._mathfield);
      return;
    }
    if (G.has(this)) {
      G.set(this, y(f({}, G.get(this)), { selection: t }));
      return;
    }
    G.set(this, { value: void 0, selection: t, options: Bn(this), menuItems: void 0 });
  }
  get selectionIsCollapsed() {
    let t = this.selection;
    return t.ranges.length === 1 && t.ranges[0][0] === t.ranges[0][1];
  }
  get position() {
    return this._mathfield ? this._mathfield.model.position : G.has(this) ? G.get(this).selection.ranges[0][0] : 0;
  }
  set position(t) {
    if (this._mathfield && (this._mathfield.model.position = t, ue(this._mathfield)), G.has(this)) {
      G.set(this, y(f({}, G.get(this)), { selection: { ranges: [[t, t]] } }));
      return;
    }
    G.set(this, { value: void 0, selection: { ranges: [[t, t]] }, options: Bn(this), menuItems: void 0 });
  }
  get lastOffset() {
    var t, i;
    return (i = (t = this._mathfield) == null ? void 0 : t.model.lastOffset) != null ? i : -1;
  }
};
de.version = "0.111.1", de.openUrl = (e) => {
  if (!e) return;
  let t = new URL(e);
  if (!["http:", "https:", "file:"].includes(t.protocol.toLowerCase())) {
    de.playSound("plonk");
    return;
  }
  window.open(t, "_blank");
}, de._fontsDirectory = "./fonts/", de._soundsDirectory = "./sounds", de.keypressVibration = !0, de._keypressSound = { spacebar: "keypress-spacebar.wav", return: "keypress-return.wav", delete: "keypress-delete.wav", default: "keypress-standard.wav" }, de._plonkSound = "plonk.wav", de.audioBuffers = {}, de.createHTML = (e) => e, de._speechEngineRate = "100%", de._speechEngineVoice = "Joanna", de._textToSpeechMarkup = "", de._textToSpeechRules = "mathlive", de._textToSpeechRulesOptions = {}, de.speakHook = ab, de.readAloudHook = nb, de.restoreFocusWhenDocumentFocused = !0, de._decimalSeparator = ".", de._scientificNotationTemplate = "#1\\times10^{#2}", de._isFunction = (e) => {
  var t, i;
  let r = globalThis.MathfieldElement.computeEngine;
  return (i = (t = r == null ? void 0 : r.parse(e).domain) == null ? void 0 : t.isFunction) != null ? i : !1;
};
var Ni = de;
function Mt(e) {
  return e.replace(/[^a-zA-Z\d]+(.)/g, (t, i) => i.toUpperCase());
}
function Bn(e) {
  let t = { readOnly: !1 }, i = Ni.optionsAttributes;
  return Object.keys(i).forEach((r) => {
    var a;
    if (e.hasAttribute(r)) {
      let n = e.getAttribute(r);
      r === "placeholder" ? t.contentPlaceholder = n ?? "" : i[r] === "boolean" ? t[Mt(r)] = !0 : i[r] === "on/off" ? (n = (a = n == null ? void 0 : n.toLowerCase()) != null ? a : "", n === "on" || n === "true" ? t[Mt(r)] = !0 : n === "off" || n === "false" ? t[Mt(r)] = !1 : t[Mt(r)] = void 0) : i[r] === "number" ? t[Mt(r)] = Number.parseFloat(n ?? "0") : t[Mt(r)] = n;
    }
  }), t;
}
function Tn() {
  return !(!("ElementInternals" in window) || !HTMLElement.prototype.attachInternals || !("role" in window.ElementInternals.prototype));
}
var Rs = Ni, B0, T0, F0;
if (Je() && !((B0 = window.customElements) != null && B0.get("math-field"))) {
  window[T0 = Symbol.for("io.cortexjs.mathlive")] != null || (window[T0] = {});
  let e = window[Symbol.for("io.cortexjs.mathlive")];
  e.version = "0.111.1", globalThis.MathfieldElement = Ni, (F0 = window.customElements) == null || F0.define("math-field", Ni);
}
var Fn;
function Hp(e) {
  var t, i;
  if (!Fn) {
    let r = (t = globalThis[Symbol.for("io.cortexjs.compute-engine")]) == null ? void 0 : t.ComputeEngine;
    r ? Fn = new r() : console.error(`MathLive 0.111.1: The CortexJS Compute Engine library is not available.

        Load the library, for example with:

        import "https://esm.run/@cortex-js/compute-engine"`);
  }
  return (i = Fn == null ? void 0 : Fn.box(e).latex) != null ? i : "";
}
var z0 = !1, K0 = null;
function lb() {
  z0 || K0 || (K0 = ka().then(() => {
    z0 = !0;
  }));
}
var Wp = class extends HTMLElement {
  constructor() {
    if (super(), this._hasRendered = !1, this._shadowRoot = this.attachShadow({ mode: "open" }), "adoptedStyleSheets" in this._shadowRoot) this._shadowRoot.adoptedStyleSheets = [Li("core")];
    else {
      let e = document.createElement("style");
      e.textContent = Yt("core"), this._shadowRoot.appendChild(e);
    }
    this._contentSlot = document.createElement("div"), this._contentSlot.style.display = "none", this._contentSlot.setAttribute("part", "content"), this._renderContainer = document.createElement("div"), this._renderContainer.setAttribute("part", "render"), this._renderContainer.setAttribute("aria-hidden", "true"), this._errorFallback = document.createElement("div"), this._errorFallback.style.display = "none", this._errorFallback.setAttribute("part", "error"), this._shadowRoot.appendChild(this._contentSlot), this._shadowRoot.appendChild(this._renderContainer), this._shadowRoot.appendChild(this._errorFallback), this.addEventListener("keydown", this._handleKeydown.bind(this));
  }
  static get observedAttributes() {
    return ["mode", "format", "macros", "letter-shape-style", "min-font-scale", "max-matrix-cols"];
  }
  connectedCallback() {
    lb(), "IntersectionObserver" in window && !this._hasRendered ? (this._observer = new IntersectionObserver((e) => {
      var t;
      e[0].isIntersecting && !this._hasRendered && (this.render(), (t = this._observer) == null || t.disconnect());
    }, { rootMargin: "50px" }), this._observer.observe(this)) : this.render();
  }
  disconnectedCallback() {
    var e;
    (e = this._observer) == null || e.disconnect();
  }
  attributeChangedCallback(e, t, i) {
    t !== i && this._hasRendered && this.render();
  }
  _handleKeydown(e) {
    if (this.getAttribute("tabindex") !== null && (e.key === " " || e.key === "Enter")) {
      e.preventDefault();
      let t = this.getAttribute("aria-label");
      if (t && "speechSynthesis" in window) {
        let i = new SpeechSynthesisUtterance(t);
        speechSynthesis.speak(i);
      }
    }
  }
  get mode() {
    let e = this.getAttribute("mode");
    return e === "textstyle" || e === "displaystyle" ? e : this.getDefaultMathstyle();
  }
  set mode(e) {
    this.setAttribute("mode", e);
  }
  get format() {
    let e = this.getAttribute("format");
    return e === "latex" || e === "ascii-math" || e === "math-json" ? e : "latex";
  }
  set format(e) {
    this.setAttribute("format", e);
  }
  get letterShapeStyle() {
    let e = this.getAttribute("letter-shape-style");
    if (e === "auto" || e === "tex" || e === "iso" || e === "french" || e === "upright") return e;
  }
  set letterShapeStyle(e) {
    e === void 0 ? this.removeAttribute("letter-shape-style") : this.setAttribute("letter-shape-style", e);
  }
  get macros() {
    var e;
    return (e = this.getAttribute("macros")) != null ? e : void 0;
  }
  set macros(e) {
    e === void 0 ? this.removeAttribute("macros") : this.setAttribute("macros", e);
  }
  get minFontScale() {
    let e = this.getAttribute("min-font-scale");
    return e ? parseFloat(e) : void 0;
  }
  set minFontScale(e) {
    e === void 0 ? this.removeAttribute("min-font-scale") : this.setAttribute("min-font-scale", String(e));
  }
  get maxMatrixCols() {
    let e = this.getAttribute("max-matrix-cols");
    return e ? parseInt(e, 10) : void 0;
  }
  set maxMatrixCols(e) {
    e === void 0 ? this.removeAttribute("max-matrix-cols") : this.setAttribute("max-matrix-cols", String(e));
  }
  render() {
    var e, t, i;
    try {
      let r = (t = (e = this.textContent) == null ? void 0 : e.trim()) != null ? t : "";
      if (!r) {
        this._renderContainer.innerHTML = "", this._errorFallback.style.display = "none", this._renderContainer.style.display = "none", this._removeMathML();
        return;
      }
      this._contentSlot.textContent = r;
      let a, n = this.format;
      if (n === "ascii-math") a = B4(r);
      else if (n === "math-json") {
        let s = JSON.parse(r);
        a = Hp(s);
      } else a = r;
      let o = { defaultMode: this.mode === "displaystyle" ? "math" : "inline-math" };
      if (this.letterShapeStyle && (o.letterShapeStyle = this.letterShapeStyle), this.macros) try {
        o.macros = JSON.parse(this.macros);
      } catch (s) {
      }
      this.minFontScale !== void 0 && (o.minFontScale = this.minFontScale), this.maxMatrixCols !== void 0 && (o.maxMatrixCols = this.maxMatrixCols);
      let l = he(a, o);
      this._renderContainer.innerHTML = l, this._renderContainer.style.display = this.getDefaultDisplay(), this._errorFallback.style.display = "none", this._updateAccessibility(a), this._hasRendered = !0, this.dispatchEvent(new CustomEvent("render", { bubbles: !0, composed: !0, detail: { format: n, content: a } }));
    } catch (r) {
      console.error("MathLive static element render error:", r), this._renderContainer.style.display = "none", this._errorFallback.textContent = (i = this.textContent) != null ? i : "", this._errorFallback.style.display = "block", this._removeMathML(), this.dispatchEvent(new CustomEvent("render-error", { bubbles: !0, composed: !0, detail: { error: r, content: this.textContent } }));
    }
  }
  _updateAccessibility(e) {
    if (!this.hasAttribute("aria-label")) try {
      let t = Pp(e);
      this.setAttribute("aria-label", t);
    } catch (t) {
    }
    this.hasAttribute("role") || this.setAttribute("role", "img"), this._addMathML(e);
  }
  _addMathML(e) {
    try {
      let t = Op(e);
      this._mathMLContainer || (this._mathMLContainer = document.createElement("div"), this._mathMLContainer.style.position = "absolute", this._mathMLContainer.style.width = "1px", this._mathMLContainer.style.height = "1px", this._mathMLContainer.style.overflow = "hidden", this._mathMLContainer.style.clip = "rect(0, 0, 0, 0)", this._mathMLContainer.setAttribute("aria-hidden", "false"), this._shadowRoot.appendChild(this._mathMLContainer)), this._mathMLContainer.innerHTML = "<math xmlns='http://www.w3.org/1998/Math/MathML'>" + t + "</math>";
    } catch (t) {
    }
  }
  _removeMathML() {
    this._mathMLContainer && (this._mathMLContainer.remove(), this._mathMLContainer = void 0);
  }
}, sb = class extends Wp {
  getDefaultMathstyle() {
    return "textstyle";
  }
  getDefaultDisplay() {
    return "inline-flex";
  }
}, ub = class extends Wp {
  getDefaultMathstyle() {
    return "displaystyle";
  }
  getDefaultDisplay() {
    return "flex";
  }
};
function cb() {
  var e, t, i, r;
  typeof window < "u" && ((e = window.customElements) != null && e.get("math-span") || (t = window.customElements) == null || t.define("math-span", sb), (i = window.customElements) != null && i.get("math-div") || (r = window.customElements) == null || r.define("math-div", ub));
}
cb();
function db(e, t, i) {
  let r = i, a = 0, n = e.length;
  for (; r < t.length; ) {
    let o = t[r];
    if (a <= 0 && t.slice(r, r + n) === e) return r;
    o === "\\" ? r++ : o === "{" ? a++ : o === "}" && a--, r++;
  }
  return -1;
}
function zn(e, t, i, r, a = "latex") {
  let n = [];
  for (let o of e) if (o.type === "text") {
    let l = o.data, s = !0, u = 0, c;
    c = l.indexOf(t), c !== -1 && (u = c, u > 0 && n.push({ type: "text", data: l.slice(0, u) }), s = !1);
    let d = !1;
    for (; !d; ) {
      if (s) {
        if (c = l.indexOf(t, u), c === -1) {
          d = !0;
          break;
        }
        u !== c && n.push({ type: "text", data: l.slice(u, c) }), u = c;
      } else {
        if (c = db(i, l, u + t.length), c === -1) {
          d = !0;
          break;
        }
        let h = l.slice(u + t.length, c);
        a === "ascii-math" && ([, h] = ca(h, { format: "ascii-math" })), n.push({ type: "math", data: h, mathstyle: r }), u = c + i.length;
      }
      s = !s;
    }
    u < l.length && n.push({ type: "text", data: l.slice(u) });
  } else n.push(o);
  return n;
}
function Up(e, t) {
  var i, r, a, n, o, l, s, u;
  let c = [{ type: "text", data: e }];
  return (r = (i = t.TeX) == null ? void 0 : i.delimiters) != null && r.display && t.TeX.delimiters.display.forEach(([d, h]) => {
    c = zn(c, d, h, "displaystyle");
  }), (n = (a = t.TeX) == null ? void 0 : a.delimiters) != null && n.inline && t.TeX.delimiters.inline.forEach(([d, h]) => {
    c = zn(c, d, h, "textstyle");
  }), (l = (o = t.asciiMath) == null ? void 0 : o.delimiters) != null && l.inline && t.asciiMath.delimiters.inline.forEach(([d, h]) => {
    c = zn(c, d, h, "textstyle", "ascii-math");
  }), (u = (s = t.asciiMath) == null ? void 0 : s.delimiters) != null && u.display && t.asciiMath.delimiters.display.forEach(([d, h]) => {
    c = zn(c, d, h, "displaystyle", "ascii-math");
  }), c;
}
function hb(e, t) {
  let i = document.createElement("span");
  i.setAttribute("translate", "no");
  try {
    let r = "<math xmlns='http://www.w3.org/1998/Math/MathML'>" + t.renderToMathML(e) + "</math>";
    i.innerHTML = globalThis.MathfieldElement.createHTML(r);
  } catch (r) {
    console.error(`MathLive 0.111.1:  Could not convert "${e}"' to MathML with ${r}`), i.textContent = e;
  }
  return i.className = "ML__sr-only", i;
}
function pb(e, t, i) {
  try {
    let r = t.renderToMarkup(e, y(f({}, t), { defaultMode: i === "displaystyle" ? "math" : "inline-math" })), a = document.createElement("span");
    return a.dataset.latex = e, a.style.display = i === "displaystyle" ? "flex" : "inline-flex", a.setAttribute("aria-hidden", "true"), a.setAttribute("translate", "no"), a.innerHTML = globalThis.MathfieldElement.createHTML(r), a;
  } catch (r) {
    return console.error("Could not parse'" + e + "' with ", r), document.createTextNode(e);
  }
}
function ga(e, t, i) {
  var r;
  let a = pb(e, i, t || "textstyle"), n = (r = i.renderAccessibleContent) != null ? r : "";
  if (/\b(mathml|speakable-text)\b/i.test(n)) {
    let o = document.createElement("span");
    if (/\bmathml\b/i.test(n) && i.renderToMathML && o.append(hb(e, i)), /\bspeakable-text\b/i.test(n) && i.renderToSpeakableText) {
      let l = document.createElement("span");
      l.setAttribute("translate", "no");
      let s = i.renderToSpeakableText(e);
      globalThis.MathfieldElement.textToSpeechMarkup === "ssml" ? l.innerHTML = globalThis.MathfieldElement.createHTML(s) : l.textContent = s, l.className = "ML__sr-only", o.append(l);
    }
    return o.append(a), o;
  }
  return a;
}
function mb(e, t) {
  var i;
  if (/^\s*$/.test(e)) return null;
  if ((i = t.TeX) != null && i.processEnvironments && /^\s*\\begin/.test(e)) return [ga(e, "", t)];
  let r = Up(e, t);
  if (r.length === 1 && r[0].type === "text") return null;
  let a = [];
  for (let n of r) n.type === "text" ? a.push(n.data) : a.push(ga(n.data, n.mathstyle === "textstyle" ? "textstyle" : "displaystyle", t));
  return a;
}
function Xp(e, t) {
  var i, r, a, n, o, l, s, u, c, d, h, p, m, b, v, g, w, A;
  if (e.childNodes.length === 1 && e.childNodes[0].nodeType === 3) {
    let k = (i = e.childNodes[0].textContent) != null ? i : "";
    if ((r = t.TeX) != null && r.processEnvironments && /^\s*\\begin/.test(k)) {
      e.textContent = "", e.append(ga(k, "", t));
      return;
    }
    let _ = Up(k, t);
    if (_.length === 1) {
      let C = _[0];
      if (C.type === "text") return;
      e.textContent = "", e.append(ga(C.data, C.mathstyle === "textstyle" ? "textstyle" : "displaystyle", t));
      return;
    }
  }
  let L = [...e.childNodes];
  for (let k of L) if (k.nodeType === 3) {
    let _ = mb((a = k.textContent) != null ? a : "", t);
    _ && k.replaceWith(..._);
  } else if (k.nodeType === 1) {
    let _ = k.nodeName.toLowerCase();
    if (_ === "script") {
      let C = k, D = C.type.toLowerCase();
      if (D === "module" || D === "javascript") continue;
      let F;
      if ((n = t.processScriptTypePattern) != null && n.test(D)) F = (o = C.textContent) != null ? o : "";
      else if ((l = t.processMathJSONScriptTypePattern) != null && l.test(D)) try {
        F = (u = t.serializeToLatex) == null ? void 0 : u.call(t, JSON.parse((s = C.textContent) != null ? s : ""));
      } catch (j) {
        console.error(j);
      }
      if (F) {
        let j = "textstyle";
        for (let x of D.split(";")) {
          let [$, U] = x.split("=");
          $.trim() === "mode" && (j = U.trim() === "display" ? "displaystyle" : "textstyle");
        }
        Fl(C, F, j, t);
      }
    } else {
      let C = k;
      if ((c = t.texClassDisplayPattern) != null && c.test(C.className)) {
        Fl(C, (d = C.textContent) != null ? d : "", "displaystyle", t);
        continue;
      }
      if ((h = t.texClassInlinePattern) != null && h.test(C.className)) {
        Fl(C, (p = C.textContent) != null ? p : "", "textstyle", t);
        continue;
      }
      ((b = (m = t.processClassPattern) == null ? void 0 : m.test(C.className)) != null && b || !((g = (v = t.skipTags) == null ? void 0 : v.includes(_)) != null && g || (A = (w = t.ignoreClassPattern) == null ? void 0 : w.test(C.className)) != null && A)) && Xp(C, t);
    }
  }
}
var fb = { skipTags: ["math-field", "noscript", "style", "textarea", "pre", "code", "annotation", "annotation-xml"], processScriptType: "math/tex", processMathJSONScriptType: "math/json", ignoreClass: "^(tex2jax_ignore|ML__latex)$", processClass: "tex2jax_process", renderAccessibleContent: "mathml", asciiMath: { delimiters: { inline: [["`", "`"]] } }, TeX: { processEnvironments: !0, delimiters: { inline: [["\\(", "\\)"]], display: [["$$", "$$"], ["\\[", "\\]"]] } } };
function gb(e, t) {
  var i, r, a, n, o, l, s, u;
  try {
    let c = f(f({}, fb), t);
    c.ignoreClassPattern = new RegExp((i = c.ignoreClass) != null ? i : ""), c.processClassPattern = new RegExp((r = c.processClass) != null ? r : ""), c.processScriptTypePattern = new RegExp((a = c.processScriptType) != null ? a : ""), c.processMathJSONScriptTypePattern = new RegExp((n = c.processMathJSONScriptType) != null ? n : ""), (l = (o = c.TeX) == null ? void 0 : o.className) != null && l.display && (c.texClassDisplayPattern = new RegExp(c.TeX.className.display)), (u = (s = c.TeX) == null ? void 0 : s.className) != null && u.inline && (c.texClassInlinePattern = new RegExp(c.TeX.className.inline)), ka(), Et("core"), Xp(e, c);
  } catch (c) {
    c instanceof Error ? console.error("renderMathInElement(): " + c.message) : console.error("renderMathInElement(): Could not render math for element", e);
  }
}
function Fl(e, t, i, r) {
  e.parentNode.replaceChild(ga(t, i, r), e);
}
function bb(e, t) {
  let i = oi.singleton;
  return i ? (i.show(), ur(), i.currentLayer = t, i.render(), i.focus(), !0) : !1;
}
function yb() {
  let e = window.mathVirtualKeyboard;
  return e.visible ? e.hide({ animate: !0 }) : e.show({ animate: !0 }), !1;
}
Se({ switchKeyboardLayer: bb, toggleVirtualKeyboard: yb, hideVirtualKeyboard: () => (window.mathVirtualKeyboard.hide({ animate: !0 }), !1), showVirtualKeyboard: () => (window.mathVirtualKeyboard.show({ animate: !0 }), !1) }, { target: "virtual-keyboard" });
function Gt() {
  var e;
  return globalThis[e = Symbol.for("io.cortexjs.mathlive")] != null || (globalThis[e] = {}), globalThis[Symbol.for("io.cortexjs.mathlive")];
}
function Mb(e) {
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => ms(document.body, e)) : ms(document.body, e);
}
function vb(e) {
  if (typeof e == "string") {
    let t = document.getElementById(e);
    if (t === null) throw new Error(`The element with ID "${e}" could not be found.`);
    return t;
  }
  return e;
}
function ms(e, t) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => ms(e, t));
    return;
  }
  let i = vb(e);
  if (!i) return;
  let r = t ?? {};
  r.renderToMarkup != null || (r.renderToMarkup = he), r.renderToMathML != null || (r.renderToMathML = Op), r.renderToSpeakableText != null || (r.renderToSpeakableText = Pp), r.serializeToLatex != null || (r.serializeToLatex = Hp), gb(i, r);
}
var Sb = { mathlive: "0.111.1" };
export {
  ub as MathDivElement,
  sb as MathSpanElement,
  Ni as MathfieldElement,
  gb as _renderMathInElement,
  B4 as convertAsciiMathToLatex,
  kb as convertLatexToAsciiMath,
  he as convertLatexToMarkup,
  Op as convertLatexToMathMl,
  Pp as convertLatexToSpeakableText,
  Gt as globalMathLive,
  mp as initVirtualKeyboardInCurrentBrowsingContext,
  Mb as renderMathInDocument,
  ms as renderMathInElement,
  xb as setKeyboardLayout,
  _b as setKeyboardLayoutLocale,
  wb as validateLatex,
  Sb as version
};
