let F = {}, J;
function V(e = {}) {
  F = {
    animate: !0,
    allowClose: !0,
    overlayClickBehavior: "close",
    overlayOpacity: 0.7,
    smoothScroll: !1,
    disableActiveInteraction: !1,
    showProgress: !1,
    stagePadding: 10,
    stageRadius: 5,
    popoverOffset: 10,
    showButtons: ["next", "previous", "close"],
    disableButtons: [],
    overlayColor: "#000",
    viewOffset: 10,
    ...e
  };
}
function s(e) {
  return e ? F[e] : F;
}
function de(e) {
  J = e;
}
function T() {
  return J;
}
let I = {};
function O(e, o) {
  I[e] = o;
}
function L(e) {
  var o;
  (o = I[e]) == null || o.call(I);
}
function pe() {
  I = {};
}
function N(e, o, t, i) {
  return (e /= i / 2) < 1 ? t / 2 * e * e + o : -t / 2 * (--e * (e - 2) - 1) + o;
}
function U(e) {
  const o = 'a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input[type="text"]:not([disabled]), input[type="radio"]:not([disabled]), input[type="checkbox"]:not([disabled]), select:not([disabled])';
  return e.flatMap((t) => {
    const i = t.matches(o), d = Array.from(t.querySelectorAll(o));
    return [...i ? [t] : [], ...d];
  }).filter((t) => getComputedStyle(t).pointerEvents !== "none" && fe(t));
}
function ee(e) {
  if (!e || te(e))
    return;
  const o = s("smoothScroll");
  if (e.offsetHeight > window.innerHeight) {
    const i = s("viewOffset") || 10;
    ue(e, i);
    return;
  }
  e.scrollIntoView({
    // Removing the smooth scrolling for elements which exist inside the scrollable parent
    // This was causing the highlight to not properly render
    behavior: !o || ve(e) ? "auto" : "smooth",
    inline: "center",
    block: "center"
  });
}
function ue(e, o) {
  if (!e || te(e))
    return;
  const t = !o || o < 0 ? 10 : o, i = e.getBoundingClientRect(), d = window.innerHeight, n = window.innerWidth, f = i.bottom < 0, g = i.top > d, r = i.right < 0, v = i.left > n;
  let h = window.pageYOffset, m = window.pageXOffset;
  f ? h = i.top + window.pageYOffset - t : g && (h = i.bottom + window.pageYOffset - d + t), r ? m = i.left + window.pageXOffset - t : v && (m = i.right + window.pageXOffset - n + t), window.scrollTo({
    top: Math.max(0, h),
    left: Math.max(0, m),
    behavior: "smooth"
  });
}
function ve(e) {
  if (!e || !e.parentElement)
    return;
  const o = e.parentElement;
  return o.scrollHeight > o.clientHeight;
}
function te(e) {
  const o = e.getBoundingClientRect();
  return o.top >= 0 && o.left >= 0 && o.bottom <= (window.innerHeight || document.documentElement.clientHeight) && o.right <= (window.innerWidth || document.documentElement.clientWidth);
}
function fe(e) {
  return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length);
}
let D = {};
function k(e, o) {
  D[e] = o;
}
function l(e) {
  return e ? D[e] : D;
}
function K() {
  D = {};
}
function he(e, o, t, i) {
  let d = l("__activeStagePosition");
  const n = d || t.getBoundingClientRect(), f = i.getBoundingClientRect(), g = N(e, n.x, f.x - n.x, o), r = N(e, n.y, f.y - n.y, o), v = N(e, n.width, f.width - n.width, o), h = N(e, n.height, f.height - n.height, o);
  d = {
    x: g,
    y: r,
    width: v,
    height: h
  }, ie(d), k("__activeStagePosition", d);
}
function oe(e) {
  if (!e)
    return;
  const o = e.getBoundingClientRect(), t = {
    x: o.x,
    y: o.y,
    width: o.width,
    height: o.height
  };
  k("__activeStagePosition", t), ie(t);
}
function we() {
  const e = l("__activeStagePosition"), o = l("__overlaySvg");
  if (!e)
    return;
  if (!o) {
    console.warn("No stage svg found.");
    return;
  }
  const t = window.innerWidth, i = window.innerHeight;
  o.setAttribute("viewBox", `0 0 ${t} ${i}`);
}
function ge(e) {
  const o = me(e);
  document.body.appendChild(o), se(o, (t) => {
    t.target.tagName === "path" && L("overlayClick");
  }), k("__overlaySvg", o);
}
function ie(e) {
  const o = l("__overlaySvg");
  if (!o) {
    ge(e);
    return;
  }
  const t = o.firstElementChild;
  if ((t == null ? void 0 : t.tagName) !== "path")
    throw new Error("no path element found in stage svg");
  t.setAttribute("d", ne(e));
}
function me(e) {
  const o = window.innerWidth, t = window.innerHeight, i = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  i.classList.add("driver-overlay", "driver-overlay-animated"), i.setAttribute("viewBox", `0 0 ${o} ${t}`), i.setAttribute("xmlSpace", "preserve"), i.setAttribute("xmlnsXlink", "http://www.w3.org/1999/xlink"), i.setAttribute("version", "1.1"), i.setAttribute("preserveAspectRatio", "xMinYMin slice"), i.style.fillRule = "evenodd", i.style.clipRule = "evenodd", i.style.strokeLinejoin = "round", i.style.strokeMiterlimit = "2", i.style.zIndex = "10000", i.style.position = "fixed", i.style.top = "0", i.style.left = "0", i.style.width = "100%", i.style.height = "100%";
  const d = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return d.setAttribute("d", ne(e)), d.style.fill = s("overlayColor") || "rgb(0,0,0)", d.style.opacity = `${s("overlayOpacity")}`, d.style.pointerEvents = "auto", d.style.cursor = "auto", i.appendChild(d), i;
}
function ne(e) {
  const o = window.innerWidth, t = window.innerHeight, i = s("stagePadding") || 0, d = s("stageRadius") || 0, n = e.width + i * 2, f = e.height + i * 2, g = Math.min(d, n / 2, f / 2), r = Math.floor(Math.max(g, 0)), v = e.x - i + r, h = e.y - i, m = n - r * 2, a = f - r * 2;
  return `M${o},0L0,0L0,${t}L${o},${t}L${o},0Z
    M${v},${h} h${m} a${r},${r} 0 0 1 ${r},${r} v${a} a${r},${r} 0 0 1 -${r},${r} h-${m} a${r},${r} 0 0 1 -${r},-${r} v-${a} a${r},${r} 0 0 1 ${r},-${r} z`;
}
function ye() {
  const e = l("__overlaySvg");
  e && e.remove();
}
function be() {
  const e = document.getElementById("driver-dummy-element");
  if (e)
    return e;
  let o = document.createElement("div");
  return o.id = "driver-dummy-element", o.style.width = "0", o.style.height = "0", o.style.pointerEvents = "none", o.style.opacity = "0", o.style.position = "fixed", o.style.top = "50%", o.style.left = "50%", document.body.appendChild(o), o;
}
function j(e) {
  const { element: o } = e;
  let t = typeof o == "function" ? o() : typeof o == "string" ? document.querySelector(o) : o;
  t || (t = be()), Ce(t, e);
}
function xe() {
  const e = l("__activeElement"), o = l("__activeStep");
  e && (oe(e), we(), ce(e, o));
}
function Ce(e, o) {
  var C;
  const i = Date.now(), d = l("__activeStep"), n = l("__activeElement") || e, f = !n || n === e, g = e.id === "driver-dummy-element", r = n.id === "driver-dummy-element", v = s("animate"), h = o.onHighlightStarted || s("onHighlightStarted"), m = (o == null ? void 0 : o.onHighlighted) || s("onHighlighted"), a = (d == null ? void 0 : d.onDeselected) || s("onDeselected"), p = s(), c = l();
  !f && a && a(r ? void 0 : n, d, {
    config: p,
    state: c,
    driver: T()
  }), h && h(g ? void 0 : e, o, {
    config: p,
    state: c,
    driver: T()
  });
  const u = !f && v;
  let w = !1;
  _e(), k("previousStep", d), k("previousElement", n), k("activeStep", o), k("activeElement", e);
  const y = () => {
    if (l("__transitionCallback") !== y)
      return;
    const x = Date.now() - i, _ = 400 - x <= 400 / 2;
    o.popover && _ && !w && u && (Q(e, o), w = !0), s("animate") && x < 400 ? he(x, 400, n, e) : (oe(e), m && m(g ? void 0 : e, o, {
      config: s(),
      state: l(),
      driver: T()
    }), k("__transitionCallback", void 0), k("__previousStep", d), k("__previousElement", n), k("__activeStep", o), k("__activeElement", e)), window.requestAnimationFrame(y);
  };
  k("__transitionCallback", y), window.requestAnimationFrame(y), ee(e), !u && o.popover && Q(e, o), n.classList.remove("driver-active-element", "driver-no-interaction"), n.removeAttribute("aria-haspopup"), n.removeAttribute("aria-expanded"), n.removeAttribute("aria-controls"), ((C = o.disableActiveInteraction) != null ? C : s("disableActiveInteraction")) && e.classList.add("driver-no-interaction"), e.classList.add("driver-active-element"), e.setAttribute("aria-haspopup", "dialog"), e.setAttribute("aria-expanded", "true"), e.setAttribute("aria-controls", "driver-popover-content");
}
function Pe() {
  var e;
  (e = document.getElementById("driver-dummy-element")) == null || e.remove(), document.querySelectorAll(".driver-active-element").forEach((o) => {
    o.classList.remove("driver-active-element", "driver-no-interaction"), o.removeAttribute("aria-haspopup"), o.removeAttribute("aria-expanded"), o.removeAttribute("aria-controls");
  });
}
function M() {
  const e = l("__resizeTimeout");
  e && window.cancelAnimationFrame(e), k("__resizeTimeout", window.requestAnimationFrame(xe));
}
function ke(e) {
  var r;
  if (!l("isInitialized") || !(e.key === "Tab" || e.keyCode === 9))
    return;
  const i = l("__activeElement"), d = (r = l("popover")) == null ? void 0 : r.wrapper, n = U([
    ...d ? [d] : [],
    ...i ? [i] : []
  ]), f = n[0], g = n[n.length - 1];
  if (e.preventDefault(), e.shiftKey) {
    const v = n[n.indexOf(document.activeElement) - 1] || g;
    v == null || v.focus();
  } else {
    const v = n[n.indexOf(document.activeElement) + 1] || f;
    v == null || v.focus();
  }
}
function re(e) {
  var t;
  ((t = s("allowKeyboardControl")) == null || t) && (e.key === "Escape" ? L("escapePress") : e.key === "ArrowRight" ? L("arrowRightPress") : e.key === "ArrowLeft" && L("arrowLeftPress"));
}
function se(e, o, t) {
  const i = (n, f) => {
    const g = n.target;
    e.contains(g) && ((!t || t(g)) && (n.preventDefault(), n.stopPropagation(), n.stopImmediatePropagation()), f == null || f(n));
  };
  document.addEventListener("pointerdown", i, !0), document.addEventListener("mousedown", i, !0), document.addEventListener("pointerup", i, !0), document.addEventListener("mouseup", i, !0), document.addEventListener(
    "click",
    (n) => {
      i(n, o);
    },
    !0
  );
}
function Se() {
  window.addEventListener("keyup", re, !1), window.addEventListener("keydown", ke, !1), window.addEventListener("resize", M), window.addEventListener("scroll", M);
}
function Te() {
  window.removeEventListener("keyup", re), window.removeEventListener("resize", M), window.removeEventListener("scroll", M);
}
function _e() {
  const e = l("popover");
  e && (e.wrapper.style.display = "none");
}
function Q(e, o) {
  var x, P;
  let t = l("popover");
  t && document.body.removeChild(t.wrapper), t = Ae(), document.body.appendChild(t.wrapper);
  const {
    title: i,
    description: d,
    showButtons: n,
    disableButtons: f,
    showProgress: g,
    nextBtnText: r = s("nextBtnText") || "Next &rarr;",
    prevBtnText: v = s("prevBtnText") || "&larr; Previous",
    progressText: h = s("progressText") || "{current} of {total}"
  } = o.popover || {};
  t.nextButton.innerHTML = r, t.previousButton.innerHTML = v, t.progress.innerHTML = h, i ? (t.title.innerHTML = i, t.title.style.display = "block") : t.title.style.display = "none", d ? (t.description.innerHTML = d, t.description.style.display = "block") : t.description.style.display = "none";
  const m = n || s("showButtons"), a = g || s("showProgress") || !1, p = (m == null ? void 0 : m.includes("next")) || (m == null ? void 0 : m.includes("previous")) || a;
  t.closeButton.style.display = m.includes("close") ? "block" : "none", p ? (t.footer.style.display = "flex", t.progress.style.display = a ? "block" : "none", t.nextButton.style.display = m.includes("next") ? "block" : "none", t.previousButton.style.display = m.includes("previous") ? "block" : "none") : t.footer.style.display = "none";
  const c = f || s("disableButtons") || [];
  c != null && c.includes("next") && (t.nextButton.disabled = !0, t.nextButton.classList.add("driver-popover-btn-disabled")), c != null && c.includes("previous") && (t.previousButton.disabled = !0, t.previousButton.classList.add("driver-popover-btn-disabled")), c != null && c.includes("close") && (t.closeButton.disabled = !0, t.closeButton.classList.add("driver-popover-btn-disabled"));
  const u = t.wrapper;
  u.style.display = "block", u.style.left = "", u.style.top = "", u.style.bottom = "", u.style.right = "", u.id = "driver-popover-content", u.setAttribute("role", "dialog"), u.setAttribute("aria-labelledby", "driver-popover-title"), u.setAttribute("aria-describedby", "driver-popover-description");
  const w = t.arrow;
  w.className = "driver-popover-arrow";
  const y = ((x = o.popover) == null ? void 0 : x.popoverClass) || s("popoverClass") || "";
  u.className = `driver-popover ${y}`.trim(), se(
    t.wrapper,
    (_) => {
      var $, R, W;
      const A = _.target, E = (($ = o.popover) == null ? void 0 : $.onNextClick) || s("onNextClick"), H = ((R = o.popover) == null ? void 0 : R.onPrevClick) || s("onPrevClick"), B = ((W = o.popover) == null ? void 0 : W.onCloseClick) || s("onCloseClick");
      if (A.closest(".driver-popover-next-btn"))
        return E ? E(e, o, {
          config: s(),
          state: l(),
          driver: T()
        }) : L("nextClick");
      if (A.closest(".driver-popover-prev-btn"))
        return H ? H(e, o, {
          config: s(),
          state: l(),
          driver: T()
        }) : L("prevClick");
      if (A.closest(".driver-popover-close-btn"))
        return B ? B(e, o, {
          config: s(),
          state: l(),
          driver: T()
        }) : L("closeClick");
    },
    (_) => !(t != null && t.description.contains(_)) && !(t != null && t.title.contains(_)) && typeof _.className == "string" && _.className.includes("driver-popover")
  ), k("popover", t);
  const b = ((P = o.popover) == null ? void 0 : P.onPopoverRender) || s("onPopoverRender");
  b && b(t, {
    config: s(),
    state: l(),
    driver: T()
  }), ce(e, o), ee(u);
  const C = e.classList.contains("driver-dummy-element"), S = U([u, ...C ? [] : [e]]);
  S.length > 0 && S[0].focus();
}
function ae() {
  const e = l("popover");
  if (!(e != null && e.wrapper))
    return;
  const o = e.wrapper.getBoundingClientRect(), t = s("stagePadding") || 0, i = s("popoverOffset") || 0;
  return {
    width: o.width + t + i,
    height: o.height + t + i,
    realWidth: o.width,
    realHeight: o.height
  };
}
function Z(e, o) {
  const { elementDimensions: t, popoverDimensions: i, popoverPadding: d, popoverArrowDimensions: n } = o;
  return e === "start" ? Math.max(
    Math.min(
      t.top - d,
      window.innerHeight - i.realHeight - n.width
    ),
    n.width
  ) : e === "end" ? Math.max(
    Math.min(
      t.top - (i == null ? void 0 : i.realHeight) + t.height + d,
      window.innerHeight - (i == null ? void 0 : i.realHeight) - n.width
    ),
    n.width
  ) : e === "center" ? Math.max(
    Math.min(
      t.top + t.height / 2 - (i == null ? void 0 : i.realHeight) / 2,
      window.innerHeight - (i == null ? void 0 : i.realHeight) - n.width
    ),
    n.width
  ) : 0;
}
function G(e, o) {
  const { elementDimensions: t, popoverDimensions: i, popoverPadding: d, popoverArrowDimensions: n } = o;
  return e === "start" ? Math.max(
    Math.min(
      t.left - d,
      window.innerWidth - i.realWidth - n.width
    ),
    n.width
  ) : e === "end" ? Math.max(
    Math.min(
      t.left - (i == null ? void 0 : i.realWidth) + t.width + d,
      window.innerWidth - (i == null ? void 0 : i.realWidth) - n.width
    ),
    n.width
  ) : e === "center" ? Math.max(
    Math.min(
      t.left + t.width / 2 - (i == null ? void 0 : i.realWidth) / 2,
      window.innerWidth - (i == null ? void 0 : i.realWidth) - n.width
    ),
    n.width
  ) : 0;
}
function ce(e, o) {
  const t = l("popover");
  if (!t)
    return;
  const { align: i = "start", side: d = "left" } = (o == null ? void 0 : o.popover) || {}, n = i, f = e.id === "driver-dummy-element" ? "over" : d, g = s("stagePadding") || 0, r = ae(), v = t.arrow.getBoundingClientRect(), h = e.getBoundingClientRect(), m = h.top - r.height;
  let a = m >= 0;
  const p = window.innerHeight - (h.bottom + r.height);
  let c = p >= 0;
  const u = h.left - r.width;
  let w = u >= 0;
  const y = window.innerWidth - (h.right + r.width);
  let b = y >= 0;
  const C = !a && !c && !w && !b;
  let S = f;
  if (f === "top" && a ? b = w = c = !1 : f === "bottom" && c ? b = w = a = !1 : f === "left" && w ? b = a = c = !1 : f === "right" && b && (w = a = c = !1), f === "over") {
    const x = window.innerWidth / 2 - r.realWidth / 2, P = window.innerHeight / 2 - r.realHeight / 2;
    t.wrapper.style.left = `${x}px`, t.wrapper.style.right = "auto", t.wrapper.style.top = `${P}px`, t.wrapper.style.bottom = "auto";
  } else if (C) {
    const x = window.innerWidth / 2 - (r == null ? void 0 : r.realWidth) / 2, P = 10;
    t.wrapper.style.left = `${x}px`, t.wrapper.style.right = "auto", t.wrapper.style.bottom = `${P}px`, t.wrapper.style.top = "auto";
  } else if (w) {
    const x = Math.min(
      u,
      window.innerWidth - (r == null ? void 0 : r.realWidth) - v.width
    ), P = Z(n, {
      elementDimensions: h,
      popoverDimensions: r,
      popoverPadding: g,
      popoverArrowDimensions: v
    });
    t.wrapper.style.left = `${x}px`, t.wrapper.style.top = `${P}px`, t.wrapper.style.bottom = "auto", t.wrapper.style.right = "auto", S = "left";
  } else if (b) {
    const x = Math.min(
      y,
      window.innerWidth - (r == null ? void 0 : r.realWidth) - v.width
    ), P = Z(n, {
      elementDimensions: h,
      popoverDimensions: r,
      popoverPadding: g,
      popoverArrowDimensions: v
    });
    t.wrapper.style.right = `${x}px`, t.wrapper.style.top = `${P}px`, t.wrapper.style.bottom = "auto", t.wrapper.style.left = "auto", S = "right";
  } else if (a) {
    const x = Math.min(
      m,
      window.innerHeight - r.realHeight - v.width
    );
    let P = G(n, {
      elementDimensions: h,
      popoverDimensions: r,
      popoverPadding: g,
      popoverArrowDimensions: v
    });
    t.wrapper.style.top = `${x}px`, t.wrapper.style.left = `${P}px`, t.wrapper.style.bottom = "auto", t.wrapper.style.right = "auto", S = "top";
  } else if (c) {
    const x = Math.min(
      p,
      window.innerHeight - (r == null ? void 0 : r.realHeight) - v.width
    );
    let P = G(n, {
      elementDimensions: h,
      popoverDimensions: r,
      popoverPadding: g,
      popoverArrowDimensions: v
    });
    t.wrapper.style.left = `${P}px`, t.wrapper.style.bottom = `${x}px`, t.wrapper.style.top = "auto", t.wrapper.style.right = "auto", S = "bottom";
  }
  C ? t.arrow.classList.add("driver-popover-arrow-none") : Le(n, S, e);
}
function Le(e, o, t) {
  const i = l("popover");
  if (!i)
    return;
  const d = t.getBoundingClientRect(), n = ae(), f = i.arrow, g = n.width, r = window.innerWidth, v = d.width, h = d.left, m = n.height, a = window.innerHeight, p = d.top, c = d.height;
  f.className = "driver-popover-arrow";
  let u = o, w = e;
  if (o === "top" ? (h + v <= 0 ? (u = "right", w = "end") : h + v - g <= 0 && (u = "top", w = "start"), h >= r ? (u = "left", w = "end") : h + g >= r && (u = "top", w = "end")) : o === "bottom" ? (h + v <= 0 ? (u = "right", w = "start") : h + v - g <= 0 && (u = "bottom", w = "start"), h >= r ? (u = "left", w = "start") : h + g >= r && (u = "bottom", w = "end")) : o === "left" ? (p + c <= 0 ? (u = "bottom", w = "end") : p + c - m <= 0 && (u = "left", w = "start"), p >= a ? (u = "top", w = "end") : p + m >= a && (u = "left", w = "end")) : o === "right" && (p + c <= 0 ? (u = "bottom", w = "start") : p + c - m <= 0 && (u = "right", w = "start"), p >= a ? (u = "top", w = "start") : p + m >= a && (u = "right", w = "end")), !u)
    f.classList.add("driver-popover-arrow-none");
  else {
    f.classList.add(`driver-popover-arrow-side-${u}`), f.classList.add(`driver-popover-arrow-align-${w}`);
    const y = t.getBoundingClientRect(), b = f.getBoundingClientRect(), C = s("stagePadding") || 0, S = y.left - C < window.innerWidth && y.right + C > 0 && y.top - C < window.innerHeight && y.bottom + C > 0;
    o === "bottom" && S && (b.x > y.x && b.x + b.width < y.x + y.width ? i.wrapper.style.transform = "translateY(0)" : (f.classList.remove(`driver-popover-arrow-align-${w}`), f.classList.add("driver-popover-arrow-none"), i.wrapper.style.transform = `translateY(-${C / 2}px)`));
  }
}
function Ae() {
  const e = document.createElement("div");
  e.classList.add("driver-popover");
  const o = document.createElement("div");
  o.classList.add("driver-popover-arrow");
  const t = document.createElement("header");
  t.id = "driver-popover-title", t.classList.add("driver-popover-title"), t.style.display = "none", t.innerText = "Popover Title";
  const i = document.createElement("div");
  i.id = "driver-popover-description", i.classList.add("driver-popover-description"), i.style.display = "none", i.innerText = "Popover description is here";
  const d = document.createElement("button");
  d.type = "button", d.classList.add("driver-popover-close-btn"), d.setAttribute("aria-label", "Close"), d.innerHTML = "&times;";
  const n = document.createElement("footer");
  n.classList.add("driver-popover-footer");
  const f = document.createElement("span");
  f.classList.add("driver-popover-progress-text"), f.innerText = "";
  const g = document.createElement("span");
  g.classList.add("driver-popover-navigation-btns");
  const r = document.createElement("button");
  r.type = "button", r.classList.add("driver-popover-prev-btn"), r.innerHTML = "&larr; Previous";
  const v = document.createElement("button");
  return v.type = "button", v.classList.add("driver-popover-next-btn"), v.innerHTML = "Next &rarr;", g.appendChild(r), g.appendChild(v), n.appendChild(f), n.appendChild(g), e.appendChild(d), e.appendChild(o), e.appendChild(t), e.appendChild(i), e.appendChild(n), {
    wrapper: e,
    arrow: o,
    title: t,
    description: i,
    footer: n,
    previousButton: r,
    nextButton: v,
    closeButton: d,
    footerButtons: g,
    progress: f
  };
}
function Ee() {
  var o;
  const e = l("popover");
  e && ((o = e.wrapper.parentElement) == null || o.removeChild(e.wrapper));
}
function He(e = {}) {
  V(e);
  function o() {
    s("allowClose") && h();
  }
  function t() {
    const a = s("overlayClickBehavior");
    if (s("allowClose") && a === "close") {
      h();
      return;
    }
    a === "nextStep" && i();
  }
  function i() {
    const a = l("activeIndex"), p = s("steps") || [];
    if (typeof a == "undefined")
      return;
    const c = a + 1;
    p[c] ? v(c) : h();
  }
  function d() {
    const a = l("activeIndex"), p = s("steps") || [];
    if (typeof a == "undefined")
      return;
    const c = a - 1;
    p[c] ? v(c) : h();
  }
  function n(a) {
    (s("steps") || [])[a] ? v(a) : h();
  }
  function f() {
    var b;
    if (l("__transitionCallback"))
      return;
    const p = l("activeIndex"), c = l("__activeStep"), u = l("__activeElement");
    if (typeof p == "undefined" || typeof c == "undefined" || typeof l("activeIndex") == "undefined")
      return;
    const y = ((b = c.popover) == null ? void 0 : b.onPrevClick) || s("onPrevClick");
    if (y)
      return y(u, c, {
        config: s(),
        state: l(),
        driver: T()
      });
    d();
  }
  function g() {
    var y;
    if (l("__transitionCallback"))
      return;
    const p = l("activeIndex"), c = l("__activeStep"), u = l("__activeElement");
    if (typeof p == "undefined" || typeof c == "undefined")
      return;
    const w = ((y = c.popover) == null ? void 0 : y.onNextClick) || s("onNextClick");
    if (w)
      return w(u, c, {
        config: s(),
        state: l(),
        driver: T()
      });
    i();
  }
  function r() {
    l("isInitialized") || (k("isInitialized", !0), document.body.classList.add("driver-active", s("animate") ? "driver-fade" : "driver-simple"), Se(), O("overlayClick", t), O("escapePress", o), O("arrowLeftPress", f), O("arrowRightPress", g));
  }
  function v(a = 0) {
    var B, $, R, W, z, Y, q, X;
    const p = s("steps");
    if (!p) {
      console.error("No steps to drive through"), h();
      return;
    }
    if (!p[a]) {
      h();
      return;
    }
    k("__activeOnDestroyed", document.activeElement), k("activeIndex", a);
    const c = p[a], u = p[a + 1], w = p[a - 1], y = ((B = c.popover) == null ? void 0 : B.doneBtnText) || s("doneBtnText") || "Done", b = s("allowClose"), C = typeof (($ = c.popover) == null ? void 0 : $.showProgress) != "undefined" ? (R = c.popover) == null ? void 0 : R.showProgress : s("showProgress"), x = (((W = c.popover) == null ? void 0 : W.progressText) || s("progressText") || "{{current}} of {{total}}").replace("{{current}}", `${a + 1}`).replace("{{total}}", `${p.length}`), P = ((z = c.popover) == null ? void 0 : z.showButtons) || s("showButtons"), _ = [
      "next",
      "previous",
      ...b ? ["close"] : []
    ].filter((le) => !(P != null && P.length) || P.includes(le)), A = ((Y = c.popover) == null ? void 0 : Y.onNextClick) || s("onNextClick"), E = ((q = c.popover) == null ? void 0 : q.onPrevClick) || s("onPrevClick"), H = ((X = c.popover) == null ? void 0 : X.onCloseClick) || s("onCloseClick");
    j({
      ...c,
      popover: {
        showButtons: _,
        nextBtnText: u ? void 0 : y,
        disableButtons: [...w ? [] : ["previous"]],
        showProgress: C,
        progressText: x,
        onNextClick: A || (() => {
          u ? v(a + 1) : h();
        }),
        onPrevClick: E || (() => {
          v(a - 1);
        }),
        onCloseClick: H || (() => {
          h();
        }),
        ...(c == null ? void 0 : c.popover) || {}
      }
    });
  }
  function h(a = !0) {
    const p = l("__activeElement"), c = l("__activeStep"), u = l("__activeOnDestroyed"), w = s("onDestroyStarted");
    if (a && w) {
      const C = !p || (p == null ? void 0 : p.id) === "driver-dummy-element";
      w(C ? void 0 : p, c, {
        config: s(),
        state: l(),
        driver: T()
      });
      return;
    }
    const y = (c == null ? void 0 : c.onDeselected) || s("onDeselected"), b = s("onDestroyed");
    if (document.body.classList.remove("driver-active", "driver-fade", "driver-simple"), Te(), Ee(), Pe(), ye(), pe(), K(), p && c) {
      const C = p.id === "driver-dummy-element";
      y && y(C ? void 0 : p, c, {
        config: s(),
        state: l(),
        driver: T()
      }), b && b(C ? void 0 : p, c, {
        config: s(),
        state: l(),
        driver: T()
      });
    }
    u && u.focus();
  }
  const m = {
    isActive: () => l("isInitialized") || !1,
    refresh: M,
    drive: (a = 0) => {
      r(), v(a);
    },
    setConfig: V,
    setSteps: (a) => {
      K(), V({
        ...s(),
        steps: a
      });
    },
    getConfig: s,
    getState: l,
    getActiveIndex: () => l("activeIndex"),
    isFirstStep: () => l("activeIndex") === 0,
    isLastStep: () => {
      const a = s("steps") || [], p = l("activeIndex");
      return p !== void 0 && p === a.length - 1;
    },
    getActiveStep: () => l("activeStep"),
    getActiveElement: () => l("activeElement"),
    getPreviousElement: () => l("previousElement"),
    getPreviousStep: () => l("previousStep"),
    moveNext: i,
    movePrevious: d,
    moveTo: n,
    hasNextStep: () => {
      const a = s("steps") || [], p = l("activeIndex");
      return p !== void 0 && !!a[p + 1];
    },
    hasPreviousStep: () => {
      const a = s("steps") || [], p = l("activeIndex");
      return p !== void 0 && !!a[p - 1];
    },
    highlight: (a) => {
      r(), j({
        ...a,
        popover: a.popover ? {
          showButtons: [],
          showProgress: !1,
          progressText: "",
          ...a.popover
        } : void 0
      });
    },
    destroy: () => {
      h(!1);
    }
  };
  return de(m), m;
}
export {
  He as driver
};
