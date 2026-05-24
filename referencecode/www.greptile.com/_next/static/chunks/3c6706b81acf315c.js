(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 153453, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(975157);
    let r = {
        sm: "section-wrapper-sm",
        md: "section-wrapper-md",
        lg: "section-wrapper-lg",
        xl: "section-wrapper-xl"
    };

    function a({
        position: e,
        side: r
    }) {
        return (0, t.jsx)("svg", {
            width: "10",
            height: "12",
            viewBox: "0 0 10 12",
            className: (0, s.cn)("absolute", "top" === e ? "-top-[6px]" : "-bottom-[6px]", "left" === r ? "-left-[5px]" : "-right-[5px]"),
            children: (0, t.jsx)("polygon", {
                points: "5,0 10,3 10,9 5,12 0,9 0,3",
                fill: "currentColor",
                stroke: "currentColor",
                strokeWidth: "1"
            })
        })
    }

    function l({
        side: e,
        className: r
    }) {
        return (0, t.jsxs)("div", {
            className: (0, s.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", r),
            children: [(0, t.jsx)(a, {
                position: "top",
                side: e
            }), (0, t.jsx)(a, {
                position: "bottom",
                side: e
            })]
        })
    }

    function i({
        side: e,
        className: r
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: (0, s.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", r),
                children: [(0, t.jsx)(a, {
                    position: "top",
                    side: e
                }), (0, t.jsx)(a, {
                    position: "bottom",
                    side: e
                })]
            }), (0, t.jsxs)("svg", {
                className: (0, s.cn)("absolute top-0 bottom-0 h-full", "left" === e ? "left-0 w-8" : "right-0 w-8"),
                xmlns: "http://www.w3.org/2000/svg",
                width: "100%",
                height: "100%",
                children: [(0, t.jsx)("defs", {
                    children: (0, t.jsx)("pattern", {
                        id: `grid-${e}`,
                        width: "6",
                        height: "6",
                        patternUnits: "userSpaceOnUse",
                        children: (0, t.jsx)("path", {
                            d: "M 6 0 L 0 0 0 6",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "0.5",
                            opacity: "0.3"
                        })
                    })
                }), (0, t.jsx)("rect", {
                    width: "100%",
                    height: "100%",
                    fill: `url(#grid-${e})`
                })]
            })]
        })
    }

    function n({
        children: e,
        size: a = "md",
        bordered: l = !1,
        compact: n = !1,
        borderColor: o = "text-border",
        className: c
    }) {
        return (0, t.jsxs)("section", {
            className: (0, s.cn)("relative", n ? "section-wrapper-compact" : r[a], c),
            children: [l && (0, t.jsxs)("div", {
                className: (0, s.cn)("absolute inset-0 pointer-events-none hidden md:block", o),
                children: [(0, t.jsx)(i, {
                    side: "left"
                }), (0, t.jsx)(i, {
                    side: "right"
                })]
            }), e]
        })
    }
    e.s(["DashedBorderLine", () => l, "default", () => n])
}, 566306, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(770703),
        r = e.i(975157),
        a = e.i(153453);
    let l = (0, s.default)(() => e.A(932412).then(e => ({
            default: e.Dithering
        })), {
            loadableGenerated: {
                modules: [4456]
            },
            ssr: !1
        }),
        i = {
            slate: "#3D3B4F",
            fog: "#EEEEEE",
            silver: "#D6D6D6",
            violet: "#756CF5",
            blue: "#5882FF",
            sky: "#71ADFF",
            steel: "#A1C1DA",
            lavender: "#FFCFFE",
            coral: "#FF7F59",
            magenta: "#FFACFE",
            seafoam: "#C5FFD6",
            background: "#E0E0E0",
            dark: "#2a2a2a"
        },
        n = {
            sm: 40,
            md: 80,
            lg: 120
        };

    function o({
        variant: e = "line",
        size: s = "lg",
        withBorderLines: o = !1,
        borderColor: c = "text-silver",
        color: d = "slate",
        waveBg: x = "bg-background",
        bg: m,
        className: h
    }) {
        let p = n[s],
            u = i[d];
        if ("line" === e) return (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", h)
        });
        if ("double-dashed" === e) return (0, t.jsxs)("div", {
            className: (0, r.cn)("py-4", h),
            children: [(0, t.jsx)("div", {
                className: "border-t border-dashed border-border"
            }), (0, t.jsx)("div", {
                className: "border-t border-dashed border-border mt-8"
            })]
        });
        if ("wave" === e) return (0, t.jsxs)("div", {
            className: (0, r.cn)("relative border-t border-dashed border-b -mt-px", x, h),
            style: {
                borderTopColor: u,
                borderBottomColor: u
            },
            children: [(0, t.jsx)("div", {
                className: "relative pointer-events-none",
                style: {
                    height: p,
                    transform: "scaleY(-1)"
                },
                children: (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(l, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${u}00`,
                        colorFront: u,
                        shape: "wave",
                        type: "4x4",
                        size: 5,
                        speed: 0,
                        scale: 1.2
                    })
                })
            }), o && (0, t.jsxs)("div", {
                className: (0, r.cn)("absolute inset-0 pointer-events-none", c),
                children: [(0, t.jsx)(a.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(a.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = u + "26";
            return (0, t.jsxs)("div", {
                className: (0, r.cn)("relative border-t border-b border-silver", m || "bg-fog", h),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: p,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), o && (0, t.jsxs)("div", {
                    className: (0, r.cn)("absolute inset-0 pointer-events-none", c),
                    children: [(0, t.jsx)(a.DashedBorderLine, {
                        side: "left"
                    }), (0, t.jsx)(a.DashedBorderLine, {
                        side: "right"
                    })]
                })]
            })
        }
        return ["cross", "tick", "ruler", "plus", "bars", "hatch", "pixel"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`divider-${e}`, h),
            style: {
                height: p
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`section-${e.replace("section-","divider-")}`, h),
            style: {
                height: p
            }
        }) : (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", h)
        })
    }
    e.s(["default", () => o])
}, 904417, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645);
    let r = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

    function a({
        text: e,
        className: a = "",
        style: l
    }) {
        let [i, n] = (0, s.useState)(e || ""), [o, c] = (0, s.useState)(!0), [d, x] = (0, s.useState)(!1), [m, h] = (0, s.useState)(0);
        return (0, s.useEffect)(() => {
            let t, s = e || "";
            return (o || d) && (t = setInterval(() => {
                n(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !d && t < m ? s[t] : r[Math.floor(Math.random() * r.length)]).join("")), d || h(e => {
                    let r = e + 1;
                    return r > s.length && (c(!1), clearInterval(t)), r
                })
            }, 100)), () => clearInterval(t)
        }, [e, o, d, m]), (0, t.jsx)("div", {
            className: a,
            style: l,
            onMouseEnter: () => x(!0),
            onMouseLeave: () => {
                x(!1), c(!0), h(0)
            },
            children: (0, t.jsx)("span", {
                className: "font-mono",
                children: i
            })
        })
    }
    e.s(["AsciiText", () => a])
}, 916233, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(425246),
        r = e.i(846932),
        a = e.i(975157),
        l = e.i(519455),
        i = e.i(904417);

    function n({
        badge: e,
        title: n,
        subtitle: o,
        actionButton: c,
        secondaryButton: d,
        layout: x = {
            alignment: "center",
            padding: "section-wrapper"
        },
        containerClassName: m = "text-slate",
        contentClassName: h = "",
        borders: p = {
            top: !1,
            bottom: !1,
            className: "border-border"
        }
    }) {
        let u = {
                left: "text-left",
                center: "text-center",
                right: "text-right"
            }[x.alignment || "center"],
            f = !!c,
            g = x.buttonPlacement || "side",
            b = f && "left" === x.alignment && "side" === g,
            j = f && ("left" !== x.alignment || "below" === g),
            v = c && d ? (0, t.jsxs)("div", {
                className: "btn-hex-group",
                children: [(0, t.jsx)(l.Button, {
                    variant: "outline",
                    className: (0, a.cn)("btn-hex-notch", d.className),
                    asChild: !0,
                    children: (0, t.jsx)(s.default, {
                        href: d.href,
                        children: d.text
                    })
                }), (0, t.jsx)(l.Button, {
                    variant: "default",
                    className: c.className,
                    asChild: !0,
                    children: (0, t.jsx)(s.default, {
                        href: c.href,
                        children: c.text
                    })
                })]
            }) : c ? (0, t.jsx)(l.Button, {
                variant: "default",
                className: c.className,
                asChild: !0,
                children: (0, t.jsx)(s.default, {
                    href: c.href,
                    children: c.text
                })
            }) : null;
        return (0, t.jsx)("section", {
            className: (0, a.cn)("w-full", p.top && `border-t ${p.className}`, p.bottom && `border-b ${p.className}`, m),
            children: (0, t.jsxs)("div", {
                className: (0, a.cn)(x.padding, b ? "flex flex-col md:flex-row md:justify-between md:items-start gap-4" : "", h),
                children: [(0, t.jsxs)(r.motion.div, {
                    className: (0, a.cn)("inner-tight", b ? "flex-1" : "", u),
                    initial: {
                        opacity: 0,
                        filter: "blur(6px)",
                        scale: .98
                    },
                    whileInView: {
                        opacity: 1,
                        filter: "blur(0px)",
                        scale: 1
                    },
                    viewport: {
                        once: !0,
                        margin: "-80px"
                    },
                    transition: {
                        duration: .5,
                        ease: "easeOut"
                    },
                    children: [e && (0, t.jsx)(i.AsciiText, {
                        text: e.withBrackets ? `[ ${e.text} ]` : e.text,
                        className: (0, a.cn)("label uppercase", e.className || "text-greptile-green"),
                        style: e.style
                    }), "string" == typeof n ? (0, t.jsx)("h2", {
                        children: n
                    }) : (0, t.jsx)("div", {
                        children: n
                    }), o && ("string" == typeof o ? (0, t.jsx)("p", {
                        className: "p-lg text-slate",
                        children: o
                    }) : (0, t.jsx)("div", {
                        children: o
                    })), j && v && (0, t.jsx)("div", {
                        className: (0, a.cn)("center" === x.alignment ? "flex justify-center" : "flex justify-start"),
                        children: v
                    })]
                }), b && v && (0, t.jsx)("div", {
                    className: "flex justify-start",
                    children: v
                })]
            })
        })
    }
    e.s(["default", () => n])
}, 84469, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(975157),
        r = e.i(846932),
        a = e.i(566306);

    function l({
        label: e,
        dividerClassName: l = "divider-pixel-sm",
        labelClassName: i = "text-slate",
        lineClassName: n = "border-border/50",
        highlightOnView: o = !1,
        highlightColor: c = "#DAFF01",
        className: d
    }) {
        return (0, t.jsxs)("div", {
            className: (0, s.cn)(d),
            children: [(0, t.jsx)(a.default, {
                variant: "line",
                className: n
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-6 px-6 md:px-12 lg:px-16 py-1.5",
                children: [(0, t.jsx)("div", {
                    className: (0, s.cn)(l, "flex-1")
                }), (0, t.jsxs)("span", {
                    className: (0, s.cn)("font-space-mono text-[11px] md:text-xs 2xl:text-sm 3xl:text-base tracking-widest uppercase shrink-0 relative", i),
                    children: [o && (0, t.jsx)(r.motion.span, {
                        className: "absolute inset-0 -mx-1 -my-0.5 rounded-sm origin-left opacity-25",
                        style: {
                            backgroundColor: c
                        },
                        initial: {
                            scaleX: 0
                        },
                        whileInView: {
                            scaleX: 1
                        },
                        viewport: {
                            once: !0,
                            margin: "-40px"
                        },
                        transition: {
                            duration: .6,
                            ease: [.22, 1, .36, 1]
                        }
                    }), (0, t.jsx)("span", {
                        className: "relative",
                        children: e
                    })]
                }), (0, t.jsx)("div", {
                    className: (0, s.cn)(l, "flex-1")
                })]
            }), (0, t.jsx)(a.default, {
                variant: "line",
                className: n
            })]
        })
    }
    e.s(["default", () => l])
}, 283335, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(425246);
    let a = ["#FF7F59", "#3D3B4F", "#FFACFE", "#FFBCB3", "#FFCFFE"],
        l = Array.from({
            length: 30
        }, (e, t) => ({
            color: a[t % a.length],
            yOffset: (t - 15) * 3.5,
            width: ((e, t = 4) => Math.round(e * 10 ** t) / 10 ** t)(1.5 + .5 * Math.sin(.5 * t))
        }));

    function i(e, t, s, r, a) {
        let l = .85 * t,
            i = 80 + 8 * a,
            n = [];
        for (let t = 0; t <= 150; t++) {
            let a = (t / 150 * e).toFixed(2),
                o = (l + r + i * Math.sin(t / 150 * Math.PI * 2.4 + s)).toFixed(2);
            n.push(0 === t ? `M${a},${o}` : `L${a},${o}`)
        }
        return n.join("")
    }

    function n() {
        let e = (0, s.useRef)(null),
            r = (0, s.useRef)([]),
            a = (0, s.useRef)(0),
            n = (0, s.useCallback)(t => {
                if (!e.current) return;
                let s = 3e-4 * t;
                l.forEach((e, t) => {
                    let a = r.current[t];
                    if (!a) return;
                    let l = Math.sin(.8 * s + .2 * t),
                        n = i(1500, 400, s, e.yOffset + 2 * l, l);
                    a.setAttribute("d", n)
                }), a.current = requestAnimationFrame(n)
            }, []);
        return (0, s.useEffect)(() => (a.current = requestAnimationFrame(n), () => cancelAnimationFrame(a.current)), [n]), (0, t.jsx)("svg", {
            ref: e,
            viewBox: "0 0 1500 400",
            preserveAspectRatio: "none",
            className: "absolute inset-0 w-full h-full",
            children: l.map((e, s) => (0, t.jsx)("path", {
                ref: e => {
                    r.current[s] = e
                },
                fill: "none",
                stroke: e.color,
                strokeWidth: e.width,
                opacity: 1
            }, `${e.color}-${e.width}-${e.yOffset}`))
        })
    }
    let o = l.map(e => {
        let t = Math.sin(.05 * e.yOffset);
        return i(1500, 400, 0, e.yOffset + 2 * t, t)
    });

    function c() {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 1500 400",
            preserveAspectRatio: "none",
            className: "absolute inset-0 w-full h-full",
            children: l.map((e, s) => (0, t.jsx)("path", {
                fill: "none",
                stroke: e.color,
                strokeWidth: e.width,
                opacity: 1,
                d: o[s]
            }, `${e.color}-${e.width}-${e.yOffset}`))
        })
    }

    function d({
        title: e = "Sign up for Greptile",
        primaryButtonText: s = "Start now",
        primaryButtonLink: a = "https://app.greptile.com/signup",
        secondaryButtonText: l = "View Pricing",
        secondaryButtonLink: i = "/pricing",
        animated: o = !1,
        children: d,
        badge: x
    }) {
        return (0, t.jsxs)("div", {
            className: "relative bg-slate overflow-hidden isolate",
            children: [(0, t.jsx)("div", {
                className: "absolute inset-0 flex justify-evenly pointer-events-none opacity-20",
                "aria-hidden": "true",
                children: Array.from({
                    length: 8
                }, (e, t) => ({
                    key: `range-8-${t}`,
                    index: t
                })).map(({
                    key: e
                }) => (0, t.jsx)("div", {
                    className: "divider-tick-vertical h-full text-fog"
                }, e))
            }), (0, t.jsx)("div", {
                className: "absolute inset-0 opacity-30 pointer-events-none",
                style: {
                    transform: "scaleY(-1) translateY(60%)"
                },
                children: o ? (0, t.jsx)(n, {}) : (0, t.jsx)(c, {})
            }), (0, t.jsx)("div", {
                className: "absolute inset-0",
                children: o ? (0, t.jsx)(n, {}) : (0, t.jsx)(c, {})
            }), (0, t.jsxs)("div", {
                className: "relative z-10 py-20 md:py-28 lg:py-36 px-6 md:px-12 lg:px-16 flex flex-col items-center text-center inner-loose",
                children: [x && (0, t.jsxs)("span", {
                    className: "label-xs !text-lime/60 mb-4",
                    children: ["[ ", x, " ]"]
                }), (0, t.jsx)("h2", {
                    className: "text-lime max-w-4xl",
                    children: e
                }), d || (0, t.jsxs)("div", {
                    className: "btn-hex-group",
                    children: [l && i && (0, t.jsx)(r.default, {
                        href: i,
                        className: "btn-hex-outline btn-hex-notch btn-hex-md md:btn-hex-lg !bg-lime !text-lime [&::after]:!bg-slate",
                        children: l
                    }), (0, t.jsx)(r.default, {
                        href: a,
                        className: "btn-hex btn-hex-md md:btn-hex-lg !bg-lime !text-slate",
                        children: s
                    })]
                })]
            })]
        })
    }
    e.s(["default", () => d])
}, 279241, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(846932),
        r = e.i(271645),
        a = e.i(749652);
    let l = {
        some: 0,
        all: 1
    };
    var i = e.i(975157);
    let n = {
        up: {
            translateY: 24
        },
        down: {
            translateY: -24
        },
        left: {
            translateX: 24
        },
        right: {
            translateX: -24
        }
    };

    function o({
        type: e = "fade",
        children: o,
        delay: c = .1,
        direction: d = "up",
        className: x = ""
    }) {
        let m = (0, r.useRef)(null),
            h = function(e, {
                root: t,
                margin: s,
                amount: i,
                once: n = !1,
                initial: o = !1
            } = {}) {
                let [c, d] = (0, r.useState)(o);
                return (0, r.useEffect)(() => {
                    if (!e.current || n && c) return;
                    let r = {
                        root: t && t.current || void 0,
                        margin: s,
                        amount: i
                    };
                    return function(e, t, {
                        root: s,
                        margin: r,
                        amount: i = "some"
                    } = {}) {
                        let n = (0, a.resolveElements)(e),
                            o = new WeakMap,
                            c = new IntersectionObserver(e => {
                                e.forEach(e => {
                                    let s = o.get(e.target);
                                    if (!!s !== e.isIntersecting)
                                        if (e.isIntersecting) {
                                            let s = t(e.target, e);
                                            "function" == typeof s ? o.set(e.target, s) : c.unobserve(e.target)
                                        } else "function" == typeof s && (s(e), o.delete(e.target))
                                })
                            }, {
                                root: s,
                                rootMargin: r,
                                threshold: "number" == typeof i ? i : l[i]
                            });
                        return n.forEach(e => c.observe(e)), () => c.disconnect()
                    }(e.current, () => (d(!0), n ? void 0 : () => d(!1)), r)
                }, [t, e, s, n, i]), c
            }(m),
            p = {
                opacity: 0,
                ..."scale" === e ? {
                    scale: .95
                } : {
                    scale: 1
                },
                ...n[d]
            };
        return (0, t.jsx)("div", {
            ref: m,
            className: (0, i.default)(x),
            children: (0, t.jsx)(s.motion.div, {
                className: "h-full w-full",
                initial: p,
                animate: h ? {
                    opacity: 1,
                    scale: 1,
                    translateY: 0,
                    translateX: 0
                } : p,
                transition: {
                    duration: .2 * !!h,
                    ease: "easeOut",
                    delay: h ? c : 0
                },
                children: o
            })
        })
    }
    e.s(["default", () => o], 279241)
}, 767938, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(657688),
        r = e.i(271645),
        a = e.i(975157),
        l = e.i(427234),
        i = e.i(153453),
        n = e.i(916233);
    let o = {
            nvidia: "seafoam",
            openclaw: "peach",
            posthog: "lavender",
            "netflix-metaflow": "magenta",
            "meta-pytorch": "ice",
            solana: "sky"
        },
        c = {
            seafoam: {
                text: "text-seafoam",
                iconBg: "bg-seafoam/20",
                iconBorder: "border-seafoam/40",
                cardBorder: "border-seafoam/50",
                hex: "#C5FFD6"
            },
            coral: {
                text: "text-coral",
                iconBg: "bg-coral/20",
                iconBorder: "border-coral/40",
                cardBorder: "border-coral/50",
                hex: "#FF7F59"
            },
            sky: {
                text: "text-sky",
                iconBg: "bg-sky/20",
                iconBorder: "border-sky/40",
                cardBorder: "border-sky/50",
                hex: "#71ADFF"
            },
            magenta: {
                text: "text-magenta",
                iconBg: "bg-magenta/20",
                iconBorder: "border-magenta/40",
                cardBorder: "border-magenta/50",
                hex: "#FFACFE"
            },
            violet: {
                text: "text-violet",
                iconBg: "bg-violet/20",
                iconBorder: "border-violet/40",
                cardBorder: "border-violet/50",
                hex: "#756CF5"
            },
            pink: {
                text: "text-pink",
                iconBg: "bg-pink/20",
                iconBorder: "border-pink/40",
                cardBorder: "border-pink/50",
                hex: "#F783A3"
            },
            blue: {
                text: "text-blue",
                iconBg: "bg-blue/20",
                iconBorder: "border-blue/40",
                cardBorder: "border-blue/50",
                hex: "#5882FF"
            },
            lavender: {
                text: "text-lavender",
                iconBg: "bg-lavender/20",
                iconBorder: "border-lavender/40",
                cardBorder: "border-lavender/50",
                hex: "#FFCFFE"
            },
            ice: {
                text: "text-ice",
                iconBg: "bg-ice/20",
                iconBorder: "border-ice/40",
                cardBorder: "border-ice/50",
                hex: "#D6E5FF"
            },
            peach: {
                text: "text-peach",
                iconBg: "bg-peach/20",
                iconBorder: "border-peach/40",
                cardBorder: "border-peach/50",
                hex: "#FFBCB3"
            }
        };

    function d({
        bug: e,
        accent: r
    }) {
        let a = e.repository || e.slug;
        return (0, t.jsxs)("div", {
            className: "flex flex-col overflow-hidden rounded-lg border border-dashed border-slate/30 bg-fog",
            children: [(0, t.jsxs)("div", {
                className: "border-b border-dashed border-slate/30 px-4 py-2.5 flex items-center gap-2",
                children: [(0, t.jsx)(l.Icon, {
                    name: "File",
                    className: "h-3.5 w-3.5 text-slate/40"
                }), (0, t.jsx)("span", {
                    className: "font-space-mono text-[11px] font-medium text-slate/60 truncate flex-1",
                    children: a
                }), e.metadata.category && (0, t.jsx)("span", {
                    className: "font-space-mono text-[9px] uppercase tracking-wider shrink-0 px-1.5 py-0.5 rounded-sm text-slate bg-slate/10",
                    children: e.metadata.category
                })]
            }), (0, t.jsxs)("div", {
                className: "flex flex-1 flex-col px-4 py-3",
                children: [(0, t.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [(0, t.jsx)("div", {
                        className: "flex h-6 w-6 items-center justify-center rounded bg-greptile-green",
                        children: (0, t.jsx)(s.default, {
                            src: "/greptile-logo-black.svg",
                            alt: "Greptile",
                            width: 14,
                            height: 14,
                            className: "h-3.5 w-3.5"
                        })
                    }), (0, t.jsx)("span", {
                        className: "text-[13px] text-slate/70",
                        children: "greptile"
                    })]
                }), (0, t.jsx)("p", {
                    className: "mt-2 font-anybody text-base md:text-lg font-bold leading-tight text-slate",
                    children: e.metadata.title
                })]
            }), (0, t.jsxs)("a", {
                href: e.githubLink,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center justify-center gap-1.5 w-full border-t border-dashed border-slate/30 px-4 py-2.5 text-center font-space-mono text-[11px] uppercase tracking-wider transition-opacity text-slate bg-slate/10 hover:opacity-80",
                children: ["See PR", (0, t.jsx)(l.Icon, {
                    name: "ArrowRight",
                    className: "h-3 w-3"
                })]
            })]
        })
    }

    function x({
        company: e
    }) {
        return (0, t.jsx)("div", {
            className: "flex flex-wrap justify-center gap-4",
            children: e.stats.map(e => (0, t.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [(0, t.jsx)("div", {
                    className: "flex h-7 w-7 items-center justify-center border border-slate/30 bg-slate/5 text-slate",
                    children: (0, t.jsx)(l.Icon, {
                        name: e.icon,
                        className: "h-3.5 w-3.5"
                    })
                }), (0, t.jsxs)("div", {
                    className: "font-space-mono text-slate",
                    children: [(0, t.jsx)("div", {
                        className: "text-[11px] font-semibold",
                        children: e.value
                    }), (0, t.jsx)("div", {
                        className: "text-[9px]",
                        children: e.label
                    })]
                })]
            }, `${e.icon}-${e.value}-${e.label}`))
        })
    }

    function m({
        company: e
    }) {
        let s = c[o[e.id] || "seafoam"],
            [m, h] = (0, r.useState)(0),
            p = {
                height: 32,
                backgroundImage: "repeating-linear-gradient(to bottom, #3D3B4F 0px, #3D3B4F 1px, transparent 1px, transparent 5px)"
            };
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)("div", {
                className: "relative z-10 opacity-30",
                style: { ...p,
                    WebkitMaskImage: "linear-gradient(to bottom, transparent, black)",
                    maskImage: "linear-gradient(to bottom, transparent, black)"
                }
            }), (0, t.jsxs)(i.default, {
                bordered: !0,
                compact: !0,
                className: "relative z-10",
                children: [(0, t.jsx)(n.default, {
                    title: e.name,
                    subtitle: (0, t.jsx)(x, {
                        company: e,
                        accent: s
                    }),
                    layout: {
                        padding: "section-wrapper",
                        alignment: "center"
                    },
                    containerClassName: "text-slate"
                }), (0, t.jsx)("div", {
                    className: "divider-ruler opacity-30 text-slate",
                    style: {
                        transform: "scaleY(-1)"
                    }
                }), (0, t.jsxs)("div", {
                    className: "section-wrapper pb-8 md:pb-12",
                    children: [(0, t.jsx)("div", {
                        className: "hidden md:flex md:flex-col gap-4",
                        children: e.bugs.map(e => (0, t.jsx)(d, {
                            bug: e,
                            accent: s
                        }, e.slug))
                    }), (0, t.jsxs)("div", {
                        className: "md:hidden",
                        children: [(0, t.jsx)(d, {
                            bug: e.bugs[m],
                            accent: s
                        }), (0, t.jsxs)("div", {
                            className: "flex items-center justify-center gap-4 mt-4",
                            children: [(0, t.jsx)("button", {
                                onClick: () => h(e => Math.max(0, e - 1)),
                                disabled: 0 === m,
                                className: (0, a.cn)("flex items-center justify-center w-8 h-8 border border-dashed border-slate/40 rounded transition-opacity", 0 === m ? "opacity-30" : "opacity-80"),
                                children: (0, t.jsx)(l.Icon, {
                                    name: "ArrowLeft",
                                    className: "w-4 h-4 text-slate"
                                })
                            }), (0, t.jsx)("div", {
                                className: "flex gap-2",
                                children: e.bugs.map((e, s) => (0, t.jsx)("div", {
                                    className: (0, a.cn)("w-1.5 h-1.5 rounded-full transition-colors", s === m ? "bg-slate" : "bg-slate/20")
                                }, e.slug))
                            }), (0, t.jsx)("button", {
                                onClick: () => h(t => Math.min(e.bugs.length - 1, t + 1)),
                                disabled: m === e.bugs.length - 1,
                                className: (0, a.cn)("flex items-center justify-center w-8 h-8 border border-dashed border-slate/40 rounded transition-opacity", m === e.bugs.length - 1 ? "opacity-30" : "opacity-80"),
                                children: (0, t.jsx)(l.Icon, {
                                    name: "ArrowRight",
                                    className: "w-4 h-4 text-slate"
                                })
                            })]
                        })]
                    })]
                })]
            }), (0, t.jsx)("div", {
                className: "relative z-10 opacity-30",
                style: { ...p,
                    WebkitMaskImage: "linear-gradient(to top, transparent, black)",
                    maskImage: "linear-gradient(to top, transparent, black)"
                }
            })]
        })
    }
    e.s(["default", () => m])
}, 767626, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(279241),
        a = e.i(425246),
        l = e.i(427234),
        i = e.i(975157);

    function n({
        catchData: e,
        className: s = "",
        variant: r = "light"
    }) {
        let n = "dark" === r;
        return (0, t.jsxs)(a.default, {
            href: e.comment_url || e.pr_url,
            target: "_blank",
            rel: "noopener noreferrer",
            className: (0, i.cn)("group block border transition-colors p-4 2xl:p-5 3xl:p-6 h-[160px] 2xl:h-[200px] 3xl:h-[240px] flex flex-col", n ? "border-sage/20 bg-slate hover:bg-sage/5" : "border-border bg-white hover:bg-muted/30", s),
            children: [(0, t.jsx)("div", {
                className: "mb-2 2xl:mb-3",
                children: (0, t.jsx)("span", {
                    className: (0, i.cn)("text-[10px] 2xl:text-xs 3xl:text-sm font-mono uppercase tracking-wider px-1.5 2xl:px-2 py-0.5 2xl:py-1 border", n ? "text-lime border-lime/30 bg-lime/10" : "text-tertiary border-border"),
                    children: e.bug_category.split("_").map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")
                })
            }), (0, t.jsx)("p", {
                className: (0, i.cn)("text-sm 2xl:text-base 3xl:text-lg leading-relaxed line-clamp-3 flex-1 mb-2 2xl:mb-3", n ? "text-fog" : "text-primary"),
                children: e.title || function(e) {
                    if (!e) return "";
                    let t = e,
                        s = (t = (t = (t = (t = t.replace(/<[^>]*>/g, "")).replace(/\*\*([^*]+)\*\*/g, "$1")).replace(/`([^`]+)`/g, "$1")).replace(/\n/g, " ")).match(/^[^.!?]*[.!?]/);
                    return s && s[0].length < 200 ? s[0].trim() : t.slice(0, 150).trim() + "..."
                }(e.comment_body)
            }), (0, t.jsxs)("div", {
                className: (0, i.cn)("flex items-center gap-2 2xl:gap-3 text-xs 2xl:text-sm 3xl:text-base font-mono", n ? "text-sage/70" : "text-tertiary"),
                children: [(0, t.jsx)(l.Icon, {
                    name: "GithubLogo",
                    className: "w-3.5 h-3.5 2xl:w-4 2xl:h-4 3xl:w-5 3xl:h-5"
                }), (0, t.jsx)("span", {
                    children: e.repo
                }), (0, t.jsx)("span", {
                    children: "·"
                }), (0, t.jsxs)("span", {
                    children: ["#", e.pr_number]
                })]
            })]
        })
    }
    var o = e.i(916233),
        c = e.i(519455);

    function d({
        catches: e
    }) {
        let [a, l] = (0, s.useState)(9), i = e.slice(0, a), d = a < e.length;
        return 0 === e.length ? null : (0, t.jsxs)("section", {
            children: [(0, t.jsx)("div", {
                className: "border-t border-dashed border-border/40"
            }), (0, t.jsx)(o.default, {
                badge: {
                    text: "LIVE FEED",
                    withBrackets: !0,
                    className: "text-violet"
                },
                title: "Catching bugs in real-time.",
                subtitle: "See what Greptile is finding across open source repositories right now.",
                layout: {
                    alignment: "center",
                    padding: "section-wrapper"
                },
                containerClassName: "text-slate",
                contentClassName: "[&_.p-lg]:text-slate"
            }), (0, t.jsx)("div", {
                className: "divider-hatch text-slate/20"
            }), (0, t.jsxs)("div", {
                className: "section-wrapper",
                children: [(0, t.jsx)("div", {
                    className: "grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4",
                    children: i.map((e, s) => (0, t.jsx)(r.default, {
                        delay: s >= a - 9 ? .1 + s % 9 * .06 : 0,
                        direction: "up",
                        type: "scale",
                        children: (0, t.jsx)(n, {
                            catchData: e,
                            variant: "light"
                        })
                    }, `${e.repo}-${e.pr_number}-${e.title}`))
                }), d && (0, t.jsx)("div", {
                    className: "flex justify-center mt-8",
                    children: (0, t.jsx)(c.Button, {
                        variant: "secondary",
                        size: "default",
                        className: "!bg-slate !text-fog !border-slate hover:!bg-slate/90 font-medium",
                        onClick: () => l(e => e + 9),
                        children: "Load more"
                    })
                })]
            })]
        })
    }
    e.s(["default", () => d], 767626)
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);