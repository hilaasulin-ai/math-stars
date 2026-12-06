(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../opt/files/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l2 = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q2 = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v2 = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y2 = /* @__PURE__ */ Symbol.for("react.lazy");
      var z3 = Symbol.iterator;
      function A3(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z3 && a[z3] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B3 = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D2 = {};
      function E3(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B3;
      }
      E3.prototype.isReactComponent = {};
      E3.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E3.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F2() {
      }
      F2.prototype = E3.prototype;
      function G2(a, b, e2) {
        this.props = a;
        this.context = b;
        this.refs = D2;
        this.updater = e2 || B3;
      }
      var H = G2.prototype = new F2();
      H.constructor = G2;
      C(H, E3.prototype);
      H.isPureReactComponent = true;
      var I3 = Array.isArray;
      var J2 = Object.prototype.hasOwnProperty;
      var K2 = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M2(a, b, e2) {
        var d, c = {}, k2 = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J2.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e2;
        else if (1 < g) {
          for (var f2 = Array(g), m = 0; m < g; m++) f2[m] = arguments[m + 2];
          c.children = f2;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l2, type: a, key: k2, ref: h, props: c, _owner: K2.current };
      }
      function N2(a, b) {
        return { $$typeof: l2, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O3(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l2;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q2(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R3(a, b, e2, d, c) {
        var k2 = typeof a;
        if ("undefined" === k2 || "boolean" === k2) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k2) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l2:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q2(h, 0) : d, I3(c) ? (e2 = "", null != a && (e2 = a.replace(P, "$&/") + "/"), R3(c, b, e2, "", function(a2) {
          return a2;
        })) : null != c && (O3(c) && (c = N2(c, e2 + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I3(a)) for (var g = 0; g < a.length; g++) {
          k2 = a[g];
          var f2 = d + Q2(k2, g);
          h += R3(k2, b, e2, f2, c);
        }
        else if (f2 = A3(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q2(k2, g++), h += R3(k2, b, e2, f2, c);
        else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S3(a, b, e2) {
        if (null == a) return a;
        var d = [], c = 0;
        R3(a, d, "", "", function(a2) {
          return b.call(e2, a2, c++);
        });
        return d;
      }
      function T2(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U2 = { current: null };
      var V = { transition: null };
      var W2 = { ReactCurrentDispatcher: U2, ReactCurrentBatchConfig: V, ReactCurrentOwner: K2 };
      function X2() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S3, forEach: function(a, b, e2) {
        S3(a, function() {
          b.apply(this, arguments);
        }, e2);
      }, count: function(a) {
        var b = 0;
        S3(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S3(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O3(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E3;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G2;
      exports.StrictMode = q2;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W2;
      exports.act = X2;
      exports.cloneElement = function(a, b, e2) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k2 = b.ref, h = K2.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f2 in b) J2.call(b, f2) && !L.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
        }
        var f2 = arguments.length - 2;
        if (1 === f2) d.children = e2;
        else if (1 < f2) {
          g = Array(f2);
          for (var m = 0; m < f2; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l2, type: a.type, key: c, ref: k2, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M2;
      exports.createFactory = function(a) {
        var b = M2.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v2, render: a };
      };
      exports.isValidElement = O3;
      exports.lazy = function(a) {
        return { $$typeof: y2, _payload: { _status: -1, _result: a }, _init: T2 };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X2;
      exports.useCallback = function(a, b) {
        return U2.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U2.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U2.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U2.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U2.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e2) {
        return U2.current.useImperativeHandle(a, b, e2);
      };
      exports.useInsertionEffect = function(a, b) {
        return U2.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U2.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U2.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e2) {
        return U2.current.useReducer(a, b, e2);
      };
      exports.useRef = function(a) {
        return U2.current.useRef(a);
      };
      exports.useState = function(a) {
        return U2.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e2) {
        return U2.current.useSyncExternalStore(a, b, e2);
      };
      exports.useTransition = function() {
        return U2.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../opt/files/node_modules/react/index.js
  var require_react = __commonJS({
    "../../opt/files/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f2(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e2 = a[d];
          if (0 < g(e2, b)) a[d] = b, a[c] = e2, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k2(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e2 = a.length, w = e2 >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e2 && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e2 && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l2 = performance;
        exports.unstable_now = function() {
          return l2.now();
        };
      } else {
        p = Date, q2 = p.now();
        exports.unstable_now = function() {
          return p.now() - q2;
        };
      }
      var l2;
      var p;
      var q2;
      var r = [];
      var t = [];
      var u = 1;
      var v2 = null;
      var y2 = 3;
      var z3 = false;
      var A3 = false;
      var B3 = false;
      var D2 = "function" === typeof setTimeout ? setTimeout : null;
      var E3 = "function" === typeof clearTimeout ? clearTimeout : null;
      var F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G2(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k2(t);
          else if (b.startTime <= a) k2(t), b.sortIndex = b.expirationTime, f2(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B3 = false;
        G2(a);
        if (!A3) if (null !== h(r)) A3 = true, I3(J2);
        else {
          var b = h(t);
          null !== b && K2(H, b.startTime - a);
        }
      }
      function J2(a, b) {
        A3 = false;
        B3 && (B3 = false, E3(L), L = -1);
        z3 = true;
        var c = y2;
        try {
          G2(b);
          for (v2 = h(r); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
            var d = v2.callback;
            if ("function" === typeof d) {
              v2.callback = null;
              y2 = v2.priorityLevel;
              var e2 = d(v2.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e2 ? v2.callback = e2 : v2 === h(r) && k2(r);
              G2(b);
            } else k2(r);
            v2 = h(r);
          }
          if (null !== v2) var w = true;
          else {
            var m = h(t);
            null !== m && K2(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v2 = null, y2 = c, z3 = false;
        }
      }
      var N2 = false;
      var O3 = null;
      var L = -1;
      var P = 5;
      var Q2 = -1;
      function M2() {
        return exports.unstable_now() - Q2 < P ? false : true;
      }
      function R3() {
        if (null !== O3) {
          var a = exports.unstable_now();
          Q2 = a;
          var b = true;
          try {
            b = O3(true, a);
          } finally {
            b ? S3() : (N2 = false, O3 = null);
          }
        } else N2 = false;
      }
      var S3;
      if ("function" === typeof F2) S3 = function() {
        F2(R3);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T2 = new MessageChannel(), U2 = T2.port2;
        T2.port1.onmessage = R3;
        S3 = function() {
          U2.postMessage(null);
        };
      } else S3 = function() {
        D2(R3, 0);
      };
      var T2;
      var U2;
      function I3(a) {
        O3 = a;
        N2 || (N2 = true, S3());
      }
      function K2(a, b) {
        L = D2(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A3 || z3 || (A3 = true, I3(J2));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y2;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y2) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y2;
        }
        var c = y2;
        y2 = b;
        try {
          return a();
        } finally {
          y2 = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y2;
        y2 = a;
        try {
          return b();
        } finally {
          y2 = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e2 = -1;
            break;
          case 2:
            e2 = 250;
            break;
          case 5:
            e2 = 1073741823;
            break;
          case 4:
            e2 = 1e4;
            break;
          default:
            e2 = 5e3;
        }
        e2 = c + e2;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e2, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f2(t, a), null === h(r) && a === h(t) && (B3 ? (E3(L), L = -1) : B3 = true, K2(H, c - d))) : (a.sortIndex = e2, f2(r, a), A3 || z3 || (A3 = true, I3(J2)));
        return a;
      };
      exports.unstable_shouldYield = M2;
      exports.unstable_wrapCallback = function(a) {
        var b = y2;
        return function() {
          var c = y2;
          y2 = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y2 = c;
          }
        };
      };
    }
  });

  // ../../opt/files/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../opt/files/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca2 = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da2 = /* @__PURE__ */ new Set();
      var ea2 = {};
      function fa2(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea2[a] = b;
        for (a = 0; a < b.length; a++) da2.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja2 = Object.prototype.hasOwnProperty;
      var ka2 = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la2 = {};
      var ma2 = {};
      function oa(a) {
        if (ja2.call(ma2, a)) return true;
        if (ja2.call(la2, a)) return false;
        if (ka2.test(a)) return ma2[a] = true;
        la2[a] = true;
        return false;
      }
      function pa2(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa2(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa2(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v2(a, b, c, d, e2, f2, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e2;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f2;
        this.removeEmptyString = g;
      }
      var z3 = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z3[a] = new v2(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z3[b] = new v2(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z3[a] = new v2(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z3[a] = new v2(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z3[a] = new v2(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z3[a] = new v2(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z3[a] = new v2(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z3[a] = new v2(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z3[a] = new v2(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa2(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa2
        );
        z3[b] = new v2(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa2);
        z3[b] = new v2(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa2);
        z3[b] = new v2(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z3[a] = new v2(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z3.xlinkHref = new v2("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z3[a] = new v2(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e2 = z3.hasOwnProperty(b) ? z3[b] : null;
        if (null !== e2 ? 0 !== e2.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa2(b, c, e2, d) && (c = null), d || null === e2 ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e2.mustUseProperty ? a[e2.propertyName] = null === c ? 3 === e2.type ? false : "" : c : (b = e2.attributeName, d = e2.attributeNamespace, null === c ? a.removeAttribute(b) : (e2 = e2.type, c = 3 === e2 || 4 === e2 && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua2 = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba2 = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da2 = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa2 = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha2 = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja2 = Symbol.iterator;
      function Ka2(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja2 && a[Ja2] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A3 = Object.assign;
      var La2;
      function Ma(a) {
        if (void 0 === La2) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La2 = b && b[1] || "";
        }
        return "\n" + La2 + a;
      }
      var Na = false;
      function Oa2(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l2) {
              var d = l2;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l2) {
              d = l2;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l2) {
              d = l2;
            }
            a();
          }
        } catch (l2) {
          if (l2 && d && "string" === typeof l2.stack) {
            for (var e2 = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e2.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e2[g] !== f2[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e2[g] !== f2[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e2[g] !== f2[h]) {
                    var k2 = "\n" + e2[g].replace(" at new ", " at ");
                    a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
                    return k2;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa2(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa2(a.type, false), a;
          case 11:
            return a = Oa2(a.type.render, false), a;
          case 1:
            return a = Oa2(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa2(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa2:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba2:
            return (a._context.displayName || "Context") + ".Provider";
          case Da2:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa2(a.type) || "Memo";
          case Ha2:
            b = a._payload;
            a = a._init;
            try {
              return Qa2(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra2(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa2(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
          case 22:
            return "Offscreen";
          case 12:
            return "Profiler";
          case 21:
            return "Scope";
          case 13:
            return "Suspense";
          case 19:
            return "SuspenseList";
          case 25:
            return "TracingMarker";
          case 1:
          case 0:
          case 17:
          case 2:
          case 14:
          case 15:
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta2(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta2(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e2 = c.get, f2 = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e2.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f2.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va2(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta2(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa2(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya2(a, b) {
        var c = b.checked;
        return A3({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za2(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa2(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e2 = 0; e2 < c.length; e2++) b["$" + c[e2]] = true;
          for (c = 0; c < a.length; c++) e2 = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e2 && (a[c].selected = e2), e2 && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e2 = 0; e2 < a.length; e2++) {
            if (a[e2].value === c) {
              a[e2].selected = true;
              d && (a[e2].defaultSelected = true);
              return;
            }
            null !== b || a[e2].disabled || (b = a[e2]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A3({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e2) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e2);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e2 = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e2) : a[c] = e2;
        }
      }
      var tb = A3({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
          case "onClick":
          case "onClickCapture":
          case "onDoubleClick":
          case "onDoubleClickCapture":
          case "onMouseDown":
          case "onMouseDownCapture":
          case "onMouseMove":
          case "onMouseMoveCapture":
          case "onMouseUp":
          case "onMouseUpCapture":
          case "onMouseEnter":
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e2, f2, g, h, k2) {
        var l2 = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l2);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e2, f2, g, h, k2) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e2, f2, g, h, k2) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l2 = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l2);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e2 = c.return;
          if (null === e2) break;
          var f2 = e2.alternate;
          if (null === f2) {
            d = e2.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e2.child === f2.child) {
            for (f2 = e2.child; f2; ) {
              if (f2 === c) return Xb(e2), a;
              if (f2 === d) return Xb(e2), b;
              f2 = f2.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e2, d = f2;
          else {
            for (var g = false, h = e2.child; h; ) {
              if (h === c) {
                g = true;
                c = e2;
                d = f2;
                break;
              }
              if (h === d) {
                g = true;
                d = e2;
                c = f2;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f2.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f2;
                  d = e2;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f2;
                  c = e2;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca2.unstable_scheduleCallback;
      var bc = ca2.unstable_cancelCallback;
      var cc = ca2.unstable_shouldYield;
      var dc = ca2.unstable_requestPaint;
      var B3 = ca2.unstable_now;
      var ec = ca2.unstable_getCurrentPriorityLevel;
      var fc = ca2.unstable_ImmediatePriority;
      var gc = ca2.unstable_UserBlockingPriority;
      var hc = ca2.unstable_NormalPriority;
      var ic = ca2.unstable_LowPriority;
      var jc = ca2.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
          case 1:
            return 1;
          case 2:
            return 2;
          case 4:
            return 4;
          case 8:
            return 8;
          case 16:
            return 16;
          case 32:
            return 32;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e2 = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e2;
          0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
        } else g = c & ~e2, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e2) && (e2 = d & -d, f2 = b & -b, e2 >= f2 || 16 === e2 && 0 !== (f2 & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e2 = 1 << c, d |= a[c], b &= ~e2;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
          case 8:
          case 16:
          case 32:
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
            return b + 5e3;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return -1;
          case 134217728:
          case 268435456:
          case 536870912:
          case 1073741824:
            return -1;
          default:
            return -1;
        }
      }
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e2 = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
          var g = 31 - oc(f2), h = 1 << g, k2 = e2[g];
          if (-1 === k2) {
            if (0 === (h & c) || 0 !== (h & d)) e2[g] = vc(h, b);
          } else k2 <= b && (a.expiredLanes |= h);
          f2 &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e2 = 31 - oc(c), f2 = 1 << e2;
          b[e2] = 0;
          d[e2] = -1;
          a[e2] = -1;
          c &= ~f2;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e2 = 1 << d;
          e2 & b | a[d] & b && (a[d] |= b);
          c &= ~e2;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e2, f2) {
        if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e2] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e2 && -1 === b.indexOf(e2) && b.push(e2);
        return a;
      }
      function Uc(a, b, c, d, e2) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e2), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e2), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e2), true;
          case "pointerover":
            var f2 = e2.pointerId;
            Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e2));
            return true;
          case "gotpointercapture":
            return f2 = e2.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e2)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad2(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca2.unstable_scheduleCallback(ca2.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad2(b2, a);
        }
        if (0 < Kc.length) {
          ad2(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad2(Lc, a);
        null !== Mc && ad2(Mc, a);
        null !== Nc && ad2(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua2.ReactCurrentBatchConfig;
      var dd2 = true;
      function ed2(a, b, c, d) {
        var e2 = C, f2 = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e2, cd.transition = f2;
        }
      }
      function gd2(a, b, c, d) {
        var e2 = C, f2 = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e2, cd.transition = f2;
        }
      }
      function fd(a, b, c, d) {
        if (dd2) {
          var e2 = Yc(a, b, c, d);
          if (null === e2) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e2, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e2; ) {
              var f2 = Cb(e2);
              null !== f2 && Ec(f2);
              f2 = Yc(a, b, c, d);
              null === f2 && hd(a, b, d, id, c);
              if (f2 === e2) break;
              e2 = f2;
            }
            null !== e2 && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
          case "cancel":
          case "click":
          case "close":
          case "contextmenu":
          case "copy":
          case "cut":
          case "auxclick":
          case "dblclick":
          case "dragend":
          case "dragstart":
          case "drop":
          case "focusin":
          case "focusout":
          case "input":
          case "invalid":
          case "keydown":
          case "keypress":
          case "keyup":
          case "mousedown":
          case "mouseup":
          case "paste":
          case "pause":
          case "play":
          case "pointercancel":
          case "pointerdown":
          case "pointerup":
          case "ratechange":
          case "reset":
          case "resize":
          case "seeked":
          case "submit":
          case "touchcancel":
          case "touchend":
          case "touchstart":
          case "volumechange":
          case "change":
          case "selectionchange":
          case "textInput":
          case "compositionstart":
          case "compositionend":
          case "compositionupdate":
          case "beforeblur":
          case "afterblur":
          case "beforeinput":
          case "blur":
          case "fullscreenchange":
          case "focus":
          case "hashchange":
          case "popstate":
          case "select":
          case "selectstart":
            return 1;
          case "drag":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "mousemove":
          case "mouseout":
          case "mouseover":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "scroll":
          case "toggle":
          case "touchmove":
          case "wheel":
          case "mouseenter":
          case "mouseleave":
          case "pointerenter":
          case "pointerleave":
            return 4;
          case "message":
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld2 = null;
      var md2 = null;
      function nd() {
        if (md2) return md2;
        var a, b = ld2, c = b.length, d, e2 = "value" in kd ? kd.value : kd.textContent, f2 = e2.length;
        for (a = 0; a < c && b[a] === e2[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e2[f2 - d]; d++) ;
        return md2 = e2.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od2(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd2() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd2(a) {
        function b(b2, d, e2, f2, g) {
          this._reactName = b2;
          this._targetInst = e2;
          this.type = d;
          this.nativeEvent = f2;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
          this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd2 : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A3(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd2);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd2);
        }, persist: function() {
        }, isPersistent: pd2 });
        return b;
      }
      var sd2 = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td2 = rd2(sd2);
      var ud2 = A3({}, sd2, { view: 0, detail: 0 });
      var vd = rd2(ud2);
      var wd;
      var xd2;
      var yd;
      var Ad2 = A3({}, ud2, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd2 = a.screenY - yd.screenY) : xd2 = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd2;
      } });
      var Bd2 = rd2(Ad2);
      var Cd = A3({}, Ad2, { dataTransfer: 0 });
      var Dd2 = rd2(Cd);
      var Ed2 = A3({}, ud2, { relatedTarget: 0 });
      var Fd2 = rd2(Ed2);
      var Gd = A3({}, sd2, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd2(Gd);
      var Id2 = A3({}, sd2, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd2 = rd2(Id2);
      var Kd = A3({}, sd2, { data: 0 });
      var Ld2 = rd2(Kd);
      var Md = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
      };
      var Nd2 = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A3({}, ud2, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od2(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd2[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od2(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od2(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd2 = rd2(Qd);
      var Sd = A3({}, Ad2, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td2 = rd2(Sd);
      var Ud = A3({}, ud2, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd2(Ud);
      var Wd = A3({}, sd2, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd2(Wd);
      var Yd2 = A3({}, Ad2, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd2 = rd2(Yd2);
      var $d = [9, 13, 27, 32];
      var ae3 = ia && "CompositionEvent" in window;
      var be3 = null;
      ia && "documentMode" in document && (be3 = document.documentMode);
      var ce2 = ia && "TextEvent" in window && !be3;
      var de2 = ia && (!ae3 || be3 && 8 < be3 && 11 >= be3);
      var ee3 = String.fromCharCode(32);
      var fe3 = false;
      function ge3(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he3(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie3 = false;
      function je3(a, b) {
        switch (a) {
          case "compositionend":
            return he3(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe3 = true;
            return ee3;
          case "textInput":
            return a = b.data, a === ee3 && fe3 ? null : a;
          default:
            return null;
        }
      }
      function ke3(a, b) {
        if (ie3) return "compositionend" === a || !ae3 && ge3(a, b) ? (a = nd(), md2 = ld2 = kd = null, ie3 = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de2 && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le3 = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le3[a.type] : "textarea" === b ? true : false;
      }
      function ne2(a, b, c, d) {
        Eb(d);
        b = oe3(b, "onChange");
        0 < b.length && (c = new td2("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe3 = null;
      var qe3 = null;
      function re2(a) {
        se3(a, 0);
      }
      function te2(a) {
        var b = ue3(a);
        if (Wa(b)) return a;
      }
      function ve3(a, b) {
        if ("change" === a) return b;
      }
      var we3 = false;
      if (ia) {
        if (ia) {
          ye3 = "oninput" in document;
          if (!ye3) {
            ze2 = document.createElement("div");
            ze2.setAttribute("oninput", "return;");
            ye3 = "function" === typeof ze2.oninput;
          }
          xe2 = ye3;
        } else xe2 = false;
        we3 = xe2 && (!document.documentMode || 9 < document.documentMode);
      }
      var xe2;
      var ye3;
      var ze2;
      function Ae2() {
        pe3 && (pe3.detachEvent("onpropertychange", Be3), qe3 = pe3 = null);
      }
      function Be3(a) {
        if ("value" === a.propertyName && te2(qe3)) {
          var b = [];
          ne2(b, qe3, a, xb(a));
          Jb(re2, b);
        }
      }
      function Ce3(a, b, c) {
        "focusin" === a ? (Ae2(), pe3 = b, qe3 = c, pe3.attachEvent("onpropertychange", Be3)) : "focusout" === a && Ae2();
      }
      function De3(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te2(qe3);
      }
      function Ee3(a, b) {
        if ("click" === a) return te2(b);
      }
      function Fe2(a, b) {
        if ("input" === a || "change" === a) return te2(b);
      }
      function Ge2(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He3 = "function" === typeof Object.is ? Object.is : Ge2;
      function Ie3(a, b) {
        if (He3(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e2 = c[d];
          if (!ja2.call(b, e2) || !He3(a[e2], b[e2])) return false;
        }
        return true;
      }
      function Je2(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke2(a, b) {
        var c = Je2(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je2(c);
        }
      }
      function Le3(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le3(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me3() {
        for (var a = window, b = Xa2(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa2(a.document);
        }
        return b;
      }
      function Ne3(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe3(a) {
        var b = Me3(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le3(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne3(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e2 = c.textContent.length, f2 = Math.min(d.start, e2);
              d = void 0 === d.end ? f2 : Math.min(d.end, e2);
              !a.extend && f2 > d && (e2 = d, d = f2, f2 = e2);
              e2 = Ke2(c, f2);
              var g = Ke2(
                c,
                d
              );
              e2 && g && (1 !== a.rangeCount || a.anchorNode !== e2.node || a.anchorOffset !== e2.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e2.node, e2.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe2 = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe3 = null;
      var Re3 = null;
      var Se2 = null;
      var Te2 = false;
      function Ue3(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te2 || null == Qe3 || Qe3 !== Xa2(d) || (d = Qe3, "selectionStart" in d && Ne3(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se2 && Ie3(Se2, d) || (Se2 = d, d = oe3(Re3, "onSelect"), 0 < d.length && (b = new td2("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe3)));
      }
      function Ve3(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We3 = { animationend: Ve3("Animation", "AnimationEnd"), animationiteration: Ve3("Animation", "AnimationIteration"), animationstart: Ve3("Animation", "AnimationStart"), transitionend: Ve3("Transition", "TransitionEnd") };
      var Xe2 = {};
      var Ye3 = {};
      ia && (Ye3 = document.createElement("div").style, "AnimationEvent" in window || (delete We3.animationend.animation, delete We3.animationiteration.animation, delete We3.animationstart.animation), "TransitionEvent" in window || delete We3.transitionend.transition);
      function Ze2(a) {
        if (Xe2[a]) return Xe2[a];
        if (!We3[a]) return a;
        var b = We3[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye3) return Xe2[a] = b[c];
        return a;
      }
      var $e2 = Ze2("animationend");
      var af = Ze2("animationiteration");
      var bf = Ze2("animationstart");
      var cf = Ze2("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef2 = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa2(b, [a]);
      }
      for (gf = 0; gf < ef2.length; gf++) {
        hf = ef2[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e2, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa2("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa2("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa2("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa2("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa2("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se3(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e2 = d.event;
          d = d.listeners;
          a: {
            var f2 = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k2 = h.instance, l2 = h.currentTarget;
              h = h.listener;
              if (k2 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h, l2);
              f2 = k2;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k2 = h.instance;
              l2 = h.currentTarget;
              h = h.listener;
              if (k2 !== f2 && e2.isPropagationStopped()) break a;
              nf(e2, h, l2);
              f2 = k2;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D2(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da2.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e2 = ed2;
            break;
          case 4:
            e2 = gd2;
            break;
          default:
            e2 = fd;
        }
        c = e2.bind(null, b, c, a);
        e2 = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e2 = true);
        d ? void 0 !== e2 ? a.addEventListener(b, c, { capture: true, passive: e2 }) : a.addEventListener(b, c, true) : void 0 !== e2 ? a.addEventListener(b, c, { passive: e2 }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e2) {
        var f2 = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e2 || 8 === h.nodeType && h.parentNode === e2) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k2 = g.tag;
              if (3 === k2 || 4 === k2) {
                if (k2 = g.stateNode.containerInfo, k2 === e2 || 8 === k2.nodeType && k2.parentNode === e2) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k2 = g.tag;
              if (5 === k2 || 6 === k2) {
                d = f2 = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f2, e3 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k3 = td2, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od2(c)) break a;
                case "keydown":
                case "keyup":
                  k3 = Rd2;
                  break;
                case "focusin":
                  n = "focus";
                  k3 = Fd2;
                  break;
                case "focusout":
                  n = "blur";
                  k3 = Fd2;
                  break;
                case "beforeblur":
                case "afterblur":
                  k3 = Fd2;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k3 = Bd2;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k3 = Dd2;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k3 = Vd;
                  break;
                case $e2:
                case af:
                case bf:
                  k3 = Hd;
                  break;
                case cf:
                  k3 = Xd;
                  break;
                case "scroll":
                  k3 = vd;
                  break;
                case "wheel":
                  k3 = Zd2;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k3 = Jd2;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k3 = Td2;
              }
              var t = 0 !== (b & 4), J2 = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F2 = u.stateNode;
                5 === u.tag && null !== F2 && (u = F2, null !== x && (F2 = Kb(w, x), null != F2 && t.push(tf(w, F2, u))));
                if (J2) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k3(h2, n, null, c, e3), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k3 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k3 || h2) {
                h2 = e3.window === e3 ? e3 : (h2 = e3.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k3) {
                  if (n = c.relatedTarget || c.toElement, k3 = d2, n = n ? Wc(n) : null, null !== n && (J2 = Vb(n), n !== J2 || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k3 = null, n = d2;
                if (k3 !== n) {
                  t = Bd2;
                  F2 = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td2, F2 = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J2 = null == k3 ? h2 : ue3(k3);
                  u = null == n ? h2 : ue3(n);
                  h2 = new t(F2, w + "leave", k3, c, e3);
                  h2.target = J2;
                  h2.relatedTarget = u;
                  F2 = null;
                  Wc(e3) === d2 && (t = new t(x, w + "enter", n, c, e3), t.target = u, t.relatedTarget = J2, F2 = t);
                  J2 = F2;
                  if (k3 && n) b: {
                    t = k3;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F2 = x; F2; F2 = vf(F2)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k3 && wf(g2, h2, k3, t, false);
                  null !== n && null !== J2 && wf(g2, J2, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue3(d2) : window;
              k3 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k3 || "input" === k3 && "file" === h2.type) var na2 = ve3;
              else if (me3(h2)) if (we3) na2 = Fe2;
              else {
                na2 = De3;
                var xa2 = Ce3;
              }
              else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na2 = Ee3);
              if (na2 && (na2 = na2(a, d2))) {
                ne2(g2, na2, c, e3);
                break a;
              }
              xa2 && xa2(a, h2, d2);
              "focusout" === a && (xa2 = h2._wrapperState) && xa2.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa2 = d2 ? ue3(d2) : window;
            switch (a) {
              case "focusin":
                if (me3(xa2) || "true" === xa2.contentEditable) Qe3 = xa2, Re3 = d2, Se2 = null;
                break;
              case "focusout":
                Se2 = Re3 = Qe3 = null;
                break;
              case "mousedown":
                Te2 = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te2 = false;
                Ue3(g2, c, e3);
                break;
              case "selectionchange":
                if (Pe2) break;
              case "keydown":
              case "keyup":
                Ue3(g2, c, e3);
            }
            var $a2;
            if (ae3) b: {
              switch (a) {
                case "compositionstart":
                  var ba2 = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba2 = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba2 = "onCompositionUpdate";
                  break b;
              }
              ba2 = void 0;
            }
            else ie3 ? ge3(a, c) && (ba2 = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba2 = "onCompositionStart");
            ba2 && (de2 && "ko" !== c.locale && (ie3 || "onCompositionStart" !== ba2 ? "onCompositionEnd" === ba2 && ie3 && ($a2 = nd()) : (kd = e3, ld2 = "value" in kd ? kd.value : kd.textContent, ie3 = true)), xa2 = oe3(d2, ba2), 0 < xa2.length && (ba2 = new Ld2(ba2, a, null, c, e3), g2.push({ event: ba2, listeners: xa2 }), $a2 ? ba2.data = $a2 : ($a2 = he3(c), null !== $a2 && (ba2.data = $a2))));
            if ($a2 = ce2 ? je3(a, c) : ke3(a, c)) d2 = oe3(d2, "onBeforeInput"), 0 < d2.length && (e3 = new Ld2("onBeforeInput", "beforeinput", null, c, e3), g2.push({ event: e3, listeners: d2 }), e3.data = $a2);
          }
          se3(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe3(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e2 = a, f2 = e2.stateNode;
          5 === e2.tag && null !== f2 && (e2 = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e2)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e2)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e2) {
        for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k2 = h.alternate, l2 = h.stateNode;
          if (null !== k2 && k2 === d) break;
          5 === h.tag && null !== l2 && (h = l2, e2 ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e2 || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e2 = c.nextSibling;
          a.removeChild(c);
          if (e2 && 8 === e2.nodeType) if (c = e2.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e2);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e2;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue3(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E3(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G2(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e2 = {}, f2;
        for (f2 in c) e2[f2] = b[f2];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e2);
        return e2;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E3(Wf);
        E3(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G2(H, b);
        G2(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e2 in d) if (!(e2 in b)) throw Error(p(108, Ra2(a) || "Unknown", e2));
        return A3({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G2(H, a);
        G2(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E3(Wf), E3(H), G2(H, a)) : E3(Wf);
        G2(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e2) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e2;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e2 = 32 - oc(d) - 1;
        d &= ~(1 << e2);
        c += 1;
        var f2 = 32 - oc(b) + e2;
        if (30 < f2) {
          var g = e2 - e2 % 5;
          f2 = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e2 -= g;
          rg = 1 << 32 - oc(b) + e2 | c << e2 | d;
          sg = f2 + a;
        } else rg = 1 << f2 | c << e2 | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I3 = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I3) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I3 = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I3 = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I3) return Fg(a), I3 = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I3 = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua2.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e2 = d, f2 = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
            b = function(a2) {
              var b2 = e2.refs;
              null === a2 ? delete b2[f2] : b2[f2] = a2;
            };
            b._stringRef = f2;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e2(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f2(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k2(a2, b2, c2, d2) {
          var f3 = c2.type;
          if (f3 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha2 && Ng(f3) === b2.type)) return d2 = e2(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l2(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e2(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f3) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
          b2 = e2(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q2(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha2:
                var d2 = b2._init;
                return q2(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka2(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e3 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e3 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e3 ? k2(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e3 ? l2(a2, b2, c2, d2) : null;
              case Ha2:
                return e3 = c2._init, r(
                  a2,
                  b2,
                  e3(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka2(c2)) return null !== e3 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y2(a2, b2, c2, d2, e3) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e3);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e3);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e3);
              case Ha2:
                var f3 = d2._init;
                return y2(a2, b2, c2, f3(d2._payload), e3);
            }
            if (eb(d2) || Ka2(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e3, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e3, g2, h2, k3) {
          for (var l3 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e3, u, h2[w], k3);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e3, u);
            g2 = f2(n2, g2, w);
            null === m2 ? l3 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e3, u), I3 && tg(e3, w), l3;
          if (null === u) {
            for (; w < h2.length; w++) u = q2(e3, h2[w], k3), null !== u && (g2 = f2(u, g2, w), null === m2 ? l3 = u : m2.sibling = u, m2 = u);
            I3 && tg(e3, w);
            return l3;
          }
          for (u = d(e3, u); w < h2.length; w++) x = y2(u, e3, w, h2[w], k3), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f2(x, g2, w), null === m2 ? l3 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w);
          return l3;
        }
        function t(e3, g2, h2, k3) {
          var l3 = Ka2(h2);
          if ("function" !== typeof l3) throw Error(p(150));
          h2 = l3.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l3 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e3, m2, n2.value, k3);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e3, m2);
            g2 = f2(t2, g2, w);
            null === u ? l3 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e3,
            m2
          ), I3 && tg(e3, w), l3;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q2(e3, n2.value, k3), null !== n2 && (g2 = f2(n2, g2, w), null === u ? l3 = n2 : u.sibling = n2, u = n2);
            I3 && tg(e3, w);
            return l3;
          }
          for (m2 = d(e3, m2); !n2.done; w++, n2 = h2.next()) n2 = y2(m2, e3, w, n2.value, k3), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f2(n2, g2, w), null === u ? l3 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e3, a2);
          });
          I3 && tg(e3, w);
          return l3;
        }
        function J2(a2, d2, f3, h2) {
          "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
          if ("object" === typeof f3 && null !== f3) {
            switch (f3.$$typeof) {
              case va:
                a: {
                  for (var k3 = f3.key, l3 = d2; null !== l3; ) {
                    if (l3.key === k3) {
                      k3 = f3.type;
                      if (k3 === ya) {
                        if (7 === l3.tag) {
                          c(a2, l3.sibling);
                          d2 = e2(l3, f3.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha2 && Ng(k3) === l3.type) {
                        c(a2, l3.sibling);
                        d2 = e2(l3, f3.props);
                        d2.ref = Lg(a2, l3, f3);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l3);
                      break;
                    } else b(a2, l3);
                    l3 = l3.sibling;
                  }
                  f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l3 = f3.key; null !== d2; ) {
                    if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                      c(a2, d2.sibling);
                      d2 = e2(d2, f3.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f3, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha2:
                return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
            }
            if (eb(f3)) return n(a2, d2, f3, h2);
            if (Ka2(f3)) return t(a2, d2, f3, h2);
            Mg(a2, f3);
          }
          return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e2(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J2;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E3(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e2 = b.interleaved;
        null === e2 ? (c.next = c, gh(b)) : (c.next = e2.next, e2.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K2 & 2)) {
          var e2 = d.pending;
          null === e2 ? b.next = b : (b.next = e2.next, e2.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e2 = d.interleaved;
        null === e2 ? (b.next = b, gh(d)) : (b.next = e2.next, e2.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e2 = null, f2 = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f2 ? e2 = f2 = g : f2 = f2.next = g;
              c = c.next;
            } while (null !== c);
            null === f2 ? e2 = f2 = b : f2 = f2.next = b;
          } else e2 = f2 = b;
          c = { baseState: d.baseState, firstBaseUpdate: e2, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e2 = a.updateQueue;
        jh = false;
        var f2 = e2.firstBaseUpdate, g = e2.lastBaseUpdate, h = e2.shared.pending;
        if (null !== h) {
          e2.shared.pending = null;
          var k2 = h, l2 = k2.next;
          k2.next = null;
          null === g ? f2 = l2 : g.next = l2;
          g = k2;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l2 : h.next = l2, m.lastBaseUpdate = k2));
        }
        if (null !== f2) {
          var q2 = e2.baseState;
          g = 0;
          m = l2 = k2 = null;
          h = f2;
          do {
            var r = h.lane, y2 = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y2,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y2 = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q2 = n.call(y2, q2, r);
                      break a;
                    }
                    q2 = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y2, q2, r) : n;
                    if (null === r || void 0 === r) break a;
                    q2 = A3({}, q2, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e2.effects, null === r ? e2.effects = [h] : r.push(h));
            } else y2 = { eventTime: y2, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l2 = m = y2, k2 = q2) : m = m.next = y2, g |= r;
            h = h.next;
            if (null === h) if (h = e2.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e2.lastBaseUpdate = r, e2.shared.pending = null;
          } while (1);
          null === m && (k2 = q2);
          e2.baseState = k2;
          e2.firstBaseUpdate = l2;
          e2.lastBaseUpdate = m;
          b = e2.shared.interleaved;
          if (null !== b) {
            e2 = b;
            do
              g |= e2.lane, e2 = e2.next;
            while (e2 !== b);
          } else null === f2 && (e2.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q2;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e2 = d.callback;
          if (null !== e2) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e2) throw Error(p(191, e2));
            e2.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G2(wh, b);
        G2(vh, a);
        G2(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E3(uh);
        G2(uh, b);
      }
      function zh() {
        E3(uh);
        E3(vh);
        E3(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G2(vh, a), G2(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E3(uh), E3(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua2.ReactCurrentDispatcher;
      var Gh = ua2.ReactCurrentBatchConfig;
      var Hh = 0;
      var M2 = null;
      var N2 = null;
      var O3 = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He3(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e2, f2) {
        Hh = f2;
        M2 = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e2);
        if (Jh) {
          f2 = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f2) throw Error(p(301));
            f2 += 1;
            O3 = N2 = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e2);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N2 && null !== N2.next;
        Hh = 0;
        O3 = N2 = M2 = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O3 ? M2.memoizedState = O3 = a : O3 = O3.next = a;
        return O3;
      }
      function Uh() {
        if (null === N2) {
          var a = M2.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N2.next;
        var b = null === O3 ? M2.memoizedState : O3.next;
        if (null !== b) O3 = b, N2 = a;
        else {
          if (null === a) throw Error(p(310));
          N2 = a;
          a = { memoizedState: N2.memoizedState, baseState: N2.baseState, baseQueue: N2.baseQueue, queue: N2.queue, next: null };
          null === O3 ? M2.memoizedState = O3 = a : O3 = O3.next = a;
        }
        return O3;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N2, e2 = d.baseQueue, f2 = c.pending;
        if (null !== f2) {
          if (null !== e2) {
            var g = e2.next;
            e2.next = f2.next;
            f2.next = g;
          }
          d.baseQueue = e2 = f2;
          c.pending = null;
        }
        if (null !== e2) {
          f2 = e2.next;
          d = d.baseState;
          var h = g = null, k2 = null, l2 = f2;
          do {
            var m = l2.lane;
            if ((Hh & m) === m) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
            else {
              var q2 = {
                lane: m,
                action: l2.action,
                hasEagerState: l2.hasEagerState,
                eagerState: l2.eagerState,
                next: null
              };
              null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
              M2.lanes |= m;
              rh |= m;
            }
            l2 = l2.next;
          } while (null !== l2 && l2 !== f2);
          null === k2 ? g = d : k2.next = h;
          He3(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k2;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e2 = a;
          do
            f2 = e2.lane, M2.lanes |= f2, rh |= f2, e2 = e2.next;
          while (e2 !== a);
        } else null === e2 && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e2 = c.pending, f2 = b.memoizedState;
        if (null !== e2) {
          c.pending = null;
          var g = e2 = e2.next;
          do
            f2 = a(f2, g.action), g = g.next;
          while (g !== e2);
          He3(f2, b.memoizedState) || (dh = true);
          b.memoizedState = f2;
          null === b.baseQueue && (b.baseState = f2);
          c.lastRenderedState = f2;
        }
        return [f2, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M2, d = Uh(), e2 = b(), f2 = !He3(d.memoizedState, e2);
        f2 && (d.memoizedState = e2, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f2 || null !== O3 && O3.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e2, b), void 0, null);
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e2);
        }
        return e2;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He3(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M2, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M2.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M2.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e2 = Th();
        M2.flags |= a;
        e2.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e2 = Uh();
        d = void 0 === d ? null : d;
        var f2 = void 0;
        if (null !== N2) {
          var g = N2.memoizedState;
          f2 = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e2.memoizedState = bi(b, c, f2, d);
            return;
          }
        }
        M2.flags |= a;
        e2.memoizedState = bi(1 | b, c, f2, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He3(c, b) || (c = yc(), M2.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e2 = R3();
          gi(c, a, d, e2);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e2 = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e2);
        else {
          var f2 = a.alternate;
          if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
            var g = b.lastRenderedState, h = f2(g, c);
            e2.hasEagerState = true;
            e2.eagerState = h;
            if (He3(h, g)) {
              var k2 = b.interleaved;
              null === k2 ? (e2.next = e2, gh(b)) : (e2.next = k2.next, k2.next = e2);
              b.interleaved = e2;
              return;
            }
          } catch (l2) {
          } finally {
          }
          c = hh(a, b, e2, d);
          null !== c && (e2 = R3(), gi(c, a, d, e2), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M2 || null !== b && b === M2;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M2, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M2, e2 = Th();
        if (I3) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q2) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e2.memoizedState = c;
        var f2 = { value: c, getSnapshot: b };
        e2.queue = f2;
        mi(ai.bind(
          null,
          d,
          f2,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f2, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q2.identifierPrefix;
        if (I3) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N2.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N2 ? b.memoizedState = a : ui(b, N2.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A3({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A3({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi(b, a, e2, d), oh(b, a, e2));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R3(), e2 = yi(a), f2 = mh(d, e2);
        f2.tag = 1;
        f2.payload = b;
        void 0 !== c && null !== c && (f2.callback = c);
        b = nh(a, f2, e2);
        null !== b && (gi(b, a, e2, d), oh(b, a, e2));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R3(), d = yi(a), e2 = mh(c, d);
        e2.tag = 2;
        void 0 !== b && null !== b && (e2.callback = b);
        b = nh(a, e2, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e2, f2, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie3(c, d) || !Ie3(e2, f2) : true;
      }
      function Gi(a, b, c) {
        var d = false, e2 = Vf;
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e2 = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e2) : Vf);
        b = new b(c, f2);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e2, a.__reactInternalMemoizedMaskedChildContext = f2);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e2 = a.stateNode;
        e2.props = c;
        e2.state = a.memoizedState;
        e2.refs = {};
        kh(a);
        var f2 = b.contextType;
        "object" === typeof f2 && null !== f2 ? e2.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e2.context = Yf(a, f2));
        e2.state = a.memoizedState;
        f2 = b.getDerivedStateFromProps;
        "function" === typeof f2 && (Di(a, b, f2, c), e2.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e2.getSnapshotBeforeUpdate || "function" !== typeof e2.UNSAFE_componentWillMount && "function" !== typeof e2.componentWillMount || (b = e2.state, "function" === typeof e2.componentWillMount && e2.componentWillMount(), "function" === typeof e2.UNSAFE_componentWillMount && e2.UNSAFE_componentWillMount(), b !== e2.state && Ei.enqueueReplaceState(e2, e2.state, null), qh(a, c, e2, d), e2.state = a.memoizedState);
        "function" === typeof e2.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa2(d), d = d.return;
          while (d);
          var e2 = c;
        } catch (f2) {
          e2 = "\nError generating stack: " + f2.message + "\n" + f2.stack;
        }
        return { value: a, source: b, stack: e2, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e2 = b.value;
          c.payload = function() {
            return d(e2);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f2 = a.stateNode;
        null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e2 = /* @__PURE__ */ new Set();
          d.set(b, e2);
        } else e2 = d.get(b), void 0 === e2 && (e2 = /* @__PURE__ */ new Set(), d.set(b, e2));
        e2.has(c) || (e2.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e2) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e2;
        return a;
      }
      var Wi = ua2.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e2) {
        c = c.render;
        var f2 = b.ref;
        ch(b, e2);
        d = Nh(a, b, c, d, f2, e2);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi(a, b, e2);
        I3 && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e2);
        return b.child;
      }
      function $i(a, b, c, d, e2) {
        if (null === a) {
          var f2 = c.type;
          if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e2);
          a = Rg(c.type, null, d, b, b.mode, e2);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f2 = a.child;
        if (0 === (a.lanes & e2)) {
          var g = f2.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie3;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e2);
        }
        b.flags |= 1;
        a = Pg(f2, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e2) {
        if (null !== a) {
          var f2 = a.memoizedProps;
          if (Ie3(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e2)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e2);
        }
        return cj(a, b, c, d, e2);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e2 = d.children, f2 = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G2(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G2(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f2 ? f2.baseLanes : c;
          G2(ej, fj);
          fj |= d;
        }
        else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G2(ej, fj), fj |= d;
        Xi(a, b, e2, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e2) {
        var f2 = Zf(c) ? Xf : H.current;
        f2 = Yf(b, f2);
        ch(b, e2);
        c = Nh(a, b, c, d, f2, e2);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e2, Zi(a, b, e2);
        I3 && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e2);
        return b.child;
      }
      function hj(a, b, c, d, e2) {
        if (Zf(c)) {
          var f2 = true;
          cg(b);
        } else f2 = false;
        ch(b, e2);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e2), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k2 = g.context, l2 = c.contextType;
          "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
          var m = c.getDerivedStateFromProps, q2 = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          k2 = b.memoizedState;
          h !== d || r !== k2 || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l2 = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l2;
          q2 = b.pendingProps;
          r = g.context;
          k2 = c.contextType;
          "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
          var y2 = c.getDerivedStateFromProps;
          (m = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r !== k2) && Hi(b, g, d, k2);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e2);
          var n = b.memoizedState;
          h !== q2 || r !== n || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r, n, k2) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f2, e2);
      }
      function jj(a, b, c, d, e2, f2) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e2 && dg(b, c, false), Zi(a, b, f2);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
        b.memoizedState = d.state;
        e2 && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e2) {
        Ig();
        Jg(e2);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e2 = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e2 & 2));
        if (h) f2 = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e2 |= 1;
        G2(L, e2 & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e2 = a.memoizedState;
        if (null !== e2 && (h = e2.dehydrated, null !== h)) return rj(a, b, g, d, h, e2, c);
        if (f2) {
          f2 = d.fallback;
          g = b.mode;
          e2 = a.child;
          h = e2.sibling;
          var k2 = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e2 ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e2, k2), d.subtreeFlags = e2.subtreeFlags & 14680064);
          null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
          f2.return = b;
          d.return = b;
          d.sibling = f2;
          b.child = d;
          d = f2;
          f2 = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f2.memoizedState = g;
          f2.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f2 = a.child;
        a = f2.sibling;
        d = Pg(f2, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e2, f2, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f2 = d.fallback;
          e2 = b.mode;
          d = pj({ mode: "visible", children: d.children }, e2, 0, null);
          f2 = Tg(f2, e2, g, null);
          f2.flags |= 2;
          d.return = b;
          f2.return = b;
          d.sibling = f2;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f2;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e2.data) {
          d = e2.nextSibling && e2.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f2 = Error(p(419));
          d = Ki(f2, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q2;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e2 = 2;
                break;
              case 16:
                e2 = 8;
                break;
              case 64:
              case 128:
              case 256:
              case 512:
              case 1024:
              case 2048:
              case 4096:
              case 8192:
              case 16384:
              case 32768:
              case 65536:
              case 131072:
              case 262144:
              case 524288:
              case 1048576:
              case 2097152:
              case 4194304:
              case 8388608:
              case 16777216:
              case 33554432:
              case 67108864:
                e2 = 32;
                break;
              case 536870912:
                e2 = 268435456;
                break;
              default:
                e2 = 0;
            }
            e2 = 0 !== (e2 & (d.suspendedLanes | g)) ? 0 : e2;
            0 !== e2 && e2 !== f2.retryLane && (f2.retryLane = e2, ih(a, e2), gi(d, a, e2, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e2.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e2._reactRetry = b, null;
        a = f2.treeContext;
        yg = Lf(e2.nextSibling);
        xg = b;
        I3 = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e2) {
        var f2 = a.memoizedState;
        null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e2 } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e2);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e2 = d.revealOrder, f2 = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G2(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e2) {
          case "forwards":
            c = b.child;
            for (e2 = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e2 = c), c = c.sibling;
            c = e2;
            null === c ? (e2 = b.child, b.child = null) : (e2 = c.sibling, c.sibling = null);
            wj(b, false, e2, c, f2);
            break;
          case "backwards":
            c = null;
            e2 = b.child;
            for (b.child = null; null !== e2; ) {
              a = e2.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e2;
                break;
              }
              a = e2.sibling;
              e2.sibling = c;
              c = e2;
              e2 = a;
            }
            wj(b, true, c, null, f2);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e2 = b.memoizedProps.value;
            G2(Wg, d._currentValue);
            d._currentValue = e2;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G2(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G2(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G2(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e2 = b.memoizedState;
            null !== e2 && (e2.rendering = null, e2.tail = null, e2.lastEffect = null);
            G2(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e2 = a.memoizedProps;
        if (e2 !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f2 = null;
          switch (c) {
            case "input":
              e2 = Ya2(a, e2);
              d = Ya2(a, d);
              f2 = [];
              break;
            case "select":
              e2 = A3({}, e2, { value: void 0 });
              d = A3({}, d, { value: void 0 });
              f2 = [];
              break;
            case "textarea":
              e2 = gb(a, e2);
              d = gb(a, d);
              f2 = [];
              break;
            default:
              "function" !== typeof e2.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l2 in e2) if (!d.hasOwnProperty(l2) && e2.hasOwnProperty(l2) && null != e2[l2]) if ("style" === l2) {
            var h = e2[l2];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea2.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
          for (l2 in d) {
            var k2 = d[l2];
            h = null != e2 ? e2[l2] : void 0;
            if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
            } else c || (f2 || (f2 = []), f2.push(
              l2,
              c
            )), c = k2;
            else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea2.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D2("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
          }
          c && (f2 = f2 || []).push("style", c);
          var l2 = f2;
          if (b.updateQueue = l2) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I3) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S3(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags & 14680064, d |= e2.flags & 14680064, e2.return = a, e2 = e2.sibling;
        else for (e2 = a.child; null !== e2; ) c |= e2.lanes | e2.childLanes, d |= e2.subtreeFlags, d |= e2.flags, e2.return = a, e2 = e2.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
          case 2:
          case 16:
          case 15:
          case 0:
          case 11:
          case 7:
          case 8:
          case 12:
          case 9:
          case 14:
            return S3(b), null;
          case 1:
            return Zf(b.type) && $f(), S3(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E3(Wf);
            E3(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S3(b);
            return null;
          case 5:
            Bh(b);
            var e2 = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e2), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S3(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f2 = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f2;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D2("cancel", d);
                    D2("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D2("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], d);
                    break;
                  case "source":
                    D2("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D2(
                      "error",
                      d
                    );
                    D2("load", d);
                    break;
                  case "details":
                    D2("toggle", d);
                    break;
                  case "input":
                    Za2(d, f2);
                    D2("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f2.multiple };
                    D2("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f2), D2("invalid", d);
                }
                ub(c, f2);
                e2 = null;
                for (var g in f2) if (f2.hasOwnProperty(g)) {
                  var h = f2[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e2 = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e2 = ["children", "" + h]) : ea2.hasOwnProperty(g) && null != h && "onScroll" === g && D2("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va2(d);
                    db(d, f2, true);
                    break;
                  case "textarea":
                    Va2(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f2.onClick && (d.onclick = Bf);
                }
                d = e2;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e2.nodeType ? e2 : e2.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D2("cancel", a);
                      D2("close", a);
                      e2 = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D2("load", a);
                      e2 = d;
                      break;
                    case "video":
                    case "audio":
                      for (e2 = 0; e2 < lf.length; e2++) D2(lf[e2], a);
                      e2 = d;
                      break;
                    case "source":
                      D2("error", a);
                      e2 = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D2(
                        "error",
                        a
                      );
                      D2("load", a);
                      e2 = d;
                      break;
                    case "details":
                      D2("toggle", a);
                      e2 = d;
                      break;
                    case "input":
                      Za2(a, d);
                      e2 = Ya2(a, d);
                      D2("invalid", a);
                      break;
                    case "option":
                      e2 = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e2 = A3({}, d, { value: void 0 });
                      D2("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e2 = gb(a, d);
                      D2("invalid", a);
                      break;
                    default:
                      e2 = d;
                  }
                  ub(c, e2);
                  h = e2;
                  for (f2 in h) if (h.hasOwnProperty(f2)) {
                    var k2 = h[f2];
                    "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea2.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D2("scroll", a) : null != k2 && ta(a, f2, k2, g));
                  }
                  switch (c) {
                    case "input":
                      Va2(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va2(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f2 = d.value;
                      null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e2.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S3(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f2 = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f2 && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S3(b);
            return null;
          case 13:
            E3(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I3 && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
              else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f2) throw Error(p(318));
                  f2 = b.memoizedState;
                  f2 = null !== f2 ? f2.dehydrated : null;
                  if (!f2) throw Error(p(317));
                  f2[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S3(b);
                f2 = false;
              } else null !== zg && (Fj(zg), zg = null), f2 = true;
              if (!f2) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T2 && (T2 = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S3(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S3(b), null;
          case 10:
            return ah(b.type._context), S3(b), null;
          case 17:
            return Zf(b.type) && $f(), S3(b), null;
          case 19:
            E3(L);
            f2 = b.memoizedState;
            if (null === f2) return S3(b), null;
            d = 0 !== (b.flags & 128);
            g = f2.rendering;
            if (null === g) if (d) Dj(f2, false);
            else {
              if (0 !== T2 || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f2, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G2(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f2.tail && B3() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I3) return S3(b), null;
              } else 2 * B3() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
              f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
            }
            if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B3(), b.sibling = null, c = L.current, G2(L, d ? c & 1 | 2 : c & 1), b;
            S3(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S3(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S3(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E3(Wf), E3(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E3(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E3(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U2 = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W2(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W2(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd2;
        a = Me3();
        if (Ne3(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e2 = d.anchorOffset, f2 = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f2.nodeType;
              } catch (F2) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k2 = -1, l2 = 0, m = 0, q2 = a, r = null;
              b: for (; ; ) {
                for (var y2; ; ) {
                  q2 !== c || 0 !== e2 && 3 !== q2.nodeType || (h = g + e2);
                  q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
                  3 === q2.nodeType && (g += q2.nodeValue.length);
                  if (null === (y2 = q2.firstChild)) break;
                  r = q2;
                  q2 = y2;
                }
                for (; ; ) {
                  if (q2 === a) break b;
                  r === c && ++l2 === e2 && (h = g);
                  r === f2 && ++m === d && (k2 = g);
                  if (null !== (y2 = q2.nextSibling)) break;
                  q2 = r;
                  r = q2.parentNode;
                }
                q2 = y2;
              }
              c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd2 = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J2 = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J2);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F2) {
            W2(b, b.return, F2);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e2 = d = d.next;
          do {
            if ((e2.tag & a) === a) {
              var f2 = e2.destroy;
              e2.destroy = void 0;
              void 0 !== f2 && Mj(b, c, f2);
            }
            e2 = e2.next;
          } while (e2 !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X2 = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U2 || Lj(c, b);
          case 6:
            var d = X2, e2 = Xj;
            X2 = null;
            Yj(a, b, c);
            X2 = d;
            Xj = e2;
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X2.removeChild(c.stateNode));
            break;
          case 18:
            null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X2, c.stateNode));
            break;
          case 4:
            d = X2;
            e2 = Xj;
            X2 = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X2 = d;
            Xj = e2;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U2 && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e2 = d = d.next;
              do {
                var f2 = e2, g = f2.destroy;
                f2 = f2.tag;
                void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
                e2 = e2.next;
              } while (e2 !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U2 && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W2(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U2 = (d = U2) || null !== c.memoizedState, Yj(a, b, c), U2 = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e2 = c[d];
          try {
            var f2 = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X2 = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X2 = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X2) throw Error(p(160));
            Zj(f2, g, e2);
            X2 = null;
            Xj = false;
            var k2 = e2.alternate;
            null !== k2 && (k2.return = null);
            e2.return = null;
          } catch (l2) {
            W2(e2, b, l2);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W2(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e2 = a.stateNode;
              try {
                ob(e2, "");
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            if (d & 4 && (e2 = a.stateNode, null != e2)) {
              var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
              a.updateQueue = null;
              if (null !== k2) try {
                "input" === h && "radio" === f2.type && null != f2.name && ab(e2, f2);
                vb(h, g);
                var l2 = vb(h, f2);
                for (g = 0; g < k2.length; g += 2) {
                  var m = k2[g], q2 = k2[g + 1];
                  "style" === m ? sb(e2, q2) : "dangerouslySetInnerHTML" === m ? nb(e2, q2) : "children" === m ? ob(e2, q2) : ta(e2, m, q2, l2);
                }
                switch (h) {
                  case "input":
                    bb(e2, f2);
                    break;
                  case "textarea":
                    ib(e2, f2);
                    break;
                  case "select":
                    var r = e2._wrapperState.wasMultiple;
                    e2._wrapperState.wasMultiple = !!f2.multiple;
                    var y2 = f2.value;
                    null != y2 ? fb(e2, !!f2.multiple, y2, false) : r !== !!f2.multiple && (null != f2.defaultValue ? fb(
                      e2,
                      !!f2.multiple,
                      f2.defaultValue,
                      true
                    ) : fb(e2, !!f2.multiple, f2.multiple ? [] : "", false));
                }
                e2[Pf] = f2;
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e2 = a.stateNode;
              f2 = a.memoizedProps;
              try {
                e2.nodeValue = f2;
              } catch (t) {
                W2(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W2(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e2 = a.child;
            e2.flags & 8192 && (f2 = null !== e2.memoizedState, e2.stateNode.isHidden = f2, !f2 || null !== e2.alternate && null !== e2.alternate.memoizedState || (fk = B3()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U2 = (l2 = U2) || m, ck(b, a), U2 = l2) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l2 = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l2) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q2 = V = m; null !== V; ) {
                  r = V;
                  y2 = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W2(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q2);
                        continue;
                      }
                  }
                  null !== y2 ? (y2.return = r, V = y2) : gk(q2);
                }
                m = m.sibling;
              }
              a: for (m = null, q2 = a; ; ) {
                if (5 === q2.tag) {
                  if (null === m) {
                    m = q2;
                    try {
                      e2 = q2.stateNode, l2 ? (f2 = e2.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W2(a, a.return, t);
                    }
                  }
                } else if (6 === q2.tag) {
                  if (null === m) try {
                    q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
                  } catch (t) {
                    W2(a, a.return, t);
                  }
                } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
                  q2.child.return = q2;
                  q2 = q2.child;
                  continue;
                }
                if (q2 === a) break a;
                for (; null === q2.sibling; ) {
                  if (null === q2.return || q2.return === a) break a;
                  m === q2 && (m = null);
                  q2 = q2.return;
                }
                m === q2 && (m = null);
                q2.sibling.return = q2.return;
                q2 = q2.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e2 = d.stateNode;
                d.flags & 32 && (ob(e2, ""), d.flags &= -33);
                var f2 = Uj(a);
                Wj(a, f2, e2);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k2) {
            W2(a, a.return, k2);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e2 = V, f2 = e2.child;
          if (22 === e2.tag && d) {
            var g = null !== e2.memoizedState || Jj;
            if (!g) {
              var h = e2.alternate, k2 = null !== h && null !== h.memoizedState || U2;
              h = Jj;
              var l2 = U2;
              Jj = g;
              if ((U2 = k2) && !l2) for (V = e2; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e2) : null !== k2 ? (k2.return = g, V = k2) : jk(e2);
              for (; null !== f2; ) V = f2, ik(f2, b, c), f2 = f2.sibling;
              V = e2;
              Jj = h;
              U2 = l2;
            }
            kk(a, b, c);
          } else 0 !== (e2.subtreeFlags & 8772) && null !== f2 ? (f2.return = e2, V = f2) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U2 || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U2) if (null === c) d.componentDidMount();
                  else {
                    var e2 = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e2, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f2 = b.updateQueue;
                  null !== f2 && sh(b, f2, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k2 = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k2.autoFocus && c.focus();
                        break;
                      case "img":
                        k2.src && (c.src = k2.src);
                    }
                  }
                  break;
                case 6:
                  break;
                case 4:
                  break;
                case 12:
                  break;
                case 13:
                  if (null === b.memoizedState) {
                    var l2 = b.alternate;
                    if (null !== l2) {
                      var m = l2.memoizedState;
                      if (null !== m) {
                        var q2 = m.dehydrated;
                        null !== q2 && bd(q2);
                      }
                    }
                  }
                  break;
                case 19:
                case 17:
                case 21:
                case 22:
                case 23:
                case 25:
                  break;
                default:
                  throw Error(p(163));
              }
              U2 || b.flags & 512 && Rj(b);
            } catch (r) {
              W2(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k2) {
                  W2(b, c, k2);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e2 = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k2) {
                    W2(b, e2, k2);
                  }
                }
                var f2 = b.return;
                try {
                  Rj(b);
                } catch (k2) {
                  W2(b, f2, k2);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k2) {
                  W2(b, g, k2);
                }
            }
          } catch (k2) {
            W2(b, b.return, k2);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua2.ReactCurrentDispatcher;
      var nk = ua2.ReactCurrentOwner;
      var ok = ua2.ReactCurrentBatchConfig;
      var K2 = 0;
      var Q2 = null;
      var Y2 = null;
      var Z2 = 0;
      var fj = 0;
      var ej = Uf(0);
      var T2 = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R3() {
        return 0 !== (K2 & 6) ? B3() : -1 !== Ak ? Ak : Ak = B3();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K2 & 2) && 0 !== Z2) return Z2 & -Z2;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K2 & 2) || a !== Q2) a === Q2 && (0 === (K2 & 2) && (qk |= c), 4 === T2 && Ck(a, Z2)), Dk(a, d), 1 === c && 0 === K2 && 0 === (b.mode & 1) && (Gj = B3() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q2 ? Z2 : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K2 & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K2 & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q2 ? Z2 : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e2 = K2;
          K2 |= 2;
          var f2 = Jk();
          if (Q2 !== a || Z2 !== b) uk = null, Gj = B3() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f2;
          K2 = e2;
          null !== Y2 ? b = 0 : (Q2 = null, Z2 = 0, b = T2);
        }
        if (0 !== b) {
          2 === b && (e2 = xc(a), 0 !== e2 && (d = e2, b = Nk(a, e2)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B3()), c;
          if (6 === b) Ck(a, d);
          else {
            e2 = a.current.alternate;
            if (0 === (d & 30) && !Ok(e2) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B3()), c;
            a.finishedWork = e2;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B3(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e2 = a.suspendedLanes;
                  if ((e2 & d) !== d) {
                    R3();
                    a.pingedLanes |= a.suspendedLanes & e2;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e2 = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f2 = 1 << g;
                  g = b[g];
                  g > e2 && (e2 = g);
                  d &= ~f2;
                }
                d = e2;
                d = B3() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B3());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e2 = c[d], f2 = e2.getSnapshot;
              e2 = e2.value;
              try {
                if (!He3(f2(), e2)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K2 & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B3()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B3()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B3());
        return null;
      }
      function Qk(a, b) {
        var c = K2;
        K2 |= 1;
        try {
          return a(b);
        } finally {
          K2 = c, 0 === K2 && (Gj = B3() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K2 & 6) && Hk();
        var b = K2;
        K2 |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K2 = b, 0 === (K2 & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E3(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y2) for (c = Y2.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E3(Wf);
              E3(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E3(L);
              break;
            case 19:
              E3(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q2 = a;
        Y2 = a = Pg(a.current, null);
        Z2 = fj = b;
        T2 = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e2 = d.next, f2 = c.pending;
            if (null !== f2) {
              var g = f2.next;
              f2.next = e2;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y2;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M2.memoizedState; null !== d; ) {
                var e2 = d.queue;
                null !== e2 && (e2.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O3 = N2 = M2 = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T2 = 1;
              pk = b;
              Y2 = null;
              break;
            }
            a: {
              var f2 = a, g = c.return, h = c, k2 = b;
              b = Z2;
              h.flags |= 32768;
              if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
                var l2 = k2, m = h, q2 = m.tag;
                if (0 === (m.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y2 = Ui(g);
                if (null !== y2) {
                  y2.flags &= -257;
                  Vi(y2, g, h, f2, b);
                  y2.mode & 1 && Si(f2, l2, b);
                  b = y2;
                  k2 = l2;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k2);
                    b.updateQueue = t;
                  } else n.add(k2);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f2, l2, b);
                    tj();
                    break a;
                  }
                  k2 = Error(p(426));
                }
              } else if (I3 && h.mode & 1) {
                var J2 = Ui(g);
                if (null !== J2) {
                  0 === (J2.flags & 65536) && (J2.flags |= 256);
                  Vi(J2, g, h, f2, b);
                  Jg(Ji(k2, h));
                  break a;
                }
              }
              f2 = k2 = Ji(k2, h);
              4 !== T2 && (T2 = 2);
              null === sk ? sk = [f2] : sk.push(f2);
              f2 = g;
              do {
                switch (f2.tag) {
                  case 3:
                    f2.flags |= 65536;
                    b &= -b;
                    f2.lanes |= b;
                    var x = Ni(f2, k2, b);
                    ph(f2, x);
                    break a;
                  case 1:
                    h = k2;
                    var w = f2.type, u = f2.stateNode;
                    if (0 === (f2.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f2.flags |= 65536;
                      b &= -b;
                      f2.lanes |= b;
                      var F2 = Qi(f2, h, b);
                      ph(f2, F2);
                      break a;
                    }
                }
                f2 = f2.return;
              } while (null !== f2);
            }
            Sk(c);
          } catch (na2) {
            b = na2;
            Y2 === c && null !== c && (Y2 = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T2 || 3 === T2 || 2 === T2) T2 = 4;
        null === Q2 || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q2, Z2);
      }
      function Ik(a, b) {
        var c = K2;
        K2 |= 2;
        var d = Jk();
        if (Q2 !== a || Z2 !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e2) {
            Mk(a, e2);
          }
        while (1);
        $g();
        K2 = c;
        mk.current = d;
        if (null !== Y2) throw Error(p(261));
        Q2 = null;
        Z2 = 0;
        return T2;
      }
      function Tk() {
        for (; null !== Y2; ) Uk(Y2);
      }
      function Lk() {
        for (; null !== Y2 && !cc(); ) Uk(Y2);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y2 = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y2 = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y2 = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T2 = 6;
              Y2 = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y2 = b;
            return;
          }
          Y2 = b = a;
        } while (null !== b);
        0 === T2 && (T2 = 5);
      }
      function Pk(a, b, c) {
        var d = C, e2 = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e2, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K2 & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e2 = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f2 = c.lanes | c.childLanes;
        Bc(a, f2);
        a === Q2 && (Y2 = Q2 = null, Z2 = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f2 = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f2) {
          f2 = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K2;
          K2 |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe3(Df);
          dd2 = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e2);
          dc();
          K2 = h;
          C = g;
          ok.transition = f2;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e2);
        f2 = a.pendingLanes;
        0 === f2 && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B3());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e2 = b[c], d(e2.value, { componentStack: e2.stack, digest: e2.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f2 = a.pendingLanes;
        0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K2 & 6)) throw Error(p(331));
              var e2 = K2;
              K2 |= 4;
              for (V = a.current; null !== V; ) {
                var f2 = V, g = f2.child;
                if (0 !== (V.flags & 16)) {
                  var h = f2.deletions;
                  if (null !== h) {
                    for (var k2 = 0; k2 < h.length; k2++) {
                      var l2 = h[k2];
                      for (V = l2; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f2);
                        }
                        var q2 = m.child;
                        if (null !== q2) q2.return = m, V = q2;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y2 = m.return;
                          Sj(m);
                          if (m === l2) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y2;
                            V = r;
                            break;
                          }
                          V = y2;
                        }
                      }
                    }
                    var n = f2.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J2 = t.sibling;
                          t.sibling = null;
                          t = J2;
                        } while (null !== t);
                      }
                    }
                    V = f2;
                  }
                }
                if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
                else b: for (; null !== V; ) {
                  f2 = V;
                  if (0 !== (f2.flags & 2048)) switch (f2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f2, f2.return);
                  }
                  var x = f2.sibling;
                  if (null !== x) {
                    x.return = f2.return;
                    V = x;
                    break b;
                  }
                  V = f2.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na2) {
                    W2(h, h.return, na2);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F2 = h.sibling;
                  if (null !== F2) {
                    F2.return = h.return;
                    V = F2;
                    break b;
                  }
                  V = h.return;
                }
              }
              K2 = e2;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na2) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R3();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W2(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R3();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R3();
        a.pingedLanes |= a.suspendedLanes & c;
        Q2 === a && (Z2 & c) === c && (4 === T2 || 3 === T2 && (Z2 & 130023424) === Z2 && 500 > B3() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R3();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e2 = a.memoizedState;
            null !== e2 && (c = e2.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I3 && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e2 = Yf(b, H.current);
            ch(b, c);
            e2 = Nh(null, b, d, a, e2, c);
            var f2 = Sh();
            b.flags |= 1;
            "object" === typeof e2 && null !== e2 && "function" === typeof e2.render && void 0 === e2.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e2.state && void 0 !== e2.state ? e2.state : null, kh(b), e2.updater = Ei, b.stateNode = e2, e2._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I3 && f2 && vg(b), Xi(null, b, e2, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e2 = d._init;
              d = e2(d._payload);
              b.type = d;
              e2 = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e2) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci(d, e2), cj(a, b, d, e2, c);
          case 1:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci(d, e2), hj(a, b, d, e2, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f2 = b.memoizedState;
              e2 = f2.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
                e2 = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else if (d !== e2) {
                e2 = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e2);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I3 = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e2) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e2 = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e2.children, Ef(d, e2) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci(d, e2), Yi(a, b, d, e2, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e2 = b.pendingProps;
              f2 = b.memoizedProps;
              g = e2.value;
              G2(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f2) if (He3(f2.value, g)) {
                if (f2.children === e2.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
                var h = f2.dependencies;
                if (null !== h) {
                  g = f2.child;
                  for (var k2 = h.firstContext; null !== k2; ) {
                    if (k2.context === d) {
                      if (1 === f2.tag) {
                        k2 = mh(-1, c & -c);
                        k2.tag = 2;
                        var l2 = f2.updateQueue;
                        if (null !== l2) {
                          l2 = l2.shared;
                          var m = l2.pending;
                          null === m ? k2.next = k2 : (k2.next = m.next, m.next = k2);
                          l2.pending = k2;
                        }
                      }
                      f2.lanes |= c;
                      k2 = f2.alternate;
                      null !== k2 && (k2.lanes |= c);
                      bh(
                        f2.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k2 = k2.next;
                  }
                } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
                else if (18 === f2.tag) {
                  g = f2.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f2.sibling;
                } else g = f2.child;
                if (null !== g) g.return = f2;
                else for (g = f2; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f2 = g.sibling;
                  if (null !== f2) {
                    f2.return = g.return;
                    g = f2;
                    break;
                  }
                  g = g.return;
                }
                f2 = g;
              }
              Xi(a, b, e2.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e2 = b.type, d = b.pendingProps.children, ch(b, c), e2 = eh(e2), d = d(e2), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e2 = Ci(d, b.pendingProps), e2 = Ci(d.type, e2), $i(a, b, d, e2, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e2 = b.pendingProps, e2 = b.elementType === d ? e2 : Ci(d, e2), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e2), Ii(b, d, e2, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da2) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e2, f2) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e2, f2, b);
          case za:
            g = 8;
            e2 |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e2 | 2), a.elementType = Aa, a.lanes = f2, a;
          case Ea:
            return a = Bg(13, c, b, e2), a.elementType = Ea, a.lanes = f2, a;
          case Fa2:
            return a = Bg(19, c, b, e2), a.elementType = Fa2, a.lanes = f2, a;
          case Ia:
            return pj(c, e2, f2, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba2:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da2:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha2:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e2);
        b.elementType = a;
        b.type = d;
        b.lanes = f2;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e2) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e2;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl2(a, b, c, d, e2, f2, g, h, k2) {
        a = new al(a, b, c, h, k2);
        1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
        f2 = Bg(3, null, null, b);
        a.current = f2;
        f2.stateNode = a;
        f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f2);
        return a;
      }
      function cl2(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl2(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el2(a, b, c, d, e2, f2, g, h, k2) {
        a = bl2(c, d, true, a, e2, f2, g, h, k2);
        a.context = dl2(null);
        c = a.current;
        d = R3();
        e2 = yi(c);
        f2 = mh(d, e2);
        f2.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f2, e2);
        a.current.lanes = e2;
        Ac(a, e2, d);
        Dk(a, d);
        return a;
      }
      function fl2(a, b, c, d) {
        var e2 = b.current, f2 = R3(), g = yi(e2);
        c = dl2(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f2, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e2, b, g);
        null !== a && (gi(a, e2, g, f2), oh(a, e2, g));
        return g;
      }
      function gl2(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl2(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl2(a, b);
        (a = a.alternate) && hl2(a, b);
      }
      function jl() {
        return null;
      }
      var kl2 = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml2.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl2(a, b, null, null);
      };
      ml2.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl2(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml2(a) {
        this._internalRoot = a;
      }
      ml2.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl2() {
      }
      function ql2(a, b, c, d, e2) {
        if (e2) {
          if ("function" === typeof d) {
            var f2 = d;
            d = function() {
              var a2 = gl2(g);
              f2.call(a2);
            };
          }
          var g = el2(b, d, a, 0, null, false, false, "", pl2);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e2 = a.lastChild; ) a.removeChild(e2);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl2(k2);
            h.call(a2);
          };
        }
        var k2 = bl2(a, 0, false, null, null, false, false, "", pl2);
        a._reactRootContainer = k2;
        a[uf] = k2.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl2(b, k2, c, d);
        });
        return k2;
      }
      function rl(a, b, c, d, e2) {
        var f2 = c._reactRootContainer;
        if (f2) {
          var g = f2;
          if ("function" === typeof e2) {
            var h = e2;
            e2 = function() {
              var a2 = gl2(g);
              h.call(a2);
            };
          }
          fl2(b, g, a, e2);
        } else g = ql2(c, b, a, e2, d);
        return gl2(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B3()), 0 === (K2 & 6) && (Gj = B3() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R3();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R3();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R3();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e2 = Db(d);
                  if (!e2) throw Error(p(90));
                  Wa(d);
                  bb(d, e2);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl2 = { usingClientEntryPoint: false, Events: [Cb, ue3, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua2.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl2 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl2.isDisabled && vl2.supportsFiber) try {
          kc = vl2.inject(ul), lc = vl2;
        } catch (a) {
        }
      }
      var vl2;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl2;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl2(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e2 = kl2;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e2 = b.onRecoverableError));
        b = bl2(a, 1, false, null, null, c, false, d, e2);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e2 = false, f2 = "", g = kl2;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e2 = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el2(b, null, a, 1, null != c ? c : null, e2, false, f2, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e2 = c._getVersion, e2 = e2(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e2] : b.mutableSourceEagerHydrationData.push(
          c,
          e2
        );
        return new ml2(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../opt/files/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../opt/files/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../opt/files/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f2 = require_react();
      var k2 = /* @__PURE__ */ Symbol.for("react.element");
      var l2 = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q2(c, a, g) {
        var b, d = {}, e2 = null, h = null;
        void 0 !== g && (e2 = "" + g);
        void 0 !== a.key && (e2 = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k2, type: c, key: e2, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l2;
      exports.jsx = q2;
      exports.jsxs = q2;
    }
  });

  // ../../opt/files/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../opt/files/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // ../../opt/files/kit/index.tsx
  var import_react22 = __toESM(require_react());

  // ../../opt/files/kit/components.mjs
  var y = __toESM(require_react(), 1);
  var Je = __toESM(require_react(), 1);
  var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
  var import_react = __toESM(require_react(), 1);
  var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
  var import_react2 = __toESM(require_react(), 1);
  var import_jsx_runtime3 = __toESM(require_jsx_runtime(), 1);
  function ee(e2) {
    var r, t, o = "";
    if (typeof e2 == "string" || typeof e2 == "number") o += e2;
    else if (typeof e2 == "object") if (Array.isArray(e2)) {
      var s = e2.length;
      for (r = 0; r < s; r++) e2[r] && (t = ee(e2[r])) && (o && (o += " "), o += t);
    } else for (t in e2) e2[t] && (o && (o += " "), o += t);
    return o;
  }
  function j() {
    for (var e2, r, t = 0, o = "", s = arguments.length; t < s; t++) (e2 = arguments[t]) && (r = ee(e2)) && (o && (o += " "), o += r);
    return o;
  }
  var ve = (e2) => {
    let r = Ce(e2), { conflictingClassGroups: t, conflictingClassGroupModifiers: o } = e2;
    return { getClassGroupId: (a) => {
      let i = a.split("-");
      return i[0] === "" && i.length !== 1 && i.shift(), oe(i, r) || we(a);
    }, getConflictingClassGroupIds: (a, i) => {
      let d = t[a] || [];
      return i && o[a] ? [...d, ...o[a]] : d;
    } };
  };
  var oe = (e2, r) => {
    if (e2.length === 0) return r.classGroupId;
    let t = e2[0], o = r.nextPart.get(t), s = o ? oe(e2.slice(1), o) : void 0;
    if (s) return s;
    if (r.validators.length === 0) return;
    let n = e2.join("-");
    return r.validators.find(({ validator: a }) => a(n))?.classGroupId;
  };
  var te = /^\[(.+)\]$/;
  var we = (e2) => {
    if (te.test(e2)) {
      let r = te.exec(e2)[1], t = r?.substring(0, r.indexOf(":"));
      if (t) return "arbitrary.." + t;
    }
  };
  var Ce = (e2) => {
    let { theme: r, prefix: t } = e2, o = { nextPart: /* @__PURE__ */ new Map(), validators: [] };
    return Se(Object.entries(e2.classGroups), t).forEach(([n, a]) => {
      U(a, o, n, r);
    }), o;
  };
  var U = (e2, r, t, o) => {
    e2.forEach((s) => {
      if (typeof s == "string") {
        let n = s === "" ? r : re(r, s);
        n.classGroupId = t;
        return;
      }
      if (typeof s == "function") {
        if (ke(s)) {
          U(s(o), r, t, o);
          return;
        }
        r.validators.push({ validator: s, classGroupId: t });
        return;
      }
      Object.entries(s).forEach(([n, a]) => {
        U(a, re(r, n), t, o);
      });
    });
  };
  var re = (e2, r) => {
    let t = e2;
    return r.split("-").forEach((o) => {
      t.nextPart.has(o) || t.nextPart.set(o, { nextPart: /* @__PURE__ */ new Map(), validators: [] }), t = t.nextPart.get(o);
    }), t;
  };
  var ke = (e2) => e2.isThemeGetter;
  var Se = (e2, r) => r ? e2.map(([t, o]) => {
    let s = o.map((n) => typeof n == "string" ? r + n : typeof n == "object" ? Object.fromEntries(Object.entries(n).map(([a, i]) => [r + a, i])) : n);
    return [t, s];
  }) : e2;
  var Re = (e2) => {
    if (e2 < 1) return { get: () => {
    }, set: () => {
    } };
    let r = 0, t = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), s = (n, a) => {
      t.set(n, a), r++, r > e2 && (r = 0, o = t, t = /* @__PURE__ */ new Map());
    };
    return { get(n) {
      let a = t.get(n);
      if (a !== void 0) return a;
      if ((a = o.get(n)) !== void 0) return s(n, a), a;
    }, set(n, a) {
      t.has(n) ? t.set(n, a) : s(n, a);
    } };
  };
  var Ae = (e2) => {
    let { separator: r, experimentalParseClassName: t } = e2, o = r.length === 1, s = r[0], n = r.length, a = (i) => {
      let d = [], c = 0, u = 0, g;
      for (let p = 0; p < i.length; p++) {
        let x = i[p];
        if (c === 0) {
          if (x === s && (o || i.slice(p, p + n) === r)) {
            d.push(i.slice(u, p)), u = p + n;
            continue;
          }
          if (x === "/") {
            g = p;
            continue;
          }
        }
        x === "[" ? c++ : x === "]" && c--;
      }
      let m = d.length === 0 ? i : i.substring(u), v2 = m.startsWith("!"), w = v2 ? m.substring(1) : m, h = g && g > u ? g - u : void 0;
      return { modifiers: d, hasImportantModifier: v2, baseClassName: w, maybePostfixModifierPosition: h };
    };
    return t ? (i) => t({ className: i, parseClassName: a }) : a;
  };
  var Pe = (e2) => {
    if (e2.length <= 1) return e2;
    let r = [], t = [];
    return e2.forEach((o) => {
      o[0] === "[" ? (r.push(...t.sort(), o), t = []) : t.push(o);
    }), r.push(...t.sort()), r;
  };
  var ze = (e2) => ({ cache: Re(e2.cacheSize), parseClassName: Ae(e2), ...ve(e2) });
  var Me = /\s+/;
  var Ne = (e2, r) => {
    let { parseClassName: t, getClassGroupId: o, getConflictingClassGroupIds: s } = r, n = [], a = e2.trim().split(Me), i = "";
    for (let d = a.length - 1; d >= 0; d -= 1) {
      let c = a[d], { modifiers: u, hasImportantModifier: g, baseClassName: m, maybePostfixModifierPosition: v2 } = t(c), w = !!v2, h = o(w ? m.substring(0, v2) : m);
      if (!h) {
        if (!w) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        if (h = o(m), !h) {
          i = c + (i.length > 0 ? " " + i : i);
          continue;
        }
        w = false;
      }
      let p = Pe(u).join(":"), x = g ? p + "!" : p, C = x + h;
      if (n.includes(C)) continue;
      n.push(C);
      let N2 = s(h, w);
      for (let P = 0; P < N2.length; ++P) {
        let L = N2[P];
        n.push(x + L);
      }
      i = c + (i.length > 0 ? " " + i : i);
    }
    return i;
  };
  function Te() {
    let e2 = 0, r, t, o = "";
    for (; e2 < arguments.length; ) (r = arguments[e2++]) && (t = ne(r)) && (o && (o += " "), o += t);
    return o;
  }
  var ne = (e2) => {
    if (typeof e2 == "string") return e2;
    let r, t = "";
    for (let o = 0; o < e2.length; o++) e2[o] && (r = ne(e2[o])) && (t && (t += " "), t += r);
    return t;
  };
  function Be(e2, ...r) {
    let t, o, s, n = a;
    function a(d) {
      let c = r.reduce((u, g) => g(u), e2());
      return t = ze(c), o = t.cache.get, s = t.cache.set, n = i, i(d);
    }
    function i(d) {
      let c = o(d);
      if (c) return c;
      let u = Ne(d, t);
      return s(d, u), u;
    }
    return function() {
      return n(Te.apply(null, arguments));
    };
  }
  var f = (e2) => {
    let r = (t) => t[e2] || [];
    return r.isThemeGetter = true, r;
  };
  var se = /^\[(?:([a-z-]+):)?(.+)\]$/i;
  var Ie = /^\d+\/\d+$/;
  var _e = /* @__PURE__ */ new Set(["px", "full", "screen"]);
  var Ee = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  var Le = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
  var Ve = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/;
  var Ge = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  var je = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  var S = (e2) => z(e2) || _e.has(e2) || Ie.test(e2);
  var R = (e2) => M(e2, "length", Ke);
  var z = (e2) => !!e2 && !Number.isNaN(Number(e2));
  var F = (e2) => M(e2, "number", z);
  var B = (e2) => !!e2 && Number.isInteger(Number(e2));
  var Oe = (e2) => e2.endsWith("%") && z(e2.slice(0, -1));
  var l = (e2) => se.test(e2);
  var A = (e2) => Ee.test(e2);
  var We = /* @__PURE__ */ new Set(["length", "size", "percentage"]);
  var $e = (e2) => M(e2, We, ie);
  var De = (e2) => M(e2, "position", ie);
  var He = /* @__PURE__ */ new Set(["image", "url"]);
  var Fe = (e2) => M(e2, He, qe);
  var Ue = (e2) => M(e2, "", Ze);
  var I = () => true;
  var M = (e2, r, t) => {
    let o = se.exec(e2);
    return o ? o[1] ? typeof r == "string" ? o[1] === r : r.has(o[1]) : t(o[2]) : false;
  };
  var Ke = (e2) => Le.test(e2) && !Ve.test(e2);
  var ie = () => false;
  var Ze = (e2) => Ge.test(e2);
  var qe = (e2) => je.test(e2);
  var Ye = () => {
    let e2 = f("colors"), r = f("spacing"), t = f("blur"), o = f("brightness"), s = f("borderColor"), n = f("borderRadius"), a = f("borderSpacing"), i = f("borderWidth"), d = f("contrast"), c = f("grayscale"), u = f("hueRotate"), g = f("invert"), m = f("gap"), v2 = f("gradientColorStops"), w = f("gradientColorStopPositions"), h = f("inset"), p = f("margin"), x = f("opacity"), C = f("padding"), N2 = f("saturate"), P = f("scale"), L = f("sepia"), K2 = f("skew"), Z2 = f("space"), q2 = f("translate"), W2 = () => ["auto", "contain", "none"], $2 = () => ["auto", "hidden", "clip", "visible", "scroll"], D2 = () => ["auto", l, r], b = () => [l, r], Y2 = () => ["", S, R], V = () => ["auto", z, l], J2 = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"], G2 = () => ["solid", "dashed", "dotted", "double", "none"], X2 = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], H = () => ["start", "end", "center", "between", "around", "evenly", "stretch"], T2 = () => ["", "0", l], Q2 = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], k2 = () => [z, l];
    return { cacheSize: 500, separator: ":", theme: { colors: [I], spacing: [S, R], blur: ["none", "", A, l], brightness: k2(), borderColor: [e2], borderRadius: ["none", "", "full", A, l], borderSpacing: b(), borderWidth: Y2(), contrast: k2(), grayscale: T2(), hueRotate: k2(), invert: T2(), gap: b(), gradientColorStops: [e2], gradientColorStopPositions: [Oe, R], inset: D2(), margin: D2(), opacity: k2(), padding: b(), saturate: k2(), scale: k2(), sepia: T2(), skew: k2(), space: b(), translate: b() }, classGroups: { aspect: [{ aspect: ["auto", "square", "video", l] }], container: ["container"], columns: [{ columns: [A] }], "break-after": [{ "break-after": Q2() }], "break-before": [{ "break-before": Q2() }], "break-inside": [{ "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] }], "box-decoration": [{ "box-decoration": ["slice", "clone"] }], box: [{ box: ["border", "content"] }], display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"], float: [{ float: ["right", "left", "none", "start", "end"] }], clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }], isolation: ["isolate", "isolation-auto"], "object-fit": [{ object: ["contain", "cover", "fill", "none", "scale-down"] }], "object-position": [{ object: [...J2(), l] }], overflow: [{ overflow: $2() }], "overflow-x": [{ "overflow-x": $2() }], "overflow-y": [{ "overflow-y": $2() }], overscroll: [{ overscroll: W2() }], "overscroll-x": [{ "overscroll-x": W2() }], "overscroll-y": [{ "overscroll-y": W2() }], position: ["static", "fixed", "absolute", "relative", "sticky"], inset: [{ inset: [h] }], "inset-x": [{ "inset-x": [h] }], "inset-y": [{ "inset-y": [h] }], start: [{ start: [h] }], end: [{ end: [h] }], top: [{ top: [h] }], right: [{ right: [h] }], bottom: [{ bottom: [h] }], left: [{ left: [h] }], visibility: ["visible", "invisible", "collapse"], z: [{ z: ["auto", B, l] }], basis: [{ basis: D2() }], "flex-direction": [{ flex: ["row", "row-reverse", "col", "col-reverse"] }], "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }], flex: [{ flex: ["1", "auto", "initial", "none", l] }], grow: [{ grow: T2() }], shrink: [{ shrink: T2() }], order: [{ order: ["first", "last", "none", B, l] }], "grid-cols": [{ "grid-cols": [I] }], "col-start-end": [{ col: ["auto", { span: ["full", B, l] }, l] }], "col-start": [{ "col-start": V() }], "col-end": [{ "col-end": V() }], "grid-rows": [{ "grid-rows": [I] }], "row-start-end": [{ row: ["auto", { span: [B, l] }, l] }], "row-start": [{ "row-start": V() }], "row-end": [{ "row-end": V() }], "grid-flow": [{ "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] }], "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", l] }], "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", l] }], gap: [{ gap: [m] }], "gap-x": [{ "gap-x": [m] }], "gap-y": [{ "gap-y": [m] }], "justify-content": [{ justify: ["normal", ...H()] }], "justify-items": [{ "justify-items": ["start", "end", "center", "stretch"] }], "justify-self": [{ "justify-self": ["auto", "start", "end", "center", "stretch"] }], "align-content": [{ content: ["normal", ...H(), "baseline"] }], "align-items": [{ items: ["start", "end", "center", "baseline", "stretch"] }], "align-self": [{ self: ["auto", "start", "end", "center", "stretch", "baseline"] }], "place-content": [{ "place-content": [...H(), "baseline"] }], "place-items": [{ "place-items": ["start", "end", "center", "baseline", "stretch"] }], "place-self": [{ "place-self": ["auto", "start", "end", "center", "stretch"] }], p: [{ p: [C] }], px: [{ px: [C] }], py: [{ py: [C] }], ps: [{ ps: [C] }], pe: [{ pe: [C] }], pt: [{ pt: [C] }], pr: [{ pr: [C] }], pb: [{ pb: [C] }], pl: [{ pl: [C] }], m: [{ m: [p] }], mx: [{ mx: [p] }], my: [{ my: [p] }], ms: [{ ms: [p] }], me: [{ me: [p] }], mt: [{ mt: [p] }], mr: [{ mr: [p] }], mb: [{ mb: [p] }], ml: [{ ml: [p] }], "space-x": [{ "space-x": [Z2] }], "space-x-reverse": ["space-x-reverse"], "space-y": [{ "space-y": [Z2] }], "space-y-reverse": ["space-y-reverse"], w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", l, r] }], "min-w": [{ "min-w": [l, r, "min", "max", "fit"] }], "max-w": [{ "max-w": [l, r, "none", "full", "min", "max", "fit", "prose", { screen: [A] }, A] }], h: [{ h: [l, r, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }], "min-h": [{ "min-h": [l, r, "min", "max", "fit", "svh", "lvh", "dvh"] }], "max-h": [{ "max-h": [l, r, "min", "max", "fit", "svh", "lvh", "dvh"] }], size: [{ size: [l, r, "auto", "min", "max", "fit"] }], "font-size": [{ text: ["base", A, R] }], "font-smoothing": ["antialiased", "subpixel-antialiased"], "font-style": ["italic", "not-italic"], "font-weight": [{ font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", F] }], "font-family": [{ font: [I] }], "fvn-normal": ["normal-nums"], "fvn-ordinal": ["ordinal"], "fvn-slashed-zero": ["slashed-zero"], "fvn-figure": ["lining-nums", "oldstyle-nums"], "fvn-spacing": ["proportional-nums", "tabular-nums"], "fvn-fraction": ["diagonal-fractions", "stacked-fractions"], tracking: [{ tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", l] }], "line-clamp": [{ "line-clamp": ["none", z, F] }], leading: [{ leading: ["none", "tight", "snug", "normal", "relaxed", "loose", S, l] }], "list-image": [{ "list-image": ["none", l] }], "list-style-type": [{ list: ["none", "disc", "decimal", l] }], "list-style-position": [{ list: ["inside", "outside"] }], "placeholder-color": [{ placeholder: [e2] }], "placeholder-opacity": [{ "placeholder-opacity": [x] }], "text-alignment": [{ text: ["left", "center", "right", "justify", "start", "end"] }], "text-color": [{ text: [e2] }], "text-opacity": [{ "text-opacity": [x] }], "text-decoration": ["underline", "overline", "line-through", "no-underline"], "text-decoration-style": [{ decoration: [...G2(), "wavy"] }], "text-decoration-thickness": [{ decoration: ["auto", "from-font", S, R] }], "underline-offset": [{ "underline-offset": ["auto", S, l] }], "text-decoration-color": [{ decoration: [e2] }], "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"], "text-overflow": ["truncate", "text-ellipsis", "text-clip"], "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }], indent: [{ indent: b() }], "vertical-align": [{ align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", l] }], whitespace: [{ whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"] }], break: [{ break: ["normal", "words", "all", "keep"] }], hyphens: [{ hyphens: ["none", "manual", "auto"] }], content: [{ content: ["none", l] }], "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }], "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }], "bg-opacity": [{ "bg-opacity": [x] }], "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }], "bg-position": [{ bg: [...J2(), De] }], "bg-repeat": [{ bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] }], "bg-size": [{ bg: ["auto", "cover", "contain", $e] }], "bg-image": [{ bg: ["none", { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] }, Fe] }], "bg-color": [{ bg: [e2] }], "gradient-from-pos": [{ from: [w] }], "gradient-via-pos": [{ via: [w] }], "gradient-to-pos": [{ to: [w] }], "gradient-from": [{ from: [v2] }], "gradient-via": [{ via: [v2] }], "gradient-to": [{ to: [v2] }], rounded: [{ rounded: [n] }], "rounded-s": [{ "rounded-s": [n] }], "rounded-e": [{ "rounded-e": [n] }], "rounded-t": [{ "rounded-t": [n] }], "rounded-r": [{ "rounded-r": [n] }], "rounded-b": [{ "rounded-b": [n] }], "rounded-l": [{ "rounded-l": [n] }], "rounded-ss": [{ "rounded-ss": [n] }], "rounded-se": [{ "rounded-se": [n] }], "rounded-ee": [{ "rounded-ee": [n] }], "rounded-es": [{ "rounded-es": [n] }], "rounded-tl": [{ "rounded-tl": [n] }], "rounded-tr": [{ "rounded-tr": [n] }], "rounded-br": [{ "rounded-br": [n] }], "rounded-bl": [{ "rounded-bl": [n] }], "border-w": [{ border: [i] }], "border-w-x": [{ "border-x": [i] }], "border-w-y": [{ "border-y": [i] }], "border-w-s": [{ "border-s": [i] }], "border-w-e": [{ "border-e": [i] }], "border-w-t": [{ "border-t": [i] }], "border-w-r": [{ "border-r": [i] }], "border-w-b": [{ "border-b": [i] }], "border-w-l": [{ "border-l": [i] }], "border-opacity": [{ "border-opacity": [x] }], "border-style": [{ border: [...G2(), "hidden"] }], "divide-x": [{ "divide-x": [i] }], "divide-x-reverse": ["divide-x-reverse"], "divide-y": [{ "divide-y": [i] }], "divide-y-reverse": ["divide-y-reverse"], "divide-opacity": [{ "divide-opacity": [x] }], "divide-style": [{ divide: G2() }], "border-color": [{ border: [s] }], "border-color-x": [{ "border-x": [s] }], "border-color-y": [{ "border-y": [s] }], "border-color-s": [{ "border-s": [s] }], "border-color-e": [{ "border-e": [s] }], "border-color-t": [{ "border-t": [s] }], "border-color-r": [{ "border-r": [s] }], "border-color-b": [{ "border-b": [s] }], "border-color-l": [{ "border-l": [s] }], "divide-color": [{ divide: [s] }], "outline-style": [{ outline: ["", ...G2()] }], "outline-offset": [{ "outline-offset": [S, l] }], "outline-w": [{ outline: [S, R] }], "outline-color": [{ outline: [e2] }], "ring-w": [{ ring: Y2() }], "ring-w-inset": ["ring-inset"], "ring-color": [{ ring: [e2] }], "ring-opacity": [{ "ring-opacity": [x] }], "ring-offset-w": [{ "ring-offset": [S, R] }], "ring-offset-color": [{ "ring-offset": [e2] }], shadow: [{ shadow: ["", "inner", "none", A, Ue] }], "shadow-color": [{ shadow: [I] }], opacity: [{ opacity: [x] }], "mix-blend": [{ "mix-blend": [...X2(), "plus-lighter", "plus-darker"] }], "bg-blend": [{ "bg-blend": X2() }], filter: [{ filter: ["", "none"] }], blur: [{ blur: [t] }], brightness: [{ brightness: [o] }], contrast: [{ contrast: [d] }], "drop-shadow": [{ "drop-shadow": ["", "none", A, l] }], grayscale: [{ grayscale: [c] }], "hue-rotate": [{ "hue-rotate": [u] }], invert: [{ invert: [g] }], saturate: [{ saturate: [N2] }], sepia: [{ sepia: [L] }], "backdrop-filter": [{ "backdrop-filter": ["", "none"] }], "backdrop-blur": [{ "backdrop-blur": [t] }], "backdrop-brightness": [{ "backdrop-brightness": [o] }], "backdrop-contrast": [{ "backdrop-contrast": [d] }], "backdrop-grayscale": [{ "backdrop-grayscale": [c] }], "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [u] }], "backdrop-invert": [{ "backdrop-invert": [g] }], "backdrop-opacity": [{ "backdrop-opacity": [x] }], "backdrop-saturate": [{ "backdrop-saturate": [N2] }], "backdrop-sepia": [{ "backdrop-sepia": [L] }], "border-collapse": [{ border: ["collapse", "separate"] }], "border-spacing": [{ "border-spacing": [a] }], "border-spacing-x": [{ "border-spacing-x": [a] }], "border-spacing-y": [{ "border-spacing-y": [a] }], "table-layout": [{ table: ["auto", "fixed"] }], caption: [{ caption: ["top", "bottom"] }], transition: [{ transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", l] }], duration: [{ duration: k2() }], ease: [{ ease: ["linear", "in", "out", "in-out", l] }], delay: [{ delay: k2() }], animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", l] }], transform: [{ transform: ["", "gpu", "none"] }], scale: [{ scale: [P] }], "scale-x": [{ "scale-x": [P] }], "scale-y": [{ "scale-y": [P] }], rotate: [{ rotate: [B, l] }], "translate-x": [{ "translate-x": [q2] }], "translate-y": [{ "translate-y": [q2] }], "skew-x": [{ "skew-x": [K2] }], "skew-y": [{ "skew-y": [K2] }], "transform-origin": [{ origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", l] }], accent: [{ accent: ["auto", e2] }], appearance: [{ appearance: ["none", "auto"] }], cursor: [{ cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", l] }], "caret-color": [{ caret: [e2] }], "pointer-events": [{ "pointer-events": ["none", "auto"] }], resize: [{ resize: ["none", "y", "x", ""] }], "scroll-behavior": [{ scroll: ["auto", "smooth"] }], "scroll-m": [{ "scroll-m": b() }], "scroll-mx": [{ "scroll-mx": b() }], "scroll-my": [{ "scroll-my": b() }], "scroll-ms": [{ "scroll-ms": b() }], "scroll-me": [{ "scroll-me": b() }], "scroll-mt": [{ "scroll-mt": b() }], "scroll-mr": [{ "scroll-mr": b() }], "scroll-mb": [{ "scroll-mb": b() }], "scroll-ml": [{ "scroll-ml": b() }], "scroll-p": [{ "scroll-p": b() }], "scroll-px": [{ "scroll-px": b() }], "scroll-py": [{ "scroll-py": b() }], "scroll-ps": [{ "scroll-ps": b() }], "scroll-pe": [{ "scroll-pe": b() }], "scroll-pt": [{ "scroll-pt": b() }], "scroll-pr": [{ "scroll-pr": b() }], "scroll-pb": [{ "scroll-pb": b() }], "scroll-pl": [{ "scroll-pl": b() }], "snap-align": [{ snap: ["start", "end", "center", "align-none"] }], "snap-stop": [{ snap: ["normal", "always"] }], "snap-type": [{ snap: ["none", "x", "y", "both"] }], "snap-strictness": [{ snap: ["mandatory", "proximity"] }], touch: [{ touch: ["auto", "none", "manipulation"] }], "touch-x": [{ "touch-pan": ["x", "left", "right"] }], "touch-y": [{ "touch-pan": ["y", "up", "down"] }], "touch-pz": ["touch-pinch-zoom"], select: [{ select: ["none", "text", "all", "auto"] }], "will-change": [{ "will-change": ["auto", "scroll", "contents", "transform", l] }], fill: [{ fill: [e2, "none"] }], "stroke-w": [{ stroke: [S, R, F] }], stroke: [{ stroke: [e2, "none"] }], sr: ["sr-only", "not-sr-only"], "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }] }, conflictingClassGroups: { overflow: ["overflow-x", "overflow-y"], overscroll: ["overscroll-x", "overscroll-y"], inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"], "inset-x": ["right", "left"], "inset-y": ["top", "bottom"], flex: ["basis", "grow", "shrink"], gap: ["gap-x", "gap-y"], p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"], px: ["pr", "pl"], py: ["pt", "pb"], m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"], mx: ["mr", "ml"], my: ["mt", "mb"], size: ["w", "h"], "font-size": ["leading"], "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"], "fvn-ordinal": ["fvn-normal"], "fvn-slashed-zero": ["fvn-normal"], "fvn-figure": ["fvn-normal"], "fvn-spacing": ["fvn-normal"], "fvn-fraction": ["fvn-normal"], "line-clamp": ["display", "overflow"], rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"], "rounded-s": ["rounded-ss", "rounded-es"], "rounded-e": ["rounded-se", "rounded-ee"], "rounded-t": ["rounded-tl", "rounded-tr"], "rounded-r": ["rounded-tr", "rounded-br"], "rounded-b": ["rounded-br", "rounded-bl"], "rounded-l": ["rounded-tl", "rounded-bl"], "border-spacing": ["border-spacing-x", "border-spacing-y"], "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"], "border-w-x": ["border-w-r", "border-w-l"], "border-w-y": ["border-w-t", "border-w-b"], "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"], "border-color-x": ["border-color-r", "border-color-l"], "border-color-y": ["border-color-t", "border-color-b"], "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"], "scroll-mx": ["scroll-mr", "scroll-ml"], "scroll-my": ["scroll-mt", "scroll-mb"], "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"], "scroll-px": ["scroll-pr", "scroll-pl"], "scroll-py": ["scroll-pt", "scroll-pb"], touch: ["touch-x", "touch-y", "touch-pz"], "touch-x": ["touch"], "touch-y": ["touch"], "touch-pz": ["touch"] }, conflictingClassGroupModifiers: { "font-size": ["leading"] } };
  };
  var ae = Be(Ye);
  function _(...e2) {
    return ae(j(e2));
  }
  function le(e2, r) {
    if (typeof e2 == "function") return e2(r);
    e2 != null && (e2.current = r);
  }
  function ce(...e2) {
    return (r) => {
      let t = false, o = e2.map((s) => {
        let n = le(s, r);
        return !t && typeof n == "function" && (t = true), n;
      });
      if (t) return () => {
        for (let s = 0; s < o.length; s++) {
          let n = o[s];
          typeof n == "function" ? n() : le(e2[s], null);
        }
      };
    };
  }
  var Xe = /* @__PURE__ */ Symbol.for("react.lazy");
  var O = y[" use ".trim().toString()];
  function Qe(e2) {
    return typeof e2 == "object" && e2 !== null && "then" in e2;
  }
  function ue(e2) {
    return e2 != null && typeof e2 == "object" && "$$typeof" in e2 && e2.$$typeof === Xe && "_payload" in e2 && Qe(e2._payload);
  }
  function et(e2) {
    let r = tt(e2), t = y.forwardRef((o, s) => {
      let { children: n, ...a } = o;
      ue(n) && typeof O == "function" && (n = O(n._payload));
      let i = y.Children.toArray(n), d = i.find(ot);
      if (d) {
        let c = d.props.children, u = i.map((g) => g === d ? y.Children.count(c) > 1 ? y.Children.only(null) : y.isValidElement(c) ? c.props.children : null : g);
        return (0, import_jsx_runtime.jsx)(r, { ...a, ref: s, children: y.isValidElement(c) ? y.cloneElement(c, void 0, u) : null });
      }
      return (0, import_jsx_runtime.jsx)(r, { ...a, ref: s, children: n });
    });
    return t.displayName = `${e2}.Slot`, t;
  }
  var E = et("Slot");
  function tt(e2) {
    let r = y.forwardRef((t, o) => {
      let { children: s, ...n } = t;
      if (ue(s) && typeof O == "function" && (s = O(s._payload)), y.isValidElement(s)) {
        let a = st(s), i = nt(n, s.props);
        return s.type !== y.Fragment && (i.ref = o ? ce(o, a) : a), y.cloneElement(s, i);
      }
      return y.Children.count(s) > 1 ? y.Children.only(null) : null;
    });
    return r.displayName = `${e2}.SlotClone`, r;
  }
  var rt = /* @__PURE__ */ Symbol("radix.slottable");
  function ot(e2) {
    return y.isValidElement(e2) && typeof e2.type == "function" && "__radixId" in e2.type && e2.type.__radixId === rt;
  }
  function nt(e2, r) {
    let t = { ...r };
    for (let o in r) {
      let s = e2[o], n = r[o];
      /^on[A-Z]/.test(o) ? s && n ? t[o] = (...i) => {
        let d = n(...i);
        return s(...i), d;
      } : s && (t[o] = s) : o === "style" ? t[o] = { ...s, ...n } : o === "className" && (t[o] = [s, n].filter(Boolean).join(" "));
    }
    return { ...e2, ...t };
  }
  function st(e2) {
    let r = Object.getOwnPropertyDescriptor(e2.props, "ref")?.get, t = r && "isReactWarning" in r && r.isReactWarning;
    return t ? e2.ref : (r = Object.getOwnPropertyDescriptor(e2, "ref")?.get, t = r && "isReactWarning" in r && r.isReactWarning, t ? e2.props.ref : e2.props.ref || e2.ref);
  }
  var pe = (e2) => typeof e2 == "boolean" ? `${e2}` : e2 === 0 ? "0" : e2;
  var fe = j;
  var be = (e2, r) => (t) => {
    var o;
    if (r?.variants == null) return fe(e2, t?.class, t?.className);
    let { variants: s, defaultVariants: n } = r, a = Object.keys(s).map((c) => {
      let u = t?.[c], g = n?.[c];
      if (u === null) return null;
      let m = pe(u) || pe(g);
      return s[c][m];
    }), i = t && Object.entries(t).reduce((c, u) => {
      let [g, m] = u;
      return m === void 0 || (c[g] = m), c;
    }, {}), d = r == null || (o = r.compoundVariants) === null || o === void 0 ? void 0 : o.reduce((c, u) => {
      let { class: g, className: m, ...v2 } = u;
      return Object.entries(v2).every((w) => {
        let [h, p] = w;
        return Array.isArray(p) ? p.includes({ ...n, ...i }[h]) : { ...n, ...i }[h] === p;
      }) ? [...c, g, m] : c;
    }, []);
    return fe(e2, a, d, t?.class, t?.className);
  };
  var at = be("inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", { variants: { variant: { default: "border border-border bg-card text-card-foreground shadow-sm hover:bg-muted", primary: "bg-foreground text-background hover:bg-foreground/90", destructive: "bg-red-600 text-white hover:bg-red-700", outline: "border border-border bg-transparent text-textSecondary hover:bg-muted hover:text-textPrimary", secondary: "bg-secondary text-textPrimary hover:bg-secondary/80", ghost: "text-textSecondary hover:bg-muted hover:text-textPrimary", link: "text-textSecondary underline-offset-4 hover:underline hover:text-textPrimary", danger: "bg-destructive/10 text-destructive hover:bg-destructive/20", destructiveOutline: "border border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/5" }, size: { default: "h-10 px-4 py-2 rounded-full", sm: "h-8 px-3 text-xs rounded-full", lg: "h-11 px-6 rounded-full", icon: "h-9 w-9 rounded-lg", control: "h-8 px-4 rounded font-normal", controlIcon: "h-8 w-8 rounded" } }, defaultVariants: { variant: "default", size: "default" } });
  var ge = (0, import_react.forwardRef)(({ className: e2, variant: r, size: t, asChild: o = false, ...s }, n) => (0, import_jsx_runtime2.jsx)(o ? E : "button", { className: _(at({ variant: r, size: t, className: e2 })), ref: n, ...s }));
  ge.displayName = "Button";
  var ct = { primary: "border-ds-ink bg-ds-ink text-ds-page shadow-ds-control", secondary: "border-ds-hairline bg-ds-white text-ds-ink shadow-ds-control", ghost: "border-transparent bg-transparent text-ds-ink", destructive: "border-ds-redBorder bg-ds-white text-ds-red shadow-ds-control", success: "border-ds-teal bg-ds-white text-ds-teal shadow-ds-control" };
  function dt({ variant: e2 = "primary", compact: r = false, fullWidth: t = false, large: o = false, mobileLarge: s = false, className: n }) {
    return _("box-border inline-flex h-8 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded border font-text text-[13px] font-normal leading-none tracking-[-0.01em] transition-[background-color,border-color,color,transform] [transition-duration:120ms]", "hover:scale-105 active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4", "disabled:cursor-default disabled:scale-100 disabled:border-ds-hairline disabled:bg-transparent disabled:text-ds-ink4 disabled:shadow-none", r ? "px-3" : "px-3 md:px-4", t && "flex w-full hover:scale-[1.02]", o && "h-[52px] rounded-lg text-[15px]", s && "max-md:flex max-md:h-[52px] max-md:w-full max-md:rounded-lg max-md:text-[15px] max-md:hover:scale-[1.02]", ct[e2], n);
  }
  var he = (0, import_react2.forwardRef)(({ variant: e2, compact: r, fullWidth: t, large: o, mobileLarge: s, className: n, asChild: a = false, iconBefore: i, iconAfter: d, type: c = "button", children: u, ...g }, m) => {
    let v2 = dt({ variant: e2, compact: r, fullWidth: t, large: o, mobileLarge: s, className: n });
    return a ? (0, import_jsx_runtime3.jsx)(E, { ref: m, className: v2, ...g, children: u }) : (0, import_jsx_runtime3.jsxs)("button", { ref: m, type: c, className: v2, ...g, children: [i, u, d] });
  });
  he.displayName = "DsButton";
  var ye = (0, import_react2.forwardRef)(({ label: e2, className: r, asChild: t = false, type: o = "button", ...s }, n) => (0, import_jsx_runtime3.jsx)(t ? E : "button", { ref: n, type: t ? void 0 : o, "aria-label": e2, title: e2, className: _("inline-flex h-8 w-8 flex-none cursor-pointer items-center justify-center rounded border-0 bg-transparent p-2 leading-none text-ds-ink transition-colors [transition-duration:120ms] hover:bg-ds-hover active:bg-ds-hoverStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink4 disabled:cursor-default disabled:bg-transparent disabled:text-ds-ink4 [&_svg]:h-4 [&_svg]:w-4", r), ...s }));
  ye.displayName = "DsIconButton";

  // ../../opt/files/kit/library.mjs
  var import_react3 = __toESM(require_react(), 1);
  var import_react4 = __toESM(require_react(), 1);
  var import_react5 = __toESM(require_react(), 1);
  var import_react6 = __toESM(require_react(), 1);
  var import_react7 = __toESM(require_react(), 1);
  var import_react8 = __toESM(require_react(), 1);
  var import_jsx_runtime4 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime5 = __toESM(require_jsx_runtime(), 1);
  var import_react9 = __toESM(require_react(), 1);
  var import_jsx_runtime6 = __toESM(require_jsx_runtime(), 1);
  var import_react10 = __toESM(require_react(), 1);
  var import_jsx_runtime7 = __toESM(require_jsx_runtime(), 1);
  var import_react11 = __toESM(require_react(), 1);
  var import_jsx_runtime8 = __toESM(require_jsx_runtime(), 1);
  var import_react12 = __toESM(require_react(), 1);
  var import_react13 = __toESM(require_react(), 1);
  var import_react14 = __toESM(require_react(), 1);
  var import_react15 = __toESM(require_react(), 1);
  var import_jsx_runtime9 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime10 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime11 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime12 = __toESM(require_jsx_runtime(), 1);
  var import_react16 = __toESM(require_react(), 1);
  var import_react17 = __toESM(require_react(), 1);
  var import_jsx_runtime13 = __toESM(require_jsx_runtime(), 1);
  var import_react18 = __toESM(require_react(), 1);
  var import_react19 = __toESM(require_react(), 1);
  var import_jsx_runtime14 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime15 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime16 = __toESM(require_jsx_runtime(), 1);
  var import_jsx_runtime17 = __toESM(require_jsx_runtime(), 1);
  var import_react20 = __toESM(require_react(), 1);
  var import_jsx_runtime18 = __toESM(require_jsx_runtime(), 1);
  var import_react21 = __toESM(require_react(), 1);
  var import_jsx_runtime19 = __toESM(require_jsx_runtime(), 1);
  var ru = Object.create;
  var sr = Object.defineProperty;
  var lu = Object.getOwnPropertyDescriptor;
  var uu = Object.getOwnPropertyNames;
  var su = Object.getPrototypeOf;
  var du = Object.prototype.hasOwnProperty;
  var fu = (e2, a) => () => (a || e2((a = { exports: {} }).exports, a), a.exports);
  var nu = (e2, a, t, o) => {
    if (a && typeof a == "object" || typeof a == "function") for (let r of uu(a)) !du.call(e2, r) && r !== t && sr(e2, r, { get: () => a[r], enumerable: !(o = lu(a, r)) || o.enumerable });
    return e2;
  };
  var dr = (e2, a, t) => (t = e2 != null ? ru(su(e2)) : {}, nu(a || !e2 || !e2.__esModule ? sr(t, "default", { value: e2, enumerable: true }) : t, e2));
  var Oo = fu((bm, ct2) => {
    (function() {
      "use strict";
      var e2 = {}.hasOwnProperty;
      function a() {
        for (var r = "", l2 = 0; l2 < arguments.length; l2++) {
          var u = arguments[l2];
          u && (r = o(r, t(u)));
        }
        return r;
      }
      function t(r) {
        if (typeof r == "string" || typeof r == "number") return r;
        if (typeof r != "object") return "";
        if (Array.isArray(r)) return a.apply(null, r);
        if (r.toString !== Object.prototype.toString && !r.toString.toString().includes("[native code]")) return r.toString();
        var l2 = "";
        for (var u in r) e2.call(r, u) && r[u] && (l2 = o(l2, u));
        return l2;
      }
      function o(r, l2) {
        return l2 ? r ? r + " " + l2 : r + l2 : r;
      }
      typeof ct2 < "u" && ct2.exports ? (a.default = a, ct2.exports = a) : typeof define == "function" && typeof define.amd == "object" && define.amd ? define("classnames", [], function() {
        return a;
      }) : window.classNames = a;
    })();
  });
  var Ba = () => window.instinctFile;
  function iu(e2, a) {
    let [t, o] = (0, import_react3.useState)({ scope: { key: e2, initialValue: a }, value: a, status: "loading", ready: false });
    t.scope.key !== e2 && o({ scope: { key: e2, initialValue: a }, value: a, status: "loading", ready: false });
    let { scope: r, value: l2, status: u, ready: s } = t, d = (0, import_react3.useRef)(null), f2 = (0, import_react3.useCallback)((n) => {
      o((p) => p.scope === r ? { ...p, ...n } : p);
    }, [r]);
    (0, import_react3.useEffect)(() => {
      let n = { scope: r, value: r.initialValue, hydrated: false, sequence: 0 };
      d.current = n;
      let p = Ba(), x = (m) => {
        if (d.current !== n) return;
        let C = r.initialValue;
        try {
          typeof m.value == "string" && (C = JSON.parse(m.value));
        } catch {
          m = { status: "invalid" };
        }
        n.value = C, n.hydrated = m.status === "saved" || m.status === "memory", f2({ value: C, status: m.status ?? "memory", ready: true });
      };
      return p?.request ? p.request("local.read", { key: r.key }).then(x) : x({ status: "memory" }), () => {
        d.current === n && (d.current = null);
      };
    }, [r, f2]);
    let i = (0, import_react3.useCallback)((n) => {
      let p = d.current;
      if (!s || p?.scope !== r) return;
      let x = typeof n == "function" ? n(p.value) : n;
      p.value = x;
      let m = ++p.sequence, C;
      try {
        if (C = JSON.stringify(x), C === void 0) throw new Error("Invalid local state");
      } catch {
        f2({ value: x, status: "invalid" });
        return;
      }
      let y2 = Ba();
      if (!y2?.request || !p.hydrated) {
        f2({ value: x, status: "memory" });
        return;
      }
      f2({ value: x, status: "saving" }), y2.request("local.write", { key: r.key, value: C }).then((P) => {
        d.current === p && p.sequence === m && f2({ status: P.status ?? "unknown" });
      });
    }, [r, s, f2]);
    return [l2, i, { ready: s, status: u, message: u === "loading" ? "Loading saved state\u2026" : u === "saving" ? "Saving\u2026" : u === "saved" ? "Saved on this device" : "Not saved. Changes last only while this File is open." }];
  }
  var Fa = (...e2) => e2.filter((a, t, o) => !!a && a.trim() !== "" && o.indexOf(a) === t).join(" ").trim();
  var fr = (e2) => e2.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var nr = (e2) => e2.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, o) => o ? o.toUpperCase() : t.toLowerCase());
  var yt = (e2) => {
    let a = nr(e2);
    return a.charAt(0).toUpperCase() + a.slice(1);
  };
  var ir = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" };
  var cr = (e2) => {
    for (let a in e2) if (a.startsWith("aria-") || a === "role" || a === "title") return true;
    return false;
  };
  var mr = (0, import_react7.forwardRef)(({ color: e2 = "currentColor", size: a = 24, strokeWidth: t = 2, absoluteStrokeWidth: o, className: r = "", children: l2, iconNode: u, ...s }, d) => (0, import_react7.createElement)("svg", { ref: d, ...ir, width: a, height: a, stroke: e2, strokeWidth: o ? Number(t) * 24 / Number(a) : t, className: Fa("lucide", r), ...!l2 && !cr(s) && { "aria-hidden": "true" }, ...s }, [...u.map(([f2, i]) => (0, import_react7.createElement)(f2, i)), ...Array.isArray(l2) ? l2 : [l2]]));
  var De2 = (e2, a) => {
    let t = (0, import_react6.forwardRef)(({ className: o, ...r }, l2) => (0, import_react6.createElement)(mr, { ref: l2, iconNode: a, className: Fa(`lucide-${fr(yt(e2))}`, `lucide-${e2}`, o), ...r }));
    return t.displayName = yt(e2), t;
  };
  var xu = [["path", { d: "M7 7h10v10", key: "1tivn9" }], ["path", { d: "M7 17 17 7", key: "1vkiza" }]];
  var pe2 = De2("arrow-up-right", xu);
  var Lu = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
  var Qe2 = De2("check", Lu);
  var hu = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
  var oe2 = De2("loader-circle", hu);
  var wt = (e2) => (0, import_jsx_runtime4.jsx)("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: e2 });
  var xr = wt((0, import_jsx_runtime4.jsx)("path", { d: "M6.25 6.25L17.75 17.75M17.75 6.25L6.25 17.75" }));
  var Ta = wt((0, import_jsx_runtime4.jsx)("path", { d: "M14.9998 20L7.70696 12.7071C7.31643 12.3166 7.31643 11.6834 7.70695 11.2929L14.9998 4" }));
  var qa = wt((0, import_jsx_runtime4.jsx)("path", { d: "M9 4L16.2929 11.2929C16.6834 11.6834 16.6834 12.3166 16.2929 12.7071L9 20" }));
  function W({ variant: e2 = "secondary", compact: a = false, pill: t = false, selected: o, unavailable: r = false, states: l2, state: u, className: s, children: d, ...f2 }) {
    let i = ["file-button", a && "is-compact", t && "is-pill", r && "is-unavailable", s].filter(Boolean).join(" "), c = l2 && u !== void 0 ? { states: l2, state: u } : null, n = c?.states[c.state];
    return (0, import_jsx_runtime5.jsx)("button", { type: "button", ...f2, className: i, "data-variant": e2, "data-state": c?.state, "aria-pressed": o, disabled: r || f2.disabled || n?.variant === "disabled", children: c ? (0, import_jsx_runtime5.jsx)(yu, { ...c }) : d });
  }
  var Su = 320;
  var bu = typeof window > "u" ? import_react8.useEffect : import_react8.useLayoutEffect;
  function Lr({ state: e2, className: a, hidden: t = false, faceRef: o }) {
    return (0, import_jsx_runtime5.jsxs)("span", { ref: o, className: a, "aria-hidden": t || void 0, children: [e2.icon, (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label", children: e2.label }), e2.shortLabel && (0, import_jsx_runtime5.jsx)("span", { className: "file-button-label is-short", children: e2.shortLabel })] });
  }
  function yu({ states: e2, state: a }) {
    let t = (0, import_react8.useRef)(null), o = (0, import_react8.useRef)(null), r = (0, import_react8.useRef)(null), [l2, u] = (0, import_react8.useState)(null);
    return bu(() => {
      let s = o.current.offsetWidth, d = r.current;
      if (r.current = { state: a, width: s }, !d || d.state === a) return;
      let f2 = t.current;
      f2.style.width = `${d.width}px`, f2.offsetWidth, f2.style.width = `${s}px`, u(d.state);
      let i = setTimeout(() => {
        f2.style.width = "", u(null);
      }, Su);
      return () => clearTimeout(i);
    }, [a]), (0, import_jsx_runtime5.jsxs)("span", { ref: t, className: "file-button-slot", children: [l2 !== null && (0, import_jsx_runtime5.jsx)(Lr, { state: e2[l2], className: "file-button-face is-leaving", hidden: true }, `leaving-${l2}`), (0, import_jsx_runtime5.jsx)(Lr, { state: e2[a], className: l2 !== null ? "file-button-face is-entering" : "file-button-face", faceRef: o }, a)] });
  }
  function Nu({ children: e2, width: a = "fluid", className: t, ...o }) {
    return (0, import_jsx_runtime8.jsx)("main", { ...o, className: t ? `file-card ${t}` : "file-card", "data-width": a, children: e2 });
  }
  function Uu({ title: e2, fact: a, factKnown: t = false, intro: o }) {
    return (0, import_jsx_runtime8.jsxs)("header", { className: "file-header", children: [(0, import_jsx_runtime8.jsx)("h1", { className: "file-title", children: e2 }), a && (0, import_jsx_runtime8.jsx)("p", { className: t ? "file-fact is-known" : "file-fact", children: a }), o && (0, import_jsx_runtime8.jsx)("p", { className: "file-intro", children: o })] });
  }
  function Vu({ label: e2, heading: a = false, children: t }) {
    let o = import_react4.default.useId();
    return (0, import_jsx_runtime8.jsxs)("section", { className: "file-group", "aria-labelledby": o, children: [(0, import_jsx_runtime8.jsx)("h2", { id: o, className: a ? "file-group-heading" : "file-group-label", children: e2 }), t] });
  }
  function es({ children: e2 }) {
    return (0, import_jsx_runtime8.jsx)("footer", { className: "file-closing", children: e2 });
  }
  function Le2(e2, a) {
    return e2 == null || a == null ? NaN : e2 < a ? -1 : e2 > a ? 1 : e2 >= a ? 0 : NaN;
  }
  function Bt(e2, a) {
    return e2 == null || a == null ? NaN : a < e2 ? -1 : a > e2 ? 1 : a >= e2 ? 0 : NaN;
  }
  function Va(e2) {
    let a, t, o;
    e2.length !== 2 ? (a = Le2, t = (s, d) => Le2(e2(s), d), o = (s, d) => e2(s) - d) : (a = e2 === Le2 || e2 === Bt ? e2 : ts, t = e2, o = e2);
    function r(s, d, f2 = 0, i = s.length) {
      if (f2 < i) {
        if (a(d, d) !== 0) return i;
        do {
          let c = f2 + i >>> 1;
          t(s[c], d) < 0 ? f2 = c + 1 : i = c;
        } while (f2 < i);
      }
      return f2;
    }
    function l2(s, d, f2 = 0, i = s.length) {
      if (f2 < i) {
        if (a(d, d) !== 0) return i;
        do {
          let c = f2 + i >>> 1;
          t(s[c], d) <= 0 ? f2 = c + 1 : i = c;
        } while (f2 < i);
      }
      return f2;
    }
    function u(s, d, f2 = 0, i = s.length) {
      let c = r(s, d, f2, i - 1);
      return c > f2 && o(s[c - 1], d) > -o(s[c], d) ? c - 1 : c;
    }
    return { left: r, center: u, right: l2 };
  }
  function ts() {
    return 0;
  }
  function Ft(e2) {
    return e2 === null ? NaN : +e2;
  }
  var Pr = Va(Le2);
  var vr = Pr.right;
  var os = Pr.left;
  var rs = Va(Ft).center;
  var qt = Math.sqrt(50);
  var Ot = Math.sqrt(10);
  var Nt = Math.sqrt(2);
  function Q(e2, a, t) {
    e2.prototype = a.prototype = t, t.constructor = e2;
  }
  function le2(e2, a) {
    var t = Object.create(e2.prototype);
    for (var o in a) t[o] = a[o];
    return t;
  }
  function Z() {
  }
  var ue2 = 0.7;
  var Ie2 = 1 / ue2;
  var qe2 = "\\s*([+-]?\\d+)\\s*";
  var la = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
  var $ = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
  var ds = /^#([0-9a-f]{3,8})$/;
  var fs = new RegExp(`^rgb\\(${qe2},${qe2},${qe2}\\)$`);
  var ns = new RegExp(`^rgb\\(${$},${$},${$}\\)$`);
  var is = new RegExp(`^rgba\\(${qe2},${qe2},${qe2},${la}\\)$`);
  var cs = new RegExp(`^rgba\\(${$},${$},${$},${la}\\)$`);
  var ps = new RegExp(`^hsl\\(${la},${$},${$}\\)$`);
  var ms = new RegExp(`^hsla\\(${la},${$},${$},${la}\\)$`);
  var Dr = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 };
  Q(Z, se2, { copy(e2) {
    return Object.assign(new this.constructor(), this, e2);
  }, displayable() {
    return this.rgb().displayable();
  }, hex: Rr, formatHex: Rr, formatHex8: xs, formatHsl: Ls, formatRgb: Br, toString: Br });
  function Rr() {
    return this.rgb().formatHex();
  }
  function xs() {
    return this.rgb().formatHex8();
  }
  function Ls() {
    return Hr(this).formatHsl();
  }
  function Br() {
    return this.rgb().formatRgb();
  }
  function se2(e2) {
    var a, t;
    return e2 = (e2 + "").trim().toLowerCase(), (a = ds.exec(e2)) ? (t = a[1].length, a = parseInt(a[1], 16), t === 6 ? Fr(a) : t === 3 ? new T(a >> 8 & 15 | a >> 4 & 240, a >> 4 & 15 | a & 240, (a & 15) << 4 | a & 15, 1) : t === 8 ? Xa(a >> 24 & 255, a >> 16 & 255, a >> 8 & 255, (a & 255) / 255) : t === 4 ? Xa(a >> 12 & 15 | a >> 8 & 240, a >> 8 & 15 | a >> 4 & 240, a >> 4 & 15 | a & 240, ((a & 15) << 4 | a & 15) / 255) : null) : (a = fs.exec(e2)) ? new T(a[1], a[2], a[3], 1) : (a = ns.exec(e2)) ? new T(a[1] * 255 / 100, a[2] * 255 / 100, a[3] * 255 / 100, 1) : (a = is.exec(e2)) ? Xa(a[1], a[2], a[3], a[4]) : (a = cs.exec(e2)) ? Xa(a[1] * 255 / 100, a[2] * 255 / 100, a[3] * 255 / 100, a[4]) : (a = ps.exec(e2)) ? Or(a[1], a[2] / 100, a[3] / 100, 1) : (a = ms.exec(e2)) ? Or(a[1], a[2] / 100, a[3] / 100, a[4]) : Dr.hasOwnProperty(e2) ? Fr(Dr[e2]) : e2 === "transparent" ? new T(NaN, NaN, NaN, 0) : null;
  }
  function Fr(e2) {
    return new T(e2 >> 16 & 255, e2 >> 8 & 255, e2 & 255, 1);
  }
  function Xa(e2, a, t, o) {
    return o <= 0 && (e2 = a = t = NaN), new T(e2, a, t, o);
  }
  function ua(e2) {
    return e2 instanceof Z || (e2 = se2(e2)), e2 ? (e2 = e2.rgb(), new T(e2.r, e2.g, e2.b, e2.opacity)) : new T();
  }
  function Oe2(e2, a, t, o) {
    return arguments.length === 1 ? ua(e2) : new T(e2, a, t, o ?? 1);
  }
  function T(e2, a, t, o) {
    this.r = +e2, this.g = +a, this.b = +t, this.opacity = +o;
  }
  Q(T, Oe2, le2(Z, { brighter(e2) {
    return e2 = e2 == null ? Ie2 : Math.pow(Ie2, e2), new T(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? ue2 : Math.pow(ue2, e2), new T(this.r * e2, this.g * e2, this.b * e2, this.opacity);
  }, rgb() {
    return this;
  }, clamp() {
    return new T(ge2(this.r), ge2(this.g), ge2(this.b), Za(this.opacity));
  }, displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  }, hex: Tr, formatHex: Tr, formatHex8: hs, formatRgb: qr, toString: qr }));
  function Tr() {
    return `#${he2(this.r)}${he2(this.g)}${he2(this.b)}`;
  }
  function hs() {
    return `#${he2(this.r)}${he2(this.g)}${he2(this.b)}${he2((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
  }
  function qr() {
    let e2 = Za(this.opacity);
    return `${e2 === 1 ? "rgb(" : "rgba("}${ge2(this.r)}, ${ge2(this.g)}, ${ge2(this.b)}${e2 === 1 ? ")" : `, ${e2})`}`;
  }
  function Za(e2) {
    return isNaN(e2) ? 1 : Math.max(0, Math.min(1, e2));
  }
  function ge2(e2) {
    return Math.max(0, Math.min(255, Math.round(e2) || 0));
  }
  function he2(e2) {
    return e2 = ge2(e2), (e2 < 16 ? "0" : "") + e2.toString(16);
  }
  function Or(e2, a, t, o) {
    return o <= 0 ? e2 = a = t = NaN : t <= 0 || t >= 1 ? e2 = a = NaN : a <= 0 && (e2 = NaN), new G(e2, a, t, o);
  }
  function Hr(e2) {
    if (e2 instanceof G) return new G(e2.h, e2.s, e2.l, e2.opacity);
    if (e2 instanceof Z || (e2 = se2(e2)), !e2) return new G();
    if (e2 instanceof G) return e2;
    e2 = e2.rgb();
    var a = e2.r / 255, t = e2.g / 255, o = e2.b / 255, r = Math.min(a, t, o), l2 = Math.max(a, t, o), u = NaN, s = l2 - r, d = (l2 + r) / 2;
    return s ? (a === l2 ? u = (t - o) / s + (t < o) * 6 : t === l2 ? u = (o - a) / s + 2 : u = (a - t) / s + 4, s /= d < 0.5 ? l2 + r : 2 - l2 - r, u *= 60) : s = d > 0 && d < 1 ? 0 : u, new G(u, s, d, e2.opacity);
  }
  function sa(e2, a, t, o) {
    return arguments.length === 1 ? Hr(e2) : new G(e2, a, t, o ?? 1);
  }
  function G(e2, a, t, o) {
    this.h = +e2, this.s = +a, this.l = +t, this.opacity = +o;
  }
  Q(G, sa, le2(Z, { brighter(e2) {
    return e2 = e2 == null ? Ie2 : Math.pow(Ie2, e2), new G(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? ue2 : Math.pow(ue2, e2), new G(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = this.h % 360 + (this.h < 0) * 360, a = isNaN(e2) || isNaN(this.s) ? 0 : this.s, t = this.l, o = t + (t < 0.5 ? t : 1 - t) * a, r = 2 * t - o;
    return new T(Ut(e2 >= 240 ? e2 - 240 : e2 + 120, r, o), Ut(e2, r, o), Ut(e2 < 120 ? e2 + 240 : e2 - 120, r, o), this.opacity);
  }, clamp() {
    return new G(Nr(this.h), $a(this.s), $a(this.l), Za(this.opacity));
  }, displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  }, formatHsl() {
    let e2 = Za(this.opacity);
    return `${e2 === 1 ? "hsl(" : "hsla("}${Nr(this.h)}, ${$a(this.s) * 100}%, ${$a(this.l) * 100}%${e2 === 1 ? ")" : `, ${e2})`}`;
  } }));
  function Nr(e2) {
    return e2 = (e2 || 0) % 360, e2 < 0 ? e2 + 360 : e2;
  }
  function $a(e2) {
    return Math.max(0, Math.min(1, e2 || 0));
  }
  function Ut(e2, a, t) {
    return (e2 < 60 ? a + (t - a) * e2 / 60 : e2 < 180 ? t : e2 < 240 ? a + (t - a) * (240 - e2) / 60 : a) * 255;
  }
  var Ka = Math.PI / 180;
  var _a = 180 / Math.PI;
  var Ya = 18;
  var Ur = 0.96422;
  var Vr = 1;
  var Er = 0.82521;
  var Wr = 4 / 29;
  var Ne2 = 6 / 29;
  var Gr = 3 * Ne2 * Ne2;
  var gs = Ne2 * Ne2 * Ne2;
  function zr(e2) {
    if (e2 instanceof K) return new K(e2.l, e2.a, e2.b, e2.opacity);
    if (e2 instanceof J) return Xr(e2);
    e2 instanceof T || (e2 = ua(e2));
    var a = Gt(e2.r), t = Gt(e2.g), o = Gt(e2.b), r = Vt((0.2225045 * a + 0.7168786 * t + 0.0606169 * o) / Vr), l2, u;
    return a === t && t === o ? l2 = u = r : (l2 = Vt((0.4360747 * a + 0.3850649 * t + 0.1430804 * o) / Ur), u = Vt((0.0139322 * a + 0.0971045 * t + 0.7141733 * o) / Er)), new K(116 * r - 16, 500 * (l2 - r), 200 * (r - u), e2.opacity);
  }
  function He2(e2, a, t, o) {
    return arguments.length === 1 ? zr(e2) : new K(e2, a, t, o ?? 1);
  }
  function K(e2, a, t, o) {
    this.l = +e2, this.a = +a, this.b = +t, this.opacity = +o;
  }
  Q(K, He2, le2(Z, { brighter(e2) {
    return new K(this.l + Ya * (e2 ?? 1), this.a, this.b, this.opacity);
  }, darker(e2) {
    return new K(this.l - Ya * (e2 ?? 1), this.a, this.b, this.opacity);
  }, rgb() {
    var e2 = (this.l + 16) / 116, a = isNaN(this.a) ? e2 : e2 + this.a / 500, t = isNaN(this.b) ? e2 : e2 - this.b / 200;
    return a = Ur * Et(a), e2 = Vr * Et(e2), t = Er * Et(t), new T(Wt(3.1338561 * a - 1.6168667 * e2 - 0.4906146 * t), Wt(-0.9787684 * a + 1.9161415 * e2 + 0.033454 * t), Wt(0.0719453 * a - 0.2289914 * e2 + 1.4052427 * t), this.opacity);
  } }));
  function Vt(e2) {
    return e2 > gs ? Math.pow(e2, 1 / 3) : e2 / Gr + Wr;
  }
  function Et(e2) {
    return e2 > Ne2 ? e2 * e2 * e2 : Gr * (e2 - Wr);
  }
  function Wt(e2) {
    return 255 * (e2 <= 31308e-7 ? 12.92 * e2 : 1.055 * Math.pow(e2, 1 / 2.4) - 0.055);
  }
  function Gt(e2) {
    return (e2 /= 255) <= 0.04045 ? e2 / 12.92 : Math.pow((e2 + 0.055) / 1.055, 2.4);
  }
  function Is(e2) {
    if (e2 instanceof J) return new J(e2.h, e2.c, e2.l, e2.opacity);
    if (e2 instanceof K || (e2 = zr(e2)), e2.a === 0 && e2.b === 0) return new J(NaN, 0 < e2.l && e2.l < 100 ? 0 : NaN, e2.l, e2.opacity);
    var a = Math.atan2(e2.b, e2.a) * _a;
    return new J(a < 0 ? a + 360 : a, Math.sqrt(e2.a * e2.a + e2.b * e2.b), e2.l, e2.opacity);
  }
  function da(e2, a, t, o) {
    return arguments.length === 1 ? Is(e2) : new J(e2, a, t, o ?? 1);
  }
  function J(e2, a, t, o) {
    this.h = +e2, this.c = +a, this.l = +t, this.opacity = +o;
  }
  function Xr(e2) {
    if (isNaN(e2.h)) return new K(e2.l, 0, 0, e2.opacity);
    var a = e2.h * Ka;
    return new K(e2.l, Math.cos(a) * e2.c, Math.sin(a) * e2.c, e2.opacity);
  }
  Q(J, da, le2(Z, { brighter(e2) {
    return new J(this.h, this.c, this.l + Ya * (e2 ?? 1), this.opacity);
  }, darker(e2) {
    return new J(this.h, this.c, this.l - Ya * (e2 ?? 1), this.opacity);
  }, rgb() {
    return Xr(this).rgb();
  } }));
  var _r = -0.14861;
  var zt = 1.78277;
  var Xt = -0.29227;
  var ja = -0.90649;
  var fa = 1.97294;
  var $r = fa * ja;
  var Zr = fa * zt;
  var Kr = zt * Xt - ja * _r;
  function Cs(e2) {
    if (e2 instanceof Ce2) return new Ce2(e2.h, e2.s, e2.l, e2.opacity);
    e2 instanceof T || (e2 = ua(e2));
    var a = e2.r / 255, t = e2.g / 255, o = e2.b / 255, r = (Kr * o + $r * a - Zr * t) / (Kr + $r - Zr), l2 = o - r, u = (fa * (t - r) - Xt * l2) / ja, s = Math.sqrt(u * u + l2 * l2) / (fa * r * (1 - r)), d = s ? Math.atan2(u, l2) * _a - 120 : NaN;
    return new Ce2(d < 0 ? d + 360 : d, s, r, e2.opacity);
  }
  function Ue2(e2, a, t, o) {
    return arguments.length === 1 ? Cs(e2) : new Ce2(e2, a, t, o ?? 1);
  }
  function Ce2(e2, a, t, o) {
    this.h = +e2, this.s = +a, this.l = +t, this.opacity = +o;
  }
  Q(Ce2, Ue2, le2(Z, { brighter(e2) {
    return e2 = e2 == null ? Ie2 : Math.pow(Ie2, e2), new Ce2(this.h, this.s, this.l * e2, this.opacity);
  }, darker(e2) {
    return e2 = e2 == null ? ue2 : Math.pow(ue2, e2), new Ce2(this.h, this.s, this.l * e2, this.opacity);
  }, rgb() {
    var e2 = isNaN(this.h) ? 0 : (this.h + 120) * Ka, a = +this.l, t = isNaN(this.s) ? 0 : this.s * a * (1 - a), o = Math.cos(e2), r = Math.sin(e2);
    return new T(255 * (a + t * (_r * o + zt * r)), 255 * (a + t * (Xt * o + ja * r)), 255 * (a + t * (fa * o)), this.opacity);
  } }));
  function $t(e2, a, t, o, r) {
    var l2 = e2 * e2, u = l2 * e2;
    return ((1 - 3 * e2 + 3 * l2 - u) * a + (4 - 6 * l2 + 3 * u) * t + (1 + 3 * e2 + 3 * l2 - 3 * u) * o + u * r) / 6;
  }
  function Yr(e2) {
    var a = e2.length - 1;
    return function(t) {
      var o = t <= 0 ? t = 0 : t >= 1 ? (t = 1, a - 1) : Math.floor(t * a), r = e2[o], l2 = e2[o + 1], u = o > 0 ? e2[o - 1] : 2 * r - l2, s = o < a - 1 ? e2[o + 2] : 2 * l2 - r;
      return $t((t - o / a) * a, u, r, l2, s);
    };
  }
  function jr(e2) {
    var a = e2.length;
    return function(t) {
      var o = Math.floor(((t %= 1) < 0 ? ++t : t) * a), r = e2[(o + a - 1) % a], l2 = e2[o % a], u = e2[(o + 1) % a], s = e2[(o + 2) % a];
      return $t((t - o / a) * a, r, l2, u, s);
    };
  }
  var Ve2 = (e2) => () => e2;
  function Qr(e2, a) {
    return function(t) {
      return e2 + t * a;
    };
  }
  function Ss(e2, a, t) {
    return e2 = Math.pow(e2, t), a = Math.pow(a, t) - e2, t = 1 / t, function(o) {
      return Math.pow(e2 + o * a, t);
    };
  }
  function Ee2(e2, a) {
    var t = a - e2;
    return t ? Qr(e2, t > 180 || t < -180 ? t - 360 * Math.round(t / 360) : t) : Ve2(isNaN(e2) ? a : e2);
  }
  function Jr(e2) {
    return (e2 = +e2) == 1 ? R2 : function(a, t) {
      return t - a ? Ss(a, t, e2) : Ve2(isNaN(a) ? t : a);
    };
  }
  function R2(e2, a) {
    var t = a - e2;
    return t ? Qr(e2, t) : Ve2(isNaN(e2) ? a : e2);
  }
  var We2 = (function e(a) {
    var t = Jr(a);
    function o(r, l2) {
      var u = t((r = Oe2(r)).r, (l2 = Oe2(l2)).r), s = t(r.g, l2.g), d = t(r.b, l2.b), f2 = R2(r.opacity, l2.opacity);
      return function(i) {
        return r.r = u(i), r.g = s(i), r.b = d(i), r.opacity = f2(i), r + "";
      };
    }
    return o.gamma = e, o;
  })(1);
  function el(e2) {
    return function(a) {
      var t = a.length, o = new Array(t), r = new Array(t), l2 = new Array(t), u, s;
      for (u = 0; u < t; ++u) s = Oe2(a[u]), o[u] = s.r || 0, r[u] = s.g || 0, l2[u] = s.b || 0;
      return o = e2(o), r = e2(r), l2 = e2(l2), s.opacity = 1, function(d) {
        return s.r = o(d), s.g = r(d), s.b = l2(d), s + "";
      };
    };
  }
  var bs = el(Yr);
  var ys = el(jr);
  var Kt = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
  var Zt = new RegExp(Kt.source, "g");
  function na(e2, a) {
    return e2 = +e2, a = +a, function(t) {
      return Math.round(e2 * (1 - t) + a * t);
    };
  }
  function sl(e2) {
    return function(a, t) {
      var o = e2((a = sa(a)).h, (t = sa(t)).h), r = R2(a.s, t.s), l2 = R2(a.l, t.l), u = R2(a.opacity, t.opacity);
      return function(s) {
        return a.h = o(s), a.s = r(s), a.l = l2(s), a.opacity = u(s), a + "";
      };
    };
  }
  var _t = sl(Ee2);
  var Yt = sl(R2);
  function Qa(e2, a) {
    var t = R2((e2 = He2(e2)).l, (a = He2(a)).l), o = R2(e2.a, a.a), r = R2(e2.b, a.b), l2 = R2(e2.opacity, a.opacity);
    return function(u) {
      return e2.l = t(u), e2.a = o(u), e2.b = r(u), e2.opacity = l2(u), e2 + "";
    };
  }
  function dl(e2) {
    return function(a, t) {
      var o = e2((a = da(a)).h, (t = da(t)).h), r = R2(a.c, t.c), l2 = R2(a.l, t.l), u = R2(a.opacity, t.opacity);
      return function(s) {
        return a.h = o(s), a.c = r(s), a.l = l2(s), a.opacity = u(s), a + "";
      };
    };
  }
  var jt = dl(Ee2);
  var Qt = dl(R2);
  function fl(e2) {
    return (function a(t) {
      t = +t;
      function o(r, l2) {
        var u = e2((r = Ue2(r)).h, (l2 = Ue2(l2)).h), s = R2(r.s, l2.s), d = R2(r.l, l2.l), f2 = R2(r.opacity, l2.opacity);
        return function(i) {
          return r.h = u(i), r.s = s(i), r.l = d(Math.pow(i, t)), r.opacity = f2(i), r + "";
        };
      }
      return o.gamma = a, o;
    })(1);
  }
  var Jt = fl(Ee2);
  var eo = fl(R2);
  function cl(e2) {
    return Math.abs(e2 = Math.round(e2)) >= 1e21 ? e2.toLocaleString("en").replace(/,/g, "") : e2.toString(10);
  }
  function be2(e2, a) {
    if ((t = (e2 = a ? e2.toExponential(a - 1) : e2.toExponential()).indexOf("e")) < 0) return null;
    var t, o = e2.slice(0, t);
    return [o.length > 1 ? o[0] + o.slice(2) : o, +e2.slice(t + 1)];
  }
  function _2(e2) {
    return e2 = be2(Math.abs(e2)), e2 ? e2[1] : NaN;
  }
  function pl(e2, a) {
    return function(t, o) {
      for (var r = t.length, l2 = [], u = 0, s = e2[0], d = 0; r > 0 && s > 0 && (d + s + 1 > o && (s = Math.max(1, o - d)), l2.push(t.substring(r -= s, r + s)), !((d += s + 1) > o)); ) s = e2[u = (u + 1) % e2.length];
      return l2.reverse().join(a);
    };
  }
  function ml(e2) {
    return function(a) {
      return a.replace(/[0-9]/g, function(t) {
        return e2[+t];
      });
    };
  }
  var Ds = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
  function fe2(e2) {
    if (!(a = Ds.exec(e2))) throw new Error("invalid format: " + e2);
    var a;
    return new Ja({ fill: a[1], align: a[2], sign: a[3], symbol: a[4], zero: a[5], width: a[6], comma: a[7], precision: a[8] && a[8].slice(1), trim: a[9], type: a[10] });
  }
  fe2.prototype = Ja.prototype;
  function Ja(e2) {
    this.fill = e2.fill === void 0 ? " " : e2.fill + "", this.align = e2.align === void 0 ? ">" : e2.align + "", this.sign = e2.sign === void 0 ? "-" : e2.sign + "", this.symbol = e2.symbol === void 0 ? "" : e2.symbol + "", this.zero = !!e2.zero, this.width = e2.width === void 0 ? void 0 : +e2.width, this.comma = !!e2.comma, this.precision = e2.precision === void 0 ? void 0 : +e2.precision, this.trim = !!e2.trim, this.type = e2.type === void 0 ? "" : e2.type + "";
  }
  Ja.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
  };
  function xl(e2) {
    e: for (var a = e2.length, t = 1, o = -1, r; t < a; ++t) switch (e2[t]) {
      case ".":
        o = r = t;
        break;
      case "0":
        o === 0 && (o = t), r = t;
        break;
      default:
        if (!+e2[t]) break e;
        o > 0 && (o = 0);
        break;
    }
    return o > 0 ? e2.slice(0, o) + e2.slice(r + 1) : e2;
  }
  var lo;
  function Ll(e2, a) {
    var t = be2(e2, a);
    if (!t) return e2 + "";
    var o = t[0], r = t[1], l2 = r - (lo = Math.max(-8, Math.min(8, Math.floor(r / 3))) * 3) + 1, u = o.length;
    return l2 === u ? o : l2 > u ? o + new Array(l2 - u + 1).join("0") : l2 > 0 ? o.slice(0, l2) + "." + o.slice(l2) : "0." + new Array(1 - l2).join("0") + be2(e2, Math.max(0, a + l2 - 1))[0];
  }
  function uo(e2, a) {
    var t = be2(e2, a);
    if (!t) return e2 + "";
    var o = t[0], r = t[1];
    return r < 0 ? "0." + new Array(-r).join("0") + o : o.length > r + 1 ? o.slice(0, r + 1) + "." + o.slice(r + 1) : o + new Array(r - o.length + 2).join("0");
  }
  var so = { "%": (e2, a) => (e2 * 100).toFixed(a), b: (e2) => Math.round(e2).toString(2), c: (e2) => e2 + "", d: cl, e: (e2, a) => e2.toExponential(a), f: (e2, a) => e2.toFixed(a), g: (e2, a) => e2.toPrecision(a), o: (e2) => Math.round(e2).toString(8), p: (e2, a) => uo(e2 * 100, a), r: uo, s: Ll, X: (e2) => Math.round(e2).toString(16).toUpperCase(), x: (e2) => Math.round(e2).toString(16) };
  function fo(e2) {
    return e2;
  }
  var hl = Array.prototype.map;
  var gl = ["y", "z", "a", "f", "p", "n", "\xB5", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
  function Il(e2) {
    var a = e2.grouping === void 0 || e2.thousands === void 0 ? fo : pl(hl.call(e2.grouping, Number), e2.thousands + ""), t = e2.currency === void 0 ? "" : e2.currency[0] + "", o = e2.currency === void 0 ? "" : e2.currency[1] + "", r = e2.decimal === void 0 ? "." : e2.decimal + "", l2 = e2.numerals === void 0 ? fo : ml(hl.call(e2.numerals, String)), u = e2.percent === void 0 ? "%" : e2.percent + "", s = e2.minus === void 0 ? "\u2212" : e2.minus + "", d = e2.nan === void 0 ? "NaN" : e2.nan + "";
    function f2(c) {
      c = fe2(c);
      var n = c.fill, p = c.align, x = c.sign, m = c.symbol, C = c.zero, y2 = c.width, P = c.comma, g = c.precision, M2 = c.trim, L = c.type;
      L === "n" ? (P = true, L = "g") : so[L] || (g === void 0 && (g = 12), M2 = true, L = "g"), (C || n === "0" && p === "=") && (C = true, n = "0", p = "=");
      var h = m === "$" ? t : m === "#" && /[boxX]/.test(L) ? "0" + L.toLowerCase() : "", b = m === "$" ? o : /[%p]/.test(L) ? u : "", F2 = so[L], U2 = /[defgprs%]/.test(L);
      g = g === void 0 ? 6 : /[gprs]/.test(L) ? Math.max(1, Math.min(21, g)) : Math.max(0, Math.min(20, g));
      function te2(w) {
        var ce2 = h, V = b, Ae2, ur, va;
        if (L === "c") V = F2(w) + V, w = "";
        else {
          w = +w;
          var Ma = w < 0 || 1 / w < 0;
          if (w = isNaN(w) ? d : F2(Math.abs(w), g), M2 && (w = xl(w)), Ma && +w == 0 && x !== "+" && (Ma = false), ce2 = (Ma ? x === "(" ? x : s : x === "-" || x === "(" ? "" : x) + ce2, V = (L === "s" ? gl[8 + lo / 3] : "") + V + (Ma && x === "(" ? ")" : ""), U2) {
            for (Ae2 = -1, ur = w.length; ++Ae2 < ur; ) if (va = w.charCodeAt(Ae2), 48 > va || va > 57) {
              V = (va === 46 ? r + w.slice(Ae2 + 1) : w.slice(Ae2)) + V, w = w.slice(0, Ae2);
              break;
            }
          }
        }
        P && !C && (w = a(w, 1 / 0));
        var Aa = ce2.length + w.length + V.length, j2 = Aa < y2 ? new Array(y2 - Aa + 1).join(n) : "";
        switch (P && C && (w = a(j2 + w, j2.length ? y2 - V.length : 1 / 0), j2 = ""), p) {
          case "<":
            w = ce2 + w + V + j2;
            break;
          case "=":
            w = ce2 + j2 + w + V;
            break;
          case "^":
            w = j2.slice(0, Aa = j2.length >> 1) + ce2 + w + V + j2.slice(Aa);
            break;
          default:
            w = j2 + ce2 + w + V;
            break;
        }
        return l2(w);
      }
      return te2.toString = function() {
        return c + "";
      }, te2;
    }
    function i(c, n) {
      var p = f2((c = fe2(c), c.type = "f", c)), x = Math.max(-8, Math.min(8, Math.floor(_2(n) / 3))) * 3, m = Math.pow(10, -x), C = gl[8 + x / 3];
      return function(y2) {
        return p(m * y2) + C;
      };
    }
    return { format: f2, formatPrefix: i };
  }
  var et2;
  var at2;
  var tt2;
  no({ thousands: ",", grouping: [3], currency: ["$", ""] });
  function no(e2) {
    return et2 = Il(e2), at2 = et2.format, tt2 = et2.formatPrefix, et2;
  }
  var xo = /* @__PURE__ */ new Date();
  var Lo = /* @__PURE__ */ new Date();
  function B2(e2, a, t, o) {
    function r(l2) {
      return e2(l2 = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+l2)), l2;
    }
    return r.floor = (l2) => (e2(l2 = /* @__PURE__ */ new Date(+l2)), l2), r.ceil = (l2) => (e2(l2 = new Date(l2 - 1)), a(l2, 1), e2(l2), l2), r.round = (l2) => {
      let u = r(l2), s = r.ceil(l2);
      return l2 - u < s - l2 ? u : s;
    }, r.offset = (l2, u) => (a(l2 = /* @__PURE__ */ new Date(+l2), u == null ? 1 : Math.floor(u)), l2), r.range = (l2, u, s) => {
      let d = [];
      if (l2 = r.ceil(l2), s = s == null ? 1 : Math.floor(s), !(l2 < u) || !(s > 0)) return d;
      let f2;
      do
        d.push(f2 = /* @__PURE__ */ new Date(+l2)), a(l2, s), e2(l2);
      while (f2 < l2 && l2 < u);
      return d;
    }, r.filter = (l2) => B2((u) => {
      if (u >= u) for (; e2(u), !l2(u); ) u.setTime(u - 1);
    }, (u, s) => {
      if (u >= u) if (s < 0) for (; ++s <= 0; ) for (; a(u, -1), !l2(u); ) ;
      else for (; --s >= 0; ) for (; a(u, 1), !l2(u); ) ;
    }), t && (r.count = (l2, u) => (xo.setTime(+l2), Lo.setTime(+u), e2(xo), e2(Lo), Math.floor(t(xo, Lo))), r.every = (l2) => (l2 = Math.floor(l2), !isFinite(l2) || !(l2 > 0) ? null : l2 > 1 ? r.filter(o ? (u) => o(u) % l2 === 0 : (u) => r.count(0, u) % l2 === 0) : r)), r;
  }
  var ye2 = B2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds());
  }, (e2, a) => {
    e2.setTime(+e2 + a * 1e3);
  }, (e2, a) => (a - e2) / 1e3, (e2) => e2.getUTCSeconds());
  var Cl = ye2.range;
  var ot2 = B2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3);
  }, (e2, a) => {
    e2.setTime(+e2 + a * 6e4);
  }, (e2, a) => (a - e2) / 6e4, (e2) => e2.getMinutes());
  var Bs = ot2.range;
  var rt2 = B2((e2) => {
    e2.setUTCSeconds(0, 0);
  }, (e2, a) => {
    e2.setTime(+e2 + a * 6e4);
  }, (e2, a) => (a - e2) / 6e4, (e2) => e2.getUTCMinutes());
  var Fs = rt2.range;
  var lt2 = B2((e2) => {
    e2.setTime(e2 - e2.getMilliseconds() - e2.getSeconds() * 1e3 - e2.getMinutes() * 6e4);
  }, (e2, a) => {
    e2.setTime(+e2 + a * 36e5);
  }, (e2, a) => (a - e2) / 36e5, (e2) => e2.getHours());
  var Ts = lt2.range;
  var ut2 = B2((e2) => {
    e2.setUTCMinutes(0, 0, 0);
  }, (e2, a) => {
    e2.setTime(+e2 + a * 36e5);
  }, (e2, a) => (a - e2) / 36e5, (e2) => e2.getUTCHours());
  var qs = ut2.range;
  var st2 = B2((e2) => e2.setHours(0, 0, 0, 0), (e2, a) => e2.setDate(e2.getDate() + a), (e2, a) => (a - e2 - (a.getTimezoneOffset() - e2.getTimezoneOffset()) * 6e4) / 864e5, (e2) => e2.getDate() - 1);
  var Os = st2.range;
  var dt2 = B2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, a) => {
    e2.setUTCDate(e2.getUTCDate() + a);
  }, (e2, a) => (a - e2) / 864e5, (e2) => e2.getUTCDate() - 1);
  var Ns = dt2.range;
  var Sl = B2((e2) => {
    e2.setUTCHours(0, 0, 0, 0);
  }, (e2, a) => {
    e2.setUTCDate(e2.getUTCDate() + a);
  }, (e2, a) => (a - e2) / 864e5, (e2) => Math.floor(e2 / 864e5));
  var Hs = Sl.range;
  function we2(e2) {
    return B2((a) => {
      a.setDate(a.getDate() - (a.getDay() + 7 - e2) % 7), a.setHours(0, 0, 0, 0);
    }, (a, t) => {
      a.setDate(a.getDate() + t * 7);
    }, (a, t) => (t - a - (t.getTimezoneOffset() - a.getTimezoneOffset()) * 6e4) / 6048e5);
  }
  var ca = we2(0);
  var bl = we2(1);
  var yl = we2(2);
  var wl = we2(3);
  var kl = we2(4);
  var Pl = we2(5);
  var vl = we2(6);
  var Ml = ca.range;
  var Vs = bl.range;
  var Es = yl.range;
  var Ws = wl.range;
  var Gs = kl.range;
  var zs = Pl.range;
  var Xs = vl.range;
  function ke2(e2) {
    return B2((a) => {
      a.setUTCDate(a.getUTCDate() - (a.getUTCDay() + 7 - e2) % 7), a.setUTCHours(0, 0, 0, 0);
    }, (a, t) => {
      a.setUTCDate(a.getUTCDate() + t * 7);
    }, (a, t) => (t - a) / 6048e5);
  }
  var pa = ke2(0);
  var Al = ke2(1);
  var Dl = ke2(2);
  var Rl = ke2(3);
  var Bl = ke2(4);
  var Fl = ke2(5);
  var Tl = ke2(6);
  var ql = pa.range;
  var $s = Al.range;
  var Zs = Dl.range;
  var Ks = Rl.range;
  var _s = Bl.range;
  var Ys = Fl.range;
  var js = Tl.range;
  var ft = B2((e2) => {
    e2.setDate(1), e2.setHours(0, 0, 0, 0);
  }, (e2, a) => {
    e2.setMonth(e2.getMonth() + a);
  }, (e2, a) => a.getMonth() - e2.getMonth() + (a.getFullYear() - e2.getFullYear()) * 12, (e2) => e2.getMonth());
  var Qs = ft.range;
  var nt2 = B2((e2) => {
    e2.setUTCDate(1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, a) => {
    e2.setUTCMonth(e2.getUTCMonth() + a);
  }, (e2, a) => a.getUTCMonth() - e2.getUTCMonth() + (a.getUTCFullYear() - e2.getUTCFullYear()) * 12, (e2) => e2.getUTCMonth());
  var Js = nt2.range;
  var ma = B2((e2) => {
    e2.setMonth(0, 1), e2.setHours(0, 0, 0, 0);
  }, (e2, a) => {
    e2.setFullYear(e2.getFullYear() + a);
  }, (e2, a) => a.getFullYear() - e2.getFullYear(), (e2) => e2.getFullYear());
  ma.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : B2((a) => {
    a.setFullYear(Math.floor(a.getFullYear() / e2) * e2), a.setMonth(0, 1), a.setHours(0, 0, 0, 0);
  }, (a, t) => {
    a.setFullYear(a.getFullYear() + t * e2);
  });
  var ed = ma.range;
  var xa = B2((e2) => {
    e2.setUTCMonth(0, 1), e2.setUTCHours(0, 0, 0, 0);
  }, (e2, a) => {
    e2.setUTCFullYear(e2.getUTCFullYear() + a);
  }, (e2, a) => a.getUTCFullYear() - e2.getUTCFullYear(), (e2) => e2.getUTCFullYear());
  xa.every = (e2) => !isFinite(e2 = Math.floor(e2)) || !(e2 > 0) ? null : B2((a) => {
    a.setUTCFullYear(Math.floor(a.getUTCFullYear() / e2) * e2), a.setUTCMonth(0, 1), a.setUTCHours(0, 0, 0, 0);
  }, (a, t) => {
    a.setUTCFullYear(a.getUTCFullYear() + t * e2);
  });
  var ad = xa.range;
  function Co(e2, a) {
    a.domain && ("nice" in e2 || "quantiles" in e2 || "padding" in e2, e2.domain(a.domain));
  }
  function So(e2, a) {
    a.range && ("padding" in e2, e2.range(a.range));
  }
  function bo(e2, a) {
    "align" in e2 && "align" in a && typeof a.align < "u" && e2.align(a.align);
  }
  function yo(e2, a) {
    "base" in e2 && "base" in a && typeof a.base < "u" && e2.base(a.base);
  }
  function wo(e2, a) {
    "clamp" in e2 && "clamp" in a && typeof a.clamp < "u" && e2.clamp(a.clamp);
  }
  function ko(e2, a) {
    "constant" in e2 && "constant" in a && typeof a.constant < "u" && e2.constant(a.constant);
  }
  function Po(e2, a) {
    "exponent" in e2 && "exponent" in a && typeof a.exponent < "u" && e2.exponent(a.exponent);
  }
  var Ol = { lab: Qa, hcl: jt, "hcl-long": Qt, hsl: _t, "hsl-long": Yt, cubehelix: Jt, "cubehelix-long": eo, rgb: We2 };
  function vo(e2) {
    switch (e2) {
      case "lab":
      case "hcl":
      case "hcl-long":
      case "hsl":
      case "hsl-long":
      case "cubehelix":
      case "cubehelix-long":
      case "rgb":
        return Ol[e2];
      default:
    }
    var a = e2.type, t = e2.gamma, o = Ol[a];
    return typeof t > "u" ? o : o.gamma(t);
  }
  function Mo(e2, a) {
    if ("interpolate" in a && "interpolate" in e2 && typeof a.interpolate < "u") {
      var t = vo(a.interpolate);
      e2.interpolate(t);
    }
  }
  var td = new Date(Date.UTC(2020, 1, 2, 3, 4, 5));
  var od = "%Y-%m-%d %H:%M";
  function Ao(e2) {
    var a = e2.tickFormat(1, od)(td);
    return a === "2020-02-02 03:04";
  }
  var Nl = { day: st2, hour: lt2, minute: ot2, month: ft, second: ye2, week: ca, year: ma };
  var Hl = { day: dt2, hour: ut2, minute: rt2, month: nt2, second: ye2, week: pa, year: xa };
  function Do(e2, a) {
    if ("nice" in a && typeof a.nice < "u" && "nice" in e2) {
      var t = a.nice;
      if (typeof t == "boolean") t && e2.nice();
      else if (typeof t == "number") e2.nice(t);
      else {
        var o = e2, r = Ao(o);
        if (typeof t == "string") o.nice(r ? Hl[t] : Nl[t]);
        else {
          var l2 = t.interval, u = t.step, s = (r ? Hl[l2] : Nl[l2]).every(u);
          s != null && o.nice(s);
        }
      }
    }
  }
  function Ro(e2, a) {
    "padding" in e2 && "padding" in a && typeof a.padding < "u" && e2.padding(a.padding), "paddingInner" in e2 && "paddingInner" in a && typeof a.paddingInner < "u" && e2.paddingInner(a.paddingInner), "paddingOuter" in e2 && "paddingOuter" in a && typeof a.paddingOuter < "u" && e2.paddingOuter(a.paddingOuter);
  }
  function Bo(e2, a) {
    if (a.reverse) {
      var t = e2.range().slice().reverse();
      "padding" in e2, e2.range(t);
    }
  }
  function Fo(e2, a) {
    "round" in a && typeof a.round < "u" && (a.round && "interpolate" in a && typeof a.interpolate < "u" ? console.warn("[visx/scale/applyRound] ignoring round: scale config contains round and interpolate. only applying interpolate. config:", a) : "round" in e2 ? e2.round(a.round) : "interpolate" in e2 && a.round && e2.interpolate(na));
  }
  function To(e2, a) {
    "unknown" in e2 && "unknown" in a && typeof a.unknown < "u" && e2.unknown(a.unknown);
  }
  function qo(e2, a) {
    if ("zero" in a && a.zero === true) {
      var t = e2.domain(), o = t[0], r = t[1], l2 = r < o, u = l2 ? [r, o] : [o, r], s = u[0], d = u[1], f2 = [Math.min(0, s), Math.max(0, d)];
      e2.domain(l2 ? f2.reverse() : f2);
    }
  }
  var rd = ["domain", "nice", "zero", "interpolate", "round", "range", "reverse", "align", "base", "clamp", "constant", "exponent", "padding", "unknown"];
  var ld = { domain: Co, nice: Do, zero: qo, interpolate: Mo, round: Fo, align: bo, base: yo, clamp: wo, constant: ko, exponent: Po, padding: Ro, range: So, reverse: Bo, unknown: To };
  function La() {
    for (var e2 = arguments.length, a = new Array(e2), t = 0; t < e2; t++) a[t] = arguments[t];
    var o = new Set(a), r = rd.filter(function(l2) {
      return o.has(l2);
    });
    return function(u, s) {
      return typeof s < "u" && r.forEach(function(d) {
        ld[d](u, s);
      }), u;
    };
  }
  var ud = La("domain", "range", "reverse", "align", "padding", "round");
  var sd = La("domain", "range", "reverse", "clamp", "interpolate", "nice", "round", "zero");
  var No = Math.PI;
  var Ho = 2 * No;
  var ve2 = 1e-6;
  var dd = Ho - ve2;
  function Uo() {
    this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "";
  }
  function Ul() {
    return new Uo();
  }
  Uo.prototype = Ul.prototype = { constructor: Uo, moveTo: function(e2, a) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +a);
  }, closePath: function() {
    this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._ += "Z");
  }, lineTo: function(e2, a) {
    this._ += "L" + (this._x1 = +e2) + "," + (this._y1 = +a);
  }, quadraticCurveTo: function(e2, a, t, o) {
    this._ += "Q" + +e2 + "," + +a + "," + (this._x1 = +t) + "," + (this._y1 = +o);
  }, bezierCurveTo: function(e2, a, t, o, r, l2) {
    this._ += "C" + +e2 + "," + +a + "," + +t + "," + +o + "," + (this._x1 = +r) + "," + (this._y1 = +l2);
  }, arcTo: function(e2, a, t, o, r) {
    e2 = +e2, a = +a, t = +t, o = +o, r = +r;
    var l2 = this._x1, u = this._y1, s = t - e2, d = o - a, f2 = l2 - e2, i = u - a, c = f2 * f2 + i * i;
    if (r < 0) throw new Error("negative radius: " + r);
    if (this._x1 === null) this._ += "M" + (this._x1 = e2) + "," + (this._y1 = a);
    else if (c > ve2) if (!(Math.abs(i * s - d * f2) > ve2) || !r) this._ += "L" + (this._x1 = e2) + "," + (this._y1 = a);
    else {
      var n = t - l2, p = o - u, x = s * s + d * d, m = n * n + p * p, C = Math.sqrt(x), y2 = Math.sqrt(c), P = r * Math.tan((No - Math.acos((x + c - m) / (2 * C * y2))) / 2), g = P / y2, M2 = P / C;
      Math.abs(g - 1) > ve2 && (this._ += "L" + (e2 + g * f2) + "," + (a + g * i)), this._ += "A" + r + "," + r + ",0,0," + +(i * n > f2 * p) + "," + (this._x1 = e2 + M2 * s) + "," + (this._y1 = a + M2 * d);
    }
  }, arc: function(e2, a, t, o, r, l2) {
    e2 = +e2, a = +a, t = +t, l2 = !!l2;
    var u = t * Math.cos(o), s = t * Math.sin(o), d = e2 + u, f2 = a + s, i = 1 ^ l2, c = l2 ? o - r : r - o;
    if (t < 0) throw new Error("negative radius: " + t);
    this._x1 === null ? this._ += "M" + d + "," + f2 : (Math.abs(this._x1 - d) > ve2 || Math.abs(this._y1 - f2) > ve2) && (this._ += "L" + d + "," + f2), t && (c < 0 && (c = c % Ho + Ho), c > dd ? this._ += "A" + t + "," + t + ",0,1," + i + "," + (e2 - u) + "," + (a - s) + "A" + t + "," + t + ",0,1," + i + "," + (this._x1 = d) + "," + (this._y1 = f2) : c > ve2 && (this._ += "A" + t + "," + t + ",0," + +(c >= No) + "," + i + "," + (this._x1 = e2 + t * Math.cos(r)) + "," + (this._y1 = a + t * Math.sin(r))));
  }, rect: function(e2, a, t, o) {
    this._ += "M" + (this._x0 = this._x1 = +e2) + "," + (this._y0 = this._y1 = +a) + "h" + +t + "v" + +o + "h" + -t + "Z";
  }, toString: function() {
    return this._;
  } };
  function Vl(e2) {
    this._context = e2;
  }
  Vl.prototype = { areaStart: function() {
    this._line = 0;
  }, areaEnd: function() {
    this._line = NaN;
  }, lineStart: function() {
    this._point = 0;
  }, lineEnd: function() {
    (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
  }, point: function(e2, a) {
    switch (e2 = +e2, a = +a, this._point) {
      case 0:
        this._point = 1, this._line ? this._context.lineTo(e2, a) : this._context.moveTo(e2, a);
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e2, a);
        break;
    }
  } };
  var Xl = dr(Oo());
  var $l = dr(Oo());
  var Ld = (0, import_jsx_runtime9.jsx)("svg", { "aria-hidden": "true", width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", children: (0, import_jsx_runtime9.jsx)("path", { d: "M11.5497 2.03292C11.7307 1.65569 12.2693 1.65569 12.4503 2.03292L15.0189 7.38732C15.0918 7.53919 15.2367 7.64404 15.4041 7.66599L21.3154 8.44106C21.732 8.49569 21.8986 9.0078 21.5935 9.29588L17.2708 13.3775C17.1479 13.4935 17.0924 13.6637 17.1232 13.8297L18.2087 19.6603C18.2853 20.0717 17.8494 20.388 17.4803 20.1888L12.2376 17.3585C12.0894 17.2785 11.9106 17.2785 11.7624 17.3585L6.51969 20.1888C6.15063 20.388 5.71473 20.0717 5.79132 19.6603L6.87675 13.8297C6.90764 13.6637 6.8521 13.4935 6.7292 13.3775L2.40651 9.29588C2.10142 9.0078 2.26803 8.49569 2.68463 8.44106L8.5959 7.66599C8.7633 7.64404 8.90823 7.53919 8.98108 7.38732L11.5497 2.03292Z" }) });
  var jo = { label: "Let\u2019s buy this", request: "I want this product. Check the current offer and prepare checkout for the selected variant. Resolve only essential missing choices in our conversation.", kind: "checkout" };
  function Rd() {
    return (0, import_jsx_runtime13.jsx)("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: (0, import_jsx_runtime13.jsx)("path", { d: "M20.5 12C20.5 9.76676 19.686 8.06004 18.2871 6.89355C16.8661 5.70886 14.7409 5 12 5C9.25912 5 7.13392 5.70886 5.71288 6.89355C4.31396 8.06004 3.49999 9.76677 3.49999 12C3.49999 12.4778 3.67754 13.2204 3.91698 13.9678C4.14619 14.6832 4.39417 15.2886 4.45995 15.4463C4.47153 15.474 4.45918 15.4447 4.47753 15.4883L4.51269 15.5781L4.55273 15.6973C4.71413 16.2258 4.88032 17.3955 4.10253 18.9609C4.45806 18.9447 4.80995 18.8667 5.14062 18.752C5.48117 18.6338 5.77064 18.4882 5.9746 18.3721C6.07544 18.3146 6.15337 18.2661 6.20312 18.2334C6.22792 18.2171 6.2459 18.2042 6.25585 18.1973C6.25889 18.1952 6.26114 18.1935 6.26269 18.1924C6.57078 17.9671 6.98047 17.9376 7.31835 18.1152C8.64944 18.8149 10.295 19 12 19C14.7409 19 16.8661 18.2911 18.2871 17.1064C19.686 15.94 20.5 14.2332 20.5 12ZM22.5 12C22.5 14.7665 21.4668 17.06 19.5674 18.6436C17.6898 20.2087 15.0646 21 12 21C10.3808 21 8.55858 20.8483 6.91699 20.1357C6.63773 20.2919 6.25326 20.4829 5.79589 20.6416C4.84476 20.9715 3.45924 21.2047 2.07226 20.5479C1.80018 20.419 1.59992 20.1742 1.52831 19.8818C1.45679 19.5894 1.52128 19.28 1.70312 19.04C2.39144 18.1322 2.60883 17.4279 2.66894 16.9775C2.72939 16.5244 2.63731 16.2736 2.63476 16.2666L2.63378 16.2646C2.63187 16.2601 2.63059 16.2546 2.62695 16.2461C2.62373 16.2386 2.61901 16.2282 2.61425 16.2168L2.61327 16.2158C2.53665 16.0321 2.2661 15.369 2.01269 14.5781C1.76944 13.8189 1.49999 12.8165 1.49999 12C1.49999 9.23347 2.5332 6.93995 4.43261 5.35645C6.31017 3.79128 8.93544 3 12 3C15.0646 3 17.6898 3.79129 19.5674 5.35645C21.4668 6.93996 22.5 9.23348 22.5 12Z" }) });
  }
  var Bd = { idle: { icon: (0, import_jsx_runtime13.jsx)(Rd, {}), label: jo.label, shortLabel: "Buy this", variant: "active" }, sending: { icon: (0, import_jsx_runtime13.jsx)(oe2, { className: "file-spin", size: 16, strokeWidth: 2.25, "aria-hidden": "true" }), label: "Sending\u2026", variant: "disabled" }, sent: { icon: (0, import_jsx_runtime13.jsx)(Qe2, { size: 16, strokeWidth: 2.25, "aria-hidden": "true" }), label: "Sent to Instinct", shortLabel: "Sent", variant: "disabled" } };

  // ../../opt/files/node_modules/react-router/dist/development/chunk-BV7QT456.mjs
  var React = __toESM(require_react(), 1);
  var React2 = __toESM(require_react(), 1);
  var React3 = __toESM(require_react(), 1);
  var React4 = __toESM(require_react(), 1);
  var React9 = __toESM(require_react(), 1);
  var React8 = __toESM(require_react(), 1);
  var React7 = __toESM(require_react(), 1);
  var React6 = __toESM(require_react(), 1);
  var React5 = __toESM(require_react(), 1);
  var React10 = __toESM(require_react(), 1);
  var React11 = __toESM(require_react(), 1);
  var import_meta = {};
  var ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i;
  var PROTOCOL_RELATIVE_URL_REGEX = /^[\\/]{2}/;
  function normalizeProtocolRelativeUrl(url, protocol) {
    return protocol + url.replace(/\\/g, "/");
  }
  function isLocation(obj) {
    return typeof obj === "object" && obj != null && "pathname" in obj && "search" in obj && "hash" in obj && "state" in obj && "key" in obj;
  }
  function createMemoryHistory(options = {}) {
    let { initialEntries = ["/"], initialIndex, v5Compat = false } = options;
    let entries;
    entries = initialEntries.map(
      (entry, index2) => createMemoryLocation(
        entry,
        typeof entry === "string" ? null : entry.state,
        index2 === 0 ? "default" : void 0,
        typeof entry === "string" ? void 0 : entry.mask
      )
    );
    let index = clampIndex(
      initialIndex == null ? entries.length - 1 : initialIndex
    );
    let action = "POP";
    let listener = null;
    function clampIndex(n) {
      return Math.min(Math.max(n, 0), entries.length - 1);
    }
    function getCurrentLocation() {
      return entries[index];
    }
    function createMemoryLocation(to, state = null, key, mask) {
      let location = createLocation(
        entries ? getCurrentLocation().pathname : "/",
        to,
        state,
        key,
        mask
      );
      warning(
        location.pathname.charAt(0) === "/",
        `relative pathnames are not supported in memory history: ${JSON.stringify(
          to
        )}`
      );
      return location;
    }
    function createHref2(to) {
      return typeof to === "string" ? to : createPath(to);
    }
    let history = {
      get index() {
        return index;
      },
      get action() {
        return action;
      },
      get location() {
        return getCurrentLocation();
      },
      createHref: createHref2,
      createURL(to) {
        return new URL(createHref2(to), "http://localhost");
      },
      encodeLocation(to) {
        let path = typeof to === "string" ? parsePath(to) : to;
        return {
          pathname: path.pathname || "",
          search: path.search || "",
          hash: path.hash || ""
        };
      },
      push(to, state) {
        action = "PUSH";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state);
        index += 1;
        entries.splice(index, entries.length, nextLocation);
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 1 });
        }
      },
      replace(to, state) {
        action = "REPLACE";
        let nextLocation = isLocation(to) ? to : createMemoryLocation(to, state);
        entries[index] = nextLocation;
        if (v5Compat && listener) {
          listener({ action, location: nextLocation, delta: 0 });
        }
      },
      go(delta) {
        action = "POP";
        let nextIndex = clampIndex(index + delta);
        let nextLocation = entries[nextIndex];
        index = nextIndex;
        if (listener) {
          listener({ action, location: nextLocation, delta });
        }
      },
      listen(fn) {
        listener = fn;
        return () => {
          listener = null;
        };
      }
    };
    return history;
  }
  function invariant(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function warning(cond, message) {
    if (!cond) {
      if (typeof console !== "undefined") console.warn(message);
      try {
        throw new Error(message);
      } catch (e2) {
      }
    }
  }
  function createKey() {
    return Math.random().toString(36).substring(2, 10);
  }
  function createLocation(current, to, state = null, key, mask) {
    let location = {
      pathname: typeof current === "string" ? current : current.pathname,
      search: "",
      hash: "",
      ...typeof to === "string" ? parsePath(to) : to,
      state,
      // TODO: This could be cleaned up.  push/replace should probably just take
      // full Locations now and avoid the need to run through this flow at all
      // But that's a pretty big refactor to the current test suite so going to
      // keep as is for the time being and just let any incoming keys take precedence
      key: to && to.key || key || createKey(),
      mask
    };
    return location;
  }
  function createPath({
    pathname = "/",
    search = "",
    hash = ""
  }) {
    if (search && search !== "?")
      pathname += search.charAt(0) === "?" ? search : "?" + search;
    if (hash && hash !== "#")
      pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
    return pathname;
  }
  function parsePath(path) {
    let parsedPath = {};
    if (path) {
      let hashIndex = path.indexOf("#");
      if (hashIndex >= 0) {
        parsedPath.hash = path.substring(hashIndex);
        path = path.substring(0, hashIndex);
      }
      let searchIndex = path.indexOf("?");
      if (searchIndex >= 0) {
        parsedPath.search = path.substring(searchIndex);
        path = path.substring(0, searchIndex);
      }
      if (path) {
        parsedPath.pathname = path;
      }
    }
    return parsedPath;
  }
  var _map;
  _map = /* @__PURE__ */ new WeakMap();
  function matchRoutes(routes, locationArg, basename = "/") {
    return matchRoutesImpl(routes, locationArg, basename, false);
  }
  function matchRoutesImpl(routes, locationArg, basename, allowPartial, precomputedBranches) {
    let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    let pathname = stripBasename(location.pathname || "/", basename);
    if (pathname == null) {
      return null;
    }
    let branches = precomputedBranches ?? flattenAndRankRoutes(routes);
    let matches = null;
    let decoded = decodePath(pathname);
    for (let i = 0; matches == null && i < branches.length; ++i) {
      matches = matchRouteBranch(
        branches[i],
        decoded,
        allowPartial
      );
    }
    return matches;
  }
  function convertRouteMatchToUiMatch(match, loaderData) {
    let { route, pathname, params } = match;
    return {
      id: route.id,
      pathname,
      params,
      data: loaderData[route.id],
      loaderData: loaderData[route.id],
      handle: route.handle
    };
  }
  function flattenAndRankRoutes(routes) {
    let branches = flattenRoutes(routes);
    rankRouteBranches(branches);
    return branches;
  }
  function flattenRoutes(routes, branches = [], parentsMeta = [], parentPath = "", _hasParentOptionalSegments = false) {
    let flattenRoute = (route, index, hasParentOptionalSegments = _hasParentOptionalSegments, relativePath) => {
      let meta = {
        relativePath: relativePath === void 0 ? route.path || "" : relativePath,
        caseSensitive: route.caseSensitive === true,
        childrenIndex: index,
        route
      };
      if (meta.relativePath.startsWith("/")) {
        if (!meta.relativePath.startsWith(parentPath) && hasParentOptionalSegments) {
          return;
        }
        invariant(
          meta.relativePath.startsWith(parentPath),
          `Absolute route path "${meta.relativePath}" nested under path "${parentPath}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
        );
        meta.relativePath = meta.relativePath.slice(parentPath.length);
      }
      let path = joinPaths([parentPath, meta.relativePath]);
      let routesMeta = parentsMeta.concat(meta);
      if (route.children && route.children.length > 0) {
        invariant(
          // Our types know better, but runtime JS may not!
          // @ts-expect-error
          route.index !== true,
          `Index routes must not have child routes. Please remove all child routes from route path "${path}".`
        );
        flattenRoutes(
          route.children,
          branches,
          routesMeta,
          path,
          hasParentOptionalSegments
        );
      }
      if (route.path == null && !route.index) {
        return;
      }
      branches.push({
        path,
        score: computeScore(path, route.index),
        routesMeta: routesMeta.map((meta2, i) => {
          let [matcher, params] = compilePath(
            meta2.relativePath,
            meta2.caseSensitive,
            i === routesMeta.length - 1
          );
          return {
            ...meta2,
            matcher,
            compiledParams: params
          };
        })
      });
    };
    routes.forEach((route, index) => {
      if (route.path === "" || !route.path?.includes("?")) {
        flattenRoute(route, index);
      } else {
        for (let exploded of explodeOptionalSegments(route.path)) {
          flattenRoute(route, index, true, exploded);
        }
      }
    });
    return branches;
  }
  function explodeOptionalSegments(path) {
    let segments = path.split("/");
    if (segments.length === 0) return [];
    let [first, ...rest] = segments;
    let isOptional = first.endsWith("?");
    let required = first.replace(/\?$/, "");
    if (rest.length === 0) {
      return isOptional ? [required, ""] : [required];
    }
    let restExploded = explodeOptionalSegments(rest.join("/"));
    let result = [];
    result.push(
      ...restExploded.map(
        (subpath) => subpath === "" ? required : [required, subpath].join("/")
      )
    );
    if (isOptional) {
      result.push(...restExploded);
    }
    return result.map(
      (exploded) => path.startsWith("/") && exploded === "" ? "/" : exploded
    );
  }
  function rankRouteBranches(branches) {
    branches.sort(
      (a, b) => a.score !== b.score ? b.score - a.score : compareIndexes(
        a.routesMeta.map((meta) => meta.childrenIndex),
        b.routesMeta.map((meta) => meta.childrenIndex)
      )
    );
  }
  var paramRe = /^:[\w-]+$/;
  var dynamicSegmentValue = 3;
  var indexRouteValue = 2;
  var emptySegmentValue = 1;
  var staticSegmentValue = 10;
  var splatPenalty = -2;
  var isSplat = (s) => s === "*";
  function computeScore(path, index) {
    let segments = path.split("/");
    let initialScore = segments.length;
    if (segments.some(isSplat)) {
      initialScore += splatPenalty;
    }
    if (index) {
      initialScore += indexRouteValue;
    }
    return segments.filter((s) => !isSplat(s)).reduce(
      (score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue),
      initialScore
    );
  }
  function compareIndexes(a, b) {
    let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
    return siblings ? (
      // If two routes are siblings, we should try to match the earlier sibling
      // first. This allows people to have fine-grained control over the matching
      // behavior by simply putting routes with identical paths in the order they
      // want them tried.
      a[a.length - 1] - b[b.length - 1]
    ) : (
      // Otherwise, it doesn't really make sense to rank non-siblings by index,
      // so they sort equally.
      0
    );
  }
  function matchRouteBranch(branch, pathname, allowPartial = false) {
    let { routesMeta } = branch;
    let matchedParams = {};
    let matchedPathname = "/";
    let matches = [];
    for (let i = 0; i < routesMeta.length; ++i) {
      let meta = routesMeta[i];
      let end = i === routesMeta.length - 1;
      let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
      let pattern = {
        path: meta.relativePath,
        caseSensitive: meta.caseSensitive,
        end
      };
      let match = (
        // Use precomputed matcher if it exists
        meta.matcher && meta.compiledParams ? matchPathImpl(
          pattern,
          remainingPathname,
          meta.matcher,
          meta.compiledParams
        ) : matchPath(pattern, remainingPathname)
      );
      let route = meta.route;
      if (!match && end && allowPartial && !routesMeta[routesMeta.length - 1].route.index) {
        match = matchPath(
          {
            path: meta.relativePath,
            caseSensitive: meta.caseSensitive,
            end: false
          },
          remainingPathname
        );
      }
      if (!match) {
        return null;
      }
      Object.assign(matchedParams, match.params);
      matches.push({
        // TODO: Can this as be avoided?
        params: matchedParams,
        pathname: joinPaths([matchedPathname, match.pathname]),
        pathnameBase: normalizePathname(
          joinPaths([matchedPathname, match.pathnameBase])
        ),
        route
      });
      if (match.pathnameBase !== "/") {
        matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
      }
    }
    return matches;
  }
  function matchPath(pattern, pathname) {
    if (typeof pattern === "string") {
      pattern = { path: pattern, caseSensitive: false, end: true };
    }
    let [matcher, compiledParams] = compilePath(
      pattern.path,
      pattern.caseSensitive,
      pattern.end
    );
    return matchPathImpl(pattern, pathname, matcher, compiledParams);
  }
  function matchPathImpl(pattern, pathname, matcher, compiledParams) {
    let match = pathname.match(matcher);
    if (!match) return null;
    let matchedPathname = match[0];
    let pathnameBase = removeTrailingSlash(matchedPathname, 1);
    let captureGroups = match.slice(1);
    let params = compiledParams.reduce(
      (memo2, { paramName, isOptional }, index) => {
        if (paramName === "*") {
          let splatValue = captureGroups[index] || "";
          pathnameBase = removeTrailingSlash(
            matchedPathname.slice(0, matchedPathname.length - splatValue.length),
            1
          );
        }
        const value = captureGroups[index];
        if (isOptional && !value) {
          memo2[paramName] = void 0;
        } else {
          memo2[paramName] = (value || "").replace(/%2F/g, "/");
        }
        return memo2;
      },
      {}
    );
    return {
      params,
      pathname: matchedPathname,
      pathnameBase,
      pattern
    };
  }
  function compilePath(path, caseSensitive = false, end = true) {
    warning(
      path === "*" || !path.endsWith("*") || path.endsWith("/*"),
      `Route path "${path}" will be treated as if it were "${path.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${path.replace(/\*$/, "/*")}".`
    );
    let params = [];
    let regexpSource = "^" + path.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
      /\/:([\w-]+)(\?)?/g,
      (match, paramName, isOptional, index, str) => {
        params.push({ paramName, isOptional: isOptional != null });
        if (isOptional) {
          let nextChar = str.charAt(index + match.length);
          if (nextChar && nextChar !== "/") {
            return "/([^\\/]*)";
          }
          return "(?:/([^\\/]*))?";
        }
        return "/([^\\/]+)";
      }
    ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    if (path.endsWith("*")) {
      params.push({ paramName: "*" });
      regexpSource += path === "*" || path === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$";
    } else if (end) {
      regexpSource += "\\/*$";
    } else if (path !== "" && path !== "/") {
      regexpSource += "(?:(?=\\/|$))";
    } else {
    }
    let matcher = new RegExp(regexpSource, caseSensitive ? void 0 : "i");
    return [matcher, params];
  }
  function decodePath(value) {
    try {
      return value.split("/").map((v2) => decodeURIComponent(v2).replace(/\//g, "%2F")).join("/");
    } catch (error) {
      warning(
        false,
        `The URL path "${value}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${error}).`
      );
      return value;
    }
  }
  function stripBasename(pathname, basename) {
    if (basename === "/") return pathname;
    if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
      return null;
    }
    let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
    let nextChar = pathname.charAt(startIndex);
    if (nextChar && nextChar !== "/") {
      return null;
    }
    return pathname.slice(startIndex) || "/";
  }
  function resolvePath(to, fromPathname = "/") {
    let {
      pathname: toPathname,
      search = "",
      hash = ""
    } = typeof to === "string" ? parsePath(to) : to;
    let pathname;
    if (toPathname) {
      toPathname = removeDoubleSlashes(toPathname);
      if (toPathname.startsWith("/") || toPathname.startsWith("\\")) {
        pathname = resolvePathname(toPathname.substring(1), "/");
      } else {
        pathname = resolvePathname(toPathname, fromPathname);
      }
    } else {
      pathname = fromPathname;
    }
    return {
      pathname,
      search: normalizeSearch(search),
      hash: normalizeHash(hash)
    };
  }
  function resolvePathname(relativePath, fromPathname) {
    let segments = removeTrailingSlash(fromPathname).split("/");
    let relativeSegments = relativePath.split("/");
    relativeSegments.forEach((segment) => {
      if (segment === "..") {
        if (segments.length > 1) segments.pop();
      } else if (segment !== ".") {
        segments.push(segment);
      }
    });
    return segments.length > 1 ? segments.join("/") : "/";
  }
  function getInvalidPathError(char, field, dest, path) {
    return `Cannot include a '${char}' character in a manually specified \`to.${field}\` field [${JSON.stringify(
      path
    )}].  Please separate it out to the \`to.${dest}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
  }
  function getPathContributingMatches(matches) {
    return matches.filter(
      (match, index) => index === 0 || match.route.path && match.route.path.length > 0
    );
  }
  function getResolveToMatches(matches) {
    let pathMatches = getPathContributingMatches(matches);
    return pathMatches.map(
      (match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase
    );
  }
  function resolveTo(toArg, routePathnames, locationPathname, isPathRelative = false) {
    let to;
    if (typeof toArg === "string") {
      to = parsePath(toArg);
    } else {
      to = { ...toArg };
      invariant(
        !to.pathname || !to.pathname.includes("?"),
        getInvalidPathError("?", "pathname", "search", to)
      );
      invariant(
        !to.pathname || !to.pathname.includes("#"),
        getInvalidPathError("#", "pathname", "hash", to)
      );
      invariant(
        !to.search || !to.search.includes("#"),
        getInvalidPathError("#", "search", "hash", to)
      );
    }
    let isEmptyPath = toArg === "" || to.pathname === "";
    let toPathname = isEmptyPath ? "/" : to.pathname;
    let from;
    if (toPathname == null) {
      from = locationPathname;
    } else {
      let routePathnameIndex = routePathnames.length - 1;
      if (!isPathRelative && toPathname.startsWith("..")) {
        let toSegments = toPathname.split("/");
        while (toSegments[0] === "..") {
          toSegments.shift();
          routePathnameIndex -= 1;
        }
        to.pathname = toSegments.join("/");
      }
      from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
    }
    let path = resolvePath(to, from);
    let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
    let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
    if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
      path.pathname += "/";
    }
    return path;
  }
  var removeDoubleSlashes = (path) => path.replace(/[\\/]{2,}/g, "/");
  var joinPaths = (paths) => removeDoubleSlashes(paths.join("/"));
  function removeTrailingSlash(path, minLength = 0) {
    let end = path.length;
    while (end > minLength && path.charCodeAt(end - 1) === 47) {
      end--;
    }
    return end === path.length ? path : path.slice(0, end);
  }
  var normalizePathname = (pathname) => removeTrailingSlash(pathname).replace(/^\/*/, "/");
  var normalizeSearch = (search) => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
  var normalizeHash = (hash) => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
  var ErrorResponseImpl = class {
    constructor(status, statusText, data2, internal = false) {
      this.status = status;
      this.statusText = statusText || "";
      this.internal = internal;
      if (data2 instanceof Error) {
        this.data = data2.toString();
        this.error = data2;
      } else {
        this.data = data2;
      }
    }
  };
  function isRouteErrorResponse(error) {
    return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
  }
  function getRoutePattern(matches) {
    let parts = matches.map((m) => m.route.path).filter(Boolean);
    return joinPaths(parts) || "/";
  }
  var isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  function parseToInfo(_to, basename) {
    let to = _to;
    if (typeof to !== "string" || !ABSOLUTE_URL_REGEX.test(to)) {
      return {
        absoluteURL: void 0,
        isExternal: false,
        to
      };
    }
    let absoluteURL = to;
    let isExternal = false;
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = PROTOCOL_RELATIVE_URL_REGEX.test(to) ? new URL(normalizeProtocolRelativeUrl(to, currentUrl.protocol)) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e2) {
        warning(
          false,
          `<Link to="${to}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
        );
      }
    }
    return {
      absoluteURL,
      isExternal,
      to
    };
  }
  var objectProtoNames = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var DEFAULT_NAVIGATION_URL = new URL("http://localhost");
  function getNavigatorCurrentUrl(navigator2) {
    if (navigator2.createURL) {
      return navigator2.createURL("/");
    }
    try {
      return new URL(navigator2.createHref("/"), DEFAULT_NAVIGATION_URL);
    } catch {
      return DEFAULT_NAVIGATION_URL;
    }
  }
  function isSameOrigin(a, b) {
    return a.origin === b.origin && (a.origin !== "null" || a.protocol === b.protocol && a.host === b.host);
  }
  function isExplicitUrl(destination, target) {
    if (destination.startsWith("//")) {
      return true;
    }
    let protocol = target.protocol.toLowerCase();
    if (!destination.toLowerCase().startsWith(protocol)) {
      return false;
    }
    return target.host === "" || destination.slice(protocol.length).startsWith("//");
  }
  function validateNavigationTarget(original, resolved, currentUrl, externalPolicy) {
    let originalUrl = null;
    try {
      originalUrl = original == null ? null : new URL(original, currentUrl);
    } catch {
    }
    let resolvedUrl = new URL(resolved, currentUrl);
    let originalIsExternal = originalUrl != null && !isSameOrigin(originalUrl, currentUrl);
    let resolvedIsExternal = !isSameOrigin(resolvedUrl, currentUrl);
    if (externalPolicy === "reject") {
      if (originalIsExternal || resolvedIsExternal) {
        throw new Error("External navigation is not allowed");
      }
    } else if (resolvedIsExternal) {
      if (originalUrl == null || !isExplicitUrl(original, originalUrl) || !isSameOrigin(originalUrl, resolvedUrl)) {
        throw new Error("External navigation is not allowed");
      }
    }
  }
  var validMutationMethodsArr = [
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
  ];
  var validMutationMethods = new Set(
    validMutationMethodsArr
  );
  var validRequestMethodsArr = [
    "GET",
    ...validMutationMethodsArr
  ];
  var validRequestMethods = new Set(validRequestMethodsArr);
  var _routes;
  var _branches;
  var _hmrRoutes;
  var _hmrBranches;
  _routes = /* @__PURE__ */ new WeakMap();
  _branches = /* @__PURE__ */ new WeakMap();
  _hmrRoutes = /* @__PURE__ */ new WeakMap();
  _hmrBranches = /* @__PURE__ */ new WeakMap();
  var invalidProtocols = [
    "about:",
    "blob:",
    "chrome:",
    "chrome-untrusted:",
    "content:",
    "data:",
    "devtools:",
    "file:",
    "filesystem:",
    // eslint-disable-next-line no-script-url
    "javascript:"
  ];
  function hasInvalidProtocol(location) {
    try {
      return invalidProtocols.includes(new URL(location).protocol);
    } catch {
      return false;
    }
  }
  var DataRouterContext = React.createContext(null);
  DataRouterContext.displayName = "DataRouter";
  var DataRouterStateContext = React.createContext(null);
  DataRouterStateContext.displayName = "DataRouterState";
  var RSCRouterContext = React.createContext(false);
  function useIsRSCRouterContext() {
    return React.useContext(RSCRouterContext);
  }
  var ViewTransitionContext = React.createContext({
    isTransitioning: false
  });
  ViewTransitionContext.displayName = "ViewTransition";
  var FetchersContext = React.createContext(
    /* @__PURE__ */ new Map()
  );
  FetchersContext.displayName = "Fetchers";
  var AwaitContext = React.createContext(null);
  AwaitContext.displayName = "Await";
  var NavigationContext = React.createContext(
    null
  );
  NavigationContext.displayName = "Navigation";
  var LocationContext = React.createContext(
    null
  );
  LocationContext.displayName = "Location";
  var RouteContext = React.createContext({
    outlet: null,
    matches: [],
    isDataRoute: false
  });
  RouteContext.displayName = "Route";
  var RouteErrorContext = React.createContext(null);
  RouteErrorContext.displayName = "RouteError";
  var ENABLE_DEV_WARNINGS = true;
  var ERROR_DIGEST_BASE = "REACT_ROUTER_ERROR";
  var ERROR_DIGEST_REDIRECT = "REDIRECT";
  var ERROR_DIGEST_ROUTE_ERROR_RESPONSE = "ROUTE_ERROR_RESPONSE";
  function decodeRedirectErrorDigest(digest) {
    if (digest.startsWith(`${ERROR_DIGEST_BASE}:${ERROR_DIGEST_REDIRECT}:{`)) {
      try {
        let parsed = JSON.parse(digest.slice(28));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string" && typeof parsed.location === "string" && typeof parsed.reloadDocument === "boolean" && typeof parsed.replace === "boolean") {
          return parsed;
        }
      } catch {
      }
    }
  }
  function decodeRouteErrorResponseDigest(digest) {
    if (digest.startsWith(
      `${ERROR_DIGEST_BASE}:${ERROR_DIGEST_ROUTE_ERROR_RESPONSE}:{`
    )) {
      try {
        let parsed = JSON.parse(digest.slice(40));
        if (typeof parsed === "object" && parsed && typeof parsed.status === "number" && typeof parsed.statusText === "string") {
          return new ErrorResponseImpl(
            parsed.status,
            parsed.statusText,
            parsed.data
          );
        }
      } catch {
      }
    }
  }
  function useHref(to, { relative } = {}) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useHref() may be used only in the context of a <Router> component.`
    );
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { hash, pathname, search } = useResolvedPath(to, { relative });
    let joinedPathname = pathname;
    if (basename !== "/") {
      joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
    }
    return navigator2.createHref({ pathname: joinedPathname, search, hash });
  }
  function useInRouterContext() {
    return React2.useContext(LocationContext) != null;
  }
  function useLocation() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useLocation() may be used only in the context of a <Router> component.`
    );
    return React2.useContext(LocationContext).location;
  }
  var navigateEffectWarning = `You should call navigate() in a React.useEffect(), not when your component is first rendered.`;
  function useIsomorphicLayoutEffect(cb) {
    let isStatic = React2.useContext(NavigationContext).static;
    if (!isStatic) {
      React2.useLayoutEffect(cb);
    }
  }
  function useNavigate() {
    let { isDataRoute } = React2.useContext(RouteContext);
    return isDataRoute ? useNavigateStable() : useNavigateUnstable();
  }
  function useNavigateUnstable() {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useNavigate() may be used only in the context of a <Router> component.`
    );
    let dataRouterContext = React2.useContext(DataRouterContext);
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          navigator2.go(to);
          return;
        }
        let path = resolveTo(
          to,
          JSON.parse(routePathnamesJson),
          locationPathname,
          options.relative === "path"
        );
        if (dataRouterContext == null && basename !== "/") {
          path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
        }
        validateNavigationTarget(
          typeof to === "string" ? to : createPath(to),
          navigator2.createHref(path),
          getNavigatorCurrentUrl(navigator2),
          "reject"
        );
        (!!options.replace ? navigator2.replace : navigator2.push)(
          path,
          options.state,
          options
        );
      },
      [
        basename,
        navigator2,
        routePathnamesJson,
        locationPathname,
        dataRouterContext
      ]
    );
    return navigate;
  }
  var OutletContext = React2.createContext(null);
  function useResolvedPath(to, { relative } = {}) {
    let { matches } = React2.useContext(RouteContext);
    let { pathname: locationPathname } = useLocation();
    let routePathnamesJson = JSON.stringify(getResolveToMatches(matches));
    return React2.useMemo(
      () => resolveTo(
        to,
        JSON.parse(routePathnamesJson),
        locationPathname,
        relative === "path"
      ),
      [to, routePathnamesJson, locationPathname, relative]
    );
  }
  function useRoutesImpl(routes, locationArg, dataRouterOpts) {
    invariant(
      useInRouterContext(),
      // TODO: This error is probably because they somehow have 2 versions of the
      // router loaded. We can help them understand how to avoid that.
      `useRoutes() may be used only in the context of a <Router> component.`
    );
    let { navigator: navigator2 } = React2.useContext(NavigationContext);
    let { matches: parentMatches } = React2.useContext(RouteContext);
    let routeMatch = parentMatches[parentMatches.length - 1];
    let parentParams = routeMatch ? routeMatch.params : {};
    let parentPathname = routeMatch ? routeMatch.pathname : "/";
    let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
    let parentRoute = routeMatch && routeMatch.route;
    if (ENABLE_DEV_WARNINGS) {
      let parentPath = parentRoute && parentRoute.path || "";
      warningOnce(
        parentPathname,
        !parentRoute || parentPath.endsWith("*") || parentPath.endsWith("*?"),
        `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${parentPathname}" (under <Route path="${parentPath}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${parentPath}"> to <Route path="${parentPath === "/" ? "*" : `${parentPath}/*`}">.`
      );
    }
    let locationFromContext = useLocation();
    let location;
    if (locationArg) {
      let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
      invariant(
        parentPathnameBase === "/" || parsedLocationArg.pathname?.startsWith(parentPathnameBase),
        `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${parentPathnameBase}" but pathname "${parsedLocationArg.pathname}" was given in the \`location\` prop.`
      );
      location = parsedLocationArg;
    } else {
      location = locationFromContext;
    }
    let pathname = location.pathname || "/";
    let remainingPathname = pathname;
    if (parentPathnameBase !== "/") {
      let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
      let segments = pathname.replace(/^\//, "").split("/");
      remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
    }
    let matches = dataRouterOpts && dataRouterOpts.state.matches.length ? (
      // If we're in a data router, use the matches we've already identified but ensure
      // we have the latest route instances from the manifest in case elements have changed
      dataRouterOpts.state.matches.map(
        (m) => Object.assign(m, {
          route: dataRouterOpts.manifest[m.route.id] || m.route
        })
      )
    ) : matchRoutes(routes, { pathname: remainingPathname });
    if (ENABLE_DEV_WARNINGS) {
      warning(
        parentRoute || matches != null,
        `No routes matched location "${location.pathname}${location.search}${location.hash}" `
      );
      warning(
        matches == null || matches[matches.length - 1].route.element !== void 0 || matches[matches.length - 1].route.Component !== void 0 || matches[matches.length - 1].route.lazy !== void 0,
        `Matched leaf route at location "${location.pathname}${location.search}${location.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
      );
    }
    let renderedMatches = _renderMatches(
      matches && matches.map(
        (match) => Object.assign({}, match, {
          params: Object.assign({}, parentParams, match.params),
          pathname: joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes.
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathname
          ]),
          pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([
            parentPathnameBase,
            // Re-encode pathnames that were decoded inside matchRoutes
            // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
            // `new URL()` internally and we need to prevent it from treating
            // them as separators
            navigator2.encodeLocation ? navigator2.encodeLocation(
              match.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
            ).pathname : match.pathnameBase
          ])
        })
      ),
      parentMatches,
      dataRouterOpts
    );
    if (locationArg && renderedMatches) {
      return /* @__PURE__ */ React2.createElement(
        LocationContext.Provider,
        {
          value: {
            location: {
              pathname: "/",
              search: "",
              hash: "",
              state: null,
              key: "default",
              mask: void 0,
              ...location
            },
            navigationType: "POP"
            /* Pop */
          }
        },
        renderedMatches
      );
    }
    return renderedMatches;
  }
  function DefaultErrorComponent() {
    let error = useRouteError();
    let message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : JSON.stringify(error);
    let stack = error instanceof Error ? error.stack : null;
    let lightgrey = "rgba(200,200,200, 0.5)";
    let preStyles = { padding: "0.5rem", backgroundColor: lightgrey };
    let codeStyles = { padding: "2px 4px", backgroundColor: lightgrey };
    let devInfo = null;
    if (ENABLE_DEV_WARNINGS) {
      console.error(
        "Error handled by React Router default ErrorBoundary:",
        error
      );
      devInfo = /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("p", null, "\u{1F4BF} Hey developer \u{1F44B}"), /* @__PURE__ */ React2.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ React2.createElement("code", { style: codeStyles }, "errorElement"), " prop on your route."));
    }
    return /* @__PURE__ */ React2.createElement(React2.Fragment, null, /* @__PURE__ */ React2.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ React2.createElement("h3", { style: { fontStyle: "italic" } }, message), stack ? /* @__PURE__ */ React2.createElement("pre", { style: preStyles }, stack) : null, devInfo);
  }
  var defaultErrorElement = /* @__PURE__ */ React2.createElement(DefaultErrorComponent, null);
  var RenderErrorBoundary = class extends React2.Component {
    constructor(props) {
      super(props);
      this.state = {
        location: props.location,
        revalidation: props.revalidation,
        error: props.error
      };
    }
    static getDerivedStateFromError(error) {
      return { error };
    }
    static getDerivedStateFromProps(props, state) {
      if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
        return {
          error: props.error,
          location: props.location,
          revalidation: props.revalidation
        };
      }
      return {
        error: props.error !== void 0 ? props.error : state.error,
        location: state.location,
        revalidation: props.revalidation || state.revalidation
      };
    }
    componentDidCatch(error, errorInfo) {
      if (this.props.onError) {
        this.props.onError(error, errorInfo);
      } else {
        console.error(
          "React Router caught the following error during render",
          error
        );
      }
    }
    render() {
      let error = this.state.error;
      if (this.context && typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
        const decoded = decodeRouteErrorResponseDigest(error.digest);
        if (decoded) error = decoded;
      }
      let result = error !== void 0 ? /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: this.props.routeContext }, /* @__PURE__ */ React2.createElement(
        RouteErrorContext.Provider,
        {
          value: error,
          children: this.props.component
        }
      )) : this.props.children;
      if (this.context) {
        return /* @__PURE__ */ React2.createElement(RSCErrorHandler, { error }, result);
      }
      return result;
    }
  };
  RenderErrorBoundary.contextType = RSCRouterContext;
  var errorRedirectHandledMap = /* @__PURE__ */ new WeakMap();
  function RSCErrorHandler({
    children,
    error
  }) {
    let { basename, navigator: navigator2 } = React2.useContext(NavigationContext);
    if (typeof error === "object" && error && "digest" in error && typeof error.digest === "string") {
      let redirect2 = decodeRedirectErrorDigest(error.digest);
      if (redirect2) {
        let existingRedirect = errorRedirectHandledMap.get(error);
        if (existingRedirect) throw existingRedirect;
        let parsed = parseToInfo(redirect2.location, basename);
        let target = parsed.absoluteURL || parsed.to;
        validateNavigationTarget(
          redirect2.location,
          target,
          getNavigatorCurrentUrl(navigator2),
          "allow-explicit"
        );
        if (hasInvalidProtocol(target)) {
          throw new Error("Invalid redirect location");
        }
        if (isBrowser && !errorRedirectHandledMap.get(error)) {
          if (parsed.isExternal || redirect2.reloadDocument) {
            window.location.href = target;
          } else {
            const redirectPromise = Promise.resolve().then(
              () => window.__reactRouterDataRouter.navigate(parsed.to, {
                replace: redirect2.replace
              })
            );
            errorRedirectHandledMap.set(error, redirectPromise);
            throw redirectPromise;
          }
        }
        return /* @__PURE__ */ React2.createElement("meta", { httpEquiv: "refresh", content: `0;url=${target}` });
      }
    }
    return children;
  }
  function RenderedRoute({ routeContext, match, children }) {
    let dataRouterContext = React2.useContext(DataRouterContext);
    if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
      dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
    }
    return /* @__PURE__ */ React2.createElement(RouteContext.Provider, { value: routeContext }, children);
  }
  function _renderMatches(matches, parentMatches = [], dataRouterOpts) {
    let dataRouterState = dataRouterOpts?.state;
    if (matches == null) {
      if (!dataRouterState) {
        return null;
      }
      if (dataRouterState.errors) {
        matches = dataRouterState.matches;
      } else if (parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
        matches = dataRouterState.matches;
      } else {
        return null;
      }
    }
    let renderedMatches = matches;
    let errors = dataRouterState?.errors;
    if (errors != null) {
      let errorIndex = renderedMatches.findIndex(
        (m) => m.route.id && errors?.[m.route.id] !== void 0
      );
      invariant(
        errorIndex >= 0,
        `Could not find a matching route for errors on route IDs: ${Object.keys(
          errors
        ).join(",")}`
      );
      renderedMatches = renderedMatches.slice(
        0,
        Math.min(renderedMatches.length, errorIndex + 1)
      );
    }
    let renderFallback = false;
    let fallbackIndex = -1;
    if (dataRouterOpts && dataRouterState) {
      renderFallback = dataRouterState.renderFallback;
      for (let i = 0; i < renderedMatches.length; i++) {
        let match = renderedMatches[i];
        if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
          fallbackIndex = i;
        }
        if (match.route.id) {
          let { loaderData, errors: errors2 } = dataRouterState;
          let needsToRunLoader = match.route.loader && !loaderData.hasOwnProperty(match.route.id) && (!errors2 || errors2[match.route.id] === void 0);
          if (match.route.lazy || needsToRunLoader) {
            if (dataRouterOpts.isStatic) {
              renderFallback = true;
            }
            if (fallbackIndex >= 0) {
              renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
            } else {
              renderedMatches = [renderedMatches[0]];
            }
            break;
          }
        }
      }
    }
    let onErrorHandler = dataRouterOpts?.onError;
    let onError = dataRouterState && onErrorHandler ? (error, errorInfo) => {
      onErrorHandler(error, {
        location: dataRouterState.location,
        params: dataRouterState.matches?.[0]?.params ?? {},
        pattern: getRoutePattern(dataRouterState.matches),
        errorInfo
      });
    } : void 0;
    return renderedMatches.reduceRight(
      (outlet, match, index) => {
        let error;
        let shouldRenderHydrateFallback = false;
        let errorElement = null;
        let hydrateFallbackElement = null;
        if (dataRouterState) {
          error = errors && match.route.id ? errors[match.route.id] : void 0;
          errorElement = match.route.errorElement || defaultErrorElement;
          if (renderFallback) {
            if (fallbackIndex < 0 && index === 0) {
              warningOnce(
                "route-fallback",
                false,
                "No `HydrateFallback` element provided to render during initial hydration"
              );
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = null;
            } else if (fallbackIndex === index) {
              shouldRenderHydrateFallback = true;
              hydrateFallbackElement = match.route.hydrateFallbackElement || null;
            }
          }
        }
        let matches2 = parentMatches.concat(renderedMatches.slice(0, index + 1));
        let getChildren = () => {
          let children;
          if (error) {
            children = errorElement;
          } else if (shouldRenderHydrateFallback) {
            children = hydrateFallbackElement;
          } else if (match.route.Component) {
            children = /* @__PURE__ */ React2.createElement(match.route.Component, null);
          } else if (match.route.element) {
            children = match.route.element;
          } else {
            children = outlet;
          }
          return /* @__PURE__ */ React2.createElement(
            RenderedRoute,
            {
              match,
              routeContext: {
                outlet,
                matches: matches2,
                isDataRoute: dataRouterState != null
              },
              children
            }
          );
        };
        return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /* @__PURE__ */ React2.createElement(
          RenderErrorBoundary,
          {
            location: dataRouterState.location,
            revalidation: dataRouterState.revalidation,
            component: errorElement,
            error,
            children: getChildren(),
            routeContext: { outlet: null, matches: matches2, isDataRoute: true },
            onError
          }
        ) : getChildren();
      },
      null
    );
  }
  function getDataRouterConsoleError(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext(hookName) {
    let ctx = React2.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError(hookName));
    return ctx;
  }
  function useDataRouterState(hookName) {
    let state = React2.useContext(DataRouterStateContext);
    invariant(state, getDataRouterConsoleError(hookName));
    return state;
  }
  function useRouteContext(hookName) {
    let route = React2.useContext(RouteContext);
    invariant(route, getDataRouterConsoleError(hookName));
    return route;
  }
  function useCurrentRouteId(hookName) {
    let route = useRouteContext(hookName);
    let thisRoute = route.matches[route.matches.length - 1];
    invariant(
      thisRoute.route.id,
      `${hookName} can only be used on routes that contain a unique "id"`
    );
    return thisRoute.route.id;
  }
  function useRouteId() {
    return useCurrentRouteId(
      "useRouteId"
      /* UseRouteId */
    );
  }
  function useNavigation() {
    let state = useDataRouterState(
      "useNavigation"
      /* UseNavigation */
    );
    return React2.useMemo(() => {
      let { matches, historyAction, ...rest } = state.navigation;
      return rest;
    }, [state.navigation]);
  }
  function useMatches() {
    let { matches, loaderData } = useDataRouterState(
      "useMatches"
      /* UseMatches */
    );
    return React2.useMemo(
      () => matches.map((m) => convertRouteMatchToUiMatch(m, loaderData)),
      [matches, loaderData]
    );
  }
  function useRouteError() {
    let error = React2.useContext(RouteErrorContext);
    let state = useDataRouterState(
      "useRouteError"
      /* UseRouteError */
    );
    let routeId = useCurrentRouteId(
      "useRouteError"
      /* UseRouteError */
    );
    if (error !== void 0) {
      return error;
    }
    return state.errors?.[routeId];
  }
  function useNavigateStable() {
    let { router } = useDataRouterContext(
      "useNavigate"
      /* UseNavigateStable */
    );
    let id = useCurrentRouteId(
      "useNavigate"
      /* UseNavigateStable */
    );
    let activeRef = React2.useRef(false);
    useIsomorphicLayoutEffect(() => {
      activeRef.current = true;
    });
    let navigate = React2.useCallback(
      async (to, options = {}) => {
        warning(activeRef.current, navigateEffectWarning);
        if (!activeRef.current) return;
        if (typeof to === "number") {
          await router.navigate(to);
        } else {
          await router.navigate(to, { fromRouteId: id, ...options });
        }
      },
      [router, id]
    );
    return navigate;
  }
  var alreadyWarned = {};
  function warningOnce(key, cond, message) {
    if (!cond && !alreadyWarned[key]) {
      alreadyWarned[key] = true;
      warning(false, message);
    }
  }
  var USE_OPTIMISTIC = "useOptimistic";
  var useOptimisticImpl = React3[USE_OPTIMISTIC];
  var MemoizedDataRoutes = React3.memo(DataRoutes2);
  function DataRoutes2({
    routes,
    manifest,
    future,
    state,
    isStatic,
    onError
  }) {
    return useRoutesImpl(routes, void 0, {
      manifest,
      state,
      isStatic,
      onError,
      future
    });
  }
  function MemoryRouter({
    basename,
    children,
    initialEntries,
    initialIndex,
    useTransitions
  }) {
    let historyRef = React3.useRef();
    if (historyRef.current == null) {
      historyRef.current = createMemoryHistory({
        initialEntries,
        initialIndex,
        v5Compat: true
      });
    }
    let history = historyRef.current;
    let [state, setStateImpl] = React3.useState({
      action: history.action,
      location: history.location
    });
    let setState = React3.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React3.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React3.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React3.createElement(
      Router,
      {
        basename,
        children,
        location: state.location,
        navigationType: state.action,
        navigator: history,
        useTransitions
      }
    );
  }
  function Router({
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = "POP",
    navigator: navigator2,
    static: staticProp = false,
    useTransitions
  }) {
    invariant(
      !useInRouterContext(),
      `You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`
    );
    let basename = basenameProp.replace(/^\/*/, "/");
    let navigationContext = React3.useMemo(
      () => ({
        basename,
        navigator: navigator2,
        static: staticProp,
        useTransitions,
        future: {}
      }),
      [basename, navigator2, staticProp, useTransitions]
    );
    if (typeof locationProp === "string") {
      locationProp = parsePath(locationProp);
    }
    let {
      pathname = "/",
      search = "",
      hash = "",
      state = null,
      key = "default",
      mask
    } = locationProp;
    let locationContext = React3.useMemo(() => {
      let trailingPathname = stripBasename(pathname, basename);
      if (trailingPathname == null) {
        return null;
      }
      return {
        location: {
          pathname: trailingPathname,
          search,
          hash,
          state,
          key,
          mask
        },
        navigationType
      };
    }, [basename, pathname, search, hash, state, key, navigationType, mask]);
    warning(
      locationContext != null,
      `<Router basename="${basename}"> is not able to match the URL "${pathname}${search}${hash}" because it does not start with the basename, so the <Router> won't render anything.`
    );
    if (locationContext == null) {
      return null;
    }
    return /* @__PURE__ */ React3.createElement(NavigationContext.Provider, { value: navigationContext }, /* @__PURE__ */ React3.createElement(LocationContext.Provider, { children, value: locationContext }));
  }
  var defaultMethod = "get";
  var defaultEncType = "application/x-www-form-urlencoded";
  function isHtmlElement(object) {
    return typeof HTMLElement !== "undefined" && object instanceof HTMLElement;
  }
  function isButtonElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "button";
  }
  function isFormElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "form";
  }
  function isInputElement(object) {
    return isHtmlElement(object) && object.tagName.toLowerCase() === "input";
  }
  function isModifiedEvent(event) {
    return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
  }
  function shouldProcessLinkClick(event, target) {
    return event.button === 0 && // Ignore everything but left clicks
    (!target || target === "_self") && // Let browser handle "target=_blank" etc.
    !isModifiedEvent(event);
  }
  var _formDataSupportsSubmitter = null;
  function isFormDataSubmitterSupported() {
    if (_formDataSupportsSubmitter === null) {
      try {
        new FormData(
          document.createElement("form"),
          // @ts-expect-error if FormData supports the submitter parameter, this will throw
          0
        );
        _formDataSupportsSubmitter = false;
      } catch (e2) {
        _formDataSupportsSubmitter = true;
      }
    }
    return _formDataSupportsSubmitter;
  }
  var supportedFormEncTypes = /* @__PURE__ */ new Set([
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain"
  ]);
  function getFormEncType(encType) {
    if (encType != null && !supportedFormEncTypes.has(encType)) {
      warning(
        false,
        `"${encType}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${defaultEncType}"`
      );
      return null;
    }
    return encType;
  }
  function getFormSubmissionInfo(target, basename) {
    let method;
    let action;
    let encType;
    let formData;
    let body;
    if (isFormElement(target)) {
      let attr = target.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(target);
    } else if (isButtonElement(target) || isInputElement(target) && (target.type === "submit" || target.type === "image")) {
      let form = target.form;
      if (form == null) {
        throw new Error(
          `Cannot submit a <button> or <input type="submit"> without a <form>`
        );
      }
      let attr = target.getAttribute("formaction") || form.getAttribute("action");
      action = attr ? stripBasename(attr, basename) : null;
      method = target.getAttribute("formmethod") || form.getAttribute("method") || defaultMethod;
      encType = getFormEncType(target.getAttribute("formenctype")) || getFormEncType(form.getAttribute("enctype")) || defaultEncType;
      formData = new FormData(form, target);
      if (!isFormDataSubmitterSupported()) {
        let { name, type, value } = target;
        if (type === "image") {
          let prefix = name ? `${name}.` : "";
          formData.append(`${prefix}x`, "0");
          formData.append(`${prefix}y`, "0");
        } else if (name) {
          formData.append(name, value);
        }
      }
    } else if (isHtmlElement(target)) {
      throw new Error(
        `Cannot submit element that is not <form>, <button>, or <input type="submit|image">`
      );
    } else {
      method = defaultMethod;
      action = null;
      encType = defaultEncType;
      body = target;
    }
    if (formData && encType === "text/plain") {
      body = formData;
      formData = void 0;
    }
    return { action, method: method.toLowerCase(), encType, formData, body };
  }
  var objectProtoNames2 = Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
  var ESCAPE_LOOKUP = {
    "&": "\\u0026",
    ">": "\\u003e",
    "<": "\\u003c",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
  };
  var ESCAPE_REGEX = /[&><\u2028\u2029]/g;
  function escapeHtml(html) {
    return html.replace(ESCAPE_REGEX, (match) => ESCAPE_LOOKUP[match]);
  }
  function invariant2(value, message) {
    if (value === false || value === null || typeof value === "undefined") {
      throw new Error(message);
    }
  }
  function singleFetchUrl(reqUrl, basename, trailingSlashAware, extension) {
    let url = typeof reqUrl === "string" ? new URL(
      reqUrl,
      // This can be called during the SSR flow via PrefetchPageLinksImpl so
      // don't assume window is available
      typeof window === "undefined" ? "server://singlefetch/" : window.location.origin
    ) : reqUrl;
    if (trailingSlashAware) {
      if (url.pathname.endsWith("/")) {
        url.pathname = `${url.pathname}_.${extension}`;
      } else {
        url.pathname = `${url.pathname}.${extension}`;
      }
    } else {
      if (url.pathname === "/") {
        url.pathname = `_root.${extension}`;
      } else if (basename && stripBasename(url.pathname, basename) === "/") {
        url.pathname = `${removeTrailingSlash(basename)}/_root.${extension}`;
      } else {
        url.pathname = `${removeTrailingSlash(url.pathname)}.${extension}`;
      }
    }
    return url;
  }
  async function loadRouteModule(route, routeModulesCache) {
    if (route.id in routeModulesCache) {
      return routeModulesCache[route.id];
    }
    try {
      let routeModule = await import(
        /* @vite-ignore */
        /* webpackIgnore: true */
        route.module
      );
      routeModulesCache[route.id] = routeModule;
      return routeModule;
    } catch (error) {
      console.error(
        `Error loading route module \`${route.module}\`, reloading page...`
      );
      console.error(error);
      if (window.__reactRouterContext && window.__reactRouterContext.isSpaMode && // @ts-expect-error
      import_meta.hot) {
        throw error;
      }
      window.location.reload();
      return new Promise(() => {
      });
    }
  }
  function isPageLinkDescriptor(object) {
    return object != null && typeof object.page === "string";
  }
  function isHtmlLinkDescriptor(object) {
    if (object == null) {
      return false;
    }
    if (object.href == null) {
      return object.rel === "preload" && typeof object.imageSrcSet === "string" && typeof object.imageSizes === "string";
    }
    return typeof object.rel === "string" && typeof object.href === "string";
  }
  async function getKeyedPrefetchLinks(matches, manifest, routeModules) {
    let links = await Promise.all(
      matches.map(async (match) => {
        let route = manifest.routes[match.route.id];
        if (route) {
          let mod = await loadRouteModule(route, routeModules);
          return mod.links ? mod.links() : [];
        }
        return [];
      })
    );
    return dedupeLinkDescriptors(
      links.flat(1).filter(isHtmlLinkDescriptor).filter((link) => link.rel === "stylesheet" || link.rel === "preload").map(
        (link) => link.rel === "stylesheet" ? { ...link, rel: "prefetch", as: "style" } : { ...link, rel: "prefetch" }
      )
    );
  }
  function getNewMatchesForLinks(page, nextMatches, currentMatches, manifest, location, mode) {
    let isNew = (match, index) => {
      if (!currentMatches[index]) return true;
      return match.route.id !== currentMatches[index].route.id;
    };
    let matchPathChanged = (match, index) => {
      return (
        // param change, /users/123 -> /users/456
        currentMatches[index].pathname !== match.pathname || // splat param changed, which is not present in match.path
        // e.g. /files/images/avatar.jpg -> files/finances.xls
        currentMatches[index].route.path?.endsWith("*") && currentMatches[index].params["*"] !== match.params["*"]
      );
    };
    if (mode === "assets") {
      return nextMatches.filter(
        (match, index) => isNew(match, index) || matchPathChanged(match, index)
      );
    }
    if (mode === "data") {
      return nextMatches.filter((match, index) => {
        let manifestRoute = manifest.routes[match.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return false;
        }
        if (isNew(match, index) || matchPathChanged(match, index)) {
          return true;
        }
        if (match.route.shouldRevalidate) {
          let routeChoice = match.route.shouldRevalidate({
            currentUrl: new URL(
              location.pathname + location.search + location.hash,
              window.origin
            ),
            currentParams: currentMatches[0]?.params || {},
            nextUrl: new URL(page, window.origin),
            nextParams: match.params,
            defaultShouldRevalidate: true
          });
          if (typeof routeChoice === "boolean") {
            return routeChoice;
          }
        }
        return true;
      });
    }
    return [];
  }
  function getModuleLinkHrefs(matches, manifest, { includeHydrateFallback } = {}) {
    return dedupeHrefs(
      matches.map((match) => {
        let route = manifest.routes[match.route.id];
        if (!route) return [];
        let hrefs = [route.module];
        if (route.clientActionModule) {
          hrefs = hrefs.concat(route.clientActionModule);
        }
        if (route.clientLoaderModule) {
          hrefs = hrefs.concat(route.clientLoaderModule);
        }
        if (includeHydrateFallback && route.hydrateFallbackModule) {
          hrefs = hrefs.concat(route.hydrateFallbackModule);
        }
        if (route.imports) {
          hrefs = hrefs.concat(route.imports);
        }
        return hrefs;
      }).flat(1)
    );
  }
  function dedupeHrefs(hrefs) {
    return [...new Set(hrefs)];
  }
  function sortKeys(obj) {
    let sorted = {};
    let keys = Object.keys(obj).sort();
    for (let key of keys) {
      sorted[key] = obj[key];
    }
    return sorted;
  }
  function dedupeLinkDescriptors(descriptors, preloads) {
    let set = /* @__PURE__ */ new Set();
    let preloadsSet = new Set(preloads);
    return descriptors.reduce((deduped, descriptor) => {
      let alreadyModulePreload = preloads && !isPageLinkDescriptor(descriptor) && descriptor.as === "script" && descriptor.href && preloadsSet.has(descriptor.href);
      if (alreadyModulePreload) {
        return deduped;
      }
      let key = JSON.stringify(sortKeys(descriptor));
      if (!set.has(key)) {
        set.add(key);
        deduped.push({ key, link: descriptor });
      }
      return deduped;
    }, []);
  }
  function useDataRouterContext2() {
    let context = React8.useContext(DataRouterContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterContext.Provider> element"
    );
    return context;
  }
  function useDataRouterStateContext() {
    let context = React8.useContext(DataRouterStateContext);
    invariant2(
      context,
      "You must render this element inside a <DataRouterStateContext.Provider> element"
    );
    return context;
  }
  var FrameworkContext = React8.createContext(void 0);
  FrameworkContext.displayName = "FrameworkContext";
  function useFrameworkContext() {
    let context = React8.useContext(FrameworkContext);
    invariant2(
      context,
      "You must render this element inside a <HydratedRouter> element"
    );
    return context;
  }
  function usePrefetchBehavior(prefetch, theirElementProps) {
    let frameworkContext = React8.useContext(FrameworkContext);
    let [maybePrefetch, setMaybePrefetch] = React8.useState(false);
    let [shouldPrefetch, setShouldPrefetch] = React8.useState(false);
    let { onFocus, onBlur, onMouseEnter, onMouseLeave, onTouchStart } = theirElementProps;
    let ref = React8.useRef(null);
    React8.useEffect(() => {
      if (prefetch === "render") {
        setShouldPrefetch(true);
      }
      if (prefetch === "viewport") {
        let callback = (entries) => {
          entries.forEach((entry) => {
            setShouldPrefetch(entry.isIntersecting);
          });
        };
        let observer = new IntersectionObserver(callback, { threshold: 0.5 });
        if (ref.current) observer.observe(ref.current);
        return () => {
          observer.disconnect();
        };
      }
    }, [prefetch]);
    React8.useEffect(() => {
      if (maybePrefetch) {
        let id = setTimeout(() => {
          setShouldPrefetch(true);
        }, 100);
        return () => {
          clearTimeout(id);
        };
      }
    }, [maybePrefetch]);
    let setIntent = () => {
      setMaybePrefetch(true);
    };
    let cancelIntent = () => {
      setMaybePrefetch(false);
      setShouldPrefetch(false);
    };
    if (!frameworkContext) {
      return [false, ref, {}];
    }
    if (prefetch !== "intent") {
      return [shouldPrefetch, ref, {}];
    }
    return [
      shouldPrefetch,
      ref,
      {
        onFocus: composeEventHandlers(onFocus, setIntent),
        onBlur: composeEventHandlers(onBlur, cancelIntent),
        onMouseEnter: composeEventHandlers(onMouseEnter, setIntent),
        onMouseLeave: composeEventHandlers(onMouseLeave, cancelIntent),
        onTouchStart: composeEventHandlers(onTouchStart, setIntent)
      }
    ];
  }
  function composeEventHandlers(theirHandler, ourHandler) {
    return (event) => {
      theirHandler && theirHandler(event);
      if (!event.defaultPrevented) {
        ourHandler(event);
      }
    };
  }
  function PrefetchPageLinks({ page, ...linkProps }) {
    let rsc = useIsRSCRouterContext();
    let { nonce: contextNonce } = useFrameworkContext();
    let { router } = useDataRouterContext2();
    let matches = React8.useMemo(
      () => matchRoutes(router.routes, page, router.basename),
      [router.routes, page, router.basename]
    );
    if (!matches) {
      return null;
    }
    if (linkProps.nonce == null && contextNonce) {
      linkProps = { ...linkProps, nonce: contextNonce };
    }
    if (rsc) {
      return /* @__PURE__ */ React8.createElement(RSCPrefetchPageLinksImpl, { page, matches, ...linkProps });
    }
    return /* @__PURE__ */ React8.createElement(PrefetchPageLinksImpl, { page, matches, ...linkProps });
  }
  function useKeyedPrefetchLinks(matches) {
    let { manifest, routeModules } = useFrameworkContext();
    let [keyedPrefetchLinks, setKeyedPrefetchLinks] = React8.useState([]);
    React8.useEffect(() => {
      let interrupted = false;
      void getKeyedPrefetchLinks(matches, manifest, routeModules).then(
        (links) => {
          if (!interrupted) {
            setKeyedPrefetchLinks(links);
          }
        }
      );
      return () => {
        interrupted = true;
      };
    }, [matches, manifest, routeModules]);
    return keyedPrefetchLinks;
  }
  function RSCPrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location = useLocation();
    let { future } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let dataHrefs = React8.useMemo(() => {
      if (page === location.pathname + location.search + location.hash) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "rsc"
      );
      let hasSomeRoutesWithShouldRevalidate = false;
      let targetRoutes = [];
      for (let match of nextMatches) {
        if (typeof match.route.shouldRevalidate === "function") {
          hasSomeRoutesWithShouldRevalidate = true;
        } else {
          targetRoutes.push(match.route.id);
        }
      }
      if (hasSomeRoutesWithShouldRevalidate && targetRoutes.length > 0) {
        url.searchParams.set("_routes", targetRoutes.join(","));
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      page,
      location,
      nextMatches
    ]);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })));
  }
  function PrefetchPageLinksImpl({
    page,
    matches: nextMatches,
    ...linkProps
  }) {
    let location = useLocation();
    let { future, manifest, routeModules } = useFrameworkContext();
    let { basename } = useDataRouterContext2();
    let { loaderData, matches } = useDataRouterStateContext();
    let newMatchesForData = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location,
        "data"
      ),
      [page, nextMatches, matches, manifest, location]
    );
    let newMatchesForAssets = React8.useMemo(
      () => getNewMatchesForLinks(
        page,
        nextMatches,
        matches,
        manifest,
        location,
        "assets"
      ),
      [page, nextMatches, matches, manifest, location]
    );
    let dataHrefs = React8.useMemo(() => {
      if (page === location.pathname + location.search + location.hash) {
        return [];
      }
      let routesParams = /* @__PURE__ */ new Set();
      let foundOptOutRoute = false;
      nextMatches.forEach((m) => {
        let manifestRoute = manifest.routes[m.route.id];
        if (!manifestRoute || !manifestRoute.hasLoader) {
          return;
        }
        if (!newMatchesForData.some((m2) => m2.route.id === m.route.id) && m.route.id in loaderData && routeModules[m.route.id]?.shouldRevalidate) {
          foundOptOutRoute = true;
        } else if (manifestRoute.hasClientLoader) {
          foundOptOutRoute = true;
        } else {
          routesParams.add(m.route.id);
        }
      });
      if (routesParams.size === 0) {
        return [];
      }
      let url = singleFetchUrl(
        page,
        basename,
        future.v8_trailingSlashAwareDataRequests,
        "data"
      );
      if (foundOptOutRoute && routesParams.size > 0) {
        url.searchParams.set(
          "_routes",
          nextMatches.filter((m) => routesParams.has(m.route.id)).map((m) => m.route.id).join(",")
        );
      }
      return [url.pathname + url.search];
    }, [
      basename,
      future.v8_trailingSlashAwareDataRequests,
      loaderData,
      location,
      manifest,
      newMatchesForData,
      nextMatches,
      page,
      routeModules
    ]);
    let moduleHrefs = React8.useMemo(
      () => getModuleLinkHrefs(newMatchesForAssets, manifest),
      [newMatchesForAssets, manifest]
    );
    let keyedPrefetchLinks = useKeyedPrefetchLinks(newMatchesForAssets);
    return /* @__PURE__ */ React8.createElement(React8.Fragment, null, dataHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "prefetch", as: "fetch", href, ...linkProps })), moduleHrefs.map((href) => /* @__PURE__ */ React8.createElement("link", { key: href, rel: "modulepreload", href, ...linkProps })), keyedPrefetchLinks.map(({ key, link }) => (
      // these don't spread `linkProps` because they are full link descriptors
      // already with their own props
      /* @__PURE__ */ React8.createElement(
        "link",
        {
          key,
          nonce: linkProps.nonce,
          ...link,
          crossOrigin: link.crossOrigin ?? linkProps.crossOrigin
        }
      )
    )));
  }
  function mergeRefs(...refs) {
    return (value) => {
      refs.forEach((ref) => {
        if (typeof ref === "function") {
          ref(value);
        } else if (ref != null) {
          ref.current = value;
        }
      });
    };
  }
  var isBrowser2 = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
  try {
    if (isBrowser2) {
      window.__reactRouterVersion = // @ts-expect-error
      "7.18.3";
    }
  } catch (e2) {
  }
  function HistoryRouter({
    basename,
    children,
    history,
    useTransitions
  }) {
    let [state, setStateImpl] = React10.useState({
      action: history.action,
      location: history.location
    });
    let setState = React10.useCallback(
      (newState) => {
        if (useTransitions === false) {
          setStateImpl(newState);
        } else {
          React10.startTransition(() => setStateImpl(newState));
        }
      },
      [useTransitions]
    );
    React10.useLayoutEffect(() => history.listen(setState), [history, setState]);
    return /* @__PURE__ */ React10.createElement(
      Router,
      {
        basename,
        children,
        location: state.location,
        navigationType: state.action,
        navigator: history,
        useTransitions
      }
    );
  }
  HistoryRouter.displayName = "unstable_HistoryRouter";
  var Link = React10.forwardRef(
    function LinkWithRef({
      onClick,
      discover = "render",
      prefetch = "none",
      relative,
      reloadDocument,
      replace: replace2,
      mask,
      state,
      target,
      to,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...rest
    }, forwardedRef) {
      let { basename, navigator: navigator2, useTransitions } = React10.useContext(NavigationContext);
      let isAbsolute = typeof to === "string" && ABSOLUTE_URL_REGEX.test(to);
      let parsed = parseToInfo(to, basename);
      to = parsed.to;
      let href = useHref(to, { relative });
      let location = useLocation();
      let maskedHref = null;
      if (mask) {
        let resolved = resolveTo(
          mask,
          [],
          location.mask ? location.mask.pathname : "/",
          true
        );
        if (basename !== "/") {
          resolved.pathname = resolved.pathname === "/" ? basename : joinPaths([basename, resolved.pathname]);
        }
        maskedHref = navigator2.createHref(resolved);
      }
      let [shouldPrefetch, prefetchRef, prefetchHandlers] = usePrefetchBehavior(
        prefetch,
        rest
      );
      let internalOnClick = useLinkClickHandler(to, {
        replace: replace2,
        mask,
        state,
        target,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      });
      function handleClick(event) {
        if (onClick) onClick(event);
        if (!event.defaultPrevented) {
          internalOnClick(event);
        }
      }
      let isSpaLink = !(parsed.isExternal || reloadDocument);
      let link = (
        // eslint-disable-next-line jsx-a11y/anchor-has-content
        /* @__PURE__ */ React10.createElement(
          "a",
          {
            ...rest,
            ...prefetchHandlers,
            href: (isSpaLink ? maskedHref : void 0) || parsed.absoluteURL || href,
            onClick: isSpaLink ? handleClick : onClick,
            ref: mergeRefs(forwardedRef, prefetchRef),
            target,
            "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
          }
        )
      );
      return shouldPrefetch && !isAbsolute ? /* @__PURE__ */ React10.createElement(React10.Fragment, null, link, /* @__PURE__ */ React10.createElement(PrefetchPageLinks, { page: href })) : link;
    }
  );
  Link.displayName = "Link";
  var NavLink = React10.forwardRef(
    function NavLinkWithRef({
      "aria-current": ariaCurrentProp = "page",
      caseSensitive = false,
      className: classNameProp = "",
      end = false,
      style: styleProp,
      to,
      viewTransition,
      children,
      ...rest
    }, ref) {
      let path = useResolvedPath(to, { relative: rest.relative });
      let location = useLocation();
      let routerState = React10.useContext(DataRouterStateContext);
      let { navigator: navigator2, basename } = React10.useContext(NavigationContext);
      let isTransitioning = routerState != null && // Conditional usage is OK here because the usage of a data router is static
      // eslint-disable-next-line react-hooks/rules-of-hooks
      useViewTransitionState(path) && viewTransition === true;
      let toPathname = navigator2.encodeLocation ? navigator2.encodeLocation(path).pathname : path.pathname;
      let locationPathname = location.pathname;
      let nextLocationPathname = routerState && routerState.navigation && routerState.navigation.location ? routerState.navigation.location.pathname : null;
      if (!caseSensitive) {
        locationPathname = locationPathname.toLowerCase();
        nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
        toPathname = toPathname.toLowerCase();
      }
      if (nextLocationPathname && basename) {
        nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
      }
      const endSlashPosition = toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
      let isActive = locationPathname === toPathname || !end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/";
      let isPending = nextLocationPathname != null && (nextLocationPathname === toPathname || !end && nextLocationPathname.startsWith(toPathname) && nextLocationPathname.charAt(toPathname.length) === "/");
      let renderProps = {
        isActive,
        isPending,
        isTransitioning
      };
      let ariaCurrent = isActive ? ariaCurrentProp : void 0;
      let className;
      if (typeof classNameProp === "function") {
        className = classNameProp(renderProps);
      } else {
        className = [
          classNameProp,
          isActive ? "active" : null,
          isPending ? "pending" : null,
          isTransitioning ? "transitioning" : null
        ].filter(Boolean).join(" ");
      }
      let style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
      return /* @__PURE__ */ React10.createElement(
        Link,
        {
          ...rest,
          "aria-current": ariaCurrent,
          className,
          ref,
          style,
          to,
          viewTransition
        },
        typeof children === "function" ? children(renderProps) : children
      );
    }
  );
  NavLink.displayName = "NavLink";
  var Form = React10.forwardRef(
    ({
      discover = "render",
      fetcherKey,
      navigate,
      reloadDocument,
      replace: replace2,
      state,
      method = defaultMethod,
      action,
      onSubmit,
      relative,
      preventScrollReset,
      viewTransition,
      defaultShouldRevalidate,
      ...props
    }, forwardedRef) => {
      let { useTransitions } = React10.useContext(NavigationContext);
      let submit = useSubmit();
      let formAction = useFormAction(action, { relative });
      let formMethod = method.toLowerCase() === "get" ? "get" : "post";
      let isAbsolute = typeof action === "string" && ABSOLUTE_URL_REGEX.test(action);
      let submitHandler = (event) => {
        onSubmit && onSubmit(event);
        if (event.defaultPrevented) return;
        event.preventDefault();
        let submitter = event.nativeEvent.submitter;
        let submitMethod = submitter?.getAttribute("formmethod") || method;
        let doSubmit = () => submit(submitter || event.currentTarget, {
          fetcherKey,
          method: submitMethod,
          navigate,
          replace: replace2,
          state,
          relative,
          preventScrollReset,
          viewTransition,
          defaultShouldRevalidate
        });
        if (useTransitions && navigate !== false) {
          React10.startTransition(() => doSubmit());
        } else {
          doSubmit();
        }
      };
      return /* @__PURE__ */ React10.createElement(
        "form",
        {
          ref: forwardedRef,
          method: formMethod,
          action: formAction,
          onSubmit: reloadDocument ? onSubmit : submitHandler,
          ...props,
          "data-discover": !isAbsolute && discover === "render" ? "true" : void 0
        }
      );
    }
  );
  Form.displayName = "Form";
  function ScrollRestoration({
    getKey,
    storageKey,
    ...props
  }) {
    let remixContext = React10.useContext(FrameworkContext);
    let { basename } = React10.useContext(NavigationContext);
    let location = useLocation();
    let matches = useMatches();
    useScrollRestoration({ getKey, storageKey });
    let ssrKey = React10.useMemo(
      () => {
        if (!remixContext || !getKey) return null;
        let userKey = getScrollRestorationKey(
          location,
          matches,
          basename,
          getKey
        );
        return userKey !== location.key ? userKey : null;
      },
      // Nah, we only need this the first time for the SSR render
      // eslint-disable-next-line react-hooks/exhaustive-deps
      []
    );
    if (!remixContext || remixContext.isSpaMode) {
      return null;
    }
    let restoreScroll = ((storageKey2, restoreKey) => {
      if (!window.history.state || !window.history.state.key) {
        let key = Math.random().toString(32).slice(2);
        window.history.replaceState({ key }, "");
      }
      try {
        let positions = JSON.parse(sessionStorage.getItem(storageKey2) || "{}");
        let storedY = positions[restoreKey || window.history.state.key];
        if (typeof storedY === "number") {
          window.scrollTo(0, storedY);
        }
      } catch (error) {
        console.error(error);
        sessionStorage.removeItem(storageKey2);
      }
    }).toString();
    if (props.nonce == null && remixContext?.nonce) {
      props.nonce = remixContext.nonce;
    }
    return /* @__PURE__ */ React10.createElement(
      "script",
      {
        ...props,
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: {
          __html: `(${restoreScroll})(${escapeHtml(
            JSON.stringify(storageKey || SCROLL_RESTORATION_STORAGE_KEY)
          )}, ${escapeHtml(JSON.stringify(ssrKey))})`
        }
      }
    );
  }
  ScrollRestoration.displayName = "ScrollRestoration";
  function getDataRouterConsoleError2(hookName) {
    return `${hookName} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
  }
  function useDataRouterContext3(hookName) {
    let ctx = React10.useContext(DataRouterContext);
    invariant(ctx, getDataRouterConsoleError2(hookName));
    return ctx;
  }
  function useDataRouterState2(hookName) {
    let state = React10.useContext(DataRouterStateContext);
    invariant(state, getDataRouterConsoleError2(hookName));
    return state;
  }
  function useLinkClickHandler(to, {
    target,
    replace: replaceProp,
    mask,
    state,
    preventScrollReset,
    relative,
    viewTransition,
    defaultShouldRevalidate,
    useTransitions
  } = {}) {
    let navigate = useNavigate();
    let location = useLocation();
    let path = useResolvedPath(to, { relative });
    return React10.useCallback(
      (event) => {
        if (shouldProcessLinkClick(event, target)) {
          event.preventDefault();
          let replace2 = replaceProp !== void 0 ? replaceProp : createPath(location) === createPath(path);
          let doNavigate = () => navigate(to, {
            replace: replace2,
            mask,
            state,
            preventScrollReset,
            relative,
            viewTransition,
            defaultShouldRevalidate
          });
          if (useTransitions) {
            React10.startTransition(() => doNavigate());
          } else {
            doNavigate();
          }
        }
      },
      [
        location,
        navigate,
        path,
        replaceProp,
        mask,
        state,
        target,
        to,
        preventScrollReset,
        relative,
        viewTransition,
        defaultShouldRevalidate,
        useTransitions
      ]
    );
  }
  var fetcherId = 0;
  var getUniqueFetcherId = () => `__${String(++fetcherId)}__`;
  function useSubmit() {
    let { router } = useDataRouterContext3(
      "useSubmit"
      /* UseSubmit */
    );
    let { basename } = React10.useContext(NavigationContext);
    let currentRouteId = useRouteId();
    let routerFetch = router.fetch;
    let routerNavigate = router.navigate;
    return React10.useCallback(
      async (target, options = {}) => {
        let { action, method, encType, formData, body } = getFormSubmissionInfo(
          target,
          basename
        );
        if (options.navigate === false) {
          let key = options.fetcherKey || getUniqueFetcherId();
          await routerFetch(key, currentRouteId, options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            flushSync: options.flushSync
          });
        } else {
          await routerNavigate(options.action || action, {
            defaultShouldRevalidate: options.defaultShouldRevalidate,
            preventScrollReset: options.preventScrollReset,
            formData,
            body,
            formMethod: options.method || method,
            formEncType: options.encType || encType,
            replace: options.replace,
            state: options.state,
            fromRouteId: currentRouteId,
            flushSync: options.flushSync,
            viewTransition: options.viewTransition
          });
        }
      },
      [routerFetch, routerNavigate, basename, currentRouteId]
    );
  }
  function useFormAction(action, { relative } = {}) {
    let { basename } = React10.useContext(NavigationContext);
    let routeContext = React10.useContext(RouteContext);
    invariant(routeContext, "useFormAction must be used inside a RouteContext");
    let [match] = routeContext.matches.slice(-1);
    let path = { ...useResolvedPath(action ? action : ".", { relative }) };
    let location = useLocation();
    if (action == null) {
      path.search = location.search;
      let params = new URLSearchParams(path.search);
      let indexValues = params.getAll("index");
      let hasNakedIndexParam = indexValues.some((v2) => v2 === "");
      if (hasNakedIndexParam) {
        params.delete("index");
        indexValues.filter((v2) => v2).forEach((v2) => params.append("index", v2));
        let qs2 = params.toString();
        path.search = qs2 ? `?${qs2}` : "";
      }
    }
    if ((!action || action === ".") && match.route.index) {
      path.search = path.search ? path.search.replace(/^\?/, "?index&") : "?index";
    }
    if (basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    return createPath(path);
  }
  var SCROLL_RESTORATION_STORAGE_KEY = "react-router-scroll-positions";
  var savedScrollPositions = {};
  function getScrollRestorationKey(location, matches, basename, getKey) {
    let key = null;
    if (getKey) {
      if (basename !== "/") {
        key = getKey(
          {
            ...location,
            pathname: stripBasename(location.pathname, basename) || location.pathname
          },
          matches
        );
      } else {
        key = getKey(location, matches);
      }
    }
    if (key == null) {
      key = location.key;
    }
    return key;
  }
  function useScrollRestoration({
    getKey,
    storageKey
  } = {}) {
    let { router } = useDataRouterContext3(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { restoreScrollPosition, preventScrollReset } = useDataRouterState2(
      "useScrollRestoration"
      /* UseScrollRestoration */
    );
    let { basename } = React10.useContext(NavigationContext);
    let location = useLocation();
    let matches = useMatches();
    let navigation = useNavigation();
    React10.useEffect(() => {
      window.history.scrollRestoration = "manual";
      return () => {
        window.history.scrollRestoration = "auto";
      };
    }, []);
    usePageHide(
      React10.useCallback(() => {
        if (navigation.state === "idle") {
          let key = getScrollRestorationKey(location, matches, basename, getKey);
          savedScrollPositions[key] = window.scrollY;
        }
        try {
          sessionStorage.setItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY,
            JSON.stringify(savedScrollPositions)
          );
        } catch (error) {
          warning(
            false,
            `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${error}).`
          );
        }
        window.history.scrollRestoration = "auto";
      }, [navigation.state, getKey, basename, location, matches, storageKey])
    );
    if (typeof document !== "undefined") {
      React10.useLayoutEffect(() => {
        try {
          let sessionPositions = sessionStorage.getItem(
            storageKey || SCROLL_RESTORATION_STORAGE_KEY
          );
          if (sessionPositions) {
            savedScrollPositions = JSON.parse(sessionPositions);
          }
        } catch (e2) {
        }
      }, [storageKey]);
      React10.useLayoutEffect(() => {
        let disableScrollRestoration = router?.enableScrollRestoration(
          savedScrollPositions,
          () => window.scrollY,
          getKey ? (location2, matches2) => getScrollRestorationKey(location2, matches2, basename, getKey) : void 0
        );
        return () => disableScrollRestoration && disableScrollRestoration();
      }, [router, basename, getKey]);
      React10.useLayoutEffect(() => {
        if (restoreScrollPosition === false) {
          return;
        }
        if (typeof restoreScrollPosition === "number") {
          window.scrollTo(0, restoreScrollPosition);
          return;
        }
        try {
          if (location.hash) {
            let el2 = document.getElementById(
              decodeURIComponent(location.hash.slice(1))
            );
            if (el2) {
              el2.scrollIntoView();
              return;
            }
          }
        } catch {
          warning(
            false,
            `"${location.hash.slice(
              1
            )}" is not a decodable element ID. The view will not scroll to it.`
          );
        }
        if (preventScrollReset === true) {
          return;
        }
        window.scrollTo(0, 0);
      }, [location, restoreScrollPosition, preventScrollReset]);
    }
  }
  function usePageHide(callback, options) {
    let { capture } = options || {};
    React10.useEffect(() => {
      let opts = capture != null ? { capture } : void 0;
      window.addEventListener("pagehide", callback, opts);
      return () => {
        window.removeEventListener("pagehide", callback, opts);
      };
    }, [callback, capture]);
  }
  function useViewTransitionState(to, { relative } = {}) {
    let vtContext = React10.useContext(ViewTransitionContext);
    invariant(
      vtContext != null,
      "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
    );
    let { basename } = useDataRouterContext3(
      "useViewTransitionState"
      /* useViewTransitionState */
    );
    let path = useResolvedPath(to, { relative });
    if (!vtContext.isTransitioning) {
      return false;
    }
    let currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
    let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
    return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
  }

  // ../../opt/files/kit/index.tsx
  var import_jsx_runtime20 = __toESM(require_jsx_runtime());
  function RouteBridge() {
    const location = useLocation();
    const navigate = useNavigate();
    (0, import_react22.useEffect)(() => {
      window.instinctFile.route(location.pathname + location.search + location.hash);
    }, [location]);
    (0, import_react22.useEffect)(() => {
      const restore = (event) => navigate(event.detail, { replace: true });
      window.addEventListener("instinct-route", restore);
      return () => window.removeEventListener("instinct-route", restore);
    }, [navigate]);
    return null;
  }
  function FileRouter({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(MemoryRouter, { initialEntries: [window.instinctFile.initialRoute], children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(RouteBridge, {}),
      children
    ] });
  }

  // src/App.tsx
  var import_react23 = __toESM(require_react());

  // src/graphs.ts
  var GRAPHS = [
    {
      x: ["\u05D0\u05F3", "\u05D1\u05F3", "\u05D2\u05F3", "\u05D3\u05F3"],
      y: "\u05E1\u05E4\u05E8\u05D9\u05DD",
      base: 2,
      unit: "\u05E1\u05E4\u05E8\u05D9\u05DD",
      cap: "\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD",
      sumOk: true,
      at: (x) => `\u05D1\u05D9\u05D5\u05DD ${x}`,
      read: (a) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DE\u05E1\u05E4\u05E8 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05DB\u05DE\u05D4 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05E7\u05E8\u05D0\u05D5 ${a}?`,
      rev: (v2) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DE\u05E1\u05E4\u05E8 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05D9\u05D5\u05DD \u05E0\u05E7\u05E8\u05D0\u05D5 ${v2} \u05E1\u05E4\u05E8\u05D9\u05DD?`,
      ext: (mx) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DE\u05E1\u05E4\u05E8 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05D9\u05D5\u05DD \u05E0\u05E7\u05E8\u05D0\u05D5 ${mx ? "\u05D4\u05DB\u05D9 \u05D4\u05E8\u05D1\u05D4" : "\u05D4\u05DB\u05D9 \u05DE\u05E2\u05D8"} \u05E1\u05E4\u05E8\u05D9\u05DD?`,
      sum: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DE\u05E1\u05E4\u05E8 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05DB\u05DE\u05D4 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC ${a} \u05D5${b}?`,
      diff: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DE\u05E1\u05E4\u05E8 \u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05DE\u05D4 \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05DE\u05E1\u05E4\u05E8 \u05D4\u05E1\u05E4\u05E8\u05D9\u05DD ${a} \u05DC\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E1\u05E4\u05E8\u05D9\u05DD ${b}?`
    },
    {
      x: ["10:00", "12:00", "14:00", "16:00"],
      y: "\u05DE\u05E2\u05DC\u05D5\u05EA",
      base: 9,
      unit: "\u05DE\u05E2\u05DC\u05D5\u05EA",
      cap: "\u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05E9\u05E2\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05D9\u05D5\u05DD",
      sumOk: false,
      at: (x) => `\u05D1\u05E9\u05E2\u05D4 ${x}`,
      read: (a) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05E9\u05E2\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA. \u05DE\u05D4\u05D9 \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 ${a}?`,
      rev: (v2) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05E9\u05E2\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA. \u05D1\u05D0\u05D9\u05D6\u05D5 \u05E9\u05E2\u05D4 \u05E0\u05DE\u05D3\u05D3\u05D4 \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05E9\u05DC ${v2} \u05DE\u05E2\u05DC\u05D5\u05EA?`,
      ext: (mx) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05E9\u05E2\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA. \u05D1\u05D0\u05D9\u05D6\u05D5 \u05E9\u05E2\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 ${mx ? "\u05D4\u05D2\u05D1\u05D5\u05D4\u05D4" : "\u05D4\u05E0\u05DE\u05D5\u05DB\u05D4"} \u05D1\u05D9\u05D5\u05EA\u05E8?`,
      sum: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05E9\u05E2\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA. \u05DE\u05D4 \u05E1\u05DB\u05D5\u05DD \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D5\u05EA ${a} \u05D5${b}?`,
      diff: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05E9\u05E2\u05D5\u05EA \u05E9\u05D5\u05E0\u05D5\u05EA. \u05DE\u05D4 \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 ${a} \u05DC\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 ${b}?`
    },
    {
      x: ["\u05E9\u05D1\u05D5\u05E2 1", "\u05E9\u05D1\u05D5\u05E2 2", "\u05E9\u05D1\u05D5\u05E2 3", "\u05E9\u05D1\u05D5\u05E2 4"],
      y: "\u05E1\u05F4\u05DE",
      base: 4,
      unit: "\u05E1\u05F4\u05DE",
      cap: "\u05D2\u05D5\u05D1\u05D4 \u05E9\u05EA\u05D9\u05DC \u05D1\u05DE\u05E9\u05DA \u05D0\u05E8\u05D1\u05E2\u05D4 \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA",
      sumOk: false,
      at: (x) => `\u05D1${x}`,
      read: (a) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4 \u05E9\u05EA\u05D9\u05DC \u05DC\u05D0\u05D5\u05E8\u05DA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA. \u05DE\u05D4 \u05D4\u05D9\u05D4 \u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05EA\u05D9\u05DC ${a}?`,
      rev: (v2) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4 \u05E9\u05EA\u05D9\u05DC \u05DC\u05D0\u05D5\u05E8\u05DA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05E9\u05D1\u05D5\u05E2 \u05D4\u05D9\u05D4 \u05D2\u05D5\u05D1\u05D4 \u05D4\u05E9\u05EA\u05D9\u05DC ${v2} \u05E1\u05F4\u05DE?`,
      ext: (mx) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4 \u05E9\u05EA\u05D9\u05DC \u05DC\u05D0\u05D5\u05E8\u05DA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05E9\u05D1\u05D5\u05E2 \u05D4\u05E9\u05EA\u05D9\u05DC \u05D4\u05D9\u05D4 ${mx ? "\u05D4\u05D2\u05D1\u05D5\u05D4" : "\u05D4\u05E0\u05DE\u05D5\u05DA"} \u05D1\u05D9\u05D5\u05EA\u05E8?`,
      sum: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4 \u05E9\u05EA\u05D9\u05DC \u05DC\u05D0\u05D5\u05E8\u05DA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA. \u05DE\u05D4 \u05E1\u05DB\u05D5\u05DD \u05D4\u05D2\u05D1\u05D4\u05D9\u05DD ${a} \u05D5${b}?`,
      diff: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4 \u05E9\u05EA\u05D9\u05DC \u05DC\u05D0\u05D5\u05E8\u05DA \u05E9\u05D1\u05D5\u05E2\u05D5\u05EA. \u05D1\u05DB\u05DE\u05D4 \u05E1\u05F4\u05DE \u05D2\u05D3\u05DC \u05D4\u05E9\u05EA\u05D9\u05DC ${a} \u05DC\u05E2\u05D5\u05DE\u05EA ${b}?`
    },
    {
      x: ["\u05DE\u05E9\u05D7\u05E7 1", "\u05DE\u05E9\u05D7\u05E7 2", "\u05DE\u05E9\u05D7\u05E7 3", "\u05DE\u05E9\u05D7\u05E7 4"],
      y: "\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",
      base: 10,
      unit: "\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA",
      cap: "\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E6\u05D1\u05E8\u05D4 \u05D1\u05DB\u05DC \u05DE\u05E9\u05D7\u05E7",
      sumOk: true,
      at: (x) => `\u05D1${x}`,
      read: (a) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E6\u05D1\u05E8\u05D4 \u05D1\u05DB\u05DC \u05DE\u05E9\u05D7\u05E7. \u05DB\u05DE\u05D4 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E6\u05D1\u05E8\u05D4 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 ${a}?`,
      rev: (v2) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E6\u05D1\u05E8\u05D4 \u05D1\u05DB\u05DC \u05DE\u05E9\u05D7\u05E7. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E9\u05D7\u05E7 \u05E6\u05D1\u05E8\u05D4 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 ${v2} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA?`,
      ext: (mx) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E6\u05D1\u05E8\u05D4 \u05D1\u05DB\u05DC \u05DE\u05E9\u05D7\u05E7. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E9\u05D7\u05E7 \u05E6\u05D1\u05E8\u05D4 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D4\u05DB\u05D9 ${mx ? "\u05D4\u05E8\u05D1\u05D4" : "\u05DE\u05E2\u05D8"} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA?`,
      sum: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E6\u05D1\u05E8\u05D4 \u05D1\u05DB\u05DC \u05DE\u05E9\u05D7\u05E7. \u05DB\u05DE\u05D4 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E6\u05D1\u05E8\u05D4 \u05D4\u05E7\u05D1\u05D5\u05E6\u05D4 \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC ${a} \u05D5${b}?`,
      diff: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E9\u05E7\u05D1\u05D5\u05E6\u05D4 \u05E6\u05D1\u05E8\u05D4 \u05D1\u05DB\u05DC \u05DE\u05E9\u05D7\u05E7. \u05DE\u05D4 \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA ${a} \u05DC\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA ${b}?`
    },
    {
      x: ["\u05D0\u05F3", "\u05D1\u05F3", "\u05D2\u05F3", "\u05D3\u05F3"],
      y: "\u05D3\u05E7\u05D5\u05EA",
      base: 12,
      unit: "\u05D3\u05E7\u05D5\u05EA",
      cap: "\u05DE\u05E9\u05DA \u05D6\u05DE\u05DF \u05E8\u05DB\u05D9\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD",
      sumOk: true,
      at: (x) => `\u05D1\u05D9\u05D5\u05DD ${x}`,
      read: (a) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05E0\u05D5\u05E2\u05D4 \u05E8\u05DB\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05D4\u05D9\u05D0 \u05E8\u05DB\u05D1\u05D4 ${a}?`,
      rev: (v2) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05E0\u05D5\u05E2\u05D4 \u05E8\u05DB\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05D9\u05D5\u05DD \u05E8\u05DB\u05D1\u05D4 \u05E0\u05D5\u05E2\u05D4 ${v2} \u05D3\u05E7\u05D5\u05EA?`,
      ext: (mx) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05E0\u05D5\u05E2\u05D4 \u05E8\u05DB\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05D9\u05D5\u05DD \u05E8\u05DB\u05D1\u05D4 \u05E0\u05D5\u05E2\u05D4 \u05D4\u05DB\u05D9 ${mx ? "\u05D4\u05E8\u05D1\u05D4" : "\u05DE\u05E2\u05D8"} \u05D3\u05E7\u05D5\u05EA?`,
      sum: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05E0\u05D5\u05E2\u05D4 \u05E8\u05DB\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05E8\u05DB\u05D1\u05D4 \u05E0\u05D5\u05E2\u05D4 \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC ${a} \u05D5${b}?`,
      diff: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05DB\u05DE\u05D4 \u05D3\u05E7\u05D5\u05EA \u05E0\u05D5\u05E2\u05D4 \u05E8\u05DB\u05D1\u05D4 \u05E2\u05DC \u05D0\u05D5\u05E4\u05E0\u05D9\u05D9\u05DD \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD. \u05DE\u05D4 \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05D6\u05DE\u05DF \u05D4\u05E8\u05DB\u05D9\u05D1\u05D4 ${a} \u05DC\u05D6\u05DE\u05DF \u05D4\u05E8\u05DB\u05D9\u05D1\u05D4 ${b}?`
    },
    {
      x: ["\u05E9\u05D9\u05E2\u05D5\u05E8 1", "\u05E9\u05D9\u05E2\u05D5\u05E8 2", "\u05E9\u05D9\u05E2\u05D5\u05E8 3", "\u05E9\u05D9\u05E2\u05D5\u05E8 4"],
      y: "\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD",
      base: 16,
      unit: "\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD",
      cap: "\u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05D1\u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8",
      sumOk: true,
      at: (x) => `\u05D1${x}`,
      read: (a) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E9\u05D4\u05D9\u05D5 \u05E0\u05D5\u05DB\u05D7\u05D9\u05DD \u05D1\u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8. \u05DB\u05DE\u05D4 \u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E0\u05DB\u05D7\u05D5 ${a}?`,
      rev: (v2) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E9\u05D4\u05D9\u05D5 \u05E0\u05D5\u05DB\u05D7\u05D9\u05DD \u05D1\u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05E9\u05D9\u05E2\u05D5\u05E8 \u05E0\u05DB\u05D7\u05D5 ${v2} \u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD?`,
      ext: (mx) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E9\u05D4\u05D9\u05D5 \u05E0\u05D5\u05DB\u05D7\u05D9\u05DD \u05D1\u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05E9\u05D9\u05E2\u05D5\u05E8 \u05E0\u05DB\u05D7\u05D5 \u05D4\u05DB\u05D9 ${mx ? "\u05D4\u05E8\u05D1\u05D4" : "\u05DE\u05E2\u05D8"} \u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD?`,
      sum: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E9\u05D4\u05D9\u05D5 \u05E0\u05D5\u05DB\u05D7\u05D9\u05DD \u05D1\u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8. \u05DB\u05DE\u05D4 \u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E0\u05DB\u05D7\u05D5 \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC ${a} \u05D5${b}?`,
      diff: (a, b) => `\u05D4\u05D2\u05E8\u05E3 \u05DE\u05E6\u05D9\u05D2 \u05D0\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05E9\u05D4\u05D9\u05D5 \u05E0\u05D5\u05DB\u05D7\u05D9\u05DD \u05D1\u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8. \u05D1\u05DB\u05DE\u05D4 \u05EA\u05DC\u05DE\u05D9\u05D3\u05D9\u05DD \u05D4\u05D9\u05D9\u05EA\u05D4 \u05D4\u05E0\u05D5\u05DB\u05D7\u05D5\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D9\u05D5\u05EA\u05E8 ${a} \u05DE\u05D0\u05E9\u05E8 ${b}?`
    }
  ];

  // src/bank.ts
  var topics = ["\u05E7\u05E8\u05D9\u05D0\u05EA \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA", "\u05E1\u05D9\u05DE\u05D5\u05DF \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA", "\u05D4\u05D9\u05E7\u05E3 \u05DE\u05DC\u05D1\u05DF \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD", "\u05E9\u05D8\u05D7 \u05DE\u05DC\u05D1\u05DF \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD", "\u05E7\u05E8\u05D9\u05D0\u05EA \u05D2\u05E8\u05E4\u05D9\u05DD", "\u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD", "\u05D4\u05E9\u05D5\u05D5\u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD", "\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD", "\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8", "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD", "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD", "\u05E1\u05D9\u05DE\u05D5\u05DF \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA", "\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4", "\u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA", "\u05E1\u05DB\u05D5\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA", "\u05D4\u05E4\u05E8\u05E9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA", "\u05D4\u05E8\u05D7\u05D1\u05EA \u05DE\u05E2\u05E8\u05DB\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD", "\u05D7\u05D9\u05E1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD", "\u05DB\u05EA\u05D9\u05D1\u05D4 \u05DC\u05DC\u05D0 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD", "\u05DB\u05E4\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD", "\u05D7\u05D9\u05DC\u05D5\u05E7 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD", "\u05E1\u05D3\u05E8 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D7\u05E9\u05D1\u05D5\u05DF", "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA", "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA", "\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D5\u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA", "\u05E1\u05DB\u05D5\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9", "\u05E1\u05DB\u05D5\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2", "\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E4\u05E8"];
  var LRI = "\u2066";
  var PDI = "\u2069";
  var ltr = (s) => LRI + s + PDI;
  var num = (n) => n < 0 ? "\u2212" + Math.abs(n) : String(n);
  var fmt = (n) => n < 0 ? ltr(num(n)) : String(n);
  var xy = (x, y2) => ltr(`(${num(x)}, ${num(y2)})`);
  function mulberry32(seed) {
    return function() {
      seed |= 0;
      seed = seed + 1831565813 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  var bankCache = /* @__PURE__ */ new Map();
  function getBank(cycle) {
    const c = bankCache.get(cycle);
    if (c) return c;
    const b = buildBank(cycle);
    bankCache.set(cycle, b);
    return b;
  }
  const fixRtl = (t) => typeof t !== "string" ? t : t.replace(/[\u2066\u2069]/g, "").replace(/[0-9A-Za-z\u2220\u00B0+\u2212\-\u00D7\u00F7\u00B7=()<>\u2260\u2264\u2265\/.,:% ]+/g, (m) => {
    if (!/[0-9=]/.test(m)) return m;
    const a = /^[\s.,:]*/.exec(m)[0], b = /[\s,:]*$/.exec(m)[0];
    const core = m.slice(a.length, m.length - b.length);
    if (!core || !/[0-9=]/.test(core)) return m;
    return a + "\u2066" + core + "\u2069" + b;
  });
  function buildBank(cycle) {
    const out = [];
    const rng = mulberry32(1e3 + cycle * 7919);
    const C = cycle;
    function add(topic, l2, k2, text, answer, distractors, hint, explain, extra = {}) {
      const opts = [answer, ...distractors.filter((x) => x !== answer)].filter((x, i, a) => a.indexOf(x) === i);
      let n = 1;
      while (opts.length < 4) {
        const s = String(n++);
        if (!opts.includes(s)) opts.push(s);
      }
      const shift = (k2 + l2) % 4;
      const options = opts.slice(0, 4);
      for (let i = 0; i < shift; i++) options.push(options.shift());
      out.push({ id: `${topics.indexOf(topic)}-${l2}-${k2}-${cycle}`, topic, level: l2, text: fixRtl(text), options: options.map(fixRtl), answer: options.indexOf(answer), hint: fixRtl(hint), explain: fixRtl(explain), ...extra });
    }
    for (let l2 = 1; l2 <= 3; l2++) for (let k2 = 0; k2 < 24; k2++) {
      const kk = cycle === 0 ? k2 : Math.floor(rng() * 24);
      const range = l2 === 1 ? 4 : l2 === 2 ? 7 : 10;
      let x = kk % range + 1 + C * 10, y2 = (kk * 3 + 2) % range + 1 + C * 10;
      if (l2 > 1 && kk % 2 === 0) x = -x;
      if (l2 === 3 && kk % 3 === 0) y2 = -y2;
      add(topics[0], l2, k2, "\u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A?", xy(x, y2), [xy(y2, x), xy(-x, y2), xy(x, -y2), xy(x + 1, y2), xy(x + 2, y2 + 1)], "\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA x \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9, \u05D5\u05D0\u05D6 \u05D0\u05EA y \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05E0\u05DB\u05D9.", `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05BEx \u05D4\u05E9\u05D5\u05D5\u05D4 ${fmt(x)} \u05D5\u05D1\u05BEy \u05D4\u05E9\u05D5\u05D5\u05D4 ${fmt(y2)}.`, { kind: "point", point: [x, y2] });
      add(topics[1], l2, k2, `\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05E1\u05DE\u05DF \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05D4 ${xy(x, y2)}. \u05D0\u05D9\u05D6\u05D5 \u05D4\u05D5\u05E8\u05D0\u05D4 \u05E0\u05DB\u05D5\u05E0\u05D4?`, `${Math.abs(x)} ${x < 0 ? "\u05E9\u05DE\u05D0\u05DC\u05D4" : "\u05D9\u05DE\u05D9\u05E0\u05D4"}, ${Math.abs(y2)} ${y2 < 0 ? "\u05DC\u05DE\u05D8\u05D4" : "\u05DC\u05DE\u05E2\u05DC\u05D4"}`, [`${Math.abs(x)} ${x < 0 ? "\u05D9\u05DE\u05D9\u05E0\u05D4" : "\u05E9\u05DE\u05D0\u05DC\u05D4"}, ${Math.abs(y2)} ${y2 < 0 ? "\u05DC\u05DE\u05D8\u05D4" : "\u05DC\u05DE\u05E2\u05DC\u05D4"}`, `${Math.abs(x)} ${x < 0 ? "\u05E9\u05DE\u05D0\u05DC\u05D4" : "\u05D9\u05DE\u05D9\u05E0\u05D4"}, ${Math.abs(y2)} ${y2 < 0 ? "\u05DC\u05DE\u05E2\u05DC\u05D4" : "\u05DC\u05DE\u05D8\u05D4"}`, `${Math.abs(x) + 1} \u05D9\u05DE\u05D9\u05E0\u05D4, ${Math.abs(y2) + 1} \u05DC\u05DE\u05E2\u05DC\u05D4`], "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05E8\u05D0\u05E9\u05D9\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD. x \u05E7\u05D5\u05D1\u05E2 \u05D9\u05DE\u05D9\u05DF \u05D0\u05D5 \u05E9\u05DE\u05D0\u05DC, \u05D5\u05BEy \u05E7\u05D5\u05D1\u05E2 \u05DE\u05E2\u05DC\u05D4 \u05D0\u05D5 \u05DE\u05D8\u05D4.", `x \u05D4\u05D5\u05D0 ${fmt(x)}, \u05D5\u05BEy \u05D4\u05D5\u05D0 ${fmt(y2)}. \u05DE\u05D1\u05E6\u05E2\u05D9\u05DD \u05E7\u05D5\u05D3\u05DD \u05EA\u05E0\u05D5\u05E2\u05D4 \u05D0\u05D5\u05E4\u05E7\u05D9\u05EA \u05D5\u05D0\u05D6 \u05D0\u05E0\u05DB\u05D9\u05EA.`, { kind: "point", point: [x, y2] });
      {
        const R3 = l2 === 1 ? 4 : l2 === 2 ? 7 : 10;
        const t = kk % 8;
        const m = (kk * 5 + l2) % R3 + 1 + C * 10, m2 = (kk * 3 + 2 * l2 + 1) % R3 + 1 + C * 10;
        let px = m, py = m2 === m ? m2 % R3 + 1 + C * 10 : m2;
        const sg = l2 === 1 ? [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1], [1, 1]] : [[1, 1], [-1, 1], [-1, -1], [1, -1], [1, 1], [-1, -1]];
        if (t < 6) {
          px *= sg[t][0];
          py *= sg[t][1];
        } else if (t === 6) {
          py = 0;
          if (l2 > 1 && kk % 16 === 6) px = -px;
        } else {
          px = 0;
          if (l2 > 1 && kk % 16 === 7) py = -py;
        }
        const ax = t >= 6;
        const D2 = [xy(py, px), xy(-px, py), xy(px, -py), xy(-px, -py), xy(px + 1, py), xy(px, py + 1), xy(px - 1, py)];
        add(topics[1], l2, k2 + 24, "\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A \u05DE\u05E1\u05D5\u05DE\u05E0\u05EA \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A?", xy(px, py), D2, ax ? "\u05DB\u05E9\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8, \u05D0\u05D7\u05D3 \u05D4\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05DD \u05E9\u05DC\u05D4 \u05D4\u05D5\u05D0 0. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05D6\u05D4 \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05D5\u05D0 \u05D0\u05E4\u05E1." : "\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA x \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9 (\u05D9\u05DE\u05D9\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9, \u05E9\u05DE\u05D0\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9), \u05D5\u05D0\u05D6 \u05D0\u05EA y \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05E0\u05DB\u05D9 (\u05DC\u05DE\u05E2\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9, \u05DC\u05DE\u05D8\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9).", `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05BEx \u05D4\u05E9\u05D5\u05D5\u05D4 ${fmt(px)} \u05D5\u05D1\u05BEy \u05D4\u05E9\u05D5\u05D5\u05D4 ${fmt(py)}, \u05DC\u05DB\u05DF \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05D4 ${xy(px, py)}.${ax ? " \u05D4\u05D9\u05D0 \u05E2\u05DC " + (py === 0 ? "\u05E6\u05D9\u05E8 \u05D4\u05BEx" : "\u05E6\u05D9\u05E8 \u05D4\u05BEy") + "." : ""}`, { kind: "point", point: [px, py] });
      }
      const a = 3 + kk % 8 + C * 8, b = 2 + l2 + kk % 4 + C * 4, left = -l2 - 1 - Math.floor(kk / 8), bottom = -l2;
      for (const [ti, isArea] of [[2, false], [3, true]]) {
        const ans = isArea ? a * b : 2 * (a + b);
        add(topics[ti], l2, k2, isArea ? "\u05DE\u05D4 \u05E9\u05D8\u05D7 \u05D4\u05DE\u05DC\u05D1\u05DF, \u05D1\u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E9\u05D8\u05D7?" : "\u05DE\u05D4 \u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05DC\u05D1\u05DF, \u05D1\u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D0\u05D5\u05E8\u05DA?", String(ans), [String(ans + 2), String(ans + a), String(isArea ? 2 * (a + b) : a * b)], isArea ? "\u05E9\u05D8\u05D7 \u05DE\u05DC\u05D1\u05DF \u05D4\u05D5\u05D0 \u05D0\u05D5\u05E8\u05DA \u05DB\u05E4\u05D5\u05DC \u05E8\u05D5\u05D7\u05D1. \u05E1\u05E4\u05E8\u05D5 \u05DE\u05E8\u05D5\u05D5\u05D7\u05D9\u05DD, \u05DC\u05D0 \u05E7\u05D5\u05D5\u05D9 \u05E8\u05E9\u05EA." : "\u05D4\u05D9\u05E7\u05E3 \u05DE\u05DC\u05D1\u05DF \u05D4\u05D5\u05D0 \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD \u05E1\u05DB\u05D5\u05DD \u05D4\u05D0\u05D5\u05E8\u05DA \u05D5\u05D4\u05E8\u05D5\u05D7\u05D1.", `\u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05D5\u05D0 ${a} \u05D5\u05D4\u05E8\u05D5\u05D7\u05D1 \u05D4\u05D5\u05D0 ${b}. ${isArea ? "\u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05D9\u05E0\u05D9\u05D4\u05DD" : "\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05DD \u05D5\u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05E9\u05EA\u05D9\u05D9\u05DD"} \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${ans}.`, { kind: "rect", rect: [left, bottom, left + a, bottom + b] });
      }
      const gi = (kk + l2 * 2 + C) % GRAPHS.length;
      const g = GRAPHS[gi];
      const A3 = g.base + kk % 4 + (l2 - 1) * 2 + C * 40;
      const raw = [0, 1, 2, 3].map((j2) => A3 + 4 * j2 + (kk + j2 * (l2 + 1)) % 3);
      const PERMS = [[0, 1, 2, 3], [1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 1, 2], [2, 0, 3, 1], [1, 3, 0, 2]];
      const perm = PERMS[kk % 6];
      const vals = perm.map((j2) => raw[j2]);
      const pos = (kk + l2) % 4;
      const gextra = { kind: "graph", point: vals, graph: { x: g.x, y: g.y, cap: g.cap } };
      const rd2 = () => add(topics[4], l2, k2, g.read(g.at(g.x[pos])), String(vals[pos]), [String(vals[(pos + 1) % 4]), String(vals[(pos + 2) % 4]), String(vals[(pos + 3) % 4])], "\u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E2\u05E8\u05DA \u05D4\u05DE\u05D1\u05D5\u05E7\u05E9 \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9 \u05D5\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E6\u05D9\u05E8 \u05D4\u05D0\u05E0\u05DB\u05D9.", `${g.at(g.x[pos])} \u05D2\u05D5\u05D1\u05D4 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05D5\u05D0 ${vals[pos]} ${g.unit}.`, gextra);
      const rv = () => {
        const p2 = (kk * 3 + l2) % 4;
        add(topics[4], l2, k2, g.rev(vals[p2]), g.x[p2], [g.x[(p2 + 1) % 4], g.x[(p2 + 2) % 4], g.x[(p2 + 3) % 4]], "\u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D2\u05D5\u05D1\u05D4 \u05D4\u05DE\u05D1\u05D5\u05E7\u05E9 \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05E0\u05DB\u05D9 \u05D5\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05D0\u05D9\u05D6\u05D5 \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05D3\u05D9\u05D5\u05E7 \u05E9\u05DD.", `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D2\u05D5\u05D1\u05D4 ${vals[p2]} ${g.unit} \u05D4\u05D9\u05D0 \u05DE\u05E2\u05DC ${g.x[p2]}.`, gextra);
      };
      const ex = () => {
        const mx = (kk + l2) % 2 === 0;
        const target = mx ? Math.max(...vals) : Math.min(...vals);
        const ti = vals.indexOf(target);
        add(topics[4], l2, k2, g.ext(mx), g.x[ti], [g.x[(ti + 1) % 4], g.x[(ti + 2) % 4], g.x[(ti + 3) % 4]], mx ? "\u05DE\u05E9\u05D5\u05D5\u05D9\u05DD \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4\u05D9 \u05DB\u05DC \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D5\u05DE\u05D7\u05E4\u05E9\u05D9\u05DD \u05D0\u05EA \u05D4\u05D2\u05D1\u05D5\u05D4\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8." : "\u05DE\u05E9\u05D5\u05D5\u05D9\u05DD \u05D0\u05EA \u05D2\u05D5\u05D1\u05D4\u05D9 \u05DB\u05DC \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D5\u05DE\u05D7\u05E4\u05E9\u05D9\u05DD \u05D0\u05EA \u05D4\u05E0\u05DE\u05D5\u05DB\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8.", `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 ${mx ? "\u05D4\u05D2\u05D1\u05D5\u05D4\u05D4" : "\u05D4\u05E0\u05DE\u05D5\u05DB\u05D4"} \u05D1\u05D9\u05D5\u05EA\u05E8 \u05D4\u05D9\u05D0 \u05DE\u05E2\u05DC ${g.x[ti]}, \u05D5\u05D2\u05D5\u05D1\u05D4\u05D4 ${target} ${g.unit}.`, gextra);
      };
      const sm = () => {
        const pa2 = kk % 4, pb = (kk + 2) % 4, sum2 = vals[pa2] + vals[pb];
        add(topics[4], l2, k2, g.sum(g.at(g.x[pa2]), g.at(g.x[pb])), String(sum2), [String(sum2 + 2), String(sum2 - 2), String(sum2 + 1)], "\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05E9\u05E0\u05D9 \u05E2\u05E8\u05DB\u05D9\u05DD \u05DE\u05D4\u05D2\u05E8\u05E3 \u05D5\u05D0\u05D6 \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05DD.", `${g.at(g.x[pa2])} \u05D4\u05E2\u05E8\u05DA \u05D4\u05D5\u05D0 ${vals[pa2]} ${g.unit} \u05D5${g.at(g.x[pb])} ${vals[pb]} ${g.unit}. \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${sum2} ${g.unit}.`, gextra);
      };
      const df = () => {
        const pa2 = kk % 4, pb = (kk + 1) % 4, va = vals[pa2], vb = vals[pb], d = Math.abs(va - vb);
        add(topics[4], l2, k2, g.diff(g.at(g.x[pa2]), g.at(g.x[pb])), String(d), [String(d + 2), String(d + 1), String(va + vb)], "\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05E9\u05E0\u05D9 \u05E2\u05E8\u05DB\u05D9\u05DD \u05DE\u05D4\u05D2\u05E8\u05E3 \u05D5\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D8\u05DF \u05DE\u05D4\u05D2\u05D3\u05D5\u05DC.", `${g.at(g.x[pa2])} \u05D4\u05E2\u05E8\u05DA \u05D4\u05D5\u05D0 ${va} ${g.unit} \u05D5${g.at(g.x[pb])} ${vb} ${g.unit}. \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D8\u05DF \u05DE\u05D4\u05D2\u05D3\u05D5\u05DC: ${Math.max(va, vb)} \u05E4\u05D7\u05D5\u05EA ${Math.min(va, vb)} \u05E9\u05D5\u05D5\u05D4 ${d}. \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D4\u05D5\u05D0 ${d} ${g.unit}.`, gextra);
      };
      if (l2 === 1) rd2();
      else if (l2 === 2) {
        if ((kk >> 1) % 2 === 0) rd2();
        else if (kk % 2) rv();
        else ex();
      } else {
        const qt2 = kk % 3;
        if (qt2 === 0) rd2();
        else if (qt2 === 1) {
          if ((kk >> 1) % 2) rv();
          else ex();
        } else if (g.sumOk && kk % 2 === 0) sm();
        else df();
      }
      const nb = (kk + 1) * (l2 === 3 ? 2 : 1) + C * 60, n = (kk % 2 ? -1 : 1) * nb, steps = l2 + kk % 5 + 1 + C * 3;
      add(topics[5], l2, k2, `\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05BE${fmt(n)} \u05D5\u05D6\u05D6\u05D9\u05DD ${steps} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA ${kk % 2 ? "\u05E9\u05DE\u05D0\u05DC\u05D4" : "\u05D9\u05DE\u05D9\u05E0\u05D4"}. \u05D4\u05D9\u05DB\u05DF \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD?`, fmt(n + (kk % 2 ? -steps : steps)), [fmt(n + (kk % 2 ? steps : -steps)), fmt(n + steps + 1), fmt(n - steps - 1)], "\u05D1\u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D2\u05D3\u05DC\u05D9\u05DD, \u05D5\u05E9\u05DE\u05D0\u05DC\u05D4 \u05D4\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD.", `\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05BE${fmt(n)}, \u05D5\u05D6\u05D6\u05D9\u05DD ${steps} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA ${kk % 2 ? "\u05E9\u05DE\u05D0\u05DC\u05D4" : "\u05D9\u05DE\u05D9\u05E0\u05D4"}. \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD \u05DC\u05BE${fmt(n + (kk % 2 ? -steps : steps))}.`, { kind: "numline", nl: [[n, fmt(n)], [n + (kk % 2 ? -steps : steps), "?"]], mv: [[n, n + (kk % 2 ? -steps : steps), (kk % 2 ? "\u2212" : "+") + steps]] });
      let other = -n - (l2 + kk % 3 + 1);
      if (other === n) other -= 1;
      add(topics[6], l2, k2, `\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8: ${fmt(n)} \u05D0\u05D5 ${fmt(other)}?`, fmt(Math.max(n, other)), [fmt(Math.min(n, other)), "\u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA"], "\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8 \u05E0\u05DE\u05E6\u05D0 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.", `${fmt(Math.max(n, other))} \u05E0\u05DE\u05E6\u05D0 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05DE\u05BE${fmt(Math.min(n, other))}, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D5\u05D0 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8.`);
      add(topics[7], l2, k2, `\u05DE\u05D4\u05D5 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC ${fmt(n + l2 * 12)}?`, fmt(-n - l2 * 12), [fmt(n + l2 * 12), fmt(-n - l2 * 12 + 1), "0"], "\u05DC\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05D0\u05E4\u05E1 \u05D5\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD.", `\u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD ${fmt(n + l2 * 12)} \u05D5\u05BE${fmt(-n - l2 * 12)} \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05DE\u05E9\u05E0\u05D9 \u05E6\u05D3\u05D9 \u05D0\u05E4\u05E1 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7.`);
      const ab = -(kk + 1 + l2 * 12 + C * 48);
      add(topics[8], l2, k2, "\u05DE\u05D4\u05D5 \u05D4\u05E2\u05E8\u05DA \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8?", String(-ab), [fmt(ab), "0", String(-ab + 1)], "\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8 \u05D4\u05D5\u05D0 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05D0\u05E4\u05E1. \u05DE\u05E8\u05D7\u05E7 \u05D0\u05D9\u05E0\u05D5 \u05E9\u05DC\u05D9\u05DC\u05D9.", `\u05D4\u05DE\u05E8\u05D7\u05E7 \u05E9\u05DC ${fmt(ab)} \u05DE\u05D0\u05E4\u05E1 \u05D4\u05D5\u05D0 ${-ab}.`, { math: `|${fmt(ab)}| = ?` });
      const opp = kk + 1 + l2 * 15 + C * 54;
      add(topics[9], l2, k2, "\u05DE\u05D4 \u05E1\u05DB\u05D5\u05DD \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05E0\u05D2\u05D3\u05D9\u05D9\u05DD?", "0", [String(2 * opp), fmt(-2 * opp), String(opp)], "\u05DB\u05DC \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05DE\u05E1\u05EA\u05DB\u05DE\u05D9\u05DD \u05D1\u05D0\u05E4\u05E1.", `\u05DC\u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05E8\u05D7\u05E7 \u05E9\u05D5\u05D5\u05D4 \u05DE\u05D0\u05E4\u05E1 \u05D5\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD. \u05DC\u05DB\u05DF \u05E1\u05DB\u05D5\u05DE\u05DD \u05D0\u05E4\u05E1.`, { math: `(${fmt(-opp)}) + (${opp}) = ?` });
      const first = -(kk + 2 + l2 * 3 + C * 12), second = l2 === 1 ? kk + 4 + C * 6 : l2 === 2 ? -(kk + 1 + C * 6) : kk % 2 ? kk + 14 + C * 6 : kk + 1 + C * 6;
      const sum = first + second;
      add(topics[10], l2, k2, "\u05DE\u05D4 \u05E1\u05DB\u05D5\u05DD \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD?", fmt(sum), [fmt(sum + 2), fmt(-sum), fmt(sum - 3)], second < 0 ? "\u05DB\u05E9\u05E9\u05E0\u05D9 \u05D4\u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05D4\u05DE\u05E8\u05D7\u05E7\u05D9\u05DD \u05DE\u05D0\u05E4\u05E1 \u05DE\u05EA\u05D7\u05D1\u05E8\u05D9\u05DD." : "\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05D7\u05D5\u05D1\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF. \u05DE\u05D7\u05D5\u05D1\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05DE\u05D6\u05D9\u05D6 \u05D9\u05DE\u05D9\u05E0\u05D4.", second < 0 ? `\u05E9\u05E0\u05D9 \u05D4\u05DE\u05D7\u05D5\u05D1\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD: \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E8\u05D7\u05E7\u05D9\u05DD \u05DE\u05D0\u05E4\u05E1, ${Math.abs(first)} \u05D5\u05E2\u05D5\u05D3 ${Math.abs(second)}, \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${Math.abs(sum)}. \u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05E1\u05D9\u05DE\u05DF \u05E9\u05DC\u05D9\u05DC\u05D9, \u05D5\u05DC\u05DB\u05DF \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D4\u05D9\u05D0 ${fmt(sum)}.` : `\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05BE${fmt(first)} \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC ${second} \u05DE\u05D6\u05D9\u05D6 ${second} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D9\u05DE\u05D9\u05E0\u05D4. \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD \u05DC\u05BE${fmt(sum)}.`, { math: `(${fmt(first)}) + (${fmt(second)}) = ?` });
      const POOLS = [["ABC", "DEF", "GHI", "JKL", "MNO", "PQR", "STU", "VWX", "YZA", "BCD", "EFG", "HIJ"], ["ACF", "BDG", "CEH", "DFI", "GJL", "HKM", "ILN", "JMO", "KNP", "LOQ", "MPR", "NQS"], ["ADF", "BEG", "CFH", "DGI", "EJL", "FKM", "GLN", "HMO", "INP", "JOQ", "KPR", "LQS"]];
      const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      const letters = C < 3 ? POOLS[C % 3][kk % 12] : AZ[(kk + C * 7) % 26] + AZ[(kk + C * 7 + 9) % 26] + AZ[(kk + C * 7 + 18) % 26];
      const ask = l2 === 1 ? `\u05D0\u05D9\u05D6\u05D5 \u05D0\u05D5\u05EA \u05D4\u05D9\u05D0 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${letters}?` : l2 === 2 ? `\u05E9\u05EA\u05D9 \u05E7\u05E8\u05E0\u05D9 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05D5\u05E6\u05D0\u05D5\u05EA \u05DE\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 ${letters[1]} \u05D5\u05E2\u05D5\u05D1\u05E8\u05D5\u05EA \u05D3\u05E8\u05DA ${letters[0]} \u05D5\u05BE${letters[2]}. \u05D0\u05D9\u05D6\u05D4 \u05E1\u05D9\u05DE\u05D5\u05DF \u05EA\u05E7\u05D9\u05DF \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA?` : `\u05D1\u05D6\u05D5\u05D5\u05D9\u05EA ${letters}, \u05D0\u05D9\u05D6\u05D5 \u05E7\u05E8\u05DF \u05D9\u05D5\u05E6\u05D0\u05EA \u05DE\u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D5\u05E2\u05D5\u05D1\u05E8\u05EA \u05D3\u05E8\u05DA ${letters[2]}?`;
      const res = l2 === 1 ? letters[1] : l2 === 2 ? `\u2220${letters}` : `${letters[1]}${letters[2]}`;
      add(topics[11], l2, k2, ask, res, l2 === 1 ? [letters[0], letters[2], "\u05D0\u05D9\u05DF \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3"] : l2 === 2 ? [`\u2220${letters[1]}${letters[0]}${letters[2]}`, `\u2220${letters[0]}${letters[2]}${letters[1]}`, `\u2220${letters[2]}${letters[0]}${letters[1]}`] : [`${letters[0]}${letters[2]}`, `${letters[2]}${letters[1]}`, `${letters[0]}${letters[1]}`], "\u05D1\u05E1\u05D9\u05DE\u05D5\u05DF \u05D1\u05DF \u05E9\u05DC\u05D5\u05E9 \u05D0\u05D5\u05EA\u05D9\u05D5\u05EA, \u05D4\u05D0\u05D5\u05EA \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9\u05EA \u05D4\u05D9\u05D0 \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3. \u05D1\u05E7\u05E8\u05DF, \u05D4\u05D0\u05D5\u05EA \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D4 \u05D4\u05D9\u05D0 \u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05DE\u05D5\u05E6\u05D0.", `\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D5\u05D0 ${letters[1]}. ${l2 === 3 ? "\u05D4\u05E7\u05E8\u05DF \u05D4\u05DE\u05D1\u05D5\u05E7\u05E9\u05EA \u05DE\u05EA\u05D7\u05D9\u05DC\u05D4 \u05D1\u05D5 \u05D5\u05E2\u05D5\u05D1\u05E8\u05EA \u05D3\u05E8\u05DA " + letters[2] : ""}`, { kind: "angle", ang: { p: 50 + (kk * 23 + l2 * 11 + C * 7) % 80, L: [letters[0], letters[1], letters[2]], cap: "\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA " + letters } });
      const PARTS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89];
      const part = C === 0 ? 10 + 2 * kk + 5 * l2 : PARTS[(l2 - 1) * 9 + (kk + C * 3) % 9];
      add(topics[12], l2, k2, `\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4 \u05D7\u05D5\u05DC\u05E7\u05D4 \u05DC\u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA. \u05D0\u05D7\u05EA \u05DE\u05D4\u05DF \u05D1\u05EA ${part} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4?`, `${90 - part}\xB0`, [`${90 + part}\xB0`, `${part}\xB0`, "90\xB0"], "\u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4 \u05D4\u05D5\u05D0 90 \u05DE\u05E2\u05DC\u05D5\u05EA. \u05E1\u05DB\u05D5\u05DD \u05E9\u05E0\u05D9 \u05D4\u05D7\u05DC\u05E7\u05D9\u05DD \u05D4\u05D5\u05D0 90.", `\u05DE\u05E9\u05DC\u05D9\u05DE\u05D9\u05DD \u05D0\u05EA ${part} \u05DC\u05BE90, \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${90 - part} \u05DE\u05E2\u05DC\u05D5\u05EA.`, { kind: "angle", ang: { p: 90, d: part, L: ["A", "B", "C"], inner: "D", l1: "?", l2: part + "\xB0", right: true, cap: "\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4 \u05E9\u05D4\u05E7\u05E8\u05DF BD \u05D7\u05D9\u05DC\u05E7\u05D4 \u05DC\u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD" } });
      const total = 40 + 2 * kk + 30 * (l2 - 1);
      const half = 25 + (kk * 7 + l2 * 13 + 11 * C) % 65;
      if (C === 0) add(topics[13], l2, k2, "\u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD?", `${total / 2}\xB0`, [`${total}\xB0`, `${total / 2 + 10}\xB0`, `${total + 20}\xB0`], "\u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05D7\u05DC\u05E7 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA.", `\u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D5\u05E1\u05DB\u05D5\u05DE\u05DF ${total} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DB\u05DC \u05D0\u05D7\u05EA \u05DE\u05D4\u05DF \u05D1\u05EA ${total / 2} \u05DE\u05E2\u05DC\u05D5\u05EA.`, { kind: "angle", ang: { p: total, d: total / 2, L: ["A", "B", "C"], inner: "D", l1: "?", l2: "?", ticks: true, cap: "\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC \u05D1\u05EA " + total + "\xB0 \u05D5\u05D4\u05E7\u05E8\u05DF BD \u05D7\u05D5\u05E6\u05D4 \u05D0\u05D5\u05EA\u05D4" }, total, data: [`\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 ABC \u05D4\u05D9\u05D0 \u05D1\u05EA ${total} \u05DE\u05E2\u05DC\u05D5\u05EA.`, "\u05D4\u05E7\u05E8\u05DF BD \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05EA\u05D5\u05DA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC \u05D5\u05D7\u05D5\u05E6\u05D4 \u05D0\u05D5\u05EA\u05D4: \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ABD \u05D5\u05BEDBC \u05E9\u05D5\u05D5\u05EA."] });
      else add(topics[13], l2, k2, `\u05D4\u05E7\u05E8\u05DF BD \u05D7\u05D5\u05E6\u05D4 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D1\u05EA ${half} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 ABC?`, `${2 * half}\xB0`, [`${half}\xB0`, `${2 * half + 10}\xB0`, `${2 * half - 10}\xB0`], "\u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05D7\u05DC\u05E7 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA.", `\u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D5\u05DB\u05DC \u05D0\u05D7\u05EA \u05D1\u05EA ${half} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05D5\u05EA\u05DF \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${2 * half} \u05DE\u05E2\u05DC\u05D5\u05EA.`, { kind: "angle", ang: { p: 2 * half, d: half, L: ["A", "B", "C"], inner: "D", l1: "?", l2: "?", ticks: true, cap: "\u05D4\u05E7\u05E8\u05DF BD \u05D7\u05D5\u05E6\u05D4 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC, \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D1\u05EA " + half + "\xB0" }, total: 2 * half, data: ["\u05D4\u05E7\u05E8\u05DF BD \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05EA\u05D5\u05DA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC \u05D5\u05D7\u05D5\u05E6\u05D4 \u05D0\u05D5\u05EA\u05D4: \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ABD \u05D5\u05BEDBC \u05E9\u05D5\u05D5\u05EA.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D1\u05EA ${half} \u05DE\u05E2\u05DC\u05D5\u05EA.`] });
      const v2 = 15 + kk * 2 + l2 * 7 + C, w = 20 + kk + l2 * 9 + 2 * C;
      add(topics[14], l2, k2, `\u05D4\u05E7\u05E8\u05DF BD \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05EA\u05D5\u05DA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D1\u05EA ${v2} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC \u05D1\u05EA ${w} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 ABC?`, `${v2 + w}\xB0`, [`${v2 + w + 10}\xB0`, `${Math.abs(v2 - w)}\xB0`, `${v2}\xB0`], "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DC\u05DC\u05D0 \u05D7\u05E4\u05D9\u05E4\u05D4 \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D9\u05D7\u05D3 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4.", `\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD ${v2} \u05D5\u05BE${w}, \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC\u05DE\u05D4 \u05D1\u05EA ${v2 + w} \u05DE\u05E2\u05DC\u05D5\u05EA.`, { kind: "angle", ang: { p: v2 + w, d: w, L: ["A", "B", "C"], inner: "D", l1: v2 + "\xB0", l2: w + "\xB0", u: "ABC", cap: "\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 ABC \u05DE\u05E1\u05D5\u05DE\u05E0\u05EA \u05D1\u05BE?" } });
      const whole = C === 0 ? 80 + kk * 2 + l2 * 8 : 81 + kk * 2 + l2 * 8 + 2 * C, piece = 20 + kk + l2 * 4 + C;
      add(topics[15], l2, k2, `\u05D4\u05E7\u05E8\u05DF BD \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05EA\u05D5\u05DA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABC. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 ABC \u05D1\u05EA ${whole} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D1\u05EA ${piece} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC?`, `${whole - piece}\xB0`, [`${whole + piece}\xB0`, `${whole - piece + 10}\xB0`, `${piece}\xB0`], "\u05D2\u05D5\u05D3\u05DC \u05D4\u05D7\u05DC\u05E7 \u05D4\u05D7\u05E1\u05E8 \u05D4\u05D5\u05D0 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 \u05E4\u05D7\u05D5\u05EA \u05D2\u05D5\u05D3\u05DC \u05D4\u05D7\u05DC\u05E7 \u05D4\u05D9\u05D3\u05D5\u05E2.", `\u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4, ${whole} \u05DE\u05E2\u05DC\u05D5\u05EA, \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD ${piece} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${whole - piece} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D6\u05D4\u05D5 \u05D4\u05E4\u05E8\u05E9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA, \u05DC\u05D0 \u05D7\u05D9\u05E1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD.`, { kind: "angle", ang: { p: whole, d: whole - piece, L: ["A", "B", "C"], inner: "D", l1: piece + "\xB0", l2: "?", cap: "\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 ABC \u05D1\u05EA " + whole + "\xB0" } });
    }
    {
    const w2 = (t) => typeof t === "string" ? t.replace(/(\u2220[A-Z]{3}\s*=\s*-?\d+\u00B0)|(-?\d+\u00B0)/g, (mm) => ltr(mm)).replace(/\([^()]*[A-Za-z0-9][^()]*\)/g, (mm) => ltr(mm)) : t;
    const add2 = (topic, l2, k2, text, answer, dis, hint, explain, extra) => {
      const raw = answer.replace(/[\u2066\u2069]/g, "").replace("\u2212", "-");
      const mm = /^(-?\d+)(\u00B0| \u05E1\u05F4\u05DE)?$/.exec(raw);
      let ds = dis.filter((x, i, a) => x !== answer && a.indexOf(x) === i);
      if (mm) {
        const n0 = +mm[1], suf = mm[2];
        const offs = suf ? [10, -10, 20, -20, 5, -5, 30] : [2, -2, 1, -1, 3, -3, 4, 10, -4];
        for (const o of offs) {
          if (ds.length >= 3) break;
          const v = n0 + o;
          if (suf && (v <= 0 || (suf === "\u00B0" && v >= 360))) continue;
          const str = suf ? v + suf : fmt(v);
          if (str !== answer && !ds.includes(str)) ds.push(str);
        }
      }
      add(topic, l2, k2, w2(text), w2(answer), ds.map(w2), w2(hint), w2(explain), extra);
    };
    const term = (n) => n < 0 ? `(${num(n)})` : String(n);
    const dg = (n) => `${n}\u00B0`;
    const pick = (arr, i) => arr[((i % arr.length) + arr.length) % arr.length];
    const cm = (v, ws) => v;
    for (let l2 = 1; l2 <= 4; l2++) for (let k2 = 0; k2 < 24; k2++) {
      const kk = cycle === 0 ? k2 : Math.floor(rng() * 24);
      const S = kk + C * 5;
      // ---- 16: \u05D4\u05E8\u05D7\u05D1\u05EA \u05DE\u05E2\u05E8\u05DB\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD
      {
        const R3 = l2 === 1 ? 5 : l2 === 2 ? 8 : 12;
        let x = (S * 3 + l2) % R3 + 1, y2 = (S * 5 + 2 * l2 + 1) % R3 + 1;
        const sg = [[1, 1], [-1, 1], [-1, -1], [1, -1]][(S + l2) % 4];
        x *= sg[0]; y2 *= sg[1];
        const t = (kk + l2) % 4;
        const quad = (px, py) => px > 0 && py > 0 ? "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF" : px < 0 && py > 0 ? "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05E0\u05D9" : px < 0 && py < 0 ? "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9" : "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9";
        const Q = ["\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF", "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05E0\u05D9", "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9", "\u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9"];
        if (t === 0) {
          const onAxis = l2 === 3 && kk % 6 === 0;
          if (onAxis) {
            const onX = kk % 12 === 0;
            const pt = onX ? [x, 0] : [0, y2];
            add2(topics[16], l2, k2, "\u05D4\u05D9\u05DB\u05DF \u05E0\u05DE\u05E6\u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A?", onX ? "\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEx" : "\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEy", [onX ? "\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEy" : "\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEx", "\u05D1\u05EA\u05D5\u05DA \u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF", "\u05D1\u05EA\u05D5\u05DA \u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9"], "\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEx \u05D4\u05D9\u05D0 \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05E9\u05DC\u05D4 \u05D4\u05D5\u05D0 0. \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEy \u05D4\u05D9\u05D0 \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEx \u05E9\u05DC\u05D4 \u05D4\u05D5\u05D0 0.", `\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05DD ${xy(pt[0], pt[1])}. ${onX ? "\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D9\u05D0 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEx." : "\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEx \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D9\u05D0 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEy."} \u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D0\u05D9\u05E0\u05D4 \u05E9\u05D9\u05D9\u05DB\u05EA \u05DC\u05D0\u05E3 \u05E8\u05D1\u05D9\u05E2.`, { kind: "point", point: pt });
          } else {
            add2(topics[16], l2, k2, "\u05D1\u05D0\u05D9\u05D6\u05D4 \u05E8\u05D1\u05D9\u05E2 \u05E0\u05DE\u05E6\u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A?", quad(x, y2), Q.filter((q3) => q3 !== quad(x, y2)), "\u05D4\u05E8\u05D1\u05D9\u05E2\u05D9\u05DD \u05DE\u05DE\u05D5\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3 \u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E9\u05E2\u05D5\u05DF, \u05DE\u05D9\u05DE\u05D9\u05DF \u05DC\u05DE\u05E2\u05DC\u05D4: \u05E8\u05D0\u05E9\u05D5\u05DF (+,+), \u05E9\u05E0\u05D9 (\u2212,+), \u05E9\u05DC\u05D9\u05E9\u05D9 (\u2212,\u2212), \u05E8\u05D1\u05D9\u05E2\u05D9 (+,\u2212).", `\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 ${xy(x, y2)}: x ${x > 0 ? "\u05D7\u05D9\u05D5\u05D1\u05D9" : "\u05E9\u05DC\u05D9\u05DC\u05D9"} \u05D5\u05BEy ${y2 > 0 ? "\u05D7\u05D9\u05D5\u05D1\u05D9" : "\u05E9\u05DC\u05D9\u05DC\u05D9"}. \u05DC\u05DB\u05DF \u05D4\u05D9\u05D0 \u05D1${quad(x, y2)}.`, { kind: "point", point: [x, y2] });
          }
        } else if (t === 1) {
          add2(topics[16], l2, k2, "\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A' \u05D4\u05D9\u05D0 \u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E9\u05DC A \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEx. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 A'?", xy(x, -y2), [xy(-x, y2), xy(-x, -y2), xy(y2, x)], "\u05D1\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEx \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05D5\u05D1\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9 \u05E9\u05DC \u05D4\u05E6\u05D9\u05E8. \u05DE\u05E8\u05D7\u05E7\u05D4 \u05DE\u05D4\u05E6\u05D9\u05E8 \u05E0\u05E9\u05D0\u05E8 \u05D6\u05D4\u05D4.", `\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEx \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC y \u05D5\u05E9\u05D5\u05DE\u05E8\u05EA \u05E2\u05DC x. \u05DE\u05BE${xy(x, y2)} \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${xy(x, -y2)}.`, { kind: "point", point: [x, y2] });
        } else if (t === 2) {
          if (l2 === 3 && kk % 2 === 0) {
            add2(topics[16], l2, k2, "\u05DE\u05E1\u05EA\u05DB\u05DC\u05D9\u05DD \u05E2\u05DC \u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E9\u05DC A \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEx, \u05D5\u05D0\u05D7\u05E8 \u05DB\u05DA \u05E2\u05DC \u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D1\u05E1\u05D5\u05E3?", xy(-x, -y2), [xy(x, -y2), xy(-x, y2), xy(x, y2)], "\u05DE\u05D1\u05E6\u05E2\u05D9\u05DD \u05DB\u05DC \u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05D1\u05E0\u05E4\u05E8\u05D3, \u05D0\u05D7\u05EA \u05D0\u05D7\u05E8\u05D9 \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4.", `\u05D0\u05D7\u05E8\u05D9 \u05D4\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEx \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${xy(x, -y2)}. \u05D0\u05D7\u05E8\u05D9 \u05D4\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy \u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC x \u05D5\u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${xy(-x, -y2)}.`, { kind: "point", point: [x, y2] });
          } else {
            add2(topics[16], l2, k2, "\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A' \u05D4\u05D9\u05D0 \u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E9\u05DC A \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 A'?", xy(-x, y2), [xy(x, -y2), xy(-x, -y2), xy(y2, x)], "\u05D1\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05D5\u05D1\u05E8\u05EA \u05DC\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9 \u05E9\u05DC \u05D4\u05E6\u05D9\u05E8. \u05DE\u05E8\u05D7\u05E7\u05D4 \u05DE\u05D4\u05E6\u05D9\u05E8 \u05E0\u05E9\u05D0\u05E8 \u05D6\u05D4\u05D4.", `\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC x \u05D5\u05E9\u05D5\u05DE\u05E8\u05EA \u05E2\u05DC y. \u05DE\u05BE${xy(x, y2)} \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD ${xy(-x, y2)}.`, { kind: "point", point: [x, y2] });
          }
        } else {
          const a1 = (S * 2 + l2) % R3 + 1, b1 = (S * 3 + 3 * l2 + 2) % R3 + 1;
          const xa = a1 * (l2 > 1 && kk % 2 ? -1 : 1), xb = xa + (l2 === 1 ? b1 : -Math.sign(xa || 1) * 0 + b1) * 1;
          const yy0 = (kk % 3 === 0 ? -1 : 1) * (kk % 5 + 1);
          if (kk % 2 === 0) {
            const d0 = Math.abs(xb - xa);
            add2(topics[16], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A ${xy(xa, yy0)} \u05D5\u05BEB ${xy(xb, yy0)} \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5 \u05D0\u05D5\u05E4\u05E7\u05D9. \u05DE\u05D4 \u05D4\u05DE\u05E8\u05D7\u05E7 \u05D1\u05D9\u05DF A \u05DC\u05BEB?`, String(d0), [String(Math.abs(xa) + Math.abs(xb) === d0 ? d0 + 1 : Math.abs(xa) + Math.abs(xb)), String(d0 + 1), String(Math.abs(xa - xb) - 1 || d0 + 2)], "\u05DB\u05E9\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5 \u05D0\u05D5\u05E4\u05E7\u05D9, \u05D4\u05DE\u05E8\u05D7\u05E7 \u05D4\u05D5\u05D0 \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05BEx. \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D8\u05DF \u05DE\u05D4\u05D2\u05D3\u05D5\u05DC.", `\u05D4\u05DE\u05E8\u05D7\u05E7 \u05D4\u05D5\u05D0 ${Math.max(xa, xb)} \u05E4\u05D7\u05D5\u05EA ${term(Math.min(xa, xb))}, \u05DB\u05DC\u05D5\u05DE\u05E8 ${d0}. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05E1\u05E4\u05D5\u05E8 \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E2\u05DC \u05D4\u05E6\u05D9\u05E8.`, { kind: "point", point: [xa, yy0], pts: [[xa, yy0, "A"], [xb, yy0, "B"]] });
          } else {
            const ya = (S % R3 + 1) * (l2 > 1 && kk % 3 === 1 ? -1 : 1), yb = ya + (l2 === 1 ? 3 : l2 === 2 ? 5 : 8) + kk % 3;
            const xx0 = (kk % 4 + 1) * (kk % 3 === 2 ? -1 : 1);
            const xr = xx0 + 2 + kk % 4 + l2;
            add2(topics[16], l2, k2, `\u05E9\u05DC\u05D5\u05E9\u05D4 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05DD \u05E9\u05DC \u05DE\u05DC\u05D1\u05DF \u05E9\u05E6\u05DC\u05E2\u05D5\u05EA\u05D9\u05D5 \u05DE\u05E7\u05D1\u05D9\u05DC\u05D5\u05EA \u05DC\u05E6\u05D9\u05E8\u05D9\u05DD \u05D4\u05DD ${xy(xx0, ya)}, ${xy(xr, ya)} \u05D5\u05BE${xy(xr, yb)}. \u05DE\u05D4\u05D5 \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9?`, xy(xx0, yb), [xy(yb, xx0), xy(xr, ya), xy(xx0, ya + 1)], "\u05D1\u05E6\u05DC\u05E2\u05D5\u05EA \u05DE\u05E7\u05D1\u05D9\u05DC\u05D5\u05EA \u05DC\u05E6\u05D9\u05E8\u05D9\u05DD, \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9 \u05DC\u05D5\u05E7\u05D7 x \u05DE\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D0\u05D7\u05D3 \u05D5\u05BEy \u05DE\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D0\u05D7\u05E8.", `\u05E9\u05E0\u05D9 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05D1\u05E2\u05DC\u05D9 \u05D0\u05D5\u05EA\u05D5 x: ${num(xx0)}. \u05E9\u05E0\u05D9 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05DD \u05DC\u05DE\u05E2\u05DC\u05D4 \u05D1\u05E2\u05DC\u05D9 \u05D0\u05D5\u05EA\u05D5 y: ${num(yb)}. \u05DC\u05DB\u05DF \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9 \u05D4\u05D5\u05D0 ${xy(xx0, yb)}.`, { kind: "point", point: [xx0, ya], pts: [[xx0, ya, "A"], [xr, ya, "B"], [xr, yb, "C"]] });
          }
        }
      }
      // ---- 17: \u05D7\u05D9\u05E1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD
      {
        const m = l2 === 1 ? 9 : l2 === 2 ? 15 : 25;
        let a = (S * 3 + l2) % m + 1, b = (S * 5 + 2 * l2) % m + 1;
        if (a === b) b = b % m + 1;
        let A = a, B = b;
        if (l2 === 1) { if (kk % 2 === 0 && a > b) { A = b; B = a; } }
        else { const v = kk % 3; if (v === 0) B = -b; else if (v === 1) { A = -a; } else { A = -a; B = -b; } }
        if (l2 === 3 && kk % 4 === 0) {
          const c = (S * 7) % 9 + 1;
          const res = A - B - c;
          add2(topics[17], l2, k2, "\u05D7\u05E9\u05D1\u05D5 \u05D0\u05EA \u05D4\u05E2\u05E8\u05DA \u05E9\u05DC \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9.", fmt(res), [fmt(A + B - c), fmt(A - B + c), fmt(-res)], "\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF. \u05DB\u05DC \u05D7\u05D9\u05E1\u05D5\u05E8 \u05D4\u05D5\u05D0 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9.", `${num(A)} \u2212 ${term(B)} = ${num(A - B)}. \u05D0\u05D7\u05E8 \u05DB\u05DA ${num(A - B)} \u2212 ${c} = ${num(res)}.`, { math: `${num(A)} \u2212 ${term(B)} \u2212 ${c} = ?` });
        } else {
          const res = A - B;
          add2(topics[17], l2, k2, "\u05D7\u05E9\u05D1\u05D5 \u05D0\u05EA \u05D4\u05D4\u05E4\u05E8\u05E9.", fmt(res), [fmt(A + B), fmt(B - A), fmt(-(A + B))], "\u05D7\u05D9\u05E1\u05D5\u05E8 \u05D4\u05D5\u05D0 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9. \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05E8\u05D2\u05D9\u05DC \u05DB\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E4\u05D5\u05EA\u05E8\u05D9\u05DD.", `${num(A)} \u2212 ${term(B)} = ${num(A)} + ${term(-B)} = ${num(res)}.`, { math: l2 === 1 ? `${num(A)} \u2212 ${term(B)} = ?` : `${num(A)} \u2212 ${term(B)} = ?` });
        }
      }
      // ---- 18: \u05DB\u05EA\u05D9\u05D1\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD \u05DC\u05DC\u05D0 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD
      {
        const nTerms = l2 === 1 ? 2 : l2 === 2 ? 3 : 4;
        const vals = [], sgs = [], ops = [];
        for (let i = 0; i < nTerms; i++) {
          vals.push((S * (3 + i) + l2 * 2 + i * 5) % 9 + 1);
          sgs.push(((S >> i) + i + l2) % 2 === 0 ? 1 : -1);
          ops.push(((S >> (i + 1)) + i) % 2 === 0 ? 1 : -1);
        }
        const show = (i) => i === 0 ? (sgs[0] < 0 ? `(\u2212${vals[0]})` : `${vals[0]}`) : ` ${ops[i] > 0 ? "+" : "\u2212"} ${sgs[i] < 0 ? `(\u2212${vals[i]})` : `(+${vals[i]})`}`;
        const orig = vals.map((_3, i) => show(i)).join("");
        const eff = (i) => i === 0 ? sgs[0] : sgs[i] * ops[i];
        const write = (flip) => vals.map((v2, i) => {
          let s0 = eff(i);
          if (flip.includes(i)) s0 = -s0;
          return i === 0 ? (s0 < 0 ? `\u2212${v2}` : `${v2}`) : ` ${s0 < 0 ? "\u2212" : "+"} ${v2}`;
        }).join("");
        const ansS = ltr(write([]));
        const flips = [[nTerms - 1], [1], [0], [0, nTerms - 1], [1, nTerms - 1]].map((f) => ltr(write(f))).filter((s0) => s0 !== ansS);
        const total = vals.reduce((s0, v2, i) => s0 + eff(i) * v2, 0);
        if (kk % 3 === 2) {
          const f2 = [[nTerms - 1], [0], [1], [0, 1]].map((f) => fmt(vals.reduce((s0, v2, i) => s0 + (f.includes(i) ? -eff(i) : eff(i)) * v2, 0))).filter((s0) => s0 !== fmt(total));
          add2(topics[18], l2, k2, "\u05D4\u05D1\u05D9\u05D8\u05D5\u05D9 \u05DB\u05EA\u05D5\u05D1 \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD. \u05DE\u05D4 \u05E2\u05E8\u05DB\u05D5?", fmt(total), f2, "\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF. \u05E1\u05D9\u05DE\u05DF \u05DC\u05E4\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05DE\u05E6\u05D9\u05D9\u05DF \u05D0\u05DD \u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05D0\u05D5 \u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5.", `${write([]).trim()} = ${num(total)}.`, { math: write([]) + " = ?" });
        } else {
          add2(topics[18], l2, k2, "\u05D0\u05D9\u05DA \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9 \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD?", ansS, flips, "\u05E4\u05D5\u05EA\u05D7\u05D9\u05DD \u05DB\u05DC \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD. \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D5\u05D0 \u05D7\u05D9\u05E1\u05D5\u05E8. \u05D7\u05D9\u05E1\u05D5\u05E8 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D5\u05D0 \u05D7\u05D9\u05D1\u05D5\u05E8.", `\u05DC\u05E4\u05E0\u05D9 \u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E0\u05E9\u05D0\u05E8 \u05E1\u05D9\u05DE\u05DF \u05D0\u05D7\u05D3: ${vals.map((v2, i) => i === 0 ? (sgs[0] < 0 ? "\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E9\u05DC\u05D9\u05DC\u05D9" : "\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9") : `${ops[i] > 0 ? "+" : "\u2212"}(${sgs[i] < 0 ? "\u2212" : "+"}) \u05E0\u05D5\u05EA\u05DF ${eff(i) < 0 ? "\u2212" : "+"}`).join("; ")}. \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4: ${write([]).trim()}.`, { math: orig });
        }
      }
      // ---- 19: \u05DB\u05E4\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD
      {
        const m = l2 === 1 ? 5 : l2 === 2 ? 9 : 12;
        const a = (S * 3 + l2) % m + 2, b = (S * 5 + 2 * l2) % m + 2;
        const bp = (n) => ltr(n < 0 ? `(\u2212${Math.abs(n)})` : `(+${n})`);
        const pr = (x, y) => ltr(`${x < 0 ? `(\u2212${Math.abs(x)})` : `(+${x})`} \u00B7 ${y < 0 ? `(\u2212${Math.abs(y)})` : `(+${y})`}`);
        const basic19 = (A, B) => {
          const res = A * B;
          add2(topics[19], l2, k2, "\u05D7\u05E9\u05D1\u05D5.", fmt(res), [fmt(-res), fmt(A + B), fmt(Math.abs(A) - Math.abs(B))], "\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD \u05D5\u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF: \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9.", `${Math.abs(A)} \u00D7 ${Math.abs(B)} = ${Math.abs(res)}. ${(A < 0) !== (B < 0) ? "\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" : "\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA"}: ${num(res)}.`, { math: `${term(A)} \u00D7 ${term(B)} = ?` });
        };
        let t19 = kk % 12;
        if (l2 === 1 && (t19 === 8 || t19 === 11)) t19 = 0;
        if (t19 === 0 || t19 === 6) {
          if (t19 === 0) { if (kk % 2) basic19(a, -b); else basic19(-a, b); }
          else basic19(-a, -b);
        } else if (t19 === 1) {
          const w = (kk + l2) % 3, A = (kk % 2 ? -1 : 1) * (a + 3);
          const f = w === 0 ? 0 : w === 1 ? 1 : -1;
          const fd = w === 0 ? "0" : w === 1 ? "(+1)" : "(\u22121)";
          const res = A * f;
          add2(topics[19], l2, k2, "\u05D7\u05E9\u05D1\u05D5.", fmt(res), [fmt(A), fmt(-A), "0", fmt(A + 1)].filter((x) => x !== fmt(res)), w === 0 ? "\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D1\u05BE0 \u05D4\u05D9\u05D0 0." : w === 1 ? "\u05DB\u05E4\u05DC \u05D1\u05BE(+1) \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8." : "\u05DB\u05E4\u05DC \u05D1\u05BE(\u22121) \u05DE\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05E1\u05E4\u05E8.", w === 0 ? `${num(A)} \u00D7 0 = 0, \u05DB\u05D9 \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D1\u05BE0 \u05D4\u05D9\u05D0 \u05EA\u05DE\u05D9\u05D3 0.` : w === 1 ? `${num(A)} \u00D7 (+1) = ${num(A)}. \u05D4\u05DE\u05E1\u05E4\u05E8 \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4.` : `${num(A)} \u00D7 (\u22121) = ${num(-A)}. \u05D4\u05E1\u05D9\u05DE\u05DF \u05DE\u05EA\u05D4\u05E4\u05DA.`, { math: `${term(A)} \u00D7 ${fd} = ?` });
        } else if (t19 === 2) {
          const d1 = ((S % 37) + 11) / 10, d2 = (S % 700) + 101;
          const sv = kk % 3;
          const txt = sv === 0 ? `${ltr("(+" + d1.toFixed(1) + ")")} \u00B7 ${ltr("(\u2212" + d2 + ")")}` : sv === 1 ? `${ltr("(\u2212" + d1.toFixed(1) + ")")} \u00B7 ${ltr("(+" + d2 + ")")}` : `${ltr("(\u2212" + d1.toFixed(1) + ")")} \u00B7 ${ltr("(\u2212" + d2 + ")")}`;
          const sgn = sv === 2 ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA";
          add2(topics[19], l2, k2, `\u05DE\u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1 \u05D0\u05EA \u05E2\u05E8\u05DB\u05D4, \u05DE\u05D4\u05D5 \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 ${txt} ?`, sgn, [sgn === "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", "\u05E9\u05D5\u05D5\u05D4 0", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA \u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1"], "\u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05E2\u05DC\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05E2\u05DC\u05D9 \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA. \u05DC\u05D0 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D7\u05E9\u05D1 \u05D0\u05EA \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E2\u05E6\u05DE\u05D4.", `${sv === 2 ? "\u05E9\u05E0\u05D9 \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DB\u05DC\u05D5\u05DE\u05E8 \u05D1\u05E2\u05DC\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF" : "\u05DC\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD"}, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 ${sgn}.`);
        } else if (t19 === 3) {
          const A = (kk % 2 ? -1 : 1) * a, B = (kk + l2) % 3 === 0 ? -b : b;
          const left = (kk + 1) % 2 === 0;
          add2(topics[19], l2, k2, "\u05DE\u05D4 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D7\u05E1\u05E8?", fmt(B), [fmt(-B), fmt(A), fmt(B + 2)], "\u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05DC\u05E7\u05D9 \u05D4\u05DB\u05D5\u05E4\u05DC \u05D4\u05D9\u05D3\u05D5\u05E2 \u05E0\u05D5\u05EA\u05E0\u05EA \u05D0\u05EA \u05D4\u05DB\u05D5\u05E4\u05DC \u05D4\u05D7\u05E1\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DB\u05DC \u05EA\u05E9\u05D5\u05D1\u05D4: \u05DC\u05DB\u05E4\u05D5\u05DC \u05D5\u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05DD \u05DE\u05EA\u05E7\u05D1\u05DC\u05EA \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4.", `${num(A * B)} \u00F7 ${num(A)} = ${num(B)}. \u05D1\u05D3\u05D9\u05E7\u05D4: ${num(A)} \u00D7 ${term(B)} = ${num(A * B)}.`, { math: left ? `${term(A)} \u00D7 \u25A1 = ${num(A * B)}` : `\u25A1 \u00D7 ${term(A)} = ${num(A * B)}` });
        } else if (t19 === 4) {
          const a0 = a + 1, b0 = b + 2, P = a0 * b0;
          add2(topics[19], l2, k2, `\u05D0\u05D9\u05D6\u05D4 \u05D6\u05D5\u05D2 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05E4\u05DC\u05EA\u05D5 ${bp(-P)} ?`, pr(a0, -b0), [pr(-a0, -b0), pr(a0, b0), pr(a0 + 1, -b0)], "\u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA, \u05DC\u05DB\u05DF \u05DC\u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05E9\u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD \u05E0\u05DB\u05D5\u05E0\u05D9\u05DD.", `${pr(a0, -b0)} = ${bp(-P)}. \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA, \u05D5\u05BE${a0} \u00D7 ${b0} = ${P}.`);
        } else if (t19 === 5) {
          const X = 100 * (2 + (S % 6)), k = 2 + (kk % 3);
          if (l2 === 1) {
            add2(topics[19], l2, k2, `\u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D1\u05E0\u05E7 \u05E9\u05DC \u05D3\u05E0\u05D4 \u05D9\u05E9 \u05D7\u05D5\u05D1 \u05E9\u05DC ${X} \u05E9\u05F4\u05D7. \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF?`, fmt(-X), [fmt(X), fmt(-X + 100), fmt(-X - 100)], "\u05D7\u05D5\u05D1 \u05DC\u05D1\u05E0\u05E7 \u05E0\u05DB\u05EA\u05D1 \u05DB\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9, \u05DB\u05D9 \u05D6\u05D4 \u05DB\u05E1\u05E3 \u05E9\u05D7\u05E1\u05E8 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF.", `\u05D7\u05D5\u05D1 \u05E9\u05DC ${X} \u05E9\u05F4\u05D7 \u05E0\u05DB\u05EA\u05D1 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05DE\u05DB\u05D5\u05D5\u05DF: ${num(-X)}.`);
          } else {
            const res = -X * k;
            add2(topics[19], l2, k2, `\u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D1\u05E0\u05E7 \u05E9\u05DC \u05D3\u05E0\u05D4 \u05D9\u05E9 \u05D7\u05D5\u05D1 \u05E9\u05DC ${X} \u05E9\u05F4\u05D7. \u05DE\u05EA\u05D1\u05E8\u05E8 \u05E9\u05D4\u05D7\u05D5\u05D1 \u05D2\u05D3\u05D5\u05DC \u05E4\u05D9 ${k} \u05DE\u05DE\u05D4 \u05E9\u05D7\u05E9\u05D1\u05D4. \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF?`, fmt(res), [fmt(-X), fmt(X * k), fmt(res + X)], "\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D5\u05D1 \u05DB\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9, \u05D5\u05D0\u05D6 \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D1\u05D2\u05D5\u05E8\u05DD \u05D4\u05D2\u05D9\u05D3\u05D5\u05DC.", `\u05D4\u05D7\u05D5\u05D1 \u05D4\u05D5\u05D0 ${num(-X)}. \u05E4\u05D9 ${k}: ${num(-X)} \u00D7 ${k} = ${num(res)}.`, { math: `${term(-X)} \u00D7 ${k} = ?` });
          }
        } else if (t19 === 7) {
          const nNeg = 3 + (kk % 5), nPos = 1 + (S % 3);
          const withZero = l2 === 3 && kk % 2 === 0;
          const sgn = withZero ? "\u05E9\u05D5\u05D5\u05D4 0" : nNeg % 2 === 0 ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA";
          add2(topics[19], l2, k2, `\u05D1\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D9\u05E9 ${nNeg} \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D5\u05BE${nPos} \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD${withZero ? ", \u05D5\u05D0\u05D7\u05D3 \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05D5\u05D0 0" : ""}. \u05DE\u05D4\u05D5 \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4?`, sgn, [withZero ? "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" : sgn === "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", withZero ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05D5\u05D5\u05D4 0", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA"], withZero ? "\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05D1\u05D4 \u05D0\u05D7\u05D3 \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05D5\u05D0 0 \u05E9\u05D5\u05D5\u05D4 \u05EA\u05DE\u05D9\u05D3 \u05DC\u05BE0." : "\u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05E8\u05E7 \u05D0\u05EA \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD: \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05E0\u05D5\u05EA\u05DF \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA, \u05DE\u05E1\u05E4\u05E8 \u05D0\u05D9\u05BE\u05D6\u05D5\u05D2\u05D9 \u05E0\u05D5\u05EA\u05DF \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA. \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF.", withZero ? "\u05D0\u05D7\u05D3 \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05D5\u05D0 0, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05DB\u05D5\u05DC\u05D4 0." : `\u05D9\u05E9 ${nNeg} \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D5\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 ${nNeg % 2 === 0 ? "\u05D6\u05D5\u05D2\u05D9" : "\u05D0\u05D9\u05BE\u05D6\u05D5\u05D2\u05D9"}, \u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 ${sgn}.`);
        } else if (t19 === 8) {
          const ST = [
            ["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05DC\u05D5\u05E9\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA", "\u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3", "\u05DB\u05DC \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD, \u05D0\u05D9\u05DF \u05D0\u05E4\u05D9\u05DC\u05D5 \u05D2\u05D5\u05E8\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D0\u05D7\u05D3, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05EA\u05DE\u05D9\u05D3."],
            ["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05DC\u05D5\u05E9\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA", "\u05E9\u05D2\u05D5\u05D9\u05D4 \u05EA\u05DE\u05D9\u05D3", "\u05E9\u05DC\u05D5\u05E9\u05D4 \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05DD \u05DE\u05E1\u05E4\u05E8 \u05D0\u05D9\u05BE\u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA \u05EA\u05DE\u05D9\u05D3."],
            ["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05D0\u05E8\u05D1\u05E2\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", "\u05E9\u05D2\u05D5\u05D9\u05D4 \u05EA\u05DE\u05D9\u05D3", "\u05D0\u05E8\u05D1\u05E2\u05D4 \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05DD \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05EA\u05DE\u05D9\u05D3."],
            ["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05DC\u05D5\u05E9\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05D9\u05D0 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", "\u05E0\u05DB\u05D5\u05E0\u05D4 \u05D1\u05DE\u05E7\u05E8\u05D9\u05DD \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD", "\u05DC\u05DE\u05E9\u05DC (\u22121) \u00B7 (\u22122) \u00B7 (\u22123) = \u22126 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA, \u05D0\u05D1\u05DC (\u22121) \u00B7 (\u22122) \u00B7 (+3) = +6 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05EA\u05DC\u05D5\u05D9 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD."],
            ["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05DB\u05DC \u05D0\u05D7\u05D3 \u05DE\u05D4\u05DD", "\u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3", "\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA, \u05D5\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9."],
            ["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D4\u05DD", "\u05E0\u05DB\u05D5\u05E0\u05D4 \u05D1\u05DE\u05E7\u05E8\u05D9\u05DD \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD", "\u05DC\u05DE\u05E9\u05DC 3 \u00B7 4 = 12 \u05D2\u05D3\u05D5\u05DC \u05DE\u05BE7, \u05D0\u05D1\u05DC 3 \u00B7 1 = 3 \u05E7\u05D8\u05DF \u05DE\u05BE4. \u05EA\u05DC\u05D5\u05D9 \u05D1\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD."]
          ];
          const st = ST[(kk + l2) % 6];
          add2(topics[19], l2, k2, `\u05D4\u05D8\u05E2\u05E0\u05D4: "${st[0]}". \u05D4\u05D0\u05DD \u05D4\u05D9\u05D0 \u05E0\u05DB\u05D5\u05E0\u05D4?`, st[1], ["\u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3", "\u05E0\u05DB\u05D5\u05E0\u05D4 \u05D1\u05DE\u05E7\u05E8\u05D9\u05DD \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD", "\u05E9\u05D2\u05D5\u05D9\u05D4 \u05EA\u05DE\u05D9\u05D3"].filter((x) => x !== st[1]), "\u05E0\u05E1\u05D5 \u05DC\u05EA\u05EA \u05D3\u05D5\u05D2\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05EA. \u05D3\u05D5\u05D2\u05DE\u05D4 \u05D0\u05D7\u05EA \u05E9\u05DE\u05EA\u05E0\u05D2\u05D3\u05EA \u05DC\u05D8\u05E2\u05E0\u05D4 \u05DE\u05E8\u05D0\u05D4 \u05E9\u05D4\u05D9\u05D0 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3.", st[2]);
        } else if (t19 === 9) {
          const A = 20 + (S % 30), B = 40 + (S % 20);
          add2(topics[19], l2, k2, "\u05DE\u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1 \u05D1\u05DE\u05D3\u05D5\u05D9\u05E7, \u05D0\u05D9\u05D6\u05D5 \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8?", pr(-A, -B), [pr(A, -B), pr(-A, B), pr(-B, A)], "\u05E8\u05E7 \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D1\u05E2\u05DC\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9.", `${pr(-A, -B)} \u05D4\u05D9\u05D0 \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D4\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D4\u05D9\u05D7\u05D9\u05D3\u05D4, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D9\u05D0 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8. \u05E9\u05DC\u05D5\u05E9 \u05D4\u05D0\u05D7\u05E8\u05D5\u05EA \u05E9\u05DC\u05D9\u05DC\u05D9\u05D5\u05EA.`);
        } else if (t19 === 10) {
          const pa = -(2 + (S % 2)), pc = 1 + (S % 3);
          const nl = [[pa, "a"], [-1, "b"], [0, "0"], [pc, "c"]];
          const sub = kk % 3;
          const q = sub === 0 ? "a \u00B7 b" : sub === 1 ? "a \u00B7 c" : "a \u00B7 b \u00B7 c";
          const sgn = sub === 1 ? "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" : "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA";
          const ex = sub === 0 ? "\u05E9\u05E0\u05D9 \u05D4\u05D2\u05D5\u05E8\u05DE\u05D9\u05DD a \u05D5\u05BEb \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD. \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05E0\u05D5\u05EA\u05DF \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA." : sub === 1 ? "a \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05BEc \u05D7\u05D9\u05D5\u05D1\u05D9: \u05D2\u05D5\u05E8\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D0\u05D7\u05D3 \u05D1\u05DC\u05D1\u05D3, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA." : "a \u05D5\u05BEb \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D5\u05BEc \u05D7\u05D9\u05D5\u05D1\u05D9. \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC \u05E9\u05E0\u05D9 \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA.";
          add2(topics[19], l2, k2, `\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD a \u05D5\u05BEb \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05BE0, \u05D5\u05BEc \u05DE\u05D9\u05DE\u05D9\u05DF \u05DC\u05BE0. \u05DE\u05D4\u05D5 \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 ${ltr(q)} ?`, sgn, [sgn === "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", "\u05E9\u05D5\u05D5\u05D4 0", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA"], "a \u05D5\u05BEb \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, c \u05D7\u05D9\u05D5\u05D1\u05D9. \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD: \u05D6\u05D5\u05D2\u05D9 \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9, \u05D0\u05D9\u05BE\u05D6\u05D5\u05D2\u05D9 \u05E0\u05D5\u05EA\u05DF \u05E9\u05DC\u05D9\u05DC\u05D9.", ex, { kind: "numline", nl });
        } else if (t19 === 11) {
          const A = 80 + (S % 19), B = 20 + (S % 9);
          const exact = A * B;
          const r0 = Math.round(exact / 100) * 100;
          const opts = [r0, -r0, r0 + 300, r0 - 300].filter((x, i, ar) => ar.indexOf(x) === i && x !== 0);
          add2(topics[19], l2, k2, `\u05D1\u05DC\u05D9 \u05D7\u05D9\u05E9\u05D5\u05D1 \u05DE\u05D3\u05D5\u05D9\u05E7, \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05E7\u05E8\u05D5\u05D1 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DC\u05E2\u05E8\u05DA \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 ${pr(-A, -B)} ?`, fmt(r0), opts.filter((x) => x !== r0).map(fmt).slice(0, 3), "\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF: \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05E2\u05D2\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D5\u05DE\u05E2\u05E8\u05D9\u05DB\u05D9\u05DD.", `\u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. ${A} \u00D7 ${B} \u05E7\u05E8\u05D5\u05D1 \u05DC\u05BE${r0}, \u05DB\u05D9 ${A} \u00D7 ${B} = ${exact}.`);
        } else {
          const c = (S % 3) + 2, cc = kk % 2 ? -c : c;
          const A = -a, B = -b, res = A * B * cc;
          add2(topics[19], l2, k2, "\u05D7\u05E9\u05D1\u05D5 \u05D0\u05EA \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4.", fmt(res), [fmt(-res), fmt(A * B + cc), fmt(Math.abs(res))], "\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05D5\u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D1\u05D7\u05D5\u05E8 \u05E1\u05D3\u05E8 \u05E0\u05D5\u05D7 \u05DC\u05E4\u05D9 \u05D7\u05D5\u05E7 \u05D4\u05E7\u05D9\u05D1\u05D5\u05E5.", `${num(A)} \u00D7 ${term(B)} = ${num(A * B)}. \u05D0\u05D7\u05E8 \u05DB\u05DA ${num(A * B)} \u00D7 ${term(cc)} = ${num(res)}.`, { math: `${num(A)} \u00D7 ${term(B)} \u00D7 ${term(cc)} = ?` });
        }
      }
      // ---- 20: \u05D7\u05D9\u05DC\u05D5\u05E7 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD
      {
        const m = l2 === 1 ? 5 : l2 === 2 ? 9 : 12;
        const d = (S * 3 + l2) % m + 2, q3 = (S * 5 + 2 * l2) % (l2 === 3 ? 13 : m) + 2;
        const bp = (n) => ltr(n < 0 ? `(\u2212${Math.abs(n)})` : `(+${n})`);
        const dv = (x, y) => ltr(`${x < 0 ? `(\u2212${Math.abs(x)})` : `(+${x})`} \u00F7 ${y < 0 ? `(\u2212${Math.abs(y)})` : `(+${y})`}`);
        const t20 = kk % 12;
        if (t20 === 0 || t20 === 6) {
          let D = d, Q2 = q3;
          const v = (kk + l2) % 3;
          if (v === 0) D = -d; else if (v === 1) Q2 = -q3; else { D = -d; Q2 = -q3; }
          const dividend = D * Q2;
          add2(topics[20], l2, k2, "\u05D7\u05E9\u05D1\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E0\u05D4.", fmt(Q2), [fmt(-Q2), fmt(D + Q2), fmt(Math.abs(Q2))], "\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD \u05D5\u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF: \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9.", `${Math.abs(dividend)} \u00F7 ${Math.abs(D)} = ${Math.abs(Q2)}. ${(dividend < 0) !== (D < 0) ? "\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" : "\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA"}: ${num(Q2)}.`, { math: `${term(dividend)} \u00F7 ${term(D)} = ?` });
        } else if (t20 === 1) {
          let D = d, Q2 = q3;
          if (kk % 2) D = -d; else Q2 = -q3;
          const dividend = D * Q2;
          const fr = (s) => `(${s < 0 ? "\u2212" : "+"}1/${Math.abs(D)})`;
          const ok = `${term(dividend)} \u00D7 ${fr(D)}`;
          const w1 = `${term(dividend)} \u00D7 ${fr(-D)}`;
          const w2 = `${term(dividend)} \u00D7 ${term(D)}`;
          const w3 = `${term(D)} \u00D7 (${dividend < 0 ? "\u22121/" : "+1/"}${Math.abs(dividend)})`;
          add2(topics[20], l2, k2, `\u05D0\u05D9\u05D6\u05D5 \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05D5\u05D5\u05D4 \u05DC\u05EA\u05E8\u05D2\u05D9\u05DC ${dv(dividend, D)} ?`, ltr(ok), [ltr(w1), ltr(w2), ltr(w3)], "\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D5\u05D0 \u05DB\u05DE\u05D5 \u05DB\u05E4\u05DC \u05D1\u05D4\u05D5\u05E4\u05DB\u05D9 \u05E9\u05DC\u05D5. \u05D4\u05D4\u05D5\u05E4\u05DB\u05D9 \u05E9\u05DC a \u05D4\u05D5\u05D0 1 \u05D7\u05DC\u05E7\u05D9 a, \u05E2\u05DD \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF.", `${dv(dividend, D)} = ${ltr(ok)} = ${num(Q2)}. \u05E9\u05D0\u05E8 \u05D4\u05DE\u05DB\u05E4\u05DC\u05D5\u05EA \u05E0\u05D5\u05EA\u05E0\u05D5\u05EA \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA.`);
        } else if (t20 === 2) {
          let D = d, Q2 = q3;
          if ((kk + l2) % 2) D = -d; else Q2 = -q3;
          const dividend = D * Q2;
          if (kk % 2 === 0) {
            add2(topics[20], l2, k2, "\u05DE\u05D4 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D7\u05E1\u05E8?", fmt(D), [fmt(-D), fmt(Q2), fmt(-Q2)], "\u05D4\u05DE\u05D7\u05DC\u05E7 \u05E9\u05D5\u05D5\u05D4 \u05DC\u05DE\u05D7\u05D5\u05DC\u05E7 \u05D7\u05DC\u05E7\u05D9 \u05D4\u05DE\u05E0\u05D4.", `${num(dividend)} \u00F7 ${num(Q2)} = ${num(D)}. \u05D1\u05D3\u05D9\u05E7\u05D4: ${num(dividend)} \u00F7 ${term(D)} = ${num(Q2)}.`, { math: `${term(dividend)} \u00F7 \u25A1 = ${num(Q2)}` });
          } else {
            add2(topics[20], l2, k2, "\u05DE\u05D4 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D7\u05E1\u05E8?", fmt(dividend), [fmt(-dividend), fmt(D), fmt(Q2)], "\u05D4\u05DE\u05D7\u05D5\u05DC\u05E7 \u05E9\u05D5\u05D5\u05D4 \u05DC\u05DE\u05E0\u05D4 \u05DB\u05E4\u05D5\u05DC \u05D4\u05DE\u05D7\u05DC\u05E7.", `${num(Q2)} \u00D7 ${term(D)} = ${num(dividend)}. \u05D1\u05D3\u05D9\u05E7\u05D4: ${num(dividend)} \u00F7 ${term(D)} = ${num(Q2)}.`, { math: `\u25A1 \u00F7 ${term(D)} = ${num(Q2)}` });
          }
        } else if (t20 === 3) {
          const A = (kk % 2 ? -1 : 1) * ((S % 9) + 3);
          const sub = kk % 4;
          if (sub === 0) {
            add2(topics[20], l2, k2, "\u05D7\u05E9\u05D1\u05D5, \u05D0\u05DD \u05D6\u05D4 \u05D0\u05E4\u05E9\u05E8\u05D9.", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8, \u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE0 \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8", ["0", fmt(A), fmt(-A)], "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05DC\u05E7 \u05D1\u05BE0: \u05D0\u05D9\u05DF \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DB\u05E4\u05D5\u05DC 0 \u05E0\u05D5\u05EA\u05DF \u05D0\u05EA \u05D4\u05DE\u05D7\u05D5\u05DC\u05E7.", `\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE0 \u05D7\u05E1\u05E8 \u05DE\u05E9\u05DE\u05E2\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05E9\u05D1 \u05D0\u05EA ${num(A)} \u00F7 0.`, { math: `${term(A)} \u00F7 0 = ?` });
          } else if (sub === 1) {
            add2(topics[20], l2, k2, "\u05D7\u05E9\u05D1\u05D5.", "0", [fmt(A), fmt(-A), "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8, \u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE0 \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8"], "\u05D0\u05E4\u05E1 \u05D7\u05DC\u05E7\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05D5\u05E0\u05D4 \u05DE\u05D0\u05E4\u05E1 \u05D4\u05D5\u05D0 \u05D0\u05E4\u05E1.", `0 \u00F7 ${num(A)} = 0, \u05DB\u05D9 0 \u00D7 ${num(A)} = 0.`, { math: `0 \u00F7 ${term(A)} = ?` });
          } else if (sub === 2) {
            add2(topics[20], l2, k2, "\u05D7\u05E9\u05D1\u05D5.", fmt(A), [fmt(-A), "0", "1"], "\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE1 \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8.", `${num(A)} \u00F7 1 = ${num(A)}, \u05DB\u05D9 ${num(A)} \u00D7 1 = ${num(A)}.`, { math: `${term(A)} \u00F7 1 = ?` });
          } else {
            add2(topics[20], l2, k2, "\u05D7\u05E9\u05D1\u05D5.", fmt(-A), [fmt(A), "0", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05E9\u05D1"], "\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE(\u22121) \u05DE\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05E1\u05E4\u05E8.", `${num(A)} \u00F7 (\u22121) = ${num(-A)}, \u05DB\u05D9 ${num(-A)} \u00D7 (\u22121) = ${num(A)}.`, { math: `${term(A)} \u00F7 (\u22121) = ?` });
          }
        } else if (t20 === 4) {
          const cols = [["\u05DB\u05D7\u05D5\u05DC", -5], ["\u05D0\u05D3\u05D5\u05DD", -10], ["\u05E6\u05D4\u05D5\u05D1", -20]];
          const col = cols[kk % 3];
          const n = 4 + (S % 5);
          const tot = col[1] * n;
          add2(topics[20], l2, k2, `\u05D1\u05D2\u05DC\u05D2\u05DC \u05D4\u05DE\u05D6\u05DC \u05DE\u05E7\u05D1\u05DC\u05D9\u05DD \u05E2\u05DC \u05E6\u05D1\u05E2 ${col[0]} ${bp(col[1])} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DC\u05D9\u05E8\u05D5\u05D9 \u05E1\u05D5\u05D1\u05D1 \u05D0\u05EA \u05D4\u05D2\u05DC\u05D2\u05DC \u05D5\u05D1\u05DB\u05DC \u05E4\u05E2\u05DD \u05D9\u05D5\u05E6\u05D0 \u05D0\u05D5\u05EA\u05D5 \u05E6\u05D1\u05E2. \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05D4\u05DB\u05D5\u05DC\u05DC \u05E9\u05E6\u05D1\u05E8 \u05D4\u05D5\u05D0 ${bp(tot)}. \u05DB\u05DE\u05D4 \u05E1\u05D9\u05D1\u05D5\u05D1\u05D9\u05DD \u05D4\u05D9\u05D5?`, fmt(n), [fmt(n - 1), fmt(n + 1), fmt(n + 2)], "\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05D4\u05DB\u05D5\u05DC\u05DC \u05D1\u05E0\u05D9\u05E7\u05D5\u05D3 \u05E9\u05DC \u05E1\u05D9\u05D1\u05D5\u05D1 \u05D0\u05D7\u05D3. \u05DE\u05E0\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA.", `${num(tot)} \u00F7 ${term(col[1])} = ${n}. \u05D1\u05D3\u05D9\u05E7\u05D4: ${n} \u00D7 ${term(col[1])} = ${num(tot)}.`, { math: `${term(tot)} \u00F7 ${term(col[1])} = ?` });
        } else if (t20 === 5) {
          const X = 100 * (3 + (S % 5)), k = [2, 4, 5][kk % 3];
          const res = -X / k;
          add2(topics[20], l2, k2, `\u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D1\u05E0\u05E7 \u05E9\u05DC \u05D3\u05E8\u05D5\u05E8 \u05D9\u05E9 \u05D7\u05D5\u05D1 \u05E9\u05DC ${X} \u05E9\u05F4\u05D7. \u05DE\u05EA\u05D1\u05E8\u05E8 \u05E9\u05D4\u05D7\u05D5\u05D1 \u05E7\u05D8\u05DF \u05E4\u05D9 ${k} \u05DE\u05DE\u05D4 \u05E9\u05D7\u05E9\u05D1. \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D5\u05E4\u05D9\u05E2 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF?`, fmt(res), [fmt(-X), fmt(X / k), fmt(-X / (k * 2))], "\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D5\u05D1 \u05DB\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05D2\u05D5\u05E8\u05DD \u05D4\u05E7\u05D9\u05D8\u05D5\u05DF. \u05DE\u05E0\u05D4 \u05E9\u05DC \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05D7\u05D9\u05D5\u05D1\u05D9 \u05D4\u05D9\u05D0 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", `\u05D4\u05D7\u05D5\u05D1 \u05D4\u05D5\u05D0 ${num(-X)}. \u05E7\u05D8\u05DF \u05E4\u05D9 ${k}: ${num(-X)} \u00F7 ${k} = ${num(res)}.`, { math: `${term(-X)} \u00F7 ${k} = ?` });
        } else if (t20 === 7) {
          const D0 = d + 1, Q0 = -(2 + (kk % 3)), dvd = D0 * Q0;
          const good = dv(dvd, D0);
          add2(topics[20], l2, k2, `\u05D0\u05D9\u05D6\u05D4 \u05D6\u05D5\u05D2 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05E0\u05EA\u05D5 ${bp(Q0)} ?`, good, [dv(dvd, -D0), dv(-dvd, D0), dv(dvd * 2, D0)], "\u05D4\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA, \u05DC\u05DB\u05DF \u05DC\u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D7\u05D9\u05D9\u05D1\u05D9\u05DD \u05DC\u05D4\u05D9\u05D5\u05EA \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05E9\u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD \u05DE\u05EA\u05D7\u05DC\u05E7\u05D9\u05DD \u05E0\u05DB\u05D5\u05DF.", `${good} = ${bp(Q0)}. \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA, \u05D5\u05BE${Math.abs(dvd)} \u00F7 ${D0} = ${Math.abs(Q0)}.`);
        } else if (t20 === 8) {
          const d1 = ((S % 48) + 12) / 10, d2 = (S % 60) + 11;
          const sv = kk % 3;
          const txt = sv === 0 ? `${ltr("(\u2212" + d1.toFixed(1) + ")")} \u00F7 ${ltr("(+" + d2 + ")")}` : sv === 1 ? `${ltr("(+" + d1.toFixed(1) + ")")} \u00F7 ${ltr("(\u2212" + d2 + ")")}` : `${ltr("(\u2212" + d1.toFixed(1) + ")")} \u00F7 ${ltr("(\u2212" + d2 + ")")}`;
          const sgn = sv === 2 ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA";
          add2(topics[20], l2, k2, `\u05DE\u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1 \u05D0\u05EA \u05E2\u05E8\u05DB\u05D4, \u05DE\u05D4\u05D5 \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05E0\u05D4 ${txt} ?`, sgn, [sgn === "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", "\u05E9\u05D5\u05D5\u05D4 0", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA \u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1"], "\u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05DF \u05D1\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D6\u05D4\u05D9\u05DD \u05DC\u05DB\u05DC\u05DC\u05D9\u05DD \u05D1\u05DB\u05E4\u05DC: \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05DF \u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", `${sv === 2 ? "\u05D4\u05DE\u05D7\u05D5\u05DC\u05E7 \u05D5\u05D4\u05DE\u05D7\u05DC\u05E7 \u05E9\u05E0\u05D9\u05D4\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DB\u05DC\u05D5\u05DE\u05E8 \u05D1\u05E2\u05DC\u05D9 \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF" : "\u05DC\u05DE\u05D7\u05D5\u05DC\u05E7 \u05D5\u05DC\u05DE\u05D7\u05DC\u05E7 \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD"}, \u05D5\u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 ${sgn}.`);
        } else if (t20 === 9) {
          const A = 4 * (2 + (S % 4)), B = 2 + (kk % 3);
          const sub = kk % 3;
          const Lt = sub === 0 ? dv(-A, -B) : sub === 1 ? dv(-A, B) : dv(A, -B);
          const R = sub === 2 ? dv(-A, -B) : dv(A, -B);
          const Lv = sub === 0 ? A / B : -A / B, Rv = sub === 2 ? A / B : -A / B;
          const ans = sub === 0 ? ">" : sub === 1 ? "=" : "<";
          add2(topics[20], l2, k2, `\u05D4\u05E9\u05DC\u05D9\u05DE\u05D5 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05EA\u05D0\u05D9\u05DD: ${Lt} \u25A1 ${R}`, ans, ["<", ">", "="].filter((x) => x !== ans), "\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05DB\u05DC \u05E6\u05D3 \u05D1\u05E0\u05E4\u05E8\u05D3, \u05D0\u05D5 \u05E9\u05DE\u05D9\u05DD \u05DC\u05D1 \u05DC\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD: \u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05EA\u05DE\u05D9\u05D3 \u05DE\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", `${Lt} = ${num(Lv)} \u05D5\u05D0\u05D9\u05DC\u05D5 ${R} = ${num(Rv)}, \u05D5\u05DC\u05DB\u05DF ${ans}.`);
        } else if (t20 === 10) {
          const pa = -(2 + (S % 2)), pc = 1 + (S % 3);
          const nl = [[pa, "a"], [-1, "b"], [0, "0"], [pc, "c"]];
          const sub = kk % 3;
          const q = sub === 0 ? "a \u00F7 b" : sub === 1 ? "a \u00F7 c" : "c \u00F7 b";
          const sgn = sub === 0 ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA";
          add2(topics[20], l2, k2, `\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD a \u05D5\u05BEb \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05BE0, \u05D5\u05BEc \u05DE\u05D9\u05DE\u05D9\u05DF \u05DC\u05BE0. \u05DE\u05D4\u05D5 \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05E0\u05D4 ${ltr(q)} ?`, sgn, [sgn === "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA" ? "\u05D7\u05D9\u05D5\u05D1\u05D9\u05EA" : "\u05E9\u05DC\u05D9\u05DC\u05D9\u05EA", "\u05E9\u05D5\u05D5\u05D4 0", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA"], "a \u05D5\u05BEb \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, c \u05D7\u05D9\u05D5\u05D1\u05D9. \u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05DF \u05D1\u05D7\u05D9\u05DC\u05D5\u05E7 \u05DB\u05DE\u05D5 \u05D1\u05DB\u05E4\u05DC: \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05DF \u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", sub === 0 ? "\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9: \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF, \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA." : sub === 1 ? "\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9: \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA." : "\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9: \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", { kind: "numline", nl });
        } else if (t20 === 11) {
          if (l2 < 3) {
            const pos = ltr("(+4.5) \u00F7 (+0.08)");
            add2(topics[20], l2, k2, "\u05D2\u05DC \u05D8\u05E2\u05DF: \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA \u05D0\u05D9\u05D6\u05D5 \u05DE\u05E0\u05D4 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DE\u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1. \u05D0\u05D9\u05D6\u05D5 \u05DE\u05E0\u05D4 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8?", pos, [ltr("(+6.3) \u00F7 (\u22125.4)"), ltr("(+80) \u00F7 (\u22120.65)"), ltr("(\u221212.2) \u00F7 (+5)")], "\u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05E8\u05E7 \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD: \u05DE\u05E0\u05D4 \u05E9\u05DC \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05D4\u05D9\u05D0 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA, \u05D5\u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05DB\u05DC \u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", `\u05E8\u05E7 ${pos} \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA: \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D1\u05D7\u05D9\u05D5\u05D1\u05D9. \u05E9\u05DC\u05D5\u05E9 \u05D4\u05DE\u05E0\u05D5\u05EA \u05D4\u05D0\u05D7\u05E8\u05D5\u05EA \u05E9\u05DC\u05D9\u05DC\u05D9\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D9\u05D0 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8. \u05D2\u05DC \u05E6\u05D5\u05D3\u05E7.`);
          } else {
            const start = -440.75, drop = 0.75, yrs = 2 + (kk % 2);
            const res = start - drop * yrs;
            const dn = (x) => ltr(x < 0 ? "\u2212" + Math.abs(x).toFixed(2) : x.toFixed(2));
            add2(topics[20], l2, k2, `\u05DE\u05E4\u05DC\u05E1 \u05D9\u05DD \u05D4\u05DE\u05DC\u05D7 \u05D9\u05D5\u05E8\u05D3 \u05D1\u05BE75 \u05E1\u05F4\u05DE \u05D1\u05DB\u05DC \u05E9\u05E0\u05D4. \u05D1\u05EA\u05D7\u05D9\u05DC\u05EA \u05E9\u05E0\u05EA 2026 \u05D4\u05DE\u05E4\u05DC\u05E1 \u05D4\u05D9\u05D4 ${dn(start)} \u05DE'. \u05DE\u05D4 \u05D9\u05D4\u05D9\u05D4 \u05D4\u05DE\u05E4\u05DC\u05E1 \u05D1\u05EA\u05D7\u05D9\u05DC\u05EA \u05E9\u05E0\u05EA ${2026 + yrs} \u05D0\u05DD \u05D4\u05D9\u05E8\u05D9\u05D3\u05D4 \u05EA\u05D9\u05DE\u05E9\u05DA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05E7\u05E6\u05D1?`, dn(res), [dn(res - 0.75), dn(res + 0.75), dn(res - 1.5)], "75 \u05E1\u05F4\u05DE \u05D4\u05DD 0.75 \u05DE'. \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D0\u05EA \u05E1\u05DA \u05D4\u05D9\u05E8\u05D9\u05D3\u05D4 \u05D1\u05DE\u05D8\u05E8\u05D9\u05DD \u05D5\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05D4\u05DE\u05E4\u05DC\u05E1 \u05D4\u05D4\u05EA\u05D7\u05DC\u05EA\u05D9. \u05DE\u05E4\u05DC\u05E1 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05DD \u05D4\u05D5\u05D0 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9.", `\u05D9\u05E8\u05D9\u05D3\u05D4 \u05E9\u05DC 75 \u05E1\u05F4\u05DE \u05DC\u05E9\u05E0\u05D4 \u05D4\u05D9\u05D0 0.75 \u05DE'. \u05D1\u05BE${yrs} \u05E9\u05E0\u05D9\u05DD: ${yrs} \u00D7 0.75 = ${(drop * yrs).toFixed(2)} \u05DE'. \u05D4\u05DE\u05E4\u05DC\u05E1: ${dn(start)} \u2212 ${(drop * yrs).toFixed(2)} = ${dn(res)} \u05DE'.`);
          }
        } else {
          const D = d, Q2 = q3;
          const dividend = -D * Q2;
          add2(topics[20], l2, k2, "\u05D7\u05E9\u05D1\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E0\u05D4.", fmt(Q2), [fmt(-Q2), fmt(Q2 + 1), fmt(Math.abs(Q2) + D)], "\u05DE\u05E0\u05D4 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD.", `${Math.abs(dividend)} \u00F7 ${Math.abs(D)} = ${Q2}. \u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA: ${Q2}.`, { math: `${term(dividend)} \u00F7 ${term(-D)} = ?` });
        }
      }
      // ---- 21: \u05E1\u05D3\u05E8 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D7\u05E9\u05D1\u05D5\u05DF
      {
        const sm = l2 === 1 ? 4 : l2 === 2 ? 6 : 8;
        const g = (i, mod) => (S * (2 + i) + l2 * (i + 1) + i * 3) % mod + 1;
        const sg2 = (i) => ((S >> i) + i + l2) % 2 ? -1 : 1;
        const a = g(0, 9) * sg2(0), b = (g(1, sm) + 1) * sg2(1), c = (g(2, sm) + 1) * sg2(2), d = (g(3, sm) + 1) * sg2(3), e = (g(4, 4) + 1) * sg2(4);
        const pats = l2 === 1 ? [0, 1, 2, 8] : l2 === 2 ? [2, 3, 0, 4, 8, 9] : [5, 6, 7, 3, 8, 9];
        let p = pick(pats, kk + C);
        let disp, res, wrong, steps;
        if (p === 0) { disp = `${num(a)} + ${term(b)} \u00D7 ${term(c)}`; res = a + b * c; wrong = (a + b) * c; steps = `\u05E7\u05D5\u05D3\u05DD \u05DB\u05E4\u05DC: ${term(b)} \u00D7 ${term(c)} = ${num(b * c)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D7\u05D9\u05D1\u05D5\u05E8: ${num(a)} + ${term(b * c)} = ${num(res)}.`; }
        else if (p === 1) { disp = `${num(a)} \u2212 ${term(b)} \u00D7 ${term(c)}`; res = a - b * c; wrong = (a - b) * c; steps = `\u05E7\u05D5\u05D3\u05DD \u05DB\u05E4\u05DC: ${term(b)} \u00D7 ${term(c)} = ${num(b * c)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D7\u05D9\u05E1\u05D5\u05E8: ${num(a)} \u2212 ${term(b * c)} = ${num(res)}.`; }
        else if (p === 2) { disp = `(${num(a)} + ${term(b)}) \u00D7 ${term(c)}`; res = (a + b) * c; wrong = a + b * c; steps = `\u05E7\u05D5\u05D3\u05DD \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD: ${num(a)} + ${term(b)} = ${num(a + b)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05E4\u05DC: ${num(a + b)} \u00D7 ${term(c)} = ${num(res)}.`; }
        else if (p === 3) {
          const dv = Math.abs(d) < 2 ? 2 * Math.sign(d || 1) : d, qq = e * (l2 === 3 ? 2 : 1);
          const num1 = dv * qq + b;
          disp = `(${num(num1)} \u2212 ${term(b)}) \u00F7 ${term(dv)} + ${term(c)}`; res = qq + c; wrong = qq - c;
          steps = `\u05E7\u05D5\u05D3\u05DD \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD: ${num(num1)} \u2212 ${term(b)} = ${num(dv * qq)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D7\u05D9\u05DC\u05D5\u05E7: ${num(dv * qq)} \u00F7 ${term(dv)} = ${num(qq)}. \u05D5\u05D0\u05D6 \u05D7\u05D9\u05D1\u05D5\u05E8: ${num(qq)} + ${term(c)} = ${num(res)}.`;
        }
        else if (p === 4) { disp = `${num(a)} \u00D7 ${term(b)} + ${term(c)} \u00D7 ${term(d)}`; res = a * b + c * d; wrong = ((a * b) + c) * d; steps = `\u05E7\u05D5\u05D3\u05DD \u05E9\u05E0\u05D9 \u05D4\u05DB\u05E4\u05DC\u05D9\u05DD: ${num(a * b)} \u05D5\u05BE${num(c * d)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D7\u05D9\u05D1\u05D5\u05E8: ${num(a * b)} + ${term(c * d)} = ${num(res)}.`; }
        else if (p === 5) {
          const dv = Math.abs(d) < 2 ? 2 : d, qq = e;
          const dd = dv * qq;
          disp = `${num(a)} + ${term(b)} \u00D7 ${term(c)} \u2212 ${term(dd)} \u00F7 ${term(dv)}`; res = a + b * c - qq; wrong = (a + b) * c - qq;
          steps = `\u05E7\u05D5\u05D3\u05DD \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7: ${term(b)} \u00D7 ${term(c)} = ${num(b * c)} \u05D5\u05BE${term(dd)} \u00F7 ${term(dv)} = ${num(qq)}. \u05D0\u05D7\u05E8 \u05DB\u05DA ${num(a)} + ${term(b * c)} \u2212 ${term(qq)} = ${num(res)}.`;
        }
        else if (p === 6) { disp = `(${num(a)} + ${term(b)}) \u00D7 (${num(c)} \u2212 ${term(d)})`; res = (a + b) * (c - d); wrong = a + b * c - d; steps = `\u05E7\u05D5\u05D3\u05DD \u05E9\u05E0\u05D9 \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD: ${num(a + b)} \u05D5\u05BE${num(c - d)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05E4\u05DC: ${num(a + b)} \u00D7 ${term(c - d)} = ${num(res)}.`; }
        else if (p === 8) {
          const b8 = sg2(1) * (2 + (S % 2)), c8 = sg2(2) * (2 + (S % 5));
          const q8 = (2 + (S % 6)) * sg2(3);
          const a8 = b8 * q8;
          disp = `${num(a8)} \u00F7 ${term(b8)} \u00D7 ${term(c8)}`;
          res = q8 * c8; wrong = a8 / (b8 * c8);
          if (!Number.isInteger(wrong)) wrong = q8 + c8;
          steps = `\u05D9\u05E9 \u05E8\u05E7 \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7, \u05DC\u05DB\u05DF \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF: ${num(a8)} \u00F7 ${term(b8)} = ${num(q8)}, \u05D5\u05D0\u05D6 ${num(q8)} \u00D7 ${term(c8)} = ${num(res)}.`;
        }
        else if (p === 9) {
          const form = kk % 2;
          const e9 = form === 0 ? `${num(Math.abs(a) + 2)} + ${term(b)} \u00D7 ${term(c)}` : `${num(Math.abs(a) + 2)} \u2212 ${term(b)} \u00F7 ${term(c)} \u00D7 ${term(d)}`;
          const first = form === 0 ? "\u05D4\u05DB\u05E4\u05DC" : "\u05D4\u05D7\u05D9\u05DC\u05D5\u05E7";
          add2(topics[21], l2, k2, `\u05D1\u05EA\u05E8\u05D2\u05D9\u05DC ${ltr(e9)} : \u05D0\u05D9\u05D6\u05D5 \u05E4\u05E2\u05D5\u05DC\u05D4 \u05DE\u05D1\u05E6\u05E2\u05D9\u05DD \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4?`, first, ["\u05D4\u05DB\u05E4\u05DC", "\u05D4\u05D7\u05D9\u05DC\u05D5\u05E7", "\u05D4\u05D7\u05D9\u05D1\u05D5\u05E8", "\u05D4\u05D7\u05D9\u05E1\u05D5\u05E8"].filter((x) => x !== first), "\u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7 \u05E7\u05D5\u05D3\u05DE\u05D9\u05DD \u05DC\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D7\u05D9\u05E1\u05D5\u05E8. \u05DB\u05E9\u05D9\u05E9 \u05D2\u05DD \u05DB\u05E4\u05DC \u05D5\u05D2\u05DD \u05D7\u05D9\u05DC\u05D5\u05E7, \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF.", form === 0 ? "\u05D9\u05E9 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05DB\u05E4\u05DC. \u05DB\u05E4\u05DC \u05E7\u05D5\u05D3\u05DD \u05DC\u05D7\u05D9\u05D1\u05D5\u05E8, \u05DC\u05DB\u05DF \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05DE\u05D4\u05DB\u05E4\u05DC." : "\u05D9\u05E9 \u05D7\u05D9\u05E1\u05D5\u05E8, \u05D7\u05D9\u05DC\u05D5\u05E7 \u05D5\u05DB\u05E4\u05DC. \u05D7\u05D9\u05DC\u05D5\u05E7 \u05D5\u05DB\u05E4\u05DC \u05E7\u05D5\u05D3\u05DE\u05D9\u05DD \u05DC\u05D7\u05D9\u05E1\u05D5\u05E8, \u05D5\u05D1\u05D9\u05E0\u05D9\u05D4\u05DD \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF: \u05E7\u05D5\u05D3\u05DD \u05D4\u05D7\u05D9\u05DC\u05D5\u05E7.");
          p = -1;
        }
        else { disp = `${num(a)} \u2212 (${num(b)} + ${term(c)}) \u00D7 ${term(e)}`; res = a - (b + c) * e; wrong = (a - (b + c)) * e; steps = `\u05E7\u05D5\u05D3\u05DD \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD: ${num(b)} + ${term(c)} = ${num(b + c)}. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05E4\u05DC: ${num(b + c)} \u00D7 ${term(e)} = ${num((b + c) * e)}. \u05D5\u05D0\u05D6 \u05D7\u05D9\u05E1\u05D5\u05E8: ${num(a)} \u2212 ${term((b + c) * e)} = ${num(res)}.`; }
        if (p >= 0) add2(topics[21], l2, k2, "\u05D7\u05E9\u05D1\u05D5 \u05DC\u05E4\u05D9 \u05E1\u05D3\u05E8 \u05D4\u05E4\u05E2\u05D5\u05DC\u05D5\u05EA.", fmt(res), [fmt(wrong), fmt(-res), fmt(res + 2), fmt(res - 2)], "\u05E7\u05D5\u05D3\u05DD \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD, \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF, \u05D5\u05D1\u05E1\u05D5\u05E3 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D7\u05D9\u05E1\u05D5\u05E8.", steps, { math: disp + " = ?" });
      }
      // ---- 22: \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA
      {
        const a = 25 + 5 * ((S * 3 + l2 * 4) % 25);
        const L = ["A", "B", "C", "D"];
        const cap = "A, B \u05D5\u05BEC \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3";
        const fig = (p, lr, ll) => ({ t: "adj", p, L, lr, ll, cap });
        const t = (kk + l2) % 2;
        if (l2 === 1) {
          if (t === 0) add2(topics[22], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A, B \u05D5\u05BEC \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC?`, dg(180 - a), [dg(90 - (a % 90)), dg(a), dg(360 - a)], "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DE\u05E1\u05EA\u05DB\u05DE\u05D5\u05EA \u05D1\u05BE180 \u05DE\u05E2\u05DC\u05D5\u05EA, \u05DB\u05D9 \u05D9\u05D7\u05D3 \u05D4\u05DF \u05D9\u05D5\u05E6\u05E8\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ABD \u05D5\u05BEDBC \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA. \u05E1\u05DB\u05D5\u05DE\u05DF 180\u00B0, \u05D5\u05DC\u05DB\u05DF 180 \u2212 ${a} = ${180 - a}.`, { kind: "shape", shape: fig(180 - a, "?", dg(a)) });
          else add2(topics[22], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A, B \u05D5\u05BEC \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD?`, dg(180 - a), [dg(90 - (a % 90)), dg(a), dg(360 - a)], "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DE\u05E1\u05EA\u05DB\u05DE\u05D5\u05EA \u05D1\u05BE180 \u05DE\u05E2\u05DC\u05D5\u05EA, \u05DB\u05D9 \u05D9\u05D7\u05D3 \u05D4\u05DF \u05D9\u05D5\u05E6\u05E8\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ABD \u05D5\u05BEDBC \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA. \u05E1\u05DB\u05D5\u05DE\u05DF 180\u00B0, \u05D5\u05DC\u05DB\u05DF 180 \u2212 ${a} = ${180 - a}.`, { kind: "shape", shape: fig(a, dg(a), "?") });
        } else if (l2 === 2) {
          if (t === 0) {
            const x1 = 30 + 10 * (kk % 5), x2 = 30 + 10 * ((kk * 3 + 1) % 5);
            const miss = 180 - x1 - x2;
            add2(topics[22], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A, B \u05D5\u05BEC \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3. \u05D4\u05E7\u05E8\u05DF BD \u05D5\u05BEBE \u05D9\u05D5\u05E6\u05D0\u05D5\u05EA \u05DE\u05BEB \u05DB\u05DC\u05E4\u05D9 \u05DE\u05E2\u05DC\u05D4. \u2220ABD = ${x1}\u00B0, \u2220EBC = ${x2}\u00B0. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u2220DBE?`, dg(miss), [dg(180 - x1), dg(180 - x2), dg(x1 + x2)], "\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ABD, DBE \u05D5\u05BEEBC \u05D9\u05D7\u05D3 \u05D9\u05D5\u05E6\u05E8\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4 \u05D1\u05EA 180 \u05DE\u05E2\u05DC\u05D5\u05EA.", `\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D5\u05E9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA 180\u00B0. ${x1} + ${x2} = ${x1 + x2}, \u05D5\u05DC\u05DB\u05DF \u2220DBE = 180 \u2212 ${x1 + x2} = ${miss}.`, { kind: "shape", shape: { t: "adj2", p1: 180 - x1, p2: x2, L: ["A", "B", "C", "D", "E"], l1: dg(x1), l2: "?", l3: dg(x2), cap } });
          } else {
            const x1 = 30 + 10 * (kk % 5), m = 30 + 10 * ((kk * 7 + 2) % 4), x2 = 180 - x1 - m;
            add2(topics[22], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A, B \u05D5\u05BEC \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3. \u05D4\u05E7\u05E8\u05E0\u05D5\u05EA BD \u05D5\u05BEBE \u05D9\u05D5\u05E6\u05D0\u05D5\u05EA \u05DE\u05BEB \u05DB\u05DC\u05E4\u05D9 \u05DE\u05E2\u05DC\u05D4. \u2220ABD = ${x1}\u00B0, \u2220DBE = ${m}\u00B0. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u2220EBC?`, dg(x2), [dg(180 - x1), dg(180 - m), dg(x1 + m)], "\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ABD, DBE \u05D5\u05BEEBC \u05D9\u05D7\u05D3 \u05D9\u05D5\u05E6\u05E8\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4 \u05D1\u05EA 180 \u05DE\u05E2\u05DC\u05D5\u05EA.", `\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D5\u05E9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA 180\u00B0. ${x1} + ${m} = ${x1 + m}, \u05D5\u05DC\u05DB\u05DF \u2220EBC = 180 \u2212 ${x1 + m} = ${x2}.`, { kind: "shape", shape: { t: "adj2", p1: 180 - x1, p2: x2, L: ["A", "B", "C", "D", "E"], l1: dg(x1), l2: dg(m), l3: "?", cap } });
          }
        } else {
          if (t === 0) {
            const dd = 10 * (1 + kk % 8);
            const x = (180 - dd) / 2;
            add2(topics[22], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A, B \u05D5\u05BEC \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05BE${dd} \u05DE\u05E2\u05DC\u05D5\u05EA \u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC?`, dg(x), [dg(x + dd), dg(180 - dd), dg(90)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD DBC \u05D1\u05BEx. \u05D0\u05D6 ABD \u05D4\u05D9\u05D0 x \u05D5\u05E2\u05D5\u05D3 \u05D4\u05D4\u05E4\u05E8\u05E9. \u05E1\u05DB\u05D5\u05DD \u05E9\u05EA\u05D9\u05D4\u05DF 180.", `x + (x + ${dd}) = 180, \u05DC\u05DB\u05DF 2x = ${180 - dd} \u05D5\u05BEx = ${x}. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC \u05D1\u05EA ${x}\u00B0.`, { kind: "shape", shape: fig(x, "x", `x + ${dd}`) });
          } else {
            const r = 2 + kk % 3, x = 180 / (r + 1);
            const askBig = kk % 2 === 0;
            add2(topics[22], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA A, B \u05D5\u05BEC \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05E2\u05DC \u05D9\u05E9\u05E8 \u05D0\u05D7\u05D3. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ABD \u05D2\u05D3\u05D5\u05DC\u05D4 \u05E4\u05D9 ${r} \u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA DBC. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${askBig ? "ABD" : "DBC"}?`, dg(askBig ? r * x : x), [dg(askBig ? x : r * x), dg(180 - x * (askBig ? 1 : 0)), dg(90)].filter((s0, i, a2) => a2.indexOf(s0) === i), "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D8\u05E0\u05D4 \u05D1\u05BEx. \u05D0\u05D6 \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D4\u05D9\u05D0 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05E9\u05DC\u05D4. \u05D4\u05E1\u05DB\u05D5\u05DD 180.", `x + ${r}x = 180, \u05DC\u05DB\u05DF ${r + 1}x = 180 \u05D5\u05BEx = ${x}. DBC = ${x}\u00B0, ABD = ${r * x}\u00B0.`, { kind: "shape", shape: fig(x, "x", `${r}x`) });
          }
        }
      }
      // ---- 23: \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA
      {
        const a = 25 + 5 * ((S * 3 + l2 * 7) % 25);
        const cap = "\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M";
        const L = ["A", "B", "C", "D", "M"];
        const fig = (th, labs) => ({ t: "vert", th, labs, L, cap });
        const t = (kk + l2) % 2;
        if (l2 === 1) {
          if ((kk + S) % 3 === 2) {
            const names = ["AMB", "BMC", "CMD", "DMA"];
            const pick = kk % 4, oi = (pick + 2) % 4;
            const others = names.filter((n3, i3) => i3 !== pick && i3 !== oi);
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D0\u05D9\u05D6\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA ${names[pick]}?`, names[oi], [others[0], others[1], "\u05D0\u05D9\u05DF \u05D1\u05E6\u05D9\u05D5\u05E8 \u05D6\u05D5\u05D5\u05D9\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05D4"], "\u05D6\u05D5\u05D5\u05D9\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05DE\u05D5\u05DC, \u05D1\u05D9\u05DF \u05D4\u05E7\u05E8\u05E0\u05D9\u05D9\u05DD \u05D4\u05E0\u05D2\u05D3\u05D9\u05D5\u05EA \u05E9\u05DC \u05D4\u05D9\u05E9\u05E8\u05D9\u05DD.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05BE${names[pick]} \u05D4\u05D9\u05D0 ${names[oi]}: \u05D4\u05D9\u05D0 \u05E0\u05DE\u05E6\u05D0\u05EA \u05DE\u05DE\u05D5\u05DC\u05D4 \u05D1\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D7\u05D9\u05EA\u05D5\u05DA.`, { kind: "shape", shape: fig(a, ["", "", "", ""]) });
          } else {
          const pairs = [["AMB", "CMD", 0, 2], ["CMD", "AMB", 2, 0], ["BMC", "DMA", 1, 3], ["DMA", "BMC", 3, 1]];
          const [g1, g2, i1, i2] = pairs[kk % 4];
          const th = i1 % 2 === 0 ? a : 180 - a;
          const labs = ["", "", "", ""]; labs[i1] = dg(a); labs[i2] = "?";
          add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${g1} \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${g2}?`, dg(a), [dg(180 - a), dg(90), dg(360 - 2 * a > 0 && 360 - 2 * a !== a ? 360 - 2 * a : a + 10)], "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05D4\u05DF \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA. \u05D4\u05DF \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05D6\u05D5 \u05DE\u05D5\u05DC \u05D6\u05D5.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ${g1} \u05D5\u05BE${g2} \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05D5\u05EA. \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: ${a}\u00B0.`, { kind: "shape", shape: fig(th, labs) });
          }
        } else if (l2 === 2) {
          const v = (kk + S) % 4;
          if (v < 2) {
            const asks = [["AMB", "BMC", 0, 1], ["AMB", "DMA", 0, 3], ["CMD", "BMC", 2, 1], ["BMC", "AMB", 1, 0]];
            const [g1, g2, i1, i2] = asks[(kk + l2) % 4];
            const th = i1 % 2 === 0 ? a : 180 - a;
            const labs = ["", "", "", ""]; labs[i1] = dg(a); labs[i2] = "?";
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${g1} \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${g2}?`, dg(180 - a), [dg(a), dg(90), dg(360 - a)], "\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DC\u05D9\u05D3 \u05D6\u05D5 \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05D5\u05DE\u05E1\u05EA\u05DB\u05DE\u05D5\u05EA \u05D1\u05BE180 \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05D5\u05DC\u05D4 \u05E9\u05D5\u05D5\u05EA \u05DC\u05D4.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA ${g1} \u05D5\u05BE${g2} \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05E2\u05DC \u05D0\u05D7\u05D3 \u05D4\u05D9\u05E9\u05E8\u05D9\u05DD, \u05D5\u05DC\u05DB\u05DF \u05E1\u05DB\u05D5\u05DE\u05DF 180\u00B0. \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: 180 \u2212 ${a} = ${180 - a}.`, { kind: "shape", shape: fig(th, labs) });
          } else if (v === 2) {
            add2(topics[23], l2, k2, `\u05DE\u05E1\u05E4\u05E8\u05D9\u05D9\u05DD \u05E4\u05EA\u05D5\u05D7\u05D5\u05EA \u05D9\u05D5\u05E6\u05E8\u05D5\u05EA \u05E9\u05E0\u05D9 \u05D9\u05E9\u05E8\u05D9\u05DD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D9\u05DF \u05D4\u05D9\u05D3\u05D9\u05D5\u05EA \u05D4\u05D9\u05D0 \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D9\u05DF \u05D4\u05DC\u05D4\u05D1\u05D9\u05DD?`, dg(a), [dg(180 - a), dg(90), dg(a + 20 < 175 ? a + 20 : a - 15)], "\u05D1\u05DE\u05E1\u05E4\u05E8\u05D9\u05D9\u05DD \u05D4\u05D9\u05D3\u05D9\u05D5\u05EA \u05D5\u05D4\u05DC\u05D4\u05D1\u05D9\u05DD \u05DE\u05DE\u05E9\u05D9\u05DB\u05D5\u05EA \u05D6\u05D5 \u05D0\u05EA \u05D6\u05D5 \u05E2\u05DC \u05D0\u05D5\u05EA\u05DD \u05D9\u05E9\u05E8\u05D9\u05DD.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D9\u05DF \u05D4\u05DC\u05D4\u05D1\u05D9\u05DD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D9\u05DF \u05D4\u05D9\u05D3\u05D9\u05D5\u05EA, \u05D5\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA. \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: ${a}\u00B0.`, { kind: "shape", shape: fig(a, [dg(a), "", "?", ""]) });
          } else {
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05E0\u05EA\u05D5\u05DF \u05E9\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMB \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D3\u05E0\u05D9 \u05D8\u05D5\u05E2\u05DF \u05E9\u05D2\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA CMD \u05D1\u05EA ${a} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D4\u05E0\u05D9\u05DE\u05D5\u05E7 \u05D4\u05E0\u05DB\u05D5\u05DF \u05DC\u05D8\u05E2\u05E0\u05D4 \u05E9\u05DC \u05D3\u05E0\u05D9?`, "\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D6\u05D5 \u05DC\u05D6\u05D5", ["\u05E1\u05DB\u05D5\u05DD \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 180 \u05DE\u05E2\u05DC\u05D5\u05EA", "\u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D9\u05E9\u05E8\u05D5\u05EA", "\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05D5\u05EA"], "\u05DE\u05E6\u05D0\u05D5 \u05D0\u05D9\u05E4\u05D4 \u05DB\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D9\u05D7\u05E1 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E0\u05EA\u05D5\u05E0\u05D4: \u05DE\u05DE\u05D5\u05DC \u05D0\u05D5 \u05DC\u05D9\u05D3.", `AMB \u05D5\u05BECMD \u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05D6\u05D5 \u05DE\u05D5\u05DC \u05D6\u05D5 \u05D1\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D7\u05D9\u05EA\u05D5\u05DA, \u05DB\u05DC\u05D5\u05DE\u05E8 \u05D4\u05DF \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05D5\u05EA.`, { kind: "shape", shape: fig(a, [dg(a), "", "?", ""]) });
          }
        } else {
          const t3 = (kk + S) % 4;
          if (t3 === 0) {
            const tot = 2 * (30 + 5 * (kk % 12));
            const th = tot / 2;
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA AMB \u05D5\u05BECMD \u05D4\u05D5\u05D0 ${tot} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA BMC?`, dg(180 - th), [dg(th), dg(tot), dg(180 - tot > 0 ? 180 - tot : 90)], "AMB \u05D5\u05BECMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA, \u05DC\u05DB\u05DF \u05E9\u05D5\u05D5\u05EA. \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05DB\u05DC \u05D0\u05D7\u05EA, \u05D5\u05D0\u05D6 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E6\u05DE\u05D5\u05D3\u05D5\u05EA.", `\u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D5\u05E1\u05DB\u05D5\u05DE\u05DF ${tot}\u00B0, \u05D5\u05DC\u05DB\u05DF \u05DB\u05DC \u05D0\u05D7\u05EA ${th}\u00B0. BMC \u05E6\u05DE\u05D5\u05D3\u05D4 \u05DC\u05BEAMB: 180 \u2212 ${th} = ${180 - th}.`, { kind: "shape", shape: fig(th, ["", "?", "", ""]) });
          } else if (t3 === 1) {
            const dd = 10 * (1 + kk % 9);
            const th = (180 + dd) / 2;
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMB \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05BE${dd} \u05DE\u05E2\u05DC\u05D5\u05EA \u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA BMC. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA CMD?`, dg(th), [dg(180 - th), dg(th - dd), dg(dd)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD BMC \u05D1\u05BEx. \u05D0\u05D6 AMB \u05D4\u05D9\u05D0 x \u05D5\u05E2\u05D5\u05D3 \u05D4\u05D4\u05E4\u05E8\u05E9, \u05D5\u05D4\u05DF \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA. CMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05BEAMB.", `x + (x + ${dd}) = 180, \u05DC\u05DB\u05DF x = ${(180 - dd) / 2}. AMB = ${th}\u00B0. CMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05BEAMB, \u05DC\u05DB\u05DF ${th}\u00B0.`, { kind: "shape", shape: fig(th, [`x + ${dd}`, "x", "?", ""]) });
          } else if (t3 === 2) {
            const r = 2 + kk % 2, xx = 180 / (r + 1);
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMB \u05D2\u05D3\u05D5\u05DC\u05D4 \u05E4\u05D9 ${r} \u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA BMC. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA CMD?`, dg(r * xx), [dg(xx), dg(90), dg(180 - r * xx)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E7\u05D8\u05E0\u05D4 \u05D1\u05BEx. AMB \u05D5\u05BEBMC \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA, \u05D5\u05BECMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05BEAMB.", `x + ${r}x = 180, \u05DC\u05DB\u05DF ${r + 1}x = 180 \u05D5\u05BEx = ${xx}. AMB = ${r * xx}\u00B0, \u05D5\u05BECMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05D4 \u05D5\u05DC\u05DB\u05DF \u05E9\u05D5\u05D5\u05D4 \u05DC\u05D4.`, { kind: "shape", shape: fig(r * xx, [`${r}x`, "x", "?", ""]) });
          } else {
            const bb = 2 * (30 + 5 * (kk % 9));
            add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05E7\u05E8\u05DF ME \u05DE\u05D7\u05E6\u05D4 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA BMC \u05DC\u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMB \u05D1\u05EA ${180 - bb} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA BME?`, dg(bb / 2), [dg(bb), dg(180 - bb), dg((180 - bb) / 2)], "\u05E7\u05D5\u05D3\u05DD \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA BMC \u05D1\u05E2\u05D6\u05E8\u05EA \u05D4\u05E6\u05DE\u05D5\u05D3\u05D4 \u05DC\u05BEAMB, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05BE2.", `BMC \u05E6\u05DE\u05D5\u05D3\u05D4 \u05DC\u05BEAMB: 180 \u2212 ${180 - bb} = ${bb}\u00B0. ME \u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA, \u05D5\u05DC\u05DB\u05DF ${bb} : 2 = ${bb / 2}\u00B0.`, { kind: "shape", shape: fig(180 - bb, [dg(180 - bb), "?", "", ""]) });
          }
        }
      }
      // ---- 24: \u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D5\u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA
      {
        const cap = "AB = AC";
        const iso = (ap, labs, extra = {}) => ({ t: "tri", ang: [ap, (180 - ap) / 2, (180 - ap) / 2], lab: labs, L: ["A", "B", "C"], ticks: { AB: 1, AC: 1, BC: 0 }, cap, ...extra });
        if (l2 === 1) {
          if (kk % 2 === 0) {
            const ap = 20 + 2 * ((S * 3) % 50), bs = (180 - ap) / 2;
            add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD AB = AC. \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D0\u05E9 A \u05D1\u05EA ${ap} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 B?`, dg(bs), [dg(180 - ap), dg(ap), dg(Math.round(bs / 2 * 10) / 10 === bs / 2 && !Number.isInteger(bs / 2) ? bs + 5 : bs / 2)], "\u05D1\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05E9\u05D5\u05D5\u05EA. \u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D5\u05E9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 180.", `180 \u2212 ${ap} = ${180 - ap} \u05D4\u05D5\u05D0 \u05E1\u05DB\u05D5\u05DD \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1, \u05D5\u05D4\u05DF \u05E9\u05D5\u05D5\u05EA. \u05DC\u05DB\u05DF B = ${bs}\u00B0.`, { kind: "shape", shape: iso(ap, [dg(ap), "?", ""]) });
          } else {
            const bs = 35 + 2 * ((S * 3) % 20), ap = 180 - 2 * bs;
            add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD AB = AC. \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 B \u05D1\u05EA ${bs} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D0\u05E9 A?`, dg(ap), [dg(180 - bs), dg(bs), dg(180 - bs - 10)], "\u05D1\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05E9\u05D5\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05D2\u05DD C \u05E9\u05D5\u05D5\u05D4 \u05DC\u05BEB. \u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA 180.", `B = C = ${bs}\u00B0. \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05BE180: 180 \u2212 ${bs} \u2212 ${bs} = ${ap}. \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D0\u05E9 \u05D1\u05EA ${ap}\u00B0.`, { kind: "shape", shape: iso(ap, ["?", dg(bs), ""]) });
          }
        } else if (l2 === 2) {
          const v = kk % 3;
          if (v === 0) {
            const bs = 35 + 2 * ((S * 3) % 20), ap = 180 - 2 * bs;
            add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD AB = AC. \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 B \u05D1\u05EA ${bs} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 C?`, dg(bs), [dg(ap), dg(180 - bs), dg(90 - bs)], "\u05D1\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05E9\u05D5\u05D5\u05EA.", `AB = AC, \u05DC\u05DB\u05DF \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05D5\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA \u05D4\u05E9\u05D5\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA: C = B = ${bs}\u00B0.`, { kind: "shape", shape: iso(ap, ["", dg(bs), "?"]) });
          } else if (v === 1) {
            add2(topics[24], l2, k2, "\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05DB\u05DC \u05D0\u05D7\u05EA \u05DE\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA\u05D9\u05D5?", "60\u00B0", ["30\u00B0", "90\u00B0", "45\u00B0"], "\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA \u05DB\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA. \u05E1\u05DB\u05D5\u05DE\u05DF 180.", "\u05E9\u05DC\u05D5\u05E9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D5\u05E1\u05DB\u05D5\u05DE\u05DF 180\u00B0, \u05D5\u05DC\u05DB\u05DF \u05DB\u05DC \u05D0\u05D7\u05EA 180 \u00F7 3 = 60\u00B0.", { kind: "shape", shape: { t: "tri", ang: [60, 60, 60], lab: ["?", "", ""], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1, BC: 1 }, cap: "AB = AC = BC" } });
          } else {
            const sd = 3 + (S * 3) % 15;
            add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA \u05D0\u05D5\u05E8\u05DA \u05DB\u05DC \u05E6\u05DC\u05E2 ${sd} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05E9\u05D5\u05DC\u05E9?`, `${3 * sd} \u05E1\u05F4\u05DE`, [`${2 * sd} \u05E1\u05F4\u05DE`, `${sd + 3} \u05E1\u05F4\u05DE`, `${sd * sd} \u05E1\u05F4\u05DE`], "\u05D4\u05D9\u05E7\u05E3 \u05D4\u05D5\u05D0 \u05E1\u05DB\u05D5\u05DD \u05D0\u05D5\u05E8\u05DB\u05D9 \u05DB\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA.", `\u05E9\u05DC\u05D5\u05E9 \u05E6\u05DC\u05E2\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA: ${sd} + ${sd} + ${sd} = ${3 * sd} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "tri", ang: [60, 60, 60], lab: ["", "", ""], L: ["A", "B", "C"], ticks: { AB: 0, AC: 0, BC: 0 }, sides: { AB: String(sd), AC: String(sd), BC: String(sd) }, cap: "\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA" } });
          }
        } else {
          const v = kk % 4;
          const leg = 5 + (S * 3) % 9, base = 2 + (S * 5) % 8;
          const triS = (ang) => ({ t: "tri", ang, lab: ["", "", ""], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1, BC: 0 }, sides: { AB: String(leg), AC: String(leg), BC: String(base) }, cap });
          if (v === 0) {
            const ap = 2 * Math.round((Math.acos(base / (2 * leg)) * 180 / Math.PI)); void ap;
            const bA = Math.round(Math.acos(base / (2 * leg)) * 180 / Math.PI);
            add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD AB = AC = ${leg} \u05E1\u05F4\u05DE \u05D5\u05D4\u05D1\u05E1\u05D9\u05E1 BC = ${base} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05E9\u05D5\u05DC\u05E9?`, `${2 * leg + base} \u05E1\u05F4\u05DE`, [`${leg + base} \u05E1\u05F4\u05DE`, `${3 * leg} \u05E1\u05F4\u05DE`, `${2 * (leg + base)} \u05E1\u05F4\u05DE`], "\u05D4\u05D9\u05E7\u05E3 \u05D4\u05D5\u05D0 \u05E1\u05DB\u05D5\u05DD \u05DB\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA. \u05D1\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D9\u05E9 \u05E9\u05EA\u05D9 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05E9\u05D5\u05D5\u05EA \u05D5\u05D1\u05E1\u05D9\u05E1.", `${leg} + ${leg} + ${base} = ${2 * leg + base} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: triS([180 - 2 * bA, bA, bA]) });
          } else if (v === 1) {
            const sd = 4 + (S * 3) % 14;
            add2(topics[24], l2, k2, `\u05D4\u05D9\u05E7\u05E3 \u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA \u05D4\u05D5\u05D0 ${3 * sd} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D0\u05D5\u05E8\u05DA \u05DB\u05DC \u05E6\u05DC\u05E2?`, `${sd} \u05E1\u05F4\u05DE`, [`${3 * sd - 3} \u05E1\u05F4\u05DE`, `${sd * 2} \u05E1\u05F4\u05DE`, `${sd + 3} \u05E1\u05F4\u05DE`], "\u05DB\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA, \u05DC\u05DB\u05DF \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05D4\u05D9\u05E7\u05E3 \u05D1\u05E9\u05DC\u05D5\u05E9.", `${3 * sd} \u00F7 3 = ${sd} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "tri", ang: [60, 60, 60], lab: ["", "", ""], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1, BC: 1 }, cap: "\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA" } });
          } else if (v === 2) {
            const bA = Math.round(Math.acos(base / (2 * leg)) * 180 / Math.PI);
            const per = 2 * leg + base;
            add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD AB = AC = ${leg} \u05E1\u05F4\u05DE \u05D5\u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05E9\u05D5\u05DC\u05E9 ${per} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D0\u05D5\u05E8\u05DA \u05D4\u05D1\u05E1\u05D9\u05E1 BC?`, `${base} \u05E1\u05F4\u05DE`, [`${per - leg} \u05E1\u05F4\u05DE`, `${per - 2 * leg + 2} \u05E1\u05F4\u05DE`, `${leg} \u05E1\u05F4\u05DE`], "\u05D4\u05D9\u05E7\u05E3 \u05E4\u05D7\u05D5\u05EA \u05E9\u05EA\u05D9 \u05D4\u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05E0\u05D5\u05EA\u05DF \u05D0\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1.", `${per} \u2212 ${leg} \u2212 ${leg} = ${base} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "tri", ang: [180 - 2 * bA, bA, bA], lab: ["", "", ""], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1, BC: 0 }, sides: { AB: String(leg), AC: String(leg), BC: "?" }, cap } });
          } else {
            add2(topics[24], l2, k2, "\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D9\u05E9\u05E8 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05BEA \u05D5\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD, AB = AC. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA B?", "45\u00B0", ["90\u00B0", "60\u00B0", "30\u00B0"], "\u05D1\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05E9\u05D5\u05D5\u05EA. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D9\u05E9\u05E8\u05D4 \u05D4\u05D9\u05D0 90.", "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA B \u05D5\u05BEC \u05D4\u05D5\u05D0 180 \u2212 90 = 90, \u05D5\u05D4\u05DF \u05E9\u05D5\u05D5\u05EA. \u05DC\u05DB\u05DF \u05DB\u05DC \u05D0\u05D7\u05EA 45\u00B0.", { kind: "shape", shape: iso(90, ["", "?", ""], { right: 0 }) });
          }
        }
      }
      // ---- 25: \u05E1\u05DB\u05D5\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9
      {
        const cap = "\u05DE\u05E9\u05D5\u05DC\u05E9 ABC";
        const mk = (ang, lab, extra = {}) => ({ t: "tri", ang, lab, L: ["A", "B", "C"], ticks: {}, cap, ...extra });
        let A1 = 30 + 5 * ((S * 3) % 14), B1 = 35 + 5 * ((S * 7 + l2) % 14);
        for (let tr = 1; 180 - A1 - B1 < 30 && tr < 40; tr++) { A1 = 30 + 5 * ((S * 3 + tr) % 14); B1 = 35 + 5 * ((S * 7 + l2 + tr * 2) % 14); }
        if (A1 % 2) A1 -= 5 - 4;
        if (l2 === 1) {
          const C1 = 180 - A1 - B1;
          const pk = kk % 3;
          const ask = ["C", "A", "B"][pk];
          const ang = pk === 0 ? [A1, B1, C1] : pk === 1 ? [C1, A1, B1] : [A1, C1, B1];
          const lab = ang.map(dg); lab[pk === 0 ? 2 : pk === 1 ? 0 : 1] = "?";
          const g2 = ang.filter((_3, i) => lab[i] !== "?");
          add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05DF ${g2[0]}\u00B0 \u05D5\u05BE${g2[1]}\u00B0. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9\u05EA ${ask}?`, dg(180 - g2[0] - g2[1]), [dg(g2[0] + g2[1]), dg(180 - g2[0]), dg(360 - g2[0] - g2[1])], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05D4\u05D5\u05D0 180 \u05DE\u05E2\u05DC\u05D5\u05EA.", `${g2[0]} + ${g2[1]} = ${g2[0] + g2[1]}. \u05D0\u05D6 ${ask} = 180 \u2212 ${g2[0] + g2[1]} = ${180 - g2[0] - g2[1]}.`, { kind: "shape", shape: mk(ang, lab) });
        } else if (l2 === 2) {
          const ac = 20 + 5 * ((S * 3) % 14), oth = 90 - ac;
          if (kk % 2 === 0) add2(topics[25], l2, k2, `\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D9\u05E9\u05E8 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05BEB. \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D1\u05EA ${ac} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA C?`, dg(oth), [dg(180 - ac), dg(90 + ac), dg(ac)], "\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05D9\u05E9\u05E8 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D9\u05E9\u05E8\u05D4 \u05D4\u05D9\u05D0 90. \u05E1\u05DB\u05D5\u05DD \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D7\u05D3\u05D5\u05EA \u05D4\u05D5\u05D0 90.", `180 \u2212 90 \u2212 ${ac} = ${oth}. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD: 90 \u2212 ${ac} = ${oth}.`, { kind: "shape", shape: mk([ac, 90, oth], [dg(ac), "", "?"], { right: 1 }) });
          else {
            const bs = 25 + 5 * ((S * 3) % 12);
            add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D1\u05EA ${A1} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA B \u05E9\u05D5\u05D5\u05D4 \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA C. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA B?`, dg((180 - A1) / 2), [dg(180 - A1), dg(A1), dg((180 - A1) / 2 + 10)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA 180. \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05E9\u05D5\u05D5\u05EA \u05DE\u05EA\u05D7\u05DC\u05E7\u05D5\u05EA \u05E9\u05D5\u05D5\u05D4 \u05D1\u05E9\u05D0\u05E8\u05D9\u05EA.", `180 \u2212 ${A1} = ${180 - A1}. \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05E9\u05EA\u05D9\u05D9\u05DD: ${(180 - A1) / 2}\u00B0.`, { kind: "shape", shape: mk([A1, (180 - A1) / 2, (180 - A1) / 2], [dg(A1), "?", "?"]) });
            void bs;
          }
        } else {
          const sets = [[1, 2, 3], [1, 1, 2], [1, 2, 2], [2, 3, 4], [3, 4, 5], [1, 2, 6]];
          const rs = sets[(kk + C) % sets.length];
          const sum = rs[0] + rs[1] + rs[2];
          const u = 180 / sum;
          const idx = kk % 3;
          const nm = ["A", "B", "C"][idx];
          const ang = rs.map((r) => r * u);
          const lab = rs.map((r) => r === 1 ? "x" : `${r}x`);
          if (kk % 2 === 0) {
            const ds = [dg(u), dg(180 / 3), dg(rs[idx] * u + 10)].filter((s0) => s0 !== dg(rs[idx] * u));
            add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A, B \u05D5\u05BEC \u05D1\u05D9\u05D7\u05E1 ${rs.join(" : ")}. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${nm}?`, dg(rs[idx] * u), ds.concat([dg(rs[idx] * u + 20)]), "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05BEx, 2x \u05D5\u05DB\u05DF \u05D4\u05DC\u05D0\u05D4. \u05E1\u05DB\u05D5\u05DE\u05DF 180. \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA x.", `${rs.join(" + ")} = ${sum} \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD. \u05DB\u05DC \u05D7\u05DC\u05E7 ${180}\u00F7${sum} = ${u}\u00B0. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${nm} \u05D4\u05D9\u05D0 ${rs[idx]} \u00D7 ${u} = ${rs[idx] * u}\u00B0.`, { kind: "shape", shape: mk(ang, lab) });
          } else {
            const dA = 10 * (1 + kk % 8);
            const xx = (180 - dA) / 2;
            const aAng = 30 + 5 * ((S * 3) % 8);
            const bAng = aAng + dA, cAng = 180 - aAng - bAng;
            if (cAng >= 25) {
              add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D1\u05EA ${aAng} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D6\u05D5\u05D5\u05D9\u05EA B \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05BE${dA} \u05DE\u05E2\u05DC\u05D5\u05EA \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA A. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA C?`, dg(cAng), [dg(180 - aAng - dA), dg(bAng), dg(180 - aAng)].filter((s0) => s0 !== dg(cAng)), "\u05E7\u05D5\u05D3\u05DD \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA B. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E1\u05DB\u05D5\u05DD 180.", `B = ${aAng} + ${dA} = ${bAng}. \u05D0\u05D6 C = 180 \u2212 ${aAng} \u2212 ${bAng} = ${cAng}.`, { kind: "shape", shape: mk([aAng, bAng, cAng], [dg(aAng), "", "?"]) });
            } else {
              add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A, B \u05D5\u05BEC \u05D1\u05D9\u05D7\u05E1 ${rs.join(" : ")}. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${nm}?`, dg(rs[idx] * u), [dg(u), dg(60), dg(rs[idx] * u + 10), dg(rs[idx] * u + 20)].filter((s0) => s0 !== dg(rs[idx] * u)), "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05BEx, 2x \u05D5\u05DB\u05DF \u05D4\u05DC\u05D0\u05D4. \u05E1\u05DB\u05D5\u05DE\u05DF 180. \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA x.", `${rs.join(" + ")} = ${sum} \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD. \u05DB\u05DC \u05D7\u05DC\u05E7 ${u}\u00B0. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${nm} \u05D4\u05D9\u05D0 ${rs[idx] * u}\u00B0.`, { kind: "shape", shape: mk(ang, lab) });
              void xx;
            }
          }
        }
      }
      // ---- 26: \u05E1\u05DB\u05D5\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2
      {
        const cap = "\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD";
        const mk = (ang, lab, extra = {}) => ({ t: "quad", ang, lab, L: ["A", "B", "C", "D"], cap, ...extra });
        let a1 = 60 + 5 * ((S * 3) % 12), b1 = 70 + 5 * ((S * 5 + l2) % 12), c1 = 65 + 5 * ((S * 7 + l2 * 2) % 10);
        for (let tr = 1; (360 - a1 - b1 - c1 < 60 || 360 - a1 - b1 - c1 > 125) && tr < 200; tr++) { a1 = 60 + 5 * ((S * 3 + tr) % 12); b1 = 70 + 5 * ((S * 5 + l2 + tr * 3) % 12); c1 = 65 + 5 * ((S * 7 + l2 * 2 + tr * 5) % 10); }
        const d1 = 360 - a1 - b1 - c1;
        if (l2 === 1) {
          if (kk % 6 === 0) {
            add2(topics[26], l2, k2, "\u05DE\u05D4 \u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DB\u05DC \u05DE\u05E8\u05D5\u05D1\u05E2?", "360\u00B0", ["180\u00B0", "270\u00B0", "90\u00B0"], "\u05DE\u05E8\u05D5\u05D1\u05E2 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05DC\u05E7 \u05DC\u05E9\u05E0\u05D9 \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD \u05D1\u05E2\u05D6\u05E8\u05EA \u05D0\u05DC\u05DB\u05E1\u05D5\u05DF. \u05D1\u05DB\u05DC \u05DE\u05E9\u05D5\u05DC\u05E9 \u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA 180.", "\u05E9\u05E0\u05D9 \u05DE\u05E9\u05D5\u05DC\u05E9\u05D9\u05DD, 180 + 180 = 360. \u05DC\u05DB\u05DF \u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 \u05D4\u05D5\u05D0 360\u00B0.", { kind: "shape", shape: mk([a1, b1, c1, d1], ["", "", "", ""]) });
          } else {
            const pk = kk % 4;
            const ang = [a1, b1, c1, d1];
            const lab = ang.map(dg); lab[pk] = "?";
            const gv = ang.filter((_3, i) => i !== pk);
            const nm = "ABCD"[pk];
            const ansv = ang[pk];
            const sm3 = gv[0] + gv[1] + gv[2];
            add2(topics[26], l2, k2, `\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05E9\u05DC\u05D5\u05E9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05DF ${gv[0]}\u00B0, ${gv[1]}\u00B0 \u05D5\u05BE${gv[2]}\u00B0. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9\u05EA ${nm}?`, dg(ansv), [dg(sm3 - 180 > 0 ? sm3 - 180 : ansv + 10), dg(sm3), dg(ansv + 20)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 \u05D4\u05D5\u05D0 360 \u05DE\u05E2\u05DC\u05D5\u05EA.", `${gv[0]} + ${gv[1]} + ${gv[2]} = ${sm3}. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9\u05EA: 360 \u2212 ${sm3} = ${ansv}.`, { kind: "shape", shape: mk(ang, lab) });
          }
        } else if (l2 === 2) {
          const al = 50 + 5 * ((S * 3) % 15);
          const g3 = 360 - 180 - al;
          if (kk % 2 === 0) {
            add2(topics[26], l2, k2, `\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A \u05D5\u05BEB \u05D9\u05E9\u05E8\u05D5\u05EA. \u05D6\u05D5\u05D5\u05D9\u05EA C \u05D1\u05EA ${al} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA D?`, dg(g3), [dg(180 + al - 90 + 40), dg(al), dg(360 - al)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 360. \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D9\u05E9\u05E8\u05D5\u05EA \u05D4\u05DF 90 \u05D5\u05BE90.", `90 + 90 + ${al} = ${180 + al}. \u05D0\u05D6 D = 360 \u2212 ${180 + al} = ${g3}.`, { kind: "shape", shape: mk([90, 90, al, g3], ["", "", dg(al), "?"], { rights: [0, 1] }) });
          } else {
            const e = 360 - 2 * a1 - b1 > 40 ? a1 : 90;
            const dv = 360 - 2 * e - b1;
            add2(topics[26], l2, k2, `\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A \u05D5\u05BEB \u05E9\u05D5\u05D5\u05EA \u05D5\u05D1\u05E0\u05D5\u05EA ${e} \u05DE\u05E2\u05DC\u05D5\u05EA \u05DB\u05DC \u05D0\u05D7\u05EA. \u05D6\u05D5\u05D5\u05D9\u05EA C \u05D1\u05EA ${b1} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA D?`, dg(dv), [dg(360 - e - b1), dg(180 - b1), dg(dv + 10)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 360. \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D9\u05D3\u05D5\u05E2\u05D5\u05EA \u05DE\u05D2\u05DC\u05D4 \u05DB\u05DE\u05D4 \u05E0\u05E9\u05D0\u05E8.", `${e} + ${e} + ${b1} = ${2 * e + b1}. \u05D0\u05D6 D = 360 \u2212 ${2 * e + b1} = ${dv}.`, { kind: "shape", shape: mk([e, e, b1, dv], [dg(e), dg(e), dg(b1), "?"]) });
          }
        } else {
          if (kk % 2 === 0) {
            const ratios = [[1, 2, 3, 3], [1, 2, 2, 3], [2, 3, 3, 4], [1, 1, 2, 2], [3, 4, 5, 6]];
            const rs = ratios[(kk + C) % ratios.length];
            const tot = rs.reduce((s0, v2) => s0 + v2, 0), u = 360 / tot;
            const ang = rs.map((r) => r * u);
            if (Math.min(...ang) >= 50 && Math.max(...ang) <= 135 && Number.isInteger(u)) {
              const idx = kk % 4, nm = "ABCD"[idx];
              add2(topics[26], l2, k2, `\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A, B, C \u05D5\u05BED \u05D1\u05D9\u05D7\u05E1 ${rs.join(" : ")}. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${nm}?`, dg(ang[idx]), [dg(u), dg(ang[idx] + 10), dg(360 / 4), dg(ang[idx] - 10)].filter((s0) => s0 !== dg(ang[idx])), "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 360. \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05DC\u05D7\u05DC\u05E7\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05D9\u05D7\u05E1.", `${rs.join(" + ")} = ${tot} \u05D7\u05DC\u05E7\u05D9\u05DD. \u05DB\u05DC \u05D7\u05DC\u05E7: 360 \u00F7 ${tot} = ${u}\u00B0. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA ${nm} \u05D4\u05D9\u05D0 ${rs[idx]} \u00D7 ${u} = ${ang[idx]}\u00B0.`, { kind: "shape", shape: mk(ang, rs.map((r) => r === 1 ? "x" : `${r}x`)) });
            } else {
              const ang2 = [80, 80, 100, 100];
              add2(topics[26], l2, k2, "\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A \u05D5\u05BEB \u05D1\u05E0\u05D5\u05EA 80\u00B0 \u05DB\u05DC \u05D0\u05D7\u05EA, \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA C \u05D1\u05EA 100\u00B0. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA D?", "100\u00B0", ["80\u00B0", "90\u00B0", "110\u00B0"], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 360.", "80 + 80 + 100 = 260. \u05D0\u05D6 D = 360 \u2212 260 = 100\u00B0.", { kind: "shape", shape: mk(ang2, ["80\u00B0", "80\u00B0", "100\u00B0", "?"]) });
            }
          } else {
            const ex = 10 * (1 + kk % 5);
            const rest = 360 - a1 - b1;
            const cc = (rest - ex) / 2;
            if (Number.isInteger(cc) && cc >= 55 && cc + ex <= 135) {
              add2(topics[26], l2, k2, `\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D1\u05EA ${a1}\u00B0 \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA B \u05D1\u05EA ${b1}\u00B0. \u05D6\u05D5\u05D5\u05D9\u05EA D \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05BE${ex} \u05DE\u05E2\u05DC\u05D5\u05EA \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA C. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA C?`, dg(cc), [dg(cc + ex), dg(rest), dg(rest / 2)].filter((s0) => s0 !== dg(cc)), "\u05E7\u05D5\u05D3\u05DD \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05DB\u05DE\u05D4 \u05E0\u05E9\u05D0\u05E8 \u05DC\u05BEC \u05D5\u05BED \u05D9\u05D7\u05D3. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05E0\u05D9\u05D4\u05DF.", `C + D = 360 \u2212 ${a1} \u2212 ${b1} = ${rest}. D = C + ${ex}, \u05D5\u05DC\u05DB\u05DF 2C + ${ex} = ${rest} \u05D5\u05BEC = ${cc}\u00B0.`, { kind: "shape", shape: mk([a1, b1, cc, cc + ex], [dg(a1), dg(b1), "x", `x + ${ex}`]) });
            } else {
              add2(topics[26], l2, k2, `\u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 ABCD \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D1\u05EA ${a1}\u00B0 , \u05D6\u05D5\u05D5\u05D9\u05EA B \u05D1\u05EA ${b1}\u00B0 \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA C \u05D1\u05EA ${c1}\u00B0. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA D?`, dg(d1), [dg(180 - a1 - b1 > 0 ? 180 - a1 - b1 : d1 + 10), dg(a1 + b1 + c1), dg(d1 + 20)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 360.", `${a1} + ${b1} + ${c1} = ${a1 + b1 + c1}. \u05D0\u05D6 D = 360 \u2212 ${a1 + b1 + c1} = ${d1}.`, { kind: "shape", shape: mk([a1, b1, c1, d1], [dg(a1), dg(b1), dg(c1), "?"]) });
            }
          }
        }
      }
      // ---- 27: \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E4\u05E8
      {
        const sc = l2 === 1 ? 1 : l2 === 2 ? 2 : 3;
        const dec = (n) => (Math.round(Math.abs(n) * 10) % 10 === 0 ? Math.abs(n).toFixed(0) : Math.abs(n).toFixed(1));
        const P = (n) => ltr(n < 0 ? `(\u2212${dec(n)})` : `(+${dec(n)})`);
        const val = (i) => { const u = (S * (3 + i) + 7 * i + l2 * 5) % (sc === 1 ? 19 : sc === 2 ? 39 : 79) + 1; const v = sc === 1 ? u : u / (sc === 2 ? 2 : 10) ; return ((S + i * 3 + l2) % 2 ? -1 : 1) * v; };
        const t = (kk + l2) % 7;
        if (t === 0) {
          let a = val(0), b = val(1);
          if (a === b) b = -b;
          const ans = a < b ? "<" : ">";
          add2(topics[27], l2, k2, `\u05D4\u05E9\u05DC\u05D9\u05DE\u05D5 \u05D1\u05DE\u05D7\u05D1\u05E8\u05EA \u05D0\u05EA \u05D0\u05D7\u05D3 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD >, < \u05D0\u05D5 = : ${P(a)} \u25A1 ${P(b)}`, ans, ["<", ">", "=", "\u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D3\u05E2\u05EA"].filter((x) => x !== ans), "\u05DE\u05DE\u05E7\u05DE\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05DE\u05E1\u05E4\u05E8 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8.", `\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD ${P(a)} ${a < b ? "\u05DE\u05E9\u05DE\u05D0\u05DC" : "\u05DE\u05D9\u05DE\u05D9\u05DF"} \u05DC\u05BE${P(b)}, \u05D5\u05DC\u05DB\u05DF ${P(a)} ${ans} ${P(b)}.`);
        } else if (t === 1) {
          const a = val(2);
          add2(topics[27], l2, k2, `\u05DE\u05D4\u05D5 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05DC\u05DE\u05E1\u05E4\u05E8 ${P(a)} ?`, P(-a), [P(a), P(a + (a < 0 ? 1 : -1) * (sc === 3 ? 0.1 : 1)), P(-a + (sc === 3 ? 0.1 : 1))], "\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05BE0 \u05DE\u05E9\u05E0\u05D9 \u05E6\u05D3\u05D3\u05D9\u05D5, \u05D5\u05DC\u05DB\u05DF \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC\u05D4\u05DD \u05D4\u05E4\u05D5\u05DA.", `\u05D4\u05DE\u05E8\u05D7\u05E7 \u05E9\u05DC ${P(a)} \u05DE\u05BE0 \u05D4\u05D5\u05D0 ${dec(a)}. \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E0\u05DE\u05E6\u05D0 \u05D1\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9 \u05E9\u05DC 0 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7: ${P(-a)}.`);
        } else if (t === 2) {
          const vs = [val(0), val(1), val(2), val(3), val(4)].filter((x, i, ar) => ar.indexOf(x) === i);
          if (vs.length >= 4) {
            const small = (S + kk) % 2 === 0;
            const ans = small ? Math.min(...vs) : Math.max(...vs);
            add2(topics[27], l2, k2, `\u05D1\u05D9\u05DF \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD ${vs.map(P).join(" \u05D5\u05BE")} \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 ${small ? "\u05D4\u05E7\u05D8\u05DF" : "\u05D4\u05D2\u05D3\u05D5\u05DC"} \u05D1\u05D9\u05D5\u05EA\u05E8?`, P(ans), vs.filter((x) => x !== ans).map(P), small ? "\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E7\u05D8\u05DF \u05D1\u05D9\u05D5\u05EA\u05E8 \u05D4\u05D5\u05D0 \u05D6\u05D4 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D4\u05DB\u05D9 \u05E9\u05DE\u05D0\u05DC\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05D1\u05D9\u05DF \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D6\u05D4 \u05E9\u05E2\u05E8\u05DB\u05D5 \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8." : "\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC \u05D1\u05D9\u05D5\u05EA\u05E8 \u05E0\u05DE\u05E6\u05D0 \u05D4\u05DB\u05D9 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.", `\u05DE\u05E1\u05D3\u05E8\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD: ${[...vs].sort((x, y) => x - y).map(P).join(" , ")}. ${small ? "\u05D4\u05E7\u05D8\u05DF" : "\u05D4\u05D2\u05D3\u05D5\u05DC"} \u05D1\u05D9\u05D5\u05EA\u05E8 \u05D4\u05D5\u05D0 ${P(ans)}.`);
          } else add2(topics[27], l2, k2, `\u05DE\u05D4\u05D5 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05DC\u05DE\u05E1\u05E4\u05E8 ${P(val(0))} ?`, P(-val(0)), [P(val(0)), P(-val(0) + 1), P(val(0) + 2)], "\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05BE0 \u05DE\u05E9\u05E0\u05D9 \u05E6\u05D3\u05D3\u05D9\u05D5.", `\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05DC\u05BE${P(val(0))} \u05D4\u05D5\u05D0 ${P(-val(0))}.`);
        } else if (t === 3) {
          const lo = -(1 + (S % (sc + 2))) - 0.5, hi = 1 + ((S * 3) % (sc + 2));
          const cnt = hi - Math.ceil(lo) + 1;
          add2(topics[27], l2, k2, `\u05DB\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05D9\u05DF ${P(lo)} \u05DC\u05D1\u05D9\u05DF ${P(hi)} , \u05DB\u05D5\u05DC\u05DC ${P(hi)} ?`, String(cnt), [String(cnt - 1), String(cnt + 1), String(cnt + 2)], "\u05DE\u05D5\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05E9\u05DC\u05DE\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF, \u05D5\u05E9\u05DE\u05D9\u05DD \u05DC\u05D1 \u05D0\u05DD \u05D4\u05E7\u05E6\u05D4 \u05E0\u05DB\u05DC\u05DC.", `\u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05E9\u05DC\u05DE\u05D9\u05DD \u05D4\u05DD ${Array.from({ length: cnt }, (_, i) => Math.ceil(lo) + i).map(P).join(" , ")}. \u05D9\u05E9 ${cnt} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.`);
        } else if (t === 4) {
          const a = -(2 + (S % (3 + sc * 3)));
          const lo = (kk % 2) ? a : -a - 2;
          add2(topics[27], l2, k2, `\u05E7\u05D1\u05E2\u05D5 \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05DD \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05D0\u05D9\u05BE\u05D4\u05E9\u05D5\u05D5\u05D9\u05D5\u05DF ${P(lo)} < \u25A1 < ${P(lo + 2)}`, P(lo + 1), [P(lo), P(lo + 2), P(lo + 3)], "\u05D4\u05DE\u05E1\u05E4\u05E8 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA \u05D2\u05D3\u05D5\u05DC \u05DE\u05D4\u05E7\u05E6\u05D4 \u05D4\u05E9\u05DE\u05D0\u05DC\u05D9 \u05D5\u05E7\u05D8\u05DF \u05DE\u05D4\u05E7\u05E6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9.", `\u05D1\u05D9\u05DF ${P(lo)} \u05DC\u05D1\u05D9\u05DF ${P(lo + 2)} \u05E0\u05DE\u05E6\u05D0 \u05E8\u05E7 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05DD \u05D0\u05D7\u05D3: ${P(lo + 1)}.`);
        } else if (t === 5) {
          const names = ["\u05D9\u05E0\u05D5\u05D0\u05E8", "\u05E4\u05D1\u05E8\u05D5\u05D0\u05E8", "\u05DE\u05E8\u05E5", "\u05D0\u05E4\u05E8\u05D9\u05DC"];
          const tv = [0, 1, 2, 3].map((i) => { const x = -(1 + ((S * (2 + i) + i * 7 + l2) % 360)) / 10; return x; }).filter((x, i, ar) => ar.indexOf(x) === i);
          if (tv.length === 4) {
            const cold = (S + kk) % 2 === 0;
            const ans = cold ? Math.min(...tv) : Math.max(...tv);
            const mi = tv.indexOf(ans);
            add2(topics[27], l2, k2, `\u05D1\u05E2\u05D9\u05E8 \u05D1\u05E6\u05E4\u05D5\u05DF \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D4\u05DE\u05DE\u05D5\u05E6\u05E2\u05EA \u05D4\u05D9\u05D9\u05EA\u05D4: ${names.map((n, i) => `${n} ${P(tv[i])}\u00B0C`).join(" , ")}. \u05D1\u05D0\u05D9\u05D6\u05D4 \u05D7\u05D5\u05D3\u05E9 \u05D4\u05D9\u05D4 ${cold ? "\u05D4\u05DB\u05D9 \u05E7\u05E8" : "\u05D4\u05DB\u05D9 \u05E4\u05D7\u05D5\u05EA \u05E7\u05E8"} ?`, names[mi], names.filter((_, i) => i !== mi), "\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05E0\u05DE\u05D5\u05DB\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05D4\u05D9\u05D0 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05D1\u05D9\u05DF \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DC\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E7\u05D8\u05DF \u05D9\u05D5\u05EA\u05E8.", `${cold ? "\u05D4\u05E7\u05D8\u05DF" : "\u05D4\u05D2\u05D3\u05D5\u05DC"} \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DE\u05D1\u05D9\u05DF \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05D5\u05D0 ${P(ans)}, \u05D5\u05DC\u05DB\u05DF ${names[mi]}.`);
          } else add2(topics[27], l2, k2, `\u05DE\u05D4\u05D5 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05DC\u05DE\u05E1\u05E4\u05E8 ${P(val(1))} ?`, P(-val(1)), [P(val(1)), P(-val(1) + 1), P(val(1) - 1)], "\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05BE0 \u05DE\u05E9\u05E0\u05D9 \u05E6\u05D3\u05D3\u05D9\u05D5.", `\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05DC\u05BE${P(val(1))} \u05D4\u05D5\u05D0 ${P(-val(1))}.`);
        } else {
          const x1 = -(1 + S % 4) * (kk % 2 ? 1 : -1), w = 2 + (S + 1) % 5, y1 = -(1 + (S * 2) % 3), h = 2 + (S + 2) % 4;
          const x2 = x1 + w, y2b = y1 + h;
          const area = kk % 2 === 0;
          const ans = area ? w * h : 2 * (w + h);
          add2(topics[27], l2, k2, `\u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD \u05DE\u05DC\u05D1\u05DF ABCD \u05E6\u05DC\u05E2\u05D5\u05EA\u05D9\u05D5 \u05DE\u05E7\u05D1\u05D9\u05DC\u05D5\u05EA \u05DC\u05E6\u05D9\u05E8\u05D9\u05DD. \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5: A ${xy(x1, y1)} , B ${xy(x2, y1)} , C ${xy(x2, y2b)} , D ${xy(x1, y2b)}. \u05DE\u05D4 ${area ? "\u05E9\u05D8\u05D7 \u05D4\u05DE\u05DC\u05D1\u05DF \u05D1\u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E8\u05D9\u05D1\u05D5\u05E2\u05D9\u05D5\u05EA" : "\u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05DC\u05D1\u05DF \u05D1\u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D0\u05D5\u05E8\u05DA"} ?`, String(ans), [String(area ? 2 * (w + h) : w * h), String(ans + 2), String(ans - 1), String(w + h)], "\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D0\u05EA \u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA \u05DE\u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05DC\u05E4\u05D9 \u05D4\u05E0\u05D5\u05E1\u05D7\u05D4.", `\u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9\u05EA ${w} \u05D5\u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2 \u05D4\u05D0\u05E0\u05DB\u05D9\u05EA ${h}. ${area ? `\u05E9\u05D8\u05D7: ${w} \u00D7 ${h} = ${ans}.` : `\u05D4\u05D9\u05E7\u05E3: 2 \u00D7 (${w} + ${h}) = ${ans}.`}`, { kind: "rect", rect: [x1, y1, x2, y2b], L: ["A", "B", "C", "D"] });
        }
      }
    }
     // ---- \u05E9\u05D0\u05DC\u05D5\u05EA \u05D1\u05D5\u05E0\u05D5\u05E1 (\u05E8\u05DE\u05D4 4) \u05DC\u05DB\u05DC \u05D4\u05E0\u05D5\u05E9\u05D0\u05D9\u05DD: \u05E7\u05E9\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8, \u05E9\u05D5\u05D5\u05EA 2 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA
    for (let k2 = 0; k2 < 24; k2++) {
      const kk = cycle === 0 ? k2 : Math.floor(rng() * 24);
      const S = kk + C * 5, l2 = 4, v = (kk + C) % 2;
      { const d = 3 + kk % 6;
        if (v === 0) add2(topics[0], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A \u05E0\u05DE\u05E6\u05D0\u05EA \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEx, \u05D1\u05D3\u05D9\u05D5\u05E7 ${d} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05E8\u05D0\u05E9\u05D9\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05D4?`, xy(-d, 0), [xy(d, 0), xy(0, -d), xy(-d, -d)], "\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05BEx: \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05E9\u05DC\u05D4 \u05D4\u05D5\u05D0 0. \u05E9\u05DE\u05D0\u05DC \u05DE\u05D4\u05E8\u05D0\u05E9\u05D9\u05EA \u05E4\u05D9\u05E8\u05D5\u05E9\u05D5 x \u05E9\u05DC\u05D9\u05DC\u05D9.", `${d} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E9\u05DE\u05D0\u05DC\u05D4: x = \u2212${d}. \u05E2\u05DC \u05D4\u05E6\u05D9\u05E8: y = 0. \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: ${xy(-d, 0)}.`, { kind: "point", point: [-d, 0] });
        else add2(topics[0], l2, k2, `\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05E9\u05DC \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A \u05D4\u05D5\u05D0 ${d}, \u05D5\u05D4\u05D9\u05D0 \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05E0\u05D9, ${d} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05DE\u05E6\u05D9\u05E8 \u05D4\u05BEy. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05D4?`, xy(-d, d), [xy(d, d), xy(-d, -d), xy(d, -d)], "\u05D1\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05E0\u05D9 x \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05BEy \u05D7\u05D9\u05D5\u05D1\u05D9. \u05D4\u05DE\u05E8\u05D7\u05E7 \u05DE\u05E6\u05D9\u05E8 \u05D4\u05BEy \u05E7\u05D5\u05D1\u05E2 \u05D0\u05EA x.", `\u05DE\u05E8\u05D7\u05E7 ${d} \u05DE\u05E6\u05D9\u05E8 \u05D4\u05BEy \u05D1\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E9\u05E0\u05D9: x = \u2212${d}. \u05E0\u05EA\u05D5\u05DF y = ${d}. \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: ${xy(-d, d)}.`, { kind: "point", point: [-d, d] }); }
      { const a1 = 1 + kk % 4, b1 = 2 + kk % 5;
        add2(topics[1], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 B \u05E0\u05DE\u05E6\u05D0\u05EA ${a1 + 1} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D5-${b1} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05DE\u05EA\u05D7\u05EA \u05DC\u05E0\u05E7\u05D5\u05D3\u05D4 A ${xy(-a1, b1 + 2)}. \u05DE\u05D4\u05DD \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 B?`, xy(1, 2), [xy(-a1 + a1 + 1, b1 + 2 + b1), xy(-a1 - a1 - 1, b1 + 2 - b1), xy(-a1 + a1, b1 + 2 - b1)], "\u05D6\u05D6\u05D9\u05DD \u05DE\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05E0\u05EA\u05D5\u05E0\u05D4: \u05D9\u05DE\u05D9\u05E0\u05D4 \u05DE\u05D2\u05D3\u05D9\u05DC \u05D0\u05EA x, \u05D5\u05DE\u05D8\u05D4 \u05DE\u05E7\u05D8\u05D9\u05DF \u05D0\u05EA y.", `x: \u2212${a1} + ${a1 + 1} = 1. y: ${b1 + 2} \u2212 ${b1} = 2. \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: ${xy(1, 2)}.`, { kind: "point", point: [-a1, b1 + 2] }); }
      { const w = 2 + kk % 5, L2 = w + 2 + kk % 4, P = 2 * (w + L2);
        if (v === 0) add2(topics[2], l2, k2, `\u05D4\u05D9\u05E7\u05E3 \u05DE\u05DC\u05D1\u05DF \u05D4\u05D5\u05D0 ${P} \u05E1\u05F4\u05DE. \u05D0\u05D5\u05E8\u05DB\u05D5 ${L2} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05E8\u05D5\u05D7\u05D1\u05D5?`, `${w} \u05E1\u05F4\u05DE`, [`${L2} \u05E1\u05F4\u05DE`, `${P - L2} \u05E1\u05F4\u05DE`, `${(P - 2 * L2)} \u05E1\u05F4\u05DE`], "\u05D1\u05D4\u05D9\u05E7\u05E3 \u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05D9 \u05D0\u05D5\u05E8\u05DB\u05D9\u05DD \u05D5\u05E9\u05E0\u05D9 \u05E8\u05D5\u05D7\u05D1\u05D9\u05DD. \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05D4\u05D4\u05D9\u05E7\u05E3 \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05D0\u05D5\u05E8\u05DB\u05D9\u05DD \u05D5\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05BE2.", `${P} \u2212 2\u00D7${L2} = ${P - 2 * L2}, \u05D5\u05D7\u05DC\u05E7\u05D9 2: ${w}. \u05D4\u05E8\u05D5\u05D7\u05D1 ${w} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "quad", ang: [90, 90, 90, 90], rights: [0, 1, 2, 3], L: ["A", "B", "C", "D"], sides: { AB: `${L2} \u05E1\u05F4\u05DE`, BC: "?", CD: `${L2} \u05E1\u05F4\u05DE`, DA: "?" }, cap: `\u05D4\u05D9\u05E7\u05E3 ${P} \u05E1\u05F4\u05DE` } });
        else add2(topics[2], l2, k2, `\u05E8\u05D5\u05D7\u05D1 \u05DE\u05DC\u05D1\u05DF ${w} \u05E1\u05F4\u05DE \u05D5\u05D0\u05D5\u05E8\u05DB\u05D5 \u05D2\u05D3\u05D5\u05DC \u05DE\u05E8\u05D5\u05D7\u05D1\u05D5 \u05D1\u05BE${L2 - w} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05DC\u05D1\u05DF?`, `${P} \u05E1\u05F4\u05DE`, [`${w + L2} \u05E1\u05F4\u05DE`, `${P - 2} \u05E1\u05F4\u05DE`, `${2 * L2} \u05E1\u05F4\u05DE`], "\u05E7\u05D5\u05D3\u05DD \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D4\u05D9\u05E7\u05E3: \u05E9\u05E0\u05D9 \u05D0\u05D5\u05E8\u05DB\u05D9\u05DD \u05D5\u05E2\u05D5\u05D3 \u05E9\u05E0\u05D9 \u05E8\u05D5\u05D7\u05D1\u05D9\u05DD.", `\u05D0\u05D5\u05E8\u05DA: ${w} + ${L2 - w} = ${L2}. \u05D4\u05D9\u05E7\u05E3: 2\u00D7(${L2} + ${w}) = ${P} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "quad", ang: [90, 90, 90, 90], rights: [0, 1, 2, 3], L: ["A", "B", "C", "D"], sides: { AB: "?", BC: `${w} \u05E1\u05F4\u05DE`, CD: "?", DA: `${w} \u05E1\u05F4\u05DE` }, cap: `\u05D4\u05D0\u05D5\u05E8\u05DA \u05D2\u05D3\u05D5\u05DC \u05DE\u05D4\u05E8\u05D5\u05D7\u05D1 \u05D1\u05BE${L2 - w} \u05E1\u05F4\u05DE` } }); }
      { const w = 3 + kk % 4, L2 = w + 1 + kk % 3, A2 = w * L2;
        if (v === 0) add2(topics[3], l2, k2, `\u05E9\u05D8\u05D7 \u05DE\u05DC\u05D1\u05DF ${A2} \u05E1\u05DE\u05F4\u05E8 \u05D5\u05E8\u05D5\u05D7\u05D1\u05D5 ${w} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D4\u05D9\u05E7\u05E4\u05D5?`, `${2 * (w + L2)} \u05E1\u05F4\u05DE`, [`${A2} \u05E1\u05F4\u05DE`, `${w + L2} \u05E1\u05F4\u05DE`, `${4 * L2} \u05E1\u05F4\u05DE`], "\u05DE\u05E9\u05D8\u05D7 \u05D5\u05E8\u05D5\u05D7\u05D1 \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05D5\u05E8\u05DA \u05D1\u05D7\u05D9\u05DC\u05D5\u05E7, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D4\u05D9\u05E7\u05E3.", `\u05D0\u05D5\u05E8\u05DA: ${A2} : ${w} = ${L2}. \u05D4\u05D9\u05E7\u05E3: 2\u00D7(${L2} + ${w}) = ${2 * (w + L2)} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "quad", ang: [90, 90, 90, 90], rights: [0, 1, 2, 3], L: ["A", "B", "C", "D"], sides: { AB: "?", BC: `${w} \u05E1\u05F4\u05DE`, CD: "?", DA: `${w} \u05E1\u05F4\u05DE` }, cap: `\u05E9\u05D8\u05D7 ${A2} \u05E1\u05DE\u05F4\u05E8` } });
        else add2(topics[3], l2, k2, `\u05D0\u05D5\u05E8\u05DA \u05DE\u05DC\u05D1\u05DF \u05D2\u05D3\u05D5\u05DC \u05E4\u05D9 2 \u05DE\u05E8\u05D5\u05D7\u05D1\u05D5. \u05E9\u05D8\u05D7\u05D5 ${2 * w * w} \u05E1\u05DE\u05F4\u05E8. \u05DE\u05D4 \u05E8\u05D5\u05D7\u05D1\u05D5?`, `${w} \u05E1\u05F4\u05DE`, [`${2 * w} \u05E1\u05F4\u05DE`, `${w * w} \u05E1\u05F4\u05DE`, `${w + 2} \u05E1\u05F4\u05DE`], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E8\u05D5\u05D7\u05D1 \u05D1\u05BEx. \u05D4\u05D0\u05D5\u05E8\u05DA \u05D4\u05D5\u05D0 2x \u05D5\u05D4\u05E9\u05D8\u05D7 \u05D4\u05D5\u05D0 2x\u00B2.", `2x\u00B2 = ${2 * w * w}, \u05DC\u05DB\u05DF x\u00B2 = ${w * w} \u05D5\u05BEx = ${w}. \u05D4\u05E8\u05D5\u05D7\u05D1 ${w} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "quad", ang: [90, 90, 90, 90], rights: [0, 1, 2, 3], L: ["A", "B", "C", "D"], sides: { AB: ltr("2x"), BC: ltr("x"), CD: ltr("2x"), DA: ltr("x") }, cap: `\u05E9\u05D8\u05D7 ${2 * w * w} \u05E1\u05DE\u05F4\u05E8` } }); }
      { const s0 = 2 + kk % 5, m1 = 4 + kk % 8;
        if (v === 0) add2(topics[5], l2, k2, `\u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05BE${s0}, \u05D6\u05D6\u05D9\u05DD ${s0 + m1 - 2} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E9\u05DE\u05D0\u05DC\u05D4 \u05D5\u05D0\u05D7\u05E8 \u05DB\u05DA ${m1} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D9\u05DE\u05D9\u05E0\u05D4. \u05D4\u05D9\u05DB\u05DF \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD?`, fmt(s0 - (s0 + m1 - 2) + m1), [fmt(s0 - (s0 + m1 - 2) - m1), fmt(s0 + m1), fmt(2)], "\u05E2\u05D5\u05E9\u05D9\u05DD \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05EA\u05E0\u05D5\u05E2\u05D5\u05EA \u05D0\u05D7\u05EA \u05D0\u05D7\u05E8\u05D9 \u05D4\u05E9\u05E0\u05D9\u05D9\u05D4, \u05E6\u05E2\u05D3 \u05E6\u05E2\u05D3.", `${s0} \u2212 ${s0 + m1 - 2} = ${s0 - (s0 + m1 - 2)}, \u05D5\u05D0\u05D6 + ${m1}: \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD \u05DC\u05BE${s0 - (s0 + m1 - 2) + m1}.`, { kind: "numline", nl: [[s0, fmt(s0)], [2 - m1, fmt(2 - m1)], [2, "?"]], mv: [[s0, 2 - m1, "\u2212" + (s0 + m1 - 2)], [2 - m1, 2, "+" + m1]] });
        else add2(topics[5], l2, k2, `\u05D0\u05D7\u05E8\u05D9 \u05EA\u05E0\u05D5\u05E2\u05D4 \u05E9\u05DC ${m1} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D4\u05D2\u05E2\u05E0\u05D5 \u05DC\u05DE\u05E1\u05E4\u05E8 ${m1 - s0 - 3}. \u05DE\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05EA\u05D7\u05DC\u05E0\u05D5?`, fmt(-s0 - 3), [fmt(m1 - s0 - 3 + m1), fmt(s0 + 3), fmt(-s0 - 3 - m1)], "\u05D4\u05D5\u05E4\u05DB\u05D9\u05DD \u05D0\u05EA \u05D4\u05DB\u05D9\u05D5\u05D5\u05DF: \u05DB\u05D3\u05D9 \u05DC\u05D7\u05D6\u05D5\u05E8 \u05DC\u05D4\u05EA\u05D7\u05DC\u05D4 \u05D6\u05D6\u05D9\u05DD \u05E9\u05DE\u05D0\u05DC\u05D4 \u05D0\u05EA \u05D0\u05D5\u05EA\u05D4 \u05DB\u05DE\u05D5\u05EA \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA.", `${m1 - s0 - 3} \u2212 ${m1} = ${-s0 - 3}. \u05D4\u05EA\u05D7\u05DC\u05E0\u05D5 \u05D1\u05BE${-s0 - 3}.`, { kind: "numline", nl: [[-s0 - 3, "?"], [m1 - s0 - 3, fmt(m1 - s0 - 3)]], mv: [[-s0 - 3, m1 - s0 - 3, "+" + m1]] }); }
      { const a1 = 2 + kk % 6;
        if (v === 0) add2(topics[6], l2, k2, `\u05DB\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05D2\u05D3\u05D5\u05DC\u05D9\u05DD \u05DE\u05BE\u2212${a1} \u05D5\u05E7\u05D8\u05E0\u05D9\u05DD \u05DE\u05BE${a1 - 1}?`, fmt(2 * a1 - 2), [fmt(2 * a1 - 1), fmt(2 * a1 - 3), fmt(a1)], "\u05E8\u05D5\u05E9\u05DE\u05D9\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05E9\u05DC\u05DE\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D4\u05E7\u05E6\u05D5\u05D5\u05EA, \u05D1\u05DC\u05D9 \u05DC\u05DB\u05DC\u05D5\u05DC \u05D0\u05EA \u05D4\u05E7\u05E6\u05D5\u05D5\u05EA \u05E2\u05E6\u05DE\u05DD.", `\u05DE\u05BE\u2212${a1 - 1} \u05E2\u05D3 ${a1 - 2}, \u05D5\u05D2\u05DD 0: \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC ${2 * a1 - 2} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.`);
        else add2(topics[6], l2, k2, `\u05DE\u05D4 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC \u05D1\u05D9\u05D5\u05EA\u05E8 \u05DE\u05D1\u05D9\u05DF: \u2212${a1}, \u2212${a1 + 2}, 0, \u22121?`, "0", ["\u22121", `\u2212${a1}`, `\u2212${a1 + 2}`], "\u05D0\u05E4\u05E1 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9.", `\u05DB\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D7\u05D5\u05E5 \u05DE\u05BE0 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D5\u05BE0 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DB\u05D5\u05DC\u05DD.`); }
      { const a1 = 3 + kk % 6;
        if (v === 0) add2(topics[7], l2, k2, `\u05DE\u05D4\u05D5 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC \u2212${a1}?`, fmt(-a1), [fmt(a1), "0", fmt(-2 * a1)], "\u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF. \u05E2\u05D5\u05E9\u05D9\u05DD \u05D6\u05D0\u05EA \u05E4\u05E2\u05DE\u05D9\u05D9\u05DD.", `\u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC \u2212${a1} \u05D4\u05D5\u05D0 ${a1}, \u05D5\u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC ${a1} \u05D4\u05D5\u05D0 \u2212${a1}.`);
        else add2(topics[7], l2, k2, `\u05DE\u05D4 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05E0\u05DE\u05E6\u05D0 ${a1} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E9\u05DE\u05D0\u05DC \u05DC\u05BE2?`, fmt(a1 - 2), [fmt(2 - a1), fmt(a1 + 2), fmt(-2)], "\u05E7\u05D5\u05D3\u05DD \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E2\u05DC \u05D4\u05E6\u05D9\u05E8, \u05D5\u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05D7\u05DC\u05D9\u05E4\u05D9\u05DD \u05E1\u05D9\u05DE\u05DF.", `${a1} \u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05E9\u05DE\u05D0\u05DC \u05DC\u05BE2: 2 \u2212 ${a1} = ${2 - a1}. \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC\u05D5: ${a1 - 2}.`); }
      { const a1 = 4 + kk % 5, b1 = 2 + kk % 3;
        if (v === 0) add2(topics[8], l2, k2, `|\u2212${a1}| + |${b1}| = ?`, fmt(a1 + b1), [fmt(a1 - b1), fmt(b1 - a1), fmt(-(a1 + b1))], "\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8 \u05D4\u05D5\u05D0 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05D0\u05E4\u05E1, \u05EA\u05DE\u05D9\u05D3 \u05D7\u05D9\u05D5\u05D1\u05D9. \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05DB\u05DC \u05D0\u05D7\u05D3 \u05D1\u05E0\u05E4\u05E8\u05D3 \u05D5\u05D0\u05D6 \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD.", `|\u2212${a1}| = ${a1} \u05D5\u05BE|${b1}| = ${b1}. \u05D4\u05E1\u05DB\u05D5\u05DD: ${a1 + b1}.`);
        else add2(topics[8], l2, k2, `\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05E2\u05E8\u05DB\u05D5 \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8 ${a1}?`, fmt(-a1), [fmt(a1), "0", fmt(-2 * a1)], "\u05DC\u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8. \u05DE\u05D1\u05E7\u05E9\u05D9\u05DD \u05D3\u05D5\u05D5\u05E7\u05D0 \u05D0\u05EA \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9.", `\u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD ${a1} \u05D5\u05BE\u2212${a1} \u05DE\u05E8\u05D5\u05D7\u05E7\u05D9\u05DD ${a1} \u05DE\u05D0\u05E4\u05E1. \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D5\u05D0 \u2212${a1}.`); }
      { const a1 = 3 + kk % 7, b1 = 1 + kk % 5;
        add2(topics[9], l2, k2, `${a1} + (\u2212${a1}) + (\u2212${b1}) = ?`, fmt(-b1), [fmt(b1), "0", fmt(-a1 - b1)], "\u05DE\u05E1\u05E4\u05E8 \u05D5\u05E2\u05D5\u05D3 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05D0\u05E4\u05E1. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05D1\u05E8 \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05D4\u05D6\u05D5\u05D2 \u05D4\u05E0\u05D2\u05D3\u05D9.", `${a1} + (\u2212${a1}) = 0, \u05D5\u05E0\u05E9\u05D0\u05E8 (\u2212${b1}). \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4: \u2212${b1}.`); }
      { const a1 = 2 + kk % 4, b1 = 3 + kk % 5, c1 = 5 + kk % 6;
        if (v === 0) add2(topics[10], l2, k2, `(\u2212${b1}) + (\u2212${c1}) + ${a1} = ?`, fmt(a1 - b1 - c1), [fmt(b1 + c1 - a1), fmt(a1 + b1 + c1), fmt(-a1 - b1 - c1)], "\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D5\u05D0\u05D6 \u05DE\u05D5\u05E1\u05D9\u05E4\u05D9\u05DD \u05D0\u05EA \u05D4\u05D7\u05D9\u05D5\u05D1\u05D9.", `(\u2212${b1}) + (\u2212${c1}) = \u2212${b1 + c1}, \u05D5\u05E2\u05D5\u05D3 ${a1}: ${a1 - b1 - c1}.`);
        else add2(topics[10], l2, k2, `\u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05D1\u05D5\u05E7\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u2212${a1} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D1\u05E6\u05D4\u05E8\u05D9\u05D9\u05DD \u05E2\u05DC\u05EA\u05D4 \u05D1\u05BE${c1} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9\u05DC\u05D4 \u05D9\u05E8\u05D3\u05D4 \u05D1\u05BE${b1} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05DC\u05D9\u05DC\u05D4?`, fmt(c1 - a1 - b1), [fmt(c1 - a1 + b1), fmt(-a1 - b1 + c1 + 1), fmt(a1 + b1 - c1)], "\u05E2\u05DC\u05D9\u05D9\u05D4 \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D9\u05E8\u05D9\u05D3\u05D4 \u05D4\u05D9\u05D0 \u05D7\u05D9\u05E1\u05D5\u05E8.", `\u2212${a1} + ${c1} \u2212 ${b1} = ${c1 - a1 - b1} \u05DE\u05E2\u05DC\u05D5\u05EA.`); }
      { if (v === 0) add2(topics[11], l2, k2, `\u05D1\u05D6\u05D5\u05D5\u05D9\u05EA XYZ, \u05D0\u05D9\u05D6\u05D5 \u05D0\u05D5\u05EA \u05DE\u05E1\u05DE\u05E0\u05EA \u05D0\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA?`, "Y", ["X", "Z", "\u05DB\u05DC \u05D4\u05D0\u05D5\u05EA\u05D9\u05D5\u05EA"], "\u05D4\u05D0\u05D5\u05EA \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9\u05EA \u05D1\u05E9\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D9\u05D0 \u05EA\u05DE\u05D9\u05D3 \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3.", `\u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05D5\u05D0 \u05D4\u05D0\u05D5\u05EA \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9\u05EA: Y.`, { kind: "shape", shape: { t: "rays", ra: [0, 70], labs: [], L: ["Z", "X"], V: "", cap: "\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA XYZ" } });
        else add2(topics[11], l2, k2, `\u05DE\u05D4 \u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D7\u05D9\u05EA\u05D5\u05DA \u05E9\u05DC \u05E9\u05E0\u05D9 \u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05D1\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA AMB \u05D5\u05BECMD?`, "M", ["A", "C", "BD"], "\u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D7\u05D5\u05DC\u05E7\u05D5\u05EA \u05D0\u05EA \u05D0\u05D5\u05EA\u05D4 \u05D0\u05D5\u05EA \u05D0\u05DE\u05E6\u05E2\u05D9\u05EA.", `\u05D1\u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D0\u05D5\u05EA \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9\u05EA \u05D4\u05D9\u05D0 M, \u05D5\u05DC\u05DB\u05DF M \u05D4\u05D9\u05D0 \u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D7\u05D9\u05EA\u05D5\u05DA.`, { kind: "shape", shape: { t: "vert", th: 55, labs: ["", "", "", ""], L: ["A", "B", "C", "D", ""] } }); }
      { if (v === 0) add2(topics[12], l2, k2, `\u05DB\u05DE\u05D4 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D9\u05E9\u05E8\u05D5\u05EA \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D9\u05D7\u05D3 \u05E1\u05D9\u05D1\u05D5\u05D1 \u05E9\u05DC\u05DD?`, "4", ["2", "3", "6"], "\u05E1\u05D9\u05D1\u05D5\u05D1 \u05E9\u05DC\u05DD \u05D4\u05D5\u05D0 360 \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4 \u05D4\u05D9\u05D0 90 \u05DE\u05E2\u05DC\u05D5\u05EA.", `360 : 90 = 4 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D9\u05E9\u05E8\u05D5\u05EA.`, { kind: "shape", shape: { t: "turn" } });
        else add2(topics[12], l2, k2, `\u05D4\u05E9\u05E2\u05D4 \u05E2\u05DC \u05D4\u05E9\u05E2\u05D5\u05DF \u05D4\u05D9\u05D0 3:00 \u05D1\u05D3\u05D9\u05D5\u05E7. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D9\u05DF \u05DE\u05D7\u05D5\u05D2 \u05D4\u05E9\u05E2\u05D5\u05EA \u05DC\u05DE\u05D7\u05D5\u05D2 \u05D4\u05D3\u05E7\u05D5\u05EA?`, "90\u00B0", ["60\u00B0", "180\u00B0", "45\u00B0"], "\u05D1\u05BE3:00 \u05DE\u05D7\u05D5\u05D2 \u05D4\u05E9\u05E2\u05D5\u05EA \u05DE\u05E8\u05D0\u05D4 \u05E2\u05DC 3 \u05D5\u05DE\u05D7\u05D5\u05D2 \u05D4\u05D3\u05E7\u05D5\u05EA \u05E2\u05DC 12.", `\u05D4\u05DE\u05D7\u05D5\u05D2\u05D9\u05DD \u05DE\u05D0\u05D5\u05E0\u05DB\u05D9\u05DD \u05D6\u05D4 \u05DC\u05D6\u05D4, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4: 90\u00B0.`, { kind: "shape", shape: { t: "rays", ra: [0, 90], labs: [], L: ["3", "12"], V: "", cap: "\u05D4\u05E9\u05E2\u05D4 3:00" } }); }
      { const a1 = 40 + 40 * (kk % 3);
        if (v === 0) add2(topics[13], l2, k2, `\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05EA ${a1} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D7\u05D5\u05DC\u05E7\u05D4 \u05E2\u05DC \u05D9\u05D3\u05D9 \u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA, \u05D5\u05D0\u05D7\u05E8 \u05DB\u05DA \u05D0\u05D7\u05EA \u05D4\u05DE\u05EA\u05E7\u05D1\u05DC\u05D5\u05EA \u05D7\u05D5\u05DC\u05E7\u05D4 \u05E9\u05D5\u05D1 \u05DC\u05E9\u05E0\u05D9\u05D9\u05DD. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E7\u05D8\u05E0\u05D4 \u05E9\u05D4\u05EA\u05E7\u05D1\u05DC\u05D4?`, dg(a1 / 4), [dg(a1 / 2), dg(a1), dg(a1 / 4 + 5)], "\u05DB\u05DC \u05D7\u05E6\u05D9\u05D9\u05D4 \u05DE\u05D7\u05DC\u05E7\u05EA \u05D1\u05BE2. \u05E2\u05D5\u05E9\u05D9\u05DD \u05E9\u05EA\u05D9 \u05D7\u05E6\u05D9\u05D5\u05EA \u05E8\u05E6\u05D5\u05E4\u05D5\u05EA.", `\u05D7\u05E6\u05D9 \u05DE\u05BE${a1} \u05D4\u05D5\u05D0 ${a1 / 2}, \u05D5\u05D7\u05E6\u05D9 \u05DE\u05DE\u05E0\u05D5 \u05D4\u05D5\u05D0 ${a1 / 4}\u00B0.`, { kind: "shape", shape: { t: "rays", ra: [0, a1 / 4, a1 / 2, a1], labs: ["?", "", ""], ticks: [1, 1, 2], outer: dg(a1), L: ["", "", "", ""] } });
        else add2(topics[13], l2, k2, `\u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05D7\u05DC\u05E7 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DC\u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD, \u05D5\u05DB\u05DC \u05D7\u05DC\u05E7 \u05D4\u05D5\u05D0 ${a1 / 2} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05EA?`, dg(a1), [dg(a1 / 2), dg(a1 / 4), dg(2 * a1)], "\u05D7\u05D5\u05E6\u05D4 \u05DE\u05D7\u05DC\u05E7 \u05DC\u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05E9\u05DC\u05DD \u05DB\u05E4\u05D5\u05DC \u05DE\u05D4\u05D7\u05DC\u05E7.", `\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05EA: 2 \u00D7 ${a1 / 2} = ${a1}\u00B0.`, { kind: "shape", shape: { t: "rays", ra: [0, a1 / 2, a1], labs: [dg(a1 / 2), dg(a1 / 2)], ticks: [1, 1], outer: "?", L: ["", "", ""] } }); }
      { const a1 = 20 + 5 * (kk % 8), b1 = 30 + 5 * (kk % 6);
        if (v === 0) add2(topics[14], l2, k2, `\u05E9\u05DC\u05D5\u05E9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D9\u05D7\u05D3 \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4: ${a1}\u00B0, ${b1}\u00B0 \u05D5\u05D4\u05E9\u05DC\u05D9\u05E9\u05D9\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9\u05EA?`, dg(180 - a1 - b1), [dg(a1 + b1), dg(90), dg(180 - a1)], "\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4 \u05D4\u05D9\u05D0 180 \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D9\u05D3\u05D5\u05E2\u05D5\u05EA.", `180 \u2212 ${a1} \u2212 ${b1} = ${180 - a1 - b1}\u00B0.`, { kind: "shape", shape: { t: "adj2", p1: 180 - a1, p2: 180 - a1 - b1, l1: dg(a1), l2: dg(b1), l3: "?", L: ["", "", "", "", ""] } });
        else { const d2 = 20 + 10 * (kk % 4), B2 = (90 - d2) / 2; add2(topics[14], l2, k2, `\u05D6\u05D5\u05D5\u05D9\u05EA A \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA B \u05D1\u05BE${d2} \u05DE\u05E2\u05DC\u05D5\u05EA, \u05D5\u05D9\u05D7\u05D3 \u05D4\u05DF \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA B?`, dg(B2), [dg(B2 + d2), dg(90 - d2), dg(45)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD B \u05D1\u05BEx. \u05D0\u05D6 A \u05D4\u05D9\u05D0 x \u05D5\u05E2\u05D5\u05D3 \u05D4\u05D4\u05E4\u05E8\u05E9, \u05D5\u05D4\u05E1\u05DB\u05D5\u05DD 90.", `${ltr("x + x + " + d2 + " = 90")}, \u05DC\u05DB\u05DF ${ltr("2x = " + (90 - d2))} \u05D5\u05BE${ltr("x = " + B2)}. \u05D6\u05D5\u05D5\u05D9\u05EA B \u05D1\u05EA ${B2}\u00B0.`, { kind: "shape", shape: { t: "rays", ra: [0, B2 + d2, 90], labs: [ltr("(x + " + d2 + ")"), ltr("x")], outer: "90\u00B0", L: ["", "", ""] } }); } }
      { const a1 = 95 + 5 * (kk % 15);
        add2(topics[15], l2, k2, `\u05D1\u05DB\u05DE\u05D4 \u05DE\u05E2\u05DC\u05D5\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4 \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05EA ${a1} \u05DE\u05E2\u05DC\u05D5\u05EA?`, dg(180 - a1), [dg(a1 - 90), dg(90), dg(360 - a1)], "\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4 \u05D4\u05D9\u05D0 180 \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D4\u05E4\u05E8\u05E9 \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D1\u05D7\u05D9\u05E1\u05D5\u05E8.", `180 \u2212 ${a1} = ${180 - a1}\u00B0.`, { kind: "shape", shape: { t: "adj", p: 180 - a1, lr: "?", ll: dg(a1), L: ["", "", "", ""] } }); }
      { const a1 = 2 + kk % 4, b1 = 3 + kk % 4;
        if (v === 0) add2(topics[16], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 A ${xy(-a1, b1)} \u05D5\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05E9\u05DC\u05D4 \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy. \u05DE\u05D4 \u05D4\u05DE\u05E8\u05D7\u05E7 \u05D1\u05D9\u05DF \u05E9\u05EA\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA?`, fmt(2 * a1), [fmt(a1), fmt(2 * b1), fmt(a1 + b1)], "\u05D4\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05DE\u05D7\u05DC\u05D9\u05E4\u05D4 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC x \u05D5\u05DE\u05E9\u05D0\u05D9\u05E8\u05D4 \u05D0\u05EA y. \u05E9\u05EA\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5 \u05D0\u05D5\u05E4\u05E7\u05D9.", `\u05D4\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA \u05D4\u05D9\u05D0 ${xy(a1, b1)}. \u05D4\u05DE\u05E8\u05D7\u05E7: ${a1} \u2212 (\u2212${a1}) = ${2 * a1}.`, { kind: "point", point: [-a1, b1], pts: [[-a1, b1, "A"], [a1, b1, "A'"]] });
        else add2(topics[16], l2, k2, `\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 (x, ${b1}) \u05E0\u05DE\u05E6\u05D0\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5 \u05D0\u05D5\u05E4\u05E7\u05D9 \u05E2\u05DD \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 ${xy(a1, b1)}, \u05D1\u05DE\u05E8\u05D7\u05E7 ${a1 + 2} \u05DE\u05DE\u05E0\u05D4 \u05D5\u05DE\u05D9\u05DE\u05D9\u05DF \u05DC\u05D4. \u05DE\u05D4 \u05E2\u05E8\u05DB\u05D5 \u05E9\u05DC x?`, fmt(2 * a1 + 2), [fmt(a1 + 2), fmt(-2), fmt(2)], "\u05E2\u05DC \u05E7\u05D5 \u05D0\u05D5\u05E4\u05E7\u05D9 \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05E9\u05D5\u05D5\u05D4, \u05D5\u05D4\u05DE\u05E8\u05D7\u05E7 \u05D4\u05D5\u05D0 \u05D4\u05E4\u05E8\u05E9 \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05BEx.", `x = ${a1} + ${a1 + 2} = ${2 * a1 + 2}.`, { kind: "point", point: [a1, b1] }); }
      { const a1 = 15 + 5 * (kk % 8), b1 = 20 + 5 * (kk % 9), c1 = 5 + 5 * (kk % 3);
        if (v === 0) add2(topics[17], l2, k2, `${a1} \u2212 ${b1} \u2212 (\u2212${c1}) = ?`, fmt(a1 - b1 + c1), [fmt(a1 - b1 - c1), fmt(b1 - a1), fmt(a1 + b1 + c1)], "\u05E7\u05D5\u05D3\u05DD \u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05D0\u05EA \u05D7\u05D9\u05E1\u05D5\u05E8 \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9 \u05D1\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF.", `${a1} \u2212 ${b1} = ${a1 - b1}, \u05D5\u05E2\u05D5\u05D3 ${c1}: ${a1 - b1 + c1}.`);
        else add2(topics[17], l2, k2, `\u05DE\u05D4 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D5\u05E1\u05D9\u05E3 \u05DC\u05DE\u05E1\u05E4\u05E8 \u2212${a1 - 10} \u05DB\u05D3\u05D9 \u05DC\u05E7\u05D1\u05DC \u2212${a1 - 10 + c1 + b1 - 15}?`, fmt(-(c1 + b1 - 15)), [fmt(c1 + b1 - 15), "0", fmt(2 * (a1 - 10))], "\u05E9\u05D0\u05DC\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4: \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05DE\u05D4\u05EA\u05D5\u05E6\u05D0\u05D4.", `\u2212${a1 - 10 + c1 + b1 - 15} \u2212 (\u2212${a1 - 10}) = \u2212${c1 + b1 - 15}.`); }
      { const a1 = 6 + kk % 5, b1 = 2 + kk % 4, c1 = 4 + kk % 5;
        if (v === 0) add2(topics[18], l2, k2, `\u05DB\u05EA\u05D1\u05D5 \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD \u05D5\u05D7\u05E9\u05D1\u05D5: ${a1} \u2212 (\u2212${b1}) + (\u2212${c1})`, fmt(a1 + b1 - c1), [fmt(a1 - b1 - c1), fmt(a1 + b1 + c1), fmt(a1 - b1 + c1)], "\u2212 (\u2212n) \u05D4\u05D5\u05E4\u05DA \u05DC\u05BE+n \u05D5\u05BE+ (\u2212n) \u05D4\u05D5\u05E4\u05DA \u05DC\u05BE\u2212n. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD.", `${a1} + ${b1} \u2212 ${c1} = ${a1 + b1 - c1}.`);
        else add2(topics[18], l2, k2, `\u2212${a1} \u2212 (+${b1}) \u2212 (\u2212${a1 + b1 + c1}) = ?`, fmt(c1), [fmt(-2 * a1 - 2 * b1 - c1), fmt(-c1), fmt(a1 + b1 + c1)], "\u05DE\u05D0\u05D7\u05D3\u05D9\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD: \u2212 (+n) \u05D4\u05D5\u05D0 \u2212n, \u05D5\u05BE\u2212 (\u2212n) \u05D4\u05D5\u05D0 +n.", `\u2212${a1} \u2212 ${b1} + ${a1 + b1 + c1} = ${c1}.`); }
      { const a1 = 2 + kk % 4, b1 = 3 + kk % 4, c1 = 2 + kk % 3;
        if (v === 0) add2(topics[19], l2, k2, `(\u2212${a1}) \u00B7 (\u2212${b1}) \u00B7 (\u2212${c1}) = ?`, fmt(-a1 * b1 * c1), [fmt(a1 * b1 * c1), fmt(-(a1 + b1 + c1)), fmt(a1 * b1)], "\u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD: \u05DE\u05E1\u05E4\u05E8 \u05D0\u05D9-\u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05E0\u05D5\u05EA\u05DF \u05EA\u05D5\u05E6\u05D0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.", `(${a1}\u00D7${b1}\u00D7${c1}) = ${a1 * b1 * c1}, \u05D5\u05D9\u05E9 3 \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DC\u05DB\u05DF \u2212${a1 * b1 * c1}.`);
        else add2(topics[19], l2, k2, `(\u2212${a1}) \u00B7 ? = ${a1 * b1}`, fmt(-b1), [fmt(b1), fmt(a1), fmt(-a1 * b1)], "\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D1\u05D2\u05D5\u05E8\u05DD \u05D4\u05D9\u05D3\u05D5\u05E2 \u05D5\u05E9\u05DE\u05D9\u05DD \u05DC\u05D1 \u05DC\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.", `${a1 * b1} : (\u2212${a1}) = \u2212${b1}.`); }
      { const a1 = 12 * (2 + kk % 3), b1 = 6, c1 = 2;
        if (v === 0) add2(topics[20], l2, k2, `(\u2212${a1}) : (\u2212${b1}) : ${c1} = ?`, fmt(a1 / b1 / c1), [fmt(a1 / b1), fmt(-a1 / b1 / c1), fmt(a1)], "\u05D7\u05D9\u05DC\u05D5\u05E7 \u05E9\u05DC \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D1\u05E9\u05DC\u05D9\u05DC\u05D9 \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05DC\u05D7\u05DC\u05E7.", `(\u2212${a1}) : (\u2212${b1}) = ${a1 / b1}, \u05D5\u05BE${a1 / b1} : ${c1} = ${a1 / b1 / c1}.`);
        else add2(topics[20], l2, k2, `? : (\u2212${b1 - 1}) = \u2212${c1 + 2}`, fmt((b1 - 1) * (c1 + 2)), [fmt(-(b1 - 1) * (c1 + 2)), fmt(-(c1 + 2) * 2), fmt(b1)], "\u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05D0\u05D2\u05E4\u05D9\u05DD \u05D1\u05DE\u05D7\u05DC\u05E7 \u05DB\u05D3\u05D9 \u05DC\u05DE\u05E6\u05D5\u05D0 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D7\u05E1\u05E8.", `\u2212${c1 + 2} \u00D7 (\u2212${b1 - 1}) = ${(b1 - 1) * (c1 + 2)}.`); }
      { const a1 = 2 + kk % 4, b1 = 3 + kk % 3, c1 = 2 + kk % 3;
        if (v === 0) add2(topics[21], l2, k2, `${a1} + ${b1} \u00B7 (\u2212${c1}) \u2212 (\u22126) : 3 = ?`, fmt(a1 - b1 * c1 + 2), [fmt(a1 - b1 * c1 - 2), fmt((a1 + b1) * -c1 + 2), fmt(a1 + b1 * c1)], "\u05E7\u05D5\u05D3\u05DD \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7, \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D7\u05D9\u05E1\u05D5\u05E8 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF.", `${b1} \u00D7 (\u2212${c1}) = \u2212${b1 * c1} \u05D5\u05BE(\u22126) : 3 = \u22122. \u05DC\u05DB\u05DF ${a1} \u2212 ${b1 * c1} + 2 = ${a1 - b1 * c1 + 2}.`);
        else add2(topics[21], l2, k2, `(${a1 + 6} \u2212 ${a1 + 6 + b1 * 2}) \u00B7 2 + 16 : (\u22124) = ?`, fmt(-2 * b1 * 2 - 4), [fmt(-2 * b1 * 2 + 4), fmt(2 * b1 * 2 - 4), fmt(-b1 * 2 - 4)], "\u05E7\u05D5\u05D3\u05DD \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD, \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7, \u05D5\u05D1\u05E1\u05D5\u05E3 \u05D7\u05D9\u05D1\u05D5\u05E8.", `(${a1 + 6} \u2212 ${a1 + 6 + b1 * 2}) = \u2212${b1 * 2}, \u05DB\u05E4\u05D5\u05DC 2 \u05D4\u05D5\u05D0 \u2212${b1 * 4}, \u05D5\u05E2\u05D5\u05D3 (\u22124): \u2212${b1 * 4 + 4}.`); }
      { const r = 2 + kk % 2, x = 180 / (r + 1 + (r === 3 ? 2 : 0));
        if (v === 0) { const d2 = 20 + 10 * (kk % 4), A2 = (90 + d2) / 2; add2(topics[22], l2, k2, `\u05D6\u05D5\u05D5\u05D9\u05EA A \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA B \u05D1\u05BE${d2} \u05DE\u05E2\u05DC\u05D5\u05EA, \u05D5\u05D9\u05D7\u05D3 \u05D4\u05DF \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA A?`, dg(A2), [dg(A2 - d2), dg(2 * d2), dg(45)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD B \u05D1\u05BEx. \u05D0\u05D6 A \u05D4\u05D9\u05D0 x \u05D5\u05E2\u05D5\u05D3 \u05D4\u05D4\u05E4\u05E8\u05E9, \u05D5\u05D4\u05E1\u05DB\u05D5\u05DD 90.", `${ltr("x + x + " + d2 + " = 90")}, \u05DC\u05DB\u05DF ${ltr("2x = " + (90 - d2))}, ${ltr("x = " + (A2 - d2))}, \u05D5\u05BEA = ${A2}\u00B0.`, { kind: "shape", shape: { t: "rays", ra: [0, A2, 90], labs: [ltr("(x + " + d2 + ")"), ltr("x")], outer: "90\u00B0", L: ["", "", ""] } }); }
        else add2(topics[22], l2, k2, `\u05E9\u05DC\u05D5\u05E9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4: x, 2x \u05D5\u05BE3x. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4?`, dg(90), [dg(30), dg(60), dg(120)], "\u05D4\u05E1\u05DB\u05D5\u05DD 180. \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9\u05D9\u05DD \u05D5\u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05DE\u05E9\u05D5\u05D5\u05D0\u05D4.", `x + 2x + 3x = 6x = 180, \u05DC\u05DB\u05DF x = 30 \u05D5\u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D4\u05D9\u05D0 3x = 90\u00B0.`, { kind: "shape", shape: { t: "adj2", p1: 150, p2: 90, l1: ltr("x"), l2: ltr("2x"), l3: ltr("3x"), L: ["", "", "", "", ""] } }); }
      { const x = 25 + 5 * (kk % 4), b2 = 170 - 4 * x, a1 = 3 * x + 10;
        const x2v = 20 + 5 * (kk % 4), c2v = 170 - 3 * x2v, amb2 = 2 * x2v + 10;
        if (kk % 3 === 2) add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMB \u05D1\u05EA ${ltr("(2x + 10)")} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMD \u05D1\u05EA ${ltr("(x + " + c2v + ")")} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA CMD?`, dg(amb2), [dg(170 - 2 * x2v), dg(x2v), dg(2 * (170 - 2 * x2v))], "AMB \u05D5\u05BEAMD \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05D9\u05E9\u05E8: \u05D4\u05E1\u05DB\u05D5\u05DD 180. \u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05DE\u05E9\u05D5\u05D5\u05D0\u05D4, \u05D5\u05D0\u05D6 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA.", `${ltr("2x + 10 + x + " + c2v + " = 180")}, \u05DC\u05DB\u05DF ${ltr("3x = " + (170 - c2v))} \u05D5\u05BE${ltr("x = " + x2v)}. AMB = ${amb2}\u00B0, \u05D5\u05BECMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05D4 \u05D5\u05E9\u05D5\u05D5\u05D4 \u05DC\u05D4.`, { kind: "shape", shape: { t: "vert", th: amb2, labs: [ltr("(2x + 10)"), "", "?", ltr("(x + " + c2v + ")")], L: ["A", "B", "C", "D", "M"] } });
        else if (v === 0) add2(topics[23], l2, k2, `\u05D4\u05D9\u05E9\u05E8\u05D9\u05DD AC \u05D5\u05BEBD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD \u05D1\u05E0\u05E7\u05D5\u05D3\u05D4 M. \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA AMB \u05D1\u05EA ${ltr("(3x + 10)")} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA BMC \u05D1\u05EA ${ltr("(x + " + b2 + ")")} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA CMD?`, dg(a1), [dg(180 - a1), dg(3 * x), dg(2 * x + 10)], "AMB \u05D5\u05BEBMC \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA: \u05D4\u05E1\u05DB\u05D5\u05DD 180. \u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05DE\u05E9\u05D5\u05D5\u05D0\u05D4, \u05D5\u05D0\u05D6 \u05DE\u05E9\u05EA\u05DE\u05E9\u05D9\u05DD \u05D1\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA.", `${ltr("3x + 10 + x + " + b2 + " = 180")}, \u05DC\u05DB\u05DF ${ltr("4x = " + (170 - b2))} \u05D5\u05BE${ltr("x = " + x)}. AMB = ${a1}\u00B0, \u05D5\u05BECMD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05EA \u05DC\u05D4 \u05D5\u05E9\u05D5\u05D5\u05D4 \u05DC\u05D4.`, { kind: "shape", shape: { t: "vert", th: a1, labs: [ltr("(3x + 10)"), ltr("(x + " + b2 + ")"), "?", ""], L: ["A", "B", "C", "D", "M"] } });
        else add2(topics[23], l2, k2, `\u05E9\u05E0\u05D9 \u05D9\u05E9\u05E8\u05D9\u05DD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD. \u05D0\u05D7\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05EA ${a1 - 10} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05E1\u05DB\u05D5\u05DD \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DC\u05D4?`, dg(360 - 2 * (a1 - 10)), [dg(180), dg(a1 - 10), dg(370 - 2 * a1)], "\u05DB\u05DC \u05D0\u05D7\u05EA \u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DE\u05E9\u05DC\u05D9\u05DE\u05D4 \u05D0\u05EA \u05D4\u05E0\u05EA\u05D5\u05E0\u05D4 \u05DC\u05BE180.", `\u05DB\u05DC \u05E6\u05DE\u05D5\u05D3\u05D4: ${ltr("180 \u2212 " + (a1 - 10) + " = " + (190 - a1))}\u00B0. \u05E1\u05DB\u05D5\u05DD \u05E9\u05EA\u05D9\u05D4\u05DF: ${ltr("2 \u00D7 " + (190 - a1) + " = " + (360 - 2 * (a1 - 10)))}\u00B0.`, { kind: "shape", shape: { t: "vert", th: a1 - 10, labs: [dg(a1 - 10), "?", "", "?"], L: ["", "", "", "", ""] } }); }
      { const x = 30 + 5 * (kk % 4);
        const bb = 4 + kk % 5, ddv = 1 + kk % 3, pC = 3 * bb + 2 * ddv;
        const x0e = 3 + kk % 6, aae = 1 + kk % 3, pE = 3 * (x0e + aae);
        if (kk % 4 === 2) add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05DB\u05DC \u05E9\u05D5\u05E7 \u05D0\u05E8\u05D5\u05DB\u05D4 \u05DE\u05D4\u05D1\u05E1\u05D9\u05E1 \u05D1\u05BE${ddv} \u05E1\u05F4\u05DE. \u05D4\u05D9\u05E7\u05E3 \u05D4\u05DE\u05E9\u05D5\u05DC\u05E9 ${pC} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D0\u05D5\u05E8\u05DA \u05D4\u05D1\u05E1\u05D9\u05E1?`, `${bb} \u05E1\u05F4\u05DE`, [`${bb + ddv} \u05E1\u05F4\u05DE`, `${Math.round(pC / 3)} \u05E1\u05F4\u05DE`, `${bb + 2 * ddv} \u05E1\u05F4\u05DE`], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05D1\u05BEx. \u05DB\u05DC \u05E9\u05D5\u05E7 \u05D4\u05D9\u05D0 x \u05D5\u05E2\u05D5\u05D3 \u05D4\u05D4\u05E4\u05E8\u05E9, \u05D5\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D5\u05E9 \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA \u05D4\u05D5\u05D0 \u05D4\u05D4\u05D9\u05E7\u05E3.", `${ltr("x + 2(x + " + ddv + ") = " + pC)}, \u05DC\u05DB\u05DF ${ltr("3x = " + (pC - 2 * ddv))} \u05D5\u05BE${ltr("x = " + bb)}. \u05D4\u05D1\u05E1\u05D9\u05E1 ${bb} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "tri", ang: [70, 55, 55], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1 }, sides: { AB: ltr("x + " + ddv), AC: ltr("x + " + ddv), BC: ltr("x") }, cap: `\u05D4\u05D9\u05E7\u05E3 ${pC} \u05E1\u05F4\u05DE` } });
        else if (kk % 4 === 3) add2(topics[24], l2, k2, `\u05E6\u05DC\u05E2 \u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA \u05D4\u05D9\u05D0 ${ltr("(x + " + aae + ")")} \u05E1\u05F4\u05DE \u05D5\u05D4\u05D9\u05E7\u05E4\u05D5 ${pE} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05E2\u05E8\u05DA x?`, String(x0e), [String(x0e + aae), String(pE - x0e), String(x0e + 2)], "\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA \u05DB\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D4\u05D9\u05E7\u05E3 \u05D4\u05D5\u05D0 3 \u05DB\u05E4\u05D5\u05DC \u05D4\u05E6\u05DC\u05E2.", `${ltr("3(x + " + aae + ") = " + pE)}, \u05DC\u05DB\u05DF ${ltr("x + " + aae + " = " + (x0e + aae))} \u05D5\u05BE${ltr("x = " + x0e)}.`, { kind: "shape", shape: { t: "tri", ang: [60, 60, 60], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1, BC: 1 }, sides: { AB: ltr("(x + " + aae + ")"), AC: ltr("(x + " + aae + ")"), BC: ltr("(x + " + aae + ")") }, cap: `\u05D4\u05D9\u05E7\u05E3 ${pE} \u05E1\u05F4\u05DE` } });
        else if (v === 0) add2(topics[24], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD, \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D0\u05E9 \u05D2\u05D3\u05D5\u05DC\u05D4 \u05E4\u05D9 2 \u05DE\u05DB\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05D9\u05E1. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D0\u05E9?`, dg(90), [dg(45), dg(60), dg(72)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E1\u05D9\u05E1 \u05D1\u05BEx. \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05E9\u05D5\u05D5\u05EA \u05D5\u05D4\u05E8\u05D0\u05E9 2x. \u05D4\u05E1\u05DB\u05D5\u05DD 180.", `x + x + 2x = 4x = 180, \u05DC\u05DB\u05DF x = 45 \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E8\u05D0\u05E9 90\u00B0.`, { kind: "shape", shape: { t: "tri", ang: [90, 45, 45], lab: [ltr("2x"), ltr("x"), ltr("x")], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1 } } });
        else add2(topics[24], l2, k2, `\u05D4\u05D9\u05E7\u05E3 \u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D4\u05D5\u05D0 ${2 * x + 16} \u05E1\u05F4\u05DE \u05D5\u05D1\u05E1\u05D9\u05E1\u05D5 ${16} \u05E1\u05F4\u05DE. \u05DE\u05D4 \u05D0\u05D5\u05E8\u05DA \u05D4\u05E9\u05D5\u05E7?`, `${x} \u05E1\u05F4\u05DE`, [`${x + 8} \u05E1\u05F4\u05DE`, `${2 * x + 16 - 16} \u05E1\u05F4\u05DE`, `${(2 * x + 16) / 2} \u05E1\u05F4\u05DE`], "\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05DE\u05D4\u05D4\u05D9\u05E7\u05E3 \u05D5\u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05EA\u05D9 \u05D4\u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D4\u05E9\u05D5\u05D5\u05EA.", `${2 * x + 16} \u2212 16 = ${2 * x}, \u05D5\u05D7\u05DC\u05E7\u05D9 2: ${x} \u05E1\u05F4\u05DE.`, { kind: "shape", shape: { t: "tri", ang: [70, 55, 55], L: ["A", "B", "C"], ticks: { AB: 1, AC: 1 }, sides: { AB: "?", AC: "?", BC: "16 \u05E1\u05F4\u05DE" }, cap: `\u05D4\u05D9\u05E7\u05E3 ${2 * x + 16} \u05E1\u05F4\u05DE` } }); }
      { const d3 = 20 * (1 + kk % 4), x = (180 - d3) / 4;
        const a1t = 20 + 20 * (kk % 2), cC = (180 - a1t) / 4;
        if (kk % 4 === 2) add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D2\u05D3\u05D5\u05DC\u05D4 \u05E4\u05D9 2 \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA B, \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA C \u05E9\u05D5\u05D5\u05D4 \u05DC\u05E1\u05DB\u05D5\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA A \u05D5\u05BEB. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA C?`, dg(90), [dg(60), dg(30), dg(120)], "\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA B \u05D1\u05BEx. A \u05D4\u05D9\u05D0 2x \u05D5\u05BEC \u05D4\u05D9\u05D0 x \u05D5\u05E2\u05D5\u05D3 2x, \u05DB\u05DC\u05D5\u05DE\u05E8 3x. \u05D4\u05E1\u05DB\u05D5\u05DD 180.", `${ltr("x + 2x + 3x = 6x = 180")}, \u05DC\u05DB\u05DF ${ltr("x = 30")} \u05D5\u05D6\u05D5\u05D5\u05D9\u05EA C \u05D4\u05D9\u05D0 3x = 90\u00B0. \u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1: \u05D4\u05DE\u05E9\u05D5\u05DC\u05E9 \u05D9\u05E9\u05E8 \u05D6\u05D5\u05D5\u05D9\u05EA.`, { kind: "shape", shape: { t: "tri", ang: [60, 30, 90], lab: [ltr("2x"), ltr("x"), "?"], L: ["A", "B", "C"], rights: [2] } });
        else if (kk % 4 === 3) add2(topics[25], l2, k2, `\u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 ABC \u05D6\u05D5\u05D5\u05D9\u05EA A \u05D1\u05EA ${a1t} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05D6\u05D5\u05D5\u05D9\u05EA B \u05D2\u05D3\u05D5\u05DC\u05D4 \u05E4\u05D9 3 \u05DE\u05D6\u05D5\u05D5\u05D9\u05EA C. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA B?`, dg(3 * cC), [dg(cC), dg(180 - a1t), dg((180 - a1t) / 2)], "\u05E1\u05DB\u05D5\u05DD B \u05D5\u05BEC \u05D4\u05D5\u05D0 180 \u05E4\u05D7\u05D5\u05EA A. \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05DC\u05BE4 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD: C \u05D7\u05DC\u05E7 \u05D0\u05D7\u05D3 \u05D5\u05BEB \u05E9\u05DC\u05D5\u05E9\u05D4 \u05D7\u05DC\u05E7\u05D9\u05DD.", `B + C = 180 \u2212 ${a1t} = ${180 - a1t}. C = ${cC}\u00B0 \u05D5\u05BEB = 3 \u00D7 ${cC} = ${3 * cC}\u00B0.`, { kind: "shape", shape: { t: "tri", ang: [a1t, 3 * cC, cC], lab: [dg(a1t), "?", dg(cC)], L: ["A", "B", "C"] } });
        else if (v === 0) add2(topics[25], l2, k2, `\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05E9\u05D5\u05DC\u05E9 \u05D4\u05DF x, 2x \u05D5\u05BE${ltr("(x + " + d3 + ")")} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E7\u05D8\u05E0\u05D4?`, dg(x), [dg(2 * x), dg(x + d3), dg(60)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 180. \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D5\u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05DE\u05E9\u05D5\u05D5\u05D0\u05D4.", `${ltr("x + 2x + x + " + d3 + " = 180")}, \u05DC\u05DB\u05DF ${ltr("4x = " + (180 - d3))} \u05D5\u05BE${ltr("x = " + x)}\u00B0.`, { kind: "shape", shape: { t: "tri", ang: [x, 2 * x, x + d3], lab: [ltr("x"), ltr("2x"), ltr("(x + " + d3 + ")")], L: ["A", "B", "C"] } });
        else add2(topics[25], l2, k2, `\u05D3\u05E0\u05D9 \u05D0\u05D5\u05DE\u05E8: \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05DC\u05D9 \u05D9\u05E9 \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05DC 95 \u05DE\u05E2\u05DC\u05D5\u05EA \u05DB\u05DC \u05D0\u05D7\u05EA. \u05D4\u05D0\u05DD \u05D6\u05D4 \u05D0\u05E4\u05E9\u05E8\u05D9?`, "\u05DC\u05D0 \u05D0\u05E4\u05E9\u05E8\u05D9: \u05D4\u05E1\u05DB\u05D5\u05DD \u05DB\u05D1\u05E8 \u05E2\u05D5\u05D1\u05E8 180", ["\u05DB\u05DF, \u05D0\u05DD \u05D4\u05E9\u05DC\u05D9\u05E9\u05D9\u05EA \u05E7\u05D8\u05E0\u05D4", "\u05DB\u05DF, \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD", "\u05E8\u05E7 \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05D9\u05E9\u05E8 \u05D6\u05D5\u05D5\u05D9\u05EA"], "\u05D1\u05D3\u05E7\u05D5 \u05DB\u05DE\u05D4 \u05D9\u05D5\u05E6\u05D0 \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DC\u05D1\u05D3.", `95 + 95 = 190, \u05E9\u05DB\u05D1\u05E8 \u05D2\u05D3\u05D5\u05DC \u05DE\u05BE180, \u05D5\u05DC\u05DB\u05DF \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8.`, { kind: "shape", shape: { t: "rays", ra: [0, 95], labs: ["95\u00B0"], L: ["", ""], V: "", cap: "\u05D3\u05E0\u05D9 \u05D8\u05D5\u05E2\u05DF \u05E9\u05D9\u05E9 \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DB\u05D0\u05DC\u05D4 \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05DC\u05D5" } }); }
      { const x = 30 + 5 * (kk % 6);
        if (v === 0) add2(topics[26], l2, k2, `\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05E8\u05D5\u05D1\u05E2 \u05D4\u05DF x, 2x, 2x \u05D5\u05BE3x \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4?`, dg(135), [dg(45), dg(90), dg(180)], "\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 360. \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D5\u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05DE\u05E9\u05D5\u05D5\u05D0\u05D4.", `8x = 360, \u05DC\u05DB\u05DF x = 45 \u05D5\u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 3x = 135\u00B0.`, { kind: "shape", shape: { t: "quad", ang: [45, 90, 90, 135], lab: [ltr("x"), ltr("2x"), ltr("2x"), ltr("3x")], L: ["A", "B", "C", "D"] } });
        else add2(topics[26], l2, k2, `\u05D1\u05DE\u05E7\u05D1\u05D9\u05DC\u05D9\u05EA, \u05D6\u05D5\u05D5\u05D9\u05EA \u05D0\u05D7\u05EA \u05D4\u05D9\u05D0 ${110 + 10 * (kk % 3)} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D2\u05D5\u05D3\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E1\u05DE\u05D5\u05DB\u05D4 \u05DC\u05D4?`, dg(180 - (110 + 10 * (kk % 3))), [dg(110 + 10 * (kk % 3)), dg(90), dg(360 - 2 * (110 + 10 * (kk % 3)))], "\u05D1\u05DE\u05E7\u05D1\u05D9\u05DC\u05D9\u05EA \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E1\u05DE\u05D5\u05DB\u05D5\u05EA \u05DE\u05E9\u05DC\u05D9\u05DE\u05D5\u05EA \u05DC\u05BE180 \u05DE\u05E2\u05DC\u05D5\u05EA.", `180 \u2212 ${110 + 10 * (kk % 3)} = ${180 - (110 + 10 * (kk % 3))}\u00B0.`, { kind: "shape", shape: { t: "quad", ang: [110 + 10 * (kk % 3), 180 - (110 + 10 * (kk % 3)), 110 + 10 * (kk % 3), 180 - (110 + 10 * (kk % 3))], lab: [dg(110 + 10 * (kk % 3)), "?", "", ""], L: ["A", "B", "C", "D"], cap: "\u05DE\u05E7\u05D1\u05D9\u05DC\u05D9\u05EA" } }); }
      { const a1 = 6 + kk % 4;
        if (v === 0) add2(topics[27], l2, k2, `\u05DB\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05D9\u05DF \u2212${a1}.5 \u05DC\u05D1\u05D9\u05DF ${a1 - 3}.2?`, fmt(2 * a1 - 3), [fmt(2 * a1 - 4), fmt(2 * a1 - 2), fmt(a1)], "\u05E8\u05D5\u05E9\u05DE\u05D9\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05E9\u05DC\u05DE\u05D9\u05DD \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D4\u05E7\u05E6\u05D5\u05D5\u05EA. \u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D4\u05E7\u05E6\u05D4 \u05D4\u05E2\u05DC\u05D9\u05D5\u05DF \u05E0\u05DB\u05DC\u05DC.", `\u05DE\u05BE\u2212${a1} \u05E2\u05D3 ${a1 - 4} \u05D5\u05D2\u05DD 0: \u05D1\u05E1\u05DA \u05D4\u05DB\u05D5\u05DC ${2 * a1 - 3} \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.`);
        else add2(topics[27], l2, k2, `\u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05BE6:00 \u05D1\u05D1\u05D5\u05E7\u05E8 \u05D4\u05D9\u05D9\u05EA\u05D4 \u2212${a1} \u05DE\u05E2\u05DC\u05D5\u05EA, \u05D1\u05E6\u05D4\u05E8\u05D9\u05D9\u05DD \u05E2\u05DC\u05EA\u05D4 \u05D1\u05BE${a1 + 9} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D1\u05DC\u05D9\u05DC\u05D4 \u05D9\u05E8\u05D3\u05D4 \u05D1\u05BE${a1 + 14} \u05DE\u05E2\u05DC\u05D5\u05EA. \u05DE\u05D4 \u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05D1\u05DC\u05D9\u05DC\u05D4?`, fmt(-a1 + a1 + 9 - a1 - 14), [fmt(-a1 + a1 + 9 + a1 + 14), fmt(a1 + 9 - a1 - 14), fmt(-a1 + 9)], "\u05E2\u05DC\u05D9\u05D9\u05D4 \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD, \u05D9\u05E8\u05D9\u05D3\u05D4 \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD. \u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05E9\u05DC\u05D1 \u05E9\u05DC\u05D1.", `\u2212${a1} + ${a1 + 9} = 9, \u05D5\u05BE9 \u2212 ${a1 + 14} = ${9 - a1 - 14} \u05DE\u05E2\u05DC\u05D5\u05EA.`); }
    }
    }
    return out;
  }
  var qCache = /* @__PURE__ */ new Map();
  function getQuestions(cycle) {
    const c = qCache.get(cycle);
    if (c) return c;
    const seen = /* @__PURE__ */ new Set();
    const list = getBank(cycle).filter((q2) => {
      const sig = JSON.stringify([q2.topic, q2.text, q2.math, q2.point, q2.rect, q2.data]);
      if (seen.has(sig)) return false;
      seen.add(sig);
      return true;
    });
    qCache.set(cycle, list);
    return list;
  }
  function nextLevel(level, firstTry, helped) {
    return Math.max(1, Math.min(4, level + (firstTry && !helped ? 1 : -1)));
  }
  var LEVELUP_AFTER = { "\u05D4\u05E9\u05D5\u05D5\u05D0\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD": 5, "\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD": 5, "\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8": 5, "\u05E1\u05D9\u05DE\u05D5\u05DF \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA": 5, "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD": 2 };
  function roundLevel(topic, level, a, correct) {
    const th = LEVELUP_AFTER[topic];
    if (!th) return nextLevel(level, a >= 2, a === 1 || a === 2);
    if (a >= 2) return correct > 0 && correct % th === 0 ? Math.min(4, level + 1) : level;
    return Math.max(1, level - 1);
  }
  function roundLen(topic) {
    return topic === "\u05D7\u05D9\u05D1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD" ? 6 : 10;
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function pickQuestion(list, topic, level, used, salt) {
    return list.filter((q2) => q2.topic === topic && !used.includes(q2.id)).sort((a, b) => Math.abs(a.level - level) - Math.abs(b.level - level) || hashStr(a.id + salt) - hashStr(b.id + salt))[0];
  }

  // src/guide.png
  var guide_default = "./assets/GTVEUWMQ.png";

  // src/App.tsx
  var import_jsx_runtime21 = __toESM(require_jsx_runtime());
  var fmt2 = (n) => n < 0 ? "\u2212" + Math.abs(n) : String(n);
  var HAS_LS = (() => {
    try {
      const k2 = "__sm_t";
      localStorage.setItem(k2, "1");
      localStorage.removeItem(k2);
      return true;
    } catch (e2) {
      return false;
    }
  })();
  function usePersistentState(key, initial) {
    const kit = iu(key, initial);
    const [val, setVal] = (0, import_react23.useState)(() => {
      if (HAS_LS) {
        try {
          const s = localStorage.getItem(key);
          if (s != null) return JSON.parse(s);
        } catch (e2) {
        }
      }
      return kit[0];
    });
    const set = (v2) => setVal((p) => {
      const nv = typeof v2 === "function" ? v2(p) : v2;
      if (HAS_LS) {
        try {
          localStorage.setItem(key, JSON.stringify(nv));
        } catch (e2) {
        }
      }
      kit[1](nv);
      return nv;
    });
    return [val, set, HAS_LS ? { ready: true, message: "" } : kit[2]];
  }
  function Grid({ q: q2 }) {
    const pt = q2.point || [0, 0], rect = q2.rect;
    const pts = q2.pts || (rect ? [] : [[pt[0], pt[1], "A"]]);
    const axs = rect ? [rect[0] - 1, rect[2] + 1] : pts.flatMap((p) => [p[0] - 1, p[0] + 1]), ays = rect ? [rect[1] - 1, rect[3] + 1] : pts.flatMap((p) => [p[1] - 1, p[1] + 1]);
    const minX = Math.min(rect ? -1 : -4, ...axs), maxX = Math.max(1, ...axs), minY = Math.min(rect ? -1 : -4, ...ays), maxY = Math.max(1, ...ays);
    const unit = Math.min(240 / (maxX - minX), 195 / (maxY - minY));
    const xx = (v2) => 35 + (v2 - minX) * unit, yy = (v2) => 225 - (v2 - minY) * unit;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("svg", { className: "diagram", viewBox: "0 0 320 260", role: "img", "aria-label": rect ? `\u05DE\u05DC\u05D1\u05DF \u05D1\u05D9\u05DF x \u05E9\u05DC ${rect[0]} \u05E2\u05D3 ${rect[2]} \u05D5\u05D1\u05D9\u05DF y \u05E9\u05DC ${rect[1]} \u05E2\u05D3 ${rect[3]}` : `\u05E0\u05E7\u05D5\u05D3\u05D4 A \u05E9\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05D4 ${pt[0]}, ${pt[1]}`, children: [
      Array.from({ length: maxX - minX + 1 }, (_3, i) => i + minX).map((v2) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `M ${xx(v2)} 30 V 225`, stroke: "var(--ds-hairline)" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: xx(v2), y: "246", textAnchor: "middle", style: { fontSize: 11 }, children: fmt2(v2) })
      ] }, "x" + v2)),
      Array.from({ length: maxY - minY + 1 }, (_3, i) => i + minY).map((v2) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("g", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `M 35 ${yy(v2)} H 275`, stroke: "var(--ds-hairline)" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: "20", y: yy(v2) + 4, textAnchor: "middle", style: { fontSize: 11 }, children: fmt2(v2) })
      ] }, "y" + v2)),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `M 35 ${yy(0)} H 285 M ${xx(0)} 225 V 19`, stroke: "var(--ds-ink)", strokeWidth: "2" }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: "294", y: yy(0) + 4, children: "x" }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: xx(0) + 5, y: "16", children: "y" }),
      rect ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("rect", { x: xx(rect[0]), y: yy(rect[3]), width: xx(rect[2]) - xx(rect[0]), height: yy(rect[1]) - yy(rect[3]), fill: "var(--ds-teal)", fillOpacity: ".2", stroke: "var(--ds-ink)", strokeWidth: "2" }),
        (q2.L || []).map((nm, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: xx(rect[[0, 2, 2, 0][i]]) + [-13, 13, 13, -13][i], y: yy(rect[[1, 1, 3, 3][i]]) + [16, 16, -9, -9][i], textAnchor: "middle", style: { fontSize: 16, fontWeight: 700 }, children: nm }, "c" + i))
      ] }) : pts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("circle", { cx: xx(p[0]), cy: yy(p[1]), r: "6", fill: "var(--ds-teal)", stroke: "var(--ds-ink)" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: xx(p[0]) + 9, y: yy(p[1]) - 8, children: p[2] || "A" })
      ] }, p[2] + "@" + p[0] + "," + p[1]))
    ] });
  }
  function Graph({ values, g }) {
    const sc = g || { x: ["\u05D0\u05F3", "\u05D1\u05F3", "\u05D2\u05F3", "\u05D3\u05F3"], y: "\u05E1\u05E4\u05E8\u05D9\u05DD", cap: "\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05E0\u05E7\u05E8\u05D0\u05D5 \u05D1\u05DB\u05DC \u05D9\u05D5\u05DD" };
    const max = Math.max(...values);
    const yy = (n) => 210 - n / max * 165;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("figure", { className: "angle-figure", children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("svg", { className: "diagram", viewBox: "0 0 320 250", role: "img", "aria-label": sc.cap + ": " + values.map((v2, i) => `${sc.x[i]}: ${v2}`).join(", "), children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: "35", y: "20", children: sc.y }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: "M 40 30 V 210 H 295", stroke: "var(--ds-ink)", fill: "none" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("polyline", { points: values.map((v2, i) => `${65 + i * 65},${yy(v2)}`).join(" "), fill: "none", stroke: "var(--ds-teal)", strokeWidth: "3" }),
        values.map((v2, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("g", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("circle", { cx: 65 + i * 65, cy: yy(v2), r: "5", fill: "var(--ds-ink)" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: 65 + i * 65, y: yy(v2) - 12, textAnchor: "middle", children: v2 }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: 65 + i * 65, y: "235", textAnchor: "middle", children: sc.x[i] })
        ] }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("figcaption", { children: sc.cap })
    ] });
  }
  function AngleFig({ a }) {
    const R3 = 150, rad = (d) => d * Math.PI / 180, P = (d, r) => [r * Math.cos(rad(d)), -r * Math.sin(rad(d))];
    const pts = [[0, 0], P(0, R3 + 22), P(a.p, R3 + 22)];
    if (a.p > 90) pts.push(P(90, R3));
    const xs2 = pts.map((p) => p[0]), ys2 = pts.map((p) => p[1]);
    const x0 = Math.min(...xs2) - 28, y0 = Math.min(...ys2) - 26, x1 = Math.max(...xs2) + 28, y1 = 44;
    const arc = (from, to, r) => {
      const s = P(from, r), e2 = P(to, r);
      return `M ${s[0]} ${s[1]} A ${r} ${r} 0 0 0 ${e2[0]} ${e2[1]}`;
    };
    const halo = { paintOrder: "stroke", stroke: "var(--ds-page)", strokeWidth: 4, fontSize: 15, fontWeight: 600 };
    const big = { fontSize: 18, fontWeight: 700 };
    const lab = (d, r, t, key) => {
      const p = P(d, r);
      return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: p[0], y: p[1] + 5, textAnchor: "middle", style: halo, fill: "var(--ds-teal)", children: t }, key);
    };
    const [A3, B3, C] = a.L;
    const pA = P(a.p, R3 + 14), pC = P(0, R3 + 14);
    const hasD = a.d !== void 0;
    const sA = P(a.p, R3);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("figure", { className: "angle-figure", children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("svg", { className: "diagram", viewBox: `${x0} ${y0} ${x1 - x0} ${y1 - y0}`, role: "img", "aria-label": `\u05E9\u05E8\u05D8\u05D5\u05D8 \u05E9\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA ${A3}${B3}${C}${hasD ? ` \u05D1\u05EA ${a.p} \u05DE\u05E2\u05DC\u05D5\u05EA \u05D5\u05D4\u05E7\u05E8\u05DF ${B3}${a.inner} \u05D1\u05EA\u05D5\u05DB\u05D4` : ""}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `M ${sA[0]} ${sA[1]} L 0 0 L ${R3} 0`, fill: "none", stroke: "var(--ds-ink)", strokeWidth: "3", strokeLinejoin: "round", strokeLinecap: "round" }),
        hasD && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `M 0 0 L ${P(a.d, R3 * 0.92)[0]} ${P(a.d, R3 * 0.92)[1]}`, stroke: "var(--ds-teal)", strokeWidth: "2.5", strokeLinecap: "round" }),
        a.right ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: "M 24 0 V -24 H 0", fill: "none", stroke: "var(--ds-ink)", strokeWidth: "2" }) : hasD ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `${arc(0, a.d, 34)} ${arc(a.d, a.p, 34)}`, fill: "none", stroke: "var(--ds-teal)", strokeWidth: "2" }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: arc(0, a.p, 36), fill: "none", stroke: "var(--ds-teal)", strokeWidth: "2.5" }),
        a.ticks && [a.d / 2, a.d + (a.p - a.d) / 2].map((m, i) => {
          const s = P(m, 26), e2 = P(m, 42);
          return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: `M ${s[0]} ${s[1]} L ${e2[0]} ${e2[1]}`, stroke: "var(--ds-ink)", strokeWidth: "2.5" }, i);
        }),
        a.u && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("path", { d: arc(0, a.p, 56), fill: "none", stroke: "var(--ds-ink)", strokeWidth: "1.5", strokeDasharray: "5 4" }),
        hasD && a.l2 && lab(a.d / 2, 98, a.l2, "l2"),
        hasD && a.l1 && lab(a.d + (a.p - a.d) / 2, 98, a.l1, "l1"),
        a.u && (() => {
          const p = P(a.p / 2, 76);
          return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: p[0], y: p[1] + 5, textAnchor: "middle", style: halo, fill: "var(--ds-ink)", children: "?" });
        })(),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: pA[0], y: pA[1] - 4, textAnchor: "middle", style: big, fill: "var(--ds-ink)", children: A3 }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: pC[0] + 8, y: pC[1] + 6, textAnchor: "middle", style: big, fill: "var(--ds-ink)", children: C }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: "0", y: "30", textAnchor: "middle", style: big, fill: "var(--ds-ink)", children: B3 }),
        hasD && (() => {
          const p = P(a.d, R3 * 0.92 + 14);
          return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("text", { x: p[0] + 6, y: p[1] - 2, textAnchor: "middle", style: big, fill: "var(--ds-teal)", children: a.inner });
        })()
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("figcaption", { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("small", { children: [
        a.cap,
        ". \u05E9\u05E8\u05D8\u05D5\u05D8 \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD."
      ] }) })
    ] });
  }
  function ShapeFig({ s }) {
    const h = import_react23.createElement;
    const rad = (d) => d * Math.PI / 180;
    const P = (d, r) => [r * Math.cos(rad(d)), -r * Math.sin(rad(d))];
    const INK = "var(--ds-ink)", TEAL = "var(--ds-teal)";
    const halo = { paintOrder: "stroke", stroke: "var(--ds-page)", strokeWidth: 4, fontSize: 15, fontWeight: 600 };
    const big = { fontSize: 18, fontWeight: 700 };
    const kids = [];
    let k = 0;
    const text = (x, y, t, st, fill) => { if (t !== "" && t != null) kids.push(h("text", { key: "t" + k++, x, y: y + 5, textAnchor: "middle", style: st, fill }, t)); };
    const line = (d, stroke, w) => kids.push(h("path", { key: "p" + k++, d, fill: "none", stroke, strokeWidth: w, strokeLinecap: "round", strokeLinejoin: "round" }));
    const arc = (cx, cy, from, to, r) => {
      const a = P(from, r), b = P(to, r);
      return `M ${cx + a[0]} ${cy + a[1]} A ${r} ${r} 0 0 0 ${cx + b[0]} ${cy + b[1]}`;
    };
    let vb = "0 0 320 200";
    if (s.t === "adj" || s.t === "adj2") {
      const R3 = 140, rl = 125;
      const rays = s.t === "adj" ? [s.p] : [s.p1, s.p1 - 0 > 0 ? s.p2 : s.p2];
      let ra = s.t === "adj" ? [s.p] : [s.p2, s.p1];
      line(`M ${-R3} 0 L ${R3} 0`, INK, 3);
      ra.forEach((p) => { const e = P(p, rl); line(`M 0 0 L ${e[0]} ${e[1]}`, INK, 3); });
      const bounds = [0, ...ra, 180];
      const labs = s.t === "adj" ? [s.lr, s.ll] : [s.l3, s.l2, s.l1];
      for (let i = 0; i < bounds.length - 1; i++) {
        line(arc(0, 0, bounds[i], bounds[i + 1], 30 + 10 * (i % 2)), TEAL, 2);
        const mid = (bounds[i] + bounds[i + 1]) / 2, pp = P(mid, 72 + 8 * (i % 2));
        text(pp[0], pp[1], labs[i], halo, TEAL);
      }
      const names = s.L;
      text(-R3 - 12, 6, names[0], big, INK);
      text(R3 + 12, 6, names[2], big, INK);
      text(0, 30, names[1], big, INK);
      if (s.t === "adj") { const e = P(s.p, rl + 15); text(e[0], e[1], names[3], big, INK); }
      else { const e1 = P(s.p1, rl + 15), e2 = P(s.p2, rl + 15); text(e1[0], e1[1], names[3], big, INK); text(e2[0], e2[1], names[4], big, INK); }
      const top = Math.max(...ra.map((p) => rl * Math.sin(rad(p)))) + 34;
      vb = `${-R3 - 30} ${-top} ${2 * R3 + 60} ${top + 44}`;
    } else if (s.t === "vert") {
      const R3 = 120, th = s.th;
      line(`M ${P(0, R3)[0]} 0 L ${P(180, R3)[0]} 0`, INK, 3);
      const e1 = P(th, R3), e2 = P(th + 180, R3);
      line(`M ${e1[0]} ${e1[1]} L ${e2[0]} ${e2[1]}`, INK, 3);
      const bounds = [0, th, 180, 180 + th, 360];
      for (let i = 0; i < 4; i++) {
        line(arc(0, 0, bounds[i], bounds[i + 1], 28 + 8 * (i % 2)), TEAL, 2);
        const mid = (bounds[i] + bounds[i + 1]) / 2, pp = P(mid, 66);
        text(pp[0], pp[1], s.labs[i], halo, TEAL);
      }
      const pe = [P(0, R3 + 14), P(th, R3 + 14), P(180, R3 + 14), P(th + 180, R3 + 14)];
      pe.forEach((p, i) => text(p[0], p[1], s.L[i], big, INK));
      const wide = th >= 90 ? th / 2 : (th + 180) / 2;
      const pm = P(wide, 16);
      text(pm[0], pm[1], s.L[4], big, INK);
      vb = `-160 -145 320 290`;
    } else if (s.t === "rays") {
      const rl = 120;
      s.ra.forEach((p) => { const e = P(p, rl); line(`M 0 0 L ${e[0]} ${e[1]}`, INK, 3); });
      for (let i = 0; i + 1 < s.ra.length; i++) {
        if (s.labs && s.labs[i]) {
          line(arc(0, 0, s.ra[i], s.ra[i + 1], 30 + 6 * (i % 2)), TEAL, 2);
          const mid = (s.ra[i] + s.ra[i + 1]) / 2, pp = P(mid, 62 + 10 * (i % 2));
          text(pp[0], pp[1], s.labs[i], halo, TEAL);
        }
        if (s.ticks && s.ticks[i]) {
          const mid = (s.ra[i] + s.ra[i + 1]) / 2;
          for (let j = 0; j < s.ticks[i]; j++) {
            const off = (j - (s.ticks[i] - 1) / 2) * 8;
            const a2 = P(mid - 2.5, 44 + off), b2 = P(mid + 2.5, 58 + off);
            line(`M ${a2[0]} ${a2[1]} L ${b2[0]} ${b2[1]}`, INK, 2.5);
          }
        }
      }
      if (s.outer) {
        const a0 = s.ra[0], a1 = s.ra[s.ra.length - 1];
        line(arc(0, 0, a0, a1, 84), INK, 1.5);
        const pp = P((a0 + a1) / 2, 99);
        text(pp[0], pp[1], s.outer, halo, INK);
      }
      s.ra.forEach((p, i) => { const e = P(p, rl + 16); text(e[0], e[1], s.L[i], big, INK); });
      if (s.V) text(0, 30, s.V, big, INK);
      const xs = s.ra.map((p) => P(p, rl + 30)[0]).concat([0]), ys = s.ra.map((p) => P(p, rl + 30)[1]).concat([0, 34]);
      const x0 = Math.min(...xs) - 20, y0 = Math.min(...ys) - 24, x1 = Math.max(...xs) + 20, y1 = Math.max(...ys) + 10;
      vb = `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
    } else if (s.t === "turn") {
      const R3 = 105;
      [0, 90, 180, 270].forEach((p) => { const e = P(p, R3); line(`M ${-e[0]} ${-e[1]} L ${e[0]} ${e[1]}`, INK, 3); });
      [[26, -26], [26, 26], [-26, 26], [-26, -26]].forEach((c) => { line(`M ${c[0]} 0 L ${c[0]} ${c[1]} L 0 ${c[1]}`, INK, 2); });
      [45, 135, 225, 315].forEach((p) => { const pp = P(p, 62); text(pp[0], pp[1], "90\u00B0", halo, TEAL); });
      vb = "-140 -135 280 290";
    } else {
      const n = s.t === "tri" ? 3 : 4;
      let pts;
      if (n === 3) {
        const [al, be, ga] = s.ang, w = 240, c = w * Math.sin(rad(ga)) / Math.sin(rad(al));
        pts = [[c * Math.cos(rad(be)), -c * Math.sin(rad(be))], [0, 0], [w, 0]];
      } else {
        const ang = s.ang, th = [0];
        const turn = [ang[1], ang[2], ang[3]];
        for (let i = 0; i < 3; i++) th.push(th[i] + 180 - turn[i]);
        const v = (i) => [Math.cos(rad(th[i])), Math.sin(rad(th[i]))];
        let best = null;
        for (let l0 = 0.6; l0 <= 1.8; l0 += 0.1) for (let l1 = 0.4; l1 <= 2.2; l1 += 0.1) {
          const rx = -(l0 * v(0)[0] + l1 * v(1)[0]), ry = -(l0 * v(0)[1] + l1 * v(1)[1]);
          const det = v(2)[0] * v(3)[1] - v(2)[1] * v(3)[0];
          if (Math.abs(det) < 1e-6) continue;
          const l2 = (rx * v(3)[1] - ry * v(3)[0]) / det, l3 = (v(2)[0] * ry - v(2)[1] * rx) / det;
          if (l2 < 0.35 || l3 < 0.35) continue;
          const ls = [l0, l1, l2, l3], sc = Math.min(...ls) / Math.max(...ls);
          if (!best || sc > best.sc) best = { sc, ls };
        }
        const ls = best ? best.ls : [1, 1, 1, 1];
        let x = 0, y = 0;
        const raw = [[0, 0]];
        for (let i = 0; i < 3; i++) { x += ls[i] * v(i)[0]; y += ls[i] * v(i)[1]; raw.push([x, y]); }
        const sc2 = 200;
        pts = raw.map((p) => [p[0] * sc2, -p[1] * sc2]);
      }
      const cx = pts.reduce((a, p) => a + p[0], 0) / n, cy = pts.reduce((a, p) => a + p[1], 0) / n;
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const M = 44;
      const x0 = Math.min(...xs) - M, y0 = Math.min(...ys) - M, x1 = Math.max(...xs) + M, y1 = Math.max(...ys) + M;
      vb = `${x0} ${y0} ${x1 - x0} ${y1 - y0}`;
      line(`M ${pts.map((p) => p.join(" ")).join(" L ")} Z`, INK, 3);
      const unit = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [dx / d, dy / d]; };
      for (let i = 0; i < n; i++) {
        const V = pts[i], U = pts[(i + n - 1) % n], W = pts[(i + 1) % n];
        const du = unit(V, U), dw = unit(V, W);
        const interior = s.ang[i];
        const isRight = (s.right === i) || (s.rights && s.rights.includes(i));
        if (isRight) {
          const r = 16;
          line(`M ${V[0] + du[0] * r} ${V[1] + du[1] * r} L ${V[0] + (du[0] + dw[0]) * r} ${V[1] + (du[1] + dw[1]) * r} L ${V[0] + dw[0] * r} ${V[1] + dw[1] * r}`, INK, 2);
        } else {
          const r = 22, cross = du[0] * dw[1] - du[1] * dw[0];
          line(`M ${V[0] + du[0] * r} ${V[1] + du[1] * r} A ${r} ${r} 0 0 ${cross > 0 ? 1 : 0} ${V[0] + dw[0] * r} ${V[1] + dw[1] * r}`, TEAL, 2);
        }
        const bis = [du[0] + dw[0], du[1] + dw[1]], bl = Math.hypot(bis[0], bis[1]) || 1;
        const d = Math.min(78, Math.max(isRight ? 34 : 38, 17 / Math.tan(rad(interior / 2))));
        const lt = s.lab && s.lab[i];
        if (lt) text(V[0] + bis[0] / bl * d, V[1] + bis[1] / bl * d, lt, halo, TEAL);
        const out = unit([cx, cy], V);
        text(V[0] + out[0] * 18, V[1] + out[1] * 18, s.L[i], big, INK);
      }
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        const nm = s.L[i] + s.L[(i + 1) % n];
        const nm2 = s.L[(i + 1) % n] + s.L[i];
        const key = s.ticks && (s.ticks[nm] !== undefined ? nm : s.ticks[nm2] !== undefined ? nm2 : null);
        const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dd = unit(a, b), nrm = [-dd[1], dd[0]];
        const cnt = key ? s.ticks[key] : 0;
        for (let j = 0; j < cnt; j++) {
          const off = (j - (cnt - 1) / 2) * 6, c0 = [mid[0] + dd[0] * off, mid[1] + dd[1] * off];
          line(`M ${c0[0] - nrm[0] * 7} ${c0[1] - nrm[1] * 7} L ${c0[0] + nrm[0] * 7} ${c0[1] + nrm[1] * 7}`, INK, 2.5);
        }
        const sk = s.sides && (s.sides[nm] !== undefined ? nm : s.sides[nm2] !== undefined ? nm2 : null);
        if (sk) {
          const o = unit([cx, cy], mid);
          const sgn = (nrm[0] * o[0] + nrm[1] * o[1]) >= 0 ? 1 : -1;
          text(mid[0] + nrm[0] * sgn * 20, mid[1] + nrm[1] * sgn * 20, s.sides[sk], halo, INK);
        }
      }
    }
    return h("figure", { className: "angle-figure" },
      h("svg", { className: "diagram", viewBox: vb, role: "img", "aria-label": s.cap || "\u05E9\u05E8\u05D8\u05D5\u05D8" }, kids),
      h("figcaption", null, h("small", null, (s.cap ? s.cap + ". " : "") + "\u05E9\u05E8\u05D8\u05D5\u05D8 \u05DC\u05D4\u05DE\u05D7\u05E9\u05D4 \u05D1\u05E7\u05E0\u05D4 \u05DE\u05D9\u05D3\u05D4 \u05E9\u05DC \u05D4\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD.")));
  }
  function rtlNodes(s) {
    if (typeof s !== "string") return s;
    const parts = s.split(/\u2066([^\u2069]*)\u2069/);
    if (parts.length === 1) return s;
    return parts.map((t, i) => i % 2 ? (0, import_jsx_runtime21.jsx)("bdi", { dir: "ltr", style: { unicodeBidi: "isolate", direction: "ltr" }, children: "\u200E" + t + "\u200E" }, i) : t);
  }
var GUIDES = ["\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05E7\u05E8\u05D5\u05D0 \u05D0\u05EA \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05DE\u05E1\u05D5\u05DE\u05E0\u05EA \u05D1\u05E6\u05D9\u05D5\u05E8.|\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05DE\u05D4\u05E0\u05E7\u05D5\u05D3\u05D4, \u05D9\u05D5\u05E8\u05D3\u05D9\u05DD \u05D0\u05D5 \u05E2\u05D5\u05DC\u05D9\u05DD \u05D0\u05DC \u05E6\u05D9\u05E8 x \u05D5\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8, \u05D5\u05D0\u05D6 \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05D0\u05DC \u05E6\u05D9\u05E8 y \u05D5\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8. \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA x \u05D5\u05D0\u05D7\u05E8 \u05DB\u05DA \u05D0\u05EA y.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05E1\u05D9\u05DE\u05DF: \u05E9\u05DE\u05D0\u05DC \u05DE\u05E8\u05D0\u05E9\u05D9\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD \u05D5\u05DC\u05DE\u05D8\u05D4 \u05D4\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D6\u05D4\u05D5\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E0\u05DE\u05E6\u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05D4\u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05DD \u05E9\u05DC\u05D4 \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD.|\u05D4\u05E4\u05E8\u05D9\u05D3\u05D5 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD: \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D0\u05D5\u05DE\u05E8 \u05DB\u05DE\u05D4 \u05D6\u05D6\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 x, \u05D4\u05E9\u05E0\u05D9 \u05DB\u05DE\u05D4 \u05D6\u05D6\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 y. \u05D4\u05EA\u05D7\u05D9\u05DC\u05D5 \u05DE\u05E8\u05D0\u05E9\u05D9\u05EA \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC \u05DB\u05DC \u05DE\u05E1\u05E4\u05E8, \u05D4\u05D5\u05D0 \u05E7\u05D5\u05D1\u05E2 \u05DC\u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05D5\u05D5\u05DF \u05D6\u05D6\u05D9\u05DD.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D0\u05EA \u05E1\u05DB\u05D5\u05DD \u05D0\u05D5\u05E8\u05DB\u05D9 \u05DB\u05DC \u05E6\u05DC\u05E2\u05D5\u05EA \u05D4\u05DE\u05DC\u05D1\u05DF.|\u05DE\u05E6\u05D0\u05D5 \u05D0\u05EA \u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9\u05EA \u05D5\u05D0\u05EA \u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2 \u05D4\u05D0\u05E0\u05DB\u05D9\u05EA \u05DE\u05EA\u05D5\u05DA \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05DD. \u05DC\u05DB\u05DC \u05D0\u05D5\u05E8\u05DA \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E6\u05D9\u05E8.|\u05D4\u05D9\u05E7\u05E3 \u05D4\u05D5\u05D0 \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC \u05DB\u05DC \u05D0\u05E8\u05D1\u05E2 \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA, \u05DC\u05D0 \u05E8\u05E7 \u05E9\u05DC \u05E9\u05EA\u05D9\u05D9\u05DD. \u05D7\u05E9\u05D1\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05D1\u05D9\u05DF \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05DF \u05D1\u05D6\u05D4\u05D9\u05E8\u05D5\u05EA.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D0\u05EA \u05D2\u05D5\u05D3\u05DC \u05D4\u05E9\u05D8\u05D7 \u05E9\u05D4\u05DE\u05DC\u05D1\u05DF \u05E1\u05D5\u05D2\u05E8.|\u05DE\u05E6\u05D0\u05D5 \u05D0\u05EA \u05D0\u05D5\u05E8\u05DA \u05D4\u05DE\u05DC\u05D1\u05DF \u05D5\u05D0\u05EA \u05E8\u05D5\u05D7\u05D1\u05D5 \u05DE\u05EA\u05D5\u05DA \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05DD, \u05DB\u05DC \u05D0\u05D7\u05D3 \u05DB\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E6\u05D9\u05E8. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D7\u05D5\u05E9\u05D1\u05D9\u05DD \u05DE\u05DB\u05E4\u05DC\u05D4.|\u05E9\u05D8\u05D7 \u05D4\u05D5\u05D0 \u05D0\u05D5\u05E8\u05DA \u05DB\u05E4\u05D5\u05DC \u05E8\u05D5\u05D7\u05D1. \u05D0\u05DC \u05EA\u05D7\u05D1\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA, \u05D6\u05D4 \u05D4\u05D9\u05E7\u05E3.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05E7\u05E8\u05D5\u05D0 \u05DE\u05D9\u05D3\u05E2 \u05DE\u05EA\u05D5\u05DA \u05D2\u05E8\u05E3.|\u05D4\u05E1\u05EA\u05DB\u05DC\u05D5 \u05E2\u05DC \u05E9\u05E0\u05D9 \u05D4\u05E6\u05D9\u05E8\u05D9\u05DD \u05D5\u05DE\u05D4 \u05DB\u05DC \u05D0\u05D7\u05D3 \u05DE\u05D9\u05D9\u05E6\u05D2. \u05DE\u05E6\u05D0\u05D5 \u05E2\u05DC \u05D4\u05E6\u05D9\u05E8 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9 \u05D0\u05EA \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05E8\u05DC\u05D5\u05D5\u05E0\u05D8\u05D9\u05EA, \u05E2\u05DC\u05D5 \u05E2\u05D3 \u05D4\u05D2\u05E8\u05E3 \u05D5\u05E7\u05E8\u05D0\u05D5 \u05D0\u05EA \u05D4\u05E2\u05E8\u05DA \u05D1\u05E6\u05D9\u05E8 \u05D4\u05D0\u05E0\u05DB\u05D9.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E1\u05E7\u05D0\u05DC\u05D4: \u05DB\u05DE\u05D4 \u05E9\u05D5\u05D5\u05D4 \u05DB\u05DC \u05DE\u05E9\u05D1\u05E6\u05EA.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DE\u05E7\u05DD \u05DE\u05E1\u05E4\u05E8 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05DC\u05E7\u05E8\u05D5\u05D0 \u05DE\u05E1\u05E4\u05E8 \u05DE\u05DE\u05E0\u05D5 \u05D0\u05D5 \u05DC\u05E2\u05E7\u05D5\u05D1 \u05D0\u05D7\u05E8 \u05EA\u05E0\u05D5\u05E2\u05D4 \u05E2\u05DC\u05D9\u05D5.|\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D2\u05D3\u05DC\u05D9\u05DD \u05DB\u05DB\u05DC \u05E9\u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05D9\u05DE\u05D9\u05E0\u05D4: \u05EA\u05E0\u05D5\u05E2\u05D4 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05DE\u05D2\u05D3\u05D9\u05DC\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D5\u05EA\u05E0\u05D5\u05E2\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D4 \u05DE\u05E7\u05D8\u05D9\u05E0\u05D4 \u05D0\u05D5\u05EA\u05D5. \u05D0\u05DD \u05D9\u05E9 \u05E6\u05D9\u05D5\u05E8 \u05E6\u05D9\u05E8, \u05D1\u05D3\u05E7\u05D5 \u05DE\u05D4 \u05D4\u05DE\u05E8\u05D7\u05E7 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E1\u05DE\u05D5\u05DB\u05D9\u05DD.|\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05E0\u05DE\u05E6\u05D0 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D0\u05E4\u05E1.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05E7\u05D1\u05D5\u05E2 \u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8 \u05D0\u05D5 \u05E7\u05D8\u05DF \u05D9\u05D5\u05EA\u05E8.|\u05D3\u05DE\u05D9\u05D9\u05E0\u05D5 \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05D6\u05D4 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8.|\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9. \u05D1\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DE\u05D9 \u05E9\u05E8\u05D7\u05D5\u05E7 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D0\u05E4\u05E1 \u05D4\u05D5\u05D0 \u05D4\u05E7\u05D8\u05DF.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DE\u05D5\u05DC\u05D5 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05D0\u05E4\u05E1 \u05D1\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9.|\u05E9\u05D0\u05DC\u05D5: \u05D1\u05D0\u05D9\u05D6\u05D4 \u05E6\u05D3 \u05E9\u05DC \u05D0\u05E4\u05E1 \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E0\u05DE\u05E6\u05D0, \u05D5\u05DB\u05DE\u05D4 \u05E8\u05D7\u05D5\u05E7 \u05D4\u05D5\u05D0? \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E0\u05DE\u05E6\u05D0 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05DE\u05D4\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9.|\u05DE\u05D4 \u05E7\u05D5\u05E8\u05D4 \u05DB\u05E9\u05E1\u05D5\u05DB\u05DE\u05D9\u05DD \u05DE\u05E1\u05E4\u05E8 \u05E2\u05DD \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC\u05D5?", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D0\u05EA \u05D4\u05DE\u05E8\u05D7\u05E7 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05DE\u05D0\u05E4\u05E1 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.|\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8 \u05D4\u05D5\u05D0 \u05DE\u05E8\u05D7\u05E7, \u05D5\u05DC\u05DB\u05DF \u05D4\u05D5\u05D0 \u05D0\u05E3 \u05E4\u05E2\u05DD \u05DC\u05D0 \u05E9\u05DC\u05D9\u05DC\u05D9. \u05D4\u05EA\u05E2\u05DC\u05DE\u05D5 \u05DE\u05D4\u05E1\u05D9\u05DE\u05DF \u05D5\u05E9\u05D0\u05DC\u05D5 \u05DB\u05DE\u05D4 \u05E6\u05E2\u05D3\u05D9\u05DD \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E8\u05D7\u05D5\u05E7 \u05DE\u05D0\u05E4\u05E1.|\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D5\u05E9\u05DC \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC\u05D5 \u05E9\u05D5\u05D5\u05D9\u05DD.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05D1\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05D4\u05DD \u05E0\u05D2\u05D3\u05D9\u05D9\u05DD \u05D6\u05D4 \u05DC\u05D6\u05D4.|\u05D7\u05E9\u05D1\u05D5 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD: \u05D0\u05DD \u05D6\u05D6\u05D9\u05DD \u05DB\u05DE\u05D4 \u05E6\u05E2\u05D3\u05D9\u05DD \u05DC\u05E6\u05D3 \u05D0\u05D7\u05D3 \u05D5\u05D0\u05D6 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E1\u05E4\u05E8 \u05E6\u05E2\u05D3\u05D9\u05DD \u05D1\u05D7\u05D6\u05E8\u05D4, \u05D0\u05D9\u05E4\u05D4 \u05DE\u05D2\u05D9\u05E2\u05D9\u05DD?|\u05D1\u05D3\u05E7\u05D5 \u05DE\u05D4 \u05D4\u05DB\u05D5\u05D5\u05E0\u05D4 \u05D1\u05E0\u05D2\u05D3\u05D9 \u05D5\u05DC\u05DE\u05D4 \u05D6\u05D4 \u05DE\u05E9\u05E4\u05D9\u05E2 \u05E2\u05DC \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05D1\u05E8 \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05D0\u05DD \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD, \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D5\u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05E2\u05DC \u05D4\u05E1\u05D9\u05DE\u05DF. \u05D0\u05DD \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D8\u05DF \u05DE\u05D4\u05D2\u05D3\u05D5\u05DC \u05D5\u05D4\u05E1\u05D9\u05DE\u05DF \u05D4\u05D5\u05D0 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D7\u05D5\u05E7 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D0\u05E4\u05E1.|\u05E6\u05D9\u05D9\u05E8\u05D5 \u05EA\u05E0\u05D5\u05E2\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D0\u05DD \u05E7\u05E9\u05D4.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D6\u05D4\u05D5\u05EA \u05D0\u05D9\u05DA \u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05D5 \u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E6\u05D9\u05D5\u05E8.|\u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05E7\u05E8\u05D0\u05EA \u05DC\u05E4\u05D9 \u05E9\u05DC\u05D5\u05E9 \u05D0\u05D5\u05EA\u05D9\u05D5\u05EA, \u05D5\u05D4\u05D0\u05D5\u05EA \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9\u05EA \u05D4\u05D9\u05D0 \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3. \u05DE\u05E6\u05D0\u05D5 \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D5\u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA \u05D4\u05D9\u05D5\u05E6\u05D0\u05D5\u05EA \u05DE\u05DE\u05E0\u05D5.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05D0\u05D9\u05D6\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05DB\u05D5\u05D5\u05DF \u05D4\u05E7\u05E9\u05EA, \u05DC\u05D0 \u05DB\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05E6\u05D9\u05D5\u05E8.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4, \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC \u05EA\u05E9\u05E2\u05D9\u05DD \u05DE\u05E2\u05DC\u05D5\u05EA.|\u05D7\u05E4\u05E9\u05D5 \u05D0\u05EA \u05E1\u05D9\u05DE\u05DF \u05D4\u05E8\u05D9\u05D1\u05D5\u05E2 \u05D4\u05E7\u05D8\u05DF \u05D1\u05E4\u05D9\u05E0\u05D4, \u05D0\u05D5 \u05DE\u05D9\u05D3\u05E2 \u05E2\u05DC \u05E6\u05DC\u05E2\u05D5\u05EA \u05DE\u05D0\u05D5\u05E0\u05DB\u05D5\u05EA. \u05D0\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4, \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05E9\u05EA\u05DE\u05E9 \u05D1\u05D2\u05D5\u05D3\u05DC\u05D4 \u05D1\u05D7\u05D9\u05E9\u05D5\u05D1.|\u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4 \u05D4\u05D9\u05D0 \u05E8\u05D1\u05E2 \u05E1\u05D9\u05D1\u05D5\u05D1.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA, \u05E7\u05E8\u05DF \u05E9\u05DE\u05D7\u05DC\u05E7\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05DC\u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA.|\u05D0\u05D7\u05E8\u05D9 \u05D4\u05D7\u05E6\u05D9\u05D9\u05D4 \u05E9\u05EA\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D7\u05D3\u05E9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D6\u05D5 \u05DC\u05D6\u05D5, \u05D5\u05DB\u05DC \u05D0\u05D7\u05EA \u05D7\u05E6\u05D9 \u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8\u05D9\u05EA.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05E0\u05EA\u05D5\u05DF \u05D4\u05D2\u05D5\u05D3\u05DC \u05E9\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05DB\u05D5\u05DC\u05D4 \u05D0\u05D5 \u05E9\u05DC \u05D7\u05DC\u05E7 \u05DE\u05DE\u05E0\u05D4, \u05D5\u05DC\u05E4\u05D9 \u05D6\u05D4 \u05D7\u05E9\u05D1\u05D5.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E9\u05D1 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05EA\u05D5\u05DA \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA \u05E9\u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D0\u05D5\u05EA\u05D4.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05DC\u05D5 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05EA\u05D7\u05D1\u05E8\u05D5\u05EA \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D0\u05D7\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D9\u05D5\u05EA\u05E8. \u05D0\u05DD \u05D9\u05E9 \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DC\u05DE\u05D4, \u05DB\u05DE\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D9\u05E9\u05E8\u05D4, \u05D4\u05E9\u05EA\u05DE\u05E9\u05D5 \u05D1\u05D2\u05D5\u05D3\u05DC\u05D4 \u05D4\u05D9\u05D3\u05D5\u05E2.|\u05E1\u05DB\u05D5\u05DD \u05D4\u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D4 \u05DC\u05E9\u05DC\u05DD.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA.|\u05D6\u05D4\u05D5 \u05D0\u05D9\u05D6\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05D5\u05D0\u05D9\u05D6\u05D5 \u05E7\u05D8\u05E0\u05D4. \u05D4\u05E4\u05E8\u05E9 \u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05D1\u05D7\u05D9\u05E1\u05D5\u05E8: \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05E4\u05D7\u05D5\u05EA \u05D4\u05E7\u05D8\u05E0\u05D4.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05D7\u05D9\u05E9\u05D5\u05D1 \u05DE\u05EA\u05D0\u05D9\u05DD \u05DC\u05E6\u05D9\u05D5\u05E8.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD \u05DE\u05D5\u05E8\u05D7\u05D1\u05EA, \u05E2\u05DD \u05D0\u05E8\u05D1\u05E2\u05D4 \u05E8\u05D1\u05D9\u05E2\u05D9\u05DD.|\u05D1\u05D3\u05E7\u05D5 \u05E7\u05D5\u05D3\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC \u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8: x \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D5\u05D0 \u05E9\u05DE\u05D0\u05DC, y \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D5\u05D0 \u05DC\u05DE\u05D8\u05D4. \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E8\u05D1\u05D9\u05E2.|\u05E8\u05D1\u05D9\u05E2\u05D9\u05DD \u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3 \u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E9\u05E2\u05D5\u05DF, \u05DE\u05D9\u05DE\u05D9\u05DF \u05DC\u05DE\u05E2\u05DC\u05D4.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E1\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05D7\u05D9\u05E1\u05D5\u05E8 \u05D4\u05D5\u05D0 \u05DB\u05DE\u05D5 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9. \u05D4\u05E4\u05DB\u05D5 \u05D0\u05EA \u05D4\u05D7\u05D9\u05E1\u05D5\u05E8 \u05DC\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D0\u05D6 \u05E4\u05E2\u05DC\u05D5 \u05DC\u05E4\u05D9 \u05DB\u05DC\u05DC\u05D9 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05D7\u05DC\u05E4\u05EA\u05DD \u05D2\u05DD \u05D0\u05EA \u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DB\u05EA\u05D5\u05D1 \u05D0\u05D5 \u05DC\u05D7\u05E9\u05D1 \u05EA\u05E8\u05D2\u05D9\u05DC \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD.|\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D5\u05E1\u05D9\u05DE\u05DF \u05D4\u05E4\u05E2\u05D5\u05DC\u05D4 \u05E9\u05DC\u05E4\u05E0\u05D9\u05D5 \u05E0\u05E7\u05E8\u05D0\u05D9\u05DD \u05D9\u05D7\u05D3, \u05DB\u05DE\u05D5 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D0\u05D5 \u05E9\u05DC\u05D9\u05DC\u05D9. \u05DB\u05EA\u05D1\u05D5 \u05D7\u05D6\u05E8\u05D4 \u05D0\u05EA \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD \u05D0\u05DD \u05D6\u05D4 \u05E2\u05D5\u05D6\u05E8.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DE\u05EA\u05D9 \u05E9\u05E0\u05D9 \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E8\u05E6\u05D5\u05E4\u05D9\u05DD \u05DE\u05EA\u05D0\u05D7\u05D3\u05D9\u05DD \u05DC\u05E1\u05D9\u05DE\u05DF \u05D0\u05D7\u05D3.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4: \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05E1\u05E4\u05E8\u05D5 \u05DB\u05DE\u05D4 \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D9\u05E9.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DE\u05E0\u05D4 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05D7\u05D9\u05DC\u05D5\u05E7 \u05E2\u05D5\u05D1\u05D3 \u05DB\u05DE\u05D5 \u05DB\u05E4\u05DC \u05DC\u05D2\u05D1\u05D9 \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD: \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9, \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9. \u05D7\u05DC\u05E7\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4 \u05E2\u05DC \u05D9\u05D3\u05D9 \u05DB\u05E4\u05DC.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E9\u05D1 \u05EA\u05E8\u05D2\u05D9\u05DC \u05E2\u05DD \u05DB\u05DE\u05D4 \u05E4\u05E2\u05D5\u05DC\u05D5\u05EA \u05D1\u05E1\u05D3\u05E8 \u05D4\u05E0\u05DB\u05D5\u05DF, \u05D0\u05D5 \u05DC\u05D6\u05D4\u05D5\u05EA \u05D0\u05D9\u05D6\u05D5 \u05E4\u05E2\u05D5\u05DC\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4.|\u05E7\u05D5\u05D3\u05DD \u05DE\u05D4 \u05E9\u05D1\u05EA\u05D5\u05DA \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD, \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF, \u05D5\u05D1\u05E1\u05D5\u05E3 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D7\u05D9\u05E1\u05D5\u05E8 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF.|\u05DB\u05EA\u05D1\u05D5 \u05DB\u05DC \u05E9\u05DC\u05D1 \u05D1\u05E9\u05D5\u05E8\u05D4 \u05E0\u05E4\u05E8\u05D3\u05EA. \u05DB\u05E9\u05D9\u05E9 \u05E8\u05E7 \u05DB\u05E4\u05DC \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7 (\u05D0\u05D5 \u05E8\u05E7 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05D7\u05D9\u05E1\u05D5\u05E8) \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA: \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D7\u05D5\u05DC\u05E7\u05D5\u05EA \u05E6\u05DC\u05E2 \u05D5\u05D9\u05D7\u05D3 \u05D9\u05D5\u05E6\u05E8\u05D5\u05EA \u05E7\u05D5 \u05D9\u05E9\u05E8.|\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05D8\u05D5\u05D7\u05D4, \u05D5\u05DC\u05DB\u05DF \u05D4\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC\u05D4\u05DF \u05D9\u05D3\u05D5\u05E2. \u05D7\u05E9\u05D1\u05D5 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D7\u05E1\u05E8\u05D4 \u05DE\u05EA\u05D5\u05DA \u05D4\u05E1\u05DB\u05D5\u05DD.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05D0\u05DE\u05EA \u05E2\u05DC \u05E7\u05D5 \u05D9\u05E9\u05E8.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA: \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05D5\u05DC \u05D6\u05D5 \u05D1\u05E0\u05E7\u05D5\u05D3\u05EA \u05D7\u05D9\u05EA\u05D5\u05DA \u05E9\u05DC \u05E9\u05E0\u05D9 \u05D9\u05E9\u05E8\u05D9\u05DD.|\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA \u05D6\u05D5 \u05DC\u05D6\u05D5. \u05DE\u05E6\u05D0\u05D5 \u05D0\u05D9\u05D6\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05E0\u05DE\u05E6\u05D0\u05EA \u05DE\u05DE\u05D5\u05DC \u05DC\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E0\u05EA\u05D5\u05E0\u05D4.|\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E1\u05DE\u05D5\u05DB\u05D5\u05EA \u05D0\u05D9\u05E0\u05DF \u05E9\u05D5\u05D5\u05EA \u05D0\u05DC\u05D0 \u05DE\u05E8\u05DB\u05D9\u05D1\u05D5\u05EA \u05E7\u05D5 \u05D9\u05E9\u05E8.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D0\u05D5 \u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA.|\u05D1\u05E9\u05D5\u05D5\u05D4 \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D1\u05E1\u05D9\u05E1 \u05E9\u05D5\u05D5\u05EA. \u05D1\u05E9\u05D5\u05D5\u05D4 \u05E6\u05DC\u05E2\u05D5\u05EA \u05DB\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA. \u05DE\u05E6\u05D0\u05D5 \u05DE\u05D9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05E9\u05D5\u05D5\u05EA \u05D5\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9.|\u05D6\u05D4\u05D5 \u05DE\u05D4 \u05E0\u05EA\u05D5\u05DF: \u05E9\u05D5\u05E7\u05D9\u05D9\u05DD, \u05D1\u05E1\u05D9\u05E1 \u05D0\u05D5 \u05DB\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05D7\u05E1\u05E8\u05D4 \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9.|\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E9\u05D5\u05DC\u05E9 \u05E7\u05D1\u05D5\u05E2. \u05D7\u05D1\u05E8\u05D5 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D9\u05D3\u05D5\u05E2\u05D5\u05EA \u05D5\u05D7\u05E1\u05E8\u05D5 \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD \u05DE\u05D4\u05E1\u05DB\u05D5\u05DD \u05D4\u05DB\u05D5\u05DC\u05DC.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05EA\u05E9\u05D5\u05D1\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D5\u05E9\u05D4\u05D9\u05D0 \u05D4\u05D2\u05D9\u05D5\u05E0\u05D9\u05EA \u05D1\u05E6\u05D9\u05D5\u05E8.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05D7\u05E1\u05E8\u05D4 \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2.|\u05E1\u05DB\u05D5\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05DE\u05E8\u05D5\u05D1\u05E2 \u05E7\u05D1\u05D5\u05E2. \u05D7\u05D1\u05E8\u05D5 \u05D0\u05EA \u05E9\u05DC\u05D5\u05E9 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D4\u05D9\u05D3\u05D5\u05E2\u05D5\u05EA \u05D5\u05D7\u05E1\u05E8\u05D5 \u05DE\u05D4\u05E1\u05DB\u05D5\u05DD \u05D4\u05DB\u05D5\u05DC\u05DC.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05EA\u05E9\u05D5\u05D1\u05D4 \u05D4\u05D2\u05D9\u05D5\u05E0\u05D9\u05EA \u05D1\u05D9\u05D7\u05E1 \u05DC\u05E6\u05D9\u05D5\u05E8.", "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D4\u05E1\u05E4\u05E8: \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8, \u05D4\u05E9\u05D5\u05D5\u05D0\u05D4, \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D5\u05EA \u05D0\u05D5 \u05DE\u05DC\u05D1\u05DF \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD.|\u05E7\u05E8\u05D0\u05D5 \u05DE\u05D4 \u05DE\u05D1\u05E7\u05E9\u05D9\u05DD: \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA, \u05DC\u05DE\u05E6\u05D5\u05D0 \u05E0\u05D2\u05D3\u05D9, \u05DC\u05E1\u05E4\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05D0\u05D5 \u05DC\u05D7\u05E9\u05D1 \u05D4\u05D9\u05E7\u05E3 \u05D0\u05D5 \u05E9\u05D8\u05D7. \u05D3\u05DE\u05D9\u05D9\u05E0\u05D5 \u05E6\u05D9\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D0\u05D5 \u05E6\u05D9\u05E8\u05D5 \u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD.|\u05D1\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DB\u05DB\u05DC \u05E9\u05D4\u05DE\u05E1\u05E4\u05E8 \u05E8\u05D7\u05D5\u05E7 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D0\u05E4\u05E1, \u05D4\u05D5\u05D0 \u05E7\u05D8\u05DF \u05D9\u05D5\u05EA\u05E8."];
var GUIDES27 = [
[["\u05D4\u05D9\u05E7\u05E3","\u05E9\u05D8\u05D7"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D7\u05D9\u05E9\u05D5\u05D1 \u05E2\u05DC \u05DE\u05DC\u05D1\u05DF \u05E9\u05DE\u05E6\u05D5\u05D9\u05E8 \u05D1\u05DE\u05E2\u05E8\u05DB\u05EA \u05E6\u05D9\u05E8\u05D9\u05DD.|\u05DE\u05E6\u05D0\u05D5 \u05DE\u05D4\u05E6\u05D9\u05D5\u05E8 \u05D0\u05EA \u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2 \u05D4\u05D0\u05D5\u05E4\u05E7\u05D9\u05EA \u05D5\u05D0\u05EA \u05D0\u05D5\u05E8\u05DA \u05D4\u05E6\u05DC\u05E2 \u05D4\u05D0\u05E0\u05DB\u05D9\u05EA: \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D9\u05D7\u05D9\u05D3\u05D5\u05EA \u05D1\u05D9\u05DF \u05E9\u05EA\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E6\u05D9\u05E8. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D1\u05D7\u05E8\u05D5 \u05D1\u05E0\u05D5\u05E1\u05D7\u05D4 \u05D4\u05DE\u05EA\u05D0\u05D9\u05DE\u05D4 \u05DC\u05DE\u05D4 \u05E9\u05E0\u05E9\u05D0\u05DC, \u05D4\u05D9\u05E7\u05E3 \u05D0\u05D5 \u05E9\u05D8\u05D7.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05D4\u05D1\u05D3\u05DC \u05D1\u05D9\u05DF \u05D4\u05D9\u05E7\u05E3 (\u05E1\u05DB\u05D5\u05DD \u05DB\u05DC \u05D4\u05E6\u05DC\u05E2\u05D5\u05EA) \u05DC\u05D1\u05D9\u05DF \u05E9\u05D8\u05D7 (\u05D0\u05D5\u05E8\u05DA \u05DB\u05E4\u05D5\u05DC \u05E8\u05D5\u05D7\u05D1)."],
[["\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4","\u05E7\u05E8","\u05D7\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05E9\u05D5\u05D5\u05D4 \u05D1\u05D9\u05DF \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05E9\u05DE\u05D9\u05D9\u05E6\u05D2\u05D9\u05DD \u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D5\u05EA.|\u05D3\u05DE\u05D9\u05D9\u05E0\u05D5 \u05DE\u05D3\u05D7\u05D5\u05DD \u05D0\u05D5 \u05E6\u05D9\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05DB\u05DB\u05DC \u05E9\u05D4\u05D8\u05DE\u05E4\u05E8\u05D8\u05D5\u05E8\u05D4 \u05E0\u05DE\u05D5\u05DB\u05D4 \u05D9\u05D5\u05EA\u05E8, \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E0\u05DE\u05E6\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D4 \u05E2\u05DC \u05D4\u05E6\u05D9\u05E8.|\u05D1\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D7\u05D5\u05E7 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D0\u05E4\u05E1 \u05D4\u05D5\u05D0 \u05D4\u05E7\u05E8 \u05D9\u05D5\u05EA\u05E8."],
[["\u05E0\u05D2\u05D3\u05D9"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E0\u05D2\u05D3\u05D9.|\u05DE\u05E6\u05D0\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E8\u05D7\u05E7 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05DE\u05D0\u05E4\u05E1, \u05D5\u05D0\u05D6 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7 \u05D1\u05E6\u05D3 \u05D4\u05E9\u05E0\u05D9 \u05E9\u05DC \u05D4\u05D0\u05E4\u05E1.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05E1\u05D9\u05DE\u05DF."],
[["\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05E7\u05D8\u05DF","\u05D0\u05D9\u05D6\u05D4 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC","\u05D4\u05E7\u05D8\u05DF \u05D1\u05D9\u05D5\u05EA\u05E8","\u05D4\u05D2\u05D3\u05D5\u05DC \u05D1\u05D9\u05D5\u05EA\u05E8"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DE\u05E6\u05D5\u05D0 \u05D0\u05EA \u05D4\u05E7\u05D9\u05E6\u05D5\u05DF \u05D1\u05D9\u05DF \u05DB\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.|\u05D4\u05E4\u05E8\u05D9\u05D3\u05D5 \u05E7\u05D5\u05D3\u05DD \u05D1\u05D9\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD \u05DC\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D4\u05E9\u05D5\u05D5 \u05D1\u05D9\u05DF \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D1\u05DB\u05DC \u05E7\u05D1\u05D5\u05E6\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.|\u05D1\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05DB\u05DB\u05DC \u05E9\u05D4\u05DE\u05E1\u05E4\u05E8 \u05E8\u05D7\u05D5\u05E7 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D0\u05E4\u05E1 \u05D4\u05D5\u05D0 \u05E7\u05D8\u05DF \u05D9\u05D5\u05EA\u05E8."],
[["\u05DB\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD","\u05D1\u05D9\u05DF"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05E1\u05E4\u05D5\u05E8 \u05DB\u05DE\u05D4 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05DE\u05D9\u05DD \u05E0\u05DE\u05E6\u05D0\u05D9\u05DD \u05D1\u05D8\u05D5\u05D5\u05D7.|\u05E1\u05DE\u05E0\u05D5 \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05E7\u05E6\u05D5\u05D5\u05EA \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D5\u05E8\u05E9\u05DE\u05D5 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05E9\u05DC\u05DE\u05D9\u05DD \u05E9\u05D1\u05D9\u05E0\u05D9\u05D4\u05DD \u05D1\u05D6\u05D4 \u05D0\u05D7\u05E8 \u05D6\u05D4.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05DD \u05D4\u05E7\u05E6\u05D4 \u05E0\u05DB\u05DC\u05DC \u05D1\u05E1\u05E4\u05D9\u05E8\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05E0\u05D9\u05E1\u05D5\u05D7."],
[["\u05D0\u05D9\u05BE\u05D4\u05E9\u05D5\u05D5\u05D9\u05D5\u05DF","\u25A1"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05DD \u05E9\u05DE\u05E7\u05D9\u05D9\u05DD \u05D0\u05D9\u05BE\u05E9\u05D5\u05D5\u05D9\u05D5\u05DF.|\u05E7\u05E8\u05D0\u05D5 \u05D0\u05EA \u05D0\u05D9\u05BE\u05D4\u05E9\u05D5\u05D5\u05D9\u05D5\u05DF \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF \u05D5\u05D4\u05D7\u05DC\u05D9\u05D8\u05D5 \u05D1\u05D9\u05DF \u05D0\u05D9\u05DC\u05D5 \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DE\u05D7\u05E4\u05E9\u05D9\u05DD \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05D9\u05D5\u05EA.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D2\u05D3\u05D5\u05DC \u05DE\u05D4\u05E7\u05E6\u05D4 \u05D4\u05E9\u05DE\u05D0\u05DC\u05D9 \u05D5\u05E7\u05D8\u05DF \u05DE\u05D4\u05E7\u05E6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9."],
[["\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD","\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DD \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05D3\u05DE\u05D9\u05D9\u05E0\u05D5 \u05D0\u05EA \u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD. \u05D6\u05D4 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D9\u05D5\u05EA\u05E8 \u05D9\u05DE\u05D9\u05E0\u05D4 \u05D2\u05D3\u05D5\u05DC \u05D9\u05D5\u05EA\u05E8.|\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9."],
];

var GUIDES19 = [
[["\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D7\u05E1\u05E8","\u25A1"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DE\u05E6\u05D5\u05D0 \u05DE\u05E1\u05E4\u05E8 \u05D7\u05E1\u05E8 \u05D1\u05DE\u05DB\u05E4\u05DC\u05D4.|\u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05DC\u05E7\u05D9 \u05D4\u05DB\u05D5\u05E4\u05DC \u05D4\u05D9\u05D3\u05D5\u05E2 \u05E0\u05D5\u05EA\u05E0\u05EA \u05D0\u05EA \u05D4\u05DB\u05D5\u05E4\u05DC \u05D4\u05D7\u05E1\u05E8. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DB\u05DC \u05D0\u05E4\u05E9\u05E8\u05D5\u05EA: \u05DC\u05DB\u05E4\u05D5\u05DC \u05D5\u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05DD \u05D9\u05D5\u05E6\u05D0 \u05E0\u05DB\u05D5\u05DF.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05E1\u05D9\u05DE\u05DF: \u05D0\u05DD \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA \u05D5\u05D4\u05DB\u05D5\u05E4\u05DC \u05D4\u05D9\u05D3\u05D5\u05E2 \u05D7\u05D9\u05D5\u05D1\u05D9, \u05D4\u05D7\u05E1\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9."],
[["\u05D6\u05D5\u05D2 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05E4\u05DC\u05EA\u05D5"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D6\u05D5\u05D2 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D4\u05DD \u05E0\u05EA\u05D5\u05E0\u05D4.|\u05E7\u05D5\u05D3\u05DD \u05DE\u05E1\u05EA\u05DB\u05DC\u05D9\u05DD \u05E2\u05DC \u05D4\u05E1\u05D9\u05DE\u05DF: \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA \u05D3\u05D5\u05E8\u05E9\u05EA \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD, \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D3\u05D5\u05E8\u05E9\u05EA \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05D7\u05E4\u05E9\u05D9\u05DD \u05D6\u05D5\u05D2 \u05E9\u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD \u05E9\u05DC\u05D5 \u05E0\u05DB\u05D5\u05E0\u05D9\u05DD.|\u05D1\u05D3\u05E7\u05D5 \u05DB\u05DC \u05D6\u05D5\u05D2 \u05D1\u05DB\u05E4\u05DC \u05DE\u05DE\u05E9."],
[["\u05D7\u05D5\u05D1","\u05D1\u05E0\u05E7"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05D7\u05D5\u05D1 \u05D1\u05D1\u05E0\u05E7.|\u05D7\u05D5\u05D1 \u05E0\u05DB\u05EA\u05D1 \u05DB\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9. \u05D2\u05D3\u05D5\u05DC \u05E4\u05D9 \u05DB\u05DE\u05D4 \u05D6\u05D4 \u05DB\u05E4\u05DC, \u05E7\u05D8\u05DF \u05E4\u05D9 \u05DB\u05DE\u05D4 \u05D6\u05D4 \u05D7\u05D9\u05DC\u05D5\u05E7.|\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D1\u05D7\u05E9\u05D1\u05D5\u05DF \u05E0\u05E9\u05D0\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D9\u05E9 \u05D7\u05D5\u05D1."],
[["\u05D2\u05DC\u05D2\u05DC","\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA","\u05E7\u05DC\u05D9\u05E2\u05D4"], "\u05D1\u05E2\u05D9\u05D4 \u05E2\u05DD \u05E0\u05D9\u05E7\u05D5\u05D3 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05E2\u05DC \u05DB\u05DC \u05E4\u05E2\u05DD.|\u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05D4\u05DB\u05D5\u05DC\u05DC \u05D4\u05D5\u05D0 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05E4\u05E2\u05DE\u05D9\u05DD \u05DB\u05E4\u05D5\u05DC \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05DC\u05E4\u05E2\u05DD. \u05D0\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD, \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05DB\u05D3\u05D9 \u05DC\u05DE\u05E6\u05D5\u05D0 \u05DB\u05DE\u05D4 \u05E4\u05E2\u05DE\u05D9\u05DD.|\u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD, \u05D5\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E4\u05E2\u05DE\u05D9\u05DD \u05EA\u05DE\u05D9\u05D3 \u05D7\u05D9\u05D5\u05D1\u05D9."],
[["\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05E1\u05D9\u05DE\u05DF \u05DE\u05DB\u05E4\u05DC\u05D4 \u05DC\u05E4\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD.|\u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05E8\u05E7 \u05D0\u05EA \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD: \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9 \u05E0\u05D5\u05EA\u05DF \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA, \u05DE\u05E1\u05E4\u05E8 \u05D0\u05D9\u05BE\u05D6\u05D5\u05D2\u05D9 \u05E0\u05D5\u05EA\u05DF \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA. \u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF.|\u05D0\u05DD \u05D0\u05D7\u05D3 \u05D4\u05DB\u05D5\u05E4\u05DC\u05D9\u05DD \u05D4\u05D5\u05D0 0, \u05DB\u05DC \u05D4\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D4\u05D9\u05D0 0."],
[["\u05D4\u05D8\u05E2\u05E0\u05D4"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05E7\u05D1\u05D5\u05E2 \u05D0\u05DD \u05D8\u05E2\u05E0\u05D4 \u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3, \u05D1\u05DE\u05E7\u05E8\u05D9\u05DD \u05DE\u05E1\u05D5\u05D9\u05DE\u05D9\u05DD \u05D0\u05D5 \u05D0\u05E3 \u05E4\u05E2\u05DD.|\u05E0\u05E1\u05D5 \u05D3\u05D5\u05D2\u05DE\u05D0\u05D5\u05EA \u05DE\u05E1\u05E4\u05E8\u05D9\u05D5\u05EA. \u05D3\u05D5\u05D2\u05DE\u05D4 \u05D0\u05D7\u05EA \u05E0\u05D2\u05D3\u05D9\u05EA \u05DE\u05D5\u05DB\u05D9\u05D7\u05D4 \u05E9\u05D4\u05D8\u05E2\u05E0\u05D4 \u05DC\u05D0 \u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3. \u05DB\u05D3\u05D9 \u05DC\u05D4\u05D7\u05DC\u05D9\u05D8 \u05E0\u05DB\u05D5\u05E0\u05D4 \u05EA\u05DE\u05D9\u05D3, \u05E6\u05E8\u05D9\u05DA \u05E0\u05D9\u05DE\u05D5\u05E7 \u05DE\u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD.|\u05D6\u05DB\u05E8\u05D5: \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05E0\u05D5\u05EA\u05DF \u05DE\u05DB\u05E4\u05DC\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA."],
[["\u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05E1\u05D9\u05DE\u05DF \u05EA\u05D5\u05E6\u05D0\u05D4 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.|\u05E7\u05E8\u05D0\u05D5 \u05DE\u05D4\u05E6\u05D9\u05D5\u05E8 \u05DE\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05DE\u05D9 \u05D7\u05D9\u05D5\u05D1\u05D9: \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05BE0 \u05E9\u05DC\u05D9\u05DC\u05D9, \u05DE\u05D9\u05DE\u05D9\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD.|\u05DE\u05E1\u05E4\u05E8 \u05D6\u05D5\u05D2\u05D9 \u05E9\u05DC \u05D2\u05D5\u05E8\u05DE\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9, \u05D0\u05D9\u05BE\u05D6\u05D5\u05D2\u05D9 \u05E0\u05D5\u05EA\u05DF \u05E9\u05DC\u05D9\u05DC\u05D9."],
[["\u05E1\u05D9\u05DE\u05DF"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05E8\u05E7 \u05D0\u05EA \u05E1\u05D9\u05DE\u05DF \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4, \u05DC\u05D0 \u05D0\u05EA \u05D4\u05E2\u05E8\u05DA.|\u05D0\u05D9\u05DF \u05E6\u05D5\u05E8\u05DA \u05DC\u05D7\u05E9\u05D1: \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05DC\u05E4\u05D9 \u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD. \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9.|\u05D1\u05DB\u05E4\u05DC \u05D5\u05D1\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D4\u05DB\u05DC\u05DC\u05D9\u05DD \u05D6\u05D4\u05D9\u05DD."],
[["\u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05EA\u05D5\u05E6\u05D0\u05D5\u05EA \u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1 \u05D1\u05DE\u05D3\u05D5\u05D9\u05E7.|\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05E1\u05D9\u05DE\u05DF \u05DC\u05DB\u05DC \u05D0\u05E4\u05E9\u05E8\u05D5\u05EA: \u05EA\u05D5\u05E6\u05D0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05DB\u05DC \u05EA\u05D5\u05E6\u05D0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05E9\u05D5\u05D5\u05D9\u05DD \u05D2\u05D3\u05DC\u05D9\u05DD \u05D1\u05E7\u05D9\u05E8\u05D5\u05D1.|\u05DE\u05DB\u05E4\u05DC\u05D4 \u05D0\u05D5 \u05DE\u05E0\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA."],
[["\u05E7\u05E8\u05D5\u05D1 \u05D1\u05D9\u05D5\u05EA\u05E8"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D4\u05E2\u05E8\u05DB\u05D4 \u05D1\u05DC\u05D9 \u05D7\u05D9\u05E9\u05D5\u05D1 \u05DE\u05D3\u05D5\u05D9\u05E7.|\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05DC\u05E4\u05D9 \u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05DE\u05E2\u05D2\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D5\u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05E7\u05D9\u05E8\u05D5\u05D1.|\u05D0\u05DC \u05EA\u05E9\u05DB\u05D7\u05D5 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF: \u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA."],
[["\u00D7 0","\u00D7 (+1)","\u00D7 (\u22121)"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05DB\u05E4\u05DC \u05D1\u05BE0, \u05D1\u05BE(+1) \u05D0\u05D5 \u05D1\u05BE(\u22121).|\u05DB\u05E4\u05DC \u05D1\u05BE0 \u05E0\u05D5\u05EA\u05DF 0. \u05DB\u05E4\u05DC \u05D1\u05BE(+1) \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8. \u05DB\u05E4\u05DC \u05D1\u05BE(\u22121) \u05DE\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF.|\u05E9\u05DC\u05D5\u05E9\u05D4 \u05DB\u05DC\u05DC\u05D9\u05DD \u05E7\u05D8\u05E0\u05D9\u05DD \u05E9\u05D7\u05D5\u05E1\u05DB\u05D9\u05DD \u05D7\u05D9\u05E9\u05D5\u05D1."]
];
var GUIDES20 = [
[["\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05D7\u05E1\u05E8"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DE\u05E1\u05E4\u05E8 \u05D7\u05E1\u05E8 \u05D1\u05D7\u05D9\u05DC\u05D5\u05E7.|\u05DE\u05D7\u05D5\u05DC\u05E7 \u05D7\u05DC\u05E7\u05D9 \u05DE\u05E0\u05D4 \u05E0\u05D5\u05EA\u05DF \u05D0\u05EA \u05D4\u05DE\u05D7\u05DC\u05E7, \u05D5\u05DE\u05E0\u05D4 \u05DB\u05E4\u05D5\u05DC \u05DE\u05D7\u05DC\u05E7 \u05E0\u05D5\u05EA\u05E0\u05EA \u05D0\u05EA \u05D4\u05DE\u05D7\u05D5\u05DC\u05E7. \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05DC\u05D1\u05D3\u05D5\u05E7 \u05DB\u05DC \u05D0\u05E4\u05E9\u05E8\u05D5\u05EA.|\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E2\u05D5\u05D1\u05D3\u05D9\u05DD \u05DB\u05DE\u05D5 \u05D1\u05DB\u05E4\u05DC."],
[["\u05DE\u05DB\u05E4\u05DC\u05D4 \u05E9\u05D5\u05D5\u05D4"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DB\u05EA\u05D5\u05D1 \u05D7\u05D9\u05DC\u05D5\u05E7 \u05DB\u05DB\u05E4\u05DC.|\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05DE\u05E1\u05E4\u05E8 \u05E9\u05D5\u05D5\u05D4 \u05DC\u05DB\u05E4\u05DC \u05D1\u05D4\u05D5\u05E4\u05DB\u05D9 \u05E9\u05DC\u05D5: 1 \u05D7\u05DC\u05E7\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8, \u05E2\u05DD \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF. \u05DC\u05DE\u05E9\u05DC \u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE(\u22124) \u05D4\u05D5\u05D0 \u05DB\u05E4\u05DC \u05D1\u05BE(\u22121/4).|\u05D4\u05D4\u05D5\u05E4\u05DB\u05D9 \u05E9\u05D5\u05DE\u05E8 \u05E2\u05DC \u05D4\u05E1\u05D9\u05DE\u05DF."],
[["\u00F7 0","0 \u00F7","\u05D0\u05DD \u05D6\u05D4 \u05D0\u05E4\u05E9\u05E8\u05D9"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05D7\u05D9\u05DC\u05D5\u05E7 \u05E2\u05DD 0 \u05D0\u05D5 \u05E2\u05DD 1.|\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE0 \u05DC\u05D0 \u05DE\u05D5\u05D2\u05D3\u05E8, \u05EA\u05DE\u05D9\u05D3 \u05D0\u05D9 \u05D0\u05E4\u05E9\u05E8. \u05D0\u05E4\u05E1 \u05D7\u05DC\u05E7\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05D5\u05E0\u05D4 \u05DE\u05BE0 \u05D4\u05D5\u05D0 0. \u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE1 \u05DC\u05D0 \u05DE\u05E9\u05E0\u05D4 \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8, \u05D5\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D1\u05BE(\u22121) \u05DE\u05D7\u05DC\u05D9\u05E3 \u05E1\u05D9\u05DE\u05DF.|\u05DC\u05D0 \u05DC\u05D4\u05EA\u05D1\u05DC\u05D1\u05DC: 0 \u05D7\u05DC\u05E7\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05D6\u05D4 0, \u05D0\u05D1\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D7\u05DC\u05E7\u05D9 0 \u05D1\u05DC\u05EA\u05D9 \u05D0\u05E4\u05E9\u05E8\u05D9."],
[["\u05D2\u05DC\u05D2\u05DC","\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA","\u05E7\u05DC\u05D9\u05E2\u05D4"], "\u05D1\u05E2\u05D9\u05D4 \u05E2\u05DD \u05E0\u05D9\u05E7\u05D5\u05D3 \u05E9\u05DC\u05D9\u05DC\u05D9.|\u05DB\u05DE\u05D4 \u05E4\u05E2\u05DE\u05D9\u05DD \u05DE\u05E9\u05D4\u05D5 \u05E7\u05E8\u05D4: \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05D4\u05DB\u05D5\u05DC\u05DC \u05D7\u05DC\u05E7\u05D9 \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05DC\u05E4\u05E2\u05DD. \u05DE\u05E0\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA.|\u05D1\u05D3\u05E7\u05D5 \u05D1\u05DB\u05E4\u05DC: \u05DE\u05E1\u05E4\u05E8 \u05D4\u05E4\u05E2\u05DE\u05D9\u05DD \u05DB\u05E4\u05D5\u05DC \u05D4\u05E0\u05D9\u05E7\u05D5\u05D3 \u05DC\u05E4\u05E2\u05DD \u05E6\u05E8\u05D9\u05DA \u05DC\u05EA\u05EA \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD."],
[["\u05D7\u05D5\u05D1","\u05D1\u05E0\u05E7"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05D5\u05E1\u05E7\u05EA \u05D1\u05D7\u05D5\u05D1 \u05D1\u05D1\u05E0\u05E7.|\u05D7\u05D5\u05D1 \u05E0\u05DB\u05EA\u05D1 \u05DB\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9. \u05E7\u05D8\u05DF \u05E4\u05D9 \u05DB\u05DE\u05D4 \u05D6\u05D4 \u05D7\u05D9\u05DC\u05D5\u05E7, \u05D2\u05D3\u05D5\u05DC \u05E4\u05D9 \u05DB\u05DE\u05D4 \u05D6\u05D4 \u05DB\u05E4\u05DC.|\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D7\u05DC\u05E7\u05D9 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05E0\u05E9\u05D0\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9."],
[["\u05D6\u05D5\u05D2 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05E0\u05EA\u05D5"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D6\u05D5\u05D2 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05D4\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D4\u05DD \u05E0\u05EA\u05D5\u05E0\u05D4.|\u05E7\u05D5\u05D3\u05DD \u05DE\u05E1\u05EA\u05DB\u05DC\u05D9\u05DD \u05E2\u05DC \u05D4\u05E1\u05D9\u05DE\u05DF: \u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA \u05D3\u05D5\u05E8\u05E9\u05EA \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD. \u05D0\u05D7\u05E8 \u05DB\u05DA \u05D1\u05D5\u05D3\u05E7\u05D9\u05DD \u05E9\u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D4\u05DE\u05D5\u05D7\u05DC\u05D8\u05D9\u05DD \u05DE\u05EA\u05D7\u05DC\u05E7\u05D9\u05DD \u05E0\u05DB\u05D5\u05DF.|\u05D1\u05D3\u05E7\u05D5 \u05DB\u05DC \u05D6\u05D5\u05D2 \u05D1\u05D7\u05D9\u05DC\u05D5\u05E7 \u05DE\u05DE\u05E9."],
[["\u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05E1\u05D9\u05DE\u05DF \u05DE\u05E0\u05D4 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD.|\u05E7\u05E8\u05D0\u05D5 \u05DE\u05D4\u05E6\u05D9\u05D5\u05E8 \u05DE\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05DE\u05D9 \u05D7\u05D9\u05D5\u05D1\u05D9. \u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05DF \u05D1\u05D7\u05D9\u05DC\u05D5\u05E7 \u05D6\u05D4\u05D9\u05DD \u05DC\u05DB\u05E4\u05DC: \u05D0\u05D5\u05EA\u05D5 \u05E1\u05D9\u05DE\u05DF \u05E0\u05D5\u05EA\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA, \u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05E9\u05D5\u05E0\u05D9\u05DD \u05E0\u05D5\u05EA\u05E0\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.|\u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05BE0 \u05E9\u05DC\u05D9\u05DC\u05D9, \u05DE\u05D9\u05DE\u05D9\u05DF \u05D7\u05D9\u05D5\u05D1\u05D9."],
[["\u05D4\u05E1\u05D9\u05DE\u05DF \u05D4\u05DE\u05EA\u05D0\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05E9\u05E0\u05D9 \u05EA\u05E8\u05D2\u05D9\u05DC\u05D9 \u05D7\u05D9\u05DC\u05D5\u05E7.|\u05DE\u05D7\u05E9\u05D1\u05D9\u05DD \u05DB\u05DC \u05E6\u05D3 \u05D1\u05E0\u05E4\u05E8\u05D3 \u05DC\u05E4\u05D9 \u05DB\u05DC\u05DC\u05D9 \u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD, \u05D5\u05D0\u05D6 \u05DE\u05E9\u05D5\u05D5\u05D9\u05DD. \u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05EA\u05DE\u05D9\u05D3 \u05DE\u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.|\u05D0\u05DD \u05E9\u05E0\u05D9 \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD \u05D1\u05E2\u05E8\u05DA \u05DE\u05D5\u05D7\u05DC\u05D8 \u05D5\u05D1\u05E1\u05D9\u05DE\u05DF, \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4 \u05D4\u05D9\u05D0 \u05E9\u05D5\u05D5\u05D4."],
[["\u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05D9\u05D5\u05EA\u05E8"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D4\u05E9\u05D5\u05D5\u05EA \u05DE\u05E0\u05D5\u05EA \u05D1\u05DC\u05D9 \u05DC\u05D7\u05E9\u05D1 \u05D1\u05DE\u05D3\u05D5\u05D9\u05E7.|\u05E7\u05D5\u05D3\u05DD \u05E7\u05D5\u05D1\u05E2\u05D9\u05DD \u05E1\u05D9\u05DE\u05DF \u05DC\u05DB\u05DC \u05DE\u05E0\u05D4: \u05DE\u05E0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA \u05D2\u05D3\u05D5\u05DC\u05D4 \u05DE\u05DB\u05DC \u05DE\u05E0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.|\u05DE\u05E0\u05D4 \u05E9\u05DC \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05D4\u05D9\u05D0 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA."],
[["\u05D9\u05DD \u05D4\u05DE\u05DC\u05D7","\u05DE\u05E4\u05DC\u05E1"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E2\u05DC \u05DE\u05E4\u05DC\u05E1 \u05E9\u05D9\u05D5\u05E8\u05D3 \u05D1\u05E7\u05E6\u05D1 \u05E7\u05D1\u05D5\u05E2.|\u05D4\u05DE\u05E4\u05DC\u05E1 \u05DE\u05EA\u05D7\u05EA \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D9\u05DD \u05D4\u05D5\u05D0 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9. \u05D4\u05D5\u05E4\u05DB\u05D9\u05DD \u05E1\u05F4\u05DE \u05DC\u05DE\u05D8\u05E8\u05D9\u05DD, \u05DE\u05DB\u05E4\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E9\u05E0\u05D9\u05DD \u05D5\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05DE\u05D4\u05DE\u05E4\u05DC\u05E1 \u05D4\u05D4\u05EA\u05D7\u05DC\u05EA\u05D9.|100 \u05E1\u05F4\u05DE \u05D6\u05D4 \u05DE\u05D8\u05E8 \u05D0\u05D7\u05D3, \u05DC\u05DB\u05DF 75 \u05E1\u05F4\u05DE \u05D6\u05D4 0.75 \u05DE\u05F3."]
];

var GUIDES16 = [
[["\u05D4\u05E9\u05EA\u05E7\u05E4\u05D5\u05EA"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D0\u05EA \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05D4\u05DE\u05E9\u05EA\u05E7\u05E4\u05EA.|\u05D1\u05E9\u05D9\u05E7\u05D5\u05E3 \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEy \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEx \u05DE\u05D7\u05DC\u05D9\u05E3 \u05E1\u05D9\u05DE\u05DF \u05D5\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4. \u05D1\u05E9\u05D9\u05E7\u05D5\u05E3 \u05E1\u05D1\u05D9\u05D1 \u05E6\u05D9\u05E8 \u05D4\u05BEx \u05D4\u05D4\u05E4\u05DA: \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05DE\u05D7\u05DC\u05D9\u05E3 \u05E1\u05D9\u05DE\u05DF \u05D5\u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEx \u05DC\u05D0 \u05DE\u05E9\u05EA\u05E0\u05D4.|\u05D4\u05DE\u05E8\u05D7\u05E7 \u05E9\u05DC \u05D4\u05E0\u05E7\u05D5\u05D3\u05D4 \u05DE\u05D4\u05E6\u05D9\u05E8 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DE\u05E8\u05D7\u05E7, \u05E8\u05E7 \u05D4\u05E6\u05D3 \u05DE\u05EA\u05D4\u05E4\u05DA."],
[["\u05D4\u05DE\u05E8\u05D7\u05E7"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DE\u05E8\u05D7\u05E7 \u05D1\u05D9\u05DF \u05E9\u05EA\u05D9 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.|\u05DB\u05E9\u05E9\u05EA\u05D9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05E2\u05DC \u05D0\u05D5\u05EA\u05D5 \u05E7\u05D5 \u05D0\u05D5\u05E4\u05E7\u05D9, \u05DE\u05E1\u05EA\u05DB\u05DC\u05D9\u05DD \u05E8\u05E7 \u05E2\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05BEx \u05D5\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD: \u05D4\u05D2\u05D3\u05D5\u05DC \u05E4\u05D7\u05D5\u05EA \u05D4\u05E7\u05D8\u05DF. \u05E2\u05DC \u05E7\u05D5 \u05D0\u05E0\u05DB\u05D9 \u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05E9\u05D9\u05E2\u05D5\u05E8\u05D9 \u05D4\u05BEy.|\u05DE\u05E8\u05D7\u05E7 \u05D4\u05D5\u05D0 \u05EA\u05DE\u05D9\u05D3 \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9."],
[["\u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D4\u05E9\u05DC\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05E8\u05D1\u05D9\u05E2\u05D9 \u05E9\u05DC \u05DE\u05DC\u05D1\u05DF.|\u05D1\u05DE\u05DC\u05D1\u05DF \u05E9\u05E6\u05DC\u05E2\u05D5\u05EA\u05D9\u05D5 \u05DE\u05E7\u05D1\u05D9\u05DC\u05D5\u05EA \u05DC\u05E6\u05D9\u05E8\u05D9\u05DD, \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05D4\u05D7\u05E1\u05E8 \u05DC\u05D5\u05E7\u05D7 \u05D0\u05EA \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEx \u05E9\u05DC \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D0\u05D9\u05EA\u05D5 \u05D1\u05D0\u05D5\u05EA\u05D5 \u05D8\u05D5\u05E8 \u05D5\u05D0\u05EA \u05E9\u05D9\u05E2\u05D5\u05E8 \u05D4\u05BEy \u05E9\u05DC \u05D4\u05E7\u05D5\u05D3\u05E7\u05D5\u05D3 \u05E9\u05E0\u05DE\u05E6\u05D0 \u05D0\u05D9\u05EA\u05D5 \u05D1\u05D0\u05D5\u05EA\u05D4 \u05E9\u05D5\u05E8\u05D4.|\u05D0\u05DD \u05E7\u05E9\u05D4 \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D6\u05D4 \u05D1\u05E8\u05D0\u05E9, \u05E1\u05DE\u05E0\u05D5 \u05D0\u05EA \u05E9\u05DC\u05D5\u05E9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D1\u05DE\u05D7\u05D1\u05E8\u05EA \u05D4\u05D8\u05D9\u05D5\u05D8\u05D4."],
[["\u05E8\u05D1\u05D9\u05E2"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05D5\u05D0\u05DC\u05EA \u05D1\u05D0\u05D9\u05D6\u05D4 \u05E8\u05D1\u05D9\u05E2 \u05E0\u05DE\u05E6\u05D0\u05EA \u05E0\u05E7\u05D5\u05D3\u05D4.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC \u05DB\u05DC \u05E9\u05D9\u05E2\u05D5\u05E8: x \u05D7\u05D9\u05D5\u05D1\u05D9 \u05DE\u05D9\u05DE\u05D9\u05DF, x \u05E9\u05DC\u05D9\u05DC\u05D9 \u05DE\u05E9\u05DE\u05D0\u05DC, y \u05D7\u05D9\u05D5\u05D1\u05D9 \u05DC\u05DE\u05E2\u05DC\u05D4, y \u05E9\u05DC\u05D9\u05DC\u05D9 \u05DC\u05DE\u05D8\u05D4. \u05D4\u05E8\u05D1\u05D9\u05E2 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05D4\u05D5\u05D0 \u05DE\u05D9\u05DE\u05D9\u05DF \u05DC\u05DE\u05E2\u05DC\u05D4, \u05D5\u05DE\u05E9\u05DD \u05E1\u05D5\u05E4\u05E8\u05D9\u05DD \u05E0\u05D2\u05D3 \u05DB\u05D9\u05D5\u05D5\u05DF \u05D4\u05E9\u05E2\u05D5\u05DF.|\u05E0\u05E7\u05D5\u05D3\u05D4 \u05E9\u05E0\u05DE\u05E6\u05D0\u05EA \u05E2\u05DC \u05E6\u05D9\u05E8 \u05DC\u05D0 \u05E0\u05DE\u05E6\u05D0\u05EA \u05D1\u05D0\u05E3 \u05E8\u05D1\u05D9\u05E2."]
];
var GUIDES17 = [
"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05EA\u05E8\u05D2\u05D9\u05DC \u05D7\u05D9\u05E1\u05D5\u05E8 \u05E8\u05D2\u05D9\u05DC \u05E9\u05DC \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D7\u05D9\u05D5\u05D1\u05D9\u05D9\u05DD.|\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E7\u05D8\u05DF \u05DE\u05D4\u05D2\u05D3\u05D5\u05DC, \u05D5\u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05D7\u05D9\u05D5\u05D1\u05D9\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E1\u05E4\u05D5\u05E8 \u05D0\u05D7\u05D5\u05E8\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF.|\u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05E7\u05D8\u05E0\u05D4 \u05DE\u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF.",
"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E1\u05E8 \u05DE\u05E1\u05E4\u05E8 \u05D2\u05D3\u05D5\u05DC \u05DE\u05DE\u05E1\u05E4\u05E8 \u05E7\u05D8\u05DF, \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD.|\u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05EA\u05D4\u05D9\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA: \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05D5\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05E2\u05DD \u05E1\u05D9\u05DE\u05DF \u05DE\u05D9\u05E0\u05D5\u05E1. \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF, \u05D6\u05D6\u05D9\u05DD \u05E9\u05DE\u05D0\u05DC\u05D4 \u05D5\u05E2\u05D5\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05D0\u05E4\u05E1.|\u05DC\u05DE\u05E9\u05DC 2 \u2212 3 = \u22121, \u05DB\u05D9 \u05D4\u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05E0\u05D9\u05D4\u05DD \u05D4\u05D5\u05D0 1 \u05D5\u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA.",
"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E1\u05E8 \u05DE\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9.|\u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD \u05D1\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D5\u05D6\u05D6\u05D9\u05DD \u05E2\u05D5\u05D3 \u05E9\u05DE\u05D0\u05DC\u05D4 \u05E2\u05DC \u05E6\u05D9\u05E8 \u05D4\u05DE\u05E1\u05E4\u05E8\u05D9\u05DD, \u05DC\u05DB\u05DF \u05D4\u05EA\u05D5\u05E6\u05D0\u05D4 \u05E9\u05DC\u05D9\u05DC\u05D9\u05EA \u05D5\u05E8\u05D7\u05D5\u05E7\u05D4 \u05D9\u05D5\u05EA\u05E8 \u05DE\u05D0\u05E4\u05E1. \u05D6\u05D4 \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DB\u05DE\u05D5 \u05DC\u05D7\u05D1\u05E8 \u05E9\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD.|\u05D1\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05E0\u05D9 \u05E9\u05DC\u05D9\u05DC\u05D9\u05D9\u05DD \u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05D4\u05E2\u05E8\u05DB\u05D9\u05DD \u05D5\u05D4\u05E1\u05D9\u05DE\u05DF \u05E0\u05E9\u05D0\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9.",
"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E1\u05E8 \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05E9\u05DB\u05EA\u05D5\u05D1 \u05D1\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD.|\u05D7\u05D9\u05E1\u05D5\u05E8 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05E9\u05DC\u05D9\u05DC\u05D9 \u05D4\u05D5\u05E4\u05DA \u05DC\u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05D4\u05E0\u05D2\u05D3\u05D9 \u05E9\u05DC\u05D5: \u2212 (\u22125) \u05D4\u05D5\u05D0 \u05DB\u05DE\u05D5 + 5. \u05D0\u05D7\u05E8\u05D9 \u05D4\u05D4\u05E4\u05D9\u05DB\u05D4 \u05E4\u05D5\u05E2\u05DC\u05D9\u05DD \u05DC\u05E4\u05D9 \u05DB\u05DC\u05DC\u05D9 \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8.|\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1 \u05DC\u05D4\u05D7\u05DC\u05D9\u05E3 \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E8\u05E7 \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05DE\u05D7\u05E1\u05E8\u05D9\u05DD, \u05DC\u05D0 \u05E9\u05DC \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF."
];
var GUIDES18 = [
[["\u05DE\u05D4 \u05E2\u05E8\u05DB\u05D5"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05D7\u05E9\u05D1 \u05D1\u05D9\u05D8\u05D5\u05D9 \u05E9\u05DB\u05D1\u05E8 \u05DB\u05EA\u05D5\u05D1 \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD.|\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD \u05DE\u05E9\u05DE\u05D0\u05DC \u05DC\u05D9\u05DE\u05D9\u05DF: \u05DB\u05DC \u05E1\u05D9\u05DE\u05DF \u05E4\u05E2\u05D5\u05DC\u05D4 \u05E9\u05D9\u05D9\u05DA \u05DC\u05DE\u05E1\u05E4\u05E8 \u05E9\u05D1\u05D0 \u05D0\u05D7\u05E8\u05D9\u05D5. \u05D0\u05DD \u05D6\u05D4 \u05E2\u05D5\u05D6\u05E8, \u05DB\u05EA\u05D1\u05D5 \u05DC\u05E2\u05E6\u05DE\u05DB\u05DD \u05D0\u05EA \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9 \u05DE\u05D7\u05D3\u05E9 \u05E2\u05DD \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD \u05E1\u05D1\u05D9\u05D1 \u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D5\u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC\u05D5.|\u05DE\u05D9\u05E0\u05D5\u05E1 \u05DC\u05E4\u05E0\u05D9 \u05DE\u05E1\u05E4\u05E8 \u05D4\u05D5\u05E4\u05DA \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E9\u05DC\u05D9\u05DC\u05D9, \u05D5\u05E4\u05DC\u05D5\u05E1 \u05DE\u05E9\u05D0\u05D9\u05E8 \u05D0\u05D5\u05EA\u05D5 \u05DB\u05DE\u05D5 \u05E9\u05D4\u05D5\u05D0."],
[["\u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DB\u05EA\u05D5\u05D1 \u05D0\u05EA \u05D4\u05D1\u05D9\u05D8\u05D5\u05D9 \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD.|\u05DE\u05D5\u05E8\u05D9\u05D3\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD \u05D5\u05DE\u05D0\u05D7\u05D3\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC\u05E4\u05E0\u05D9\u05D4\u05DD \u05E2\u05DD \u05D4\u05E1\u05D9\u05DE\u05DF \u05E9\u05DC \u05D4\u05DE\u05E1\u05E4\u05E8 \u05E9\u05D1\u05EA\u05D5\u05DB\u05DD: \u2212 (+3) \u05D4\u05D5\u05E4\u05DA \u05DC\u05BE\u22123, \u05D5\u05BE\u2212 (\u22123) \u05D4\u05D5\u05E4\u05DA \u05DC\u05BE+3. \u05D4\u05DE\u05E1\u05E4\u05E8 \u05D4\u05E8\u05D0\u05E9\u05D5\u05DF \u05E0\u05DB\u05EA\u05D1 \u05DB\u05DE\u05D5 \u05E9\u05D4\u05D5\u05D0, \u05D1\u05DC\u05D9 \u05E1\u05D5\u05D2\u05E8\u05D9\u05D9\u05DD.|\u05DB\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D5\u05E1\u05D9\u05DE\u05DF \u05D4\u05E4\u05E2\u05D5\u05DC\u05D4 \u05E9\u05DC\u05E4\u05E0\u05D9\u05D5 \u05E0\u05E7\u05E8\u05D0\u05D9\u05DD \u05D9\u05D7\u05D3, \u05DB\u05DE\u05D5 \u05D7\u05D9\u05D1\u05D5\u05E8 \u05E9\u05DC \u05DE\u05E1\u05E4\u05E8 \u05D7\u05D9\u05D5\u05D1\u05D9 \u05D0\u05D5 \u05E9\u05DC\u05D9\u05DC\u05D9."]
];

var GUIDES23 = [
[["\u05DE\u05E1\u05E4\u05E8\u05D9\u05D9\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DE\u05E6\u05D5\u05D0 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D2\u05D5\u05E3 \u05D0\u05DE\u05D9\u05EA\u05D9 \u05E9\u05D1\u05D5 \u05E9\u05E0\u05D9 \u05D9\u05E9\u05E8\u05D9\u05DD \u05E0\u05D7\u05EA\u05DB\u05D9\u05DD.|\u05D1\u05DE\u05E1\u05E4\u05E8\u05D9\u05D9\u05DD \u05D4\u05D9\u05D3\u05D9\u05D5\u05EA \u05D5\u05D4\u05DC\u05D4\u05D1\u05D9\u05DD \u05DE\u05DE\u05E9\u05D9\u05DB\u05D5\u05EA \u05D6\u05D5 \u05D0\u05EA \u05D6\u05D5 \u05E2\u05DC \u05D0\u05D5\u05EA\u05DD \u05D9\u05E9\u05E8\u05D9\u05DD, \u05DB\u05DA \u05E9\u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05DE\u05D5\u05DC \u05D6\u05D5 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05D5\u05E9\u05D5\u05D5\u05EA.|\u05D7\u05E4\u05E9\u05D5 \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05E9\u05DE\u05DE\u05D5\u05DC \u05DC\u05E0\u05EA\u05D5\u05E0\u05D4, \u05DC\u05D0 \u05D0\u05EA \u05D6\u05D5 \u05E9\u05DC\u05D9\u05D3\u05D4."],
[["\u05D4\u05E0\u05D9\u05DE\u05D5\u05E7","\u05DE\u05D3\u05D5\u05E2"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05E0\u05D9\u05DE\u05D5\u05E7: \u05DC\u05DE\u05D4 \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05E4\u05D4 \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05D1\u05D9\u05D7\u05E1 \u05DC\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D7\u05D9\u05EA\u05D5\u05DA: \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05D6\u05D5 \u05DE\u05D5\u05DC \u05D6\u05D5 \u05D4\u05DF \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05D5\u05E9\u05D5\u05D5\u05EA, \u05D5\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E9\u05E0\u05DE\u05E6\u05D0\u05D5\u05EA \u05D6\u05D5 \u05DC\u05D9\u05D3 \u05D6\u05D5 \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05D5\u05E1\u05DB\u05D5\u05DE\u05DF 180 \u05DE\u05E2\u05DC\u05D5\u05EA.|\u05D4\u05E0\u05D9\u05DE\u05D5\u05E7 \u05E6\u05E8\u05D9\u05DA \u05DC\u05D4\u05EA\u05D0\u05D9\u05DD \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DC\u05DE\u05D9\u05E7\u05D5\u05DD \u05E9\u05DC \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA."],
[["\u05DE\u05D7\u05E6\u05D4","\u05D7\u05D5\u05E6\u05D4"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05D6\u05D5\u05D5\u05D9\u05EA \u05D0\u05D7\u05E8\u05D9 \u05D7\u05E6\u05D9\u05D9\u05D4 \u05E2\u05DC \u05D9\u05D3\u05D9 \u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA.|\u05E7\u05D5\u05D3\u05DD \u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E9\u05DC\u05DE\u05D4 \u05D1\u05E2\u05D6\u05E8\u05EA \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05D0\u05D5 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA, \u05D5\u05D0\u05D6 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D1\u05BE2, \u05DB\u05D9 \u05D7\u05D5\u05E6\u05D4 \u05D6\u05D5\u05D5\u05D9\u05EA \u05DE\u05D7\u05DC\u05E7 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E9\u05E0\u05D9 \u05D7\u05DC\u05E7\u05D9\u05DD \u05E9\u05D5\u05D5\u05D9\u05DD.|\u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05D6\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05D7\u05D5\u05DC\u05E7\u05EA \u05DC\u05E9\u05E0\u05D9\u05D9\u05DD."],
[["\u05E4\u05D9","\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DE\u05D1\u05E7\u05E9\u05EA \u05DC\u05DE\u05E6\u05D5\u05D0 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DE\u05EA\u05D5\u05DA \u05D9\u05D7\u05E1 \u05D0\u05D5 \u05D4\u05E4\u05E8\u05E9 \u05D1\u05D9\u05E0\u05D9\u05D4\u05DF.|\u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D0\u05EA \u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E7\u05D8\u05E0\u05D4 \u05D1\u05BEx \u05D5\u05DB\u05D5\u05EA\u05D1\u05D9\u05DD \u05D0\u05EA \u05D4\u05D2\u05D3\u05D5\u05DC\u05D4 \u05D1\u05E2\u05D6\u05E8\u05EA \u05D4\u05D9\u05D7\u05E1. \u05D0\u05DD \u05D4\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA, \u05D4\u05E1\u05DB\u05D5\u05DD 180, \u05D5\u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05DE\u05E9\u05D5\u05D5\u05D0\u05D4. \u05D0\u05DD \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA, \u05D4\u05DF \u05E9\u05D5\u05D5\u05EA.|\u05D0\u05D7\u05E8\u05D9 \u05E9\u05DE\u05D5\u05E6\u05D0\u05D9\u05DD \u05D0\u05EA x, \u05D1\u05D3\u05E7\u05D5 \u05D0\u05D9\u05D6\u05D5 \u05D6\u05D5\u05D5\u05D9\u05EA \u05D1\u05D3\u05D9\u05D5\u05E7 \u05D1\u05D9\u05E7\u05E9\u05D5."],
[["\u05E1\u05DB\u05D5\u05DD"], "\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA \u05E1\u05DB\u05D5\u05DD \u05E9\u05DC \u05E9\u05EA\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA.|\u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05E9\u05D5\u05D5\u05EA, \u05D0\u05D6 \u05DE\u05D7\u05DC\u05E7\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05DB\u05D5\u05DD \u05D1\u05BE2 \u05DB\u05D3\u05D9 \u05DC\u05DE\u05E6\u05D5\u05D0 \u05DB\u05DC \u05D0\u05D7\u05EA. \u05DE\u05E9\u05DD \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05E2\u05DD \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05D0\u05DD \u05E6\u05E8\u05D9\u05DA.|\u05E1\u05DB\u05D5\u05DD \u05E9\u05DC \u05E9\u05EA\u05D9 \u05E6\u05DE\u05D5\u05D3\u05D5\u05EA \u05D4\u05D5\u05D0 180, \u05D0\u05D1\u05DC \u05E1\u05DB\u05D5\u05DD \u05E9\u05DC \u05E9\u05EA\u05D9 \u05E7\u05D5\u05D3\u05E7\u05D5\u05D3\u05D9\u05D5\u05EA \u05D4\u05D5\u05D0 \u05E4\u05D9 2 \u05DE\u05DB\u05DC \u05D0\u05D7\u05EA."]
];

  function GuideBox(props) {
    const st = (0, import_react23.useState)(false), open = st[0], setOpen = st[1];
    const ti = topics.indexOf(props.topic);
    let g = GUIDES[ti] || "";
    const G2 = ti === 27 ? GUIDES27 : ti === 19 ? GUIDES19 : ti === 20 ? GUIDES20 : ti === 16 ? GUIDES16 : ti === 18 ? GUIDES18 : ti === 23 ? GUIDES23 : null;
    if (G2) { const t2 = props.text || ""; const hit = G2.find((x) => x[0].some((k) => t2.indexOf(k) >= 0)); if (hit) g = hit[1]; }
    if (ti === 17) {
      const ms = (props.math || "").replace(/[\u2066\u2069\u200E\u200F]/g, "");
      const mm = /(\u2212?\d+)\s*\u2212\s*(?:\(\s*(\u2212?\d+)\s*\)|(\u2212?\d+))/.exec(ms);
      if (mm) {
        const a = parseInt(mm[1].replace("\u2212", "-"), 10);
        if (mm[2] !== undefined) { const b2 = parseInt(mm[2].replace("\u2212", "-"), 10); g = b2 < 0 ? GUIDES17[3] : GUIDES17[0]; }
        else if (a < 0) g = GUIDES17[2];
        else { const b3 = parseInt(mm[3].replace("\u2212", "-"), 10); g = a >= b3 ? GUIDES17[0] : GUIDES17[1]; }
      }
    }
    if (props.lvl >= 4 && props.hint2) g = "\u05D6\u05D5 \u05E9\u05D0\u05DC\u05EA \u05D1\u05D5\u05E0\u05D5\u05E1 \u05D1\u05E8\u05DE\u05D4 \u05DE\u05EA\u05E7\u05D3\u05DE\u05EA, \u05D5\u05D4\u05D9\u05D0 \u05E9\u05D5\u05D5\u05D4 2 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA.|" + props.hint2 + "|\u05D0\u05DD \u05E7\u05E9\u05D4, \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05E0\u05D5\u05EA, \u05DC\u05E8\u05D0\u05D5\u05EA \u05D0\u05EA \u05D4\u05E4\u05EA\u05E8\u05D5\u05DF \u05D4\u05DE\u05DC\u05D0 \u05D5\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA. \u05D4\u05E1\u05D1\u05D1 \u05DE\u05DE\u05E9\u05D9\u05DA \u05DB\u05E8\u05D2\u05D9\u05DC.";
    const parts = g.split("|");
    const labels = ["\u05DE\u05D4 \u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05D5\u05D0\u05DC\u05EA: ", "\u05D0\u05D9\u05DA \u05DE\u05EA\u05D7\u05D9\u05DC\u05D9\u05DD: ", "\u05E9\u05D9\u05DE\u05D5 \u05DC\u05D1: "];
    return (0, import_jsx_runtime21.jsxs)(import_react23.Fragment, { children: [
      (0, import_jsx_runtime21.jsx)("button", { className: "hint btn-explain file-hover-underline", style: { display: "block", marginTop: "0.6rem" }, onClick: () => setOpen(!open), "aria-expanded": open, children: open ? "🤔 \u05DC\u05D4\u05E1\u05EA\u05D9\u05E8 \u05D0\u05EA \u05D4\u05D4\u05E1\u05D1\u05E8" : "🤔 \u05DC\u05D0 \u05D4\u05D1\u05E0\u05EA\u05D9 \u05D0\u05EA \u05D4\u05E9\u05D0\u05DC\u05D4" }),
      open && (0, import_jsx_runtime21.jsx)("div", { className: "hint-text", style: { marginTop: "0.4rem" }, children: parts.map((p, i) => (0, import_jsx_runtime21.jsxs)("p", { children: [(0, import_jsx_runtime21.jsx)("strong", { children: labels[i] || "" }), rtlNodes(fixRtl(p))] }, i)) })
    ] });
  }
  function NumLine(props) {
    const h = import_react23.createElement;
    const INK = "var(--ds-ink)", TEAL = "var(--ds-teal)";
    const pts = (props.q && props.q.nl) || [];
    const xs = pts.map((p) => p[0]);
    const mn = Math.min(-1, ...xs) - 1, mx = Math.max(1, ...xs) + 1;
    const unit = Math.min(34, 250 / (mx - mn));
    const X = (v) => 35 + (v - mn) * unit, Y = 55;
    const kids = [];
    let k = 0;
    kids.push(h("path", { key: "p" + k++, d: `M ${X(mn) - 14} ${Y} H ${X(mx) + 16}`, stroke: INK, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" }));
    kids.push(h("path", { key: "p" + k++, d: `M ${X(mx) + 16} ${Y} l -11 -6 M ${X(mx) + 16} ${Y} l -11 6`, stroke: INK, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" }));
    for (let v = Math.ceil(mn); v <= mx; v++) kids.push(h("path", { key: "p" + k++, d: `M ${X(v)} ${Y - 6} V ${Y + 6}`, stroke: INK, strokeWidth: 1.5 }));
    pts.forEach((p) => {
      kids.push(h("circle", { key: "c" + k++, cx: X(p[0]), cy: Y, r: 4.5, fill: p[1] === "0" ? INK : TEAL }));
      kids.push(h("text", { key: "t" + k++, x: X(p[0]), y: Y + 26, textAnchor: "middle", style: { fontSize: 16, fontWeight: 700 }, fill: INK }, p[1]));
    });
    ((props.q && props.q.mv) || []).forEach((m, i) => {
      const x1 = X(m[0]), x2 = X(m[1]), mx = (x1 + x2) / 2, up = 20 + 14 * i;
      kids.push(h("path", { key: "m" + k++, d: `M ${x1} ${Y - 12} Q ${mx} ${Y - 12 - 2 * up} ${x2} ${Y - 12}`, stroke: TEAL, strokeWidth: 2.5, fill: "none" }));
      const sg = m[1] > m[0] ? 1 : -1;
      kids.push(h("path", { key: "a" + k++, d: `M ${x2} ${Y - 12} l ${-8 * sg} -5 M ${x2} ${Y - 12} l ${-8 * sg} 5`, stroke: TEAL, strokeWidth: 2.5, fill: "none", strokeLinecap: "round" }));
      kids.push(h("text", { key: "mt" + k++, x: mx, y: Y - 22 - up, textAnchor: "middle", style: { fontSize: 14, fontWeight: 700 }, fill: TEAL }, m[2]));
    });
    const hasMv = props.q && props.q.mv && props.q.mv.length;
    return h("figure", { className: "angle-figure" }, h("svg", { className: "diagram", viewBox: hasMv ? "0 -22 320 122" : "0 0 320 100", role: "img", "aria-label": "\u05E6\u05D9\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD" }, kids));
  }
  function ScratchPad() {
    const st = (0, import_react23.useState)(false), open = st[0], setOpen = st[1];
    const tx = (0, import_react23.useState)(""), val = tx[0], setVal = tx[1];
    const cv = (0, import_react23.useRef)(null);
    const dr = (0, import_react23.useRef)(false);
    const last = (0, import_react23.useRef)(null);
    (0, import_react23.useEffect)(() => {
      if (!open || !cv.current) return;
      const c = cv.current, w = c.clientWidth || 300;
      c.width = w * 2; c.height = 320;
    }, [open]);
    const pos = (e) => { const c = cv.current, r = c.getBoundingClientRect(); return [(e.clientX - r.left) * (c.width / r.width), (e.clientY - r.top) * (c.height / r.height)]; };
    const pd = (e) => { e.preventDefault(); if (e.target.setPointerCapture) e.target.setPointerCapture(e.pointerId); dr.current = true; last.current = pos(e); };
    const pm = (e) => { if (!dr.current) return; e.preventDefault(); const p = pos(e), g = cv.current.getContext("2d"); g.strokeStyle = "#3a7d6b"; g.lineWidth = 4; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(last.current[0], last.current[1]); g.lineTo(p[0], p[1]); g.stroke(); last.current = p; };
    const pu = () => { dr.current = false; };
    const clr = () => { const c = cv.current; if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height); };
    return (0, import_jsx_runtime21.jsxs)(import_react23.Fragment, { children: [
      (0, import_jsx_runtime21.jsx)("button", { className: "hint btn-pad file-hover-underline", style: { display: "block", marginTop: "0.6rem" }, onClick: () => setOpen(!open), "aria-expanded": open, children: open ? "📝 \u05E1\u05D2\u05D9\u05E8\u05EA \u05DE\u05D7\u05D1\u05E8\u05EA \u05D4\u05D8\u05D9\u05D5\u05D8\u05D4" : "📝 \u05DE\u05D7\u05D1\u05E8\u05EA \u05D8\u05D9\u05D5\u05D8\u05D4" }),
      open && (0, import_jsx_runtime21.jsxs)("div", { style: { marginTop: "0.4rem" }, children: [
        (0, import_jsx_runtime21.jsx)("textarea", { value: val, onChange: (e) => setVal(e.target.value), rows: 3, placeholder: "\u05DE\u05E7\u05D5\u05DD \u05DC\u05D7\u05D9\u05E9\u05D5\u05D1\u05D9 \u05D8\u05D9\u05D5\u05D8\u05D4... \u05D4\u05DB\u05EA\u05D5\u05D1 \u05DB\u05D0\u05DF \u05DC\u05D0 \u05E0\u05D1\u05D3\u05E7 \u05D5\u05DC\u05D0 \u05E0\u05E9\u05DE\u05E8.", style: { width: "100%", minHeight: "4.5rem", padding: "0.6rem", borderRadius: "0.75rem", border: "2px dashed var(--ds-hairline)", background: "var(--ds-page)", color: "var(--ds-ink)", font: "inherit", boxSizing: "border-box", direction: "rtl" } }),
        (0, import_jsx_runtime21.jsx)("canvas", { ref: cv, onPointerDown: pd, onPointerMove: pm, onPointerUp: pu, onPointerLeave: pu, onPointerCancel: pu, style: { width: "100%", height: "10rem", marginTop: "0.4rem", borderRadius: "0.75rem", border: "2px dashed var(--ds-hairline)", background: "var(--ds-page)", touchAction: "none", display: "block", boxSizing: "border-box" } }),
        (0, import_jsx_runtime21.jsx)("button", { className: "hint file-hover-underline", style: { display: "block", marginTop: "0.2rem" }, onClick: clr, children: "\u05E0\u05D9\u05E7\u05D5\u05D9 \u05D4\u05E6\u05D9\u05D5\u05E8" })
      ] })
    ] });
  }
  function replay(t, cycle, hist) {
    const list = getQuestions(cycle);
    const usedIds = [];
    let level = 1, count = 0, score = 0, points = 0, lastScore, lastLen;
    for (let ri = 0; ri < hist.length; ri++) {
      const r = hist[ri];
      if (!r) continue;
      level = 1;
      count = 0;
      score = 0;
      for (const ch of r) {
        const q2 = pickQuestion(list, t, level, usedIds, String(cycle));
        if (!q2) return { usedIds, count, score, points, level, finished: true, lastScore };
        usedIds.push(q2.id);
        const a = +ch;
        count++;
        if (a >= 2) { score++; points += q2.level >= 4 ? 2 : 1; }
        level = roundLevel(t, level, a, score);
      }
      if (r.length >= roundLen(t)) {
        lastScore = score;
        lastLen = r.length;
        continue;
      }
      const nq = pickQuestion(list, t, level, usedIds, String(cycle));
      if (!nq) {
        lastScore = score;
        lastLen = r.length;
        continue;
      }
      if (ri === hist.length - 1) return { usedIds, count, score, points, level, finished: false, pending: nq, lastScore, lastLen };
      lastScore = score;
    }
    return { usedIds, count, score, points, level, finished: true, lastScore, lastLen };
  }
  var VC = "MJ2";
  function encodeProg(p) {
    const segs = [];
    for (const t of topics) {
      const pr2 = p[t];
      if (!pr2) continue;
      const rounds = pr2.hist.filter((r) => r);
      if (!rounds.length) continue;
      segs.push(topics.indexOf(t).toString(36) + pr2.cycle.toString(36) + ":" + rounds.join(","));
    }
    return VC + "~" + segs.join("~");
  }
  function decodeProg(code) {
    const out = {};
    const usedAdd = [];
    const c = code.trim();
    if (!c.startsWith(VC)) return null;
    const rest = c.slice(VC.length);
    if (!rest) return { prog: out, usedIds: usedAdd };
    for (const seg of rest.split("~")) {
      if (!seg) continue;
      const m = seg.match(/^([0-9a-z])([0-9a-z]):([0-3]+(,[0-3]+)*)$/);
      if (!m) return null;
      const ti = parseInt(m[1], 36), cy = parseInt(m[2], 36);
      if (ti >= topics.length || cy > 60) return null;
      const hist = m[3].split(",");
      if (hist.some((r2) => r2.length > 10)) return null;
      const t = topics[ti];
      const r = replay(t, cy, hist);
      out[t] = { cycle: cy, hist };
      usedAdd.push(...r.usedIds);
    }
    return { prog: out, usedIds: usedAdd };
  }
  function App() {
    const [topic, setTopic] = (0, import_react23.useState)(null), [q2, setQ] = (0, import_react23.useState)(null), [used, setUsed, savedSeen] = usePersistentState("star-math-seen.v2", []), [prog, setProg, savedProg] = usePersistentState("star-math-prog.v3", {}), [level, setLevel] = (0, import_react23.useState)(1), [count, setCount] = (0, import_react23.useState)(0), [score, setScore] = (0, import_react23.useState)(0), [points, setPoints] = (0, import_react23.useState)(0), [choice, setChoice] = (0, import_react23.useState)(null), [hint, setHint] = (0, import_react23.useState)(false), [usedHint, setUsedHint] = (0, import_react23.useState)(false), [done, setDone] = (0, import_react23.useState)(false), [showCode, setShowCode] = (0, import_react23.useState)(false), [codeIn, setCodeIn] = (0, import_react23.useState)(""), [codeMsg, setCodeMsg] = (0, import_react23.useState)("");
    const ready = savedSeen.ready && savedProg.ready;
    const stats = (0, import_react23.useMemo)(() => {
      const m = {};
      for (const t of topics) {
        const p = prog[t];
        if (p && p.hist && p.hist.some((r) => r)) m[t] = replay(t, p.cycle, p.hist);
      }
      return m;
    }, [prog]);
    function begin(t, cycle, hist) {
      const list = getQuestions(cycle);
      const usedNow = [...used];
      for (const id of replay(t, cycle, hist).usedIds) if (!usedNow.includes(id)) usedNow.push(id);
      const nq = pickQuestion(list, t, 1, usedNow, String(cycle));
      setTopic(t);
      setLevel(1);
      setCount(0);
      setScore(0);
      setPoints(0);
      setChoice(null);
      setHint(false);
      setUsedHint(false);
      if (nq) {
        setQ(nq);
        setDone(false);
      } else {
        setQ(null);
        setDone(true);
      }
      setProg({ ...prog, [t]: { cycle, hist: [...hist, ""] } });
      if (usedNow.length !== used.length) setUsed(usedNow);
    }
    function start(t, freshCycle) {
      if (!ready) return;
      const p = prog[t];
      if (freshCycle !== void 0) {
        begin(t, freshCycle, []);
        return;
      }
      if (p && p.hist && p.hist.some((r) => r)) {
        const r = replay(t, p.cycle, p.hist);
        if (!r.finished && r.pending) {
          const usedNow = [...used];
          for (const id of r.usedIds) if (!usedNow.includes(id)) usedNow.push(id);
          if (usedNow.length !== used.length) setUsed(usedNow);
          setTopic(t);
          setQ(r.pending);
          setLevel(r.level);
          setCount(r.count);
          setScore(r.score);
          setPoints(r.points || 0);
          setChoice(null);
          setHint(false);
          setUsedHint(false);
          setDone(false);
          return;
        }
        begin(t, p.cycle, p.hist);
        return;
      }
      begin(t, 0, []);
    }
    function skipToBonus() {
      if (!q2 || !topic || choice !== null) return;
      const cy2 = prog[topic]?.cycle || 0;
      const used2 = used.includes(q2.id) ? used : [...used, q2.id];
      const nq2 = pickQuestion(getQuestions(cy2), topic, 4, used2, String(cy2) + "b");
      if (!nq2) return;
      setUsed(used2);
      setLevel(4);
      setQ(nq2);
      setHint(false);
      setUsedHint(false);
    }
    function skipToBonusAfter() {
      if (!q2 || !topic || choice === null) return;
      const cy2 = prog[topic]?.cycle || 0;
      const used2 = used.includes(q2.id) ? used : [...used, q2.id];
      const nq2 = pickQuestion(getQuestions(cy2), topic, 4, used2, String(cy2) + "b");
      if (!nq2) { next(); return; }
      setUsed(used2);
      setCount(count + 1);
      setLevel(4);
      setQ(nq2);
      setChoice(null);
      setHint(false);
      setUsedHint(false);
    }
    function choose(i) {
      if (choice !== null || !q2 || !topic) return;
      setChoice(i);
      const ns2 = i === q2.answer ? score + 1 : score;
      setScore(ns2);
      setPoints(points + (i === q2.answer ? (q2.level >= 4 ? 2 : 1) : 0));
      const a = i === q2.answer ? usedHint ? 2 : 3 : usedHint ? 1 : 0;
      setUsed([...used, q2.id]);
      const p = prog[topic] || { cycle: 0, hist: [""] };
      const hist = [...p.hist];
      if (!hist.length) hist.push("");
      hist[hist.length - 1] = hist[hist.length - 1] + a;
      setProg({ ...prog, [topic]: { cycle: p.cycle, hist } });
    }
    function next() {
      if (!q2 || !topic || choice === null) return;
      const nl = roundLevel(topic, level, choice === q2.answer ? usedHint ? 2 : 3 : usedHint ? 1 : 0, score), nc = count + 1, cy2 = prog[topic]?.cycle || 0;
      const nq = nc >= roundLen(topic) ? void 0 : pickQuestion(getQuestions(cy2), topic, nl, used, String(cy2));
      if (!nq) {
        setDone(true);
        setCount(nc);
        setLevel(nl);
        return;
      }
      setLevel(nl);
      setCount(nc);
      setQ(nq);
      setChoice(null);
      setHint(false);
      setUsedHint(false);
    }
    function nextTopic() {
      if (!topic) return;
      { const ord = [...topics.slice(16), ...topics.slice(0, 16)]; start(ord[(ord.indexOf(topic) + 1) % ord.length]); }
    }
    function loadCode() {
      const d = decodeProg(codeIn);
      if (!d) {
        setCodeMsg("\u05D4\u05E7\u05D5\u05D3 \u05DC\u05D0 \u05EA\u05E7\u05D9\u05DF. \u05D1\u05D3\u05E7\u05D5 \u05E9\u05D4\u05D5\u05E2\u05EA\u05E7 \u05D1\u05DE\u05DC\u05D5\u05D0\u05D5, \u05DE\u05D4\u05E1\u05E4\u05E8\u05D5\u05EA \u05D5\u05D4\u05E1\u05D9\u05DE\u05E0\u05D9\u05DD \u05D4\u05E8\u05D0\u05E9\u05D5\u05E0\u05D9\u05DD \u05D5\u05E2\u05D3 \u05D4\u05D0\u05D7\u05E8\u05D5\u05E0\u05D9\u05DD.");
        return;
      }
      setProg({ ...prog, ...d.prog });
      const u = [...used];
      for (const id of d.usedIds) if (!u.includes(id)) u.push(id);
      setUsed(u);
      setCodeIn("");
      setCodeMsg("\u05E0\u05D8\u05E2\u05DF! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05D1\u05D3\u05D9\u05D5\u05E7 \u05DE\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D5\u05DD.");
    }
    const cy = topic ? prog[topic]?.cycle || 0 : 0;
    const remaining = topic ? getQuestions(cy).filter((x) => x.topic === topic && !used.includes(x.id)).length : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Nu, { children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { dir: "rtl", className: "math-app", children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Uu, { title: "\u05DE\u05E1\u05E2 \u05D4\u05DB\u05D5\u05DB\u05D1\u05D9\u05DD \u05E9\u05DC \u05D4\u05DE\u05EA\u05DE\u05D8\u05D9\u05E7\u05D4", fact: "\u05DB\u05D9\u05EA\u05D4 \u05D6\u05F3 \xB7 \u05EA\u05E8\u05D2\u05D5\u05DC \u05DC\u05DE\u05D1\u05D7\u05DF", intro: "\u05D0\u05D5\u05E1\u05E4\u05D9\u05DD \u05DB\u05D5\u05DB\u05D1\u05D9\u05DD, \u05DE\u05E0\u05E1\u05D9\u05DD \u05E9\u05D5\u05D1 \u05D5\u05DE\u05D1\u05D9\u05E0\u05D9\u05DD \u05D1\u05D3\u05E8\u05DA." }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "welcome", children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("img", { src: guide_default, alt: "\u05E0\u05D5\u05D1\u05D4, \u05E8\u05D5\u05D1\u05D5\u05D8 \u05DB\u05D5\u05DB\u05D1 \u05DE\u05E7\u05D5\u05E8\u05D9 \u05D1\u05E1\u05D2\u05E0\u05D5\u05DF \u05D0\u05E0\u05D9\u05DE\u05D4" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("strong", { children: "\u05E0\u05D5\u05D1\u05D4 \u05DE\u05D7\u05DB\u05D4 \u05DC\u05DB\u05DD \u05D1\u05DE\u05E1\u05E2 \u2605" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: "\u05D1\u05D5\u05D7\u05E8\u05D9\u05DD \u05E0\u05D5\u05E9\u05D0 \u05D5\u05E4\u05D5\u05EA\u05E8\u05D9\u05DD \u05E2\u05D3 10 \u05E9\u05D0\u05DC\u05D5\u05EA. \u05D0\u05D7\u05E8\u05D9 \u05EA\u05E9\u05D5\u05D1\u05D4 \u05E0\u05DB\u05D5\u05E0\u05D4 \u05D1\u05DC\u05D9 \u05E8\u05DE\u05D6, \u05D4\u05D0\u05EA\u05D2\u05E8 \u05E2\u05D5\u05DC\u05D4. \u05D0\u05D7\u05E8\u05D9 \u05D8\u05E2\u05D5\u05EA \u05D0\u05D5 \u05E8\u05DE\u05D6, \u05DE\u05EA\u05E8\u05D2\u05DC\u05D9\u05DD \u05D1\u05E8\u05DE\u05D4 \u05E7\u05DC\u05D4 \u05D9\u05D5\u05EA\u05E8." }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { children: "\u05D1\u05DC\u05D9 \u05E9\u05E2\u05D5\u05DF \u05D5\u05D1\u05DC\u05D9 \u05E4\u05E1\u05D9\u05DC\u05D5\u05EA. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E2\u05D1\u05D5\u05E8 \u05E0\u05D5\u05E9\u05D0 \u05D0\u05D5 \u05DC\u05E6\u05D0\u05EA \u05D1\u05D0\u05DE\u05E6\u05E2 \u2014 \u05D4\u05DE\u05E7\u05D5\u05DD \u05E0\u05E9\u05DE\u05E8. \u05DC\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D2\u05DD \u05D0\u05D7\u05E8\u05D9 \u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D3\u05E3, \u05D1\u05DC\u05D9 \u05D7\u05E9\u05D1\u05D5\u05DF: \u05E7\u05D5\u05D3 \u05D4\u05D4\u05DE\u05E9\u05DA \u05E9\u05DE\u05EA\u05D7\u05EA \u05DC\u05DE\u05E4\u05EA \u05D4\u05E0\u05D5\u05E9\u05D0\u05D9\u05DD." })
        ] })
      ] }),
      !topic ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Vu, { label: "\u05DC\u05D0\u05DF \u05D9\u05D5\u05E6\u05D0\u05D9\u05DD \u05D4\u05D9\u05D5\u05DD?", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "topic-grid", children: [...topics.slice(16), ...topics.slice(0, 16)].map((t, i) => {
          const st3 = stats[t];
          const inRound = !!(st3 && !st3.finished);
          return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("button", { disabled: !ready, className: "topic-card file-hover-underline", onClick: () => start(t), children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: "topic-number", children: topics.indexOf(t) >= 16 ? (i + 1) + " \u00B7 \u05D7\u05D3\u05E9" : i + 1 }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("strong", { children: t }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("small", { children: inRound ? `\u05D1\u05D0\u05DE\u05E6\u05E2 \u05E1\u05D1\u05D1: \u05E9\u05D0\u05DC\u05D4 ${st3.count + 1} \u05DE\u05EA\u05D5\u05DA ${roundLen(t)} \xB7 \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05DE\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D5\u05DD` : st3 && st3.lastScore !== void 0 ? `\u05E1\u05D1\u05D1 \u05D0\u05D7\u05E8\u05D5\u05DF: ${st3.lastScore}/${st3.lastLen ?? roundLen(t)} \xB7 \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E0\u05E1\u05D5\u05EA \u05E9\u05D0\u05DC\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA` : `\u05E2\u05D3 ${roundLen(t)} \u05E9\u05D0\u05DC\u05D5\u05EA \xB7 ${getQuestions(prog[t]?.cycle || 0).filter((q3) => q3.topic === t).length} \u05E9\u05D0\u05DC\u05D5\u05EA \u05D1\u05DE\u05D0\u05D2\u05E8` })
          ] }, t);
        }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Vu, { label: HAS_LS ? "\u05E7\u05D5\u05D3 \u05D4\u05DE\u05E9\u05DA \xB7 \u05DE\u05E2\u05D1\u05E8 \u05D1\u05D9\u05DF \u05DE\u05DB\u05E9\u05D9\u05E8\u05D9\u05DD" : "\u05E7\u05D5\u05D3 \u05D4\u05DE\u05E9\u05DA \xB7 \u05E9\u05DE\u05D9\u05E8\u05D4 \u05D2\u05DD \u05D0\u05D7\u05E8\u05D9 \u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D3\u05E3", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "codebox", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { className: "codehint", children: [
            HAS_LS ? "\u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D4\u05D6\u05D4 \u05D4\u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA, \u05D2\u05DD \u05D0\u05D7\u05E8\u05D9 \u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05D3\u05E3. \u05D4\u05E7\u05D5\u05D3 \u05E0\u05D3\u05E8\u05E9 \u05E8\u05E7 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D0\u05D7\u05E8: \u05DE\u05E6\u05D9\u05D2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3, \u05DE\u05E2\u05EA\u05D9\u05E7\u05D9\u05DD (\u05D0\u05D5 \u05DE\u05E6\u05DC\u05DE\u05D9\u05DD \u05DE\u05E1\u05DA), \u05D5\u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D4\u05E9\u05E0\u05D9 \u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05D8\u05E2\u05D9\u05E0\u05D4." : "\u05D1\u05DC\u05D9 \u05D7\u05E9\u05D1\u05D5\u05DF, \u05D4\u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05EA \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4\u05D3\u05E3 \u05E4\u05EA\u05D5\u05D7. \u05DB\u05D3\u05D9 \u05DC\u05D4\u05DE\u05E9\u05D9\u05DA \u05DE\u05D0\u05D5\u05EA\u05D5 \u05DE\u05E7\u05D5\u05DD \u05D2\u05DD \u05D0\u05D7\u05E8\u05D9 \u05E1\u05D2\u05D9\u05E8\u05D4, \u05D1\u05DB\u05DC \u05DE\u05DB\u05E9\u05D9\u05E8: \u05DE\u05E6\u05D9\u05D2\u05D9\u05DD \u05D0\u05EA \u05D4\u05E7\u05D5\u05D3, \u05DE\u05E1\u05DE\u05E0\u05D9\u05DD \u05D5\u05DE\u05E2\u05EA\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 (\u05D0\u05D5 \u05DE\u05E6\u05DC\u05DE\u05D9\u05DD \u05DE\u05E1\u05DA), \u05D5\u05D1\u05E4\u05E2\u05DD \u05D4\u05D1\u05D0\u05D4 \u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05D5\u05DC\u05D5\u05D7\u05E6\u05D9\u05DD \u05D8\u05E2\u05D9\u05E0\u05D4.",
            " \u05D1\u05E7\u05D5\u05D3 \u05D0\u05D9\u05DF \u05E9\u05DD \u05D0\u05D5 \u05E4\u05E8\u05D8\u05D9\u05DD \u05D0\u05D9\u05E9\u05D9\u05D9\u05DD, \u05D5\u05D8\u05E2\u05D9\u05E0\u05D4 \u05DE\u05D7\u05DC\u05D9\u05E4\u05D4 \u05D0\u05EA \u05D4\u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05D1\u05E0\u05D5\u05E9\u05D0\u05D9\u05DD \u05E9\u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05D5."
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { variant: "secondary", onClick: () => setShowCode(!showCode), children: showCode ? "\u05DC\u05D4\u05E1\u05EA\u05D9\u05E8 \u05D4\u05E7\u05D5\u05D3" : "\u05DC\u05D4\u05E6\u05D2\u05EA \u05E7\u05D5\u05D3 \u05D4\u05D4\u05DE\u05E9\u05DA" }),
          showCode && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("textarea", { className: "codearea", dir: "ltr", readOnly: true, rows: 3, value: encodeProg(prog), onFocus: (e2) => e2.target.select() }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "codeload", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("input", { dir: "ltr", className: "codeinput", placeholder: "MJ2~\u2026", value: codeIn, onChange: (e2) => {
              setCodeIn(e2.target.value);
              setCodeMsg("");
            } }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { variant: "secondary", disabled: !ready, onClick: loadCode, children: "\u05D8\u05E2\u05D9\u05E0\u05EA \u05E7\u05D5\u05D3" })
          ] }),
          codeMsg && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { role: "status", className: "storage-message", children: codeMsg })
        ] }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "roundbar", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { variant: "secondary", onClick: () => setTopic(null), children: "\u05D7\u05D6\u05E8\u05D4 \u05DC\u05EA\u05E4\u05E8\u05D9\u05D8 \u05D4\u05E8\u05D0\u05E9\u05D9" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: topic }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { variant: "secondary", onClick: nextTopic, children: "\u05DC\u05E0\u05D5\u05E9\u05D0 \u05D4\u05D1\u05D0" })
        ] }),
        done ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Vu, { label: "\u05E1\u05D9\u05D5\u05DD \u05D4\u05E1\u05D1\u05D1", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "finish", children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "stars", children: "\u2605\u2605\u2605\u2605\u2605" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { children: count ? "\u05E2\u05D5\u05D3 \u05EA\u05D7\u05E0\u05D4 \u05D1\u05DE\u05E1\u05E2 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4!" : "\u05E1\u05D9\u05D9\u05DE\u05EA\u05DD \u05D0\u05EA \u05DB\u05DC \u05D4\u05E9\u05D0\u05DC\u05D5\u05EA \u05D1\u05E0\u05D5\u05E9\u05D0 \u05D4\u05D6\u05D4" }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: count > 0 ? `${score} \u05EA\u05E9\u05D5\u05D1\u05D5\u05EA \u05E0\u05DB\u05D5\u05E0\u05D5\u05EA \u05DE\u05EA\u05D5\u05DA ${count} \u00B7 ${points} \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA. \u05DB\u05D3\u05D0\u05D9 \u05DC\u05D7\u05D6\u05D5\u05E8 \u05E2\u05DC \u05D4\u05D4\u05E1\u05D1\u05E8\u05D9\u05DD \u05E9\u05DC \u05D4\u05E9\u05D0\u05DC\u05D5\u05EA \u05E9\u05D4\u05D9\u05D5 \u05DE\u05D0\u05EA\u05D2\u05E8\u05D5\u05EA.` : "\u05DC\u05D0 \u05E0\u05E6\u05D9\u05D2 \u05E9\u05D5\u05D1 \u05E9\u05D0\u05DC\u05D5\u05EA \u05E9\u05DB\u05D1\u05E8 \u05E8\u05D0\u05D9\u05EA\u05DD." }),
          remaining > 0 ? /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { children: [
              "\u05E0\u05E9\u05D0\u05E8\u05D5 ",
              remaining,
              " \u05E9\u05D0\u05DC\u05D5\u05EA \u05D7\u05D3\u05E9\u05D5\u05EA \u05D1\u05E0\u05D5\u05E9\u05D0."
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { onClick: () => start(topic), children: "\u05E1\u05D1\u05D1 \u05E0\u05D5\u05E1\u05E3 \u05E2\u05DD \u05E9\u05D0\u05DC\u05D5\u05EA \u05D0\u05D7\u05E8\u05D5\u05EA" })
          ] }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: "\u05DB\u05DC \u05E9\u05D0\u05DC\u05D5\u05EA \u05D4\u05DE\u05D0\u05D2\u05E8 \u05D1\u05E0\u05D5\u05E9\u05D0 \u05DB\u05D1\u05E8 \u05E0\u05E4\u05EA\u05E8\u05D5. \u05E1\u05D1\u05D1 \u05D4\u05EA\u05E8\u05D2\u05D5\u05DC \u05D4\u05E0\u05D5\u05E1\u05E3 \u05E4\u05D5\u05EA\u05D7 \u05E9\u05D0\u05DC\u05D5\u05EA \u05E2\u05DD \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D7\u05D3\u05E9\u05D9\u05DD \u05D5\u05D1\u05E1\u05D3\u05E8 \u05DE\u05E2\u05D5\u05E8\u05D1\u05D1." }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { onClick: () => start(topic, cy + 1), children: "\u05EA\u05E8\u05D2\u05D5\u05DC \u05E0\u05D5\u05E1\u05E3 \u2014 \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D7\u05D3\u05E9\u05D9\u05DD \u05D5\u05E1\u05D3\u05E8 \u05DE\u05E2\u05D5\u05E8\u05D1\u05D1" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { className: "hint file-hover-underline", onClick: nextTopic, children: "\u05DC\u05E0\u05D5\u05E9\u05D0 \u05D4\u05D1\u05D0" }),
            " \xB7 ",
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { className: "hint file-hover-underline", onClick: () => setTopic(null), children: "\u05DC\u05D1\u05D7\u05D5\u05E8 \u05E0\u05D5\u05E9\u05D0 \u05D0\u05D7\u05E8" })
          ] })
        ] }) }) : q2 && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(Vu, { label: `\u05E9\u05D0\u05DC\u05D4 ${count + 1} \u05DE\u05EA\u05D5\u05DA ${roundLen(topic)} \xB7 ${level >= 4 ? "\u05E9\u05D0\u05DC\u05EA \u05D1\u05D5\u05E0\u05D5\u05E1 \u2B50" : "\u05E8\u05DE\u05D4 " + level}${cy > 0 ? " \xB7 \u05EA\u05E8\u05D2\u05D5\u05DC \u05E0\u05D5\u05E1\u05E3" : ""}`, heading: true, children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "progress", "aria-label": `\u05D4\u05D5\u05E9\u05DC\u05DE\u05D5 ${count} \u05E9\u05D0\u05DC\u05D5\u05EA`, children: Array.from({ length: roundLen(topic) }, (_3, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { className: i < count ? "lit" : i === count ? "current" : "", children: "\u2605" }, i)) }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { className: "hint-text", children: ["\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D1\u05E1\u05D1\u05D1: ", points] }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "question", children: [
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("h2", { children: rtlNodes(q2.text) }),
            q2.data && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "given", children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("strong", { children: "\u05E0\u05EA\u05D5\u05E0\u05D9\u05DD" }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("ul", { children: q2.data.map((t) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("li", { children: t }, t)) })
            ] }),
            q2.math && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { dir: "ltr", className: "equation", children: q2.math }),
            q2.kind === "numline" && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(NumLine, { q: q2 }),
            (q2.kind === "point" || q2.kind === "rect") && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Grid, { q: q2 }),
            q2.kind === "graph" && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Graph, { values: q2.point, g: q2.graph }),
            q2.kind === "shape" && q2.shape && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(ShapeFig, { s: q2.shape }),
            q2.kind === "angle" && q2.ang && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(AngleFig, { a: q2.ang }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: "answers", children: q2.options.map((o, i) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { disabled: choice !== null, onClick: () => choose(i), "aria-pressed": choice === i, className: `answer file-hover-underline ${choice !== null && (i === q2.answer ? "right" : i === choice ? "wrong" : "")}`, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("bdi", { dir: /[א-ת]/.test(o) ? "rtl" : "ltr", children: o }) }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { "aria-live": "polite", children: choice !== null && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { className: "feedback " + (choice === q2.answer ? "good" : ""), children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("strong", { children: choice === q2.answer ? (q2.level >= 4 ? "\u05D4\u05E6\u05DC\u05D7\u05EA\u05DD! \u2605 +2 \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA" : "\u05D4\u05E6\u05DC\u05D7\u05EA\u05DD! \u2605") : "\u05E0\u05E2\u05E6\u05D5\u05E8 \u05D5\u05E0\u05D1\u05D9\u05DF \u05D0\u05EA \u05D4\u05E4\u05EA\u05E8\u05D5\u05DF" }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("p", { children: [
                "\u05D4\u05EA\u05E9\u05D5\u05D1\u05D4 \u05D4\u05E0\u05DB\u05D5\u05E0\u05D4: ",
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("bdi", { dir: /[א-ת]/.test(q2.options[q2.answer]) ? "rtl" : "ltr", children: q2.options[q2.answer] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: rtlNodes(q2.explain) }),
              choice !== q2.answer && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: rtlNodes(q2.hint) }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(W, { onClick: next, children: count === roundLen(topic) - 1 ? "\u05DC\u05E1\u05D9\u05D5\u05DD \u05D4\u05E1\u05D1\u05D1" : "\u05D4\u05D1\u05E0\u05EA\u05D9, \u05DC\u05E9\u05D0\u05DC\u05D4 \u05D4\u05D1\u05D0\u05D4" }),
              level < 4 && count < roundLen(topic) - 1 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { className: "hint file-hover-underline", style: { display: "block", marginTop: "0.4rem" }, onClick: skipToBonusAfter, children: "\u05E7\u05DC \u05DC\u05DB\u05DD? \u05E7\u05E4\u05E6\u05D5 \u05DC\u05E9\u05D0\u05DC\u05D5\u05EA \u05E7\u05E9\u05D5\u05EA \u05D9\u05D5\u05EA\u05E8" })
            ] }) }),
            choice === null && /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { className: "hint btn-hint file-hover-underline", onClick: () => {
                setHint(!hint);
                setUsedHint(true);
              }, "aria-expanded": hint, children: hint ? "💡 \u05DC\u05D4\u05E1\u05EA\u05D9\u05E8 \u05E8\u05DE\u05D6" : "💡 \u05E6\u05E8\u05D9\u05DB\u05D9\u05DD \u05E8\u05DE\u05D6?" }),
              hint && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { className: "hint-text", children: rtlNodes(q2.hint) }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(GuideBox, { key: q2.id || q2.text, topic: q2.topic, text: (q2.text || "") + " " + (q2.math || ""), math: q2.math || "", lvl: q2.level || 1, hint2: q2.hint || "" }),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(ScratchPad, { key: "sp" + (q2.id || q2.text) }),
              level < 4 && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("button", { className: "hint btn-skip file-hover-underline", style: { display: "block", marginTop: "0.4rem" }, onClick: skipToBonus, children: "🚀 קל לכם? קפצו לשאלות קשות יותר" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { role: "status", className: "storage-message", children: savedSeen.message || savedProg.message }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Vu, { label: "\u05D0\u05D9\u05DA \u05D4\u05DE\u05E9\u05D7\u05E7 \u05E2\u05D5\u05D1\u05D3?", heading: true, children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("details", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("summary", { children: "\u05E8\u05DE\u05D5\u05EA, \u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D4 \u05D5\u05D7\u05D5\u05DE\u05E8 \u05DC\u05DE\u05D1\u05D7\u05DF" }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("ul", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("li", { children: "\u05D9\u05E9 \u05E9\u05DC\u05D5\u05E9 \u05E8\u05DE\u05D5\u05EA \u05D5\u05E9\u05D0\u05DC\u05D5\u05EA \u05D1\u05D5\u05E0\u05D5\u05E1 \u05DE\u05D0\u05EA\u05D2\u05E8\u05D5\u05EA \u05E9\u05E9\u05D5\u05D5\u05EA \u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DB\u05E4\u05D5\u05DC\u05D5\u05EA. \u05DB\u05DC \u05E1\u05D1\u05D1 \u05DE\u05EA\u05D7\u05D9\u05DC \u05D1\u05E8\u05DE\u05D4 1, \u05D5\u05D4\u05E7\u05D5\u05E9\u05D9 \u05DE\u05E9\u05EA\u05E0\u05D4 \u05DC\u05E4\u05D9 \u05D4\u05EA\u05E9\u05D5\u05D1\u05D4 \u05D5\u05D4\u05E9\u05D9\u05DE\u05D5\u05E9 \u05D1\u05E8\u05DE\u05D6. \u05D6\u05D5 \u05D4\u05EA\u05D0\u05DE\u05D4 \u05E4\u05E9\u05D5\u05D8\u05D4 \u05D1\u05EA\u05D5\u05DA \u05D4\u05E1\u05D1\u05D1, \u05DC\u05D0 \u05D0\u05D1\u05D7\u05D5\u05DF \u05D0\u05D9\u05E9\u05D9." }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("li", { children: "\u05DB\u05DC \u05E0\u05D5\u05E9\u05D0 \u05DB\u05D5\u05DC\u05DC \u05E2\u05D3 10 \u05E9\u05D0\u05DC\u05D5\u05EA \u05D1\u05E1\u05D1\u05D1. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D7\u05D6\u05D5\u05E8 \u05DC\u05EA\u05E4\u05E8\u05D9\u05D8 \u05D4\u05E8\u05D0\u05E9\u05D9 \u05D0\u05D5 \u05DC\u05E2\u05D1\u05D5\u05E8 \u05DC\u05E0\u05D5\u05E9\u05D0 \u05D4\u05D1\u05D0 \u05D1\u05DB\u05DC \u05E8\u05D2\u05E2 \u2014 \u05D4\u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05D1\u05DB\u05DC \u05E0\u05D5\u05E9\u05D0 \u05E0\u05E9\u05DE\u05E8\u05EA, \u05D5\u05DB\u05E9\u05D7\u05D5\u05D6\u05E8\u05D9\u05DD \u05DC\u05E0\u05D5\u05E9\u05D0 \u05DE\u05DE\u05E9\u05D9\u05DB\u05D9\u05DD \u05DE\u05D0\u05D5\u05EA\u05D4 \u05E9\u05D0\u05DC\u05D4 \u05D1\u05D3\u05D9\u05D5\u05E7, \u05D1\u05DC\u05D9 \u05DC\u05D7\u05D6\u05D5\u05E8 \u05E2\u05DC \u05EA\u05E8\u05D2\u05D9\u05DC\u05D9\u05DD \u05E9\u05DB\u05D1\u05E8 \u05E0\u05E2\u05E0\u05D5." }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("li", { children: "\u05D0\u05D9\u05DF \u05D7\u05D6\u05E8\u05D4 \u05E2\u05DC \u05E9\u05D0\u05DC\u05D5\u05EA \u05D1\u05D0\u05D5\u05EA\u05D5 \u05D3\u05E4\u05D3\u05E4\u05DF, \u05D2\u05DD \u05D1\u05D9\u05DF \u05E1\u05D1\u05D1\u05D9\u05DD. \u05D4\u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05EA \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA \u05DB\u05E9\u05D4\u05E9\u05DE\u05D9\u05E8\u05D4 \u05D1\u05D3\u05E4\u05D3\u05E4\u05DF \u05D6\u05DE\u05D9\u05E0\u05D4; \u05D1\u05DC\u05D9 \u05D7\u05E9\u05D1\u05D5\u05DF \u05D4\u05D9\u05D0 \u05E0\u05E9\u05DE\u05E8\u05EA \u05E8\u05E7 \u05DB\u05DC \u05E2\u05D5\u05D3 \u05D4\u05D3\u05E3 \u05E4\u05EA\u05D5\u05D7, \u05D5\u05DC\u05DB\u05DF \u05DC\u05E4\u05E0\u05D9 \u05D9\u05E6\u05D9\u05D0\u05D4 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05D0\u05EA \u05E7\u05D5\u05D3 \u05D4\u05D4\u05DE\u05E9\u05DA \u05D5\u05DE\u05D3\u05D1\u05D9\u05E7\u05D9\u05DD \u05D0\u05D5\u05EA\u05D5 \u05DB\u05E9\u05D7\u05D5\u05D6\u05E8\u05D9\u05DD \u2014 \u05D2\u05DD \u05D1\u05DE\u05DB\u05E9\u05D9\u05E8 \u05D0\u05D7\u05E8. \u05D0\u05D7\u05E8\u05D9 \u05E9\u05DE\u05E1\u05D9\u05D9\u05DE\u05D9\u05DD \u05D0\u05EA \u05DB\u05DC \u05E9\u05D0\u05DC\u05D5\u05EA \u05D4\u05DE\u05D0\u05D2\u05E8 \u05D1\u05E0\u05D5\u05E9\u05D0, \u05E0\u05E4\u05EA\u05D7\u05EA \u05D0\u05E4\u05E9\u05E8\u05D5\u05EA \u05DC\u05EA\u05E8\u05D2\u05D5\u05DC \u05E0\u05D5\u05E1\u05E3 \u05E2\u05DD \u05E0\u05EA\u05D5\u05E0\u05D9\u05DD \u05D7\u05D3\u05E9\u05D9\u05DD \u05D5\u05D1\u05E1\u05D3\u05E8 \u05DE\u05E2\u05D5\u05E8\u05D1\u05D1." }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("li", { children: "\u05DB\u05DC \u05D4\u05E0\u05D5\u05E9\u05D0\u05D9\u05DD \u05DE\u05E9\u05EA\u05D9 \u05E8\u05E9\u05D9\u05DE\u05D5\u05EA \u05D4\u05DE\u05D1\u05D7\u05E0\u05D9\u05DD \u05DB\u05DC\u05D5\u05DC\u05D9\u05DD, \u05DB\u05D5\u05DC\u05DC \u05D7\u05D9\u05E1\u05D5\u05E8 \u05DE\u05E1\u05E4\u05E8\u05D9\u05DD \u05DE\u05DB\u05D5\u05D5\u05E0\u05D9\u05DD. \u05D4\u05E0\u05D5\u05E9\u05D0\u05D9\u05DD \u05D4\u05D7\u05D3\u05E9\u05D9\u05DD \u05DC\u05DE\u05D1\u05D7\u05DF \u05D4\u05E9\u05E0\u05D9 \u05DE\u05E1\u05D5\u05DE\u05E0\u05D9\u05DD \u05D1\u05F4\u05D7\u05D3\u05E9\u05F4." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { children: "\u05D4\u05E9\u05D0\u05DC\u05D5\u05EA \u05DE\u05E7\u05D5\u05E8\u05D9\u05D5\u05EA \u05DC\u05E4\u05D9 \u05E8\u05E9\u05D9\u05DE\u05EA \u05D4\u05E0\u05D5\u05E9\u05D0\u05D9\u05DD, \u05D5\u05DC\u05D0 \u05D4\u05E2\u05EA\u05E7\u05D4 \u05DE\u05E2\u05DE\u05D5\u05D3\u05D9 \u05D4\u05E1\u05E4\u05E8. \u05E9\u05E8\u05D8\u05D5\u05D8\u05D9 \u05D6\u05D5\u05D5\u05D9\u05D5\u05EA \u05DC\u05D4\u05DE\u05D7\u05E9\u05D4 \u05D5\u05DC\u05D0 \u05DC\u05DE\u05D3\u05D9\u05D3\u05D4." })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(es, { children: "\u05EA\u05E8\u05D2\u05D5\u05DC \u05DC\u05DE\u05D1\u05D7\u05DF \u05D4\u05E9\u05E0\u05D9 \u05D1\u05D9\u05D5\u05DD \u05D7\u05DE\u05D9\u05E9\u05D9, 17.12.2026 (\u05D7\u05D5\u05DE\u05E8 \u05DE\u05E6\u05D8\u05D1\u05E8). \u05D0\u05D9\u05DF \u05D0\u05D9\u05E1\u05D5\u05E3 \u05E9\u05DE\u05D5\u05EA, \u05D7\u05E9\u05D1\u05D5\u05E0\u05D5\u05EA \u05D0\u05D5 \u05E6\u05D9\u05D5\u05E0\u05D9\u05DD. \u05D4\u05D4\u05EA\u05E7\u05D3\u05DE\u05D5\u05EA \u05E0\u05E9\u05DE\u05E8\u05EA \u05DE\u05E7\u05D5\u05DE\u05D9\u05EA \u05D1\u05DC\u05D1\u05D3, \u05D5\u05E7\u05D5\u05D3 \u05D4\u05D4\u05DE\u05E9\u05DA \u05D0\u05D9\u05E0\u05D5 \u05DB\u05D5\u05DC\u05DC \u05E4\u05E8\u05D8\u05D9\u05DD \u05D0\u05D9\u05E9\u05D9\u05D9\u05DD." })
    ] }) });
  }

  // src/main.tsx
  var import_jsx_runtime22 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime22.jsx)(FileRouter, { children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(App, {}) }));
})();
/*! Bundled license information:

classnames/index.js:
  (*!
  	Copyright (c) 2018 Jed Watson.
  	Licensed under the MIT License (MIT), see
  	http://jedwatson.github.io/classnames
  *)

lucide-react/dist/esm/shared/src/utils/mergeClasses.js:
lucide-react/dist/esm/shared/src/utils/toKebabCase.js:
lucide-react/dist/esm/shared/src/utils/toCamelCase.js:
lucide-react/dist/esm/shared/src/utils/toPascalCase.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-up-right.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/loader-circle.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-router/dist/development/chunk-BV7QT456.mjs:
react-router/dist/development/index.mjs:
  (**
   * react-router v7.18.3
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   *)
*/
