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
        className: d
    }) {
        return (0, t.jsxs)("section", {
            className: (0, s.cn)("relative", n ? "section-wrapper-compact" : r[a], d),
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
        borderColor: d = "text-silver",
        color: c = "slate",
        waveBg: x = "bg-background",
        bg: m,
        className: h
    }) {
        let u = n[s],
            p = i[c];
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
            }), o && (0, t.jsxs)("div", {
                className: (0, r.cn)("absolute inset-0 pointer-events-none", d),
                children: [(0, t.jsx)(a.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(a.DashedBorderLine, {
                    side: "right"
                })]
            })]
        });
        if ("diagonal" === e) {
            let e = p + "26";
            return (0, t.jsxs)("div", {
                className: (0, r.cn)("relative border-t border-b border-silver", m || "bg-fog", h),
                children: [(0, t.jsx)("div", {
                    style: {
                        height: u,
                        background: `repeating-linear-gradient(-55deg, transparent 0px, transparent 7px, ${e} 7px, ${e} 8px)`
                    }
                }), o && (0, t.jsxs)("div", {
                    className: (0, r.cn)("absolute inset-0 pointer-events-none", d),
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
                height: u
            }
        }) : ["section-grid", "section-diagonal", "section-gradient", "section-converge"].includes(e) ? (0, t.jsx)("div", {
            className: (0, r.cn)(`section-${e.replace("section-","divider-")}`, h),
            style: {
                height: u
            }
        }) : (0, t.jsx)("hr", {
            className: (0, r.cn)("border-border w-full", h)
        })
    }
    e.s(["default", () => o])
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
            [d, c] = (0, s.useState)(!1),
            x = n ? ? d;
        return (0, s.useEffect)(() => {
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
}, 283192, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(425246),
        r = e.i(153453),
        a = e.i(24842);

    function l({
        title: e,
        description: l,
        primaryButtonText: i = "Start now",
        primaryButtonHref: n = "https://app.greptile.com/signup",
        secondaryButtonText: o,
        secondaryButtonHref: d,
        bordered: c = !0
    }) {
        return (0, t.jsx)("section", {
            className: "relative w-full overflow-hidden bg-background",
            children: (0, t.jsxs)(r.default, {
                bordered: c,
                children: [(0, t.jsx)(a.default, {
                    side: "left",
                    squareColor: "bg-lime"
                }), (0, t.jsx)(a.default, {
                    side: "right",
                    squareColor: "bg-lime"
                }), (0, t.jsxs)("div", {
                    className: "text-center",
                    children: [(0, t.jsx)("h2", {
                        className: "text-slate",
                        children: e
                    }), l && (0, t.jsx)("p", {
                        className: "text-secondary mt-4 max-w-xl mx-auto",
                        children: l
                    }), (0, t.jsx)("div", {
                        className: "flex justify-center mt-8",
                        children: (0, t.jsxs)("div", {
                            className: "btn-hex-group",
                            children: [o && d && (0, t.jsx)(s.default, {
                                href: d,
                                className: "btn-hex-outline btn-hex-notch btn-hex-lg !border-lime !text-slate !bg-lime",
                                children: o
                            }), (0, t.jsx)(s.default, {
                                href: n,
                                className: "btn-hex btn-hex-lg !bg-slate !text-fog",
                                children: i
                            })]
                        })
                    })]
                })]
            })
        })
    }
    e.s(["default", () => l])
}, 693726, e => {
    "use strict";
    e.s(["CATEGORY_CONFIG", 0, {
        ORDER: ["featured", "engineering", "product", "programming", "tools", "announcement"],
        LABELS: {
            featured: "Featured",
            product: "Product",
            tools: "Dev Tools",
            programming: "Programming",
            engineering: "Engineering",
            announcement: "Announcement"
        },
        PATHS: {
            featured: "featured",
            product: "product",
            tools: "dev-tools",
            programming: "programming",
            engineering: "engineering",
            announcement: "announcement"
        },
        ICONS: {
            featured: "Star",
            product: "Rocket",
            tools: "Wrench",
            programming: "Monitor",
            engineering: "Gear",
            announcement: "Megaphone"
        },
        COLORS: {
            featured: "#FFCFFE",
            product: "#FF7F59",
            engineering: "#FFBCB3",
            programming: "#FFACFE",
            tools: "#F783A3",
            announcement: "#FF7F59"
        }
    }])
}, 903438, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(425246),
        a = e.i(693726);
    let l = ["#FF7F59", "#3D3B4F", "#FFACFE", "#FFBCB3", "#FFCFFE"],
        i = a.CATEGORY_CONFIG.LABELS,
        n = Array.from({
            length: 30
        }, (e, t) => {
            let s = Math.floor(t / 2);
            return {
                pairIndex: s,
                yOffset: (s - 7.5) * 7,
                phaseOffset: t % 2 == 1 ? Math.PI : 0,
                color: l[t % l.length],
                width: 1.5 + .5 * Math.sin(.5 * s)
            }
        });

    function o({
        posts: e
    }) {
        let l = (0, s.useRef)(null),
            o = (0, s.useRef)([]),
            d = (0, s.useRef)([]),
            c = (0, s.useRef)(0),
            x = e.map((t, s) => {
                let r = .05 + s / Math.max(e.length - 1, 1) * .9,
                    l = a.CATEGORY_CONFIG.COLORS[t.category] || "#DAFF01";
                return { ...t,
                    strandIndex: (13 * s + 5) % 30,
                    xRatio: r,
                    color: l,
                    label: i[t.category] || t.category
                }
            }),
            m = (0, s.useRef)(x),
            h = (0, s.useCallback)(e => {
                let t = 3e-4 * e;
                n.forEach((e, s) => {
                    let r = o.current[s];
                    if (!r) return;
                    let a = Math.sin(.8 * t + .2 * e.pairIndex),
                        l = function(e, t, s, r, a) {
                            let l = 70 + 8 * a,
                                i = [];
                            for (let e = 0; e <= 150; e++) {
                                let t = e / 150 * 1500,
                                    a = e / 150 * Math.PI * 3.6 + s + r.phaseOffset,
                                    n = 200 + r.yOffset + l * Math.sin(a);
                                i.push(0 === e ? `M${t},${n}` : `L${t},${n}`)
                            }
                            return i.join("")
                        }(0, 0, t, { ...e,
                            yOffset: e.yOffset + 2 * a
                        }, a);
                    r.setAttribute("d", l)
                }), m.current.forEach((e, s) => {
                    var r, a;
                    let l, i = d.current[s];
                    if (!i) return;
                    let o = n[e.strandIndex],
                        c = Math.sin(.8 * t + .2 * o.pairIndex),
                        x = (r = e.xRatio, a = { ...o,
                            yOffset: o.yOffset + 2 * c
                        }, l = r * Math.PI * 3.6 + t + a.phaseOffset, 200 + a.yOffset + (70 + 8 * c) * Math.sin(l));
                    i.style.top = `${(x/400*100).toFixed(2)}%`
                }), c.current = requestAnimationFrame(h)
            }, []);
        return (0, s.useEffect)(() => (c.current = requestAnimationFrame(h), () => cancelAnimationFrame(c.current)), [h]), (0, t.jsxs)("div", {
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
                className: "relative z-10 pt-20 md:pt-28 lg:pt-36 pb-4 px-6 md:px-12 lg:px-16 flex flex-col items-center text-center",
                children: (0, t.jsx)("h1", {
                    className: "hero-primary text-lime",
                    children: "THE GREPTILE BLOG."
                })
            }), (0, t.jsxs)("div", {
                className: "relative",
                style: {
                    height: "300px"
                },
                children: [(0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: (0, t.jsx)("svg", {
                        ref: l,
                        viewBox: "0 0 1500 400",
                        preserveAspectRatio: "none",
                        className: "absolute inset-0 w-full h-full",
                        children: n.map((e, s) => (0, t.jsx)("path", {
                            ref: e => {
                                o.current[s] = e
                            },
                            fill: "none",
                            stroke: e.color,
                            strokeWidth: e.width,
                            opacity: 1
                        }, `${e.color}-${e.width}-${e.yOffset}`))
                    })
                }), (0, t.jsx)("div", {
                    className: "absolute inset-0",
                    children: x.map((e, s) => (0, t.jsxs)(r.default, {
                        href: `/blog/${e.slug}`,
                        ref: e => {
                            d.current[s] = e
                        },
                        className: "absolute -translate-x-1/2 -translate-y-1/2 group z-20 hover:z-30",
                        style: {
                            left: `${(100*e.xRatio).toFixed(2)}%`,
                            top: "50%"
                        },
                        children: [(0, t.jsx)("div", {
                            className: "w-2.5 h-2.5 transition-transform duration-150 group-hover:scale-[2]",
                            style: {
                                backgroundColor: e.color
                            }
                        }), (0, t.jsxs)("div", {
                            className: "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate border border-fog/30 rounded text-xs text-white whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity",
                            children: [(0, t.jsx)("span", {
                                style: {
                                    color: e.color
                                },
                                className: "font-medium",
                                children: e.label
                            }), (0, t.jsx)("span", {
                                className: "mx-1.5 text-fog",
                                children: "·"
                            }), (0, t.jsx)("span", {
                                children: e.title
                            })]
                        })]
                    }, e.slug))
                })]
            })]
        })
    }
    e.s(["default", () => o])
}, 518757, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(425246),
        r = e.i(975157),
        a = e.i(754169),
        l = e.i(427234),
        i = e.i(153453),
        n = e.i(693726);

    function o({
        title: e,
        subtitle: o,
        color: d = "greptile-green",
        featuredPost: c,
        posts: x
    }) {
        return (0, t.jsxs)("section", {
            className: "relative w-full border-b border-border bg-paper-dot",
            children: [(0, t.jsxs)("div", {
                className: "absolute inset-0 pointer-events-none text-slate/15 hidden md:block",
                children: [(0, t.jsx)(i.DashedBorderLine, {
                    side: "left"
                }), (0, t.jsx)(i.DashedBorderLine, {
                    side: "right"
                })]
            }), (0, t.jsxs)("div", {
                className: "grid grid-cols-1 lg:grid-cols-[1fr_auto_2fr]",
                children: [(0, t.jsx)("div", {
                    className: "relative flex flex-col items-center justify-center lg:items-start lg:justify-between border-b lg:border-b-0 px-4 py-10 md:p-8 lg:p-12 min-h-[200px] lg:min-h-0",
                    children: (0, t.jsxs)("div", {
                        className: "relative z-10 text-center lg:text-left",
                        children: [(0, t.jsx)("h2", {
                            className: "text-7xl sm:text-8xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-slate",
                            children: e
                        }), o && (0, t.jsx)("p", {
                            className: "mt-3 text-sm sm:text-base text-secondary font-mono",
                            children: o
                        })]
                    })
                }), (0, t.jsx)("div", {
                    className: "hidden lg:block divider-ruler-vertical opacity-15"
                }), (0, t.jsxs)("div", {
                    children: [c && (0, t.jsx)(s.default, {
                        href: `/blog/${c.slug}`,
                        className: "group relative block p-8 lg:p-10 transition-colors duration-200",
                        children: (0, t.jsxs)("div", {
                            className: "relative z-10",
                            children: [(0, t.jsxs)("div", {
                                className: "flex items-start justify-between mb-4",
                                children: [(0, t.jsxs)("div", {
                                    children: [(0, t.jsx)("span", {
                                        className: "font-mono text-6xl lg:text-7xl font-bold text-slate/20 group-hover:text-slate/40 transition-colors duration-300 block",
                                        children: "00"
                                    }), (0, t.jsxs)("div", {
                                        className: "flex items-center gap-2 mt-2",
                                        children: [(0, t.jsx)(l.Icon, {
                                            name: n.CATEGORY_CONFIG.ICONS[c.metadata.category] || "Star",
                                            className: "w-4 h-4 text-tertiary"
                                        }), (0, t.jsx)("span", {
                                            className: "font-mono text-[10px] uppercase text-slate/50 tracking-wider",
                                            children: n.CATEGORY_CONFIG.LABELS[c.metadata.category] || "Featured"
                                        })]
                                    })]
                                }), (0, t.jsx)(a.ArrowRight, {
                                    className: "w-5 h-5 rotate-[-45deg] text-border group-hover:text-slate transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-2",
                                    weight: "regular"
                                })]
                            }), (0, t.jsx)("h3", {
                                className: "text-2xl sm:text-3xl lg:text-4xl font-bold text-primary group-hover:text-slate transition-colors duration-200 max-w-3xl",
                                children: c.metadata.listTitle || c.metadata.title
                            }), (0, t.jsx)("p", {
                                className: "text-base text-secondary mt-3 max-w-2xl line-clamp-2",
                                children: c.metadata.summary
                            }), (0, t.jsxs)("div", {
                                className: "flex items-center gap-3 mt-6 font-mono text-xs text-tertiary",
                                children: [(0, t.jsx)("time", {
                                    children: new Date(c.metadata.publishedAt).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric"
                                    })
                                }), (0, t.jsx)("span", {
                                    children: "·"
                                }), (0, t.jsx)("span", {
                                    children: c.metadata.author
                                })]
                            })]
                        })
                    }), (0, t.jsx)("div", {
                        className: "divider-ruler w-full text-slate/15"
                    }), (0, t.jsx)("div", {
                        className: "grid grid-cols-1 md:grid-cols-3",
                        children: x.map((e, i) => (0, t.jsxs)("div", {
                            className: "relative",
                            children: [i > 0 && (0, t.jsx)("div", {
                                className: "hidden md:block absolute left-0 top-0 bottom-0 w-[10px] -translate-x-1/2 z-10",
                                style: {
                                    background: "repeating-linear-gradient(-55deg, rgba(85,83,104,0.3) 0px, rgba(85,83,104,0.3) 1px, transparent 1px, transparent 4px)"
                                }
                            }), (0, t.jsxs)(s.default, {
                                href: `/blog/${e.slug}`,
                                className: (0, r.cn)("group relative flex flex-col gap-6 overflow-hidden p-8 lg:p-10", "hover:bg-slate/5 transition-all duration-200", i < x.length - 1 && "border-b md:border-b-0"),
                                children: [(0, t.jsxs)("div", {
                                    className: "relative z-10 flex items-start justify-between",
                                    children: [(0, t.jsx)("span", {
                                        className: "font-mono text-6xl lg:text-7xl font-bold text-slate/15 group-hover:text-border transition-colors duration-300",
                                        children: String(i + 1).padStart(2, "0")
                                    }), (0, t.jsx)(a.ArrowRight, {
                                        className: "w-5 h-5 rotate-[-45deg] text-border group-hover:text-slate transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                                        weight: "regular"
                                    })]
                                }), (0, t.jsxs)("div", {
                                    className: "relative z-10",
                                    children: [(0, t.jsxs)("div", {
                                        className: "flex items-center gap-2 mb-3",
                                        children: [(0, t.jsx)(l.Icon, {
                                            name: n.CATEGORY_CONFIG.ICONS[e.metadata.category] || "FileText",
                                            className: "w-4 h-4 text-tertiary"
                                        }), (0, t.jsx)("span", {
                                            className: "font-mono text-[10px] uppercase text-slate/50 tracking-wider",
                                            children: n.CATEGORY_CONFIG.LABELS[e.metadata.category] || e.metadata.category
                                        })]
                                    }), (0, t.jsx)("h3", {
                                        className: "text-xl lg:text-2xl text-primary group-hover:text-slate transition-colors",
                                        children: e.metadata.listTitle || e.metadata.title
                                    }), (0, t.jsx)("p", {
                                        className: "text-sm text-secondary line-clamp-2 mt-2",
                                        children: e.metadata.summary
                                    }), (0, t.jsxs)("div", {
                                        className: "flex items-center gap-2 mt-4 font-mono text-xs text-tertiary",
                                        children: [(0, t.jsx)("time", {
                                            children: new Date(e.metadata.publishedAt).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric"
                                            })
                                        }), (0, t.jsx)("span", {
                                            children: "·"
                                        }), (0, t.jsx)("span", {
                                            children: e.metadata.author
                                        })]
                                    })]
                                })]
                            })]
                        }, e.slug))
                    })]
                })]
            })]
        })
    }
    e.s(["default", () => o])
}, 667591, e => {
    "use strict";
    var t = e.i(843476),
        s = e.i(271645),
        r = e.i(425246),
        a = e.i(693726),
        l = e.i(975157);

    function i({
        posts: e
    }) {
        let [i, n] = (0, s.useState)(null), o = Object.entries(a.CATEGORY_CONFIG.LABELS).map(([t, s]) => {
            let r = e.filter(e => e.metadata.category === t).length;
            return {
                key: t,
                label: s,
                count: r
            }
        }).filter(e => e.count > 0), d = i ? e.filter(e => e.metadata.category === i) : e;
        return (0, t.jsx)("section", {
            className: "w-full",
            children: (0, t.jsxs)("div", {
                className: "grid grid-cols-1 lg:grid-cols-[280px_10px_1fr_10px]",
                children: [(0, t.jsxs)("div", {
                    className: "border-b lg:border-b-0 p-8 lg:p-10 lg:sticky lg:top-14 lg:self-start",
                    children: [(0, t.jsx)("h2", {
                        className: "text-5xl lg:text-6xl font-bold text-primary tracking-tight",
                        children: "All Posts"
                    }), (0, t.jsxs)("p", {
                        className: "label-xs text-tertiary mt-1 font-mono",
                        children: ["[", e.length, "]"]
                    }), (0, t.jsxs)("nav", {
                        className: "flex flex-row flex-wrap lg:flex-col gap-0.5 mt-6",
                        children: [(0, t.jsxs)("button", {
                            onClick: () => n(null),
                            className: (0, l.cn)("text-left font-mono text-sm px-2 py-1.5 rounded transition-colors", null === i ? "text-slate font-bold" : "text-secondary hover:text-primary"),
                            children: ["+ All [", e.length, "]"]
                        }), o.map(({
                            key: e,
                            label: s,
                            count: r
                        }) => (0, t.jsxs)("button", {
                            onClick: () => n(i === e ? null : e),
                            className: (0, l.cn)("text-left font-mono text-sm px-2 py-1.5 rounded transition-colors", i === e ? "text-slate font-bold" : "text-secondary hover:text-primary"),
                            children: ["+ ", s, " [", r, "]"]
                        }, e))]
                    }), (0, t.jsxs)("p", {
                        className: "font-mono text-[10px] text-tertiary uppercase tracking-wider mt-6",
                        children: ["Posts: ", e.length, " · Authors: ", new Set(e.map(e => e.metadata.author)).size]
                    })]
                }), (0, t.jsx)("div", {
                    className: "hidden lg:block divider-hatch-vertical text-slate/15 h-full"
                }), (0, t.jsx)("div", {
                    className: "min-h-[600px] px-6 lg:px-8 min-w-0 overflow-hidden",
                    children: d.map((e, s) => {
                        let a, l;
                        return (0, t.jsxs)("div", {
                            children: [(0, t.jsxs)(r.default, {
                                href: `/blog/${e.slug}`,
                                className: "group relative flex flex-col md:flex-row md:items-start gap-1 md:gap-0 py-5 transition-all duration-200",
                                children: [(0, t.jsxs)("div", {
                                    className: "relative flex items-center gap-3 md:w-[280px] shrink-0",
                                    children: [(0, t.jsx)("span", {
                                        className: "font-mono text-xs text-tertiary",
                                        children: (a = new Date(e.metadata.publishedAt), (l = Math.floor((new Date().getTime() - a.getTime()) / 864e5)) < 1 ? "Today" : 1 === l ? "1 day ago" : l < 14 ? `${l} days ago` : a.toLocaleDateString("en-US", {
                                            month: "short",
                                            day: "numeric",
                                            year: "numeric"
                                        }))
                                    }), (0, t.jsx)("span", {
                                        className: "font-mono text-xs text-tertiary",
                                        children: "·"
                                    }), (0, t.jsx)("span", {
                                        className: "font-mono text-xs text-secondary",
                                        children: e.metadata.author
                                    })]
                                }), (0, t.jsxs)("div", {
                                    className: "relative flex-1 min-w-0",
                                    children: [(0, t.jsx)("h3", {
                                        className: "text-base text-primary group-hover:text-slate transition-colors duration-200 truncate",
                                        children: e.metadata.listTitle || e.metadata.title
                                    }), (0, t.jsx)("p", {
                                        className: "text-sm text-tertiary truncate mt-0.5",
                                        children: e.metadata.summary
                                    })]
                                })]
                            }), s < d.length - 1 && (0, t.jsx)("hr", {
                                className: "border-slate/10"
                            })]
                        }, e.slug)
                    })
                }), (0, t.jsx)("div", {
                    className: "hidden lg:block divider-hatch-vertical text-slate/15 h-full"
                })]
            })
        })
    }
    e.s(["default", () => i])
}, 932412, e => {
    e.v(t => Promise.all(["static/chunks/004da8d027a3c808.js"].map(t => e.l(t))).then(() => t(4456)))
}]);