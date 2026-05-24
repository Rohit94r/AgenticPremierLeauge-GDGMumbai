(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 502527, t => {
    "use strict";
    var e = t.i(618566),
        o = t.i(604570),
        n = t.i(271645),
        i = t.i(235924);
    let r = "utm_last",
        c = "utm_first",
        u = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

    function l(t, e = r) {
        if ("u" < typeof document) return;
        let o = encodeURIComponent(JSON.stringify(t)),
            n = window.location.hostname,
            i = "greptile.com" === n || n.endsWith(".greptile.com") ? "; Domain=.greptile.com" : "",
            c = "https:" === window.location.protocol ? "; Secure" : "";
        document.cookie = `${e}=${o}; Path=/; Max-Age=2592000; SameSite=Lax${i}${c}`
    }

    function a() {
        let t = (0, e.usePathname)(),
            a = (0, e.useSearchParams)();
        return (0, n.useEffect)(() => {
            let e;
            if (!t) return;
            (e = function() {
                let t = new URLSearchParams(window.location.search),
                    e = {},
                    o = !1;
                for (let n of u) {
                    let i = t.get(n);
                    i && (e[n] = i, o = !0)
                }
                return o ? e : null
            }()) && (l(e, r), 0 === Object.keys(function() {
                if ("u" < typeof document) return {};
                for (let t of document.cookie.split(";")) {
                    let e, [o, ...n] = t.trim().split("=");
                    if (o) {
                        try {
                            e = decodeURIComponent(o)
                        } catch {
                            e = o
                        }
                        if (e === c) try {
                            let t = n.join("=");
                            return JSON.parse(decodeURIComponent(t))
                        } catch {
                            break
                        }
                    }
                }
                return {}
            }()).length && l(e, c));
            let n = window.location.href;
            (0, i.getPosthogClient)().ready().then(t => {
                t && o.default.capture("$pageview", {
                    $current_url: n
                })
            })
        }, [t, a]), null
    }
    t.s(["default", () => a], 502527)
}, 164058, t => {
    t.n(t.i(502527))
}]);