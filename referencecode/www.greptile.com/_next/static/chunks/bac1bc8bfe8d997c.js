(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 153453, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(975157);
    let a = {
        sm: "section-wrapper-sm",
        md: "section-wrapper-md",
        lg: "section-wrapper-lg",
        xl: "section-wrapper-xl"
    };

    function r({
        position: e,
        side: a
    }) {
        return (0, t.jsx)("svg", {
            width: "10",
            height: "12",
            viewBox: "0 0 10 12",
            className: (0, s.cn)("absolute", "top" === e ? "-top-[6px]" : "-bottom-[6px]", "left" === a ? "-left-[5px]" : "-right-[5px]"),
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
        className: a
    }) {
        return (0, t.jsxs)("div", {
            className: (0, s.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", a),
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
        className: a
    }) {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("div", {
                className: (0, s.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", a),
                children: [(0, t.jsx)(r, {
                    position: "top",
                    side: e
                }), (0, t.jsx)(r, {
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
        size: r = "md",
        bordered: l = !1,
        compact: n = !1,
        borderColor: o = "text-border",
        className: c
    }) {
        return (0, t.jsxs)("section", {
            className: (0, s.cn)("relative", n ? "section-wrapper-compact" : a[r], c),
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
        a = e.i(975157),
        r = e.i(153453);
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
        waveBg: h = "bg-background",
        bg: x,
        className: m
    }) {
        let u = n[s],
            f = i[d];
        if ("line" === e) return (0, t.jsx)("hr", {
            className: (0, a.cn)("border-border w-full", m)
        });
        if ("double-dashed" === e) return (0, t.jsxs)("div", {
            className: (0, a.cn)("py-4", m),
            children: [(0, t.jsx)("div", {
                className: "border-t border-dashed border-border"
            }), (0, t.jsx)("div", {
                className: "border-t border-dashed border-border mt-8"
            })]
        });
        if ("wave" === e) return (0, t.jsxs)("div", {
            className: (0, a.cn)("relative border-t border-dashed border-b -mt-px", h, m),
            style: {
                borderTopColor: f,
                borderBottomColor: f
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
                className: (0, a.cn)("absolute inset-0 pointer-events-none", c),
                children: [(0, t.jsx)(r.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(r.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = f + "26";
            return (0, t.jsxs)("div", {
                className: (0, a.cn)("relative border-t border-b border-silver", x || "bg-fog", m),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: u,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), o && (0, t.jsxs)("div", {
                    className: (0, a.cn)("absolute inset-0 pointer-events-none", c),
                    children: [(0, t.jsx)(r.DashedBorderLine, {
                        side: "left"
                    }), (0, t.jsx)(r.DashedBorderLine, {
                        side: "right"
                    })]
                })]
            })
        }
        return ["cross", "tick", "ruler", "plus", "bars", "hatch", "pixel"].includes(e) ? (0, t.jsx)("div", {
            className: (0, a.cn)(`divider-${e}`, m),
            style: {
                height: u
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, a.cn)(`section-${e.replace("section-","divider-")}`, m),
            style: {
                height: u
            }
        }) : (0, t.jsx)("hr", {
            className: (0, a.cn)("border-border w-full", m)
        })
    }
    e.s(["default", () => o])
}, 904417, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645);
    let a = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

    function r({
        text: e,
        className: r = "",
        style: l
    }) {
        let [i, n] = (0, s.useState)(e || ""), [o, c] = (0, s.useState)(!0), [d, h] = (0, s.useState)(!1), [x, m] = (0, s.useState)(0);
        return (0, s.useEffect)(() => {
            let t, s = e || "";
            return (o || d) && (t = setInterval(() => {
                n(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !d && t < x ? s[t] : a[Math.floor(Math.random() * a.length)]).join("")), d || m(e => {
                    let a = e + 1;
                    return a > s.length && (c(!1), clearInterval(t)), a
                })
            }, 100)), () => clearInterval(t)
        }, [e, o, d, x]), (0, t.jsx)("div", {
            className: r,
            style: l,
            onMouseEnter: () => h(!0),
            onMouseLeave: () => {
                h(!1), c(!0), m(0)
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
        s = e.i(770703),
        a = e.i(271645);
    let r = (0, s.default)(() => e.A(139481).then(e => ({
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
        let h = (0, a.useRef)(null),
            [x, m] = (0, a.useState)(!c && !d);
        if ((0, a.useEffect)(() => {
                if (!x) {
                    if (d) {
                        let e = h.current;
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
            }, [c, d, x]), (0, a.useEffect)(() => {
                x && o ? .()
            }, [x, o]), !x) return (0, t.jsx)("div", {
            ref: h,
            style: i,
            className: n,
            "aria-hidden": "true"
        });
        let u = e.startsWith("/") ? new URL(e, window.location.origin).toString() : e;
        return (0, t.jsx)(r, {
            src: u,
            autoplay: s,
            loop: l,
            style: i,
            className: n
        })
    }
    e.s(["default", () => l])
}, 413814, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(657688),
        a = e.i(425246),
        r = e.i(846932),
        l = e.i(519455),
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
                        children: (0, t.jsx)(s.default, {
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
                                children: [(0, t.jsx)(l.Button, {
                                    variant: "outline",
                                    className: "btn-hex-notch !border-slate !bg-slate !text-fog 2xl:btn-hex-lg",
                                    size: "md",
                                    asChild: !0,
                                    children: (0, t.jsx)(a.default, {
                                        href: "/contact",
                                        children: "Contact Sales"
                                    })
                                }), (0, t.jsx)(l.Button, {
                                    variant: "default",
                                    className: "!border-greptile-green !bg-greptile-green !text-black 2xl:btn-hex-lg",
                                    size: "md",
                                    asChild: !0,
                                    children: (0, t.jsx)(a.default, {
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
        s = e.i(657688),
        a = e.i(425246),
        r = e.i(271645),
        l = e.i(846932),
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

    function c({
        title: e,
        description: c,
        buttonText: d = "get started",
        buttonLink: h = "https://app.greptile.com/signup",
        imageSrc: x = "/placeholder.svg",
        imageAlt: m = "Feature illustration",
        lottieSrc: u,
        figureLabel: f = "fig 1.",
        colorVariant: p = "slate-sage",
        backgroundClass: b = "bg-halftone-fade-lavender"
    }) {
        let g = o[p],
            [v, j] = (0, r.useState)(!1);
        return (0, t.jsx)("section", {
            className: `relative overflow-hidden px-4 md:px-8 ${g.bg} ${b}`,
            children: (0, t.jsxs)("div", {
                className: "section-grid items-stretch md:min-h-[60vh] relative",
                children: [(0, t.jsxs)("div", {
                    className: "col-two-thirds flex flex-col justify-between text-center md:text-left py-6 md:py-16 relative",
                    children: [(0, t.jsx)("div", {
                        className: "hidden md:block absolute right-0 top-0 bottom-0 divider-hatch-vertical text-sage/30 w-[10px] translate-x-1/2"
                    }), (0, t.jsxs)("div", {
                        children: [(0, t.jsx)(l.motion.h1, {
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
                        }), (0, t.jsx)(l.motion.p, {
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
                            children: c
                        })]
                    }), (0, t.jsxs)(l.motion.div, {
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
                                children: (0, t.jsx)(a.default, {
                                    href: h,
                                    children: d
                                })
                            }), (0, t.jsx)(i.Button, {
                                variant: "primary",
                                className: g.buttonPrimary,
                                size: "sm",
                                asChild: !0,
                                children: (0, t.jsx)(a.default, {
                                    href: "/contact",
                                    children: "contact sales"
                                })
                            })]
                        }), (0, t.jsx)("p", {
                            className: `label-xs ${g.label}`,
                            children: "no credit card required • 14-day free trial"
                        })]
                    })]
                }), (0, t.jsxs)(l.motion.div, {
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
                        children: [(0, t.jsx)(s.default, {
                            src: x,
                            alt: m,
                            fill: !0,
                            className: `object-contain transition-opacity duration-300 ${u&&v?"opacity-0":"opacity-100"}`
                        }), u && (0, t.jsx)(n.default, {
                            src: u,
                            autoplay: !0,
                            loop: !0,
                            className: `absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${v?"opacity-100":"opacity-0"}`,
                            onLoad: () => j(!0)
                        })]
                    }), (0, t.jsx)("p", {
                        className: `label-xs ${g.label} mt-3 hidden md:block`,
                        children: f
                    })]
                })]
            })
        })
    }
    e.s(["default", () => c])
}, 11566, e => {
    "use strict";
    var t = e.i(843476);
    let s = (0, e.i(770703).default)(() => e.A(932412).then(e => ({
        default: e.Dithering
    })), {
        loadableGenerated: {
            modules: [4456]
        },
        ssr: !1
    });

    function a({
        title: e,
        subtitle: a,
        customContent: r,
        ditheringColors: l = ["#ECFFA3", "#C5FFD6"],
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
                    children: (0, t.jsx)(s, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${l[1]}00`,
                        colorFront: l[1],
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
                    children: (0, t.jsx)(s, {
                        style: {
                            width: "100%",
                            height: "100%"
                        },
                        colorBack: `${l[1]}00`,
                        colorFront: l[1],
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
                    }), a && (0, t.jsx)("p", {
                        className: "p-lg text-slate",
                        children: a
                    }), r]
                })
            })]
        })
    }
    e.s(["default", () => a])
}, 380396, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(904417),
        a = e.i(271645);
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
        l = ({
            type: e
        }) => {
            let s = (0, a.useRef)(null);
            return (0, a.useEffect)(() => {
                let t = s.current;
                if (!t) return;
                let a = t.getContext("2d");
                if (!a) return;
                t.width = t.offsetWidth, t.height = 200;
                let r = t.width,
                    l = t.height;
                if ("scatter" === e) {
                    for (let e = 0; e < 150; e++) {
                        let e = Math.random() * r,
                            t = Math.random() * l,
                            s = 1 + 2 * Math.random();
                        a.beginPath(), a.arc(e, t, s, 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.2+.3*Math.random()})`, a.fill()
                    }
                    for (let e = 0; e < 20; e++) {
                        let e = Math.random() * r,
                            t = Math.random() * l,
                            s = 2 + 3 * Math.random();
                        a.fillStyle = `rgba(88, 130, 255, ${.15+.15*Math.random()})`, a.fillRect(e, t, s, s)
                    }
                } else if ("clusters" === e) {
                    let e = [{
                        cx: .2 * r,
                        cy: .3 * l
                    }, {
                        cx: .5 * r,
                        cy: .6 * l
                    }, {
                        cx: .8 * r,
                        cy: .4 * l
                    }];
                    e.forEach(e => {
                        for (let t = 0; t < 80; t++) {
                            let t = Math.random() * Math.PI * 2,
                                s = 50 * Math.random(),
                                r = e.cx + Math.cos(t) * s,
                                l = e.cy + Math.sin(t) * s,
                                i = 1 + 2 * Math.random();
                            a.beginPath(), a.arc(r, l, i, 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.25+.25*Math.random()})`, a.fill()
                        }
                    }), a.strokeStyle = "rgba(88, 130, 255, 0.1)", a.lineWidth = .5;
                    for (let t = 0; t < e.length; t++)
                        for (let s = t + 1; s < e.length; s++) a.beginPath(), a.moveTo(e[t].cx, e[t].cy), a.lineTo(e[s].cx, e[s].cy), a.stroke()
                } else if ("grid" === e) {
                    a.strokeStyle = "rgba(88, 130, 255, 0.2)", a.lineWidth = .5;
                    for (let e = 0; e < r; e += 20) a.beginPath(), a.moveTo(e, 0), a.lineTo(e, l), a.stroke();
                    for (let e = 0; e < l; e += 20) a.beginPath(), a.moveTo(0, e), a.lineTo(r, e), a.stroke();
                    for (let e = 0; e < r; e += 20)
                        for (let t = 0; t < l; t += 20) .7 > Math.random() && (a.beginPath(), a.arc(e, t, 2.5 + Math.random(), 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.35+.25*Math.random()})`, a.fill());
                    for (let e = 0; e < 80; e++) a.beginPath(), a.arc(Math.random() * r, Math.random() * l, 1 + 1.5 * Math.random(), 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.2+.2*Math.random()})`, a.fill()
                } else if ("network" === e) {
                    let e = [];
                    for (let t = 0; t < 20; t++) e.push({
                        x: 30 + Math.random() * (r - 60),
                        y: 30 + Math.random() * (l - 60)
                    });
                    a.strokeStyle = "rgba(88, 130, 255, 0.15)", a.lineWidth = .5, e.forEach((t, s) => {
                        e.slice(s + 1).forEach(e => {
                            80 > Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2) && (a.beginPath(), a.moveTo(t.x, t.y), a.lineTo(e.x, e.y), a.stroke())
                        })
                    }), e.forEach(e => {
                        a.beginPath(), a.arc(e.x, e.y, 3 + 2 * Math.random(), 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.4+.2*Math.random()})`, a.fill()
                    })
                } else if ("streams" === e)
                    for (let e = 0; e < 6; e++) {
                        let t = l / 7 * (e + 1);
                        for (let s = 0; s < 40; s++) {
                            let l = r / 40 * s,
                                i = t + 20 * Math.sin(l / 30 + e);
                            a.beginPath(), a.arc(l, i, 1.5, 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.3+.2*Math.random()})`, a.fill()
                        }
                    } else if ("noise" === e)
                        for (let e = 0; e < r; e += 12)
                            for (let t = 0; t < l; t += 12) {
                                let s = Math.sin(.05 * e) * Math.cos(.05 * t);
                                s > .1 && (a.beginPath(), a.arc(e, t, 1 + 2 * s, 0, 2 * Math.PI), a.fillStyle = `rgba(88, 130, 255, ${.25+.2*s})`, a.fill())
                            } else if ("radial" === e) {
                                let e = r / 2,
                                    t = l / 2;
                                for (let s = 20; s < 120; s += 25) a.beginPath(), a.arc(e, t, s, 0, 2 * Math.PI), a.strokeStyle = "rgba(88, 130, 255, 0.1)", a.lineWidth = .5, a.stroke();
                                for (let s = 0; s < 50; s++) {
                                    let r = .4 * s,
                                        l = 2 * s,
                                        i = e + Math.cos(r) * l,
                                        n = t + Math.sin(r) * l;
                                    a.beginPath(), a.arc(i, n, 1.5, 0, 2 * Math.PI), a.fillStyle = "rgba(88, 130, 255, 0.3)", a.fill()
                                }
                            }
                a.font = "bold 10px monospace", a.fillStyle = "rgba(70, 100, 200, 0.7)", "scatter" === e ? (a.fillText("2.1M repos analyzed", .55 * r, .2 * l), a.fillText("45% faster PR reviews", .05 * r, .7 * l)) : "clusters" === e ? (a.fillText("67% use CLAUDE.md", .05 * r, .2 * l), a.fillText("48% use Cursor IDE", .35 * r, .5 * l), a.fillText("34% use AI agents", .62 * r, .8 * l)) : "grid" === e ? (a.fillText("Vector DB share:", .05 * r, .18 * l), a.fillText("59% mem0", .28 * r, .38 * l), a.fillText("25% Weaviate", .5 * r, .58 * l), a.fillText("18% Pinecone", .7 * r, .8 * l)) : "network" === e ? (a.fillText("1,547x Claude growth", .55 * r, .2 * l), a.fillText("OpenAI:Anthropic 4.2:1", .05 * r, .75 * l)) : "streams" === e ? (a.fillText("8x Anthropic YoY", 8, .25 * l), a.fillText("43M SDK installs", r - 120, .75 * l)) : "noise" === e && (a.fillText("LLMOps downloads:", .05 * r, .15 * l), a.fillText("110M LangSmith", .3 * r, .4 * l), a.fillText("86M LangChain", .5 * r, .62 * l), a.fillText("3.7x YoY growth", .68 * r, .84 * l))
            }, [e]), (0, t.jsx)("div", {
                className: "w-full h-full",
                children: (0, t.jsx)("canvas", {
                    ref: s,
                    className: "w-full h-full"
                })
            })
        };

    function i({
        title: e,
        subtitle: a,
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
                            children: Array.isArray(n) ? n.map(e => "string" == typeof e ? (0, t.jsx)(s.AsciiText, {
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
                        }), (a || i) && (0, t.jsx)("div", {
                            className: "mt-6",
                            children: a && (0, t.jsx)("p", {
                                className: "font-mono text-primary text-sm md:text-base max-w-2xl whitespace-pre-line",
                                children: a
                            })
                        }), o]
                    })]
                }), (0, t.jsx)("div", {
                    className: "relative border-b border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(l, {
                        type: "network"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative border-b border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(l, {
                        type: "grid"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative border-b md:border-b-0 md:border-r border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(l, {
                        type: "clusters"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative border-b md:border-b-0 md:border-r border-dashed border-border min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(l, {
                        type: "noise"
                    })
                }), (0, t.jsx)("div", {
                    className: "relative min-h-[200px] hidden md:block",
                    children: (0, t.jsx)(l, {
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
    let s = (0, e.i(770703).default)(() => e.A(932412).then(e => ({
        default: e.Dithering
    })), {
        loadableGenerated: {
            modules: [4456]
        },
        ssr: !1
    });

    function a({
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
                    children: (0, t.jsx)(s, {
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
                    children: (0, t.jsx)(s, {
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
        subtitle: a,
        customContent: r,
        titleClassName: l = "text-lime",
        subtitleClassName: i = "text-sage",
        waveColors: n = ["#ECFFA3", "#C5FFD6"],
        size: o = "lg",
        hideWave: c = !1
    }) {
        return (0, t.jsxs)("section", {
            className: "relative flex w-full flex-col overflow-hidden bg-slate",
            children: [(0, t.jsx)("div", {
                className: "bg-paper-dot-light absolute inset-0 pointer-events-none z-0"
            }), (0, t.jsx)("div", {
                className: `${"lg"===o?"section-wrapper-lg":"section-wrapper-md"} relative z-10 text-center ${c?"":"!pb-4 md:!pb-6"}`,
                children: (0, t.jsxs)("div", {
                    className: "inner-tight",
                    children: [e && (0, t.jsx)("h1", {
                        className: l,
                        children: Array.isArray(e) ? e.join(" ") : e
                    }), a && (0, t.jsx)("p", {
                        className: `p-lg ${i}`,
                        children: a
                    }), r]
                })
            }), !c && (0, t.jsxs)("div", {
                className: "pointer-events-none relative z-10 h-16 w-full md:h-20 lg:h-24",
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)(s, {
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
                    children: (0, t.jsx)(s, {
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
    e.s(["DarkWaveBand", () => a, "default", () => r])
}, 712477, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(427234),
        a = e.i(425246),
        r = e.i(657688);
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
        colorIndex: h = 0
    }) {
        let x = (h % 3 == 0, {
                bg: "bg-custom-white/50 hover:bg-custom-white/60",
                barBase: "bg-slate/20",
                barFull: "bg-slate",
                text: "text-slate"
            }),
            m = d.startsWith("http");
        return (0, t.jsx)(a.default, {
            href: d,
            className: "group block relative h-full",
            ...m && {
                target: "_blank",
                rel: "noopener noreferrer"
            },
            children: (0, t.jsxs)("div", {
                className: `h-full flex flex-col ${x.bg} transition-colors border border-border overflow-hidden`,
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
                    }), o || c && (0, t.jsx)(r.default, {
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
                        className: `flex items-center text-sm font-medium ${x.text}`,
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
        a = e.i(425246);
    let r = ["#FF7F59", "#3D3B4F", "#FFACFE", "#FFBCB3", "#FFCFFE"],
        l = Array.from({
            length: 30
        }, (e, t) => ({
            color: r[t % r.length],
            yOffset: (t - 15) * 3.5,
            width: ((e, t = 4) => Math.round(e * 10 ** t) / 10 ** t)(1.5 + .5 * Math.sin(.5 * t))
        }));

    function i(e, t, s, a, r) {
        let l = .85 * t,
            i = 80 + 8 * r,
            n = [];
        for (let t = 0; t <= 150; t++) {
            let r = (t / 150 * e).toFixed(2),
                o = (l + a + i * Math.sin(t / 150 * Math.PI * 2.4 + s)).toFixed(2);
            n.push(0 === t ? `M${r},${o}` : `L${r},${o}`)
        }
        return n.join("")
    }

    function n() {
        let e = (0, s.useRef)(null),
            a = (0, s.useRef)([]),
            r = (0, s.useRef)(0),
            n = (0, s.useCallback)(t => {
                if (!e.current) return;
                let s = 3e-4 * t;
                l.forEach((e, t) => {
                    let r = a.current[t];
                    if (!r) return;
                    let l = Math.sin(.8 * s + .2 * t),
                        n = i(1500, 400, s, e.yOffset + 2 * l, l);
                    r.setAttribute("d", n)
                }), r.current = requestAnimationFrame(n)
            }, []);
        return (0, s.useEffect)(() => (r.current = requestAnimationFrame(n), () => cancelAnimationFrame(r.current)), [n]), (0, t.jsx)("svg", {
            ref: e,
            viewBox: "0 0 1500 400",
            preserveAspectRatio: "none",
            className: "absolute inset-0 w-full h-full",
            children: l.map((e, s) => (0, t.jsx)("path", {
                ref: e => {
                    a.current[s] = e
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
        primaryButtonLink: r = "https://app.greptile.com/signup",
        secondaryButtonText: l = "View Pricing",
        secondaryButtonLink: i = "/pricing",
        animated: o = !1,
        children: d,
        badge: h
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
                children: [h && (0, t.jsxs)("span", {
                    className: "label-xs !text-lime/60 mb-4",
                    children: ["[ ", h, " ]"]
                }), (0, t.jsx)("h2", {
                    className: "text-lime max-w-4xl",
                    children: e
                }), d || (0, t.jsxs)("div", {
                    className: "btn-hex-group",
                    children: [l && i && (0, t.jsx)(a.default, {
                        href: i,
                        className: "btn-hex-outline btn-hex-notch btn-hex-md md:btn-hex-lg !bg-lime !text-lime [&::after]:!bg-slate",
                        children: l
                    }), (0, t.jsx)(a.default, {
                        href: r,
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
        a = e.i(425246),
        r = e.i(427234),
        l = e.i(975157);

    function i({
        items: e,
        type: a = "single",
        defaultOpen: r,
        className: i,
        dividerClassName: o
    }) {
        let [c, d] = s.useState(() => r ? Array.isArray(r) ? r : [r] : []);
        return (0, t.jsx)("div", {
            className: (0, l.cn)("", i),
            children: e.map((e, r) => {
                let i = e.id || `item-${r}`,
                    h = c.includes(i);
                return (0, t.jsxs)(s.Fragment, {
                    children: [r > 0 && (0, t.jsx)("hr", {
                        className: (0, l.cn)("border-t", o || "border-border")
                    }), (0, t.jsx)(n, {
                        trigger: e.trigger,
                        content: e.content,
                        isOpen: h,
                        onToggle: () => {
                            "single" === a ? d(e => e.includes(i) ? [] : [i]) : d(e => e.includes(i) ? e.filter(e => e !== i) : [...e, i])
                        }
                    })]
                }, i)
            })
        })
    }

    function n({
        trigger: e,
        content: s,
        isOpen: a,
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
                    }), (0, t.jsx)(r.Icon, {
                        name: "CaretDown",
                        size: "sm",
                        className: (0, l.cn)("text-secondary transition-transform duration-200", a && "rotate-180")
                    })]
                })
            }), (0, t.jsx)("div", {
                className: (0, l.cn)("grid transition-all duration-300 ease-in-out", a ? "grid-rows-[1fr]" : "grid-rows-[0fr]"),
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
        buttonText: r = "Get in touch",
        buttonHref: n = "/contact",
        colorClassName: d,
        dark: h = !1
    }) {
        let x = (0, s.useRef)(null),
            [m, u] = (0, s.useState)(!1);
        return (0, s.useEffect)(() => {
            let e = x.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && u(!0)
            }, {
                threshold: .2
            });
            return t.observe(e), () => t.disconnect()
        }, []), (0, t.jsx)("section", {
            ref: x,
            className: (0, l.cn)("relative w-full overflow-hidden", h ? "bg-slate" : "bg-background"),
            children: (0, t.jsxs)(o.default, {
                children: [(0, t.jsx)(c.default, {
                    side: "left",
                    squareColor: h ? "bg-seafoam" : "bg-lime",
                    lineColor: h ? "border-lavender/20" : void 0,
                    visible: m
                }), (0, t.jsx)(c.default, {
                    side: "right",
                    squareColor: h ? "bg-seafoam" : "bg-lime",
                    lineColor: h ? "border-lavender/20" : void 0,
                    visible: m
                }), (0, t.jsx)("div", {
                    className: "text-center mb-8",
                    children: (0, t.jsx)("h2", {
                        className: h ? "text-sage" : "text-slate",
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
                        className: (0, l.cn)(h ? "[&_span]:!text-sage [&_.text-secondary]:!text-sage/60" : "[&_span]:!text-slate [&_.text-secondary]:!text-slate", d),
                        dividerClassName: h ? "border-dashed border-lavender/20" : "border-dashed border-slate"
                    })
                }), (0, t.jsx)("div", {
                    className: "text-center mt-8",
                    children: (0, t.jsxs)("p", {
                        className: h ? "text-sage/60" : "text-secondary",
                        children: ["Can't find your answer here?", " ", n.startsWith("/") ? (0, t.jsx)(a.default, {
                            href: n,
                            scroll: !0,
                            className: (0, l.cn)("underline", h ? "text-sage hover:text-seafoam" : "hover:text-primary"),
                            children: r
                        }) : (0, t.jsx)("a", {
                            href: n,
                            className: (0, l.cn)("underline", h ? "text-sage hover:text-seafoam" : "hover:text-primary"),
                            children: r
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
        a = e.i(153453);

    function r() {
        let [e, a] = (0, s.useState)(0xec59a10);
        (0, s.useEffect)(() => {
            let e = setInterval(() => {
                a(e => e + Math.floor(30 * Math.random()) + 10)
            }, 200);
            return () => clearInterval(e)
        }, []);
        let r = e.toString().padStart(9, "0").split("").map((e, t) => ({
            key: `digit-${t}`,
            digit: e
        }));
        return (0, t.jsx)("div", {
            className: "flex gap-1.5 flex-wrap",
            children: r.map(({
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
        return (0, t.jsx)(a.default, {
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
                        children: (0, t.jsx)(r, {})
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
        a = e.i(975157);
    let r = [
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
            h = n ? ? c;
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
            className: (0, a.cn)("absolute inset-y-0 pointer-events-none z-[1] hidden xl:flex", "left" === e ? "left-0" : "right-0 flex-row-reverse"),
            style: {
                gap: 32
            },
            "aria-hidden": "true",
            children: r.map((e, s) => (0, t.jsx)("div", {
                className: (0, a.cn)("relative h-full border-l border-dashed transition-all duration-700 ease-out", i),
                style: {
                    transform: h ? "scaleY(1)" : "scaleY(0)",
                    transformOrigin: "top",
                    transitionDelay: `${80*s}ms`
                },
                children: e.map(e => (0, t.jsx)("div", {
                    className: (0, a.cn)("absolute w-2 h-2 -left-[4px]", l),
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
        a = e.i(271645),
        r = e.i(846932),
        l = e.i(88653),
        i = e.i(770703),
        n = e.i(975157),
        o = e.i(153453),
        c = e.i(916233),
        d = e.i(84469);
    let h = (0, i.default)(() => e.A(932412).then(e => ({
            default: e.Dithering
        })), {
            loadableGenerated: {
                modules: [4456]
            },
            ssr: !1
        }),
        x = [{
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
            children: x.map(a => (0, t.jsx)("div", {
                className: (0, n.cn)("flex items-center justify-center h-14 md:h-16 border-r border-b border-dashed", e ? "border-sage/10 bg-slate/50" : "border-silver bg-fog/50"),
                children: (0, t.jsx)(s.default, {
                    src: a.src,
                    alt: a.alt,
                    width: 120,
                    height: 40,
                    className: (0, n.cn)("object-contain", a.className || "w-20 h-6 md:w-24 md:h-7", e ? "grayscale invert opacity-90" : "grayscale opacity-70")
                })
            }, a.alt))
        })
    }

    function u({
        value: e,
        label: s,
        className: a,
        dark: r
    }) {
        return (0, t.jsxs)("div", {
            className: (0, n.cn)("flex flex-col", r ? "text-lime/30" : "text-slate/20", a),
            children: [(0, t.jsx)("div", {
                className: "divider-bars"
            }), (0, t.jsxs)("div", {
                className: "flex flex-1",
                children: [(0, t.jsx)("div", {
                    className: "divider-bars-vertical shrink-0 self-stretch"
                }), (0, t.jsxs)("div", {
                    className: "flex-1 min-w-0 p-8 md:p-12 flex flex-col items-center justify-center text-center",
                    children: [(0, t.jsx)("h2", {
                        className: (0, n.cn)("mb-1 tabular-nums", r ? "text-lime" : "text-slate"),
                        children: e
                    }), (0, t.jsx)("span", {
                        className: (0, n.cn)("label-sm uppercase", r ? "!text-sage" : "text-slate"),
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
            [c, d] = (0, a.useState)(o),
            h = (0, a.useRef)(6),
            x = (0, a.useRef)(6);
        return (0, a.useEffect)(() => {
            if (0 === i.length) return;
            let e = setInterval(() => {
                let e = i[h.current % i.length];
                h.current++, x.current++, d(t => [{
                    catch_: e,
                    key: x.current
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
                                key: a
                            }) => {
                                let l = ["text-coral", "text-pink", "text-sky", "text-magenta", "text-neon"],
                                    i = l[a % l.length];
                                return (0, t.jsxs)(r.motion.a, {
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
                                }, a)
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

    function b({
        catches: e,
        stats: s = {},
        badge: a = "LIVE FROM OS REPOS",
        title: r = "See what Greptile can catch.",
        actionButton: l = {
            text: "See examples",
            href: "/examples"
        },
        className: i,
        dark: d = !1
    }) {
        let {
            repos: x = "3B",
            prsReviewed: m = "1M",
            companies: p = "9,000+",
            developers: b = "500k"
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
                    children: (0, t.jsx)(h, {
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
                    children: (0, t.jsx)(h, {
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
                        text: a,
                        withBrackets: !0,
                        className: "text-sage"
                    },
                    title: r,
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
                        children: [(0, t.jsx)(u, {
                            value: x,
                            label: "Lines of Code Reviewed / Month",
                            dark: d,
                            className: "flex-1"
                        }), (0, t.jsx)(u, {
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
                        children: [(0, t.jsx)(u, {
                            value: p,
                            label: "Teams Use Greptile",
                            dark: d,
                            className: "flex-1"
                        }), (0, t.jsx)(u, {
                            value: b,
                            label: "Addressed Issues / Month",
                            dark: d,
                            className: "flex-1"
                        })]
                    })]
                })
            })]
        })
    }
    e.s(["LogoSection", () => p, "default", () => b])
}, 916233, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(425246),
        a = e.i(846932),
        r = e.i(975157),
        l = e.i(519455),
        i = e.i(904417);

    function n({
        badge: e,
        title: n,
        subtitle: o,
        actionButton: c,
        secondaryButton: d,
        layout: h = {
            alignment: "center",
            padding: "section-wrapper"
        },
        containerClassName: x = "text-slate",
        contentClassName: m = "",
        borders: u = {
            top: !1,
            bottom: !1,
            className: "border-border"
        }
    }) {
        let f = {
                left: "text-left",
                center: "text-center",
                right: "text-right"
            }[h.alignment || "center"],
            p = !!c,
            b = h.buttonPlacement || "side",
            g = p && "left" === h.alignment && "side" === b,
            v = p && ("left" !== h.alignment || "below" === b),
            j = c && d ? (0, t.jsxs)("div", {
                className: "btn-hex-group",
                children: [(0, t.jsx)(l.Button, {
                    variant: "outline",
                    className: (0, r.cn)("btn-hex-notch", d.className),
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
            className: (0, r.cn)("w-full", u.top && `border-t ${u.className}`, u.bottom && `border-b ${u.className}`, x),
            children: (0, t.jsxs)("div", {
                className: (0, r.cn)(h.padding, g ? "flex flex-col md:flex-row md:justify-between md:items-start gap-4" : "", m),
                children: [(0, t.jsxs)(a.motion.div, {
                    className: (0, r.cn)("inner-tight", g ? "flex-1" : "", f),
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
                        className: (0, r.cn)("label uppercase", e.className || "text-greptile-green"),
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
                        className: (0, r.cn)("center" === h.alignment ? "flex justify-center" : "flex justify-start"),
                        children: j
                    })]
                }), g && j && (0, t.jsx)("div", {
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
        a = e.i(846932),
        r = e.i(566306);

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
            children: [(0, t.jsx)(r.default, {
                variant: "line",
                className: n
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-6 px-6 md:px-12 lg:px-16 py-1.5",
                children: [(0, t.jsx)("div", {
                    className: (0, s.cn)(l, "flex-1")
                }), (0, t.jsxs)("span", {
                    className: (0, s.cn)("font-space-mono text-[11px] md:text-xs 2xl:text-sm 3xl:text-base tracking-widest uppercase shrink-0 relative", i),
                    children: [o && (0, t.jsx)(a.motion.span, {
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
            }), (0, t.jsx)(r.default, {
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
        a = e.i(231178),
        r = e.i(947414),
        l = e.i(674008),
        i = e.i(821476),
        n = e.i(772846),
        o = s,
        c = e.i(737806);

    function d(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
    }
    class h extends o.Component {
        getSnapshotBeforeUpdate(e) {
            let t = this.props.childRef.current;
            if (t && e.isPresent && !this.props.isPresent) {
                let e = t.offsetParent,
                    s = (0, n.isHTMLElement)(e) && e.offsetWidth || 0,
                    a = this.props.sizeRef.current;
                a.height = t.offsetHeight || 0, a.width = t.offsetWidth || 0, a.top = t.offsetTop, a.left = t.offsetLeft, a.right = s - a.width - a.left
            }
            return null
        }
        componentDidUpdate() {}
        render() {
            return this.props.children
        }
    }

    function x({
        children: e,
        isPresent: a,
        anchorX: r,
        root: l
    }) {
        let i = (0, o.useId)(),
            n = (0, o.useRef)(null),
            x = (0, o.useRef)({
                width: 0,
                height: 0,
                top: 0,
                left: 0,
                right: 0
            }),
            {
                nonce: m
            } = (0, o.useContext)(c.MotionConfigContext),
            u = function(...e) {
                return s.useCallback(function(...e) {
                    return t => {
                        let s = !1,
                            a = e.map(e => {
                                let a = d(e, t);
                                return s || "function" != typeof a || (s = !0), a
                            });
                        if (s) return () => {
                            for (let t = 0; t < a.length; t++) {
                                let s = a[t];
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
            } = x.current;
            if (a || !n.current || !e || !t) return;
            let d = "left" === r ? `left: ${o}` : `right: ${c}`;
            n.current.dataset.motionPopId = i;
            let h = document.createElement("style");
            m && (h.nonce = m);
            let u = l ? ? document.head;
            return u.appendChild(h), h.sheet && h.sheet.insertRule(`
          [data-motion-pop-id="${i}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${t}px !important;
            ${d}px !important;
            top: ${s}px !important;
          }
        `), () => {
                u.contains(h) && u.removeChild(h)
            }
        }, [a]), (0, t.jsx)(h, {
            isPresent: a,
            childRef: n,
            sizeRef: x,
            children: o.cloneElement(e, {
                ref: u
            })
        })
    }
    let m = ({
        children: e,
        initial: a,
        isPresent: l,
        onExitComplete: n,
        custom: o,
        presenceAffectsLayout: c,
        mode: d,
        anchorX: h,
        root: m
    }) => {
        let f = (0, r.useConstant)(u),
            p = (0, s.useId)(),
            b = !0,
            g = (0, s.useMemo)(() => (b = !1, {
                id: p,
                initial: a,
                isPresent: l,
                custom: o,
                onExitComplete: e => {
                    for (let t of (f.set(e, !0), f.values()))
                        if (!t) return;
                    n && n()
                },
                register: e => (f.set(e, !1), () => f.delete(e))
            }), [l, f, n]);
        return c && b && (g = { ...g
        }), (0, s.useMemo)(() => {
            f.forEach((e, t) => f.set(t, !1))
        }, [l]), s.useEffect(() => {
            l || f.size || !n || n()
        }, [l]), "popLayout" === d && (e = (0, t.jsx)(x, {
            isPresent: l,
            anchorX: h,
            root: m,
            children: e
        })), (0, t.jsx)(i.PresenceContext.Provider, {
            value: g,
            children: e
        })
    };

    function u() {
        return new Map
    }
    var f = e.i(464978);
    let p = e => e.key || "";

    function b(e) {
        let t = [];
        return s.Children.forEach(e, e => {
            (0, s.isValidElement)(e) && t.push(e)
        }), t
    }
    let g = ({
        children: e,
        custom: i,
        initial: n = !0,
        onExitComplete: o,
        presenceAffectsLayout: c = !0,
        mode: d = "sync",
        propagate: h = !1,
        anchorX: x = "left",
        root: u
    }) => {
        let [g, v] = (0, f.usePresence)(h), j = (0, s.useMemo)(() => b(e), [e]), y = h && !g ? [] : j.map(p), N = (0, s.useRef)(!0), w = (0, s.useRef)(j), k = (0, r.useConstant)(() => new Map), [F, C] = (0, s.useState)(j), [M, $] = (0, s.useState)(j);
        (0, l.useIsomorphicLayoutEffect)(() => {
            N.current = !1, w.current = j;
            for (let e = 0; e < M.length; e++) {
                let t = p(M[e]);
                y.includes(t) ? k.delete(t) : !0 !== k.get(t) && k.set(t, !1)
            }
        }, [M, y.length, y.join("-")]);
        let S = [];
        if (j !== F) {
            let e = [...j];
            for (let t = 0; t < M.length; t++) {
                let s = M[t],
                    a = p(s);
                y.includes(a) || (e.splice(t, 0, s), S.push(s))
            }
            return "wait" === d && S.length && (e = S), $(b(e)), C(j), null
        }
        let {
            forceRender: A
        } = (0, s.useContext)(a.LayoutGroupContext);
        return (0, t.jsx)(t.Fragment, {
            children: M.map(e => {
                let s = p(e),
                    a = (!h || !!g) && (j === M || y.includes(s));
                return (0, t.jsx)(m, {
                    isPresent: a,
                    initial: (!N.current || !!n) && void 0,
                    custom: i,
                    presenceAffectsLayout: c,
                    mode: d,
                    root: u,
                    onExitComplete: a ? void 0 : () => {
                        if (!k.has(s)) return;
                        k.set(s, !0);
                        let e = !0;
                        k.forEach(t => {
                            t || (e = !1)
                        }), e && (A ? .(), $(w.current), h && v ? .(), o && o())
                    },
                    anchorX: x,
                    children: e
                }, s)
            })
        })
    };
    e.s(["AnimatePresence", () => g], 88653)
}, 339960, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(657688),
        a = e.i(425246),
        r = e.i(271645),
        l = e.i(975157),
        i = e.i(153453),
        n = e.i(916233);

    function o({
        badge: e,
        title: o,
        slides: c,
        imageFrame: d = "wide",
        actionButton: h,
        sidebar: x,
        imageClassName: m,
        imageDivider: u = "none",
        tabBarColor: f = "#C5FFD6",
        containerClassName: p,
        imageDividerColor: b = "text-seafoam",
        size: g = "md",
        bordered: v = !1,
        className: j
    }) {
        let [y, N] = (0, r.useState)(0), [w, k] = (0, r.useState)(0), F = (0, r.useRef)(null), C = (0, r.useRef)(null), M = (0, r.useRef)(Date.now()), $ = (0, r.useCallback)(() => {
            F.current && clearInterval(F.current), C.current && cancelAnimationFrame(C.current), k(0), M.current = Date.now();
            let e = () => {
                let t = Math.min((Date.now() - M.current) / 3e3, 1);
                k(t), t < 1 && (C.current = requestAnimationFrame(e))
            };
            C.current = requestAnimationFrame(e), F.current = setInterval(() => {
                N(e => (e + 1) % c.length), M.current = Date.now(), k(0)
            }, 3e3)
        }, [c.length]);
        (0, r.useEffect)(() => ($(), () => {
            F.current && clearInterval(F.current), C.current && cancelAnimationFrame(C.current)
        }), [$]);
        let S = e => {
                N(e), $()
            },
            A = (0, t.jsxs)("div", {
                className: (0, l.cn)("inner-default", p),
                children: [(0, t.jsx)(n.default, {
                    badge: e,
                    title: o,
                    layout: {
                        padding: "",
                        alignment: "left"
                    }
                }), "none" !== u ? (0, t.jsxs)("div", {
                    className: b,
                    children: [(0, t.jsx)("div", {
                        className: (0, l.cn)("bars" === u ? "divider-bars" : "divider-hatch")
                    }), (0, t.jsxs)("div", {
                        className: "flex",
                        children: [(0, t.jsx)("div", {
                            className: (0, l.cn)("bars" === u ? "divider-bars-vertical" : "divider-hatch-vertical", "self-stretch")
                        }), (0, t.jsx)("div", {
                            className: (0, l.cn)("img-frame overflow-hidden flex-1", "cinematic" === d ? "aspect-[3/1]" : "2x1" === d ? "aspect-[2/1]" : `img-frame-${d}`, m),
                            children: c.map((e, a) => (0, t.jsx)(s.default, {
                                src: e.imageSrc,
                                alt: e.imageAlt,
                                fill: !0,
                                className: (0, l.cn)("object-cover transition-opacity duration-500 ease-in-out", a === y ? "opacity-100" : "opacity-0")
                            }, e.imageSrc))
                        }), (0, t.jsx)("div", {
                            className: (0, l.cn)("bars" === u ? "divider-bars-vertical" : "divider-hatch-vertical", "self-stretch")
                        })]
                    }), (0, t.jsx)("div", {
                        className: (0, l.cn)("bars" === u ? "divider-bars" : "divider-hatch")
                    })]
                }) : (0, t.jsx)("div", {
                    className: (0, l.cn)("img-frame overflow-hidden", "cinematic" === d ? "aspect-[3/1]" : "2x1" === d ? "aspect-[2/1]" : `img-frame-${d}`, m),
                    children: c.map((e, a) => (0, t.jsx)(s.default, {
                        src: e.imageSrc,
                        alt: e.imageAlt,
                        fill: !0,
                        className: (0, l.cn)("object-cover transition-opacity duration-500 ease-in-out", a === y ? "opacity-100" : "opacity-0")
                    }, e.imageSrc))
                }), (0, t.jsx)("div", {
                    className: "md:hidden",
                    children: (0, t.jsxs)("div", {
                        className: "inner-tight",
                        children: [(0, t.jsxs)("span", {
                            className: "label-xs !text-slate",
                            children: ["STEP ", String(y + 1).padStart(2, "0")]
                        }), (0, t.jsx)("div", {
                            className: "flex gap-2 mt-2 mb-2",
                            children: c.map((e, s) => (0, t.jsx)("button", {
                                onClick: () => S(s),
                                className: "relative h-[6px] flex-1 bg-slate/10 overflow-hidden",
                                children: (0, t.jsx)("div", {
                                    className: "absolute inset-y-0 left-0",
                                    style: {
                                        width: s === y ? `${100*w}%` : s < y ? "100%" : "0%",
                                        transitionProperty: "width",
                                        transitionTimingFunction: "linear",
                                        transitionDuration: s === y ? "0ms" : "300ms",
                                        background: f,
                                        boxShadow: s === y || s < y ? `0 0 8px ${f}` : "none"
                                    }
                                })
                            }, e.tabTitle))
                        }), (0, t.jsx)("div", {
                            className: "grid grid-cols-1",
                            children: c.map((e, s) => (0, t.jsxs)("div", {
                                className: (0, l.cn)("col-start-1 row-start-1 transition-opacity duration-300", s === y ? "opacity-100" : "opacity-0 pointer-events-none"),
                                "aria-hidden": s !== y,
                                children: [(0, t.jsx)("p", {
                                    className: "subheader-sm",
                                    children: e.tabTitle
                                }), (0, t.jsx)("p", {
                                    className: "p-sm text-slate",
                                    children: e.tabDescription
                                })]
                            }, e.tabTitle))
                        })]
                    })
                }), (0, t.jsx)("div", {
                    className: "hidden md:block",
                    children: (0, t.jsx)("div", {
                        className: "section-grid items-start",
                        children: c.map((e, s) => (0, t.jsx)("button", {
                            onClick: () => S(s),
                            className: (0, l.cn)("col-third text-left transition-opacity duration-300", s === y ? "opacity-100" : "opacity-40 hover:opacity-60"),
                            children: (0, t.jsxs)("div", {
                                className: "inner-tight",
                                children: [(0, t.jsxs)("div", {
                                    className: "relative h-[6px] mb-2 w-full bg-slate/10 overflow-hidden",
                                    children: [(0, t.jsx)("div", {
                                        className: "absolute inset-0",
                                        style: {
                                            backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='6'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='6' filter='url(%23n)' opacity='0.15'/%3E%3C/svg%3E\")",
                                            backgroundRepeat: "repeat"
                                        }
                                    }), (0, t.jsx)("div", {
                                        className: "absolute inset-0 pointer-events-none",
                                        style: {
                                            backgroundImage: "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 3px)"
                                        }
                                    }), (0, t.jsx)("div", {
                                        className: "absolute inset-y-0 left-0",
                                        style: {
                                            width: s === y ? `${100*w}%` : s < y ? "100%" : "0%",
                                            transitionProperty: "width",
                                            transitionTimingFunction: "linear",
                                            transitionDuration: s === y ? "0ms" : "300ms",
                                            background: `linear-gradient(90deg, ${f} 0%, ${f} 85%, rgba(255,255,255,0.9) 100%)`,
                                            boxShadow: s === y || s < y ? `0 0 8px ${f}, 0 0 2px rgba(255,255,255,0.8)` : "none"
                                        },
                                        children: (0, t.jsx)("div", {
                                            className: "absolute inset-0",
                                            style: {
                                                backgroundImage: "repeating-linear-gradient(to bottom, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 3px)"
                                            }
                                        })
                                    })]
                                }), (0, t.jsxs)("span", {
                                    className: "label-xs !text-slate",
                                    children: ["STEP ", String(s + 1).padStart(2, "0")]
                                }), (0, t.jsx)("p", {
                                    className: "subheader-sm mt-1",
                                    children: e.tabTitle
                                }), (0, t.jsx)("p", {
                                    className: "p-sm text-slate",
                                    children: e.tabDescription
                                })]
                            })
                        }, e.tabTitle))
                    })
                }), h && (0, t.jsx)("div", {
                    className: "flex justify-start",
                    children: (0, t.jsx)(a.default, {
                        href: h.href,
                        className: (0, l.cn)("btn-hex w-full md:w-auto text-center", h.className, "max-md:!bg-seafoam max-md:!text-slate"),
                        children: h.text
                    })
                })]
            });
        return (0, t.jsx)(i.default, {
            size: g,
            bordered: v,
            className: j,
            children: x ? (0, t.jsxs)("div", {
                className: "section-grid items-stretch",
                children: [(0, t.jsx)("div", {
                    className: "col-two-thirds",
                    children: A
                }), (0, t.jsx)("div", {
                    className: "col-third flex",
                    children: x
                })]
            }) : A
        })
    }
    e.s(["default", () => o])
}, 139481, e => {
    e.v(t => Promise.all(["static/chunks/d16f9a1849a9b189.js"].map(t => e.l(t))).then(() => t(578208)))
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);