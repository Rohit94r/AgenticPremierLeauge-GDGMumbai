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

    function i({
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
            children: [(0, t.jsx)(i, {
                position: "top",
                side: e
            }), (0, t.jsx)(i, {
                position: "bottom",
                side: e
            })]
        })
    }

    function a({
        side: e,
        className: r
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: (0, s.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", r),
                children: [(0, t.jsx)(i, {
                    position: "top",
                    side: e
                }), (0, t.jsx)(i, {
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
        size: i = "md",
        bordered: l = !1,
        compact: n = !1,
        borderColor: d = "text-border",
        className: o
    }) {
        return (0, t.jsxs)("section", {
            className: (0, s.cn)("relative", n ? "section-wrapper-compact" : r[i], o),
            children: [l && (0, t.jsxs)("div", {
                className: (0, s.cn)("absolute inset-0 pointer-events-none hidden md:block", d),
                children: [(0, t.jsx)(a, {
                    side: "left"
                }), (0, t.jsx)(a, {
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
        i = e.i(153453);
    let l = (0, s.default)(() => e.A(932412).then(e => ({
            default: e.Dithering
        })), {
            loadableGenerated: {
                modules: [4456]
            },
            ssr: !1
        }),
        a = {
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

    function d({
        variant: e = "line",
        size: s = "lg",
        withBorderLines: d = !1,
        borderColor: o = "text-silver",
        color: c = "slate",
        waveBg: x = "bg-background",
        bg: h,
        className: m
    }) {
        let u = n[s],
            p = a[c];
        if ("line" === e) return (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", m)
        });
        if ("double-dashed" === e) return (0, t.jsxs)("div", {
            className: (0, r.cn)("py-4", m),
            children: [(0, t.jsx)("div", {
                className: "border-t border-dashed border-border"
            }), (0, t.jsx)("div", {
                className: "border-t border-dashed border-border mt-8"
            })]
        });
        if ("wave" === e) return (0, t.jsxs)("div", {
            className: (0, r.cn)("relative border-t border-dashed border-b -mt-px", x, m),
            style: {
                borderTopColor: p,
                borderBottomColor: p
            },
            children: [(0, t.jsx)("div", {
                className: "relative pointer-events-none",
                style: {
                    height: u,
                    transform: "scaleY(-1)"
                },
                children: (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(l, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${p}00`,
                        colorFront: p,
                        shape: "wave",
                        type: "4x4",
                        size: 5,
                        speed: 0,
                        scale: 1.2
                    })
                })
            }), d && (0, t.jsxs)("div", {
                className: (0, r.cn)("absolute inset-0 pointer-events-none", o),
                children: [(0, t.jsx)(i.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(i.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = p + "26";
            return (0, t.jsxs)("div", {
                className: (0, r.cn)("relative border-t border-b border-silver", h || "bg-fog", m),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: u,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), d && (0, t.jsxs)("div", {
                    className: (0, r.cn)("absolute inset-0 pointer-events-none", o),
                    children: [(0, t.jsx)(i.DashedBorderLine, {
                        side: "left"
                    }), (0, t.jsx)(i.DashedBorderLine, {
                        side: "right"
                    })]
                })]
            })
        }
        return ["cross", "tick", "ruler", "plus", "bars", "hatch", "pixel"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`divider-${e}`, m),
            style: {
                height: u
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`section-${e.replace("section-","divider-")}`, m),
            style: {
                height: u
            }
        }) : (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", m)
        })
    }
    e.s(["default", () => d])
}, 904417, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645);
    let r = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

    function i({
        text: e,
        className: i = "",
        style: l
    }) {
        let [a, n] = (0, s.useState)(e || ""), [d, o] = (0, s.useState)(!0), [c, x] = (0, s.useState)(!1), [h, m] = (0, s.useState)(0);
        return (0, s.useEffect)(() => {
            let t, s = e || "";
            return (d || c) && (t = setInterval(() => {
                n(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !c && t < h ? s[t] : r[Math.floor(Math.random() * r.length)]).join("")), c || m(e => {
                    let r = e + 1;
                    return r > s.length && (o(!1), clearInterval(t)), r
                })
            }, 100)), () => clearInterval(t)
        }, [e, d, c, h]), (0, t.jsx)("div", {
            className: i,
            style: l,
            onMouseEnter: () => x(!0),
            onMouseLeave: () => {
                x(!1), o(!0), m(0)
            },
            children: (0, t.jsx)("span", {
                className: "font-mono",
                children: a
            })
        })
    }
    e.s(["AsciiText", () => i])
}, 916233, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(425246),
        r = e.i(846932),
        i = e.i(975157),
        l = e.i(519455),
        a = e.i(904417);

    function n({
        badge: e,
        title: n,
        subtitle: d,
        actionButton: o,
        secondaryButton: c,
        layout: x = {
            alignment: "center",
            padding: "section-wrapper"
        },
        containerClassName: h = "text-slate",
        contentClassName: m = "",
        borders: u = {
            top: !1,
            bottom: !1,
            className: "border-border"
        }
    }) {
        let p = {
                left: "text-left",
                center: "text-center",
                right: "text-right"
            }[x.alignment || "center"],
            f = !!o,
            b = x.buttonPlacement || "side",
            j = f && "left" === x.alignment && "side" === b,
            v = f && ("left" !== x.alignment || "below" === b),
            g = o && c ? (0, t.jsxs)("div", {
                className: "btn-hex-group",
                children: [(0, t.jsx)(l.Button, {
                    variant: "outline",
                    className: (0, i.cn)("btn-hex-notch", c.className),
                    asChild: !0,
                    children: (0, t.jsx)(s.default, {
                        href: c.href,
                        children: c.text
                    })
                }), (0, t.jsx)(l.Button, {
                    variant: "default",
                    className: o.className,
                    asChild: !0,
                    children: (0, t.jsx)(s.default, {
                        href: o.href,
                        children: o.text
                    })
                })]
            }) : o ? (0, t.jsx)(l.Button, {
                variant: "default",
                className: o.className,
                asChild: !0,
                children: (0, t.jsx)(s.default, {
                    href: o.href,
                    children: o.text
                })
            }) : null;
        return (0, t.jsx)("section", {
            className: (0, i.cn)("w-full", u.top && `border-t ${u.className}`, u.bottom && `border-b ${u.className}`, h),
            children: (0, t.jsxs)("div", {
                className: (0, i.cn)(x.padding, j ? "flex flex-col md:flex-row md:justify-between md:items-start gap-4" : "", m),
                children: [(0, t.jsxs)(r.motion.div, {
                    className: (0, i.cn)("inner-tight", j ? "flex-1" : "", p),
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
                    children: [e && (0, t.jsx)(a.AsciiText, {
                        text: e.withBrackets ? `[ ${e.text} ]` : e.text,
                        className: (0, i.cn)("label uppercase", e.className || "text-greptile-green"),
                        style: e.style
                    }), "string" == typeof n ? (0, t.jsx)("h2", {
                        children: n
                    }) : (0, t.jsx)("div", {
                        children: n
                    }), d && ("string" == typeof d ? (0, t.jsx)("p", {
                        className: "p-lg text-slate",
                        children: d
                    }) : (0, t.jsx)("div", {
                        children: d
                    })), v && g && (0, t.jsx)("div", {
                        className: (0, i.cn)("center" === x.alignment ? "flex justify-center" : "flex justify-start"),
                        children: g
                    })]
                }), j && g && (0, t.jsx)("div", {
                    className: "flex justify-start",
                    children: g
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
        i = e.i(566306);

    function l({
        label: e,
        dividerClassName: l = "divider-pixel-sm",
        labelClassName: a = "text-slate",
        lineClassName: n = "border-border/50",
        highlightOnView: d = !1,
        highlightColor: o = "#DAFF01",
        className: c
    }) {
        return (0, t.jsxs)("div", {
            className: (0, s.cn)(c),
            children: [(0, t.jsx)(i.default, {
                variant: "line",
                className: n
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-6 px-6 md:px-12 lg:px-16 py-1.5",
                children: [(0, t.jsx)("div", {
                    className: (0, s.cn)(l, "flex-1")
                }), (0, t.jsxs)("span", {
                    className: (0, s.cn)("font-space-mono text-[11px] md:text-xs 2xl:text-sm 3xl:text-base tracking-widest uppercase shrink-0 relative", a),
                    children: [d && (0, t.jsx)(r.motion.span, {
                        className: "absolute inset-0 -mx-1 -my-0.5 rounded-sm origin-left opacity-25",
                        style: {
                            backgroundColor: o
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
            }), (0, t.jsx)(i.default, {
                variant: "line",
                className: n
            })]
        })
    }
    e.s(["default", () => l])
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);