import _FunctionPrototypeName from "function.prototype.name";
import _ArrayFrom from "array.from";
import _TypeError from "error-cause/TypeError";
function _createForOfIteratorHelper(r, t) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!e) { if (Array.isArray(r) || (e = _unsupportedIterableToArray(r)) || t && r && "number" == typeof r.length) { e && (r = e); var n = 0, F = function () {}; return { s: F, n: function () { return n >= r.length ? { done: !0 } : { done: !1, value: r[n++] }; }, e: function (r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, i = !1; return { s: function () { e = e.call(r); }, n: function () { var r = e.next(); return a = r.done, r; }, e: function (r) { i = !0, o = r; }, f: function () { try { if (!a) { var r = e.return; if (null != r && (r = r.call(e), Object(r) !== r)) throw _TypeError("iterator result is not an object"); } } finally { if (i) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { var _r$constructor; if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = (_r$constructor = r.constructor, typeof _r$constructor === "function" ? _FunctionPrototypeName(_r$constructor) : _r$constructor.name)), "Map" === t || "Set" === t ? _ArrayFrom(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var _iterator = _createForOfIteratorHelper(arr),
  _step;
try {
  for (_iterator.s(); !(_step = _iterator.n()).done;) {
    var i = _step.value;
  }
} catch (err) {
  _iterator.e(err);
} finally {
  _iterator.f();
}
