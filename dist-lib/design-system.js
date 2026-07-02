import { jsx as e, jsxs as t } from "react/jsx-runtime";
import * as n from "react";
import r, { createContext as i, useContext as a, useEffect as o, useMemo as s, useRef as c, useState as l } from "react";
//#region \0rolldown/runtime.js
var u = Object.defineProperty, d = (e, t) => {
	let n = {};
	for (var r in e) u(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || u(n, Symbol.toStringTag, { value: "Module" }), n;
}, f = (e) => new Intl.DateTimeFormat("en-IN", {
	day: "2-digit",
	month: "long",
	year: "numeric"
}).format(new Date(e));
//#endregion
//#region src/components/common/Header.jsx
function p() {
	return /* @__PURE__ */ e("header", {
		className: "bg-[#0B1F3A] text-white",
		children: /* @__PURE__ */ t("div", {
			className: "mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-6 text-center sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ e("p", {
					className: "text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF37]",
					children: "Digital Newspaper"
				}),
				/* @__PURE__ */ e("h1", {
					className: "font-serif text-4xl font-black uppercase leading-tight text-[#D4AF37] sm:text-6xl",
					children: "Bharata Swathanthram"
				}),
				/* @__PURE__ */ e("p", {
					className: "text-sm text-slate-200",
					children: f(/* @__PURE__ */ new Date())
				})
			]
		})
	});
}
//#endregion
//#region node_modules/react-router/dist/development/chunk-4ZMWKKQ3.mjs
var m = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, h = /^[\\/]{2}/;
function g(e, t) {
	return t + e.replace(/\\/g, "/");
}
function _(e) {
	return typeof e == "object" && !!e && "pathname" in e && "search" in e && "hash" in e && "state" in e && "key" in e;
}
function v(e = {}) {
	let { initialEntries: t = ["/"], initialIndex: n, v5Compat: r = !1 } = e, i;
	i = t.map((e, t) => u(e, typeof e == "string" ? null : e.state, t === 0 ? "default" : void 0, typeof e == "string" ? void 0 : e.mask));
	let a = c(n ?? i.length - 1), o = "POP", s = null;
	function c(e) {
		return Math.min(Math.max(e, 0), i.length - 1);
	}
	function l() {
		return i[a];
	}
	function u(e, t = null, n, r) {
		let a = S(i ? l().pathname : "/", e, t, n, r);
		return b(a.pathname.charAt(0) === "/", `relative pathnames are not supported in memory history: ${JSON.stringify(e)}`), a;
	}
	function d(e) {
		return typeof e == "string" ? e : C(e);
	}
	return {
		get index() {
			return a;
		},
		get action() {
			return o;
		},
		get location() {
			return l();
		},
		createHref: d,
		createURL(e) {
			return new URL(d(e), "http://localhost");
		},
		encodeLocation(e) {
			let t = typeof e == "string" ? w(e) : e;
			return {
				pathname: t.pathname || "",
				search: t.search || "",
				hash: t.hash || ""
			};
		},
		push(e, t) {
			o = "PUSH";
			let n = _(e) ? e : u(e, t);
			a += 1, i.splice(a, i.length, n), r && s && s({
				action: o,
				location: n,
				delta: 1
			});
		},
		replace(e, t) {
			o = "REPLACE";
			let n = _(e) ? e : u(e, t);
			i[a] = n, r && s && s({
				action: o,
				location: n,
				delta: 0
			});
		},
		go(e) {
			o = "POP";
			let t = c(a + e), n = i[t];
			a = t, s && s({
				action: o,
				location: n,
				delta: e
			});
		},
		listen(e) {
			return s = e, () => {
				s = null;
			};
		}
	};
}
function y(e, t) {
	if (e === !1 || e == null) throw Error(t);
}
function b(e, t) {
	if (!e) {
		typeof console < "u" && console.warn(t);
		try {
			throw Error(t);
		} catch {}
	}
}
function x() {
	return Math.random().toString(36).substring(2, 10);
}
function S(e, t, n = null, r, i) {
	return {
		pathname: typeof e == "string" ? e : e.pathname,
		search: "",
		hash: "",
		...typeof t == "string" ? w(t) : t,
		state: n,
		key: t && t.key || r || x(),
		mask: i
	};
}
function C({ pathname: e = "/", search: t = "", hash: n = "" }) {
	return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n), e;
}
function w(e) {
	let t = {};
	if (e) {
		let n = e.indexOf("#");
		n >= 0 && (t.hash = e.substring(n), e = e.substring(0, n));
		let r = e.indexOf("?");
		r >= 0 && (t.search = e.substring(r), e = e.substring(0, r)), e && (t.pathname = e);
	}
	return t;
}
function T(e, t, n = "/") {
	return E(e, t, n, !1);
}
function E(e, t, n, r, i) {
	let a = M((typeof t == "string" ? w(t) : t).pathname || "/", n);
	if (a == null) return null;
	let o = i ?? te(e), s = null, c = pe(a);
	for (let e = 0; s == null && e < o.length; ++e) s = j(o[e], c, r);
	return s;
}
function ee(e, t) {
	let { route: n, pathname: r, params: i } = e;
	return {
		id: n.id,
		pathname: r,
		params: i,
		data: t[n.id],
		loaderData: t[n.id],
		handle: n.handle
	};
}
function te(e) {
	let t = ne(e);
	return O(t), t;
}
function ne(e, t = [], n = [], r = "", i = !1) {
	let a = (e, a, o = i, s) => {
		let c = {
			relativePath: s === void 0 ? e.path || "" : s,
			caseSensitive: e.caseSensitive === !0,
			childrenIndex: a,
			route: e
		};
		if (c.relativePath.startsWith("/")) {
			if (!c.relativePath.startsWith(r) && o) return;
			y(c.relativePath.startsWith(r), `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), c.relativePath = c.relativePath.slice(r.length);
		}
		let l = N([r, c.relativePath]), u = n.concat(c);
		e.children && e.children.length > 0 && (y(e.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${l}".`), ne(e.children, t, u, l, o)), !(e.path == null && !e.index) && t.push({
			path: l,
			score: ce(l, e.index),
			routesMeta: u.map((e, t) => {
				let [n, r] = fe(e.relativePath, e.caseSensitive, t === u.length - 1);
				return {
					...e,
					matcher: n,
					compiledParams: r
				};
			})
		});
	};
	return e.forEach((e, t) => {
		if (e.path === "" || !e.path?.includes("?")) a(e, t);
		else for (let n of D(e.path)) a(e, t, !0, n);
	}), t;
}
function D(e) {
	let t = e.split("/");
	if (t.length === 0) return [];
	let [n, ...r] = t, i = n.endsWith("?"), a = n.replace(/\?$/, "");
	if (r.length === 0) return i ? [a, ""] : [a];
	let o = D(r.join("/")), s = [];
	return s.push(...o.map((e) => e === "" ? a : [a, e].join("/"))), i && s.push(...o), s.map((t) => e.startsWith("/") && t === "" ? "/" : t);
}
function O(e) {
	e.sort((e, t) => e.score === t.score ? le(e.routesMeta.map((e) => e.childrenIndex), t.routesMeta.map((e) => e.childrenIndex)) : t.score - e.score);
}
var k = /^:[\w-]+$/, re = 3, ie = 2, ae = 1, oe = 10, se = -2, A = (e) => e === "*";
function ce(e, t) {
	let n = e.split("/"), r = n.length;
	return n.some(A) && (r += se), t && (r += ie), n.filter((e) => !A(e)).reduce((e, t) => e + (k.test(t) ? re : t === "" ? ae : oe), r);
}
function le(e, t) {
	return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n]) ? e[e.length - 1] - t[t.length - 1] : 0;
}
function j(e, t, n = !1) {
	let { routesMeta: r } = e, i = {}, a = "/", o = [];
	for (let e = 0; e < r.length; ++e) {
		let s = r[e], c = e === r.length - 1, l = a === "/" ? t : t.slice(a.length) || "/", u = {
			path: s.relativePath,
			caseSensitive: s.caseSensitive,
			end: c
		}, d = s.matcher && s.compiledParams ? de(u, l, s.matcher, s.compiledParams) : ue(u, l), f = s.route;
		if (!d && c && n && !r[r.length - 1].route.index && (d = ue({
			path: s.relativePath,
			caseSensitive: s.caseSensitive,
			end: !1
		}, l)), !d) return null;
		Object.assign(i, d.params), o.push({
			params: i,
			pathname: N([a, d.pathname]),
			pathnameBase: Se(N([a, d.pathnameBase])),
			route: f
		}), d.pathnameBase !== "/" && (a = N([a, d.pathnameBase]));
	}
	return o;
}
function ue(e, t) {
	typeof e == "string" && (e = {
		path: e,
		caseSensitive: !1,
		end: !0
	});
	let [n, r] = fe(e.path, e.caseSensitive, e.end);
	return de(e, t, n, r);
}
function de(e, t, n, r) {
	let i = t.match(n);
	if (!i) return null;
	let a = i[0], o = a.replace(/(.)\/+$/, "$1"), s = i.slice(1);
	return {
		params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
			if (t === "*") {
				let e = s[r] || "";
				o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, "$1");
			}
			let i = s[r];
			return n && !i ? e[t] = void 0 : e[t] = (i || "").replace(/%2F/g, "/"), e;
		}, {}),
		pathname: a,
		pathnameBase: o,
		pattern: e
	};
}
function fe(e, t = !1, n = !0) {
	b(e === "*" || !e.endsWith("*") || e.endsWith("/*"), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`);
	let r = [], i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
		if (r.push({
			paramName: t,
			isOptional: n != null
		}), n) {
			let t = a.charAt(i + e.length);
			return t && t !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
		}
		return "/([^\\/]+)";
	}).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
	return e.endsWith("*") ? (r.push({ paramName: "*" }), i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), r];
}
function pe(e) {
	try {
		return e.split("/").map((e) => decodeURIComponent(e).replace(/\//g, "%2F")).join("/");
	} catch (t) {
		return b(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`), e;
	}
}
function M(e, t) {
	if (t === "/") return e;
	if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
	let n = t.endsWith("/") ? t.length - 1 : t.length, r = e.charAt(n);
	return r && r !== "/" ? null : e.slice(n) || "/";
}
function me(e, t = "/") {
	let { pathname: n, search: r = "", hash: i = "" } = typeof e == "string" ? w(e) : e, a;
	return n ? (n = be(n), a = n.startsWith("/") ? he(n.substring(1), "/") : he(n, t)) : a = t, {
		pathname: a,
		search: Ce(r),
		hash: we(i)
	};
}
function he(e, t) {
	let n = xe(t).split("/");
	return e.split("/").forEach((e) => {
		e === ".." ? n.length > 1 && n.pop() : e !== "." && n.push(e);
	}), n.length > 1 ? n.join("/") : "/";
}
function ge(e, t, n, r) {
	return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function _e(e) {
	return e.filter((e, t) => t === 0 || e.route.path && e.route.path.length > 0);
}
function ve(e) {
	let t = _e(e);
	return t.map((e, n) => n === t.length - 1 ? e.pathname : e.pathnameBase);
}
function ye(e, t, n, r = !1) {
	let i;
	typeof e == "string" ? i = w(e) : (i = { ...e }, y(!i.pathname || !i.pathname.includes("?"), ge("?", "pathname", "search", i)), y(!i.pathname || !i.pathname.includes("#"), ge("#", "pathname", "hash", i)), y(!i.search || !i.search.includes("#"), ge("#", "search", "hash", i)));
	let a = e === "" || i.pathname === "", o = a ? "/" : i.pathname, s;
	if (o == null) s = n;
	else {
		let e = t.length - 1;
		if (!r && o.startsWith("..")) {
			let t = o.split("/");
			for (; t[0] === "..";) t.shift(), --e;
			i.pathname = t.join("/");
		}
		s = e >= 0 ? t[e] : "/";
	}
	let c = me(i, s), l = o && o !== "/" && o.endsWith("/"), u = (a || o === ".") && n.endsWith("/");
	return !c.pathname.endsWith("/") && (l || u) && (c.pathname += "/"), c;
}
var be = (e) => e.replace(/[\\/]{2,}/g, "/"), N = (e) => be(e.join("/")), xe = (e) => e.replace(/\/+$/, ""), Se = (e) => xe(e).replace(/^\/*/, "/"), Ce = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, we = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e, Te = class {
	constructor(e, t, n, r = !1) {
		this.status = e, this.statusText = t || "", this.internal = r, n instanceof Error ? (this.data = n.toString(), this.error = n) : this.data = n;
	}
};
function Ee(e) {
	return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e;
}
function De(e) {
	return N(e.map((e) => e.route.path).filter(Boolean)) || "/";
}
var Oe = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function ke(e, t) {
	let n = e;
	if (typeof n != "string" || !m.test(n)) return {
		absoluteURL: void 0,
		isExternal: !1,
		to: n
	};
	let r = n, i = !1;
	if (Oe) try {
		let e = new URL(window.location.href), r = h.test(n) ? new URL(g(n, e.protocol)) : new URL(n), a = M(r.pathname, t);
		r.origin === e.origin && a != null ? n = a + r.search + r.hash : i = !0;
	} catch {
		b(!1, `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`);
	}
	return {
		absoluteURL: r,
		isExternal: i,
		to: n
	};
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Ae = [
	"POST",
	"PUT",
	"PATCH",
	"DELETE"
];
new Set(Ae);
var je = ["GET", ...Ae];
new Set(je);
var Me = [
	"about:",
	"blob:",
	"chrome:",
	"chrome-untrusted:",
	"content:",
	"data:",
	"devtools:",
	"file:",
	"filesystem:",
	"javascript:"
];
function Ne(e) {
	try {
		return Me.includes(new URL(e).protocol);
	} catch {
		return !1;
	}
}
var Pe = n.createContext(null);
Pe.displayName = "DataRouter";
var Fe = n.createContext(null);
Fe.displayName = "DataRouterState";
var Ie = n.createContext(!1);
function Le() {
	return n.useContext(Ie);
}
var Re = n.createContext({ isTransitioning: !1 });
Re.displayName = "ViewTransition";
var ze = n.createContext(/* @__PURE__ */ new Map());
ze.displayName = "Fetchers";
var Be = n.createContext(null);
Be.displayName = "Await";
var P = n.createContext(null);
P.displayName = "Navigation";
var Ve = n.createContext(null);
Ve.displayName = "Location";
var F = n.createContext({
	outlet: null,
	matches: [],
	isDataRoute: !1
});
F.displayName = "Route";
var He = n.createContext(null);
He.displayName = "RouteError";
var Ue = "REACT_ROUTER_ERROR", We = "REDIRECT", Ge = "ROUTE_ERROR_RESPONSE";
function Ke(e) {
	if (e.startsWith(`${Ue}:${We}:{`)) try {
		let t = JSON.parse(e.slice(28));
		if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.location == "string" && typeof t.reloadDocument == "boolean" && typeof t.replace == "boolean") return t;
	} catch {}
}
function qe(e) {
	if (e.startsWith(`${Ue}:${Ge}:{`)) try {
		let t = JSON.parse(e.slice(40));
		if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string") return new Te(t.status, t.statusText, t.data);
	} catch {}
}
function Je(e, { relative: t } = {}) {
	y(Ye(), "useHref() may be used only in the context of a <Router> component.");
	let { basename: r, navigator: i } = n.useContext(P), { hash: a, pathname: o, search: s } = et(e, { relative: t }), c = o;
	return r !== "/" && (c = o === "/" ? r : N([r, o])), i.createHref({
		pathname: c,
		search: s,
		hash: a
	});
}
function Ye() {
	return n.useContext(Ve) != null;
}
function I() {
	return y(Ye(), "useLocation() may be used only in the context of a <Router> component."), n.useContext(Ve).location;
}
var Xe = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Ze(e) {
	n.useContext(P).static || n.useLayoutEffect(e);
}
function Qe() {
	let { isDataRoute: e } = n.useContext(F);
	return e ? vt() : $e();
}
function $e() {
	y(Ye(), "useNavigate() may be used only in the context of a <Router> component.");
	let e = n.useContext(Pe), { basename: t, navigator: r } = n.useContext(P), { matches: i } = n.useContext(F), { pathname: a } = I(), o = JSON.stringify(ve(i)), s = n.useRef(!1);
	return Ze(() => {
		s.current = !0;
	}), n.useCallback((n, i = {}) => {
		if (b(s.current, Xe), !s.current) return;
		if (typeof n == "number") {
			r.go(n);
			return;
		}
		let c = ye(n, JSON.parse(o), a, i.relative === "path");
		e == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : N([t, c.pathname])), (i.replace ? r.replace : r.push)(c, i.state, i);
	}, [
		t,
		r,
		o,
		a,
		e
	]);
}
n.createContext(null);
function et(e, { relative: t } = {}) {
	let { matches: r } = n.useContext(F), { pathname: i } = I(), a = JSON.stringify(ve(r));
	return n.useMemo(() => ye(e, JSON.parse(a), i, t === "path"), [
		e,
		a,
		i,
		t
	]);
}
function tt(e, t, r) {
	y(Ye(), "useRoutes() may be used only in the context of a <Router> component.");
	let { navigator: i } = n.useContext(P), { matches: a } = n.useContext(F), o = a[a.length - 1], s = o ? o.params : {}, c = o ? o.pathname : "/", l = o ? o.pathnameBase : "/", u = o && o.route;
	{
		let e = u && u.path || "";
		bt(c, !u || e.endsWith("*") || e.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${c}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e === "/" ? "*" : `${e}/*`}">.`);
	}
	let d = I(), f;
	if (t) {
		let e = typeof t == "string" ? w(t) : t;
		y(l === "/" || e.pathname?.startsWith(l), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${l}" but pathname "${e.pathname}" was given in the \`location\` prop.`), f = e;
	} else f = d;
	let p = f.pathname || "/", m = p;
	if (l !== "/") {
		let e = l.replace(/^\//, "").split("/");
		m = "/" + p.replace(/^\//, "").split("/").slice(e.length).join("/");
	}
	let h = r && r.state.matches.length ? r.state.matches.map((e) => Object.assign(e, { route: r.manifest[e.route.id] || e.route })) : T(e, { pathname: m });
	b(u || h != null, `No routes matched location "${f.pathname}${f.search}${f.hash}" `), b(h == null || h[h.length - 1].route.element !== void 0 || h[h.length - 1].route.Component !== void 0 || h[h.length - 1].route.lazy !== void 0, `Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
	let g = ct(h && h.map((e) => Object.assign({}, e, {
		params: Object.assign({}, s, e.params),
		pathname: N([l, i.encodeLocation ? i.encodeLocation(e.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : e.pathname]),
		pathnameBase: e.pathnameBase === "/" ? l : N([l, i.encodeLocation ? i.encodeLocation(e.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : e.pathnameBase])
	})), a, r);
	return t && g ? /* @__PURE__ */ n.createElement(Ve.Provider, { value: {
		location: {
			pathname: "/",
			search: "",
			hash: "",
			state: null,
			key: "default",
			mask: void 0,
			...f
		},
		navigationType: "POP"
	} }, g) : g;
}
function nt() {
	let e = _t(), t = Ee(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e), r = e instanceof Error ? e.stack : null, i = "rgba(200,200,200, 0.5)", a = {
		padding: "0.5rem",
		backgroundColor: i
	}, o = {
		padding: "2px 4px",
		backgroundColor: i
	}, s = null;
	return console.error("Error handled by React Router default ErrorBoundary:", e), s = /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ n.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ n.createElement("code", { style: o }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ n.createElement("code", { style: o }, "errorElement"), " prop on your route.")), /* @__PURE__ */ n.createElement(n.Fragment, null, /* @__PURE__ */ n.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ n.createElement("h3", { style: { fontStyle: "italic" } }, t), r ? /* @__PURE__ */ n.createElement("pre", { style: a }, r) : null, s);
}
var rt = /* @__PURE__ */ n.createElement(nt, null), it = class extends n.Component {
	constructor(e) {
		super(e), this.state = {
			location: e.location,
			revalidation: e.revalidation,
			error: e.error
		};
	}
	static getDerivedStateFromError(e) {
		return { error: e };
	}
	static getDerivedStateFromProps(e, t) {
		return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
			error: e.error,
			location: e.location,
			revalidation: e.revalidation
		} : {
			error: e.error === void 0 ? t.error : e.error,
			location: t.location,
			revalidation: e.revalidation || t.revalidation
		};
	}
	componentDidCatch(e, t) {
		this.props.onError ? this.props.onError(e, t) : console.error("React Router caught the following error during render", e);
	}
	render() {
		let e = this.state.error;
		if (this.context && typeof e == "object" && e && "digest" in e && typeof e.digest == "string") {
			let t = qe(e.digest);
			t && (e = t);
		}
		let t = e === void 0 ? this.props.children : /* @__PURE__ */ n.createElement(F.Provider, { value: this.props.routeContext }, /* @__PURE__ */ n.createElement(He.Provider, {
			value: e,
			children: this.props.component
		}));
		return this.context ? /* @__PURE__ */ n.createElement(ot, { error: e }, t) : t;
	}
};
it.contextType = Ie;
var at = /* @__PURE__ */ new WeakMap();
function ot({ children: e, error: t }) {
	let { basename: r } = n.useContext(P);
	if (typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
		let e = Ke(t.digest);
		if (e) {
			let i = at.get(t);
			if (i) throw i;
			let a = ke(e.location, r), o = a.absoluteURL || a.to;
			if (Ne(o)) throw Error("Invalid redirect location");
			if (Oe && !at.get(t)) if (a.isExternal || e.reloadDocument) window.location.href = o;
			else {
				let n = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(a.to, { replace: e.replace }));
				throw at.set(t, n), n;
			}
			return /* @__PURE__ */ n.createElement("meta", {
				httpEquiv: "refresh",
				content: `0;url=${o}`
			});
		}
	}
	return e;
}
function st({ routeContext: e, match: t, children: r }) {
	let i = n.useContext(Pe);
	return i && i.static && i.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = t.route.id), /* @__PURE__ */ n.createElement(F.Provider, { value: e }, r);
}
function ct(e, t = [], r) {
	let i = r?.state;
	if (e == null) {
		if (!i) return null;
		if (i.errors) e = i.matches;
		else if (t.length === 0 && !i.initialized && i.matches.length > 0) e = i.matches;
		else return null;
	}
	let a = e, o = i?.errors;
	if (o != null) {
		let e = a.findIndex((e) => e.route.id && o?.[e.route.id] !== void 0);
		y(e >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(o).join(",")}`), a = a.slice(0, Math.min(a.length, e + 1));
	}
	let s = !1, c = -1;
	if (r && i) {
		s = i.renderFallback;
		for (let e = 0; e < a.length; e++) {
			let t = a[e];
			if ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (c = e), t.route.id) {
				let { loaderData: e, errors: n } = i, o = t.route.loader && !e.hasOwnProperty(t.route.id) && (!n || n[t.route.id] === void 0);
				if (t.route.lazy || o) {
					r.isStatic && (s = !0), a = c >= 0 ? a.slice(0, c + 1) : [a[0]];
					break;
				}
			}
		}
	}
	let l = r?.onError, u = i && l ? (e, t) => {
		l(e, {
			location: i.location,
			params: i.matches?.[0]?.params ?? {},
			pattern: De(i.matches),
			errorInfo: t
		});
	} : void 0;
	return a.reduceRight((e, r, l) => {
		let d, f = !1, p = null, m = null;
		i && (d = o && r.route.id ? o[r.route.id] : void 0, p = r.route.errorElement || rt, s && (c < 0 && l === 0 ? (bt("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), f = !0, m = null) : c === l && (f = !0, m = r.route.hydrateFallbackElement || null)));
		let h = t.concat(a.slice(0, l + 1)), g = () => {
			let t;
			return t = d ? p : f ? m : r.route.Component ? /* @__PURE__ */ n.createElement(r.route.Component, null) : r.route.element ? r.route.element : e, /* @__PURE__ */ n.createElement(st, {
				match: r,
				routeContext: {
					outlet: e,
					matches: h,
					isDataRoute: i != null
				},
				children: t
			});
		};
		return i && (r.route.ErrorBoundary || r.route.errorElement || l === 0) ? /* @__PURE__ */ n.createElement(it, {
			location: i.location,
			revalidation: i.revalidation,
			component: p,
			error: d,
			children: g(),
			routeContext: {
				outlet: null,
				matches: h,
				isDataRoute: !0
			},
			onError: u
		}) : g();
	}, null);
}
function lt(e) {
	return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function ut(e) {
	let t = n.useContext(Pe);
	return y(t, lt(e)), t;
}
function dt(e) {
	let t = n.useContext(Fe);
	return y(t, lt(e)), t;
}
function ft(e) {
	let t = n.useContext(F);
	return y(t, lt(e)), t;
}
function pt(e) {
	let t = ft(e), n = t.matches[t.matches.length - 1];
	return y(n.route.id, `${e} can only be used on routes that contain a unique "id"`), n.route.id;
}
function mt() {
	return pt("useRouteId");
}
function ht() {
	let e = dt("useNavigation");
	return n.useMemo(() => {
		let { matches: t, historyAction: n, ...r } = e.navigation;
		return r;
	}, [e.navigation]);
}
function gt() {
	let { matches: e, loaderData: t } = dt("useMatches");
	return n.useMemo(() => e.map((e) => ee(e, t)), [e, t]);
}
function _t() {
	let e = n.useContext(He), t = dt("useRouteError"), r = pt("useRouteError");
	return e === void 0 ? t.errors?.[r] : e;
}
function vt() {
	let { router: e } = ut("useNavigate"), t = pt("useNavigate"), r = n.useRef(!1);
	return Ze(() => {
		r.current = !0;
	}), n.useCallback(async (n, i = {}) => {
		b(r.current, Xe), r.current && (typeof n == "number" ? await e.navigate(n) : await e.navigate(n, {
			fromRouteId: t,
			...i
		}));
	}, [e, t]);
}
var yt = {};
function bt(e, t, n) {
	!t && !yt[e] && (yt[e] = !0, b(!1, n));
}
n.memo(xt);
function xt({ routes: e, manifest: t, future: n, state: r, isStatic: i, onError: a }) {
	return tt(e, void 0, {
		manifest: t,
		state: r,
		isStatic: i,
		onError: a,
		future: n
	});
}
function St({ basename: e, children: t, initialEntries: r, initialIndex: i, useTransitions: a }) {
	let o = n.useRef();
	o.current ??= v({
		initialEntries: r,
		initialIndex: i,
		v5Compat: !0
	});
	let s = o.current, [c, l] = n.useState({
		action: s.action,
		location: s.location
	}), u = n.useCallback((e) => {
		a === !1 ? l(e) : n.startTransition(() => l(e));
	}, [a]);
	return n.useLayoutEffect(() => s.listen(u), [s, u]), /* @__PURE__ */ n.createElement(Ct, {
		basename: e,
		children: t,
		location: c.location,
		navigationType: c.action,
		navigator: s,
		useTransitions: a
	});
}
function Ct({ basename: e = "/", children: t = null, location: r, navigationType: i = "POP", navigator: a, static: o = !1, useTransitions: s }) {
	y(!Ye(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
	let c = e.replace(/^\/*/, "/"), l = n.useMemo(() => ({
		basename: c,
		navigator: a,
		static: o,
		useTransitions: s,
		future: {}
	}), [
		c,
		a,
		o,
		s
	]);
	typeof r == "string" && (r = w(r));
	let { pathname: u = "/", search: d = "", hash: f = "", state: p = null, key: m = "default", mask: h } = r, g = n.useMemo(() => {
		let e = M(u, c);
		return e == null ? null : {
			location: {
				pathname: e,
				search: d,
				hash: f,
				state: p,
				key: m,
				mask: h
			},
			navigationType: i
		};
	}, [
		c,
		u,
		d,
		f,
		p,
		m,
		i,
		h
	]);
	return b(g != null, `<Router basename="${c}"> is not able to match the URL "${u}${d}${f}" because it does not start with the basename, so the <Router> won't render anything.`), g == null ? null : /* @__PURE__ */ n.createElement(P.Provider, { value: l }, /* @__PURE__ */ n.createElement(Ve.Provider, {
		children: t,
		value: g
	}));
}
n.Component;
var wt = "get", Tt = "application/x-www-form-urlencoded";
function Et(e) {
	return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function Dt(e) {
	return Et(e) && e.tagName.toLowerCase() === "button";
}
function Ot(e) {
	return Et(e) && e.tagName.toLowerCase() === "form";
}
function kt(e) {
	return Et(e) && e.tagName.toLowerCase() === "input";
}
function At(e) {
	return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function jt(e, t) {
	return e.button === 0 && (!t || t === "_self") && !At(e);
}
var Mt = null;
function Nt() {
	if (Mt === null) try {
		new FormData(document.createElement("form"), 0), Mt = !1;
	} catch {
		Mt = !0;
	}
	return Mt;
}
var Pt = /* @__PURE__ */ new Set([
	"application/x-www-form-urlencoded",
	"multipart/form-data",
	"text/plain"
]);
function Ft(e) {
	return e != null && !Pt.has(e) ? (b(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Tt}"`), null) : e;
}
function It(e, t) {
	let n, r, i, a, o;
	if (Ot(e)) {
		let o = e.getAttribute("action");
		r = o ? M(o, t) : null, n = e.getAttribute("method") || wt, i = Ft(e.getAttribute("enctype")) || Tt, a = new FormData(e);
	} else if (Dt(e) || kt(e) && (e.type === "submit" || e.type === "image")) {
		let o = e.form;
		if (o == null) throw Error("Cannot submit a <button> or <input type=\"submit\"> without a <form>");
		let s = e.getAttribute("formaction") || o.getAttribute("action");
		if (r = s ? M(s, t) : null, n = e.getAttribute("formmethod") || o.getAttribute("method") || wt, i = Ft(e.getAttribute("formenctype")) || Ft(o.getAttribute("enctype")) || Tt, a = new FormData(o, e), !Nt()) {
			let { name: t, type: n, value: r } = e;
			if (n === "image") {
				let e = t ? `${t}.` : "";
				a.append(`${e}x`, "0"), a.append(`${e}y`, "0");
			} else t && a.append(t, r);
		}
	} else if (Et(e)) throw Error("Cannot submit element that is not <form>, <button>, or <input type=\"submit|image\">");
	else n = wt, r = null, i = Tt, o = e;
	return a && i === "text/plain" && (o = a, a = void 0), {
		action: r,
		method: n.toLowerCase(),
		encType: i,
		formData: a,
		body: o
	};
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Lt = {
	"&": "\\u0026",
	">": "\\u003e",
	"<": "\\u003c",
	"\u2028": "\\u2028",
	"\u2029": "\\u2029"
}, Rt = /[&><\u2028\u2029]/g;
function zt(e) {
	return e.replace(Rt, (e) => Lt[e]);
}
function Bt(e, t) {
	if (e === !1 || e == null) throw Error(t);
}
function Vt(e, t, n, r) {
	let i = typeof e == "string" ? new URL(e, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e;
	return n ? i.pathname.endsWith("/") ? i.pathname = `${i.pathname}_.${r}` : i.pathname = `${i.pathname}.${r}` : i.pathname === "/" ? i.pathname = `_root.${r}` : t && M(i.pathname, t) === "/" ? i.pathname = `${xe(t)}/_root.${r}` : i.pathname = `${xe(i.pathname)}.${r}`, i;
}
async function Ht(e, t) {
	if (e.id in t) return t[e.id];
	try {
		let n = await import(
			/* @vite-ignore */
			/* webpackIgnore: true */
			e.module
);
		return t[e.id] = n, n;
	} catch (t) {
		return console.error(`Error loading route module \`${e.module}\`, reloading page...`), console.error(t), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {});
	}
}
function Ut(e) {
	return e != null && typeof e.page == "string";
}
function Wt(e) {
	return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string";
}
async function Gt(e, t, n) {
	return Xt((await Promise.all(e.map(async (e) => {
		let r = t.routes[e.route.id];
		if (r) {
			let e = await Ht(r, n);
			return e.links ? e.links() : [];
		}
		return [];
	}))).flat(1).filter(Wt).filter((e) => e.rel === "stylesheet" || e.rel === "preload").map((e) => e.rel === "stylesheet" ? {
		...e,
		rel: "prefetch",
		as: "style"
	} : {
		...e,
		rel: "prefetch"
	}));
}
function Kt(e, t, n, r, i, a) {
	let o = (e, t) => n[t] ? e.route.id !== n[t].route.id : !0, s = (e, t) => n[t].pathname !== e.pathname || n[t].route.path?.endsWith("*") && n[t].params["*"] !== e.params["*"];
	return a === "assets" ? t.filter((e, t) => o(e, t) || s(e, t)) : a === "data" ? t.filter((t, a) => {
		let c = r.routes[t.route.id];
		if (!c || !c.hasLoader) return !1;
		if (o(t, a) || s(t, a)) return !0;
		if (t.route.shouldRevalidate) {
			let r = t.route.shouldRevalidate({
				currentUrl: new URL(i.pathname + i.search + i.hash, window.origin),
				currentParams: n[0]?.params || {},
				nextUrl: new URL(e, window.origin),
				nextParams: t.params,
				defaultShouldRevalidate: !0
			});
			if (typeof r == "boolean") return r;
		}
		return !0;
	}) : [];
}
function qt(e, t, { includeHydrateFallback: n } = {}) {
	return Jt(e.map((e) => {
		let r = t.routes[e.route.id];
		if (!r) return [];
		let i = [r.module];
		return r.clientActionModule && (i = i.concat(r.clientActionModule)), r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)), n && r.hydrateFallbackModule && (i = i.concat(r.hydrateFallbackModule)), r.imports && (i = i.concat(r.imports)), i;
	}).flat(1));
}
function Jt(e) {
	return [...new Set(e)];
}
function Yt(e) {
	let t = {}, n = Object.keys(e).sort();
	for (let r of n) t[r] = e[r];
	return t;
}
function Xt(e, t) {
	let n = /* @__PURE__ */ new Set(), r = new Set(t);
	return e.reduce((e, i) => {
		if (t && !Ut(i) && i.as === "script" && i.href && r.has(i.href)) return e;
		let a = JSON.stringify(Yt(i));
		return n.has(a) || (n.add(a), e.push({
			key: a,
			link: i
		})), e;
	}, []);
}
function Zt() {
	let e = n.useContext(Pe);
	return Bt(e, "You must render this element inside a <DataRouterContext.Provider> element"), e;
}
function Qt() {
	let e = n.useContext(Fe);
	return Bt(e, "You must render this element inside a <DataRouterStateContext.Provider> element"), e;
}
var $t = n.createContext(void 0);
$t.displayName = "FrameworkContext";
function en() {
	let e = n.useContext($t);
	return Bt(e, "You must render this element inside a <HydratedRouter> element"), e;
}
function tn(e, t) {
	let r = n.useContext($t), [i, a] = n.useState(!1), [o, s] = n.useState(!1), { onFocus: c, onBlur: l, onMouseEnter: u, onMouseLeave: d, onTouchStart: f } = t, p = n.useRef(null);
	n.useEffect(() => {
		if (e === "render" && s(!0), e === "viewport") {
			let e = new IntersectionObserver((e) => {
				e.forEach((e) => {
					s(e.isIntersecting);
				});
			}, { threshold: .5 });
			return p.current && e.observe(p.current), () => {
				e.disconnect();
			};
		}
	}, [e]), n.useEffect(() => {
		if (i) {
			let e = setTimeout(() => {
				s(!0);
			}, 100);
			return () => {
				clearTimeout(e);
			};
		}
	}, [i]);
	let m = () => {
		a(!0);
	}, h = () => {
		a(!1), s(!1);
	};
	return r ? e === "intent" ? [
		o,
		p,
		{
			onFocus: nn(c, m),
			onBlur: nn(l, h),
			onMouseEnter: nn(u, m),
			onMouseLeave: nn(d, h),
			onTouchStart: nn(f, m)
		}
	] : [
		o,
		p,
		{}
	] : [
		!1,
		p,
		{}
	];
}
function nn(e, t) {
	return (n) => {
		e && e(n), n.defaultPrevented || t(n);
	};
}
function rn({ page: e, ...t }) {
	let r = Le(), { nonce: i } = en(), { router: a } = Zt(), o = n.useMemo(() => T(a.routes, e, a.basename), [
		a.routes,
		e,
		a.basename
	]);
	return o ? (t.nonce == null && i && (t = {
		...t,
		nonce: i
	}), r ? /* @__PURE__ */ n.createElement(on, {
		page: e,
		matches: o,
		...t
	}) : /* @__PURE__ */ n.createElement(sn, {
		page: e,
		matches: o,
		...t
	})) : null;
}
function an(e) {
	let { manifest: t, routeModules: r } = en(), [i, a] = n.useState([]);
	return n.useEffect(() => {
		let n = !1;
		return Gt(e, t, r).then((e) => {
			n || a(e);
		}), () => {
			n = !0;
		};
	}, [
		e,
		t,
		r
	]), i;
}
function on({ page: e, matches: t, ...r }) {
	let i = I(), { future: a } = en(), { basename: o } = Zt(), s = n.useMemo(() => {
		if (e === i.pathname + i.search + i.hash) return [];
		let n = Vt(e, o, a.v8_trailingSlashAwareDataRequests, "rsc"), r = !1, s = [];
		for (let e of t) typeof e.route.shouldRevalidate == "function" ? r = !0 : s.push(e.route.id);
		return r && s.length > 0 && n.searchParams.set("_routes", s.join(",")), [n.pathname + n.search];
	}, [
		o,
		a.v8_trailingSlashAwareDataRequests,
		e,
		i,
		t
	]);
	return /* @__PURE__ */ n.createElement(n.Fragment, null, s.map((e) => /* @__PURE__ */ n.createElement("link", {
		key: e,
		rel: "prefetch",
		as: "fetch",
		href: e,
		...r
	})));
}
function sn({ page: e, matches: t, ...r }) {
	let i = I(), { future: a, manifest: o, routeModules: s } = en(), { basename: c } = Zt(), { loaderData: l, matches: u } = Qt(), d = n.useMemo(() => Kt(e, t, u, o, i, "data"), [
		e,
		t,
		u,
		o,
		i
	]), f = n.useMemo(() => Kt(e, t, u, o, i, "assets"), [
		e,
		t,
		u,
		o,
		i
	]), p = n.useMemo(() => {
		if (e === i.pathname + i.search + i.hash) return [];
		let n = /* @__PURE__ */ new Set(), r = !1;
		if (t.forEach((e) => {
			let t = o.routes[e.route.id];
			!t || !t.hasLoader || (!d.some((t) => t.route.id === e.route.id) && e.route.id in l && s[e.route.id]?.shouldRevalidate || t.hasClientLoader ? r = !0 : n.add(e.route.id));
		}), n.size === 0) return [];
		let u = Vt(e, c, a.v8_trailingSlashAwareDataRequests, "data");
		return r && n.size > 0 && u.searchParams.set("_routes", t.filter((e) => n.has(e.route.id)).map((e) => e.route.id).join(",")), [u.pathname + u.search];
	}, [
		c,
		a.v8_trailingSlashAwareDataRequests,
		l,
		i,
		o,
		d,
		t,
		e,
		s
	]), m = n.useMemo(() => qt(f, o), [f, o]), h = an(f);
	return /* @__PURE__ */ n.createElement(n.Fragment, null, p.map((e) => /* @__PURE__ */ n.createElement("link", {
		key: e,
		rel: "prefetch",
		as: "fetch",
		href: e,
		...r
	})), m.map((e) => /* @__PURE__ */ n.createElement("link", {
		key: e,
		rel: "modulepreload",
		href: e,
		...r
	})), h.map(({ key: e, link: t }) => /* @__PURE__ */ n.createElement("link", {
		key: e,
		nonce: r.nonce,
		...t,
		crossOrigin: t.crossOrigin ?? r.crossOrigin
	})));
}
function cn(...e) {
	return (t) => {
		e.forEach((e) => {
			typeof e == "function" ? e(t) : e != null && (e.current = t);
		});
	};
}
n.Component;
var ln = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
try {
	ln && (window.__reactRouterVersion = "7.18.0");
} catch {}
function un({ basename: e, children: t, history: r, useTransitions: i }) {
	let [a, o] = n.useState({
		action: r.action,
		location: r.location
	}), s = n.useCallback((e) => {
		i === !1 ? o(e) : n.startTransition(() => o(e));
	}, [i]);
	return n.useLayoutEffect(() => r.listen(s), [r, s]), /* @__PURE__ */ n.createElement(Ct, {
		basename: e,
		children: t,
		location: a.location,
		navigationType: a.action,
		navigator: r,
		useTransitions: i
	});
}
un.displayName = "unstable_HistoryRouter";
var L = n.forwardRef(function({ onClick: e, discover: t = "render", prefetch: r = "none", relative: i, reloadDocument: a, replace: o, mask: s, state: c, target: l, to: u, preventScrollReset: d, viewTransition: f, defaultShouldRevalidate: p, ...h }, g) {
	let { basename: _, navigator: v, useTransitions: y } = n.useContext(P), b = typeof u == "string" && m.test(u), x = ke(u, _);
	u = x.to;
	let S = Je(u, { relative: i }), C = I(), w = null;
	if (s) {
		let e = ye(s, [], C.mask ? C.mask.pathname : "/", !0);
		_ !== "/" && (e.pathname = e.pathname === "/" ? _ : N([_, e.pathname])), w = v.createHref(e);
	}
	let [T, E, ee] = tn(r, h), te = _n(u, {
		replace: o,
		mask: s,
		state: c,
		target: l,
		preventScrollReset: d,
		relative: i,
		viewTransition: f,
		defaultShouldRevalidate: p,
		useTransitions: y
	});
	function ne(t) {
		e && e(t), t.defaultPrevented || te(t);
	}
	let D = !(x.isExternal || a), O = /* @__PURE__ */ n.createElement("a", {
		...h,
		...ee,
		href: (D ? w : void 0) || x.absoluteURL || S,
		onClick: D ? ne : e,
		ref: cn(g, E),
		target: l,
		"data-discover": !b && t === "render" ? "true" : void 0
	});
	return T && !b ? /* @__PURE__ */ n.createElement(n.Fragment, null, O, /* @__PURE__ */ n.createElement(rn, { page: S })) : O;
});
L.displayName = "Link";
var dn = n.forwardRef(function({ "aria-current": e = "page", caseSensitive: t = !1, className: r = "", end: i = !1, style: a, to: o, viewTransition: s, children: c, ...l }, u) {
	let d = et(o, { relative: l.relative }), f = I(), p = n.useContext(Fe), { navigator: m, basename: h } = n.useContext(P), g = p != null && Dn(d) && s === !0, _ = m.encodeLocation ? m.encodeLocation(d).pathname : d.pathname, v = f.pathname, y = p && p.navigation && p.navigation.location ? p.navigation.location.pathname : null;
	t || (v = v.toLowerCase(), y = y ? y.toLowerCase() : null, _ = _.toLowerCase()), y && h && (y = M(y, h) || y);
	let b = _ !== "/" && _.endsWith("/") ? _.length - 1 : _.length, x = v === _ || !i && v.startsWith(_) && v.charAt(b) === "/", S = y != null && (y === _ || !i && y.startsWith(_) && y.charAt(_.length) === "/"), C = {
		isActive: x,
		isPending: S,
		isTransitioning: g
	}, w = x ? e : void 0, T;
	T = typeof r == "function" ? r(C) : [
		r,
		x ? "active" : null,
		S ? "pending" : null,
		g ? "transitioning" : null
	].filter(Boolean).join(" ");
	let E = typeof a == "function" ? a(C) : a;
	return /* @__PURE__ */ n.createElement(L, {
		...l,
		"aria-current": w,
		className: T,
		ref: u,
		style: E,
		to: o,
		viewTransition: s
	}, typeof c == "function" ? c(C) : c);
});
dn.displayName = "NavLink";
var fn = n.forwardRef(({ discover: e = "render", fetcherKey: t, navigate: r, reloadDocument: i, replace: a, state: o, method: s = wt, action: c, onSubmit: l, relative: u, preventScrollReset: d, viewTransition: f, defaultShouldRevalidate: p, ...h }, g) => {
	let { useTransitions: _ } = n.useContext(P), v = bn(), y = xn(c, { relative: u }), b = s.toLowerCase() === "get" ? "get" : "post", x = typeof c == "string" && m.test(c);
	return /* @__PURE__ */ n.createElement("form", {
		ref: g,
		method: b,
		action: y,
		onSubmit: i ? l : (e) => {
			if (l && l(e), e.defaultPrevented) return;
			e.preventDefault();
			let i = e.nativeEvent.submitter, c = i?.getAttribute("formmethod") || s, m = () => v(i || e.currentTarget, {
				fetcherKey: t,
				method: c,
				navigate: r,
				replace: a,
				state: o,
				relative: u,
				preventScrollReset: d,
				viewTransition: f,
				defaultShouldRevalidate: p
			});
			_ && r !== !1 ? n.startTransition(() => m()) : m();
		},
		...h,
		"data-discover": !x && e === "render" ? "true" : void 0
	});
});
fn.displayName = "Form";
function pn({ getKey: e, storageKey: t, ...r }) {
	let i = n.useContext($t), { basename: a } = n.useContext(P), o = I(), s = gt();
	Tn({
		getKey: e,
		storageKey: t
	});
	let c = n.useMemo(() => {
		if (!i || !e) return null;
		let t = wn(o, s, a, e);
		return t === o.key ? null : t;
	}, []);
	if (!i || i.isSpaMode) return null;
	let l = ((e, t) => {
		if (!window.history.state || !window.history.state.key) {
			let e = Math.random().toString(32).slice(2);
			window.history.replaceState({ key: e }, "");
		}
		try {
			let n = JSON.parse(sessionStorage.getItem(e) || "{}")[t || window.history.state.key];
			typeof n == "number" && window.scrollTo(0, n);
		} catch (t) {
			console.error(t), sessionStorage.removeItem(e);
		}
	}).toString();
	return r.nonce == null && i?.nonce && (r.nonce = i.nonce), /* @__PURE__ */ n.createElement("script", {
		...r,
		suppressHydrationWarning: !0,
		dangerouslySetInnerHTML: { __html: `(${l})(${zt(JSON.stringify(t || Sn))}, ${zt(JSON.stringify(c))})` }
	});
}
pn.displayName = "ScrollRestoration";
function mn(e) {
	return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function hn(e) {
	let t = n.useContext(Pe);
	return y(t, mn(e)), t;
}
function gn(e) {
	let t = n.useContext(Fe);
	return y(t, mn(e)), t;
}
function _n(e, { target: t, replace: r, mask: i, state: a, preventScrollReset: o, relative: s, viewTransition: c, defaultShouldRevalidate: l, useTransitions: u } = {}) {
	let d = Qe(), f = I(), p = et(e, { relative: s });
	return n.useCallback((m) => {
		if (jt(m, t)) {
			m.preventDefault();
			let t = r === void 0 ? C(f) === C(p) : r, h = () => d(e, {
				replace: t,
				mask: i,
				state: a,
				preventScrollReset: o,
				relative: s,
				viewTransition: c,
				defaultShouldRevalidate: l
			});
			u ? n.startTransition(() => h()) : h();
		}
	}, [
		f,
		d,
		p,
		r,
		i,
		a,
		t,
		e,
		o,
		s,
		c,
		l,
		u
	]);
}
var vn = 0, yn = () => `__${String(++vn)}__`;
function bn() {
	let { router: e } = hn("useSubmit"), { basename: t } = n.useContext(P), r = mt(), i = e.fetch, a = e.navigate;
	return n.useCallback(async (e, n = {}) => {
		let { action: o, method: s, encType: c, formData: l, body: u } = It(e, t);
		n.navigate === !1 ? await i(n.fetcherKey || yn(), r, n.action || o, {
			defaultShouldRevalidate: n.defaultShouldRevalidate,
			preventScrollReset: n.preventScrollReset,
			formData: l,
			body: u,
			formMethod: n.method || s,
			formEncType: n.encType || c,
			flushSync: n.flushSync
		}) : await a(n.action || o, {
			defaultShouldRevalidate: n.defaultShouldRevalidate,
			preventScrollReset: n.preventScrollReset,
			formData: l,
			body: u,
			formMethod: n.method || s,
			formEncType: n.encType || c,
			replace: n.replace,
			state: n.state,
			fromRouteId: r,
			flushSync: n.flushSync,
			viewTransition: n.viewTransition
		});
	}, [
		i,
		a,
		t,
		r
	]);
}
function xn(e, { relative: t } = {}) {
	let { basename: r } = n.useContext(P), i = n.useContext(F);
	y(i, "useFormAction must be used inside a RouteContext");
	let [a] = i.matches.slice(-1), o = { ...et(e || ".", { relative: t }) }, s = I();
	if (e == null) {
		o.search = s.search;
		let e = new URLSearchParams(o.search), t = e.getAll("index");
		if (t.some((e) => e === "")) {
			e.delete("index"), t.filter((e) => e).forEach((t) => e.append("index", t));
			let n = e.toString();
			o.search = n ? `?${n}` : "";
		}
	}
	return (!e || e === ".") && a.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"), r !== "/" && (o.pathname = o.pathname === "/" ? r : N([r, o.pathname])), C(o);
}
var Sn = "react-router-scroll-positions", Cn = {};
function wn(e, t, n, r) {
	let i = null;
	return r && (i = r(n === "/" ? e : {
		...e,
		pathname: M(e.pathname, n) || e.pathname
	}, t)), i ??= e.key, i;
}
function Tn({ getKey: e, storageKey: t } = {}) {
	let { router: r } = hn("useScrollRestoration"), { restoreScrollPosition: i, preventScrollReset: a } = gn("useScrollRestoration"), { basename: o } = n.useContext(P), s = I(), c = gt(), l = ht();
	n.useEffect(() => (window.history.scrollRestoration = "manual", () => {
		window.history.scrollRestoration = "auto";
	}), []), En(n.useCallback(() => {
		if (l.state === "idle") {
			let t = wn(s, c, o, e);
			Cn[t] = window.scrollY;
		}
		try {
			sessionStorage.setItem(t || Sn, JSON.stringify(Cn));
		} catch (e) {
			b(!1, `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`);
		}
		window.history.scrollRestoration = "auto";
	}, [
		l.state,
		e,
		o,
		s,
		c,
		t
	])), typeof document < "u" && (n.useLayoutEffect(() => {
		try {
			let e = sessionStorage.getItem(t || Sn);
			e && (Cn = JSON.parse(e));
		} catch {}
	}, [t]), n.useLayoutEffect(() => {
		let t = r?.enableScrollRestoration(Cn, () => window.scrollY, e ? (t, n) => wn(t, n, o, e) : void 0);
		return () => t && t();
	}, [
		r,
		o,
		e
	]), n.useLayoutEffect(() => {
		if (i !== !1) {
			if (typeof i == "number") {
				window.scrollTo(0, i);
				return;
			}
			try {
				if (s.hash) {
					let e = document.getElementById(decodeURIComponent(s.hash.slice(1)));
					if (e) {
						e.scrollIntoView();
						return;
					}
				}
			} catch {
				b(!1, `"${s.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`);
			}
			a !== !0 && window.scrollTo(0, 0);
		}
	}, [
		s,
		i,
		a
	]));
}
function En(e, t) {
	let { capture: r } = t || {};
	n.useEffect(() => {
		let t = r == null ? void 0 : { capture: r };
		return window.addEventListener("pagehide", e, t), () => {
			window.removeEventListener("pagehide", e, t);
		};
	}, [e, r]);
}
function Dn(e, { relative: t } = {}) {
	let r = n.useContext(Re);
	y(r != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
	let { basename: i } = hn("useViewTransitionState"), a = et(e, { relative: t });
	if (!r.isTransitioning) return !1;
	let o = M(r.currentLocation.pathname, i) || r.currentLocation.pathname, s = M(r.nextLocation.pathname, i) || r.nextLocation.pathname;
	return ue(a.pathname, s) != null || ue(a.pathname, o) != null;
}
//#endregion
//#region node_modules/react-icons/lib/iconContext.mjs
var On = {
	color: void 0,
	size: void 0,
	className: void 0,
	style: void 0,
	attr: void 0
}, kn = r.createContext && /*#__PURE__*/ r.createContext(On), An = [
	"attr",
	"size",
	"title"
];
function jn(e, t) {
	if (e == null) return {};
	var n, r, i = Mn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Mn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Nn() {
	return Nn = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Nn.apply(null, arguments);
}
function Pn(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Fn(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Pn(Object(n), !0).forEach(function(t) {
			In(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Pn(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function In(e, t, n) {
	return (t = Ln(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ln(e) {
	var t = Rn(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Rn(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function zn(e) {
	return e && e.map((e, t) => /*#__PURE__*/ r.createElement(e.tag, Fn({ key: t }, e.attr), zn(e.child)));
}
function R(e) {
	return (t) => /*#__PURE__*/ r.createElement(Bn, Nn({ attr: Fn({}, e.attr) }, t), zn(e.child));
}
function Bn(e) {
	var t = (t) => {
		var { attr: n, size: i, title: a } = e, o = jn(e, An), s = i || t.size || "1em", c;
		return t.className && (c = t.className), e.className && (c = (c ? c + " " : "") + e.className), /*#__PURE__*/ r.createElement("svg", Nn({
			stroke: "currentColor",
			fill: "currentColor",
			strokeWidth: "0"
		}, t.attr, n, o, {
			className: c,
			style: Fn(Fn({ color: e.color || t.color }, t.style), e.style),
			height: s,
			width: s,
			xmlns: "http://www.w3.org/2000/svg"
		}), a && /*#__PURE__*/ r.createElement("title", null, a), e.children);
	};
	return kn === void 0 ? t(On) : /*#__PURE__*/ r.createElement(kn.Consumer, null, (e) => t(e));
}
//#endregion
//#region node_modules/react-icons/fi/index.mjs
function Vn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "line",
			attr: {
				x1: "18",
				y1: "6",
				x2: "6",
				y2: "18"
			},
			child: []
		}, {
			tag: "line",
			attr: {
				x1: "6",
				y1: "6",
				x2: "18",
				y2: "18"
			},
			child: []
		}]
	})(e);
}
function Hn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [
			{
				tag: "circle",
				attr: {
					cx: "18",
					cy: "5",
					r: "3"
				},
				child: []
			},
			{
				tag: "circle",
				attr: {
					cx: "6",
					cy: "12",
					r: "3"
				},
				child: []
			},
			{
				tag: "circle",
				attr: {
					cx: "18",
					cy: "19",
					r: "3"
				},
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "8.59",
					y1: "13.51",
					x2: "15.42",
					y2: "17.49"
				},
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "15.41",
					y1: "6.51",
					x2: "8.59",
					y2: "10.49"
				},
				child: []
			}
		]
	})(e);
}
function Un(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "line",
			attr: {
				x1: "22",
				y1: "2",
				x2: "11",
				y2: "13"
			},
			child: []
		}, {
			tag: "polygon",
			attr: { points: "22 2 15 22 11 13 2 9 22 2" },
			child: []
		}]
	})(e);
}
function Wn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "circle",
			attr: {
				cx: "11",
				cy: "11",
				r: "8"
			},
			child: []
		}, {
			tag: "line",
			attr: {
				x1: "21",
				y1: "21",
				x2: "16.65",
				y2: "16.65"
			},
			child: []
		}]
	})(e);
}
function Gn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [
			{
				tag: "circle",
				attr: {
					cx: "12",
					cy: "12",
					r: "10"
				},
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "12",
					y1: "8",
					x2: "12",
					y2: "16"
				},
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "8",
					y1: "12",
					x2: "16",
					y2: "12"
				},
				child: []
			}
		]
	})(e);
}
function Kn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [
			{
				tag: "path",
				attr: { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" },
				child: []
			},
			{
				tag: "polyline",
				attr: { points: "16 17 21 12 16 7" },
				child: []
			},
			{
				tag: "line",
				attr: {
					x1: "21",
					y1: "12",
					x2: "9",
					y2: "12"
				},
				child: []
			}
		]
	})(e);
}
function qn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [
			{
				tag: "rect",
				attr: {
					x: "3",
					y: "3",
					width: "7",
					height: "7"
				},
				child: []
			},
			{
				tag: "rect",
				attr: {
					x: "14",
					y: "3",
					width: "7",
					height: "7"
				},
				child: []
			},
			{
				tag: "rect",
				attr: {
					x: "14",
					y: "14",
					width: "7",
					height: "7"
				},
				child: []
			},
			{
				tag: "rect",
				attr: {
					x: "3",
					y: "14",
					width: "7",
					height: "7"
				},
				child: []
			}
		]
	})(e);
}
function Jn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "path",
			attr: { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" },
			child: []
		}, {
			tag: "circle",
			attr: {
				cx: "12",
				cy: "12",
				r: "3"
			},
			child: []
		}]
	})(e);
}
function Yn(e) {
	return R({
		tag: "svg",
		attr: {
			viewBox: "0 0 24 24",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "2",
			strokeLinecap: "round",
			strokeLinejoin: "round"
		},
		child: [{
			tag: "path",
			attr: { d: "M12 20h9" },
			child: []
		}, {
			tag: "path",
			attr: { d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" },
			child: []
		}]
	})(e);
}
//#endregion
//#region src/utils/constants.js
var Xn = "http://localhost:5000/api", Zn = [
	"National",
	"Politics",
	"Business",
	"World",
	"Sports",
	"Technology",
	"Culture",
	"Editorial"
];
//#endregion
//#region src/components/common/Navbar.jsx
function Qn() {
	let n = Qe();
	return /* @__PURE__ */ e("nav", {
		className: "border-b border-[#D4AF37]/50 bg-white",
		children: /* @__PURE__ */ t("div", {
			className: "mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8",
			children: [
				/* @__PURE__ */ t("div", {
					className: "flex flex-wrap gap-3 text-sm font-semibold uppercase text-[#0B1F3A]",
					children: [/* @__PURE__ */ e(dn, {
						to: "/",
						className: "hover:text-[#D4AF37]",
						children: "Home"
					}), Zn.slice(0, 6).map((t) => /* @__PURE__ */ e(dn, {
						to: `/category/${t}`,
						className: "hover:text-[#D4AF37]",
						children: t
					}, t))]
				}),
				/* @__PURE__ */ t("form", {
					onSubmit: (e) => {
						e.preventDefault();
						let t = new FormData(e.currentTarget).get("search")?.trim();
						t && n(`/search?q=${encodeURIComponent(t)}`);
					},
					className: "flex w-full max-w-sm items-center gap-2 lg:w-80",
					children: [/* @__PURE__ */ e("input", {
						name: "search",
						className: "h-10 flex-1 border border-slate-300 px-3 text-sm outline-none focus:border-[#D4AF37]",
						placeholder: "Search by title"
					}), /* @__PURE__ */ e("button", {
						className: "flex h-10 w-10 items-center justify-center bg-[#0B1F3A] text-white",
						type: "submit",
						children: /* @__PURE__ */ e(Wn, {})
					})]
				}),
				/* @__PURE__ */ e(L, {
					className: "text-sm font-bold text-[#D4AF37]",
					to: "/admin/login",
					children: "Admin"
				})
			]
		})
	});
}
//#endregion
//#region src/components/common/Footer.jsx
function $n() {
	return /* @__PURE__ */ e("footer", {
		className: "mt-10 bg-[#0B1F3A] text-white",
		children: /* @__PURE__ */ t("div", {
			className: "mx-auto grid max-w-7xl gap-4 px-4 py-8 text-sm sm:px-6 md:grid-cols-3 lg:px-8",
			children: [
				/* @__PURE__ */ t("div", { children: [/* @__PURE__ */ e("h2", {
					className: "font-serif text-2xl font-bold text-[#D4AF37]",
					children: "Bharata Swathanthram"
				}), /* @__PURE__ */ e("p", {
					className: "mt-2 text-slate-300",
					children: "Independent digital newspaper publishing."
				})] }),
				/* @__PURE__ */ e("p", {
					className: "text-slate-300",
					children: "www.bharataswathanthram.com"
				}),
				/* @__PURE__ */ e("p", {
					className: "md:text-right text-slate-300",
					children: "News, views, reports, and public interest stories."
				})
			]
		})
	});
}
//#endregion
//#region node_modules/goober/dist/goober.modern.js
var er = { data: "" }, tr = (e) => {
	if (typeof window == "object") {
		let t = (e ? e.querySelector("#_goober") : window._goober) || Object.assign(document.createElement("style"), {
			innerHTML: " ",
			id: "_goober"
		});
		return t.nonce = window.__nonce__, t.parentNode || (e || document.head).appendChild(t), t.firstChild;
	}
	return e || er;
}, nr = /(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g, rr = /\/\*[^]*?\*\/|  +/g, ir = /\n+/g, z = (e, t) => {
	let n = "", r = "", i = "";
	for (let a in e) {
		let o = e[a];
		a[0] == "@" ? a[1] == "i" ? n = a + " " + o + ";" : r += a[1] == "f" ? z(o, a) : a + "{" + z(o, a[1] == "k" ? "" : t) + "}" : typeof o == "object" ? r += z(o, t ? t.replace(/([^,])+/g, (e) => a.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g, (t) => /&/.test(t) ? t.replace(/&/g, e) : e ? e + " " + t : t)) : a) : o != null && (a = a[1] == "-" ? a : a.replace(/[A-Z]/g, "-$&").toLowerCase(), i += z.p ? z.p(a, o) : a + ":" + o + ";");
	}
	return n + (t && i ? t + "{" + i + "}" : i) + r;
}, B = {}, ar = (e) => {
	if (typeof e == "object") {
		let t = "";
		for (let n in e) t += n + ar(e[n]);
		return t;
	}
	return e;
}, or = (e, t, n, r, i) => {
	let a = ar(e), o = B[a] || (B[a] = ((e) => {
		let t = 0, n = 11;
		for (; t < e.length;) n = 101 * n + e.charCodeAt(t++) >>> 0;
		return "go" + n;
	})(a));
	if (!B[o]) {
		let t = a === e ? ((e) => {
			let t, n, r = [{}];
			for (; t = nr.exec(e.replace(rr, ""));) t[4] ? r.shift() : t[3] ? (n = t[3].replace(ir, " ").trim(), r.unshift(r[0][n] = r[0][n] || {})) : r[0][t[1]] = t[2].replace(ir, " ").trim();
			return r[0];
		})(e) : e;
		B[o] = z(i ? { ["@keyframes " + o]: t } : t, n ? "" : "." + o);
	}
	let s = n && B.g;
	return n && (B.g = B[o]), ((e, t, n, r) => {
		r ? t.data = t.data.replace(r, e) : t.data.indexOf(e) === -1 && (t.data = n ? e + t.data : t.data + e);
	})(B[o], t, r, s), o;
}, sr = (e, t, n) => e.reduce((e, r, i) => {
	let a = t[i];
	if (a && a.call) {
		let e = a(n), t = e && e.props && e.props.className || /^go/.test(e) && e;
		a = t ? "." + t : e && typeof e == "object" ? e.props ? "" : z(e, "") : !1 === e ? "" : e;
	}
	return e + r + (a ?? "");
}, "");
function cr(e) {
	let t = this || {}, n = e.call ? e(t.p) : e;
	return or(n.unshift ? n.raw ? sr(n, [].slice.call(arguments, 1), t.p) : n.reduce((e, n) => Object.assign(e, n && n.call ? n(t.p) : n), {}) : n, tr(t.target), t.g, t.o, t.k);
}
var lr, ur, dr;
cr.bind({ g: 1 });
var V = cr.bind({ k: 1 });
function fr(e, t, n, r) {
	z.p = t, lr = e, ur = n, dr = r;
}
function H(e, t) {
	let n = this || {};
	return function() {
		let r = arguments;
		function i(a, o) {
			let s = Object.assign({}, a), c = s.className || i.className;
			n.p = Object.assign({ theme: ur && ur() }, s), n.o = /go\d/.test(c), s.className = cr.apply(n, r) + (c ? " " + c : ""), t && (s.ref = o);
			let l = e;
			return e[0] && (l = s.as || e, delete s.as), dr && l[0] && dr(s), lr(l, s);
		}
		return t ? t(i) : i;
	};
}
//#endregion
//#region node_modules/react-hot-toast/dist/index.mjs
var pr = (e) => typeof e == "function", mr = (e, t) => pr(e) ? e(t) : e, hr = (() => {
	let e = 0;
	return () => (++e).toString();
})(), gr = (() => {
	let e;
	return () => {
		if (e === void 0 && typeof window < "u") {
			let t = matchMedia("(prefers-reduced-motion: reduce)");
			e = !t || t.matches;
		}
		return e;
	};
})(), _r = 20, vr = "default", yr = (e, t) => {
	let { toastLimit: n } = e.settings;
	switch (t.type) {
		case 0: return {
			...e,
			toasts: [t.toast, ...e.toasts].slice(0, n)
		};
		case 1: return {
			...e,
			toasts: e.toasts.map((e) => e.id === t.toast.id ? {
				...e,
				...t.toast
			} : e)
		};
		case 2:
			let { toast: r } = t;
			return yr(e, {
				type: +!!e.toasts.find((e) => e.id === r.id),
				toast: r
			});
		case 3:
			let { toastId: i } = t;
			return {
				...e,
				toasts: e.toasts.map((e) => e.id === i || i === void 0 ? {
					...e,
					dismissed: !0,
					visible: !1
				} : e)
			};
		case 4: return t.toastId === void 0 ? {
			...e,
			toasts: []
		} : {
			...e,
			toasts: e.toasts.filter((e) => e.id !== t.toastId)
		};
		case 5: return {
			...e,
			pausedAt: t.time
		};
		case 6:
			let a = t.time - (e.pausedAt || 0);
			return {
				...e,
				pausedAt: void 0,
				toasts: e.toasts.map((e) => ({
					...e,
					pauseDuration: e.pauseDuration + a
				}))
			};
	}
}, br = [], xr = {
	toasts: [],
	pausedAt: void 0,
	settings: { toastLimit: _r }
}, Sr = {}, Cr = (e, t = vr) => {
	Sr[t] = yr(Sr[t] || xr, e), br.forEach(([e, n]) => {
		e === t && n(Sr[t]);
	});
}, wr = (e) => Object.keys(Sr).forEach((t) => Cr(e, t)), Tr = (e) => Object.keys(Sr).find((t) => Sr[t].toasts.some((t) => t.id === e)), Er = (e = vr) => (t) => {
	Cr(t, e);
}, Dr = (e, t = "blank", n) => ({
	createdAt: Date.now(),
	visible: !0,
	dismissed: !1,
	type: t,
	ariaProps: {
		role: "status",
		"aria-live": "polite"
	},
	message: e,
	pauseDuration: 0,
	...n,
	id: n?.id || hr()
}), Or = (e) => (t, n) => {
	let r = Dr(t, e, n);
	return Er(r.toasterId || Tr(r.id))({
		type: 2,
		toast: r
	}), r.id;
}, U = (e, t) => Or("blank")(e, t);
U.error = Or("error"), U.success = Or("success"), U.loading = Or("loading"), U.custom = Or("custom"), U.dismiss = (e, t) => {
	let n = {
		type: 3,
		toastId: e
	};
	t ? Er(t)(n) : wr(n);
}, U.dismissAll = (e) => U.dismiss(void 0, e), U.remove = (e, t) => {
	let n = {
		type: 4,
		toastId: e
	};
	t ? Er(t)(n) : wr(n);
}, U.removeAll = (e) => U.remove(void 0, e), U.promise = (e, t, n) => {
	let r = U.loading(t.loading, {
		...n,
		...n?.loading
	});
	return typeof e == "function" && (e = e()), e.then((e) => {
		let i = t.success ? mr(t.success, e) : void 0;
		return i ? U.success(i, {
			id: r,
			...n,
			...n?.success
		}) : U.dismiss(r), e;
	}).catch((e) => {
		let i = t.error ? mr(t.error, e) : void 0;
		i ? U.error(i, {
			id: r,
			...n,
			...n?.error
		}) : U.dismiss(r);
	}), e;
};
var kr = V`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`, Ar = V`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`, jr = V`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`, Mr = H("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(e) => e.primary || "#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${kr} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${Ar} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${(e) => e.secondary || "#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${jr} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`, Nr = V`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`, Pr = H("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${(e) => e.secondary || "#e0e0e0"};
  border-right-color: ${(e) => e.primary || "#616161"};
  animation: ${Nr} 1s linear infinite;
`, Fr = V`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`, Ir = V`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`, Lr = H("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(e) => e.primary || "#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Fr} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Ir} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${(e) => e.secondary || "#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`, Rr = H("div")`
  position: absolute;
`, zr = H("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`, Br = V`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`, Vr = H("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Br} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`, Hr = ({ toast: e }) => {
	let { icon: t, type: r, iconTheme: i } = e;
	return t === void 0 ? r === "blank" ? null : n.createElement(zr, null, n.createElement(Pr, { ...i }), r !== "loading" && n.createElement(Rr, null, r === "error" ? n.createElement(Mr, { ...i }) : n.createElement(Lr, { ...i }))) : typeof t == "string" ? n.createElement(Vr, null, t) : t;
}, Ur = (e) => `
0% {transform: translate3d(0,${e * -200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`, Wr = (e) => `
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e * -150}%,-1px) scale(.6); opacity:0;}
`, Gr = "0%{opacity:0;} 100%{opacity:1;}", Kr = "0%{opacity:1;} 100%{opacity:0;}", qr = H("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`, Jr = H("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`, Yr = (e, t) => {
	let n = e.includes("top") ? 1 : -1, [r, i] = gr() ? [Gr, Kr] : [Ur(n), Wr(n)];
	return { animation: t ? `${V(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards` : `${V(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)` };
};
n.memo(({ toast: e, position: t, style: r, children: i }) => {
	let a = e.height ? Yr(e.position || t || "top-center", e.visible) : { opacity: 0 }, o = n.createElement(Hr, { toast: e }), s = n.createElement(Jr, { ...e.ariaProps }, mr(e.message, e));
	return n.createElement(qr, {
		className: e.className,
		style: {
			...a,
			...r,
			...e.style
		}
	}, typeof i == "function" ? i({
		icon: o,
		message: s
	}) : n.createElement(n.Fragment, null, o, s));
}), fr(n.createElement), cr`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`;
var Xr = U, Zr = (e, t) => e && e.includes("res.cloudinary.com") ? `${Xn}/download?url=${encodeURIComponent(e)}&filename=${encodeURIComponent(t || "")}` : e;
//#endregion
//#region src/components/common/ShareModal.jsx
function Qr({ news: n, onClose: r }) {
	let i = !!n.pngUrl, [a, o] = l("png"), [s, c] = l(!1), u = `${window.location.origin}/news/${n._id}`, d = typeof navigator.share == "function";
	return /* @__PURE__ */ e("div", {
		className: "modal-overlay",
		role: "dialog",
		"aria-modal": "true",
		onClick: (e) => {
			e.target === e.currentTarget && r();
		},
		children: /* @__PURE__ */ t("div", {
			className: "modal",
			children: [
				/* @__PURE__ */ t("div", {
					className: "modal-head",
					children: [/* @__PURE__ */ e("h2", {
						className: "modal-title",
						children: "Share Article"
					}), /* @__PURE__ */ e("button", {
						className: "modal-close",
						onClick: r,
						"aria-label": "Close",
						children: /* @__PURE__ */ e(Vn, {})
					})]
				}),
				/* @__PURE__ */ t("div", {
					className: "modal-body",
					children: [
						/* @__PURE__ */ e("p", {
							className: "font-serif text-lg font-bold leading-snug text-[#0B1F3A]",
							children: n.title
						}),
						/* @__PURE__ */ e("p", {
							className: "mt-1 text-sm text-slate-600 line-clamp-3",
							children: n.description
						}),
						!i && /* @__PURE__ */ e("p", {
							className: "mt-3 rounded bg-amber-50 px-3 py-2 text-xs text-amber-700",
							children: "Image is still being generated. The article link is ready to share now."
						}),
						/* @__PURE__ */ t("div", {
							className: "mt-5",
							children: [/* @__PURE__ */ e("p", {
								className: "label",
								children: "Reader link"
							}), /* @__PURE__ */ e("a", {
								href: u,
								target: "_blank",
								rel: "noreferrer",
								className: "mt-1 block break-all text-sm text-[#0B1F3A] underline underline-offset-2",
								children: u
							})]
						})
					]
				}),
				/* @__PURE__ */ t("div", {
					className: "modal-foot",
					children: [/* @__PURE__ */ e("button", {
						onClick: r,
						className: "btn-secondary text-sm",
						children: "Cancel"
					}), d ? /* @__PURE__ */ t("button", {
						onClick: async () => {
							c(!0);
							try {
								let e = n.pngUrl, t = "article.png", i = `${n.description}\n\n${u}`, a = {
									title: n.title,
									text: i
								};
								if (e && typeof navigator.canShare == "function") try {
									let r = await fetch(Zr(e, t)).then((e) => e.blob()), o = new File([r], t, { type: "image/png" });
									navigator.canShare({
										files: [o],
										title: n.title,
										text: i
									}) && (a.files = [o]);
								} catch {}
								await navigator.share(a), r();
							} catch (e) {
								e.name !== "AbortError" && Xr.error("Share failed. Try copying the link instead.");
							} finally {
								c(!1);
							}
						},
						disabled: s,
						className: "btn-gold text-sm",
						children: [/* @__PURE__ */ e(Hn, {}), s ? "Opening…" : "Share"]
					}) : /* @__PURE__ */ t("button", {
						onClick: async () => {
							try {
								await navigator.clipboard.writeText(`${n.description}\n\n${u}`), Xr.success("Link copied to clipboard"), r();
							} catch {
								Xr.error("Could not copy to clipboard");
							}
						},
						className: "btn-gold text-sm",
						children: [/* @__PURE__ */ e(Hn, {}), " Copy link"]
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/components/common/ArticleContent.jsx
function $r({ article: n }) {
	let r = (n.images || []).filter(Boolean), i = new Date(n.createdAt || Date.now()).toLocaleDateString("en-IN", {
		day: "2-digit",
		month: "long",
		year: "numeric"
	});
	return /* @__PURE__ */ e("div", {
		className: "acl-wrapper",
		children: /* @__PURE__ */ t("div", {
			className: "acl-main",
			children: [
				/* @__PURE__ */ e("div", {
					className: "acl-meta",
					children: n.category
				}),
				/* @__PURE__ */ e("h1", {
					className: "acl-title",
					children: n.title
				}),
				/* @__PURE__ */ e("p", {
					className: "acl-date",
					children: i
				}),
				/* @__PURE__ */ e("div", { className: "acl-rule" }),
				r.length > 0 && /* @__PURE__ */ e("div", {
					className: `acl-gallery ${r.length > 1 ? "acl-gallery--multi" : ""}`,
					children: r.map((t, n) => /* @__PURE__ */ e("img", {
						src: t,
						alt: "",
						className: "acl-gallery__img"
					}, n))
				}),
				/* @__PURE__ */ e("div", {
					className: "acl-content",
					dangerouslySetInnerHTML: { __html: n.content || "" }
				})
			]
		})
	});
}
//#endregion
//#region src/components/user/NewsCard.jsx
function ei({ article: n, featured: r = !1 }) {
	let i = n.images?.[0];
	return /* @__PURE__ */ t("article", {
		className: r ? "grid gap-5 border-b border-slate-200 pb-6 md:grid-cols-2" : "border-b border-slate-200 pb-5",
		children: [i && /* @__PURE__ */ e(L, {
			to: `/news/${n._id}`,
			children: /* @__PURE__ */ e("img", {
				className: "h-56 w-full object-cover",
				src: i,
				alt: n.title
			})
		}), /* @__PURE__ */ t("div", { children: [
			/* @__PURE__ */ e("p", {
				className: "text-xs font-bold uppercase text-[#D4AF37]",
				children: n.category
			}),
			/* @__PURE__ */ e(L, {
				to: `/news/${n._id}`,
				children: /* @__PURE__ */ e("h2", {
					className: `${r ? "text-3xl" : "text-xl"} mt-2 font-serif font-black leading-tight text-[#0B1F3A] hover:text-[#D4AF37]`,
					children: n.title
				})
			}),
			/* @__PURE__ */ e("p", {
				className: "mt-2 text-sm text-slate-500",
				children: f(n.createdAt)
			}),
			/* @__PURE__ */ e("p", {
				className: "mt-3 text-slate-700",
				children: n.description
			})
		] })]
	});
}
//#endregion
//#region src/components/user/CategoryCard.jsx
function ti({ category: n, count: r = 0 }) {
	return /* @__PURE__ */ t(L, {
		to: `/category/${n}`,
		className: "flex items-center justify-between border border-slate-200 bg-white p-4 font-semibold text-[#0B1F3A] hover:border-[#D4AF37]",
		children: [/* @__PURE__ */ e("span", { children: n }), /* @__PURE__ */ e("span", {
			className: "text-sm text-[#D4AF37]",
			children: r
		})]
	});
}
//#endregion
//#region src/components/user/BreakingNews.jsx
function ni({ items: n = [] }) {
	return n.length ? /* @__PURE__ */ t("div", {
		className: "mb-8 flex flex-col gap-2 bg-[#0B1F3A] p-3 text-white sm:flex-row sm:items-center",
		children: [/* @__PURE__ */ e("span", {
			className: "shrink-0 bg-[#D4AF37] px-3 py-1 text-xs font-black uppercase text-[#0B1F3A]",
			children: "Trending"
		}), /* @__PURE__ */ e("div", {
			className: "flex flex-wrap gap-x-5 gap-y-1 text-sm",
			children: n.slice(0, 4).map((t) => /* @__PURE__ */ e(L, {
				to: `/news/${t._id}`,
				className: "hover:text-[#D4AF37]",
				children: t.title
			}, t._id))
		})]
	}) : null;
}
//#endregion
//#region node_modules/axios/lib/helpers/bind.js
function ri(e, t) {
	return function() {
		return e.apply(t, arguments);
	};
}
//#endregion
//#region node_modules/axios/lib/utils.js
var { toString: ii } = Object.prototype, { getPrototypeOf: ai } = Object, { iterator: oi, toStringTag: si } = Symbol, ci = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), li = (e, t) => {
	let n = e, r = [];
	for (; n != null && n !== Object.prototype;) {
		if (r.indexOf(n) !== -1) return !1;
		if (r.push(n), ci(n, t)) return !0;
		n = ai(n);
	}
	return !1;
}, ui = (e, t) => e != null && li(e, t) ? e[t] : void 0, di = ((e) => (t) => {
	let n = ii.call(t);
	return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(Object.create(null)), W = (e) => (e = e.toLowerCase(), (t) => di(t) === e), fi = (e) => (t) => typeof t === e, { isArray: G } = Array, pi = fi("undefined");
function mi(e) {
	return e !== null && !pi(e) && e.constructor !== null && !pi(e.constructor) && K(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
var hi = W("ArrayBuffer");
function gi(e) {
	let t;
	return t = typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && hi(e.buffer), t;
}
var _i = fi("string"), K = fi("function"), vi = fi("number"), yi = (e) => typeof e == "object" && !!e, bi = (e) => e === !0 || e === !1, xi = (e) => {
	if (!yi(e)) return !1;
	let t = ai(e);
	return (t === null || t === Object.prototype || ai(t) === null) && !li(e, si) && !li(e, oi);
}, Si = (e) => {
	if (!yi(e) || mi(e)) return !1;
	try {
		return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
	} catch {
		return !1;
	}
}, Ci = W("Date"), wi = W("File"), Ti = (e) => !!(e && e.uri !== void 0), Ei = (e) => e && e.getParts !== void 0, Di = W("Blob"), Oi = W("FileList"), ki = (e) => yi(e) && K(e.pipe);
function Ai() {
	return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
var ji = Ai(), Mi = ji.FormData === void 0 ? void 0 : ji.FormData, Ni = (e) => {
	if (!e) return !1;
	if (Mi && e instanceof Mi) return !0;
	let t = ai(e);
	if (!t || t === Object.prototype || !K(e.append)) return !1;
	let n = di(e);
	return n === "formdata" || n === "object" && K(e.toString) && e.toString() === "[object FormData]";
}, Pi = W("URLSearchParams"), [Fi, Ii, Li, Ri] = [
	"ReadableStream",
	"Request",
	"Response",
	"Headers"
].map(W), zi = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Bi(e, t, { allOwnKeys: n = !1 } = {}) {
	if (e == null) return;
	let r, i;
	if (typeof e != "object" && (e = [e]), G(e)) for (r = 0, i = e.length; r < i; r++) t.call(null, e[r], r, e);
	else {
		if (mi(e)) return;
		let i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length, o;
		for (r = 0; r < a; r++) o = i[r], t.call(null, e[o], o, e);
	}
}
function Vi(e, t) {
	if (mi(e)) return null;
	t = t.toLowerCase();
	let n = Object.keys(e), r = n.length, i;
	for (; r-- > 0;) if (i = n[r], t === i.toLowerCase()) return i;
	return null;
}
var q = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Hi = (e) => !pi(e) && e !== q;
function Ui(...e) {
	let { caseless: t, skipUndefined: n } = Hi(this) && this || {}, r = {}, i = (e, i) => {
		if (i === "__proto__" || i === "constructor" || i === "prototype") return;
		let a = t && typeof i == "string" && Vi(r, i) || i, o = ci(r, a) ? r[a] : void 0;
		xi(o) && xi(e) ? r[a] = Ui(o, e) : xi(e) ? r[a] = Ui({}, e) : G(e) ? r[a] = e.slice() : (!n || !pi(e)) && (r[a] = e);
	};
	for (let t = 0, n = e.length; t < n; t++) {
		let n = e[t];
		if (!n || mi(n) || (Bi(n, i), typeof n != "object" || G(n))) continue;
		let r = Object.getOwnPropertySymbols(n);
		for (let e = 0; e < r.length; e++) {
			let t = r[e];
			ta.call(n, t) && i(n[t], t);
		}
	}
	return r;
}
var Wi = (e, t, n, { allOwnKeys: r } = {}) => (Bi(t, (t, r) => {
	n && K(t) ? Object.defineProperty(e, r, {
		__proto__: null,
		value: ri(t, n),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : Object.defineProperty(e, r, {
		__proto__: null,
		value: t,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}, { allOwnKeys: r }), e), Gi = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Ki = (e, t, n, r) => {
	e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
		__proto__: null,
		value: e,
		writable: !0,
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "super", {
		__proto__: null,
		value: t.prototype
	}), n && Object.assign(e.prototype, n);
}, qi = (e, t, n, r) => {
	let i, a, o, s = {};
	if (t ||= {}, e == null) return t;
	do {
		for (i = Object.getOwnPropertyNames(e), a = i.length; a-- > 0;) o = i[a], (!r || r(o, e, t)) && !s[o] && (t[o] = e[o], s[o] = !0);
		e = n !== !1 && ai(e);
	} while (e && (!n || n(e, t)) && e !== Object.prototype);
	return t;
}, Ji = (e, t, n) => {
	e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
	let r = e.indexOf(t, n);
	return r !== -1 && r === n;
}, Yi = (e) => {
	if (!e) return null;
	if (G(e)) return e;
	let t = e.length;
	if (!vi(t)) return null;
	let n = Array(t);
	for (; t-- > 0;) n[t] = e[t];
	return n;
}, Xi = ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ai(Uint8Array)), Zi = (e, t) => {
	let n = (e && e[oi]).call(e), r;
	for (; (r = n.next()) && !r.done;) {
		let n = r.value;
		t.call(e, n[0], n[1]);
	}
}, Qi = (e, t) => {
	let n, r = [];
	for (; (n = e.exec(t)) !== null;) r.push(n);
	return r;
}, $i = W("HTMLFormElement"), ea = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(e, t, n) {
	return t.toUpperCase() + n;
}), { propertyIsEnumerable: ta } = Object.prototype, na = W("RegExp"), ra = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(e), r = {};
	Bi(n, (n, i) => {
		let a;
		(a = t(n, i, e)) !== !1 && (r[i] = a || n);
	}), Object.defineProperties(e, r);
}, ia = (e) => {
	ra(e, (t, n) => {
		if (K(e) && [
			"arguments",
			"caller",
			"callee"
		].includes(n)) return !1;
		let r = e[n];
		if (K(r)) {
			if (t.enumerable = !1, "writable" in t) {
				t.writable = !1;
				return;
			}
			t.set ||= () => {
				throw Error("Can not rewrite read-only method '" + n + "'");
			};
		}
	});
}, aa = (e, t) => {
	let n = {}, r = (e) => {
		e.forEach((e) => {
			n[e] = !0;
		});
	};
	return G(e) ? r(e) : r(String(e).split(t)), n;
}, oa = () => {}, sa = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function ca(e) {
	return !!(e && K(e.append) && e[si] === "FormData" && e[oi]);
}
var la = (e) => {
	let t = /* @__PURE__ */ new WeakSet(), n = (e) => {
		if (yi(e)) {
			if (t.has(e)) return;
			if (mi(e)) return e;
			if (!("toJSON" in e)) {
				t.add(e);
				let r = G(e) ? [] : {};
				return Bi(e, (e, t) => {
					let i = n(e);
					!pi(i) && (r[t] = i);
				}), t.delete(e), r;
			}
		}
		return e;
	};
	return n(e);
}, ua = W("AsyncFunction"), da = (e) => e && (yi(e) || K(e)) && K(e.then) && K(e.catch), fa = ((e, t) => e ? setImmediate : t ? ((e, t) => (q.addEventListener("message", ({ source: n, data: r }) => {
	n === q && r === e && t.length && t.shift()();
}, !1), (n) => {
	t.push(n), q.postMessage(e, "*");
}))(`axios@${Math.random()}`, []) : (e) => setTimeout(e))(typeof setImmediate == "function", K(q.postMessage)), pa = typeof queueMicrotask < "u" ? queueMicrotask.bind(q) : typeof process < "u" && process.nextTick || fa, ma = (e) => e != null && K(e[oi]), J = {
	isArray: G,
	isArrayBuffer: hi,
	isBuffer: mi,
	isFormData: Ni,
	isArrayBufferView: gi,
	isString: _i,
	isNumber: vi,
	isBoolean: bi,
	isObject: yi,
	isPlainObject: xi,
	isEmptyObject: Si,
	isReadableStream: Fi,
	isRequest: Ii,
	isResponse: Li,
	isHeaders: Ri,
	isUndefined: pi,
	isDate: Ci,
	isFile: wi,
	isReactNativeBlob: Ti,
	isReactNative: Ei,
	isBlob: Di,
	isRegExp: na,
	isFunction: K,
	isStream: ki,
	isURLSearchParams: Pi,
	isTypedArray: Xi,
	isFileList: Oi,
	forEach: Bi,
	merge: Ui,
	extend: Wi,
	trim: zi,
	stripBOM: Gi,
	inherits: Ki,
	toFlatObject: qi,
	kindOf: di,
	kindOfTest: W,
	endsWith: Ji,
	toArray: Yi,
	forEachEntry: Zi,
	matchAll: Qi,
	isHTMLForm: $i,
	hasOwnProperty: ci,
	hasOwnProp: ci,
	hasOwnInPrototypeChain: li,
	getSafeProp: ui,
	reduceDescriptors: ra,
	freezeMethods: ia,
	toObjectSet: aa,
	toCamelCase: ea,
	noop: oa,
	toFiniteNumber: sa,
	findKey: Vi,
	global: q,
	isContextDefined: Hi,
	isSpecCompliantForm: ca,
	toJSONObject: la,
	isAsyncFn: ua,
	isThenable: da,
	setImmediate: fa,
	asap: pa,
	isIterable: ma,
	isSafeIterable: (e) => e != null && li(e, oi) && ma(e)
}, ha = J.toObjectSet([
	"age",
	"authorization",
	"content-length",
	"content-type",
	"etag",
	"expires",
	"from",
	"host",
	"if-modified-since",
	"if-unmodified-since",
	"last-modified",
	"location",
	"max-forwards",
	"proxy-authorization",
	"referer",
	"retry-after",
	"user-agent"
]), ga = (e) => {
	let t = {}, n, r, i;
	return e && e.split("\n").forEach(function(e) {
		i = e.indexOf(":"), n = e.substring(0, i).trim().toLowerCase(), r = e.substring(i + 1).trim(), !(!n || t[n] && ha[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
	}), t;
};
//#endregion
//#region node_modules/axios/lib/helpers/sanitizeHeaderValue.js
function _a(e) {
	let t = 0, n = e.length;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n !== 9 && n !== 32) break;
		t += 1;
	}
	for (; n > t;) {
		let t = e.charCodeAt(n - 1);
		if (t !== 9 && t !== 32) break;
		--n;
	}
	return t === 0 && n === e.length ? e : e.slice(t, n);
}
var va = /* @__PURE__ */ RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), ya = /* @__PURE__ */ RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function ba(e, t) {
	return J.isArray(e) ? e.map((e) => ba(e, t)) : _a(String(e).replace(t, ""));
}
var xa = (e) => ba(e, va), Sa = (e) => ba(e, ya);
function Ca(e) {
	let t = Object.create(null);
	return J.forEach(e.toJSON(), (e, n) => {
		t[n] = Sa(e);
	}), t;
}
//#endregion
//#region node_modules/axios/lib/core/AxiosHeaders.js
var wa = Symbol("internals");
function Ta(e) {
	return e && String(e).trim().toLowerCase();
}
function Ea(e) {
	return e === !1 || e == null ? e : J.isArray(e) ? e.map(Ea) : xa(String(e));
}
function Da(e) {
	let t = Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g, r;
	for (; r = n.exec(e);) t[r[1]] = r[2];
	return t;
}
var Oa = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ka(e, t, n, r, i) {
	if (J.isFunction(r)) return r.call(this, t, n);
	if (i && (t = n), J.isString(t)) {
		if (J.isString(r)) return t.indexOf(r) !== -1;
		if (J.isRegExp(r)) return r.test(t);
	}
}
function Aa(e) {
	return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n);
}
function ja(e, t) {
	let n = J.toCamelCase(" " + t);
	[
		"get",
		"set",
		"has"
	].forEach((r) => {
		Object.defineProperty(e, r + n, {
			__proto__: null,
			value: function(e, n, i) {
				return this[r].call(this, t, e, n, i);
			},
			configurable: !0
		});
	});
}
var Y = class {
	constructor(e) {
		e && this.set(e);
	}
	set(e, t, n) {
		let r = this;
		function i(e, t, n) {
			let i = Ta(t);
			if (!i) return;
			let a = J.findKey(r, i);
			(!a || r[a] === void 0 || n === !0 || n === void 0 && r[a] !== !1) && (r[a || t] = Ea(e));
		}
		let a = (e, t) => J.forEach(e, (e, n) => i(e, n, t));
		if (J.isPlainObject(e) || e instanceof this.constructor) a(e, t);
		else if (J.isString(e) && (e = e.trim()) && !Oa(e)) a(ga(e), t);
		else if (J.isObject(e) && J.isSafeIterable(e)) {
			let n = Object.create(null), r, i;
			for (let t of e) {
				if (!J.isArray(t)) throw TypeError("Object iterator must return a key-value pair");
				i = t[0], J.hasOwnProp(n, i) ? (r = n[i], n[i] = J.isArray(r) ? [...r, t[1]] : [r, t[1]]) : n[i] = t[1];
			}
			a(n, t);
		} else e != null && i(t, e, n);
		return this;
	}
	get(e, t) {
		if (e = Ta(e), e) {
			let n = J.findKey(this, e);
			if (n) {
				let e = this[n];
				if (!t) return e;
				if (t === !0) return Da(e);
				if (J.isFunction(t)) return t.call(this, e, n);
				if (J.isRegExp(t)) return t.exec(e);
				throw TypeError("parser must be boolean|regexp|function");
			}
		}
	}
	has(e, t) {
		if (e = Ta(e), e) {
			let n = J.findKey(this, e);
			return !!(n && this[n] !== void 0 && (!t || ka(this, this[n], n, t)));
		}
		return !1;
	}
	delete(e, t) {
		let n = this, r = !1;
		function i(e) {
			if (e = Ta(e), e) {
				let i = J.findKey(n, e);
				i && (!t || ka(n, n[i], i, t)) && (delete n[i], r = !0);
			}
		}
		return J.isArray(e) ? e.forEach(i) : i(e), r;
	}
	clear(e) {
		let t = Object.keys(this), n = t.length, r = !1;
		for (; n--;) {
			let i = t[n];
			(!e || ka(this, this[i], i, e, !0)) && (delete this[i], r = !0);
		}
		return r;
	}
	normalize(e) {
		let t = this, n = {};
		return J.forEach(this, (r, i) => {
			let a = J.findKey(n, i);
			if (a) {
				t[a] = Ea(r), delete t[i];
				return;
			}
			let o = e ? Aa(i) : String(i).trim();
			o !== i && delete t[i], t[o] = Ea(r), n[o] = !0;
		}), this;
	}
	concat(...e) {
		return this.constructor.concat(this, ...e);
	}
	toJSON(e) {
		let t = Object.create(null);
		return J.forEach(this, (n, r) => {
			n != null && n !== !1 && (t[r] = e && J.isArray(n) ? n.join(", ") : n);
		}), t;
	}
	[Symbol.iterator]() {
		return Object.entries(this.toJSON())[Symbol.iterator]();
	}
	toString() {
		return Object.entries(this.toJSON()).map(([e, t]) => e + ": " + t).join("\n");
	}
	getSetCookie() {
		return this.get("set-cookie") || [];
	}
	get [Symbol.toStringTag]() {
		return "AxiosHeaders";
	}
	static from(e) {
		return e instanceof this ? e : new this(e);
	}
	static concat(e, ...t) {
		let n = new this(e);
		return t.forEach((e) => n.set(e)), n;
	}
	static accessor(e) {
		let t = (this[wa] = this[wa] = { accessors: {} }).accessors, n = this.prototype;
		function r(e) {
			let r = Ta(e);
			t[r] || (ja(n, e), t[r] = !0);
		}
		return J.isArray(e) ? e.forEach(r) : r(e), this;
	}
};
Y.accessor([
	"Content-Type",
	"Content-Length",
	"Accept",
	"Accept-Encoding",
	"User-Agent",
	"Authorization"
]), J.reduceDescriptors(Y.prototype, ({ value: e }, t) => {
	let n = t[0].toUpperCase() + t.slice(1);
	return {
		get: () => e,
		set(e) {
			this[n] = e;
		}
	};
}), J.freezeMethods(Y);
//#endregion
//#region node_modules/axios/lib/core/AxiosError.js
var Ma = "[REDACTED ****]";
function Na(e) {
	if (J.hasOwnProp(e, "toJSON")) return !0;
	let t = Object.getPrototypeOf(e);
	for (; t && t !== Object.prototype;) {
		if (J.hasOwnProp(t, "toJSON")) return !0;
		t = Object.getPrototypeOf(t);
	}
	return !1;
}
function Pa(e, t) {
	let n = new Set(t.map((e) => String(e).toLowerCase())), r = [], i = (e) => {
		if (typeof e != "object" || !e || J.isBuffer(e)) return e;
		if (r.indexOf(e) !== -1) return;
		e instanceof Y && (e = e.toJSON()), r.push(e);
		let t;
		if (J.isArray(e)) t = [], e.forEach((e, n) => {
			let r = i(e);
			J.isUndefined(r) || (t[n] = r);
		});
		else {
			if (!J.isPlainObject(e) && Na(e)) return r.pop(), e;
			t = Object.create(null);
			for (let [r, a] of Object.entries(e)) {
				let e = n.has(r.toLowerCase()) ? Ma : i(a);
				J.isUndefined(e) || (t[r] = e);
			}
		}
		return r.pop(), t;
	};
	return i(e);
}
var X = class e extends Error {
	static from(t, n, r, i, a, o) {
		let s = new e(t.message, n || t.code, r, i, a);
		return Object.defineProperty(s, "cause", {
			__proto__: null,
			value: t,
			writable: !0,
			enumerable: !1,
			configurable: !0
		}), s.name = t.name, t.status != null && s.status == null && (s.status = t.status), o && Object.assign(s, o), s;
	}
	constructor(e, t, n, r, i) {
		super(e), Object.defineProperty(this, "message", {
			__proto__: null,
			value: e,
			enumerable: !0,
			writable: !0,
			configurable: !0
		}), this.name = "AxiosError", this.isAxiosError = !0, t && (this.code = t), n && (this.config = n), r && (this.request = r), i && (this.response = i, this.status = i.status);
	}
	toJSON() {
		let e = this.config, t = e && J.hasOwnProp(e, "redact") ? e.redact : void 0, n = J.isArray(t) && t.length > 0 ? Pa(e, t) : J.toJSONObject(e);
		return {
			message: this.message,
			name: this.name,
			description: this.description,
			number: this.number,
			fileName: this.fileName,
			lineNumber: this.lineNumber,
			columnNumber: this.columnNumber,
			stack: this.stack,
			config: n,
			code: this.code,
			status: this.status
		};
	}
};
X.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE", X.ERR_BAD_OPTION = "ERR_BAD_OPTION", X.ECONNABORTED = "ECONNABORTED", X.ETIMEDOUT = "ETIMEDOUT", X.ECONNREFUSED = "ECONNREFUSED", X.ERR_NETWORK = "ERR_NETWORK", X.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS", X.ERR_DEPRECATED = "ERR_DEPRECATED", X.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE", X.ERR_BAD_REQUEST = "ERR_BAD_REQUEST", X.ERR_CANCELED = "ERR_CANCELED", X.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT", X.ERR_INVALID_URL = "ERR_INVALID_URL", X.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
function Fa(e) {
	return J.isPlainObject(e) || J.isArray(e);
}
function Ia(e) {
	return J.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function La(e, t, n) {
	return e ? e.concat(t).map(function(e, t) {
		return e = Ia(e), !n && t ? "[" + e + "]" : e;
	}).join(n ? "." : "") : t;
}
function Ra(e) {
	return J.isArray(e) && !e.some(Fa);
}
var za = J.toFlatObject(J, {}, null, function(e) {
	return /^is[A-Z]/.test(e);
});
function Ba(e, t, n) {
	if (!J.isObject(e)) throw TypeError("target must be an object");
	t ||= new FormData(), n = J.toFlatObject(n, {
		metaTokens: !0,
		dots: !1,
		indexes: !1
	}, !1, function(e, t) {
		return !J.isUndefined(t[e]);
	});
	let r = n.metaTokens, i = n.visitor || m, a = n.dots, o = n.indexes, s = n.Blob || typeof Blob < "u" && Blob, c = n.maxDepth === void 0 ? 100 : n.maxDepth, l = s && J.isSpecCompliantForm(t), u = [];
	if (!J.isFunction(i)) throw TypeError("visitor must be a function");
	function d(e) {
		if (e === null) return "";
		if (J.isDate(e)) return e.toISOString();
		if (J.isBoolean(e)) return e.toString();
		if (!l && J.isBlob(e)) throw new X("Blob is not supported. Use a Buffer instead.");
		if (J.isArrayBuffer(e) || J.isTypedArray(e)) {
			if (l && typeof s == "function") return new s([e]);
			if (typeof Buffer < "u") return Buffer.from(e);
			throw new X("Blob is not supported. Use a Buffer instead.", X.ERR_NOT_SUPPORT);
		}
		return e;
	}
	function f(e) {
		if (e > c) throw new X("Object is too deeply nested (" + e + " levels). Max depth: " + c, X.ERR_FORM_DATA_DEPTH_EXCEEDED);
	}
	function p(e, t) {
		if (c === Infinity) return JSON.stringify(e);
		let n = [];
		return JSON.stringify(e, function(e, r) {
			if (!J.isObject(r)) return r;
			for (; n.length && n[n.length - 1] !== this;) n.pop();
			return n.push(r), f(t + n.length - 1), r;
		});
	}
	function m(e, n, i) {
		let s = e;
		if (J.isReactNative(t) && J.isReactNativeBlob(e)) return t.append(La(i, n, a), d(e)), !1;
		if (e && !i && typeof e == "object") {
			if (J.endsWith(n, "{}")) n = r ? n : n.slice(0, -2), e = p(e, 1);
			else if (J.isArray(e) && Ra(e) || (J.isFileList(e) || J.endsWith(n, "[]")) && (s = J.toArray(e))) return n = Ia(n), s.forEach(function(e, r) {
				!(J.isUndefined(e) || e === null) && t.append(o === !0 ? La([n], r, a) : o === null ? n : n + "[]", d(e));
			}), !1;
		}
		return Fa(e) ? !0 : (t.append(La(i, n, a), d(e)), !1);
	}
	let h = Object.assign(za, {
		defaultVisitor: m,
		convertValue: d,
		isVisitable: Fa
	});
	function g(e, n, r = 0) {
		if (!J.isUndefined(e)) {
			if (f(r), u.indexOf(e) !== -1) throw Error("Circular reference detected in " + n.join("."));
			u.push(e), J.forEach(e, function(e, a) {
				(!(J.isUndefined(e) || e === null) && i.call(t, e, J.isString(a) ? a.trim() : a, n, h)) === !0 && g(e, n ? n.concat(a) : [a], r + 1);
			}), u.pop();
		}
	}
	if (!J.isObject(e)) throw TypeError("data must be an object");
	return g(e), t;
}
//#endregion
//#region node_modules/axios/lib/helpers/AxiosURLSearchParams.js
function Va(e) {
	let t = {
		"!": "%21",
		"'": "%27",
		"(": "%28",
		")": "%29",
		"~": "%7E",
		"%20": "+"
	};
	return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(e) {
		return t[e];
	});
}
function Ha(e, t) {
	this._pairs = [], e && Ba(e, this, t);
}
var Ua = Ha.prototype;
Ua.append = function(e, t) {
	this._pairs.push([e, t]);
}, Ua.toString = function(e) {
	let t = e ? (t) => e.call(this, t, Va) : Va;
	return this._pairs.map(function(e) {
		return t(e[0]) + "=" + t(e[1]);
	}, "").join("&");
};
//#endregion
//#region node_modules/axios/lib/helpers/buildURL.js
function Wa(e) {
	return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Ga(e, t, n) {
	if (!t) return e;
	e ||= "";
	let r = J.isFunction(n) ? { serialize: n } : n, i = J.getSafeProp(r, "encode") || Wa, a = J.getSafeProp(r, "serialize"), o;
	if (o = a ? a(t, r) : J.isURLSearchParams(t) ? t.toString() : new Ha(t, r).toString(i), o) {
		let t = e.indexOf("#");
		t !== -1 && (e = e.slice(0, t)), e += (e.indexOf("?") === -1 ? "?" : "&") + o;
	}
	return e;
}
//#endregion
//#region node_modules/axios/lib/core/InterceptorManager.js
var Ka = class {
	constructor() {
		this.handlers = [];
	}
	use(e, t, n) {
		return this.handlers.push({
			fulfilled: e,
			rejected: t,
			synchronous: n ? n.synchronous : !1,
			runWhen: n ? n.runWhen : null
		}), this.handlers.length - 1;
	}
	eject(e) {
		this.handlers[e] && (this.handlers[e] = null);
	}
	clear() {
		this.handlers &&= [];
	}
	forEach(e) {
		J.forEach(this.handlers, function(t) {
			t !== null && e(t);
		});
	}
}, qa = {
	silentJSONParsing: !0,
	forcedJSONParsing: !0,
	clarifyTimeoutError: !1,
	legacyInterceptorReqResOrdering: !0,
	advertiseZstdAcceptEncoding: !1,
	validateStatusUndefinedResolves: !0
}, Ja = {
	isBrowser: !0,
	classes: {
		URLSearchParams: typeof URLSearchParams < "u" ? URLSearchParams : Ha,
		FormData: typeof FormData < "u" ? FormData : null,
		Blob: typeof Blob < "u" ? Blob : null
	},
	protocols: [
		"http",
		"https",
		"file",
		"blob",
		"url",
		"data"
	]
}, Ya = /* @__PURE__ */ d({
	hasBrowserEnv: () => Xa,
	hasStandardBrowserEnv: () => Qa,
	hasStandardBrowserWebWorkerEnv: () => $a,
	navigator: () => Za,
	origin: () => eo
}), Xa = typeof window < "u" && typeof document < "u", Za = typeof navigator == "object" && navigator || void 0, Qa = Xa && (!Za || [
	"ReactNative",
	"NativeScript",
	"NS"
].indexOf(Za.product) < 0), $a = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function", eo = Xa && window.location.href || "http://localhost", Z = {
	...Ya,
	...Ja
};
//#endregion
//#region node_modules/axios/lib/helpers/toURLEncodedForm.js
function to(e, t) {
	return Ba(e, new Z.classes.URLSearchParams(), {
		visitor: function(e, t, n, r) {
			return Z.isNode && J.isBuffer(e) ? (this.append(t, e.toString("base64")), !1) : r.defaultVisitor.apply(this, arguments);
		},
		...t
	});
}
//#endregion
//#region node_modules/axios/lib/helpers/formDataToJSON.js
var no = 100;
function ro(e) {
	if (e > no) throw new X("FormData field is too deeply nested (" + e + " levels). Max depth: " + no, X.ERR_FORM_DATA_DEPTH_EXCEEDED);
}
function io(e) {
	let t = [], n = /\w+|\[(\w*)]/g, r;
	for (; (r = n.exec(e)) !== null;) ro(t.length), t.push(r[0] === "[]" ? "" : r[1] || r[0]);
	return t;
}
function ao(e) {
	let t = {}, n = Object.keys(e), r, i = n.length, a;
	for (r = 0; r < i; r++) a = n[r], t[a] = e[a];
	return t;
}
function oo(e) {
	function t(e, n, r, i) {
		ro(i);
		let a = e[i++];
		if (a === "__proto__") return !0;
		let o = Number.isFinite(+a), s = i >= e.length;
		return a = !a && J.isArray(r) ? r.length : a, s ? (J.hasOwnProp(r, a) ? r[a] = J.isArray(r[a]) ? r[a].concat(n) : [r[a], n] : r[a] = n, !o) : ((!J.hasOwnProp(r, a) || !J.isObject(r[a])) && (r[a] = []), t(e, n, r[a], i) && J.isArray(r[a]) && (r[a] = ao(r[a])), !o);
	}
	if (J.isFormData(e) && J.isFunction(e.entries)) {
		let n = {};
		return J.forEachEntry(e, (e, r) => {
			t(io(e), r, n, 0);
		}), n;
	}
	return null;
}
//#endregion
//#region node_modules/axios/lib/defaults/index.js
var so = (e, t) => e != null && J.hasOwnProp(e, t) ? e[t] : void 0;
function co(e, t, n) {
	if (J.isString(e)) try {
		return (t || JSON.parse)(e), J.trim(e);
	} catch (e) {
		if (e.name !== "SyntaxError") throw e;
	}
	return (n || JSON.stringify)(e);
}
var lo = {
	transitional: qa,
	adapter: [
		"xhr",
		"http",
		"fetch"
	],
	transformRequest: [function(e, t) {
		let n = t.getContentType() || "", r = n.indexOf("application/json") > -1, i = J.isObject(e);
		if (i && J.isHTMLForm(e) && (e = new FormData(e)), J.isFormData(e)) return r ? JSON.stringify(oo(e)) : e;
		if (J.isArrayBuffer(e) || J.isBuffer(e) || J.isStream(e) || J.isFile(e) || J.isBlob(e) || J.isReadableStream(e)) return e;
		if (J.isArrayBufferView(e)) return e.buffer;
		if (J.isURLSearchParams(e)) return t.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
		let a;
		if (i) {
			let t = so(this, "formSerializer");
			if (n.indexOf("application/x-www-form-urlencoded") > -1) return to(e, t).toString();
			if ((a = J.isFileList(e)) || n.indexOf("multipart/form-data") > -1) {
				let n = so(this, "env"), r = n && n.FormData;
				return Ba(a ? { "files[]": e } : e, r && new r(), t);
			}
		}
		return i || r ? (t.setContentType("application/json", !1), co(e)) : e;
	}],
	transformResponse: [function(e) {
		let t = so(this, "transitional") || lo.transitional, n = t && t.forcedJSONParsing, r = so(this, "responseType"), i = r === "json";
		if (J.isResponse(e) || J.isReadableStream(e)) return e;
		if (e && J.isString(e) && (n && !r || i)) {
			let n = !(t && t.silentJSONParsing) && i;
			try {
				return JSON.parse(e, so(this, "parseReviver"));
			} catch (e) {
				if (n) throw e.name === "SyntaxError" ? X.from(e, X.ERR_BAD_RESPONSE, this, null, so(this, "response")) : e;
			}
		}
		return e;
	}],
	timeout: 0,
	xsrfCookieName: "XSRF-TOKEN",
	xsrfHeaderName: "X-XSRF-TOKEN",
	maxContentLength: -1,
	maxBodyLength: -1,
	env: {
		FormData: Z.classes.FormData,
		Blob: Z.classes.Blob
	},
	validateStatus: function(e) {
		return e >= 200 && e < 300;
	},
	headers: { common: {
		Accept: "application/json, text/plain, */*",
		"Content-Type": void 0
	} }
};
J.forEach([
	"delete",
	"get",
	"head",
	"post",
	"put",
	"patch",
	"query"
], (e) => {
	lo.headers[e] = {};
});
//#endregion
//#region node_modules/axios/lib/core/transformData.js
function uo(e, t) {
	let n = this || lo, r = t || n, i = Y.from(r.headers), a = r.data;
	return J.forEach(e, function(e) {
		a = e.call(n, a, i.normalize(), t ? t.status : void 0);
	}), i.normalize(), a;
}
//#endregion
//#region node_modules/axios/lib/cancel/isCancel.js
function fo(e) {
	return !!(e && e.__CANCEL__);
}
//#endregion
//#region node_modules/axios/lib/cancel/CanceledError.js
var po = class extends X {
	constructor(e, t, n) {
		super(e ?? "canceled", X.ERR_CANCELED, t, n), this.name = "CanceledError", this.__CANCEL__ = !0;
	}
};
//#endregion
//#region node_modules/axios/lib/core/settle.js
function mo(e, t, n) {
	let r = n.config.validateStatus;
	!n.status || !r || r(n.status) ? e(n) : t(new X("Request failed with status code " + n.status, n.status >= 400 && n.status < 500 ? X.ERR_BAD_REQUEST : X.ERR_BAD_RESPONSE, n.config, n.request, n));
}
//#endregion
//#region node_modules/axios/lib/helpers/parseProtocol.js
function ho(e) {
	let t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
	return t && t[1] || "";
}
//#endregion
//#region node_modules/axios/lib/helpers/speedometer.js
function go(e, t) {
	e ||= 10;
	let n = Array(e), r = Array(e), i = 0, a = 0, o;
	return t = t === void 0 ? 1e3 : t, function(s) {
		let c = Date.now(), l = r[a];
		o ||= c, n[i] = s, r[i] = c;
		let u = a, d = 0;
		for (; u !== i;) d += n[u++], u %= e;
		if (i = (i + 1) % e, i === a && (a = (a + 1) % e), c - o < t) return;
		let f = l && c - l;
		return f ? Math.round(d * 1e3 / f) : void 0;
	};
}
//#endregion
//#region node_modules/axios/lib/helpers/throttle.js
function _o(e, t) {
	let n = 0, r = 1e3 / t, i, a, o = (t, r = Date.now()) => {
		n = r, i = null, a &&= (clearTimeout(a), null), e(...t);
	};
	return [(...e) => {
		let t = Date.now(), s = t - n;
		s >= r ? o(e, t) : (i = e, a ||= setTimeout(() => {
			a = null, o(i);
		}, r - s));
	}, () => i && o(i)];
}
//#endregion
//#region node_modules/axios/lib/helpers/progressEventReducer.js
var vo = (e, t, n = 3) => {
	let r = 0, i = go(50, 250);
	return _o((n) => {
		if (!n || typeof n.loaded != "number") return;
		let a = n.loaded, o = n.lengthComputable ? n.total : void 0, s = o == null ? a : Math.min(a, o), c = Math.max(0, s - r), l = i(c);
		r = Math.max(r, s), e({
			loaded: s,
			total: o,
			progress: o ? s / o : void 0,
			bytes: c,
			rate: l || void 0,
			estimated: l && o ? (o - s) / l : void 0,
			event: n,
			lengthComputable: o != null,
			[t ? "download" : "upload"]: !0
		});
	}, n);
}, yo = (e, t) => {
	let n = e != null;
	return [(r) => t[0]({
		lengthComputable: n,
		total: e,
		loaded: r
	}), t[1]];
}, bo = (e) => (...t) => J.asap(() => e(...t)), xo = Z.hasStandardBrowserEnv ? ((e, t) => (n) => (n = new URL(n, Z.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(Z.origin), Z.navigator && /(msie|trident)/i.test(Z.navigator.userAgent)) : () => !0, So = Z.hasStandardBrowserEnv ? {
	write(e, t, n, r, i, a, o) {
		if (typeof document > "u") return;
		let s = [`${e}=${encodeURIComponent(t)}`];
		J.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), J.isString(r) && s.push(`path=${r}`), J.isString(i) && s.push(`domain=${i}`), a === !0 && s.push("secure"), J.isString(o) && s.push(`SameSite=${o}`), document.cookie = s.join("; ");
	},
	read(e) {
		if (typeof document > "u") return null;
		let t = document.cookie.split(";");
		for (let n = 0; n < t.length; n++) {
			let r = t[n].replace(/^\s+/, ""), i = r.indexOf("=");
			if (i !== -1 && r.slice(0, i) === e) try {
				return decodeURIComponent(r.slice(i + 1));
			} catch {
				return r.slice(i + 1);
			}
		}
		return null;
	},
	remove(e) {
		this.write(e, "", Date.now() - 864e5, "/");
	}
} : {
	write() {},
	read() {
		return null;
	},
	remove() {}
};
//#endregion
//#region node_modules/axios/lib/helpers/isAbsoluteURL.js
function Co(e) {
	return typeof e == "string" ? /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e) : !1;
}
//#endregion
//#region node_modules/axios/lib/helpers/combineURLs.js
function wo(e, t) {
	return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
//#endregion
//#region node_modules/axios/lib/core/buildFullPath.js
var To = /^https?:(?!\/\/)/i, Eo = /[\t\n\r]/g;
function Do(e) {
	let t = 0;
	for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
	return e.slice(t);
}
function Oo(e) {
	return Do(e).replace(Eo, "");
}
function ko(e, t) {
	if (typeof e == "string" && To.test(Oo(e))) throw new X("Invalid URL: missing \"//\" after protocol", X.ERR_INVALID_URL, t);
}
function Ao(e, t, n, r) {
	ko(t, r);
	let i = !Co(t);
	return e && (i || n === !1) ? (ko(e, r), wo(e, t)) : t;
}
//#endregion
//#region node_modules/axios/lib/core/mergeConfig.js
var jo = (e) => e instanceof Y ? { ...e } : e;
function Mo(e, t) {
	e ||= {}, t ||= {};
	let n = Object.create(null);
	Object.defineProperty(n, "hasOwnProperty", {
		__proto__: null,
		value: Object.prototype.hasOwnProperty,
		enumerable: !1,
		writable: !0,
		configurable: !0
	});
	function r(e, t, n, r) {
		return J.isPlainObject(e) && J.isPlainObject(t) ? J.merge.call({ caseless: r }, e, t) : J.isPlainObject(t) ? J.merge({}, t) : J.isArray(t) ? t.slice() : t;
	}
	function i(e, t, n, i) {
		if (!J.isUndefined(t)) return r(e, t, n, i);
		if (!J.isUndefined(e)) return r(void 0, e, n, i);
	}
	function a(e, t) {
		if (!J.isUndefined(t)) return r(void 0, t);
	}
	function o(e, t) {
		if (!J.isUndefined(t)) return r(void 0, t);
		if (!J.isUndefined(e)) return r(void 0, e);
	}
	function s(n) {
		let r = J.hasOwnProp(t, "transitional") ? t.transitional : void 0;
		if (!J.isUndefined(r)) if (J.isPlainObject(r)) {
			if (J.hasOwnProp(r, n)) return r[n];
		} else return;
		let i = J.hasOwnProp(e, "transitional") ? e.transitional : void 0;
		if (J.isPlainObject(i) && J.hasOwnProp(i, n)) return i[n];
	}
	function c(n, i, a) {
		if (J.hasOwnProp(t, a)) return r(n, i);
		if (J.hasOwnProp(e, a)) return r(void 0, n);
	}
	let l = {
		url: a,
		method: a,
		data: a,
		baseURL: o,
		transformRequest: o,
		transformResponse: o,
		paramsSerializer: o,
		timeout: o,
		timeoutMessage: o,
		withCredentials: o,
		withXSRFToken: o,
		adapter: o,
		responseType: o,
		xsrfCookieName: o,
		xsrfHeaderName: o,
		onUploadProgress: o,
		onDownloadProgress: o,
		decompress: o,
		maxContentLength: o,
		maxBodyLength: o,
		beforeRedirect: o,
		transport: o,
		httpAgent: o,
		httpsAgent: o,
		cancelToken: o,
		socketPath: o,
		allowedSocketPaths: o,
		responseEncoding: o,
		validateStatus: c,
		headers: (e, t, n) => i(jo(e), jo(t), n, !0)
	};
	return J.forEach(Object.keys({
		...e,
		...t
	}), function(r) {
		if (r === "__proto__" || r === "constructor" || r === "prototype") return;
		let a = J.hasOwnProp(l, r) ? l[r] : i, o = a(J.hasOwnProp(e, r) ? e[r] : void 0, J.hasOwnProp(t, r) ? t[r] : void 0, r);
		J.isUndefined(o) && a !== c || (n[r] = o);
	}), J.hasOwnProp(t, "validateStatus") && J.isUndefined(t.validateStatus) && s("validateStatusUndefinedResolves") === !1 && (J.hasOwnProp(e, "validateStatus") ? n.validateStatus = r(void 0, e.validateStatus) : delete n.validateStatus), n;
}
//#endregion
//#region node_modules/axios/lib/helpers/resolveConfig.js
var No = ["content-type", "content-length"];
function Po(e, t, n) {
	if (n !== "content-only") {
		e.set(t);
		return;
	}
	Object.entries(t || {}).forEach(([t, n]) => {
		No.includes(t.toLowerCase()) && e.set(t, n);
	});
}
var Fo = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16)));
function Io(e) {
	let t = Mo({}, e), n = (e) => J.hasOwnProp(t, e) ? t[e] : void 0, r = n("data"), i = n("withXSRFToken"), a = n("xsrfHeaderName"), o = n("xsrfCookieName"), s = n("headers"), c = n("auth"), l = n("baseURL"), u = n("allowAbsoluteUrls"), d = n("url");
	if (t.headers = s = Y.from(s), t.url = Ga(Ao(l, d, u, t), n("params"), n("paramsSerializer")), c) {
		let t = J.getSafeProp(c, "username") || "", n = J.getSafeProp(c, "password") || "";
		try {
			s.set("Authorization", "Basic " + btoa(t + ":" + (n ? Fo(n) : "")));
		} catch (t) {
			throw X.from(t, X.ERR_BAD_OPTION_VALUE, e);
		}
	}
	if (J.isFormData(r) && (Z.hasStandardBrowserEnv || Z.hasStandardBrowserWebWorkerEnv || J.isReactNative(r) ? s.setContentType(void 0) : J.isFunction(r.getHeaders) && Po(s, r.getHeaders(), n("formDataHeaderPolicy"))), Z.hasStandardBrowserEnv && (J.isFunction(i) && (i = i(t)), i === !0 || i == null && xo(t.url))) {
		let e = a && o && So.read(o);
		e && s.set(a, e);
	}
	return t;
}
var Lo = typeof XMLHttpRequest < "u" && function(e) {
	return new Promise(function(t, n) {
		let r = Io(e), i = r.data, a = Y.from(r.headers).normalize(), { responseType: o, onUploadProgress: s, onDownloadProgress: c } = r, l, u, d, f, p;
		function m() {
			f && f(), p && p(), r.cancelToken && r.cancelToken.unsubscribe(l), r.signal && r.signal.removeEventListener("abort", l);
		}
		let h = new XMLHttpRequest();
		h.open(r.method.toUpperCase(), r.url, !0), h.timeout = r.timeout;
		function g() {
			if (!h) return;
			let r = Y.from("getAllResponseHeaders" in h && h.getAllResponseHeaders());
			mo(function(e) {
				t(e), m();
			}, function(e) {
				n(e), m();
			}, {
				data: !o || o === "text" || o === "json" ? h.responseText : h.response,
				status: h.status,
				statusText: h.statusText,
				headers: r,
				config: e,
				request: h
			}), h = null;
		}
		"onloadend" in h ? h.onloadend = g : h.onreadystatechange = function() {
			!h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.startsWith("file:")) || setTimeout(g);
		}, h.onabort = function() {
			h &&= (n(new X("Request aborted", X.ECONNABORTED, e, h)), m(), null);
		}, h.onerror = function(t) {
			let r = new X(t && t.message ? t.message : "Network Error", X.ERR_NETWORK, e, h);
			r.event = t || null, n(r), m(), h = null;
		}, h.ontimeout = function() {
			let t = r.timeout ? "timeout of " + r.timeout + "ms exceeded" : "timeout exceeded", i = r.transitional || qa;
			r.timeoutErrorMessage && (t = r.timeoutErrorMessage), n(new X(t, i.clarifyTimeoutError ? X.ETIMEDOUT : X.ECONNABORTED, e, h)), m(), h = null;
		}, i === void 0 && a.setContentType(null), "setRequestHeader" in h && J.forEach(Ca(a), function(e, t) {
			h.setRequestHeader(t, e);
		}), J.isUndefined(r.withCredentials) || (h.withCredentials = !!r.withCredentials), o && o !== "json" && (h.responseType = r.responseType), c && ([d, p] = vo(c, !0), h.addEventListener("progress", d)), s && h.upload && ([u, f] = vo(s), h.upload.addEventListener("progress", u), h.upload.addEventListener("loadend", f)), (r.cancelToken || r.signal) && (l = (t) => {
			h &&= (n(!t || t.type ? new po(null, e, h) : t), h.abort(), m(), null);
		}, r.cancelToken && r.cancelToken.subscribe(l), r.signal && (r.signal.aborted ? l() : r.signal.addEventListener("abort", l)));
		let _ = ho(r.url);
		if (_ && !Z.protocols.includes(_)) {
			n(new X("Unsupported protocol " + _ + ":", X.ERR_BAD_REQUEST, e)), m();
			return;
		}
		h.send(i || null);
	});
}, Ro = (e, t) => {
	if (e = e ? e.filter(Boolean) : [], !t && !e.length) return;
	let n = new AbortController(), r = !1, i = function(e) {
		if (!r) {
			r = !0, o();
			let t = e instanceof Error ? e : this.reason;
			n.abort(t instanceof X ? t : new po(t instanceof Error ? t.message : t));
		}
	}, a = t && setTimeout(() => {
		a = null, i(new X(`timeout of ${t}ms exceeded`, X.ETIMEDOUT));
	}, t), o = () => {
		e &&= (a && clearTimeout(a), a = null, e.forEach((e) => {
			e.unsubscribe ? e.unsubscribe(i) : e.removeEventListener("abort", i);
		}), null);
	};
	e.forEach((e) => e.addEventListener("abort", i, { once: !0 }));
	let { signal: s } = n;
	return s.unsubscribe = () => J.asap(o), s;
}, zo = function* (e, t) {
	let n = e.byteLength;
	if (!t || n < t) {
		yield e;
		return;
	}
	let r = 0, i;
	for (; r < n;) i = r + t, yield e.slice(r, i), r = i;
}, Bo = async function* (e, t) {
	for await (let n of Vo(e)) yield* zo(n, t);
}, Vo = async function* (e) {
	if (e[Symbol.asyncIterator]) {
		yield* e;
		return;
	}
	let t = e.getReader();
	try {
		for (;;) {
			let { done: e, value: n } = await t.read();
			if (e) break;
			yield n;
		}
	} finally {
		await t.cancel();
	}
}, Ho = (e, t, n, r) => {
	let i = Bo(e, t), a = 0, o, s = (e) => {
		o || (o = !0, r && r(e));
	};
	return new ReadableStream({
		async pull(e) {
			try {
				let { done: t, value: r } = await i.next();
				if (t) {
					s(), e.close();
					return;
				}
				let o = r.byteLength;
				n && n(a += o), e.enqueue(new Uint8Array(r));
			} catch (e) {
				throw s(e), e;
			}
		},
		cancel(e) {
			return s(e), i.return();
		}
	}, { highWaterMark: 2 });
}, Uo = (e) => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102, Wo = (e, t, n) => t + 2 < n && Uo(e.charCodeAt(t + 1)) && Uo(e.charCodeAt(t + 2));
function Go(e) {
	if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
	let t = e.indexOf(",");
	if (t < 0) return 0;
	let n = e.slice(5, t), r = e.slice(t + 1);
	if (/;base64/i.test(n)) {
		let e = r.length, t = r.length;
		for (let n = 0; n < t; n++) if (r.charCodeAt(n) === 37 && n + 2 < t) {
			let t = r.charCodeAt(n + 1), i = r.charCodeAt(n + 2);
			Uo(t) && Uo(i) && (e -= 2, n += 2);
		}
		let n = 0, i = t - 1, a = (e) => e >= 2 && r.charCodeAt(e - 2) === 37 && r.charCodeAt(e - 1) === 51 && (r.charCodeAt(e) === 68 || r.charCodeAt(e) === 100);
		i >= 0 && (r.charCodeAt(i) === 61 ? (n++, i--) : a(i) && (n++, i -= 3)), n === 1 && i >= 0 && (r.charCodeAt(i) === 61 || a(i)) && n++;
		let o = Math.floor(e / 4) * 3 - (n || 0);
		return o > 0 ? o : 0;
	}
	let i = 0;
	for (let e = 0, t = r.length; e < t; e++) {
		let n = r.charCodeAt(e);
		if (n === 37 && Wo(r, e, t)) i += 1, e += 2;
		else if (n < 128) i += 1;
		else if (n < 2048) i += 2;
		else if (n >= 55296 && n <= 56319 && e + 1 < t) {
			let t = r.charCodeAt(e + 1);
			t >= 56320 && t <= 57343 ? (i += 4, e++) : i += 3;
		} else i += 3;
	}
	return i;
}
//#endregion
//#region node_modules/axios/lib/env/data.js
var Ko = "1.18.1", qo = 64 * 1024, { isFunction: Jo } = J, Yo = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))), Xo = (e) => {
	if (!J.isString(e)) return e;
	try {
		return decodeURIComponent(e);
	} catch {
		return e;
	}
}, Zo = (e, ...t) => {
	try {
		return !!e(...t);
	} catch {
		return !1;
	}
}, Qo = (e) => {
	let t = e.indexOf("://"), n = e;
	return t !== -1 && (n = n.slice(t + 3)), n.includes("@") || n.includes(":");
}, $o = (e) => {
	let t = J.global !== void 0 && J.global !== null ? J.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
	e = J.merge.call({ skipUndefined: !0 }, {
		Request: t.Request,
		Response: t.Response
	}, e);
	let { fetch: i, Request: a, Response: o } = e, s = i ? Jo(i) : typeof fetch == "function", c = Jo(a), l = Jo(o);
	if (!s) return !1;
	let u = s && Jo(n), d = s && (typeof r == "function" ? ((e) => (t) => e.encode(t))(new r()) : async (e) => new Uint8Array(await new a(e).arrayBuffer())), f = c && u && Zo(() => {
		let e = !1, t = new a(Z.origin, {
			body: new n(),
			method: "POST",
			get duplex() {
				return e = !0, "half";
			}
		}), r = t.headers.has("Content-Type");
		return t.body != null && t.body.cancel(), e && !r;
	}), p = l && u && Zo(() => J.isReadableStream(new o("").body)), m = { stream: p && ((e) => e.body) };
	s && [
		"text",
		"arrayBuffer",
		"blob",
		"formData",
		"stream"
	].forEach((e) => {
		!m[e] && (m[e] = (t, n) => {
			let r = t && t[e];
			if (r) return r.call(t);
			throw new X(`Response type '${e}' is not supported`, X.ERR_NOT_SUPPORT, n);
		});
	});
	let h = async (e) => {
		if (e == null) return 0;
		if (J.isBlob(e)) return e.size;
		if (J.isSpecCompliantForm(e)) return (await new a(Z.origin, {
			method: "POST",
			body: e
		}).arrayBuffer()).byteLength;
		if (J.isArrayBufferView(e) || J.isArrayBuffer(e)) return e.byteLength;
		if (J.isURLSearchParams(e) && (e += ""), J.isString(e)) return (await d(e)).byteLength;
	}, g = async (e, t) => J.toFiniteNumber(e.getContentLength()) ?? h(t);
	return async (e) => {
		let { url: t, method: n, data: s, signal: l, cancelToken: d, timeout: _, onDownloadProgress: v, onUploadProgress: y, responseType: b, headers: x, withCredentials: S = "same-origin", fetchOptions: C, maxContentLength: w, maxBodyLength: T } = Io(e), E = J.isNumber(w) && w > -1, ee = J.isNumber(T) && T > -1, te = (t) => J.hasOwnProp(e, t) ? e[t] : void 0, ne = i || fetch;
		b = b ? (b + "").toLowerCase() : "text";
		let D = Ro([l, d && d.toAbortSignal()], _), O = null, k = D && D.unsubscribe && (() => {
			D.unsubscribe();
		}), re, ie = null, ae = () => new X("Request body larger than maxBodyLength limit", X.ERR_BAD_REQUEST, e, O);
		try {
			let i, l = te("auth");
			if (l && (i = {
				username: J.getSafeProp(l, "username") || "",
				password: J.getSafeProp(l, "password") || ""
			}), Qo(t)) {
				let e = new URL(t, Z.origin);
				!i && (e.username || e.password) && (i = {
					username: Xo(e.username),
					password: Xo(e.password)
				}), (e.username || e.password) && (e.username = "", e.password = "", t = e.href);
			}
			if (i && (x.delete("authorization"), x.set("Authorization", "Basic " + btoa(Yo((i.username || "") + ":" + (i.password || ""))))), E && typeof t == "string" && t.startsWith("data:") && Go(t) > w) throw new X("maxContentLength size of " + w + " exceeded", X.ERR_BAD_RESPONSE, e, O);
			if (ee && n !== "get" && n !== "head") {
				let e = await h(s);
				if (typeof e == "number" && isFinite(e) && (re = e, e > T)) throw ae();
			}
			let d = ee && (J.isReadableStream(s) || J.isStream(s)), _ = (e, t, n) => Ho(e, qo, (e) => {
				if (ee && e > T) throw ie = ae();
				t && t(e);
			}, n);
			if (f && n !== "get" && n !== "head" && (y || d)) {
				if (re ??= await g(x, s), re !== 0 || d) {
					let e = new a(t, {
						method: "POST",
						body: s,
						duplex: "half"
					}), n;
					if (J.isFormData(s) && (n = e.headers.get("content-type")) && x.setContentType(n), e.body) {
						let [t, n] = y && yo(re, vo(bo(y))) || [];
						s = _(e.body, t, n);
					}
				}
			} else if (d && !c && u && n !== "get" && n !== "head") s = _(s);
			else if (d && c && !f && n !== "get" && n !== "head") throw new X("Stream request bodies are not supported by the current fetch implementation", X.ERR_NOT_SUPPORT, e, O);
			J.isString(S) || (S = S ? "include" : "omit");
			let oe = c && "credentials" in a.prototype;
			if (J.isFormData(s)) {
				let e = x.getContentType();
				e && /^multipart\/form-data/i.test(e) && !/boundary=/i.test(e) && x.delete("content-type");
			}
			x.set("User-Agent", "axios/" + Ko, !1);
			let se = {
				...C,
				signal: D,
				method: n.toUpperCase(),
				headers: Ca(x.normalize()),
				body: s,
				duplex: "half",
				credentials: oe ? S : void 0
			};
			O = c && new a(t, se);
			let A = await (c ? ne(O, C) : ne(t, se)), ce = Y.from(A.headers);
			if (E) {
				let t = J.toFiniteNumber(ce.getContentLength());
				if (t != null && t > w) throw new X("maxContentLength size of " + w + " exceeded", X.ERR_BAD_RESPONSE, e, O);
			}
			let le = p && (b === "stream" || b === "response");
			if (p && A.body && (v || E || le && k)) {
				let t = {};
				[
					"status",
					"statusText",
					"headers"
				].forEach((e) => {
					t[e] = A[e];
				});
				let n = J.toFiniteNumber(ce.getContentLength()), [r, i] = v && yo(n, vo(bo(v), !0)) || [], a = 0;
				A = new o(Ho(A.body, qo, (t) => {
					if (E && (a = t, a > w)) throw new X("maxContentLength size of " + w + " exceeded", X.ERR_BAD_RESPONSE, e, O);
					r && r(t);
				}, () => {
					i && i(), k && k();
				}), t);
			}
			b ||= "text";
			let j = await m[J.findKey(m, b) || "text"](A, e);
			if (E && !p && !le) {
				let t;
				if (j != null && (typeof j.byteLength == "number" ? t = j.byteLength : typeof j.size == "number" ? t = j.size : typeof j == "string" && (t = typeof r == "function" ? new r().encode(j).byteLength : j.length)), typeof t == "number" && t > w) throw new X("maxContentLength size of " + w + " exceeded", X.ERR_BAD_RESPONSE, e, O);
			}
			return !le && k && k(), await new Promise((t, n) => {
				mo(t, n, {
					data: j,
					headers: Y.from(A.headers),
					status: A.status,
					statusText: A.statusText,
					config: e,
					request: O
				});
			});
		} catch (t) {
			if (k && k(), D && D.aborted && D.reason instanceof X) {
				let n = D.reason;
				throw n.config = e, O && (n.request = O), t !== n && Object.defineProperty(n, "cause", {
					__proto__: null,
					value: t,
					writable: !0,
					enumerable: !1,
					configurable: !0
				}), n;
			}
			if (ie) throw O && !ie.request && (ie.request = O), ie;
			if (t instanceof X) throw O && !t.request && (t.request = O), t;
			if (t && t.name === "TypeError" && /Load failed|fetch/i.test(t.message)) {
				let n = new X("Network Error", X.ERR_NETWORK, e, O, t && t.response);
				throw Object.defineProperty(n, "cause", {
					__proto__: null,
					value: t.cause || t,
					writable: !0,
					enumerable: !1,
					configurable: !0
				}), n;
			}
			throw X.from(t, t && t.code, e, O, t && t.response);
		}
	};
}, es = /* @__PURE__ */ new Map(), ts = (e) => {
	let t = e && e.env || {}, { fetch: n, Request: r, Response: i } = t, a = [
		r,
		i,
		n
	], o = a.length, s, c, l = es;
	for (; o--;) s = a[o], c = l.get(s), c === void 0 && l.set(s, c = o ? /* @__PURE__ */ new Map() : $o(t)), l = c;
	return c;
};
ts();
//#endregion
//#region node_modules/axios/lib/adapters/adapters.js
var ns = {
	http: null,
	xhr: Lo,
	fetch: { get: ts }
};
J.forEach(ns, (e, t) => {
	if (e) {
		try {
			Object.defineProperty(e, "name", {
				__proto__: null,
				value: t
			});
		} catch {}
		Object.defineProperty(e, "adapterName", {
			__proto__: null,
			value: t
		});
	}
});
var rs = (e) => `- ${e}`, is = (e) => J.isFunction(e) || e === null || e === !1;
function as(e, t) {
	e = J.isArray(e) ? e : [e];
	let { length: n } = e, r, i, a = {};
	for (let o = 0; o < n; o++) {
		r = e[o];
		let n;
		if (i = r, !is(r) && (i = ns[(n = String(r)).toLowerCase()], i === void 0)) throw new X(`Unknown adapter '${n}'`);
		if (i && (J.isFunction(i) || (i = i.get(t)))) break;
		a[n || "#" + o] = i;
	}
	if (!i) {
		let e = Object.entries(a).map(([e, t]) => `adapter ${e} ` + (t === !1 ? "is not supported by the environment" : "is not available in the build"));
		throw new X("There is no suitable adapter to dispatch the request " + (n ? e.length > 1 ? "since :\n" + e.map(rs).join("\n") : " " + rs(e[0]) : "as no adapter specified"), X.ERR_NOT_SUPPORT);
	}
	return i;
}
var os = {
	getAdapter: as,
	adapters: ns
};
//#endregion
//#region node_modules/axios/lib/core/dispatchRequest.js
function ss(e) {
	if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new po(null, e);
}
function cs(e) {
	return ss(e), e.headers = Y.from(e.headers), e.data = uo.call(e, e.transformRequest), [
		"post",
		"put",
		"patch"
	].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), os.getAdapter(e.adapter || lo.adapter, e)(e).then(function(t) {
		ss(e), e.response = t;
		try {
			t.data = uo.call(e, e.transformResponse, t);
		} finally {
			delete e.response;
		}
		return t.headers = Y.from(t.headers), t;
	}, function(t) {
		if (!fo(t) && (ss(e), t && t.response)) {
			e.response = t.response;
			try {
				t.response.data = uo.call(e, e.transformResponse, t.response);
			} finally {
				delete e.response;
			}
			t.response.headers = Y.from(t.response.headers);
		}
		return Promise.reject(t);
	});
}
//#endregion
//#region node_modules/axios/lib/helpers/validator.js
var ls = {};
[
	"object",
	"boolean",
	"number",
	"function",
	"string",
	"symbol"
].forEach((e, t) => {
	ls[e] = function(n) {
		return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
	};
});
var us = {};
ls.transitional = function(e, t, n) {
	function r(e, t) {
		return "[Axios v" + Ko + "] Transitional option '" + e + "'" + t + (n ? ". " + n : "");
	}
	return (n, i, a) => {
		if (e === !1) throw new X(r(i, " has been removed" + (t ? " in " + t : "")), X.ERR_DEPRECATED);
		return t && !us[i] && (us[i] = !0, console.warn(r(i, " has been deprecated since v" + t + " and will be removed in the near future"))), e ? e(n, i, a) : !0;
	};
}, ls.spelling = function(e) {
	return (t, n) => (console.warn(`${n} is likely a misspelling of ${e}`), !0);
};
function ds(e, t, n) {
	if (typeof e != "object" || !e) throw new X("options must be an object", X.ERR_BAD_OPTION_VALUE);
	let r = Object.keys(e), i = r.length;
	for (; i-- > 0;) {
		let a = r[i], o = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
		if (o) {
			let t = e[a], n = t === void 0 || o(t, a, e);
			if (n !== !0) throw new X("option " + a + " must be " + n, X.ERR_BAD_OPTION_VALUE);
			continue;
		}
		if (n !== !0) throw new X("Unknown option " + a, X.ERR_BAD_OPTION);
	}
}
var fs = {
	assertOptions: ds,
	validators: ls
}, Q = fs.validators, ps = class {
	constructor(e) {
		this.defaults = e || {}, this.interceptors = {
			request: new Ka(),
			response: new Ka()
		};
	}
	async request(e, t) {
		try {
			return await this._request(e, t);
		} catch (e) {
			if (e instanceof Error) {
				let t = {};
				Error.captureStackTrace ? Error.captureStackTrace(t) : t = /* @__PURE__ */ Error();
				let n = (() => {
					if (!t.stack) return "";
					let e = t.stack.indexOf("\n");
					return e === -1 ? "" : t.stack.slice(e + 1);
				})();
				try {
					if (!e.stack) e.stack = n;
					else if (n) {
						let t = n.indexOf("\n"), r = t === -1 ? -1 : n.indexOf("\n", t + 1), i = r === -1 ? "" : n.slice(r + 1);
						String(e.stack).endsWith(i) || (e.stack += "\n" + n);
					}
				} catch {}
			}
			throw e;
		}
	}
	_request(e, t) {
		typeof e == "string" ? (t ||= {}, t.url = e) : t = e || {}, t = Mo(this.defaults, t);
		let { transitional: n, paramsSerializer: r, headers: i } = t;
		n !== void 0 && fs.assertOptions(n, {
			silentJSONParsing: Q.transitional(Q.boolean),
			forcedJSONParsing: Q.transitional(Q.boolean),
			clarifyTimeoutError: Q.transitional(Q.boolean),
			legacyInterceptorReqResOrdering: Q.transitional(Q.boolean),
			advertiseZstdAcceptEncoding: Q.transitional(Q.boolean),
			validateStatusUndefinedResolves: Q.transitional(Q.boolean)
		}, !1), r != null && (J.isFunction(r) ? t.paramsSerializer = { serialize: r } : fs.assertOptions(r, {
			encode: Q.function,
			serialize: Q.function
		}, !0)), t.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls === void 0 ? t.allowAbsoluteUrls = !0 : t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls), fs.assertOptions(t, {
			baseUrl: Q.spelling("baseURL"),
			withXsrfToken: Q.spelling("withXSRFToken")
		}, !0), t.method = (t.method || this.defaults.method || "get").toLowerCase();
		let a = i && J.merge(i.common, i[t.method]);
		i && J.forEach([
			"delete",
			"get",
			"head",
			"post",
			"put",
			"patch",
			"query",
			"common"
		], (e) => {
			delete i[e];
		}), t.headers = Y.concat(a, i);
		let o = [], s = !0;
		this.interceptors.request.forEach(function(e) {
			if (typeof e.runWhen == "function" && e.runWhen(t) === !1) return;
			s &&= e.synchronous;
			let n = t.transitional || qa;
			n && n.legacyInterceptorReqResOrdering ? o.unshift(e.fulfilled, e.rejected) : o.push(e.fulfilled, e.rejected);
		});
		let c = [];
		this.interceptors.response.forEach(function(e) {
			c.push(e.fulfilled, e.rejected);
		});
		let l, u = 0, d;
		if (!s) {
			let e = [cs.bind(this), void 0];
			for (e.unshift(...o), e.push(...c), d = e.length, l = Promise.resolve(t); u < d;) l = l.then(e[u++], e[u++]);
			return l;
		}
		d = o.length;
		let f = t;
		for (; u < d;) {
			let e = o[u++], t = o[u++];
			try {
				f = e(f);
			} catch (e) {
				t.call(this, e);
				break;
			}
		}
		try {
			l = cs.call(this, f);
		} catch (e) {
			return Promise.reject(e);
		}
		for (u = 0, d = c.length; u < d;) l = l.then(c[u++], c[u++]);
		return l;
	}
	getUri(e) {
		return e = Mo(this.defaults, e), Ga(Ao(e.baseURL, e.url, e.allowAbsoluteUrls, e), e.params, e.paramsSerializer);
	}
};
J.forEach([
	"delete",
	"get",
	"head",
	"options"
], function(e) {
	ps.prototype[e] = function(t, n) {
		return this.request(Mo(n || {}, {
			method: e,
			url: t,
			data: n && J.hasOwnProp(n, "data") ? n.data : void 0
		}));
	};
}), J.forEach([
	"post",
	"put",
	"patch",
	"query"
], function(e) {
	function t(t) {
		return function(n, r, i) {
			return this.request(Mo(i || {}, {
				method: e,
				headers: t ? { "Content-Type": "multipart/form-data" } : {},
				url: n,
				data: r
			}));
		};
	}
	ps.prototype[e] = t(), e !== "query" && (ps.prototype[e + "Form"] = t(!0));
});
//#endregion
//#region node_modules/axios/lib/cancel/CancelToken.js
var ms = class e {
	constructor(e) {
		if (typeof e != "function") throw TypeError("executor must be a function.");
		let t;
		this.promise = new Promise(function(e) {
			t = e;
		});
		let n = this;
		this.promise.then((e) => {
			if (!n._listeners) return;
			let t = n._listeners.length;
			for (; t-- > 0;) n._listeners[t](e);
			n._listeners = null;
		}), this.promise.then = (e) => {
			let t, r = new Promise((e) => {
				n.subscribe(e), t = e;
			}).then(e);
			return r.cancel = function() {
				n.unsubscribe(t);
			}, r;
		}, e(function(e, r, i) {
			n.reason || (n.reason = new po(e, r, i), t(n.reason));
		});
	}
	throwIfRequested() {
		if (this.reason) throw this.reason;
	}
	subscribe(e) {
		if (this.reason) {
			e(this.reason);
			return;
		}
		this._listeners ? this._listeners.push(e) : this._listeners = [e];
	}
	unsubscribe(e) {
		if (!this._listeners) return;
		let t = this._listeners.indexOf(e);
		t !== -1 && this._listeners.splice(t, 1);
	}
	toAbortSignal() {
		let e = new AbortController(), t = (t) => {
			e.abort(t);
		};
		return this.subscribe(t), e.signal.unsubscribe = () => this.unsubscribe(t), e.signal;
	}
	static source() {
		let t;
		return {
			token: new e(function(e) {
				t = e;
			}),
			cancel: t
		};
	}
};
//#endregion
//#region node_modules/axios/lib/helpers/spread.js
function hs(e) {
	return function(t) {
		return e.apply(null, t);
	};
}
//#endregion
//#region node_modules/axios/lib/helpers/isAxiosError.js
function gs(e) {
	return J.isObject(e) && e.isAxiosError === !0;
}
//#endregion
//#region node_modules/axios/lib/helpers/HttpStatusCode.js
var _s = {
	Continue: 100,
	SwitchingProtocols: 101,
	Processing: 102,
	EarlyHints: 103,
	Ok: 200,
	Created: 201,
	Accepted: 202,
	NonAuthoritativeInformation: 203,
	NoContent: 204,
	ResetContent: 205,
	PartialContent: 206,
	MultiStatus: 207,
	AlreadyReported: 208,
	ImUsed: 226,
	MultipleChoices: 300,
	MovedPermanently: 301,
	Found: 302,
	SeeOther: 303,
	NotModified: 304,
	UseProxy: 305,
	Unused: 306,
	TemporaryRedirect: 307,
	PermanentRedirect: 308,
	BadRequest: 400,
	Unauthorized: 401,
	PaymentRequired: 402,
	Forbidden: 403,
	NotFound: 404,
	MethodNotAllowed: 405,
	NotAcceptable: 406,
	ProxyAuthenticationRequired: 407,
	RequestTimeout: 408,
	Conflict: 409,
	Gone: 410,
	LengthRequired: 411,
	PreconditionFailed: 412,
	PayloadTooLarge: 413,
	UriTooLong: 414,
	UnsupportedMediaType: 415,
	RangeNotSatisfiable: 416,
	ExpectationFailed: 417,
	ImATeapot: 418,
	MisdirectedRequest: 421,
	UnprocessableEntity: 422,
	Locked: 423,
	FailedDependency: 424,
	TooEarly: 425,
	UpgradeRequired: 426,
	PreconditionRequired: 428,
	TooManyRequests: 429,
	RequestHeaderFieldsTooLarge: 431,
	UnavailableForLegalReasons: 451,
	InternalServerError: 500,
	NotImplemented: 501,
	BadGateway: 502,
	ServiceUnavailable: 503,
	GatewayTimeout: 504,
	HttpVersionNotSupported: 505,
	VariantAlsoNegotiates: 506,
	InsufficientStorage: 507,
	LoopDetected: 508,
	NotExtended: 510,
	NetworkAuthenticationRequired: 511,
	WebServerIsDown: 521,
	ConnectionTimedOut: 522,
	OriginIsUnreachable: 523,
	TimeoutOccurred: 524,
	SslHandshakeFailed: 525,
	InvalidSslCertificate: 526
};
Object.entries(_s).forEach(([e, t]) => {
	_s[t] = e;
});
//#endregion
//#region node_modules/axios/lib/axios.js
function vs(e) {
	let t = new ps(e), n = ri(ps.prototype.request, t);
	return J.extend(n, ps.prototype, t, { allOwnKeys: !0 }), J.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(t) {
		return vs(Mo(e, t));
	}, n;
}
var $ = vs(lo);
$.Axios = ps, $.CanceledError = po, $.CancelToken = ms, $.isCancel = fo, $.VERSION = Ko, $.toFormData = Ba, $.AxiosError = X, $.Cancel = $.CanceledError, $.all = function(e) {
	return Promise.all(e);
}, $.spread = hs, $.isAxiosError = gs, $.mergeConfig = Mo, $.AxiosHeaders = Y, $.formToJSON = (e) => oo(J.isHTMLForm(e) ? new FormData(e) : e), $.getAdapter = os.getAdapter, $.HttpStatusCode = _s, $.default = $, $.create({ baseURL: Xn }).interceptors.request.use((e) => {
	let t = localStorage.getItem("bs_token");
	return t && (e.headers.Authorization = `Bearer ${t}`), e;
});
//#endregion
//#region src/context/AuthContext.jsx
var ys = i(null), bs = () => a(ys), xs = [
	{
		to: "/admin/dashboard",
		label: "Dashboard",
		icon: qn
	},
	{
		to: "/admin/add-news",
		label: "Add News",
		icon: Gn
	},
	{
		to: "/admin/manage-news",
		label: "Manage News",
		icon: Yn
	}
];
function Ss() {
	let { logout: n, user: r } = bs(), i = Qe();
	return /* @__PURE__ */ t("aside", {
		className: "bg-[#0B1F3A] p-4 text-white lg:min-h-screen lg:w-72",
		children: [
			/* @__PURE__ */ t("div", {
				className: "mb-8",
				children: [/* @__PURE__ */ e("h1", {
					className: "font-serif text-2xl font-black text-[#D4AF37]",
					children: "Bharata Swathanthram"
				}), /* @__PURE__ */ e("p", {
					className: "mt-1 text-xs text-slate-300",
					children: r?.email
				})]
			}),
			/* @__PURE__ */ e("nav", {
				className: "flex gap-2 overflow-x-auto lg:flex-col",
				children: xs.map(({ to: n, label: r, icon: i }) => /* @__PURE__ */ t(dn, {
					to: n,
					className: ({ isActive: e }) => `flex items-center gap-3 px-4 py-3 text-sm font-semibold ${e ? "bg-[#D4AF37] text-[#0B1F3A]" : "text-white hover:bg-white/10"}`,
					children: [/* @__PURE__ */ e(i, {}), r]
				}, n))
			}),
			/* @__PURE__ */ t("button", {
				type: "button",
				onClick: () => {
					n(), i("/admin/login");
				},
				className: "mt-6 flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10",
				children: [/* @__PURE__ */ e(Kn, {}), "Logout"]
			})
		]
	});
}
//#endregion
//#region src/components/admin/DashboardCard.jsx
function Cs({ title: n, value: r, icon: i }) {
	return /* @__PURE__ */ e("div", {
		className: "border border-slate-200 bg-white p-5 shadow-sm",
		children: /* @__PURE__ */ t("div", {
			className: "flex items-center justify-between gap-4",
			children: [/* @__PURE__ */ t("div", { children: [/* @__PURE__ */ e("p", {
				className: "text-sm font-semibold text-slate-500",
				children: n
			}), /* @__PURE__ */ e("p", {
				className: "mt-2 text-3xl font-black text-[#0B1F3A]",
				children: r
			})] }), i && /* @__PURE__ */ e("div", {
				className: "flex h-12 w-12 items-center justify-center bg-[#D4AF37]/15 text-2xl text-[#0B1F3A]",
				children: /* @__PURE__ */ e(i, {})
			})]
		})
	});
}
//#endregion
//#region src/components/admin/NewsForm.jsx
var ws = 180, Ts = 400;
function Es({ current: e, max: n }) {
	let r = e / n;
	return /* @__PURE__ */ t("p", {
		style: {
			color: r >= 1 ? "#b91c1c" : r >= .85 ? "#d97706" : "#64748b",
			fontSize: "11px",
			textAlign: "right",
			margin: "4px 0 0"
		},
		children: [
			e,
			" / ",
			n
		]
	});
}
var Ds = {
	title: "",
	category: Zn[0],
	description: "",
	content: "",
	images: []
};
function Os({ value: n, onChange: r }) {
	let i = c(null);
	o(() => {
		i.current && document.activeElement !== i.current && (i.current.innerHTML = n || "");
	}, [n]);
	let a = (e) => {
		i.current?.focus(), document.execCommand(e, !1, null), r(i.current?.innerHTML || "");
	};
	return /* @__PURE__ */ t("div", {
		className: "overflow-hidden border border-slate-300 bg-white",
		children: [/* @__PURE__ */ t("div", {
			className: "flex flex-wrap gap-1 border-b border-slate-200 bg-slate-50 p-2",
			children: [
				/* @__PURE__ */ e("button", {
					type: "button",
					className: "editor-btn",
					onClick: () => a("bold"),
					title: "Bold",
					children: "B"
				}),
				/* @__PURE__ */ e("button", {
					type: "button",
					className: "editor-btn italic",
					onClick: () => a("italic"),
					title: "Italic",
					children: "I"
				}),
				/* @__PURE__ */ e("button", {
					type: "button",
					className: "editor-btn",
					onClick: () => a("insertUnorderedList"),
					title: "Bullet list",
					children: "•"
				}),
				/* @__PURE__ */ e("button", {
					type: "button",
					className: "editor-btn",
					onClick: () => a("insertOrderedList"),
					title: "Numbered list",
					children: "1."
				})
			]
		}), /* @__PURE__ */ e("div", {
			ref: i,
			contentEditable: !0,
			className: "min-h-60 p-4 leading-7 outline-none",
			onInput: (e) => r(e.currentTarget.innerHTML),
			suppressContentEditableWarning: !0
		})]
	});
}
function ks({ initialData: n, onSubmit: r, loading: i }) {
	let [a, o] = l(() => ({
		...Ds,
		...n
	})), [c, u] = l(!1), d = s(() => Array.from(a.images || []).map((e) => URL.createObjectURL(e)), [a.images]), f = (e) => {
		let { name: t, value: n, files: r } = e.target;
		o((e) => ({
			...e,
			[t]: r || n
		}));
	};
	return /* @__PURE__ */ t("div", {
		className: "grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]",
		children: [/* @__PURE__ */ t("form", {
			onSubmit: async (e) => {
				e.preventDefault();
				let t = a.title.trim().length, n = a.description.trim().length;
				if (t > ws) {
					Xr.error(`Title is too long (${t}/${ws} characters). Please shorten it.`);
					return;
				}
				if (n > Ts) {
					Xr.error(`Short description is too long (${n}/${Ts} characters). Please shorten it.`);
					return;
				}
				if (!(a.content || "").replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim()) {
					Xr.error("Full content is required");
					return;
				}
				let i = new FormData();
				i.append("title", a.title), i.append("category", a.category), i.append("description", a.description), i.append("content", a.content), i.append("status", "published"), Array.from(a.images || []).forEach((e) => i.append("images", e)), await r(i), o(Ds);
			},
			className: "space-y-5 bg-white p-5 shadow-sm",
			children: [
				/* @__PURE__ */ t("div", {
					className: "grid gap-4 md:grid-cols-2",
					children: [/* @__PURE__ */ t("div", { children: [/* @__PURE__ */ t("label", {
						className: "block",
						children: [/* @__PURE__ */ e("span", {
							className: "label",
							children: "Title"
						}), /* @__PURE__ */ e("input", {
							required: !0,
							name: "title",
							value: a.title,
							onChange: f,
							className: "input"
						})]
					}), /* @__PURE__ */ e(Es, {
						current: a.title.trim().length,
						max: ws
					})] }), /* @__PURE__ */ t("label", {
						className: "block",
						children: [/* @__PURE__ */ e("span", {
							className: "label",
							children: "Category"
						}), /* @__PURE__ */ e("select", {
							required: !0,
							name: "category",
							value: a.category,
							onChange: f,
							className: "input",
							children: Zn.map((t) => /* @__PURE__ */ e("option", { children: t }, t))
						})]
					})]
				}),
				/* @__PURE__ */ t("div", { children: [/* @__PURE__ */ t("label", {
					className: "block",
					children: [/* @__PURE__ */ e("span", {
						className: "label",
						children: "Short description"
					}), /* @__PURE__ */ e("textarea", {
						required: !0,
						name: "description",
						value: a.description,
						onChange: f,
						className: "input min-h-24"
					})]
				}), /* @__PURE__ */ e(Es, {
					current: a.description.trim().length,
					max: Ts
				})] }),
				/* @__PURE__ */ t("label", {
					className: "block",
					children: [/* @__PURE__ */ e("span", {
						className: "label",
						children: "Full content"
					}), /* @__PURE__ */ e(Os, {
						value: a.content,
						onChange: (e) => o((t) => ({
							...t,
							content: e
						}))
					})]
				}),
				/* @__PURE__ */ t("label", {
					className: "block",
					children: [/* @__PURE__ */ e("span", {
						className: "label",
						children: "Images"
					}), /* @__PURE__ */ e("input", {
						multiple: !0,
						accept: "image/*",
						name: "images",
						type: "file",
						onChange: f,
						className: "input"
					})]
				}),
				/* @__PURE__ */ t("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ t("button", {
						type: "button",
						onClick: () => u((e) => !e),
						className: "btn-secondary",
						children: [/* @__PURE__ */ e(Jn, {}), " Preview"]
					}), /* @__PURE__ */ t("button", {
						type: "submit",
						disabled: i,
						className: "btn-gold",
						children: [
							/* @__PURE__ */ e(Un, {}),
							" ",
							i ? "Publishing…" : "Publish"
						]
					})]
				})
			]
		}), /* @__PURE__ */ t("aside", {
			className: `${c ? "block" : "hidden xl:block"} bg-white p-5 shadow-sm`,
			children: [
				/* @__PURE__ */ e("p", {
					className: "text-xs font-bold uppercase text-[#D4AF37]",
					children: a.category
				}),
				/* @__PURE__ */ e("h2", {
					className: "mt-2 font-serif text-3xl font-black text-[#0B1F3A]",
					children: a.title || "Article title"
				}),
				/* @__PURE__ */ e("p", {
					className: "mt-3 font-semibold text-slate-700",
					children: a.description || "Short description preview"
				}),
				/* @__PURE__ */ e("div", {
					className: "mt-4 grid gap-2",
					children: d.map((t) => /* @__PURE__ */ e("img", {
						src: t,
						alt: "",
						className: "h-40 w-full object-cover"
					}, t))
				}),
				/* @__PURE__ */ e("div", {
					className: "prose mt-4 max-w-none",
					dangerouslySetInnerHTML: { __html: a.content || "<p>Full content preview</p>" }
				})
			]
		})]
	});
}
//#endregion
export { $r as ArticleContent, ys as AuthContext, ni as BreakingNews, ti as CategoryCard, Cs as DashboardCard, $n as Footer, p as Header, St as MemoryRouter, Qn as Navbar, ei as NewsCard, ks as NewsForm, Qr as ShareModal, Ss as Sidebar };
