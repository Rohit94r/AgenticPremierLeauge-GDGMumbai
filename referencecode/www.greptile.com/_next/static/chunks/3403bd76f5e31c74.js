(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 153453, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(975157);
    let l = {
        sm: "section-wrapper-sm",
        md: "section-wrapper-md",
        lg: "section-wrapper-lg",
        xl: "section-wrapper-xl"
    };

    function r({
        position: e,
        side: l
    }) {
        return (0, t.jsx)("svg", {
            width: "10",
            height: "12",
            viewBox: "0 0 10 12",
            className: (0, a.cn)("absolute", "top" === e ? "-top-[6px]" : "-bottom-[6px]", "left" === l ? "-left-[5px]" : "-right-[5px]"),
            children: (0, t.jsx)("polygon", {
                points: "5,0 10,3 10,9 5,12 0,9 0,3",
                fill: "currentColor",
                stroke: "currentColor",
                strokeWidth: "1"
            })
        })
    }

    function s({
        side: e,
        className: l
    }) {
        return (0, t.jsxs)("div", {
            className: (0, a.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", l),
            children: [(0, t.jsx)(r, {
                position: "top",
                side: e
            }), (0, t.jsx)(r, {
                position: "bottom",
                side: e
            })]
        })
    }

    function i({
        side: e,
        className: l
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: (0, a.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", l),
                children: [(0, t.jsx)(r, {
                    position: "top",
                    side: e
                }), (0, t.jsx)(r, {
                    position: "bottom",
                    side: e
                })]
            }), (0, t.jsxs)("svg", {
                className: (0, a.cn)("absolute top-0 bottom-0 h-full", "left" === e ? "left-0 w-8" : "right-0 w-8"),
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
        size: r = "md",
        bordered: s = !1,
        compact: n = !1,
        borderColor: o = "text-border",
        className: d
    }) {
        return (0, t.jsxs)("section", {
            className: (0, a.cn)("relative", n ? "section-wrapper-compact" : l[r], d),
            children: [s && (0, t.jsxs)("div", {
                className: (0, a.cn)("absolute inset-0 pointer-events-none hidden md:block", o),
                children: [(0, t.jsx)(i, {
                    side: "left"
                }), (0, t.jsx)(i, {
                    side: "right"
                })]
            }), e]
        })
    }
    e.s(["DashedBorderLine", () => s, "default", () => n])
}, 566306, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(770703),
        l = e.i(975157),
        r = e.i(153453);
    let s = (0, a.default)(() => e.A(932412).then(e => ({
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
        size: a = "lg",
        withBorderLines: o = !1,
        borderColor: d = "text-silver",
        color: c = "slate",
        waveBg: h = "bg-background",
        bg: x,
        className: m
    }) {
        let b = n[a],
            p = i[c];
        if ("line" === e) return (0, t.jsx)("hr", {
            className: (0, l.cn)("border-border w-full", m)
        });
        if ("double-dashed" === e) return (0, t.jsxs)("div", {
            className: (0, l.cn)("py-4", m),
            children: [(0, t.jsx)("div", {
                className: "border-t border-dashed border-border"
            }), (0, t.jsx)("div", {
                className: "border-t border-dashed border-border mt-8"
            })]
        });
        if ("wave" === e) return (0, t.jsxs)("div", {
            className: (0, l.cn)("relative border-t border-dashed border-b -mt-px", h, m),
            style: {
                borderTopColor: p,
                borderBottomColor: p
            },
            children: [(0, t.jsx)("div", {
                className: "relative pointer-events-none",
                style: {
                    height: b,
                    transform: "scaleY(-1)"
                },
                children: (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(s, {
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
            }), o && (0, t.jsxs)("div", {
                className: (0, l.cn)("absolute inset-0 pointer-events-none", d),
                children: [(0, t.jsx)(r.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(r.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = p + "26";
            return (0, t.jsxs)("div", {
                className: (0, l.cn)("relative border-t border-b border-silver", x || "bg-fog", m),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: b,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), o && (0, t.jsxs)("div", {
                    className: (0, l.cn)("absolute inset-0 pointer-events-none", d),
                    children: [(0, t.jsx)(r.DashedBorderLine, {
                        side: "left"
                    }), (0, t.jsx)(r.DashedBorderLine, {
                        side: "right"
                    })]
                })]
            })
        }
        return ["cross", "tick", "ruler", "plus", "bars", "hatch", "pixel"].includes(e) ? (0, t.jsx)("div", {
            className: (0, l.cn)(`divider-${e}`, m),
            style: {
                height: b
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, l.cn)(`section-${e.replace("section-","divider-")}`, m),
            style: {
                height: b
            }
        }) : (0, t.jsx)("hr", {
            className: (0, l.cn)("border-border w-full", m)
        })
    }
    e.s(["default", () => o])
}, 904417, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(271645);
    let l = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

    function r({
        text: e,
        className: r = "",
        style: s
    }) {
        let [i, n] = (0, a.useState)(e || ""), [o, d] = (0, a.useState)(!0), [c, h] = (0, a.useState)(!1), [x, m] = (0, a.useState)(0);
        return (0, a.useEffect)(() => {
            let t, a = e || "";
            return (o || c) && (t = setInterval(() => {
                n(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !c && t < x ? a[t] : l[Math.floor(Math.random() * l.length)]).join("")), c || m(e => {
                    let l = e + 1;
                    return l > a.length && (d(!1), clearInterval(t)), l
                })
            }, 100)), () => clearInterval(t)
        }, [e, o, c, x]), (0, t.jsx)("div", {
            className: r,
            style: s,
            onMouseEnter: () => h(!0),
            onMouseLeave: () => {
                h(!1), d(!0), m(0)
            },
            children: (0, t.jsx)("span", {
                className: "font-mono",
                children: i
            })
        })
    }
    e.s(["AsciiText", () => r])
}, 740010, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(770703),
        l = e.i(271645);
    let r = (0, a.default)(() => e.A(139481).then(e => ({
        default: e.DotLottieWorkerReact
    })), {
        loadableGenerated: {
            modules: [578208]
        },
        ssr: !1
    });

    function s({
        src: e,
        autoplay: a,
        loop: s,
        style: i,
        className: n,
        onLoad: o,
        defer: d,
        lazy: c
    }) {
        let h = (0, l.useRef)(null),
            [x, m] = (0, l.useState)(!d && !c);
        if ((0, l.useEffect)(() => {
                if (!x) {
                    if (c) {
                        let e = h.current;
                        if (!e) return;
                        if ("u" < typeof IntersectionObserver) return void m(!0);
                        let t = new IntersectionObserver(e => {
                            for (let a of e)
                                if (a.isIntersecting) {
                                    m(!0), t.disconnect();
                                    break
                                }
                        }, {
                            rootMargin: "200px"
                        });
                        return t.observe(e), () => t.disconnect()
                    }
                    if (d) {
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
            }, [d, c, x]), (0, l.useEffect)(() => {
                x && o ? .()
            }, [x, o]), !x) return (0, t.jsx)("div", {
            ref: h,
            style: i,
            className: n,
            "aria-hidden": "true"
        });
        let b = e.startsWith("/") ? new URL(e, window.location.origin).toString() : e;
        return (0, t.jsx)(r, {
            src: b,
            autoplay: a,
            loop: s,
            style: i,
            className: n
        })
    }
    e.s(["default", () => s])
}, 413814, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(657688),
        l = e.i(425246),
        r = e.i(846932),
        s = e.i(519455),
        i = e.i(153453),
        n = e.i(740010);

    function o() {
        return (0, t.jsxs)("div", {
            className: "relative overflow-hidden bg-background bg-paper-plus-ruled",
            children: [(0, t.jsx)("link", {
                rel: "preload",
                href: "/greptile-lizard.lottie",
                as: "fetch",
                crossOrigin: "anonymous"
            }), (0, t.jsx)("style", {
                children: `
				@keyframes lizard-glow {
					0%, 100% { filter: invert(1) drop-shadow(0 0 2px rgba(236,255,163,0.9)) drop-shadow(0 0 6px rgba(236,255,163,0.6)) drop-shadow(0 0 10px rgba(236,255,163,0.3)); }
					50%      { filter: invert(1) drop-shadow(0 0 2px rgba(197,255,214,0.9)) drop-shadow(0 0 6px rgba(197,255,214,0.6)) drop-shadow(0 0 10px rgba(197,255,214,0.3)); }
				}
				.lizard-glow {
					animation: lizard-glow 6s infinite ease-in-out;
					will-change: filter;
				}
				`
            }), (0, t.jsx)(i.default, {
                compact: !0,
                bordered: !0,
                borderColor: "text-border",
                children: (0, t.jsxs)("div", {
                    className: "relative min-h-[85vh] flex flex-col justify-between px-6 md:px-14 lg:px-16",
                    children: [(0, t.jsx)("div", {
                        className: "absolute bottom-0 right-0 pointer-events-none aspect-square w-[80vw] max-w-[500px] opacity-30 md:hidden",
                        children: (0, t.jsx)(a.default, {
                            src: "/lizard-mobile.png",
                            alt: "",
                            fill: !0,
                            className: "object-contain object-right-bottom",
                            priority: !0
                        })
                    }), (0, t.jsx)("div", {
                        className: "absolute bottom-0 right-0 pointer-events-none h-auto aspect-square lizard-glow hidden md:block w-[max(500px,min(55vw,100vh))]",
                        children: (0, t.jsx)(n.default, {
                            src: "/greptile-lizard.lottie",
                            className: "w-full h-full",
                            loop: !0,
                            autoplay: !0
                        })
                    }), (0, t.jsxs)("div", {
                        className: "absolute inset-0 pointer-events-none",
                        "aria-hidden": "true",
                        children: [(0, t.jsx)("div", {
                            className: "absolute -top-6 -right-10 w-64 h-52 bg-grid-pattern opacity-20 rotate-3",
                            style: {
                                maskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
                                WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)"
                            }
                        }), (0, t.jsx)("div", {
                            className: "absolute -bottom-4 -left-8 w-56 h-44 bg-grid-pattern opacity-15 -rotate-2",
                            style: {
                                maskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)",
                                WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 70%)"
                            }
                        }), (0, t.jsx)("div", {
                            className: "absolute top-1/2 -translate-y-1/2 left-4 w-28 h-36 bg-dither-dense opacity-20 rotate-1"
                        }), (0, t.jsx)("div", {
                            className: "absolute top-16 right-1/3 w-40 h-28 bg-dither opacity-15 -rotate-1"
                        }), (0, t.jsx)("div", {
                            className: "absolute bottom-10 left-1/3 w-48 h-32 bg-halftone opacity-20 rotate-2"
                        })]
                    }), (0, t.jsx)("div", {
                        className: "relative z-10 pt-12 md:pt-20 lg:pt-24",
                        children: (0, t.jsxs)(r.motion.h1, {
                            className: "text-slate text-6xl sm:text-7xl lg:text-8xl 3xl:text-9xl font-anybody font-extrabold tracking-tight leading-[0.9]",
                            initial: {
                                opacity: 0,
                                filter: "blur(8px)"
                            },
                            animate: {
                                opacity: 1,
                                filter: "blur(0px)"
                            },
                            transition: {
                                duration: .7,
                                ease: "easeOut"
                            },
                            children: ["The AI Code", (0, t.jsx)("br", {}), "Reviewer."]
                        })
                    }), (0, t.jsx)("div", {
                        className: "relative z-10 pb-12 md:pb-20 lg:pb-24",
                        children: (0, t.jsxs)(r.motion.div, {
                            className: "inner-default max-w-lg 2xl:max-w-2xl 3xl:max-w-3xl",
                            initial: {
                                opacity: 0,
                                filter: "blur(6px)"
                            },
                            animate: {
                                opacity: 1,
                                filter: "blur(0px)"
                            },
                            transition: {
                                delay: .2,
                                duration: .6,
                                ease: "easeOut"
                            },
                            children: [(0, t.jsx)("p", {
                                className: "text-xl md:text-2xl 2xl:text-3xl 3xl:text-4xl text-slate",
                                children: "AI agents that review and test pull requests with full context of the codebase."
                            }), (0, t.jsxs)("div", {
                                className: "btn-hex-group",
                                children: [(0, t.jsx)(s.Button, {
                                    variant: "outline",
                                    className: "btn-hex-notch !border-slate !bg-slate !text-fog 2xl:btn-hex-lg",
                                    size: "md",
                                    asChild: !0,
                                    children: (0, t.jsx)(l.default, {
                                        href: "/contact",
                                        children: "Contact Sales"
                                    })
                                }), (0, t.jsx)(s.Button, {
                                    variant: "default",
                                    className: "!border-greptile-green !bg-greptile-green !text-black 2xl:btn-hex-lg",
                                    size: "md",
                                    asChild: !0,
                                    children: (0, t.jsx)(l.default, {
                                        href: "https://app.greptile.com/signup",
                                        children: "Start now"
                                    })
                                })]
                            })]
                        })
                    })]
                })
            })]
        })
    }
    e.s(["default", () => o])
}, 313501, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(657688),
        l = e.i(425246),
        r = e.i(271645),
        s = e.i(846932),
        i = e.i(519455),
        n = e.i(740010);
    let o = {
        "slate-sage": {
            bg: "bg-slate",
            heading: "text-sage",
            body: "text-sage",
            label: "!text-sage/60",
            buttonPrimary: "!bg-sage !text-slate",
            buttonOutline: "btn-hex-notch !bg-sage !text-sage [&::after]:!bg-slate"
        },
        green: {
            bg: "",
            heading: "text-greptile-green",
            body: "text-primary",
            label: "!text-tertiary",
            buttonPrimary: "",
            buttonOutline: "btn-hex-notch"
        },
        sky: {
            bg: "bg-slate",
            heading: "text-ice",
            body: "text-ice",
            label: "!text-ice/60",
            buttonPrimary: "!bg-ice !text-slate",
            buttonOutline: "btn-hex-notch !bg-ice !text-ice [&::after]:!bg-slate"
        },
        magenta: {
            bg: "bg-slate",
            heading: "text-lavender",
            body: "text-lavender",
            label: "!text-lavender/60",
            buttonPrimary: "!bg-lavender !text-slate",
            buttonOutline: "btn-hex-notch !bg-lavender !text-lavender [&::after]:!bg-slate"
        }
    };

    function d({
        title: e,
        description: d,
        buttonText: c = "get started",
        buttonLink: h = "https://app.greptile.com/signup",
        imageSrc: x = "/placeholder.svg",
        imageAlt: m = "Feature illustration",
        lottieSrc: b,
        figureLabel: p = "fig 1.",
        colorVariant: u = "slate-sage",
        backgroundClass: f = "bg-halftone-fade-lavender"
    }) {
        let g = o[u],
            [v, y] = (0, r.useState)(!1);
        return (0, t.jsx)("section", {
            className: `relative overflow-hidden px-4 md:px-8 ${g.bg} ${f}`,
            children: (0, t.jsxs)("div", {
                className: "section-grid items-stretch md:min-h-[60vh] relative",
                children: [(0, t.jsxs)("div", {
                    className: "col-two-thirds flex flex-col justify-between text-center md:text-left py-6 md:py-16 relative",
                    children: [(0, t.jsx)("div", {
                        className: "hidden md:block absolute right-0 top-0 bottom-0 divider-hatch-vertical text-sage/30 w-[10px] translate-x-1/2"
                    }), (0, t.jsxs)("div", {
                        children: [(0, t.jsx)(s.motion.h1, {
                            className: `hero-secondary ${g.heading}`,
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                duration: .5,
                                ease: "easeOut"
                            },
                            children: e
                        }), (0, t.jsx)(s.motion.p, {
                            className: `text-lg md:text-xl lg:text-2xl font-sans ${g.body} mt-4`,
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            transition: {
                                delay: .15,
                                duration: .5,
                                ease: "easeOut"
                            },
                            children: d
                        })]
                    }), (0, t.jsxs)(s.motion.div, {
                        className: "inner-loose mt-12 md:mt-auto items-center md:items-start",
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .3,
                            duration: .5,
                            ease: "easeOut"
                        },
                        children: [(0, t.jsxs)("div", {
                            className: "btn-hex-group",
                            children: [(0, t.jsx)(i.Button, {
                                variant: "outline",
                                className: g.buttonOutline,
                                size: "sm",
                                asChild: !0,
                                children: (0, t.jsx)(l.default, {
                                    href: h,
                                    children: c
                                })
                            }), (0, t.jsx)(i.Button, {
                                variant: "primary",
                                className: g.buttonPrimary,
                                size: "sm",
                                asChild: !0,
                                children: (0, t.jsx)(l.default, {
                                    href: "/contact",
                                    children: "contact sales"
                                })
                            })]
                        }), (0, t.jsx)("p", {
                            className: `label-xs ${g.label}`,
                            children: "no credit card required • 14-day free trial"
                        })]
                    })]
                }), (0, t.jsxs)(s.motion.div, {
                    className: "col-third relative flex flex-col items-center justify-center bg-grid-pattern -mt-4 md:mt-0 py-0 md:py-16",
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    transition: {
                        delay: .2,
                        duration: .6,
                        ease: "easeOut"
                    },
                    children: [(0, t.jsxs)("div", {
                        className: "img-frame img-frame-landscape md:img-frame-square w-full",
                        children: [(0, t.jsx)(a.default, {
                            src: x,
                            alt: m,
                            fill: !0,
                            className: `object-contain transition-opacity duration-300 ${b&&v?"opacity-0":"opacity-100"}`
                        }), b && (0, t.jsx)(n.default, {
                            src: b,
                            autoplay: !0,
                            loop: !0,
                            className: `absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${v?"opacity-100":"opacity-0"}`,
                            onLoad: () => y(!0)
                        })]
                    }), (0, t.jsx)("p", {
                        className: `label-xs ${g.label} mt-3 hidden md:block`,
                        children: p
                    })]
                })]
            })
        })
    }
    e.s(["default", () => d])
}, 11566, e => {
    "use strict";
    var t = e.i(843476);
    let a = (0, e.i(770703).default)(() => e.A(932412).then(e => ({
        default: e.Dithering
    })), {
        loadableGenerated: {
            modules: [4456]
        },
        ssr: !1
    });

    function l({
        title: e,
        subtitle: l,
        customContent: r,
        ditheringColors: s = ["#ECFFA3", "#C5FFD6"],
        ditheringShape: i = "ripple",
        ditheringSpeed: n = 0,
        hideDithering: o = !1
    }) {
        return (0, t.jsxs)("section", {
            className: "overflow-hidden relative w-full border-b border-border",
            children: [(0, t.jsx)("div", {
                className: "divider-hatch text-border absolute top-0 left-0 right-0 z-2"
            }), (0, t.jsx)("div", {
                className: "divider-hatch text-border absolute bottom-0 left-0 right-0 z-2"
            }), (0, t.jsx)("div", {
                className: "divider-hatch-vertical absolute inset-y-0 text-border z-2 hidden md:block",
                style: {
                    left: 192
                }
            }), (0, t.jsx)("div", {
                className: "divider-hatch-vertical absolute inset-y-0 text-border z-2 hidden md:block",
                style: {
                    right: 192
                }
            }), (0, t.jsx)("div", {
                className: "absolute left-0 inset-y-0 pointer-events-none z-1 hidden md:flex",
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
                }) => (0, t.jsx)("div", {
                    className: "h-full border-l border-dashed border-slate/10"
                }, e))
            }), !o && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: "absolute pointer-events-none z-0 overflow-hidden inset-[10px] md:hidden",
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${s[1]}00`,
                        colorFront: s[1],
                        shape: i,
                        type: "4x4",
                        size: 4,
                        speed: n,
                        scale: .8
                    })
                }), (0, t.jsx)("div", {
                    className: "absolute pointer-events-none z-0 overflow-hidden hidden md:block",
                    style: {
                        top: 10,
                        bottom: 10,
                        left: 202,
                        right: 202
                    },
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${s[1]}00`,
                        colorFront: s[1],
                        shape: i,
                        type: "8x8",
                        size: 7,
                        speed: n,
                        scale: 1.2
                    })
                })]
            }), (0, t.jsx)("div", {
                className: "absolute right-0 inset-y-0 pointer-events-none z-1 hidden md:flex flex-row-reverse",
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
                }) => (0, t.jsx)("div", {
                    className: "h-full border-l border-dashed border-slate/10"
                }, e))
            }), (0, t.jsx)("div", {
                className: "relative z-10 section-wrapper text-center text-slate !px-6 md:!px-[208px]",
                children: (0, t.jsxs)("div", {
                    className: "inner-tight",
                    children: [(0, t.jsx)("h1", {
                        className: "text-slate",
                        children: Array.isArray(e) ? e.join(" ") : e
                    }), l && (0, t.jsx)("p", {
                        className: "p-lg text-slate",
                        children: l
                    }), r]
                })
            })]
        })
    }
    e.s(["default", () => l])
}, 380396, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(904417),
        l = e.i(271645);
    let r = `
@keyframes subtle-glitch {
    0%, 95% { transform: translate(0); opacity: 1; }
    96% { transform: translate(-2px, 1px); opacity: 0.9; }
    97% { transform: translate(2px, -1px); opacity: 0.95; }
    98% { transform: translate(-1px, 0); opacity: 0.9; }
    99% { transform: translate(1px, 1px); opacity: 0.95; }
    100% { transform: translate(0); opacity: 1; }
}
.glitch-title {
    animation: subtle-glitch 4s infinite;
}
.glitch-title::before,
.glitch-title::after {
    content: attr(data-text);
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
}
.glitch-title::before {
    color: #5882FF;
    animation: subtle-glitch-before 4s infinite;
}
.glitch-title::after {
    color: #3D5ECC;
    animation: subtle-glitch-after 4s infinite;
}
@keyframes subtle-glitch-before {
    0%, 95% { opacity: 0; transform: translate(0); }
    96% { opacity: 0.3; transform: translate(-2px, 0); }
    97% { opacity: 0; transform: translate(0); }
    98% { opacity: 0.2; transform: translate(1px, 0); }
    100% { opacity: 0; transform: translate(0); }
}
@keyframes subtle-glitch-after {
    0%, 95% { opacity: 0; transform: translate(0); }
    96.5% { opacity: 0.2; transform: translate(2px, 0); }
    97.5% { opacity: 0; transform: translate(0); }
    98.5% { opacity: 0.3; transform: translate(-1px, 0); }
    100% { opacity: 0; transform: translate(0); }
}
`,
        s = ({
            type: e
        }) => {
            let a = (0, l.useRef)(null);
            return (0, l.useEffect)(() => {
                let t = a.current;
                if (!t) return;
                let l = t.getContext("2d");
                if (!l) return;
                t.width = t.offsetWidth, t.height = 200;
                let r = t.width,
                    s = t.height;
                if ("scatter" === e) {
                    for (let e = 0; e < 150; e++) {
                        let e = Math.random() * r,
                            t = Math.random() * s,
                            a = 1 + 2 * Math.random();
                        l.beginPath(), l.arc(e, t, a, 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.2+.3*Math.random()})`, l.fill()
                    }
                    for (let e = 0; e < 20; e++) {
                        let e = Math.random() * r,
                            t = Math.random() * s,
                            a = 2 + 3 * Math.random();
                        l.fillStyle = `rgba(88, 130, 255, ${.15+.15*Math.random()})`, l.fillRect(e, t, a, a)
                    }
                } else if ("clusters" === e) {
                    let e = [{
                        cx: .2 * r,
                        cy: .3 * s
                    }, {
                        cx: .5 * r,
                        cy: .6 * s
                    }, {
                        cx: .8 * r,
                        cy: .4 * s
                    }];
                    e.forEach(e => {
                        for (let t = 0; t < 80; t++) {
                            let t = Math.random() * Math.PI * 2,
                                a = 50 * Math.random(),
                                r = e.cx + Math.cos(t) * a,
                                s = e.cy + Math.sin(t) * a,
                                i = 1 + 2 * Math.random();
                            l.beginPath(), l.arc(r, s, i, 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.25+.25*Math.random()})`, l.fill()
                        }
                    }), l.strokeStyle = "rgba(88, 130, 255, 0.1)", l.lineWidth = .5;
                    for (let t = 0; t < e.length; t++)
                        for (let a = t + 1; a < e.length; a++) l.beginPath(), l.moveTo(e[t].cx, e[t].cy), l.lineTo(e[a].cx, e[a].cy), l.stroke()
                } else if ("grid" === e) {
                    l.strokeStyle = "rgba(88, 130, 255, 0.2)", l.lineWidth = .5;
                    for (let e = 0; e < r; e += 20) l.beginPath(), l.moveTo(e, 0), l.lineTo(e, s), l.stroke();
                    for (let e = 0; e < s; e += 20) l.beginPath(), l.moveTo(0, e), l.lineTo(r, e), l.stroke();
                    for (let e = 0; e < r; e += 20)
                        for (let t = 0; t < s; t += 20) .7 > Math.random() && (l.beginPath(), l.arc(e, t, 2.5 + Math.random(), 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.35+.25*Math.random()})`, l.fill());
                    for (let e = 0; e < 80; e++) l.beginPath(), l.arc(Math.random() * r, Math.random() * s, 1 + 1.5 * Math.random(), 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.2+.2*Math.random()})`, l.fill()
                } else if ("network" === e) {
                    let e = [];
                    for (let t = 0; t < 20; t++) e.push({
                        x: 30 + Math.random() * (r - 60),
                        y: 30 + Math.random() * (s - 60)
                    });
                    l.strokeStyle = "rgba(88, 130, 255, 0.15)", l.lineWidth = .5, e.forEach((t, a) => {
                        e.slice(a + 1).forEach(e => {
                            80 > Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2) && (l.beginPath(), l.moveTo(t.x, t.y), l.lineTo(e.x, e.y), l.stroke())
                        })
                    }), e.forEach(e => {
                        l.beginPath(), l.arc(e.x, e.y, 3 + 2 * Math.random(), 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.4+.2*Math.random()})`, l.fill()
                    })
                } else if ("streams" === e)
                    for (let e = 0; e < 6; e++) {
                        let t = s / 7 * (e + 1);
                        for (let a = 0; a < 40; a++) {
                            let s = r / 40 * a,
                                i = t + 20 * Math.sin(s / 30 + e);
                            l.beginPath(), l.arc(s, i, 1.5, 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.3+.2*Math.random()})`, l.fill()
                        }
                    } else if ("noise" === e)
                        for (let e = 0; e < r; e += 12)
                            for (let t = 0; t < s; t += 12) {
                                let a = Math.sin(.05 * e) * Math.cos(.05 * t);
                                a > .1 && (l.beginPath(), l.arc(e, t, 1 + 2 * a, 0, 2 * Math.PI), l.fillStyle = `rgba(88, 130, 255, ${.25+.2*a})`, l.fill())
                            } else if ("radial" === e) {
                                let e = r / 2,
                                    t = s / 2;
                                for (let a = 20; a < 120; a += 25) l.beginPath(), l.arc(e, t, a, 0, 2 * Math.PI), l.strokeStyle = "rgba(88, 130, 255, 0.1)", l.lineWidth = .5, l.stroke();
                                for (let a = 0; a < 50; a++) {
                                    let r = .4 * a,
                                        s = 2 * a,
                                        i = e + Math.cos(r) * s,
                                        n = t + Math.sin(r) * s;
                                    l.beginPath(), l.arc(i, n, 1.5, 0, 2 * Math.PI), l.fillStyle = "rgba(88, 130, 255, 0.3)", l.fill()
                                }
                            }
                l.font = "bold 10px monospace", l.fillStyle = "rgba(70, 100, 200, 0.7)", "scatter" === e ? (l.fillText("2.1M repos analyzed", .55 * r, .2 * s), l.fillText("45% faster PR reviews", .05 * r, .7 * s)) : "clusters" === e ? (l.fillText("67% use CLAUDE.md", .05 * r, .2 * s), l.fillText("48% use Cursor IDE", .35 * r, .5 * s), l.fillText("34% use AI agents", .62 * r, .8 * s)) : "grid" === e ? (l.fillText("Vector DB share:", .05 * r, .18 * s), l.fillText("59% mem0", .28 * r, .38 * s), l.fillText("25% Weaviate", .5 * r, .58 * s), l.fillText("18% Pinecone", .7 * r, .8 * s)) : "network" === e ? (l.fillText("1,547x Claude growth", .55 * r, .2 * s), l.fillText("OpenAI:Anthropic 4.2:1", .05 * r, .75 * s)) : "streams" === e ? (l.fillText("8x Anthropic YoY", 8, .25 * s), l.fillText("43M SDK installs", r - 120, .75 * s)) : "noise" === e && (l.fillText("LLMOps downloads:", .05 * r, .15 * s), l.fillText("110M LangSmith", .3 * r, .4 * s), l.fillText("86M LangChain", .5 * r, .62 * s), l.fillText("3.7x YoY growth", .68 * r, .84 * s))
            }, [e]), (0, t.jsx)("div", {
                className: "w-full h-full",
                children: (0, t.jsx)("canvas", {
                    ref: a,
                    className: "w-full h-full"
                })
            })
        };

    function i({
        title: e,
        subtitle: l,
        description: i,
        sideContent: n,
        customContent: o
    }) {
        return (0, t.jsx)("section", {
            className: "overflow-hidden relative w-full border-b border-border",
            children: (0, t.jsxs)("div", {
                className: "w-full min-h-[400px] md:min-h-[600px] relative grid grid-cols-1 md:grid-cols-3 md:grid-rows-3",
                children: [(0, t.jsxs)("div", {
                    className: "md:col-span-2 md:row-span-2 px-8 sm:px-12 py-8 sm:py-12 relative overflow-hidden border-b md:border-r md:border-b border-dashed border-border",
                    children: [(0, t.jsx)("div", {
                        className: "absolute inset-0",
                        style: {
                            backgroundImage: `
                            linear-gradient(rgba(156, 163, 175, 0.15) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(156, 163, 175, 0.15) 1px, transparent 1px)
                        `,
                            backgroundSize: "20px 20px"
                        }
                    }), (0, t.jsxs)("div", {
                        className: "relative z-10 flex flex-col items-start justify-center h-full",
                        children: [n && (0, t.jsx)("div", {
                            className: "mb-6 text-label text-slate",
                            children: Array.isArray(n) ? n.map(e => "string" == typeof e ? (0, t.jsx)(a.AsciiText, {
                                text: e,
                                className: "cursor-default"
                            }, e) : (0, t.jsx)("div", {
                                children: e
                            }, String(e))) : n
                        }), (0, t.jsx)("style", {
                            dangerouslySetInnerHTML: {
                                __html: r
                            }
                        }), (0, t.jsx)("h1", {
                            className: "hero-primary text-slate glitch-title relative",
                            "data-text": Array.isArray(e) ? e.join(" ") : e,
                            children: e
                        }), (l || i) && (0, t.jsx)("div", {
                            className: "mt-6",
                            children: l && (0, t.jsx)("p", {
                                className: "font-mono text-primary text-sm md:text-base max-w-2xl whitespace-pre-line",
                                children: l
                            })
                        }), o]
                    })]
                }), (0, t.jsx)("div", {
                    className: "relative border-b border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(s, {
                        type: "network"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative border-b border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(s, {
                        type: "grid"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative border-b md:border-b-0 md:border-r border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(s, {
                        type: "clusters"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative border-b md:border-b-0 md:border-r border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(s, {
                        type: "noise"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(s, {
                        type: "streams"
                    })
                })]
            })
        })
    }
    e.s(["default", () => i])
}, 573171, e => {
    "use strict";
    var t = e.i(843476);
    let a = (0, e.i(770703).default)(() => e.A(932412).then(e => ({
        default: e.Dithering
    })), {
        loadableGenerated: {
            modules: [4456]
        },
        ssr: !1
    });

    function l({
        waveColors: e = ["#ECFFA3", "#C5FFD6"]
    }) {
        return (0, t.jsxs)("div", {
            className: "relative w-full overflow-hidden bg-slate",
            children: [(0, t.jsx)("div", {
                className: "bg-paper-dot-light absolute inset-0 pointer-events-none z-0"
            }), (0, t.jsxs)("div", {
                className: "pointer-events-none relative z-10 h-16 w-full md:h-20 lg:h-24",
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: "#3D3B4F00",
                        colorFront: e[0],
                        shape: "wave",
                        type: "8x8",
                        size: 5,
                        speed: .15,
                        scale: 1.2
                    })
                }), (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: "#3D3B4F00",
                        colorFront: e[1],
                        shape: "wave",
                        type: "4x4",
                        size: 4,
                        speed: .1,
                        scale: 1.5
                    })
                })]
            })]
        })
    }

    function r({
        title: e,
        subtitle: l,
        customContent: r,
        titleClassName: s = "text-lime",
        subtitleClassName: i = "text-sage",
        waveColors: n = ["#ECFFA3", "#C5FFD6"],
        size: o = "lg",
        hideWave: d = !1
    }) {
        return (0, t.jsxs)("section", {
            className: "relative flex w-full flex-col overflow-hidden bg-slate",
            children: [(0, t.jsx)("div", {
                className: "bg-paper-dot-light absolute inset-0 pointer-events-none z-0"
            }), (0, t.jsx)("div", {
                className: `${"lg"===o?"section-wrapper-lg":"section-wrapper-md"} relative z-10 text-center ${d?"":"!pb-4 md:!pb-6"}`,
                children: (0, t.jsxs)("div", {
                    className: "inner-tight",
                    children: [e && (0, t.jsx)("h1", {
                        className: s,
                        children: Array.isArray(e) ? e.join(" ") : e
                    }), l && (0, t.jsx)("p", {
                        className: `p-lg ${i}`,
                        children: l
                    }), r]
                })
            }), !d && (0, t.jsxs)("div", {
                className: "pointer-events-none relative z-10 h-16 w-full md:h-20 lg:h-24",
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: "#3D3B4F00",
                        colorFront: n[0],
                        shape: "wave",
                        type: "8x8",
                        size: 5,
                        speed: .15,
                        scale: 1.2
                    })
                }), (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(a, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: "#3D3B4F00",
                        colorFront: n[1],
                        shape: "wave",
                        type: "4x4",
                        size: 4,
                        speed: .1,
                        scale: 1.5
                    })
                })]
            })]
        })
    }
    e.s(["DarkWaveBand", () => l, "default", () => r])
}, 666866, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(271645),
        l = e.i(815330),
        r = e.i(201796),
        s = e.i(975157);
    let i = {
            slate: "#3D3B4F",
            silver: "#D6D6D6",
            fog: "#EEEEEE",
            violet: "#756CF5",
            blue: "#5882FF",
            sky: "#71ADFF",
            ice: "#D6E5FF",
            steel: "#A1C1DA",
            "greptile-green": "#28E99F",
            seafoam: "#C5FFD6",
            sage: "#C8EAD0",
            neon: "#DAFF01",
            lime: "#ECFFA3",
            coral: "#FF7F59",
            pink: "#F783A3",
            magenta: "#FFACFE",
            peach: "#FFBCB3",
            lavender: "#FFCFFE"
        },
        n = {
            sm: "h-48",
            md: "h-64 sm:h-80",
            lg: "h-80 sm:h-96"
        },
        o = {
            sm: 140,
            md: 200,
            lg: 260
        };

    function d({
        data: e,
        height: a = "md",
        title: l,
        titleIcon: r,
        showLegend: d = !0,
        maxValue: c = 100,
        gridLines: h = 5,
        truncateLabels: x,
        className: m
    }) {
        let b = o[a],
            p = e.length > 0 && "bars" in e[0],
            u = p ? e.flatMap(e => e.bars) : e,
            f = p ? e[0].bars.map(e => ({
                label: e.label,
                color: e.color
            })) : u.map(e => ({
                label: e.label,
                color: e.color
            }));
        return (0, t.jsxs)("div", {
            className: (0, s.cn)("flex flex-col", m),
            children: [l && (0, t.jsxs)("div", {
                className: "label-sm text-slate bg-slate/10 text-center py-2 px-4 rounded flex items-center justify-center gap-2 mb-4",
                children: [r, l]
            }), (0, t.jsx)("div", {
                className: (0, s.cn)("relative", n[a]),
                children: (0, t.jsxs)("div", {
                    className: "absolute inset-0",
                    children: [Array.from({
                        length: h
                    }, (e, t) => ({
                        key: `grid-line-${t}`,
                        top: t / (h - 1) * 100
                    })).map(e => (0, t.jsx)("div", {
                        className: "absolute w-full border-b border-border/20",
                        style: {
                            top: `${e.top}%`
                        }
                    }, e.key)), (0, t.jsx)("div", {
                        className: "absolute bottom-0 left-0 right-0 flex justify-around h-full gap-1 sm:gap-3",
                        children: p ? e.map(e => (0, t.jsxs)("div", {
                            className: "flex-1 flex flex-col items-center justify-end",
                            children: [(0, t.jsx)("div", {
                                className: "flex gap-0 items-end h-full",
                                children: e.bars.map((e, a) => {
                                    var l;
                                    let r = i[l = e.color] || l;
                                    return (0, t.jsxs)("div", {
                                        className: "flex flex-col items-center justify-end h-full",
                                        children: [(0, t.jsxs)("span", {
                                            className: "text-xs font-semibold mb-1",
                                            style: {
                                                color: r
                                            },
                                            children: [e.value, "%"]
                                        }), (0, t.jsx)("div", {
                                            className: "w-4 sm:w-6 rounded-t transition-all duration-700 ease-out animate-grow-up origin-bottom border-l border-r border-t border-dashed",
                                            style: {
                                                height: `${e.value/c*b}px`,
                                                animationDelay: `${.05*a}s`,
                                                backgroundColor: r + "20",
                                                borderColor: r
                                            }
                                        })]
                                    }, e.label)
                                })
                            }), (0, t.jsx)("span", {
                                className: "font-mono text-xs mt-2 text-center text-secondary",
                                children: e.label
                            })]
                        }, e.label)) : e.map((e, a) => {
                            var l;
                            let r = i[l = e.color] || l,
                                s = x ? e.label.substring(0, x) : e.label;
                            return (0, t.jsxs)("div", {
                                className: "flex-1 flex flex-col items-center justify-end",
                                children: [(0, t.jsxs)("span", {
                                    className: "text-xs sm:text-sm font-bold mb-1 sm:mb-2",
                                    style: {
                                        color: r
                                    },
                                    children: [e.value, "%"]
                                }), (0, t.jsxs)("div", {
                                    className: "w-full flex flex-col items-center",
                                    children: [(0, t.jsx)("div", {
                                        className: "w-full max-w-[40px] sm:max-w-[60px] rounded-t-md transition-all duration-700 ease-out animate-grow-up origin-bottom border-l border-r border-t border-dashed",
                                        style: {
                                            height: `${e.value/c*b}px`,
                                            animationDelay: `${.1*a}s`,
                                            backgroundColor: r + "20",
                                            borderColor: r
                                        }
                                    }), (0, t.jsx)("span", {
                                        className: "font-mono text-[10px] sm:text-xs mt-2 text-center text-secondary",
                                        children: s
                                    })]
                                })]
                            }, e.label)
                        })
                    })]
                })
            }), d && (0, t.jsx)("div", {
                className: "flex items-center justify-center gap-4 mt-4 pt-4 border-t border-border/20",
                children: f.map(e => {
                    var a;
                    let l = i[a = e.color] || a;
                    return (0, t.jsxs)("div", {
                        className: "flex items-center gap-1.5",
                        children: [(0, t.jsx)("div", {
                            className: "w-2 h-2 rounded-full border",
                            style: {
                                backgroundColor: l + "30",
                                borderColor: l
                            }
                        }), (0, t.jsx)("span", {
                            className: "text-xs text-tertiary",
                            children: e.label
                        })]
                    }, e.label)
                })
            })]
        })
    }

    function c({
        primary: e,
        comparisons: s,
        groups: i,
        data: n,
        vsLabel: o = `${e.label.toUpperCase()} VS`,
        title: c,
        titleIcon: h,
        height: x = "md"
    }) {
        let [m, b] = (0, a.useState)("all"), [p, u] = (0, a.useState)(!1), [f, g] = (0, a.useState)(!1), v = (0, a.useRef)(null), y = [e, ...s];
        (0, a.useEffect)(() => {
            let e = () => {
                g(window.innerWidth < 640), window.innerWidth < 640 && "all" === m && b(s[0].key)
            };
            return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, [m, s]), (0, a.useEffect)(() => {
            let e = e => {
                v.current && !v.current.contains(e.target) && u(!1)
            };
            return document.addEventListener("mousedown", e), () => document.removeEventListener("mousedown", e)
        }, []);
        let j = f ? s.map(e => ({
                value: e.key,
                label: e.label.toUpperCase()
            })) : [{
                value: "all",
                label: "ALL"
            }, ...s.map(e => ({
                value: e.key,
                label: e.label.toUpperCase()
            }))],
            w = "all" === m ? y : [e, y.find(e => e.key === m)],
            N = i.map(e => ({
                label: e.label,
                bars: w.map(t => ({
                    label: t.label,
                    value: n[e.key] ? .[t.key] ? ? 0,
                    color: t.color
                }))
            }));
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: "flex flex-row items-center justify-center gap-2 py-3 mb-2",
                children: [(0, t.jsx)("span", {
                    className: "label-xs text-tertiary uppercase",
                    children: o
                }), (0, t.jsxs)("div", {
                    className: "relative",
                    ref: v,
                    children: [(0, t.jsxs)("button", {
                        onClick: () => u(!p),
                        className: "flex items-center gap-2 px-2 sm:px-3 py-1.5 text-xs font-mono uppercase bg-background border border-border rounded-md text-primary focus:outline-none focus:border-blue transition-all cursor-pointer hover:border-blue/70 hover:bg-blue/5 min-w-[100px] sm:min-w-[120px]",
                        children: [(0, t.jsx)("span", {
                            className: "flex-1 text-left",
                            children: j.find(e => e.value === m) ? .label
                        }), (0, t.jsx)(l.CaretDown, {
                            size: 12,
                            weight: "bold",
                            className: `text-tertiary transition-transform duration-200 ${p?"rotate-180":""}`
                        })]
                    }), p && (0, t.jsx)("div", {
                        className: "absolute top-full mt-1 left-0 right-0 bg-background border border-border rounded-md shadow-xl z-50 overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200",
                        children: j.map(e => (0, t.jsxs)("button", {
                            onClick: () => {
                                b(e.value), u(!1)
                            },
                            className: `w-full px-3 py-2 text-xs font-mono uppercase text-left transition-colors flex items-center justify-between ${m===e.value?"bg-blue/10 text-blue":"text-primary hover:bg-background/80"}`,
                            children: [(0, t.jsx)("span", {
                                children: e.label
                            }), m === e.value && (0, t.jsx)(r.Check, {
                                size: 12,
                                weight: "bold",
                                className: "text-blue"
                            })]
                        }, e.value))
                    })]
                })]
            }), (0, t.jsx)(d, {
                data: N,
                height: x,
                title: c,
                titleIcon: h
            })]
        })
    }
    e.s(["default", () => c], 666866)
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}, 139481, e => {
    e.v(t => Promise.all(["static/chunks/d16f9a1849a9b189.js"].map(t => e.l(t))).then(() => t(578208)))
}]);