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

    function a({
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

    function n({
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

    function l({
        children: e,
        size: i = "md",
        bordered: a = !1,
        compact: l = !1,
        borderColor: o = "text-border",
        className: d
    }) {
        return (0, t.jsxs)("section", {
            className: (0, s.cn)("relative", l ? "section-wrapper-compact" : r[i], d),
            children: [a && (0, t.jsxs)("div", {
                className: (0, s.cn)("absolute inset-0 pointer-events-none hidden md:block", o),
                children: [(0, t.jsx)(n, {
                    side: "left"
                }), (0, t.jsx)(n, {
                    side: "right"
                })]
            }), e]
        })
    }
    e.s(["DashedBorderLine", () => a, "default", () => l])
}, 566306, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(770703),
        r = e.i(975157),
        i = e.i(153453);
    let a = (0, s.default)(() => e.A(932412).then(e => ({
            default: e.Dithering
        })), {
            loadableGenerated: {
                modules: [4456]
            },
            ssr: !1
        }),
        n = {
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
        l = {
            sm: 40,
            md: 80,
            lg: 120
        };

    function o({
        variant: e = "line",
        size: s = "lg",
        withBorderLines: o = !1,
        borderColor: d = "text-silver",
        color: c = "slate",
        waveBg: u = "bg-background",
        bg: h,
        className: m
    }) {
        let x = l[s],
            f = n[c];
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
            className: (0, r.cn)("relative border-t border-dashed border-b -mt-px", u, m),
            style: {
                borderTopColor: f,
                borderBottomColor: f
            },
            children: [(0, t.jsx)("div", {
                className: "relative pointer-events-none",
                style: {
                    height: x,
                    transform: "scaleY(-1)"
                },
                children: (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${f}00`,
                        colorFront: f,
                        shape: "wave",
                        type: "4x4",
                        size: 5,
                        speed: 0,
                        scale: 1.2
                    })
                })
            }), o && (0, t.jsxs)("div", {
                className: (0, r.cn)("absolute inset-0 pointer-events-none", d),
                children: [(0, t.jsx)(i.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(i.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = f + "26";
            return (0, t.jsxs)("div", {
                className: (0, r.cn)("relative border-t border-b border-silver", h || "bg-fog", m),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: x,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), o && (0, t.jsxs)("div", {
                    className: (0, r.cn)("absolute inset-0 pointer-events-none", d),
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
                height: x
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`section-${e.replace("section-","divider-")}`, m),
            style: {
                height: x
            }
        }) : (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", m)
        })
    }
    e.s(["default", () => o])
}, 904417, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645);
    let r = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

    function i({
        text: e,
        className: i = "",
        style: a
    }) {
        let [n, l] = (0, s.useState)(e || ""), [o, d] = (0, s.useState)(!0), [c, u] = (0, s.useState)(!1), [h, m] = (0, s.useState)(0);
        return (0, s.useEffect)(() => {
            let t, s = e || "";
            return (o || c) && (t = setInterval(() => {
                l(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !c && t < h ? s[t] : r[Math.floor(Math.random() * r.length)]).join("")), c || m(e => {
                    let r = e + 1;
                    return r > s.length && (d(!1), clearInterval(t)), r
                })
            }, 100)), () => clearInterval(t)
        }, [e, o, c, h]), (0, t.jsx)("div", {
            className: i,
            style: a,
            onMouseEnter: () => u(!0),
            onMouseLeave: () => {
                u(!1), d(!0), m(0)
            },
            children: (0, t.jsx)("span", {
                className: "font-mono",
                children: n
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
        a = e.i(519455),
        n = e.i(904417);

    function l({
        badge: e,
        title: l,
        subtitle: o,
        actionButton: d,
        secondaryButton: c,
        layout: u = {
            alignment: "center",
            padding: "section-wrapper"
        },
        containerClassName: h = "text-slate",
        contentClassName: m = "",
        borders: x = {
            top: !1,
            bottom: !1,
            className: "border-border"
        }
    }) {
        let f = {
                left: "text-left",
                center: "text-center",
                right: "text-right"
            }[u.alignment || "center"],
            p = !!d,
            v = u.buttonPlacement || "side",
            g = p && "left" === u.alignment && "side" === v,
            b = p && ("left" !== u.alignment || "below" === v),
            j = d && c ? (0, t.jsxs)("div", {
                className: "btn-hex-group",
                children: [(0, t.jsx)(a.Button, {
                    variant: "outline",
                    className: (0, i.cn)("btn-hex-notch", c.className),
                    asChild: !0,
                    children: (0, t.jsx)(s.default, {
                        href: c.href,
                        children: c.text
                    })
                }), (0, t.jsx)(a.Button, {
                    variant: "default",
                    className: d.className,
                    asChild: !0,
                    children: (0, t.jsx)(s.default, {
                        href: d.href,
                        children: d.text
                    })
                })]
            }) : d ? (0, t.jsx)(a.Button, {
                variant: "default",
                className: d.className,
                asChild: !0,
                children: (0, t.jsx)(s.default, {
                    href: d.href,
                    children: d.text
                })
            }) : null;
        return (0, t.jsx)("section", {
            className: (0, i.cn)("w-full", x.top && `border-t ${x.className}`, x.bottom && `border-b ${x.className}`, h),
            children: (0, t.jsxs)("div", {
                className: (0, i.cn)(u.padding, g ? "flex flex-col md:flex-row md:justify-between md:items-start gap-4" : "", m),
                children: [(0, t.jsxs)(r.motion.div, {
                    className: (0, i.cn)("inner-tight", g ? "flex-1" : "", f),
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
                    children: [e && (0, t.jsx)(n.AsciiText, {
                        text: e.withBrackets ? `[ ${e.text} ]` : e.text,
                        className: (0, i.cn)("label uppercase", e.className || "text-greptile-green"),
                        style: e.style
                    }), "string" == typeof l ? (0, t.jsx)("h2", {
                        children: l
                    }) : (0, t.jsx)("div", {
                        children: l
                    }), o && ("string" == typeof o ? (0, t.jsx)("p", {
                        className: "p-lg text-slate",
                        children: o
                    }) : (0, t.jsx)("div", {
                        children: o
                    })), b && j && (0, t.jsx)("div", {
                        className: (0, i.cn)("center" === u.alignment ? "flex justify-center" : "flex justify-start"),
                        children: j
                    })]
                }), g && j && (0, t.jsx)("div", {
                    className: "flex justify-start",
                    children: j
                })]
            })
        })
    }
    e.s(["default", () => l])
}, 283335, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(425246);
    let i = ["#FF7F59", "#3D3B4F", "#FFACFE", "#FFBCB3", "#FFCFFE"],
        a = Array.from({
            length: 30
        }, (e, t) => ({
            color: i[t % i.length],
            yOffset: (t - 15) * 3.5,
            width: ((e, t = 4) => Math.round(e * 10 ** t) / 10 ** t)(1.5 + .5 * Math.sin(.5 * t))
        }));

    function n(e, t, s, r, i) {
        let a = .85 * t,
            n = 80 + 8 * i,
            l = [];
        for (let t = 0; t <= 150; t++) {
            let i = (t / 150 * e).toFixed(2),
                o = (a + r + n * Math.sin(t / 150 * Math.PI * 2.4 + s)).toFixed(2);
            l.push(0 === t ? `M${i},${o}` : `L${i},${o}`)
        }
        return l.join("")
    }

    function l() {
        let e = (0, s.useRef)(null),
            r = (0, s.useRef)([]),
            i = (0, s.useRef)(0),
            l = (0, s.useCallback)(t => {
                if (!e.current) return;
                let s = 3e-4 * t;
                a.forEach((e, t) => {
                    let i = r.current[t];
                    if (!i) return;
                    let a = Math.sin(.8 * s + .2 * t),
                        l = n(1500, 400, s, e.yOffset + 2 * a, a);
                    i.setAttribute("d", l)
                }), i.current = requestAnimationFrame(l)
            }, []);
        return (0, s.useEffect)(() => (i.current = requestAnimationFrame(l), () => cancelAnimationFrame(i.current)), [l]), (0, t.jsx)("svg", {
            ref: e,
            viewBox: "0 0 1500 400",
            preserveAspectRatio: "none",
            className: "absolute inset-0 w-full h-full",
            children: a.map((e, s) => (0, t.jsx)("path", {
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
    let o = a.map(e => {
        let t = Math.sin(.05 * e.yOffset);
        return n(1500, 400, 0, e.yOffset + 2 * t, t)
    });

    function d() {
        return (0, t.jsx)("svg", {
            viewBox: "0 0 1500 400",
            preserveAspectRatio: "none",
            className: "absolute inset-0 w-full h-full",
            children: a.map((e, s) => (0, t.jsx)("path", {
                fill: "none",
                stroke: e.color,
                strokeWidth: e.width,
                opacity: 1,
                d: o[s]
            }, `${e.color}-${e.width}-${e.yOffset}`))
        })
    }

    function c({
        title: e = "Sign up for Greptile",
        primaryButtonText: s = "Start now",
        primaryButtonLink: i = "https://app.greptile.com/signup",
        secondaryButtonText: a = "View Pricing",
        secondaryButtonLink: n = "/pricing",
        animated: o = !1,
        children: c,
        badge: u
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
                children: o ? (0, t.jsx)(l, {}) : (0, t.jsx)(d, {})
            }), (0, t.jsx)("div", {
                className: "absolute inset-0",
                children: o ? (0, t.jsx)(l, {}) : (0, t.jsx)(d, {})
            }), (0, t.jsxs)("div", {
                className: "relative z-10 py-20 md:py-28 lg:py-36 px-6 md:px-12 lg:px-16 flex flex-col items-center text-center inner-loose",
                children: [u && (0, t.jsxs)("span", {
                    className: "label-xs !text-lime/60 mb-4",
                    children: ["[ ", u, " ]"]
                }), (0, t.jsx)("h2", {
                    className: "text-lime max-w-4xl",
                    children: e
                }), c || (0, t.jsxs)("div", {
                    className: "btn-hex-group",
                    children: [a && n && (0, t.jsx)(r.default, {
                        href: n,
                        className: "btn-hex-outline btn-hex-notch btn-hex-md md:btn-hex-lg !bg-lime !text-lime [&::after]:!bg-slate",
                        children: a
                    }), (0, t.jsx)(r.default, {
                        href: i,
                        className: "btn-hex btn-hex-md md:btn-hex-lg !bg-lime !text-slate",
                        children: s
                    })]
                })]
            })]
        })
    }
    e.s(["default", () => c])
}, 712477, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(427234),
        r = e.i(425246),
        i = e.i(657688);
    let a = (0, e.i(770703).default)(() => e.A(932412).then(e => ({
        default: e.Dithering
    })), {
        loadableGenerated: {
            modules: [4456]
        },
        ssr: !1
    });

    function n({
        id: e,
        title: n,
        description: l,
        visualContent: o,
        imageUrl: d,
        link: c,
        colorIndex: u = 0
    }) {
        let h = (u % 3 == 0, {
                bg: "bg-custom-white/50 hover:bg-custom-white/60",
                barBase: "bg-slate/20",
                barFull: "bg-slate",
                text: "text-slate"
            }),
            m = c.startsWith("http");
        return (0, t.jsx)(r.default, {
            href: c,
            className: "group block relative h-full",
            ...m && {
                target: "_blank",
                rel: "noopener noreferrer"
            },
            children: (0, t.jsxs)("div", {
                className: `h-full flex flex-col ${h.bg} transition-colors border border-border overflow-hidden`,
                children: [(0, t.jsxs)("div", {
                    className: "relative h-48 bg-white/50 border-b border-border overflow-hidden",
                    children: [(0, t.jsx)("div", {
                        className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                        children: (0, t.jsx)(a, {
                            style: {
                                width: "100%",
                                height: "100%"
                            },
                            colorBack: "#ECFFA300",
                            colorFront: "#ECFFA3",
                            shape: "wave",
                            type: "4x4",
                            size: 5,
                            speed: 1,
                            scale: 1.2
                        })
                    }), o || d && (0, t.jsx)(i.default, {
                        src: d,
                        alt: n,
                        fill: !0,
                        className: "object-cover"
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex-1 flex flex-col gap-3 p-6",
                    children: [(0, t.jsx)("h5", {
                        className: "text-slate",
                        children: n
                    }), (0, t.jsx)("p", {
                        className: "text-base text-tertiary flex-1",
                        children: l
                    }), (0, t.jsxs)("div", {
                        className: `flex items-center text-sm font-medium ${h.text}`,
                        children: ["Learn more", (0, t.jsx)(s.Icon, {
                            name: "ArrowRight",
                            size: "sm",
                            className: "ml-1 group-hover:translate-x-1 transition-transform"
                        })]
                    })]
                })]
            })
        })
    }
    e.s(["default", () => n])
}, 573055, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(657688),
        r = e.i(425246),
        i = e.i(975157),
        a = e.i(153453);

    function n({
        quote: e,
        authorName: n,
        authorTitle: l,
        company: o,
        companyLogo: d,
        authorImage: c,
        caseStudyLink: u,
        showCaseStudyButton: h = !0,
        className: m,
        logoClassName: x,
        buttonClassName: f,
        bgImage: p,
        accentColor: v = "text-slate",
        bgImageOpacity: g = .15,
        brutalist3d: b = !1,
        brutalistBorderColor: j
    }) {
        let y = (0, t.jsx)(a.default, {
            bordered: !0,
            compact: !0,
            className: m,
            children: (0, t.jsxs)("div", {
                className: "relative isolate flex flex-col items-center text-center gap-6 px-6 md:px-12 py-8 md:py-12 overflow-hidden",
                children: [p && (0, t.jsx)(s.default, {
                    src: p,
                    alt: "",
                    fill: !0,
                    className: "object-cover pointer-events-none -z-10",
                    style: {
                        opacity: g
                    }
                }), d && o && (0, t.jsx)(s.default, {
                    src: d,
                    alt: `${o} logo`,
                    width: 160,
                    height: 40,
                    className: (0, i.cn)("relative h-8 w-auto object-contain", x)
                }), (0, t.jsx)("blockquote", {
                    className: "relative max-w-3xl",
                    children: (0, t.jsxs)("h3", {
                        children: ["“", e, "”"]
                    })
                }), (0, t.jsxs)("div", {
                    className: "relative flex items-center gap-4",
                    children: [c && (0, t.jsxs)("div", {
                        className: "relative shrink-0",
                        children: [(0, t.jsx)(s.default, {
                            src: c,
                            alt: n,
                            width: 48,
                            height: 48,
                            className: "h-12 w-12 rounded-full grayscale contrast-125 brightness-110"
                        }), (0, t.jsx)("div", {
                            className: "absolute inset-0 rounded-full mix-blend-color",
                            style: {
                                background: "linear-gradient(135deg, #C5FFD6, #FFCFFE)"
                            }
                        }), (0, t.jsx)("div", {
                            className: (0, i.cn)("absolute -inset-1 rounded-full border border-dashed", v)
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "text-left",
                        children: [(0, t.jsxs)("p", {
                            className: (0, i.cn)("font-anybody italic font-medium text-lg", v),
                            children: [l, o ? ` @ ${o}` : ""]
                        }), (0, t.jsx)("p", {
                            className: (0, i.cn)("font-space-mono text-sm tracking-wider uppercase", v),
                            children: n
                        })]
                    })]
                }), u && h && (0, t.jsxs)(r.default, {
                    href: u,
                    className: (0, i.cn)("relative btn-hex-outline", f),
                    children: ["View ", o, " case study"]
                })]
            })
        });
        return b ? (0, t.jsxs)("div", {
            className: "section-wrapper-compact relative",
            children: [(0, t.jsx)("div", {
                className: (0, i.cn)("absolute inset-0 translate-x-3 translate-y-3 pointer-events-none", j ? ? "border-seafoam/30 bg-seafoam/10"),
                style: {
                    border: "1px solid"
                }
            }), (0, t.jsx)("div", {
                className: "relative",
                children: y
            })]
        }) : y
    }
    e.s(["default", () => n])
}, 516015, (e, t, s) => {}, 898547, (e, t, s) => {
    var r = e.i(247167);
    e.r(516015);
    var i = e.r(271645),
        a = i && "object" == typeof i && "default" in i ? i : {
            default: i
        },
        n = void 0 !== r.default && r.default.env && !0,
        l = function(e) {
            return "[object String]" === Object.prototype.toString.call(e)
        },
        o = function() {
            function e(e) {
                var t = void 0 === e ? {} : e,
                    s = t.name,
                    r = void 0 === s ? "stylesheet" : s,
                    i = t.optimizeForSpeed,
                    a = void 0 === i ? n : i;
                d(l(r), "`name` must be a string"), this._name = r, this._deletedRulePlaceholder = "#" + r + "-deleted-rule____{}", d("boolean" == typeof a, "`optimizeForSpeed` must be a boolean"), this._optimizeForSpeed = a, this._serverSheet = void 0, this._tags = [], this._injected = !1, this._rulesCount = 0;
                var o = "u" > typeof window && document.querySelector('meta[property="csp-nonce"]');
                this._nonce = o ? o.getAttribute("content") : null
            }
            var t, s = e.prototype;
            return s.setOptimizeForSpeed = function(e) {
                    d("boolean" == typeof e, "`setOptimizeForSpeed` accepts a boolean"), d(0 === this._rulesCount, "optimizeForSpeed cannot be when rules have already been inserted"), this.flush(), this._optimizeForSpeed = e, this.inject()
                }, s.isOptimizeForSpeed = function() {
                    return this._optimizeForSpeed
                }, s.inject = function() {
                    var e = this;
                    if (d(!this._injected, "sheet already injected"), this._injected = !0, "u" > typeof window && this._optimizeForSpeed) {
                        this._tags[0] = this.makeStyleTag(this._name), this._optimizeForSpeed = "insertRule" in this.getSheet(), this._optimizeForSpeed || (n || console.warn("StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."), this.flush(), this._injected = !0);
                        return
                    }
                    this._serverSheet = {
                        cssRules: [],
                        insertRule: function(t, s) {
                            return "number" == typeof s ? e._serverSheet.cssRules[s] = {
                                cssText: t
                            } : e._serverSheet.cssRules.push({
                                cssText: t
                            }), s
                        },
                        deleteRule: function(t) {
                            e._serverSheet.cssRules[t] = null
                        }
                    }
                }, s.getSheetForTag = function(e) {
                    if (e.sheet) return e.sheet;
                    for (var t = 0; t < document.styleSheets.length; t++)
                        if (document.styleSheets[t].ownerNode === e) return document.styleSheets[t]
                }, s.getSheet = function() {
                    return this.getSheetForTag(this._tags[this._tags.length - 1])
                }, s.insertRule = function(e, t) {
                    if (d(l(e), "`insertRule` accepts only strings"), "u" < typeof window) return "number" != typeof t && (t = this._serverSheet.cssRules.length), this._serverSheet.insertRule(e, t), this._rulesCount++;
                    if (this._optimizeForSpeed) {
                        var s = this.getSheet();
                        "number" != typeof t && (t = s.cssRules.length);
                        try {
                            s.insertRule(e, t)
                        } catch (t) {
                            return n || console.warn("StyleSheet: illegal rule: \n\n" + e + "\n\nSee https://stackoverflow.com/q/20007992 for more info"), -1
                        }
                    } else {
                        var r = this._tags[t];
                        this._tags.push(this.makeStyleTag(this._name, e, r))
                    }
                    return this._rulesCount++
                }, s.replaceRule = function(e, t) {
                    if (this._optimizeForSpeed || "u" < typeof window) {
                        var s = "u" > typeof window ? this.getSheet() : this._serverSheet;
                        if (t.trim() || (t = this._deletedRulePlaceholder), !s.cssRules[e]) return e;
                        s.deleteRule(e);
                        try {
                            s.insertRule(t, e)
                        } catch (r) {
                            n || console.warn("StyleSheet: illegal rule: \n\n" + t + "\n\nSee https://stackoverflow.com/q/20007992 for more info"), s.insertRule(this._deletedRulePlaceholder, e)
                        }
                    } else {
                        var r = this._tags[e];
                        d(r, "old rule at index `" + e + "` not found"), r.textContent = t
                    }
                    return e
                }, s.deleteRule = function(e) {
                    if ("u" < typeof window) return void this._serverSheet.deleteRule(e);
                    if (this._optimizeForSpeed) this.replaceRule(e, "");
                    else {
                        var t = this._tags[e];
                        d(t, "rule at index `" + e + "` not found"), t.parentNode.removeChild(t), this._tags[e] = null
                    }
                }, s.flush = function() {
                    this._injected = !1, this._rulesCount = 0, "u" > typeof window ? (this._tags.forEach(function(e) {
                        return e && e.parentNode.removeChild(e)
                    }), this._tags = []) : this._serverSheet.cssRules = []
                }, s.cssRules = function() {
                    var e = this;
                    return "u" < typeof window ? this._serverSheet.cssRules : this._tags.reduce(function(t, s) {
                        return s ? t = t.concat(Array.prototype.map.call(e.getSheetForTag(s).cssRules, function(t) {
                            return t.cssText === e._deletedRulePlaceholder ? null : t
                        })) : t.push(null), t
                    }, [])
                }, s.makeStyleTag = function(e, t, s) {
                    t && d(l(t), "makeStyleTag accepts only strings as second parameter");
                    var r = document.createElement("style");
                    this._nonce && r.setAttribute("nonce", this._nonce), r.type = "text/css", r.setAttribute("data-" + e, ""), t && r.appendChild(document.createTextNode(t));
                    var i = document.head || document.getElementsByTagName("head")[0];
                    return s ? i.insertBefore(r, s) : i.appendChild(r), r
                }, t = [{
                    key: "length",
                    get: function() {
                        return this._rulesCount
                    }
                }],
                function(e, t) {
                    for (var s = 0; s < t.length; s++) {
                        var r = t[s];
                        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
                    }
                }(e.prototype, t), e
        }();

    function d(e, t) {
        if (!e) throw Error("StyleSheet: " + t + ".")
    }
    var c = function(e) {
            for (var t = 5381, s = e.length; s;) t = 33 * t ^ e.charCodeAt(--s);
            return t >>> 0
        },
        u = {};

    function h(e, t) {
        if (!t) return "jsx-" + e;
        var s = String(t),
            r = e + s;
        return u[r] || (u[r] = "jsx-" + c(e + "-" + s)), u[r]
    }

    function m(e, t) {
        "u" < typeof window && (t = t.replace(/\/style/gi, "\\/style"));
        var s = e + t;
        return u[s] || (u[s] = t.replace(/__jsx-style-dynamic-selector/g, e)), u[s]
    }
    var x = function() {
            function e(e) {
                var t = void 0 === e ? {} : e,
                    s = t.styleSheet,
                    r = void 0 === s ? null : s,
                    i = t.optimizeForSpeed,
                    a = void 0 !== i && i;
                this._sheet = r || new o({
                    name: "styled-jsx",
                    optimizeForSpeed: a
                }), this._sheet.inject(), r && "boolean" == typeof a && (this._sheet.setOptimizeForSpeed(a), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
            }
            var t = e.prototype;
            return t.add = function(e) {
                var t = this;
                void 0 === this._optimizeForSpeed && (this._optimizeForSpeed = Array.isArray(e.children), this._sheet.setOptimizeForSpeed(this._optimizeForSpeed), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), "u" > typeof window && !this._fromServer && (this._fromServer = this.selectFromServer(), this._instancesCounts = Object.keys(this._fromServer).reduce(function(e, t) {
                    return e[t] = 0, e
                }, {}));
                var s = this.getIdAndRules(e),
                    r = s.styleId,
                    i = s.rules;
                if (r in this._instancesCounts) {
                    this._instancesCounts[r] += 1;
                    return
                }
                var a = i.map(function(e) {
                    return t._sheet.insertRule(e)
                }).filter(function(e) {
                    return -1 !== e
                });
                this._indices[r] = a, this._instancesCounts[r] = 1
            }, t.remove = function(e) {
                var t = this,
                    s = this.getIdAndRules(e).styleId;
                if (function(e, t) {
                        if (!e) throw Error("StyleSheetRegistry: " + t + ".")
                    }(s in this._instancesCounts, "styleId: `" + s + "` not found"), this._instancesCounts[s] -= 1, this._instancesCounts[s] < 1) {
                    var r = this._fromServer && this._fromServer[s];
                    r ? (r.parentNode.removeChild(r), delete this._fromServer[s]) : (this._indices[s].forEach(function(e) {
                        return t._sheet.deleteRule(e)
                    }), delete this._indices[s]), delete this._instancesCounts[s]
                }
            }, t.update = function(e, t) {
                this.add(t), this.remove(e)
            }, t.flush = function() {
                this._sheet.flush(), this._sheet.inject(), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
            }, t.cssRules = function() {
                var e = this,
                    t = this._fromServer ? Object.keys(this._fromServer).map(function(t) {
                        return [t, e._fromServer[t]]
                    }) : [],
                    s = this._sheet.cssRules();
                return t.concat(Object.keys(this._indices).map(function(t) {
                    return [t, e._indices[t].map(function(e) {
                        return s[e].cssText
                    }).join(e._optimizeForSpeed ? "" : "\n")]
                }).filter(function(e) {
                    return !!e[1]
                }))
            }, t.styles = function(e) {
                var t, s;
                return t = this.cssRules(), void 0 === (s = e) && (s = {}), t.map(function(e) {
                    var t = e[0],
                        r = e[1];
                    return a.default.createElement("style", {
                        id: "__" + t,
                        key: "__" + t,
                        nonce: s.nonce ? s.nonce : void 0,
                        dangerouslySetInnerHTML: {
                            __html: r
                        }
                    })
                })
            }, t.getIdAndRules = function(e) {
                var t = e.children,
                    s = e.dynamic,
                    r = e.id;
                if (s) {
                    var i = h(r, s);
                    return {
                        styleId: i,
                        rules: Array.isArray(t) ? t.map(function(e) {
                            return m(i, e)
                        }) : [m(i, t)]
                    }
                }
                return {
                    styleId: h(r),
                    rules: Array.isArray(t) ? t : [t]
                }
            }, t.selectFromServer = function() {
                return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(e, t) {
                    return e[t.id.slice(2)] = t, e
                }, {})
            }, e
        }(),
        f = i.createContext(null);

    function p() {
        return new x
    }

    function v() {
        return i.useContext(f)
    }
    f.displayName = "StyleSheetContext";
    var g = a.default.useInsertionEffect || a.default.useLayoutEffect,
        b = "u" > typeof window ? p() : void 0;

    function j(e) {
        var t = b || v();
        return t && ("u" < typeof window ? t.add(e) : g(function() {
            return t.add(e),
                function() {
                    t.remove(e)
                }
        }, [e.id, String(e.dynamic)])), null
    }
    j.dynamic = function(e) {
        return e.map(function(e) {
            return h(e[0], e[1])
        }).join(" ")
    }, s.StyleRegistry = function(e) {
        var t = e.registry,
            s = e.children,
            r = i.useContext(f),
            n = i.useState(function() {
                return r || t || p()
            })[0];
        return a.default.createElement(f.Provider, {
            value: n
        }, s)
    }, s.createStyleRegistry = p, s.style = j, s.useStyleRegistry = v
}, 437902, (e, t, s) => {
    t.exports = e.r(898547).style
}, 362411, 358133, 412409, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(975157);

    function i({
        children: e,
        cols: i = 3,
        split: a,
        className: n,
        dividerColor: l = "text-border",
        hideHorizontalDividers: o = !1,
        flat: d = !1
    }) {
        let c = s.default.Children.toArray(e).map((e, t) => ({
                key: s.default.isValidElement(e) && null !== e.key ? String(e.key) : `divider-item-${t}`,
                item: e
            })),
            u = [];
        for (let e = 0; e < c.length; e += i) u.push(c.slice(e, e + i));
        let h = "1-2" === a ? ["col-third", "col-two-thirds"] : "2-1" === a ? ["col-two-thirds", "col-third"] : null,
            m = 1 === i ? "col-full" : 2 === i ? "col-half" : 4 === i ? "col-quarter" : "col-third",
            x = i - 1;
        return (0, t.jsxs)("div", {
            className: (0, r.cn)("relative flex", l, n),
            children: [(0, t.jsx)("div", {
                className: "divider-double-solid-vertical shrink-0 self-stretch hidden md:block"
            }), (0, t.jsxs)("div", {
                className: "relative flex-1 min-w-0",
                children: [x > 0 && (0, t.jsx)("div", {
                    className: (0, r.cn)("absolute inset-0 pointer-events-none hidden md:flex", h ? "" : "justify-evenly"),
                    "aria-hidden": "true",
                    children: h ? (0, t.jsxs)(t.Fragment, {
                        children: [(0, t.jsx)("div", {
                            style: {
                                flex: "1-2" === a ? "1" : "2"
                            }
                        }), (0, t.jsx)("div", {
                            className: "divider-double-solid-vertical self-stretch"
                        }), (0, t.jsx)("div", {
                            style: {
                                flex: "1-2" === a ? "2" : "1"
                            }
                        })]
                    }) : Array.from({
                        length: x
                    }, (e, t) => `divider-${t}`).map(e => (0, t.jsx)("div", {
                        className: "divider-double-solid-vertical self-stretch"
                    }, e))
                }), d ? (0, t.jsxs)(t.Fragment, {
                    children: [!o && (0, t.jsx)("div", {
                        className: "divider-double-dashed"
                    }), (0, t.jsx)("div", {
                        className: "section-grid",
                        children: c.map(({
                            key: e,
                            item: s
                        }) => (0, t.jsx)("div", {
                            className: m,
                            children: s
                        }, e))
                    }), !o && (0, t.jsx)("div", {
                        className: "divider-double-dashed"
                    })]
                }) : (0, t.jsxs)(t.Fragment, {
                    children: [u.map(e => (0, t.jsxs)(s.Fragment, {
                        children: [!o && (0, t.jsx)("div", {
                            className: "divider-double-dashed"
                        }), (0, t.jsx)("div", {
                            className: "section-grid",
                            children: e.map(({
                                key: e,
                                item: s
                            }, r) => (0, t.jsx)("div", {
                                className: h ? h[r] : m,
                                children: s
                            }, e))
                        })]
                    }, e.map(({
                        key: e
                    }) => e).join("|"))), !o && (0, t.jsx)("div", {
                        className: "divider-double-dashed"
                    })]
                })]
            }), (0, t.jsx)("div", {
                className: "divider-double-solid-vertical shrink-0 self-stretch hidden md:block"
            })]
        })
    }
    e.s(["default", () => i], 358133), e.s([], 362411), e.s(["DividerGrid", () => i], 412409)
}, 334549, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(494881),
        r = e.i(437902),
        i = e.i(271645),
        a = e.i(657688),
        n = e.i(519455),
        l = e.i(425246),
        o = e.i(427234);

    function d({
        compact: e = !1,
        customText: s = "Want to integrate Greptile as a part of your workflow?"
    }) {
        return (0, t.jsxs)("div", {
            className: e ? "h-fit" : "sticky top-8 h-fit relative",
            children: [!e && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: "absolute -top-2 -left-2 w-4 h-4 border-l-2 border-t-2 border-slate"
                }), (0, t.jsx)("div", {
                    className: "absolute -top-2 -right-2 w-4 h-4 border-r-2 border-t-2 border-slate"
                }), (0, t.jsx)("div", {
                    className: "absolute -bottom-2 -left-2 w-4 h-4 border-l-2 border-b-2 border-slate"
                }), (0, t.jsx)("div", {
                    className: "absolute -bottom-2 -right-2 w-4 h-4 border-r-2 border-b-2 border-slate"
                })]
            }), (0, t.jsx)("div", {
                className: "flex flex-col relative overflow-hidden bg-slate",
                children: (0, t.jsxs)("div", {
                    className: `relative flex flex-col ${e?"p-4":"p-6"}`,
                    children: [(0, t.jsx)("h2", {
                        className: `${e?"text-sm":"text-base"} font-normal tracking-wide text-white text-center ${e?"mb-4":"mb-6"}`,
                        children: s
                    }), (0, t.jsx)(l.default, {
                        href: "/contact",
                        className: "block",
                        children: (0, t.jsxs)(n.Button, {
                            variant: "primary",
                            className: "w-full !text-slate",
                            size: e ? "sm" : "default",
                            children: [(0, t.jsx)(o.Icon, {
                                name: "Calendar",
                                size: "sm"
                            }), "Request a demo"]
                        })
                    })]
                })
            })]
        })
    }

    function c({
        primaryColor: e,
        highlightColor: s,
        title: n,
        companyLogo: l,
        companyName: o,
        demoRequestText: c,
        keyStats: u
    }) {
        let [h, m] = (0, i.useState)(!1), [x, f] = (0, i.useState)(!1);
        return (0, i.useEffect)(() => {
            setTimeout(() => m(!0), 300), setTimeout(() => f(!0), 800)
        }, []), (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(r.default, {
                id: "e7d05cbee1addcd1",
                children: "@keyframes fadeInOnce{0%{opacity:.1}50%{opacity:.5}to{opacity:.1}}@keyframes fadeIn{0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}"
            }), (0, t.jsxs)("div", {
                className: "jsx-e7d05cbee1addcd1 w-full relative overflow-hidden",
                children: [(0, t.jsx)("div", {
                    className: "jsx-e7d05cbee1addcd1 absolute inset-0",
                    children: (0, t.jsx)("div", {
                        style: {
                            gridTemplateColumns: "repeat(16, 1fr)"
                        },
                        className: "jsx-e7d05cbee1addcd1 w-full h-full grid",
                        children: Array.from({
                            length: 256
                        }).map((r, i) => {
                            let a = Math.floor(i / 16),
                                n = i % 16,
                                l = ((e, t, s) => {
                                    if (!/^#[0-9A-Fa-f]{6}$/.test(e) || !/^#[0-9A-Fa-f]{6}$/.test(t)) return console.error(`Invalid hex color format. Expected #RRGGBB, got: ${e}, ${t}`), "rgb(128, 128, 128)";
                                    s = Math.max(0, Math.min(1, s));
                                    try {
                                        let r = parseInt(e.slice(1), 16),
                                            i = parseInt(t.slice(1), 16),
                                            a = r >> 16 & 255,
                                            n = r >> 8 & 255,
                                            l = 255 & r,
                                            o = Math.round(a + ((i >> 16 & 255) - a) * s),
                                            d = Math.round(n + ((i >> 8 & 255) - n) * s),
                                            c = Math.round(l + ((255 & i) - l) * s);
                                        return `rgb(${o}, ${d}, ${c})`
                                    } catch (e) {
                                        return console.error("Error interpolating colors:", e), "rgb(128, 128, 128)"
                                    }
                                })(e, s, (a + n) / 30);
                            return (0, t.jsx)("div", {
                                className: `jsx-e7d05cbee1addcd1 w-full aspect-square ${15!==a?"border-b":""} ${15!==n?"border-r":""} border-border/15`,
                                children: (0, t.jsx)("div", {
                                    style: {
                                        backgroundColor: l,
                                        opacity: .1,
                                        animation: `fadeInOnce 2s ${.03*(a+n)}s both`
                                    },
                                    className: "jsx-e7d05cbee1addcd1 w-full h-full"
                                })
                            }, `${a}-${n}`)
                        })
                    })
                }), (0, t.jsx)("div", {
                    className: "jsx-e7d05cbee1addcd1 relative z-10 min-h-[400px] sm:min-h-[600px] p-6 sm:p-12",
                    children: (0, t.jsxs)("div", {
                        className: "jsx-e7d05cbee1addcd1 w-full max-w-7xl mx-auto",
                        children: [l && (0, t.jsx)("div", {
                            style: {
                                opacity: +!!h,
                                transform: h ? "translateY(0)" : "translateY(10px)",
                                transition: "all 0.5s ease-out"
                            },
                            className: "jsx-e7d05cbee1addcd1 mb-8",
                            children: (0, t.jsx)(a.default, {
                                src: l,
                                alt: o,
                                width: 120,
                                height: 40,
                                className: "h-8 sm:h-10 w-auto"
                            })
                        }), (0, t.jsxs)("div", {
                            style: {
                                opacity: +!!x,
                                transform: x ? "translateY(0)" : "translateY(10px)",
                                transition: "all 0.5s ease-out"
                            },
                            className: "jsx-e7d05cbee1addcd1",
                            children: [(0, t.jsx)("div", {
                                className: "jsx-e7d05cbee1addcd1 mb-6 sm:mb-12",
                                children: (0, t.jsx)("h1", {
                                    className: "jsx-e7d05cbee1addcd1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary leading-tight text-left max-w-5xl",
                                    children: n
                                })
                            }), u && (0, t.jsx)("div", {
                                className: "jsx-e7d05cbee1addcd1 flex gap-6 sm:gap-12",
                                children: u.map(e => (0, t.jsxs)("div", {
                                    className: "jsx-e7d05cbee1addcd1 text-left",
                                    children: [(0, t.jsx)("div", {
                                        className: "jsx-e7d05cbee1addcd1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-anybody text-slate",
                                        children: e.number
                                    }), (0, t.jsx)("div", {
                                        className: "jsx-e7d05cbee1addcd1 text-xs sm:text-sm text-primary/80 mt-1 font-mono font-semibold",
                                        children: e.label
                                    })]
                                }, `${e.number}-${e.label}`))
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "jsx-e7d05cbee1addcd1 mt-8 sm:mt-0 sm:absolute sm:bottom-12 sm:right-12 w-full sm:w-80",
                            children: [(0, t.jsx)("div", {
                                className: "jsx-e7d05cbee1addcd1 sm:hidden",
                                children: (0, t.jsx)(d, {
                                    compact: !0,
                                    customText: c
                                })
                            }), (0, t.jsx)("div", {
                                className: "jsx-e7d05cbee1addcd1 hidden sm:block",
                                children: (0, t.jsx)(d, {
                                    customText: c
                                })
                            })]
                        })]
                    })
                })]
            })]
        })
    }
    var u = e.i(916233),
        h = e.i(573055),
        m = e.i(153453),
        x = e.i(975157),
        f = e.i(712477);
    e.i(362411);
    var p = e.i(412409);

    function v({
        items: e,
        label: s = "Q&A"
    }) {
        let [r, a] = (0, i.useState)(0);
        return (0, t.jsx)("section", {
            className: "section-wrapper",
            children: (0, t.jsxs)("div", {
                className: "grid grid-cols-1 lg:grid-cols-[200px,1fr] gap-12 lg:gap-20 max-w-7xl mx-auto",
                children: [(0, t.jsx)("div", {
                    className: "text-center lg:text-left",
                    children: (0, t.jsx)("h3", {
                        className: "text-slate",
                        children: s
                    })
                }), (0, t.jsx)("div", {
                    className: "space-y-8",
                    children: e.map((e, s) => {
                        let i = r === s;
                        return (0, t.jsxs)("div", {
                            children: [(0, t.jsxs)("button", {
                                onClick: () => {
                                    a(r === s ? -1 : s)
                                },
                                className: "w-full flex items-center justify-between text-left group transition-all duration-200 hover:opacity-90",
                                children: [(0, t.jsx)("h4", {
                                    className: "pr-6 text-slate font-normal",
                                    children: e.question
                                }), (0, t.jsx)(o.Icon, {
                                    name: "CaretDown",
                                    className: (0, x.cn)("w-6 h-6 lg:w-8 lg:h-8 text-secondary flex-shrink-0 transition-transform duration-300", i && "rotate-180")
                                })]
                            }), (0, t.jsx)("div", {
                                className: (0, x.cn)("grid transition-all duration-300 ease-in-out", i ? "grid-rows-[1fr] mt-6" : "grid-rows-[0fr]"),
                                children: (0, t.jsx)("div", {
                                    className: "overflow-hidden",
                                    children: (0, t.jsx)("p", {
                                        className: "text-base text-primary leading-relaxed",
                                        children: e.answer
                                    })
                                })
                            })]
                        }, e.question)
                    })
                })]
            })
        })
    }

    function g({
        items: e
    }) {
        return e && 0 !== e.length ? (0, t.jsx)("section", {
            className: "section-wrapper-compact",
            children: (0, t.jsx)("div", {
                className: "flex flex-wrap lg:flex-nowrap",
                children: e.map((e, s) => (0, t.jsxs)(i.default.Fragment, {
                    children: [s > 0 && (0, t.jsx)("div", {
                        className: "divider-hatch-vertical text-border"
                    }), (0, t.jsxs)("div", {
                        className: "flex flex-col items-center py-4 px-3 flex-1",
                        children: [(0, t.jsx)("div", {
                            className: "w-8 h-8 rounded-md bg-primary/5 flex items-center justify-center mb-1.5",
                            children: (0, t.jsx)(o.Icon, {
                                name: e.icon,
                                className: "w-4 h-4 text-primary/50"
                            })
                        }), (0, t.jsxs)("div", {
                            className: "text-center font-mono",
                            children: [(0, t.jsx)("div", {
                                className: "text-xs font-semibold text-primary",
                                children: e.value
                            }), (0, t.jsx)("div", {
                                className: "text-xs text-primary/40 mt-0.5",
                                children: e.label
                            })]
                        })]
                    })]
                }, `${e.icon}-${e.value}-${e.label}`))
            })
        }) : null
    }
    var b = e.i(566306),
        j = e.i(283335);

    function y({
        data: e
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)(c, {
                primaryColor: e.colors ? .primary || "#1F1B21",
                highlightColor: e.colors ? .highlight || e.colors ? .secondary || "#FF5900",
                title: e.hero.title,
                companyLogo: e.company.logo,
                companyName: e.company.name,
                demoRequestText: e.hero.demoRequestText,
                keyStats: e.hero.stats ? .key
            }), e.hero.stats ? .company && e.hero.stats.company.length > 0 && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: "divider-hatch text-border"
                }), (0, t.jsx)(g, {
                    items: e.hero.stats.company
                }), (0, t.jsx)("div", {
                    className: "divider-hatch text-border"
                })]
            }), e.quoteSection && (0, t.jsx)(h.default, {
                quote: e.quoteSection.quote,
                authorName: e.quote.authorName,
                authorTitle: e.quoteSection.authorTitle || e.quote.authorTitle,
                company: e.quoteSection.company || e.company.name,
                authorImage: e.quote.authorImage,
                companyLogo: e.company.logo,
                className: "text-slate",
                accentColor: "text-slate",
                bgImage: "/patterns/rotate-fill-graph.webp",
                bgImageOpacity: .25
            }), (0, t.jsx)(b.default, {}), e.qaSection && (0, t.jsx)(v, {
                items: e.qaSection.items,
                label: "Q&A"
            }), (0, t.jsx)(b.default, {}), e.textSection && (0, t.jsx)(m.default, {
                compact: !0,
                children: (0, t.jsxs)(p.DividerGrid, {
                    cols: 2,
                    children: [(0, t.jsx)("div", {
                        className: "px-8 py-12 md:px-12 md:py-16",
                        children: (0, t.jsx)(u.default, {
                            badge: {
                                text: e.textSection.badge,
                                withBrackets: !0
                            },
                            title: e.textSection.title,
                            subtitle: e.textSection.subtitle,
                            layout: {
                                alignment: "left",
                                padding: "0"
                            }
                        })
                    }), (0, t.jsx)("div", {
                        className: "px-8 py-12 md:px-12 md:py-16 space-y-4",
                        children: e.textSection.paragraphs.map(e => (0, t.jsx)("p", {
                            className: "text-base text-primary leading-relaxed",
                            dangerouslySetInnerHTML: {
                                __html: e.replace(/"/g, "&ldquo;").replace(/"/g, "&rdquo;")
                            }
                        }, e))
                    })]
                })
            }), (0, t.jsx)(b.default, {}), (0, t.jsx)(b.default, {
                variant: "diagonal",
                withBorderLines: !0,
                bg: "bg-background",
                borderColor: "text-border"
            }), (0, t.jsx)(b.default, {}), e.relatedArticles && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)(u.default, {
                    badge: {
                        text: "KEEP READING",
                        withBrackets: !0
                    },
                    title: "Learn more about Greptile",
                    actionButton: {
                        text: "See docs",
                        href: s.SITE.docs,
                        className: "!bg-slate !text-fog"
                    },
                    layout: {
                        alignment: "left",
                        padding: "section-wrapper"
                    }
                }), (0, t.jsx)("div", {
                    className: "divider-ruler text-border"
                }), (0, t.jsx)(m.default, {
                    compact: !0,
                    children: (0, t.jsxs)(p.DividerGrid, {
                        cols: 4,
                        children: [(0, t.jsx)(f.default, {
                            id: "agent",
                            title: "AI Code Reviewer",
                            link: "/agent",
                            description: "The code reviewer that catches real bugs",
                            imageUrl: "/features/agent/image0.png",
                            colorIndex: 0
                        }), (0, t.jsx)(f.default, {
                            id: "trex",
                            title: "TREX: AI Test Generation",
                            link: "/trex",
                            description: "Test every code change",
                            imageUrl: "/features/trex/image0.png",
                            colorIndex: 1
                        }), (0, t.jsx)(f.default, {
                            id: "independence",
                            title: "Independence",
                            link: "/independence",
                            description: "The independent code validator",
                            imageUrl: "/features/independence/independence-diagram.png",
                            colorIndex: 2
                        }), (0, t.jsx)(f.default, {
                            id: "learning",
                            title: "Learning",
                            link: "/learning",
                            description: "Code reviews that get personalized over time",
                            imageUrl: "/features/learning/image0.png",
                            colorIndex: 3
                        })]
                    })
                }), (0, t.jsx)(b.default, {})]
            }), (0, t.jsx)(j.default, {
                title: "Greptile consistently catches more bugs in large repos",
                primaryButtonText: "Start now",
                primaryButtonLink: s.SITE.signup,
                secondaryButtonText: "Contact Sales",
                secondaryButtonLink: "/contact"
            }), (0, t.jsx)(b.default, {})]
        })
    }
    e.s(["default", () => y], 334549)
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);