(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 626787, e => {
    "use strict";
    let t;
    var n, r = e.i(843476),
        i = e.i(425246),
        o = e.i(519455),
        l = e.i(427234),
        a = e.i(271645);

    function s(e, t, {
        checkForDefaultPrevented: n = !0
    } = {}) {
        return function(r) {
            if (e ? .(r), !1 === n || !r.defaultPrevented) return t ? .(r)
        }
    }
    "u" > typeof window && window.document && window.document.createElement;
    var c = e.i(820783);

    function u(e, t = []) {
        let n = [],
            i = () => {
                let t = n.map(e => a.createContext(e));
                return function(n) {
                    let r = n ? .[e] || t;
                    return a.useMemo(() => ({
                        [`__scope${e}`]: { ...n,
                            [e]: r
                        }
                    }), [n, r])
                }
            };
        return i.scopeName = e, [function(t, i) {
            let o = a.createContext(i),
                l = n.length;
            n = [...n, i];
            let s = t => {
                let {
                    scope: n,
                    children: i,
                    ...s
                } = t, c = n ? .[e] ? .[l] || o, u = a.useMemo(() => s, Object.values(s));
                return (0, r.jsx)(c.Provider, {
                    value: u,
                    children: i
                })
            };
            return s.displayName = t + "Provider", [s, function(n, r) {
                let s = r ? .[e] ? .[l] || o,
                    c = a.useContext(s);
                if (c) return c;
                if (void 0 !== i) return i;
                throw Error(`\`${n}\` must be used within \`${t}\``)
            }]
        }, function(...e) {
            let t = e[0];
            if (1 === e.length) return t;
            let n = () => {
                let n = e.map(e => ({
                    useScope: e(),
                    scopeName: e.scopeName
                }));
                return function(e) {
                    let r = n.reduce((t, {
                        useScope: n,
                        scopeName: r
                    }) => {
                        let i = n(e)[`__scope${r}`];
                        return { ...t,
                            ...i
                        }
                    }, {});
                    return a.useMemo(() => ({
                        [`__scope${t.scopeName}`]: r
                    }), [r])
                }
            };
            return n.scopeName = t.scopeName, n
        }(i, ...t)]
    }
    var d = e.i(174080),
        f = Symbol("radix.slottable");

    function p(e) {
        return a.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === f
    }
    var m = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
        var n, i;
        let o, l, s, u = (i = n = `Primitive.${t}`, (o = a.forwardRef((e, t) => {
                let {
                    children: n,
                    ...r
                } = e;
                if (a.isValidElement(n)) {
                    var i;
                    let e, o, l = (i = n, (o = (e = Object.getOwnPropertyDescriptor(i.props, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.ref : (o = (e = Object.getOwnPropertyDescriptor(i, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref),
                        s = function(e, t) {
                            let n = { ...t
                            };
                            for (let r in t) {
                                let i = e[r],
                                    o = t[r];
                                /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
                                    let t = o(...e);
                                    return i(...e), t
                                } : i && (n[r] = i) : "style" === r ? n[r] = { ...i,
                                    ...o
                                } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
                            }
                            return { ...e,
                                ...n
                            }
                        }(r, n.props);
                    return n.type !== a.Fragment && (s.ref = t ? (0, c.composeRefs)(t, l) : l), a.cloneElement(n, s)
                }
                return a.Children.count(n) > 1 ? a.Children.only(null) : null
            })).displayName = `${i}.SlotClone`, l = o, (s = a.forwardRef((e, t) => {
                let {
                    children: n,
                    ...i
                } = e, o = a.Children.toArray(n), s = o.find(p);
                if (s) {
                    let e = s.props.children,
                        n = o.map(t => t !== s ? t : a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null);
                    return (0, r.jsx)(l, { ...i,
                        ref: t,
                        children: a.isValidElement(e) ? a.cloneElement(e, void 0, n) : null
                    })
                }
                return (0, r.jsx)(l, { ...i,
                    ref: t,
                    children: n
                })
            })).displayName = `${n}.Slot`, s),
            d = a.forwardRef((e, n) => {
                let {
                    asChild: i,
                    ...o
                } = e;
                return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, r.jsx)(i ? u : t, { ...o,
                    ref: n
                })
            });
        return d.displayName = `Primitive.${t}`, { ...e,
            [t]: d
        }
    }, {});

    function h(e) {
        let t = a.useRef(e);
        return a.useEffect(() => {
            t.current = e
        }), a.useMemo(() => (...e) => t.current ? .(...e), [])
    }
    var x = "dismissableLayer.update",
        y = a.createContext({
            layers: new Set,
            layersWithOutsidePointerEventsDisabled: new Set,
            branches: new Set
        }),
        g = a.forwardRef((e, t) => {
            let {
                disableOutsidePointerEvents: i = !1,
                onEscapeKeyDown: o,
                onPointerDownOutside: l,
                onFocusOutside: u,
                onInteractOutside: d,
                onDismiss: f,
                ...p
            } = e, g = a.useContext(y), [b, j] = a.useState(null), E = b ? .ownerDocument ? ? globalThis ? .document, [, R] = a.useState({}), C = (0, c.useComposedRefs)(t, e => j(e)), N = Array.from(g.layers), [S] = [...g.layersWithOutsidePointerEventsDisabled].slice(-1), P = N.indexOf(S), T = b ? N.indexOf(b) : -1, O = g.layersWithOutsidePointerEventsDisabled.size > 0, A = T >= P, L = function(e, t = globalThis ? .document) {
                let n = h(e),
                    r = a.useRef(!1),
                    i = a.useRef(() => {});
                return a.useEffect(() => {
                    let e = e => {
                            if (e.target && !r.current) {
                                let r = function() {
                                        w("dismissableLayer.pointerDownOutside", n, o, {
                                            discrete: !0
                                        })
                                    },
                                    o = {
                                        originalEvent: e
                                    };
                                "touch" === e.pointerType ? (t.removeEventListener("click", i.current), i.current = r, t.addEventListener("click", i.current, {
                                    once: !0
                                })) : r()
                            } else t.removeEventListener("click", i.current);
                            r.current = !1
                        },
                        o = window.setTimeout(() => {
                            t.addEventListener("pointerdown", e)
                        }, 0);
                    return () => {
                        window.clearTimeout(o), t.removeEventListener("pointerdown", e), t.removeEventListener("click", i.current)
                    }
                }, [t, n]), {
                    onPointerDownCapture: () => r.current = !0
                }
            }(e => {
                let t = e.target,
                    n = [...g.branches].some(e => e.contains(t));
                A && !n && (l ? .(e), d ? .(e), e.defaultPrevented || f ? .())
            }, E), D = function(e, t = globalThis ? .document) {
                let n = h(e),
                    r = a.useRef(!1);
                return a.useEffect(() => {
                    let e = e => {
                        e.target && !r.current && w("dismissableLayer.focusOutside", n, {
                            originalEvent: e
                        }, {
                            discrete: !1
                        })
                    };
                    return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
                }, [t, n]), {
                    onFocusCapture: () => r.current = !0,
                    onBlurCapture: () => r.current = !1
                }
            }(e => {
                let t = e.target;
                ![...g.branches].some(e => e.contains(t)) && (u ? .(e), d ? .(e), e.defaultPrevented || f ? .())
            }, E);
            return ! function(e, t = globalThis ? .document) {
                let n = h(e);
                a.useEffect(() => {
                    let e = e => {
                        "Escape" === e.key && n(e)
                    };
                    return t.addEventListener("keydown", e, {
                        capture: !0
                    }), () => t.removeEventListener("keydown", e, {
                        capture: !0
                    })
                }, [n, t])
            }(e => {
                T === g.layers.size - 1 && (o ? .(e), !e.defaultPrevented && f && (e.preventDefault(), f()))
            }, E), a.useEffect(() => {
                if (b) return i && (0 === g.layersWithOutsidePointerEventsDisabled.size && (n = E.body.style.pointerEvents, E.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(b)), g.layers.add(b), v(), () => {
                    i && 1 === g.layersWithOutsidePointerEventsDisabled.size && (E.body.style.pointerEvents = n)
                }
            }, [b, E, i, g]), a.useEffect(() => () => {
                b && (g.layers.delete(b), g.layersWithOutsidePointerEventsDisabled.delete(b), v())
            }, [b, g]), a.useEffect(() => {
                let e = () => R({});
                return document.addEventListener(x, e), () => document.removeEventListener(x, e)
            }, []), (0, r.jsx)(m.div, { ...p,
                ref: C,
                style: {
                    pointerEvents: O ? A ? "auto" : "none" : void 0,
                    ...e.style
                },
                onFocusCapture: s(e.onFocusCapture, D.onFocusCapture),
                onBlurCapture: s(e.onBlurCapture, D.onBlurCapture),
                onPointerDownCapture: s(e.onPointerDownCapture, L.onPointerDownCapture)
            })
        });

    function v() {
        let e = new CustomEvent(x);
        document.dispatchEvent(e)
    }

    function w(e, t, n, {
        discrete: r
    }) {
        let i = n.originalEvent.target,
            o = new CustomEvent(e, {
                bubbles: !1,
                cancelable: !0,
                detail: n
            });
        if (t && i.addEventListener(e, t, {
                once: !0
            }), r) i && d.flushSync(() => i.dispatchEvent(o));
        else i.dispatchEvent(o)
    }
    g.displayName = "DismissableLayer", a.forwardRef((e, t) => {
        let n = a.useContext(y),
            i = a.useRef(null),
            o = (0, c.useComposedRefs)(t, i);
        return a.useEffect(() => {
            let e = i.current;
            if (e) return n.branches.add(e), () => {
                n.branches.delete(e)
            }
        }, [n.branches]), (0, r.jsx)(m.div, { ...e,
            ref: o
        })
    }).displayName = "DismissableLayerBranch";
    var b = globalThis ? .document ? a.useLayoutEffect : () => {},
        j = a[" useId ".trim().toString()] || (() => void 0),
        E = 0;
    let R = ["top", "right", "bottom", "left"],
        C = Math.min,
        N = Math.max,
        S = Math.round,
        P = Math.floor,
        T = e => ({
            x: e,
            y: e
        }),
        O = {
            left: "right",
            right: "left",
            bottom: "top",
            top: "bottom"
        },
        A = {
            start: "end",
            end: "start"
        };

    function L(e, t) {
        return "function" == typeof e ? e(t) : e
    }

    function D(e) {
        return e.split("-")[0]
    }

    function k(e) {
        return e.split("-")[1]
    }

    function _(e) {
        return "x" === e ? "y" : "x"
    }

    function W(e) {
        return "y" === e ? "height" : "width"
    }
    let $ = new Set(["top", "bottom"]);

    function M(e) {
        return $.has(D(e)) ? "y" : "x"
    }

    function I(e) {
        return e.replace(/start|end/g, e => A[e])
    }
    let F = ["left", "right"],
        V = ["right", "left"],
        B = ["top", "bottom"],
        z = ["bottom", "top"];

    function H(e) {
        return e.replace(/left|right|bottom|top/g, e => O[e])
    }

    function U(e) {
        return "number" != typeof e ? {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...e
        } : {
            top: e,
            right: e,
            bottom: e,
            left: e
        }
    }

    function Y(e) {
        let {
            x: t,
            y: n,
            width: r,
            height: i
        } = e;
        return {
            width: r,
            height: i,
            top: n,
            left: t,
            right: t + r,
            bottom: n + i,
            x: t,
            y: n
        }
    }

    function X(e, t, n) {
        let r, {
                reference: i,
                floating: o
            } = e,
            l = M(t),
            a = _(M(t)),
            s = W(a),
            c = D(t),
            u = "y" === l,
            d = i.x + i.width / 2 - o.width / 2,
            f = i.y + i.height / 2 - o.height / 2,
            p = i[s] / 2 - o[s] / 2;
        switch (c) {
            case "top":
                r = {
                    x: d,
                    y: i.y - o.height
                };
                break;
            case "bottom":
                r = {
                    x: d,
                    y: i.y + i.height
                };
                break;
            case "right":
                r = {
                    x: i.x + i.width,
                    y: f
                };
                break;
            case "left":
                r = {
                    x: i.x - o.width,
                    y: f
                };
                break;
            default:
                r = {
                    x: i.x,
                    y: i.y
                }
        }
        switch (k(t)) {
            case "start":
                r[a] -= p * (n && u ? -1 : 1);
                break;
            case "end":
                r[a] += p * (n && u ? -1 : 1)
        }
        return r
    }
    let Z = async (e, t, n) => {
        let {
            placement: r = "bottom",
            strategy: i = "absolute",
            middleware: o = [],
            platform: l
        } = n, a = o.filter(Boolean), s = await (null == l.isRTL ? void 0 : l.isRTL(t)), c = await l.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }), {
            x: u,
            y: d
        } = X(c, r, s), f = r, p = {}, m = 0;
        for (let n = 0; n < a.length; n++) {
            let {
                name: o,
                fn: h
            } = a[n], {
                x: x,
                y: y,
                data: g,
                reset: v
            } = await h({
                x: u,
                y: d,
                initialPlacement: r,
                placement: f,
                strategy: i,
                middlewareData: p,
                rects: c,
                platform: l,
                elements: {
                    reference: e,
                    floating: t
                }
            });
            u = null != x ? x : u, d = null != y ? y : d, p = { ...p,
                [o]: { ...p[o],
                    ...g
                }
            }, v && m <= 50 && (m++, "object" == typeof v && (v.placement && (f = v.placement), v.rects && (c = !0 === v.rects ? await l.getElementRects({
                reference: e,
                floating: t,
                strategy: i
            }) : v.rects), {
                x: u,
                y: d
            } = X(c, f, s)), n = -1)
        }
        return {
            x: u,
            y: d,
            placement: f,
            strategy: i,
            middlewareData: p
        }
    };
    async function G(e, t) {
        var n;
        void 0 === t && (t = {});
        let {
            x: r,
            y: i,
            platform: o,
            rects: l,
            elements: a,
            strategy: s
        } = e, {
            boundary: c = "clippingAncestors",
            rootBoundary: u = "viewport",
            elementContext: d = "floating",
            altBoundary: f = !1,
            padding: p = 0
        } = L(t, e), m = U(p), h = a[f ? "floating" === d ? "reference" : "floating" : d], x = Y(await o.getClippingRect({
            element: null == (n = await (null == o.isElement ? void 0 : o.isElement(h))) || n ? h : h.contextElement || await (null == o.getDocumentElement ? void 0 : o.getDocumentElement(a.floating)),
            boundary: c,
            rootBoundary: u,
            strategy: s
        })), y = "floating" === d ? {
            x: r,
            y: i,
            width: l.floating.width,
            height: l.floating.height
        } : l.reference, g = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(a.floating)), v = await (null == o.isElement ? void 0 : o.isElement(g)) && await (null == o.getScale ? void 0 : o.getScale(g)) || {
            x: 1,
            y: 1
        }, w = Y(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: a,
            rect: y,
            offsetParent: g,
            strategy: s
        }) : y);
        return {
            top: (x.top - w.top + m.top) / v.y,
            bottom: (w.bottom - x.bottom + m.bottom) / v.y,
            left: (x.left - w.left + m.left) / v.x,
            right: (w.right - x.right + m.right) / v.x
        }
    }

    function q(e, t) {
        return {
            top: e.top - t.height,
            right: e.right - t.width,
            bottom: e.bottom - t.height,
            left: e.left - t.width
        }
    }

    function K(e) {
        return R.some(t => e[t] >= 0)
    }
    let J = new Set(["left", "top"]);
    async function Q(e, t) {
        let {
            placement: n,
            platform: r,
            elements: i
        } = e, o = await (null == r.isRTL ? void 0 : r.isRTL(i.floating)), l = D(n), a = k(n), s = "y" === M(n), c = J.has(l) ? -1 : 1, u = o && s ? -1 : 1, d = L(t, e), {
            mainAxis: f,
            crossAxis: p,
            alignmentAxis: m
        } = "number" == typeof d ? {
            mainAxis: d,
            crossAxis: 0,
            alignmentAxis: null
        } : {
            mainAxis: d.mainAxis || 0,
            crossAxis: d.crossAxis || 0,
            alignmentAxis: d.alignmentAxis
        };
        return a && "number" == typeof m && (p = "end" === a ? -1 * m : m), s ? {
            x: p * u,
            y: f * c
        } : {
            x: f * c,
            y: p * u
        }
    }

    function ee() {
        return "u" > typeof window
    }

    function et(e) {
        return ei(e) ? (e.nodeName || "").toLowerCase() : "#document"
    }

    function en(e) {
        var t;
        return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window
    }

    function er(e) {
        var t;
        return null == (t = (ei(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement
    }

    function ei(e) {
        return !!ee() && (e instanceof Node || e instanceof en(e).Node)
    }

    function eo(e) {
        return !!ee() && (e instanceof Element || e instanceof en(e).Element)
    }

    function el(e) {
        return !!ee() && (e instanceof HTMLElement || e instanceof en(e).HTMLElement)
    }

    function ea(e) {
        return !(!ee() || "u" < typeof ShadowRoot) && (e instanceof ShadowRoot || e instanceof en(e).ShadowRoot)
    }
    let es = new Set(["inline", "contents"]);

    function ec(e) {
        let {
            overflow: t,
            overflowX: n,
            overflowY: r,
            display: i
        } = ew(e);
        return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !es.has(i)
    }
    let eu = new Set(["table", "td", "th"]),
        ed = [":popover-open", ":modal"];

    function ef(e) {
        return ed.some(t => {
            try {
                return e.matches(t)
            } catch (e) {
                return !1
            }
        })
    }
    let ep = ["transform", "translate", "scale", "rotate", "perspective"],
        em = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
        eh = ["paint", "layout", "strict", "content"];

    function ex(e) {
        let t = ey(),
            n = eo(e) ? ew(e) : e;
        return ep.some(e => !!n[e] && "none" !== n[e]) || !!n.containerType && "normal" !== n.containerType || !t && !!n.backdropFilter && "none" !== n.backdropFilter || !t && !!n.filter && "none" !== n.filter || em.some(e => (n.willChange || "").includes(e)) || eh.some(e => (n.contain || "").includes(e))
    }

    function ey() {
        return !("u" < typeof CSS) && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")
    }
    let eg = new Set(["html", "body", "#document"]);

    function ev(e) {
        return eg.has(et(e))
    }

    function ew(e) {
        return en(e).getComputedStyle(e)
    }

    function eb(e) {
        return eo(e) ? {
            scrollLeft: e.scrollLeft,
            scrollTop: e.scrollTop
        } : {
            scrollLeft: e.scrollX,
            scrollTop: e.scrollY
        }
    }

    function ej(e) {
        if ("html" === et(e)) return e;
        let t = e.assignedSlot || e.parentNode || ea(e) && e.host || er(e);
        return ea(t) ? t.host : t
    }

    function eE(e, t, n) {
        var r;
        void 0 === t && (t = []), void 0 === n && (n = !0);
        let i = function e(t) {
                let n = ej(t);
                return ev(n) ? t.ownerDocument ? t.ownerDocument.body : t.body : el(n) && ec(n) ? n : e(n)
            }(e),
            o = i === (null == (r = e.ownerDocument) ? void 0 : r.body),
            l = en(i);
        if (o) {
            let e = eR(l);
            return t.concat(l, l.visualViewport || [], ec(i) ? i : [], e && n ? eE(e) : [])
        }
        return t.concat(i, eE(i, [], n))
    }

    function eR(e) {
        return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
    }

    function eC(e) {
        let t = ew(e),
            n = parseFloat(t.width) || 0,
            r = parseFloat(t.height) || 0,
            i = el(e),
            o = i ? e.offsetWidth : n,
            l = i ? e.offsetHeight : r,
            a = S(n) !== o || S(r) !== l;
        return a && (n = o, r = l), {
            width: n,
            height: r,
            $: a
        }
    }

    function eN(e) {
        return eo(e) ? e : e.contextElement
    }

    function eS(e) {
        let t = eN(e);
        if (!el(t)) return T(1);
        let n = t.getBoundingClientRect(),
            {
                width: r,
                height: i,
                $: o
            } = eC(t),
            l = (o ? S(n.width) : n.width) / r,
            a = (o ? S(n.height) : n.height) / i;
        return l && Number.isFinite(l) || (l = 1), a && Number.isFinite(a) || (a = 1), {
            x: l,
            y: a
        }
    }
    let eP = T(0);

    function eT(e) {
        let t = en(e);
        return ey() && t.visualViewport ? {
            x: t.visualViewport.offsetLeft,
            y: t.visualViewport.offsetTop
        } : eP
    }

    function eO(e, t, n, r) {
        var i;
        void 0 === t && (t = !1), void 0 === n && (n = !1);
        let o = e.getBoundingClientRect(),
            l = eN(e),
            a = T(1);
        t && (r ? eo(r) && (a = eS(r)) : a = eS(e));
        let s = (void 0 === (i = n) && (i = !1), r && (!i || r === en(l)) && i) ? eT(l) : T(0),
            c = (o.left + s.x) / a.x,
            u = (o.top + s.y) / a.y,
            d = o.width / a.x,
            f = o.height / a.y;
        if (l) {
            let e = en(l),
                t = r && eo(r) ? en(r) : r,
                n = e,
                i = eR(n);
            for (; i && r && t !== n;) {
                let e = eS(i),
                    t = i.getBoundingClientRect(),
                    r = ew(i),
                    o = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                    l = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
                c *= e.x, u *= e.y, d *= e.x, f *= e.y, c += o, u += l, i = eR(n = en(i))
            }
        }
        return Y({
            width: d,
            height: f,
            x: c,
            y: u
        })
    }

    function eA(e, t) {
        let n = eb(e).scrollLeft;
        return t ? t.left + n : eO(er(e)).left + n
    }

    function eL(e, t) {
        let n = e.getBoundingClientRect();
        return {
            x: n.left + t.scrollLeft - eA(e, n),
            y: n.top + t.scrollTop
        }
    }
    let eD = new Set(["absolute", "fixed"]);

    function ek(e, t, n) {
        var r;
        let i;
        if ("viewport" === t) i = function(e, t) {
            let n = en(e),
                r = er(e),
                i = n.visualViewport,
                o = r.clientWidth,
                l = r.clientHeight,
                a = 0,
                s = 0;
            if (i) {
                o = i.width, l = i.height;
                let e = ey();
                (!e || e && "fixed" === t) && (a = i.offsetLeft, s = i.offsetTop)
            }
            let c = eA(r);
            if (c <= 0) {
                let e = r.ownerDocument,
                    t = e.body,
                    n = getComputedStyle(t),
                    i = "CSS1Compat" === e.compatMode && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0,
                    l = Math.abs(r.clientWidth - t.clientWidth - i);
                l <= 25 && (o -= l)
            } else c <= 25 && (o += c);
            return {
                width: o,
                height: l,
                x: a,
                y: s
            }
        }(e, n);
        else if ("document" === t) {
            let t, n, o, l, a, s, c;
            r = er(e), t = er(r), n = eb(r), o = r.ownerDocument.body, l = N(t.scrollWidth, t.clientWidth, o.scrollWidth, o.clientWidth), a = N(t.scrollHeight, t.clientHeight, o.scrollHeight, o.clientHeight), s = -n.scrollLeft + eA(r), c = -n.scrollTop, "rtl" === ew(o).direction && (s += N(t.clientWidth, o.clientWidth) - l), i = {
                width: l,
                height: a,
                x: s,
                y: c
            }
        } else if (eo(t)) {
            let e, r, o, l, a, s;
            r = (e = eO(t, !0, "fixed" === n)).top + t.clientTop, o = e.left + t.clientLeft, l = el(t) ? eS(t) : T(1), a = t.clientWidth * l.x, s = t.clientHeight * l.y, i = {
                width: a,
                height: s,
                x: o * l.x,
                y: r * l.y
            }
        } else {
            let n = eT(e);
            i = {
                x: t.x - n.x,
                y: t.y - n.y,
                width: t.width,
                height: t.height
            }
        }
        return Y(i)
    }

    function e_(e) {
        return "static" === ew(e).position
    }

    function eW(e, t) {
        if (!el(e) || "fixed" === ew(e).position) return null;
        if (t) return t(e);
        let n = e.offsetParent;
        return er(e) === n && (n = n.ownerDocument.body), n
    }

    function e$(e, t) {
        var n;
        let r = en(e);
        if (ef(e)) return r;
        if (!el(e)) {
            let t = ej(e);
            for (; t && !ev(t);) {
                if (eo(t) && !e_(t)) return t;
                t = ej(t)
            }
            return r
        }
        let i = eW(e, t);
        for (; i && (n = i, eu.has(et(n))) && e_(i);) i = eW(i, t);
        return i && ev(i) && e_(i) && !ex(i) ? r : i || function(e) {
            let t = ej(e);
            for (; el(t) && !ev(t);) {
                if (ex(t)) return t;
                if (ef(t)) break;
                t = ej(t)
            }
            return null
        }(e) || r
    }
    let eM = async function(e) {
            let t = this.getOffsetParent || e$,
                n = this.getDimensions,
                r = await n(e.floating);
            return {
                reference: function(e, t, n) {
                    let r = el(t),
                        i = er(t),
                        o = "fixed" === n,
                        l = eO(e, !0, o, t),
                        a = {
                            scrollLeft: 0,
                            scrollTop: 0
                        },
                        s = T(0);
                    if (r || !r && !o)
                        if (("body" !== et(t) || ec(i)) && (a = eb(t)), r) {
                            let e = eO(t, !0, o, t);
                            s.x = e.x + t.clientLeft, s.y = e.y + t.clientTop
                        } else i && (s.x = eA(i));
                    o && !r && i && (s.x = eA(i));
                    let c = !i || r || o ? T(0) : eL(i, a);
                    return {
                        x: l.left + a.scrollLeft - s.x - c.x,
                        y: l.top + a.scrollTop - s.y - c.y,
                        width: l.width,
                        height: l.height
                    }
                }(e.reference, await t(e.floating), e.strategy),
                floating: {
                    x: 0,
                    y: 0,
                    width: r.width,
                    height: r.height
                }
            }
        },
        eI = {
            convertOffsetParentRelativeRectToViewportRelativeRect: function(e) {
                let {
                    elements: t,
                    rect: n,
                    offsetParent: r,
                    strategy: i
                } = e, o = "fixed" === i, l = er(r), a = !!t && ef(t.floating);
                if (r === l || a && o) return n;
                let s = {
                        scrollLeft: 0,
                        scrollTop: 0
                    },
                    c = T(1),
                    u = T(0),
                    d = el(r);
                if ((d || !d && !o) && (("body" !== et(r) || ec(l)) && (s = eb(r)), el(r))) {
                    let e = eO(r);
                    c = eS(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop
                }
                let f = !l || d || o ? T(0) : eL(l, s);
                return {
                    width: n.width * c.x,
                    height: n.height * c.y,
                    x: n.x * c.x - s.scrollLeft * c.x + u.x + f.x,
                    y: n.y * c.y - s.scrollTop * c.y + u.y + f.y
                }
            },
            getDocumentElement: er,
            getClippingRect: function(e) {
                let {
                    element: t,
                    boundary: n,
                    rootBoundary: r,
                    strategy: i
                } = e, o = [..."clippingAncestors" === n ? ef(t) ? [] : function(e, t) {
                    let n = t.get(e);
                    if (n) return n;
                    let r = eE(e, [], !1).filter(e => eo(e) && "body" !== et(e)),
                        i = null,
                        o = "fixed" === ew(e).position,
                        l = o ? ej(e) : e;
                    for (; eo(l) && !ev(l);) {
                        let t = ew(l),
                            n = ex(l);
                        n || "fixed" !== t.position || (i = null), (o ? !n && !i : !n && "static" === t.position && !!i && eD.has(i.position) || ec(l) && !n && function e(t, n) {
                            let r = ej(t);
                            return !(r === n || !eo(r) || ev(r)) && ("fixed" === ew(r).position || e(r, n))
                        }(e, l)) ? r = r.filter(e => e !== l) : i = t, l = ej(l)
                    }
                    return t.set(e, r), r
                }(t, this._c) : [].concat(n), r], l = o[0], a = o.reduce((e, n) => {
                    let r = ek(t, n, i);
                    return e.top = N(r.top, e.top), e.right = C(r.right, e.right), e.bottom = C(r.bottom, e.bottom), e.left = N(r.left, e.left), e
                }, ek(t, l, i));
                return {
                    width: a.right - a.left,
                    height: a.bottom - a.top,
                    x: a.left,
                    y: a.top
                }
            },
            getOffsetParent: e$,
            getElementRects: eM,
            getClientRects: function(e) {
                return Array.from(e.getClientRects())
            },
            getDimensions: function(e) {
                let {
                    width: t,
                    height: n
                } = eC(e);
                return {
                    width: t,
                    height: n
                }
            },
            getScale: eS,
            isElement: eo,
            isRTL: function(e) {
                return "rtl" === ew(e).direction
            }
        };

    function eF(e, t) {
        return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
    }
    let eV = e => ({
        name: "arrow",
        options: e,
        async fn(t) {
            let {
                x: n,
                y: r,
                placement: i,
                rects: o,
                platform: l,
                elements: a,
                middlewareData: s
            } = t, {
                element: c,
                padding: u = 0
            } = L(e, t) || {};
            if (null == c) return {};
            let d = U(u),
                f = {
                    x: n,
                    y: r
                },
                p = _(M(i)),
                m = W(p),
                h = await l.getDimensions(c),
                x = "y" === p,
                y = x ? "clientHeight" : "clientWidth",
                g = o.reference[m] + o.reference[p] - f[p] - o.floating[m],
                v = f[p] - o.reference[p],
                w = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(c)),
                b = w ? w[y] : 0;
            b && await (null == l.isElement ? void 0 : l.isElement(w)) || (b = a.floating[y] || o.floating[m]);
            let j = b / 2 - h[m] / 2 - 1,
                E = C(d[x ? "top" : "left"], j),
                R = C(d[x ? "bottom" : "right"], j),
                S = b - h[m] - R,
                P = b / 2 - h[m] / 2 + (g / 2 - v / 2),
                T = N(E, C(P, S)),
                O = !s.arrow && null != k(i) && P !== T && o.reference[m] / 2 - (P < E ? E : R) - h[m] / 2 < 0,
                A = O ? P < E ? P - E : P - S : 0;
            return {
                [p]: f[p] + A,
                data: {
                    [p]: T,
                    centerOffset: P - T - A,
                    ...O && {
                        alignmentOffset: A
                    }
                },
                reset: O
            }
        }
    });
    var eB = "u" > typeof document ? a.useLayoutEffect : function() {};

    function ez(e, t) {
        let n, r, i;
        if (e === t) return !0;
        if (typeof e != typeof t) return !1;
        if ("function" == typeof e && e.toString() === t.toString()) return !0;
        if (e && t && "object" == typeof e) {
            if (Array.isArray(e)) {
                if ((n = e.length) !== t.length) return !1;
                for (r = n; 0 != r--;)
                    if (!ez(e[r], t[r])) return !1;
                return !0
            }
            if ((n = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
            for (r = n; 0 != r--;)
                if (!({}).hasOwnProperty.call(t, i[r])) return !1;
            for (r = n; 0 != r--;) {
                let n = i[r];
                if (("_owner" !== n || !e.$$typeof) && !ez(e[n], t[n])) return !1
            }
            return !0
        }
        return e != e && t != t
    }

    function eH(e) {
        return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
    }

    function eU(e, t) {
        let n = eH(e);
        return Math.round(t * n) / n
    }

    function eY(e) {
        let t = a.useRef(e);
        return eB(() => {
            t.current = e
        }), t
    }
    var eX = Symbol("radix.slottable");

    function eZ(e) {
        return a.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === eX
    }
    var eG = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
            var n, i;
            let o, l, s, u = (i = n = `Primitive.${t}`, (o = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...r
                    } = e;
                    if (a.isValidElement(n)) {
                        var i;
                        let e, o, l = (i = n, (o = (e = Object.getOwnPropertyDescriptor(i.props, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.ref : (o = (e = Object.getOwnPropertyDescriptor(i, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref),
                            s = function(e, t) {
                                let n = { ...t
                                };
                                for (let r in t) {
                                    let i = e[r],
                                        o = t[r];
                                    /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
                                        let t = o(...e);
                                        return i(...e), t
                                    } : i && (n[r] = i) : "style" === r ? n[r] = { ...i,
                                        ...o
                                    } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
                                }
                                return { ...e,
                                    ...n
                                }
                            }(r, n.props);
                        return n.type !== a.Fragment && (s.ref = t ? (0, c.composeRefs)(t, l) : l), a.cloneElement(n, s)
                    }
                    return a.Children.count(n) > 1 ? a.Children.only(null) : null
                })).displayName = `${i}.SlotClone`, l = o, (s = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...i
                    } = e, o = a.Children.toArray(n), s = o.find(eZ);
                    if (s) {
                        let e = s.props.children,
                            n = o.map(t => t !== s ? t : a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null);
                        return (0, r.jsx)(l, { ...i,
                            ref: t,
                            children: a.isValidElement(e) ? a.cloneElement(e, void 0, n) : null
                        })
                    }
                    return (0, r.jsx)(l, { ...i,
                        ref: t,
                        children: n
                    })
                })).displayName = `${n}.Slot`, s),
                d = a.forwardRef((e, n) => {
                    let {
                        asChild: i,
                        ...o
                    } = e;
                    return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, r.jsx)(i ? u : t, { ...o,
                        ref: n
                    })
                });
            return d.displayName = `Primitive.${t}`, { ...e,
                [t]: d
            }
        }, {}),
        eq = a.forwardRef((e, t) => {
            let {
                children: n,
                width: i = 10,
                height: o = 5,
                ...l
            } = e;
            return (0, r.jsx)(eG.svg, { ...l,
                ref: t,
                width: i,
                height: o,
                viewBox: "0 0 30 10",
                preserveAspectRatio: "none",
                children: e.asChild ? n : (0, r.jsx)("polygon", {
                    points: "0,0 30,0 15,10"
                })
            })
        });
    eq.displayName = "Arrow";
    var eK = Symbol("radix.slottable");

    function eJ(e) {
        return a.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === eK
    }
    var eQ = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
            var n, i;
            let o, l, s, u = (i = n = `Primitive.${t}`, (o = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...r
                    } = e;
                    if (a.isValidElement(n)) {
                        var i;
                        let e, o, l = (i = n, (o = (e = Object.getOwnPropertyDescriptor(i.props, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.ref : (o = (e = Object.getOwnPropertyDescriptor(i, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref),
                            s = function(e, t) {
                                let n = { ...t
                                };
                                for (let r in t) {
                                    let i = e[r],
                                        o = t[r];
                                    /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
                                        let t = o(...e);
                                        return i(...e), t
                                    } : i && (n[r] = i) : "style" === r ? n[r] = { ...i,
                                        ...o
                                    } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
                                }
                                return { ...e,
                                    ...n
                                }
                            }(r, n.props);
                        return n.type !== a.Fragment && (s.ref = t ? (0, c.composeRefs)(t, l) : l), a.cloneElement(n, s)
                    }
                    return a.Children.count(n) > 1 ? a.Children.only(null) : null
                })).displayName = `${i}.SlotClone`, l = o, (s = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...i
                    } = e, o = a.Children.toArray(n), s = o.find(eJ);
                    if (s) {
                        let e = s.props.children,
                            n = o.map(t => t !== s ? t : a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null);
                        return (0, r.jsx)(l, { ...i,
                            ref: t,
                            children: a.isValidElement(e) ? a.cloneElement(e, void 0, n) : null
                        })
                    }
                    return (0, r.jsx)(l, { ...i,
                        ref: t,
                        children: n
                    })
                })).displayName = `${n}.Slot`, s),
                d = a.forwardRef((e, n) => {
                    let {
                        asChild: i,
                        ...o
                    } = e;
                    return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, r.jsx)(i ? u : t, { ...o,
                        ref: n
                    })
                });
            return d.displayName = `Primitive.${t}`, { ...e,
                [t]: d
            }
        }, {}),
        e0 = "Popper",
        [e1, e2] = u(e0),
        [e4, e5] = e1(e0),
        e6 = e => {
            let {
                __scopePopper: t,
                children: n
            } = e, [i, o] = a.useState(null);
            return (0, r.jsx)(e4, {
                scope: t,
                anchor: i,
                onAnchorChange: o,
                children: n
            })
        };
    e6.displayName = e0;
    var e3 = "PopperAnchor",
        e7 = a.forwardRef((e, t) => {
            let {
                __scopePopper: n,
                virtualRef: i,
                ...o
            } = e, l = e5(e3, n), s = a.useRef(null), u = (0, c.useComposedRefs)(t, s), d = a.useRef(null);
            return a.useEffect(() => {
                let e = d.current;
                d.current = i ? .current || s.current, e !== d.current && l.onAnchorChange(d.current)
            }), i ? null : (0, r.jsx)(eQ.div, { ...o,
                ref: u
            })
        });
    e7.displayName = e3;
    var e8 = "PopperContent",
        [e9, te] = e1(e8),
        tt = a.forwardRef((e, t) => {
            var n, i, o, l, s, u, f, p, m, x, y, g, v;
            let {
                __scopePopper: w,
                side: j = "bottom",
                sideOffset: E = 0,
                align: R = "center",
                alignOffset: S = 0,
                arrowPadding: T = 0,
                avoidCollisions: O = !0,
                collisionBoundary: A = [],
                collisionPadding: $ = 0,
                sticky: U = "partial",
                hideWhenDetached: Y = !1,
                updatePositionStrategy: X = "optimized",
                onPlaced: ee,
                ...et
            } = e, en = e5(e8, w), [ei, eo] = a.useState(null), el = (0, c.useComposedRefs)(t, e => eo(e)), [ea, es] = a.useState(null), ec = function(e) {
                let [t, n] = a.useState(void 0);
                return b(() => {
                    if (e) {
                        n({
                            width: e.offsetWidth,
                            height: e.offsetHeight
                        });
                        let t = new ResizeObserver(t => {
                            let r, i;
                            if (!Array.isArray(t) || !t.length) return;
                            let o = t[0];
                            if ("borderBoxSize" in o) {
                                let e = o.borderBoxSize,
                                    t = Array.isArray(e) ? e[0] : e;
                                r = t.inlineSize, i = t.blockSize
                            } else r = e.offsetWidth, i = e.offsetHeight;
                            n({
                                width: r,
                                height: i
                            })
                        });
                        return t.observe(e, {
                            box: "border-box"
                        }), () => t.unobserve(e)
                    }
                    n(void 0)
                }, [e]), t
            }(ea), eu = ec ? .width ? ? 0, ed = ec ? .height ? ? 0, ef = "number" == typeof $ ? $ : {
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                ...$
            }, ep = Array.isArray(A) ? A : [A], em = ep.length > 0, eh = {
                padding: ef,
                boundary: ep.filter(to),
                altBoundary: em
            }, {
                refs: ex,
                floatingStyles: ey,
                placement: eg,
                isPositioned: ev,
                middlewareData: ew
            } = function(e) {
                void 0 === e && (e = {});
                let {
                    placement: t = "bottom",
                    strategy: n = "absolute",
                    middleware: r = [],
                    platform: i,
                    elements: {
                        reference: o,
                        floating: l
                    } = {},
                    transform: s = !0,
                    whileElementsMounted: c,
                    open: u
                } = e, [f, p] = a.useState({
                    x: 0,
                    y: 0,
                    strategy: n,
                    placement: t,
                    middlewareData: {},
                    isPositioned: !1
                }), [m, h] = a.useState(r);
                ez(m, r) || h(r);
                let [x, y] = a.useState(null), [g, v] = a.useState(null), w = a.useCallback(e => {
                    e !== R.current && (R.current = e, y(e))
                }, []), b = a.useCallback(e => {
                    e !== C.current && (C.current = e, v(e))
                }, []), j = o || x, E = l || g, R = a.useRef(null), C = a.useRef(null), N = a.useRef(f), S = null != c, P = eY(c), T = eY(i), O = eY(u), A = a.useCallback(() => {
                    var e, r;
                    let i, o, l;
                    if (!R.current || !C.current) return;
                    let a = {
                        placement: t,
                        strategy: n,
                        middleware: m
                    };
                    T.current && (a.platform = T.current), (e = R.current, r = C.current, i = new Map, l = { ...(o = {
                            platform: eI,
                            ...a
                        }).platform,
                        _c: i
                    }, Z(e, r, { ...o,
                        platform: l
                    })).then(e => {
                        let t = { ...e,
                            isPositioned: !1 !== O.current
                        };
                        L.current && !ez(N.current, t) && (N.current = t, d.flushSync(() => {
                            p(t)
                        }))
                    })
                }, [m, t, n, T, O]);
                eB(() => {
                    !1 === u && N.current.isPositioned && (N.current.isPositioned = !1, p(e => ({ ...e,
                        isPositioned: !1
                    })))
                }, [u]);
                let L = a.useRef(!1);
                eB(() => (L.current = !0, () => {
                    L.current = !1
                }), []), eB(() => {
                    if (j && (R.current = j), E && (C.current = E), j && E) {
                        if (P.current) return P.current(j, E, A);
                        A()
                    }
                }, [j, E, A, P, S]);
                let D = a.useMemo(() => ({
                        reference: R,
                        floating: C,
                        setReference: w,
                        setFloating: b
                    }), [w, b]),
                    k = a.useMemo(() => ({
                        reference: j,
                        floating: E
                    }), [j, E]),
                    _ = a.useMemo(() => {
                        let e = {
                            position: n,
                            left: 0,
                            top: 0
                        };
                        if (!k.floating) return e;
                        let t = eU(k.floating, f.x),
                            r = eU(k.floating, f.y);
                        return s ? { ...e,
                            transform: "translate(" + t + "px, " + r + "px)",
                            ...eH(k.floating) >= 1.5 && {
                                willChange: "transform"
                            }
                        } : {
                            position: n,
                            left: t,
                            top: r
                        }
                    }, [n, s, k.floating, f.x, f.y]);
                return a.useMemo(() => ({ ...f,
                    update: A,
                    refs: D,
                    elements: k,
                    floatingStyles: _
                }), [f, A, D, k, _])
            }({
                strategy: "fixed",
                placement: j + ("center" !== R ? "-" + R : ""),
                whileElementsMounted: (...e) => (function(e, t, n, r) {
                    let i;
                    void 0 === r && (r = {});
                    let {
                        ancestorScroll: o = !0,
                        ancestorResize: l = !0,
                        elementResize: a = "function" == typeof ResizeObserver,
                        layoutShift: s = "function" == typeof IntersectionObserver,
                        animationFrame: c = !1
                    } = r, u = eN(e), d = o || l ? [...u ? eE(u) : [], ...eE(t)] : [];
                    d.forEach(e => {
                        o && e.addEventListener("scroll", n, {
                            passive: !0
                        }), l && e.addEventListener("resize", n)
                    });
                    let f = u && s ? function(e, t) {
                            let n, r = null,
                                i = er(e);

                            function o() {
                                var e;
                                clearTimeout(n), null == (e = r) || e.disconnect(), r = null
                            }
                            return ! function l(a, s) {
                                void 0 === a && (a = !1), void 0 === s && (s = 1), o();
                                let c = e.getBoundingClientRect(),
                                    {
                                        left: u,
                                        top: d,
                                        width: f,
                                        height: p
                                    } = c;
                                if (a || t(), !f || !p) return;
                                let m = {
                                        rootMargin: -P(d) + "px " + -P(i.clientWidth - (u + f)) + "px " + -P(i.clientHeight - (d + p)) + "px " + -P(u) + "px",
                                        threshold: N(0, C(1, s)) || 1
                                    },
                                    h = !0;

                                function x(t) {
                                    let r = t[0].intersectionRatio;
                                    if (r !== s) {
                                        if (!h) return l();
                                        r ? l(!1, r) : n = setTimeout(() => {
                                            l(!1, 1e-7)
                                        }, 1e3)
                                    }
                                    1 !== r || eF(c, e.getBoundingClientRect()) || l(), h = !1
                                }
                                try {
                                    r = new IntersectionObserver(x, { ...m,
                                        root: i.ownerDocument
                                    })
                                } catch (e) {
                                    r = new IntersectionObserver(x, m)
                                }
                                r.observe(e)
                            }(!0), o
                        }(u, n) : null,
                        p = -1,
                        m = null;
                    a && (m = new ResizeObserver(e => {
                        let [r] = e;
                        r && r.target === u && m && (m.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
                            var e;
                            null == (e = m) || e.observe(t)
                        })), n()
                    }), u && !c && m.observe(u), m.observe(t));
                    let h = c ? eO(e) : null;
                    return c && function t() {
                        let r = eO(e);
                        h && !eF(h, r) && n(), h = r, i = requestAnimationFrame(t)
                    }(), n(), () => {
                        var e;
                        d.forEach(e => {
                            o && e.removeEventListener("scroll", n), l && e.removeEventListener("resize", n)
                        }), null == f || f(), null == (e = m) || e.disconnect(), m = null, c && cancelAnimationFrame(i)
                    }
                })(...e, {
                    animationFrame: "always" === X
                }),
                elements: {
                    reference: en.anchor
                },
                middleware: [{ ...{
                        name: "offset",
                        options: i = n = {
                            mainAxis: E + ed,
                            alignmentAxis: S
                        },
                        async fn(e) {
                            var t, n;
                            let {
                                x: r,
                                y: o,
                                placement: l,
                                middlewareData: a
                            } = e, s = await Q(e, i);
                            return l === (null == (t = a.offset) ? void 0 : t.placement) && null != (n = a.arrow) && n.alignmentOffset ? {} : {
                                x: r + s.x,
                                y: o + s.y,
                                data: { ...s,
                                    placement: l
                                }
                            }
                        }
                    },
                    options: [n, void 0]
                }, O && { ...{
                        name: "shift",
                        options: s = l = {
                            mainAxis: !0,
                            crossAxis: !1,
                            limiter: "partial" === U ? { ...(o = void 0, {
                                    options: o = {},
                                    fn(e) {
                                        let {
                                            x: t,
                                            y: n,
                                            placement: r,
                                            rects: i,
                                            middlewareData: l
                                        } = e, {
                                            offset: a = 0,
                                            mainAxis: s = !0,
                                            crossAxis: c = !0
                                        } = L(o, e), u = {
                                            x: t,
                                            y: n
                                        }, d = M(r), f = _(d), p = u[f], m = u[d], h = L(a, e), x = "number" == typeof h ? {
                                            mainAxis: h,
                                            crossAxis: 0
                                        } : {
                                            mainAxis: 0,
                                            crossAxis: 0,
                                            ...h
                                        };
                                        if (s) {
                                            let e = "y" === f ? "height" : "width",
                                                t = i.reference[f] - i.floating[e] + x.mainAxis,
                                                n = i.reference[f] + i.reference[e] - x.mainAxis;
                                            p < t ? p = t : p > n && (p = n)
                                        }
                                        if (c) {
                                            var y, g;
                                            let e = "y" === f ? "width" : "height",
                                                t = J.has(D(r)),
                                                n = i.reference[d] - i.floating[e] + (t && (null == (y = l.offset) ? void 0 : y[d]) || 0) + (t ? 0 : x.crossAxis),
                                                o = i.reference[d] + i.reference[e] + (t ? 0 : (null == (g = l.offset) ? void 0 : g[d]) || 0) - (t ? x.crossAxis : 0);
                                            m < n ? m = n : m > o && (m = o)
                                        }
                                        return {
                                            [f]: p,
                                            [d]: m
                                        }
                                    }
                                }),
                                options: [void 0, void 0]
                            } : void 0,
                            ...eh
                        },
                        async fn(e) {
                            let {
                                x: t,
                                y: n,
                                placement: r
                            } = e, {
                                mainAxis: i = !0,
                                crossAxis: o = !1,
                                limiter: l = {
                                    fn: e => {
                                        let {
                                            x: t,
                                            y: n
                                        } = e;
                                        return {
                                            x: t,
                                            y: n
                                        }
                                    }
                                },
                                ...a
                            } = L(s, e), c = {
                                x: t,
                                y: n
                            }, u = await G(e, a), d = M(D(r)), f = _(d), p = c[f], m = c[d];
                            if (i) {
                                let e = "y" === f ? "top" : "left",
                                    t = "y" === f ? "bottom" : "right",
                                    n = p + u[e],
                                    r = p - u[t];
                                p = N(n, C(p, r))
                            }
                            if (o) {
                                let e = "y" === d ? "top" : "left",
                                    t = "y" === d ? "bottom" : "right",
                                    n = m + u[e],
                                    r = m - u[t];
                                m = N(n, C(m, r))
                            }
                            let h = l.fn({ ...e,
                                [f]: p,
                                [d]: m
                            });
                            return { ...h,
                                data: {
                                    x: h.x - t,
                                    y: h.y - n,
                                    enabled: {
                                        [f]: i,
                                        [d]: o
                                    }
                                }
                            }
                        }
                    },
                    options: [l, void 0]
                }, O && { ...{
                        name: "flip",
                        options: f = u = { ...eh
                        },
                        async fn(e) {
                            var t, n, r, i, o, l, a, s;
                            let c, u, d, {
                                    placement: p,
                                    middlewareData: m,
                                    rects: h,
                                    initialPlacement: x,
                                    platform: y,
                                    elements: g
                                } = e,
                                {
                                    mainAxis: v = !0,
                                    crossAxis: w = !0,
                                    fallbackPlacements: b,
                                    fallbackStrategy: j = "bestFit",
                                    fallbackAxisSideDirection: E = "none",
                                    flipAlignment: R = !0,
                                    ...C
                                } = L(f, e);
                            if (null != (t = m.arrow) && t.alignmentOffset) return {};
                            let N = D(p),
                                S = M(x),
                                P = D(x) === x,
                                T = await (null == y.isRTL ? void 0 : y.isRTL(g.floating)),
                                O = b || (P || !R ? [H(x)] : (c = H(x), [I(x), c, I(c)])),
                                A = "none" !== E;
                            !b && A && O.push(...(u = k(x), d = function(e, t, n) {
                                switch (e) {
                                    case "top":
                                    case "bottom":
                                        if (n) return t ? V : F;
                                        return t ? F : V;
                                    case "left":
                                    case "right":
                                        return t ? B : z;
                                    default:
                                        return []
                                }
                            }(D(x), "start" === E, T), u && (d = d.map(e => e + "-" + u), R && (d = d.concat(d.map(I)))), d));
                            let $ = [x, ...O],
                                U = await G(e, C),
                                Y = [],
                                X = (null == (n = m.flip) ? void 0 : n.overflows) || [];
                            if (v && Y.push(U[N]), w) {
                                let e, t, n, r, i = (l = p, a = h, void 0 === (s = T) && (s = !1), e = k(l), n = W(t = _(M(l))), r = "x" === t ? e === (s ? "end" : "start") ? "right" : "left" : "start" === e ? "bottom" : "top", a.reference[n] > a.floating[n] && (r = H(r)), [r, H(r)]);
                                Y.push(U[i[0]], U[i[1]])
                            }
                            if (X = [...X, {
                                    placement: p,
                                    overflows: Y
                                }], !Y.every(e => e <= 0)) {
                                let e = ((null == (r = m.flip) ? void 0 : r.index) || 0) + 1,
                                    t = $[e];
                                if (t && ("alignment" !== w || S === M(t) || X.every(e => M(e.placement) !== S || e.overflows[0] > 0))) return {
                                    data: {
                                        index: e,
                                        overflows: X
                                    },
                                    reset: {
                                        placement: t
                                    }
                                };
                                let n = null == (i = X.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : i.placement;
                                if (!n) switch (j) {
                                    case "bestFit":
                                        {
                                            let e = null == (o = X.filter(e => {
                                                if (A) {
                                                    let t = M(e.placement);
                                                    return t === S || "y" === t
                                                }
                                                return !0
                                            }).map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : o[0];e && (n = e);
                                            break
                                        }
                                    case "initialPlacement":
                                        n = x
                                }
                                if (p !== n) return {
                                    reset: {
                                        placement: n
                                    }
                                }
                            }
                            return {}
                        }
                    },
                    options: [u, void 0]
                }, { ...{
                        name: "size",
                        options: m = p = { ...eh,
                            apply: ({
                                elements: e,
                                rects: t,
                                availableWidth: n,
                                availableHeight: r
                            }) => {
                                let {
                                    width: i,
                                    height: o
                                } = t.reference, l = e.floating.style;
                                l.setProperty("--radix-popper-available-width", `${n}px`), l.setProperty("--radix-popper-available-height", `${r}px`), l.setProperty("--radix-popper-anchor-width", `${i}px`), l.setProperty("--radix-popper-anchor-height", `${o}px`)
                            }
                        },
                        async fn(e) {
                            var t, n;
                            let r, i, {
                                    placement: o,
                                    rects: l,
                                    platform: a,
                                    elements: s
                                } = e,
                                {
                                    apply: c = () => {},
                                    ...u
                                } = L(m, e),
                                d = await G(e, u),
                                f = D(o),
                                p = k(o),
                                h = "y" === M(o),
                                {
                                    width: x,
                                    height: y
                                } = l.floating;
                            "top" === f || "bottom" === f ? (r = f, i = p === (await (null == a.isRTL ? void 0 : a.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (i = f, r = "end" === p ? "top" : "bottom");
                            let g = y - d.top - d.bottom,
                                v = x - d.left - d.right,
                                w = C(y - d[r], g),
                                b = C(x - d[i], v),
                                j = !e.middlewareData.shift,
                                E = w,
                                R = b;
                            if (null != (t = e.middlewareData.shift) && t.enabled.x && (R = v), null != (n = e.middlewareData.shift) && n.enabled.y && (E = g), j && !p) {
                                let e = N(d.left, 0),
                                    t = N(d.right, 0),
                                    n = N(d.top, 0),
                                    r = N(d.bottom, 0);
                                h ? R = x - 2 * (0 !== e || 0 !== t ? e + t : N(d.left, d.right)) : E = y - 2 * (0 !== n || 0 !== r ? n + r : N(d.top, d.bottom))
                            }
                            await c({ ...e,
                                availableWidth: R,
                                availableHeight: E
                            });
                            let S = await a.getDimensions(s.floating);
                            return x !== S.width || y !== S.height ? {
                                reset: {
                                    rects: !0
                                }
                            } : {}
                        }
                    },
                    options: [p, void 0]
                }, ea && { ...{
                        name: "arrow",
                        options: y = x = {
                            element: ea,
                            padding: T
                        },
                        fn(e) {
                            let {
                                element: t,
                                padding: n
                            } = "function" == typeof y ? y(e) : y;
                            return t && ({}).hasOwnProperty.call(t, "current") ? null != t.current ? eV({
                                element: t.current,
                                padding: n
                            }).fn(e) : {} : t ? eV({
                                element: t,
                                padding: n
                            }).fn(e) : {}
                        }
                    },
                    options: [x, void 0]
                }, tl({
                    arrowWidth: eu,
                    arrowHeight: ed
                }), Y && { ...{
                        name: "hide",
                        options: v = g = {
                            strategy: "referenceHidden",
                            ...eh
                        },
                        async fn(e) {
                            let {
                                rects: t
                            } = e, {
                                strategy: n = "referenceHidden",
                                ...r
                            } = L(v, e);
                            switch (n) {
                                case "referenceHidden":
                                    {
                                        let n = q(await G(e, { ...r,
                                            elementContext: "reference"
                                        }), t.reference);
                                        return {
                                            data: {
                                                referenceHiddenOffsets: n,
                                                referenceHidden: K(n)
                                            }
                                        }
                                    }
                                case "escaped":
                                    {
                                        let n = q(await G(e, { ...r,
                                            altBoundary: !0
                                        }), t.floating);
                                        return {
                                            data: {
                                                escapedOffsets: n,
                                                escaped: K(n)
                                            }
                                        }
                                    }
                                default:
                                    return {}
                            }
                        }
                    },
                    options: [g, void 0]
                }]
            }), [eb, ej] = ta(eg), eR = h(ee);
            b(() => {
                ev && eR ? .()
            }, [ev, eR]);
            let eC = ew.arrow ? .x,
                eS = ew.arrow ? .y,
                eP = ew.arrow ? .centerOffset !== 0,
                [eT, eA] = a.useState();
            return b(() => {
                ei && eA(window.getComputedStyle(ei).zIndex)
            }, [ei]), (0, r.jsx)("div", {
                ref: ex.setFloating,
                "data-radix-popper-content-wrapper": "",
                style: { ...ey,
                    transform: ev ? ey.transform : "translate(0, -200%)",
                    minWidth: "max-content",
                    zIndex: eT,
                    "--radix-popper-transform-origin": [ew.transformOrigin ? .x, ew.transformOrigin ? .y].join(" "),
                    ...ew.hide ? .referenceHidden && {
                        visibility: "hidden",
                        pointerEvents: "none"
                    }
                },
                dir: e.dir,
                children: (0, r.jsx)(e9, {
                    scope: w,
                    placedSide: eb,
                    onArrowChange: es,
                    arrowX: eC,
                    arrowY: eS,
                    shouldHideArrow: eP,
                    children: (0, r.jsx)(eQ.div, {
                        "data-side": eb,
                        "data-align": ej,
                        ...et,
                        ref: el,
                        style: { ...et.style,
                            animation: ev ? void 0 : "none"
                        }
                    })
                })
            })
        });
    tt.displayName = e8;
    var tn = "PopperArrow",
        tr = {
            top: "bottom",
            right: "left",
            bottom: "top",
            left: "right"
        },
        ti = a.forwardRef(function(e, t) {
            let {
                __scopePopper: n,
                ...i
            } = e, o = te(tn, n), l = tr[o.placedSide];
            return (0, r.jsx)("span", {
                ref: o.onArrowChange,
                style: {
                    position: "absolute",
                    left: o.arrowX,
                    top: o.arrowY,
                    [l]: 0,
                    transformOrigin: {
                        top: "",
                        right: "0 0",
                        bottom: "center 0",
                        left: "100% 0"
                    }[o.placedSide],
                    transform: {
                        top: "translateY(100%)",
                        right: "translateY(50%) rotate(90deg) translateX(-50%)",
                        bottom: "rotate(180deg)",
                        left: "translateY(50%) rotate(-90deg) translateX(50%)"
                    }[o.placedSide],
                    visibility: o.shouldHideArrow ? "hidden" : void 0
                },
                children: (0, r.jsx)(eq, { ...i,
                    ref: t,
                    style: { ...i.style,
                        display: "block"
                    }
                })
            })
        });

    function to(e) {
        return null !== e
    }
    ti.displayName = tn;
    var tl = e => ({
        name: "transformOrigin",
        options: e,
        fn(t) {
            let {
                placement: n,
                rects: r,
                middlewareData: i
            } = t, o = i.arrow ? .centerOffset !== 0, l = o ? 0 : e.arrowWidth, a = o ? 0 : e.arrowHeight, [s, c] = ta(n), u = {
                start: "0%",
                center: "50%",
                end: "100%"
            }[c], d = (i.arrow ? .x ? ? 0) + l / 2, f = (i.arrow ? .y ? ? 0) + a / 2, p = "", m = "";
            return "bottom" === s ? (p = o ? u : `${d}px`, m = `${-a}px`) : "top" === s ? (p = o ? u : `${d}px`, m = `${r.floating.height+a}px`) : "right" === s ? (p = `${-a}px`, m = o ? u : `${f}px`) : "left" === s && (p = `${r.floating.width+a}px`, m = o ? u : `${f}px`), {
                data: {
                    x: p,
                    y: m
                }
            }
        }
    });

    function ta(e) {
        let [t, n = "center"] = e.split("-");
        return [t, n]
    }
    var ts = Symbol("radix.slottable");

    function tc(e) {
        return a.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === ts
    }
    var tu = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
            var n, i;
            let o, l, s, u = (i = n = `Primitive.${t}`, (o = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...r
                    } = e;
                    if (a.isValidElement(n)) {
                        var i;
                        let e, o, l = (i = n, (o = (e = Object.getOwnPropertyDescriptor(i.props, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.ref : (o = (e = Object.getOwnPropertyDescriptor(i, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref),
                            s = function(e, t) {
                                let n = { ...t
                                };
                                for (let r in t) {
                                    let i = e[r],
                                        o = t[r];
                                    /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
                                        let t = o(...e);
                                        return i(...e), t
                                    } : i && (n[r] = i) : "style" === r ? n[r] = { ...i,
                                        ...o
                                    } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
                                }
                                return { ...e,
                                    ...n
                                }
                            }(r, n.props);
                        return n.type !== a.Fragment && (s.ref = t ? (0, c.composeRefs)(t, l) : l), a.cloneElement(n, s)
                    }
                    return a.Children.count(n) > 1 ? a.Children.only(null) : null
                })).displayName = `${i}.SlotClone`, l = o, (s = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...i
                    } = e, o = a.Children.toArray(n), s = o.find(tc);
                    if (s) {
                        let e = s.props.children,
                            n = o.map(t => t !== s ? t : a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null);
                        return (0, r.jsx)(l, { ...i,
                            ref: t,
                            children: a.isValidElement(e) ? a.cloneElement(e, void 0, n) : null
                        })
                    }
                    return (0, r.jsx)(l, { ...i,
                        ref: t,
                        children: n
                    })
                })).displayName = `${n}.Slot`, s),
                d = a.forwardRef((e, n) => {
                    let {
                        asChild: i,
                        ...o
                    } = e;
                    return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, r.jsx)(i ? u : t, { ...o,
                        ref: n
                    })
                });
            return d.displayName = `Primitive.${t}`, { ...e,
                [t]: d
            }
        }, {}),
        td = a.forwardRef((e, t) => {
            let {
                container: n,
                ...i
            } = e, [o, l] = a.useState(!1);
            b(() => l(!0), []);
            let s = n || o && globalThis ? .document ? .body;
            return s ? d.default.createPortal((0, r.jsx)(tu.div, { ...i,
                ref: t
            }), s) : null
        });
    td.displayName = "Portal";
    var tf = e => {
        var t;
        let n, r, {
                present: i,
                children: o
            } = e,
            l = function(e) {
                var t, n;
                let [r, i] = a.useState(), o = a.useRef(null), l = a.useRef(e), s = a.useRef("none"), [c, u] = (t = e ? "mounted" : "unmounted", n = {
                    mounted: {
                        UNMOUNT: "unmounted",
                        ANIMATION_OUT: "unmountSuspended"
                    },
                    unmountSuspended: {
                        MOUNT: "mounted",
                        ANIMATION_END: "unmounted"
                    },
                    unmounted: {
                        MOUNT: "mounted"
                    }
                }, a.useReducer((e, t) => n[e][t] ? ? e, t));
                return a.useEffect(() => {
                    let e = tp(o.current);
                    s.current = "mounted" === c ? e : "none"
                }, [c]), b(() => {
                    let t = o.current,
                        n = l.current;
                    if (n !== e) {
                        let r = s.current,
                            i = tp(t);
                        e ? u("MOUNT") : "none" === i || t ? .display === "none" ? u("UNMOUNT") : n && r !== i ? u("ANIMATION_OUT") : u("UNMOUNT"), l.current = e
                    }
                }, [e, u]), b(() => {
                    if (r) {
                        let e, t = r.ownerDocument.defaultView ? ? window,
                            n = n => {
                                let i = tp(o.current).includes(CSS.escape(n.animationName));
                                if (n.target === r && i && (u("ANIMATION_END"), !l.current)) {
                                    let n = r.style.animationFillMode;
                                    r.style.animationFillMode = "forwards", e = t.setTimeout(() => {
                                        "forwards" === r.style.animationFillMode && (r.style.animationFillMode = n)
                                    })
                                }
                            },
                            i = e => {
                                e.target === r && (s.current = tp(o.current))
                            };
                        return r.addEventListener("animationstart", i), r.addEventListener("animationcancel", n), r.addEventListener("animationend", n), () => {
                            t.clearTimeout(e), r.removeEventListener("animationstart", i), r.removeEventListener("animationcancel", n), r.removeEventListener("animationend", n)
                        }
                    }
                    u("ANIMATION_END")
                }, [r, u]), {
                    isPresent: ["mounted", "unmountSuspended"].includes(c),
                    ref: a.useCallback(e => {
                        o.current = e ? getComputedStyle(e) : null, i(e)
                    }, [])
                }
            }(i),
            s = "function" == typeof o ? o({
                present: l.isPresent
            }) : a.Children.only(o),
            u = (0, c.useComposedRefs)(l.ref, (t = s, (r = (n = Object.getOwnPropertyDescriptor(t.props, "ref") ? .get) && "isReactWarning" in n && n.isReactWarning) ? t.ref : (r = (n = Object.getOwnPropertyDescriptor(t, "ref") ? .get) && "isReactWarning" in n && n.isReactWarning) ? t.props.ref : t.props.ref || t.ref));
        return "function" == typeof o || l.isPresent ? a.cloneElement(s, {
            ref: u
        }) : null
    };

    function tp(e) {
        return e ? .animationName || "none"
    }
    tf.displayName = "Presence";
    var tm = Symbol("radix.slottable");

    function th(e) {
        return a.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === tm
    }
    var tx = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
        var n, i;
        let o, l, s, u = (i = n = `Primitive.${t}`, (o = a.forwardRef((e, t) => {
                let {
                    children: n,
                    ...r
                } = e;
                if (a.isValidElement(n)) {
                    var i;
                    let e, o, l = (i = n, (o = (e = Object.getOwnPropertyDescriptor(i.props, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.ref : (o = (e = Object.getOwnPropertyDescriptor(i, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref),
                        s = function(e, t) {
                            let n = { ...t
                            };
                            for (let r in t) {
                                let i = e[r],
                                    o = t[r];
                                /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
                                    let t = o(...e);
                                    return i(...e), t
                                } : i && (n[r] = i) : "style" === r ? n[r] = { ...i,
                                    ...o
                                } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
                            }
                            return { ...e,
                                ...n
                            }
                        }(r, n.props);
                    return n.type !== a.Fragment && (s.ref = t ? (0, c.composeRefs)(t, l) : l), a.cloneElement(n, s)
                }
                return a.Children.count(n) > 1 ? a.Children.only(null) : null
            })).displayName = `${i}.SlotClone`, l = o, (s = a.forwardRef((e, t) => {
                let {
                    children: n,
                    ...i
                } = e, o = a.Children.toArray(n), s = o.find(th);
                if (s) {
                    let e = s.props.children,
                        n = o.map(t => t !== s ? t : a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null);
                    return (0, r.jsx)(l, { ...i,
                        ref: t,
                        children: a.isValidElement(e) ? a.cloneElement(e, void 0, n) : null
                    })
                }
                return (0, r.jsx)(l, { ...i,
                    ref: t,
                    children: n
                })
            })).displayName = `${n}.Slot`, s),
            d = a.forwardRef((e, n) => {
                let {
                    asChild: i,
                    ...o
                } = e;
                return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, r.jsx)(i ? u : t, { ...o,
                    ref: n
                })
            });
        return d.displayName = `Primitive.${t}`, { ...e,
            [t]: d
        }
    }, {});
    a[" useEffectEvent ".trim().toString()], a[" useInsertionEffect ".trim().toString()];
    var ty = a[" useInsertionEffect ".trim().toString()] || b;
    Symbol("RADIX:SYNC_STATE");
    var tg = Symbol("radix.slottable");

    function tv(e) {
        return a.isValidElement(e) && "function" == typeof e.type && "__radixId" in e.type && e.type.__radixId === tg
    }
    var tw = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
            var n, i;
            let o, l, s, u = (i = n = `Primitive.${t}`, (o = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...r
                    } = e;
                    if (a.isValidElement(n)) {
                        var i;
                        let e, o, l = (i = n, (o = (e = Object.getOwnPropertyDescriptor(i.props, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.ref : (o = (e = Object.getOwnPropertyDescriptor(i, "ref") ? .get) && "isReactWarning" in e && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref),
                            s = function(e, t) {
                                let n = { ...t
                                };
                                for (let r in t) {
                                    let i = e[r],
                                        o = t[r];
                                    /^on[A-Z]/.test(r) ? i && o ? n[r] = (...e) => {
                                        let t = o(...e);
                                        return i(...e), t
                                    } : i && (n[r] = i) : "style" === r ? n[r] = { ...i,
                                        ...o
                                    } : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "))
                                }
                                return { ...e,
                                    ...n
                                }
                            }(r, n.props);
                        return n.type !== a.Fragment && (s.ref = t ? (0, c.composeRefs)(t, l) : l), a.cloneElement(n, s)
                    }
                    return a.Children.count(n) > 1 ? a.Children.only(null) : null
                })).displayName = `${i}.SlotClone`, l = o, (s = a.forwardRef((e, t) => {
                    let {
                        children: n,
                        ...i
                    } = e, o = a.Children.toArray(n), s = o.find(tv);
                    if (s) {
                        let e = s.props.children,
                            n = o.map(t => t !== s ? t : a.Children.count(e) > 1 ? a.Children.only(null) : a.isValidElement(e) ? e.props.children : null);
                        return (0, r.jsx)(l, { ...i,
                            ref: t,
                            children: a.isValidElement(e) ? a.cloneElement(e, void 0, n) : null
                        })
                    }
                    return (0, r.jsx)(l, { ...i,
                        ref: t,
                        children: n
                    })
                })).displayName = `${n}.Slot`, s),
                d = a.forwardRef((e, n) => {
                    let {
                        asChild: i,
                        ...o
                    } = e;
                    return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, r.jsx)(i ? u : t, { ...o,
                        ref: n
                    })
                });
            return d.displayName = `Primitive.${t}`, { ...e,
                [t]: d
            }
        }, {}),
        tb = Object.freeze({
            position: "absolute",
            border: 0,
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
            wordWrap: "normal"
        }),
        tj = a.forwardRef((e, t) => (0, r.jsx)(tw.span, { ...e,
            ref: t,
            style: { ...tb,
                ...e.style
            }
        }));
    tj.displayName = "VisuallyHidden";
    var [tE, tR] = u("Tooltip", [e2]), tC = e2(), tN = "TooltipProvider", tS = "tooltip.open", [tP, tT] = tE(tN), tO = e => {
        let {
            __scopeTooltip: t,
            delayDuration: n = 700,
            skipDelayDuration: i = 300,
            disableHoverableContent: o = !1,
            children: l
        } = e, s = a.useRef(!0), c = a.useRef(!1), u = a.useRef(0);
        return a.useEffect(() => {
            let e = u.current;
            return () => window.clearTimeout(e)
        }, []), (0, r.jsx)(tP, {
            scope: t,
            isOpenDelayedRef: s,
            delayDuration: n,
            onOpen: a.useCallback(() => {
                window.clearTimeout(u.current), s.current = !1
            }, []),
            onClose: a.useCallback(() => {
                window.clearTimeout(u.current), u.current = window.setTimeout(() => s.current = !0, i)
            }, [i]),
            isPointerInTransitRef: c,
            onPointerInTransitChange: a.useCallback(e => {
                c.current = e
            }, []),
            disableHoverableContent: o,
            children: l
        })
    };
    tO.displayName = tN;
    var tA = "Tooltip",
        [tL, tD] = tE(tA),
        tk = e => {
            let {
                __scopeTooltip: t,
                children: n,
                open: i,
                defaultOpen: o,
                onOpenChange: l,
                disableHoverableContent: s,
                delayDuration: c
            } = e, u = tT(tA, e.__scopeTooltip), d = tC(t), [f, p] = a.useState(null), m = function(e) {
                let [t, n] = a.useState(j());
                return b(() => {
                    n(e => e ? ? String(E++))
                }, [void 0]), t ? `radix-${t}` : ""
            }(), h = a.useRef(0), x = s ? ? u.disableHoverableContent, y = c ? ? u.delayDuration, g = a.useRef(!1), [v, w] = function({
                prop: e,
                defaultProp: t,
                onChange: n = () => {},
                caller: r
            }) {
                let [i, o, l] = function({
                    defaultProp: e,
                    onChange: t
                }) {
                    let [n, r] = a.useState(e), i = a.useRef(n), o = a.useRef(t);
                    return ty(() => {
                        o.current = t
                    }, [t]), a.useEffect(() => {
                        i.current !== n && (o.current ? .(n), i.current = n)
                    }, [n, i]), [n, r, o]
                }({
                    defaultProp: t,
                    onChange: n
                }), s = void 0 !== e, c = s ? e : i; {
                    let t = a.useRef(void 0 !== e);
                    a.useEffect(() => {
                        let e = t.current;
                        if (e !== s) {
                            let t = s ? "controlled" : "uncontrolled";
                            console.warn(`${r} is changing from ${e?"controlled":"uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`)
                        }
                        t.current = s
                    }, [s, r])
                }
                return [c, a.useCallback(t => {
                    if (s) {
                        let n = "function" == typeof t ? t(e) : t;
                        n !== e && l.current ? .(n)
                    } else o(t)
                }, [s, e, o, l])]
            }({
                prop: i,
                defaultProp: o ? ? !1,
                onChange: e => {
                    e ? (u.onOpen(), document.dispatchEvent(new CustomEvent(tS))) : u.onClose(), l ? .(e)
                },
                caller: tA
            }), R = a.useMemo(() => v ? g.current ? "delayed-open" : "instant-open" : "closed", [v]), C = a.useCallback(() => {
                window.clearTimeout(h.current), h.current = 0, g.current = !1, w(!0)
            }, [w]), N = a.useCallback(() => {
                window.clearTimeout(h.current), h.current = 0, w(!1)
            }, [w]), S = a.useCallback(() => {
                window.clearTimeout(h.current), h.current = window.setTimeout(() => {
                    g.current = !0, w(!0), h.current = 0
                }, y)
            }, [y, w]);
            return a.useEffect(() => () => {
                h.current && (window.clearTimeout(h.current), h.current = 0)
            }, []), (0, r.jsx)(e6, { ...d,
                children: (0, r.jsx)(tL, {
                    scope: t,
                    contentId: m,
                    open: v,
                    stateAttribute: R,
                    trigger: f,
                    onTriggerChange: p,
                    onTriggerEnter: a.useCallback(() => {
                        u.isOpenDelayedRef.current ? S() : C()
                    }, [u.isOpenDelayedRef, S, C]),
                    onTriggerLeave: a.useCallback(() => {
                        x ? N() : (window.clearTimeout(h.current), h.current = 0)
                    }, [N, x]),
                    onOpen: C,
                    onClose: N,
                    disableHoverableContent: x,
                    children: n
                })
            })
        };
    tk.displayName = tA;
    var t_ = "TooltipTrigger",
        tW = a.forwardRef((e, t) => {
            let {
                __scopeTooltip: n,
                ...i
            } = e, o = tD(t_, n), l = tT(t_, n), u = tC(n), d = a.useRef(null), f = (0, c.useComposedRefs)(t, d, o.onTriggerChange), p = a.useRef(!1), m = a.useRef(!1), h = a.useCallback(() => p.current = !1, []);
            return a.useEffect(() => () => document.removeEventListener("pointerup", h), [h]), (0, r.jsx)(e7, {
                asChild: !0,
                ...u,
                children: (0, r.jsx)(tx.button, {
                    "aria-describedby": o.open ? o.contentId : void 0,
                    "data-state": o.stateAttribute,
                    ...i,
                    ref: f,
                    onPointerMove: s(e.onPointerMove, e => {
                        "touch" !== e.pointerType && (m.current || l.isPointerInTransitRef.current || (o.onTriggerEnter(), m.current = !0))
                    }),
                    onPointerLeave: s(e.onPointerLeave, () => {
                        o.onTriggerLeave(), m.current = !1
                    }),
                    onPointerDown: s(e.onPointerDown, () => {
                        o.open && o.onClose(), p.current = !0, document.addEventListener("pointerup", h, {
                            once: !0
                        })
                    }),
                    onFocus: s(e.onFocus, () => {
                        p.current || o.onOpen()
                    }),
                    onBlur: s(e.onBlur, o.onClose),
                    onClick: s(e.onClick, o.onClose)
                })
            })
        });
    tW.displayName = t_;
    var t$ = "TooltipPortal",
        [tM, tI] = tE(t$, {
            forceMount: void 0
        }),
        tF = e => {
            let {
                __scopeTooltip: t,
                forceMount: n,
                children: i,
                container: o
            } = e, l = tD(t$, t);
            return (0, r.jsx)(tM, {
                scope: t,
                forceMount: n,
                children: (0, r.jsx)(tf, {
                    present: n || l.open,
                    children: (0, r.jsx)(td, {
                        asChild: !0,
                        container: o,
                        children: i
                    })
                })
            })
        };
    tF.displayName = t$;
    var tV = "TooltipContent",
        tB = a.forwardRef((e, t) => {
            let n = tI(tV, e.__scopeTooltip),
                {
                    forceMount: i = n.forceMount,
                    side: o = "top",
                    ...l
                } = e,
                a = tD(tV, e.__scopeTooltip);
            return (0, r.jsx)(tf, {
                present: i || a.open,
                children: a.disableHoverableContent ? (0, r.jsx)(tX, {
                    side: o,
                    ...l,
                    ref: t
                }) : (0, r.jsx)(tz, {
                    side: o,
                    ...l,
                    ref: t
                })
            })
        }),
        tz = a.forwardRef((e, t) => {
            let n = tD(tV, e.__scopeTooltip),
                i = tT(tV, e.__scopeTooltip),
                o = a.useRef(null),
                l = (0, c.useComposedRefs)(t, o),
                [s, u] = a.useState(null),
                {
                    trigger: d,
                    onClose: f
                } = n,
                p = o.current,
                {
                    onPointerInTransitChange: m
                } = i,
                h = a.useCallback(() => {
                    u(null), m(!1)
                }, [m]),
                x = a.useCallback((e, t) => {
                    let n, r = e.currentTarget,
                        i = {
                            x: e.clientX,
                            y: e.clientY
                        },
                        o = function(e, t) {
                            let n = Math.abs(t.top - e.y),
                                r = Math.abs(t.bottom - e.y),
                                i = Math.abs(t.right - e.x),
                                o = Math.abs(t.left - e.x);
                            switch (Math.min(n, r, i, o)) {
                                case o:
                                    return "left";
                                case i:
                                    return "right";
                                case n:
                                    return "top";
                                case r:
                                    return "bottom";
                                default:
                                    throw Error("unreachable")
                            }
                        }(i, r.getBoundingClientRect());
                    u(((n = [... function(e, t, n = 5) {
                        let r = [];
                        switch (t) {
                            case "top":
                                r.push({
                                    x: e.x - n,
                                    y: e.y + n
                                }, {
                                    x: e.x + n,
                                    y: e.y + n
                                });
                                break;
                            case "bottom":
                                r.push({
                                    x: e.x - n,
                                    y: e.y - n
                                }, {
                                    x: e.x + n,
                                    y: e.y - n
                                });
                                break;
                            case "left":
                                r.push({
                                    x: e.x + n,
                                    y: e.y - n
                                }, {
                                    x: e.x + n,
                                    y: e.y + n
                                });
                                break;
                            case "right":
                                r.push({
                                    x: e.x - n,
                                    y: e.y - n
                                }, {
                                    x: e.x - n,
                                    y: e.y + n
                                })
                        }
                        return r
                    }(i, o), ... function(e) {
                        let {
                            top: t,
                            right: n,
                            bottom: r,
                            left: i
                        } = e;
                        return [{
                            x: i,
                            y: t
                        }, {
                            x: n,
                            y: t
                        }, {
                            x: n,
                            y: r
                        }, {
                            x: i,
                            y: r
                        }]
                    }(t.getBoundingClientRect())].slice()).sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : 1 * !!(e.y > t.y)), function(e) {
                        if (e.length <= 1) return e.slice();
                        let t = [];
                        for (let n = 0; n < e.length; n++) {
                            let r = e[n];
                            for (; t.length >= 2;) {
                                let e = t[t.length - 1],
                                    n = t[t.length - 2];
                                if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
                                else break
                            }
                            t.push(r)
                        }
                        t.pop();
                        let n = [];
                        for (let t = e.length - 1; t >= 0; t--) {
                            let r = e[t];
                            for (; n.length >= 2;) {
                                let e = n[n.length - 1],
                                    t = n[n.length - 2];
                                if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
                                else break
                            }
                            n.push(r)
                        }
                        return (n.pop(), 1 === t.length && 1 === n.length && t[0].x === n[0].x && t[0].y === n[0].y) ? t : t.concat(n)
                    }(n))), m(!0)
                }, [m]);
            return a.useEffect(() => () => h(), [h]), a.useEffect(() => {
                if (d && p) {
                    let e = e => x(e, p),
                        t = e => x(e, d);
                    return d.addEventListener("pointerleave", e), p.addEventListener("pointerleave", t), () => {
                        d.removeEventListener("pointerleave", e), p.removeEventListener("pointerleave", t)
                    }
                }
            }, [d, p, x, h]), a.useEffect(() => {
                if (s) {
                    let e = e => {
                        let t = e.target,
                            n = {
                                x: e.clientX,
                                y: e.clientY
                            },
                            r = d ? .contains(t) || p ? .contains(t),
                            i = ! function(e, t) {
                                let {
                                    x: n,
                                    y: r
                                } = e, i = !1;
                                for (let e = 0, o = t.length - 1; e < t.length; o = e++) {
                                    let l = t[e],
                                        a = t[o],
                                        s = l.x,
                                        c = l.y,
                                        u = a.x,
                                        d = a.y;
                                    c > r != d > r && n < (u - s) * (r - c) / (d - c) + s && (i = !i)
                                }
                                return i
                            }(n, s);
                        r ? h() : i && (h(), f())
                    };
                    return document.addEventListener("pointermove", e), () => document.removeEventListener("pointermove", e)
                }
            }, [d, p, s, f, h]), (0, r.jsx)(tX, { ...e,
                ref: l
            })
        }),
        [tH, tU] = tE(tA, {
            isInside: !1
        }),
        tY = ((t = ({
            children: e
        }) => (0, r.jsx)(r.Fragment, {
            children: e
        })).displayName = "TooltipContent.Slottable", t.__radixId = tm, t),
        tX = a.forwardRef((e, t) => {
            let {
                __scopeTooltip: n,
                children: i,
                "aria-label": o,
                onEscapeKeyDown: l,
                onPointerDownOutside: s,
                ...c
            } = e, u = tD(tV, n), d = tC(n), {
                onClose: f
            } = u;
            return a.useEffect(() => (document.addEventListener(tS, f), () => document.removeEventListener(tS, f)), [f]), a.useEffect(() => {
                if (u.trigger) {
                    let e = e => {
                        let t = e.target;
                        t ? .contains(u.trigger) && f()
                    };
                    return window.addEventListener("scroll", e, {
                        capture: !0
                    }), () => window.removeEventListener("scroll", e, {
                        capture: !0
                    })
                }
            }, [u.trigger, f]), (0, r.jsx)(g, {
                asChild: !0,
                disableOutsidePointerEvents: !1,
                onEscapeKeyDown: l,
                onPointerDownOutside: s,
                onFocusOutside: e => e.preventDefault(),
                onDismiss: f,
                children: (0, r.jsxs)(tt, {
                    "data-state": u.stateAttribute,
                    ...d,
                    ...c,
                    ref: t,
                    style: { ...c.style,
                        "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                        "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                        "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                        "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                        "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                    },
                    children: [(0, r.jsx)(tY, {
                        children: i
                    }), (0, r.jsx)(tH, {
                        scope: n,
                        isInside: !0,
                        children: (0, r.jsx)(tj, {
                            id: u.contentId,
                            role: "tooltip",
                            children: o || i
                        })
                    })]
                })
            })
        });
    tB.displayName = tV;
    var tZ = "TooltipArrow";
    a.forwardRef((e, t) => {
        let {
            __scopeTooltip: n,
            ...i
        } = e, o = tC(n);
        return tU(tZ, n).isInside ? null : (0, r.jsx)(ti, { ...o,
            ...i,
            ref: t
        })
    }).displayName = tZ;
    var tG = e.i(975157);
    let tq = a.forwardRef(({
        className: e,
        sideOffset: t = 4,
        ...n
    }, i) => (0, r.jsx)(tF, {
        children: (0, r.jsx)(tB, {
            ref: i,
            sideOffset: t,
            className: (0, tG.cn)("bg-slate border border-greptile-green text-white font-mono text-[10px] [&_p]:text-[10px] [&_p]:m-0 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 overflow-hidden px-2 py-1 shadow-md", e),
            ...n
        })
    }));
    tq.displayName = tB.displayName, e.i(362411);
    var tK = e.i(412409);
    let tJ = ["Unlimited Repositories"],
        tQ = ["Unlimited Users", "Create custom rules", "Connect unlimited external apps"],
        t0 = ["Option to self-host in your own infrastructure", "Security and compliance", "SSO/SAML", "GitHub Enterprise support", "Dedicated Slack channel for support", "Custom invoicing and payment terms", "Custom DPA and terms of service"];

    function t1({
        feature: e
    }) {
        return (0, r.jsxs)("div", {
            className: "flex items-center gap-2 py-0.5",
            children: [(0, r.jsx)(l.Icon, {
                name: "Check",
                size: "sm",
                className: "text-slate shrink-0"
            }), (0, r.jsx)("span", {
                className: "text-sm text-slate",
                children: e
            })]
        })
    }

    function t2() {
        return (0, r.jsxs)("div", {
            className: "space-y-0.5",
            children: [tJ.map(e => (0, r.jsx)(t1, {
                feature: e
            }, e)), (0, r.jsxs)("div", {
                className: "flex items-start gap-2 py-0.5",
                children: [(0, r.jsx)(l.Icon, {
                    name: "Check",
                    size: "sm",
                    className: "text-slate shrink-0 mt-0.5"
                }), (0, r.jsxs)("div", {
                    children: [(0, r.jsx)("p", {
                        className: "text-sm text-slate",
                        children: "50 code reviews included per seat"
                    }), (0, r.jsx)("p", {
                        className: "text-sm text-slate",
                        children: "$1 per additional code review"
                    })]
                })]
            }), tQ.map(e => (0, r.jsx)(t1, {
                feature: e
            }, e))]
        })
    }

    function t4() {
        return (0, r.jsx)("div", {
            className: "space-y-0.5",
            children: t0.map(e => (0, r.jsx)(t1, {
                feature: e
            }, e))
        })
    }

    function t5() {
        return (0, r.jsxs)("section", {
            className: "relative text-slate",
            children: [(0, r.jsx)("div", {
                className: "absolute left-0 inset-y-0 pointer-events-none z-[1] hidden md:flex",
                style: {
                    gap: 32
                },
                "aria-hidden": "true",
                children: Array.from({
                    length: 6
                }, (e, t) => ({
                    key: `range-6-${t}`,
                    index: t
                })).map(({
                    key: e
                }) => (0, r.jsx)("div", {
                    className: "h-full border-l border-dashed border-slate/10"
                }, e))
            }), (0, r.jsx)("div", {
                className: "absolute right-0 inset-y-0 pointer-events-none z-[1] hidden md:flex flex-row-reverse",
                style: {
                    gap: 32
                },
                "aria-hidden": "true",
                children: Array.from({
                    length: 6
                }, (e, t) => ({
                    key: `range-6-${t}`,
                    index: t
                })).map(({
                    key: e
                }) => (0, r.jsx)("div", {
                    className: "h-full border-l border-dashed border-slate/10"
                }, e))
            }), (0, r.jsxs)("div", {
                className: "relative z-[2] mx-4 md:hidden flex flex-col gap-6",
                children: [(0, r.jsxs)("div", {
                    className: "border border-dashed border-slate/20",
                    children: [(0, r.jsxs)("div", {
                        className: "py-8 px-4 text-center text-slate",
                        children: [(0, r.jsx)("span", {
                            className: "font-space-mono text-xs tracking-widest uppercase text-slate",
                            children: "[ Pro Plan ]"
                        }), (0, r.jsxs)("div", {
                            className: "flex items-baseline justify-center gap-1 mt-2",
                            children: [(0, r.jsx)("h2", {
                                children: "$30"
                            }), (0, r.jsx)(tO, {
                                delayDuration: 0,
                                children: (0, r.jsxs)(tk, {
                                    children: [(0, r.jsx)(tW, {
                                        asChild: !0,
                                        children: (0, r.jsxs)("span", {
                                            className: "text-sm font-mono cursor-help flex items-center gap-1",
                                            children: ["/seat/month", (0, r.jsx)(l.Icon, {
                                                name: "Info",
                                                size: "sm"
                                            })]
                                        })
                                    }), (0, r.jsx)(tq, {
                                        children: (0, r.jsx)("p", {
                                            className: "text-sm font-mono",
                                            children: "A seat is any developer who has gotten a review done by Greptile in that billing period."
                                        })
                                    })]
                                })
                            })]
                        })]
                    }), (0, r.jsx)("div", {
                        className: "border-t border-dashed border-slate/20 py-6 px-4 text-slate",
                        children: (0, r.jsx)(t2, {})
                    }), (0, r.jsx)("div", {
                        className: "border-t border-dashed border-slate/20 py-6 px-4 flex justify-center text-slate",
                        children: (0, r.jsx)(o.Button, {
                            variant: "outline",
                            size: "sm",
                            className: "btn-hex !border-greptile-green !bg-greptile-green !text-black",
                            asChild: !0,
                            children: (0, r.jsx)(i.default, {
                                href: "https://app.greptile.com/signup",
                                target: "_blank",
                                children: "Start 14 day free trial"
                            })
                        })
                    })]
                }), (0, r.jsxs)("div", {
                    className: "border border-dashed border-slate/20",
                    children: [(0, r.jsxs)("div", {
                        className: "py-8 px-4 text-center text-slate",
                        children: [(0, r.jsx)("span", {
                            className: "font-space-mono text-xs tracking-widest uppercase text-slate",
                            children: "[ Enterprise Plan ]"
                        }), (0, r.jsx)("div", {
                            className: "mt-2",
                            children: (0, r.jsx)("h2", {
                                children: "Custom"
                            })
                        })]
                    }), (0, r.jsx)("div", {
                        className: "border-t border-dashed border-slate/20 py-6 px-4 text-slate",
                        children: (0, r.jsx)(t4, {})
                    }), (0, r.jsx)("div", {
                        className: "border-t border-dashed border-slate/20 py-6 px-4 flex justify-center text-slate",
                        children: (0, r.jsx)(o.Button, {
                            variant: "secondary",
                            asChild: !0,
                            children: (0, r.jsx)(i.default, {
                                href: "/contact",
                                children: "Talk to Sales"
                            })
                        })
                    })]
                })]
            }), (0, r.jsx)("div", {
                className: "relative z-[2] hidden md:block mx-4 md:mx-[192px]",
                children: (0, r.jsxs)(tK.DividerGrid, {
                    cols: 2,
                    dividerColor: "text-slate/20",
                    children: [(0, r.jsxs)("div", {
                        className: "py-8 px-4 text-center text-slate",
                        children: [(0, r.jsx)("span", {
                            className: "font-space-mono text-xs tracking-widest uppercase text-slate",
                            children: "[ Pro Plan ]"
                        }), (0, r.jsxs)("div", {
                            className: "flex items-baseline justify-center gap-1 mt-2",
                            children: [(0, r.jsx)("h2", {
                                children: "$30"
                            }), (0, r.jsx)(tO, {
                                delayDuration: 0,
                                children: (0, r.jsxs)(tk, {
                                    children: [(0, r.jsx)(tW, {
                                        asChild: !0,
                                        children: (0, r.jsxs)("span", {
                                            className: "text-sm font-mono cursor-help flex items-center gap-1",
                                            children: ["/seat/month", (0, r.jsx)(l.Icon, {
                                                name: "Info",
                                                size: "sm"
                                            })]
                                        })
                                    }), (0, r.jsx)(tq, {
                                        children: (0, r.jsx)("p", {
                                            className: "text-sm font-mono",
                                            children: "A seat is any developer who has gotten a review done by Greptile in that billing period."
                                        })
                                    })]
                                })
                            })]
                        })]
                    }), (0, r.jsxs)("div", {
                        className: "py-8 px-4 text-center text-slate",
                        children: [(0, r.jsx)("span", {
                            className: "font-space-mono text-xs tracking-widest uppercase text-slate",
                            children: "[ Enterprise Plan ]"
                        }), (0, r.jsx)("div", {
                            className: "mt-2",
                            children: (0, r.jsx)("h2", {
                                children: "Custom"
                            })
                        })]
                    }), (0, r.jsx)("div", {
                        className: "py-6 px-4 text-slate",
                        children: (0, r.jsx)(t2, {})
                    }), (0, r.jsx)("div", {
                        className: "py-6 px-4 text-slate",
                        children: (0, r.jsx)(t4, {})
                    }), (0, r.jsx)("div", {
                        className: "py-6 px-4 flex justify-center text-slate",
                        children: (0, r.jsx)(o.Button, {
                            variant: "outline",
                            size: "sm",
                            className: "btn-hex !border-greptile-green !bg-greptile-green !text-black",
                            asChild: !0,
                            children: (0, r.jsx)(i.default, {
                                href: "https://app.greptile.com/signup",
                                target: "_blank",
                                children: "Start 14 day free trial"
                            })
                        })
                    }), (0, r.jsx)("div", {
                        className: "py-6 px-4 flex justify-center text-slate",
                        children: (0, r.jsx)(o.Button, {
                            variant: "secondary",
                            asChild: !0,
                            children: (0, r.jsx)(i.default, {
                                href: "/contact",
                                children: "Talk to Sales"
                            })
                        })
                    })]
                })
            })]
        })
    }
    e.s(["default", () => t5], 626787)
}]);