import { E as ru, N as Fe, w as An, m as ve, S as ei, T as xt, M as Dn, a as Wt, b as hn, P as $e, c as rt, t as Tr, d as io, n as na, e as iu, i as oa, f as ti, g as lu, h as au, R as cu, j as sa, k as uu, l as ra, o as du, p as fu, I as pu, r as ia, q as je, s as la, u as $i, v as Yo, x as hu, F as lo, y as mu, z as gu, A as vu, B as bu, C as yu, D as Eu, G as xu, H as _u, J as zt, K as Fs, L as wu, O as ku, Q as Nu, U as Tu, V as Cu, W as aa, X as Ou, Y as ji } from "./chunks/markdown-paste-ZgZTVXoL.js";
// @__NO_SIDE_EFFECTS__
function Ht(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Z = process.env.NODE_ENV !== "production" ? Object.freeze({}) : {}, ln = process.env.NODE_ENV !== "production" ? Object.freeze([]) : [], me = () => {
}, ca = () => !1, xo = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ao = (e) => e.startsWith("onUpdate:"), ie = Object.assign, ni = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Au = Object.prototype.hasOwnProperty, q = (e, t) => Au.call(e, t), R = Array.isArray, It = (e) => Mn(e) === "[object Map]", Pt = (e) => Mn(e) === "[object Set]", Bi = (e) => Mn(e) === "[object Date]", $ = (e) => typeof e == "function", te = (e) => typeof e == "string", it = (e) => typeof e == "symbol", G = (e) => e !== null && typeof e == "object", oi = (e) => (G(e) || $(e)) && $(e.then) && $(e.catch), ua = Object.prototype.toString, Mn = (e) => ua.call(e), si = (e) => Mn(e).slice(8, -1), da = (e) => Mn(e) === "[object Object]", ri = (e) => te(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Wn = /* @__PURE__ */ Ht(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Su = /* @__PURE__ */ Ht(
  "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
), Lu = 1e4, Us = (e) => {
  let t = /* @__PURE__ */ Object.create(null), n = 0;
  return ((o) => {
    const s = t[o];
    return s !== void 0 ? s : (++n > Lu && (t = /* @__PURE__ */ Object.create(null), n = 1), t[o] = e(o));
  });
}, Du = /-\w/g, He = /* @__PURE__ */ Us((e) => e.replace(Du, (t) => t.slice(1).toUpperCase())), Mu = /\B([A-Z])/g, qt = /* @__PURE__ */ Us(
  (e) => e.replace(Mu, "-$1").toLowerCase()
), Ks = /* @__PURE__ */ Us((e) => e.charAt(0).toUpperCase() + e.slice(1)), nn = /* @__PURE__ */ Us((e) => e ? `on${Ks(e)}` : ""), vt = (e, t) => !Object.is(e, t), En = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Qo = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, _o = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Fi;
const wo = () => Fi || (Fi = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ii(e) {
  if (R(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], s = te(o) ? Vu(o) : ii(o);
      if (s)
        for (const r in s)
          t[r] = s[r];
    }
    return t;
  } else if (te(e) || G(e))
    return e;
}
const Iu = /;(?![^(]*\))/g, Ru = /:([^]+)/, Pu = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Vu(e) {
  const t = {};
  return e.replace(Pu, (n) => n.startsWith("/*") ? "" : n).split(Iu).forEach((n) => {
    if (n) {
      const o = n.split(Ru);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function Pe(e) {
  let t = "";
  if (te(e))
    t = e;
  else if (R(e))
    for (let n = 0; n < e.length; n++) {
      const o = Pe(e[n]);
      o && (t += o + " ");
    }
  else if (G(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Hu = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", $u = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", ju = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", Bu = /* @__PURE__ */ Ht(Hu), Fu = /* @__PURE__ */ Ht($u), Uu = /* @__PURE__ */ Ht(ju), Ku = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Wu = /* @__PURE__ */ Ht(Ku);
function fa(e) {
  return !!e || e === "";
}
function zu(e, t, n) {
  if (e.length !== t.length) return !1;
  let o = !0;
  for (let s = 0; o && s < e.length; s++)
    o = Vt(e[s], t[s], n);
  return o;
}
function Ui(e, t, n) {
  if (e.size !== t.size) return !1;
  const o = Array.from(t), s = new Uint8Array(o.length);
  for (const r of e) {
    let i = -1;
    for (let l = 0; l < o.length; l++)
      if (!s[l] && Vt(r, o[l], n)) {
        i = l;
        break;
      }
    if (i < 0) return !1;
    s[i] = 1;
  }
  return !0;
}
function qu(e, t, n) {
  let o = It(e), s = It(t);
  if (o || s || (o = Pt(e), s = Pt(t), o || s))
    return o && s ? Ui(e, t, n) : !1;
  const r = Object.keys(e).length, i = Object.keys(t).length;
  if (r !== i)
    return !1;
  for (const l in e) {
    const a = q(e, l), u = q(t, l);
    if (a && !u || !a && u || !Vt(e[l], t[l], n))
      return !1;
  }
  return Wi(e) === Wi(t);
}
function Ki(e, t, n, o) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [s, r] = n;
  if (s.has(e) || r.has(t))
    return s.get(e) === t && r.get(t) === e;
  s.set(e, t), r.set(t, e);
  const i = o(e, t, n);
  return s.delete(e), r.delete(t), i;
}
function Vt(e, t, n) {
  if (e === t) return !0;
  let o = Bi(e), s = Bi(t);
  return o || s ? o && s ? e.getTime() === t.getTime() : !1 : (o = it(e), s = it(t), o || s ? e === t : (o = R(e), s = R(t), o || s ? o && s ? Ki(e, t, n, zu) : !1 : (o = G(e), s = G(t), o || s ? !o || !s ? !1 : Ki(e, t, n, qu) : String(e) === String(t))));
}
function li(e, t) {
  return e.findIndex((n) => Vt(n, t));
}
function Wi(e) {
  return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? Mn(e) : String(e);
}
const pa = (e) => !!(e && e.__v_isRef === !0), Te = (e) => te(e) ? e : e == null ? "" : R(e) || G(e) && (e.toString === ua || !$(e.toString)) ? pa(e) ? Te(e.value) : JSON.stringify(e, ha, 2) : String(e), ha = (e, t) => pa(t) ? ha(e, t.value) : It(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, s], r) => (n[or(o, r) + " =>"] = s, n),
    {}
  )
} : Pt(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => or(n))
} : it(t) ? or(t) : G(t) && !R(t) && !da(t) ? String(t) : t, or = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    it(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
function lt(e, ...t) {
  console.warn(`[Vue warn] ${e}`, ...t);
}
let we;
class Gu {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && we && (we.active ? (this.parent = we, this.index = (we.scopes || (we.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const o = this.scopes.slice();
        for (t = 0, n = o.length; t < n; t++)
          o[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const s = this.scopes.slice();
        for (t = 0, n = s.length; t < n; t++)
          s[t].resume();
      }
      const o = this.effects.slice();
      for (t = 0, n = o.length; t < n; t++)
        o[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = we;
      try {
        return we = this, t();
      } finally {
        we = n;
      }
    } else process.env.NODE_ENV !== "production" && this._warnOnRun && lt("cannot run an inactive effect scope.");
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = we, we = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (we === this)
        we = this.prevScope;
      else {
        let t = we;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, o;
      for (n = 0, o = this.effects.length; n < o; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, o = this.cleanups.length; n < o; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const s = this.scopes.slice();
        for (n = 0, o = s.length; n < o; n++)
          s[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const s = this.parent.scopes.pop();
        s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function Ju() {
  return we;
}
let Q;
const sr = /* @__PURE__ */ new WeakSet();
class ma {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, we && (we.active ? we.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, sr.has(this) && (sr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || va(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, zi(this), ba(this);
    const t = Q, n = st;
    Q = this, st = !0;
    try {
      return this.fn();
    } finally {
      process.env.NODE_ENV !== "production" && Q !== this && lt(
        "Active effect was not restored correctly - this is likely a Vue internal bug."
      ), ya(this), Q = t, st = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        ui(t);
      this.deps = this.depsTail = void 0, zi(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? sr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Cr(this) && this.run();
  }
  get dirty() {
    return Cr(this);
  }
}
let ga = 0, zn, qn;
function va(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = qn, qn = e;
    return;
  }
  e.next = zn, zn = e;
}
function ai() {
  ga++;
}
function ci() {
  if (--ga > 0)
    return;
  if (qn) {
    let t = qn;
    for (qn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; zn; ) {
    let t = zn;
    for (zn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (o) {
          e || (e = o);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function ba(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ya(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const s = o.prevDep;
    o.version === -1 ? (o === n && (n = s), ui(o), Xu(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = s;
  }
  e.deps = t, e.depsTail = n;
}
function Cr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ea(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ea(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === co) || (e.globalVersion = co, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Cr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Q, o = st;
  Q = e, st = !0;
  try {
    ba(e);
    const s = e.fn(e._value);
    (t.version === 0 || vt(s, e._value)) && (e.flags |= 128, e._value = s, t.version++);
  } catch (s) {
    throw t.version++, s;
  } finally {
    Q = n, st = o, ya(e), e.flags &= -3;
  }
}
function ui(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: s } = e;
  if (o && (o.nextSub = s, e.prevSub = void 0), s && (s.prevSub = o, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = s), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      ui(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xu(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let st = !0;
const xa = [];
function Xe() {
  xa.push(st), st = !1;
}
function Ye() {
  const e = xa.pop();
  st = e === void 0 ? !0 : e;
}
function zi(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Q;
    Q = void 0;
    try {
      t();
    } finally {
      Q = n;
    }
  }
}
let co = 0, Yu = class {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
};
class Ws {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
  }
  track(t) {
    if (!Q || !st || Q === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Q)
      n = this.activeLink = new Yu(Q, this), Q.deps ? (n.prevDep = Q.depsTail, Q.depsTail.nextDep = n, Q.depsTail = n) : Q.deps = Q.depsTail = n, _a(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = Q.depsTail, n.nextDep = void 0, Q.depsTail.nextDep = n, Q.depsTail = n, Q.deps === n && (Q.deps = o);
    }
    return process.env.NODE_ENV !== "production" && Q.onTrack && Q.onTrack(
      ie(
        {
          effect: Q
        },
        t
      )
    ), n;
  }
  trigger(t) {
    this.version++, co++, this.notify(t);
  }
  notify(t) {
    ai();
    try {
      if (process.env.NODE_ENV !== "production")
        for (let n = this.subsHead; n; n = n.nextSub)
          n.sub.onTrigger && !(n.sub.flags & 8) && n.sub.onTrigger(
            ie(
              {
                effect: n.sub
              },
              t
            )
          );
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ci();
    }
  }
}
function _a(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        _a(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
  }
}
const Or = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Object iterate" : ""
), Ar = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Map keys iterate" : ""
), uo = /* @__PURE__ */ Symbol(
  process.env.NODE_ENV !== "production" ? "Array iterate" : ""
);
function ye(e, t, n) {
  if (st && Q) {
    let o = Or.get(e);
    o || Or.set(e, o = /* @__PURE__ */ new Map());
    let s = o.get(n);
    s || (o.set(n, s = new Ws()), s.map = o, s.key = n), process.env.NODE_ENV !== "production" ? s.track({
      target: e,
      type: t,
      key: n
    }) : s.track();
  }
}
function bt(e, t, n, o, s, r) {
  const i = Or.get(e);
  if (!i) {
    co++;
    return;
  }
  const l = (a) => {
    a && (process.env.NODE_ENV !== "production" ? a.trigger({
      target: e,
      type: t,
      key: n,
      newValue: o,
      oldValue: s,
      oldTarget: r
    }) : a.trigger());
  };
  if (ai(), t === "clear")
    i.forEach(l);
  else {
    const a = R(e), u = a && ri(n);
    if (a && n === "length") {
      const d = Number(o);
      i.forEach((c, p) => {
        (p === "length" || p === uo || !it(p) && p >= d) && l(c);
      });
    } else
      switch ((n !== void 0 || i.has(void 0)) && l(i.get(n)), u && l(i.get(uo)), t) {
        case "add":
          a ? u && l(i.get("length")) : (l(i.get(un)), It(e) && l(i.get(Ar)));
          break;
        case "delete":
          a || (l(i.get(un)), It(e) && l(i.get(Ar)));
          break;
        case "set":
          It(e) && l(i.get(un));
          break;
      }
  }
  ci();
}
function vn(e) {
  const t = /* @__PURE__ */ W(e);
  return t === e || (ye(t, "iterate", uo), /* @__PURE__ */ Me(e)) ? t : /* @__PURE__ */ Qe(e) ? /* @__PURE__ */ Rt(e) ? t.map((n) => Gt(Ze(n))) : t.map(Gt) : t.map(Ze);
}
function zs(e) {
  return ye(e = /* @__PURE__ */ W(e), "iterate", uo), e;
}
function mt(e, t) {
  return /* @__PURE__ */ Qe(e) ? Gt(/* @__PURE__ */ Rt(e) ? Ze(t) : t) : Ze(t);
}
const Qu = {
  __proto__: null,
  [Symbol.iterator]() {
    return rr(this, Symbol.iterator, (e) => mt(this, e));
  },
  concat(...e) {
    return vn(this).concat(
      ...e.map((t) => R(t) ? vn(t) : t)
    );
  },
  entries() {
    return rr(this, "entries", (e) => (e[1] = mt(this, e[1]), e));
  },
  every(e, t) {
    return Nt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Nt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((o) => mt(this, o)),
      arguments
    );
  },
  find(e, t) {
    return Nt(
      this,
      "find",
      e,
      t,
      (n) => mt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Nt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Nt(
      this,
      "findLast",
      e,
      t,
      (n) => mt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Nt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Nt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return ir(this, "includes", e);
  },
  indexOf(...e) {
    return ir(this, "indexOf", e);
  },
  join(e) {
    return vn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return ir(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Nt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Vn(this, "pop");
  },
  push(...e) {
    return Vn(this, "push", e);
  },
  reduce(e, ...t) {
    return Gi(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Gi(this, "reduceRight", e, t);
  },
  shift() {
    return Vn(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Nt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Vn(this, "splice", e);
  },
  toReversed() {
    return vn(this).toReversed();
  },
  toSorted(e) {
    return vn(this).toSorted(e);
  },
  toSpliced(...e) {
    return vn(this).toSpliced(...e);
  },
  unshift(...e) {
    return Vn(this, "unshift", e);
  },
  values() {
    return rr(this, "values", (e) => mt(this, e));
  }
};
function rr(e, t, n) {
  const o = zs(e), s = o[t], r = s.call(o);
  if (o !== e && !/* @__PURE__ */ Me(e)) {
    if (r[Symbol.toStringTag] === "Array Iterator") {
      const i = Object.create(Object.getPrototypeOf(r));
      return i.next = () => qi(r.next(), n), s !== wa[t] && Object.defineProperties(i, {
        return: {
          get() {
            const l = r.return;
            return typeof l == "function" ? l.bind(r) : l;
          }
        },
        throw: {
          get() {
            const l = r.throw;
            return typeof l == "function" ? l.bind(r) : l;
          }
        }
      }), i;
    }
    r._next = r.next, r.next = () => qi(r._next(), n);
  }
  return r;
}
function qi(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const wa = Array.prototype;
function Nt(e, t, n, o, s, r) {
  const i = zs(e), l = i !== e && !/* @__PURE__ */ Me(e), a = i[t];
  if (a !== wa[t]) {
    const c = a.apply(e, r);
    return l ? Ze(c) : c;
  }
  let u = n;
  i !== e && (l ? u = function(c, p) {
    return n.call(this, mt(e, c), p, e);
  } : n.length > 2 && (u = function(c, p) {
    return n.call(this, c, p, e);
  }));
  const d = a.call(i, u, o);
  return l && s ? s(d) : d;
}
function Gi(e, t, n, o) {
  const s = zs(e), r = s !== e && !/* @__PURE__ */ Me(e);
  let i = n, l = !1;
  s !== e && (r ? (l = o.length === 0, i = function(u, d, c) {
    return l && (l = !1, u = mt(e, u)), n.call(this, u, mt(e, d), c, e);
  }) : n.length > 3 && (i = function(u, d, c) {
    return n.call(this, u, d, c, e);
  }));
  const a = s[t](i, ...o);
  return l ? mt(e, a) : a;
}
function ir(e, t, n) {
  const o = /* @__PURE__ */ W(e);
  ye(o, "iterate", uo);
  const s = o[t](...n);
  return (s === -1 || s === !1) && /* @__PURE__ */ Zo(n[0]) ? (n[0] = /* @__PURE__ */ W(n[0]), o[t](...n)) : s;
}
function Vn(e, t, n = []) {
  Xe(), ai();
  const o = (/* @__PURE__ */ W(e))[t].apply(e, n);
  return ci(), Ye(), o;
}
const Zu = /* @__PURE__ */ Ht("__proto__,__v_isRef,__isVue"), ka = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(it)
);
function ed(e) {
  it(e) || (e = String(e));
  const t = /* @__PURE__ */ W(this);
  return ye(t, "has", e), t.hasOwnProperty(e);
}
class Na {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const s = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !s;
    if (n === "__v_isReadonly")
      return s;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return o === (s ? r ? La : Sa : r ? Aa : Oa).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const i = R(t);
    if (!s) {
      let a;
      if (i && (a = Qu[n]))
        return a;
      if (n === "hasOwnProperty")
        return ed;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ge(t) ? t : o
    );
    if ((it(n) ? ka.has(n) : Zu(n)) || (s || ye(t, "get", n), r))
      return l;
    if (/* @__PURE__ */ ge(l)) {
      const a = i && ri(n) ? l : l.value;
      return s && G(a) ? /* @__PURE__ */ Lr(a) : a;
    }
    return G(l) ? s ? /* @__PURE__ */ Lr(l) : /* @__PURE__ */ di(l) : l;
  }
}
class Ta extends Na {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, s) {
    let r = t[n];
    const i = R(t) && ri(n);
    if (!this._isShallow) {
      const u = /* @__PURE__ */ Qe(r);
      if (!/* @__PURE__ */ Me(o) && !/* @__PURE__ */ Qe(o) && (r = /* @__PURE__ */ W(r), o = /* @__PURE__ */ W(o)), !i && /* @__PURE__ */ ge(r) && !/* @__PURE__ */ ge(o))
        return u ? (process.env.NODE_ENV !== "production" && lt(
          `Set operation on key "${String(n)}" failed: target is readonly.`,
          t[n]
        ), !0) : (r.value = o, !0);
    }
    const l = i ? Number(n) < t.length : q(t, n), a = Reflect.set(
      t,
      n,
      o,
      /* @__PURE__ */ ge(t) ? t : s
    );
    return t === /* @__PURE__ */ W(s) && a && (l ? vt(o, r) && bt(t, "set", n, o, r) : bt(t, "add", n, o)), a;
  }
  deleteProperty(t, n) {
    const o = q(t, n), s = t[n], r = Reflect.deleteProperty(t, n);
    return r && o && bt(t, "delete", n, void 0, s), r;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!it(n) || !ka.has(n)) && ye(t, "has", n), o;
  }
  ownKeys(t) {
    return ye(
      t,
      "iterate",
      R(t) ? "length" : un
    ), Reflect.ownKeys(t);
  }
}
class Ca extends Na {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return process.env.NODE_ENV !== "production" && lt(
      `Set operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
  deleteProperty(t, n) {
    return process.env.NODE_ENV !== "production" && lt(
      `Delete operation on key "${String(n)}" failed: target is readonly.`,
      t
    ), !0;
  }
}
const td = /* @__PURE__ */ new Ta(), nd = /* @__PURE__ */ new Ca(), od = /* @__PURE__ */ new Ta(!0), sd = /* @__PURE__ */ new Ca(!0), Sr = (e) => e, Do = (e) => Reflect.getPrototypeOf(e);
function rd(e, t, n) {
  return function(...o) {
    const s = this.__v_raw, r = /* @__PURE__ */ W(s), i = It(r), l = e === "entries" || e === Symbol.iterator && i, a = e === "keys" && i, u = s[e](...o), d = n ? Sr : t ? Gt : Ze;
    return !t && ye(
      r,
      "iterate",
      a ? Ar : un
    ), ie(
      // inheriting all iterator properties
      Object.create(u),
      {
        // iterator protocol
        next() {
          const { value: c, done: p } = u.next();
          return p ? { value: c, done: p } : {
            value: l ? [d(c[0]), d(c[1])] : d(c),
            done: p
          };
        }
      }
    );
  };
}
function Mo(e) {
  return function(...t) {
    if (process.env.NODE_ENV !== "production") {
      const n = t[0] ? `on key "${t[0]}" ` : "";
      lt(
        `${Ks(e)} operation ${n}failed: target is readonly.`,
        /* @__PURE__ */ W(this)
      );
    }
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function id(e, t) {
  const n = {
    get(s) {
      const r = this.__v_raw, i = /* @__PURE__ */ W(r), l = /* @__PURE__ */ W(s);
      e || (vt(s, l) && ye(i, "get", s), ye(i, "get", l));
      const { has: a } = Do(i), u = t ? Sr : e ? Gt : Ze;
      if (a.call(i, s))
        return u(r.get(s));
      if (a.call(i, l))
        return u(r.get(l));
      r !== i && r.get(s);
    },
    get size() {
      const s = this.__v_raw;
      return !e && ye(/* @__PURE__ */ W(s), "iterate", un), s.size;
    },
    has(s) {
      const r = this.__v_raw, i = /* @__PURE__ */ W(r), l = /* @__PURE__ */ W(s);
      return e || (vt(s, l) && ye(i, "has", s), ye(i, "has", l)), s === l ? r.has(s) : r.has(s) || r.has(l);
    },
    forEach(s, r) {
      const i = this, l = i.__v_raw, a = /* @__PURE__ */ W(l), u = t ? Sr : e ? Gt : Ze;
      return !e && ye(a, "iterate", un), l.forEach((d, c) => s.call(r, u(d), u(c), i));
    }
  };
  return ie(
    n,
    e ? {
      add: Mo("add"),
      set: Mo("set"),
      delete: Mo("delete"),
      clear: Mo("clear")
    } : {
      add(s) {
        const r = /* @__PURE__ */ W(this), i = Do(r), l = /* @__PURE__ */ W(s), a = !t && !/* @__PURE__ */ Me(s) && !/* @__PURE__ */ Qe(s) ? l : s;
        return i.has.call(r, a) || vt(s, a) && i.has.call(r, s) || vt(l, a) && i.has.call(r, l) || (r.add(a), bt(r, "add", a, a)), this;
      },
      set(s, r) {
        !t && !/* @__PURE__ */ Me(r) && !/* @__PURE__ */ Qe(r) && (r = /* @__PURE__ */ W(r));
        const i = /* @__PURE__ */ W(this), { has: l, get: a } = Do(i);
        let u = l.call(i, s);
        u ? process.env.NODE_ENV !== "production" && Ji(i, l, s) : (s = /* @__PURE__ */ W(s), u = l.call(i, s));
        const d = a.call(i, s);
        return i.set(s, r), u ? vt(r, d) && bt(i, "set", s, r, d) : bt(i, "add", s, r), this;
      },
      delete(s) {
        const r = /* @__PURE__ */ W(this), { has: i, get: l } = Do(r);
        let a = i.call(r, s);
        a ? process.env.NODE_ENV !== "production" && Ji(r, i, s) : (s = /* @__PURE__ */ W(s), a = i.call(r, s));
        const u = l ? l.call(r, s) : void 0, d = r.delete(s);
        return a && bt(r, "delete", s, void 0, u), d;
      },
      clear() {
        const s = /* @__PURE__ */ W(this), r = s.size !== 0, i = process.env.NODE_ENV !== "production" ? It(s) ? new Map(s) : new Set(s) : void 0, l = s.clear();
        return r && bt(
          s,
          "clear",
          void 0,
          void 0,
          i
        ), l;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((s) => {
    n[s] = rd(s, e, t);
  }), n;
}
function qs(e, t) {
  const n = id(e, t);
  return (o, s, r) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_isShallow" ? t : s === "__v_raw" ? o : Reflect.get(
    q(n, s) && s in o ? n : o,
    s,
    r
  );
}
const ld = {
  get: /* @__PURE__ */ qs(!1, !1)
}, ad = {
  get: /* @__PURE__ */ qs(!1, !0)
}, cd = {
  get: /* @__PURE__ */ qs(!0, !1)
}, ud = {
  get: /* @__PURE__ */ qs(!0, !0)
};
function Ji(e, t, n) {
  const o = /* @__PURE__ */ W(n);
  if (o !== n && t.call(e, o)) {
    const s = si(e);
    lt(
      `Reactive ${s} contains both the raw and reactive versions of the same object${s === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
const Oa = /* @__PURE__ */ new WeakMap(), Aa = /* @__PURE__ */ new WeakMap(), Sa = /* @__PURE__ */ new WeakMap(), La = /* @__PURE__ */ new WeakMap();
function dd(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function di(e) {
  return /* @__PURE__ */ Qe(e) ? e : Gs(
    e,
    !1,
    td,
    ld,
    Oa
  );
}
// @__NO_SIDE_EFFECTS__
function fd(e) {
  return Gs(
    e,
    !1,
    od,
    ad,
    Aa
  );
}
// @__NO_SIDE_EFFECTS__
function Lr(e) {
  return Gs(
    e,
    !0,
    nd,
    cd,
    Sa
  );
}
// @__NO_SIDE_EFFECTS__
function yt(e) {
  return Gs(
    e,
    !0,
    sd,
    ud,
    La
  );
}
function Gs(e, t, n, o, s) {
  if (!G(e))
    return process.env.NODE_ENV !== "production" && lt(
      `value cannot be made ${t ? "readonly" : "reactive"}: ${String(
        e
      )}`
    ), e;
  if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const r = s.get(e);
  if (r)
    return r;
  const i = dd(si(e));
  if (i === 0)
    return e;
  const l = new Proxy(
    e,
    i === 2 ? o : n
  );
  return s.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
  return /* @__PURE__ */ Qe(e) ? /* @__PURE__ */ Rt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Qe(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Me(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Zo(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function W(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ W(t) : e;
}
function Da(e) {
  return !q(e, "__v_skip") && Object.isExtensible(e) && Qo(e, "__v_skip", !0), e;
}
const Ze = (e) => G(e) ? /* @__PURE__ */ di(e) : e, Gt = (e) => G(e) ? /* @__PURE__ */ Lr(e) : e;
// @__NO_SIDE_EFFECTS__
function ge(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function pe(e) {
  return Ma(e, !1);
}
// @__NO_SIDE_EFFECTS__
function pd(e) {
  return Ma(e, !0);
}
function Ma(e, t) {
  return /* @__PURE__ */ ge(e) ? e : new hd(e, t);
}
class hd {
  constructor(t, n) {
    this.dep = new Ws(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ W(t), this._value = n ? t : Ze(t), this.__v_isShallow = n;
  }
  get value() {
    return process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || /* @__PURE__ */ Me(t) || /* @__PURE__ */ Qe(t);
    t = o ? t : /* @__PURE__ */ W(t), vt(t, n) && (this._rawValue = t, this._value = o ? t : Ze(t), process.env.NODE_ENV !== "production" ? this.dep.trigger({
      target: this,
      type: "set",
      key: "value",
      newValue: t,
      oldValue: n
    }) : this.dep.trigger());
  }
}
function Ia(e) {
  return /* @__PURE__ */ ge(e) ? e.value : e;
}
const md = {
  get: (e, t, n) => t === "__v_raw" ? e : Ia(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const s = e[t];
    return /* @__PURE__ */ ge(s) && !/* @__PURE__ */ ge(n) ? (s.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function Ra(e) {
  return /* @__PURE__ */ Rt(e) ? e : new Proxy(e, md);
}
class gd {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new Ws(), { get: o, set: s } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = s;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function vd(e) {
  return new gd(e);
}
class bd {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Ws(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = co - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Q !== this)
      return va(this, !0), !0;
    process.env.NODE_ENV;
  }
  get value() {
    const t = process.env.NODE_ENV !== "production" ? this.dep.track({
      target: this,
      type: "get",
      key: "value"
    }) : this.dep.track();
    return Ea(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter ? this.setter(t) : process.env.NODE_ENV !== "production" && lt("Write operation failed: computed value is readonly");
  }
}
// @__NO_SIDE_EFFECTS__
function yd(e, t, n = !1) {
  let o, s;
  $(e) ? o = e : (o = e.get, s = e.set);
  const r = new bd(o, s, n);
  return process.env.NODE_ENV !== "production" && t && !n && (r.onTrack = t.onTrack, r.onTrigger = t.onTrigger), r;
}
const Io = {}, es = /* @__PURE__ */ new WeakMap();
let on;
function Ed(e, t = !1, n = on) {
  if (n) {
    let o = es.get(n);
    o || es.set(n, o = []), o.push(e);
  } else process.env.NODE_ENV !== "production" && !t && lt(
    "onWatcherCleanup() was called when there was no active watcher to associate with."
  );
}
function xd(e, t, n = Z) {
  const { immediate: o, deep: s, once: r, scheduler: i, augmentJob: l, call: a } = n, u = (M) => {
    (n.onWarn || lt)(
      "Invalid watch source: ",
      M,
      "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types."
    );
  }, d = (M) => s ? M : /* @__PURE__ */ Me(M) || s === !1 || s === 0 ? Mt(M, 1) : Mt(M);
  let c, p, m, w, g = !1, y = !1;
  if (/* @__PURE__ */ ge(e) ? (p = () => e.value, g = /* @__PURE__ */ Me(e)) : /* @__PURE__ */ Rt(e) ? (p = () => d(e), g = !0) : R(e) ? (y = !0, g = e.some((M) => /* @__PURE__ */ Rt(M) || /* @__PURE__ */ Me(M)), p = () => e.map((M) => {
    if (/* @__PURE__ */ ge(M))
      return M.value;
    if (/* @__PURE__ */ Rt(M))
      return d(M);
    if ($(M))
      return a ? a(M, 2) : M();
    process.env.NODE_ENV !== "production" && u(M);
  })) : $(e) ? t ? p = a ? () => a(e, 2) : e : p = () => {
    if (m) {
      Xe();
      try {
        m();
      } finally {
        Ye();
      }
    }
    const M = on;
    on = c;
    try {
      return a ? a(e, 3, [w]) : e(w);
    } finally {
      on = M;
    }
  } : (p = me, process.env.NODE_ENV !== "production" && u(e)), t && s) {
    const M = p, ee = s === !0 ? 1 / 0 : s;
    p = () => Mt(M(), ee);
  }
  const A = Ju(), D = () => {
    c.stop(), A && A.active && ni(A.effects, c);
  };
  if (r && t) {
    const M = t;
    t = (...ee) => {
      try {
        return M(...ee);
      } finally {
        D();
      }
    };
  }
  let I = y ? new Array(e.length).fill(Io) : Io;
  const j = (M) => {
    if (!(!(c.flags & 1) || !c.dirty && !M))
      if (t) {
        const ee = c.run();
        if (M || s || g || (y ? ee.some((Ee, de) => vt(Ee, I[de])) : vt(ee, I))) {
          const Ee = on;
          Xe();
          try {
            m && m(), on = c;
            const de = [
              ee,
              // pass undefined as the old value when it's changed for the first time
              I === Io ? void 0 : y && I[0] === Io ? [] : I,
              w
            ];
            I = ee, a ? a(t, 3, de) : (
              // @ts-expect-error
              t(...de)
            );
          } finally {
            on = Ee, Ye();
          }
        }
      } else
        c.run();
  };
  return l && l(j), c = new ma(p), c.scheduler = i ? () => i(j, !1) : j, w = (M) => Ed(M, !1, c), m = c.onStop = () => {
    const M = es.get(c);
    if (M) {
      if (a)
        a(M, 4);
      else
        for (const ee of M) ee();
      es.delete(c);
    }
  }, process.env.NODE_ENV !== "production" && (c.onTrack = n.onTrack, c.onTrigger = n.onTrigger), t ? o ? j(!0) : I = c.run() : i ? i(j.bind(null, !0), !0) : c.run(), D.pause = c.pause.bind(c), D.resume = c.resume.bind(c), D.stop = D, D;
}
function Mt(e, t = 1 / 0, n) {
  if (t <= 0 || !G(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ge(e))
    Mt(e.value, t, n);
  else if (R(e))
    for (let o = 0; o < e.length; o++)
      Mt(e[o], t, n);
  else if (Pt(e) || It(e))
    e.forEach((o) => {
      Mt(o, t, n);
    });
  else if (da(e)) {
    for (const o in e)
      Mt(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && Mt(e[o], t, n);
  }
  return e;
}
const dn = [];
function Uo(e) {
  dn.push(e);
}
function Ko() {
  dn.pop();
}
let lr = !1;
function O(e, ...t) {
  if (lr) return;
  lr = !0, Xe();
  const n = dn.length ? dn[dn.length - 1].component : null, o = n && n.appContext.config.warnHandler, s = _d();
  if (o)
    In(
      o,
      n,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        e + t.map((r) => {
          var i, l;
          return (l = (i = r.toString) == null ? void 0 : i.call(r)) != null ? l : JSON.stringify(r);
        }).join(""),
        n && n.proxy,
        s.map(
          ({ vnode: r }) => `at <${Oo(n, r.type)}>`
        ).join(`
`),
        s
      ]
    );
  else {
    const r = [`[Vue warn]: ${e}`, ...t];
    s.length && r.push(`
`, ...wd(s)), console.warn(...r);
  }
  Ye(), lr = !1;
}
function _d() {
  let e = dn[dn.length - 1];
  if (!e)
    return [];
  const t = [];
  for (; e; ) {
    const n = t[0];
    n && n.vnode === e ? n.recurseCount++ : t.push({
      vnode: e,
      recurseCount: 0
    });
    const o = e.component && e.component.parent;
    e = o && o.vnode;
  }
  return t;
}
function wd(e) {
  const t = [];
  return e.forEach((n, o) => {
    t.push(...o === 0 ? [] : [`
`], ...kd(n));
  }), t;
}
function kd({ vnode: e, recurseCount: t }) {
  const n = t > 0 ? `... (${t} recursive calls)` : "", o = e.component ? e.component.parent == null : !1, s = ` at <${Oo(
    e.component,
    e.type,
    o
  )}`, r = ">" + n;
  return e.props ? [s, ...Nd(e.props), r] : [s + r];
}
function Nd(e) {
  const t = [], n = Object.keys(e);
  return n.slice(0, 3).forEach((o) => {
    t.push(...Pa(o, e[o]));
  }), n.length > 3 && t.push(" ..."), t;
}
function Pa(e, t, n) {
  return te(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ ge(t) ? (t = Pa(e, /* @__PURE__ */ W(t.value), !0), n ? t : [`${e}=Ref<`, t, ">"]) : $(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ W(t), n ? t : [`${e}=`, t]);
}
const fi = {
  sp: "serverPrefetch hook",
  bc: "beforeCreate hook",
  c: "created hook",
  bm: "beforeMount hook",
  m: "mounted hook",
  bu: "beforeUpdate hook",
  u: "updated",
  bum: "beforeUnmount hook",
  um: "unmounted hook",
  a: "activated hook",
  da: "deactivated hook",
  ec: "errorCaptured hook",
  rtc: "renderTracked hook",
  rtg: "renderTriggered hook",
  0: "setup function",
  1: "render function",
  2: "watcher getter",
  3: "watcher callback",
  4: "watcher cleanup function",
  5: "native event handler",
  6: "component event handler",
  7: "vnode hook",
  8: "directive hook",
  9: "transition hook",
  10: "app errorHandler",
  11: "app warnHandler",
  12: "ref function",
  13: "async component loader",
  14: "scheduler flush",
  15: "component update",
  16: "app unmount cleanup function"
};
function In(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (s) {
    ko(s, t, n);
  }
}
function at(e, t, n, o) {
  if ($(e)) {
    const s = In(e, t, n, o);
    return s && oi(s) && s.catch((r) => {
      ko(r, t, n, void 0, !0);
    }), s;
  }
  if (R(e)) {
    const s = [];
    for (let r = 0; r < e.length; r++)
      s.push(at(e[r], t, n, o));
    return s;
  } else process.env.NODE_ENV !== "production" && O(
    `Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`
  );
}
function ko(e, t, n, o = !0, s = !1) {
  const r = t ? t.vnode : null, { errorHandler: i, throwUnhandledErrorInProduction: l } = t && t.appContext.config || Z;
  if (t) {
    let a = t.parent;
    const u = t.proxy, d = process.env.NODE_ENV !== "production" ? fi[n] : `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const c = a.ec;
      if (c && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!s || a.scope.active)) {
        for (let p = 0; p < c.length; p++)
          if (c[p](e, u, d) === !1)
            return;
      }
      a = a.parent;
    }
    if (i) {
      Xe(), In(i, null, 10, [
        e,
        u,
        d
      ]), Ye();
      return;
    }
  }
  Td(e, n, r, o, l);
}
function Td(e, t, n, o = !0, s = !1) {
  if (process.env.NODE_ENV !== "production") {
    const r = fi[t];
    if (n && Uo(n), O(`Unhandled error${r ? ` during execution of ${r}` : ""}`), n && Ko(), o)
      throw e;
    console.error(e);
  } else {
    if (s)
      throw e;
    console.error(e);
  }
}
const Se = [];
let tt = -1;
const gt = [];
let Ft = null, xn = 0;
const Va = /* @__PURE__ */ Promise.resolve();
let ts = null;
const Cd = 100;
function Tn(e) {
  const t = ts || Va;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Od(e) {
  let t = tt + 1, n = Se.length;
  for (; t < n; ) {
    const o = t + n >>> 1, s = Se[o], r = po(s);
    r < e || r === e && s.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function fo(e) {
  if (!(e.flags & 1)) {
    const t = po(e), n = Se[Se.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= po(n) ? Se.push(e) : Se.splice(Od(t), 0, e), e.flags |= 1, Ha();
  }
}
function Ha() {
  ts || (ts = Va.then(Ba));
}
function Dr(e) {
  if (!R(e))
    Ft && e.id === -1 ? Ft.splice(xn + 1, 0, e) : e.flags & 1 || (gt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      gt.push(e[t]);
  Ha();
}
function $a(e, t, n, o = tt + 1) {
  for (process.env.NODE_ENV !== "production" && (n = n || /* @__PURE__ */ new Map()); o < Se.length; o++) {
    const s = Se[o];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid || t !== void 0 && !(s.id >= t) || process.env.NODE_ENV !== "production" && pi(n, s))
        continue;
      Se.splice(o, 1), o = e ? o - 1 : tt, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function ja(e, t, n = 0) {
  if (gt.length) {
    let o = gt, s = 0;
    if (t) {
      o = [];
      for (let i = 0; i < gt.length; i++) {
        const l = gt[i];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? gt[s++] = l : o.push(l);
      }
    }
    const r = [...new Set(o)].sort((i, l) => po(i) - po(l));
    if (gt.length = s, Ft) {
      for (let i = 0; i < r.length; i++)
        Ft.push(r[i]);
      return;
    }
    for (Ft = r, process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map()), xn = 0; xn < Ft.length; xn++) {
      const i = Ft[xn];
      process.env.NODE_ENV !== "production" && pi(e, i) || (i.flags & 4 && (i.flags &= -2), i.flags & 8 || i(), i.flags &= -2);
    }
    Ft = null, xn = 0;
  }
}
let ar = !1;
function Ad(e, t) {
  if (ar) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(gt);
  e(), ar = !0;
  try {
    $a(void 0, t), ja(void 0, n, t);
  } finally {
    ar = !1;
  }
}
const po = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Ba(e) {
  process.env.NODE_ENV !== "production" && (e = e || /* @__PURE__ */ new Map());
  const t = process.env.NODE_ENV !== "production" ? (n) => pi(e, n) : me;
  try {
    for (tt = 0; tt < Se.length; tt++) {
      const n = Se[tt];
      if (n && !(n.flags & 8)) {
        if (process.env.NODE_ENV !== "production" && t(n))
          continue;
        n.flags & 4 && (n.flags &= -2), In(
          n,
          n.i,
          n.i ? 15 : 14
        ), n.flags & 4 || (n.flags &= -2);
      }
    }
  } finally {
    for (; tt < Se.length; tt++) {
      const n = Se[tt];
      n && (n.flags &= -2);
    }
    tt = -1, Se.length = 0, ja(e), ts = null, (Se.length || gt.length) && Ba(e);
  }
}
function pi(e, t) {
  const n = e.get(t) || 0;
  if (n > Cd) {
    const o = t.i, s = o && xc(o.type);
    return ko(
      `Maximum recursive updates exceeded${s ? ` in component <${s}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
      null,
      10
    ), !0;
  }
  return e.set(t, n + 1), !1;
}
let We = !1;
const Xi = (e) => {
  try {
    return We;
  } finally {
    We = e;
  }
}, sn = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (wo().__VUE_HMR_RUNTIME__ = {
  createRecord: cr(Fa),
  rerender: cr(Dd),
  reload: cr(Md)
});
const mn = /* @__PURE__ */ new Map();
function Sd(e) {
  const t = e.type.__hmrId;
  let n = mn.get(t);
  n || (Fa(t, e.type), n = mn.get(t)), n.instances.add(e);
}
function Ld(e) {
  mn.get(e.type.__hmrId).instances.delete(e);
}
function Fa(e, t) {
  return mn.has(e) ? !1 : (mn.set(e, {
    initialDef: ns(t),
    instances: /* @__PURE__ */ new Set()
  }), !0);
}
function ns(e) {
  return _c(e) ? e.__vccOpts : e;
}
function Dd(e, t) {
  const n = mn.get(e);
  n && (n.initialDef.render = t, [...n.instances].forEach((o) => {
    t && (o.render = t, ns(o.type).render = t), o.renderCache = [], We = !0, o.job.flags & 8 || o.update(), We = !1;
  }));
}
function Md(e, t) {
  const n = mn.get(e);
  if (!n) return;
  t = ns(t), Yi(n.initialDef, t);
  const o = [...n.instances];
  for (let s = 0; s < o.length; s++) {
    const r = o[s], i = ns(r.type);
    let l = sn.get(i);
    if (l || (i !== n.initialDef && Yi(i, t), sn.set(i, l = /* @__PURE__ */ new Set())), l.add(r), r.appContext.propsCache.delete(r.type), r.appContext.emitsCache.delete(r.type), r.appContext.optionsCache.delete(r.type), r.ceReload)
      l.add(r), r.ceReload(t.styles), l.delete(r);
    else if (r.parent) {
      const a = () => {
        if (!r.scope.active) return;
        const u = r.asyncDep && !r.asyncResolved ? r : xi(r.parent);
        if (u) {
          u.asyncDep.catch(me).then(() => {
            r.scope.active && (u.asyncResolved || !u.scope.active) && fo(a);
          });
          return;
        }
        l = sn.get(i), l || sn.set(i, l = /* @__PURE__ */ new Set()), l.add(r), We = !0;
        try {
          r.parent.update();
        } finally {
          We = !1, l.delete(r), Dr(() => sn.clear());
        }
      };
      fo(a);
    } else r.appContext.reload ? r.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn(
      "[HMR] Root or manually mounted instance modified. Full reload required."
    );
    r.root.ce && r !== r.root && r.root.ce._removeChildStyle(i);
  }
  Dr(() => {
    sn.clear();
  });
}
function Yi(e, t) {
  ie(e, t);
  for (const n in e)
    n !== "__file" && !(n in t) && delete e[n];
}
function cr(e) {
  return (t, n) => {
    try {
      return e(t, n);
    } catch (o) {
      console.error(o), console.warn(
        "[HMR] Something went wrong during Vue component hot-reload. Full reload required."
      );
    }
  };
}
let ot, jn = [], Mr = !1;
function No(e, ...t) {
  ot ? ot.emit(e, ...t) : Mr || jn.push({ event: e, args: t });
}
function hi(e, t) {
  var n, o;
  ot = e, ot ? (ot.enabled = !0, jn.forEach(({ event: s, args: r }) => ot.emit(s, ...r)), jn = []) : /* handle late devtools injection - only do this if we are in an actual */ /* browser environment to avoid the timer handle stalling test runner exit */ /* (#4815) */ typeof window < "u" && // some envs mock window but not fully
  window.HTMLElement && // also exclude jsdom
  // eslint-disable-next-line no-restricted-syntax
  !((o = (n = window.navigator) == null ? void 0 : n.userAgent) != null && o.includes("jsdom")) ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((r) => {
    hi(r, t);
  }), setTimeout(() => {
    ot || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, Mr = !0, jn = []);
  }, 3e3)) : (Mr = !0, jn = []);
}
function Id(e, t) {
  No("app:init", e, t, {
    Fragment: he,
    Text: To,
    Comment: Be,
    Static: qo
  });
}
function Rd(e) {
  No("app:unmount", e);
}
const Pd = /* @__PURE__ */ mi(
  "component:added"
  /* COMPONENT_ADDED */
), Ua = /* @__PURE__ */ mi(
  "component:updated"
  /* COMPONENT_UPDATED */
), Vd = /* @__PURE__ */ mi(
  "component:removed"
  /* COMPONENT_REMOVED */
), Hd = (e) => {
  ot && typeof ot.cleanupBuffer == "function" && // remove the component if it wasn't buffered
  !ot.cleanupBuffer(e) && Vd(e);
};
// @__NO_SIDE_EFFECTS__
function mi(e) {
  return (t) => {
    No(
      e,
      t.appContext.app,
      t.uid,
      t.parent ? t.parent.uid : void 0,
      t
    );
  };
}
const $d = /* @__PURE__ */ Ka(
  "perf:start"
  /* PERFORMANCE_START */
), jd = /* @__PURE__ */ Ka(
  "perf:end"
  /* PERFORMANCE_END */
);
function Ka(e) {
  return (t, n, o) => {
    No(e, t.appContext.app, t.uid, t, n, o);
  };
}
function Bd(e, t, n) {
  No(
    "component:emit",
    e.appContext.app,
    e,
    t,
    n
  );
}
let Le = null, Wa = null;
function os(e) {
  const t = Le;
  return Le = e, Wa = e && e.type.__scopeId || null, t;
}
function Fd(e, t = Le, n) {
  if (!t || e._n)
    return e;
  const o = (...s) => {
    o._d && cs(-1);
    const r = os(t), i = pn.length;
    let l;
    try {
      l = e(...s);
    } finally {
      for (let a = pn.length; a > i; a--) pc();
      os(r), o._d && cs(1);
    }
    return process.env.NODE_ENV !== "production" && Ua(t), l;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function za(e) {
  Su(e) && O("Do not use built-in directive ids as custom directive id: " + e);
}
function Ne(e, t) {
  if (Le === null)
    return process.env.NODE_ENV !== "production" && O("withDirectives can only be used inside render functions."), e;
  const n = Qs(Le), o = e.dirs || (e.dirs = []);
  for (let s = 0; s < t.length; s++) {
    let [r, i, l, a = Z] = t[s];
    r && ($(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && Mt(i), o.push({
      dir: r,
      instance: n,
      value: i,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function Zt(e, t, n, o) {
  let s = e;
  if (o === "beforeMount")
    e._mount = e;
  else if (o === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (o === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (s = l, l._mount = void 0);
  }
  const r = s.dirs, i = t && t.dirs;
  for (let l = 0; l < r.length; l++) {
    let a = r[l];
    i ? a.oldValue = i[l].value : o === "mounted" && a.oldValue !== void 0 && (a = ie({}, a, { oldValue: void 0 }));
    let u = a.dir[o];
    u && (Xe(), at(u, n, 8, [
      e.el,
      a,
      s,
      t
    ]), Ye());
  }
}
function Ud(e, t) {
  if (process.env.NODE_ENV !== "production" && (!be || be.isMounted) && O("provide() can only be used inside setup()."), be) {
    let n = be.provides;
    const o = be.parent && be.parent.provides;
    o === n && (n = be.provides = Object.create(o)), n[e] = t;
  }
}
function Wo(e, t, n = !1) {
  const o = _i();
  if (o || Cn) {
    let s = Cn ? Cn._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (s && e in s)
      return s[e];
    if (arguments.length > 1)
      return n && $(t) ? t.call(o && o.proxy) : t;
    process.env.NODE_ENV !== "production" && O(`injection "${String(e)}" not found.`);
  } else process.env.NODE_ENV !== "production" && O("inject() can only be used inside setup() or functional components.");
}
const Kd = /* @__PURE__ */ Symbol.for("v-scx"), Wd = () => {
  {
    const e = Wo(Kd);
    return e || process.env.NODE_ENV !== "production" && O(
      "Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."
    ), e;
  }
};
function zd(e, t) {
  return gi(e, null, t);
}
function Gn(e, t, n) {
  return process.env.NODE_ENV !== "production" && !$(t) && O(
    "`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."
  ), gi(e, t, n);
}
function gi(e, t, n = Z) {
  const { immediate: o, deep: s, flush: r, once: i } = n;
  process.env.NODE_ENV !== "production" && !t && (o !== void 0 && O(
    'watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.'
  ), s !== void 0 && O(
    'watch() "deep" option is only respected when using the watch(source, callback, options?) signature.'
  ), i !== void 0 && O(
    'watch() "once" option is only respected when using the watch(source, callback, options?) signature.'
  ));
  const l = ie({}, n);
  process.env.NODE_ENV !== "production" && (l.onWarn = O);
  const a = t && o || !t && r !== "post";
  let u;
  if (vo) {
    if (r === "sync") {
      const m = Wd();
      u = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!a) {
      const m = () => {
      };
      return m.stop = me, m.resume = me, m.pause = me, m;
    }
  }
  const d = be;
  l.call = (m, w, g) => at(m, d, w, g);
  let c = !1;
  r === "post" ? l.scheduler = (m) => {
    m.i = d, Ae(m, d && d.suspense);
  } : r !== "sync" && (c = !0, l.scheduler = (m, w) => {
    w ? m() : fo(m);
  }), l.augmentJob = (m) => {
    t && (m.flags |= 4), c && (m.flags |= 2, d && (m.id = d.uid, m.i = d));
  };
  const p = xd(e, t, l);
  return vo && (u ? u.push(p) : a && p()), p;
}
function qd(e, t, n) {
  const o = this.proxy, s = te(e) ? e.includes(".") ? qa(o, e) : () => o[e] : e.bind(o, o);
  let r;
  $(t) ? r = t : (r = t.handler, n = t);
  const i = Co(this), l = gi(s, r.bind(o), n);
  return i(), l;
}
function qa(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let s = 0; s < n.length && o; s++)
      o = o[n[s]];
    return o;
  };
}
const Gd = /* @__PURE__ */ Symbol("_vte"), Js = (e) => e.__isTeleport, ur = /* @__PURE__ */ Symbol("_leaveCb");
function Jd(e) {
  let t = e[0];
  if (e.length > 1) {
    let n = !1;
    for (const o of e)
      if (o.type !== Be) {
        if (process.env.NODE_ENV !== "production" && n) {
          O(
            "<transition> can only be used on a single element or component. Use <transition-group> for lists."
          );
          break;
        }
        if (t = o, n = !0, process.env.NODE_ENV === "production") break;
      }
  }
  return t;
}
function Ga(e) {
  if (!Xs(e))
    return Js(e.type) && e.children ? Jd(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && $(n.default))
      return n.default();
  }
}
function Jn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    Jn(
      Js(n.type) && Ga(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const o = n.isHydrating ? n.pendingBranch : n.activeBranch;
      o && Jn(o, t.clone(o));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === he && R(e.children)) {
    const n = Rn(e.children, !1);
    n && Jn(n, t);
  }
}
function Ir(e) {
  if (e.component)
    return Ir(e.component.subTree);
  if (e.type === he) {
    const t = R(e.children) && Rn(e.children, !1);
    return t ? Ir(t) : void 0;
  }
  if (e.type !== Be)
    return e;
}
// @__NO_SIDE_EFFECTS__
function Xd(e, t) {
  return $(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    ie({ name: e.name }, t, { setup: e })
  ) : e;
}
function Ja(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
const Qi = /* @__PURE__ */ new WeakSet();
function Zi(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const ss = /* @__PURE__ */ new WeakMap();
function Xn(e, t, n, o, s = !1) {
  if (R(e)) {
    e.forEach(
      (g, y) => Xn(
        g,
        t && (R(t) ? t[y] : t),
        n,
        o,
        s
      )
    );
    return;
  }
  if (Yn(o) && !s) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && Xn(e, t, n, o.component.subTree);
    return;
  }
  const r = o.shapeFlag & 4 ? Qs(o.component) : o.el, i = s ? null : r, { i: l, r: a } = e;
  if (process.env.NODE_ENV !== "production" && !l) {
    O(
      "Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function."
    );
    return;
  }
  const u = t && t.r, d = l.refs === Z ? l.refs = {} : l.refs, c = l.setupState, p = /* @__PURE__ */ W(c), m = c === Z ? ca : (g) => process.env.NODE_ENV !== "production" && (q(p, g) && !/* @__PURE__ */ ge(p[g]) && O(
    `Template ref "${g}" used on a non-ref value. It will not work in the production build.`
  ), Qi.has(p[g])) || Zi(d, g) ? !1 : q(p, g), w = (g, y) => !(process.env.NODE_ENV !== "production" && Qi.has(g) || y && Zi(d, y));
  if (u != null && u !== a) {
    if (el(t), te(u))
      d[u] = null, m(u) && (c[u] = null);
    else if (/* @__PURE__ */ ge(u)) {
      const g = t;
      w(u, g.k) && (u.value = null), g.k && (d[g.k] = null);
    }
  }
  if ($(a))
    In(a, l, 12, [i, d]);
  else {
    const g = te(a), y = /* @__PURE__ */ ge(a);
    if (g || y) {
      const A = () => {
        if (e.f) {
          const D = g ? m(a) ? c[a] : d[a] : w(a) || !e.k ? a.value : d[e.k];
          if (s)
            R(D) && ni(D, r);
          else if (R(D))
            D.includes(r) || D.push(r);
          else if (g)
            d[a] = [r], m(a) && (c[a] = d[a]);
          else {
            const I = [r];
            w(a, e.k) && (a.value = I), e.k && (d[e.k] = I);
          }
        } else g ? (d[a] = i, m(a) && (c[a] = i)) : y ? (w(a, e.k) && (a.value = i), e.k && (d[e.k] = i)) : process.env.NODE_ENV !== "production" && O("Invalid template ref type:", a, `(${typeof a})`);
      };
      if (i) {
        const D = () => {
          A(), ss.delete(e);
        };
        D.id = -1, ss.set(e, D), Ae(D, n);
      } else
        el(e), A();
    } else process.env.NODE_ENV !== "production" && O("Invalid template ref type:", a, `(${typeof a})`);
  }
}
function el(e) {
  const t = ss.get(e);
  t && (t.flags |= 8, ss.delete(e));
}
wo().requestIdleCallback;
wo().cancelIdleCallback;
const Yn = (e) => !!e.type.__asyncLoader, Xs = (e) => e.type.__isKeepAlive;
function Yd(e, t) {
  Xa(e, "a", t);
}
function Qd(e, t) {
  Xa(e, "da", t);
}
function Xa(e, t, n = be) {
  const o = e.__wdc || (e.__wdc = () => {
    let s = n;
    for (; s; ) {
      if (s.isDeactivated)
        return;
      s = s.parent;
    }
    return e();
  });
  if (ho(t, o, n), n) {
    let s = n.parent;
    for (; s && s.parent; )
      Xs(s.parent.vnode) && Zd(o, t, n, s), s = s.parent;
  }
}
function Zd(e, t, n, o) {
  const s = ho(
    t,
    e,
    o,
    !0
    /* prepend */
  ), r = ho(
    "um",
    () => ni(o[t], s),
    n
  );
  r.flags = 16;
}
function ho(e, t, n = be, o = !1) {
  if (n) {
    const s = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...i) => {
      Xe();
      const l = Co(n), a = at(t, n, e, i);
      return l(), Ye(), a;
    });
    return o ? s.unshift(r) : s.push(r), r;
  } else if (process.env.NODE_ENV !== "production") {
    const s = nn(fi[e].replace(/ hook$/, ""));
    O(
      `${s} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`
    );
  }
}
const $t = (e) => (t, n = be) => {
  (!vo || e === "sp") && ho(e, (...o) => t(...o), n);
}, ef = $t("bm"), rs = $t("m"), tf = $t(
  "bu"
), nf = $t("u"), vi = $t(
  "bum"
), of = $t("um"), sf = $t(
  "sp"
), rf = $t("rtg"), lf = $t("rtc");
function af(e, t = be) {
  ho("ec", e, t);
}
const cf = /* @__PURE__ */ Symbol.for("v-ndc");
function dr(e, t, n, o) {
  let s;
  const r = n, i = R(e);
  if (i || te(e)) {
    const l = i && /* @__PURE__ */ Rt(e);
    let a = !1, u = !1;
    l && (a = !/* @__PURE__ */ Me(e), u = /* @__PURE__ */ Qe(e), e = zs(e)), s = new Array(e.length);
    for (let d = 0, c = e.length; d < c; d++)
      s[d] = t(
        a ? u ? Gt(Ze(e[d])) : Ze(e[d]) : e[d],
        d,
        void 0,
        r
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      process.env.NODE_ENV !== "production" && O(
        `The v-for range expects a positive integer value but got ${e}.`
      ), s = [];
    else {
      s = new Array(e);
      for (let l = 0; l < e; l++)
        s[l] = t(l + 1, l, void 0, r);
    }
  else if (G(e))
    if (e[Symbol.iterator])
      s = Array.from(
        e,
        (l, a) => t(l, a, void 0, r)
      );
    else {
      const l = Object.keys(e);
      s = new Array(l.length);
      for (let a = 0, u = l.length; a < u; a++) {
        const d = l[a];
        s[a] = t(e[d], d, a, r);
      }
    }
  else
    s = [];
  return s;
}
const Rr = (e) => e ? yc(e) ? Qs(e) : Rr(e.parent) : null, uf = (e) => {
  let t = !1;
  for (; ; ) {
    if (e.patchFlag > 0 && e.patchFlag & 2048) {
      const s = Rn(e.children);
      if (!s)
        return;
      e = s, t = !0;
      continue;
    }
    const n = e.component;
    if (n && n.subTree) {
      e = n.subTree;
      continue;
    }
    const o = e.suspense;
    if (o && o.activeBranch) {
      e = o.activeBranch;
      continue;
    }
    return t ? e.el : void 0;
  }
}, df = (e) => {
  const t = e.subTree && uf(e.subTree);
  return t === void 0 ? e.vnode.el : t;
}, fn = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ ie(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => process.env.NODE_ENV !== "production" ? df(e) : e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(e.props) : e.props,
    $attrs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(e.attrs) : e.attrs,
    $slots: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(e.slots) : e.slots,
    $refs: (e) => process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(e.refs) : e.refs,
    $parent: (e) => Rr(e.parent),
    $root: (e) => Rr(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Za(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      fo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Tn.bind(e.proxy)),
    $watch: (e) => qd.bind(e)
  })
), bi = (e) => e === "_" || e === "$", fr = (e, t) => e !== Z && !e.__isScriptSetup && q(e, t), Ya = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: s, props: r, accessCache: i, type: l, appContext: a } = e;
    if (process.env.NODE_ENV !== "production" && t === "__isVue")
      return !0;
    if (t[0] !== "$") {
      const p = i[t];
      if (p !== void 0)
        switch (p) {
          case 1:
            return o[t];
          case 2:
            return s[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (fr(o, t))
          return i[t] = 1, o[t];
        if (s !== Z && q(s, t))
          return i[t] = 2, s[t];
        if (q(r, t))
          return i[t] = 3, r[t];
        if (n !== Z && q(n, t))
          return i[t] = 4, n[t];
        Pr && (i[t] = 0);
      }
    }
    const u = fn[t];
    let d, c;
    if (u)
      return t === "$attrs" ? (ye(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && ls()) : process.env.NODE_ENV !== "production" && t === "$slots" && ye(e, "get", t), u(e);
    if (
      // css module (injected by vue-loader)
      (d = l.__cssModules) && (d = d[t])
    )
      return d;
    if (n !== Z && q(n, t))
      return i[t] = 4, n[t];
    if (
      // global properties
      c = a.config.globalProperties, q(c, t)
    )
      return c[t];
    process.env.NODE_ENV !== "production" && Le && (!te(t) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    t.indexOf("__v") !== 0) && (s !== Z && bi(t[0]) && q(s, t) ? O(
      `Property ${JSON.stringify(
        t
      )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
    ) : e === Le && O(
      `Property ${JSON.stringify(t)} was accessed during render but is not defined on instance.`
    ));
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: s, ctx: r } = e;
    return fr(s, t) ? (s[t] = n, !0) : process.env.NODE_ENV !== "production" && s.__isScriptSetup && q(s, t) ? (O(`Cannot mutate <script setup> binding "${t}" from Options API.`), !1) : o !== Z && q(o, t) ? (o[t] = n, !0) : q(e.props, t) ? (process.env.NODE_ENV !== "production" && O(`Attempting to mutate prop "${t}". Props are readonly.`), !1) : t[0] === "$" && t.slice(1) in e ? (process.env.NODE_ENV !== "production" && O(
      `Attempting to mutate public property "${t}". Properties starting with $ are reserved and readonly.`
    ), !1) : (process.env.NODE_ENV !== "production" && t in e.appContext.config.globalProperties ? Object.defineProperty(r, t, {
      enumerable: !0,
      configurable: !0,
      value: n
    }) : r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: s, props: r, type: i }
  }, l) {
    let a;
    return !!(n[l] || e !== Z && l[0] !== "$" && q(e, l) || fr(t, l) || q(r, l) || q(o, l) || q(fn, l) || q(s.config.globalProperties, l) || (a = i.__cssModules) && a[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : q(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
process.env.NODE_ENV !== "production" && (Ya.ownKeys = (e) => (O(
  "Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."
), Reflect.ownKeys(e)));
function ff(e) {
  const t = {};
  return Object.defineProperty(t, "_", {
    configurable: !0,
    enumerable: !1,
    get: () => e
  }), Object.keys(fn).forEach((n) => {
    Object.defineProperty(t, n, {
      configurable: !0,
      enumerable: !1,
      get: () => fn[n](e),
      // intercepted by the proxy so no need for implementation,
      // but needed to prevent set errors
      set: me
    });
  }), t;
}
function pf(e) {
  const {
    ctx: t,
    propsOptions: [n]
  } = e;
  n && Object.keys(n).forEach((o) => {
    Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => e.props[o],
      set: me
    });
  });
}
function hf(e) {
  const { ctx: t, setupState: n } = e;
  Object.keys(/* @__PURE__ */ W(n)).forEach((o) => {
    if (!n.__isScriptSetup) {
      if (bi(o[0])) {
        O(
          `setup() return property ${JSON.stringify(
            o
          )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
        );
        return;
      }
      Object.defineProperty(t, o, {
        enumerable: !0,
        configurable: !0,
        get: () => n[o],
        set: me
      });
    }
  });
}
function tl(e) {
  return R(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function mf() {
  const e = /* @__PURE__ */ Object.create(null);
  return (t, n) => {
    e[n] ? O(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
  };
}
let Pr = !0;
function gf(e) {
  const t = Za(e), n = e.proxy, o = e.ctx;
  Pr = !1, t.beforeCreate && nl(t.beforeCreate, e, "bc");
  const {
    // state
    data: s,
    computed: r,
    methods: i,
    watch: l,
    provide: a,
    inject: u,
    // lifecycle
    created: d,
    beforeMount: c,
    mounted: p,
    beforeUpdate: m,
    updated: w,
    activated: g,
    deactivated: y,
    beforeDestroy: A,
    beforeUnmount: D,
    destroyed: I,
    unmounted: j,
    render: M,
    renderTracked: ee,
    renderTriggered: Ee,
    errorCaptured: de,
    serverPrefetch: le,
    // public API
    expose: Ie,
    inheritAttrs: Re,
    // assets
    components: ke,
    directives: ct,
    filters: wt
  } = t, xe = process.env.NODE_ENV !== "production" ? mf() : null;
  if (process.env.NODE_ENV !== "production") {
    const [U] = e.propsOptions;
    if (U)
      for (const K in U)
        xe("Props", K);
  }
  if (u && vf(u, o, xe), i)
    for (const U in i) {
      const K = i[U];
      $(K) ? (process.env.NODE_ENV !== "production" ? Object.defineProperty(o, U, {
        value: K.bind(n),
        configurable: !0,
        enumerable: !0,
        writable: !0
      }) : o[U] = K.bind(n), process.env.NODE_ENV !== "production" && xe("Methods", U)) : process.env.NODE_ENV !== "production" && O(
        `Method "${U}" has type "${typeof K}" in the component definition. Did you reference the function correctly?`
      );
    }
  if (s) {
    process.env.NODE_ENV !== "production" && !$(s) && O(
      "The data option must be a function. Plain object usage is no longer supported."
    );
    const U = s.call(n, n);
    if (process.env.NODE_ENV !== "production" && oi(U) && O(
      "data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."
    ), !G(U))
      process.env.NODE_ENV !== "production" && O("data() should return an object.");
    else if (e.data = /* @__PURE__ */ di(U), process.env.NODE_ENV !== "production")
      for (const K in U)
        xe("Data", K), bi(K[0]) || Object.defineProperty(o, K, {
          configurable: !0,
          enumerable: !0,
          get: () => U[K],
          set: me
        });
  }
  if (Pr = !0, r)
    for (const U in r) {
      const K = r[U], Ue = $(K) ? K.bind(n, n) : $(K.get) ? K.get.bind(n, n) : me;
      process.env.NODE_ENV !== "production" && Ue === me && O(`Computed property "${U}" has no getter.`);
      const Pn = !$(K) && $(K.set) ? K.set.bind(n) : process.env.NODE_ENV !== "production" ? () => {
        O(
          `Write operation failed: computed property "${U}" is readonly.`
        );
      } : me, Xt = Fn({
        get: Ue,
        set: Pn
      });
      Object.defineProperty(o, U, {
        enumerable: !0,
        configurable: !0,
        get: () => Xt.value,
        set: (jt) => Xt.value = jt
      }), process.env.NODE_ENV !== "production" && xe("Computed", U);
    }
  if (l)
    for (const U in l)
      Qa(l[U], o, n, U);
  if (a) {
    const U = $(a) ? a.call(n) : a;
    Reflect.ownKeys(U).forEach((K) => {
      Ud(K, U[K]);
    });
  }
  d && nl(d, e, "c");
  function re(U, K) {
    R(K) ? K.forEach((Ue) => U(Ue.bind(n))) : K && U(K.bind(n));
  }
  if (re(ef, c), re(rs, p), re(tf, m), re(nf, w), re(Yd, g), re(Qd, y), re(af, de), re(lf, ee), re(rf, Ee), re(vi, D), re(of, j), re(sf, le), R(Ie))
    if (Ie.length) {
      const U = e.exposed || (e.exposed = {});
      Ie.forEach((K) => {
        Object.defineProperty(U, K, {
          get: () => n[K],
          set: (Ue) => n[K] = Ue,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  M && e.render === me && (e.render = M), Re != null && (e.inheritAttrs = Re), ke && (e.components = ke), ct && (e.directives = ct), le && Ja(e);
}
function vf(e, t, n = me) {
  R(e) && (e = Vr(e));
  for (const o in e) {
    const s = e[o];
    let r;
    G(s) ? "default" in s ? r = Wo(
      s.from || o,
      s.default,
      !0
    ) : r = Wo(s.from || o) : r = Wo(s), /* @__PURE__ */ ge(r) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (i) => r.value = i
    }) : t[o] = r, process.env.NODE_ENV !== "production" && n("Inject", o);
  }
}
function nl(e, t, n) {
  at(
    R(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Qa(e, t, n, o) {
  let s = o.includes(".") ? qa(n, o) : () => n[o];
  if (te(e)) {
    const r = t[e];
    $(r) ? Gn(s, r) : process.env.NODE_ENV !== "production" && O(`Invalid watch handler specified by key "${e}"`, r);
  } else if ($(e))
    Gn(s, e.bind(n));
  else if (G(e))
    if (R(e))
      e.forEach((r) => Qa(r, t, n, o));
    else {
      const r = $(e.handler) ? e.handler.bind(n) : t[e.handler];
      $(r) ? Gn(s, r, e) : process.env.NODE_ENV !== "production" && O(`Invalid watch handler specified by key "${e.handler}"`, r);
    }
  else process.env.NODE_ENV !== "production" && O(`Invalid watch option: "${o}"`, e);
}
function Za(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: s,
    optionsCache: r,
    config: { optionMergeStrategies: i }
  } = e.appContext, l = r.get(t);
  let a;
  return l ? a = l : !s.length && !n && !o ? a = t : (a = {}, s.length && s.forEach(
    (u) => is(a, u, i, !0)
  ), is(a, t, i)), G(t) && r.set(t, a), a;
}
function is(e, t, n, o = !1) {
  const { mixins: s, extends: r } = t;
  r && is(e, r, n, !0), s && s.forEach(
    (i) => is(e, i, n, !0)
  );
  for (const i in t)
    if (o && i === "expose")
      process.env.NODE_ENV !== "production" && O(
        '"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.'
      );
    else {
      const l = bf[i] || n && n[i];
      e[i] = l ? l(e[i], t[i]) : t[i];
    }
  return e;
}
const bf = {
  data: ol,
  props: sl,
  emits: sl,
  // objects
  methods: Bn,
  computed: Bn,
  // lifecycle
  beforeCreate: Oe,
  created: Oe,
  beforeMount: Oe,
  mounted: Oe,
  beforeUpdate: Oe,
  updated: Oe,
  beforeDestroy: Oe,
  beforeUnmount: Oe,
  destroyed: Oe,
  unmounted: Oe,
  activated: Oe,
  deactivated: Oe,
  errorCaptured: Oe,
  serverPrefetch: Oe,
  // assets
  components: Bn,
  directives: Bn,
  // watch
  watch: Ef,
  // provide / inject
  provide: ol,
  inject: yf
};
function ol(e, t) {
  return t ? e ? function() {
    return ie(
      $(e) ? e.call(this, this) : e,
      $(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function yf(e, t) {
  return Bn(Vr(e), Vr(t));
}
function Vr(e) {
  if (R(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Oe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Bn(e, t) {
  return e ? ie(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function sl(e, t) {
  return e ? R(e) && R(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : ie(
    /* @__PURE__ */ Object.create(null),
    tl(e),
    tl(t ?? {})
  ) : t;
}
function Ef(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = ie(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = Oe(e[o], t[o]);
  return n;
}
function ec() {
  return {
    app: null,
    config: {
      isNativeTag: ca,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let xf = 0;
function _f(e, t) {
  return function(o, s = null) {
    $(o) || (o = ie({}, o)), s != null && !G(s) && (process.env.NODE_ENV !== "production" && O("root props passed to app.mount() must be an object."), s = null);
    const r = ec(), i = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const u = r.app = {
      _uid: xf++,
      _component: o,
      _props: s,
      _container: null,
      _context: r,
      _instance: null,
      version: ml,
      get config() {
        return r.config;
      },
      set config(d) {
        process.env.NODE_ENV !== "production" && O(
          "app.config cannot be replaced. Modify individual options instead."
        );
      },
      use(d, ...c) {
        return i.has(d) ? process.env.NODE_ENV !== "production" && O("Plugin has already been applied to target app.") : d && $(d.install) ? (i.add(d), d.install(u, ...c)) : $(d) ? (i.add(d), d(u, ...c)) : process.env.NODE_ENV !== "production" && O(
          'A plugin must either be a function or an object with an "install" function.'
        ), u;
      },
      mixin(d) {
        return r.mixins.includes(d) ? process.env.NODE_ENV !== "production" && O(
          "Mixin has already been applied to target app" + (d.name ? `: ${d.name}` : "")
        ) : r.mixins.push(d), u;
      },
      component(d, c) {
        return process.env.NODE_ENV !== "production" && Br(d, r.config), c ? (process.env.NODE_ENV !== "production" && r.components[d] && O(`Component "${d}" has already been registered in target app.`), r.components[d] = c, u) : r.components[d];
      },
      directive(d, c) {
        return process.env.NODE_ENV !== "production" && za(d), c ? (process.env.NODE_ENV !== "production" && r.directives[d] && O(`Directive "${d}" has already been registered in target app.`), r.directives[d] = c, u) : r.directives[d];
      },
      mount(d, c, p) {
        if (a)
          process.env.NODE_ENV !== "production" && O(
            "App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`"
          );
        else {
          process.env.NODE_ENV !== "production" && d.__vue_app__ && O(
            "There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first."
          );
          const m = u._ceVNode || De(o, s);
          return m.appContext = r, p === !0 ? p = "svg" : p === !1 && (p = void 0), process.env.NODE_ENV !== "production" && (r.reload = () => {
            const w = Jt(m);
            w.el = null, e(w, d, p);
          }), e(m, d, p), a = !0, u._container = d, d.__vue_app__ = u, process.env.NODE_ENV !== "production" && (u._instance = m.component, Id(u, ml)), Qs(m.component);
        }
      },
      onUnmount(d) {
        process.env.NODE_ENV !== "production" && typeof d != "function" && O(
          `Expected function as first argument to app.onUnmount(), but got ${typeof d}`
        ), l.push(d);
      },
      unmount() {
        a ? (at(
          l,
          u._instance,
          16
        ), e(null, u._container), process.env.NODE_ENV !== "production" && (u._instance = null, Rd(u)), delete u._container.__vue_app__) : process.env.NODE_ENV !== "production" && O("Cannot unmount an app that is not mounted.");
      },
      provide(d, c) {
        return process.env.NODE_ENV !== "production" && d in r.provides && (q(r.provides, d) ? O(
          `App already provides property with key "${String(d)}". It will be overwritten with the new value.`
        ) : O(
          `App already provides property with key "${String(d)}" inherited from its parent element. It will be overwritten with the new value.`
        )), r.provides[d] = c, u;
      },
      runWithContext(d) {
        const c = Cn;
        Cn = u;
        try {
          return d();
        } finally {
          Cn = c;
        }
      }
    };
    return u;
  };
}
let Cn = null;
const wf = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${He(t)}Modifiers`] || e[`${qt(t)}Modifiers`];
function kf(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || Z;
  if (process.env.NODE_ENV !== "production") {
    const {
      emitsOptions: d,
      propsOptions: [c]
    } = e;
    if (d)
      if (!(t in d))
        (!c || !(nn(He(t)) in c)) && O(
          `Component emitted event "${t}" but it is neither declared in the emits option nor as an "${nn(He(t))}" prop.`
        );
      else {
        const p = d[t];
        $(p) && (p(...n) || O(
          `Invalid event arguments: event validation failed for event "${t}".`
        ));
      }
  }
  let s = n;
  const r = t.startsWith("update:"), i = r && wf(o, t.slice(7));
  if (i && (i.trim && (s = n.map((d) => te(d) ? d.trim() : d)), i.number && (s = s.map(_o))), process.env.NODE_ENV !== "production" && Bd(e, t, s), process.env.NODE_ENV !== "production") {
    const d = t.toLowerCase();
    d !== t && o[nn(d)] && O(
      `Event "${d}" is emitted in component ${Oo(
        e,
        e.type
      )} but the handler is registered for "${t}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${qt(
        t
      )}" instead of "${t}".`
    );
  }
  let l, a = o[l = nn(t)] || // also try camelCase event handler (#2249)
  o[l = nn(He(t))];
  !a && r && (a = o[l = nn(qt(t))]), a && at(
    a,
    e,
    6,
    s
  );
  const u = o[l + "Once"];
  if (u) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, at(
      u,
      e,
      6,
      s
    );
  }
}
const Nf = /* @__PURE__ */ new WeakMap();
function tc(e, t, n = !1) {
  const o = n ? Nf : t.emitsCache, s = o.get(e);
  if (s !== void 0)
    return s;
  const r = e.emits;
  let i = {}, l = !1;
  if (!$(e)) {
    const a = (u) => {
      const d = tc(u, t, !0);
      d && (l = !0, ie(i, d));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !r && !l ? (G(e) && o.set(e, null), null) : (R(r) ? r.forEach((a) => i[a] = null) : ie(i, r), G(e) && o.set(e, i), i);
}
function Ys(e, t) {
  return !e || !xo(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), q(e, t[0].toLowerCase() + t.slice(1)) || q(e, qt(t)) || q(e, t));
}
let Hr = !1;
function ls() {
  Hr = !0;
}
function rl(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: s,
    propsOptions: [r],
    slots: i,
    attrs: l,
    emit: a,
    render: u,
    renderCache: d,
    props: c,
    data: p,
    setupState: m,
    ctx: w,
    inheritAttrs: g
  } = e, y = os(e);
  let A, D;
  process.env.NODE_ENV !== "production" && (Hr = !1);
  try {
    if (n.shapeFlag & 4) {
      const M = s || o, ee = process.env.NODE_ENV !== "production" && m.__isScriptSetup ? new Proxy(M, {
        get(Ee, de, le) {
          return O(
            `Property '${String(
              de
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          ), Reflect.get(Ee, de, le);
        }
      }) : M;
      A = nt(
        u.call(
          ee,
          M,
          d,
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(c) : c,
          m,
          p,
          w
        )
      ), D = l;
    } else {
      const M = t;
      process.env.NODE_ENV !== "production" && l === c && ls(), A = nt(
        M.length > 1 ? M(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(c) : c,
          process.env.NODE_ENV !== "production" ? {
            get attrs() {
              return ls(), /* @__PURE__ */ yt(l);
            },
            slots: i,
            emit: a
          } : { attrs: l, slots: i, emit: a }
        ) : M(
          process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(c) : c,
          null
        )
      ), D = t.props ? l : Tf(l);
    }
  } catch (M) {
    pn.length = 0, ko(M, e, 1), A = De(Be);
  }
  let I = A, j;
  if (process.env.NODE_ENV !== "production" && A.patchFlag > 0 && A.patchFlag & 2048 && ([I, j] = nc(A)), D && g !== !1) {
    const M = Object.keys(D), { shapeFlag: ee } = I;
    if (M.length) {
      if (ee & 7)
        r && M.some(ao) && (D = Cf(
          D,
          r
        )), I = Jt(I, D, !1, !0);
      else if (process.env.NODE_ENV !== "production" && !Hr && I.type !== Be) {
        const Ee = Object.keys(l), de = [], le = [];
        for (let Ie = 0, Re = Ee.length; Ie < Re; Ie++) {
          const ke = Ee[Ie];
          xo(ke) ? ao(ke) || de.push(ke[2].toLowerCase() + ke.slice(3)) : le.push(ke);
        }
        le.length && O(
          `Extraneous non-props attributes (${le.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`
        ), de.length && O(
          `Extraneous non-emits event listeners (${de.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`
        );
      }
    }
  }
  if (n.dirs && (process.env.NODE_ENV !== "production" && !il(I) && O(
    "Runtime directive used on component with non-element root node. The directives will not function as intended."
  ), I = Jt(I, null, !1, !0), I.dirs = I.dirs ? I.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const M = Js(I.type) && Ga(I) || I;
    process.env.NODE_ENV !== "production" && !il(M) && O(
      "Component inside <Transition> renders non-element root node that cannot be animated."
    ), Jn(M, n.transition);
  }
  return process.env.NODE_ENV !== "production" && j ? j(I) : A = I, os(y), A;
}
const nc = (e) => {
  const t = e.children, n = e.dynamicChildren, o = Rn(t, !1);
  if (o) {
    if (process.env.NODE_ENV !== "production" && o.patchFlag > 0 && o.patchFlag & 2048)
      return nc(o);
  } else return [e, void 0];
  const s = t.indexOf(o), r = n ? n.indexOf(o) : -1, i = (l) => {
    t[s] = l, n && (r > -1 ? n[r] = l : l.patchFlag > 0 && (e.dynamicChildren = [...n, l]));
  };
  return [nt(o), i];
};
function Rn(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const s = e[o];
    if (Sn(s)) {
      if (s.type !== Be || s.children === "v-if") {
        if (n)
          return;
        if (n = s, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048)
          return Rn(n.children);
      }
    } else
      return;
  }
  return n;
}
const Tf = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || xo(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Cf = (e, t) => {
  const n = {};
  for (const o in e)
    (!ao(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
}, il = (e) => e.shapeFlag & 7 || e.type === Be;
function Of(e, t, n) {
  const { props: o, children: s, component: r } = e, { props: i, children: l, patchFlag: a } = t, u = r.emitsOptions;
  if (process.env.NODE_ENV !== "production" && (s || l) && We || t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return o ? ll(o, i, u) : !!i;
    if (a & 8) {
      const d = t.dynamicProps;
      for (let c = 0; c < d.length; c++) {
        const p = d[c];
        if (oc(i, o, p) && !Ys(u, p))
          return !0;
      }
    }
  } else
    return (s || l) && (!l || !l.$stable) ? !0 : o === i ? !1 : o ? i ? ll(o, i, u) : !0 : !!i;
  return !1;
}
function ll(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let s = 0; s < o.length; s++) {
    const r = o[s];
    if (!q(e, r) || oc(t, e, r) && !Ys(n, r))
      return !0;
  }
  return !1;
}
function oc(e, t, n) {
  const o = e[n], s = t[n];
  return n === "style" && G(o) && G(s) ? !Vt(o, s) : o !== s;
}
function Af({ vnode: e, parent: t, suspense: n }, o) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.suspense.vnode.el = s.el = o, e = s), s === e)
      (e = t.vnode).el = o, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = o);
}
const sc = {}, rc = () => Object.create(sc), ic = (e) => Object.getPrototypeOf(e) === sc;
function Sf(e, t, n, o = !1) {
  const s = {}, r = rc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), lc(e, t, s, r);
  for (const i in e.propsOptions[0])
    i in s || (s[i] = void 0);
  process.env.NODE_ENV !== "production" && cc(t || {}, s, e), n ? e.props = o ? s : /* @__PURE__ */ fd(s) : e.type.props ? e.props = s : e.props = r, e.attrs = r;
}
function Lf(e) {
  for (; e; ) {
    if (e.type.__hmrId) return !0;
    e = e.parent;
  }
}
function Df(e, t, n, o) {
  const {
    props: s,
    attrs: r,
    vnode: { patchFlag: i }
  } = e, l = /* @__PURE__ */ W(s), [a] = e.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    !(process.env.NODE_ENV !== "production" && Lf(e)) && (o || i > 0) && !(i & 16)
  ) {
    if (i & 8) {
      const d = e.vnode.dynamicProps;
      for (let c = 0; c < d.length; c++) {
        let p = d[c];
        if (Ys(e.emitsOptions, p))
          continue;
        const m = t[p];
        if (a)
          if (q(r, p))
            m !== r[p] && (r[p] = m, u = !0);
          else {
            const w = He(p);
            s[w] = $r(
              a,
              l,
              w,
              m,
              e,
              !1
            );
          }
        else
          m !== r[p] && (r[p] = m, u = !0);
      }
    }
  } else {
    lc(e, t, s, r) && (u = !0);
    let d;
    for (const c in l)
      (!t || // for camelCase
      !q(t, c) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((d = qt(c)) === c || !q(t, d))) && (a ? n && // for camelCase
      (n[c] !== void 0 || // for kebab-case
      n[d] !== void 0) && (s[c] = $r(
        a,
        l,
        c,
        void 0,
        e,
        !0
      )) : delete s[c]);
    if (r !== l)
      for (const c in r)
        (!t || !q(t, c)) && (delete r[c], u = !0);
  }
  u && bt(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && cc(t || {}, s, e);
}
function lc(e, t, n, o) {
  const [s, r] = e.propsOptions;
  let i = !1, l;
  if (t)
    for (let a in t) {
      if (Wn(a))
        continue;
      const u = t[a];
      let d;
      s && q(s, d = He(a)) ? !r || !r.includes(d) ? n[d] = u : (l || (l = {}))[d] = u : Ys(e.emitsOptions, a) || (!(a in o) || u !== o[a]) && (o[a] = u, i = !0);
    }
  if (r) {
    const a = /* @__PURE__ */ W(n), u = l || Z;
    for (let d = 0; d < r.length; d++) {
      const c = r[d];
      n[c] = $r(
        s,
        a,
        c,
        u[c],
        e,
        !q(u, c)
      );
    }
  }
  return i;
}
function $r(e, t, n, o, s, r) {
  const i = e[n];
  if (i != null) {
    const l = q(i, "default");
    if (l && o === void 0) {
      const a = i.default;
      if (i.type !== Function && !i.skipFactory && $(a)) {
        const { propsDefaults: u } = s;
        if (n in u)
          o = u[n];
        else {
          const d = Co(s);
          o = u[n] = a.call(
            null,
            t
          ), d();
        }
      } else
        o = a;
      s.ce && s.ce._setProp(n, o);
    }
    i[
      0
      /* shouldCast */
    ] && (r && !l ? o = !1 : i[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === qt(n)) && (o = !0));
  }
  return o;
}
const Mf = /* @__PURE__ */ new WeakMap();
function ac(e, t, n = !1) {
  const o = n ? Mf : t.propsCache, s = o.get(e);
  if (s)
    return s;
  const r = e.props, i = {}, l = [];
  let a = !1;
  if (!$(e)) {
    const d = (c) => {
      a = !0;
      const [p, m] = ac(c, t, !0);
      ie(i, p), m && l.push(...m);
    };
    !n && t.mixins.length && t.mixins.forEach(d), e.extends && d(e.extends), e.mixins && e.mixins.forEach(d);
  }
  if (!r && !a)
    return G(e) && o.set(e, ln), ln;
  if (R(r))
    for (let d = 0; d < r.length; d++) {
      process.env.NODE_ENV !== "production" && !te(r[d]) && O("props must be strings when using array syntax.", r[d]);
      const c = He(r[d]);
      al(c) && (i[c] = Z);
    }
  else if (r) {
    process.env.NODE_ENV !== "production" && !G(r) && O("invalid props options", r);
    for (const d in r) {
      const c = He(d);
      if (al(c)) {
        const p = r[d], m = i[c] = R(p) || $(p) ? { type: p } : ie({}, p), w = m.type;
        let g = !1, y = !0;
        if (R(w))
          for (let A = 0; A < w.length; ++A) {
            const D = w[A], I = $(D) && D.name;
            if (I === "Boolean") {
              g = !0;
              break;
            } else I === "String" && (y = !1);
          }
        else
          g = $(w) && w.name === "Boolean";
        m[
          0
          /* shouldCast */
        ] = g, m[
          1
          /* shouldCastTrue */
        ] = y, (g || q(m, "default")) && l.push(c);
      }
    }
  }
  const u = [i, l];
  return G(e) && o.set(e, u), u;
}
function al(e) {
  return e[0] !== "$" && !Wn(e) ? !0 : (process.env.NODE_ENV !== "production" && O(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function If(e) {
  return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function cc(e, t, n) {
  const o = /* @__PURE__ */ W(t), s = n.propsOptions[0], r = Object.keys(e).map((i) => He(i));
  for (const i in s) {
    let l = s[i];
    l != null && Rf(
      i,
      o[i],
      l,
      process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(o) : o,
      !r.includes(i)
    );
  }
}
function Rf(e, t, n, o, s) {
  const { type: r, required: i, validator: l, skipCheck: a } = n;
  if (i && s) {
    O('Missing required prop: "' + e + '"');
    return;
  }
  if (!(t == null && !i)) {
    if (r != null && r !== !0 && !a) {
      let u = !1;
      const d = R(r) ? r : [r], c = [];
      for (let p = 0; p < d.length && !u; p++) {
        const { valid: m, expectedType: w } = Vf(t, d[p]);
        c.push(w || ""), u = m;
      }
      if (!u) {
        O(Hf(e, t, c));
        return;
      }
    }
    l && !l(t, o) && O('Invalid prop: custom validator check failed for prop "' + e + '".');
  }
}
const Pf = /* @__PURE__ */ Ht(
  "String,Number,Boolean,Function,Symbol,BigInt"
);
function Vf(e, t) {
  let n;
  const o = If(t);
  if (o === "null")
    n = e === null;
  else if (Pf(o)) {
    const s = typeof e;
    n = s === o.toLowerCase(), !n && s === "object" && (n = e instanceof t);
  } else o === "Object" ? n = G(e) : o === "Array" ? n = R(e) : n = e instanceof t;
  return {
    valid: n,
    expectedType: o
  };
}
function Hf(e, t, n) {
  if (n.length === 0)
    return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
  let o = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(Ks).join(" | ")}`;
  const s = n[0], r = si(t), i = cl(t, s), l = cl(t, r);
  return n.length === 1 && ul(s) && $f(s, r) && (o += ` with value ${i}`), o += `, got ${r} `, ul(r) && (o += `with value ${l}.`), o;
}
function cl(e, t) {
  return it(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function ul(e) {
  return ["string", "number", "boolean"].some((n) => e.toLowerCase() === n);
}
function $f(...e) {
  return e.every((t) => {
    const n = t.toLowerCase();
    return n !== "boolean" && n !== "symbol";
  });
}
const yi = (e) => e === "_" || e === "_ctx" || e === "$stable", Ei = (e) => R(e) ? e.map(nt) : [nt(e)], jf = (e, t, n) => {
  if (t._n)
    return t;
  const o = Fd((...s) => (process.env.NODE_ENV !== "production" && be && !(n === null && Le) && !(n && n.root !== be.root) && O(
    `Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`
  ), Ei(t(...s))), n);
  return o._c = !1, o;
}, uc = (e, t, n) => {
  const o = e._ctx;
  for (const s in e) {
    if (yi(s)) continue;
    const r = e[s];
    if ($(r))
      t[s] = jf(s, r, o);
    else if (r != null) {
      process.env.NODE_ENV !== "production" && O(
        `Non-function value encountered for slot "${s}". Prefer function slots for better performance.`
      );
      const i = Ei(r);
      t[s] = () => i;
    }
  }
}, dc = (e, t) => {
  process.env.NODE_ENV !== "production" && !Xs(e.vnode) && O(
    "Non-function value encountered for default slot. Prefer function slots for better performance."
  );
  const n = Ei(t);
  e.slots.default = () => n;
}, jr = (e, t, n) => {
  for (const o in t)
    (n || !yi(o)) && (e[o] = t[o]);
}, Bf = (e, t, n) => {
  const o = e.slots = rc();
  if (e.vnode.shapeFlag & 32) {
    const s = t._;
    s ? (jr(o, t, n), n && Qo(o, "_", s, !0)) : uc(t, o);
  } else t && dc(e, t);
}, Ff = (e, t, n) => {
  const { vnode: o, slots: s } = e;
  let r = !0, i = Z;
  if (o.shapeFlag & 32) {
    const l = t._;
    l ? process.env.NODE_ENV !== "production" && We ? (jr(s, t, n), bt(e, "set", "$slots")) : n && l === 1 ? r = !1 : jr(s, t, n) : (r = !t.$stable, uc(t, s)), i = t;
  } else t && (dc(e, t), i = { default: 1 });
  if (r)
    for (const l in s)
      !yi(l) && i[l] == null && delete s[l];
};
let Hn, Lt;
function bn(e, t) {
  e.appContext.config.performance && as() && Lt.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && $d(e, t, as() ? Lt.now() : Date.now());
}
function yn(e, t) {
  if (e.appContext.config.performance && as()) {
    const n = `vue-${t}-${e.uid}`, o = n + ":end", s = `<${Oo(e, e.type)}> ${t}`;
    Lt.mark(o), Lt.measure(s, n, o), Lt.clearMeasures(s), Lt.clearMarks(n), Lt.clearMarks(o);
  }
  process.env.NODE_ENV !== "production" && jd(e, t, as() ? Lt.now() : Date.now());
}
function as() {
  return Hn !== void 0 || (typeof window < "u" && window.performance ? (Hn = !0, Lt = window.performance) : Hn = !1), Hn;
}
function Uf() {
  const e = [];
  if (process.env.NODE_ENV !== "production" && e.length) {
    const t = e.length > 1;
    console.warn(
      `Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`
    );
  }
}
const Ae = Jf;
function Kf(e) {
  return Wf(e);
}
function Wf(e, t) {
  Uf();
  const n = wo();
  n.__VUE__ = !0, process.env.NODE_ENV !== "production" && hi(n.__VUE_DEVTOOLS_GLOBAL_HOOK__, n);
  const {
    insert: o,
    remove: s,
    patchProp: r,
    createElement: i,
    createText: l,
    createComment: a,
    setText: u,
    setElementText: d,
    parentNode: c,
    nextSibling: p,
    setScopeId: m = me,
    insertStaticContent: w
  } = e, g = (f, h, v, k = null, E = null, x = null, L = void 0, T = null, C = process.env.NODE_ENV !== "production" && We ? !1 : !!h.dynamicChildren) => {
    if (f === h)
      return;
    f && !$n(f, h) && (k = Yt(f), qe(f, E, x, !0), f = null), h.patchFlag === -2 && (C = !1, h.dynamicChildren = null), h.dynamicChildren && f && f.dynamicChildren && f.dynamicChildren.hasOnce && (h.dynamicChildren === ln && (h.dynamicChildren = []), h.dynamicChildren.hasOnce = !0);
    const { type: _, ref: P, shapeFlag: S } = h;
    switch (_) {
      case To:
        y(f, h, v, k);
        break;
      case Be:
        A(f, h, v, k);
        break;
      case qo:
        f == null ? D(h, v, k, L) : process.env.NODE_ENV !== "production" && I(f, h, v, L);
        break;
      case he:
        ct(
          f,
          h,
          v,
          k,
          E,
          x,
          L,
          T,
          C
        );
        break;
      default:
        S & 1 ? ee(
          f,
          h,
          v,
          k,
          E,
          x,
          L,
          T,
          C
        ) : S & 6 ? wt(
          f,
          h,
          v,
          k,
          E,
          x,
          L,
          T,
          C
        ) : S & 64 || S & 128 ? _.process(
          f,
          h,
          v,
          k,
          E,
          x,
          L,
          T,
          C,
          B
        ) : process.env.NODE_ENV !== "production" && O("Invalid VNode type:", _, `(${typeof _})`);
    }
    P != null && E ? Xn(P, f && f.ref, x, h || f, !h) : P == null && f && f.ref != null && Xn(f.ref, null, x, f, !0);
  }, y = (f, h, v, k) => {
    if (f == null)
      o(
        h.el = l(h.children),
        v,
        k
      );
    else {
      const E = h.el = f.el;
      h.children !== f.children && u(E, h.children);
    }
  }, A = (f, h, v, k) => {
    f == null ? o(
      h.el = a(h.children || ""),
      v,
      k
    ) : h.el = f.el;
  }, D = (f, h, v, k) => {
    [f.el, f.anchor] = w(
      f.children,
      h,
      v,
      k,
      f.el,
      f.anchor
    );
  }, I = (f, h, v, k) => {
    if (h.children !== f.children) {
      const E = p(f.anchor);
      M(f), [h.el, h.anchor] = w(
        h.children,
        v,
        E,
        k
      );
    } else
      h.el = f.el, h.anchor = f.anchor;
  }, j = ({ el: f, anchor: h }, v, k) => {
    let E;
    for (; f && f !== h; )
      E = p(f), o(f, v, k), f = E;
    o(h, v, k);
  }, M = ({ el: f, anchor: h }) => {
    let v;
    for (; f && f !== h; )
      v = p(f), s(f), f = v;
    s(h);
  }, ee = (f, h, v, k, E, x, L, T, C) => {
    if (h.type === "svg" ? L = "svg" : h.type === "math" && (L = "mathml"), f == null)
      Ee(
        h,
        v,
        k,
        E,
        x,
        L,
        T,
        C
      );
    else {
      const _ = f.el && f.el._isVueCE ? f.el : null;
      try {
        _ && _._beginPatch(), Ie(
          f,
          h,
          E,
          x,
          L,
          T,
          C
        );
      } finally {
        _ && _._endPatch();
      }
    }
  }, Ee = (f, h, v, k, E, x, L, T) => {
    let C, _;
    const { props: P, shapeFlag: S, transition: V, dirs: F } = f;
    if (C = f.el = i(
      f.type,
      x,
      P && P.is,
      P
    ), S & 8 ? d(C, f.children) : S & 16 && le(
      f.children,
      C,
      null,
      k,
      E,
      pr(f, x),
      L,
      T
    ), F && Zt(f, null, k, "created"), de(C, f, f.scopeId, L, k), P) {
      for (const Y in P)
        Y !== "value" && !Wn(Y) && r(C, Y, null, P[Y], x, k);
      "value" in P && r(C, "value", null, P.value, x), (_ = P.onVnodeBeforeMount) && ft(_, k, f);
    }
    process.env.NODE_ENV !== "production" && (Qo(C, "__vnode", f, !0), Qo(C, "__vueParentComponent", k, !0)), F && Zt(f, null, k, "beforeMount");
    const J = zf(E, V);
    if (J ? V.beforeEnter(C) : V && !V.persisted && (C[Gf] = !0), o(C, h, v), (_ = P && P.onVnodeMounted) || J || F) {
      const Y = process.env.NODE_ENV !== "production" && We;
      Ae(() => {
        let X;
        process.env.NODE_ENV !== "production" && (X = Xi(Y));
        try {
          _ && ft(_, k, f), J && V.enter(C), F && Zt(f, null, k, "mounted");
        } finally {
          process.env.NODE_ENV !== "production" && Xi(X);
        }
      }, E);
    }
  }, de = (f, h, v, k, E) => {
    if (v && m(f, v), k)
      for (let x = 0; x < k.length; x++)
        m(f, k[x]);
    if (E) {
      let x = E.subTree;
      if (process.env.NODE_ENV !== "production" && x.patchFlag > 0 && x.patchFlag & 2048 && (x = Rn(x.children) || x), h === x || fc(x.type) && (x.ssContent === h || x.ssFallback === h)) {
        const L = E.vnode;
        de(
          f,
          L,
          L.scopeId,
          L.slotScopeIds,
          E.parent
        );
      }
    }
  }, le = (f, h, v, k, E, x, L, T, C = 0) => {
    for (let _ = C; _ < f.length; _++) {
      const P = f[_] = T ? Dt(f[_]) : nt(f[_]);
      g(
        null,
        P,
        h,
        v,
        k,
        E,
        x,
        L,
        T
      );
    }
  }, Ie = (f, h, v, k, E, x, L) => {
    const T = h.el = f.el;
    process.env.NODE_ENV !== "production" && (T.__vnode = h);
    let { patchFlag: C, dynamicChildren: _, dirs: P } = h;
    C |= f.patchFlag & 16;
    const S = f.props || Z, V = h.props || Z;
    let F;
    if (v && en(v, !1), (F = V.onVnodeBeforeUpdate) && ft(F, v, h, f), P && Zt(h, f, v, "beforeUpdate"), v && en(v, !0), // HMR updated, force full diff
    (process.env.NODE_ENV !== "production" && We || // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    _ && (!f.dynamicChildren || f.dynamicChildren.length !== _.length)) && (C = 0, L = !1, _ = null), (S.innerHTML && V.innerHTML == null || S.textContent && V.textContent == null) && d(T, ""), _ ? (Re(
      f.dynamicChildren,
      _,
      T,
      v,
      k,
      pr(h, E),
      x
    ), process.env.NODE_ENV !== "production" && zo(f, h)) : L || Ue(
      f,
      h,
      T,
      null,
      v,
      k,
      pr(h, E),
      x,
      !1
    ), C > 0) {
      if (C & 16)
        ke(T, S, V, v, E);
      else if (C & 2 && S.class !== V.class && r(T, "class", null, V.class, E), C & 4 && r(T, "style", S.style, V.style, E), C & 8) {
        const J = h.dynamicProps;
        for (let Y = 0; Y < J.length; Y++) {
          const X = J[Y], fe = S[X], _e = V[X];
          (_e !== fe || X === "value") && r(T, X, fe, _e, E, v);
        }
      }
      C & 1 && f.children !== h.children && d(T, h.children);
    } else !L && _ == null && ke(T, S, V, v, E);
    ((F = V.onVnodeUpdated) || P) && Ae(() => {
      F && ft(F, v, h, f), P && Zt(h, f, v, "updated");
    }, k);
  }, Re = (f, h, v, k, E, x, L) => {
    for (let T = 0; T < h.length; T++) {
      const C = f[T], _ = h[T], P = C.el || Qn(C), S = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        P && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (C.type === he || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !$n(C, _) || // - In the case of a component, it could contain anything.
        C.shapeFlag & 198) ? c(P) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          v
        )
      );
      g(
        C,
        _,
        S,
        null,
        k,
        E,
        x,
        L,
        !0
      );
    }
  }, ke = (f, h, v, k, E) => {
    if (h !== v) {
      if (h !== Z)
        for (const x in h)
          !Wn(x) && !(x in v) && r(
            f,
            x,
            h[x],
            null,
            E,
            k
          );
      for (const x in v) {
        if (Wn(x)) continue;
        const L = v[x], T = h[x];
        L !== T && x !== "value" && r(f, x, T, L, E, k);
      }
      "value" in v && r(f, "value", h.value, v.value, E);
    }
  }, ct = (f, h, v, k, E, x, L, T, C) => {
    const _ = h.el = f ? f.el : l(""), P = h.anchor = f ? f.anchor : l("");
    let { patchFlag: S, dynamicChildren: V, slotScopeIds: F } = h;
    process.env.NODE_ENV !== "production" && // #5523 dev root fragment may inherit directives
    (We || S & 2048) && (S = 0, C = !1, V = null), F && (T = T ? T.concat(F) : F), f == null ? (o(_, v, k), o(P, v, k), le(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      h.children || [],
      v,
      P,
      E,
      x,
      L,
      T,
      C
    )) : S > 0 && S & 64 && V && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    f.dynamicChildren && f.dynamicChildren.length === V.length ? (Re(
      f.dynamicChildren,
      V,
      v,
      E,
      x,
      L,
      T
    ), process.env.NODE_ENV !== "production" ? zo(f, h) : (
      // #2080 if the stable fragment has a key, it's a <template v-for> that may
      //  get moved around. Make sure all root level vnodes inherit el.
      // #2134 or if it's a component root, it may also get moved around
      // as the component is being moved.
      (h.key != null || E && h === E.subTree) && zo(
        f,
        h,
        !0
        /* shallow */
      )
    )) : Ue(
      f,
      h,
      v,
      P,
      E,
      x,
      L,
      T,
      C
    );
  }, wt = (f, h, v, k, E, x, L, T, C) => {
    h.slotScopeIds = T, f == null ? h.shapeFlag & 512 ? E.ctx.activate(
      h,
      v,
      k,
      L,
      C
    ) : xe(
      h,
      v,
      k,
      E,
      x,
      L,
      C
    ) : re(f, h, C);
  }, xe = (f, h, v, k, E, x, L) => {
    const T = f.component = op(
      f,
      k,
      E
    );
    if (process.env.NODE_ENV !== "production" && T.type.__hmrId && Sd(T), process.env.NODE_ENV !== "production" && (Uo(f), bn(T, "mount")), Xs(f) && (T.ctx.renderer = B), process.env.NODE_ENV !== "production" && bn(T, "init"), rp(T, !1, L), process.env.NODE_ENV !== "production" && yn(T, "init"), process.env.NODE_ENV !== "production" && We && (f.el = null), T.asyncDep) {
      if (E && E.registerDep(
        T,
        U,
        L,
        x
      ), !f.el) {
        const C = T.subTree = De(Be);
        A(null, C, h, v), f.placeholder = C.el;
      }
    } else
      U(
        T,
        f,
        h,
        v,
        E,
        x,
        L
      );
    process.env.NODE_ENV !== "production" && (Ko(), yn(T, "mount"));
  }, re = (f, h, v) => {
    const k = h.component = f.component;
    if (Of(f, h, v))
      if (k.asyncDep && !k.asyncResolved) {
        process.env.NODE_ENV !== "production" && Uo(h), h.el = f.el, h.placeholder = f.placeholder, K(k, h, v), process.env.NODE_ENV !== "production" && Ko();
        return;
      } else
        k.next = h, k.update();
    else
      h.el = f.el, h.placeholder = f.placeholder, k.vnode = h;
  }, U = (f, h, v, k, E, x, L) => {
    const T = () => {
      if (f.isMounted) {
        let { next: S, bu: V, u: F, parent: J, vnode: Y } = f;
        {
          const ut = xi(f);
          if (ut) {
            S && (S.el = Y.el, K(f, S, L)), ut.asyncDep.then(() => {
              const kt = () => {
                f.job.flags & 8 || (E && E.pendingBranch ? Ae(kt, E) : _());
              };
              kt.flags = 48, Ae(kt, E);
            });
            return;
          }
        }
        let X = S, fe;
        process.env.NODE_ENV !== "production" && Uo(S || f.vnode), en(f, !1), S ? (S.el = Y.el, K(f, S, L)) : S = Y, V && En(V), (fe = S.props && S.props.onVnodeBeforeUpdate) && ft(fe, J, S, Y), en(f, !0), process.env.NODE_ENV !== "production" && bn(f, "render");
        const _e = rl(f);
        process.env.NODE_ENV !== "production" && yn(f, "render");
        const et = f.subTree;
        f.subTree = _e, process.env.NODE_ENV !== "production" && bn(f, "patch"), g(
          et,
          _e,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          c(
            et.el || Qn(et)
          ),
          // anchor may have changed if it's in a fragment
          Yt(et),
          f,
          E,
          x
        ), process.env.NODE_ENV !== "production" && yn(f, "patch"), S.el = _e.el, X === null && Af(f, _e.el), F && Ae(F, E), (fe = S.props && S.props.onVnodeUpdated) && Ae(
          () => ft(fe, J, S, Y),
          E
        ), process.env.NODE_ENV !== "production" && Ua(f), process.env.NODE_ENV !== "production" && Ko();
      } else {
        let S;
        const { el: V, props: F } = h, { bm: J, m: Y, parent: X, root: fe, type: _e } = f, et = Yn(h);
        en(f, !1), J && En(J), !et && (S = F && F.onVnodeBeforeMount) && ft(S, X, h), en(f, !0);
        {
          fe.ce && fe.ce._hasShadowRoot() && fe.ce._injectChildStyle(
            _e,
            f.parent ? f.parent.type : void 0
          ), process.env.NODE_ENV !== "production" && bn(f, "render");
          const ut = f.subTree = rl(f);
          process.env.NODE_ENV !== "production" && yn(f, "render"), process.env.NODE_ENV !== "production" && bn(f, "patch"), g(
            null,
            ut,
            v,
            k,
            f,
            E,
            x
          ), process.env.NODE_ENV !== "production" && yn(f, "patch"), h.el = ut.el;
        }
        if (Y && Ae(Y, E), !et && (S = F && F.onVnodeMounted)) {
          const ut = h;
          Ae(
            () => ft(S, X, ut),
            E
          );
        }
        (h.shapeFlag & 256 || X && Yn(X.vnode) && X.vnode.shapeFlag & 256) && f.a && Ae(f.a, E), f.isMounted = !0, process.env.NODE_ENV !== "production" && Pd(f), h = v = k = null;
      }
    };
    f.scope.on();
    const C = f.effect = new ma(T);
    f.scope.off();
    const _ = f.update = C.run.bind(C), P = f.job = C.runIfDirty.bind(C);
    P.i = f, P.id = f.uid, C.scheduler = () => fo(P), en(f, !0), process.env.NODE_ENV !== "production" && (C.onTrack = f.rtc ? (S) => En(f.rtc, S) : void 0, C.onTrigger = f.rtg ? (S) => En(f.rtg, S) : void 0), _();
  }, K = (f, h, v) => {
    h.component = f;
    const k = f.vnode.props;
    f.vnode = h, f.next = null, Df(f, h.props, k, v), Ff(f, h.children, v), Xe(), $a(f), Ye();
  }, Ue = (f, h, v, k, E, x, L, T, C = !1) => {
    const _ = f && f.children, P = f ? f.shapeFlag : 0, S = h.children, { patchFlag: V, shapeFlag: F } = h;
    if (V > 0) {
      if (V & 128) {
        Xt(
          _,
          S,
          v,
          k,
          E,
          x,
          L,
          T,
          C
        );
        return;
      } else if (V & 256) {
        Pn(
          _,
          S,
          v,
          k,
          E,
          x,
          L,
          T,
          C
        );
        return;
      }
    }
    F & 8 ? (P & 16 && gn(_, E, x), S !== _ && d(v, S)) : P & 16 ? F & 16 ? Xt(
      _,
      S,
      v,
      k,
      E,
      x,
      L,
      T,
      C
    ) : gn(_, E, x, !0) : (P & 8 && d(v, ""), F & 16 && le(
      S,
      v,
      k,
      E,
      x,
      L,
      T,
      C
    ));
  }, Pn = (f, h, v, k, E, x, L, T, C) => {
    f = f || ln, h = h || ln;
    const _ = f.length, P = h.length, S = Math.min(_, P);
    let V;
    for (V = 0; V < S; V++) {
      const F = h[V] = C ? Dt(h[V]) : nt(h[V]);
      g(
        f[V],
        F,
        v,
        null,
        E,
        x,
        L,
        T,
        C
      );
    }
    _ > P ? gn(
      f,
      E,
      x,
      !0,
      !1,
      S
    ) : le(
      h,
      v,
      k,
      E,
      x,
      L,
      T,
      C,
      S
    );
  }, Xt = (f, h, v, k, E, x, L, T, C) => {
    let _ = 0;
    const P = h.length;
    let S = f.length - 1, V = P - 1;
    for (; _ <= S && _ <= V; ) {
      const F = f[_], J = h[_] = C ? Dt(h[_]) : nt(h[_]);
      if ($n(F, J))
        g(
          F,
          J,
          v,
          null,
          E,
          x,
          L,
          T,
          C
        );
      else
        break;
      _++;
    }
    for (; _ <= S && _ <= V; ) {
      const F = f[S], J = h[V] = C ? Dt(h[V]) : nt(h[V]);
      if ($n(F, J))
        g(
          F,
          J,
          v,
          null,
          E,
          x,
          L,
          T,
          C
        );
      else
        break;
      S--, V--;
    }
    if (_ > S) {
      if (_ <= V) {
        const F = V + 1, J = F < P ? h[F].el : k;
        for (; _ <= V; )
          g(
            null,
            h[_] = C ? Dt(h[_]) : nt(h[_]),
            v,
            J,
            E,
            x,
            L,
            T,
            C
          ), _++;
      }
    } else if (_ > V)
      for (; _ <= S; )
        qe(f[_], E, x, !0), _++;
    else {
      const F = _, J = _, Y = /* @__PURE__ */ new Map();
      for (_ = J; _ <= V; _++) {
        const Ce = h[_] = C ? Dt(h[_]) : nt(h[_]);
        Ce.key != null && (process.env.NODE_ENV !== "production" && Y.has(Ce.key) && O(
          "Duplicate keys found during update:",
          JSON.stringify(Ce.key),
          "Make sure keys are unique."
        ), Y.set(Ce.key, _));
      }
      let X, fe = 0;
      const _e = V - J + 1;
      let et = !1, ut = 0;
      const kt = new Array(_e);
      for (_ = 0; _ < _e; _++) kt[_] = 0;
      for (_ = F; _ <= S; _++) {
        const Ce = f[_];
        if (fe >= _e) {
          qe(Ce, E, x, !0);
          continue;
        }
        let dt;
        if (Ce.key != null)
          dt = Y.get(Ce.key);
        else
          for (X = J; X <= V; X++)
            if (kt[X - J] === 0 && $n(Ce, h[X])) {
              dt = X;
              break;
            }
        dt === void 0 ? qe(Ce, E, x, !0) : (kt[dt - J] = _ + 1, dt >= ut ? ut = dt : et = !0, g(
          Ce,
          h[dt],
          v,
          null,
          E,
          x,
          L,
          T,
          C
        ), fe++);
      }
      const Pi = et ? qf(kt) : ln;
      for (X = Pi.length - 1, _ = _e - 1; _ >= 0; _--) {
        const Ce = J + _, dt = h[Ce], Vi = h[Ce + 1], Hi = Ce + 1 < P ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Vi.el || Qn(Vi)
        ) : k;
        kt[_] === 0 ? g(
          null,
          dt,
          v,
          Hi,
          E,
          x,
          L,
          T,
          C
        ) : et && (X < 0 || _ !== Pi[X] ? jt(dt, v, Hi, 2) : X--);
      }
    }
  }, jt = (f, h, v, k, E = null) => {
    const { el: x, type: L, transition: T, children: C, shapeFlag: _ } = f;
    if (_ & 6) {
      jt(f.component.subTree, h, v, k);
      return;
    }
    if (_ & 128) {
      f.suspense.move(h, v, k);
      return;
    }
    if (_ & 64) {
      L.move(f, h, v, B);
      return;
    }
    if (L === he) {
      o(x, h, v);
      for (let S = 0; S < C.length; S++)
        jt(C[S], h, v, k);
      o(f.anchor, h, v);
      return;
    }
    if (L === qo) {
      j(f, h, v);
      return;
    }
    if (k !== 2 && _ & 1 && T)
      if (k === 0)
        T.persisted && !x[ur] ? o(x, h, v) : (T.beforeEnter(x), o(x, h, v), Ae(() => T.enter(x), E));
      else {
        const { leave: S, delayLeave: V, afterLeave: F } = T, J = () => {
          f.ctx.isUnmounted ? s(x) : o(x, h, v);
        }, Y = () => {
          const X = x._isLeaving || !!x[ur];
          x._isLeaving && x[ur](
            !0
            /* cancelled */
          ), T.persisted && !X ? J() : S(x, () => {
            J(), F && F();
          });
        };
        V ? V(x, J, Y) : Y();
      }
    else
      o(x, h, v);
  }, qe = (f, h, v, k = !1, E = !1) => {
    const {
      type: x,
      props: L,
      ref: T,
      children: C,
      dynamicChildren: _,
      shapeFlag: P,
      patchFlag: S,
      dirs: V,
      cacheIndex: F,
      memo: J
    } = f;
    if ((S === -2 || _ && _.hasOnce) && (E = !1), T != null && (Xe(), Xn(T, null, v, f, !0), Ye()), F != null && (!f.ctx || f.ctx === h) && (h.renderCache[F] = void 0), P & 256 && h.ctx.deactivate(f))
      return;
    const Y = P & 1 && V, X = !Yn(f);
    let fe;
    if (X && (fe = L && L.onVnodeBeforeUnmount) && ft(fe, h, f), P & 6)
      nr(f.component, v, k);
    else {
      if (P & 128) {
        f.suspense.unmount(v, k);
        return;
      }
      Y && Zt(f, null, h, "beforeUnmount"), P & 64 ? f.type.remove(
        f,
        h,
        v,
        B,
        k
      ) : _ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !_.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (x !== he || S > 0 && S & 64) ? gn(
        _,
        h,
        v,
        !1,
        !0
      ) : (x === he && S & 384 || !E && P & 16) && gn(C, h, v), k && So(f);
    }
    const _e = J != null && F == null;
    (X && (fe = L && L.onVnodeUnmounted) || Y || _e) && Ae(() => {
      fe && ft(fe, h, f), Y && Zt(f, null, h, "unmounted"), _e && (f.el = null);
    }, v);
  }, So = (f) => {
    const { type: h, el: v, anchor: k, transition: E } = f, x = h === he;
    if (x && !E) {
      Lo(v, k);
      return;
    }
    if (h === qo) {
      M(f), E && !E.persisted && E.afterLeave && E.afterLeave();
      return;
    }
    const L = x ? Ir(f) : f, T = () => {
      x ? c(v) && Lo(v, k) : s(v), E && !E.persisted && E.afterLeave && E.afterLeave();
    };
    if (L && L.shapeFlag & 1 && E && !E.persisted) {
      const { leave: C, delayLeave: _ } = E, P = L.el, S = () => C(P, T);
      _ ? _(P, T, S) : S();
    } else
      T();
  }, Lo = (f, h) => {
    let v;
    for (; f !== h; )
      v = p(f), s(f), f = v;
    s(h);
  }, nr = (f, h, v) => {
    process.env.NODE_ENV !== "production" && f.type.__hmrId && Ld(f);
    const { bum: k, scope: E, job: x, subTree: L, um: T, m: C, a: _ } = f;
    dl(C), dl(_), k && En(k), E.stop(), x ? (x.flags |= 8, qe(L, f, h, v)) : L && (L.transition = f.vnode.transition, qe(L, f, h, v)), T && Ae(T, h);
    const P = () => {
      f.isUnmounted = !0;
    };
    P.flags = 16, Ae(P, h), process.env.NODE_ENV !== "production" && Hd(f);
  }, gn = (f, h, v, k = !1, E = !1, x = 0) => {
    for (let L = x; L < f.length; L++)
      qe(f[L], h, v, k, E);
  }, Yt = (f) => {
    if (f.shapeFlag & 6)
      return Yt(f.component.subTree);
    if (f.shapeFlag & 128)
      return f.suspense.next();
    const h = p(f.anchor || f.el), v = h && h[Gd];
    return v ? p(v) : h;
  }, H = (f, h, v) => {
    const k = f && h._vnode ? void 0 : f && f.component ? f.component.uid : np();
    Ad(() => {
      f == null ? h._vnode && qe(h._vnode, null, null, !0) : g(
        h._vnode || null,
        f,
        h,
        null,
        null,
        null,
        v
      ), h._vnode = f;
    }, k);
  }, B = {
    p: g,
    um: qe,
    m: jt,
    r: So,
    mt: xe,
    mc: le,
    pc: Ue,
    pbc: Re,
    n: Yt,
    o: e
  };
  return {
    render: H,
    hydrate: void 0,
    createApp: _f(H)
  };
}
function pr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function en({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function zf(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function zo(e, t, n = !1) {
  const o = e.children, s = t.children;
  if (R(o) && R(s))
    for (let r = 0; r < o.length; r++) {
      const i = o[r];
      let l = s[r];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = s[r] = Dt(s[r]), l.el = i.el), !n && l.patchFlag !== -2 && zo(i, l)), l.type === To && (l.patchFlag === -1 && (l = s[r] = Dt(l)), l.el = i.el), l.type === Be && !l.el && (l.el = i.el), process.env.NODE_ENV !== "production" && l.el && (l.el.__vnode = l);
    }
}
function qf(e) {
  const t = e.slice(), n = [0];
  let o, s, r, i, l;
  const a = e.length;
  for (o = 0; o < a; o++) {
    const u = e[o];
    if (u !== 0) {
      if (s = n[n.length - 1], e[s] < u) {
        t[o] = s, n.push(o);
        continue;
      }
      for (r = 0, i = n.length - 1; r < i; )
        l = r + i >> 1, e[n[l]] < u ? r = l + 1 : i = l;
      u < e[n[r]] && (r > 0 && (t[o] = n[r - 1]), n[r] = o);
    }
  }
  for (r = n.length, i = n[r - 1]; r-- > 0; )
    n[r] = i, i = t[i];
  return n;
}
function xi(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : xi(t);
}
function dl(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Qn(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Qn(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Qn(n.activeBranch) : null;
}
const fc = (e) => e.__isSuspense, Gf = /* @__PURE__ */ Symbol("_deferredEnter");
function Jf(e, t) {
  t && t.pendingBranch ? R(e) ? t.effects.push(...e) : t.effects.push(e) : Dr(e);
}
const he = /* @__PURE__ */ Symbol.for("v-fgt"), To = /* @__PURE__ */ Symbol.for("v-txt"), Be = /* @__PURE__ */ Symbol.for("v-cmt"), qo = /* @__PURE__ */ Symbol.for("v-stc"), pn = [];
let ze = null;
function ne(e = !1) {
  pn.push(ze = e ? null : []);
}
function pc() {
  pn.pop(), ze = pn[pn.length - 1] || null;
}
let mo = 1;
function cs(e, t = !1) {
  mo += e, e < 0 && ze && t && (ze.hasOnce = !0);
}
function hc(e) {
  return e.dynamicChildren = mo > 0 ? ze || ln : null, pc(), mo > 0 && ze && ze.push(e), e;
}
function se(e, t, n, o, s, r) {
  return hc(
    b(
      e,
      t,
      n,
      o,
      s,
      r,
      !0
    )
  );
}
function Xf(e, t, n, o, s) {
  return hc(
    De(
      e,
      t,
      n,
      o,
      s,
      !0
    )
  );
}
function Sn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function $n(e, t) {
  if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
    const n = sn.get(t.type);
    if (n && n.has(e.component))
      return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
  }
  return e.type === t.type && e.key === t.key;
}
const Yf = (...e) => gc(
  ...e
), mc = ({ key: e }) => e ?? null, Go = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? te(e) || /* @__PURE__ */ ge(e) || $(e) ? { i: Le, r: e, k: t, f: !!n } : e : null);
function b(e, t = null, n = null, o = 0, s = null, r = e === he ? 0 : 1, i = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && mc(t),
    ref: t && Go(t),
    scopeId: Wa,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: o,
    dynamicProps: s,
    dynamicChildren: null,
    appContext: null,
    ctx: Le
  };
  if (l ? (ds(a, n), r & 128 && e.normalize(a)) : n && (a.shapeFlag |= te(n) ? 8 : 16), process.env.NODE_ENV !== "production" && a.key !== a.key && O("VNode created with invalid key (NaN). VNode type:", a.type), process.env.NODE_ENV !== "production" && t && a.shapeFlag & 1) {
    const u = t.innerHTML != null ? "innerHTML" : t.textContent != null ? "textContent" : null;
    u && Qf(a.children) && O(
      `The \`${u}\` prop on <${a.type}> will override its children. Remove either the \`${u}\` prop or the children.`
    );
  }
  return mo > 0 && // avoid a block node from tracking itself
  !i && // has current parent block
  ze && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && ze.push(a), a;
}
function Qf(e) {
  return te(e) ? e !== "" : R(e) ? e.length > 0 : !1;
}
const De = process.env.NODE_ENV !== "production" ? Yf : gc;
function gc(e, t = null, n = null, o = 0, s = null, r = !1) {
  if ((!e || e === cf) && (process.env.NODE_ENV !== "production" && !e && O(`Invalid vnode type when creating vnode: ${e}.`), e = Be), Sn(e)) {
    const l = Jt(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && ds(l, n), mo > 0 && !r && ze && (l.shapeFlag & 6 ? ze[ze.indexOf(e)] = l : ze.push(l)), l.patchFlag = -2, l;
  }
  if (_c(e) && (e = e.__vccOpts), t) {
    t = Zf(t);
    let { class: l, style: a } = t;
    l && !te(l) && (t.class = Pe(l)), G(a) && (/* @__PURE__ */ Zo(a) && !R(a) && (a = ie({}, a)), t.style = ii(a));
  }
  const i = te(e) ? 1 : fc(e) ? 128 : Js(e) ? 64 : G(e) ? 4 : $(e) ? 2 : 0;
  return process.env.NODE_ENV !== "production" && i & 4 && /* @__PURE__ */ Zo(e) && (e = /* @__PURE__ */ W(e), O(
    "Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.",
    `
Component that was made reactive: `,
    e
  )), b(
    e,
    t,
    n,
    o,
    s,
    i,
    r,
    !0
  );
}
function Zf(e) {
  return e ? /* @__PURE__ */ Zo(e) ? ie({}, e) : ic(e) ? ie({}, e[Fr] || e) : e : null;
}
function Jt(e, t, n = !1, o = !1) {
  const { props: s, ref: r, patchFlag: i, children: l, transition: a } = e, u = t ? ep(s || {}, t) : s, d = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: u,
    key: u && mc(u),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? R(r) ? r.concat(Go(t)) : [r, Go(t)] : Go(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: process.env.NODE_ENV !== "production" && i === -1 && R(l) ? l.map(vc) : l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== he ? i === -1 ? 16 : i | 16 : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Jt(e.ssContent),
    ssFallback: e.ssFallback && Jt(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && o && Jn(
    d,
    a.clone(d)
  ), d;
}
function vc(e) {
  const t = Jt(e);
  return R(e.children) && (t.children = e.children.map(vc)), t;
}
function us(e = " ", t = 0) {
  return De(To, null, e, t);
}
function ce(e = "", t = !1) {
  return t ? (ne(), Xf(Be, null, e)) : De(Be, null, e);
}
function nt(e) {
  return e == null || typeof e == "boolean" ? De(Be) : R(e) ? De(
    he,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Sn(e) ? Dt(e) : De(To, null, String(e));
}
function Dt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : Jt(e);
}
function ds(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (R(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const s = t.default;
      s && (s._c && (s._d = !1), ds(e, s()), s._c && (s._d = !0));
      return;
    } else {
      n = 32;
      const s = t._;
      !s && !ic(t) ? t._ctx = Le : s === 3 && Le && (Le.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if ($(t)) {
    if (o & 65) {
      ds(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Le }, n = 32;
  } else
    t = String(t), o & 64 ? (n = 16, t = [us(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function ep(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const s in o)
      if (s === "class")
        t.class !== o.class && (t.class = Pe([t.class, o.class]));
      else if (s === "style")
        t.style = ii([t.style, o.style]);
      else if (xo(s)) {
        const r = t[s], i = o[s];
        i && r !== i && !(R(r) && r.includes(i)) ? t[s] = r ? [].concat(r, i) : i : i == null && r == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !ao(s) && (t[s] = i);
      } else s !== "" && (t[s] = o[s]);
  }
  return t;
}
function ft(e, t, n, o = null) {
  at(e, t, 7, [
    n,
    o
  ]);
}
const tp = /* @__PURE__ */ ec();
let bc = 0;
function np() {
  return bc;
}
function op(e, t, n) {
  const o = e.type, s = (t ? t.appContext : e.appContext) || tp, r = {
    uid: bc++,
    vnode: e,
    type: o,
    parent: t,
    appContext: s,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Gu(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(s.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: ac(o, s),
    emitsOptions: tc(o, s),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Z,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: Z,
    data: Z,
    props: Z,
    attrs: Z,
    slots: Z,
    refs: Z,
    setupState: Z,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return process.env.NODE_ENV !== "production" ? r.ctx = ff(r) : r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = kf.bind(null, r), e.ce && e.ce(r), r;
}
let be = null;
const _i = () => be || Le;
let fs, go;
{
  const e = wo(), t = (n, o) => {
    let s;
    return (s = e[n]) || (s = e[n] = []), s.push(o), (r) => {
      s.length > 1 ? s.forEach((i) => i(r)) : s[0](r);
    };
  };
  fs = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => be = n
  ), go = t(
    "__VUE_SSR_SETTERS__",
    (n) => vo = n
  );
}
const Co = (e) => {
  const t = be;
  return fs(e), e.scope.on(), () => {
    e.scope.off(), fs(t);
  };
}, fl = () => {
  be && be.scope.off(), fs(null);
}, sp = /* @__PURE__ */ Ht("slot,component");
function Br(e, { isNativeTag: t }) {
  (sp(e) || t(e)) && O(
    "Do not use built-in or reserved HTML elements as component id: " + e
  );
}
function yc(e) {
  return e.vnode.shapeFlag & 4;
}
let vo = !1;
function rp(e, t = !1, n = !1) {
  t && go(t);
  const { props: o, children: s } = e.vnode, r = yc(e);
  Sf(e, o, r, t), Bf(e, s, n || t);
  const i = r ? ip(e, t) : void 0;
  return t && go(!1), i;
}
function ip(e, t) {
  const n = e.type;
  if (process.env.NODE_ENV !== "production") {
    if (n.name && Br(n.name, e.appContext.config), n.components) {
      const s = Object.keys(n.components);
      for (let r = 0; r < s.length; r++)
        Br(s[r], e.appContext.config);
    }
    if (n.directives) {
      const s = Object.keys(n.directives);
      for (let r = 0; r < s.length; r++)
        za(s[r]);
    }
    n.compilerOptions && lp() && O(
      '"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.'
    );
  }
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ya), process.env.NODE_ENV !== "production" && pf(e);
  const { setup: o } = n;
  if (o) {
    Xe();
    const s = e.setupContext = o.length > 1 ? cp(e) : null, r = Co(e), i = In(
      o,
      e,
      0,
      [
        process.env.NODE_ENV !== "production" ? /* @__PURE__ */ yt(e.props) : e.props,
        s
      ]
    ), l = oi(i);
    if (Ye(), r(), (l || e.sp) && !Yn(e) && Ja(e), l) {
      if (i.then(fl, fl), t)
        return i.then((a) => {
          go(!0);
          try {
            pl(e, a, t);
          } finally {
            go(!1);
          }
        }).catch((a) => {
          ko(a, e, 0, void 0, !0), e.ssrRender = (u, d) => d("<!---->");
        });
      if (e.asyncDep = i, process.env.NODE_ENV !== "production" && !e.suspense) {
        const a = Oo(e, n);
        O(
          `Component <${a}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`
        );
      }
    } else
      pl(e, i, t);
  } else
    Ec(e, t);
}
function pl(e, t, n) {
  $(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : G(t) ? (process.env.NODE_ENV !== "production" && Sn(t) && O(
    "setup() should not return VNodes directly - return a render function instead."
  ), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = Ra(t), process.env.NODE_ENV !== "production" && hf(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && O(
    `setup() should return an object. Received: ${t === null ? "null" : typeof t}`
  ), Ec(e, n);
}
const lp = () => !0;
function Ec(e, t, n) {
  const o = e.type;
  e.render || (e.render = o.render || me);
  {
    const s = Co(e);
    Xe();
    try {
      gf(e);
    } finally {
      Ye(), s();
    }
  }
  process.env.NODE_ENV !== "production" && !o.render && e.render === me && !t && (o.template ? O(
    'Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".'
  ) : O("Component is missing template or render function: ", o));
}
const Fr = /* @__PURE__ */ Symbol(), hl = process.env.NODE_ENV !== "production" ? {
  get(e, t) {
    return ls(), ye(e, "get", ""), t === Fr ? e : e[t];
  },
  set() {
    return O("setupContext.attrs is readonly."), !1;
  },
  deleteProperty() {
    return O("setupContext.attrs is readonly."), !1;
  }
} : {
  get(e, t) {
    return ye(e, "get", ""), t === Fr ? e : e[t];
  }
};
function ap(e) {
  return new Proxy(e.slots, {
    get(t, n) {
      return ye(e, "get", "$slots"), t[n];
    }
  });
}
function cp(e) {
  const t = (n) => {
    if (process.env.NODE_ENV !== "production" && (e.exposed && O("expose() should be called only once per setup()."), n != null)) {
      let o = typeof n;
      o === "object" && (R(n) ? o = "array" : /* @__PURE__ */ ge(n) && (o = "ref")), o !== "object" && O(
        `expose() should be passed a plain object, received ${o}.`
      );
    }
    e.exposed = n || {};
  };
  if (process.env.NODE_ENV !== "production") {
    let n, o;
    return Object.freeze({
      get attrs() {
        return n || (n = new Proxy(e.attrs, hl));
      },
      get slots() {
        return o || (o = ap(e));
      },
      get emit() {
        return (s, ...r) => e.emit(s, ...r);
      },
      expose: t
    });
  } else
    return {
      attrs: new Proxy(e.attrs, hl),
      slots: e.slots,
      emit: e.emit,
      expose: t
    };
}
function Qs(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ra(Da(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in fn)
        return fn[n](e);
    },
    has(t, n) {
      return n in t || n in fn;
    }
  })) : e.proxy;
}
const up = /(?:^|[-_])\w/g, dp = (e) => e.replace(up, (t) => t.toUpperCase()).replace(/[-_]/g, "");
function xc(e, t = !0) {
  return $(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Oo(e, t, n = !1) {
  let o = xc(t);
  if (!o && t.__file) {
    const s = t.__file.match(/([^/\\]+)\.\w+$/);
    s && (o = s[1]);
  }
  if (!o && e) {
    const s = (r) => {
      for (const i in r)
        if (r[i] === t)
          return i;
    };
    o = s(e.components) || e.parent && s(
      e.parent.type.components
    ) || s(e.appContext.components);
  }
  return o ? dp(o) : n ? "App" : "Anonymous";
}
function _c(e) {
  return $(e) && "__vccOpts" in e;
}
const Fn = (e, t) => {
  const n = /* @__PURE__ */ yd(e, t, vo);
  if (process.env.NODE_ENV !== "production") {
    const o = _i();
    o && o.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
  }
  return n;
};
function fp(e, t, n) {
  try {
    cs(-1);
    const o = arguments.length;
    return o === 2 ? G(t) && !R(t) ? Sn(t) ? De(e, null, [t]) : De(e, t) : De(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && Sn(n) && (n = [n]), De(e, t, n));
  } finally {
    cs(1);
  }
}
function pp() {
  if (process.env.NODE_ENV === "production" || typeof window > "u")
    return;
  const e = { style: "color:#3ba776" }, t = { style: "color:#1677ff" }, n = { style: "color:#f5222d" }, o = { style: "color:#eb2f96" }, s = {
    __vue_custom_formatter: !0,
    header(c) {
      if (!G(c))
        return null;
      if (c.__isVue)
        return ["div", e, "VueInstance"];
      if (/* @__PURE__ */ ge(c)) {
        Xe();
        const p = c.value;
        return Ye(), [
          "div",
          {},
          ["span", e, d(c)],
          "<",
          l(p),
          ">"
        ];
      } else {
        if (/* @__PURE__ */ Rt(c))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ Me(c) ? "ShallowReactive" : "Reactive"],
            "<",
            l(c),
            `>${/* @__PURE__ */ Qe(c) ? " (readonly)" : ""}`
          ];
        if (/* @__PURE__ */ Qe(c))
          return [
            "div",
            {},
            ["span", e, /* @__PURE__ */ Me(c) ? "ShallowReadonly" : "Readonly"],
            "<",
            l(c),
            ">"
          ];
      }
      return null;
    },
    hasBody(c) {
      return c && c.__isVue;
    },
    body(c) {
      if (c && c.__isVue)
        return [
          "div",
          {},
          ...r(c.$)
        ];
    }
  };
  function r(c) {
    const p = [];
    c.type.props && c.props && p.push(i("props", /* @__PURE__ */ W(c.props))), c.setupState !== Z && p.push(i("setup", c.setupState)), c.data !== Z && p.push(i("data", /* @__PURE__ */ W(c.data)));
    const m = a(c, "computed");
    m && p.push(i("computed", m));
    const w = a(c, "inject");
    return w && p.push(i("injected", w)), p.push([
      "div",
      {},
      [
        "span",
        {
          style: o.style + ";opacity:0.66"
        },
        "$ (internal): "
      ],
      ["object", { object: c }]
    ]), p;
  }
  function i(c, p) {
    return p = ie({}, p), Object.keys(p).length ? [
      "div",
      { style: "line-height:1.25em;margin-bottom:0.6em" },
      [
        "div",
        {
          style: "color:#476582"
        },
        c
      ],
      [
        "div",
        {
          style: "padding-left:1.25em"
        },
        ...Object.keys(p).map((m) => [
          "div",
          {},
          ["span", o, m + ": "],
          l(p[m], !1)
        ])
      ]
    ] : ["span", {}];
  }
  function l(c, p = !0) {
    return typeof c == "number" ? ["span", t, c] : typeof c == "string" ? ["span", n, JSON.stringify(c)] : typeof c == "boolean" ? ["span", o, c] : G(c) ? ["object", { object: p ? /* @__PURE__ */ W(c) : c }] : ["span", n, String(c)];
  }
  function a(c, p) {
    const m = c.type;
    if ($(m))
      return;
    const w = {};
    for (const g in c.ctx)
      u(m, g, p) && (w[g] = c.ctx[g]);
    return w;
  }
  function u(c, p, m) {
    const w = c[m];
    if (R(w) && w.includes(p) || G(w) && p in w || c.extends && u(c.extends, p, m) || c.mixins && c.mixins.some((g) => u(g, p, m)))
      return !0;
  }
  function d(c) {
    return /* @__PURE__ */ Me(c) ? "ShallowRef" : c.effect ? "ComputedRef" : "Ref";
  }
  window.devtoolsFormatters ? window.devtoolsFormatters.push(s) : window.devtoolsFormatters = [s];
}
const ml = "3.5.46", _t = process.env.NODE_ENV !== "production" ? O : me;
process.env.NODE_ENV;
process.env.NODE_ENV;
let Ur;
const gl = typeof window < "u" && window.trustedTypes;
if (gl)
  try {
    Ur = /* @__PURE__ */ gl.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch (e) {
    process.env.NODE_ENV !== "production" && _t(`Error creating trusted types policy: ${e}`);
  }
const wc = Ur ? (e) => Ur.createHTML(e) : (e) => e, hp = "http://www.w3.org/2000/svg", mp = "http://www.w3.org/1998/Math/MathML", St = typeof document < "u" ? document : null, vl = St && /* @__PURE__ */ St.createElement("template"), gp = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const s = t === "svg" ? St.createElementNS(hp, e) : t === "mathml" ? St.createElementNS(mp, e) : n ? St.createElement(e, { is: n }) : St.createElement(e);
    return e === "select" && o && o.multiple != null && s.setAttribute("multiple", o.multiple), s;
  },
  createText: (e) => St.createTextNode(e),
  createComment: (e) => St.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => St.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, s, r) {
    const i = n ? n.previousSibling : t.lastChild;
    if (s && (s === r || s.nextSibling))
      for (; t.insertBefore(s.cloneNode(!0), n), !(s === r || !(s = s.nextSibling)); )
        ;
    else {
      vl.innerHTML = wc(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const l = vl.content;
      if (o === "svg" || o === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      i ? i.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, vp = /* @__PURE__ */ Symbol("_vtc");
function bp(e, t, n) {
  const o = e[vp];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const bl = /* @__PURE__ */ Symbol("_vod"), yp = /* @__PURE__ */ Symbol("_vsh"), Ep = /* @__PURE__ */ Symbol(process.env.NODE_ENV !== "production" ? "CSS_VAR_TEXT" : "");
process.env.NODE_ENV;
const xp = /(?:^|;)\s*display\s*:/;
function _p(e, t, n) {
  const o = e.style, s = te(n);
  let r = !1;
  if (n && !s) {
    if (t)
      if (te(t))
        for (const i of t.split(";")) {
          const l = i.slice(0, i.indexOf(":")).trim();
          n[l] == null && Un(o, l, "");
        }
      else
        for (const i in t)
          n[i] == null && Un(o, i, "");
    for (const i in n) {
      i === "display" && (r = !0);
      const l = n[i];
      l != null ? Np(
        e,
        i,
        !te(t) && t ? t[i] : void 0,
        l
      ) || Un(o, i, l) : Un(o, i, "");
    }
  } else if (s) {
    if (t !== n) {
      const i = o[Ep];
      i && (n += ";" + i), o.cssText = n, r = xp.test(n);
    }
  } else t && e.removeAttribute("style");
  bl in e && ((!s || t !== n) && (e[bl] = r ? o.display : ""), e[yp] && (o.display = "none"));
}
const wp = /[^\\];\s*$/, Ro = /\s*!important$/;
function Un(e, t, n) {
  if (R(n))
    n.forEach((o) => Un(e, t, o));
  else if (n == null && (n = ""), process.env.NODE_ENV !== "production" && wp.test(n) && _t(
    `Unexpected semicolon at the end of '${t}' style value: '${n}'`
  ), t.startsWith("--"))
    Ro.test(n) ? e.setProperty(t, n.replace(Ro, ""), "important") : e.setProperty(t, n);
  else {
    const o = kp(e, t);
    Ro.test(n) ? e.setProperty(
      qt(o),
      n.replace(Ro, ""),
      "important"
    ) : e[o] = n;
  }
}
const yl = ["Webkit", "Moz", "ms"], hr = {};
function kp(e, t) {
  const n = hr[t];
  if (n)
    return n;
  let o = He(t);
  if (o !== "filter" && o in e)
    return hr[t] = o;
  o = Ks(o);
  for (let s = 0; s < yl.length; s++) {
    const r = yl[s] + o;
    if (r in e)
      return hr[t] = r;
  }
  return t;
}
function Np(e, t, n, o) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && te(o) && n === o;
}
const El = "http://www.w3.org/1999/xlink";
function xl(e, t, n, o, s, r = Wu(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(El, t.slice(6, t.length)) : e.setAttributeNS(El, t, n) : n == null || r && !fa(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : it(n) ? String(n) : n
  );
}
function _l(e, t, n, o, s) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? wc(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const l = r === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let i = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = fa(n) : n == null && l === "string" ? (n = "", i = !0) : l === "number" && (n = 0, i = !0);
  }
  try {
    e[t] = n;
  } catch (l) {
    process.env.NODE_ENV !== "production" && !i && _t(
      `Failed setting prop "${t}" on <${r.toLowerCase()}>: value ${n} is invalid.`,
      l
    );
  }
  i && e.removeAttribute(s || t);
}
function Kt(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function Tp(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const wl = /* @__PURE__ */ Symbol("_vei");
function Cp(e, t, n, o, s = null) {
  const r = e[wl] || (e[wl] = {}), i = r[t];
  if (o && i)
    i.value = process.env.NODE_ENV !== "production" ? kl(o, t) : o;
  else {
    const [l, a] = Sp(t);
    if (o) {
      const u = r[t] = Mp(
        process.env.NODE_ENV !== "production" ? kl(o, t) : o,
        s
      );
      Kt(e, l, u, a);
    } else i && (Tp(e, l, i, a), r[t] = void 0);
  }
}
const Op = /(Once|Passive|Capture)$/, Ap = /^on:?(?:Once|Passive|Capture)$/;
function Sp(e) {
  let t, n;
  for (; (n = e.match(Op)) && !Ap.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : qt(e.slice(2)), t];
}
let mr = 0;
const Lp = /* @__PURE__ */ Promise.resolve(), Dp = () => mr || (Lp.then(() => mr = 0), mr = Date.now());
function Mp(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    const s = n.value;
    if (R(s)) {
      const r = o.stopImmediatePropagation;
      o.stopImmediatePropagation = () => {
        r.call(o), o._stopped = !0;
      };
      const i = s.slice(), l = [o];
      for (let a = 0; a < i.length && !o._stopped; a++) {
        const u = i[a];
        u && at(
          u,
          t,
          5,
          l
        );
      }
    } else
      at(
        s,
        t,
        5,
        [o]
      );
  };
  return n.value = e, n.attached = Dp(), n;
}
function kl(e, t) {
  return $(e) || R(e) ? e : (_t(
    `Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`
  ), me);
}
const Nl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Ip = (e, t, n, o, s, r) => {
  const i = s === "svg";
  t === "class" ? bp(e, o, i) : t === "style" ? _p(e, n, o) : xo(t) ? ao(t) || Cp(e, t, n, o, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : Rp(e, t, o, i)) ? (_l(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && xl(e, t, o, i, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (Pp(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !te(o))) ? _l(e, He(t), o, r, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), xl(e, t, o, i));
};
function Rp(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Nl(t) && $(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const s = e.tagName;
    if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE")
      return !1;
  }
  return Nl(t) && te(n) ? !1 : t in e;
}
function Pp(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const o = He(t);
  return Array.isArray(n) ? n.some((s) => He(s) === o) : Object.keys(n).some((s) => He(s) === o);
}
const Ln = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return R(t) ? (n) => En(t, n) : t;
};
function Vp(e) {
  e.target.composing = !0;
}
function Tl(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Et = /* @__PURE__ */ Symbol("_assign"), Po = /* @__PURE__ */ Symbol("_initialValue");
function gr(e, t, n) {
  return t && (e = e.trim()), n && (e = _o(e)), e;
}
const Ke = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, s) {
    e.parentNode && (e.type === "text" ? e[Po] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Po] = e.defaultValue.replace(/\r\n?/g, `
`))), e[Et] = Ln(s);
    const r = o || s.props && s.props.type === "number";
    Kt(e, t ? "change" : "input", (i) => {
      i.target.composing || e[Et](gr(e.value, n, r));
    }), (n || r) && Kt(e, "change", () => {
      e.value = gr(e.value, n, r);
    }), t || (Kt(e, "compositionstart", Vp), Kt(e, "compositionend", Tl), Kt(e, "change", Tl));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: o } }) {
    const s = t ?? "", r = e[Po];
    delete e[Po], r !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== r ? e[Et](gr(e.value, n, o)) : e.value = s;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: s, number: r } }, i) {
    if (e[Et] = Ln(i), e.composing) return;
    const l = (r || e.type === "number") && !/^0\d/.test(e.value) ? _o(e.value) : e.value, a = t ?? "";
    if (l === a)
      return;
    const u = e.getRootNode();
    (u instanceof Document || u instanceof ShadowRoot) && u.activeElement === e && e.type !== "range" && (o && t === n || s && e.value.trim() === a) || (e.value = a);
  }
}, Hp = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[Et] = Ln(n), Kt(e, "change", () => {
      const o = e._modelValue, s = bo(e), r = e.checked, i = e[Et];
      if (R(o)) {
        const l = li(o, s), a = l !== -1;
        if (r && !a)
          i(o.concat(s));
        else if (!r && a) {
          const u = [...o];
          u.splice(l, 1), i(u);
        }
      } else if (Pt(o)) {
        const l = new Set(o);
        r ? l.add(s) : l.delete(s), i(l);
      } else
        i(kc(e, r));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Cl,
  beforeUpdate(e, t, n) {
    e[Et] = Ln(n), Cl(e, t, n);
  }
};
function Cl(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let s;
  if (R(t))
    s = li(t, o.props.value) > -1;
  else if (Pt(t))
    s = t.has(o.props.value);
  else {
    if (t === n) return;
    s = Vt(t, kc(e, !0));
  }
  e.checked !== s && (e.checked = s);
}
const Ol = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    e._modelValue = t, Kt(e, "change", () => {
      const s = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? _o(bo(a)) : bo(a)
      ), r = e.multiple, i = r ? Pt(e._modelValue) ? new Set(s) : s : s[0], l = e._pendingValue = [
        r,
        r ? R(i) ? s.slice() : s : i
      ];
      try {
        e[Et](i);
      } finally {
        Tn(() => {
          e._pendingValue === l && (e._pendingValue = void 0);
        });
      }
    }), e[Et] = Ln(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    Al(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[Et] = Ln(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const o = e._pendingValue;
    e._pendingValue = void 0, (!o || o[0] !== e.multiple || !$p(t, o[1], o[0])) && Al(e, t, n);
  }
};
function $p(e, t, n) {
  if (!n || R(e)) return Vt(e, t);
  if (Pt(e)) {
    if (e.size !== t.length) return !1;
    for (const o of t)
      if (!e.has(o)) return !1;
    return !0;
  }
  return !1;
}
function Al(e, t, n = !1) {
  const o = e.multiple, s = R(t);
  if (o && !s && !Pt(t)) {
    process.env.NODE_ENV !== "production" && _t(
      `<select multiple v-model> expects an Array or Set value for its binding, but got ${Object.prototype.toString.call(t).slice(8, -1)}.`
    );
    return;
  }
  for (let r = 0, i = e.options.length; r < i; r++) {
    const l = e.options[r], a = bo(l);
    if (o)
      if (s) {
        const u = typeof a;
        u === "string" || u === "number" ? l.selected = t.some((d) => String(d) === String(a)) : l.selected = li(t, a) > -1;
      } else
        l.selected = t.has(a) || n && typeof a == "string" && t.has(_o(a));
    else if (Vt(bo(l), t)) {
      e.selectedIndex !== r && (e.selectedIndex = r);
      return;
    }
  }
  !o && e.selectedIndex !== -1 && (e.selectedIndex = -1);
}
function bo(e) {
  return "_value" in e ? e._value : e.value;
}
function kc(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const jp = ["ctrl", "shift", "alt", "meta"], Bp = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => jp.some((n) => e[`${n}Key`] && !t.includes(n))
}, vr = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((s, ...r) => {
    for (let i = 0; i < t.length; i++) {
      const l = Bp[t[i]];
      if (l && l(s, t)) return;
    }
    return e(s, ...r);
  }));
}, Fp = /* @__PURE__ */ ie({ patchProp: Ip }, gp);
let Sl;
function Up() {
  return Sl || (Sl = Kf(Fp));
}
const Kp = ((...e) => {
  const t = Up().createApp(...e);
  process.env.NODE_ENV !== "production" && (zp(t), qp(t));
  const { mount: n } = t;
  return t.mount = (o) => {
    const s = Gp(o);
    if (!s) return;
    const r = t._component;
    !$(r) && !r.render && !r.template && (r.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
    const i = n(s, !1, Wp(s));
    return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), i;
  }, t;
});
function Wp(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function zp(e) {
  Object.defineProperty(e.config, "isNativeTag", {
    value: (t) => Bu(t) || Fu(t) || Uu(t),
    writable: !1
  });
}
function qp(e) {
  {
    const t = e.config.isCustomElement;
    Object.defineProperty(e.config, "isCustomElement", {
      get() {
        return t;
      },
      set() {
        _t(
          "The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead."
        );
      }
    });
    const n = e.config.compilerOptions, o = 'The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka "full build"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader\'s `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc';
    Object.defineProperty(e.config, "compilerOptions", {
      get() {
        return _t(o), n;
      },
      set() {
        _t(o);
      }
    });
  }
}
function Gp(e) {
  if (te(e)) {
    const t = document.querySelector(e);
    return process.env.NODE_ENV !== "production" && !t && _t(
      `Failed to mount app: mount target selector "${e}" returned null.`
    ), t;
  }
  return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && _t(
    'mounting on a ShadowRoot with `{mode: "closed"}` may lead to unpredictable bugs'
  ), e;
}
function Jp() {
  pp();
}
process.env.NODE_ENV !== "production" && Jp();
function Ll(e) {
  return vd((t, n) => ({
    get() {
      return t(), e;
    },
    set(o) {
      e = o, requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          n();
        });
      });
    }
  }));
}
var Xp = class extends ru {
  constructor(e = {}) {
    return super(e), this.contentComponent = null, this.appContext = null, this.reactiveState = Ll(this.view.state), this.reactiveExtensionStorage = Ll(this.extensionStorage), this.on("beforeTransaction", ({ nextState: t }) => {
      this.reactiveState.value = t, this.reactiveExtensionStorage.value = this.extensionStorage;
    }), Da(this);
  }
  get state() {
    var e;
    return (e = this.reactiveState) === null || e === void 0 || e.value, super.state;
  }
  get storage() {
    return this.reactiveExtensionStorage ? this.reactiveExtensionStorage.value : super.storage;
  }
  /**
  * Register a ProseMirror plugin.
  */
  registerPlugin(e, t) {
    const n = super.registerPlugin(e, t);
    return this.reactiveState && (this.reactiveState.value = n), n;
  }
  /**
  * Unregister a ProseMirror plugin.
  */
  unregisterPlugin(e) {
    const t = super.unregisterPlugin(e);
    return this.reactiveState && t && (this.reactiveState.value = t), t;
  }
};
const Yp = /* @__PURE__ */ Xd({
  name: "EditorContent",
  props: { editor: {
    default: null,
    type: Object
  } },
  setup(e) {
    const t = /* @__PURE__ */ pe(), n = _i();
    return zd(() => {
      const o = e.editor;
      o && o.options.element && t.value && Tn(() => {
        var s;
        if (!t.value || !(!((s = o.view.dom) === null || s === void 0) && s.parentNode)) return;
        const r = Ia(t.value);
        t.value.append(...o.view.dom.parentNode.childNodes), o.view.updateRoot(), o.contentComponent = n.ctx._, n && (o.appContext = {
          ...n.appContext,
          provides: n.provides
        }), o.setOptions({ element: r }), o.createNodeViews();
      });
    }), vi(() => {
      const o = e.editor;
      o && (o.contentComponent = null, o.appContext = null);
    }), { rootEl: t };
  },
  render() {
    return fp("div", { ref: (e) => {
      this.rootEl = e;
    } });
  }
}), Dl = (e = {}) => {
  const t = /* @__PURE__ */ pd();
  return rs(() => {
    t.value = new Xp(e);
  }), vi(() => {
    var n;
    (n = t.value) === null || n === void 0 || n.destroy();
  }), t;
}, Nc = /* @__PURE__ */ new WeakSet(), Tc = /* @__PURE__ */ new WeakSet();
function tn(e) {
  const t = e;
  return Nc.add(t), t;
}
function Kr(e) {
  return Array.isArray(e) && Nc.has(e);
}
function Cc(e) {
  return e.flatMap((t) => t == null ? [] : Array.isArray(t) && Tc.has(t) && !Kr(t) ? Cc(t) : [t]);
}
function Qp(e, t) {
  if (e === "slot") return 0;
  if (e instanceof Function) {
    const s = e(t);
    return Array.isArray(s) && !Kr(s) && !Tc.has(s) ? tn(s) : s;
  }
  const { children: n, ...o } = t ?? {};
  if (e === "svg") throw new Error("SVG elements are not supported in the JSX syntax, use the array syntax instead");
  if (Array.isArray(n)) {
    if (Kr(n)) return tn([
      e,
      o,
      n
    ]);
    if (n.length === 0) return tn([e, o]);
    const s = Cc(n);
    return s.length === 0 ? tn([e, o]) : tn([
      e,
      o,
      ...s
    ]);
  }
  return n != null ? tn([
    e,
    o,
    n
  ]) : tn([e, o]);
}
const ps = (e, t) => Qp(e, t), Zp = (e, t) => {
  var n;
  const { state: o } = e, { selection: s } = o;
  if (!s.empty) return !1;
  const { $from: r } = s;
  if (r.parentOffset !== 0) return !1;
  const i = r.depth - 1;
  if (i < 0) return !1;
  const l = r.node(i), a = r.index(i);
  if (a === 0) return !1;
  if (l.type === t) return e.commands.lift(t.name);
  const u = l.child(a - 1);
  if (u.type !== t || !(!((n = u.lastChild) === null || n === void 0) && n.isTextblock)) return !1;
  const d = r.before() - 1 - 1;
  return e.commands.command(({ tr: c, dispatch: p }) => {
    if (!p) return !0;
    const m = r.parent.content, w = new ei(m, 0, 0);
    return c.replace(d, r.after(), w), c.setSelection(xt.create(c.doc, d)), c.scrollIntoView(), p(c), !0;
  });
}, eh = /^\s*>\s$/, th = Fe.create({
  name: "blockquote",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  content: "block+",
  group: "block",
  defining: !0,
  parseHTML() {
    return [{ tag: "blockquote" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return /* @__PURE__ */ ps("blockquote", {
      ...ve(this.options.HTMLAttributes, e),
      children: /* @__PURE__ */ ps("slot", {})
    });
  },
  parseMarkdown: (e, t) => {
    var n;
    const o = (n = t.parseBlockChildren) !== null && n !== void 0 ? n : t.parseChildren;
    return t.createNode("blockquote", void 0, o(e.tokens || []));
  },
  renderMarkdown: (e, t) => {
    if (!e.content) return "";
    const n = ">", o = [];
    return e.content.forEach((s, r) => {
      var i, l;
      const a = ((i = (l = t.renderChild) === null || l === void 0 ? void 0 : l.call(t, s, r)) !== null && i !== void 0 ? i : t.renderChildren([s])).split(`
`).map((u) => u.trim() === "" ? n : `${n} ${u}`);
      o.push(a.join(`
`));
    }), o.join(`
${n}
`);
  },
  addCommands() {
    return {
      setBlockquote: () => ({ commands: e }) => e.wrapIn(this.name),
      toggleBlockquote: () => ({ commands: e }) => e.toggleWrap(this.name),
      unsetBlockquote: () => ({ commands: e }) => e.lift(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Shift-b": () => this.editor.commands.toggleBlockquote(),
      Backspace: () => Zp(this.editor, this.type)
    };
  },
  addInputRules() {
    return [An({
      find: eh,
      type: this.type
    })];
  }
}), nh = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))$/, oh = /(?:^|\s)(\*\*(?!\s+\*\*)((?:[^*]+))\*\*(?!\s+\*\*))/g, sh = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))$/, rh = /(?:^|\s)(__(?!\s+__)((?:[^_]+))__(?!\s+__))/g, ih = Dn.create({
  name: "bold",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "strong" },
      {
        tag: "b",
        getAttrs: (e) => e.style.fontWeight !== "normal" && null
      },
      {
        style: "font-weight=400",
        clearMark: (e) => e.type.name === this.name
      },
      {
        style: "font-weight",
        getAttrs: (e) => /^(bold(er)?|[5-9]\d{2,})$/.test(e) && null
      }
    ];
  },
  renderHTML({ HTMLAttributes: e }) {
    return /* @__PURE__ */ ps("strong", {
      ...ve(this.options.HTMLAttributes, e),
      children: /* @__PURE__ */ ps("slot", {})
    });
  },
  markdownTokenName: "strong",
  parseMarkdown: (e, t) => t.applyMark("bold", t.parseInline(e.tokens || [])),
  markdownOptions: { htmlReopen: {
    open: "<strong>",
    close: "</strong>"
  } },
  renderMarkdown: (e, t) => `**${t.renderChildren(e)}**`,
  addCommands() {
    return {
      setBold: () => ({ commands: e }) => e.setMark(this.name),
      toggleBold: () => ({ commands: e }) => e.toggleMark(this.name),
      unsetBold: () => ({ commands: e }) => e.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-b": () => this.editor.commands.toggleBold(),
      "Mod-B": () => this.editor.commands.toggleBold()
    };
  },
  addInputRules() {
    return [hn({
      find: nh,
      type: this.type
    }), hn({
      find: sh,
      type: this.type
    })];
  },
  addPasteRules() {
    return [Wt({
      find: oh,
      type: this.type
    }), Wt({
      find: rh,
      type: this.type
    })];
  }
}), lh = (e) => {
  const t = /`([^`]+)`(?!`)$/.exec(e);
  return !t || t.index > 0 && e[t.index - 1] === "`" ? null : {
    index: t.index,
    text: t[0],
    replaceWith: t[1]
  };
}, ah = (e) => {
  const t = /`([^`]+)`(?!`)/g, n = [];
  let o;
  for (; (o = t.exec(e)) !== null; )
    o.index > 0 && e[o.index - 1] === "`" || n.push({
      index: o.index,
      text: o[0],
      replaceWith: o[1]
    });
  return n;
};
function ch(e) {
  const t = new Set((e.match(/`+/g) || []).map((o) => o.length));
  let n = 1;
  for (; t.has(n); ) n += 1;
  return n;
}
const uh = Dn.create({
  name: "code",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  excludes: "_",
  code: !0,
  exitable: !0,
  parseHTML() {
    return [{ tag: "code" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "code",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  markdownTokenName: "codespan",
  parseMarkdown: (e, t) => t.applyMark("code", [{
    type: "text",
    text: e.text || ""
  }]),
  renderMarkdown: (e, t, n) => {
    var o;
    if (!e.content) return "";
    const s = typeof (n == null || (o = n.meta) === null || o === void 0 ? void 0 : o.markText) == "string" ? n.meta.markText : "", r = "`".repeat(ch(s)), i = s.startsWith("`") || s.endsWith("`") ? " " : "";
    return `${r}${i}${t.renderChildren(e.content)}${i}${r}`;
  },
  addCommands() {
    return {
      setCode: () => ({ commands: e }) => e.setMark(this.name),
      toggleCode: () => ({ commands: e }) => e.toggleMark(this.name),
      unsetCode: () => ({ commands: e }) => e.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-e": () => this.editor.commands.toggleCode() };
  },
  addInputRules() {
    return [hn({
      find: lh,
      type: this.type
    })];
  },
  addPasteRules() {
    return [Wt({
      find: ah,
      type: this.type
    })];
  }
}), br = 4, dh = /^```([a-z]+)?[\s\n]$/, fh = /^~~~([a-z]+)?[\s\n]$/, ph = Fe.create({
  name: "codeBlock",
  addOptions() {
    return {
      languageClassPrefix: "language-",
      exitOnTripleEnter: !0,
      exitOnArrowDown: !0,
      exitOnArrowUp: !0,
      defaultLanguage: null,
      enableTabIndentation: !1,
      tabSize: br,
      HTMLAttributes: {}
    };
  },
  content: "text*",
  marks: "",
  group: "block",
  code: !0,
  defining: !0,
  addAttributes() {
    return { language: {
      default: this.options.defaultLanguage,
      parseHTML: (e) => {
        var t;
        const { languageClassPrefix: n } = this.options;
        if (!n) return null;
        const o = [...((t = e.firstElementChild) === null || t === void 0 ? void 0 : t.classList) || []].filter((s) => s.startsWith(n)).map((s) => s.replace(n, ""))[0];
        return o || null;
      },
      rendered: !1
    } };
  },
  parseHTML() {
    return [{
      tag: "pre",
      preserveWhitespace: "full"
    }];
  },
  renderHTML({ node: e, HTMLAttributes: t }) {
    return [
      "pre",
      ve(this.options.HTMLAttributes, t),
      [
        "code",
        { class: e.attrs.language ? this.options.languageClassPrefix + e.attrs.language : null },
        0
      ]
    ];
  },
  markdownTokenName: "code",
  parseMarkdown: (e, t) => {
    var n, o;
    return ((n = e.raw) === null || n === void 0 ? void 0 : n.startsWith("```")) === !1 && ((o = e.raw) === null || o === void 0 ? void 0 : o.startsWith("~~~")) === !1 && e.codeBlockStyle !== "indented" ? [] : t.createNode("codeBlock", { language: e.lang || null }, e.text ? [t.createTextNode(e.text)] : []);
  },
  renderMarkdown: (e, t) => {
    var n;
    let o = "";
    const s = ((n = e.attrs) === null || n === void 0 ? void 0 : n.language) || "";
    return e.content ? o = [
      `\`\`\`${s}`,
      t.renderChildren(e.content),
      "```"
    ].join(`
`) : o = `\`\`\`${s}

\`\`\``, o;
  },
  addCommands() {
    return {
      setCodeBlock: (e) => ({ commands: t }) => t.setNode(this.name, e),
      toggleCodeBlock: (e) => ({ commands: t }) => t.toggleNode(this.name, "paragraph", e)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Alt-c": () => this.editor.commands.toggleCodeBlock(),
      Backspace: () => {
        const { empty: e, $anchor: t } = this.editor.state.selection, n = t.pos === 1;
        return !e || t.parent.type.name !== this.name ? !1 : n || !t.parent.textContent.length ? this.editor.commands.clearNodes() : !1;
      },
      Tab: ({ editor: e }) => {
        var t;
        if (!this.options.enableTabIndentation) return !1;
        const n = (t = this.options.tabSize) !== null && t !== void 0 ? t : br, { state: o } = e, { selection: s } = o, { $from: r, empty: i } = s;
        if (r.parent.type !== this.type) return !1;
        const l = " ".repeat(n);
        return i ? e.commands.insertContent(l) : e.commands.command(({ tr: a }) => {
          const { from: u, to: d } = s, c = o.doc.textBetween(u, d, `
`, `
`).split(`
`).map((p) => l + p).join(`
`);
          return a.replaceWith(u, d, o.schema.text(c)), !0;
        });
      },
      "Shift-Tab": ({ editor: e }) => {
        var t;
        if (!this.options.enableTabIndentation) return !1;
        const n = (t = this.options.tabSize) !== null && t !== void 0 ? t : br, { state: o } = e, { selection: s } = o, { $from: r, empty: i } = s;
        return r.parent.type !== this.type ? !1 : i ? e.commands.command(({ tr: l }) => {
          var a;
          const { pos: u } = r, d = r.start(), c = r.end(), p = o.doc.textBetween(d, c, `
`, `
`).split(`
`);
          let m = 0, w = 0;
          const g = u - d;
          for (let I = 0; I < p.length; I += 1) {
            if (w + p[I].length >= g) {
              m = I;
              break;
            }
            w += p[I].length + 1;
          }
          const y = ((a = p[m].match(/^ */)) === null || a === void 0 ? void 0 : a[0]) || "", A = Math.min(y.length, n);
          if (A === 0) return !0;
          let D = d;
          for (let I = 0; I < m; I += 1) D += p[I].length + 1;
          return l.delete(D, D + A), u - D <= A && l.setSelection(xt.create(l.doc, D)), !0;
        }) : e.commands.command(({ tr: l }) => {
          const { from: a, to: u } = s, d = o.doc.textBetween(a, u, `
`, `
`).split(`
`).map((c) => {
            var p;
            const m = ((p = c.match(/^ */)) === null || p === void 0 ? void 0 : p[0]) || "", w = Math.min(m.length, n);
            return c.slice(w);
          }).join(`
`);
          return l.replaceWith(a, u, o.schema.text(d)), !0;
        });
      },
      Enter: ({ editor: e }) => {
        if (!this.options.exitOnTripleEnter) return !1;
        const { state: t } = e, { selection: n } = t, { $from: o, empty: s } = n;
        if (!s || o.parent.type !== this.type) return !1;
        const r = o.parentOffset === o.parent.nodeSize - 2, i = o.parent.textContent.endsWith(`

`);
        return !r || !i ? !1 : e.chain().command(({ tr: l }) => (l.delete(o.pos - 2, o.pos), !0)).exitCode().run();
      },
      ArrowUp: ({ editor: e }) => {
        if (!this.options.exitOnArrowUp) return !1;
        const { state: t } = e, { selection: n } = t, { $from: o, empty: s } = n;
        if (!s || o.parent.type !== this.type || o.parentOffset !== 0) return !1;
        const r = o.before();
        return r > 0 ? !1 : e.commands.insertDefaultBlock({ pos: r });
      },
      ArrowDown: ({ editor: e }) => {
        if (!this.options.exitOnArrowDown) return !1;
        const { state: t } = e, { selection: n, doc: o } = t, { $from: s, empty: r } = n;
        if (!r || s.parent.type !== this.type || s.parentOffset !== s.parent.nodeSize - 2) return !1;
        const i = s.after();
        return i === void 0 ? !1 : o.nodeAt(i) ? e.commands.command(({ tr: l }) => (l.setSelection(io.near(o.resolve(i))), !0)) : e.commands.exitCode();
      }
    };
  },
  addInputRules() {
    return [Tr({
      find: dh,
      type: this.type,
      getAttributes: (e) => ({ language: e[1] })
    }), Tr({
      find: fh,
      type: this.type,
      getAttributes: (e) => ({ language: e[1] })
    })];
  },
  addProseMirrorPlugins() {
    return [new $e({
      key: new rt("codeBlockVSCodeHandler"),
      props: { handlePaste: (e, t) => {
        if (!t.clipboardData || this.editor.isActive(this.type.name)) return !1;
        const n = t.clipboardData.getData("text/plain"), o = t.clipboardData.getData("vscode-editor-data"), s = o ? JSON.parse(o) : void 0, r = s?.mode;
        if (!n || !r) return !1;
        const { tr: i, schema: l } = e.state, a = l.text(n.replace(/\r\n?/g, `
`));
        return i.replaceSelectionWith(this.type.create({ language: r }, a)), i.selection.$from.parent.type !== this.type && i.setSelection(xt.near(i.doc.resolve(Math.max(0, i.selection.from - 2)))), i.setMeta("paste", !0), e.dispatch(i), !0;
      } }
    })];
  }
}), hh = Fe.create({
  name: "doc",
  topNode: !0,
  content: "block+",
  renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `

`) : ""
}), mh = Fe.create({
  name: "hardBreak",
  markdownTokenName: "br",
  addOptions() {
    return {
      keepMarks: !0,
      HTMLAttributes: {}
    };
  },
  inline: !0,
  group: "inline",
  selectable: !1,
  linebreakReplacement: !0,
  parseHTML() {
    return [{ tag: "br" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return ["br", ve(this.options.HTMLAttributes, e)];
  },
  renderText() {
    return `
`;
  },
  renderMarkdown: () => `  
`,
  parseMarkdown: () => ({ type: "hardBreak" }),
  addCommands() {
    return { setHardBreak: () => ({ commands: e, chain: t, state: n, editor: o }) => e.first([() => e.exitCode(), () => e.command(() => {
      const { selection: s, storedMarks: r } = n;
      if (s.$from.parent.type.spec.isolating) return !1;
      const { keepMarks: i } = this.options, { splittableMarks: l } = o.extensionManager, a = r || s.$to.parentOffset && s.$from.marks();
      return t().insertContent({ type: this.name }).command(({ tr: u, dispatch: d }) => {
        if (d && a && i) {
          const c = a.filter((p) => l.includes(p.type.name));
          u.ensureMarks(c);
        }
        return !0;
      }).scrollIntoView().run();
    })]) };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-Enter": () => this.editor.commands.setHardBreak(),
      "Shift-Enter": () => this.editor.commands.setHardBreak()
    };
  }
}), gh = Fe.create({
  name: "heading",
  addOptions() {
    return {
      levels: [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      HTMLAttributes: {}
    };
  },
  content: "inline*",
  group: "block",
  defining: !0,
  addAttributes() {
    return { level: {
      default: 1,
      rendered: !1
    } };
  },
  parseHTML() {
    return this.options.levels.map((e) => ({
      tag: `h${e}`,
      attrs: { level: e }
    }));
  },
  renderHTML({ node: e, HTMLAttributes: t }) {
    return [
      `h${this.options.levels.includes(e.attrs.level) ? e.attrs.level : this.options.levels[0]}`,
      ve(this.options.HTMLAttributes, t),
      0
    ];
  },
  parseMarkdown(e, t) {
    const n = e.depth || 1;
    return this.options.levels.includes(n) ? t.createNode("heading", { level: n }, t.parseInline(e.tokens || [])) : t.createNode("paragraph", void 0, t.parseInline(e.tokens || []));
  },
  renderMarkdown: (e, t) => {
    var n;
    const o = !((n = e.attrs) === null || n === void 0) && n.level ? parseInt(e.attrs.level, 10) : 1, s = "#".repeat(o);
    return e.content ? `${s} ${t.renderChildren(e.content)}` : "";
  },
  addCommands() {
    return {
      setHeading: (e) => ({ commands: t }) => this.options.levels.includes(e.level) ? t.setNode(this.name, e) : !1,
      toggleHeading: (e) => ({ commands: t }) => this.options.levels.includes(e.level) ? t.toggleNode(this.name, "paragraph", e) : !1
    };
  },
  addKeyboardShortcuts() {
    return this.options.levels.reduce((e, t) => ({
      ...e,
      [`Mod-Alt-${t}`]: () => this.editor.commands.toggleHeading({ level: t })
    }), {});
  },
  addInputRules() {
    return this.options.levels.map((e) => Tr({
      find: new RegExp(`^(#{${Math.min(...this.options.levels)},${e}})\\s$`),
      type: this.type,
      getAttributes: { level: e }
    }));
  }
}), vh = Fe.create({
  name: "horizontalRule",
  addOptions() {
    return {
      HTMLAttributes: {},
      nextNodeType: "paragraph"
    };
  },
  group: "block",
  parseHTML() {
    return [{ tag: "hr" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return ["hr", ve(this.options.HTMLAttributes, e)];
  },
  markdownTokenName: "hr",
  parseMarkdown: (e, t) => t.createNode("horizontalRule"),
  renderMarkdown: () => "---",
  addCommands() {
    return { setHorizontalRule: () => ({ chain: e, state: t }) => {
      if (!iu(t, t.schema.nodes[this.name])) return !1;
      const { selection: n } = t, { $to: o } = n, s = e();
      return oa(n) ? s.insertContentAt(o.pos, { type: this.name }) : s.insertContent({ type: this.name }), s.command(({ state: r, tr: i, dispatch: l }) => {
        if (l) {
          const { $to: a } = i.selection, u = a.end();
          if (a.nodeAfter)
            a.nodeAfter.isTextblock ? i.setSelection(xt.create(i.doc, a.pos + 1)) : a.nodeAfter.isBlock ? i.setSelection(ti.create(i.doc, a.pos)) : i.setSelection(xt.create(i.doc, a.pos));
          else {
            const d = r.schema.nodes[this.options.nextNodeType] || a.parent.type.contentMatch.defaultType, c = d?.create();
            c && (i.insert(u, c), i.setSelection(xt.create(i.doc, u + 1)));
          }
          i.scrollIntoView();
        }
        return !0;
      }).run();
    } };
  },
  addInputRules() {
    return [na({
      find: /^(?:---|—-|___\s|\*\*\*\s)$/,
      type: this.type
    })];
  }
}), bh = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))$/, yh = /(?:^|\s)(\*(?!\s+\*)((?:[^*]+))\*(?!\s+\*))/g, Eh = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))$/, xh = /(?:^|\s)(_(?!\s+_)((?:[^_]+))_(?!\s+_))/g, _h = Dn.create({
  name: "italic",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "em" },
      {
        tag: "i",
        getAttrs: (e) => e.style.fontStyle !== "normal" && null
      },
      {
        style: "font-style=normal",
        clearMark: (e) => e.type.name === this.name
      },
      { style: "font-style=italic" }
    ];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "em",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  addCommands() {
    return {
      setItalic: () => ({ commands: e }) => e.setMark(this.name),
      toggleItalic: () => ({ commands: e }) => e.toggleMark(this.name),
      unsetItalic: () => ({ commands: e }) => e.unsetMark(this.name)
    };
  },
  markdownTokenName: "em",
  parseMarkdown: (e, t) => t.applyMark("italic", t.parseInline(e.tokens || [])),
  markdownOptions: { htmlReopen: {
    open: "<em>",
    close: "</em>"
  } },
  renderMarkdown: (e, t) => `*${t.renderChildren(e)}*`,
  addKeyboardShortcuts() {
    return {
      "Mod-i": () => this.editor.commands.toggleItalic(),
      "Mod-I": () => this.editor.commands.toggleItalic()
    };
  },
  addInputRules() {
    return [hn({
      find: bh,
      type: this.type
    }), hn({
      find: Eh,
      type: this.type
    })];
  },
  addPasteRules() {
    return [Wt({
      find: yh,
      type: this.type
    }), Wt({
      find: xh,
      type: this.type
    })];
  }
}), wh = "aaa1rp3bb0ott3vie4c1le2ogado5udhabi7c0ademy5centure6ountant0s9o1tor4d0s1ult4e0g1ro2tna4f0l1rica5g0akhan5ency5i0g1rbus3force5tel5kdn3l0ibaba4pay4lfinanz6state5y2sace3tom5m0azon4ericanexpress7family11x2fam3ica3sterdam8nalytics7droid5quan4z2o0l2partments8p0le4q0uarelle8r0ab1mco4chi3my2pa2t0e3s0da2ia2sociates9t0hleta5torney7u0ction5di0ble3o3spost5thor3o0s4w0s2x0a2z0ure5ba0by2idu3namex4d1k2r0celona5laycard4s5efoot5gains6seball5ketball8uhaus5yern5b0c1t1va3cg1n2d1e0ats2uty4er2rlin4st0buy5t2f1g1h0arti5i0ble3d1ke2ng0o3o1z2j1lack0friday9ockbuster8g1omberg7ue3m0s1w2n0pparibas9o0ats3ehringer8fa2m1nd2o0k0ing5sch2tik2on4t1utique6x2r0adesco6idgestone9oadway5ker3ther5ussels7s1t1uild0ers6siness6y1zz3v1w1y1z0h3ca0b1fe2l0l1vinklein9m0era3p2non3petown5ital0one8r0avan4ds2e0er0s4s2sa1e1h1ino4t0ering5holic7ba1n1re3c1d1enter4o1rn3f0a1d2g1h0anel2nel4rity4se2t2eap3intai5ristmas6ome4urch5i0priani6rcle4sco3tadel4i0c2y3k1l0aims4eaning6ick2nic1que6othing5ud3ub0med6m1n1o0ach3des3ffee4llege4ogne5m0mbank4unity6pany2re3uter5sec4ndos3struction8ulting7tact3ractors9oking4l1p2rsica5untry4pon0s4rses6pa2r0edit0card4union9icket5own3s1uise0s6u0isinella9v1w1x1y0mru3ou3z2dad1nce3ta1e1ing3sun4y2clk3ds2e0al0er2s3gree4livery5l1oitte5ta3mocrat6ntal2ist5si0gn4v2hl2iamonds6et2gital5rect0ory7scount3ver5h2y2j1k1m1np2o0cs1tor4g1mains5t1wnload7rive4tv2ubai3pont4rban5vag2r2z2earth3t2c0o2deka3u0cation8e1g1mail3erck5nergy4gineer0ing9terprises10pson4quipment8r0icsson6ni3s0q1tate5t1u0rovision8s2vents5xchange6pert3osed4ress5traspace10fage2il1rwinds6th3mily4n0s2rm0ers5shion4t3edex3edback6rrari3ero6i0delity5o2lm2nal1nce1ial7re0stone6mdale6sh0ing5t0ness6j1k1lickr3ghts4r2orist4wers5y2m1o0o0d1tball6rd1ex2sale4um3undation8x2r0ee1senius7l1ogans4ntier7tr2ujitsu5n0d2rniture7tbol5yi3ga0l0lery3o1up4me0s3p1rden4y2b0iz3d0n2e0a1nt0ing5orge5f1g0ee3h1i0ft0s3ves2ing5l0ass3e1obal2o4m0ail3bh2o1x2n1odaddy5ld0point6f2odyear5g0le4p1t1v2p1q1r0ainger5phics5tis4een3ipe3ocery4up4s1t1u0cci3ge2ide2tars5ru3w1y2hair2mburg5ngout5us3bo2dfc0bank7ealth0care8lp1sinki6re1mes5iphop4samitsu7tachi5v2k0t2m1n1ockey4ldings5iday5medepot5goods5s0ense7nda3rse3spital5t0ing5t0els3mail5use3w2r1sbc3t1u0ghes5yatt3undai7ibm2cbc2e1u2d1e0ee3fm2kano4l1m0amat4db2mo0bilien9n0c1dustries8finiti5o2g1k1stitute6urance4e4t0ernational10uit4vestments10o1piranga7q1r0ish4s0maili5t0anbul7t0au2v3jaguar4va3cb2e0ep2tzt3welry6io2ll2m0p2nj2o0bs1urg4t1y2p0morgan6rs3uegos6kaufen5ddi3e0rryhotels6properties14fh2g1h1i0a1ds2m1ndle4tchen5wi3m1n1oeln3matsu5sher5p0mg2n2r0d1ed3uokgroup8w1y0oto4z2la0caixa5mborghini8er3nd0rover6xess5salle5t0ino3robe5w0yer5b1c1ds2ease3clerc5frak4gal2o2xus4gbt3i0dl2fe0insurance9style7ghting6ke2lly3mited4o2ncoln4k2ve1ing5k1lc1p2oan0s3cker3us3l1ndon4tte1o3ve3pl0financial11r1s1t0d0a3u0ndbeck6xe1ury5v1y2ma0drid4if1son4keup4n0agement7go3p1rket0ing3s4riott5shalls7ttel5ba2c0kinsey7d1e0d0ia3et2lbourne7me1orial6n0u2rck0msd7g1h1iami3crosoft7l1ni1t2t0subishi9k1l0b1s2m0a2n1o0bi0le4da2e1i1m1nash3ey2ster5rmon3tgage6scow4to0rcycles9v0ie4p1q1r1s0d2t0n1r2u0seum3ic4v1w1x1y1z2na0b1goya4me2vy3ba2c1e0c1t0bank4flix4work5ustar5w0s2xt0direct7us4f0l2g0o2hk2i0co2ke1on3nja3ssan1y5l1o0kia3rton4w0ruz3tv4p1r0a1w2tt2u1yc2z2obi1server7ffice5kinawa6layan0group9lo3m0ega4ne1g1l0ine5oo2pen3racle3nge4g0anic5igins6saka4tsuka4t2vh3pa0ge2nasonic7ris2s1tners4s1y3y2ccw3e0t2f0izer5g1h0armacy6d1ilips5one2to0graphy6s4ysio5ics1tet2ures6d1n0g1k2oneer5zza4k1l0ace2y0station9umbing5s3m1n0c2ohl2ker3litie5rn2st3r0axi3ess3ime3o0d0uctions8f1gressive8mo2perties3y5tection8u0dential9s1t1ub2w0c2y2qa1pon3uebec3st5racing4dio4e0ad1lestate6tor2y4cipes5d0umbrella9hab3ise0n3t2liance6n0t0als5pair3ort3ublican8st0aurant8view0s5xroth6ich0ardli6oh3l1o1p2o0cks3deo3gers4om3s0vp3u0gby3hr2n2w0e2yukyu6sa0arland6fe0ty4kura4le1on3msclub4ung5ndvik0coromant12ofi4p1rl2s1ve2xo3b0i1s2c0b1haeffler7midt4olarships8ol3ule3warz5ience5ot3d1e0arch3t2cure1ity6ek2lect4ner3rvices6ven3w1x0y3fr2g1h0angrila6rp3ell3ia1ksha5oes2p0ping5uji3w3i0lk2na1gles5te3j1k0i0n2y0pe4l0ing4m0art3ile4n0cf3o0ccer3ial4ftbank4ware6hu2lar2utions7ng1y2y2pa0ce3ort2t3r0l2s1t0ada2ples4r1tebank4farm7c0group6ockholm6rage3e3ream4udio2y3yle4u0cks3pplies3y2ort5rf1gery5zuki5v1watch4iss4x1y0dney4stems6z2tab1ipei4lk2obao4rget4tamotors6r2too4x0i3c0i2d0k2eam2ch0nology8l1masek5nnis4va3f1g1h0d1eater2re6iaa2ckets5enda4ps2res2ol4j0maxx4x2k0maxx5l1m0all4n1o0day3kyo3ols3p1ray3shiba5tal3urs3wn2yota3s3r0ade1ing4ining5vel0ers0insurance16ust3v2t1ube2i1nes3shu4v0s2w1z2ua1bank3s2g1k1nicom3versity8o2ol2ps2s1y1z2va0cations7na1guard7c1e0gas3ntures6risign5mögensberater2ung14sicherung10t2g1i0ajes4deo3g1king4llas4n1p1rgin4sa1ion4va1o3laanderen9n1odka3lvo3te1ing3o2yage5u2wales2mart4ter4ng0gou5tch0es6eather0channel12b0cam3er2site5d0ding5ibo2r3f1hoswho6ien2ki2lliamhill9n0dows4e1ners6me2oodside6rk0s2ld3w2s1tc1f3xbox3erox4ihuan4n2xx2yz3yachts4hoo3maxun5ndex5e1odobashi7ga2kohama6u0tube6t1un3za0ppos4ra3ero3ip2m1one3uerich6w2", kh = "ελ1υ2бг1ел3дети4ею2католик6ом3мкд2он1сква6онлайн5рг3рус2ф2сайт3рб3укр3қаз3հայ3ישראל5קום3ابوظبي5رامكو5لاردن4بحرين5جزائر5سعودية6عليان5مغرب5مارات5یران5بارت2زار4يتك3ھارت5تونس4سودان3رية5شبكة4عراق2ب2مان4فلسطين6قطر3كاثوليك6وم3مصر2ليسيا5وريتانيا7قع4همراه5پاکستان7ڀارت4कॉम3नेट3भारत0म्3ोत5संगठन5বাংলা5ভারত2ৰত4ਭਾਰਤ4ભારત4ଭାରତ4இந்தியா6லங்கை6சிங்கப்பூர்11భారత్5ಭಾರತ4ഭാരതം5ලංකා4คอม3ไทย3ລາວ3გე2みんな3アマゾン4クラウド4グーグル4コム2ストア3セール3ファッション6ポイント4世界2中信1国1國1文网3亚马逊3企业2佛山2信息2健康2八卦2公司1益2台湾1灣2商城1店1标2嘉里0大酒店5在线2大拿2天主教3娱乐2家電2广东2微博2慈善2我爱你3手机2招聘2政务1府2新加坡2闻2时尚2書籍2机构2淡马锡3游戏2澳門2点看2移动2组织机构4网址1店1站1络2联通2谷歌2购物2通販2集团2電訊盈科4飞利浦3食品2餐厅2香格里拉3港2닷넷1컴2삼성2한국2", Wr = "numeric", zr = "ascii", qr = "alpha", Zn = "asciinumeric", Kn = "alphanumeric", Gr = "domain", Oc = "emoji", Nh = "scheme", Th = "slashscheme", yr = "whitespace";
function Ch(e, t) {
  return e in t || (t[e] = []), t[e];
}
function an(e, t, n) {
  t[Wr] && (t[Zn] = !0, t[Kn] = !0), t[zr] && (t[Zn] = !0, t[qr] = !0), t[Zn] && (t[Kn] = !0), t[qr] && (t[Kn] = !0), t[Kn] && (t[Gr] = !0), t[Oc] && (t[Gr] = !0);
  for (const o in t) {
    const s = Ch(o, n);
    s.indexOf(e) < 0 && s.push(e);
  }
}
function Oh(e, t) {
  const n = {};
  for (const o in t)
    t[o].indexOf(e) >= 0 && (n[o] = !0);
  return n;
}
function Ve(e = null) {
  this.j = {}, this.jr = [], this.jd = null, this.t = e;
}
Ve.groups = {};
Ve.prototype = {
  accepts() {
    return !!this.t;
  },
  /**
   * Follow an existing transition from the given input to the next state.
   * Does not mutate.
   * @param {string} input character or token type to transition on
   * @returns {?State<T>} the next state, if any
   */
  go(e) {
    const t = this, n = t.j[e];
    if (n)
      return n;
    for (let o = 0; o < t.jr.length; o++) {
      const s = t.jr[o][0], r = t.jr[o][1];
      if (r && s.test(e))
        return r;
    }
    return t.jd;
  },
  /**
   * Whether the state has a transition for the given input. Set the second
   * argument to true to only look for an exact match (and not a default or
   * regular-expression-based transition)
   * @param {string} input
   * @param {boolean} exactOnly
   */
  has(e, t = !1) {
    return t ? e in this.j : !!this.go(e);
  },
  /**
   * Short for "transition all"; create a transition from the array of items
   * in the given list to the same final resulting state.
   * @param {string | string[]} inputs Group of inputs to transition on
   * @param {Transition<T> | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   */
  ta(e, t, n, o) {
    for (let s = 0; s < e.length; s++)
      this.tt(e[s], t, n, o);
  },
  /**
   * Short for "take regexp transition"; defines a transition for this state
   * when it encounters a token which matches the given regular expression
   * @param {RegExp} regexp Regular expression transition (populate first)
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  tr(e, t, n, o) {
    o = o || Ve.groups;
    let s;
    return t && t.j ? s = t : (s = new Ve(t), n && o && an(t, n, o)), this.jr.push([e, s]), s;
  },
  /**
   * Short for "take transitions", will take as many sequential transitions as
   * the length of the given input and returns the
   * resulting final state.
   * @param {string | string[]} input
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of token groups
   * @returns {State<T>} taken after the given input
   */
  ts(e, t, n, o) {
    let s = this;
    const r = e.length;
    if (!r)
      return s;
    for (let i = 0; i < r - 1; i++)
      s = s.tt(e[i]);
    return s.tt(e[r - 1], t, n, o);
  },
  /**
   * Short for "take transition", this is a method for building/working with
   * state machines.
   *
   * If a state already exists for the given input, returns it.
   *
   * If a token is specified, that state will emit that token when reached by
   * the linkify engine.
   *
   * If no state exists, it will be initialized with some default transitions
   * that resemble existing default transitions.
   *
   * If a state is given for the second argument, that state will be
   * transitioned to on the given input regardless of what that input
   * previously did.
   *
   * Specify a token group flags to define groups that this token belongs to.
   * The token will be added to corresponding entires in the given groups
   * object.
   *
   * @param {string} input character, token type to transition on
   * @param {T | State<T>} [next] Transition options
   * @param {Flags} [flags] Collections flags to add token to
   * @param {Collections<T>} [groups] Master list of groups
   * @returns {State<T>} taken after the given input
   */
  tt(e, t, n, o) {
    o = o || Ve.groups;
    const s = this;
    if (t && t.j)
      return s.j[e] = t, t;
    const r = t;
    let i, l = s.go(e);
    if (l ? (i = new Ve(), Object.assign(i.j, l.j), i.jr.push.apply(i.jr, l.jr), i.jd = l.jd, i.t = l.t) : i = new Ve(), r) {
      if (o)
        if (i.t && typeof i.t == "string") {
          const a = Object.assign(Oh(i.t, o), n);
          an(r, a, o);
        } else n && an(r, n, o);
      i.t = r;
    }
    return s.j[e] = i, i;
  }
};
const z = (e, t, n, o, s) => e.ta(t, n, o, s), ae = (e, t, n, o, s) => e.tr(t, n, o, s), Ml = (e, t, n, o, s) => e.ts(t, n, o, s), N = (e, t, n, o, s) => e.tt(t, n, o, s), At = "WORD", Jr = "UWORD", Ac = "ASCIINUMERICAL", Sc = "ALPHANUMERICAL", yo = "LOCALHOST", Xr = "TLD", Yr = "UTLD", Jo = "SCHEME", _n = "SLASH_SCHEME", wi = "NUM", Qr = "WS", ki = "NL", eo = "OPENBRACE", to = "CLOSEBRACE", hs = "OPENBRACKET", ms = "CLOSEBRACKET", gs = "OPENPAREN", vs = "CLOSEPAREN", bs = "OPENANGLEBRACKET", ys = "CLOSEANGLEBRACKET", Es = "FULLWIDTHLEFTPAREN", xs = "FULLWIDTHRIGHTPAREN", _s = "LEFTCORNERBRACKET", ws = "RIGHTCORNERBRACKET", ks = "LEFTWHITECORNERBRACKET", Ns = "RIGHTWHITECORNERBRACKET", Ts = "FULLWIDTHLESSTHAN", Cs = "FULLWIDTHGREATERTHAN", Os = "AMPERSAND", As = "APOSTROPHE", Ss = "ASTERISK", Ut = "AT", Ls = "BACKSLASH", Ds = "BACKTICK", Ms = "CARET", cn = "COLON", Ni = "COMMA", Is = "DOLLAR", pt = "DOT", Rs = "EQUALS", Ti = "EXCLAMATION", Je = "HYPHEN", no = "PERCENT", Ps = "PIPE", Vs = "PLUS", Nn = "POUND", rn = "QUERY", Ci = "QUOTE", Lc = "FULLWIDTHMIDDLEDOT", Oi = "SEMI", ht = "SLASH", oo = "TILDE", Hs = "UNDERSCORE", Dc = "EMOJI", $s = "SYM";
var Mc = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ALPHANUMERICAL: Sc,
  AMPERSAND: Os,
  APOSTROPHE: As,
  ASCIINUMERICAL: Ac,
  ASTERISK: Ss,
  AT: Ut,
  BACKSLASH: Ls,
  BACKTICK: Ds,
  CARET: Ms,
  CLOSEANGLEBRACKET: ys,
  CLOSEBRACE: to,
  CLOSEBRACKET: ms,
  CLOSEPAREN: vs,
  COLON: cn,
  COMMA: Ni,
  DOLLAR: Is,
  DOT: pt,
  EMOJI: Dc,
  EQUALS: Rs,
  EXCLAMATION: Ti,
  FULLWIDTHGREATERTHAN: Cs,
  FULLWIDTHLEFTPAREN: Es,
  FULLWIDTHLESSTHAN: Ts,
  FULLWIDTHMIDDLEDOT: Lc,
  FULLWIDTHRIGHTPAREN: xs,
  HYPHEN: Je,
  LEFTCORNERBRACKET: _s,
  LEFTWHITECORNERBRACKET: ks,
  LOCALHOST: yo,
  NL: ki,
  NUM: wi,
  OPENANGLEBRACKET: bs,
  OPENBRACE: eo,
  OPENBRACKET: hs,
  OPENPAREN: gs,
  PERCENT: no,
  PIPE: Ps,
  PLUS: Vs,
  POUND: Nn,
  QUERY: rn,
  QUOTE: Ci,
  RIGHTCORNERBRACKET: ws,
  RIGHTWHITECORNERBRACKET: Ns,
  SCHEME: Jo,
  SEMI: Oi,
  SLASH: ht,
  SLASH_SCHEME: _n,
  SYM: $s,
  TILDE: oo,
  TLD: Xr,
  UNDERSCORE: Hs,
  UTLD: Yr,
  UWORD: Jr,
  WORD: At,
  WS: Qr
});
const Tt = /[a-z]/;
let wn = /[a-z]/i, Xo = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]|\u{FE0F}/u;
try {
  wn = new RegExp("\\p{L}", "u"), Xo = new RegExp("\\p{Emoji}", "u");
} catch {
}
const Ct = /\d/, Er = /\s/, Il = "\r", xr = `
`, Ah = "️", Sh = "‍", _r = "￼";
let Vo = null, Ho = null;
function Lh(e = []) {
  const t = {};
  Ve.groups = t;
  const n = new Ve();
  Vo == null && (Vo = Rl(wh)), Ho == null && (Ho = Rl(kh)), N(n, "'", As), N(n, "{", eo), N(n, "}", to), N(n, "[", hs), N(n, "]", ms), N(n, "(", gs), N(n, ")", vs), N(n, "<", bs), N(n, ">", ys), N(n, "（", Es), N(n, "）", xs), N(n, "「", _s), N(n, "」", ws), N(n, "『", ks), N(n, "』", Ns), N(n, "＜", Ts), N(n, "＞", Cs), N(n, "&", Os), N(n, "*", Ss), N(n, "@", Ut), N(n, "`", Ds), N(n, "^", Ms), N(n, ":", cn), N(n, ",", Ni), N(n, "$", Is), N(n, ".", pt), N(n, "=", Rs), N(n, "!", Ti), N(n, "-", Je), N(n, "%", no), N(n, "|", Ps), N(n, "+", Vs), N(n, "#", Nn), N(n, "?", rn), N(n, '"', Ci), N(n, "/", ht), N(n, ";", Oi), N(n, "~", oo), N(n, "_", Hs), N(n, "\\", Ls), N(n, "・", Lc);
  const o = ae(n, Ct, wi, {
    [Wr]: !0
  });
  ae(o, Ct, o);
  const s = ae(o, Tt, Ac, {
    [Zn]: !0
  }), r = ae(o, wn, Sc, {
    [Kn]: !0
  }), i = ae(n, Tt, At, {
    [zr]: !0
  });
  ae(i, Ct, s), ae(i, Tt, i), ae(s, Ct, s), ae(s, Tt, s);
  const l = ae(n, wn, Jr, {
    [qr]: !0
  });
  ae(l, Tt), ae(l, Ct, r), ae(l, wn, l), ae(r, Ct, r), ae(r, Tt), ae(r, wn, r);
  const a = N(n, xr, ki, {
    [yr]: !0
  }), u = N(n, Il, Qr, {
    [yr]: !0
  }), d = ae(n, Er, Qr, {
    [yr]: !0
  });
  N(n, _r, d), N(u, xr, a), N(u, _r, d), ae(u, Er, d), N(d, Il), N(d, xr), ae(d, Er, d), N(d, _r, d);
  const c = ae(n, Xo, Dc, {
    [Oc]: !0
  });
  N(c, "#"), ae(c, Xo, c), N(c, Ah, c);
  const p = N(c, Sh);
  N(p, "#"), ae(p, Xo, c);
  const m = [[Tt, i], [Ct, s]], w = [[Tt, null], [wn, l], [Ct, r]];
  for (let g = 0; g < Vo.length; g++)
    Bt(n, Vo[g], Xr, At, m);
  for (let g = 0; g < Ho.length; g++)
    Bt(n, Ho[g], Yr, Jr, w);
  an(Xr, {
    tld: !0,
    ascii: !0
  }, t), an(Yr, {
    utld: !0,
    alpha: !0
  }, t), Bt(n, "file", Jo, At, m), Bt(n, "mailto", Jo, At, m), Bt(n, "http", _n, At, m), Bt(n, "https", _n, At, m), Bt(n, "ftp", _n, At, m), Bt(n, "ftps", _n, At, m), an(Jo, {
    scheme: !0,
    ascii: !0
  }, t), an(_n, {
    slashscheme: !0,
    ascii: !0
  }, t), e = e.sort((g, y) => g[0] > y[0] ? 1 : -1);
  for (let g = 0; g < e.length; g++) {
    const y = e[g][0], D = e[g][1] ? {
      [Nh]: !0
    } : {
      [Th]: !0
    };
    y.indexOf("-") >= 0 ? D[Gr] = !0 : Tt.test(y) ? Ct.test(y) ? D[Zn] = !0 : D[zr] = !0 : D[Wr] = !0, Ml(n, y, y, D);
  }
  return Ml(n, "localhost", yo, {
    ascii: !0
  }), n.jd = new Ve($s), {
    start: n,
    tokens: Object.assign({
      groups: t
    }, Mc)
  };
}
function Ic(e, t) {
  const n = Dh(t.replace(/[A-Z]/g, (l) => l.toLowerCase())), o = n.length, s = [];
  let r = 0, i = 0;
  for (; i < o; ) {
    let l = e, a = null, u = 0, d = null, c = -1, p = -1;
    for (; i < o && (a = l.go(n[i])); )
      l = a, l.accepts() ? (c = 0, p = 0, d = l) : c >= 0 && (c += n[i].length, p++), u += n[i].length, r += n[i].length, i++;
    r -= c, i -= p, u -= c, s.push({
      t: d.t,
      // token type/name
      v: t.slice(r - u, r),
      // string value
      s: r - u,
      // start index
      e: r
      // end index (excluding)
    });
  }
  return s;
}
function Dh(e) {
  const t = [], n = e.length;
  let o = 0;
  for (; o < n; ) {
    let s = e.charCodeAt(o), r, i = s < 55296 || s > 56319 || o + 1 === n || (r = e.charCodeAt(o + 1)) < 56320 || r > 57343 ? e[o] : e.slice(o, o + 2);
    t.push(i), o += i.length;
  }
  return t;
}
function Bt(e, t, n, o, s) {
  let r;
  const i = t.length;
  for (let l = 0; l < i - 1; l++) {
    const a = t[l];
    e.j[a] ? r = e.j[a] : (r = new Ve(o), r.jr = s.slice(), e.j[a] = r), e = r;
  }
  return r = new Ve(n), r.jr = s.slice(), e.j[t[i - 1]] = r, r;
}
function Rl(e) {
  const t = [], n = [];
  let o = 0, s = "0123456789";
  for (; o < e.length; ) {
    let r = 0;
    for (; s.indexOf(e[o + r]) >= 0; )
      r++;
    if (r > 0) {
      t.push(n.join(""));
      for (let i = parseInt(e.substring(o, o + r), 10); i > 0; i--)
        n.pop();
      o += r;
    } else
      n.push(e[o]), o++;
  }
  return t;
}
const Eo = {
  defaultProtocol: "http",
  events: null,
  format: Pl,
  formatHref: Pl,
  nl2br: !1,
  tagName: "a",
  target: null,
  rel: null,
  validate: !0,
  truncate: 1 / 0,
  className: null,
  attributes: null,
  ignoreTags: [],
  ignoreClasses: [],
  render: null
};
function Ai(e, t = null) {
  let n = Object.assign({}, Eo);
  e && (n = Object.assign(n, e instanceof Ai ? e.o : e));
  const o = n.ignoreTags, s = [];
  for (let r = 0; r < o.length; r++)
    s.push(o[r].toUpperCase());
  this.o = n, t && (this.defaultRender = t), this.ignoreTags = s, this.ignoreClasses = n.ignoreClasses.slice();
}
Ai.prototype = {
  o: Eo,
  /**
   * @type string[]
   */
  ignoreTags: [],
  /**
   * @type string[]
   */
  ignoreClasses: [],
  /**
   * Returns whether a whitespace-separated class attribute contains an
   * ignored class name.
   * @param {unknown} classNames
   * @returns {boolean}
   */
  isIgnoredClass(e) {
    if (typeof e != "string" || this.ignoreClasses.length === 0)
      return !1;
    const t = e.split(/\s+/);
    for (let n = 0; n < t.length; n++)
      if (this.ignoreClasses.indexOf(t[n]) >= 0)
        return !0;
    return !1;
  },
  /**
   * @param {IntermediateRepresentation} ir
   * @returns {any}
   */
  defaultRender(e) {
    return e;
  },
  /**
   * Returns true or false based on whether a token should be displayed as a
   * link based on the user options.
   * @param {MultiToken} token
   * @returns {boolean}
   */
  check(e) {
    return this.get("validate", e.toString(), e);
  },
  // Private methods
  /**
   * Resolve an option's value based on the value of the option and the given
   * params. If operator and token are specified and the target option is
   * callable, automatically calls the function with the given argument.
   * @template {keyof Opts} K
   * @param {K} key Name of option to use
   * @param {string} [operator] will be passed to the target option if it's a
   * function. If not specified, RAW function value gets returned
   * @param {MultiToken} [token] The token from linkify.tokenize
   * @returns {Opts[K] | any}
   */
  get(e, t, n) {
    const o = t != null;
    let s = this.o[e];
    return s && (typeof s == "object" ? (s = n.t in s ? s[n.t] : Eo[e], typeof s == "function" && o && (s = s(t, n))) : typeof s == "function" && o && (s = s(t, n.t, n)), s);
  },
  /**
   * @template {keyof Opts} L
   * @param {L} key Name of options object to use
   * @param {string} [operator]
   * @param {MultiToken} [token]
   * @returns {Opts[L] | any}
   */
  getObj(e, t, n) {
    let o = this.o[e];
    return typeof o == "function" && t != null && (o = o(t, n.t, n)), o;
  },
  /**
   * Convert the given token to a rendered element that may be added to the
   * calling-interface's DOM
   * @param {MultiToken} token Token to render to an HTML element
   * @returns {any} Render result; e.g., HTML string, DOM element, React
   *   Component, etc.
   */
  render(e) {
    const t = e.render(this);
    return (this.get("render", null, e) || this.defaultRender)(t, e.t, e);
  }
};
function Pl(e) {
  return e;
}
function Rc(e, t) {
  this.t = "token", this.v = e, this.tk = t;
}
Rc.prototype = {
  isLink: !1,
  /**
   * Return the string this token represents.
   * @return {string}
   */
  toString() {
    return this.v;
  },
  /**
   * What should the value for this token be in the `href` HTML attribute?
   * Returns the `.toString` value by default.
   * @param {string} [scheme]
   * @return {string}
   */
  toHref(e) {
    return this.toString();
  },
  /**
   * @param {Options} options Formatting options
   * @returns {string}
   */
  toFormattedString(e) {
    const t = this.toString(), n = e.get("truncate", t, this), o = e.get("format", t, this);
    return n && o.length > n ? o.substring(0, n) + "…" : o;
  },
  /**
   *
   * @param {Options} options
   * @returns {string}
   */
  toFormattedHref(e) {
    return e.get("formatHref", this.toHref(e.get("defaultProtocol")), this);
  },
  /**
   * The start index of this token in the original input string
   * @returns {number}
   */
  startIndex() {
    return this.tk[0].s;
  },
  /**
   * The end index of this token in the original input string (up to this
   * index but not including it)
   * @returns {number}
   */
  endIndex() {
    return this.tk[this.tk.length - 1].e;
  },
  /**
  	Returns an object  of relevant values for this token, which includes keys
  	* type - Kind of token ('url', 'email', etc.)
  	* value - Original text
  	* href - The value that should be added to the anchor tag's href
  		attribute
  		@method toObject
  	@param {string} [protocol] `'http'` by default
  */
  toObject(e = Eo.defaultProtocol) {
    return {
      type: this.t,
      value: this.toString(),
      isLink: this.isLink,
      href: this.toHref(e),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   *
   * @param {Options} options Formatting option
   */
  toFormattedObject(e) {
    return {
      type: this.t,
      value: this.toFormattedString(e),
      isLink: this.isLink,
      href: this.toFormattedHref(e),
      start: this.startIndex(),
      end: this.endIndex()
    };
  },
  /**
   * Whether this token should be rendered as a link according to the given options
   * @param {Options} options
   * @returns {boolean}
   */
  validate(e) {
    return e.get("validate", this.toString(), this);
  },
  /**
   * Return an object that represents how this link should be rendered.
   * @param {Options} options Formattinng options
   */
  render(e) {
    const t = this, n = this.toHref(e.get("defaultProtocol")), o = e.get("formatHref", n, this), s = e.get("tagName", n, t), r = this.toFormattedString(e), i = {}, l = e.get("className", n, t), a = e.get("target", n, t), u = e.get("rel", n, t), d = e.getObj("attributes", n, t), c = e.getObj("events", n, t);
    return i.href = o, l && (i.class = l), a && (i.target = a), u && (i.rel = u), d && Object.assign(i, d), {
      tagName: s,
      attributes: i,
      content: r,
      eventListeners: c
    };
  }
};
function Zs(e, t) {
  class n extends Rc {
    constructor(s, r) {
      super(s, r), this.t = e;
    }
  }
  for (const o in t)
    n.prototype[o] = t[o];
  return n.t = e, n;
}
const Mh = Zs("email", {
  isLink: !0,
  toHref() {
    return "mailto:" + this.toString();
  }
}), Vl = Zs("text"), Ih = Zs("nl"), $o = Zs("url", {
  isLink: !0,
  /**
  	Lowercases relevant parts of the domain and adds the protocol if
  	required. Note that this will not escape unsafe HTML characters in the
  	URL.
  		@param {string} [scheme] default scheme (e.g., 'https')
  	@return {string} the full href
  */
  toHref(e = Eo.defaultProtocol) {
    return this.hasProtocol() ? this.v : `${e}://${this.v}`;
  },
  /**
   * Check whether this URL token has a protocol
   * @return {boolean}
   */
  hasProtocol() {
    const e = this.tk;
    return e.length >= 2 && e[0].t !== yo && e[1].t === cn;
  }
}), Ge = (e) => new Ve(e);
function Rh({
  groups: e
}) {
  const t = e.domain.concat([Os, Ss, Ut, Ls, Ds, Ms, Is, Rs, Je, wi, no, Ps, Vs, Nn, ht, $s, oo, Hs]), n = [As, cn, Ni, pt, Ti, no, rn, Ci, Oi, bs, ys, eo, to, ms, hs, gs, vs, Es, xs, _s, ws, ks, Ns, Ts, Cs], o = [Os, As, Ss, Ls, Ds, Ms, Is, Rs, Je, eo, to, no, Ps, Vs, Nn, rn, ht, $s, oo, Hs], s = Ge(), r = N(s, oo);
  z(r, o, r), z(r, e.domain, r);
  const i = Ge(), l = Ge(), a = Ge();
  z(s, e.domain, i), z(s, e.scheme, l), z(s, e.slashscheme, a), z(i, o, r), z(i, e.domain, i);
  const u = N(i, Ut);
  N(r, Ut, u), N(l, Ut, u), N(a, Ut, u);
  const d = N(r, pt);
  z(d, o, r), z(d, e.domain, r);
  const c = Ge();
  z(u, e.domain, c), z(c, e.domain, c);
  const p = N(c, pt);
  z(p, e.domain, c);
  const m = Ge(Mh);
  z(p, e.tld, m), z(p, e.utld, m), N(u, yo, m);
  const w = N(c, Je);
  N(w, Je, w), z(w, e.domain, c), z(m, e.domain, c), N(m, pt, p), N(m, Je, w);
  const g = N(i, Je), y = N(i, pt);
  N(g, Je, g), z(g, e.domain, i), z(y, o, r), z(y, e.domain, i);
  const A = Ge($o);
  z(y, e.tld, A), z(y, e.utld, A), z(A, e.domain, i), z(A, o, r), N(A, pt, y), N(A, Je, g), N(A, Ut, u);
  const D = N(A, cn), I = Ge($o);
  z(D, e.numeric, I);
  const j = Ge($o), M = Ge();
  z(j, t, j), z(j, n, M), z(M, t, j), z(M, n, M), N(A, ht, j), N(I, ht, j), N(A, rn, M), N(A, Nn, j), N(I, rn, M), N(I, Nn, j);
  const ee = N(l, cn), Ee = N(a, cn), de = N(Ee, ht), le = N(de, ht);
  z(l, e.domain, i), N(l, pt, y), N(l, Je, g), z(a, e.domain, i), N(a, pt, y), N(a, Je, g), z(ee, e.domain, j), N(ee, ht, j), N(ee, rn, j), z(le, e.domain, j), z(le, t, j), N(le, ht, j);
  const Ie = [
    [eo, to],
    // {}
    [hs, ms],
    // []
    [gs, vs],
    // ()
    [bs, ys],
    // <>
    [Es, xs],
    // （）
    [_s, ws],
    // 「」
    [ks, Ns],
    // 『』
    [Ts, Cs]
    // ＜＞
  ];
  for (let Re = 0; Re < Ie.length; Re++) {
    const [ke, ct] = Ie[Re], wt = N(j, ke);
    N(M, ke, wt);
    const xe = Ge($o);
    z(wt, t, xe);
    const re = Ge();
    z(wt, n, re), N(wt, ct, j), z(xe, t, xe), z(xe, n, re), z(re, t, xe), z(re, n, re), N(xe, ct, j), N(re, ct, j);
  }
  return N(s, yo, A), N(s, ki, Ih), {
    start: s,
    tokens: Mc
  };
}
function Ph(e, t, n) {
  let o = n.length, s = 0, r = [], i = [];
  const l = [];
  for (; s < o; ) {
    let a = e, u = null, d = null, c = 0, p = null, m = -1, w = [];
    for (; s < o && !(u = a.go(n[s].t)); )
      i.push(n[s++]);
    for (; s < o && (d = u || a.go(n[s].t)); )
      if (u = null, a = d, s++, c++, a.accepts())
        m = 0, p = a, w = [];
      else if (m >= 0 && m++, w.push(a), l[s] && l[s].has(a))
        break;
    for (let g = 0, y = s - w.length + 1; g < w.length; g++, y++)
      (l[y] || (l[y] = /* @__PURE__ */ new Set())).add(w[g]);
    if (m < 0)
      s -= c, s < o && (i.push(n[s]), s++);
    else {
      i.length > 0 && (r.push(wr(Vl, t, i)), i = []), s -= m, c -= m;
      const g = p.t, y = n.slice(s - c, s);
      r.push(wr(g, t, y));
    }
  }
  return i.length > 0 && r.push(wr(Vl, t, i)), r;
}
function wr(e, t, n) {
  const o = n[0].s, s = n[n.length - 1].e, r = t.slice(o, s);
  return new e(r, n);
}
const Vh = typeof console < "u" && console && console.warn || (() => {
}), Hh = "until manual call of linkify.init(). Register all schemes and plugins before invoking linkify the first time.", oe = {
  scanner: null,
  parser: null,
  tokenQueue: [],
  pluginQueue: [],
  customSchemes: [],
  initialized: !1
};
function $h() {
  return Ve.groups = {}, oe.scanner = null, oe.parser = null, oe.tokenQueue = [], oe.pluginQueue = [], oe.customSchemes = [], oe.initialized = !1, oe;
}
function Hl(e, t = !1) {
  if (oe.initialized && Vh(`linkifyjs: already initialized - will not register custom scheme "${e}" ${Hh}`), !/^[0-9a-z]+(-[0-9a-z]+)*$/.test(e))
    throw new Error(`linkifyjs: incorrect scheme format.
1. Must only contain digits, lowercase ASCII letters or "-"
2. Cannot start or end with "-"
3. "-" cannot repeat`);
  oe.customSchemes.push([e, t]);
}
function jh() {
  oe.scanner = Lh(oe.customSchemes);
  for (let e = 0; e < oe.tokenQueue.length; e++)
    oe.tokenQueue[e][1]({
      scanner: oe.scanner
    });
  oe.parser = Rh(oe.scanner.tokens);
  for (let e = 0; e < oe.pluginQueue.length; e++)
    oe.pluginQueue[e][1]({
      scanner: oe.scanner,
      parser: oe.parser
    });
  return oe.initialized = !0, oe;
}
function Si(e) {
  return oe.initialized || jh(), Ph(oe.parser.start, e, Ic(oe.scanner.start, e));
}
Si.scan = Ic;
function Pc(e, t = null, n = null) {
  if (t && typeof t == "object") {
    if (n)
      throw Error(`linkifyjs: Invalid link type ${t}; must be a string`);
    n = t, t = null;
  }
  const o = new Ai(n), s = Si(e), r = [];
  for (let i = 0; i < s.length; i++) {
    const l = s[i];
    l.isLink && (!t || l.t === t) && o.check(l) && r.push(l.toFormattedObject(o));
  }
  return r;
}
const er = "[\0-   ᠎ -\u2029 　]", Bh = new RegExp(er), Fh = new RegExp(`${er}$`), Uh = new RegExp(`${er}+$`), Kh = new RegExp(er, "g");
function Wh(e, t, n) {
  var o, s;
  const r = e.doc.resolve(t.to);
  if (!(!((o = r.nodeBefore) === null || o === void 0) && o.isText)) return;
  const i = (s = e.doc.textBetween(t.from, t.to, "￼", "￼").match(Uh)) === null || s === void 0 ? void 0 : s[0];
  if (!i) return;
  const l = t.to - i.length, a = ra(l, t.to, e.doc).filter((c) => c.mark.type === n);
  if (!a.length) return;
  const { nodeAfter: u } = r;
  if (u && a.some((c) => c.mark.isInSet(u.marks))) return;
  const d = e.storedMarks;
  e.removeMark(l, t.to, n), e.setStoredMarks(d), e.selection.empty && e.selection.from === t.to && e.removeStoredMark(n);
}
function zh(e) {
  return e.length === 1 ? e[0].isLink : e.length === 3 && e[1].isLink ? ["()", "[]"].includes(e[0].value + e[2].value) : !1;
}
function qh(e) {
  return new $e({
    key: new rt("autolink"),
    appendTransaction: (t, n, o) => {
      const s = t.some((a) => a.docChanged) && !n.doc.eq(o.doc), r = t.some((a) => a.getMeta("preventAutolink"));
      if (!s || r) return;
      const { tr: i } = o, l = lu(n.doc, [...t]);
      if (!t.some(au)) {
        const a = [];
        l.steps.forEach((u, d) => {
          if (!(u instanceof cu) || !u.slice.size) return;
          const c = l.mapping.slice(d + 1), p = c.map(u.from, 1), m = c.map(u.from + u.slice.size, -1);
          p < m && a.push({
            from: p,
            to: m
          });
        }), a.sort((u, d) => d.to - u.to), a.forEach((u) => Wh(i, u, e.type));
      }
      if (sa(l).forEach(({ newRange: a }) => {
        const u = uu(o.doc, a, (p) => p.isTextblock);
        let d, c;
        if (u.length > 1)
          d = u[0], c = o.doc.textBetween(d.pos, d.pos + d.node.nodeSize, void 0, " ");
        else if (u.length) {
          const p = o.doc.textBetween(a.from, a.to, " ", " ");
          if (!Fh.test(p)) return;
          d = u[0], c = o.doc.textBetween(d.pos, a.to, void 0, " ");
        }
        if (d && c) {
          const p = c.split(Bh).filter(Boolean);
          if (p.length <= 0) return !1;
          const m = p[p.length - 1], w = d.pos + c.lastIndexOf(m);
          if (!m) return !1;
          const g = Si(m).map((y) => y.toObject(e.defaultProtocol));
          if (!zh(g)) return !1;
          g.filter((y) => y.isLink).map((y) => ({
            ...y,
            from: w + y.start + 1,
            to: w + y.end + 1
          })).filter((y) => o.schema.marks.code ? !o.doc.rangeHasMark(y.from, y.to, o.schema.marks.code) : !0).filter((y) => e.validate(y.value)).filter((y) => e.shouldAutoLink(y.value)).forEach((y) => {
            ra(y.from, y.to, o.doc).some((A) => A.mark.type === e.type) || i.addMark(y.from, y.to, e.type.create({ href: y.href }));
          });
        }
      }), !!i.steps.length)
        return i;
    }
  });
}
function Gh(e) {
  return new $e({
    key: new rt("handleClickLink"),
    props: { handleClick: (t, n, o) => {
      if (o.button !== 0 || !t.editable) return !1;
      let s = null;
      if (o.target instanceof HTMLAnchorElement) s = o.target;
      else {
        const a = o.target;
        if (!a) return !1;
        const u = e.editor.view.dom;
        s = a.closest("a"), s && !u.contains(s) && (s = null);
      }
      if (!s) return !1;
      let r = !1;
      if (e.enableClickSelection && (r = e.editor.commands.extendMarkRange(e.type.name)), e.openOnClick) {
        var i, l;
        const a = du(t.state, e.type.name), u = (i = s.href) !== null && i !== void 0 ? i : a.href, d = (l = s.target) !== null && l !== void 0 ? l : a.target;
        u && (window.open(u, d), r = !0);
      }
      return r;
    } }
  });
}
const Jh = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)$/, Xh = /\[([^[\]]+)\]\(((?:[^\s()]|\([^\s()]*\))+)(?:\s+(?:(["'])(.*?)\3|“(.*?)”|‘(.*?)’))?\)/g;
function Vc(e, t) {
  let n = 0;
  for (let o = t - 1; o >= 0 && e[o] === "\\"; o -= 1) n += 1;
  return n % 2 === 1;
}
function Yh(e, t) {
  let n = 0, o = 0;
  for (; o < t; ) {
    if (e[o] !== "`") {
      o += 1;
      continue;
    }
    if (n === 0 && Vc(e, o)) {
      o += 1;
      continue;
    }
    let s = 0;
    for (; o < t && e[o] === "`"; )
      s += 1, o += 1;
    n === 0 ? n = s : s === n && (n = 0);
  }
  return n > 0;
}
function Hc(e, t, n) {
  var o, s;
  const [, r, i] = t;
  return (t.index ? e[t.index - 1] : void 0) === "!" || Vc(e, (o = t.index) !== null && o !== void 0 ? o : 0) || Yh(e, (s = t.index) !== null && s !== void 0 ? s : 0) ? !1 : !!r.trim() && n(i);
}
function $c(e) {
  var t, n;
  const [o, s, r, , i, l, a] = e, u = (t = i ?? l) !== null && t !== void 0 ? t : a;
  return {
    index: (n = e.index) !== null && n !== void 0 ? n : 0,
    text: o,
    replaceWith: s,
    data: {
      href: r,
      title: u || null,
      markdown: !0
    }
  };
}
function Qh(e, t) {
  return e.index < t.index + t.text.length && t.index < e.index + e.text.length;
}
function jc(e) {
  var t, n, o;
  return {
    href: (t = e.data) === null || t === void 0 ? void 0 : t.href,
    title: (n = (o = e.data) === null || o === void 0 ? void 0 : o.title) !== null && n !== void 0 ? n : null
  };
}
function Zh(e) {
  const t = hn({
    find: (n) => {
      const o = Jh.exec(n);
      return !o || !Hc(n, o, e.isAllowedHref) ? null : $c(o);
    },
    type: e.type,
    getAttributes: jc
  });
  return new pu({
    find: t.find,
    handler: (n) => {
      const o = t.handler(n);
      return o !== null && n.state.tr.steps.length && n.state.tr.setMeta("preventAutolink", !0), o;
    }
  });
}
function em(e) {
  const t = Wt({
    find: (n) => {
      var o, s;
      const r = [];
      for (const l of n.matchAll(Xh)) Hc(n, l, e.isAllowedHref) && r.push($c(l));
      const i = ((o = (s = e.findPlainUrls) === null || s === void 0 ? void 0 : s.call(e, n)) !== null && o !== void 0 ? o : []).filter((l) => !r.some((a) => Qh(a, l)));
      return [...r, ...i];
    },
    type: e.type,
    getAttributes: jc
  });
  return new fu({
    find: t.find,
    handler: (n) => {
      var o;
      const s = t.handler(n);
      return s !== null && n.state.tr.steps.length && (!((o = n.match.data) === null || o === void 0) && o.markdown) && n.state.tr.setMeta("preventAutolink", !0), s;
    }
  });
}
function tm(e) {
  return new $e({
    key: new rt("handlePasteLink"),
    props: { handlePaste: (t, n, o) => {
      const { shouldAutoLink: s } = e, { state: r } = t, { selection: i } = r, { empty: l } = i;
      if (l) return !1;
      let a = "";
      o.content.forEach((d) => {
        a += d.textContent;
      });
      const u = Pc(a, { defaultProtocol: e.defaultProtocol }).find((d) => d.isLink && d.value === a);
      return !a || !u || s !== void 0 && !s(u.value) ? !1 : e.editor.commands.setMark(e.type, { href: u.href });
    } }
  });
}
function Ot(e, t) {
  const n = [
    "http",
    "https",
    "ftp",
    "ftps",
    "mailto",
    "tel",
    "callto",
    "sms",
    "cid",
    "xmpp"
  ];
  return t && t.forEach((o) => {
    const s = typeof o == "string" ? o : o.scheme;
    s && n.push(s);
  }), !e || e.replace(Kh, "").match(new RegExp(`^(?:(?:${n.map((o) => o.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")).join("|")}):|[^a-z]|[a-z0-9+.\\-]+(?:[^a-z+.\\-:]|$))`, "i"));
}
const Bc = Dn.create({
  name: "link",
  priority: 1e3,
  keepOnSplit: !1,
  exitable: !0,
  onCreate() {
    this.options.validate && !this.options.shouldAutoLink && (this.options.shouldAutoLink = this.options.validate, console.warn("The `validate` option is deprecated. Rename to the `shouldAutoLink` option instead.")), this.options.protocols.forEach((e) => {
      if (typeof e == "string") {
        Hl(e);
        return;
      }
      Hl(e.scheme, e.optionalSlashes);
    });
  },
  onDestroy() {
    $h();
  },
  inclusive() {
    return this.options.autolink;
  },
  addOptions() {
    return {
      openOnClick: !0,
      enableClickSelection: !1,
      linkOnPaste: !0,
      markdownLinks: !1,
      autolink: !0,
      protocols: [],
      defaultProtocol: "http",
      HTMLAttributes: {
        target: "_blank",
        rel: "noopener noreferrer nofollow",
        class: null
      },
      isAllowedUri: (e, t) => !!Ot(e, t.protocols),
      validate: (e) => !!e,
      shouldAutoLink: (e) => {
        const t = /^[a-z][a-z0-9+.-]*:\/\//i.test(e), n = /^[a-z][a-z0-9+.-]*:/i.test(e);
        if (t || n && !e.includes("@")) return !0;
        const o = (e.includes("@") ? e.split("@").pop() : e).split(/[/?#:]/)[0];
        return !(/^\d{1,3}(\.\d{1,3}){3}$/.test(o) || !/\./.test(o));
      }
    };
  },
  addAttributes() {
    var e, t, n;
    return {
      href: {
        default: null,
        parseHTML(o) {
          return o.getAttribute("href");
        }
      },
      target: { default: (e = this.options.HTMLAttributes.target) !== null && e !== void 0 ? e : null },
      rel: { default: (t = this.options.HTMLAttributes.rel) !== null && t !== void 0 ? t : null },
      class: { default: (n = this.options.HTMLAttributes.class) !== null && n !== void 0 ? n : null },
      title: { default: null }
    };
  },
  parseHTML() {
    return [{
      tag: "a[href]",
      getAttrs: (e) => {
        const t = e.getAttribute("href");
        return !t || !this.options.isAllowedUri(t, {
          defaultValidate: (n) => !!Ot(n, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : null;
      }
    }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return this.options.isAllowedUri(e.href, {
      defaultValidate: (t) => !!Ot(t, this.options.protocols),
      protocols: this.options.protocols,
      defaultProtocol: this.options.defaultProtocol
    }) ? [
      "a",
      ve(this.options.HTMLAttributes, e),
      0
    ] : [
      "a",
      ve(this.options.HTMLAttributes, {
        ...e,
        href: ""
      }),
      0
    ];
  },
  markdownTokenName: "link",
  parseMarkdown: (e, t) => t.applyMark("link", t.parseInline(e.tokens || []), {
    href: e.href,
    title: e.title || null
  }),
  renderMarkdown: (e, t) => {
    var n, o, s, r;
    const i = (n = (o = e.attrs) === null || o === void 0 ? void 0 : o.href) !== null && n !== void 0 ? n : "", l = (s = (r = e.attrs) === null || r === void 0 ? void 0 : r.title) !== null && s !== void 0 ? s : "", a = t.renderChildren(e);
    return l ? `[${a}](${i} "${l}")` : `[${a}](${i})`;
  },
  addCommands() {
    return {
      setLink: (e) => ({ chain: t }) => {
        const { href: n } = e;
        return this.options.isAllowedUri(n, {
          defaultValidate: (o) => !!Ot(o, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? t().setMark(this.name, e).setMeta("preventAutolink", !0).run() : !1;
      },
      toggleLink: (e) => ({ chain: t }) => {
        const { href: n } = e || {};
        return n && !this.options.isAllowedUri(n, {
          defaultValidate: (o) => !!Ot(o, this.options.protocols),
          protocols: this.options.protocols,
          defaultProtocol: this.options.defaultProtocol
        }) ? !1 : t().toggleMark(this.name, e, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run();
      },
      unsetLink: () => ({ chain: e }) => e().unsetMark(this.name, { extendEmptyMarkRange: !0 }).setMeta("preventAutolink", !0).run()
    };
  },
  addInputRules() {
    return this.options.markdownLinks ? [Zh({
      type: this.type,
      isAllowedHref: (e) => this.options.isAllowedUri(e, {
        defaultValidate: (t) => !!Ot(t, this.options.protocols),
        protocols: this.options.protocols,
        defaultProtocol: this.options.defaultProtocol
      })
    })] : [];
  },
  addPasteRules() {
    const e = (t) => {
      const n = [];
      if (t) {
        const { protocols: o, defaultProtocol: s } = this.options;
        Pc(t, { defaultProtocol: s }).filter((r) => r.isLink && this.options.isAllowedUri(r.value, {
          defaultValidate: (i) => !!Ot(i, o),
          protocols: o,
          defaultProtocol: s
        })).forEach((r) => {
          this.options.shouldAutoLink(r.value) && n.push({
            text: r.value,
            data: { href: r.href },
            index: r.start
          });
        });
      }
      return n;
    };
    return this.options.markdownLinks ? [em({
      type: this.type,
      isAllowedHref: (t) => this.options.isAllowedUri(t, {
        defaultValidate: (n) => !!Ot(n, this.options.protocols),
        protocols: this.options.protocols,
        defaultProtocol: this.options.defaultProtocol
      }),
      findPlainUrls: e
    })] : [Wt({
      find: e,
      type: this.type,
      getAttributes: (t) => {
        var n;
        return { href: (n = t.data) === null || n === void 0 ? void 0 : n.href };
      }
    })];
  },
  addProseMirrorPlugins() {
    const e = [], { protocols: t, defaultProtocol: n } = this.options;
    return this.options.autolink && e.push(qh({
      type: this.type,
      defaultProtocol: this.options.defaultProtocol,
      validate: (o) => this.options.isAllowedUri(o, {
        defaultValidate: (s) => !!Ot(s, t),
        protocols: t,
        defaultProtocol: n
      }),
      shouldAutoLink: this.options.shouldAutoLink
    })), e.push(Gh({
      type: this.type,
      editor: this.editor,
      openOnClick: this.options.openOnClick === "whenNotEditable" ? !0 : this.options.openOnClick,
      enableClickSelection: this.options.enableClickSelection
    })), this.options.linkOnPaste && e.push(tm({
      editor: this.editor,
      defaultProtocol: this.options.defaultProtocol,
      type: this.type,
      shouldAutoLink: this.options.shouldAutoLink
    })), e;
  }
});
var $l = Bc;
const nm = "listItem", jl = "textStyle", Bl = /^\s*([-+*])\s$/, Fc = Fe.create({
  name: "bulletList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{ tag: "ul" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "ul",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  markdownTokenName: "list",
  parseMarkdown: (e, t) => e.type !== "list" || e.ordered ? [] : {
    type: "bulletList",
    content: e.items ? t.parseChildren(e.items) : []
  },
  renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `
`) : "",
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleBulletList: () => ({ commands: e, chain: t }) => this.options.keepAttributes ? t().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(nm, this.editor.getAttributes(jl)).run() : e.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-8": () => this.editor.commands.toggleBulletList() };
  },
  addInputRules() {
    let e = An({
      find: Bl,
      type: this.type
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (e = An({
      find: Bl,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: () => this.editor.getAttributes(jl),
      editor: this.editor
    })), [e];
  }
}), om = (e, t, n) => {
  const { selection: o } = e;
  if (!o.empty) return null;
  const { $from: s } = o;
  if (!s.parent.isTextblock || s.parentOffset !== s.parent.content.size) return null;
  let r = -1;
  for (let m = s.depth; m > 0; m -= 1) if (s.node(m).type.name === t) {
    r = m;
    break;
  }
  if (r < 0) return null;
  const i = s.node(r), l = s.index(r);
  if (l + 1 >= i.childCount) return null;
  const a = i.child(l + 1);
  if (!n.includes(a.type.name)) return null;
  const u = e.schema.nodes[t];
  let d = !1;
  if (a.forEach((m) => {
    m.type === u && m.childCount > 1 && (d = !0);
  }), !d) return null;
  const c = e.doc.resolve(s.after()).nodeAfter;
  if (!c || !n.includes(c.type.name)) return null;
  const p = [];
  return c.forEach((m) => {
    p.push(m);
  }), p.length === 0 ? null : {
    listItemDepth: r,
    nestedList: c,
    nestedListPos: s.after(),
    insertPos: s.after(r),
    items: p
  };
}, sm = (e, t, n, o) => {
  const s = om(e, n, o);
  if (!s) return !1;
  const { selection: r } = e, { nestedList: i, nestedListPos: l, insertPos: a, items: u } = s, d = e.tr;
  d.delete(l, l + i.nodeSize);
  const c = d.mapping.map(a);
  return d.insert(c, lo.from(u)), d.setSelection(r.map(d.doc, d.mapping)), t && t(d), !0;
}, rm = (e, t, n) => sm(e.state, e.view.dispatch, t, n), Uc = (e, t) => je.create({
  name: `${e}BranchingDeleteKeymap`,
  priority: 101,
  addKeyboardShortcuts() {
    const n = () => rm(this.editor, e, t);
    return {
      Delete: n,
      "Mod-Delete": n
    };
  }
}), Kc = [
  [1e3, "m"],
  [900, "cm"],
  [500, "d"],
  [400, "cd"],
  [100, "c"],
  [90, "xc"],
  [50, "l"],
  [40, "xl"],
  [10, "x"],
  [9, "ix"],
  [5, "v"],
  [4, "iv"],
  [1, "i"]
], jo = "abcdefghijklmnopqrstuvwxyz", Wc = String.raw`\d+|[ivxlcdmIVXLCDM]+|${"[a-zA-Z]{1,2}"}`;
function tr(e) {
  let t = e, n = "";
  for (const [o, s] of Kc) for (; t >= o; )
    n += s, t -= o;
  return n;
}
function Li(e) {
  return tr(e).toUpperCase();
}
function zc(e) {
  const t = e.toLowerCase();
  let n = 0, o = 0;
  for (; n < t.length; ) {
    let s = !1;
    for (const [r, i] of Kc) if (t.startsWith(i, n)) {
      o += r, n += i.length, s = !0;
      break;
    }
    if (!s) return 0;
  }
  return o;
}
function im(e) {
  if (!/^[ivxlcdmIVXLCDM]+$/.test(e)) return !1;
  const t = zc(e);
  return t <= 0 ? !1 : (e === e.toLowerCase() ? tr(t) : Li(t)) === e;
}
function lm(e) {
  const t = e.toLowerCase();
  if (t.length === 1) return t.charCodeAt(0) - 97 + 1;
  if (t.length === 2) {
    const n = t.charCodeAt(0) - 97, o = t.charCodeAt(1) - 97;
    return (n + 1) * 26 + o + 1;
  }
  return 0;
}
function js(e) {
  if (e <= 26) return jo[e - 1];
  const t = Math.floor((e - 1) / 26) - 1, n = (e - 1) % 26;
  return t < 0 ? jo[n] : jo[t] + jo[n];
}
function Ao(e) {
  if (!(!e || /^\d+$/.test(e))) {
    if (im(e)) return e === e.toLowerCase() ? "i" : "I";
    if (/^[a-z]{1,2}$/.test(e)) return "a";
    if (/^[A-Z]{1,2}$/.test(e)) return "A";
  }
}
function Di(e) {
  if (/^\d+$/.test(e)) return parseInt(e, 10);
  const t = Ao(e);
  if (t === "i" || t === "I") return zc(e);
  if (t === "a" || t === "A") {
    const o = lm(e);
    return o > 0 ? o : 1;
  }
  const n = parseInt(e, 10);
  return Number.isNaN(n) ? 1 : n;
}
function am(e, t) {
  if (e === "numeric") return String(t);
  switch (e) {
    case "a":
      return js(t);
    case "A":
      return js(t).toUpperCase();
    case "i":
      return tr(t);
    case "I":
      return Li(t);
    default:
      return String(t);
  }
}
function cm(e) {
  var t;
  if (e.length === 0) return !1;
  const n = (t = Ao(e[0])) !== null && t !== void 0 ? t : "numeric", o = Di(e[0]);
  if (o < 1) return !1;
  for (let s = 0; s < e.length; s++) {
    const r = am(n, o + s);
    if (e[s] !== r) return !1;
  }
  return !0;
}
function um(e) {
  return {
    type: Ao(e),
    start: Di(e)
  };
}
function dm(e) {
  const { type: t, start: n } = um(e), o = {};
  return t && (o.type = t), n !== 1 && (o.start = n), o;
}
function fm(e, t, n = ". ") {
  const o = t + 1;
  if (!e || e === "1") return `${o}${n}`;
  switch (e) {
    case "a":
      return `${js(o)}${n}`;
    case "A":
      return `${js(o).toUpperCase()}${n}`;
    case "i":
      return `${tr(o)}${n}`;
    case "I":
      return `${Li(o)}${n}`;
    default:
      return `${o}${n}`;
  }
}
function pm(e) {
  return !e[0] || e[0].type === "paragraph" ? e : [{
    type: "paragraph",
    content: []
  }, ...e];
}
function hm(e) {
  var t, n;
  const o = (t = e.content) === null || t === void 0 ? void 0 : t[0];
  return o?.type === "paragraph" && !(!((n = o.content) === null || n === void 0) && n.length);
}
const mm = "&nbsp;", Fl = 1, gm = (e) => {
  var t;
  return ((t = e?.level) !== null && t !== void 0 ? t : Fl) > Fl;
};
function vm(e) {
  var t, n;
  const o = (t = e.tokens) === null || t === void 0 ? void 0 : t[0];
  return !!(e.text && ((n = e.tokens) === null || n === void 0 ? void 0 : n.length) === 1 && o?.type === "list" && o.ordered && o.raw === e.text);
}
function bm(e, t) {
  return t.tokenizeInline ? t.parseInline(t.tokenizeInline(e)) : t.parseInline([{
    type: "text",
    raw: e,
    text: e
  }]);
}
const qc = Fe.create({
  name: "listItem",
  addOptions() {
    return {
      HTMLAttributes: {},
      bulletListTypeName: "bulletList",
      orderedListTypeName: "orderedList"
    };
  },
  content: "paragraph block*",
  defining: !0,
  parseHTML() {
    return [{ tag: "li" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "li",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  markdownTokenName: "list_item",
  parseMarkdown: (e, t) => {
    var n;
    if (e.type !== "list_item") return [];
    const o = (n = t.parseBlockChildren) !== null && n !== void 0 ? n : t.parseChildren;
    let s = [];
    if (e.tokens && e.tokens.length > 0) {
      if (vm(e)) return {
        type: "listItem",
        content: [{
          type: "paragraph",
          content: bm(e.text || "", t)
        }]
      };
      const [i, ...l] = e.tokens;
      if (i.type === "heading") {
        var r;
        return {
          type: "listItem",
          content: [{
            type: "paragraph",
            content: t.parseInline((r = i.tokens) !== null && r !== void 0 ? r : [])
          }, ...l.length > 0 ? o(l) : []]
        };
      }
      if (e.tokens.some((a) => a.type === "paragraph")) s = o(e.tokens);
      else if (i.type === "text" && i.tokens && i.tokens.length > 0) {
        if (s = [{
          type: "paragraph",
          content: t.parseInline(i.tokens)
        }], e.tokens.length > 1) {
          const a = o(e.tokens.slice(1));
          s.push(...a);
        }
      } else s = o(e.tokens);
    }
    return s.length === 0 && (s = [{
      type: "paragraph",
      content: []
    }]), {
      type: "listItem",
      content: pm(s)
    };
  },
  renderMarkdown: (e, t, n) => {
    const o = (i) => {
      if (i.parentType === "bulletList") return "- ";
      if (i.parentType === "orderedList") {
        var l, a;
        const u = ((l = i.meta) === null || l === void 0 || (l = l.parentAttrs) === null || l === void 0 ? void 0 : l.start) || 1;
        return fm((a = i.meta) === null || a === void 0 || (a = a.parentAttrs) === null || a === void 0 ? void 0 : a.type, u - 1 + (i.index || 0), ". ");
      }
      return "- ";
    }, s = ia(e, t, o, n, { alignNestedToPrefix: n?.parentType === "orderedList" });
    if (!hm(e) || !gm(n)) return s;
    const r = o(n);
    return `${r}${mm}${s.slice(r.length)}`;
  },
  addExtensions() {
    return [Uc(this.name, [this.options.bulletListTypeName, this.options.orderedListTypeName])];
  },
  addKeyboardShortcuts() {
    return {
      Enter: () => this.editor.commands.splitListItem(this.name),
      Tab: () => this.editor.commands.sinkListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
  }
}), Mi = (e, t) => {
  const { $from: n } = t.selection, o = Eu(e, t.schema);
  let s = null, r = n.depth, i = n.pos, l = null;
  for (; r > 0 && l === null; )
    s = n.node(r), s.type === o ? l = r : (r -= 1, i -= 1);
  return l === null ? null : {
    $pos: t.doc.resolve(i),
    depth: l
  };
}, Gc = (e, t) => {
  const n = Mi(e, t);
  if (!n) return !1;
  const [, o] = yu(t, e, n.$pos.pos + 4);
  return o;
}, ym = (e, t, n) => {
  const { $anchor: o } = e.selection, s = Math.max(0, o.pos - 2), r = e.doc.resolve(s).node();
  return !(!r || !n.includes(r.type.name));
}, Ul = (e, t, n) => {
  if (e.commands.undoInputRule()) return !0;
  if (e.state.selection.from !== e.state.selection.to) return !1;
  if (!Yo(e.state, t) && ym(e.state, t, n)) {
    const { $anchor: r } = e.state.selection, i = e.state.doc.resolve(r.before() - 1), l = [];
    i.node().descendants((d, c) => {
      d.type.name === t && l.push({
        node: d,
        pos: c
      });
    });
    const a = l.at(-1);
    if (!a) return !1;
    const u = e.state.doc.resolve(i.start() + a.pos + 1);
    return e.chain().command(({ tr: d }) => {
      const c = u.end();
      return d.delete(r.before(), r.after()).insert(c, r.parent), d.setSelection(xt.create(d.doc, c + 1)), !0;
    }).command(({ state: d, dispatch: c }) => (mu(d, c), !0)).run();
  }
  if (!Yo(e.state, t) || !gu(e.state)) return !1;
  const { $from: o } = e.state.selection, s = o.depth - 1;
  return o.node(s).type !== e.schema.nodes[t] || o.index(s) !== 0 ? !1 : e.chain().liftListItem(t).run();
}, Em = (e, t) => {
  const n = Gc(e, t), o = Mi(e, t);
  return !o || !n ? !1 : n > o.depth;
}, xm = (e, t) => {
  const n = Gc(e, t), o = Mi(e, t);
  return !o || !n ? !1 : n < o.depth;
}, Kl = (e, t) => !Yo(e.state, t) || !vu(e.state, t) || !e.state.selection.empty ? !1 : Em(t, e.state) ? e.chain().focus(e.state.selection.from + 4).lift(t).joinBackward().run() : xm(t, e.state) ? e.commands.command(({ state: n, dispatch: o }) => bu(n, o)) : e.commands.joinItemForward(), _m = (e, t, n) => {
  const { state: o } = e, { selection: s } = o;
  if (!s.empty) return !1;
  const { $from: r } = s;
  if (r.parentOffset !== 0 || !r.parent.isTextblock || Yo(o, t)) return !1;
  const i = hu(r);
  if (!i || !n.includes(i.type.name)) return !1;
  const l = i.lastChild;
  if (!l || l.type.name !== t) return !1;
  const a = r.parent;
  if (!l.canReplace(l.childCount, l.childCount, lo.from(a))) return !1;
  const u = r.before(), d = r.after(), c = u - 2;
  return e.commands.command(({ tr: p, dispatch: m }) => (m && (p.delete(u, d).insert(c, lo.from(a)), p.setSelection(xt.create(p.doc, c + 1)), p.scrollIntoView()), !0));
}, Jc = je.create({
  name: "listKeymap",
  addOptions() {
    return { listTypes: [{
      itemName: "listItem",
      wrapperNames: ["bulletList", "orderedList"]
    }, {
      itemName: "taskItem",
      wrapperNames: ["taskList"]
    }] };
  },
  addKeyboardShortcuts() {
    return {
      Delete: ({ editor: e }) => {
        let t = !1;
        return this.options.listTypes.forEach(({ itemName: n }) => {
          e.state.schema.nodes[n] !== void 0 && Kl(e, n) && (t = !0);
        }), t;
      },
      "Mod-Delete": ({ editor: e }) => {
        let t = !1;
        return this.options.listTypes.forEach(({ itemName: n }) => {
          e.state.schema.nodes[n] !== void 0 && Kl(e, n) && (t = !0);
        }), t;
      },
      Backspace: ({ editor: e }) => {
        let t = !1;
        return this.options.listTypes.forEach(({ itemName: n, wrapperNames: o }) => {
          e.state.schema.nodes[n] !== void 0 && Ul(e, n, o) && (t = !0);
        }), t;
      },
      "Mod-Backspace": ({ editor: e }) => {
        let t = !1;
        return this.options.listTypes.forEach(({ itemName: n, wrapperNames: o }) => {
          e.state.schema.nodes[n] !== void 0 && Ul(e, n, o) && (t = !0);
        }), t;
      },
      Tab: ({ editor: e }) => {
        for (const { itemName: t, wrapperNames: n } of this.options.listTypes)
          if (e.state.schema.nodes[t] !== void 0 && _m(e, t, n))
            return !0;
        return !1;
      }
    };
  }
}), wm = new RegExp(`^(\\s*)(${Wc})([.)])\\s+(.*)$`);
function Bs(e) {
  const t = e.match(wm);
  if (!t) return;
  const [, , n] = t;
  if (/^\d+$/.test(n) || Ao(n)) return t;
}
const km = /^\s/, kn = {
  heading: /^#{1,6}(?:\s|$)/,
  bulletItem: /^[-+*]\s+/,
  codeFence: /^(?:```|~~~)/,
  blockMath: /^\$\$/,
  thematicBreak: /^(?:(?:-[ \t]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})$/
};
function Nm(e) {
  return Bs(e.trimStart()) !== void 0;
}
function Tm(e) {
  const t = e.trimStart();
  return kn.bulletItem.test(t) || Nm(t) || kn.heading.test(t) || kn.thematicBreak.test(t) && !t.startsWith("-") || /^>\s?/.test(t) || kn.codeFence.test(t) || kn.blockMath.test(t);
}
function Cm(e) {
  return Object.values(kn).some((t) => t.test(e));
}
function Om(e) {
  const t = [], n = [];
  let o = !1;
  return e.forEach((s) => {
    if (o) {
      n.push(s);
      return;
    }
    if (s.trim() === "") {
      o = !0, n.push(s);
      return;
    }
    if (t.length > 0 && Tm(s)) {
      o = !0, n.push(s);
      return;
    }
    t.push(s);
  }), {
    paragraphLines: t,
    blockLines: n
  };
}
function Wl(e) {
  const t = [];
  let n = 0, o = 0;
  for (; n < e.length; ) {
    const s = e[n], r = Bs(s);
    if (!r) break;
    const [, i, l, a, u] = r, d = i.length, c = parseInt(l, 10), p = isNaN(c) ? Ao(l) : void 0, m = isNaN(c) ? Di(l) : c, w = [u];
    let g = n + 1;
    const y = [s];
    let A = !1;
    for (; g < e.length; ) {
      const D = e[g];
      if (Bs(D)) break;
      if (D.trim() === "")
        y.push(D), w.push(""), A = !0, g += 1;
      else if (D.match(km)) {
        const I = D.length - D.trimStart().length, j = d + l.length + 1;
        y.push(D), w.push(D.slice(Math.min(I, j))), g += 1;
      } else {
        if (A || Cm(D)) break;
        y.push(D), w.push(D), g += 1;
      }
    }
    t.push({
      indent: d,
      number: m,
      type: p,
      content: w.join(`
`).trim(),
      contentLines: w,
      raw: y.join(`
`)
    }), o = g, n = g;
  }
  return [t, o];
}
const Am = new RegExp(`^(${Wc})([.)])\\s+(.+)$`);
function Sm(e) {
  const t = e.split(`
`).filter((o) => o.trim().length > 0);
  if (t.length === 0) return null;
  const n = [];
  for (const o of t) {
    const s = o.trim().match(Am);
    if (!s) return null;
    n.push({
      marker: s[1],
      content: s[3]
    });
  }
  return cm(n.map((o) => o.marker)) ? {
    type: "orderedList",
    attrs: dm(n[0].marker),
    content: n.map((o) => ({
      type: "listItem",
      content: [{
        type: "paragraph",
        content: [{
          type: "text",
          text: o.content
        }]
      }]
    }))
  } : null;
}
function Xc(e, t, n) {
  const o = [];
  let s = 0;
  for (; s < e.length; ) {
    const r = e[s];
    if (r.indent === t) {
      const { paragraphLines: i, blockLines: l } = Om(r.contentLines), a = i.join(`
`).trim(), u = [];
      a && u.push({
        type: "paragraph",
        raw: a,
        tokens: n.inlineTokens(a)
      });
      const d = l.join(`
`).trim();
      if (d) {
        const m = n.blockTokens(d);
        u.push(...m);
      }
      let c = s + 1;
      const p = [];
      for (; c < e.length && e[c].indent > t; )
        p.push(e[c]), c += 1;
      if (p.length > 0) {
        const m = Xc(p, Math.min(...p.map((w) => w.indent)), n);
        u.push({
          type: "list",
          ordered: !0,
          start: p[0].number,
          typeMarker: p[0].type,
          items: m,
          raw: p.map((w) => w.raw).join(`
`)
        });
      }
      o.push({
        type: "list_item",
        raw: r.raw,
        tokens: u
      }), s = c;
    } else s += 1;
  }
  return o;
}
function Lm(e, t) {
  return e.map((n) => {
    if (n.type !== "list_item") return t.parseChildren([n])[0];
    const o = [];
    return n.tokens && n.tokens.length > 0 && n.tokens.forEach((s) => {
      if (s.type === "paragraph" || s.type === "list" || s.type === "blockquote" || s.type === "code") o.push(...t.parseChildren([s]));
      else if (s.type === "text" && s.tokens) {
        const r = t.parseChildren([s]);
        o.push({
          type: "paragraph",
          content: r
        });
      } else {
        const r = t.parseChildren([s]);
        r.length > 0 && o.push(...r);
      }
    }), {
      type: "listItem",
      content: o
    };
  });
}
const Dm = 64;
function zl(e, t) {
  const n = [];
  let o = 0;
  for (; n.length < t; ) {
    const s = e.indexOf(`
`, o);
    if (s === -1)
      return n.push(e.slice(o)), n;
    n.push(e.slice(o, s)), o = s + 1;
  }
  return n;
}
function Mm(e) {
  const t = e.indexOf(`
`);
  if (!Bs(t === -1 ? e : e.slice(0, t))) return [
    [],
    0,
    []
  ];
  let n = Dm, o = zl(e, n), s = Wl(o);
  for (; s[1] === o.length && o.length === n; )
    n *= 2, o = zl(e, n), s = Wl(o);
  return [
    s[0],
    s[1],
    o
  ];
}
const Im = "listItem", ql = "textStyle", Gl = /^(\d+)\.\s$/;
function Jl(e) {
  const t = e.match(/list-style-type\s*:\s*([^;]+)/i);
  if (!t) return null;
  switch (t[1].trim().toLowerCase()) {
    case "upper-roman":
      return "I";
    case "lower-roman":
      return "i";
    case "upper-alpha":
    case "upper-latin":
      return "A";
    case "lower-alpha":
    case "lower-latin":
      return "a";
    default:
      return null;
  }
}
const Yc = Fe.create({
  name: "orderedList",
  addOptions() {
    return {
      itemTypeName: "listItem",
      HTMLAttributes: {},
      keepMarks: !1,
      keepAttributes: !1
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  addAttributes() {
    return {
      start: {
        default: 1,
        parseHTML: (e) => e.hasAttribute("start") ? parseInt(e.getAttribute("start") || "", 10) : 1
      },
      type: {
        default: null,
        parseHTML: (e) => {
          const t = e.getAttribute("type");
          if (t) return t;
          const n = e.getAttribute("style");
          if (n) {
            const s = Jl(n);
            if (s) return s;
          }
          const o = e.querySelector("li");
          if (o) {
            const s = o.getAttribute("style");
            if (s) {
              const r = Jl(s);
              if (r) return r;
            }
          }
          return null;
        }
      }
    };
  },
  parseHTML() {
    return [{ tag: "ol" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    const { start: t, type: n, ...o } = e, s = ve(this.options.HTMLAttributes, o);
    return t !== 1 && (s.start = t), n && n !== "1" && (s.type = n), [
      "ol",
      s,
      0
    ];
  },
  markdownTokenName: "list",
  parseMarkdown: (e, t) => {
    if (e.type !== "list" || !e.ordered) return [];
    const n = e.start || 1, o = e.typeMarker, s = e.items ? Lm(e.items, t) : [], r = {};
    return n !== 1 && (r.start = n), o && (r.type = o), Object.keys(r).length > 0 ? {
      type: "orderedList",
      attrs: r,
      content: s
    } : {
      type: "orderedList",
      content: s
    };
  },
  renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `
`) : "",
  markdownTokenizer: {
    name: "orderedList",
    level: "block",
    start: () => -1,
    tokenize: (e, t, n) => {
      var o, s;
      const [r, i, l] = Mm(e);
      if (r.length === 0) return;
      const a = Xc(r, r[0].indent, n);
      if (a.length !== 0)
        return {
          type: "list",
          ordered: !0,
          start: ((o = r[0]) === null || o === void 0 ? void 0 : o.number) || 1,
          typeMarker: (s = r[0]) === null || s === void 0 ? void 0 : s.type,
          items: a,
          raw: l.slice(0, i).join(`
`)
        };
    }
  },
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleOrderedList: () => ({ commands: e, chain: t }) => this.options.keepAttributes ? t().toggleList(this.name, this.options.itemTypeName, this.options.keepMarks).updateAttributes(Im, this.editor.getAttributes(ql)).run() : e.toggleList(this.name, this.options.itemTypeName, this.options.keepMarks) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-7": () => this.editor.commands.toggleOrderedList() };
  },
  addProseMirrorPlugins() {
    return [new $e({ props: { handlePaste: (e, t) => {
      var n, o;
      const s = (n = t.clipboardData) === null || n === void 0 ? void 0 : n.getData("text/html");
      if (s?.trim()) return !1;
      const r = (o = t.clipboardData) === null || o === void 0 ? void 0 : o.getData("text/plain");
      if (!r) return !1;
      const i = Sm(r);
      if (!i) return !1;
      try {
        const l = e.state.schema.nodeFromJSON(i), a = e.state.tr.replaceSelectionWith(l);
        return e.dispatch(a), !0;
      } catch {
        return !1;
      }
    } } })];
  },
  addInputRules() {
    const e = (n, o) => (!o.attrs.type || o.attrs.type === "1") && o.childCount + o.attrs.start === +n[1];
    let t = An({
      find: Gl,
      type: this.type,
      getAttributes: (n) => ({ start: +n[1] }),
      joinPredicate: e
    });
    return (this.options.keepMarks || this.options.keepAttributes) && (t = An({
      find: Gl,
      type: this.type,
      keepMarks: this.options.keepMarks,
      keepAttributes: this.options.keepAttributes,
      getAttributes: (n) => ({
        start: +n[1],
        ...this.editor.getAttributes(ql)
      }),
      joinPredicate: e,
      editor: this.editor
    })), [t];
  }
}), Rm = /^\s*(\[([( |x])?\])\s$/, Pm = "position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0", Vm = (e, t, n) => {
  var o;
  return (n == null || (o = n.checkboxLabel) === null || o === void 0 ? void 0 : o.call(n, e, t)) || `Task item checkbox for ${e.textContent || "empty task item"}`;
}, Hm = Fe.create({
  name: "taskItem",
  addOptions() {
    return {
      nested: !1,
      HTMLAttributes: {},
      taskListTypeName: "taskList",
      a11y: void 0
    };
  },
  content() {
    return this.options.nested ? "paragraph block*" : "paragraph+";
  },
  defining: !0,
  addAttributes() {
    return { checked: {
      default: !1,
      keepOnSplit: !1,
      parseHTML: (e) => {
        const t = e.getAttribute("data-checked");
        return t === "" || t === "true";
      },
      renderHTML: (e) => ({ "data-checked": e.checked })
    } };
  },
  parseHTML() {
    return [{
      tag: `li[data-type="${this.name}"]`,
      priority: 51,
      contentElement: (e) => {
        var t;
        return (t = e.querySelector("div")) !== null && t !== void 0 ? t : e;
      }
    }];
  },
  renderHTML({ node: e, HTMLAttributes: t }) {
    return [
      "li",
      ve(this.options.HTMLAttributes, t, { "data-type": this.name }),
      [
        "label",
        ["input", {
          type: "checkbox",
          checked: e.attrs.checked ? "checked" : null
        }],
        ["span"]
      ],
      ["div", 0]
    ];
  },
  parseMarkdown: (e, t) => {
    const n = [];
    if (e.tokens && e.tokens.length > 0 ? n.push(t.createNode("paragraph", {}, t.parseInline(e.tokens))) : e.text ? n.push(t.createNode("paragraph", {}, [t.createNode("text", { text: e.text })])) : n.push(t.createNode("paragraph", {}, [])), e.nestedTokens && e.nestedTokens.length > 0) {
      const o = t.parseChildren(e.nestedTokens);
      n.push(...o);
    }
    return t.createNode("taskItem", { checked: e.checked || !1 }, n);
  },
  renderMarkdown: (e, t) => {
    var n;
    const o = `- [${!((n = e.attrs) === null || n === void 0) && n.checked ? "x" : " "}] `;
    return ia(e, t, o, void 0, { indentMainContent: !0 });
  },
  addExtensions() {
    return this.options.nested ? [Uc(this.name, [this.options.taskListTypeName])] : [];
  },
  addKeyboardShortcuts() {
    const e = {
      Enter: () => this.editor.commands.splitListItem(this.name),
      "Shift-Tab": () => this.editor.commands.liftListItem(this.name)
    };
    return this.options.nested ? {
      ...e,
      Tab: () => this.editor.commands.sinkListItem(this.name)
    } : e;
  },
  addNodeView() {
    return ({ node: e, HTMLAttributes: t, getPos: n, editor: o }) => {
      const s = document.createElement("li"), r = document.createElement("label"), i = document.createElement("span"), l = document.createElement("input"), a = document.createElement("div");
      i.style.cssText = Pm;
      const u = (c) => {
        const p = Vm(c, c.attrs.checked, this.options.a11y);
        l.setAttribute("aria-label", p), i.textContent = p;
      };
      u(e), r.contentEditable = "false", l.type = "checkbox", l.addEventListener("mousedown", (c) => c.preventDefault()), l.addEventListener("change", (c) => {
        if (!o.isEditable && !this.options.onReadOnlyChecked) {
          l.checked = !l.checked;
          return;
        }
        const { checked: p } = c.target;
        o.isEditable && typeof n == "function" && o.chain().focus(void 0, { scrollIntoView: !1 }).command(({ tr: m }) => {
          const w = n();
          if (typeof w != "number") return !1;
          const g = m.doc.nodeAt(w);
          return m.setNodeMarkup(w, void 0, {
            ...g?.attrs,
            checked: p
          }), !0;
        }).run(), !o.isEditable && this.options.onReadOnlyChecked && (this.options.onReadOnlyChecked(e, p) || (l.checked = !l.checked));
      }), Object.entries(this.options.HTMLAttributes).forEach(([c, p]) => {
        s.setAttribute(c, p);
      }), s.dataset.checked = e.attrs.checked, l.checked = e.attrs.checked, r.append(l, i), s.append(r, a), Object.entries(t).forEach(([c, p]) => {
        s.setAttribute(c, p);
      });
      let d = new Set(Object.keys(t));
      return {
        dom: s,
        contentDOM: a,
        update: (c) => {
          if (c.type !== this.type) return !1;
          s.dataset.checked = c.attrs.checked, l.checked = c.attrs.checked, u(c);
          const p = o.extensionManager.attributes, m = la(c, p), w = new Set(Object.keys(m)), g = this.options.HTMLAttributes;
          return d.forEach((y) => {
            w.has(y) || (y in g ? s.setAttribute(y, g[y]) : s.removeAttribute(y));
          }), Object.entries(m).forEach(([y, A]) => {
            A == null ? y in g ? s.setAttribute(y, g[y]) : s.removeAttribute(y) : s.setAttribute(y, A);
          }), d = w, !0;
        }
      };
    };
  },
  addInputRules() {
    return [An({
      find: Rm,
      type: this.type,
      getAttributes: (e) => ({ checked: e[e.length - 1] === "x" })
    })];
  }
}), $m = Fe.create({
  name: "taskList",
  addOptions() {
    return {
      itemTypeName: "taskItem",
      HTMLAttributes: {}
    };
  },
  group: "block list",
  content() {
    return `${this.options.itemTypeName}+`;
  },
  parseHTML() {
    return [{
      tag: `ul[data-type="${this.name}"]`,
      priority: 51
    }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "ul",
      ve(this.options.HTMLAttributes, e, { "data-type": this.name }),
      0
    ];
  },
  parseMarkdown: (e, t) => t.createNode("taskList", {}, t.parseChildren(e.items || [])),
  renderMarkdown: (e, t) => e.content ? t.renderChildren(e.content, `
`) : "",
  markdownTokenizer: {
    name: "taskList",
    level: "block",
    start(e) {
      var t;
      const n = (t = e.match(/^\s*[-+*]\s+\[([ xX])\]\s+/)) === null || t === void 0 ? void 0 : t.index;
      return n !== void 0 ? n : -1;
    },
    tokenize(e, t, n) {
      const o = (r) => {
        const i = $i(r, {
          itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
          extractItemData: (l) => ({
            indentLevel: l[1].length,
            mainContent: l[4],
            checked: l[3].toLowerCase() === "x"
          }),
          createToken: (l, a) => ({
            type: "taskItem",
            raw: "",
            mainContent: l.mainContent,
            indentLevel: l.indentLevel,
            checked: l.checked,
            text: l.mainContent,
            tokens: n.inlineTokens(l.mainContent),
            nestedTokens: a
          }),
          customNestedParser: o
        }, n);
        if (i) {
          const l = {
            type: "taskList",
            raw: i.raw,
            items: i.items
          }, a = r.slice(i.raw.length);
          return a.trim() ? [l, ...n.blockTokens(a)] : [l];
        }
        return n.blockTokens(r);
      }, s = $i(e, {
        itemPattern: /^(\s*)([-+*])\s+\[([ xX])\]\s+(.*)$/,
        extractItemData: (r) => ({
          indentLevel: r[1].length,
          mainContent: r[4],
          checked: r[3].toLowerCase() === "x"
        }),
        createToken: (r, i) => ({
          type: "taskItem",
          raw: "",
          mainContent: r.mainContent,
          indentLevel: r.indentLevel,
          checked: r.checked,
          text: r.mainContent,
          tokens: n.inlineTokens(r.mainContent),
          nestedTokens: i
        }),
        customNestedParser: o
      }, n);
      if (s)
        return {
          type: "taskList",
          raw: s.raw,
          items: s.items
        };
    }
  },
  markdownOptions: { indentsContent: !0 },
  addCommands() {
    return { toggleTaskList: () => ({ commands: e }) => e.toggleList(this.name, this.options.itemTypeName) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-9": () => this.editor.commands.toggleTaskList() };
  }
});
je.create({
  name: "listKit",
  addExtensions() {
    const e = [];
    return this.options.bulletList !== !1 && e.push(Fc.configure(this.options.bulletList)), this.options.listItem !== !1 && e.push(qc.configure(this.options.listItem)), this.options.listKeymap !== !1 && e.push(Jc.configure(this.options.listKeymap)), this.options.orderedList !== !1 && e.push(Yc.configure(this.options.orderedList)), this.options.taskItem !== !1 && e.push(Hm.configure(this.options.taskItem)), this.options.taskList !== !1 && e.push($m.configure(this.options.taskList)), e;
  }
});
const Bo = "&nbsp;", kr = " ", jm = Fe.create({
  name: "paragraph",
  priority: 1e3,
  addOptions() {
    return { HTMLAttributes: {} };
  },
  group: "block",
  content: "inline*",
  parseHTML() {
    return [{ tag: "p" }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "p",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  parseMarkdown: (e, t) => {
    const n = e.tokens || [];
    if (n.length === 1 && n[0].type === "image") return t.parseChildren([n[0]]);
    const o = t.parseInline(n);
    return n.length === 1 && n[0].type === "text" && (n[0].raw === Bo || n[0].text === Bo || n[0].raw === kr || n[0].text === kr) && o.length === 1 && o[0].type === "text" && (o[0].text === Bo || o[0].text === kr) ? t.createNode("paragraph", void 0, []) : t.createNode("paragraph", void 0, o);
  },
  renderMarkdown: (e, t, n) => {
    if (!e) return "";
    const o = Array.isArray(e.content) ? e.content : [];
    if (o.length === 0) {
      var s, r;
      const i = Array.isArray(n == null || (s = n.previousNode) === null || s === void 0 ? void 0 : s.content) ? n.previousNode.content : [];
      return (n == null || (r = n.previousNode) === null || r === void 0 ? void 0 : r.type) === "paragraph" && i.length === 0 ? Bo : "";
    }
    return t.renderChildren(o);
  },
  addCommands() {
    return { setParagraph: () => ({ commands: e }) => e.setNode(this.name) };
  },
  addKeyboardShortcuts() {
    return { "Mod-Alt-0": () => this.editor.commands.setParagraph() };
  }
}), Bm = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))$/, Fm = /(?:^|\s)(~~(?!\s+~~)((?:[^~]+))~~(?!\s+~~))/g, Um = Dn.create({
  name: "strike",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [
      { tag: "s" },
      { tag: "del" },
      { tag: "strike" },
      {
        style: "text-decoration",
        consuming: !1,
        getAttrs: (e) => e.includes("line-through") ? {} : !1
      }
    ];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "s",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  markdownTokenName: "del",
  parseMarkdown: (e, t) => t.applyMark("strike", t.parseInline(e.tokens || [])),
  renderMarkdown: (e, t) => `~~${t.renderChildren(e)}~~`,
  addCommands() {
    return {
      setStrike: () => ({ commands: e }) => e.setMark(this.name),
      toggleStrike: () => ({ commands: e }) => e.toggleMark(this.name),
      unsetStrike: () => ({ commands: e }) => e.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return { "Mod-Shift-s": () => this.editor.commands.toggleStrike() };
  },
  addInputRules() {
    return [hn({
      find: Bm,
      type: this.type
    })];
  },
  addPasteRules() {
    return [Wt({
      find: Fm,
      type: this.type
    })];
  }
}), Km = Fe.create({
  name: "text",
  group: "inline",
  parseMarkdown: (e) => ({
    type: "text",
    text: e.text || ""
  }),
  renderMarkdown: (e) => e.text || ""
}), Wm = Dn.create({
  name: "underline",
  addOptions() {
    return { HTMLAttributes: {} };
  },
  parseHTML() {
    return [{ tag: "u" }, {
      style: "text-decoration",
      consuming: !1,
      getAttrs: (e) => e.includes("underline") ? {} : !1
    }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return [
      "u",
      ve(this.options.HTMLAttributes, e),
      0
    ];
  },
  parseMarkdown(e, t) {
    return t.applyMark(this.name || "underline", t.parseInline(e.tokens || []));
  },
  renderMarkdown(e, t) {
    return `<u>${t.renderChildren(e)}</u>`;
  },
  markdownTokenizer: {
    name: "underline",
    level: "inline",
    start(e) {
      return e.toLowerCase().indexOf("<u>");
    },
    tokenize(e, t, n) {
      if (!/^<u>/i.test(e)) return;
      const o = /\\[\s\S]|`+|<\/u>/gi;
      o.lastIndex = 3;
      let s = o.exec(e);
      for (; s; ) {
        if (s[0].startsWith("`")) {
          const r = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/.exec(e.slice(s.index));
          r && (o.lastIndex = s.index + r[0].length);
        } else if (!s[0].startsWith("\\")) {
          const r = e.slice(3, s.index);
          return r ? {
            type: "underline",
            raw: e.slice(0, o.lastIndex),
            text: r,
            tokens: n.inlineTokens(r)
          } : void 0;
        }
        s = o.exec(e);
      }
    }
  },
  addCommands() {
    return {
      setUnderline: () => ({ commands: e }) => e.setMark(this.name),
      toggleUnderline: () => ({ commands: e }) => e.toggleMark(this.name),
      unsetUnderline: () => ({ commands: e }) => e.unsetMark(this.name)
    };
  },
  addKeyboardShortcuts() {
    return {
      "Mod-u": () => this.editor.commands.toggleUnderline(),
      "Mod-U": () => this.editor.commands.toggleUnderline()
    };
  }
});
function zm(e = {}) {
  return new $e({
    view(t) {
      return new qm(t, e);
    }
  });
}
class qm {
  constructor(t, n) {
    var o;
    this.editorView = t, this.cursorPos = null, this.element = null, this.timeout = -1, this.lastDragEvent = null, this.width = (o = n.width) !== null && o !== void 0 ? o : 1, this.color = n.color === !1 ? void 0 : n.color || "black", this.class = n.class, this.handlers = ["dragover", "dragend", "drop", "dragleave"].map((s) => {
      let r = (i) => {
        this[s](i);
      };
      return t.dom.addEventListener(s, r), { name: s, handler: r };
    });
  }
  destroy() {
    this.setCursor(null), this.handlers.forEach(({ name: t, handler: n }) => this.editorView.dom.removeEventListener(t, n));
  }
  update(t, n) {
    if (this.cursorPos != null && n.doc != t.state.doc)
      if (this.lastDragEvent) {
        let o = this.computeTarget(this.lastDragEvent);
        o == this.cursorPos ? this.updateOverlay() : this.setCursor(o);
      } else
        this.updateOverlay();
  }
  setCursor(t) {
    t != this.cursorPos && (this.cursorPos = t, t == null ? (this.element.parentNode.removeChild(this.element), this.element = null) : this.updateOverlay());
  }
  updateOverlay() {
    let t = this.editorView.state.doc.resolve(this.cursorPos), n = !t.parent.inlineContent, o, s = this.editorView.dom, r = s.getBoundingClientRect(), i = r.width / s.offsetWidth, l = r.height / s.offsetHeight;
    if (n) {
      let c = t.nodeBefore, p = t.nodeAfter;
      if (c || p) {
        let m = this.editorView.nodeDOM(this.cursorPos - (c ? c.nodeSize : 0));
        if (m) {
          let w = m.getBoundingClientRect(), g = c ? w.bottom : w.top;
          c && p && (g = (g + this.editorView.nodeDOM(this.cursorPos).getBoundingClientRect().top) / 2);
          let y = this.width / 2 * l;
          o = { left: w.left, right: w.right, top: g - y, bottom: g + y };
        }
      }
    }
    if (!o) {
      let c = this.editorView.coordsAtPos(this.cursorPos), p = this.width / 2 * i;
      o = { left: c.left - p, right: c.left + p, top: c.top, bottom: c.bottom };
    }
    let a = this.editorView.dom.offsetParent;
    this.element || (this.element = a.appendChild(document.createElement("div")), this.class && (this.element.className = this.class), this.element.style.cssText = "position: absolute; z-index: 50; pointer-events: none;", this.color && (this.element.style.backgroundColor = this.color)), this.element.classList.toggle("prosemirror-dropcursor-block", n), this.element.classList.toggle("prosemirror-dropcursor-inline", !n);
    let u, d;
    if (!a || a == document.body && getComputedStyle(a).position == "static")
      u = -pageXOffset, d = -pageYOffset;
    else {
      let c = a.getBoundingClientRect(), p = c.width / a.offsetWidth, m = c.height / a.offsetHeight;
      u = c.left - a.scrollLeft * p, d = c.top - a.scrollTop * m;
    }
    this.element.style.left = (o.left - u) / i + "px", this.element.style.top = (o.top - d) / l + "px", this.element.style.width = (o.right - o.left) / i + "px", this.element.style.height = (o.bottom - o.top) / l + "px";
  }
  scheduleRemoval(t) {
    clearTimeout(this.timeout), this.timeout = setTimeout(() => this.setCursor(null), t);
  }
  computeTarget(t) {
    let n = this.editorView.posAtCoords({ left: t.clientX, top: t.clientY }), o = n && n.inside >= 0 && this.editorView.state.doc.nodeAt(n.inside), s = o && o.type.spec.disableDropCursor, r = typeof s == "function" ? s(this.editorView, n, t) : s;
    if (!n || r)
      return null;
    let i = n.pos;
    if (this.editorView.dragging && this.editorView.dragging.slice) {
      let l = xu(this.editorView.state.doc, i, this.editorView.dragging.slice);
      l != null && (i = l);
    }
    return i;
  }
  dragover(t) {
    if (!this.editorView.editable)
      return;
    this.lastDragEvent = t;
    let n = this.computeTarget(t);
    n != null && (this.setCursor(n), this.scheduleRemoval(5e3));
  }
  dragend() {
    this.scheduleRemoval(20);
  }
  drop() {
    this.scheduleRemoval(20);
  }
  dragleave(t) {
    this.editorView.dom.contains(t.relatedTarget) || this.setCursor(null);
  }
}
class ue extends io {
  /**
  Create a gap cursor.
  */
  constructor(t) {
    super(t, t);
  }
  map(t, n) {
    let o = t.resolve(n.map(this.head));
    return ue.valid(o) ? new ue(o) : io.near(o);
  }
  content() {
    return ei.empty;
  }
  eq(t) {
    return t instanceof ue && t.head == this.head;
  }
  toJSON() {
    return { type: "gapcursor", pos: this.head };
  }
  /**
  @internal
  */
  static fromJSON(t, n) {
    if (typeof n.pos != "number")
      throw new RangeError("Invalid input for GapCursor.fromJSON");
    return new ue(t.resolve(n.pos));
  }
  /**
  @internal
  */
  getBookmark() {
    return new Ii(this.anchor);
  }
  /**
  @internal
  */
  static valid(t) {
    let n = t.parent;
    if (n.inlineContent || !Gm(t) || !Jm(t))
      return !1;
    let o = n.type.spec.allowGapCursor;
    if (o != null)
      return o;
    let s = n.contentMatchAt(t.index()).defaultType;
    return s && s.isTextblock;
  }
  /**
  @internal
  */
  static findGapCursorFrom(t, n, o = !1) {
    e: for (; ; ) {
      if (!o && ue.valid(t))
        return t;
      let s = t.pos, r = null;
      for (let i = t.depth; ; i--) {
        let l = t.node(i);
        if (n > 0 ? t.indexAfter(i) < l.childCount : t.index(i) > 0) {
          r = l.child(n > 0 ? t.indexAfter(i) : t.index(i) - 1);
          break;
        } else if (i == 0)
          return null;
        s += n;
        let a = t.doc.resolve(s);
        if (ue.valid(a))
          return a;
      }
      for (; ; ) {
        let i = n > 0 ? r.firstChild : r.lastChild;
        if (!i) {
          if (r.isAtom && !r.isText && !ti.isSelectable(r)) {
            t = t.doc.resolve(s + r.nodeSize * n), o = !1;
            continue e;
          }
          break;
        }
        r = i, s += n;
        let l = t.doc.resolve(s);
        if (ue.valid(l))
          return l;
      }
      return null;
    }
  }
}
ue.prototype.visible = !1;
ue.findFrom = ue.findGapCursorFrom;
io.jsonID("gapcursor", ue);
class Ii {
  constructor(t) {
    this.pos = t;
  }
  map(t) {
    return new Ii(t.map(this.pos));
  }
  resolve(t) {
    let n = t.resolve(this.pos);
    return ue.valid(n) ? new ue(n) : io.near(n);
  }
}
function Qc(e) {
  return e.isAtom || e.spec.isolating || e.spec.createGapCursor;
}
function Gm(e) {
  for (let t = e.depth; t >= 0; t--) {
    let n = e.index(t), o = e.node(t);
    if (n == 0) {
      if (o.type.spec.isolating)
        return !0;
      continue;
    }
    for (let s = o.child(n - 1); ; s = s.lastChild) {
      if (s.childCount == 0 && !s.inlineContent || Qc(s.type))
        return !0;
      if (s.inlineContent)
        return !1;
    }
  }
  return !0;
}
function Jm(e) {
  for (let t = e.depth; t >= 0; t--) {
    let n = e.indexAfter(t), o = e.node(t);
    if (n == o.childCount) {
      if (o.type.spec.isolating)
        return !0;
      continue;
    }
    for (let s = o.child(n); ; s = s.firstChild) {
      if (s.childCount == 0 && !s.inlineContent || Qc(s.type))
        return !0;
      if (s.inlineContent)
        return !1;
    }
  }
  return !0;
}
function Xm() {
  return new $e({
    props: {
      decorations: eg,
      createSelectionBetween(e, t, n) {
        return t.pos == n.pos && ue.valid(n) ? new ue(n) : null;
      },
      handleClick: Qm,
      handleKeyDown: Ym,
      handleDOMEvents: { beforeinput: Zm }
    }
  });
}
const Ym = _u({
  ArrowLeft: Fo("horiz", -1),
  ArrowRight: Fo("horiz", 1),
  ArrowUp: Fo("vert", -1),
  ArrowDown: Fo("vert", 1)
});
function Fo(e, t) {
  const n = e == "vert" ? t > 0 ? "down" : "up" : t > 0 ? "right" : "left";
  return function(o, s, r) {
    let i = o.selection, l = t > 0 ? i.$to : i.$from, a = i.empty;
    if (i instanceof xt) {
      if (!r.endOfTextblock(n) || l.depth == 0)
        return !1;
      a = !1, l = o.doc.resolve(t > 0 ? l.after() : l.before());
    }
    let u = ue.findGapCursorFrom(l, t, a);
    return u ? (s && s(o.tr.setSelection(new ue(u))), !0) : !1;
  };
}
function Qm(e, t, n) {
  if (!e || !e.editable)
    return !1;
  let o = e.state.doc.resolve(t);
  if (!ue.valid(o))
    return !1;
  let s = e.posAtCoords({ left: n.clientX, top: n.clientY });
  return s && s.inside > -1 && ti.isSelectable(e.state.doc.nodeAt(s.inside)) ? !1 : (e.dispatch(e.state.tr.setSelection(new ue(o))), !0);
}
function Zm(e, t) {
  if (t.inputType != "insertCompositionText" || !(e.state.selection instanceof ue))
    return !1;
  let { $from: n } = e.state.selection, o = n.parent.contentMatchAt(n.index()).findWrapping(e.state.schema.nodes.text);
  if (!o)
    return !1;
  let s = lo.empty;
  for (let i = o.length - 1; i >= 0; i--)
    s = lo.from(o[i].createAndFill(null, s));
  let r = e.state.tr.replace(n.pos, n.pos, new ei(s, 0, 0));
  return r.setSelection(xt.near(r.doc.resolve(n.pos + 1))), e.dispatch(r), !1;
}
function eg(e) {
  if (!(e.selection instanceof ue))
    return null;
  let t = document.createElement("div");
  return t.className = "ProseMirror-gapcursor", zt.create(e.doc, [Fs.widget(e.selection.head, t, { key: "gapcursor" })]);
}
je.create({
  name: "characterCount",
  addOptions() {
    return {
      limit: null,
      autoTrim: !0,
      mode: "textSize",
      textCounter: (e) => e.length,
      wordCounter: (e) => e.split(" ").filter((t) => t !== "").length
    };
  },
  addStorage() {
    return {
      characters: () => 0,
      words: () => 0
    };
  },
  onBeforeCreate() {
    this.storage.characters = (e) => {
      const t = e?.node || this.editor.state.doc;
      if ((e?.mode || this.options.mode) === "textSize") {
        const n = t.textBetween(0, t.content.size, void 0, " ");
        return this.options.textCounter(n);
      }
      return t.nodeSize;
    }, this.storage.words = (e) => {
      const t = e?.node || this.editor.state.doc, n = t.textBetween(0, t.content.size, " ", " ");
      return this.options.wordCounter(n);
    };
  },
  addProseMirrorPlugins() {
    let e = !1;
    return [new $e({
      key: new rt("characterCount"),
      appendTransaction: (t, n, o) => {
        if (e) return;
        const s = this.options.limit, r = this.options.autoTrim;
        if (s == null || s === 0 || r === !1) {
          e = !0;
          return;
        }
        const i = this.storage.characters({ node: o.doc });
        if (i > s) {
          const l = i - s, a = 0, u = l;
          console.warn(`[CharacterCount] Initial content exceeded limit of ${s} characters. Content was automatically trimmed.`);
          const d = o.tr.deleteRange(a, u);
          return e = !0, d;
        }
        e = !0;
      },
      filterTransaction: (t, n) => {
        const o = this.options.limit;
        if (!t.docChanged || o === 0 || o === null || o === void 0) return !0;
        const s = this.storage.characters({ node: n.doc }), r = this.storage.characters({ node: t.doc });
        if (r <= o || s > o && r > o && r <= s) return !0;
        if (s > o && r > o && r > s || !t.getMeta("paste")) return !1;
        const i = t.selection.$head.pos, l = i - (r - o), a = i;
        return t.deleteRange(l, a), !(this.storage.characters({ node: t.doc }) > o);
      }
    })];
  }
});
const tg = je.create({
  name: "dropCursor",
  addOptions() {
    return {
      color: "currentColor",
      width: 1,
      class: void 0
    };
  },
  addProseMirrorPlugins() {
    return [zm(this.options)];
  }
});
je.create({
  name: "focus",
  addOptions() {
    return {
      className: "has-focus",
      mode: "all"
    };
  },
  addProseMirrorPlugins() {
    return [new $e({
      key: new rt("focus"),
      props: { decorations: ({ doc: e, selection: t }) => {
        const { isEditable: n, isFocused: o } = this.editor, { anchor: s } = t, r = [];
        if (!n || !o) return zt.create(e, []);
        let i = 0;
        this.options.mode === "deepest" && e.descendants((a, u) => {
          if (!a.isText) {
            if (!(s >= u && s <= u + a.nodeSize - 1)) return !1;
            i += 1;
          }
        });
        let l = 0;
        return e.descendants((a, u) => {
          if (a.isText || !(s >= u && s <= u + a.nodeSize - 1)) return !1;
          if (l += 1, this.options.mode === "deepest" && i - l > 0 || this.options.mode === "shallowest" && l > 1) return this.options.mode === "deepest";
          r.push(Fs.node(u, u + a.nodeSize, { class: this.options.className }));
        }), zt.create(e, r);
      } }
    })];
  }
});
const ng = je.create({
  name: "gapCursor",
  addProseMirrorPlugins() {
    return [Xm()];
  },
  extendNodeSchema(e) {
    var t;
    const n = {
      name: e.name,
      options: e.options,
      storage: e.storage
    };
    return { allowGapCursor: (t = wu(ku(e, "allowGapCursor", n))) !== null && t !== void 0 ? t : null };
  }
}), Zc = "placeholder", Xl = new rt("tiptap__placeholder");
function eu(e) {
  const { editor: t, placeholder: n, dataAttribute: o, pos: s, node: r, isEmptyDoc: i, hasAnchor: l, classes: { emptyNode: a, emptyEditor: u } } = e, d = [a];
  return i && d.push(u), Fs.node(s, s + r.nodeSize, {
    class: d.join(" "),
    [o]: typeof n == "function" ? n({
      editor: t,
      node: r,
      pos: s,
      hasAnchor: l
    }) : n
  });
}
function tu(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function nu({ editor: e, options: t, dataAttribute: n, doc: o, selection: s, from: r, to: i }) {
  const { anchor: l } = s, a = [], u = e.isEmpty;
  return o.nodesBetween(r, i, (d, c) => {
    const p = l >= c && l <= c + d.nodeSize, m = !d.isLeaf && aa(d);
    return d.type.isTextblock && (p || !t.showOnlyCurrent) && m && a.push(eu({
      editor: e,
      isEmptyDoc: u,
      dataAttribute: n,
      hasAnchor: p,
      placeholder: t.placeholder,
      classes: {
        emptyEditor: t.emptyEditorClass,
        emptyNode: tu(t.emptyNodeClass, {
          editor: e,
          node: d,
          pos: c,
          hasAnchor: p
        })
      },
      node: d,
      pos: c
    })), t.includeChildren;
  }), a;
}
function ou({ editor: e, options: t, dataAttribute: n, doc: o, selection: s }) {
  if (!(e.isEditable || !t.showOnlyWhenEditable)) return null;
  const { anchor: r } = s, i = [], l = e.isEmpty;
  if (t.showOnlyCurrent && !t.includeChildren) {
    const a = o.resolve(r), u = a.depth > 0 ? a.node(1) : a.nodeAfter, d = a.depth > 0 ? a.before(1) : r;
    if (u && u.type.isTextblock && aa(u)) {
      const c = r >= d && r <= d + u.nodeSize;
      i.push(eu({
        editor: e,
        isEmptyDoc: l,
        dataAttribute: n,
        hasAnchor: c,
        placeholder: t.placeholder,
        classes: {
          emptyEditor: t.emptyEditorClass,
          emptyNode: tu(t.emptyNodeClass, {
            editor: e,
            node: u,
            pos: d,
            hasAnchor: c
          })
        },
        node: u,
        pos: d
      }));
    }
  } else i.push(...nu({
    editor: e,
    options: t,
    dataAttribute: n,
    doc: o,
    selection: s,
    from: 0,
    to: o.content.size
  }));
  return zt.create(o, i);
}
function so(e, t) {
  const n = e.resolve(t);
  if (n.depth === 0) {
    var o;
    const r = (o = n.nodeAfter) !== null && o !== void 0 ? o : n.nodeBefore;
    if (!r) return {
      from: t,
      to: t
    };
    const i = n.nodeAfter ? t : t - r.nodeSize;
    return {
      from: i,
      to: i + r.nodeSize
    };
  }
  const s = n.before(1);
  return {
    from: s,
    to: s + n.node(1).nodeSize
  };
}
function ro(e, t) {
  return {
    from: Math.max(0, t.from),
    to: Math.min(e.content.size, t.to)
  };
}
function og(e, t, n) {
  const o = [];
  return e.forEach((s, r) => {
    const i = r, l = i + s.nodeSize, a = i + 1, u = l + 1;
    a < n && u > t && o.push({
      from: i,
      to: l
    });
  }), o;
}
function sg(e) {
  if (e.length === 0) return [];
  const t = [...e].sort((o, s) => o.from - s.from), n = [{ ...t[0] }];
  for (let o = 1; o < t.length; o += 1) {
    const s = n[n.length - 1], r = t[o];
    r.from <= s.to ? s.to = Math.max(s.to, r.to) : n.push({ ...r });
  }
  return n;
}
function rg(e, t) {
  const n = og(e, t.from, t.to);
  return n.push(ro(e, so(e, t.from))), t.to > t.from ? n.push(ro(e, so(e, Math.min(t.to, e.content.size + 1) - 1))) : t.from < e.content.size + 1 && n.push(ro(e, so(e, Math.min(t.from + 1, e.content.size)))), n;
}
function ig(e, t, n) {
  const o = [];
  if (e.docChanged) {
    const s = sa(e);
    for (const r of s) o.push(...rg(n.doc, r.newRange));
  }
  return e.selectionSet && (o.push(ro(n.doc, so(n.doc, e.mapping.map(t.selection.anchor)))), o.push(ro(n.doc, so(n.doc, n.selection.anchor)))), sg(o);
}
function lg(e, t, n) {
  const o = Math.max(0, Math.min(e, n.content.size));
  return {
    from: o,
    to: Math.max(o, Math.min(t, n.content.size))
  };
}
function ag({ decorations: e, ranges: t, editor: n, options: o, dataAttribute: s, doc: r, selection: i }) {
  let l = e;
  for (const a of t) {
    const { from: u, to: d } = lg(a.from, a.to, r), c = l.find(u, d).filter((m) => m.from >= u && m.to <= d);
    c.length && (l = l.remove(c));
    const p = nu({
      editor: n,
      options: o,
      dataAttribute: s,
      doc: r,
      selection: i,
      from: u,
      to: d
    });
    p.length && (l = l.add(r, p));
  }
  return l;
}
function cg({ editor: e, options: t, dataAttribute: n }) {
  return {
    init(o, s) {
      const r = ou({
        editor: e,
        options: t,
        dataAttribute: n,
        doc: s.doc,
        selection: s.selection
      });
      return r ?? zt.empty;
    },
    apply(o, s, r, i) {
      return !o.docChanged && !o.selectionSet ? s : ag({
        decorations: s.map(o.mapping, o.doc),
        ranges: ig(o, r, i),
        editor: e,
        options: t,
        dataAttribute: n,
        doc: i.doc,
        selection: i.selection
      });
    }
  };
}
function ug(e) {
  return e.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").replace(/^[0-9-]+/, "").replace(/^-+/, "").toLowerCase();
}
function dg({ editor: e, options: t }) {
  const n = t.dataAttribute ? `data-${ug(t.dataAttribute)}` : `data-${Zc}`, o = t.showOnlyCurrent && !t.includeChildren;
  return new $e({
    key: Xl,
    ...o ? {} : { state: cg({
      editor: e,
      options: t,
      dataAttribute: n
    }) },
    props: { decorations: o ? ({ doc: s, selection: r }) => ou({
      editor: e,
      options: t,
      dataAttribute: n,
      doc: s,
      selection: r
    }) : (s) => {
      var r;
      return t.showOnlyWhenEditable && !e.isEditable ? zt.empty : (r = Xl.getState(s)) !== null && r !== void 0 ? r : zt.empty;
    } }
  });
}
const fg = je.create({
  name: "placeholder",
  addOptions() {
    return {
      emptyEditorClass: "is-editor-empty",
      emptyNodeClass: "is-empty",
      dataAttribute: Zc,
      placeholder: "Write something …",
      showOnlyWhenEditable: !0,
      showOnlyCurrent: !0,
      includeChildren: !1
    };
  },
  addProseMirrorPlugins() {
    return [dg({
      editor: this.editor,
      options: this.options
    })];
  }
});
function Zr(e, t) {
  return !e.selection.empty && !oa(e.selection) && t.isEditable;
}
function pg(e, t) {
  return Zr(e, t) && !t.isFocused && !t.view.dragging;
}
function hg() {
  var e;
  (e = window.getSelection()) === null || e === void 0 || e.removeAllRanges();
}
function mg(e) {
  e.focus();
}
je.create({
  name: "selection",
  addOptions() {
    return { className: "selection" };
  },
  addProseMirrorPlugins() {
    const { editor: e, options: t } = this;
    return [new $e({
      key: new rt("selection"),
      props: {
        decorations(n) {
          return pg(n, e) ? zt.create(n.doc, [Fs.inline(n.selection.from, n.selection.to, { class: t.className })]) : null;
        },
        handleDOMEvents: {
          blur(n) {
            return Zr(n.state, e) && hg(), !1;
          },
          focus(n) {
            return Zr(n.state, e) && requestAnimationFrame(() => {
              !e.isDestroyed && n.hasFocus() && mg(n);
            }), !1;
          }
        }
      }
    })];
  }
});
function Yl({ types: e, node: t }) {
  return t && Array.isArray(e) && e.includes(t.type) || t?.type === e;
}
const gg = je.create({
  name: "trailingNode",
  addOptions() {
    return {
      node: void 0,
      notAfter: []
    };
  },
  addProseMirrorPlugins() {
    var e;
    const t = new rt(this.name), n = this.options.node || ((e = this.editor.schema.topNodeType.contentMatch.defaultType) === null || e === void 0 ? void 0 : e.name) || "paragraph", o = Object.entries(this.editor.schema.nodes).map(([, s]) => s).filter((s) => (this.options.notAfter || []).concat(n).includes(s.name));
    return [new $e({
      key: t,
      appendTransaction: (s, r, i) => {
        const { doc: l, tr: a, schema: u } = i, d = t.getState(i), c = l.content.size, p = u.nodes[n];
        if (!s.some((m) => m.getMeta("skipTrailingNode")) && d)
          return a.insert(c, p.create());
      },
      state: {
        init: (s, r) => {
          const i = r.tr.doc.lastChild;
          return !Yl({
            node: i,
            types: o
          });
        },
        apply: (s, r) => {
          if (!s.docChanged || s.getMeta("__uniqueIDTransaction")) return r;
          const i = s.doc.lastChild;
          return !Yl({
            node: i,
            types: o
          });
        }
      }
    })];
  }
}), vg = je.create({
  name: "undoRedo",
  addOptions() {
    return {
      depth: 100,
      newGroupDelay: 500
    };
  },
  addCommands() {
    return {
      undo: () => ({ state: e, dispatch: t }) => Cu(e, t),
      redo: () => ({ state: e, dispatch: t }) => Tu(e, t)
    };
  },
  addProseMirrorPlugins() {
    return [Nu(this.options)];
  },
  addKeyboardShortcuts() {
    return {
      "Mod-z": () => this.editor.commands.undo(),
      "Shift-Mod-z": () => this.editor.commands.redo(),
      "Mod-y": () => this.editor.commands.redo(),
      "Mod-я": () => this.editor.commands.undo(),
      "Shift-Mod-я": () => this.editor.commands.redo()
    };
  }
}), bg = je.create({
  name: "starterKit",
  addExtensions() {
    const e = [];
    if (this.options.bold !== !1 && e.push(ih.configure(this.options.bold)), this.options.blockquote !== !1 && e.push(th.configure(this.options.blockquote)), this.options.bulletList !== !1 && e.push(Fc.configure(this.options.bulletList)), this.options.code !== !1 && e.push(uh.configure(this.options.code)), this.options.codeBlock !== !1 && e.push(ph.configure(this.options.codeBlock)), this.options.document !== !1 && e.push(hh.configure(this.options.document)), this.options.dropcursor !== !1 && e.push(tg.configure(this.options.dropcursor)), this.options.gapcursor !== !1 && e.push(ng.configure(this.options.gapcursor)), this.options.hardBreak !== !1 && e.push(mh.configure(this.options.hardBreak)), this.options.heading !== !1 && e.push(gh.configure(this.options.heading)), this.options.undoRedo !== !1 && e.push(vg.configure(this.options.undoRedo)), this.options.horizontalRule !== !1 && e.push(vh.configure(this.options.horizontalRule)), this.options.italic !== !1 && e.push(_h.configure(this.options.italic)), this.options.listItem !== !1 && e.push(qc.configure(this.options.listItem)), this.options.listKeymap !== !1) {
      var t;
      e.push(Jc.configure((t = this.options) === null || t === void 0 ? void 0 : t.listKeymap));
    }
    if (this.options.link !== !1) {
      var n;
      e.push(Bc.configure((n = this.options) === null || n === void 0 ? void 0 : n.link));
    }
    if (this.options.orderedList !== !1 && e.push(Yc.configure(this.options.orderedList)), this.options.paragraph !== !1 && e.push(jm.configure(this.options.paragraph)), this.options.strike !== !1 && e.push(Um.configure(this.options.strike)), this.options.text !== !1 && e.push(Km.configure(this.options.text)), this.options.underline !== !1) {
      var o;
      e.push(Wm.configure((o = this.options) === null || o === void 0 ? void 0 : o.underline));
    }
    if (this.options.trailingNode !== !1) {
      var s;
      e.push(gg.configure((s = this.options) === null || s === void 0 ? void 0 : s.trailingNode));
    }
    return e;
  }
});
var Ql = bg;
const yg = /(?:^|\s)(!\[(.+|:?)]\((\S+)(?:(?:\s+)["'](\S+)["'])?\))$/, Eg = Fe.create({
  name: "image",
  addOptions() {
    return {
      inline: !1,
      allowBase64: !1,
      HTMLAttributes: {},
      resize: !1
    };
  },
  inline() {
    return this.options.inline;
  },
  group() {
    return this.options.inline ? "inline" : "block";
  },
  draggable: !0,
  addAttributes() {
    return {
      src: { default: null },
      alt: { default: null },
      title: { default: null },
      width: { default: null },
      height: { default: null }
    };
  },
  parseHTML() {
    return [{ tag: this.options.allowBase64 ? "img[src]" : 'img[src]:not([src^="data:"])' }];
  },
  renderHTML({ HTMLAttributes: e }) {
    return ["img", ve(this.options.HTMLAttributes, e)];
  },
  parseMarkdown: (e, t) => t.createNode("image", {
    src: e.href,
    title: e.title,
    alt: e.text
  }),
  renderMarkdown: (e) => {
    var t, n, o, s, r, i;
    const l = (t = (n = e.attrs) === null || n === void 0 ? void 0 : n.src) !== null && t !== void 0 ? t : "", a = (o = (s = e.attrs) === null || s === void 0 ? void 0 : s.alt) !== null && o !== void 0 ? o : "", u = (r = (i = e.attrs) === null || i === void 0 ? void 0 : i.title) !== null && r !== void 0 ? r : "";
    return u ? `![${a}](${l} "${u}")` : `![${a}](${l})`;
  },
  addNodeView() {
    if (!this.options.resize || !this.options.resize.enabled || typeof document > "u") return null;
    const { directions: e, minWidth: t, minHeight: n, alwaysPreserveAspectRatio: o } = this.options.resize, s = /* @__PURE__ */ new Set([
      "src",
      "width",
      "height"
    ]);
    return ({ node: r, getPos: i, HTMLAttributes: l, editor: a }) => {
      const u = document.createElement("img");
      u.draggable = !1;
      const d = ve(this.options.HTMLAttributes, l);
      Object.entries(d).forEach(([A, D]) => {
        if (D != null) switch (A) {
          case "src":
          case "width":
          case "height":
            break;
          default:
            u.setAttribute(A, D);
        }
      }), d.src !== null && (u.src = d.src);
      let c = { ...l };
      const p = (A) => {
        if (typeof A == "string" && A !== "") {
          u.getAttribute("src") !== A && (u.src = A);
          return;
        }
        u.hasAttribute("src") && u.removeAttribute("src"), u.src !== "" && (u.src = "");
      };
      p(l.src);
      const m = (A) => {
        if (A.type !== r.type) return !1;
        const D = a.extensionManager.attributes.filter((j) => j.type === A.type.name), I = la(A, D);
        return Object.keys(c).forEach((j) => {
          !s.has(j) && !(j in I) && u.removeAttribute(j);
        }), Object.entries(I).forEach(([j, M]) => {
          s.has(j) || (M != null ? u.setAttribute(j, M) : u.removeAttribute(j));
        }), p(I.src), c = I, !0;
      }, w = new Ou({
        element: u,
        editor: a,
        node: r,
        getPos: i,
        onResize: (A, D) => {
          u.style.width = `${A}px`, u.style.height = `${D}px`;
        },
        onCommit: (A, D) => {
          const I = i();
          I !== void 0 && this.editor.chain().setNodeSelection(I).updateAttributes(this.name, {
            width: A,
            height: D
          }).run();
        },
        onUpdate: m,
        options: {
          directions: e,
          min: {
            width: t,
            height: n
          },
          preserveAspectRatio: o === !0
        }
      }), g = w.dom, y = () => {
        g.style.visibility = "", g.style.pointerEvents = "";
      };
      return g.style.visibility = "hidden", g.style.pointerEvents = "none", u.complete && u.naturalWidth > 0 ? y() : (u.onload = y, u.onerror = y), w;
    };
  },
  addCommands() {
    return { setImage: (e) => ({ commands: t }) => t.insertContent({
      type: this.name,
      attrs: e
    }) };
  },
  addInputRules() {
    return [na({
      find: yg,
      type: this.type,
      getAttributes: (e) => {
        const [, , t, n, o] = e;
        return {
          src: n,
          alt: t,
          title: o
        };
      }
    })];
  }
});
var Zl = Eg, ea = fg;
const su = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [o, s] of t)
    n[o] = s;
  return n;
}, xg = {
  __name: "TipTapEditor",
  props: {
    modelValue: {
      type: Object,
      default: () => ({
        type: "doc",
        content: [{ type: "paragraph", content: [] }]
      })
    }
  },
  emits: ["update:modelValue"],
  setup(e, { expose: t, emit: n }) {
    t();
    const o = e, s = n, r = /* @__PURE__ */ pe(!1);
    async function i(m, w) {
      const g = window.ccApiClient;
      if (!g) {
        console.error("[TipTap] No API client available");
        return;
      }
      r.value = !0;
      try {
        const y = await g.uploadImage(m);
        w.chain().focus().setImage({ src: y }).run();
      } catch (y) {
        console.error("[TipTap] Image upload failed:", y), alert("Image upload failed: " + y.message);
      } finally {
        r.value = !1;
      }
    }
    const l = je.create({
      name: "imageUploadHandler",
      addProseMirrorPlugins() {
        const m = this.editor;
        return [
          new $e({
            key: new rt("imageUploadHandler"),
            props: {
              handlePaste(w, g) {
                const y = g.clipboardData?.items;
                if (!y) return !1;
                for (const A of y)
                  if (A.type.startsWith("image/")) {
                    g.preventDefault();
                    const D = A.getAsFile();
                    return D && i(D, m), !0;
                  }
                return !1;
              },
              handleDrop(w, g) {
                const y = g.dataTransfer?.files;
                if (!y || y.length === 0) return !1;
                for (const A of y)
                  if (A.type.startsWith("image/"))
                    return g.preventDefault(), i(A, m), !0;
                return !1;
              }
            }
          })
        ];
      }
    }), a = Dl({
      extensions: [
        Ql,
        Zl.configure({ inline: !1, allowBase64: !1 }),
        $l.configure({ openOnClick: !1 }),
        ea.configure({ placeholder: "Start writing..." }),
        ji,
        l
      ],
      content: o.modelValue,
      onUpdate({ editor: m }) {
        s("update:modelValue", m.getJSON());
      }
    });
    Gn(
      () => o.modelValue,
      (m) => {
        if (!a.value) return;
        const w = JSON.stringify(a.value.getJSON()), g = JSON.stringify(m);
        w !== g && a.value.commands.setContent(m, !1);
      }
    );
    function u() {
      const m = prompt("Enter URL:");
      m && a.value.chain().focus().setLink({ href: m }).run();
    }
    function d() {
      const m = prompt("Enter image URL:");
      m && a.value.chain().focus().setImage({ src: m }).run();
    }
    function c() {
      const m = document.createElement("input");
      m.type = "file", m.accept = "image/*", m.onchange = (w) => {
        const g = w.target.files?.[0];
        g && i(g, a.value);
      }, m.click();
    }
    const p = { props: o, emit: s, uploading: r, handleImageUpload: i, ImageUploadHandler: l, editor: a, setLink: u, addImageByUrl: d, triggerFileUpload: c, get useEditor() {
      return Dl;
    }, get EditorContent() {
      return Yp;
    }, get StarterKit() {
      return Ql;
    }, get Image() {
      return Zl;
    }, get Link() {
      return $l;
    }, get Placeholder() {
      return ea;
    }, get MarkdownPaste() {
      return ji;
    }, watch: Gn, ref: pe, get Plugin() {
      return $e;
    }, get PluginKey() {
      return rt;
    }, get Extension() {
      return je;
    } };
    return Object.defineProperty(p, "__isScriptSetup", { enumerable: !1, value: !0 }), p;
  }
}, _g = { class: "tiptap-editor rounded-md border border-slate-700 bg-slate-800" }, wg = {
  key: 0,
  class: "flex flex-wrap gap-1 border-b border-slate-700 p-2"
}, kg = {
  key: 1,
  class: "flex items-center gap-2 border-b border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-amber-400"
};
function Ng(e, t, n, o, s, r) {
  return ne(), se("div", _g, [
    ce(" Toolbar "),
    o.editor ? (ne(), se("div", wg, [
      b(
        "button",
        {
          type: "button",
          onClick: t[0] || (t[0] = (i) => o.editor.chain().focus().toggleBold().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("bold") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Bold"
        },
        " B ",
        2
        /* CLASS */
      ),
      b(
        "button",
        {
          type: "button",
          onClick: t[1] || (t[1] = (i) => o.editor.chain().focus().toggleItalic().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium italic",
            o.editor.isActive("italic") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Italic"
        },
        " I ",
        2
        /* CLASS */
      ),
      b(
        "button",
        {
          type: "button",
          onClick: t[2] || (t[2] = (i) => o.editor.chain().focus().toggleStrike().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium line-through",
            o.editor.isActive("strike") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Strikethrough"
        },
        " S ",
        2
        /* CLASS */
      ),
      t[9] || (t[9] = b(
        "div",
        { class: "mx-1 w-px bg-slate-600" },
        null,
        -1
        /* CACHED */
      )),
      b(
        "button",
        {
          type: "button",
          onClick: t[3] || (t[3] = (i) => o.editor.chain().focus().toggleHeading({ level: 2 }).run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("heading", { level: 2 }) ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Heading 2"
        },
        " H2 ",
        2
        /* CLASS */
      ),
      b(
        "button",
        {
          type: "button",
          onClick: t[4] || (t[4] = (i) => o.editor.chain().focus().toggleHeading({ level: 3 }).run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("heading", { level: 3 }) ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Heading 3"
        },
        " H3 ",
        2
        /* CLASS */
      ),
      t[10] || (t[10] = b(
        "div",
        { class: "mx-1 w-px bg-slate-600" },
        null,
        -1
        /* CACHED */
      )),
      b(
        "button",
        {
          type: "button",
          onClick: t[5] || (t[5] = (i) => o.editor.chain().focus().toggleBulletList().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("bulletList") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Bullet List"
        },
        " • List ",
        2
        /* CLASS */
      ),
      b(
        "button",
        {
          type: "button",
          onClick: t[6] || (t[6] = (i) => o.editor.chain().focus().toggleOrderedList().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("orderedList") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Ordered List"
        },
        " 1. List ",
        2
        /* CLASS */
      ),
      t[11] || (t[11] = b(
        "div",
        { class: "mx-1 w-px bg-slate-600" },
        null,
        -1
        /* CACHED */
      )),
      b(
        "button",
        {
          type: "button",
          onClick: t[7] || (t[7] = (i) => o.editor.chain().focus().toggleBlockquote().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("blockquote") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Blockquote"
        },
        " “ Quote ",
        2
        /* CLASS */
      ),
      b(
        "button",
        {
          type: "button",
          onClick: t[8] || (t[8] = (i) => o.editor.chain().focus().toggleCodeBlock().run()),
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("codeBlock") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Code Block"
        },
        " </> ",
        2
        /* CLASS */
      ),
      t[12] || (t[12] = b(
        "div",
        { class: "mx-1 w-px bg-slate-600" },
        null,
        -1
        /* CACHED */
      )),
      b(
        "button",
        {
          type: "button",
          onClick: o.setLink,
          class: Pe([
            "rounded px-2 py-1 text-xs font-medium",
            o.editor.isActive("link") ? "bg-indigo-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"
          ]),
          title: "Insert Link"
        },
        " Link ",
        2
        /* CLASS */
      ),
      b("button", {
        type: "button",
        onClick: o.triggerFileUpload,
        class: "rounded bg-slate-700 px-2 py-1 text-xs font-medium text-slate-300 hover:bg-slate-600",
        title: "Upload Image"
      }, " Image "),
      b("button", {
        type: "button",
        onClick: o.addImageByUrl,
        class: "rounded bg-slate-700 px-2 py-1 text-xs font-medium text-slate-300 hover:bg-slate-600",
        title: "Image from URL"
      }, " URL ")
    ])) : ce("v-if", !0),
    ce(" Upload indicator "),
    o.uploading ? (ne(), se("div", kg, [...t[13] || (t[13] = [
      b(
        "div",
        { class: "h-3 w-3 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" },
        null,
        -1
        /* CACHED */
      ),
      us(
        " Uploading image... ",
        -1
        /* CACHED */
      )
    ])])) : ce("v-if", !0),
    ce(" Editor Content "),
    De(o.EditorContent, {
      editor: o.editor,
      class: "tiptap-content prose prose-invert max-w-none px-4 py-3"
    }, null, 8, ["editor"])
  ]);
}
const Tg = /* @__PURE__ */ su(xg, [["render", Ng], ["__file", "/home/ubuntu/web/laravel-cc-blog/resources/js/components/blog/TipTapEditor.vue"]]), Cg = {
  __name: "BlogAdmin",
  setup(e, { expose: t }) {
    t();
    const n = () => window.ccApiClient, o = () => window.ccTokenProvider, s = /* @__PURE__ */ pe([]), r = /* @__PURE__ */ pe([]), i = /* @__PURE__ */ pe(!1), l = /* @__PURE__ */ pe(null), a = /* @__PURE__ */ pe(!1), u = /* @__PURE__ */ pe(null), d = /* @__PURE__ */ pe(!0), c = /* @__PURE__ */ pe(!1), p = /* @__PURE__ */ pe(null), m = /* @__PURE__ */ pe(K()), w = /* @__PURE__ */ pe("email"), g = /* @__PURE__ */ pe({
      email: ""
    }), y = /* @__PURE__ */ pe(["", "", "", "", "", ""]), A = /* @__PURE__ */ pe([]), D = /* @__PURE__ */ pe(null), I = /* @__PURE__ */ pe(!1);
    rs(async () => {
      try {
        await j(), a.value && await U();
      } finally {
        d.value = !1;
      }
    });
    async function j() {
      const H = o().getTokens();
      if (console.log("[Blog Admin] checkAuth - tokens:", {
        hasAccessToken: !!H?.accessToken,
        hasRefreshToken: !!H?.refreshToken
      }), H?.accessToken)
        try {
          u.value = await n().getCurrentUser(), a.value = !0, console.log(
            "[Blog Admin] Auth check passed, user:",
            u.value?.name
          );
        } catch (B) {
          console.log("[Blog Admin] Auth check failed:", B.message), a.value = !1, o().clearTokens();
        }
    }
    const M = Fn(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g.value.email)), ee = Fn(() => y.value.every((H) => H.length === 1)), Ee = Fn(() => y.value.join(""));
    async function de() {
      if (!M.value) {
        D.value = "Please enter a valid email address";
        return;
      }
      I.value = !0, D.value = null;
      try {
        await n().requestAuthCode(g.value.email), w.value = "code", await Tn(), A.value[0]?.focus();
      } catch (H) {
        D.value = H.message || "Failed to send auth code";
      } finally {
        I.value = !1;
      }
    }
    async function le() {
      if (!ee.value) {
        D.value = "Please enter the 6-digit code";
        return;
      }
      I.value = !0, D.value = null;
      try {
        await n().loginWithMagicLink(
          g.value.email,
          Ee.value
        ) && (await j(), await U());
      } catch (H) {
        D.value = H.message || "Invalid code";
      } finally {
        I.value = !1;
      }
    }
    function Ie(H, B) {
      H && (A.value[B] = H);
    }
    function Re(H, B) {
      const Qt = B.target.value.replace(/[^0-9]/g, "");
      y.value[H] = Qt, Qt && H < 5 && A.value[H + 1]?.focus(), ee.value && M.value && le();
    }
    function ke(H, B) {
      B.key === "Backspace" && !y.value[H] && H > 0 && A.value[H - 1]?.focus(), B.key === "ArrowLeft" && H > 0 && (B.preventDefault(), A.value[H - 1]?.focus()), B.key === "ArrowRight" && H < 5 && (B.preventDefault(), A.value[H + 1]?.focus());
    }
    function ct(H) {
      H.preventDefault();
      const Qt = (H.clipboardData?.getData("text") || "").replace(/[^0-9]/g, "").slice(0, 6);
      if (Qt.length > 0) {
        for (let h = 0; h < 6; h++)
          y.value[h] = Qt[h] || "";
        const f = Math.min(Qt.length - 1, 5);
        A.value[f]?.focus(), ee.value && M.value && le();
      }
    }
    function wt() {
      w.value = "email", y.value = ["", "", "", "", "", ""], D.value = null;
    }
    async function xe() {
      w.value = "code", D.value = null, await Tn(), A.value[0]?.focus();
    }
    function re() {
      o().clearTokens(), a.value = !1, u.value = null, s.value = [];
    }
    async function U() {
      i.value = !0, l.value = null;
      try {
        const [H, B] = await Promise.all([
          n().listBlogPosts({ status: void 0 }),
          // All posts for admin
          n().getBlogCategories()
        ]);
        s.value = H.data || [], r.value = B || [];
      } catch (H) {
        l.value = H.message || "Failed to load data";
      } finally {
        i.value = !1;
      }
    }
    function K() {
      return {
        title: "",
        slug: "",
        content: { type: "doc", content: [{ type: "paragraph", content: [] }] },
        excerpt: "",
        status: "draft",
        category_id: null,
        is_featured: !1,
        meta_title: "",
        meta_description: "",
        canonical_url: "",
        social_title: "",
        social_description: "",
        social_image_url: "",
        answer_summary: "",
        faq_items_json: "[]"
      };
    }
    function Ue(H) {
      return H.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }
    function Pn() {
      m.value.slug || (m.value.slug = Ue(m.value.title || ""));
    }
    function Xt() {
      p.value = null, m.value = K(), c.value = !0;
    }
    async function jt(H) {
      i.value = !0;
      try {
        const B = await n().getBlogPost(H.slug);
        p.value = B, m.value = {
          ...K(),
          title: B.title,
          slug: B.slug || "",
          content: B.content || {
            type: "doc",
            content: [{ type: "paragraph", content: [] }]
          },
          excerpt: B.excerpt || "",
          status: B.status,
          category_id: B.category?.id || null,
          is_featured: B.isFeatured,
          meta_title: B.metaTitle || "",
          meta_description: B.metaDescription || "",
          canonical_url: B.canonicalUrl || "",
          social_title: B.socialTitle || "",
          social_description: B.socialDescription || "",
          social_image_url: B.socialImageUrl || "",
          answer_summary: B.answerSummary || "",
          faq_items_json: JSON.stringify(B.faqItems || [], null, 2)
        }, c.value = !0;
      } catch (B) {
        l.value = B.message || "Failed to load post";
      } finally {
        i.value = !1;
      }
    }
    function qe() {
      c.value = !1, p.value = null;
    }
    async function So() {
      i.value = !0;
      try {
        let H = [];
        if (m.value.faq_items_json?.trim() && (H = JSON.parse(m.value.faq_items_json), !Array.isArray(H)))
          throw new Error("FAQ items must be a JSON array.");
        const B = {
          ...m.value,
          faq_items: H
        };
        delete B.faq_items_json, p.value ? await n().updateBlogPost(p.value.ulid, B) : await n().createBlogPost(B), qe(), await U();
      } catch (H) {
        l.value = H.message || "Failed to save post";
      } finally {
        i.value = !1;
      }
    }
    async function Lo(H) {
      if (confirm(`Delete "${H.title}"?`)) {
        i.value = !0;
        try {
          await n().deleteBlogPost(H.ulid), await U();
        } catch (B) {
          l.value = B.message || "Failed to delete post";
        } finally {
          i.value = !1;
        }
      }
    }
    async function nr(H) {
      i.value = !0;
      try {
        await n().publishBlogPost(H.ulid), await U();
      } catch (B) {
        l.value = B.message || "Failed to publish post";
      } finally {
        i.value = !1;
      }
    }
    const Yt = { getSdk: n, getTokenProvider: o, posts: s, categories: r, loading: i, error: l, isAuthenticated: a, currentUser: u, isCheckingAuth: d, showModal: c, editingPost: p, formData: m, loginStep: w, loginForm: g, verificationCode: y, codeInputRefs: A, loginError: D, loginLoading: I, checkAuth: j, isValidEmail: M, isCodeComplete: ee, fullCode: Ee, handleSendAuthCode: de, handleVerifyCode: le, setCodeInputRef: Ie, handleCodeInput: Re, handleCodeKeydown: ke, handleCodePaste: ct, resetToEmail: wt, goToCodeStep: xe, handleLogout: re, loadData: U, defaultFormData: K, slugify: Ue, handleTitleInput: Pn, openCreateModal: Xt, openEditModal: jt, closeModal: qe, savePost: So, deletePost: Lo, publishPost: nr, statusColors: {
      draft: "bg-slate-700 text-slate-300",
      scheduled: "bg-yellow-900/50 text-yellow-300",
      published: "bg-green-900/50 text-green-300",
      archived: "bg-red-900/50 text-red-300"
    }, ref: pe, computed: Fn, onMounted: rs, nextTick: Tn, TipTapEditor: Tg };
    return Object.defineProperty(Yt, "__isScriptSetup", { enumerable: !1, value: !0 }), Yt;
  }
}, Og = {
  key: 0,
  class: "flex min-h-[400px] items-center justify-center"
}, Ag = { class: "mx-auto max-w-md p-8" }, Sg = {
  key: 0,
  class: "text-sm text-red-400"
}, Lg = ["disabled"], Dg = ["disabled"], Mg = { class: "space-y-4" }, Ig = { class: "rounded-md border border-green-800 bg-green-900/30 p-3 text-sm text-green-300" }, Rg = { class: "mb-4 flex justify-center gap-2" }, Pg = ["onUpdate:modelValue", "disabled", "onInput", "onKeydown"], Vg = {
  key: 0,
  class: "mb-4 text-sm text-red-400"
}, Hg = ["disabled"], $g = { class: "p-6" }, jg = { class: "mb-6 flex items-center justify-between" }, Bg = { class: "text-sm text-slate-400" }, Fg = {
  key: 0,
  class: "mb-4 rounded-md border border-red-800 bg-red-900/30 p-4 text-sm text-red-300"
}, Ug = {
  key: 1,
  class: "py-12 text-center"
}, Kg = { class: "overflow-hidden rounded-lg border border-slate-800 bg-slate-900 shadow" }, Wg = { class: "min-w-full divide-y divide-slate-800" }, zg = { class: "divide-y divide-slate-800 bg-slate-900" }, qg = { class: "whitespace-nowrap px-6 py-4" }, Gg = { class: "font-medium text-slate-100" }, Jg = { class: "text-sm text-slate-500" }, Xg = { class: "whitespace-nowrap px-6 py-4" }, Yg = {
  key: 0,
  class: "ml-1 inline-flex rounded-full bg-purple-900/50 px-2 text-xs leading-5 font-semibold text-purple-300"
}, Qg = { class: "whitespace-nowrap px-6 py-4 text-slate-400" }, Zg = { class: "whitespace-nowrap px-6 py-4 text-slate-400" }, e0 = { class: "whitespace-nowrap px-6 py-4 text-right text-sm font-medium" }, t0 = ["onClick"], n0 = ["onClick"], o0 = ["onClick"], s0 = { key: 0 }, r0 = {
  key: 3,
  class: "fixed inset-0 z-50 flex items-center justify-center bg-black/70"
}, i0 = { class: "max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-slate-700 bg-slate-900 p-6 shadow-xl" }, l0 = { class: "mb-4 text-xl font-bold text-slate-100" }, a0 = { class: "grid grid-cols-2 gap-4" }, c0 = ["value"], u0 = { class: "flex items-center" }, d0 = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, f0 = { class: "grid grid-cols-1 gap-4 md:grid-cols-2" }, p0 = { class: "flex justify-end gap-4 pt-4" }, h0 = ["disabled"];
function m0(e, t, n, o, s, r) {
  return ne(), se(
    he,
    null,
    [
      ce(" Initial Loading State "),
      o.isCheckingAuth ? (ne(), se("div", Og, [...t[16] || (t[16] = [
        b(
          "div",
          { class: "text-center" },
          [
            b("div", { class: "inline-block h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" }),
            b("p", { class: "mt-4 text-slate-400" }, "Loading...")
          ],
          -1
          /* CACHED */
        )
      ])])) : o.isAuthenticated ? (ne(), se(
        he,
        { key: 2 },
        [
          ce(" Admin Dashboard "),
          b("div", $g, [
            b("div", jg, [
              b("div", null, [
                t[22] || (t[22] = b(
                  "h1",
                  { class: "text-2xl font-bold text-slate-100" },
                  "Blog Admin",
                  -1
                  /* CACHED */
                )),
                b(
                  "p",
                  Bg,
                  " Logged in as " + Te(o.currentUser?.name || o.currentUser?.email),
                  1
                  /* TEXT */
                )
              ]),
              b("div", { class: "flex gap-4" }, [
                b("button", {
                  onClick: o.openCreateModal,
                  class: "rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
                }, " New Post "),
                b("button", {
                  onClick: o.handleLogout,
                  class: "rounded-md bg-slate-700 px-4 py-2 text-slate-200 hover:bg-slate-600"
                }, " Logout ")
              ])
            ]),
            ce(" Error message "),
            o.error ? (ne(), se(
              "div",
              Fg,
              Te(o.error),
              1
              /* TEXT */
            )) : ce("v-if", !0),
            ce(" Loading state "),
            o.loading && !o.posts.length ? (ne(), se("div", Ug, [...t[23] || (t[23] = [
              b(
                "div",
                { class: "inline-block h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" },
                null,
                -1
                /* CACHED */
              ),
              b(
                "p",
                { class: "mt-2 text-slate-400" },
                "Loading posts...",
                -1
                /* CACHED */
              )
            ])])) : (ne(), se(
              he,
              { key: 2 },
              [
                ce(" Posts table "),
                b("div", Kg, [
                  b("table", Wg, [
                    t[25] || (t[25] = b(
                      "thead",
                      { class: "bg-slate-800/50" },
                      [
                        b("tr", null, [
                          b("th", { class: "px-6 py-3 text-left text-xs font-medium tracking-wider text-slate-400 uppercase" }, " Title "),
                          b("th", { class: "px-6 py-3 text-left text-xs font-medium tracking-wider text-slate-400 uppercase" }, " Status "),
                          b("th", { class: "px-6 py-3 text-left text-xs font-medium tracking-wider text-slate-400 uppercase" }, " Category "),
                          b("th", { class: "px-6 py-3 text-left text-xs font-medium tracking-wider text-slate-400 uppercase" }, " Published "),
                          b("th", { class: "px-6 py-3 text-right text-xs font-medium tracking-wider text-slate-400 uppercase" }, " Actions ")
                        ])
                      ],
                      -1
                      /* CACHED */
                    )),
                    b("tbody", zg, [
                      (ne(!0), se(
                        he,
                        null,
                        dr(o.posts, (i) => (ne(), se("tr", {
                          key: i.ulid,
                          class: "hover:bg-slate-800/50"
                        }, [
                          b("td", qg, [
                            b(
                              "div",
                              Gg,
                              Te(i.title),
                              1
                              /* TEXT */
                            ),
                            b(
                              "div",
                              Jg,
                              Te(i.slug),
                              1
                              /* TEXT */
                            )
                          ]),
                          b("td", Xg, [
                            b(
                              "span",
                              {
                                class: Pe([
                                  o.statusColors[i.status],
                                  "inline-flex rounded-full px-2 text-xs leading-5 font-semibold"
                                ])
                              },
                              Te(i.status),
                              3
                              /* TEXT, CLASS */
                            ),
                            i.isFeatured ? (ne(), se("span", Yg, " Featured ")) : ce("v-if", !0)
                          ]),
                          b(
                            "td",
                            Qg,
                            Te(i.category?.name || "-"),
                            1
                            /* TEXT */
                          ),
                          b(
                            "td",
                            Zg,
                            Te(i.publishedAt ? new Date(
                              i.publishedAt
                            ).toLocaleDateString() : "-"),
                            1
                            /* TEXT */
                          ),
                          b("td", e0, [
                            b("button", {
                              onClick: (l) => o.openEditModal(i),
                              class: "text-indigo-400 hover:text-indigo-300"
                            }, " Edit ", 8, t0),
                            i.status === "draft" ? (ne(), se("button", {
                              key: 0,
                              onClick: (l) => o.publishPost(i),
                              class: "ml-4 text-green-400 hover:text-green-300"
                            }, " Publish ", 8, n0)) : ce("v-if", !0),
                            b("button", {
                              onClick: (l) => o.deletePost(i),
                              class: "ml-4 text-red-400 hover:text-red-300"
                            }, " Delete ", 8, o0)
                          ])
                        ]))),
                        128
                        /* KEYED_FRAGMENT */
                      )),
                      o.posts.length ? ce("v-if", !0) : (ne(), se("tr", s0, [
                        b("td", {
                          colspan: "5",
                          class: "px-6 py-12 text-center"
                        }, [
                          t[24] || (t[24] = b(
                            "p",
                            { class: "text-slate-400" },
                            "No blog posts yet.",
                            -1
                            /* CACHED */
                          )),
                          b("button", {
                            onClick: o.openCreateModal,
                            class: "mt-2 text-indigo-400 hover:text-indigo-300"
                          }, " Create your first post ")
                        ])
                      ]))
                    ])
                  ])
                ])
              ],
              2112
              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
            )),
            ce(" Edit/Create Modal "),
            o.showModal ? (ne(), se("div", r0, [
              b("div", i0, [
                b(
                  "h2",
                  l0,
                  Te(o.editingPost ? "Edit Post" : "Create Post"),
                  1
                  /* TEXT */
                ),
                b(
                  "form",
                  {
                    onSubmit: vr(o.savePost, ["prevent"]),
                    class: "space-y-4"
                  },
                  [
                    b("div", null, [
                      t[26] || (t[26] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Title",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "input",
                        {
                          "onUpdate:modelValue": t[1] || (t[1] = (i) => o.formData.title = i),
                          onInput: o.handleTitleInput,
                          type: "text",
                          required: "",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        544
                        /* NEED_HYDRATION, NEED_PATCH */
                      ), [
                        [Ke, o.formData.title]
                      ])
                    ]),
                    b("div", null, [
                      t[27] || (t[27] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Slug",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "input",
                        {
                          "onUpdate:modelValue": t[2] || (t[2] = (i) => o.formData.slug = i),
                          type: "text",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Ke, o.formData.slug]
                      ])
                    ]),
                    b("div", null, [
                      t[28] || (t[28] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Excerpt",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "textarea",
                        {
                          "onUpdate:modelValue": t[3] || (t[3] = (i) => o.formData.excerpt = i),
                          rows: "2",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Ke, o.formData.excerpt]
                      ])
                    ]),
                    b("div", null, [
                      t[29] || (t[29] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Content",
                        -1
                        /* CACHED */
                      )),
                      De(o.TipTapEditor, {
                        modelValue: o.formData.content,
                        "onUpdate:modelValue": t[4] || (t[4] = (i) => o.formData.content = i),
                        class: "mt-1"
                      }, null, 8, ["modelValue"])
                    ]),
                    b("div", a0, [
                      b("div", null, [
                        t[31] || (t[31] = b(
                          "label",
                          { class: "block text-sm font-medium text-slate-300" },
                          "Category",
                          -1
                          /* CACHED */
                        )),
                        Ne(b(
                          "select",
                          {
                            "onUpdate:modelValue": t[5] || (t[5] = (i) => o.formData.category_id = i),
                            class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                          },
                          [
                            t[30] || (t[30] = b(
                              "option",
                              { value: null },
                              "No category",
                              -1
                              /* CACHED */
                            )),
                            (ne(!0), se(
                              he,
                              null,
                              dr(o.categories, (i) => (ne(), se("option", {
                                key: i.id,
                                value: i.id
                              }, Te(i.name), 9, c0))),
                              128
                              /* KEYED_FRAGMENT */
                            ))
                          ],
                          512
                          /* NEED_PATCH */
                        ), [
                          [Ol, o.formData.category_id]
                        ])
                      ]),
                      b("div", null, [
                        t[33] || (t[33] = b(
                          "label",
                          { class: "block text-sm font-medium text-slate-300" },
                          "Status",
                          -1
                          /* CACHED */
                        )),
                        Ne(b(
                          "select",
                          {
                            "onUpdate:modelValue": t[6] || (t[6] = (i) => o.formData.status = i),
                            class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                          },
                          [...t[32] || (t[32] = [
                            b(
                              "option",
                              { value: "draft" },
                              "Draft",
                              -1
                              /* CACHED */
                            ),
                            b(
                              "option",
                              { value: "published" },
                              "Published",
                              -1
                              /* CACHED */
                            ),
                            b(
                              "option",
                              { value: "archived" },
                              "Archived",
                              -1
                              /* CACHED */
                            )
                          ])],
                          512
                          /* NEED_PATCH */
                        ), [
                          [Ol, o.formData.status]
                        ])
                      ])
                    ]),
                    b("div", u0, [
                      Ne(b(
                        "input",
                        {
                          "onUpdate:modelValue": t[7] || (t[7] = (i) => o.formData.is_featured = i),
                          type: "checkbox",
                          id: "isFeatured",
                          class: "h-4 w-4 rounded border-slate-600 bg-slate-800 text-indigo-600 focus:ring-indigo-500"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Hp, o.formData.is_featured]
                      ]),
                      t[34] || (t[34] = b(
                        "label",
                        {
                          for: "isFeatured",
                          class: "ml-2 text-sm text-slate-300"
                        },
                        "Featured post",
                        -1
                        /* CACHED */
                      ))
                    ]),
                    b("div", d0, [
                      b("div", null, [
                        t[35] || (t[35] = b(
                          "label",
                          { class: "block text-sm font-medium text-slate-300" },
                          "Meta Title",
                          -1
                          /* CACHED */
                        )),
                        Ne(b(
                          "input",
                          {
                            "onUpdate:modelValue": t[8] || (t[8] = (i) => o.formData.meta_title = i),
                            type: "text",
                            class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                          },
                          null,
                          512
                          /* NEED_PATCH */
                        ), [
                          [Ke, o.formData.meta_title]
                        ])
                      ]),
                      b("div", null, [
                        t[36] || (t[36] = b(
                          "label",
                          { class: "block text-sm font-medium text-slate-300" },
                          "Canonical URL",
                          -1
                          /* CACHED */
                        )),
                        Ne(b(
                          "input",
                          {
                            "onUpdate:modelValue": t[9] || (t[9] = (i) => o.formData.canonical_url = i),
                            type: "text",
                            class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                          },
                          null,
                          512
                          /* NEED_PATCH */
                        ), [
                          [Ke, o.formData.canonical_url]
                        ])
                      ])
                    ]),
                    b("div", null, [
                      t[37] || (t[37] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Meta Description",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "textarea",
                        {
                          "onUpdate:modelValue": t[10] || (t[10] = (i) => o.formData.meta_description = i),
                          rows: "2",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Ke, o.formData.meta_description]
                      ])
                    ]),
                    b("div", f0, [
                      b("div", null, [
                        t[38] || (t[38] = b(
                          "label",
                          { class: "block text-sm font-medium text-slate-300" },
                          "Social Title",
                          -1
                          /* CACHED */
                        )),
                        Ne(b(
                          "input",
                          {
                            "onUpdate:modelValue": t[11] || (t[11] = (i) => o.formData.social_title = i),
                            type: "text",
                            class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                          },
                          null,
                          512
                          /* NEED_PATCH */
                        ), [
                          [Ke, o.formData.social_title]
                        ])
                      ]),
                      b("div", null, [
                        t[39] || (t[39] = b(
                          "label",
                          { class: "block text-sm font-medium text-slate-300" },
                          "Social Image URL",
                          -1
                          /* CACHED */
                        )),
                        Ne(b(
                          "input",
                          {
                            "onUpdate:modelValue": t[12] || (t[12] = (i) => o.formData.social_image_url = i),
                            type: "text",
                            class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                          },
                          null,
                          512
                          /* NEED_PATCH */
                        ), [
                          [Ke, o.formData.social_image_url]
                        ])
                      ])
                    ]),
                    b("div", null, [
                      t[40] || (t[40] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Social Description",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "textarea",
                        {
                          "onUpdate:modelValue": t[13] || (t[13] = (i) => o.formData.social_description = i),
                          rows: "2",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Ke, o.formData.social_description]
                      ])
                    ]),
                    b("div", null, [
                      t[41] || (t[41] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "Answer Summary",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "textarea",
                        {
                          "onUpdate:modelValue": t[14] || (t[14] = (i) => o.formData.answer_summary = i),
                          rows: "4",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Ke, o.formData.answer_summary]
                      ])
                    ]),
                    b("div", null, [
                      t[42] || (t[42] = b(
                        "label",
                        { class: "block text-sm font-medium text-slate-300" },
                        "FAQ Items JSON",
                        -1
                        /* CACHED */
                      )),
                      Ne(b(
                        "textarea",
                        {
                          "onUpdate:modelValue": t[15] || (t[15] = (i) => o.formData.faq_items_json = i),
                          rows: "6",
                          class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 font-mono text-sm text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                        },
                        null,
                        512
                        /* NEED_PATCH */
                      ), [
                        [Ke, o.formData.faq_items_json]
                      ]),
                      t[43] || (t[43] = b(
                        "p",
                        { class: "mt-1 text-xs text-slate-500" },
                        [
                          us(" Provide a JSON array like "),
                          b("code", null, '[{"question":"...","answer":"..."}]')
                        ],
                        -1
                        /* CACHED */
                      ))
                    ]),
                    b("div", p0, [
                      b("button", {
                        type: "button",
                        onClick: o.closeModal,
                        class: "rounded-md bg-slate-700 px-4 py-2 text-slate-200 hover:bg-slate-600"
                      }, " Cancel "),
                      b("button", {
                        type: "submit",
                        disabled: o.loading,
                        class: "rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-50"
                      }, Te(o.loading ? "Saving..." : "Save"), 9, h0)
                    ])
                  ],
                  32
                  /* NEED_HYDRATION */
                )
              ])
            ])) : ce("v-if", !0)
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      )) : (ne(), se(
        he,
        { key: 1 },
        [
          ce(" Login Form - Magic Link Flow "),
          b("div", Ag, [
            t[20] || (t[20] = b(
              "h2",
              { class: "mb-2 text-2xl font-bold text-slate-100" },
              "Blog Admin",
              -1
              /* CACHED */
            )),
            t[21] || (t[21] = b(
              "p",
              { class: "mb-6 text-sm text-slate-400" },
              " Sign in with your CC Platform account ",
              -1
              /* CACHED */
            )),
            ce(" Step 1: Email Input "),
            o.loginStep === "email" ? (ne(), se(
              "form",
              {
                key: 0,
                onSubmit: vr(o.handleSendAuthCode, ["prevent"]),
                class: "space-y-4"
              },
              [
                b("div", null, [
                  t[17] || (t[17] = b(
                    "label",
                    { class: "block text-sm font-medium text-slate-300" },
                    "Email address",
                    -1
                    /* CACHED */
                  )),
                  Ne(b(
                    "input",
                    {
                      "onUpdate:modelValue": t[0] || (t[0] = (i) => o.loginForm.email = i),
                      type: "email",
                      required: "",
                      placeholder: "you@example.com",
                      class: "mt-1 block w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100 placeholder-slate-500 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none"
                    },
                    null,
                    512
                    /* NEED_PATCH */
                  ), [
                    [Ke, o.loginForm.email]
                  ])
                ]),
                o.loginError ? (ne(), se(
                  "div",
                  Sg,
                  Te(o.loginError),
                  1
                  /* TEXT */
                )) : ce("v-if", !0),
                b("button", {
                  type: "submit",
                  disabled: o.loginLoading || !o.isValidEmail,
                  class: "w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-50"
                }, Te(o.loginLoading ? "Sending..." : "Send Auth Code"), 9, Lg),
                b("button", {
                  type: "button",
                  onClick: o.goToCodeStep,
                  disabled: !o.isValidEmail,
                  class: "w-full text-sm text-slate-400 hover:text-slate-200 disabled:opacity-50"
                }, " I already have a code ", 8, Dg)
              ],
              32
              /* NEED_HYDRATION */
            )) : o.loginStep === "code" ? (ne(), se(
              he,
              { key: 1 },
              [
                ce(" Step 2: Code Verification "),
                b("div", Mg, [
                  b("div", Ig, [
                    t[18] || (t[18] = us(
                      " We sent a code to ",
                      -1
                      /* CACHED */
                    )),
                    b(
                      "strong",
                      null,
                      Te(o.loginForm.email),
                      1
                      /* TEXT */
                    )
                  ]),
                  b(
                    "form",
                    {
                      onSubmit: vr(o.handleVerifyCode, ["prevent"])
                    },
                    [
                      t[19] || (t[19] = b(
                        "label",
                        { class: "mb-2 block text-sm font-medium text-slate-300" },
                        "Enter 6-digit code",
                        -1
                        /* CACHED */
                      )),
                      b("div", Rg, [
                        (ne(!0), se(
                          he,
                          null,
                          dr(o.verificationCode, (i, l) => Ne((ne(), se("input", {
                            key: l,
                            ref_for: !0,
                            ref: (a) => o.setCodeInputRef(a, l),
                            "onUpdate:modelValue": (a) => o.verificationCode[l] = a,
                            type: "text",
                            inputmode: "numeric",
                            pattern: "[0-9]*",
                            maxlength: "1",
                            disabled: o.loginLoading,
                            class: "h-12 w-10 rounded-md border border-slate-700 bg-slate-900 text-center text-xl font-semibold text-slate-100 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none disabled:bg-slate-800",
                            onInput: (a) => o.handleCodeInput(l, a),
                            onKeydown: (a) => o.handleCodeKeydown(l, a),
                            onPaste: o.handleCodePaste
                          }, null, 40, Pg)), [
                            [Ke, o.verificationCode[l]]
                          ])),
                          128
                          /* KEYED_FRAGMENT */
                        ))
                      ]),
                      o.loginError ? (ne(), se(
                        "div",
                        Vg,
                        Te(o.loginError),
                        1
                        /* TEXT */
                      )) : ce("v-if", !0),
                      b("button", {
                        type: "submit",
                        disabled: o.loginLoading || !o.isCodeComplete,
                        class: "w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 disabled:opacity-50"
                      }, Te(o.loginLoading ? "Verifying..." : "Verify Code"), 9, Hg)
                    ],
                    32
                    /* NEED_HYDRATION */
                  ),
                  b("button", {
                    type: "button",
                    onClick: o.resetToEmail,
                    class: "w-full text-sm text-slate-400 hover:text-slate-200"
                  }, " ← Use different email ")
                ])
              ],
              2112
              /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
            )) : ce("v-if", !0)
          ])
        ],
        2112
        /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
      ))
    ],
    2112
    /* STABLE_FRAGMENT, DEV_ROOT_FRAGMENT */
  );
}
const g0 = /* @__PURE__ */ su(Cg, [["render", m0], ["__file", "/home/ubuntu/web/laravel-cc-blog/resources/js/components/blog/BlogAdmin.vue"]]), v0 = window.location.hostname.includes("localtest.me") ? "https://cc.localtest.me" : "https://app.closedcircuitconsultants.com", Ri = document.querySelector('meta[name="cc-api-url"]')?.content || void 0 || v0, Nr = "cc_blog_admin_tokens", On = {
  getTokens() {
    try {
      const e = localStorage.getItem(Nr);
      return e ? JSON.parse(e) : null;
    } catch {
      return null;
    }
  },
  setTokens(e) {
    localStorage.setItem(Nr, JSON.stringify(e));
  },
  clearTokens() {
    localStorage.removeItem(Nr);
  }
};
async function b0() {
  const e = On.getTokens();
  if (!e?.refreshToken)
    throw new Error("No refresh token available");
  const t = await fetch(`${Ri}/auth/refresh`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest"
    },
    body: JSON.stringify({ refresh_token: e.refreshToken })
  });
  if (!t.ok)
    throw new Error(`Token refresh failed: ${t.status}`);
  const n = await t.json(), o = n.access_token || n.accessToken || n.data?.access_token, s = n.refresh_token || n.refreshToken || n.data?.refresh_token;
  if (!o)
    throw new Error("No access token in refresh response");
  const r = {
    accessToken: o,
    refreshToken: s || e.refreshToken
  };
  return On.setTokens(r), r;
}
const y0 = {
  async request(e, t, n = null, o = !0) {
    const s = On.getTokens(), r = {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest"
    };
    s?.accessToken && (r.Authorization = `Bearer ${s.accessToken}`);
    const i = { method: e, headers: r };
    n !== null && (i.body = JSON.stringify(n));
    const l = await fetch(`${Ri}${t}`, i);
    if (l.status === 401 && o)
      try {
        return await b0(), this.request(e, t, n, !1);
      } catch {
        throw On.clearTokens(), window.dispatchEvent(new CustomEvent("cc:unauthorized")), new Error("Session expired. Please log in again.");
      }
    return l;
  },
  async json(e, t, n = null) {
    const o = await this.request(e, t, n);
    if (!o.ok) {
      const s = await o.text();
      let r = `Request failed (${o.status})`;
      try {
        const i = JSON.parse(s);
        r = i.message || i.error || r;
      } catch {
      }
      throw new Error(r);
    }
    return o.json();
  },
  // Auth
  async requestAuthCode(e) {
    await this.json("POST", "/sendBlogAuthCode", { email: e });
  },
  async loginWithMagicLink(e, t) {
    const n = await this.json("POST", "/authCodeLogin", { identifier: e, authCode: parseInt(t, 10) }), o = n.access_token || n.accessToken || n.data?.access_token, s = n.refresh_token || n.refreshToken || n.data?.refresh_token;
    return o && On.setTokens({ accessToken: o, refreshToken: s }), { accessToken: o, refreshToken: s };
  },
  async getCurrentUser() {
    const e = await this.json("GET", "/v1/users/me");
    return e.data || e;
  },
  // Blog posts
  async listBlogPosts(e = {}) {
    const t = new URLSearchParams(
      Object.fromEntries(
        Object.entries({ status: "all", ...e }).filter(
          ([, o]) => o != null
        )
      )
    ).toString();
    return await this.json("GET", `/v1/blog${t ? "?" + t : ""}`);
  },
  async getBlogCategories() {
    const e = await this.json("GET", "/v1/blog/categories");
    return e.data || e;
  },
  async getBlogPost(e) {
    const t = await this.json("GET", `/v1/blog/${e}`);
    return t.data || t;
  },
  async createBlogPost(e) {
    const t = await this.json("POST", "/v1/blog", e);
    return t.data || t;
  },
  async updateBlogPost(e, t) {
    const n = await this.json("PUT", `/v1/blog/${e}`, t);
    return n.data || n;
  },
  async deleteBlogPost(e) {
    await this.request("DELETE", `/v1/blog/${e}`);
  },
  async publishBlogPost(e) {
    const t = await this.json("POST", `/v1/blog/${e}/publish`);
    return t.data || t;
  },
  async uploadImage(e) {
    const t = await this.json("POST", "/v1/media/signed-storage-url", {
      content_type: e.type
    }), n = await fetch(t.url, {
      method: "PUT",
      headers: { "Content-Type": e.type },
      body: e
    });
    if (!n.ok)
      throw new Error(`Image upload failed: ${n.status}`);
    return await this.json("POST", "/v1/media/upload", { key: t.key }), t.publicUrl;
  }
};
window.ccApiClient = y0;
window.ccTokenProvider = On;
const ta = document.getElementById("blog-admin-app");
ta && (Kp(g0).mount(ta), console.log("[Blog Admin] Mounted with API:", Ri));
