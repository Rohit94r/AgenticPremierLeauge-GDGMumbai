(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 153453, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(975157);
    let r = {
        sm: "section-wrapper-sm",
        md: "section-wrapper-md",
        lg: "section-wrapper-lg",
        xl: "section-wrapper-xl"
    };

    function l({
        position: e,
        side: r
    }) {
        return (0, t.jsx)("svg", {
            width: "10",
            height: "12",
            viewBox: "0 0 10 12",
            className: (0, a.cn)("absolute", "top" === e ? "-top-[6px]" : "-bottom-[6px]", "left" === r ? "-left-[5px]" : "-right-[5px]"),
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
        className: r
    }) {
        return (0, t.jsxs)("div", {
            className: (0, a.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", r),
            children: [(0, t.jsx)(l, {
                position: "top",
                side: e
            }), (0, t.jsx)(l, {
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
                className: (0, a.cn)("absolute top-0 bottom-0", "left" === e ? "left-8 border-l" : "right-8 border-r", "border-dashed border-current", r),
                children: [(0, t.jsx)(l, {
                    position: "top",
                    side: e
                }), (0, t.jsx)(l, {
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
        size: l = "md",
        bordered: s = !1,
        compact: n = !1,
        borderColor: o = "text-border",
        className: d
    }) {
        return (0, t.jsxs)("section", {
            className: (0, a.cn)("relative", n ? "section-wrapper-compact" : r[l], d),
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
        r = e.i(975157),
        l = e.i(153453);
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
        waveBg: m = "bg-background",
        bg: h,
        className: u
    }) {
        let x = n[a],
            p = i[c];
        if ("line" === e) return (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", u)
        });
        if ("double-dashed" === e) return (0, t.jsxs)("div", {
            className: (0, r.cn)("py-4", u),
            children: [(0, t.jsx)("div", {
                className: "border-t border-dashed border-border"
            }), (0, t.jsx)("div", {
                className: "border-t border-dashed border-border mt-8"
            })]
        });
        if ("wave" === e) return (0, t.jsxs)("div", {
            className: (0, r.cn)("relative border-t border-dashed border-b -mt-px", m, u),
            style: {
                borderTopColor: p,
                borderBottomColor: p
            },
            children: [(0, t.jsx)("div", {
                className: "relative pointer-events-none",
                style: {
                    height: x,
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
                className: (0, r.cn)("absolute inset-0 pointer-events-none", d),
                children: [(0, t.jsx)(l.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(l.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = p + "26";
            return (0, t.jsxs)("div", {
                className: (0, r.cn)("relative border-t border-b border-silver", h || "bg-fog", u),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: x,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), o && (0, t.jsxs)("div", {
                    className: (0, r.cn)("absolute inset-0 pointer-events-none", d),
                    children: [(0, t.jsx)(l.DashedBorderLine, {
                        side: "left"
                    }), (0, t.jsx)(l.DashedBorderLine, {
                        side: "right"
                    })]
                })]
            })
        }
        return ["cross", "tick", "ruler", "plus", "bars", "hatch", "pixel"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`divider-${e}`, u),
            style: {
                height: x
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`section-${e.replace("section-","divider-")}`, u),
            style: {
                height: x
            }
        }) : (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", u)
        })
    }
    e.s(["default", () => o])
}, 904417, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(271645);
    let r = "!@#$%^&*()_+-=[]{}|;:,.<>?/~`";

    function l({
        text: e,
        className: l = "",
        style: s
    }) {
        let [i, n] = (0, a.useState)(e || ""), [o, d] = (0, a.useState)(!0), [c, m] = (0, a.useState)(!1), [h, u] = (0, a.useState)(0);
        return (0, a.useEffect)(() => {
            let t, a = e || "";
            return (o || c) && (t = setInterval(() => {
                n(e => (e || "").split("").map((e, t) => " " === e ? " " : "\n" === e ? "\n" : !c && t < h ? a[t] : r[Math.floor(Math.random() * r.length)]).join("")), c || u(e => {
                    let r = e + 1;
                    return r > a.length && (d(!1), clearInterval(t)), r
                })
            }, 100)), () => clearInterval(t)
        }, [e, o, c, h]), (0, t.jsx)("div", {
            className: l,
            style: s,
            onMouseEnter: () => m(!0),
            onMouseLeave: () => {
                m(!1), d(!0), u(0)
            },
            children: (0, t.jsx)("span", {
                className: "font-mono",
                children: i
            })
        })
    }
    e.s(["AsciiText", () => l])
}, 740010, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(770703),
        r = e.i(271645);
    let l = (0, a.default)(() => e.A(139481).then(e => ({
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
        let m = (0, r.useRef)(null),
            [h, u] = (0, r.useState)(!d && !c);
        if ((0, r.useEffect)(() => {
                if (!h) {
                    if (c) {
                        let e = m.current;
                        if (!e) return;
                        if ("u" < typeof IntersectionObserver) return void u(!0);
                        let t = new IntersectionObserver(e => {
                            for (let a of e)
                                if (a.isIntersecting) {
                                    u(!0), t.disconnect();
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
                            let t = e.requestIdleCallback(() => u(!0), {
                                timeout: 2e3
                            });
                            return () => e.cancelIdleCallback ? .(t)
                        }
                        let t = window.setTimeout(() => u(!0), 300);
                        return () => window.clearTimeout(t)
                    }
                }
            }, [d, c, h]), (0, r.useEffect)(() => {
                h && o ? .()
            }, [h, o]), !h) return (0, t.jsx)("div", {
            ref: m,
            style: i,
            className: n,
            "aria-hidden": "true"
        });
        let x = e.startsWith("/") ? new URL(e, window.location.origin).toString() : e;
        return (0, t.jsx)(l, {
            src: x,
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
        r = e.i(425246),
        l = e.i(846932),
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
                        children: (0, t.jsxs)(l.motion.h1, {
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
                        children: (0, t.jsxs)(l.motion.div, {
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
                                    children: (0, t.jsx)(r.default, {
                                        href: "/contact",
                                        children: "Contact Sales"
                                    })
                                }), (0, t.jsx)(s.Button, {
                                    variant: "default",
                                    className: "!border-greptile-green !bg-greptile-green !text-black 2xl:btn-hex-lg",
                                    size: "md",
                                    asChild: !0,
                                    children: (0, t.jsx)(r.default, {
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
        r = e.i(425246),
        l = e.i(271645),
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
        buttonLink: m = "https://app.greptile.com/signup",
        imageSrc: h = "/placeholder.svg",
        imageAlt: u = "Feature illustration",
        lottieSrc: x,
        figureLabel: p = "fig 1.",
        colorVariant: b = "slate-sage",
        backgroundClass: f = "bg-halftone-fade-lavender"
    }) {
        let g = o[b],
            [y, v] = (0, l.useState)(!1);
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
                                children: (0, t.jsx)(r.default, {
                                    href: m,
                                    children: c
                                })
                            }), (0, t.jsx)(i.Button, {
                                variant: "primary",
                                className: g.buttonPrimary,
                                size: "sm",
                                asChild: !0,
                                children: (0, t.jsx)(r.default, {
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
                            src: h,
                            alt: u,
                            fill: !0,
                            className: `object-contain transition-opacity duration-300 ${x&&y?"opacity-0":"opacity-100"}`
                        }), x && (0, t.jsx)(n.default, {
                            src: x,
                            autoplay: !0,
                            loop: !0,
                            className: `absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${y?"opacity-100":"opacity-0"}`,
                            onLoad: () => v(!0)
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

    function r({
        title: e,
        subtitle: r,
        customContent: l,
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
                    }), r && (0, t.jsx)("p", {
                        className: "p-lg text-slate",
                        children: r
                    }), l]
                })
            })]
        })
    }
    e.s(["default", () => r])
}, 380396, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(904417),
        r = e.i(271645);
    let l = `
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
            let a = (0, r.useRef)(null);
            return (0, r.useEffect)(() => {
                let t = a.current;
                if (!t) return;
                let r = t.getContext("2d");
                if (!r) return;
                t.width = t.offsetWidth, t.height = 200;
                let l = t.width,
                    s = t.height;
                if ("scatter" === e) {
                    for (let e = 0; e < 150; e++) {
                        let e = Math.random() * l,
                            t = Math.random() * s,
                            a = 1 + 2 * Math.random();
                        r.beginPath(), r.arc(e, t, a, 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.2+.3*Math.random()})`, r.fill()
                    }
                    for (let e = 0; e < 20; e++) {
                        let e = Math.random() * l,
                            t = Math.random() * s,
                            a = 2 + 3 * Math.random();
                        r.fillStyle = `rgba(88, 130, 255, ${.15+.15*Math.random()})`, r.fillRect(e, t, a, a)
                    }
                } else if ("clusters" === e) {
                    let e = [{
                        cx: .2 * l,
                        cy: .3 * s
                    }, {
                        cx: .5 * l,
                        cy: .6 * s
                    }, {
                        cx: .8 * l,
                        cy: .4 * s
                    }];
                    e.forEach(e => {
                        for (let t = 0; t < 80; t++) {
                            let t = Math.random() * Math.PI * 2,
                                a = 50 * Math.random(),
                                l = e.cx + Math.cos(t) * a,
                                s = e.cy + Math.sin(t) * a,
                                i = 1 + 2 * Math.random();
                            r.beginPath(), r.arc(l, s, i, 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.25+.25*Math.random()})`, r.fill()
                        }
                    }), r.strokeStyle = "rgba(88, 130, 255, 0.1)", r.lineWidth = .5;
                    for (let t = 0; t < e.length; t++)
                        for (let a = t + 1; a < e.length; a++) r.beginPath(), r.moveTo(e[t].cx, e[t].cy), r.lineTo(e[a].cx, e[a].cy), r.stroke()
                } else if ("grid" === e) {
                    r.strokeStyle = "rgba(88, 130, 255, 0.2)", r.lineWidth = .5;
                    for (let e = 0; e < l; e += 20) r.beginPath(), r.moveTo(e, 0), r.lineTo(e, s), r.stroke();
                    for (let e = 0; e < s; e += 20) r.beginPath(), r.moveTo(0, e), r.lineTo(l, e), r.stroke();
                    for (let e = 0; e < l; e += 20)
                        for (let t = 0; t < s; t += 20) .7 > Math.random() && (r.beginPath(), r.arc(e, t, 2.5 + Math.random(), 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.35+.25*Math.random()})`, r.fill());
                    for (let e = 0; e < 80; e++) r.beginPath(), r.arc(Math.random() * l, Math.random() * s, 1 + 1.5 * Math.random(), 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.2+.2*Math.random()})`, r.fill()
                } else if ("network" === e) {
                    let e = [];
                    for (let t = 0; t < 20; t++) e.push({
                        x: 30 + Math.random() * (l - 60),
                        y: 30 + Math.random() * (s - 60)
                    });
                    r.strokeStyle = "rgba(88, 130, 255, 0.15)", r.lineWidth = .5, e.forEach((t, a) => {
                        e.slice(a + 1).forEach(e => {
                            80 > Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2) && (r.beginPath(), r.moveTo(t.x, t.y), r.lineTo(e.x, e.y), r.stroke())
                        })
                    }), e.forEach(e => {
                        r.beginPath(), r.arc(e.x, e.y, 3 + 2 * Math.random(), 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.4+.2*Math.random()})`, r.fill()
                    })
                } else if ("streams" === e)
                    for (let e = 0; e < 6; e++) {
                        let t = s / 7 * (e + 1);
                        for (let a = 0; a < 40; a++) {
                            let s = l / 40 * a,
                                i = t + 20 * Math.sin(s / 30 + e);
                            r.beginPath(), r.arc(s, i, 1.5, 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.3+.2*Math.random()})`, r.fill()
                        }
                    } else if ("noise" === e)
                        for (let e = 0; e < l; e += 12)
                            for (let t = 0; t < s; t += 12) {
                                let a = Math.sin(.05 * e) * Math.cos(.05 * t);
                                a > .1 && (r.beginPath(), r.arc(e, t, 1 + 2 * a, 0, 2 * Math.PI), r.fillStyle = `rgba(88, 130, 255, ${.25+.2*a})`, r.fill())
                            } else if ("radial" === e) {
                                let e = l / 2,
                                    t = s / 2;
                                for (let a = 20; a < 120; a += 25) r.beginPath(), r.arc(e, t, a, 0, 2 * Math.PI), r.strokeStyle = "rgba(88, 130, 255, 0.1)", r.lineWidth = .5, r.stroke();
                                for (let a = 0; a < 50; a++) {
                                    let l = .4 * a,
                                        s = 2 * a,
                                        i = e + Math.cos(l) * s,
                                        n = t + Math.sin(l) * s;
                                    r.beginPath(), r.arc(i, n, 1.5, 0, 2 * Math.PI), r.fillStyle = "rgba(88, 130, 255, 0.3)", r.fill()
                                }
                            }
                r.font = "bold 10px monospace", r.fillStyle = "rgba(70, 100, 200, 0.7)", "scatter" === e ? (r.fillText("2.1M repos analyzed", .55 * l, .2 * s), r.fillText("45% faster PR reviews", .05 * l, .7 * s)) : "clusters" === e ? (r.fillText("67% use CLAUDE.md", .05 * l, .2 * s), r.fillText("48% use Cursor IDE", .35 * l, .5 * s), r.fillText("34% use AI agents", .62 * l, .8 * s)) : "grid" === e ? (r.fillText("Vector DB share:", .05 * l, .18 * s), r.fillText("59% mem0", .28 * l, .38 * s), r.fillText("25% Weaviate", .5 * l, .58 * s), r.fillText("18% Pinecone", .7 * l, .8 * s)) : "network" === e ? (r.fillText("1,547x Claude growth", .55 * l, .2 * s), r.fillText("OpenAI:Anthropic 4.2:1", .05 * l, .75 * s)) : "streams" === e ? (r.fillText("8x Anthropic YoY", 8, .25 * s), r.fillText("43M SDK installs", l - 120, .75 * s)) : "noise" === e && (r.fillText("LLMOps downloads:", .05 * l, .15 * s), r.fillText("110M LangSmith", .3 * l, .4 * s), r.fillText("86M LangChain", .5 * l, .62 * s), r.fillText("3.7x YoY growth", .68 * l, .84 * s))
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
        subtitle: r,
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
                                __html: l
                            }
                        }), (0, t.jsx)("h1", {
                            className: "hero-primary text-slate glitch-title relative",
                            "data-text": Array.isArray(e) ? e.join(" ") : e,
                            children: e
                        }), (r || i) && (0, t.jsx)("div", {
                            className: "mt-6",
                            children: r && (0, t.jsx)("p", {
                                className: "font-mono text-primary text-sm md:text-base max-w-2xl whitespace-pre-line",
                                children: r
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

    function r({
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

    function l({
        title: e,
        subtitle: r,
        customContent: l,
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
                    }), r && (0, t.jsx)("p", {
                        className: `p-lg ${i}`,
                        children: r
                    }), l]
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
    e.s(["DarkWaveBand", () => r, "default", () => l])
}, 24842, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(271645),
        r = e.i(975157);
    let l = [
        [18, 52, 84],
        [10, 40, 72],
        [25, 60, 90],
        [15, 48, 78],
        [30, 65, 88],
        [8, 45, 70],
        [22, 55, 82],
        [12, 38, 75]
    ];

    function s({
        side: e,
        squareColor: s = "bg-lime",
        lineColor: i = "border-border",
        visible: n
    }) {
        let o = (0, a.useRef)(null),
            [d, c] = (0, a.useState)(!1),
            m = n ? ? d;
        return (0, a.useEffect)(() => {
            if (void 0 !== n) return;
            let e = o.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => {
                e.isIntersecting && c(!0)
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
            children: l.map((e, a) => (0, t.jsx)("div", {
                className: (0, r.cn)("relative h-full border-l border-dashed transition-all duration-700 ease-out", i),
                style: {
                    transform: m ? "scaleY(1)" : "scaleY(0)",
                    transformOrigin: "top",
                    transitionDelay: `${80*a}ms`
                },
                children: e.map(e => (0, t.jsx)("div", {
                    className: (0, r.cn)("absolute w-2 h-2 -left-[4px]", s),
                    style: {
                        top: `${e}%`
                    }
                }, e))
            }, `line-${e.join("-")}`))
        })
    }
    e.s(["default", () => s])
}, 793479, e => {
    "use strict";
    var t = e.i(843476),
        a = e.i(271645),
        r = e.i(975157);
    let l = a.forwardRef(({
        className: e,
        type: a,
        label: l,
        labelClassName: s,
        icon: i,
        id: n,
        ...o
    }, d) => (0, t.jsxs)("div", {
        children: [l && (0, t.jsxs)("label", {
            htmlFor: n,
            className: (0, r.cn)("flex items-center gap-1.5 text-label font-mono mb-1 text-secondary uppercase", s),
            children: [i && (0, t.jsx)("span", {
                className: "text-tertiary",
                children: i
            }), l]
        }), (0, t.jsx)("input", {
            type: a,
            id: n,
            className: (0, r.cn)("w-full h-9 px-3 border border-border rounded-md", "text-sm font-mono bg-background text-primary", "focus:outline-none focus:ring-1 focus:ring-border", "placeholder:font-mono placeholder:text-sm placeholder:text-tertiary", "disabled:cursor-not-allowed disabled:opacity-50", "transition-colors", e),
            ref: d,
            ...o
        })]
    }));
    l.displayName = "Input", e.s(["Input", () => l])
}, 319502, e => {
    "use strict";
    e.i(247167);
    var t = e.i(843476),
        a = e.i(657688),
        r = e.i(271645),
        l = e.i(618566),
        s = e.i(604570),
        i = e.i(519455),
        n = e.i(793479),
        o = e.i(427234),
        d = e.i(975157),
        c = e.i(24842);
    let m = [{
            id: "first_name",
            name: "First Name",
            type: "input",
            lead_attribute: "first_name",
            options: []
        }, {
            id: "last_name",
            name: "Last Name",
            type: "input",
            lead_attribute: "last_name",
            options: []
        }, {
            id: "email",
            name: "Work Email",
            type: "email",
            options: []
        }, {
            id: "company",
            name: "Company Name",
            type: "input",
            lead_attribute: "company",
            options: []
        }, {
            id: "engineer_count",
            name: "How many engineers?",
            type: "select",
            options: ["1-10", "11-50", "51-100", "101-500", "500+"]
        }, {
            id: "additional_info",
            name: "What would be helpful for us to know before the call?",
            type: "textarea",
            options: []
        }],
        h = [{
            value: "",
            label: "Select team size"
        }, {
            value: "1-10",
            label: "1-10"
        }, {
            value: "11-50",
            label: "11-50"
        }, {
            value: "51-100",
            label: "51-100"
        }, {
            value: "101-500",
            label: "101-500"
        }, {
            value: "500+",
            label: "500+"
        }],
        u = async (e, t, a) => {
            let r = window.DefaultSDK;
            if (!r) throw Error("Default SDK is not loaded");
            let l = {
                    form_id: t.formId,
                    team_id: t.teamId,
                    responses: {
                        first_name: e.first_name,
                        last_name: e.last_name,
                        email: e.email,
                        company: e.company,
                        engineer_count: e.engineer_count,
                        additional_info: e.additional_info
                    },
                    questions: m
                },
                s = { ...a,
                    autoSchedulerDisplay: !1
                };
            return r.submit(l, s)
        };

    function x() {
        let e = (0, l.useSearchParams)(),
            [m, x] = (0, r.useState)(!1),
            [p, b] = (0, r.useState)(!1),
            [f, g] = (0, r.useState)(null),
            [y, v] = (0, r.useState)(!1),
            [j, w] = (0, r.useState)(null),
            [N, k] = (0, r.useState)(null),
            [_, S] = (0, r.useState)({
                first_name: "",
                last_name: "",
                email: "",
                company: "",
                engineer_count: "",
                additional_info: ""
            }),
            [M, F] = (0, r.useState)(!1),
            [I, D] = (0, r.useState)(null);
        (0, r.useEffect)(() => {
            let t = e.get("partner"),
                a = e.get("parent_origin");
            t && w(t), a && k(a);
            let r = {
                first_name: e.get("first_name") || "",
                last_name: e.get("last_name") || "",
                email: e.get("email") || "",
                company: e.get("company") || "",
                engineer_count: e.get("engineer_count") || "",
                additional_info: e.get("additional_info") || ""
            };
            Object.values(r).some(Boolean) && S(e => ({ ...e,
                ...r
            }))
        }, []);
        let E = (0, r.useCallback)(e => {
            window.self === window.top || N && window.parent.postMessage(e, N)
        }, [N]);
        (0, r.useEffect)(() => {
            if (window.self === window.top) return;
            let e = () => {
                    E({
                        type: "LEAD_FORM_HEIGHT",
                        height: Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)
                    })
                },
                t = new ResizeObserver(e);
            return t.observe(document.body), window.addEventListener("load", e), e(), () => {
                t.disconnect(), window.removeEventListener("load", e)
            }
        }, [E, p, M, I, m]), (0, r.useEffect)(() => {
            new Promise((e, t) => {
                if (window.DefaultSDK) return e();
                let a = document.createElement("script");
                a.src = "https://import-cdn.default.com/sdk.js", a.async = !0, a.onload = () => {
                    console.log("Default SDK loaded successfully"), e()
                }, a.onerror = () => {
                    console.error("Failed to load Default SDK"), t(Error("Failed to load form SDK. Please refresh the page."))
                }, document.head.appendChild(a)
            }).then(() => v(!0)).catch(e => g(e.message))
        }, []);
        let C = e => {
                let {
                    name: t,
                    value: a
                } = e.target;
                S(e => ({ ...e,
                    [t]: a
                }))
            },
            z = async e => {
                if (e.preventDefault(), !y) return void g("Form SDK is not loaded. Please refresh the page.");
                x(!0), g(null);
                let t = () => {
                        let e = _.engineer_count;
                        return _.email && !_.email.includes("@gmail.com") && !_.email.includes("@yahoo.com") && !_.email.includes("@hotmail.com") && ("11-50" === e || "51-100" === e || "101-500" === e || "500+" === e)
                    },
                    a = {
                        formId: parseInt("709231"),
                        teamId: parseInt("536")
                    },
                    r = { ..._,
                        additional_info: (_.additional_info ? _.additional_info + "\n" : "") + (j ? `Partner: ${j}` : "Partner: direct")
                    };
                try {
                    await u(r, a, {
                        onSuccess: e => {
                            console.log("Form submitted successfully!", e), E({
                                type: "LEAD_FORM_SUCCESS",
                                payload: {
                                    partner: j,
                                    qualified: t()
                                }
                            }), t() && e ? .body ? .stepDetails ? .url ? (D(e.body.stepDetails.url), F(!0), x(!1)) : (b(!0), x(!1), S({
                                first_name: "",
                                last_name: "",
                                email: "",
                                company: "",
                                engineer_count: "",
                                additional_info: ""
                            }))
                        },
                        onError: e => {
                            console.error("Form submission failed:", e.message), g(e.message || "Something went wrong. Please try again."), x(!1)
                        },
                        onSchedulerDisplayed: e => {
                            console.log("Scheduler displayed:", e), E({
                                type: "SCHEDULER_OPENED",
                                payload: {
                                    partner: j
                                }
                            })
                        },
                        onSchedulerClosed: e => {
                            console.log("Scheduler closed:", e), F(!1), D(null), b(!0), S({
                                first_name: "",
                                last_name: "",
                                email: "",
                                company: "",
                                engineer_count: "",
                                additional_info: ""
                            })
                        },
                        onMeetingBooked: e => {
                            console.log("Meeting booked successfully!", e.payload), s.default.capture("meeting_booked", {
                                form_type: "demo"
                            }), E({
                                type: "MEETING_BOOKED",
                                payload: {
                                    partner: j
                                }
                            }), F(!1), D(null), b(!0)
                        }
                    })
                } catch (e) {
                    console.error("Error during submission:", e), g(e.message || "Failed to submit form. Please try again."), x(!1)
                }
            };
        return (0, t.jsxs)("div", {
            className: "relative",
            children: [(0, t.jsx)(c.default, {
                side: "left",
                squareColor: "bg-seafoam"
            }), (0, t.jsx)(c.default, {
                side: "right",
                squareColor: "bg-seafoam"
            }), (0, t.jsx)("div", {
                className: "section-wrapper",
                children: (0, t.jsx)("div", {
                    className: "max-w-xl mx-auto",
                    children: M && I ? (0, t.jsxs)("div", {
                        children: [(0, t.jsx)("div", {
                            className: "mb-4 p-4 border border-greptile-green bg-greptile-green/5 rounded-md",
                            children: (0, t.jsx)("p", {
                                className: "text-sm font-mono text-greptile-green",
                                children: "Please select a time for a demo:"
                            })
                        }), (0, t.jsx)("iframe", {
                            id: "scheduler",
                            src: I,
                            className: "w-full min-h-[800px] border border-border rounded-md",
                            style: {
                                height: "800px"
                            },
                            title: "Schedule a meeting"
                        })]
                    }) : p ? (0, t.jsx)("div", {
                        className: "flex items-center justify-center min-h-[400px]",
                        children: (0, t.jsx)("div", {
                            className: "p-12 border border-dashed border-secondary rounded-none text-center",
                            children: (0, t.jsxs)("div", {
                                className: "space-y-4",
                                children: [(0, t.jsx)("div", {
                                    className: "flex justify-center mb-6",
                                    children: (0, t.jsx)(a.default, {
                                        src: "/greptile-logo-black.svg",
                                        alt: "Greptile",
                                        width: 64,
                                        height: 64
                                    })
                                }), (0, t.jsx)("h3", {
                                    className: "text-sm font-mono text-primary",
                                    children: "Success! Thank you for your submission."
                                }), (0, t.jsx)("div", {
                                    className: "border-t border-dashed border-secondary pt-4",
                                    children: (0, t.jsx)("p", {
                                        className: "text-xs font-mono text-secondary",
                                        children: "We'll be in touch soon."
                                    })
                                })]
                            })
                        })
                    }) : (0, t.jsxs)("form", {
                        onSubmit: z,
                        className: "space-y-6",
                        children: [f && (0, t.jsx)("div", {
                            className: "p-4 border border-red-500 bg-red-50 text-red-700 rounded-md",
                            children: f
                        }), (0, t.jsxs)("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                            children: [(0, t.jsx)(n.Input, {
                                id: "first_name",
                                name: "first_name",
                                label: "First Name",
                                icon: (0, t.jsx)(o.Icon, {
                                    name: "User",
                                    size: "xs"
                                }),
                                placeholder: "John",
                                value: _.first_name,
                                onChange: C,
                                required: !0,
                                disabled: m
                            }), (0, t.jsx)(n.Input, {
                                id: "last_name",
                                name: "last_name",
                                label: "Last Name",
                                icon: (0, t.jsx)(o.Icon, {
                                    name: "User",
                                    size: "xs"
                                }),
                                placeholder: "Doe",
                                value: _.last_name,
                                onChange: C,
                                required: !0,
                                disabled: m
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                            children: [(0, t.jsx)(n.Input, {
                                id: "email",
                                name: "email",
                                type: "email",
                                label: "Work Email",
                                icon: (0, t.jsx)(o.Icon, {
                                    name: "Envelope",
                                    size: "xs"
                                }),
                                placeholder: "john@company.com",
                                value: _.email,
                                onChange: C,
                                required: !0,
                                disabled: m
                            }), (0, t.jsx)(n.Input, {
                                id: "company",
                                name: "company",
                                label: "Company Name",
                                icon: (0, t.jsx)(o.Icon, {
                                    name: "Buildings",
                                    size: "xs"
                                }),
                                placeholder: "Acme Inc.",
                                value: _.company,
                                onChange: C,
                                required: !0,
                                disabled: m
                            })]
                        }), (0, t.jsxs)("div", {
                            children: [(0, t.jsxs)("label", {
                                htmlFor: "engineer_count",
                                className: "flex items-center gap-1.5",
                                children: [(0, t.jsx)("span", {
                                    className: "text-tertiary",
                                    children: (0, t.jsx)(o.Icon, {
                                        name: "Users",
                                        size: "xs"
                                    })
                                }), "How many engineers?"]
                            }), (0, t.jsx)("select", {
                                id: "engineer_count",
                                name: "engineer_count",
                                className: (0, d.cn)("w-full h-9 px-3 border border-border rounded-md", "text-sm bg-background text-primary font-mono", "focus:outline-none focus:ring-1 focus:ring-border", "disabled:cursor-not-allowed disabled:opacity-50", "transition-colors [&>option]:font-mono [&>option]:text-sm"),
                                value: _.engineer_count,
                                onChange: C,
                                required: !0,
                                disabled: m,
                                children: h.map(e => (0, t.jsx)("option", {
                                    value: e.value,
                                    children: e.label
                                }, e.value))
                            })]
                        }), (0, t.jsxs)("div", {
                            children: [(0, t.jsxs)("label", {
                                htmlFor: "additional_info",
                                className: "flex items-center gap-1.5",
                                children: [(0, t.jsx)("span", {
                                    className: "text-tertiary",
                                    children: (0, t.jsx)(o.Icon, {
                                        name: "Info",
                                        size: "xs"
                                    })
                                }), "What would be helpful for us to know before the call?"]
                            }), (0, t.jsx)("textarea", {
                                id: "additional_info",
                                name: "additional_info",
                                rows: 4,
                                className: (0, d.cn)("w-full px-3 py-2 border border-border rounded-md", "text-sm bg-background text-primary font-mono", "focus:outline-none focus:ring-1 focus:ring-border", "placeholder:font-mono placeholder:text-sm placeholder:text-tertiary", "disabled:cursor-not-allowed disabled:opacity-50", "transition-colors resize-none"),
                                placeholder: "Tell us about your team, your codebase, and what you're looking to achieve...",
                                value: _.additional_info,
                                onChange: C,
                                disabled: m
                            })]
                        }), (0, t.jsx)(i.Button, {
                            type: "submit",
                            variant: "primary",
                            size: "default",
                            disabled: m || !y,
                            className: "w-full !bg-slate !text-fog",
                            children: m ? "Submitting..." : "Submit"
                        })]
                    })
                })
            })]
        })
    }
    e.s(["default", () => x], 319502)
}, 139481, e => {
    e.v(t => Promise.all(["static/chunks/d16f9a1849a9b189.js"].map(t => e.l(t))).then(() => t(578208)))
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);