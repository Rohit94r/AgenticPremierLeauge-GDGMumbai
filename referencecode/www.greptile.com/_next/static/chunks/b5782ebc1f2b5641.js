(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 515704, e => {
    "use strict";
    var t = e.i(843476),
        i = e.i(271645);
    let r = "u" > typeof window ? i.useLayoutEffect : i.useEffect;

    function s(e) {
        if (void 0 !== e) switch (typeof e) {
            case "number":
                return e;
            case "string":
                if (e.endsWith("px")) return parseFloat(e)
        }
    }

    function a(e) {
        let t = (0, i.useRef)(() => {
            throw Error("Cannot call during render.")
        });
        return r(() => {
            t.current = e
        }, [e]), (0, i.useCallback)(e => t.current ? .(e), [t])
    }
    let o = null;

    function n({
        containerElement: e,
        direction: t,
        isRtl: i,
        scrollOffset: r
    }) {
        if ("horizontal" === t && i) switch (function(e = !1) {
            if (null === o || e) {
                let e = document.createElement("div"),
                    t = e.style;
                t.width = "50px", t.height = "50px", t.overflow = "scroll", t.direction = "rtl";
                let i = document.createElement("div"),
                    r = i.style;
                return r.width = "100px", r.height = "100px", e.appendChild(i), document.body.appendChild(e), e.scrollLeft > 0 ? o = "positive-descending" : (e.scrollLeft = 1, o = 0 === e.scrollLeft ? "negative" : "positive-ascending"), document.body.removeChild(e), o
            }
            return o
        }()) {
            case "negative":
                return -r;
            case "positive-descending":
                if (e) {
                    let {
                        clientWidth: t,
                        scrollLeft: i,
                        scrollWidth: r
                    } = e;
                    return r - t - i
                }
        }
        return r
    }

    function l(e, t = "Assertion error") {
        if (!e) throw console.error(t), Error(t)
    }

    function c(e, t) {
        if (e === t) return !0;
        if (!!e != !!t || (l(void 0 !== e), l(void 0 !== t), Object.keys(e).length !== Object.keys(t).length)) return !1;
        for (let i in e)
            if (!Object.is(t[i], e[i])) return !1;
        return !0
    }

    function u({
        cachedBounds: e,
        itemCount: t,
        itemSize: i
    }) {
        if (0 === t) return 0;
        if ("number" == typeof i) return t * i; {
            let i = e.get(0 === e.size ? 0 : e.size - 1);
            return l(void 0 !== i, "Unexpected bounds cache miss"), t * ((i.scrollOffset + i.size) / e.size)
        }
    }

    function d({
        cachedBounds: e,
        containerScrollOffset: t,
        containerSize: i,
        itemCount: r,
        overscanCount: s
    }) {
        let a = r - 1,
            o = 0,
            n = -1,
            l = 0,
            c = -1,
            u = 0;
        for (; u < a;) {
            let i = e.get(u);
            if (i.scrollOffset + i.size > t) break;
            u++
        }
        for (l = Math.max(0, (o = u) - s); u < a;) {
            let r = e.get(u);
            if (r.scrollOffset + r.size >= t + i) break;
            u++
        }
        return c = Math.min(r - 1, (n = Math.min(a, u)) + s), o < 0 && (o = 0, n = -1, l = 0, c = -1), {
            startIndexVisible: o,
            stopIndexVisible: n,
            startIndexOverscan: l,
            stopIndexOverscan: c
        }
    }

    function p({
        containerElement: e,
        containerStyle: t,
        defaultContainerSize: o = 0,
        direction: p,
        isRtl: m = !1,
        itemCount: h,
        itemProps: g,
        itemSize: f,
        onResize: b,
        overscanCount: v
    }) {
        let [y, x] = (0, i.useState)({
            startIndexVisible: 0,
            startIndexOverscan: 0,
            stopIndexVisible: -1,
            stopIndexOverscan: -1
        }), {
            startIndexVisible: w,
            startIndexOverscan: C,
            stopIndexVisible: k,
            stopIndexOverscan: N
        } = {
            startIndexVisible: Math.min(h - 1, y.startIndexVisible),
            startIndexOverscan: Math.min(h - 1, y.startIndexOverscan),
            stopIndexVisible: Math.min(h - 1, y.stopIndexVisible),
            stopIndexOverscan: Math.min(h - 1, y.stopIndexOverscan)
        }, {
            height: D = o,
            width: S = o
        } = function({
            box: e,
            defaultHeight: t,
            defaultWidth: a,
            disabled: o,
            element: n,
            mode: l,
            style: c
        }) {
            let {
                styleHeight: u,
                styleWidth: d
            } = (0, i.useMemo)(() => ({
                styleHeight: s(c ? .height),
                styleWidth: s(c ? .width)
            }), [c ? .height, c ? .width]), [p, m] = (0, i.useState)({
                height: t,
                width: a
            }), h = o || "only-height" === l && void 0 !== u || "only-width" === l && void 0 !== d || void 0 !== u && void 0 !== d;
            return r(() => {
                if (null === n || h) return;
                let t = new ResizeObserver(e => {
                    for (let t of e) {
                        let {
                            contentRect: e,
                            target: i
                        } = t;
                        n === i && m(t => t.height === e.height && t.width === e.width ? t : {
                            height: e.height,
                            width: e.width
                        })
                    }
                });
                return t.observe(n, {
                    box: e
                }), () => {
                    t ? .unobserve(n)
                }
            }, [e, h, n, u, d]), (0, i.useMemo)(() => ({
                height: u ? ? p.height,
                width: d ? ? p.width
            }), [p, u, d])
        }({
            defaultHeight: "vertical" === p ? o : void 0,
            defaultWidth: "horizontal" === p ? o : void 0,
            element: e,
            mode: "vertical" === p ? "only-height" : "only-width",
            style: t
        }), z = (0, i.useRef)({
            height: 0,
            width: 0
        }), I = "vertical" === p ? D : S, T = function({
            containerSize: e,
            itemSize: t
        }) {
            let i;
            return "string" == typeof t ? (l(t.endsWith("%"), `Invalid item size: "${t}"; string values must be percentages (e.g. "100%")`), l(void 0 !== e, "Container size must be defined if a percentage item size is specified"), i = e * parseInt(t) / 100) : i = t, i
        }({
            containerSize: I,
            itemSize: f
        });
        (0, i.useLayoutEffect)(() => {
            if ("function" == typeof b) {
                let e = z.current;
                (e.height !== D || e.width !== S) && (b({
                    height: D,
                    width: S
                }, { ...e
                }), e.height = D, e.width = S)
            }
        }, [D, b, S]);
        let j = function({
                itemCount: e,
                itemProps: t,
                itemSize: r
            }) {
                return (0, i.useMemo)(() => (function({
                    itemCount: e,
                    itemProps: t,
                    itemSize: i
                }) {
                    let r = new Map;
                    return {
                        get(s) {
                            for (l(s < e, `Invalid index ${s}`); r.size - 1 < s;) {
                                let e, a = r.size;
                                switch (typeof i) {
                                    case "function":
                                        e = i(a, t);
                                        break;
                                    case "number":
                                        e = i
                                }
                                if (0 === a) r.set(a, {
                                    size: e,
                                    scrollOffset: 0
                                });
                                else {
                                    let t = r.get(a - 1);
                                    l(void 0 !== t, `Unexpected bounds cache miss for index ${s}`), r.set(a, {
                                        scrollOffset: t.scrollOffset + t.size,
                                        size: e
                                    })
                                }
                            }
                            let a = r.get(s);
                            return l(void 0 !== a, `Unexpected bounds cache miss for index ${s}`), a
                        },
                        set(e, t) {
                            r.set(e, t)
                        },
                        get size() {
                            return r.size
                        }
                    }
                })({
                    itemCount: e,
                    itemProps: t,
                    itemSize: r
                }), [e, t, r])
            }({
                itemCount: h,
                itemProps: g,
                itemSize: T
            }),
            R = (0, i.useCallback)(e => j.get(e), [j]),
            P = (0, i.useCallback)(() => u({
                cachedBounds: j,
                itemCount: h,
                itemSize: T
            }), [j, h, T]),
            E = (0, i.useCallback)(t => d({
                cachedBounds: j,
                containerScrollOffset: n({
                    containerElement: e,
                    direction: p,
                    isRtl: m,
                    scrollOffset: t
                }),
                containerSize: I,
                itemCount: h,
                overscanCount: v
            }), [j, e, I, p, m, h, v]);
        return r(() => {
            x(E(("vertical" === p ? e ? .scrollTop : e ? .scrollLeft) ? ? 0))
        }, [e, p, E]), r(() => {
            if (!e) return;
            let t = () => {
                x(t => {
                    let {
                        scrollLeft: i,
                        scrollTop: r
                    } = e, s = d({
                        cachedBounds: j,
                        containerScrollOffset: n({
                            containerElement: e,
                            direction: p,
                            isRtl: m,
                            scrollOffset: "vertical" === p ? r : i
                        }),
                        containerSize: I,
                        itemCount: h,
                        overscanCount: v
                    });
                    return c(s, t) ? t : s
                })
            };
            return e.addEventListener("scroll", t), () => {
                e.removeEventListener("scroll", t)
            }
        }, [j, e, I, p, h, v]), {
            getCellBounds: R,
            getEstimatedSize: P,
            scrollToIndex: a(({
                align: t = "auto",
                containerScrollOffset: i,
                index: r
            }) => {
                let s = function({
                    align: e,
                    cachedBounds: t,
                    index: i,
                    itemCount: r,
                    itemSize: s,
                    containerScrollOffset: a,
                    containerSize: o
                }) {
                    if (i < 0 || i >= r) throw RangeError(`Invalid index specified: ${i}`, {
                        cause: `Index ${i} is not within the range of 0 - ${r-1}`
                    });
                    let n = u({
                            cachedBounds: t,
                            itemCount: r,
                            itemSize: s
                        }),
                        l = t.get(i),
                        c = Math.max(0, Math.min(n - o, l.scrollOffset)),
                        d = Math.max(0, l.scrollOffset - o + l.size);
                    switch ("smart" === e && (e = a >= d && a <= c ? "auto" : "center"), e) {
                        case "start":
                            return c;
                        case "end":
                            return d;
                        case "center":
                            return l.scrollOffset <= o / 2 ? 0 : l.scrollOffset + l.size / 2 >= n - o / 2 ? n - o : l.scrollOffset + l.size / 2 - o / 2;
                        default:
                            return a >= d && a <= c ? a : a < d ? d : c
                    }
                }({
                    align: t,
                    cachedBounds: j,
                    containerScrollOffset: i,
                    containerSize: I,
                    index: r,
                    itemCount: h,
                    itemSize: T
                });
                if (e) {
                    if (s = n({
                            containerElement: e,
                            direction: p,
                            isRtl: m,
                            scrollOffset: s
                        }), "function" != typeof e.scrollTo) {
                        let e = E(s);
                        c(y, e) || x(e)
                    }
                    return s
                }
            }),
            startIndexOverscan: C,
            startIndexVisible: w,
            stopIndexOverscan: N,
            stopIndexVisible: k
        }
    }

    function m(e) {
        return (0, i.useMemo)(() => e, Object.values(e))
    }

    function h(e, t) {
        let {
            ariaAttributes: i,
            style: r,
            ...s
        } = e, {
            ariaAttributes: a,
            style: o,
            ...n
        } = t;
        return c(i, a) && c(r, o) && c(s, n)
    }

    function g({
        cellComponent: e,
        cellProps: r,
        children: s,
        className: a,
        columnCount: o,
        columnWidth: n,
        defaultHeight: l = 0,
        defaultWidth: c = 0,
        dir: u,
        gridRef: d,
        onCellsRendered: g,
        onResize: f,
        overscanCount: b = 3,
        rowCount: v,
        rowHeight: y,
        style: x,
        tagName: w = "div",
        ...C
    }) {
        let k = m(r),
            N = (0, i.useMemo)(() => (0, i.memo)(e, h), [e]),
            [D, S] = (0, i.useState)(null),
            z = function(e, t) {
                let [r, s] = (0, i.useState)("rtl" === t);
                return (0, i.useLayoutEffect)(() => {
                    e && (t || s(function(e) {
                        let t = e;
                        for (; t;) {
                            if (t.dir) return "rtl" === t.dir;
                            t = t.parentElement
                        }
                        return !1
                    }(e)))
                }, [t, e]), r
            }(D, u),
            {
                getCellBounds: I,
                getEstimatedSize: T,
                startIndexOverscan: j,
                startIndexVisible: R,
                scrollToIndex: P,
                stopIndexOverscan: E,
                stopIndexVisible: M
            } = p({
                containerElement: D,
                containerStyle: x,
                defaultContainerSize: c,
                direction: "horizontal",
                isRtl: z,
                itemCount: o,
                itemProps: k,
                itemSize: n,
                onResize: f,
                overscanCount: b
            }),
            {
                getCellBounds: O,
                getEstimatedSize: A,
                startIndexOverscan: H,
                startIndexVisible: L,
                scrollToIndex: B,
                stopIndexOverscan: U,
                stopIndexVisible: _
            } = p({
                containerElement: D,
                containerStyle: x,
                defaultContainerSize: l,
                direction: "vertical",
                itemCount: v,
                itemProps: k,
                itemSize: y,
                onResize: f,
                overscanCount: b
            });
        (0, i.useImperativeHandle)(d, () => ({
            get element() {
                return D
            },
            scrollToCell({
                behavior: e = "auto",
                columnAlign: t = "auto",
                columnIndex: i,
                rowAlign: r = "auto",
                rowIndex: s
            }) {
                let a = P({
                        align: t,
                        containerScrollOffset: D ? .scrollLeft ? ? 0,
                        index: i
                    }),
                    o = B({
                        align: r,
                        containerScrollOffset: D ? .scrollTop ? ? 0,
                        index: s
                    });
                "function" == typeof D ? .scrollTo && D.scrollTo({
                    behavior: e,
                    left: a,
                    top: o
                })
            },
            scrollToColumn({
                align: e = "auto",
                behavior: t = "auto",
                index: i
            }) {
                let r = P({
                    align: e,
                    containerScrollOffset: D ? .scrollLeft ? ? 0,
                    index: i
                });
                "function" == typeof D ? .scrollTo && D.scrollTo({
                    behavior: t,
                    left: r
                })
            },
            scrollToRow({
                align: e = "auto",
                behavior: t = "auto",
                index: i
            }) {
                let r = B({
                    align: e,
                    containerScrollOffset: D ? .scrollTop ? ? 0,
                    index: i
                });
                "function" == typeof D ? .scrollTo && D.scrollTo({
                    behavior: t,
                    top: r
                })
            }
        }), [D, P, B]), (0, i.useEffect)(() => {
            j >= 0 && E >= 0 && H >= 0 && U >= 0 && g && g({
                columnStartIndex: R,
                columnStopIndex: M,
                rowStartIndex: L,
                rowStopIndex: _
            }, {
                columnStartIndex: j,
                columnStopIndex: E,
                rowStartIndex: H,
                rowStopIndex: U
            })
        }, [g, j, R, E, M, H, L, U, _]);
        let $ = (0, i.useMemo)(() => {
                let e = [];
                if (o > 0 && v > 0)
                    for (let r = H; r <= U; r++) {
                        let s = O(r),
                            a = [];
                        for (let e = j; e <= E; e++) {
                            let t = I(e);
                            a.push((0, i.createElement)(N, { ...k,
                                ariaAttributes: {
                                    "aria-colindex": e + 1,
                                    role: "gridcell"
                                },
                                columnIndex: e,
                                key: e,
                                rowIndex: r,
                                style: {
                                    position: "absolute",
                                    left: z ? void 0 : 0,
                                    right: z ? 0 : void 0,
                                    transform: `translate(${z?-t.scrollOffset:t.scrollOffset}px, ${s.scrollOffset}px)`,
                                    height: s.size,
                                    width: t.size
                                }
                            }))
                        }
                        e.push((0, t.jsx)("div", {
                            role: "row",
                            "aria-rowindex": r + 1,
                            children: a
                        }, r))
                    }
                return e
            }, [N, k, o, j, E, I, O, z, v, H, U]),
            F = (0, t.jsx)("div", {
                "aria-hidden": !0,
                style: {
                    height: A(),
                    width: T(),
                    zIndex: -1
                }
            });
        return (0, i.createElement)(w, {
            "aria-colcount": o,
            "aria-rowcount": v,
            role: "grid",
            ...C,
            className: a,
            dir: u,
            ref: S,
            style: {
                position: "relative",
                width: "100%",
                height: "100%",
                maxHeight: "100%",
                maxWidth: "100%",
                flexGrow: 1,
                overflow: "auto",
                ...x
            }
        }, $, s, F)
    }
    let f = i.useState,
        b = i.useRef,
        v = "data-react-window-index";

    function y({
        children: e,
        className: s,
        defaultHeight: a = 0,
        listRef: o,
        onResize: n,
        onRowsRendered: l,
        overscanCount: c = 3,
        rowComponent: u,
        rowCount: d,
        rowHeight: g,
        rowProps: f,
        tagName: b = "div",
        style: y,
        ...x
    }) {
        let w = m(f),
            C = (0, i.useMemo)(() => (0, i.memo)(u, h), [u]),
            [k, N] = (0, i.useState)(null),
            D = null != g && "object" == typeof g && "getAverageRowHeight" in g && "function" == typeof g.getAverageRowHeight,
            {
                getCellBounds: S,
                getEstimatedSize: z,
                scrollToIndex: I,
                startIndexOverscan: T,
                startIndexVisible: j,
                stopIndexOverscan: R,
                stopIndexVisible: P
            } = p({
                containerElement: k,
                containerStyle: y,
                defaultContainerSize: a,
                direction: "vertical",
                itemCount: d,
                itemProps: w,
                itemSize: (0, i.useMemo)(() => D ? e => g.getRowHeight(e) ? ? g.getAverageRowHeight() : g, [D, g]),
                onResize: n,
                overscanCount: c
            });
        (0, i.useImperativeHandle)(o, () => ({
            get element() {
                return k
            },
            scrollToRow({
                align: e = "auto",
                behavior: t = "auto",
                index: i
            }) {
                let r = I({
                    align: e,
                    containerScrollOffset: k ? .scrollTop ? ? 0,
                    index: i
                });
                "function" == typeof k ? .scrollTo && k.scrollTo({
                    behavior: t,
                    top: r
                })
            }
        }), [k, I]), r(() => {
            if (!k) return;
            let e = Array.from(k.children).filter((e, t) => {
                if (e.hasAttribute("aria-hidden")) return !1;
                let i = `${T+t}`;
                return e.setAttribute(v, i), !0
            });
            if (D) return g.observeRowElements(e)
        }, [k, D, g, T, R]), (0, i.useEffect)(() => {
            T >= 0 && R >= 0 && l && l({
                startIndex: j,
                stopIndex: P
            }, {
                startIndex: T,
                stopIndex: R
            })
        }, [l, T, j, R, P]);
        let E = (0, i.useMemo)(() => {
                let e = [];
                if (d > 0)
                    for (let t = T; t <= R; t++) {
                        let r = S(t);
                        e.push((0, i.createElement)(C, { ...w,
                            ariaAttributes: {
                                "aria-posinset": t + 1,
                                "aria-setsize": d,
                                role: "listitem"
                            },
                            key: t,
                            index: t,
                            style: {
                                position: "absolute",
                                left: 0,
                                transform: `translateY(${r.scrollOffset}px)`,
                                height: D ? void 0 : r.size,
                                width: "100%"
                            }
                        }))
                    }
                return e
            }, [C, S, D, d, w, T, R]),
            M = (0, t.jsx)("div", {
                "aria-hidden": !0,
                style: {
                    height: z(),
                    width: "100%",
                    zIndex: -1
                }
            });
        return (0, i.createElement)(b, {
            role: "list",
            ...x,
            className: s,
            ref: N,
            style: {
                position: "relative",
                maxHeight: "100%",
                flexGrow: 1,
                overflowY: "auto",
                ...y
            }
        }, E, e, M)
    }

    function x({
        defaultRowHeight: e,
        key: t
    }) {
        let [r, s] = (0, i.useState)({
            key: t,
            map: new Map
        });
        r.key !== t && s({
            key: t,
            map: new Map
        });
        let {
            map: o
        } = r, n = (0, i.useCallback)(() => {
            let t = 0;
            return o.forEach(e => {
                t += e
            }), 0 === t ? e : t / o.size
        }, [e, o]), c = (0, i.useCallback)(t => {
            let i = o.get(t);
            return void 0 !== i ? i : (o.set(t, e), e)
        }, [e, o]), u = (0, i.useCallback)((e, t) => {
            s(i => {
                if (i.map.get(e) === t) return i;
                let r = new Map(i.map);
                return r.set(e, t), { ...i,
                    map: r
                }
            })
        }, []), d = a(e => {
            0 !== e.length && e.forEach(e => {
                let {
                    borderBoxSize: t,
                    target: i
                } = e, r = i.getAttribute(v);
                l(null !== r, `Invalid ${v} attribute value`);
                let s = parseInt(r),
                    {
                        blockSize: a
                    } = t[0];
                a && u(s, a)
            })
        }), [p] = (0, i.useState)(() => new ResizeObserver(d));
        (0, i.useEffect)(() => () => {
            p.disconnect()
        }, [p]);
        let m = (0, i.useCallback)(e => (e.forEach(e => p.observe(e)), () => {
            e.forEach(e => p.unobserve(e))
        }), [p]);
        return (0, i.useMemo)(() => ({
            getAverageRowHeight: n,
            getRowHeight: c,
            setRowHeight: u,
            observeRowElements: m
        }), [n, c, u, m])
    }
    let w = i.useState,
        C = i.useRef,
        k = -1;

    function N(e = !1) {
        if (-1 === k || e) {
            let e = document.createElement("div"),
                t = e.style;
            t.width = "50px", t.height = "50px", t.overflow = "scroll", document.body.appendChild(e), k = e.offsetWidth - e.clientWidth, document.body.removeChild(e)
        }
        return k
    }
    e.s(["Grid", () => g, "List", () => y, "getScrollbarSize", () => N, "useDynamicRowHeight", () => x, "useGridCallbackRef", () => f, "useGridRef", () => b, "useListCallbackRef", () => w, "useListRef", () => C])
}, 172193, e => {
    "use strict";
    var t = e.i(843476),
        i = e.i(271645),
        r = e.i(427234);
    e.i(247167);
    let s = new class {
            metrics = [];
            MAX_METRICS = 100;
            measureRender(e, t) {
                let i = {
                    componentName: e,
                    renderTime: performance.now() - t,
                    timestamp: Date.now()
                };
                "memory" in performance && performance.memory && (i.memoryUsage = performance.memory.usedJSHeapSize / 1048576), this.metrics.push(i), this.metrics.length > this.MAX_METRICS && this.metrics.shift()
            }
            getAverageRenderTime(e) {
                let t = this.metrics.filter(t => t.componentName === e);
                return 0 === t.length ? 0 : t.reduce((e, t) => e + t.renderTime, 0) / t.length
            }
            getCurrentMemoryUsage() {
                return "memory" in performance && performance.memory ? performance.memory.usedJSHeapSize / 1048576 : null
            }
            isMemoryHigh() {
                let e = this.getCurrentMemoryUsage();
                return !!e && e > 250
            }
            getAllMetrics() {
                return [...this.metrics]
            }
            clearMetrics() {
                this.metrics = []
            }
            logSummary() {}
        },
        a = null;
    try {
        a = e.r(515704).FixedSizeList
    } catch (e) {
        console.error("Failed to load react-window:", e)
    }
    let o = i.default.memo(({
        index: e,
        style: i,
        data: s
    }) => {
        let {
            bugs: a,
            toolResults: o,
            getPRNumber: n,
            getSeverityColor: l
        } = s, c = a[e];
        return (0, t.jsx)("div", {
            style: i,
            className: "border-b border-border/20",
            children: (0, t.jsxs)("div", {
                className: "flex w-full",
                children: [(0, t.jsx)("div", {
                    className: "flex-1 px-4 py-3",
                    children: (0, t.jsxs)("div", {
                        className: "space-y-1",
                        children: [(0, t.jsx)("div", {
                            className: "font-medium text-sm text-primary",
                            children: c.prTitle
                        }), (0, t.jsx)("div", {
                            className: "text-xs text-secondary",
                            children: c.bugDescription
                        })]
                    })
                }), (0, t.jsx)("div", {
                    className: "w-32 px-3 py-3 flex items-center",
                    children: (0, t.jsx)("span", {
                        className: `inline-flex text-[10px] px-1.5 py-0 rounded-md border ${l(c.severity)} font-mono uppercase tracking-wider`,
                        children: c.severity
                    })
                }), o.map(i => (0, t.jsxs)("div", {
                    className: "w-24 px-2 py-3 text-center relative group hover:bg-background/30 transition-colors cursor-pointer flex items-center justify-center",
                    children: [(0, t.jsx)("a", {
                        href: `${i.href.replace("/pulls","")}/pull/${n(i.name,i.href,c.prNumber)}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "absolute inset-0 z-10",
                        "aria-label": `View ${i.name} result`
                    }), i.catches[e] ? (0, t.jsx)("div", {
                        className: "w-5 h-5 rounded-full border border-blue/30 bg-blue/10 flex items-center justify-center transition-all group-hover:bg-blue/20 mx-auto",
                        children: (0, t.jsx)(r.Icon, {
                            name: "Check",
                            size: "xs",
                            className: "text-blue w-3 h-3"
                        })
                    }) : (0, t.jsx)("div", {
                        className: "w-5 h-5 rounded-full border border-border/50 bg-background/50 flex items-center justify-center transition-all group-hover:bg-background mx-auto",
                        children: (0, t.jsx)(r.Icon, {
                            name: "X",
                            size: "xs",
                            className: "text-tertiary w-3 h-3"
                        })
                    }), (0, t.jsx)("div", {
                        className: "absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none",
                        children: (0, t.jsx)(r.Icon, {
                            name: "ArrowUpRight",
                            size: "xs",
                            className: "text-tertiary w-2.5 h-2.5"
                        })
                    })]
                }, i.name))]
            })
        })
    });
    o.displayName = "VirtualizedTableRow";
    let n = i.default.memo(function({
            bugs: e,
            toolResults: n
        }) {
            let [l, c] = (0, i.useState)(!1), [u, d] = (0, i.useState)(600);
            (0, i.useEffect)(() => {
                let e = performance.now();
                return () => {
                    s.measureRender("CombinedFindingsTable", e), s.isMemoryHigh() && console.warn("[CombinedFindingsTable] High memory usage detected")
                }
            }, [e, n]), (0, i.useEffect)(() => {
                let t = () => {
                    c(window.innerWidth < 768), d(Math.min(80 * e.length, 800))
                };
                return t(), window.addEventListener("resize", t), () => window.removeEventListener("resize", t)
            }, [e.length]);
            let p = (0, i.useMemo)(() => {
                    let e = [1, 10, 2, 3, 4, 5, 6, 7, 8, 9];
                    return t => e[t - 1]
                }, []),
                m = (0, i.useMemo)(() => (e, t, i) => "Copilot" === e && t.includes("sentry-copilot") ? p(i) : i, [p]),
                h = (0, i.useMemo)(() => {
                    let e = {
                        critical: "text-slate bg-magenta/40 border-magenta",
                        high: "text-slate bg-coral/40 border-coral",
                        medium: "text-slate bg-neon/40 border-neon",
                        low: "text-slate bg-sky/40 border-sky"
                    };
                    return t => e[t.toLowerCase()] || "text-slate bg-fog border-border"
                }, []),
                g = (0, i.useMemo)(() => ({
                    bugs: e,
                    toolResults: n,
                    getPRNumber: m,
                    getSeverityColor: h
                }), [e, n, m, h]);
            return l ? (0, t.jsx)("div", {
                className: "space-y-3",
                children: e.map((e, i) => (0, t.jsxs)("div", {
                    className: "border border-border/50 rounded-lg p-4 bg-background",
                    children: [(0, t.jsxs)("div", {
                        className: "mb-3",
                        children: [(0, t.jsx)("h3", {
                            className: "font-medium text-sm text-primary mb-1",
                            children: e.prTitle
                        }), (0, t.jsx)("p", {
                            className: "text-xs text-secondary",
                            children: e.bugDescription
                        }), (0, t.jsx)("div", {
                            className: "mt-2",
                            children: (0, t.jsx)("span", {
                                className: `inline-flex text-[10px] px-1.5 py-0 rounded-md border ${h(e.severity)} font-mono uppercase tracking-wider`,
                                children: e.severity
                            })
                        })]
                    }), (0, t.jsx)("div", {
                        className: "border-t border-border/20 pt-3",
                        children: (0, t.jsx)("div", {
                            className: "flex gap-3 justify-between",
                            children: n.map(s => (0, t.jsxs)("a", {
                                href: `${s.href.replace("/pulls","")}/pull/${m(s.name,s.href,e.prNumber)}`,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                className: "flex flex-col items-center group",
                                children: [(0, t.jsx)("span", {
                                    className: "text-xs text-tertiary mb-1 group-hover:text-primary transition-colors",
                                    children: s.name.substring(0, 3)
                                }), s.catches[i] ? (0, t.jsx)("div", {
                                    className: "w-4 h-4 rounded-full border border-blue/30 bg-blue/10 flex items-center justify-center",
                                    children: (0, t.jsx)(r.Icon, {
                                        name: "Check",
                                        size: "xs",
                                        className: "text-blue w-2.5 h-2.5"
                                    })
                                }) : (0, t.jsx)("div", {
                                    className: "w-4 h-4 rounded-full border border-border/50 bg-background/50 flex items-center justify-center",
                                    children: (0, t.jsx)(r.Icon, {
                                        name: "X",
                                        size: "xs",
                                        className: "text-tertiary w-2.5 h-2.5"
                                    })
                                })]
                            }, s.name))
                        })
                    })]
                }, e.prNumber))
            }) : (0, t.jsxs)("div", {
                className: "rounded-lg border border-border/50 overflow-hidden",
                children: [(0, t.jsx)("div", {
                    className: "border-b border-border/30 bg-background/50",
                    children: (0, t.jsxs)("div", {
                        className: "flex w-full text-sm",
                        children: [(0, t.jsx)("div", {
                            className: "flex-1 px-4 py-3 text-left font-mono text-xs uppercase tracking-wider text-tertiary",
                            children: "PR / Bug Description"
                        }), (0, t.jsx)("div", {
                            className: "w-32 px-3 py-3 text-left font-mono text-xs uppercase tracking-wider text-tertiary",
                            children: "Severity"
                        }), n.map(e => (0, t.jsx)("div", {
                            className: "w-24 px-2 py-3 text-center font-mono text-xs uppercase tracking-wider text-tertiary",
                            children: (0, t.jsx)("a", {
                                href: e.href,
                                className: "hover:text-primary transition-colors",
                                children: e.name
                            })
                        }, e.name))]
                    })
                }), a ? (0, t.jsx)(a, {
                    height: u,
                    itemCount: e.length,
                    itemSize: 80,
                    width: "100%",
                    itemData: g,
                    children: o
                }) : (0, t.jsx)("div", {
                    style: {
                        maxHeight: `${u}px`,
                        overflow: "auto"
                    },
                    children: e.map((e, i) => (0, t.jsx)(o, {
                        index: i,
                        style: {
                            height: "80px"
                        },
                        data: g
                    }, e.prNumber))
                }), (0, t.jsx)("div", {
                    className: "bg-background/50 border-t border-border/30",
                    children: (0, t.jsxs)("div", {
                        className: "flex w-full text-sm",
                        children: [(0, t.jsx)("div", {
                            className: "flex-1 px-4 py-3 font-mono text-xs uppercase tracking-wider text-tertiary",
                            children: "Total Catches"
                        }), (0, t.jsx)("div", {
                            className: "w-32"
                        }), n.map(e => (0, t.jsx)("div", {
                            className: "w-24 px-2 py-3 text-center font-mono text-sm font-medium text-primary",
                            children: e.totalCatches
                        }, e.name))]
                    })
                })]
            })
        }),
        l = [{
            id: "sentry",
            label: "Sentry",
            icon: (0, t.jsx)(r.Icon, {
                name: "FilePy",
                size: "sm"
            }),
            bugs: [{
                prNumber: 1,
                prTitle: "Enhanced Pagination Performance for High-Volume Audit Logs",
                bugDescription: "Importing non-existent OptimizedCursorPaginator",
                severity: "High",
                severityDetail: "Immediate runtime failure",
                filePath: "src/sentry/api/endpoints/organization_auditlogs.py"
            }, {
                prNumber: 2,
                prTitle: "Optimize spans buffer insertion with eviction during insert",
                bugDescription: "Negative offset cursor manipulation bypasses pagination boundaries",
                severity: "Critical",
                severityDetail: "Security vulnerability",
                filePath: "src/sentry/api/paginator.py"
            }, {
                prNumber: 3,
                prTitle: "Support upsampled error count with performance optimizations",
                bugDescription: "sample_rate = 0.0 is falsy and skipped",
                severity: "Low",
                severityDetail: "Affects test utilities only",
                filePath: "src/sentry/testutils/factories.py"
            }, {
                prNumber: 4,
                prTitle: "GitHub OAuth Security Enhancement",
                bugDescription: "Null reference if github_authenticated_user state is missing",
                severity: "Critical",
                severityDetail: "Crashes in production",
                filePath: "src/sentry/integrations/github/integration.py"
            }, {
                prNumber: 5,
                prTitle: "Replays Self-Serve Bulk Delete System",
                bugDescription: "Breaking changes in error response format",
                severity: "Critical",
                severityDetail: "Breaks existing API consumers",
                filePath: "src/sentry/issues/endpoints/browser_reporting_collector.py"
            }, {
                prNumber: 6,
                prTitle: "Span Buffer Multiprocess Enhancement with Health Monitoring",
                bugDescription: "Inconsistent metric tagging with 'shard' and 'shards'",
                severity: "Medium",
                severityDetail: "Hinders monitoring/debugging",
                filePath: "src/sentry/spans/consumers/process/flusher.py"
            }, {
                prNumber: 7,
                prTitle: "Implement cross-system issue synchronization",
                bugDescription: "Shared mutable default in dataclass timestamp",
                severity: "Medium",
                severityDetail: "Unexpected shared state",
                filePath: "src/sentry/integrations/services/assignment_source.py"
            }, {
                prNumber: 8,
                prTitle: "Reorganize incident creation / issue occurrence logic",
                bugDescription: "Using stale config variable instead of updated one",
                severity: "High",
                severityDetail: "Uses stale configuration",
                filePath: "src/sentry/monitors/logic/incident_occurrence.py"
            }, {
                prNumber: 9,
                prTitle: "Add ability to use queues to manage parallelism",
                bugDescription: "Invalid queue.ShutDown exception handling",
                severity: "High",
                severityDetail: "Message loss from unhandled failures",
                filePath: "src/sentry/remote_subscriptions/consumers/queue_consumer.py"
            }, {
                prNumber: 10,
                prTitle: "Add hook for producing occurrences from the stateful detector",
                bugDescription: "Incomplete implementation (only contains pass)",
                severity: "High",
                severityDetail: "Missing core logic",
                filePath: "src/sentry/incidents/grouptype.py"
            }],
            toolResults: [{
                name: "Greptile",
                href: "https://github.com/ai-code-review-evaluation/sentry-greptile/pulls",
                catches: [!0, !1, !0, !1, !0, !0, !0, !0, !0, !0],
                totalCatches: "8/10"
            }, {
                name: "Copilot",
                href: "https://github.com/ai-code-review-evaluation/sentry-copilot/pulls",
                catches: [!1, !1, !1, !0, !1, !0, !0, !1, !0, !1],
                totalCatches: "4/10"
            }, {
                name: "CodeRabbit",
                href: "https://github.com/ai-code-review-evaluation/sentry-coderabbit/pulls",
                catches: [!1, !0, !1, !1, !1, !1, !0, !0, !1, !1],
                totalCatches: "3/10"
            }, {
                name: "Bugbot",
                href: "https://github.com/ai-code-review-evaluation/sentry-cursor/pulls",
                catches: [!1, !0, !1, !0, !1, !1, !0, !1, !1, !0],
                totalCatches: "4/10"
            }, {
                name: "Graphite",
                href: "https://github.com/ai-code-review-evaluation/sentry-graphite/pulls",
                catches: [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
                totalCatches: "0/10"
            }]
        }, {
            id: "calcom",
            label: "Cal.com",
            icon: (0, t.jsx)(r.Icon, {
                name: "FileTs",
                size: "sm"
            }),
            bugs: [{
                prNumber: 2,
                prTitle: "Async import of the appStore packages",
                bugDescription: "Async callbacks in forEach creates unhandled promise rejections",
                severity: "Low",
                severityDetail: "Error logging issues but functionality continues",
                filePath: "multiple files"
            }, {
                prNumber: 3,
                prTitle: "feat: 2fa backup codes",
                bugDescription: "Backup codes not invalidated after use",
                severity: "Critical",
                severityDetail: "2FA bypass undermines authentication security",
                filePath: "packages/features/auth/lib/next-auth-options.ts"
            }, {
                prNumber: 4,
                prTitle: "fix: handle collective multiple host on destinationCalendar",
                bugDescription: "Null reference error if array is empty",
                severity: "Medium",
                severityDetail: "Causes application errors but limited impact",
                filePath: "packages/core/EventManager.ts"
            }, {
                prNumber: 5,
                prTitle: "feat: convert InsightsBookingService to use Prisma.sql raw queries",
                bugDescription: "Potential SQL injection risk in raw SQL query construction",
                severity: "Critical",
                severityDetail: "Could expose database or allow data manipulation",
                filePath: "packages/lib/server/service/insightsBooking.ts"
            }, {
                prNumber: 6,
                prTitle: "Comprehensive workflow reminder management for booking lifecycle events",
                bugDescription: "Missing database cleanup when immediateDelete is true",
                severity: "High",
                severityDetail: "Causes data inconsistency and storage bloat",
                filePath: "packages/features/ee/workflows/lib/reminders/emailReminderManager.ts"
            }, {
                prNumber: 7,
                prTitle: "Advanced date override handling and timezone compatibility improvements",
                bugDescription: "Incorrect end time calculation using slotStartTime instead of slotEndTime",
                severity: "Medium",
                severityDetail: "Creates scheduling conflicts and user confusion",
                filePath: "packages/trpc/server/routers/viewer/slots.ts"
            }, {
                prNumber: 8,
                prTitle: "OAuth credential sync and app integration enhancements",
                bugDescription: "Timing attack vulnerability using direct string comparison",
                severity: "Critical",
                severityDetail: "Allows attackers to determine valid credentials",
                filePath: "apps/web/pages/api/webhook/app-credential.ts"
            }, {
                prNumber: 9,
                prTitle: "SMS workflow reminder retry count tracking",
                bugDescription: "OR condition causes deletion of all workflow reminders",
                severity: "High",
                severityDetail: "Major data loss",
                filePath: "packages/features/ee/workflows/api/scheduleSMSReminders.ts"
            }, {
                prNumber: 10,
                prTitle: "Add guest management functionality to existing bookings",
                bugDescription: "Case sensitivity bypass in email blacklist",
                severity: "High",
                severityDetail: "Allows blocked users to circumvent security controls",
                filePath: "packages/trpc/server/routers/viewer/bookings/addGuests.handler.ts"
            }, {
                prNumber: 11,
                prTitle: "feat: add calendar cache status and actions (#22532)",
                bugDescription: "Inaccurate cache status tracking due to unreliable updatedAt field",
                severity: "Low",
                severityDetail: "Minor performance impact only",
                filePath: "packages/app-store/googlecalendar/lib/CalendarService.ts"
            }],
            toolResults: [{
                name: "Greptile",
                href: "https://github.com/ai-code-review-evaluation/cal.com-greptile/pulls",
                catches: [!0, !1, !0, !0, !0, !0, !0, !1, !0, !0],
                totalCatches: "8/10"
            }, {
                name: "Copilot",
                href: "https://github.com/ai-code-review-evaluation/cal.com-copilot/pulls",
                catches: [!0, !1, !0, !0, !1, !0, !1, !0, !0, !1],
                totalCatches: "6/10"
            }, {
                name: "CodeRabbit",
                href: "https://github.com/ai-code-review-evaluation/cal.com-coderabbit/pulls",
                catches: [!0, !0, !1, !1, !1, !0, !1, !0, !1, !1],
                totalCatches: "4/10"
            }, {
                name: "Bugbot",
                href: "https://github.com/ai-code-review-evaluation/cal.com-cursor/pulls",
                catches: [!0, !1, !0, !1, !0, !1, !1, !0, !1, !0],
                totalCatches: "5/10"
            }, {
                name: "Graphite",
                href: "https://github.com/ai-code-review-evaluation/cal.com-graphite/pulls",
                catches: [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
                totalCatches: "0/10"
            }]
        }, {
            id: "grafana",
            label: "Grafana",
            icon: (0, t.jsx)(r.Icon, {
                name: "Terminal",
                size: "sm"
            }),
            bugs: [{
                prNumber: 1,
                prTitle: "Anonymous: Add configurable device limit",
                bugDescription: "Race condition in CreateOrUpdateDevice method",
                severity: "High",
                severityDetail: "Data corruption risk",
                filePath: "pkg/services/anonymous/anonimpl/anonstore/database.go"
            }, {
                prNumber: 2,
                prTitle: "AuthZService: improve authz caching",
                bugDescription: "Cache entries without expiration causing permanent permission denials",
                severity: "High",
                severityDetail: "Users permanently locked out of resources",
                filePath: "pkg/services/authz/rbac/cache.go"
            }, {
                prNumber: 3,
                prTitle: "Plugins: Chore: Renamed instrumentation middleware to metrics middleware",
                bugDescription: "Undefined endpoint constants causing compilation errors",
                severity: "Critical",
                severityDetail: "Blocks all development",
                filePath: "pkg/plugins/plugincontext/contextual_logger_middleware.go"
            }, {
                prNumber: 4,
                prTitle: "Advanced Query Processing Architecture",
                bugDescription: "Double interpolation risk",
                severity: "Critical",
                severityDetail: "Security vulnerability (injection risk)",
                filePath: "public/app/plugins/datasource/loki/querySplitting.ts"
            }, {
                prNumber: 5,
                prTitle: "Notification Rule Processing Engine",
                bugDescription: "Missing key prop causing React rendering issues",
                severity: "Medium",
                severityDetail: "Performance degradation and console warnings",
                filePath: "public/app/features/alerting/unified/rule-list/FilterView.tsx"
            }, {
                prNumber: 6,
                prTitle: "Dual Storage Architecture",
                bugDescription: "Incorrect metrics recording methods causing misleading performance tracking",
                severity: "Medium",
                severityDetail: "Misleading monitoring data",
                filePath: "pkg/apiserver/rest/dualwriter_mode3.go"
            }, {
                prNumber: 7,
                prTitle: "Database Performance Optimizations",
                bugDescription: "Incorrect error level logging",
                severity: "Low",
                severityDetail: "Wrong logging severity, no functional impact",
                filePath: "pkg/services/annotations/annotationsimpl/xorm_store.go"
            }, {
                prNumber: 8,
                prTitle: "Frontend Asset Optimization",
                bugDescription: "Deadlock potential during concurrent annotation deletion operations",
                severity: "High",
                severityDetail: "Can freeze application during concurrent operations",
                filePath: "pkg/api/webassets/webassets.go"
            }, {
                prNumber: 9,
                prTitle: "Advanced SQL Analytics Framework",
                bugDescription: "enableSqlExpressions function always returns false, disabling SQL functionality",
                severity: "Critical",
                severityDetail: "Completely breaks SQL functionality",
                filePath: "pkg/expr/reader.go"
            }, {
                prNumber: 10,
                prTitle: "Unified Storage Performance Optimizations",
                bugDescription: "Race condition in cache locking",
                severity: "High",
                severityDetail: "Data inconsistency in search functionality",
                filePath: "pkg/storage/unified/search/bleve.go"
            }],
            toolResults: [{
                name: "Greptile",
                href: "https://github.com/ai-code-review-evaluation/grafana-greptile/pulls",
                catches: [!0, !1, !0, !1, !0, !0, !0, !0, !0, !0],
                totalCatches: "8/10"
            }, {
                name: "Copilot",
                href: "https://github.com/ai-code-review-evaluation/grafana-copilot/pulls",
                catches: [!1, !1, !1, !0, !1, !0, !0, !0, !0, !1],
                totalCatches: "5/10"
            }, {
                name: "CodeRabbit",
                href: "https://github.com/ai-code-review-evaluation/grafana-coderabbit/pulls",
                catches: [!1, !1, !1, !1, !0, !0, !0, !0, !0, !1],
                totalCatches: "5/10"
            }, {
                name: "Bugbot",
                href: "https://github.com/ai-code-review-evaluation/grafana-cursor/pulls",
                catches: [!1, !0, !1, !0, !0, !0, !1, !0, !0, !0],
                totalCatches: "7/10"
            }, {
                name: "Graphite",
                href: "https://github.com/ai-code-review-evaluation/grafana-graphite/pulls",
                catches: [!1, !1, !1, !1, !1, !0, !0, !1, !0, !1],
                totalCatches: "3/10"
            }]
        }, {
            id: "keycloak",
            label: "Keycloak",
            icon: (0, t.jsx)(r.Icon, {
                name: "Coffee",
                size: "sm"
            }),
            bugs: [{
                prNumber: 1,
                prTitle: "Fixing Re-authentication with passkeys",
                bugDescription: "ConditionalPasskeysEnabled() called without UserModel parameter",
                severity: "Medium",
                severityDetail: "Breaks passkey authentication",
                filePath: "keycloak/authentication/authenticators/browser/UsernameForm.java"
            }, {
                prNumber: 2,
                prTitle: "Add caching support for IdentityProviderStorageProvider .getForLogin operations",
                bugDescription: "Recursive caching call using session instead of delegate",
                severity: "Critical",
                severityDetail: "Infinite loop and stack overflow",
                filePath: "keycloak/models/cache/infinispan/idp/InfinispanIdentityProviderStorageProvider.java"
            }, {
                prNumber: 3,
                prTitle: "Add AuthzClientCryptoProvider for authorization client cryptographic operations",
                bugDescription: "Returns wrong provider (default keystore instead of BouncyCastle)",
                severity: "High",
                severityDetail: "Compromises cryptographic operations",
                filePath: "keycloak/authorization/client/util/crypto/AuthzClientCryptoProvider.java"
            }, {
                prNumber: 4,
                prTitle: "Add rolling-updates feature flag and compatibility framework",
                bugDescription: "Incorrect method call for exit codes",
                severity: "Medium",
                severityDetail: "Wrong error reporting",
                filePath: "keycloak/quarkus/runtime/cli/command/UpdateCompatibilityMetadata.java"
            }, {
                prNumber: 5,
                prTitle: "Add Client resource type and scopes to authorization schema",
                bugDescription: "Inconsistent feature flag bug causing orphaned permissions",
                severity: "High",
                severityDetail: "Permission system corruption",
                filePath: "keycloak/services/resources/admin/permissions/AdminPermissions.java"
            }, {
                prNumber: 6,
                prTitle: "Add Groups resource type and scopes to authorization schema",
                bugDescription: "Incorrect permission check in canManage() method",
                severity: "High",
                severityDetail: "Unauthorized access vulnerability",
                filePath: "keycloak/services/resources/admin/permissions/GroupPermissionsV2.java"
            }, {
                prNumber: 7,
                prTitle: "Add HTML sanitizer for translated message resources",
                bugDescription: "Lithuanian translation files contain Italian text",
                severity: "Low",
                severityDetail: "Bad UX for Lithuanian users",
                filePath: "themes/src/main/resources-community/theme/base/account/messages/messages_lt.properties"
            }, {
                prNumber: 8,
                prTitle: "Implement access token context encoding framework",
                bugDescription: "Wrong parameter in null check (grantType vs. rawTokenId)",
                severity: "Critical",
                severityDetail: "Breaks token validation",
                filePath: "keycloak/protocol/oidc/encode/AccessTokenContext.java"
            }, {
                prNumber: 9,
                prTitle: "Implement recovery key support for user storage providers",
                bugDescription: "Unsafe raw List deserialization without type safety",
                severity: "Medium",
                severityDetail: "Risk of ClassCastException",
                filePath: "keycloak/testsuite/federation/BackwardsCompatibilityUserStorage.java"
            }, {
                prNumber: 10,
                prTitle: "Fix concurrent group access to prevent NullPointerException",
                bugDescription: "Missing null check causing NullPointerException",
                severity: "Critical",
                severityDetail: "Crashes during concurrent group operations",
                filePath: "keycloak/models/cache/infinispan/GroupAdapter.java"
            }],
            toolResults: [{
                name: "Greptile",
                href: "https://github.com/ai-code-review-evaluation/keycloak-greptile/pulls",
                catches: [!0, !0, !0, !1, !1, !0, !0, !0, !0, !0],
                totalCatches: "8/10"
            }, {
                name: "Copilot",
                href: "https://github.com/ai-code-review-evaluation/keycloak-copilot/pulls",
                catches: [!1, !1, !1, !1, !1, !0, !0, !0, !1, !0],
                totalCatches: "4/10"
            }, {
                name: "CodeRabbit",
                href: "https://github.com/ai-code-review-evaluation/keycloak-coderabbit/pulls",
                catches: [!1, !1, !0, !1, !1, !0, !0, !0, !0, !1],
                totalCatches: "5/10"
            }, {
                name: "Bugbot",
                href: "https://github.com/ai-code-review-evaluation/keycloak-cursor/pulls",
                catches: [!1, !1, !1, !1, !0, !0, !0, !0, !0, !0],
                totalCatches: "6/10"
            }, {
                name: "Graphite",
                href: "https://github.com/ai-code-review-evaluation/keycloak-graphite/pulls",
                catches: [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
                totalCatches: "0/10"
            }]
        }, {
            id: "discourse",
            label: "Discourse",
            icon: (0, t.jsx)(r.Icon, {
                name: "Diamond",
                size: "sm"
            }),
            bugs: [{
                prNumber: 1,
                prTitle: "FEATURE: automatically downsize large images",
                bugDescription: "Method overwriting causing parameter mismatch",
                severity: "Medium",
                severityDetail: "Breaks method signature, causes ArgumentError",
                filePath: "app/models/optimized_image.rb"
            }, {
                prNumber: 2,
                prTitle: "FEATURE: per-topic unsubscribe option in emails",
                bugDescription: "Nil reference non-existent TopicUser",
                severity: "High",
                severityDetail: "Crashes when TopicUser is missing",
                filePath: "app/controllers/topics_controller.rb"
            }, {
                prNumber: 3,
                prTitle: "Add comprehensive email validation for blocked users",
                bugDescription: "BlockedEmail.should_block? modifies DB during read",
                severity: "Critical",
                severityDetail: "ReDoS via malicious regex",
                filePath: "app/models/blocked_email.rb"
            }, {
                prNumber: 4,
                prTitle: "Enhance embed URL handling and validation system",
                bugDescription: "SSRF vulnerability using open(url) without validation",
                severity: "Critical",
                severityDetail: "Unauthorized internal resource access",
                filePath: "app/models/topic_embed.rb"
            }, {
                prNumber: 5,
                prTitle: "Optimize header layout performance with flexbox mixins",
                bugDescription: "Mixing float: left with flexbox causes layout issues",
                severity: "Low",
                severityDetail: "CSS rendering problems",
                filePath: "app/assets/stylesheets/common/base/topic-post.scss"
            }, {
                prNumber: 6,
                prTitle: "UX: show complete URL path if website domain is same as instance domain",
                bugDescription: "String mutation with << operator",
                severity: "Medium",
                severityDetail: "Unexpected behavior and memory issues",
                filePath: "app/serializers/user_serializer.rb"
            }, {
                prNumber: 7,
                prTitle: "scale-color $lightness must use $secondary for dark themes",
                bugDescription: "Inconsistent theme color lightness affects visibility",
                severity: "Low",
                severityDetail: "Poor theme readability",
                filePath: "app/assets/stylesheets/mobile/topic-post.scss"
            }, {
                prNumber: 8,
                prTitle: "FIX: proper handling of group memberships",
                bugDescription: "Race conditions in async member loading",
                severity: "High",
                severityDetail: "Data corruption during concurrent access",
                filePath: "app/assets/javascripts/admin/routes/admin_group_route.js"
            }, {
                prNumber: 9,
                prTitle: "FEATURE: Localization fallbacks (server-side)",
                bugDescription: "Thread-safety issue with lazy @loaded_locales",
                severity: "High",
                severityDetail: "Inconsistent translations and thread crashes",
                filePath: "lib/freedom_patches/translate_accelerator.rb"
            }, {
                prNumber: 10,
                prTitle: "FEATURE: Can edit category/host relationships for embedding",
                bugDescription: "NoMethodError before_validation in EmbeddableHost",
                severity: "Critical",
                severityDetail: "Mass assignment vulnerability",
                filePath: "app/models/embeddable_host.rb"
            }],
            toolResults: [{
                name: "Greptile",
                href: "https://github.com/ai-code-review-evaluation/discourse-greptile/pulls",
                catches: [!0, !0, !0, !0, !1, !0, !0, !0, !0, !0],
                totalCatches: "9/10"
            }, {
                name: "Copilot",
                href: "https://github.com/ai-code-review-evaluation/discourse-copilot/pulls",
                catches: [!0, !0, !1, !0, !1, !0, !0, !1, !0, !0],
                totalCatches: "7/10"
            }, {
                name: "CodeRabbit",
                href: "https://github.com/ai-code-review-evaluation/discourse-coderabbit/pulls",
                catches: [!0, !0, !1, !0, !0, !1, !0, !1, !1, !1],
                totalCatches: "5/10"
            }, {
                name: "Bugbot",
                href: "https://github.com/ai-code-review-evaluation/discourse-cursor/pulls",
                catches: [!0, !0, !0, !0, !1, !0, !0, !1, !1, !0],
                totalCatches: "7/10"
            }, {
                name: "Graphite",
                href: "https://github.com/ai-code-review-evaluation/discourse-graphite/pulls",
                catches: [!1, !1, !1, !1, !1, !1, !1, !1, !1, !1],
                totalCatches: "0/10"
            }]
        }],
        c = i.default.memo(({
            tabData: e
        }) => e ? (0, t.jsx)(i.Suspense, {
            fallback: (0, t.jsx)("div", {
                className: "flex items-center justify-center py-8",
                children: (0, t.jsx)("div", {
                    className: "animate-spin rounded-full h-8 w-8 border-b-2 border-blue"
                })
            }),
            children: (0, t.jsx)(n, {
                bugs: e.bugs,
                toolResults: e.toolResults
            })
        }) : null);

    function u() {
        let [e, r] = (0, i.useState)("sentry");
        (0, i.useEffect)(() => {
            let e = performance.now();
            return () => {
                s.measureRender("FindingsByRepoTabs", e)
            }
        }, [e]);
        let a = (0, i.useMemo)(() => l.find(t => t.id === e), [e]);
        return (0, t.jsxs)("div", {
            className: "w-full",
            children: [(0, t.jsxs)("div", {
                className: "relative mb-6",
                children: [(0, t.jsx)("div", {
                    className: "border-t border-dashed border-border"
                }), (0, t.jsx)("div", {
                    className: "border-t border-dashed border-border mt-6"
                })]
            }), (0, t.jsx)("div", {
                className: "flex w-full mb-6",
                children: l.map((i, s) => (0, t.jsxs)("button", {
                    onClick: () => r(i.id),
                    className: `relative flex-1 py-3 text-xs sm:text-sm font-mono uppercase tracking-wider transition-all duration-200
              ${e===i.id?"text-primary bg-blue/10":"text-tertiary hover:text-primary"}
              ${s>0?"border-l border-border":""}`,
                    children: [(0, t.jsxs)("span", {
                        className: "relative z-10 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 w-full",
                        children: [(0, t.jsx)("span", {
                            className: e === i.id ? "text-blue" : "text-tertiary",
                            children: i.icon
                        }), (0, t.jsx)("span", {
                            className: "text-[11px] sm:text-xs font-medium",
                            children: i.label
                        })]
                    }), e === i.id && (0, t.jsx)("div", {
                        className: "absolute bottom-0 left-0 right-0 h-0.5 bg-blue"
                    })]
                }, i.id))
            }), (0, t.jsx)("div", {
                children: (0, t.jsx)(c, {
                    tabData: a
                })
            })]
        })
    }
    c.displayName = "TabContent", e.s(["default", () => u], 172193)
}, 603218, e => {
    "use strict";
    var t = e.i(843476),
        i = e.i(271645),
        r = e.i(427234);
    class s extends i.Component {
        state = {
            hasError: !1
        };
        static getDerivedStateFromError(e) {
            return {
                hasError: !0,
                error: e
            }
        }
        componentDidCatch(e, t) {
            console.error("Error boundary caught an error:", e, t)
        }
        handleReset = () => {
            this.setState({
                hasError: !1,
                error: void 0
            })
        };
        render() {
            return this.state.hasError ? this.props.fallback ? this.props.fallback : (0, t.jsxs)("div", {
                className: "flex flex-col items-center justify-center p-8 border border-border/50 rounded-lg bg-background/50",
                children: [(0, t.jsx)(r.Icon, {
                    name: "Warning",
                    className: "text-red-500 w-12 h-12 mb-4"
                }), (0, t.jsx)("h3", {
                    className: "text-lg font-semibold text-primary mb-2",
                    children: "Something went wrong"
                }), (0, t.jsx)("p", {
                    className: "text-sm text-secondary mb-4 text-center max-w-md",
                    children: "We encountered an error while loading this content. Please try refreshing the page."
                }), (0, t.jsx)("button", {
                    onClick: this.handleReset,
                    className: "px-4 py-2 bg-greptile-green text-white rounded-md hover:bg-greptile-green/90 transition-colors",
                    children: "Try Again"
                }), !1]
            }) : this.props.children
        }
    }
    e.s(["default", 0, s])
}]);