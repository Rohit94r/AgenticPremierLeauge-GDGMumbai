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
        bg: u,
        className: m
    }) {
        let h = n[s],
            f = i[d];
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
                borderTopColor: f,
                borderBottomColor: f
            },
            children: [(0, t.jsx)("div", {
                className: "relative pointer-events-none",
                style: {
                    height: h,
                    transform: "scaleY(-1)"
                },
                children: (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(l, {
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
                className: (0, r.cn)("absolute inset-0 pointer-events-none", c),
                children: [(0, t.jsx)(a.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(a.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = f + "26";
            return (0, t.jsxs)("div", {
                className: (0, r.cn)("relative border-t border-b border-silver", u || "bg-fog", m),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: h,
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
            className: (0, r.cn)(`divider-${e}`, m),
            style: {
                height: h
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`section-${e.replace("section-","divider-")}`, m),
            style: {
                height: h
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

    function a({
        text: e,
        className: a = "",
        style: l
    }) {
        let [i, n] = (0, s.useState)(e || ""), [o, c] = (0, s.useState)(!0), [d, x] = (0, s.useState)(!1), [u, m] = (0, s.useState)(0);
        return (0, s.useEffect)(() => {
            let t, s = e || "";
            return (o || d) && (t = setInterval(() => {
                n(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !d && t < u ? s[t] : r[Math.floor(Math.random() * r.length)]).join("")), d || m(e => {
                    let r = e + 1;
                    return r > s.length && (c(!1), clearInterval(t)), r
                })
            }, 100)), () => clearInterval(t)
        }, [e, o, d, u]), (0, t.jsx)("div", {
            className: a,
            style: l,
            onMouseEnter: () => x(!0),
            onMouseLeave: () => {
                x(!1), c(!0), m(0)
            },
            children: (0, t.jsx)("span", {
                className: "font-mono",
                children: i
            })
        })
    }
    e.s(["AsciiText", () => a])
}, 740010, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(770703),
        r = e.i(271645);
    let a = (0, s.default)(() => e.A(139481).then(e => ({
        default: e.DotLottieWorkerReact
    })), {
        loadableGenerated: {
            modules: [578208]
        },
        ssr: !1
    });

    function l({
        src: e,
        autoplay: s,
        loop: l,
        style: i,
        className: n,
        onLoad: o,
        defer: c,
        lazy: d
    }) {
        let x = (0, r.useRef)(null),
            [u, m] = (0, r.useState)(!c && !d);
        if ((0, r.useEffect)(() => {
                if (!u) {
                    if (d) {
                        let e = x.current;
                        if (!e) return;
                        if ("u" < typeof IntersectionObserver) return void m(!0);
                        let t = new IntersectionObserver(e => {
                            for (let s of e)
                                if (s.isIntersecting) {
                                    m(!0), t.disconnect();
                                    break
                                }
                        }, {
                            rootMargin: "200px"
                        });
                        return t.observe(e), () => t.disconnect()
                    }
                    if (c) {
                        let e = window;
                        if ("function" == typeof e.requestIdleCallback) {
                            let t = e.requestIdleCallback(() => m(!0), {
                                timeout: 2e3
                            });
                            return () => e.cancelIdleCallback ? .(t)
                        }
                        let t = window.setTimeout(() => m(!0), 300);
                        return () => window.clearTimeout(t)
                    }
                }
            }, [c, d, u]), (0, r.useEffect)(() => {
                u && o ? .()
            }, [u, o]), !u) return (0, t.jsx)("div", {
            ref: x,
            style: i,
            className: n,
            "aria-hidden": "true"
        });
        let h = e.startsWith("/") ? new URL(e, window.location.origin).toString() : e;
        return (0, t.jsx)(a, {
            src: h,
            autoplay: s,
            loop: l,
            style: i,
            className: n
        })
    }
    e.s(["default", () => l])
}, 712477, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(427234),
        r = e.i(425246),
        a = e.i(657688);
    let l = (0, e.i(770703).default)(() => e.A(932412).then(e => ({
        default: e.Dithering
    })), {
        loadableGenerated: {
            modules: [4456]
        },
        ssr: !1
    });

    function i({
        id: e,
        title: i,
        description: n,
        visualContent: o,
        imageUrl: c,
        link: d,
        colorIndex: x = 0
    }) {
        let u = (x % 3 == 0, {
                bg: "bg-custom-white/50 hover:bg-custom-white/60",
                barBase: "bg-slate/20",
                barFull: "bg-slate",
                text: "text-slate"
            }),
            m = d.startsWith("http");
        return (0, t.jsx)(r.default, {
            href: d,
            className: "group block relative h-full",
            ...m && {
                target: "_blank",
                rel: "noopener noreferrer"
            },
            children: (0, t.jsxs)("div", {
                className: `h-full flex flex-col ${u.bg} transition-colors border border-border overflow-hidden`,
                children: [(0, t.jsxs)("div", {
                    className: "relative h-48 bg-white/50 border-b border-border overflow-hidden",
                    children: [(0, t.jsx)("div", {
                        className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                        children: (0, t.jsx)(l, {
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
                    }), o || c && (0, t.jsx)(a.default, {
                        src: c,
                        alt: i,
                        fill: !0,
                        className: "object-cover"
                    })]
                }), (0, t.jsxs)("div", {
                    className: "flex-1 flex flex-col gap-3 p-6",
                    children: [(0, t.jsx)("h5", {
                        className: "text-slate",
                        children: i
                    }), (0, t.jsx)("p", {
                        className: "text-base text-tertiary flex-1",
                        children: n
                    }), (0, t.jsxs)("div", {
                        className: `flex items-center text-sm font-medium ${u.text}`,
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
    e.s(["default", () => i])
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
}, 695755, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(425246),
        a = e.i(427234),
        l = e.i(975157);

    function i({
        items: e,
        type: r = "single",
        defaultOpen: a,
        className: i,
        dividerClassName: o
    }) {
        let [c, d] = s.useState(() => a ? Array.isArray(a) ? a : [a] : []);
        return (0, t.jsx)("div", {
            className: (0, l.cn)("", i),
            children: e.map((e, a) => {
                let i = e.id || `item-${a}`,
                    x = c.includes(i);
                return (0, t.jsxs)(s.Fragment, {
                    children: [a > 0 && (0, t.jsx)("hr", {
                        className: (0, l.cn)("border-t", o || "border-border")
                    }), (0, t.jsx)(n, {
                        trigger: e.trigger,
                        content: e.content,
                        isOpen: x,
                        onToggle: () => {
                            "single" === r ? d(e => e.includes(i) ? [] : [i]) : d(e => e.includes(i) ? e.filter(e => e !== i) : [...e, i])
                        }
                    })]
                }, i)
            })
        })
    }

    function n({
        trigger: e,
        content: s,
        isOpen: r,
        onToggle: i
    }) {
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)("h3", {
                className: "m-0",
                children: (0, t.jsxs)("button", {
                    className: "w-full py-4 text-left flex items-center justify-between hover:text-primary transition-colors group",
                    onClick: i,
                    children: [(0, t.jsx)("span", {
                        className: "text-sm md:text-base lg:text-base font-anybody text-primary block text-left tracking-normal",
                        children: e
                    }), (0, t.jsx)(a.Icon, {
                        name: "CaretDown",
                        size: "sm",
                        className: (0, l.cn)("text-secondary transition-transform duration-200", r && "rotate-180")
                    })]
                })
            }), (0, t.jsx)("div", {
                className: (0, l.cn)("grid transition-all duration-300 ease-in-out", r ? "grid-rows-[1fr]" : "grid-rows-[0fr]"),
                children: (0, t.jsx)("div", {
                    className: "overflow-hidden",
                    children: (0, t.jsx)("div", {
                        className: "pb-4",
                        children: "string" == typeof s ? (0, t.jsx)("p", {
                            className: "text-secondary",
                            children: s
                        }) : (0, t.jsx)("div", {
                            className: "text-secondary [&>p]:text-secondary",
                            children: s
                        })
                    })
                })
            })]
        })
    }
    var o = e.i(153453),
        c = e.i(24842);

    function d({
        faqItems: e,
        buttonText: a = "Get in touch",
        buttonHref: n = "/contact",
        colorClassName: d,
        dark: x = !1
    }) {
        let u = (0, s.useRef)(null),
            [m, h] = (0, s.useState)(!1);
        return (0, s.useEffect)(() => {
            let e = u.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && h(!0)
            }, {
                threshold: .2
            });
            return t.observe(e), () => t.disconnect()
        }, []), (0, t.jsx)("section", {
            ref: u,
            className: (0, l.cn)("relative w-full overflow-hidden", x ? "bg-slate" : "bg-background"),
            children: (0, t.jsxs)(o.default, {
                children: [(0, t.jsx)(c.default, {
                    side: "left",
                    squareColor: x ? "bg-seafoam" : "bg-lime",
                    lineColor: x ? "border-lavender/20" : void 0,
                    visible: m
                }), (0, t.jsx)(c.default, {
                    side: "right",
                    squareColor: x ? "bg-seafoam" : "bg-lime",
                    lineColor: x ? "border-lavender/20" : void 0,
                    visible: m
                }), (0, t.jsx)("div", {
                    className: "text-center mb-8",
                    children: (0, t.jsx)("h2", {
                        className: x ? "text-sage" : "text-slate",
                        children: "FAQ"
                    })
                }), (0, t.jsx)("div", {
                    className: "max-w-2xl mx-auto",
                    children: (0, t.jsx)(i, {
                        items: e.map((e, t) => ({
                            id: `faq-${t}`,
                            trigger: e.question,
                            content: e.answer
                        })),
                        type: "single",
                        className: (0, l.cn)(x ? "[&_span]:!text-sage [&_.text-secondary]:!text-sage/60" : "[&_span]:!text-slate [&_.text-secondary]:!text-slate", d),
                        dividerClassName: x ? "border-dashed border-lavender/20" : "border-dashed border-slate"
                    })
                }), (0, t.jsx)("div", {
                    className: "text-center mt-8",
                    children: (0, t.jsxs)("p", {
                        className: x ? "text-sage/60" : "text-secondary",
                        children: ["Can't find your answer here?", " ", n.startsWith("/") ? (0, t.jsx)(r.default, {
                            href: n,
                            scroll: !0,
                            className: (0, l.cn)("underline", x ? "text-sage hover:text-seafoam" : "hover:text-primary"),
                            children: a
                        }) : (0, t.jsx)("a", {
                            href: n,
                            className: (0, l.cn)("underline", x ? "text-sage hover:text-seafoam" : "hover:text-primary"),
                            children: a
                        }), "."]
                    })
                })]
            })
        })
    }
    e.s(["default", () => d], 695755)
}, 933544, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(153453);

    function a() {
        let [e, r] = (0, s.useState)(0xec59a10);
        (0, s.useEffect)(() => {
            let e = setInterval(() => {
                r(e => e + Math.floor(30 * Math.random()) + 10)
            }, 200);
            return () => clearInterval(e)
        }, []);
        let a = e.toString().padStart(9, "0").split("").map((e, t) => ({
            key: `digit-${t}`,
            digit: e
        }));
        return (0, t.jsx)("div", {
            className: "flex gap-1.5 flex-wrap",
            children: a.map(({
                key: e,
                digit: s
            }) => (0, t.jsx)("div", {
                className: "w-[clamp(28px,4vw,48px)] h-[clamp(40px,5.5vw,64px)] flex items-center justify-center font-mono text-[clamp(16px,2.5vw,28px)] font-bold bg-fog border border-greptile-green",
                style: {
                    color: "#756CF5",
                    textShadow: "0 0 6px #756CF5, 0 0 14px #756CF580"
                },
                children: s
            }, e))
        })
    }

    function l() {
        return (0, t.jsx)(r.default, {
            bordered: !0,
            compact: !0,
            children: (0, t.jsx)("div", {
                className: "section-wrapper",
                children: (0, t.jsxs)("div", {
                    className: "section-grid items-center",
                    children: [(0, t.jsx)("div", {
                        className: "col-third",
                        children: (0, t.jsx)("h3", {
                            className: "text-onyx",
                            children: "Issues Caught by Greptile"
                        })
                    }), (0, t.jsx)("div", {
                        className: "col-two-thirds flex justify-end",
                        children: (0, t.jsx)(a, {})
                    })]
                })
            })
        })
    }
    e.s(["default", () => l])
}, 24842, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(975157);
    let a = [
        [18, 52, 84],
        [10, 40, 72],
        [25, 60, 90],
        [15, 48, 78],
        [30, 65, 88],
        [8, 45, 70],
        [22, 55, 82],
        [12, 38, 75]
    ];

    function l({
        side: e,
        squareColor: l = "bg-lime",
        lineColor: i = "border-border",
        visible: n
    }) {
        let o = (0, s.useRef)(null),
            [c, d] = (0, s.useState)(!1),
            x = n ? ? c;
        return (0, s.useEffect)(() => {
            if (void 0 !== n) return;
            let e = o.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && d(!0)
            }, {
                threshold: .2
            });
            return t.observe(e), () => t.disconnect()
        }, [n]), (0, t.jsx)("div", {
            ref: o,
            className: (0, r.cn)("absolute inset-y-0 pointer-events-none z-[1] hidden xl:flex", "left" === e ? "left-0" : "right-0 flex-row-reverse"),
            style: {
                gap: 32
            },
            "aria-hidden": "true",
            children: a.map((e, s) => (0, t.jsx)("div", {
                className: (0, r.cn)("relative h-full border-l border-dashed transition-all duration-700 ease-out", i),
                style: {
                    transform: x ? "scaleY(1)" : "scaleY(0)",
                    transformOrigin: "top",
                    transitionDelay: `${80*s}ms`
                },
                children: e.map(e => (0, t.jsx)("div", {
                    className: (0, r.cn)("absolute w-2 h-2 -left-[4px]", l),
                    style: {
                        top: `${e}%`
                    }
                }, e))
            }, `line-${e.join("-")}`))
        })
    }
    e.s(["default", () => l])
}, 566124, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(657688),
        r = e.i(271645),
        a = e.i(846932),
        l = e.i(88653),
        i = e.i(770703),
        n = e.i(975157),
        o = e.i(153453),
        c = e.i(916233),
        d = e.i(84469);
    let x = (0, i.default)(() => e.A(932412).then(e => ({
            default: e.Dithering
        })), {
            loadableGenerated: {
                modules: [4456]
            },
            ssr: !1
        }),
        u = [{
            src: "/logos/home/substack.svg",
            alt: "Substack"
        }, {
            src: "/logos/home/klaviyo.svg",
            alt: "Klaviyo"
        }, {
            src: "/logos/home/retool.svg",
            alt: "Retool"
        }, {
            src: "/logos/home/nvidia.svg",
            alt: "Nvidia"
        }, {
            src: "/logos/home/brex.svg",
            alt: "Brex",
            className: "w-16 h-5 md:w-20 md:h-6"
        }, {
            src: "/logos/home/scale.svg",
            alt: "Scale"
        }, {
            src: "/logos/home/posthog.svg",
            alt: "PostHog"
        }, {
            src: "/logos/home/mintlify.svg",
            alt: "Mintlify"
        }, {
            src: "/logos/home/zapier.svg",
            alt: "Zapier"
        }, {
            src: "/logos/home/joby.svg",
            alt: "Joby"
        }, {
            src: "/logos/home/workos.svg",
            alt: "WorkOS"
        }, {
            src: "/logos/home/compass.svg",
            alt: "Compass"
        }, {
            src: "/logos/home/bilt.svg",
            alt: "Bilt"
        }, {
            src: "/logos/home/crossmint.svg",
            alt: "Crossmint"
        }, {
            src: "/logos/home/browserbase.svg",
            alt: "Browserbase"
        }, {
            src: "/logos/home/material-security.svg",
            alt: "Material Security"
        }];

    function m({
        dark: e
    }) {
        return (0, t.jsx)("div", {
            className: (0, n.cn)("grid grid-cols-4 lg:grid-cols-8 border-t border-dashed", e ? "border-sage/10" : "border-silver"),
            children: u.map(r => (0, t.jsx)("div", {
                className: (0, n.cn)("flex items-center justify-center h-14 md:h-16 border-r border-b border-dashed", e ? "border-sage/10 bg-slate/50" : "border-silver bg-fog/50"),
                children: (0, t.jsx)(s.default, {
                    src: r.src,
                    alt: r.alt,
                    width: 120,
                    height: 40,
                    className: (0, n.cn)("object-contain", r.className || "w-20 h-6 md:w-24 md:h-7", e ? "grayscale invert opacity-90" : "grayscale opacity-70")
                })
            }, r.alt))
        })
    }

    function h({
        value: e,
        label: s,
        className: r,
        dark: a
    }) {
        return (0, t.jsxs)("div", {
            className: (0, n.cn)("flex flex-col", a ? "text-lime/30" : "text-slate/20", r),
            children: [(0, t.jsx)("div", {
                className: "divider-bars"
            }), (0, t.jsxs)("div", {
                className: "flex flex-1",
                children: [(0, t.jsx)("div", {
                    className: "divider-bars-vertical shrink-0 self-stretch"
                }), (0, t.jsxs)("div", {
                    className: "flex-1 min-w-0 p-8 md:p-12 flex flex-col items-center justify-center text-center",
                    children: [(0, t.jsx)("h2", {
                        className: (0, n.cn)("mb-1 tabular-nums", a ? "text-lime" : "text-slate"),
                        children: e
                    }), (0, t.jsx)("span", {
                        className: (0, n.cn)("label-sm uppercase", a ? "!text-sage" : "text-slate"),
                        children: s
                    })]
                }), (0, t.jsx)("div", {
                    className: "divider-bars-vertical shrink-0 self-stretch"
                })]
            }), (0, t.jsx)("div", {
                className: "divider-bars"
            })]
        })
    }

    function f({
        catches: e,
        dark: s
    }) {
        let i = e.slice(0, 60),
            o = i.slice(0, 6).map((e, t) => ({
                catch_: e,
                key: t
            })),
            [c, d] = (0, r.useState)(o),
            x = (0, r.useRef)(6),
            u = (0, r.useRef)(6);
        return (0, r.useEffect)(() => {
            if (0 === i.length) return;
            let e = setInterval(() => {
                let e = i[x.current % i.length];
                x.current++, u.current++, d(t => [{
                    catch_: e,
                    key: u.current
                }, ...t].slice(0, 6))
            }, 2500);
            return () => clearInterval(e)
        }, [i]), (0, t.jsxs)("div", {
            className: (0, n.cn)("col-third flex flex-col", s ? "text-lime/30" : "text-slate/20"),
            children: [(0, t.jsx)("div", {
                className: "divider-bars"
            }), (0, t.jsxs)("div", {
                className: "flex flex-1",
                children: [(0, t.jsx)("div", {
                    className: "divider-bars-vertical shrink-0 self-stretch"
                }), (0, t.jsxs)("div", {
                    className: "flex-1 min-w-0 overflow-hidden relative",
                    children: [(0, t.jsx)("div", {
                        className: "absolute inset-0 z-10 pointer-events-none",
                        style: {
                            background: s ? "linear-gradient(to bottom, var(--color-slate) 0%, transparent 15%, transparent 85%, var(--color-slate) 100%)" : "linear-gradient(to bottom, var(--color-silver) 0%, transparent 15%, transparent 85%, var(--color-silver) 100%)"
                        }
                    }), (0, t.jsx)("div", {
                        className: "absolute inset-0 flex flex-col justify-between py-2 font-space-mono",
                        children: (0, t.jsx)(l.AnimatePresence, {
                            initial: !1,
                            children: c.map(({
                                catch_: e,
                                key: r
                            }) => {
                                let l = ["text-coral", "text-pink", "text-sky", "text-magenta", "text-neon"],
                                    i = l[r % l.length];
                                return (0, t.jsxs)(a.motion.a, {
                                    href: e.pr_url,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: (0, n.cn)("block px-3 py-2 border border-dashed shrink-0 group transition-colors", s ? "bg-sage/5 border-sage/15 hover:border-seafoam hover:bg-seafoam/10" : "bg-fog/40 border-border/50 hover:border-lime hover:bg-lime/20"),
                                    layout: !0,
                                    initial: {
                                        opacity: 0,
                                        y: -20,
                                        scale: .95
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0,
                                        scale: 1
                                    },
                                    exit: {
                                        opacity: 0,
                                        scale: .95
                                    },
                                    transition: {
                                        layout: {
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 35
                                        },
                                        opacity: {
                                            duration: .3
                                        },
                                        y: {
                                            type: "spring",
                                            stiffness: 500,
                                            damping: 30
                                        },
                                        scale: {
                                            duration: .3
                                        }
                                    },
                                    children: [(0, t.jsxs)("div", {
                                        className: "flex items-center gap-2",
                                        children: [(0, t.jsxs)("span", {
                                            className: (0, n.cn)("text-[11px] font-bold shrink-0", i),
                                            children: ["PR #", e.pr_number]
                                        }), (0, t.jsx)("p", {
                                            className: (0, n.cn)("text-xs tracking-wider truncate uppercase font-bold", s ? "text-sage" : "text-slate"),
                                            children: e.repo
                                        }), (0, t.jsx)("span", {
                                            className: (0, n.cn)("text-[9px] ml-auto shrink-0 uppercase", i),
                                            children: e.bug_category || "BUG"
                                        })]
                                    }), (0, t.jsx)("p", {
                                        className: (0, n.cn)("text-xs truncate mt-0.5", s ? "text-sage/80" : "text-slate/80"),
                                        children: e.title
                                    })]
                                }, r)
                            })
                        })
                    })]
                }), (0, t.jsx)("div", {
                    className: "divider-bars-vertical shrink-0 self-stretch"
                })]
            }), (0, t.jsx)("div", {
                className: "divider-bars"
            })]
        })
    }

    function p({
        dark: e = !1,
        highlightColor: s
    }) {
        return (0, t.jsxs)("div", {
            className: (0, n.cn)("relative", e ? "bg-slate" : "bg-background"),
            children: [(0, t.jsx)(d.default, {
                label: "Over 9,000+ teams use Greptile",
                dividerClassName: "divider-plus-sm",
                lineClassName: e ? "!border-sage/10" : "!border-border/15",
                labelClassName: e ? "text-fog" : void 0,
                highlightOnView: !0,
                highlightColor: s || (e ? "#ECFFA3" : "#C5FFD6")
            }), (0, t.jsx)(m, {
                dark: e
            })]
        })
    }

    function g({
        catches: e,
        stats: s = {},
        badge: r = "LIVE FROM OS REPOS",
        title: a = "See what Greptile can catch.",
        actionButton: l = {
            text: "See examples",
            href: "/examples"
        },
        className: i,
        dark: d = !1
    }) {
        let {
            repos: u = "3B",
            prsReviewed: m = "1M",
            companies: p = "9,000+",
            developers: g = "500k"
        } = s;
        return (0, t.jsxs)("div", {
            className: (0, n.cn)("relative", d ? "bg-slate" : "bg-background bg-grid-pattern"),
            children: [(0, t.jsx)("div", {
                className: (0, n.cn)("divider-hatch", d ? "text-sage/10" : "text-border")
            }), (0, t.jsxs)("div", {
                className: "relative h-[120px] pointer-events-none",
                style: {
                    transform: "scaleY(-1)"
                },
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(x, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: d ? "#3D3B4F00" : "#D6D6D600",
                        colorFront: "#C5FFD6",
                        shape: "wave",
                        type: "4x4",
                        size: 5,
                        speed: 0,
                        scale: 1.2
                    })
                }), (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(x, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: d ? "#3D3B4F00" : "#D6D6D600",
                        colorFront: "#ECFFA3",
                        shape: "wave",
                        type: "4x4",
                        size: 5,
                        speed: 0,
                        scale: 1.4
                    })
                })]
            }), (0, t.jsx)("div", {
                className: (0, n.cn)("border-t border-dashed", d ? "border-sage/10" : "border-fog")
            }), (0, t.jsx)(o.default, {
                size: "sm",
                className: i,
                children: (0, t.jsx)(c.default, {
                    badge: {
                        text: r,
                        withBrackets: !0,
                        className: "text-sage"
                    },
                    title: a,
                    actionButton: { ...l,
                        className: d ? "!bg-sage !text-slate" : "!bg-slate !text-fog"
                    },
                    layout: {
                        alignment: "center",
                        padding: ""
                    },
                    containerClassName: d ? "text-sage" : "text-slate"
                })
            }), (0, t.jsx)(o.default, {
                size: "sm",
                className: i,
                children: (0, t.jsxs)("div", {
                    className: "section-grid lg:items-stretch",
                    children: [(0, t.jsxs)("div", {
                        className: "col-third inner-default flex flex-col",
                        children: [(0, t.jsx)(h, {
                            value: u,
                            label: "Lines of Code Reviewed / Month",
                            dark: d,
                            className: "flex-1"
                        }), (0, t.jsx)(h, {
                            value: m,
                            label: "PRs Reviewed / Month",
                            dark: d,
                            className: "flex-1"
                        })]
                    }), (0, t.jsx)(f, {
                        catches: e,
                        dark: d
                    }), (0, t.jsxs)("div", {
                        className: "col-third inner-default flex flex-col",
                        children: [(0, t.jsx)(h, {
                            value: p,
                            label: "Teams Use Greptile",
                            dark: d,
                            className: "flex-1"
                        }), (0, t.jsx)(h, {
                            value: g,
                            label: "Addressed Issues / Month",
                            dark: d,
                            className: "flex-1"
                        })]
                    })]
                })
            })]
        })
    }
    e.s(["LogoSection", () => p, "default", () => g])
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
        containerClassName: u = "text-slate",
        contentClassName: m = "",
        borders: h = {
            top: !1,
            bottom: !1,
            className: "border-border"
        }
    }) {
        let f = {
                left: "text-left",
                center: "text-center",
                right: "text-right"
            }[x.alignment || "center"],
            p = !!c,
            g = x.buttonPlacement || "side",
            b = p && "left" === x.alignment && "side" === g,
            v = p && ("left" !== x.alignment || "below" === g),
            j = c && d ? (0, t.jsxs)("div", {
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
            className: (0, a.cn)("w-full", h.top && `border-t ${h.className}`, h.bottom && `border-b ${h.className}`, u),
            children: (0, t.jsxs)("div", {
                className: (0, a.cn)(x.padding, b ? "flex flex-col md:flex-row md:justify-between md:items-start gap-4" : "", m),
                children: [(0, t.jsxs)(r.motion.div, {
                    className: (0, a.cn)("inner-tight", b ? "flex-1" : "", f),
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
                    })), v && j && (0, t.jsx)("div", {
                        className: (0, a.cn)("center" === x.alignment ? "flex justify-center" : "flex justify-start"),
                        children: j
                    })]
                }), b && j && (0, t.jsx)("div", {
                    className: "flex justify-start",
                    children: j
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
}, 88653, e => {
    "use strict";
    e.i(247167);
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(231178),
        a = e.i(947414),
        l = e.i(674008),
        i = e.i(821476),
        n = e.i(772846),
        o = s,
        c = e.i(737806);

    function d(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
    }
    class x extends o.Component {
        getSnapshotBeforeUpdate(e) {
            let t = this.props.childRef.current;
            if (t && e.isPresent && !this.props.isPresent) {
                let e = t.offsetParent,
                    s = (0, n.isHTMLElement)(e) && e.offsetWidth || 0,
                    r = this.props.sizeRef.current;
                r.height = t.offsetHeight || 0, r.width = t.offsetWidth || 0, r.top = t.offsetTop, r.left = t.offsetLeft, r.right = s - r.width - r.left
            }
            return null
        }
        componentDidUpdate() {}
        render() {
            return this.props.children
        }
    }

    function u({
        children: e,
        isPresent: r,
        anchorX: a,
        root: l
    }) {
        let i = (0, o.useId)(),
            n = (0, o.useRef)(null),
            u = (0, o.useRef)({
                width: 0,
                height: 0,
                top: 0,
                left: 0,
                right: 0
            }),
            {
                nonce: m
            } = (0, o.useContext)(c.MotionConfigContext),
            h = function(...e) {
                return s.useCallback(function(...e) {
                    return t => {
                        let s = !1,
                            r = e.map(e => {
                                let r = d(e, t);
                                return s || "function" != typeof r || (s = !0), r
                            });
                        if (s) return () => {
                            for (let t = 0; t < r.length; t++) {
                                let s = r[t];
                                "function" == typeof s ? s() : d(e[t], null)
                            }
                        }
                    }
                }(...e), e)
            }(n, e ? .ref);
        return (0, o.useInsertionEffect)(() => {
            let {
                width: e,
                height: t,
                top: s,
                left: o,
                right: c
            } = u.current;
            if (r || !n.current || !e || !t) return;
            let d = "left" === a ? `left: ${o}` : `right: ${c}`;
            n.current.dataset.motionPopId = i;
            let x = document.createElement("style");
            m && (x.nonce = m);
            let h = l ? ? document.head;
            return h.appendChild(x), x.sheet && x.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${d}px !important;
            top: ${s}px !important;
          }
        `), () => {
                h.contains(x) && h.removeChild(x)
            }
        }, [r]), (0, t.jsx)(x, {
            isPresent: r,
            childRef: n,
            sizeRef: u,
            children: o.cloneElement(e, {
                ref: h
            })
        })
    }
    let m = ({
        children: e,
        initial: r,
        isPresent: l,
        onExitComplete: n,
        custom: o,
        presenceAffectsLayout: c,
        mode: d,
        anchorX: x,
        root: m
    }) => {
        let f = (0, a.useConstant)(h),
            p = (0, s.useId)(),
            g = !0,
            b = (0, s.useMemo)(() => (g = !1, {
                id: p,
                initial: r,
                isPresent: l,
                custom: o,
                onExitComplete: e => {
                    for (let t of (f.set(e, !0), f.values()))
                        if (!t) return;
                    n && n()
                },
                register: e => (f.set(e, !1), () => f.delete(e))
            }), [l, f, n]);
        return c && g && (b = { ...b
        }), (0, s.useMemo)(() => {
            f.forEach((e, t) => f.set(t, !1))
        }, [l]), s.useEffect(() => {
            l || f.size || !n || n()
        }, [l]), "popLayout" === d && (e = (0, t.jsx)(u, {
            isPresent: l,
            anchorX: x,
            root: m,
            children: e
        })), (0, t.jsx)(i.PresenceContext.Provider, {
            value: b,
            children: e
        })
    };

    function h() {
        return new Map
    }
    var f = e.i(464978);
    let p = e => e.key || "";

    function g(e) {
        let t = [];
        return s.Children.forEach(e, e => {
            (0, s.isValidElement)(e) && t.push(e)
        }), t
    }
    let b = ({
        children: e,
        custom: i,
        initial: n = !0,
        onExitComplete: o,
        presenceAffectsLayout: c = !0,
        mode: d = "sync",
        propagate: x = !1,
        anchorX: u = "left",
        root: h
    }) => {
        let [b, v] = (0, f.usePresence)(x), j = (0, s.useMemo)(() => g(e), [e]), y = x && !b ? [] : j.map(p), N = (0, s.useRef)(!0), w = (0, s.useRef)(j), k = (0, a.useConstant)(() => new Map), [C, F] = (0, s.useState)(j), [E, $] = (0, s.useState)(j);
        (0, l.useIsomorphicLayoutEffect)(() => {
            N.current = !1, w.current = j;
            for (let e = 0; e < E.length; e++) {
                let t = p(E[e]);
                y.includes(t) ? k.delete(t) : !0 !== k.get(t) && k.set(t, !1)
            }
        }, [E, y.length, y.join("-")]);
        let S = [];
        if (j !== C) {
            let e = [...j];
            for (let t = 0; t < E.length; t++) {
                let s = E[t],
                    r = p(s);
                y.includes(r) || (e.splice(t, 0, s), S.push(s))
            }
            return "wait" === d && S.length && (e = S), $(g(e)), F(j), null
        }
        let {
            forceRender: A
        } = (0, s.useContext)(r.LayoutGroupContext);
        return (0, t.jsx)(t.Fragment, {
            children: E.map(e => {
                let s = p(e),
                    r = (!x || !!b) && (j === E || y.includes(s));
                return (0, t.jsx)(m, {
                    isPresent: r,
                    initial: (!N.current || !!n) && void 0,
                    custom: i,
                    presenceAffectsLayout: c,
                    mode: d,
                    root: h,
                    onExitComplete: r ? void 0 : () => {
                        if (!k.has(s)) return;
                        k.set(s, !0);
                        let e = !0;
                        k.forEach(t => {
                            t || (e = !1)
                        }), e && (A ? .(), $(w.current), x && v ? .(), o && o())
                    },
                    anchorX: u,
                    children: e
                }, s)
            })
        })
    };
    e.s(["AnimatePresence", () => b], 88653)
}, 787328, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(846932),
        a = e.i(88653);
    let l = [{
            letter: "T",
            rest: "est",
            color: "text-lime"
        }, {
            letter: "R",
            rest: "un",
            color: "text-lavender"
        }, {
            letter: "EX",
            rest: "ecute",
            color: "text-seafoam"
        }],
        i = {
            h1: "font-anybody font-bold text-5xl md:text-7xl lg:text-8xl",
            h2: "font-anybody font-bold text-3xl md:text-5xl lg:text-6xl"
        };

    function n({
        as: e = "h1",
        onComplete: n
    }) {
        let [o, c] = (0, s.useState)("reveal");
        (0, s.useEffect)(() => {
            let e = setTimeout(() => {
                c("done"), n ? .()
            }, 2800);
            return () => clearTimeout(e)
        }, [n]);
        let d = i[e];
        return (0, t.jsx)(e, {
            className: `${d} min-h-[2em]`,
            children: (0, t.jsx)(a.AnimatePresence, {
                mode: "wait",
                children: "reveal" === o ? (0, t.jsx)(r.motion.span, {
                    className: `${d} flex flex-wrap items-baseline justify-center md:justify-start gap-x-3`,
                    exit: {
                        opacity: 0,
                        y: -20
                    },
                    transition: {
                        duration: .4
                    },
                    children: l.map((e, s) => (0, t.jsxs)("span", {
                        className: "flex items-baseline",
                        children: [(0, t.jsx)(r.motion.span, {
                            className: `${d} ${e.color} inline-block`,
                            initial: {
                                opacity: 0,
                                y: 40
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .3 + .2 * s,
                                duration: .5,
                                ease: "easeOut"
                            },
                            children: e.letter
                        }), (0, t.jsx)(r.motion.span, {
                            className: `${d} inline-block overflow-hidden text-silver/40`,
                            initial: {
                                width: 0,
                                opacity: 0
                            },
                            animate: {
                                width: "auto",
                                opacity: 1
                            },
                            transition: {
                                delay: .8 + .3 * s,
                                duration: .6,
                                ease: "easeOut"
                            },
                            children: e.rest
                        })]
                    }, e.letter))
                }, "reveal") : (0, t.jsx)(r.motion.span, {
                    className: `${d} flex flex-wrap items-baseline justify-center md:justify-start gap-x-3`,
                    children: ["Autonomously", "test", "every", "PR"].map((e, s) => (0, t.jsx)(r.motion.span, {
                        className: `${d} text-seafoam inline-block`,
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .12 * s,
                            duration: .4,
                            ease: "easeOut"
                        },
                        children: e
                    }, e))
                }, "done")
            })
        })
    }

    function o() {
        let [e, a] = (0, s.useState)(!1);
        return (0, t.jsxs)("div", {
            children: [(0, t.jsx)(n, {
                onComplete: () => a(!0)
            }), (0, t.jsxs)(r.motion.p, {
                className: "text-lg md:text-xl lg:text-2xl font-sans text-seafoam mt-4",
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: e ? {
                    opacity: 1,
                    y: 0
                } : {
                    opacity: 0,
                    y: 20
                },
                transition: {
                    duration: .5,
                    ease: "easeOut"
                },
                children: [(0, t.jsxs)("span", {
                    className: "font-black",
                    children: [(0, t.jsx)("span", {
                        className: "text-lime",
                        children: "T"
                    }), (0, t.jsx)("span", {
                        className: "text-lavender",
                        children: "R"
                    }), (0, t.jsx)("span", {
                        className: "text-seafoam",
                        children: "EX"
                    })]
                }), " ", "automatically writes, runs, and diagnoses tests for every pull request so your team ships with confidence."]
            })]
        })
    }
    e.s(["default", () => o], 787328)
}, 935517, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(657688),
        r = e.i(271645);
    let a = "polygon(10px 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 10px 100%, 0 50%)";

    function l() {
        let [e, l] = (0, r.useState)(""), [i, n] = (0, r.useState)(!1), [o, c] = (0, r.useState)(!1), [d, x] = (0, r.useState)(null), u = async t => {
            t.preventDefault(), n(!0), x(null);
            try {
                let t = await fetch("/api/trex-early-access", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            email: e
                        })
                    }),
                    s = await t.json();
                if (!t.ok) throw Error(s.error || "Failed to submit");
                c(!0), l("")
            } catch (e) {
                x(e.message || "Something went wrong. Please try again.")
            } finally {
                n(!1)
            }
        };
        return o ? (0, t.jsxs)("div", {
            className: "inline-flex w-fit items-center gap-2 border border-dashed border-seafoam/40 bg-slate px-3 py-2 rounded",
            children: [(0, t.jsx)(s.default, {
                src: "/features/trex/trex-icon.svg",
                alt: "TREX",
                width: 24,
                height: 24,
                className: "w-6 h-6 shrink-0"
            }), (0, t.jsx)("span", {
                className: "font-mono text-sm text-lime",
                children: "You're on the list — we'll be in touch."
            })]
        }) : (0, t.jsxs)("form", {
            onSubmit: u,
            className: "w-full sm:w-auto",
            children: [(0, t.jsxs)("div", {
                className: "btn-hex-group w-full sm:w-auto",
                children: [(0, t.jsxs)("div", {
                    className: "relative flex-1 sm:flex-none sm:w-[260px]",
                    style: {
                        clipPath: a
                    },
                    children: [(0, t.jsx)("div", {
                        className: "absolute inset-0 bg-seafoam"
                    }), (0, t.jsx)("div", {
                        className: "absolute inset-[1px] bg-slate",
                        style: {
                            clipPath: a
                        }
                    }), (0, t.jsx)("input", {
                        type: "email",
                        placeholder: "enter work email",
                        value: e,
                        onChange: e => l(e.target.value),
                        required: !0,
                        disabled: i,
                        className: "relative z-10 w-full bg-transparent text-seafoam font-anybody text-sm tracking-[-0.01em] placeholder:text-seafoam/50 focus:outline-none disabled:opacity-50 autofill:bg-transparent autofill:text-seafoam px-[26px] py-[7px] md:py-[10px]",
                        autoComplete: "off"
                    })]
                }), (0, t.jsx)("button", {
                    type: "submit",
                    disabled: i,
                    className: "btn-hex !bg-seafoam !text-slate font-anybody text-sm disabled:opacity-50 cursor-pointer",
                    children: i ? "Submitting..." : "Get early access"
                })]
            }), d && (0, t.jsx)("p", {
                className: "label-xs !text-magenta mt-2",
                children: d
            })]
        })
    }
    e.s(["default", () => l])
}, 139481, e => {
    e.v(t => Promise.all(["static/chunks/d16f9a1849a9b189.js"].map(t => e.l(t))).then(() => t(578208)))
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);