var vi = Object.defineProperty, Pa = (n, e) => {
  let t = {};
  for (var r in n) vi(t, r, {
    get: n[r],
    enumerable: !0
  });
  return vi(t, Symbol.toStringTag, { value: "Module" }), t;
};
function J(n) {
  this.content = n;
}
J.prototype = {
  constructor: J,
  find: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      if (this.content[e] === n) return e;
    return -1;
  },
  // :: (string) → ?any
  // Retrieve the value stored under `key`, or return undefined when
  // no such key exists.
  get: function(n) {
    var e = this.find(n);
    return e == -1 ? void 0 : this.content[e + 1];
  },
  // :: (string, any, ?string) → OrderedMap
  // Create a new map by replacing the value of `key` with a new
  // value, or adding a binding to the end of the map. If `newKey` is
  // given, the key of the binding will be replaced with that key.
  update: function(n, e, t) {
    var r = t && t != n ? this.remove(t) : this, i = r.find(n), s = r.content.slice();
    return i == -1 ? s.push(t || n, e) : (s[i + 1] = e, t && (s[i] = t)), new J(s);
  },
  // :: (string) → OrderedMap
  // Return a map with the given key removed, if it existed.
  remove: function(n) {
    var e = this.find(n);
    if (e == -1) return this;
    var t = this.content.slice();
    return t.splice(e, 2), new J(t);
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the start of the map.
  addToStart: function(n, e) {
    return new J([n, e].concat(this.remove(n).content));
  },
  // :: (string, any) → OrderedMap
  // Add a new key to the end of the map.
  addToEnd: function(n, e) {
    var t = this.remove(n).content.slice();
    return t.push(n, e), new J(t);
  },
  // :: (string, string, any) → OrderedMap
  // Add a key after the given key. If `place` is not found, the new
  // key is added to the end.
  addBefore: function(n, e, t) {
    var r = this.remove(e), i = r.content.slice(), s = r.find(n);
    return i.splice(s == -1 ? i.length : s, 0, e, t), new J(i);
  },
  // :: ((key: string, value: any))
  // Call the given function for each key/value pair in the map, in
  // order.
  forEach: function(n) {
    for (var e = 0; e < this.content.length; e += 2)
      n(this.content[e], this.content[e + 1]);
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by prepending the keys in this map that don't
  // appear in `map` before the keys in `map`.
  prepend: function(n) {
    return n = J.from(n), n.size ? new J(n.content.concat(this.subtract(n).content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a new map by appending the keys in this map that don't
  // appear in `map` after the keys in `map`.
  append: function(n) {
    return n = J.from(n), n.size ? new J(this.subtract(n).content.concat(n.content)) : this;
  },
  // :: (union<Object, OrderedMap>) → OrderedMap
  // Create a map containing all the keys in this map that don't
  // appear in `map`.
  subtract: function(n) {
    var e = this;
    n = J.from(n);
    for (var t = 0; t < n.content.length; t += 2)
      e = e.remove(n.content[t]);
    return e;
  },
  // :: () → Object
  // Turn ordered map into a plain object.
  toObject: function() {
    var n = {};
    return this.forEach(function(e, t) {
      n[e] = t;
    }), n;
  },
  // :: number
  // The amount of keys in this map.
  get size() {
    return this.content.length >> 1;
  }
};
J.from = function(n) {
  if (n instanceof J) return n;
  var e = [];
  if (n) for (var t in n) e.push(t, n[t]);
  return new J(e);
};
function so(n, e, t) {
  for (let r = 0; ; r++) {
    if (r == n.childCount || r == e.childCount)
      return n.childCount == e.childCount ? null : t;
    let i = n.child(r), s = e.child(r);
    if (i == s) {
      t += i.nodeSize;
      continue;
    }
    if (!i.sameMarkup(s))
      return t;
    if (i.isText && i.text != s.text) {
      let o = i.text, l = s.text, a = 0;
      for (; o[a] == l[a]; a++)
        t++;
      return a && a < o.length && a < l.length && ao(o.charCodeAt(a - 1)) && lo(o.charCodeAt(a)) && t--, t;
    }
    if (i.content.size || s.content.size) {
      let o = so(i.content, s.content, t + 1);
      if (o != null)
        return o;
    }
    t += i.nodeSize;
  }
}
function oo(n, e, t, r) {
  for (let i = n.childCount, s = e.childCount; ; ) {
    if (i == 0 || s == 0)
      return i == s ? null : { a: t, b: r };
    let o = n.child(--i), l = e.child(--s), a = o.nodeSize;
    if (o == l) {
      t -= a, r -= a;
      continue;
    }
    if (!o.sameMarkup(l))
      return { a: t, b: r };
    if (o.isText && o.text != l.text) {
      let u = o.text, c = l.text, f = u.length, h = c.length;
      for (; f > 0 && h > 0 && u[f - 1] == c[h - 1]; )
        f--, h--, t--, r--;
      return f && h && f < u.length && ao(u.charCodeAt(f - 1)) && lo(u.charCodeAt(f)) && (t++, r++), { a: t, b: r };
    }
    if (o.content.size || l.content.size) {
      let u = oo(o.content, l.content, t - 1, r - 1);
      if (u)
        return u;
    }
    t -= a, r -= a;
  }
}
function lo(n) {
  return n >= 56320 && n < 57344;
}
function ao(n) {
  return n >= 55296 && n < 56320;
}
class k {
  /**
  @internal
  */
  constructor(e, t) {
    if (this.content = e, this.size = t || 0, t == null)
      for (let r = 0; r < e.length; r++)
        this.size += e[r].nodeSize;
  }
  /**
  Invoke a callback for all descendant nodes between the given two
  positions (relative to start of this fragment). Doesn't descend
  into a node when the callback returns `false`.
  */
  nodesBetween(e, t, r, i = 0, s) {
    for (let o = 0, l = 0; l < t; o++) {
      let a = this.content[o], u = l + a.nodeSize;
      if (u > e && r(a, i + l, s || null, o) !== !1 && a.content.size) {
        let c = l + 1;
        a.nodesBetween(Math.max(0, e - c), Math.min(a.content.size, t - c), r, i + c);
      }
      l = u;
    }
  }
  /**
  Call the given callback for every descendant node. `pos` will be
  relative to the start of the fragment. The callback may return
  `false` to prevent traversal of a given node's children.
  */
  descendants(e) {
    this.nodesBetween(0, this.size, e);
  }
  /**
  Extract the text between `from` and `to`. See the same method on
  [`Node`](https://prosemirror.net/docs/ref/#model.Node.textBetween).
  */
  textBetween(e, t, r, i) {
    let s = "", o = !0;
    return this.nodesBetween(e, t, (l, a) => {
      let u = l.isText ? l.text.slice(Math.max(e, a) - a, t - a) : l.isLeaf ? i ? typeof i == "function" ? i(l) : i : l.type.spec.leafText ? l.type.spec.leafText(l) : "" : "";
      l.isBlock && (l.isLeaf && u || l.isTextblock) && r && (o ? o = !1 : s += r), s += u;
    }, 0), s;
  }
  /**
  Create a new fragment containing the combined content of this
  fragment and the other.
  */
  append(e) {
    if (!e.size)
      return this;
    if (!this.size)
      return e;
    let t = this.lastChild, r = e.firstChild, i = this.content.slice(), s = 0;
    for (t.isText && t.sameMarkup(r) && (i[i.length - 1] = t.withText(t.text + r.text), s = 1); s < e.content.length; s++)
      i.push(e.content[s]);
    return new k(i, this.size + e.size);
  }
  /**
  Cut out the sub-fragment between the two given positions.
  */
  cut(e, t = this.size) {
    if (e == 0 && t == this.size)
      return this;
    let r = [], i = 0;
    if (t > e)
      for (let s = 0, o = 0; o < t; s++) {
        let l = this.content[s], a = o + l.nodeSize;
        a > e && ((o < e || a > t) && (l.isText ? l = l.cut(Math.max(0, e - o), Math.min(l.text.length, t - o)) : l = l.cut(Math.max(0, e - o - 1), Math.min(l.content.size, t - o - 1))), r.push(l), i += l.nodeSize), o = a;
      }
    return new k(r, i);
  }
  /**
  @internal
  */
  cutByIndex(e, t) {
    return e == t ? k.empty : e == 0 && t == this.content.length ? this : new k(this.content.slice(e, t));
  }
  /**
  Create a new fragment in which the node at the given index is
  replaced by the given node.
  */
  replaceChild(e, t) {
    let r = this.content[e];
    if (r == t)
      return this;
    let i = this.content.slice(), s = this.size + t.nodeSize - r.nodeSize;
    return i[e] = t, new k(i, s);
  }
  /**
  Create a new fragment by prepending the given node to this
  fragment.
  */
  addToStart(e) {
    return new k([e].concat(this.content), this.size + e.nodeSize);
  }
  /**
  Create a new fragment by appending the given node to this
  fragment.
  */
  addToEnd(e) {
    return new k(this.content.concat(e), this.size + e.nodeSize);
  }
  /**
  Compare this fragment to another one.
  */
  eq(e) {
    if (this.content.length != e.content.length)
      return !1;
    for (let t = 0; t < this.content.length; t++)
      if (!this.content[t].eq(e.content[t]))
        return !1;
    return !0;
  }
  /**
  The first child of the fragment, or `null` if it is empty.
  */
  get firstChild() {
    return this.content.length ? this.content[0] : null;
  }
  /**
  The last child of the fragment, or `null` if it is empty.
  */
  get lastChild() {
    return this.content.length ? this.content[this.content.length - 1] : null;
  }
  /**
  The number of child nodes in this fragment.
  */
  get childCount() {
    return this.content.length;
  }
  /**
  Get the child node at the given index. Raise an error when the
  index is out of range.
  */
  child(e) {
    let t = this.content[e];
    if (!t)
      throw new RangeError("Index " + e + " out of range for " + this);
    return t;
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content[e] || null;
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    for (let t = 0, r = 0; t < this.content.length; t++) {
      let i = this.content[t];
      e(i, r, t), r += i.nodeSize;
    }
  }
  /**
  Find the first position at which this fragment and another
  fragment differ, or `null` if they are the same.
  */
  findDiffStart(e, t = 0) {
    return so(this, e, t);
  }
  /**
  Find the first position, searching from the end, at which this
  fragment and the given fragment differ, or `null` if they are
  the same. Since this position will not be the same in both
  nodes, an object with two separate positions is returned.
  */
  findDiffEnd(e, t = this.size, r = e.size) {
    return oo(this, e, t, r);
  }
  /**
  Find the index and inner offset corresponding to a given relative
  position in this fragment. The result object will be reused
  (overwritten) the next time the function is called. @internal
  */
  findIndex(e) {
    if (e == 0)
      return on(0, e);
    if (e == this.size)
      return on(this.content.length, e);
    if (e > this.size || e < 0)
      throw new RangeError(`Position ${e} outside of fragment (${this})`);
    for (let t = 0, r = 0; ; t++) {
      let i = this.child(t), s = r + i.nodeSize;
      if (s >= e)
        return s == e ? on(t + 1, s) : on(t, r);
      r = s;
    }
  }
  /**
  Return a debugging string that describes this fragment.
  */
  toString() {
    return "<" + this.toStringInner() + ">";
  }
  /**
  @internal
  */
  toStringInner() {
    return this.content.join(", ");
  }
  /**
  Create a JSON-serializeable representation of this fragment.
  */
  toJSON() {
    return this.content.length ? this.content.map((e) => e.toJSON()) : null;
  }
  /**
  Deserialize a fragment from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return k.empty;
    if (!Array.isArray(t))
      throw new RangeError("Invalid input for Fragment.fromJSON");
    return k.fromArray(t.map(e.nodeFromJSON));
  }
  /**
  Build a fragment from an array of nodes. Ensures that adjacent
  text nodes with the same marks are joined together.
  */
  static fromArray(e) {
    if (!e.length)
      return k.empty;
    let t, r = 0;
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      r += s.nodeSize, i && s.isText && e[i - 1].sameMarkup(s) ? (t || (t = e.slice(0, i)), t[t.length - 1] = s.withText(t[t.length - 1].text + s.text)) : t && t.push(s);
    }
    return new k(t || e, r);
  }
  /**
  Create a fragment from something that can be interpreted as a
  set of nodes. For `null`, it returns the empty fragment. For a
  fragment, the fragment itself. For a node or array of nodes, a
  fragment containing those nodes.
  */
  static from(e) {
    if (!e)
      return k.empty;
    if (e instanceof k)
      return e;
    if (Array.isArray(e))
      return this.fromArray(e);
    if (e.attrs)
      return new k([e], e.nodeSize);
    throw new RangeError("Can not convert " + e + " to a Fragment" + (e.nodesBetween ? " (looks like multiple versions of prosemirror-model were loaded)" : ""));
  }
}
k.empty = new k([], 0);
const Qn = { index: 0, offset: 0 };
function on(n, e) {
  return Qn.index = n, Qn.offset = e, Qn;
}
function Sn(n, e) {
  if (n === e)
    return !0;
  if (!(n && typeof n == "object") || !(e && typeof e == "object"))
    return !1;
  let t = Array.isArray(n);
  if (Array.isArray(e) != t)
    return !1;
  if (t) {
    if (n.length != e.length)
      return !1;
    for (let r = 0; r < n.length; r++)
      if (!Sn(n[r], e[r]))
        return !1;
  } else {
    for (let r in n)
      if (!(r in e) || !Sn(n[r], e[r]))
        return !1;
    for (let r in e)
      if (!(r in n))
        return !1;
  }
  return !0;
}
let z = class dr {
  /**
  @internal
  */
  constructor(e, t) {
    this.type = e, this.attrs = t;
  }
  /**
  Given a set of marks, create a new set which contains this one as
  well, in the right position. If this mark is already in the set,
  the set itself is returned. If any marks that are set to be
  [exclusive](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) with this mark are present,
  those are replaced by this one.
  */
  addToSet(e) {
    let t, r = !1;
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      if (this.eq(s))
        return e;
      if (this.type.excludes(s.type))
        t || (t = e.slice(0, i));
      else {
        if (s.type.excludes(this.type))
          return e;
        !r && s.type.rank > this.type.rank && (t || (t = e.slice(0, i)), t.push(this), r = !0), t && t.push(s);
      }
    }
    return t || (t = e.slice()), r || t.push(this), t;
  }
  /**
  Remove this mark from the given set, returning a new set. If this
  mark is not in the set, the set itself is returned.
  */
  removeFromSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return e.slice(0, t).concat(e.slice(t + 1));
    return e;
  }
  /**
  Test whether this mark is in the given set of marks.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (this.eq(e[t]))
        return !0;
    return !1;
  }
  /**
  Test whether this mark has the same type and attributes as
  another mark.
  */
  eq(e) {
    return this == e || this.type == e.type && Sn(this.attrs, e.attrs);
  }
  /**
  Convert this mark to a JSON-serializeable representation.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return e;
  }
  /**
  Deserialize a mark from JSON.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Mark.fromJSON");
    let r = e.marks[t.type];
    if (!r)
      throw new RangeError(`There is no mark type ${t.type} in this schema`);
    return r.create(t.attrs);
  }
  /**
  Test whether two sets of marks are identical.
  */
  static sameSet(e, t) {
    if (e == t)
      return !0;
    if (e.length != t.length)
      return !1;
    for (let r = 0; r < e.length; r++)
      if (!e[r].eq(t[r]))
        return !1;
    return !0;
  }
  /**
  Create a properly sorted mark set from null, a single mark, or an
  unsorted array of marks.
  */
  static setFrom(e) {
    if (!e || Array.isArray(e) && e.length == 0)
      return dr.none;
    if (e instanceof dr)
      return [e];
    let t = e.slice();
    return t.sort((r, i) => r.type.rank - i.type.rank), t;
  }
};
z.none = [];
class Wt extends Error {
}
class x {
  /**
  Create a slice. When specifying a non-zero open depth, you must
  make sure that there are nodes of at least that depth at the
  appropriate side of the fragment—i.e. if the fragment is an
  empty paragraph node, `openStart` and `openEnd` can't be greater
  than 1.
  
  It is not necessary for the content of open nodes to conform to
  the schema's content constraints, though it should be a valid
  start/end/middle for such a node, depending on which sides are
  open.
  */
  constructor(e, t, r) {
    this.content = e, this.openStart = t, this.openEnd = r;
  }
  /**
  The size this slice would add when inserted into a document.
  */
  get size() {
    return this.content.size - this.openStart - this.openEnd;
  }
  /**
  @internal
  */
  insertAt(e, t) {
    let r = uo(this.content, e + this.openStart, t, this.openStart + 1, this.openEnd + 1);
    return r && new x(r, this.openStart, this.openEnd);
  }
  /**
  @internal
  */
  removeBetween(e, t) {
    return new x(co(this.content, e + this.openStart, t + this.openStart), this.openStart, this.openEnd);
  }
  /**
  Tests whether this slice is equal to another slice.
  */
  eq(e) {
    return this.content.eq(e.content) && this.openStart == e.openStart && this.openEnd == e.openEnd;
  }
  /**
  @internal
  */
  toString() {
    return this.content + "(" + this.openStart + "," + this.openEnd + ")";
  }
  /**
  Convert a slice to a JSON-serializable representation.
  */
  toJSON() {
    if (!this.content.size)
      return null;
    let e = { content: this.content.toJSON() };
    return this.openStart > 0 && (e.openStart = this.openStart), this.openEnd > 0 && (e.openEnd = this.openEnd), e;
  }
  /**
  Deserialize a slice from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      return x.empty;
    let r = t.openStart || 0, i = t.openEnd || 0;
    if (typeof r != "number" || typeof i != "number")
      throw new RangeError("Invalid input for Slice.fromJSON");
    return new x(k.fromJSON(e, t.content), r, i);
  }
  /**
  Create a slice from a fragment by taking the maximum possible
  open value on both side of the fragment.
  */
  static maxOpen(e, t = !0) {
    let r = 0, i = 0;
    for (let s = e.firstChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.firstChild)
      r++;
    for (let s = e.lastChild; s && !s.isLeaf && (t || !s.type.spec.isolating); s = s.lastChild)
      i++;
    return new x(e, r, i);
  }
}
x.empty = new x(k.empty, 0, 0);
function co(n, e, t) {
  let { index: r, offset: i } = n.findIndex(e), s = n.maybeChild(r), { index: o, offset: l } = n.findIndex(t);
  if (i == e || s.isText) {
    if (l != t && !n.child(o).isText)
      throw new RangeError("Removing non-flat range");
    return n.cut(0, e).append(n.cut(t));
  }
  if (r != o)
    throw new RangeError("Removing non-flat range");
  return n.replaceChild(r, s.copy(co(s.content, e - i - 1, t - i - 1)));
}
function uo(n, e, t, r, i, s) {
  let { index: o, offset: l } = n.findIndex(e), a = n.maybeChild(o);
  if (l == e || a.isText)
    return s && r <= 0 && i <= 0 && !s.canReplace(o, o, t) ? null : n.cut(0, e).append(t).append(n.cut(e));
  let u = uo(a.content, e - l - 1, t, o == 0 ? r - 1 : 0, o == n.childCount - 1 ? i - 1 : 0, a);
  return u && n.replaceChild(o, a.copy(u));
}
function za(n, e, t) {
  if (t.openStart > n.depth)
    throw new Wt("Inserted content deeper than insertion position");
  if (n.depth - t.openStart != e.depth - t.openEnd)
    throw new Wt("Inconsistent open depths");
  return fo(n, e, t, 0);
}
function fo(n, e, t, r) {
  let i = n.index(r), s = n.node(r);
  if (i == e.index(r) && r < n.depth - t.openStart) {
    let o = fo(n, e, t, r + 1);
    return s.copy(s.content.replaceChild(i, o));
  } else if (t.content.size)
    if (!t.openStart && !t.openEnd && n.depth == r && e.depth == r) {
      let o = n.parent, l = o.content;
      return Je(o, l.cut(0, n.parentOffset).append(t.content).append(l.cut(e.parentOffset)));
    } else {
      let { start: o, end: l } = $a(t, n);
      return Je(s, po(n, o, l, e, r));
    }
  else return Je(s, Cn(n, e, r));
}
function ho(n, e) {
  if (!e.type.compatibleContent(n.type))
    throw new Wt("Cannot join " + e.type.name + " onto " + n.type.name);
}
function pr(n, e, t) {
  let r = n.node(t);
  return ho(r, e.node(t)), r;
}
function Ke(n, e) {
  let t = e.length - 1;
  t >= 0 && n.isText && n.sameMarkup(e[t]) ? e[t] = n.withText(e[t].text + n.text) : e.push(n);
}
function Pt(n, e, t, r) {
  let i = (e || n).node(t), s = 0, o = e ? e.index(t) : i.childCount;
  n && (s = n.index(t), n.depth > t ? s++ : n.textOffset && (Ke(n.nodeAfter, r), s++));
  for (let l = s; l < o; l++)
    Ke(i.child(l), r);
  e && e.depth == t && e.textOffset && Ke(e.nodeBefore, r);
}
function Je(n, e) {
  if (!n.type.validContent(e))
    throw new Wt("Invalid content for node " + n.type.name);
  return n.copy(e);
}
function po(n, e, t, r, i) {
  let s = n.depth > i && pr(n, e, i + 1), o = r.depth > i && pr(t, r, i + 1), l = [];
  return Pt(null, n, i, l), s && o && e.index(i) == t.index(i) ? (ho(s, o), Ke(Je(s, po(n, e, t, r, i + 1)), l)) : (s && Ke(Je(s, Cn(n, e, i + 1)), l), Pt(e, t, i, l), o && Ke(Je(o, Cn(t, r, i + 1)), l)), Pt(r, null, i, l), new k(l);
}
function Cn(n, e, t) {
  let r = [];
  if (Pt(null, n, t, r), n.depth > t) {
    let i = pr(n, e, t + 1);
    Ke(Je(i, Cn(n, e, t + 1)), r);
  }
  return Pt(e, null, t, r), new k(r);
}
function $a(n, e) {
  let t = e.depth - n.openStart, i = e.node(t).copy(n.content);
  for (let s = t - 1; s >= 0; s--)
    i = e.node(s).copy(k.from(i));
  return {
    start: i.resolveNoCache(n.openStart + t),
    end: i.resolveNoCache(i.content.size - n.openEnd - t)
  };
}
class jt {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.path = t, this.parentOffset = r, this.depth = t.length / 3 - 1;
  }
  /**
  @internal
  */
  resolveDepth(e) {
    return e == null ? this.depth : e < 0 ? this.depth + e : e;
  }
  /**
  The parent node that the position points into. Note that even if
  a position points into a text node, that node is not considered
  the parent—text nodes are ‘flat’ in this model, and have no content.
  */
  get parent() {
    return this.node(this.depth);
  }
  /**
  The root node in which the position was resolved.
  */
  get doc() {
    return this.node(0);
  }
  /**
  The ancestor node at the given level. `p.node(p.depth)` is the
  same as `p.parent`.
  */
  node(e) {
    return this.path[this.resolveDepth(e) * 3];
  }
  /**
  The index into the ancestor at the given level. If this points
  at the 3rd node in the 2nd paragraph on the top level, for
  example, `p.index(0)` is 1 and `p.index(1)` is 2.
  */
  index(e) {
    return this.path[this.resolveDepth(e) * 3 + 1];
  }
  /**
  The index pointing after this position into the ancestor at the
  given level.
  */
  indexAfter(e) {
    return e = this.resolveDepth(e), this.index(e) + (e == this.depth && !this.textOffset ? 0 : 1);
  }
  /**
  The (absolute) position at the start of the node at the given
  level.
  */
  start(e) {
    return e = this.resolveDepth(e), e == 0 ? 0 : this.path[e * 3 - 1] + 1;
  }
  /**
  The (absolute) position at the end of the node at the given
  level.
  */
  end(e) {
    return e = this.resolveDepth(e), this.start(e) + this.node(e).content.size;
  }
  /**
  The (absolute) position directly before the wrapping node at the
  given level, or, when `depth` is `this.depth + 1`, the original
  position.
  */
  before(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position before the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1];
  }
  /**
  The (absolute) position directly after the wrapping node at the
  given level, or the original position when `depth` is `this.depth + 1`.
  */
  after(e) {
    if (e = this.resolveDepth(e), !e)
      throw new RangeError("There is no position after the top-level node");
    return e == this.depth + 1 ? this.pos : this.path[e * 3 - 1] + this.path[e * 3].nodeSize;
  }
  /**
  When this position points into a text node, this returns the
  distance between the position and the start of the text node.
  Will be zero for positions that point between nodes.
  */
  get textOffset() {
    return this.pos - this.path[this.path.length - 1];
  }
  /**
  Get the node directly after the position, if any. If the position
  points into a text node, only the part of that node after the
  position is returned.
  */
  get nodeAfter() {
    let e = this.parent, t = this.index(this.depth);
    if (t == e.childCount)
      return null;
    let r = this.pos - this.path[this.path.length - 1], i = e.child(t);
    return r ? e.child(t).cut(r) : i;
  }
  /**
  Get the node directly before the position, if any. If the
  position points into a text node, only the part of that node
  before the position is returned.
  */
  get nodeBefore() {
    let e = this.index(this.depth), t = this.pos - this.path[this.path.length - 1];
    return t ? this.parent.child(e).cut(0, t) : e == 0 ? null : this.parent.child(e - 1);
  }
  /**
  Get the position at the given index in the parent node at the
  given depth (which defaults to `this.depth`).
  */
  posAtIndex(e, t) {
    t = this.resolveDepth(t);
    let r = this.path[t * 3], i = t == 0 ? 0 : this.path[t * 3 - 1] + 1;
    for (let s = 0; s < e; s++)
      i += r.child(s).nodeSize;
    return i;
  }
  /**
  Get the marks at this position, factoring in the surrounding
  marks' [`inclusive`](https://prosemirror.net/docs/ref/#model.MarkSpec.inclusive) property. If the
  position is at the start of a non-empty node, the marks of the
  node after it (if any) are returned.
  */
  marks() {
    let e = this.parent, t = this.index();
    if (e.content.size == 0)
      return z.none;
    if (this.textOffset)
      return e.child(t).marks;
    let r = e.maybeChild(t - 1), i = e.maybeChild(t);
    if (!r) {
      let l = r;
      r = i, i = l;
    }
    let s = r.marks;
    for (var o = 0; o < s.length; o++)
      s[o].type.spec.inclusive === !1 && (!i || !s[o].isInSet(i.marks)) && (s = s[o--].removeFromSet(s));
    return s;
  }
  /**
  Get the marks after the current position, if any, except those
  that are non-inclusive and not present at position `$end`. This
  is mostly useful for getting the set of marks to preserve after a
  deletion. Will return `null` if this position is at the end of
  its parent node or its parent node isn't a textblock (in which
  case no marks should be preserved).
  */
  marksAcross(e) {
    let t = this.parent.maybeChild(this.index());
    if (!t || !t.isInline)
      return null;
    let r = t.marks, i = e.parent.maybeChild(e.index());
    for (var s = 0; s < r.length; s++)
      r[s].type.spec.inclusive === !1 && (!i || !r[s].isInSet(i.marks)) && (r = r[s--].removeFromSet(r));
    return r;
  }
  /**
  The depth up to which this position and the given (non-resolved)
  position share the same parent nodes.
  */
  sharedDepth(e) {
    for (let t = this.depth; t > 0; t--)
      if (this.start(t) <= e && this.end(t) >= e)
        return t;
    return 0;
  }
  /**
  Returns a range based on the place where this position and the
  given position diverge around block content. If both point into
  the same textblock, for example, a range around that textblock
  will be returned. If they point into different blocks, the range
  around those blocks in their shared ancestor is returned. You can
  pass in an optional predicate that will be called with a parent
  node to see if a range into that parent is acceptable.
  */
  blockRange(e = this, t) {
    if (e.pos < this.pos)
      return e.blockRange(this);
    for (let r = this.depth - (this.parent.inlineContent || this.pos == e.pos ? 1 : 0); r >= 0; r--)
      if (e.pos <= this.end(r) && (!t || t(this.node(r))))
        return new Mn(this, e, r);
    return null;
  }
  /**
  Query whether the given position shares the same parent node.
  */
  sameParent(e) {
    return this.pos - this.parentOffset == e.pos - e.parentOffset;
  }
  /**
  Return the greater of this and the given position.
  */
  max(e) {
    return e.pos > this.pos ? e : this;
  }
  /**
  Return the smaller of this and the given position.
  */
  min(e) {
    return e.pos < this.pos ? e : this;
  }
  /**
  @internal
  */
  toString() {
    let e = "";
    for (let t = 1; t <= this.depth; t++)
      e += (e ? "/" : "") + this.node(t).type.name + "_" + this.index(t - 1);
    return e + ":" + this.parentOffset;
  }
  /**
  @internal
  */
  static resolve(e, t) {
    if (!(t >= 0 && t <= e.content.size))
      throw new RangeError("Position " + t + " out of range");
    let r = [], i = 0, s = t;
    for (let o = e; ; ) {
      let { index: l, offset: a } = o.content.findIndex(s), u = s - a;
      if (r.push(o, l, i + a), !u || (o = o.child(l), o.isText))
        break;
      s = u - 1, i += a + 1;
    }
    return new jt(t, r, s);
  }
  /**
  @internal
  */
  static resolveCached(e, t) {
    let r = Ti.get(e);
    if (r)
      for (let s = 0; s < r.elts.length; s++) {
        let o = r.elts[s];
        if (o.pos == t)
          return o;
      }
    else
      Ti.set(e, r = new Ba());
    let i = r.elts[r.i] = jt.resolve(e, t);
    return r.i = (r.i + 1) % La, i;
  }
}
class Ba {
  constructor() {
    this.elts = [], this.i = 0;
  }
}
const La = 12, Ti = /* @__PURE__ */ new WeakMap();
class Mn {
  /**
  Construct a node range. `$from` and `$to` should point into the
  same node until at least the given `depth`, since a node range
  denotes an adjacent set of nodes in a single parent node.
  */
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.depth = r;
  }
  /**
  The position at the start of the range.
  */
  get start() {
    return this.$from.before(this.depth + 1);
  }
  /**
  The position at the end of the range.
  */
  get end() {
    return this.$to.after(this.depth + 1);
  }
  /**
  The parent node that the range points into.
  */
  get parent() {
    return this.$from.node(this.depth);
  }
  /**
  The start index of the range in the parent node.
  */
  get startIndex() {
    return this.$from.index(this.depth);
  }
  /**
  The end index of the range in the parent node.
  */
  get endIndex() {
    return this.$to.indexAfter(this.depth);
  }
}
const Fa = /* @__PURE__ */ Object.create(null);
let Ue = class mr {
  /**
  @internal
  */
  constructor(e, t, r, i = z.none) {
    this.type = e, this.attrs = t, this.marks = i, this.content = r || k.empty;
  }
  /**
  The array of this node's child nodes.
  */
  get children() {
    return this.content.content;
  }
  /**
  The size of this node, as defined by the integer-based [indexing
  scheme](https://prosemirror.net/docs/guide/#doc.indexing). For text nodes, this is the
  amount of characters. For other leaf nodes, it is one. For
  non-leaf nodes, it is the size of the content plus two (the
  start and end token).
  */
  get nodeSize() {
    return this.isLeaf ? 1 : 2 + this.content.size;
  }
  /**
  The number of children that the node has.
  */
  get childCount() {
    return this.content.childCount;
  }
  /**
  Get the child node at the given index. Raises an error when the
  index is out of range.
  */
  child(e) {
    return this.content.child(e);
  }
  /**
  Get the child node at the given index, if it exists.
  */
  maybeChild(e) {
    return this.content.maybeChild(e);
  }
  /**
  Call `f` for every child node, passing the node, its offset
  into this parent node, and its index.
  */
  forEach(e) {
    this.content.forEach(e);
  }
  /**
  Invoke a callback for all descendant nodes recursively overlapping
  the given two positions that are relative to start of this
  node's content. This includes all ancestors of the nodes
  containing the two positions. The callback is invoked with the
  node, its position relative to the original node (method receiver),
  its parent node, and its child index. When the callback returns
  false for a given node, that node's children will not be
  recursed over. The last parameter can be used to specify a
  starting position to count from.
  */
  nodesBetween(e, t, r, i = 0) {
    this.content.nodesBetween(e, t, r, i, this);
  }
  /**
  Call the given callback for every descendant node. Doesn't
  descend into a node when the callback returns `false`.
  */
  descendants(e) {
    this.nodesBetween(0, this.content.size, e);
  }
  /**
  Concatenates all the text nodes found in this fragment and its
  children.
  */
  get textContent() {
    return this.isLeaf && this.type.spec.leafText ? this.type.spec.leafText(this) : this.textBetween(0, this.content.size, "");
  }
  /**
  Get all text between positions `from` and `to`. When
  `blockSeparator` is given, it will be inserted to separate text
  from different block nodes. If `leafText` is given, it'll be
  inserted for every non-text leaf node encountered, otherwise
  [`leafText`](https://prosemirror.net/docs/ref/#model.NodeSpec.leafText) will be used.
  */
  textBetween(e, t, r, i) {
    return this.content.textBetween(e, t, r, i);
  }
  /**
  Returns this node's first child, or `null` if there are no
  children.
  */
  get firstChild() {
    return this.content.firstChild;
  }
  /**
  Returns this node's last child, or `null` if there are no
  children.
  */
  get lastChild() {
    return this.content.lastChild;
  }
  /**
  Test whether two nodes represent the same piece of document.
  */
  eq(e) {
    return this == e || this.sameMarkup(e) && this.content.eq(e.content);
  }
  /**
  Compare the markup (type, attributes, and marks) of this node to
  those of another. Returns `true` if both have the same markup.
  */
  sameMarkup(e) {
    return this.hasMarkup(e.type, e.attrs, e.marks);
  }
  /**
  Check whether this node's markup correspond to the given type,
  attributes, and marks.
  */
  hasMarkup(e, t, r) {
    return this.type == e && Sn(this.attrs, t || e.defaultAttrs || Fa) && z.sameSet(this.marks, r || z.none);
  }
  /**
  Create a new node with the same markup as this node, containing
  the given content (or empty, if no content is given).
  */
  copy(e = null) {
    return e == this.content ? this : new mr(this.type, this.attrs, e, this.marks);
  }
  /**
  Create a copy of this node, with the given set of marks instead
  of the node's own marks.
  */
  mark(e) {
    return e == this.marks ? this : new mr(this.type, this.attrs, this.content, e);
  }
  /**
  Create a copy of this node with only the content between the
  given positions. If `to` is not given, it defaults to the end of
  the node.
  */
  cut(e, t = this.content.size) {
    return e == 0 && t == this.content.size ? this : this.copy(this.content.cut(e, t));
  }
  /**
  Cut out the part of the document between the given positions, and
  return it as a `Slice` object.
  */
  slice(e, t = this.content.size, r = !1) {
    if (e == t)
      return x.empty;
    let i = this.resolve(e), s = this.resolve(t), o = r ? 0 : i.sharedDepth(t), l = i.start(o), u = i.node(o).content.cut(i.pos - l, s.pos - l);
    return new x(u, i.depth - o, s.depth - o);
  }
  /**
  Replace the part of the document between the given positions with
  the given slice. The slice must 'fit', meaning its open sides
  must be able to connect to the surrounding content, and its
  content nodes must be valid children for the node they are placed
  into. If any of this is violated, an error of type
  [`ReplaceError`](https://prosemirror.net/docs/ref/#model.ReplaceError) is thrown.
  */
  replace(e, t, r) {
    return za(this.resolve(e), this.resolve(t), r);
  }
  /**
  Find the node directly after the given position.
  */
  nodeAt(e) {
    for (let t = this; ; ) {
      let { index: r, offset: i } = t.content.findIndex(e);
      if (t = t.maybeChild(r), !t)
        return null;
      if (i == e || t.isText)
        return t;
      e -= i + 1;
    }
  }
  /**
  Find the (direct) child node after the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childAfter(e) {
    let { index: t, offset: r } = this.content.findIndex(e);
    return { node: this.content.maybeChild(t), index: t, offset: r };
  }
  /**
  Find the (direct) child node before the given offset, if any,
  and return it along with its index and offset relative to this
  node.
  */
  childBefore(e) {
    if (e == 0)
      return { node: null, index: 0, offset: 0 };
    let { index: t, offset: r } = this.content.findIndex(e);
    if (r < e)
      return { node: this.content.child(t), index: t, offset: r };
    let i = this.content.child(t - 1);
    return { node: i, index: t - 1, offset: r - i.nodeSize };
  }
  /**
  Resolve the given position in the document, returning an
  [object](https://prosemirror.net/docs/ref/#model.ResolvedPos) with information about its context.
  */
  resolve(e) {
    return jt.resolveCached(this, e);
  }
  /**
  @internal
  */
  resolveNoCache(e) {
    return jt.resolve(this, e);
  }
  /**
  Test whether a given mark or mark type occurs in this document
  between the two given positions.
  */
  rangeHasMark(e, t, r) {
    let i = !1;
    return t > e && this.nodesBetween(e, t, (s) => (r.isInSet(s.marks) && (i = !0), !i)), i;
  }
  /**
  True when this is a block (non-inline node)
  */
  get isBlock() {
    return this.type.isBlock;
  }
  /**
  True when this is a textblock node, a block node with inline
  content.
  */
  get isTextblock() {
    return this.type.isTextblock;
  }
  /**
  True when this node allows inline content.
  */
  get inlineContent() {
    return this.type.inlineContent;
  }
  /**
  True when this is an inline node (a text node or a node that can
  appear among text).
  */
  get isInline() {
    return this.type.isInline;
  }
  /**
  True when this is a text node.
  */
  get isText() {
    return this.type.isText;
  }
  /**
  True when this is a leaf node.
  */
  get isLeaf() {
    return this.type.isLeaf;
  }
  /**
  True when this is an atom, i.e. when it does not have directly
  editable content. This is usually the same as `isLeaf`, but can
  be configured with the [`atom` property](https://prosemirror.net/docs/ref/#model.NodeSpec.atom)
  on a node's spec (typically used when the node is displayed as
  an uneditable [node view](https://prosemirror.net/docs/ref/#view.NodeView)).
  */
  get isAtom() {
    return this.type.isAtom;
  }
  /**
  Return a string representation of this node for debugging
  purposes.
  */
  toString() {
    if (this.type.spec.toDebugString)
      return this.type.spec.toDebugString(this);
    let e = this.type.name;
    return this.content.size && (e += "(" + this.content.toStringInner() + ")"), mo(this.marks, e);
  }
  /**
  Get the content match in this node at the given index.
  */
  contentMatchAt(e) {
    let t = this.type.contentMatch.matchFragment(this.content, 0, e);
    if (!t)
      throw new Error("Called contentMatchAt on a node with invalid content");
    return t;
  }
  /**
  Test whether replacing the range between `from` and `to` (by
  child index) with the given replacement fragment (which defaults
  to the empty fragment) would leave the node's content valid. You
  can optionally pass `start` and `end` indices into the
  replacement fragment.
  */
  canReplace(e, t, r = k.empty, i = 0, s = r.childCount) {
    let o = this.contentMatchAt(e).matchFragment(r, i, s), l = o && o.matchFragment(this.content, t);
    if (!l || !l.validEnd)
      return !1;
    for (let a = i; a < s; a++)
      if (!this.type.allowsMarks(r.child(a).marks))
        return !1;
    return !0;
  }
  /**
  Test whether replacing the range `from` to `to` (by index) with
  a node of the given type would leave the node's content valid.
  */
  canReplaceWith(e, t, r, i) {
    if (i && !this.type.allowsMarks(i))
      return !1;
    let s = this.contentMatchAt(e).matchType(r), o = s && s.matchFragment(this.content, t);
    return o ? o.validEnd : !1;
  }
  /**
  Test whether the given node's content could be appended to this
  node. If that node is empty, this will only return true if there
  is at least one node type that can appear in both nodes (to avoid
  merging completely incompatible nodes).
  */
  canAppend(e) {
    return e.content.size ? this.canReplace(this.childCount, this.childCount, e.content) : this.type.compatibleContent(e.type);
  }
  /**
  Check whether this node and its descendants conform to the
  schema, and raise an exception when they do not.
  */
  check() {
    this.type.checkContent(this.content), Ni(this.type.attrs, this.attrs, "node", this.type.name);
    let e = z.none;
    for (let t = 0; t < this.marks.length; t++) {
      let r = this.marks[t];
      Ni(r.type.attrs, r.attrs, "mark", r.type.name), e = r.addToSet(e);
    }
    if (!z.sameSet(e, this.marks))
      throw new RangeError(`Invalid collection of marks for node ${this.type.name}: ${this.marks.map((t) => t.type.name)}`);
    this.content.forEach((t) => t.check());
  }
  /**
  Return a JSON-serializeable representation of this node.
  */
  toJSON() {
    let e = { type: this.type.name };
    for (let t in this.attrs) {
      e.attrs = this.attrs;
      break;
    }
    return this.content.size && (e.content = this.content.toJSON()), this.marks.length && (e.marks = this.marks.map((t) => t.toJSON())), e;
  }
  /**
  Deserialize a node from its JSON representation.
  */
  static fromJSON(e, t) {
    if (!t)
      throw new RangeError("Invalid input for Node.fromJSON");
    let r;
    if (t.marks) {
      if (!Array.isArray(t.marks))
        throw new RangeError("Invalid mark data for Node.fromJSON");
      r = t.marks.map(e.markFromJSON);
    }
    if (t.type == "text") {
      if (typeof t.text != "string")
        throw new RangeError("Invalid text node in JSON");
      return e.text(t.text, r);
    }
    let i = k.fromJSON(e, t.content);
    return e.nodeType(t.type).create(t.attrs, i, r);
  }
};
Ue.prototype.text = void 0;
const Ei = (() => {
  let { stack: n } = new Error("/");
  if (!n || !/\n\s*at\s/.test(n))
    return (t) => t;
  let e = /* @__PURE__ */ Object.create(null);
  return (t) => (e[t], t);
})();
class vn extends Ue {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    if (super(e, t, null, i), !r)
      throw new RangeError("Empty text nodes are not allowed");
    this.text = r;
  }
  toString() {
    return this.type.spec.toDebugString ? this.type.spec.toDebugString(this) : mo(this.marks, JSON.stringify(this.text));
  }
  get textContent() {
    return this.text;
  }
  textBetween(e, t) {
    return Ei(this.text.slice(e, t));
  }
  get nodeSize() {
    return this.text.length;
  }
  mark(e) {
    return e == this.marks ? this : new vn(this.type, this.attrs, this.text, e);
  }
  withText(e) {
    return e == this.text ? this : new vn(this.type, this.attrs, e, this.marks);
  }
  cut(e = 0, t = this.text.length) {
    return e == 0 && t == this.text.length ? this : this.withText(Ei(this.text.slice(e, t)));
  }
  eq(e) {
    return this.sameMarkup(e) && this.text == e.text;
  }
  toJSON() {
    let e = super.toJSON();
    return e.text = this.text, e;
  }
}
function mo(n, e) {
  for (let t = n.length - 1; t >= 0; t--)
    e = n[t].type.name + "(" + e + ")";
  return e;
}
function Ni(n, e, t, r) {
  for (let i in e)
    if (!(i in n))
      throw new RangeError(`Unsupported attribute ${i} for ${t} of type ${r}`);
  for (let i in n)
    n[i].validate && n[i].validate(e[i]);
}
class Ze {
  /**
  @internal
  */
  constructor(e) {
    this.validEnd = e, this.next = [], this.wrapCache = [];
  }
  /**
  @internal
  */
  static parse(e, t) {
    let r = new Va(e, t);
    if (r.next == null)
      return Ze.empty;
    let i = go(r);
    r.next && r.err("Unexpected trailing text");
    let s = Ja(Ka(i));
    return Ua(s, r), s;
  }
  /**
  Match a node type, returning a match after that node if
  successful.
  */
  matchType(e) {
    for (let t = 0; t < this.next.length; t++)
      if (this.next[t].type == e)
        return this.next[t].next;
    return null;
  }
  /**
  Try to match a fragment. Returns the resulting match when
  successful.
  */
  matchFragment(e, t = 0, r = e.childCount) {
    let i = this;
    for (let s = t; i && s < r; s++)
      i = i.matchType(e.child(s).type);
    return i;
  }
  /**
  @internal
  */
  get inlineContent() {
    return this.next.length != 0 && this.next[0].type.isInline;
  }
  /**
  Get the first matching node type at this match position that can
  be generated.
  */
  get defaultType() {
    for (let e = 0; e < this.next.length; e++) {
      let { type: t } = this.next[e];
      if (!(t.isText || t.hasRequiredAttrs()))
        return t;
    }
    return null;
  }
  /**
  @internal
  */
  compatible(e) {
    for (let t = 0; t < this.next.length; t++)
      for (let r = 0; r < e.next.length; r++)
        if (this.next[t].type == e.next[r].type)
          return !0;
    return !1;
  }
  /**
  Try to match the given fragment, and if that fails, see if it can
  be made to match by inserting nodes in front of it. When
  successful, return a fragment of inserted nodes (which may be
  empty if nothing had to be inserted). When `toEnd` is true, only
  return a fragment if the resulting match goes to the end of the
  content expression.
  */
  fillBefore(e, t = !1, r = 0) {
    let i = [this];
    function s(o, l) {
      let a = o.matchFragment(e, r);
      if (a && (!t || a.validEnd))
        return k.from(l.map((u) => u.createAndFill()));
      for (let u = 0; u < o.next.length; u++) {
        let { type: c, next: f } = o.next[u];
        if (!(c.isText || c.hasRequiredAttrs()) && i.indexOf(f) == -1) {
          i.push(f);
          let h = s(f, l.concat(c));
          if (h)
            return h;
        }
      }
      return null;
    }
    return s(this, []);
  }
  /**
  Find a set of wrapping node types that would allow a node of the
  given type to appear at this position. The result may be empty
  (when it fits directly) and will be null when no such wrapping
  exists.
  */
  findWrapping(e) {
    for (let r = 0; r < this.wrapCache.length; r += 2)
      if (this.wrapCache[r] == e)
        return this.wrapCache[r + 1];
    let t = this.computeWrapping(e);
    return this.wrapCache.push(e, t), t;
  }
  /**
  @internal
  */
  computeWrapping(e) {
    let t = /* @__PURE__ */ Object.create(null), r = [{ match: this, type: null, via: null }];
    for (; r.length; ) {
      let i = r.shift(), s = i.match;
      if (s.matchType(e)) {
        let o = [];
        for (let l = i; l.type; l = l.via)
          o.push(l.type);
        return o.reverse();
      }
      for (let o = 0; o < s.next.length; o++) {
        let { type: l, next: a } = s.next[o];
        !l.isLeaf && !l.hasRequiredAttrs() && !(l.name in t) && (!i.type || a.validEnd) && (r.push({ match: l.contentMatch, type: l, via: i }), t[l.name] = !0);
      }
    }
    return null;
  }
  /**
  The number of outgoing edges this node has in the finite
  automaton that describes the content expression.
  */
  get edgeCount() {
    return this.next.length;
  }
  /**
  Get the _n_​th outgoing edge from this node in the finite
  automaton that describes the content expression.
  */
  edge(e) {
    if (e >= this.next.length)
      throw new RangeError(`There's no ${e}th edge in this content match`);
    return this.next[e];
  }
  /**
  @internal
  */
  toString() {
    let e = [];
    function t(r) {
      e.push(r);
      for (let i = 0; i < r.next.length; i++)
        e.indexOf(r.next[i].next) == -1 && t(r.next[i].next);
    }
    return t(this), e.map((r, i) => {
      let s = i + (r.validEnd ? "*" : " ") + " ";
      for (let o = 0; o < r.next.length; o++)
        s += (o ? ", " : "") + r.next[o].type.name + "->" + e.indexOf(r.next[o].next);
      return s;
    }).join(`
`);
  }
}
Ze.empty = new Ze(!0);
class Va {
  constructor(e, t) {
    this.string = e, this.nodeTypes = t, this.inline = null, this.pos = 0, this.tokens = e.split(/\s*(?=\b|\W|$)/), this.tokens[this.tokens.length - 1] == "" && this.tokens.pop(), this.tokens[0] == "" && this.tokens.shift();
  }
  get next() {
    return this.tokens[this.pos];
  }
  eat(e) {
    return this.next == e && (this.pos++ || !0);
  }
  err(e) {
    throw new SyntaxError(e + " (in content expression '" + this.string + "')");
  }
}
function go(n) {
  let e = [];
  do
    e.push(Wa(n));
  while (n.eat("|"));
  return e.length == 1 ? e[0] : { type: "choice", exprs: e };
}
function Wa(n) {
  let e = [];
  do
    e.push(ja(n));
  while (n.next && n.next != ")" && n.next != "|");
  return e.length == 1 ? e[0] : { type: "seq", exprs: e };
}
function ja(n) {
  let e = qa(n);
  for (; ; )
    if (n.eat("+"))
      e = { type: "plus", expr: e };
    else if (n.eat("*"))
      e = { type: "star", expr: e };
    else if (n.eat("?"))
      e = { type: "opt", expr: e };
    else if (n.eat("{"))
      e = Ha(n, e);
    else
      break;
  return e;
}
function Oi(n) {
  /\D/.test(n.next) && n.err("Expected number, got '" + n.next + "'");
  let e = Number(n.next);
  return n.pos++, e;
}
function Ha(n, e) {
  let t = Oi(n), r = t;
  return n.eat(",") && (n.next != "}" ? r = Oi(n) : r = -1), n.eat("}") || n.err("Unclosed braced range"), { type: "range", min: t, max: r, expr: e };
}
function _a(n, e) {
  let t = n.nodeTypes, r = t[e];
  if (r)
    return [r];
  let i = [];
  for (let s in t) {
    let o = t[s];
    o.isInGroup(e) && i.push(o);
  }
  return i.length == 0 && n.err("No node type or group '" + e + "' found"), i;
}
function qa(n) {
  if (n.eat("(")) {
    let e = go(n);
    return n.eat(")") || n.err("Missing closing paren"), e;
  } else if (/\W/.test(n.next))
    n.err("Unexpected token '" + n.next + "'");
  else {
    let e = _a(n, n.next).map((t) => (n.inline == null ? n.inline = t.isInline : n.inline != t.isInline && n.err("Mixing inline and block content"), { type: "name", value: t }));
    return n.pos++, e.length == 1 ? e[0] : { type: "choice", exprs: e };
  }
}
function Ka(n) {
  let e = [[]];
  return i(s(n, 0), t()), e;
  function t() {
    return e.push([]) - 1;
  }
  function r(o, l, a) {
    let u = { term: a, to: l };
    return e[o].push(u), u;
  }
  function i(o, l) {
    o.forEach((a) => a.to = l);
  }
  function s(o, l) {
    if (o.type == "choice")
      return o.exprs.reduce((a, u) => a.concat(s(u, l)), []);
    if (o.type == "seq")
      for (let a = 0; ; a++) {
        let u = s(o.exprs[a], l);
        if (a == o.exprs.length - 1)
          return u;
        i(u, l = t());
      }
    else if (o.type == "star") {
      let a = t();
      return r(l, a), i(s(o.expr, a), a), [r(a)];
    } else if (o.type == "plus") {
      let a = t();
      return i(s(o.expr, l), a), i(s(o.expr, a), a), [r(a)];
    } else {
      if (o.type == "opt")
        return [r(l)].concat(s(o.expr, l));
      if (o.type == "range") {
        let a = l;
        for (let u = 0; u < o.min; u++) {
          let c = t();
          i(s(o.expr, a), c), a = c;
        }
        if (o.max == -1)
          i(s(o.expr, a), a);
        else
          for (let u = o.min; u < o.max; u++) {
            let c = t();
            r(a, c), i(s(o.expr, a), c), a = c;
          }
        return [r(a)];
      } else {
        if (o.type == "name")
          return [r(l, void 0, o.value)];
        throw new Error("Unknown expr type");
      }
    }
  }
}
function yo(n, e) {
  return e - n;
}
function Ai(n, e) {
  let t = [];
  return r(e), t.sort(yo);
  function r(i) {
    let s = n[i];
    if (s.length == 1 && !s[0].term)
      return r(s[0].to);
    t.push(i);
    for (let o = 0; o < s.length; o++) {
      let { term: l, to: a } = s[o];
      !l && t.indexOf(a) == -1 && r(a);
    }
  }
}
function Ja(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return t(Ai(n, 0));
  function t(r) {
    let i = [];
    r.forEach((o) => {
      n[o].forEach(({ term: l, to: a }) => {
        if (!l)
          return;
        let u;
        for (let c = 0; c < i.length; c++)
          i[c][0] == l && (u = i[c][1]);
        Ai(n, a).forEach((c) => {
          u || i.push([l, u = []]), u.indexOf(c) == -1 && u.push(c);
        });
      });
    });
    let s = e[r.join(",")] = new Ze(r.indexOf(n.length - 1) > -1);
    for (let o = 0; o < i.length; o++) {
      let l = i[o][1].sort(yo);
      s.next.push({ type: i[o][0], next: e[l.join(",")] || t(l) });
    }
    return s;
  }
}
function Ua(n, e) {
  for (let t = 0, r = [n]; t < r.length; t++) {
    let i = r[t], s = !i.validEnd, o = [];
    for (let l = 0; l < i.next.length; l++) {
      let { type: a, next: u } = i.next[l];
      o.push(a.name), s && !(a.isText || a.hasRequiredAttrs()) && (s = !1), r.indexOf(u) == -1 && r.push(u);
    }
    s && e.err("Only non-generatable nodes (" + o.join(", ") + ") in a required position (see https://prosemirror.net/docs/guide/#generatable)");
  }
}
function ko(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n) {
    let r = n[t];
    if (!r.hasDefault)
      return null;
    e[t] = r.default;
  }
  return e;
}
function bo(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  for (let r in n) {
    let i = n[r], s = e && e[r];
    if (s === void 0)
      if (i.hasDefault)
        s = i.default;
      else
        throw new RangeError("No value supplied for attribute " + r);
    else i.validate && i.validate(s);
    t[r] = s;
  }
  return t;
}
function xo(n, e) {
  let t = /* @__PURE__ */ Object.create(null);
  if (e)
    for (let r in e)
      t[r] = new Ya(n, r, e[r]);
  return t;
}
let Ri = class wo {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.name = e, this.schema = t, this.spec = r, this.markSet = null, this.groups = r.group ? r.group.split(" ") : [], this.attrs = xo(e, r.attrs), this.defaultAttrs = ko(this.attrs), this.contentMatch = null, this.inlineContent = null, this.isBlock = !(r.inline || e == "text"), this.isText = e == "text";
  }
  /**
  True if this is an inline type.
  */
  get isInline() {
    return !this.isBlock;
  }
  /**
  True if this is a textblock type, a block that contains inline
  content.
  */
  get isTextblock() {
    return this.isBlock && this.inlineContent;
  }
  /**
  True for node types that allow no content.
  */
  get isLeaf() {
    return this.contentMatch == Ze.empty;
  }
  /**
  True when this node is an atom, i.e. when it does not have
  directly editable content.
  */
  get isAtom() {
    return this.isLeaf || !!this.spec.atom;
  }
  /**
  Return true when this node type is part of the given
  [group](https://prosemirror.net/docs/ref/#model.NodeSpec.group).
  */
  isInGroup(e) {
    return this.groups.indexOf(e) > -1;
  }
  /**
  The node type's [whitespace](https://prosemirror.net/docs/ref/#model.NodeSpec.whitespace) option.
  */
  get whitespace() {
    return this.spec.whitespace || (this.spec.code ? "pre" : "normal");
  }
  /**
  Tells you whether this node type has any required attributes.
  */
  hasRequiredAttrs() {
    for (let e in this.attrs)
      if (this.attrs[e].isRequired)
        return !0;
    return !1;
  }
  /**
  Indicates whether this node allows some of the same content as
  the given node type.
  */
  compatibleContent(e) {
    return this == e || this.contentMatch.compatible(e.contentMatch);
  }
  /**
  @internal
  */
  computeAttrs(e) {
    return !e && this.defaultAttrs ? this.defaultAttrs : bo(this.attrs, e);
  }
  /**
  Create a `Node` of this type. The given attributes are
  checked and defaulted (you can pass `null` to use the type's
  defaults entirely, if no required attributes exist). `content`
  may be a `Fragment`, a node, an array of nodes, or
  `null`. Similarly `marks` may be `null` to default to the empty
  set of marks.
  */
  create(e = null, t, r) {
    if (this.isText)
      throw new Error("NodeType.create can't construct text nodes");
    return new Ue(this, this.computeAttrs(e), k.from(t), z.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but check the given content
  against the node type's content restrictions, and throw an error
  if it doesn't match.
  */
  createChecked(e = null, t, r) {
    return t = k.from(t), this.checkContent(t), new Ue(this, this.computeAttrs(e), t, z.setFrom(r));
  }
  /**
  Like [`create`](https://prosemirror.net/docs/ref/#model.NodeType.create), but see if it is
  necessary to add nodes to the start or end of the given fragment
  to make it fit the node. If no fitting wrapping can be found,
  return null. Note that, due to the fact that required nodes can
  always be created, this will always succeed if you pass null or
  `Fragment.empty` as content.
  */
  createAndFill(e = null, t, r) {
    if (e = this.computeAttrs(e), t = k.from(t), t.size) {
      let o = this.contentMatch.fillBefore(t);
      if (!o)
        return null;
      t = o.append(t);
    }
    let i = this.contentMatch.matchFragment(t), s = i && i.fillBefore(k.empty, !0);
    return s ? new Ue(this, e, t.append(s), z.setFrom(r)) : null;
  }
  /**
  Returns true if the given fragment is valid content for this node
  type.
  */
  validContent(e) {
    let t = this.contentMatch.matchFragment(e);
    if (!t || !t.validEnd)
      return !1;
    for (let r = 0; r < e.childCount; r++)
      if (!this.allowsMarks(e.child(r).marks))
        return !1;
    return !0;
  }
  /**
  Throws a RangeError if the given fragment is not valid content for this
  node type.
  @internal
  */
  checkContent(e) {
    if (!this.validContent(e))
      throw new RangeError(`Invalid content for node ${this.name}: ${e.toString().slice(0, 50)}`);
  }
  /**
  @internal no longer useful, but called by old prosemirror-view versions
  */
  checkAttrs(e) {
  }
  /**
  Check whether the given mark type is allowed in this node.
  */
  allowsMarkType(e) {
    return this.markSet == null || this.markSet.indexOf(e) > -1;
  }
  /**
  Test whether the given set of marks are allowed in this node.
  */
  allowsMarks(e) {
    if (this.markSet == null)
      return !0;
    for (let t = 0; t < e.length; t++)
      if (!this.allowsMarkType(e[t].type))
        return !1;
    return !0;
  }
  /**
  Removes the marks that are not allowed in this node from the given set.
  */
  allowedMarks(e) {
    if (this.markSet == null)
      return e;
    let t;
    for (let r = 0; r < e.length; r++)
      this.allowsMarkType(e[r].type) ? t && t.push(e[r]) : t || (t = e.slice(0, r));
    return t ? t.length ? t : z.none : e;
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null);
    e.forEach((s, o) => r[s] = new wo(s, t, o));
    let i = t.spec.topNode || "doc";
    if (!r[i])
      throw new RangeError("Schema is missing its top node type ('" + i + "')");
    if (!r.text)
      throw new RangeError("Every schema needs a 'text' type");
    for (let s in r.text.attrs)
      throw new RangeError("The text node type should not have attributes");
    return r;
  }
};
function Ga(n, e, t) {
  let r = t.split("|");
  return (i) => {
    let s = i === null ? "null" : typeof i;
    if (r.indexOf(s) < 0)
      throw new RangeError(`Expected value of type ${r} for attribute ${e} on type ${n}, got ${s}`);
  };
}
class Ya {
  constructor(e, t, r) {
    this.hasDefault = Object.prototype.hasOwnProperty.call(r, "default"), this.default = r.default, this.validate = typeof r.validate == "string" ? Ga(e, t, r.validate) : r.validate;
  }
  get isRequired() {
    return !this.hasDefault;
  }
}
class Ln {
  /**
  @internal
  */
  constructor(e, t, r, i) {
    this.name = e, this.rank = t, this.schema = r, this.spec = i, this.attrs = xo(e, i.attrs), this.excluded = null;
    let s = ko(this.attrs);
    this.instance = s ? new z(this, s) : null;
  }
  /**
  Create a mark of this type. `attrs` may be `null` or an object
  containing only some of the mark's attributes. The others, if
  they have defaults, will be added.
  */
  create(e = null) {
    return !e && this.instance ? this.instance : new z(this, bo(this.attrs, e));
  }
  /**
  @internal
  */
  static compile(e, t) {
    let r = /* @__PURE__ */ Object.create(null), i = 0;
    return e.forEach((s, o) => r[s] = new Ln(s, i++, t, o)), r;
  }
  /**
  When there is a mark of this type in the given set, a new set
  without it is returned. Otherwise, the input set is returned.
  */
  removeFromSet(e) {
    for (var t = 0; t < e.length; t++)
      e[t].type == this && (e = e.slice(0, t).concat(e.slice(t + 1)), t--);
    return e;
  }
  /**
  Tests whether there is a mark of this type in the given set.
  */
  isInSet(e) {
    for (let t = 0; t < e.length; t++)
      if (e[t].type == this)
        return e[t];
  }
  /**
  Queries whether a given mark type is
  [excluded](https://prosemirror.net/docs/ref/#model.MarkSpec.excludes) by this one.
  */
  excludes(e) {
    return this.excluded.indexOf(e) > -1;
  }
}
class gn {
  /**
  Construct a schema from a schema [specification](https://prosemirror.net/docs/ref/#model.SchemaSpec).
  */
  constructor(e) {
    this.linebreakReplacement = null, this.cached = /* @__PURE__ */ Object.create(null);
    let t = this.spec = {};
    for (let i in e)
      t[i] = e[i];
    t.nodes = J.from(e.nodes), t.marks = J.from(e.marks || {}), this.nodes = Ri.compile(this.spec.nodes, this), this.marks = Ln.compile(this.spec.marks, this);
    let r = /* @__PURE__ */ Object.create(null);
    for (let i in this.nodes) {
      if (i in this.marks)
        throw new RangeError(i + " can not be both a node and a mark");
      let s = this.nodes[i], o = s.spec.content || "", l = s.spec.marks;
      if (s.contentMatch = r[o] || (r[o] = Ze.parse(o, this.nodes)), s.inlineContent = s.contentMatch.inlineContent, s.spec.linebreakReplacement) {
        if (this.linebreakReplacement)
          throw new RangeError("Multiple linebreak nodes defined");
        if (!s.isInline || !s.isLeaf)
          throw new RangeError("Linebreak replacement nodes must be inline leaf nodes");
        this.linebreakReplacement = s;
      }
      s.markSet = l == "_" ? null : l ? Di(this, l.split(" ")) : l == "" || !s.inlineContent ? [] : null;
    }
    for (let i in this.marks) {
      let s = this.marks[i], o = s.spec.excludes;
      s.excluded = o == null ? [s] : o == "" ? [] : Di(this, o.split(" "));
    }
    this.nodeFromJSON = (i) => Ue.fromJSON(this, i), this.markFromJSON = (i) => z.fromJSON(this, i), this.topNodeType = this.nodes[this.spec.topNode || "doc"], this.cached.wrappings = /* @__PURE__ */ Object.create(null);
  }
  /**
  Create a node in this schema. The `type` may be a string or a
  `NodeType` instance. Attributes will be extended with defaults,
  `content` may be a `Fragment`, `null`, a `Node`, or an array of
  nodes.
  */
  node(e, t = null, r, i) {
    if (typeof e == "string")
      e = this.nodeType(e);
    else if (e instanceof Ri) {
      if (e.schema != this)
        throw new RangeError("Node type from different schema used (" + e.name + ")");
    } else throw new RangeError("Invalid node type: " + e);
    return e.createChecked(t, r, i);
  }
  /**
  Create a text node in the schema. Empty text nodes are not
  allowed.
  */
  text(e, t) {
    let r = this.nodes.text;
    return new vn(r, r.defaultAttrs, e, z.setFrom(t));
  }
  /**
  Create a mark with the given type and attributes.
  */
  mark(e, t) {
    return typeof e == "string" && (e = this.marks[e]), e.create(t);
  }
  /**
  @internal
  */
  nodeType(e) {
    let t = this.nodes[e];
    if (!t)
      throw new RangeError("Unknown node type: " + e);
    return t;
  }
}
function Di(n, e) {
  let t = [];
  for (let r = 0; r < e.length; r++) {
    let i = e[r], s = n.marks[i], o = s;
    if (s)
      t.push(s);
    else
      for (let l in n.marks) {
        let a = n.marks[l];
        (i == "_" || a.spec.group && a.spec.group.split(" ").indexOf(i) > -1) && t.push(o = a);
      }
    if (!o)
      throw new SyntaxError("Unknown mark type: '" + e[r] + "'");
  }
  return t;
}
function Za(n) {
  return n.tag != null;
}
function Xa(n) {
  return n.style != null;
}
let zt = class gr {
  /**
  Create a parser that targets the given schema, using the given
  parsing rules.
  */
  constructor(e, t) {
    this.schema = e, this.rules = t, this.tags = [], this.styles = [];
    let r = this.matchedStyles = [];
    t.forEach((i) => {
      if (Za(i))
        this.tags.push(i);
      else if (Xa(i)) {
        let s = /[^=]*/.exec(i.style)[0];
        r.indexOf(s) < 0 && r.push(s), this.styles.push(i);
      }
    }), this.normalizeLists = !this.tags.some((i) => {
      if (!/^(ul|ol)\b/.test(i.tag) || !i.node)
        return !1;
      let s = e.nodes[i.node];
      return s.contentMatch.matchType(s);
    });
  }
  /**
  Parse a document from the content of a DOM node.
  */
  parse(e, t = {}) {
    let r = new Pi(this, t, !1);
    return r.addAll(e, z.none, t.from, t.to), r.finish();
  }
  /**
  Parses the content of the given DOM node, like
  [`parse`](https://prosemirror.net/docs/ref/#model.DOMParser.parse), and takes the same set of
  options. But unlike that method, which produces a whole node,
  this one returns a slice that is open at the sides, meaning that
  the schema constraints aren't applied to the start of nodes to
  the left of the input and the end of nodes at the end.
  */
  parseSlice(e, t = {}) {
    let r = new Pi(this, t, !0);
    return r.addAll(e, z.none, t.from, t.to), x.maxOpen(r.finish());
  }
  /**
  @internal
  */
  matchTag(e, t, r) {
    for (let i = r ? this.tags.indexOf(r) + 1 : 0; i < this.tags.length; i++) {
      let s = this.tags[i];
      if (tc(e, s.tag) && (s.namespace === void 0 || e.namespaceURI == s.namespace) && (!s.context || t.matchesContext(s.context))) {
        if (s.getAttrs) {
          let o = s.getAttrs(e);
          if (o === !1)
            continue;
          s.attrs = o || void 0;
        }
        return s;
      }
    }
  }
  /**
  @internal
  */
  matchStyle(e, t, r, i) {
    for (let s = i ? this.styles.indexOf(i) + 1 : 0; s < this.styles.length; s++) {
      let o = this.styles[s], l = o.style;
      if (!(l.indexOf(e) != 0 || o.context && !r.matchesContext(o.context) || // Test that the style string either precisely matches the prop,
      // or has an '=' sign after the prop, followed by the given
      // value.
      l.length > e.length && (l.charCodeAt(e.length) != 61 || l.slice(e.length + 1) != t))) {
        if (o.getAttrs) {
          let a = o.getAttrs(t);
          if (a === !1)
            continue;
          o.attrs = a || void 0;
        }
        return o;
      }
    }
  }
  /**
  @internal
  */
  static schemaRules(e) {
    let t = [];
    function r(i) {
      let s = i.priority == null ? 50 : i.priority, o = 0;
      for (; o < t.length; o++) {
        let l = t[o];
        if ((l.priority == null ? 50 : l.priority) < s)
          break;
      }
      t.splice(o, 0, i);
    }
    for (let i in e.marks) {
      let s = e.marks[i].spec.parseDOM;
      s && s.forEach((o) => {
        r(o = zi(o)), o.mark || o.ignore || o.clearMark || (o.mark = i);
      });
    }
    for (let i in e.nodes) {
      let s = e.nodes[i].spec.parseDOM;
      s && s.forEach((o) => {
        r(o = zi(o)), o.node || o.ignore || o.mark || (o.node = i);
      });
    }
    return t;
  }
  /**
  Construct a DOM parser using the parsing rules listed in a
  schema's [node specs](https://prosemirror.net/docs/ref/#model.NodeSpec.parseDOM), reordered by
  [priority](https://prosemirror.net/docs/ref/#model.GenericParseRule.priority).
  */
  static fromSchema(e) {
    return e.cached.domParser || (e.cached.domParser = new gr(e, gr.schemaRules(e)));
  }
};
const So = {
  address: !0,
  article: !0,
  aside: !0,
  blockquote: !0,
  body: !0,
  canvas: !0,
  dd: !0,
  div: !0,
  dl: !0,
  fieldset: !0,
  figcaption: !0,
  figure: !0,
  footer: !0,
  form: !0,
  h1: !0,
  h2: !0,
  h3: !0,
  h4: !0,
  h5: !0,
  h6: !0,
  header: !0,
  hgroup: !0,
  hr: !0,
  li: !0,
  noscript: !0,
  ol: !0,
  output: !0,
  p: !0,
  pre: !0,
  section: !0,
  table: !0,
  tfoot: !0,
  ul: !0
}, Qa = {
  head: !0,
  noscript: !0,
  object: !0,
  script: !0,
  style: !0,
  title: !0
}, Co = { ol: !0, ul: !0 }, Ht = 1, yr = 2, $t = 4;
function Ii(n, e, t) {
  return e != null ? (e ? Ht : 0) | (e === "full" ? yr : 0) : n && n.whitespace == "pre" ? Ht | yr : t & ~$t;
}
class ln {
  constructor(e, t, r, i, s, o) {
    this.type = e, this.attrs = t, this.marks = r, this.solid = i, this.options = o, this.content = [], this.activeMarks = z.none, this.match = s || (o & $t ? null : e.contentMatch);
  }
  findWrapping(e) {
    if (!this.match) {
      if (!this.type)
        return [];
      let t = this.type.contentMatch.fillBefore(k.from(e));
      if (t)
        this.match = this.type.contentMatch.matchFragment(t);
      else {
        let r = this.type.contentMatch, i;
        return (i = r.findWrapping(e.type)) ? (this.match = r, i) : null;
      }
    }
    return this.match.findWrapping(e.type);
  }
  finish(e) {
    if (!(this.options & Ht)) {
      let r = this.content[this.content.length - 1], i;
      if (r && r.isText && (i = /[ \t\r\n\u000c]+$/.exec(r.text))) {
        let s = r;
        r.text.length == i[0].length ? this.content.pop() : this.content[this.content.length - 1] = s.withText(s.text.slice(0, s.text.length - i[0].length));
      }
    }
    let t = k.from(this.content);
    return !e && this.match && (t = t.append(this.match.fillBefore(k.empty, !0))), this.type ? this.type.create(this.attrs, t, this.marks) : t;
  }
  inlineContext(e) {
    return this.type ? this.type.inlineContent : this.content.length ? this.content[0].isInline : e.parentNode && !So.hasOwnProperty(e.parentNode.nodeName.toLowerCase());
  }
}
class Pi {
  constructor(e, t, r) {
    this.parser = e, this.options = t, this.isOpen = r, this.open = 0, this.localPreserveWS = !1;
    let i = t.topNode, s, o = Ii(null, t.preserveWhitespace, 0) | (r ? $t : 0);
    i ? s = new ln(i.type, i.attrs, z.none, !0, t.topMatch || i.type.contentMatch, o) : r ? s = new ln(null, null, z.none, !0, null, o) : s = new ln(e.schema.topNodeType, null, z.none, !0, null, o), this.nodes = [s], this.find = t.findPositions, this.needsBlock = !1;
  }
  get top() {
    return this.nodes[this.open];
  }
  // Add a DOM node to the content. Text is inserted as text node,
  // otherwise, the node is passed to `addElement` or, if it has a
  // `style` attribute, `addElementWithStyles`.
  addDOM(e, t) {
    e.nodeType == 3 ? this.addTextNode(e, t) : e.nodeType == 1 && this.addElement(e, t);
  }
  addTextNode(e, t) {
    let r = e.nodeValue, i = this.top, s = i.options & yr ? "full" : this.localPreserveWS || (i.options & Ht) > 0, { schema: o } = this.parser;
    if (s === "full" || i.inlineContext(e) || /[^ \t\r\n\u000c]/.test(r)) {
      if (s)
        if (s === "full")
          r = r.replace(/\r\n?/g, `
`);
        else if (o.linebreakReplacement && /[\r\n]/.test(r) && this.top.findWrapping(o.linebreakReplacement.create())) {
          let l = r.split(/\r?\n|\r/);
          for (let a = 0; a < l.length; a++)
            a && this.insertNode(o.linebreakReplacement.create(), t, !0), l[a] && this.insertNode(o.text(l[a]), t, !/\S/.test(l[a]));
          r = "";
        } else
          r = r.replace(/\r?\n|\r/g, " ");
      else if (r = r.replace(/[ \t\r\n\u000c]+/g, " "), /^[ \t\r\n\u000c]/.test(r) && this.open == this.nodes.length - 1) {
        let l = i.content[i.content.length - 1], a = e.previousSibling;
        (!l || a && a.nodeName == "BR" || l.isText && /[ \t\r\n\u000c]$/.test(l.text)) && (r = r.slice(1));
      }
      r && this.insertNode(o.text(r), t, !/\S/.test(r)), this.findInText(e);
    } else
      this.findInside(e);
  }
  // Try to find a handler for the given tag and use that to parse. If
  // none is found, the element's content nodes are added directly.
  addElement(e, t, r) {
    let i = this.localPreserveWS, s = this.top;
    (e.tagName == "PRE" || /pre/.test(e.style && e.style.whiteSpace)) && (this.localPreserveWS = !0);
    let o = e.nodeName.toLowerCase(), l;
    Co.hasOwnProperty(o) && this.parser.normalizeLists && ec(e);
    let a = this.options.ruleFromNode && this.options.ruleFromNode(e) || (l = this.parser.matchTag(e, this, r));
    e: if (a ? a.ignore : Qa.hasOwnProperty(o))
      this.findInside(e), this.ignoreFallback(e, t);
    else if (!a || a.skip || a.closeParent) {
      a && a.closeParent ? this.open = Math.max(0, this.open - 1) : a && a.skip.nodeType && (e = a.skip);
      let u, c = this.needsBlock;
      if (So.hasOwnProperty(o))
        s.content.length && s.content[0].isInline && this.open && (this.open--, s = this.top), u = !0, s.type || (this.needsBlock = !0);
      else if (!e.firstChild) {
        this.leafFallback(e, t);
        break e;
      }
      let f = a && a.skip ? t : this.readStyles(e, t);
      f && this.addAll(e, f), u && this.sync(s), this.needsBlock = c;
    } else {
      let u = this.readStyles(e, t);
      u && this.addElementByRule(e, a, u, a.consuming === !1 ? l : void 0);
    }
    this.localPreserveWS = i;
  }
  // Called for leaf DOM nodes that would otherwise be ignored
  leafFallback(e, t) {
    e.nodeName == "BR" && this.top.type && this.top.type.inlineContent && this.addTextNode(e.ownerDocument.createTextNode(`
`), t);
  }
  // Called for ignored nodes
  ignoreFallback(e, t) {
    e.nodeName == "BR" && (!this.top.type || !this.top.type.inlineContent) && this.findPlace(this.parser.schema.text("-"), t, !0);
  }
  // Run any style parser associated with the node's styles. Either
  // return an updated array of marks, or null to indicate some of the
  // styles had a rule with `ignore` set.
  readStyles(e, t) {
    let r = e.style;
    if (r && r.length)
      for (let i = 0; i < this.parser.matchedStyles.length; i++) {
        let s = this.parser.matchedStyles[i], o = r.getPropertyValue(s);
        if (o)
          for (let l = void 0; ; ) {
            let a = this.parser.matchStyle(s, o, this, l);
            if (!a)
              break;
            if (a.ignore)
              return null;
            if (a.clearMark ? t = t.filter((u) => !a.clearMark(u)) : t = t.concat(this.parser.schema.marks[a.mark].create(a.attrs)), a.consuming === !1)
              l = a;
            else
              break;
          }
      }
    return t;
  }
  // Look up a handler for the given node. If none are found, return
  // false. Otherwise, apply it, use its return value to drive the way
  // the node's content is wrapped, and return true.
  addElementByRule(e, t, r, i) {
    let s, o;
    if (t.node)
      if (o = this.parser.schema.nodes[t.node], o.isLeaf)
        this.insertNode(o.create(t.attrs), r, e.nodeName == "BR") || this.leafFallback(e, r);
      else {
        let a = this.enter(o, t.attrs || null, r, t.preserveWhitespace);
        a && (s = !0, r = a);
      }
    else {
      let a = this.parser.schema.marks[t.mark];
      r = r.concat(a.create(t.attrs));
    }
    let l = this.top;
    if (o && o.isLeaf)
      this.findInside(e);
    else if (i)
      this.addElement(e, r, i);
    else if (t.getContent)
      this.findInside(e), t.getContent(e, this.parser.schema).forEach((a) => this.insertNode(a, r, !1));
    else {
      let a = e;
      typeof t.contentElement == "string" ? a = e.querySelector(t.contentElement) : typeof t.contentElement == "function" ? a = t.contentElement(e) : t.contentElement && (a = t.contentElement), this.findAround(e, a, !0), this.addAll(a, r), this.findAround(e, a, !1);
    }
    s && this.sync(l) && this.open--;
  }
  // Add all child nodes between `startIndex` and `endIndex` (or the
  // whole node, if not given). If `sync` is passed, use it to
  // synchronize after every block element.
  addAll(e, t, r, i) {
    let s = r || 0;
    for (let o = r ? e.childNodes[r] : e.firstChild, l = i == null ? null : e.childNodes[i]; o != l; o = o.nextSibling, ++s)
      this.findAtPoint(e, s), this.addDOM(o, t);
    this.findAtPoint(e, s);
  }
  // Try to find a way to fit the given node type into the current
  // context. May add intermediate wrappers and/or leave non-solid
  // nodes that we're in.
  findPlace(e, t, r) {
    let i, s;
    for (let o = this.open, l = 0; o >= 0; o--) {
      let a = this.nodes[o], u = a.findWrapping(e);
      if (u && (!i || i.length > u.length + l) && (i = u, s = a, !u.length))
        break;
      if (a.solid) {
        if (r)
          break;
        l += 2;
      }
    }
    if (!i)
      return null;
    this.sync(s);
    for (let o = 0; o < i.length; o++)
      t = this.enterInner(i[o], null, t, !1);
    return t;
  }
  // Try to insert the given node, adjusting the context when needed.
  insertNode(e, t, r) {
    if (e.isInline && this.needsBlock && !this.top.type) {
      let s = this.textblockFromContext();
      s && (t = this.enterInner(s, null, t));
    }
    let i = this.findPlace(e, t, r);
    if (i) {
      this.closeExtra();
      let s = this.top;
      s.match && (s.match = s.match.matchType(e.type));
      let o = z.none;
      for (let l of i.concat(e.marks))
        (s.type ? s.type.allowsMarkType(l.type) : $i(l.type, e.type)) && (o = l.addToSet(o));
      return s.content.push(e.mark(o)), !0;
    }
    return !1;
  }
  // Try to start a node of the given type, adjusting the context when
  // necessary.
  enter(e, t, r, i) {
    let s = this.findPlace(e.create(t), r, !1);
    return s && (s = this.enterInner(e, t, r, !0, i)), s;
  }
  // Open a node of the given type
  enterInner(e, t, r, i = !1, s) {
    this.closeExtra();
    let o = this.top;
    o.match = o.match && o.match.matchType(e);
    let l = Ii(e, s, o.options);
    o.options & $t && o.content.length == 0 && (l |= $t);
    let a = z.none;
    return r = r.filter((u) => (o.type ? o.type.allowsMarkType(u.type) : $i(u.type, e)) ? (a = u.addToSet(a), !1) : !0), this.nodes.push(new ln(e, t, a, i, null, l)), this.open++, r;
  }
  // Make sure all nodes above this.open are finished and added to
  // their parents
  closeExtra(e = !1) {
    let t = this.nodes.length - 1;
    if (t > this.open) {
      for (; t > this.open; t--)
        this.nodes[t - 1].content.push(this.nodes[t].finish(e));
      this.nodes.length = this.open + 1;
    }
  }
  finish() {
    return this.open = 0, this.closeExtra(this.isOpen), this.nodes[0].finish(!!(this.isOpen || this.options.topOpen));
  }
  sync(e) {
    for (let t = this.open; t >= 0; t--) {
      if (this.nodes[t] == e)
        return this.open = t, !0;
      this.localPreserveWS && (this.nodes[t].options |= Ht);
    }
    return !1;
  }
  get currentPos() {
    this.closeExtra();
    let e = 0;
    for (let t = this.open; t >= 0; t--) {
      let r = this.nodes[t].content;
      for (let i = r.length - 1; i >= 0; i--)
        e += r[i].nodeSize;
      t && e++;
    }
    return e;
  }
  findAtPoint(e, t) {
    if (this.find)
      for (let r = 0; r < this.find.length; r++)
        this.find[r].node == e && this.find[r].offset == t && (this.find[r].pos = this.currentPos);
  }
  findInside(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].pos == null && e.nodeType == 1 && e.contains(this.find[t].node) && (this.find[t].pos = this.currentPos);
  }
  findAround(e, t, r) {
    if (e != t && this.find)
      for (let i = 0; i < this.find.length; i++)
        this.find[i].pos == null && e.nodeType == 1 && e.contains(this.find[i].node) && t.compareDocumentPosition(this.find[i].node) & (r ? 2 : 4) && (this.find[i].pos = this.currentPos);
  }
  findInText(e) {
    if (this.find)
      for (let t = 0; t < this.find.length; t++)
        this.find[t].node == e && (this.find[t].pos = this.currentPos - (e.nodeValue.length - this.find[t].offset));
  }
  // Determines whether the given context string matches this context.
  matchesContext(e) {
    if (e.indexOf("|") > -1)
      return e.split(/\s*\|\s*/).some(this.matchesContext, this);
    let t = e.split("/"), r = this.options.context, i = !this.isOpen && (!r || r.parent.type == this.nodes[0].type), s = -(r ? r.depth + 1 : 0) + (i ? 0 : 1), o = (l, a) => {
      for (; l >= 0; l--) {
        let u = t[l];
        if (u == "") {
          if (l == t.length - 1 || l == 0)
            continue;
          for (; a >= s; a--)
            if (o(l - 1, a))
              return !0;
          return !1;
        } else {
          let c = a > 0 || a == 0 && i ? this.nodes[a].type : r && a >= s ? r.node(a - s).type : null;
          if (!c || c.name != u && !c.isInGroup(u))
            return !1;
          a--;
        }
      }
      return !0;
    };
    return o(t.length - 1, this.open);
  }
  textblockFromContext() {
    let e = this.options.context;
    if (e)
      for (let t = e.depth; t >= 0; t--) {
        let r = e.node(t).contentMatchAt(e.indexAfter(t)).defaultType;
        if (r && r.isTextblock && r.defaultAttrs)
          return r;
      }
    for (let t in this.parser.schema.nodes) {
      let r = this.parser.schema.nodes[t];
      if (r.isTextblock && r.defaultAttrs)
        return r;
    }
  }
}
function ec(n) {
  for (let e = n.firstChild, t = null; e; e = e.nextSibling) {
    let r = e.nodeType == 1 ? e.nodeName.toLowerCase() : null;
    r && Co.hasOwnProperty(r) && t ? (t.appendChild(e), e = t) : r == "li" ? t = e : r && (t = null);
  }
}
function tc(n, e) {
  return (n.matches || n.msMatchesSelector || n.webkitMatchesSelector || n.mozMatchesSelector).call(n, e);
}
function zi(n) {
  let e = {};
  for (let t in n)
    e[t] = n[t];
  return e;
}
function $i(n, e) {
  let t = e.schema.nodes;
  for (let r in t) {
    let i = t[r];
    if (!i.allowsMarkType(n))
      continue;
    let s = [], o = (l) => {
      s.push(l);
      for (let a = 0; a < l.edgeCount; a++) {
        let { type: u, next: c } = l.edge(a);
        if (u == e || s.indexOf(c) < 0 && o(c))
          return !0;
      }
    };
    if (o(i.contentMatch))
      return !0;
  }
}
class tt {
  /**
  Create a serializer. `nodes` should map node names to functions
  that take a node and return a description of the corresponding
  DOM. `marks` does the same for mark names, but also gets an
  argument that tells it whether the mark's content is block or
  inline content (for typical use, it'll always be inline). A mark
  serializer may be `null` to indicate that marks of that type
  should not be serialized.
  */
  constructor(e, t) {
    this.nodes = e, this.marks = t;
  }
  /**
  Serialize the content of this fragment to a DOM fragment. When
  not in the browser, the `document` option, containing a DOM
  document, should be passed so that the serializer can create
  nodes.
  */
  serializeFragment(e, t = {}, r) {
    r || (r = an(t).createDocumentFragment());
    let i = r, s = [];
    return e.forEach((o) => {
      if (s.length || o.marks.length) {
        let l = 0, a = 0;
        for (; l < s.length && a < o.marks.length; ) {
          let u = o.marks[a];
          if (!this.marks[u.type.name]) {
            a++;
            continue;
          }
          if (!u.eq(s[l][0]) || u.type.spec.spanning === !1)
            break;
          l++, a++;
        }
        for (; l < s.length; )
          i = s.pop()[1];
        for (; a < o.marks.length; ) {
          let u = o.marks[a++], c = this.serializeMark(u, o.isInline, t);
          c && (s.push([u, i]), i.appendChild(c.dom), i = c.contentDOM || c.dom);
        }
      }
      i.appendChild(this.serializeNodeInner(o, t));
    }), r;
  }
  /**
  @internal
  */
  serializeNodeInner(e, t) {
    if (e.isText)
      return an(t).createTextNode(e.text);
    let { dom: r, contentDOM: i } = yn(an(t), this.nodes[e.type.name](e), null, e.attrs);
    if (i) {
      if (e.isLeaf)
        throw new RangeError("Content hole not allowed in a leaf node spec");
      this.serializeFragment(e.content, t, i);
    }
    return r;
  }
  /**
  Serialize this node to a DOM node. This can be useful when you
  need to serialize a part of a document, as opposed to the whole
  document. To serialize a whole document, use
  [`serializeFragment`](https://prosemirror.net/docs/ref/#model.DOMSerializer.serializeFragment) on
  its [content](https://prosemirror.net/docs/ref/#model.Node.content).
  */
  serializeNode(e, t = {}) {
    let r = this.serializeNodeInner(e, t);
    for (let i = e.marks.length - 1; i >= 0; i--) {
      let s = this.serializeMark(e.marks[i], e.isInline, t);
      s && ((s.contentDOM || s.dom).appendChild(r), r = s.dom);
    }
    return r;
  }
  /**
  @internal
  */
  serializeMark(e, t, r = {}) {
    let i = this.marks[e.type.name];
    return i && yn(an(r), i(e, t), null, e.attrs);
  }
  static renderSpec(e, t, r = null, i) {
    return typeof t == "string" ? { dom: e.createTextNode(t) } : yn(e, t, r, i);
  }
  /**
  Build a serializer using the [`toDOM`](https://prosemirror.net/docs/ref/#model.NodeSpec.toDOM)
  properties in a schema's node and mark specs.
  */
  static fromSchema(e) {
    return e.cached.domSerializer || (e.cached.domSerializer = new tt(this.nodesFromSchema(e), this.marksFromSchema(e)));
  }
  /**
  Gather the serializers in a schema's node specs into an object.
  This can be useful as a base to build a custom serializer from.
  */
  static nodesFromSchema(e) {
    let t = Bi(e.nodes);
    return t.text || (t.text = (r) => r.text), t;
  }
  /**
  Gather the serializers in a schema's mark specs into an object.
  */
  static marksFromSchema(e) {
    return Bi(e.marks);
  }
}
function Bi(n) {
  let e = {};
  for (let t in n) {
    let r = n[t].spec.toDOM;
    r && (e[t] = r);
  }
  return e;
}
function an(n) {
  return n.document || window.document;
}
const Li = /* @__PURE__ */ new WeakMap();
function nc(n) {
  let e = Li.get(n);
  return e === void 0 && Li.set(n, e = rc(n)), e;
}
function rc(n) {
  let e = null;
  function t(r) {
    if (r && typeof r == "object")
      if (Array.isArray(r))
        if (typeof r[0] == "string")
          e || (e = []), e.push(r);
        else
          for (let i = 0; i < r.length; i++)
            t(r[i]);
      else
        for (let i in r)
          t(r[i]);
  }
  return t(n), e;
}
function yn(n, e, t, r) {
  if (e.nodeType == 1)
    return { dom: e };
  if (e.dom && e.dom.nodeType == 1)
    return e;
  let i = e[0], s;
  if (typeof i != "string")
    throw new RangeError("Invalid array passed to renderSpec");
  if (r && (s = nc(r)) && s.indexOf(e) > -1)
    throw new RangeError("Using an array from an attribute object as a DOM spec. This may be an attempted cross site scripting attack.");
  let o = i.indexOf(" ");
  o > 0 && (t = i.slice(0, o), i = i.slice(o + 1));
  let l, a = t ? n.createElementNS(t, i) : n.createElement(i), u = e[1], c = 1;
  if (u && typeof u == "object" && u.nodeType == null && !Array.isArray(u)) {
    c = 2;
    for (let f in u)
      if (u[f] != null) {
        let h = f.indexOf(" ");
        h > 0 ? a.setAttributeNS(f.slice(0, h), f.slice(h + 1), u[f]) : f == "style" && a.style ? a.style.cssText = u[f] : a.setAttribute(f, u[f]);
      }
  }
  for (let f = c; f < e.length; f++) {
    let h = e[f];
    if (h === 0) {
      if (f < e.length - 1 || f > c)
        throw new RangeError("Content hole must be the only child of its parent node");
      return { dom: a, contentDOM: a };
    } else if (typeof h == "string")
      a.appendChild(n.createTextNode(h));
    else {
      let { dom: d, contentDOM: p } = yn(n, h, t, r);
      if (a.appendChild(d), p) {
        if (l)
          throw new RangeError("Multiple content holes");
        l = p;
      }
    }
  }
  return { dom: a, contentDOM: l };
}
const Mo = 65535, vo = Math.pow(2, 16);
function ic(n, e) {
  return n + e * vo;
}
function Fi(n) {
  return n & Mo;
}
function sc(n) {
  return (n - (n & Mo)) / vo;
}
const To = 1, Eo = 2, kn = 4, No = 8;
class kr {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.pos = e, this.delInfo = t, this.recover = r;
  }
  /**
  Tells you whether the position was deleted, that is, whether the
  step removed the token on the side queried (via the `assoc`)
  argument from the document.
  */
  get deleted() {
    return (this.delInfo & No) > 0;
  }
  /**
  Tells you whether the token before the mapped position was deleted.
  */
  get deletedBefore() {
    return (this.delInfo & (To | kn)) > 0;
  }
  /**
  True when the token after the mapped position was deleted.
  */
  get deletedAfter() {
    return (this.delInfo & (Eo | kn)) > 0;
  }
  /**
  Tells whether any of the steps mapped through deletes across the
  position (including both the token before and after the
  position).
  */
  get deletedAcross() {
    return (this.delInfo & kn) > 0;
  }
}
class ie {
  /**
  Create a position map. The modifications to the document are
  represented as an array of numbers, in which each group of three
  represents a modified chunk as `[start, oldSize, newSize]`.
  */
  constructor(e, t = !1) {
    if (this.ranges = e, this.inverted = t, !e.length && ie.empty)
      return ie.empty;
  }
  /**
  @internal
  */
  recover(e) {
    let t = 0, r = Fi(e);
    if (!this.inverted)
      for (let i = 0; i < r; i++)
        t += this.ranges[i * 3 + 2] - this.ranges[i * 3 + 1];
    return this.ranges[r * 3] + t + sc(e);
  }
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  map(e, t = 1) {
    return this._map(e, t, !0);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0, s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? i : 0);
      if (a > e)
        break;
      let u = this.ranges[l + s], c = this.ranges[l + o], f = a + u;
      if (e <= f) {
        let h = u ? e == a ? -1 : e == f ? 1 : t : t, d = a + i + (h < 0 ? 0 : c);
        if (r)
          return d;
        let p = e == (t < 0 ? a : f) ? null : ic(l / 3, e - a), m = 0;
        return u && (m |= e == a ? Eo : e == f ? To : kn, (t < 0 ? e != a : e != f) && (m |= No)), new kr(d, m, p);
      }
      i += c - u;
    }
    return r ? e + i : new kr(e + i, 0, null);
  }
  /**
  @internal
  */
  touches(e, t) {
    let r = 0, i = Fi(t), s = this.inverted ? 2 : 1, o = this.inverted ? 1 : 2;
    for (let l = 0; l < this.ranges.length; l += 3) {
      let a = this.ranges[l] - (this.inverted ? r : 0);
      if (a > e)
        break;
      let u = this.ranges[l + s], c = a + u;
      if (e <= c && l == i * 3)
        return !0;
      r += this.ranges[l + o] - u;
    }
    return !1;
  }
  /**
  Calls the given function on each of the changed ranges included in
  this map.
  */
  forEach(e) {
    let t = this.inverted ? 2 : 1, r = this.inverted ? 1 : 2;
    for (let i = 0, s = 0; i < this.ranges.length; i += 3) {
      let o = this.ranges[i], l = o - (this.inverted ? s : 0), a = o + (this.inverted ? 0 : s), u = this.ranges[i + t], c = this.ranges[i + r];
      e(l, l + u, a, a + c), s += c - u;
    }
  }
  /**
  Create an inverted version of this map. The result can be used to
  map positions in the post-step document to the pre-step document.
  */
  invert() {
    return new ie(this.ranges, !this.inverted);
  }
  /**
  @internal
  */
  toString() {
    return (this.inverted ? "-" : "") + JSON.stringify(this.ranges);
  }
  /**
  Create a map that moves all positions by offset `n` (which may be
  negative). This can be useful when applying steps meant for a
  sub-document to a larger document, or vice-versa.
  */
  static offset(e) {
    return e == 0 ? ie.empty : new ie(e < 0 ? [0, -e, 0] : [0, 0, e]);
  }
}
ie.empty = new ie([]);
class _t {
  /**
  Create a new mapping with the given position maps.
  */
  constructor(e, t, r = 0, i = e ? e.length : 0) {
    this.mirror = t, this.from = r, this.to = i, this._maps = e || [], this.ownData = !(e || t);
  }
  /**
  The step maps in this mapping.
  */
  get maps() {
    return this._maps;
  }
  /**
  Create a mapping that maps only through a part of this one.
  */
  slice(e = 0, t = this.maps.length) {
    return new _t(this._maps, this.mirror, e, t);
  }
  /**
  Add a step map to the end of this mapping. If `mirrors` is
  given, it should be the index of the step map that is the mirror
  image of this one.
  */
  appendMap(e, t) {
    this.ownData || (this._maps = this._maps.slice(), this.mirror = this.mirror && this.mirror.slice(), this.ownData = !0), this.to = this._maps.push(e), t != null && this.setMirror(this._maps.length - 1, t);
  }
  /**
  Add all the step maps in a given mapping to this one (preserving
  mirroring information).
  */
  appendMapping(e) {
    for (let t = e.from, r = this._maps.length; t < e.to; t++) {
      let i = e.getMirror(t);
      i != null && (i = i < t && i >= e.from ? r + (i - e.from) : void 0), this.appendMap(e._maps[t], i);
    }
  }
  /**
  Finds the offset of the step map that mirrors the map at the
  given offset, in this mapping (as per the second argument to
  `appendMap`).
  */
  getMirror(e) {
    if (this.mirror) {
      for (let t = 0; t < this.mirror.length; t++)
        if (this.mirror[t] == e)
          return this.mirror[t + (t % 2 ? -1 : 1)];
    }
  }
  /**
  @internal
  */
  setMirror(e, t) {
    this.mirror || (this.mirror = []), this.mirror.push(e, t);
  }
  /**
  Append the inverse of the given mapping to this one.
  */
  appendMappingInverted(e) {
    for (let t = e.to - 1, r = this._maps.length + e._maps.length; t >= e.from; t--) {
      let i = e.getMirror(t);
      i != null && (i = i > t && i < e.to ? r - (i - e.from) - 1 : void 0), this.appendMap(e._maps[t].invert(), i);
    }
  }
  /**
  Create an inverted version of this mapping.
  */
  invert() {
    let e = new _t();
    return e.appendMappingInverted(this), e;
  }
  /**
  Map a position through this mapping.
  */
  map(e, t = 1) {
    if (this.mirror)
      return this._map(e, t, !0);
    for (let r = this.from; r < this.to; r++)
      e = this._maps[r].map(e, t);
    return e;
  }
  /**
  Map a position through this mapping, returning a mapping
  result.
  */
  mapResult(e, t = 1) {
    return this._map(e, t, !1);
  }
  /**
  @internal
  */
  _map(e, t, r) {
    let i = 0;
    for (let s = this.from; s < this.to; s++) {
      let o = this._maps[s], l = o.mapResult(e, t);
      if (l.recover != null) {
        let a = this.getMirror(s);
        if (a != null && a > s && a < this.to) {
          s = a, e = this._maps[a].recover(l.recover);
          continue;
        }
      }
      i |= l.delInfo, e = l.pos;
    }
    return r ? e : new kr(e, i, null);
  }
}
const er = /* @__PURE__ */ Object.create(null);
class j {
  /**
  Get the step map that represents the changes made by this step,
  and which can be used to transform between positions in the old
  and the new document.
  */
  getMap() {
    return ie.empty;
  }
  /**
  Try to merge this step with another one, to be applied directly
  after it. Returns the merged step when possible, null if the
  steps can't be merged.
  */
  merge(e) {
    return null;
  }
  /**
  Deserialize a step from its JSON representation. Will call
  through to the step class' own implementation of this method.
  */
  static fromJSON(e, t) {
    if (!t || !t.stepType)
      throw new RangeError("Invalid input for Step.fromJSON");
    let r = er[t.stepType];
    if (!r)
      throw new RangeError(`No step type ${t.stepType} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to serialize steps to JSON, each step needs a string
  ID to attach to its JSON representation. Use this method to
  register an ID for your step classes. Try to pick something
  that's unlikely to clash with steps from other modules.
  */
  static jsonID(e, t) {
    if (e in er)
      throw new RangeError("Duplicate use of step JSON ID " + e);
    return er[e] = t, t.prototype.jsonID = e, t;
  }
}
class V {
  /**
  @internal
  */
  constructor(e, t) {
    this.doc = e, this.failed = t;
  }
  /**
  Create a successful step result.
  */
  static ok(e) {
    return new V(e, null);
  }
  /**
  Create a failed step result.
  */
  static fail(e) {
    return new V(null, e);
  }
  /**
  Call [`Node.replace`](https://prosemirror.net/docs/ref/#model.Node.replace) with the given
  arguments. Create a successful result if it succeeds, and a
  failed one if it throws a `ReplaceError`.
  */
  static fromReplace(e, t, r, i) {
    try {
      return V.ok(e.replace(t, r, i));
    } catch (s) {
      if (s instanceof Wt)
        return V.fail(s.message);
      throw s;
    }
  }
}
function Lr(n, e, t) {
  let r = [];
  for (let i = 0; i < n.childCount; i++) {
    let s = n.child(i);
    s.content.size && (s = s.copy(Lr(s.content, e, s))), s.isInline && (s = e(s, t, i)), r.push(s);
  }
  return k.fromArray(r);
}
class xe extends j {
  /**
  Create a mark step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = e.resolve(this.from), i = r.node(r.sharedDepth(this.to)), s = new x(Lr(t.content, (o, l) => !o.isAtom || !l.type.allowsMarkType(this.mark.type) ? o : o.mark(this.mark.addToSet(o.marks)), i), t.openStart, t.openEnd);
    return V.fromReplace(e, this.from, this.to, s);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (r, i) => {
      if (r.isInline && r.isAtom) {
        let s = this.mark.addToSet(r.marks);
        if (!z.sameSet(s, r.marks)) {
          let o = Math.max(this.from, i), l = Math.min(this.to, i + r.nodeSize);
          Tn(he, o, l, this.mark, t);
          for (let a of r.marks)
            a.isInSet(s) || Tn(xe, o, l, a, t);
        }
      }
    }), t.length == 1 ? t[0] : new Ge(t);
  }
  map(e) {
    let t = e.map(this.from, 1), r = e.map(this.to, -1);
    return t >= r ? null : new xe(t, r, this.mark);
  }
  merge(e) {
    return e instanceof xe && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new xe(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "addMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for AddMarkStep.fromJSON");
    return new xe(t.from, t.to, e.markFromJSON(t.mark));
  }
}
j.jsonID("addMark", xe);
class he extends j {
  /**
  Create a mark-removing step.
  */
  constructor(e, t, r) {
    super(), this.from = e, this.to = t, this.mark = r;
  }
  apply(e) {
    let t = e.slice(this.from, this.to), r = new x(Lr(t.content, (i) => i.mark(this.mark.removeFromSet(i.marks)), e), t.openStart, t.openEnd);
    return V.fromReplace(e, this.from, this.to, r);
  }
  invert(e) {
    let t = [];
    return e.nodesBetween(this.from, this.to, (r, i) => {
      r.isInline && r.isAtom && this.mark.isInSet(r.marks) && Tn(xe, Math.max(this.from, i), Math.min(this.to, i + r.nodeSize), this.mark, t);
    }), t.length == 1 ? t[0] : new Ge(t);
  }
  map(e) {
    let t = e.map(this.from, 1), r = e.map(this.to, -1);
    return t >= r ? null : new he(t, r, this.mark);
  }
  merge(e) {
    return e instanceof he && e.mark.eq(this.mark) && this.from <= e.to && this.to >= e.from ? new he(Math.min(this.from, e.from), Math.max(this.to, e.to), this.mark) : null;
  }
  toJSON() {
    return {
      stepType: "removeMark",
      mark: this.mark.toJSON(),
      from: this.from,
      to: this.to
    };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for RemoveMarkStep.fromJSON");
    return new he(t.from, t.to, e.markFromJSON(t.mark));
  }
}
j.jsonID("removeMark", he);
function Tn(n, e, t, r, i) {
  let s = i.length ? i[i.length - 1] : null;
  s && s instanceof n && s.to == e && s.mark.eq(r) ? i[i.length - 1] = new n(s.from, t, r) : i.push(new n(e, t, r));
}
class Ge extends j {
  constructor(e) {
    super(), this.steps = e;
  }
  apply(e) {
    for (let t of this.steps) {
      let r = t.apply(e);
      if (!r.doc)
        return r;
      e = r.doc;
    }
    return new V(e, null);
  }
  invert(e) {
    return new Ge(this.steps.map((t) => t.invert(e)));
  }
  map(e) {
    let t = [];
    for (let r of this.steps) {
      let i = r.map(e);
      i && t.push(i);
    }
    return t.length ? new Ge(t) : null;
  }
  toJSON() {
    return { stepType: "markSet", steps: this.steps.map((e) => e.toJSON()) };
  }
  static fromJSON(e, t) {
    if (!Array.isArray(t.steps) || !t.steps.every((r) => r.stepType == "addMark" || r.stepType == "removeMark"))
      throw new RangeError("Invalid JSON for MarkSetStep");
    return new Ge(t.steps.map((r) => j.fromJSON(e, r)));
  }
}
j.jsonID("markSet", Ge);
class Pe extends j {
  /**
  Create a node mark step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return V.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.addToSet(t.marks));
    return V.fromReplace(e, this.pos, this.pos + 1, new x(k.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    if (t) {
      let r = this.mark.addToSet(t.marks);
      if (r.length == t.marks.length) {
        for (let i = 0; i < t.marks.length; i++)
          if (!t.marks[i].isInSet(r))
            return new Pe(this.pos, t.marks[i]);
        return new Pe(this.pos, this.mark);
      }
    }
    return new Xe(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Pe(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "addNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for AddNodeMarkStep.fromJSON");
    return new Pe(t.pos, e.markFromJSON(t.mark));
  }
}
j.jsonID("addNodeMark", Pe);
class Xe extends j {
  /**
  Create a mark-removing step.
  */
  constructor(e, t) {
    super(), this.pos = e, this.mark = t;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return V.fail("No node at mark step's position");
    let r = t.type.create(t.attrs, null, this.mark.removeFromSet(t.marks));
    return V.fromReplace(e, this.pos, this.pos + 1, new x(k.from(r), 0, t.isLeaf ? 0 : 1));
  }
  invert(e) {
    let t = e.nodeAt(this.pos);
    return !t || !this.mark.isInSet(t.marks) ? this : new Pe(this.pos, this.mark);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new Xe(t.pos, this.mark);
  }
  toJSON() {
    return { stepType: "removeNodeMark", pos: this.pos, mark: this.mark.toJSON() };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.pos != "number")
      throw new RangeError("Invalid input for RemoveNodeMarkStep.fromJSON");
    return new Xe(t.pos, e.markFromJSON(t.mark));
  }
}
j.jsonID("removeNodeMark", Xe);
class F extends j {
  /**
  The given `slice` should fit the 'gap' between `from` and
  `to`—the depths must line up, and the surrounding nodes must be
  able to be joined with the open sides of the slice. When
  `structure` is true, the step will fail if the content between
  from and to is not just a sequence of closing and then opening
  tokens (this is to guard against rebased replace steps
  overwriting something they weren't supposed to).
  */
  constructor(e, t, r, i = !1) {
    super(), this.from = e, this.to = t, this.slice = r, this.structure = i;
  }
  apply(e) {
    return this.structure && br(e, this.from, this.to) ? V.fail("Structure replace would overwrite content") : V.fromReplace(e, this.from, this.to, this.slice);
  }
  getMap() {
    return new ie([this.from, this.to - this.from, this.slice.size]);
  }
  invert(e) {
    return new F(this.from, this.from + this.slice.size, e.slice(this.from, this.to));
  }
  map(e) {
    let t = e.mapResult(this.to, -1), r = this.from == this.to && F.MAP_BIAS < 0 ? t : e.mapResult(this.from, 1);
    return r.deletedAcross && t.deletedAcross ? null : new F(r.pos, Math.max(r.pos, t.pos), this.slice, this.structure);
  }
  merge(e) {
    if (!(e instanceof F) || e.structure || this.structure)
      return null;
    if (this.from + this.slice.size == e.from && !this.slice.openEnd && !e.slice.openStart) {
      let t = this.slice.size + e.slice.size == 0 ? x.empty : new x(this.slice.content.append(e.slice.content), this.slice.openStart, e.slice.openEnd);
      return new F(this.from, this.to + (e.to - e.from), t, this.structure);
    } else if (e.to == this.from && !this.slice.openStart && !e.slice.openEnd) {
      let t = this.slice.size + e.slice.size == 0 ? x.empty : new x(e.slice.content.append(this.slice.content), e.slice.openStart, this.slice.openEnd);
      return new F(e.from, this.to, t, this.structure);
    } else
      return null;
  }
  toJSON() {
    let e = { stepType: "replace", from: this.from, to: this.to };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number")
      throw new RangeError("Invalid input for ReplaceStep.fromJSON");
    return new F(t.from, t.to, x.fromJSON(e, t.slice), !!t.structure);
  }
}
F.MAP_BIAS = 1;
j.jsonID("replace", F);
class _ extends j {
  /**
  Create a replace-around step with the given range and gap.
  `insert` should be the point in the slice into which the content
  of the gap should be moved. `structure` has the same meaning as
  it has in the [`ReplaceStep`](https://prosemirror.net/docs/ref/#transform.ReplaceStep) class.
  */
  constructor(e, t, r, i, s, o, l = !1) {
    super(), this.from = e, this.to = t, this.gapFrom = r, this.gapTo = i, this.slice = s, this.insert = o, this.structure = l;
  }
  apply(e) {
    if (this.structure && (br(e, this.from, this.gapFrom) || br(e, this.gapTo, this.to)))
      return V.fail("Structure gap-replace would overwrite content");
    let t = e.slice(this.gapFrom, this.gapTo);
    if (t.openStart || t.openEnd)
      return V.fail("Gap is not a flat range");
    let r = this.slice.insertAt(this.insert, t.content);
    return r ? V.fromReplace(e, this.from, this.to, r) : V.fail("Content does not fit in gap");
  }
  getMap() {
    return new ie([
      this.from,
      this.gapFrom - this.from,
      this.insert,
      this.gapTo,
      this.to - this.gapTo,
      this.slice.size - this.insert
    ]);
  }
  invert(e) {
    let t = this.gapTo - this.gapFrom;
    return new _(this.from, this.from + this.slice.size + t, this.from + this.insert, this.from + this.insert + t, e.slice(this.from, this.to).removeBetween(this.gapFrom - this.from, this.gapTo - this.from), this.gapFrom - this.from, this.structure);
  }
  map(e) {
    let t = e.mapResult(this.from, 1), r = e.mapResult(this.to, -1), i = this.from == this.gapFrom ? t.pos : e.map(this.gapFrom, -1), s = this.to == this.gapTo ? r.pos : e.map(this.gapTo, 1);
    return t.deletedAcross && r.deletedAcross || i < t.pos || s > r.pos || i > s ? null : new _(t.pos, r.pos, i, s, this.slice, this.insert, this.structure);
  }
  toJSON() {
    let e = {
      stepType: "replaceAround",
      from: this.from,
      to: this.to,
      gapFrom: this.gapFrom,
      gapTo: this.gapTo,
      insert: this.insert
    };
    return this.slice.size && (e.slice = this.slice.toJSON()), this.structure && (e.structure = !0), e;
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.from != "number" || typeof t.to != "number" || typeof t.gapFrom != "number" || typeof t.gapTo != "number" || typeof t.insert != "number")
      throw new RangeError("Invalid input for ReplaceAroundStep.fromJSON");
    return new _(t.from, t.to, t.gapFrom, t.gapTo, x.fromJSON(e, t.slice), t.insert, !!t.structure);
  }
}
j.jsonID("replaceAround", _);
function br(n, e, t) {
  let r = n.resolve(e), i = t - e, s = r.depth;
  for (; i > 0 && s > 0 && r.indexAfter(s) == r.node(s).childCount; )
    s--, i--;
  if (i > 0) {
    let o = r.node(s).maybeChild(r.indexAfter(s));
    for (; i > 0; ) {
      if (!o || o.isLeaf)
        return !0;
      o = o.firstChild, i--;
    }
  }
  return !1;
}
function oc(n, e, t, r) {
  let i = [];
  n.doc.nodesBetween(e, t, (s, o, l) => {
    if (!s.isInline)
      return;
    let a = s.marks;
    if (!r.isInSet(a) && l.type.allowsMarkType(r.type)) {
      let u = Math.max(o, e), c = Math.min(o + s.nodeSize, t);
      Tn(xe, u, c, r, i);
    }
  }), i.forEach((s) => n.step(s));
}
function lc(n, e, t, r) {
  let i = [], s = 0;
  n.doc.nodesBetween(e, t, (o, l) => {
    if (!o.isInline || !o.isAtom)
      return;
    s++;
    let a = null;
    if (r instanceof Ln) {
      let u = o.marks, c;
      for (; c = r.isInSet(u); )
        (a || (a = [])).push(c), u = c.removeFromSet(u);
    } else r ? r.isInSet(o.marks) && (a = [r]) : a = o.marks;
    if (a && a.length) {
      let u = Math.min(l + o.nodeSize, t);
      for (let c = 0; c < a.length; c++) {
        let f = a[c], h;
        for (let d = 0; d < i.length; d++) {
          let p = i[d];
          p.step == s - 1 && f.eq(i[d].style) && (h = p);
        }
        h ? (h.to = u, h.step = s) : i.push({ style: f, from: Math.max(l, e), to: u, step: s });
      }
    }
  }), i.forEach((o) => n.step(new he(o.from, o.to, o.style)));
}
function Fr(n, e, t, r = t.contentMatch, i = !0) {
  let s = n.doc.nodeAt(e), o = [], l = e + 1;
  for (let a = 0; a < s.childCount; a++) {
    let u = s.child(a), c = l + u.nodeSize, f = r.matchType(u.type);
    if (!f)
      o.push(new F(l, c, x.empty));
    else {
      r = f;
      for (let h = 0; h < u.marks.length; h++)
        t.allowsMarkType(u.marks[h].type) || n.step(new he(l, c, u.marks[h]));
      if (i && u.isText && t.whitespace != "pre") {
        let h, d = /\r?\n|\r/g, p;
        for (; h = d.exec(u.text); )
          p || (p = new x(k.from(t.schema.text(" ", t.allowedMarks(u.marks))), 0, 0)), o.push(new F(l + h.index, l + h.index + h[0].length, p));
      }
    }
    l = c;
  }
  if (!r.validEnd) {
    let a = r.fillBefore(k.empty, !0);
    n.replace(l, l, new x(a, 0, 0));
  }
  for (let a = o.length - 1; a >= 0; a--)
    n.step(o[a]);
}
function ac(n, e, t) {
  return (e == 0 || n.canReplace(e, n.childCount)) && (t == n.childCount || n.canReplace(0, t));
}
function Ct(n) {
  let t = n.parent.content.cutByIndex(n.startIndex, n.endIndex);
  for (let r = n.depth, i = 0, s = 0; ; --r) {
    let o = n.$from.node(r), l = n.$from.index(r) + i, a = n.$to.indexAfter(r) - s;
    if (r < n.depth && o.canReplace(l, a, t))
      return r;
    if (r == 0 || o.type.spec.isolating || !ac(o, l, a))
      break;
    l && (i = 1), a < o.childCount && (s = 1);
  }
  return null;
}
function cc(n, e, t) {
  let { $from: r, $to: i, depth: s } = e, o = r.before(s + 1), l = i.after(s + 1), a = o, u = l, c = k.empty, f = 0;
  for (let p = s, m = !1; p > t; p--)
    m || r.index(p) > 0 ? (m = !0, c = k.from(r.node(p).copy(c)), f++) : a--;
  let h = k.empty, d = 0;
  for (let p = s, m = !1; p > t; p--)
    m || i.after(p + 1) < i.end(p) ? (m = !0, h = k.from(i.node(p).copy(h)), d++) : u++;
  n.step(new _(a, u, o, l, new x(c.append(h), f, d), c.size - f, !0));
}
function Vr(n, e, t = null, r = n) {
  let i = uc(n, e), s = i && fc(r, e);
  return s ? i.map(Vi).concat({ type: e, attrs: t }).concat(s.map(Vi)) : null;
}
function Vi(n) {
  return { type: n, attrs: null };
}
function uc(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, s = t.contentMatchAt(r).findWrapping(e);
  if (!s)
    return null;
  let o = s.length ? s[0] : e;
  return t.canReplaceWith(r, i, o) ? s : null;
}
function fc(n, e) {
  let { parent: t, startIndex: r, endIndex: i } = n, s = t.child(r), o = e.contentMatch.findWrapping(s.type);
  if (!o)
    return null;
  let a = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let u = r; a && u < i; u++)
    a = a.matchType(t.child(u).type);
  return !a || !a.validEnd ? null : o;
}
function hc(n, e, t) {
  let r = k.empty;
  for (let o = t.length - 1; o >= 0; o--) {
    if (r.size) {
      let l = t[o].type.contentMatch.matchFragment(r);
      if (!l || !l.validEnd)
        throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    r = k.from(t[o].type.create(t[o].attrs, r));
  }
  let i = e.start, s = e.end;
  n.step(new _(i, s, i, s, new x(r, 0, 0), t.length, !0));
}
function dc(n, e, t, r, i) {
  if (!r.isTextblock)
    throw new RangeError("Type given to setBlockType should be a textblock");
  let s = n.steps.length;
  n.doc.nodesBetween(e, t, (o, l) => {
    let a = typeof i == "function" ? i(o) : i;
    if (o.isTextblock && !o.hasMarkup(r, a) && pc(n.doc, n.mapping.slice(s).map(l), r)) {
      let u = null;
      if (r.schema.linebreakReplacement) {
        let d = r.whitespace == "pre", p = !!r.contentMatch.matchType(r.schema.linebreakReplacement);
        d && !p ? u = !1 : !d && p && (u = !0);
      }
      u === !1 && Ao(n, o, l, s), Fr(n, n.mapping.slice(s).map(l, 1), r, void 0, u === null);
      let c = n.mapping.slice(s), f = c.map(l, 1), h = c.map(l + o.nodeSize, 1);
      return n.step(new _(f, h, f + 1, h - 1, new x(k.from(r.create(a, null, o.marks)), 0, 0), 1, !0)), u === !0 && Oo(n, o, l, s), !1;
    }
  });
}
function Oo(n, e, t, r) {
  e.forEach((i, s) => {
    if (i.isText) {
      let o, l = /\r?\n|\r/g;
      for (; o = l.exec(i.text); ) {
        let a = n.mapping.slice(r).map(t + 1 + s + o.index);
        n.replaceWith(a, a + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Ao(n, e, t, r) {
  e.forEach((i, s) => {
    if (i.type == i.type.schema.linebreakReplacement) {
      let o = n.mapping.slice(r).map(t + 1 + s);
      n.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function pc(n, e, t) {
  let r = n.resolve(e), i = r.index();
  return r.parent.canReplaceWith(i, i + 1, t);
}
function mc(n, e, t, r, i) {
  let s = n.doc.nodeAt(e);
  if (!s)
    throw new RangeError("No node at given position");
  t || (t = s.type);
  let o = t.create(r, null, i || s.marks);
  if (s.isLeaf)
    return n.replaceWith(e, e + s.nodeSize, o);
  if (!t.validContent(s.content))
    throw new RangeError("Invalid content for node type " + t.name);
  n.step(new _(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new x(k.from(o), 0, 0), 1, !0));
}
function Te(n, e, t = 1, r) {
  let i = n.resolve(e), s = i.depth - t, o = r && r[r.length - 1] || i.parent;
  if (s < 0 || i.parent.type.spec.isolating || !i.parent.canReplace(i.index(), i.parent.childCount) || !o.type.validContent(i.parent.content.cutByIndex(i.index(), i.parent.childCount)))
    return !1;
  for (let u = i.depth - 1, c = t - 2; u > s; u--, c--) {
    let f = i.node(u), h = i.index(u);
    if (f.type.spec.isolating)
      return !1;
    let d = f.content.cutByIndex(h, f.childCount), p = r && r[c + 1];
    p && (d = d.replaceChild(0, p.type.create(p.attrs)));
    let m = r && r[c] || f;
    if (!f.canReplace(h + 1, f.childCount) || !m.type.validContent(d))
      return !1;
  }
  let l = i.indexAfter(s), a = r && r[0];
  return i.node(s).canReplaceWith(l, l, a ? a.type : i.node(s + 1).type);
}
function gc(n, e, t = 1, r) {
  let i = n.doc.resolve(e), s = k.empty, o = k.empty;
  for (let l = i.depth, a = i.depth - t, u = t - 1; l > a; l--, u--) {
    s = k.from(i.node(l).copy(s));
    let c = r && r[u];
    o = k.from(c ? c.type.create(c.attrs, o) : i.node(l).copy(o));
  }
  n.step(new F(e, e, new x(s.append(o), t, t), !0));
}
function We(n, e) {
  let t = n.resolve(e), r = t.index();
  return Ro(t.nodeBefore, t.nodeAfter) && t.parent.canReplace(r, r + 1);
}
function yc(n, e) {
  e.content.size || n.type.compatibleContent(e.type);
  let t = n.contentMatchAt(n.childCount), { linebreakReplacement: r } = n.type.schema;
  for (let i = 0; i < e.childCount; i++) {
    let s = e.child(i), o = s.type == r ? n.type.schema.nodes.text : s.type;
    if (t = t.matchType(o), !t || !n.type.allowsMarks(s.marks))
      return !1;
  }
  return t.validEnd;
}
function Ro(n, e) {
  return !!(n && e && !n.isLeaf && yc(n, e));
}
function Fn(n, e, t = -1) {
  let r = n.resolve(e);
  for (let i = r.depth; ; i--) {
    let s, o, l = r.index(i);
    if (i == r.depth ? (s = r.nodeBefore, o = r.nodeAfter) : t > 0 ? (s = r.node(i + 1), l++, o = r.node(i).maybeChild(l)) : (s = r.node(i).maybeChild(l - 1), o = r.node(i + 1)), s && !s.isTextblock && Ro(s, o) && r.node(i).canReplace(l, l + 1))
      return e;
    if (i == 0)
      break;
    e = t < 0 ? r.before(i) : r.after(i);
  }
}
function kc(n, e, t) {
  let r = null, { linebreakReplacement: i } = n.doc.type.schema, s = n.doc.resolve(e - t), o = s.node().type;
  if (i && o.inlineContent) {
    let c = o.whitespace == "pre", f = !!o.contentMatch.matchType(i);
    c && !f ? r = !1 : !c && f && (r = !0);
  }
  let l = n.steps.length;
  if (r === !1) {
    let c = n.doc.resolve(e + t);
    Ao(n, c.node(), c.before(), l);
  }
  o.inlineContent && Fr(n, e + t - 1, o, s.node().contentMatchAt(s.index()), r == null);
  let a = n.mapping.slice(l), u = a.map(e - t);
  if (n.step(new F(u, a.map(e + t, -1), x.empty, !0)), r === !0) {
    let c = n.doc.resolve(u);
    Oo(n, c.node(), c.before(), n.steps.length);
  }
  return n;
}
function bc(n, e, t) {
  let r = n.resolve(e);
  if (r.parent.canReplaceWith(r.index(), r.index(), t))
    return e;
  if (r.parentOffset == 0)
    for (let i = r.depth - 1; i >= 0; i--) {
      let s = r.index(i);
      if (r.node(i).canReplaceWith(s, s, t))
        return r.before(i + 1);
      if (s > 0)
        return null;
    }
  if (r.parentOffset == r.parent.content.size)
    for (let i = r.depth - 1; i >= 0; i--) {
      let s = r.indexAfter(i);
      if (r.node(i).canReplaceWith(s, s, t))
        return r.after(i + 1);
      if (s < r.node(i).childCount)
        return null;
    }
  return null;
}
function xc(n, e, t) {
  let r = n.resolve(e);
  if (!t.content.size)
    return e;
  let i = t.content;
  for (let s = 0; s < t.openStart; s++)
    i = i.firstChild.content;
  for (let s = 1; s <= (t.openStart == 0 && t.size ? 2 : 1); s++)
    for (let o = r.depth; o >= 0; o--) {
      let l = o == r.depth ? 0 : r.pos <= (r.start(o + 1) + r.end(o + 1)) / 2 ? -1 : 1;
      for (let a = 0; a < 2; a++) {
        if (a) {
          if (!l)
            break;
          l = -l;
        }
        let u = r.index(o) + (l > 0 ? 1 : 0), c = r.node(o), f = !1;
        if (s == 1)
          f = c.canReplace(u, u, i);
        else {
          let h = c.contentMatchAt(u).findWrapping(i.firstChild.type);
          f = h && c.canReplaceWith(u, u, h[0]);
        }
        if (f)
          return l == 0 ? r.pos : l < 0 ? r.before(o + 1) : r.after(o + 1);
      }
    }
  return null;
}
function Vn(n, e, t = e, r = x.empty) {
  if (e == t && !r.size)
    return null;
  let i = n.resolve(e), s = n.resolve(t);
  return Do(i, s, r) ? new F(e, t, r) : new wc(i, s, r).fit();
}
function Do(n, e, t) {
  return !t.openStart && !t.openEnd && n.start() == e.start() && n.parent.canReplace(n.index(), e.index(), t.content);
}
class wc {
  constructor(e, t, r) {
    this.$from = e, this.$to = t, this.unplaced = r, this.frontier = [], this.placed = k.empty;
    for (let i = 0; i <= e.depth; i++) {
      let s = e.node(i);
      this.frontier.push({
        type: s.type,
        match: s.contentMatchAt(e.indexAfter(i))
      });
    }
    for (let i = e.depth; i > 0; i--)
      this.placed = k.from(e.node(i).copy(this.placed));
  }
  get depth() {
    return this.frontier.length - 1;
  }
  fit() {
    for (; this.unplaced.size; ) {
      let u = this.findFittable();
      u ? this.placeNodes(u) : this.openMore() || this.dropNode();
    }
    let e = this.mustMoveInline(), t = this.placed.size - this.depth - this.$from.depth, r = this.$from, i = this.close(e < 0 ? this.$to : r.doc.resolve(e));
    if (!i)
      return null;
    let s = this.placed, o = r.depth, l = i.depth;
    for (; o && l && s.childCount == 1; )
      s = s.firstChild.content, o--, l--;
    let a = new x(s, o, l);
    return e > -1 ? new _(r.pos, e, this.$to.pos, this.$to.end(), a, t) : a.size || r.pos != this.$to.pos ? new F(r.pos, i.pos, a) : null;
  }
  // Find a position on the start spine of `this.unplaced` that has
  // content that can be moved somewhere on the frontier. Returns two
  // depths, one for the slice and one for the frontier.
  findFittable() {
    let e = this.unplaced.openStart;
    for (let t = this.unplaced.content, r = 0, i = this.unplaced.openEnd; r < e; r++) {
      let s = t.firstChild;
      if (t.childCount > 1 && (i = 0), s.type.spec.isolating && i <= r) {
        e = r;
        break;
      }
      t = s.content;
    }
    for (let t = 1; t <= 2; t++)
      for (let r = t == 1 ? e : this.unplaced.openStart; r >= 0; r--) {
        let i, s = null;
        r ? (s = Wi(this.unplaced.content, r - 1).firstChild, i = s.content) : i = this.unplaced.content;
        let o = i.firstChild;
        for (let l = this.depth; l >= 0; l--) {
          let { type: a, match: u } = this.frontier[l], c, f = null;
          if (t == 1 && (o ? u.matchType(o.type) || (f = u.fillBefore(k.from(o), !1)) : s && a.compatibleContent(s.type)))
            return { sliceDepth: r, frontierDepth: l, parent: s, inject: f };
          if (t == 2 && o && (c = u.findWrapping(o.type)))
            return { sliceDepth: r, frontierDepth: l, parent: s, wrap: c };
          if (s && u.matchType(s.type))
            break;
        }
      }
  }
  openMore() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced;
    return ji(e, -1) <= t ? !1 : (this.unplaced.size > 1 && ji(e, 1) > r && r++, this.unplaced = new x(e, t + 1, r), !0);
  }
  dropNode() {
    let { content: e, openStart: t, openEnd: r } = this.unplaced, i = Wi(e, t);
    if (i.childCount <= 1 && t > 0) {
      let s = e.size - t <= t + i.size;
      this.unplaced = new x(Ot(e, t - 1, 1), t - 1, s ? t - 1 : r);
    } else
      this.unplaced = new x(Ot(e, t, 1), t, r);
  }
  // Move content from the unplaced slice at `sliceDepth` to the
  // frontier node at `frontierDepth`. Close that frontier node when
  // applicable.
  placeNodes({ sliceDepth: e, frontierDepth: t, parent: r, inject: i, wrap: s }) {
    for (; this.depth > t; )
      this.closeFrontierNode();
    if (s)
      for (let m = 0; m < s.length; m++)
        this.openFrontierNode(s[m]);
    let o = this.unplaced, l = r ? r.content : o.content, a = o.openStart - e, u = 0, c = [], { match: f, type: h } = this.frontier[t];
    if (i) {
      for (let m = 0; m < i.childCount; m++)
        c.push(i.child(m));
      f = f.matchFragment(i);
    }
    let d = l.size + e - (o.content.size - o.openEnd);
    for (; u < l.childCount; ) {
      let m = l.child(u), g = f.matchType(m.type);
      if (!g)
        break;
      u++, (u > 1 || a == 0 || m.content.size) && (f = g, c.push(Io(m.mark(h.allowedMarks(m.marks)), u == 1 ? a : 0, u == l.childCount ? d : -1)));
    }
    let p = u == l.childCount;
    p || (d = -1), this.placed = At(this.placed, t, k.from(c)), this.frontier[t].match = f, p && d < 0 && r && r.type == this.frontier[this.depth].type && this.frontier.length > 1 && this.closeFrontierNode();
    for (let m = 0, g = c[c.length - 1]; g && m < d; m++)
      this.frontier.push({ type: g.type, match: g.contentMatchAt(g.childCount) }), g = g.lastChild;
    this.unplaced = p ? e == 0 ? x.empty : new x(Ot(o.content, e - 1, 1), e - 1, d < 0 ? o.openEnd : e - 1) : new x(Ot(o.content, e, u), e, o.openEnd);
  }
  mustMoveInline() {
    if (!this.$to.parent.isTextblock)
      return -1;
    let e = this.frontier[this.depth], t;
    if (!e.type.isTextblock || !tr(this.$to, this.$to.depth, e.type, e.match, !1) || this.$to.depth == this.depth && (t = this.findCloseLevel(this.$to)) && t.depth == this.depth)
      return -1;
    let { depth: r } = this.$to, i = this.$to.after(r);
    for (; r > 1 && i == this.$to.end(--r); )
      ++i;
    return i;
  }
  findCloseLevel(e) {
    e: for (let t = Math.min(this.depth, e.depth); t >= 0; t--) {
      let { match: r, type: i } = this.frontier[t], s = t < e.depth && e.end(t + 1) == e.pos + (e.depth - (t + 1)), o = tr(e, t, i, r, s);
      if (o) {
        for (let l = t - 1; l >= 0; l--) {
          let { match: a, type: u } = this.frontier[l], c = tr(e, l, u, a, !0);
          if (!c || c.childCount)
            continue e;
        }
        return { depth: t, fit: o, move: s ? e.doc.resolve(e.after(t + 1)) : e };
      }
    }
  }
  close(e) {
    let t = this.findCloseLevel(e);
    if (!t)
      return null;
    for (; this.depth > t.depth; )
      this.closeFrontierNode();
    t.fit.childCount && (this.placed = At(this.placed, t.depth, t.fit)), e = t.move;
    for (let r = t.depth + 1; r <= e.depth; r++) {
      let i = e.node(r), s = i.type.contentMatch.fillBefore(i.content, !0, e.index(r));
      this.openFrontierNode(i.type, i.attrs, s);
    }
    return e;
  }
  openFrontierNode(e, t = null, r) {
    let i = this.frontier[this.depth];
    i.match = i.match.matchType(e), this.placed = At(this.placed, this.depth, k.from(e.create(t, r))), this.frontier.push({ type: e, match: e.contentMatch });
  }
  closeFrontierNode() {
    let t = this.frontier.pop().match.fillBefore(k.empty, !0);
    t.childCount && (this.placed = At(this.placed, this.frontier.length, t));
  }
}
function Ot(n, e, t) {
  return e == 0 ? n.cutByIndex(t, n.childCount) : n.replaceChild(0, n.firstChild.copy(Ot(n.firstChild.content, e - 1, t)));
}
function At(n, e, t) {
  return e == 0 ? n.append(t) : n.replaceChild(n.childCount - 1, n.lastChild.copy(At(n.lastChild.content, e - 1, t)));
}
function Wi(n, e) {
  for (let t = 0; t < e; t++)
    n = n.firstChild.content;
  return n;
}
function Io(n, e, t) {
  if (e <= 0)
    return n;
  let r = n.content;
  return e > 1 && (r = r.replaceChild(0, Io(r.firstChild, e - 1, r.childCount == 1 ? t - 1 : 0))), e > 0 && (r = n.type.contentMatch.fillBefore(r).append(r), t <= 0 && (r = r.append(n.type.contentMatch.matchFragment(r).fillBefore(k.empty, !0)))), n.copy(r);
}
function tr(n, e, t, r, i) {
  let s = n.node(e), o = i ? n.indexAfter(e) : n.index(e);
  if (o == s.childCount && !t.compatibleContent(s.type))
    return null;
  let l = r.fillBefore(s.content, !0, o);
  return l && !Sc(t, s.content, o) ? l : null;
}
function Sc(n, e, t) {
  for (let r = t; r < e.childCount; r++)
    if (!n.allowsMarks(e.child(r).marks))
      return !0;
  return !1;
}
function Cc(n) {
  return n.spec.defining || n.spec.definingForContent;
}
function ji(n, e) {
  for (let t = 0; ; t++) {
    let r = e < 0 ? n.firstChild : n.lastChild;
    if (!r || r.isAtom)
      return t;
    n = r.content;
  }
}
function Mc(n, e, t, r) {
  if (!r.size)
    return n.deleteRange(e, t);
  let i = n.doc.resolve(e), s = n.doc.resolve(t);
  if (Do(i, s, r))
    return n.step(new F(e, t, r));
  let o = zo(i, s);
  o[o.length - 1] == 0 && o.pop();
  let l = -(i.depth + 1);
  o.unshift(l);
  for (let h = i.depth, d = i.pos - 1; h > 0; h--, d--) {
    let p = i.node(h).type.spec;
    if (p.defining || p.definingAsContext || p.isolating)
      break;
    o.indexOf(h) > -1 ? l = h : i.before(h) == d && o.splice(1, 0, -h);
  }
  let a = o.indexOf(l), u = [], c = r.openStart;
  for (let h = r.content, d = 0; ; d++) {
    let p = h.firstChild;
    if (u.push(p), d == r.openStart)
      break;
    h = p.content;
  }
  for (let h = c - 1; h >= 0; h--) {
    let d = u[h], p = Cc(d.type);
    if (p && !d.sameMarkup(i.node(Math.abs(l) - 1)))
      c = h;
    else if (p || !d.type.isTextblock)
      break;
  }
  for (let h = r.openStart; h >= 0; h--) {
    let d = (h + c + 1) % (r.openStart + 1), p = u[d];
    if (p)
      for (let m = 0; m < o.length; m++) {
        let g = o[(m + a) % o.length], y = !0;
        g < 0 && (y = !1, g = -g);
        let w = i.node(g - 1), b = i.index(g - 1);
        if (w.canReplaceWith(b, b, p.type, p.marks))
          return n.replace(i.before(g), y ? s.after(g) : t, new x(Po(r.content, 0, r.openStart, d), d, r.openEnd));
      }
  }
  let f = n.steps.length;
  for (let h = o.length - 1; h >= 0 && (n.replace(e, t, r), !(n.steps.length > f)); h--) {
    let d = o[h];
    d < 0 || (e = i.before(d), t = s.after(d));
  }
}
function Po(n, e, t, r, i) {
  if (e < t) {
    let s = n.firstChild;
    n = n.replaceChild(0, s.copy(Po(s.content, e + 1, t, r, s)));
  }
  if (e > r) {
    let s = i.contentMatchAt(0), o = s.fillBefore(n).append(n);
    n = o.append(s.matchFragment(o).fillBefore(k.empty, !0));
  }
  return n;
}
function vc(n, e, t, r) {
  if (!r.isInline && e == t && n.doc.resolve(e).parent.content.size) {
    let i = bc(n.doc, e, r.type);
    i != null && (e = t = i);
  }
  n.replaceRange(e, t, new x(k.from(r), 0, 0));
}
function Tc(n, e, t) {
  let r = n.doc.resolve(e), i = n.doc.resolve(t);
  if (r.parent.isTextblock && i.parent.isTextblock && r.start() != i.start() && r.parentOffset == 0 && i.parentOffset == 0) {
    let o = r.sharedDepth(t), l = !1;
    for (let a = r.depth; a > o; a--)
      r.node(a).type.spec.isolating && (l = !0);
    for (let a = i.depth; a > o; a--)
      i.node(a).type.spec.isolating && (l = !0);
    if (!l) {
      for (let a = r.depth; a > 0 && e == r.start(a); a--)
        e = r.before(a);
      for (let a = i.depth; a > 0 && t == i.start(a); a--)
        t = i.before(a);
      r = n.doc.resolve(e), i = n.doc.resolve(t);
    }
  }
  let s = zo(r, i);
  for (let o = 0; o < s.length; o++) {
    let l = s[o], a = o == s.length - 1;
    if (a && l == 0 || r.node(l).type.contentMatch.validEnd)
      return n.delete(r.start(l), i.end(l));
    if (l > 0 && (a || r.node(l - 1).canReplace(r.index(l - 1), i.indexAfter(l - 1))))
      return n.delete(r.before(l), i.after(l));
  }
  for (let o = 1; o <= r.depth && o <= i.depth; o++)
    if (e - r.start(o) == r.depth - o && t > r.end(o) && i.end(o) - t != i.depth - o && r.start(o - 1) == i.start(o - 1) && r.node(o - 1).canReplace(r.index(o - 1), i.index(o - 1)))
      return n.delete(r.before(o), t);
  n.delete(e, t);
}
function zo(n, e) {
  let t = [], r = Math.min(n.depth, e.depth);
  for (let i = r; i >= 0; i--) {
    let s = n.start(i);
    if (s < n.pos - (n.depth - i) || e.end(i) > e.pos + (e.depth - i) || n.node(i).type.spec.isolating || e.node(i).type.spec.isolating)
      break;
    (s == e.start(i) || i == n.depth && i == e.depth && n.parent.inlineContent && e.parent.inlineContent && i && e.start(i - 1) == s - 1) && t.push(i);
  }
  return t;
}
class ht extends j {
  /**
  Construct an attribute step.
  */
  constructor(e, t, r) {
    super(), this.pos = e, this.attr = t, this.value = r;
  }
  apply(e) {
    let t = e.nodeAt(this.pos);
    if (!t)
      return V.fail("No node at attribute step's position");
    let r = /* @__PURE__ */ Object.create(null);
    for (let s in t.attrs)
      r[s] = t.attrs[s];
    r[this.attr] = this.value;
    let i = t.type.create(r, null, t.marks);
    return V.fromReplace(e, this.pos, this.pos + 1, new x(k.from(i), 0, t.isLeaf ? 0 : 1));
  }
  getMap() {
    return ie.empty;
  }
  invert(e) {
    return new ht(this.pos, this.attr, e.nodeAt(this.pos).attrs[this.attr]);
  }
  map(e) {
    let t = e.mapResult(this.pos, 1);
    return t.deletedAfter ? null : new ht(t.pos, this.attr, this.value);
  }
  toJSON() {
    return { stepType: "attr", pos: this.pos, attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.pos != "number" || typeof t.attr != "string")
      throw new RangeError("Invalid input for AttrStep.fromJSON");
    return new ht(t.pos, t.attr, t.value);
  }
}
j.jsonID("attr", ht);
class qt extends j {
  /**
  Construct an attribute step.
  */
  constructor(e, t) {
    super(), this.attr = e, this.value = t;
  }
  apply(e) {
    let t = /* @__PURE__ */ Object.create(null);
    for (let i in e.attrs)
      t[i] = e.attrs[i];
    t[this.attr] = this.value;
    let r = e.type.create(t, e.content, e.marks);
    return V.ok(r);
  }
  getMap() {
    return ie.empty;
  }
  invert(e) {
    return new qt(this.attr, e.attrs[this.attr]);
  }
  map(e) {
    return this;
  }
  toJSON() {
    return { stepType: "docAttr", attr: this.attr, value: this.value };
  }
  static fromJSON(e, t) {
    if (typeof t.attr != "string")
      throw new RangeError("Invalid input for DocAttrStep.fromJSON");
    return new qt(t.attr, t.value);
  }
}
j.jsonID("docAttr", qt);
let pt = class extends Error {
};
pt = function n(e) {
  let t = Error.call(this, e);
  return t.__proto__ = n.prototype, t;
};
pt.prototype = Object.create(Error.prototype);
pt.prototype.constructor = pt;
pt.prototype.name = "TransformError";
class Wr {
  /**
  Create a transform that starts with the given document.
  */
  constructor(e) {
    this.doc = e, this.steps = [], this.docs = [], this.mapping = new _t();
  }
  /**
  The starting document.
  */
  get before() {
    return this.docs.length ? this.docs[0] : this.doc;
  }
  /**
  Apply a new step in this transform, saving the result. Throws an
  error when the step fails.
  */
  step(e) {
    let t = this.maybeStep(e);
    if (t.failed)
      throw new pt(t.failed);
    return this;
  }
  /**
  Try to apply a step in this transformation, ignoring it if it
  fails. Returns the step result.
  */
  maybeStep(e) {
    let t = e.apply(this.doc);
    return t.failed || this.addStep(e, t.doc), t;
  }
  /**
  True when the document has been changed (when there are any
  steps).
  */
  get docChanged() {
    return this.steps.length > 0;
  }
  /**
  Return a single range, in post-transform document positions,
  that covers all content changed by this transform. Returns null
  if no replacements are made. Note that this will ignore changes
  that add/remove marks without replacing the underlying content.
  */
  changedRange() {
    let e = 1e9, t = -1e9;
    for (let r = 0; r < this.mapping.maps.length; r++) {
      let i = this.mapping.maps[r];
      r && (e = i.map(e, 1), t = i.map(t, -1)), i.forEach((s, o, l, a) => {
        e = Math.min(e, l), t = Math.max(t, a);
      });
    }
    return e == 1e9 ? null : { from: e, to: t };
  }
  /**
  @internal
  */
  addStep(e, t) {
    this.docs.push(this.doc), this.steps.push(e), this.mapping.appendMap(e.getMap()), this.doc = t;
  }
  /**
  Replace the part of the document between `from` and `to` with the
  given `slice`.
  */
  replace(e, t = e, r = x.empty) {
    let i = Vn(this.doc, e, t, r);
    return i && this.step(i), this;
  }
  /**
  Replace the given range with the given content, which may be a
  fragment, node, or array of nodes.
  */
  replaceWith(e, t, r) {
    return this.replace(e, t, new x(k.from(r), 0, 0));
  }
  /**
  Delete the content between the given positions.
  */
  delete(e, t) {
    return this.replace(e, t, x.empty);
  }
  /**
  Insert the given content at the given position.
  */
  insert(e, t) {
    return this.replaceWith(e, e, t);
  }
  /**
  Replace a range of the document with a given slice, using
  `from`, `to`, and the slice's
  [`openStart`](https://prosemirror.net/docs/ref/#model.Slice.openStart) property as hints, rather
  than fixed start and end points. This method may grow the
  replaced area or close open nodes in the slice in order to get a
  fit that is more in line with WYSIWYG expectations, by dropping
  fully covered parent nodes of the replaced region when they are
  marked [non-defining as
  context](https://prosemirror.net/docs/ref/#model.NodeSpec.definingAsContext), or including an
  open parent node from the slice that _is_ marked as [defining
  its content](https://prosemirror.net/docs/ref/#model.NodeSpec.definingForContent).
  
  This is the method, for example, to handle paste. The similar
  [`replace`](https://prosemirror.net/docs/ref/#transform.Transform.replace) method is a more
  primitive tool which will _not_ move the start and end of its given
  range, and is useful in situations where you need more precise
  control over what happens.
  */
  replaceRange(e, t, r) {
    return Mc(this, e, t, r), this;
  }
  /**
  Replace the given range with a node, but use `from` and `to` as
  hints, rather than precise positions. When from and to are the same
  and are at the start or end of a parent node in which the given
  node doesn't fit, this method may _move_ them out towards a parent
  that does allow the given node to be placed. When the given range
  completely covers a parent node, this method may completely replace
  that parent node.
  */
  replaceRangeWith(e, t, r) {
    return vc(this, e, t, r), this;
  }
  /**
  Delete the given range, expanding it to cover fully covered
  parent nodes until a valid replace is found.
  */
  deleteRange(e, t) {
    return Tc(this, e, t), this;
  }
  /**
  Split the content in the given range off from its parent, if there
  is sibling content before or after it, and move it up the tree to
  the depth specified by `target`. You'll probably want to use
  [`liftTarget`](https://prosemirror.net/docs/ref/#transform.liftTarget) to compute `target`, to make
  sure the lift is valid.
  */
  lift(e, t) {
    return cc(this, e, t), this;
  }
  /**
  Join the blocks around the given position. If depth is 2, their
  last and first siblings are also joined, and so on.
  */
  join(e, t = 1) {
    return kc(this, e, t), this;
  }
  /**
  Wrap the given [range](https://prosemirror.net/docs/ref/#model.NodeRange) in the given set of wrappers.
  The wrappers are assumed to be valid in this position, and should
  probably be computed with [`findWrapping`](https://prosemirror.net/docs/ref/#transform.findWrapping).
  */
  wrap(e, t) {
    return hc(this, e, t), this;
  }
  /**
  Set the type of all textblocks (partly) between `from` and `to` to
  the given node type with the given attributes.
  */
  setBlockType(e, t = e, r, i = null) {
    return dc(this, e, t, r, i), this;
  }
  /**
  Change the type, attributes, and/or marks of the node at `pos`.
  When `type` isn't given, the existing node type is preserved,
  */
  setNodeMarkup(e, t, r = null, i) {
    return mc(this, e, t, r, i), this;
  }
  /**
  Set a single attribute on a given node to a new value.
  The `pos` addresses the document content. Use `setDocAttribute`
  to set attributes on the document itself.
  */
  setNodeAttribute(e, t, r) {
    return this.step(new ht(e, t, r)), this;
  }
  /**
  Set a single attribute on the document to a new value.
  */
  setDocAttribute(e, t) {
    return this.step(new qt(e, t)), this;
  }
  /**
  Add a mark to the node at position `pos`.
  */
  addNodeMark(e, t) {
    return this.step(new Pe(e, t)), this;
  }
  /**
  Remove a mark (or all marks of the given type) from the node at
  position `pos`.
  */
  removeNodeMark(e, t) {
    let r = this.doc.nodeAt(e);
    if (!r)
      throw new RangeError("No node at position " + e);
    if (t instanceof z)
      t.isInSet(r.marks) && this.step(new Xe(e, t));
    else {
      let i = r.marks, s, o = [];
      for (; s = t.isInSet(i); )
        o.push(new Xe(e, s)), i = s.removeFromSet(i);
      for (let l = o.length - 1; l >= 0; l--)
        this.step(o[l]);
    }
    return this;
  }
  /**
  Split the node at the given position, and optionally, if `depth` is
  greater than one, any number of nodes above that. By default, the
  parts split off will inherit the node type of the original node.
  This can be changed by passing an array of types and attributes to
  use after the split (with the outermost nodes coming first).
  */
  split(e, t = 1, r) {
    return gc(this, e, t, r), this;
  }
  /**
  Add the given mark to the inline content between `from` and `to`.
  */
  addMark(e, t, r) {
    return oc(this, e, t, r), this;
  }
  /**
  Remove marks from inline nodes between `from` and `to`. When
  `mark` is a single mark, remove precisely that mark. When it is
  a mark type, remove all marks of that type. When it is null,
  remove all marks of any type.
  */
  removeMark(e, t, r) {
    return lc(this, e, t, r), this;
  }
  /**
  Removes all marks and nodes from the content of the node at
  `pos` that don't match the given new parent node type. Accepts
  an optional starting [content match](https://prosemirror.net/docs/ref/#model.ContentMatch) as
  third argument.
  */
  clearIncompatible(e, t, r) {
    return Fr(this, e, t, r), this;
  }
}
const nr = /* @__PURE__ */ Object.create(null);
class A {
  /**
  Initialize a selection with the head and anchor and ranges. If no
  ranges are given, constructs a single range across `$anchor` and
  `$head`.
  */
  constructor(e, t, r) {
    this.$anchor = e, this.$head = t, this.ranges = r || [new Ec(e.min(t), e.max(t))];
  }
  /**
  The selection's anchor, as an unresolved position.
  */
  get anchor() {
    return this.$anchor.pos;
  }
  /**
  The selection's head.
  */
  get head() {
    return this.$head.pos;
  }
  /**
  The lower bound of the selection's main range.
  */
  get from() {
    return this.$from.pos;
  }
  /**
  The upper bound of the selection's main range.
  */
  get to() {
    return this.$to.pos;
  }
  /**
  The resolved lower  bound of the selection's main range.
  */
  get $from() {
    return this.ranges[0].$from;
  }
  /**
  The resolved upper bound of the selection's main range.
  */
  get $to() {
    return this.ranges[0].$to;
  }
  /**
  Indicates whether the selection contains any content.
  */
  get empty() {
    let e = this.ranges;
    for (let t = 0; t < e.length; t++)
      if (e[t].$from.pos != e[t].$to.pos)
        return !1;
    return !0;
  }
  /**
  Get the content of this selection as a slice.
  */
  content() {
    return this.$from.doc.slice(this.from, this.to, !0);
  }
  /**
  Replace the selection with a slice or, if no slice is given,
  delete the selection. Will append to the given transaction.
  */
  replace(e, t = x.empty) {
    let r = t.content.lastChild, i = null;
    for (let l = 0; l < t.openEnd; l++)
      i = r, r = r.lastChild;
    let s = e.steps.length, o = this.ranges;
    for (let l = 0; l < o.length; l++) {
      let { $from: a, $to: u } = o[l], c = e.mapping.slice(s);
      e.replaceRange(c.map(a.pos), c.map(u.pos), l ? x.empty : t), l == 0 && qi(e, s, (r ? r.isInline : i && i.isTextblock) ? -1 : 1);
    }
  }
  /**
  Replace the selection with the given node, appending the changes
  to the given transaction.
  */
  replaceWith(e, t) {
    let r = e.steps.length, i = this.ranges;
    for (let s = 0; s < i.length; s++) {
      let { $from: o, $to: l } = i[s], a = e.mapping.slice(r), u = a.map(o.pos), c = a.map(l.pos);
      s ? e.deleteRange(u, c) : (e.replaceRangeWith(u, c, t), qi(e, r, t.isInline ? -1 : 1));
    }
  }
  /**
  Find a valid cursor or leaf node selection starting at the given
  position and searching back if `dir` is negative, and forward if
  positive. When `textOnly` is true, only consider cursor
  selections. Will return null when no valid selection position is
  found.
  */
  static findFrom(e, t, r = !1) {
    let i = e.parent.inlineContent ? new T(e) : at(e.node(0), e.parent, e.pos, e.index(), t, r);
    if (i)
      return i;
    for (let s = e.depth - 1; s >= 0; s--) {
      let o = t < 0 ? at(e.node(0), e.node(s), e.before(s + 1), e.index(s), t, r) : at(e.node(0), e.node(s), e.after(s + 1), e.index(s) + 1, t, r);
      if (o)
        return o;
    }
    return null;
  }
  /**
  Find a valid cursor or leaf node selection near the given
  position. Searches forward first by default, but if `bias` is
  negative, it will search backwards first.
  */
  static near(e, t = 1) {
    return this.findFrom(e, t) || this.findFrom(e, -t) || new se(e.node(0));
  }
  /**
  Find the cursor or leaf node selection closest to the start of
  the given document. Will return an
  [`AllSelection`](https://prosemirror.net/docs/ref/#state.AllSelection) if no valid position
  exists.
  */
  static atStart(e) {
    return at(e, e, 0, 0, 1) || new se(e);
  }
  /**
  Find the cursor or leaf node selection closest to the end of the
  given document.
  */
  static atEnd(e) {
    return at(e, e, e.content.size, e.childCount, -1) || new se(e);
  }
  /**
  Deserialize the JSON representation of a selection. Must be
  implemented for custom classes (as a static class method).
  */
  static fromJSON(e, t) {
    if (!t || !t.type)
      throw new RangeError("Invalid input for Selection.fromJSON");
    let r = nr[t.type];
    if (!r)
      throw new RangeError(`No selection type ${t.type} defined`);
    return r.fromJSON(e, t);
  }
  /**
  To be able to deserialize selections from JSON, custom selection
  classes must register themselves with an ID string, so that they
  can be disambiguated. Try to pick something that's unlikely to
  clash with classes from other modules.
  */
  static jsonID(e, t) {
    if (e in nr)
      throw new RangeError("Duplicate use of selection JSON ID " + e);
    return nr[e] = t, t.prototype.jsonID = e, t;
  }
  /**
  Get a [bookmark](https://prosemirror.net/docs/ref/#state.SelectionBookmark) for this selection,
  which is a value that can be mapped without having access to a
  current document, and later resolved to a real selection for a
  given document again. (This is used mostly by the history to
  track and restore old selections.) The default implementation of
  this method just converts the selection to a text selection and
  returns the bookmark for that.
  */
  getBookmark() {
    return T.between(this.$anchor, this.$head).getBookmark();
  }
}
A.prototype.visible = !0;
class Ec {
  /**
  Create a range.
  */
  constructor(e, t) {
    this.$from = e, this.$to = t;
  }
}
let Hi = !1;
function _i(n) {
  !Hi && !n.parent.inlineContent && (Hi = !0, console.warn("TextSelection endpoint not pointing into a node with inline content (" + n.parent.type.name + ")"));
}
class T extends A {
  /**
  Construct a text selection between the given points.
  */
  constructor(e, t = e) {
    _i(e), _i(t), super(e, t);
  }
  /**
  Returns a resolved position if this is a cursor selection (an
  empty text selection), and null otherwise.
  */
  get $cursor() {
    return this.$anchor.pos == this.$head.pos ? this.$head : null;
  }
  map(e, t) {
    let r = e.resolve(t.map(this.head));
    if (!r.parent.inlineContent)
      return A.near(r);
    let i = e.resolve(t.map(this.anchor));
    return new T(i.parent.inlineContent ? i : r, r);
  }
  replace(e, t = x.empty) {
    if (super.replace(e, t), t == x.empty) {
      let r = this.$from.marksAcross(this.$to);
      r && e.ensureMarks(r);
    }
  }
  eq(e) {
    return e instanceof T && e.anchor == this.anchor && e.head == this.head;
  }
  getBookmark() {
    return new Wn(this.anchor, this.head);
  }
  toJSON() {
    return { type: "text", anchor: this.anchor, head: this.head };
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number" || typeof t.head != "number")
      throw new RangeError("Invalid input for TextSelection.fromJSON");
    return new T(e.resolve(t.anchor), e.resolve(t.head));
  }
  /**
  Create a text selection from non-resolved positions.
  */
  static create(e, t, r = t) {
    let i = e.resolve(t);
    return new this(i, r == t ? i : e.resolve(r));
  }
  /**
  Return a text selection that spans the given positions or, if
  they aren't text positions, find a text selection near them.
  `bias` determines whether the method searches forward (default)
  or backwards (negative number) first. Will fall back to calling
  [`Selection.near`](https://prosemirror.net/docs/ref/#state.Selection^near) when the document
  doesn't contain a valid text position.
  */
  static between(e, t, r) {
    let i = e.pos - t.pos;
    if ((!r || i) && (r = i >= 0 ? 1 : -1), !t.parent.inlineContent) {
      let s = A.findFrom(t, r, !0) || A.findFrom(t, -r, !0);
      if (s)
        t = s.$head;
      else
        return A.near(t, r);
    }
    return e.parent.inlineContent || (i == 0 ? e = t : (e = (A.findFrom(e, -r, !0) || A.findFrom(e, r, !0)).$anchor, e.pos < t.pos != i < 0 && (e = t))), new T(e, t);
  }
}
A.jsonID("text", T);
class Wn {
  constructor(e, t) {
    this.anchor = e, this.head = t;
  }
  map(e) {
    return new Wn(e.map(this.anchor), e.map(this.head));
  }
  resolve(e) {
    return T.between(e.resolve(this.anchor), e.resolve(this.head));
  }
}
class C extends A {
  /**
  Create a node selection. Does not verify the validity of its
  argument.
  */
  constructor(e) {
    let t = e.nodeAfter, r = e.node(0).resolve(e.pos + t.nodeSize);
    super(e, r), this.node = t;
  }
  map(e, t) {
    let { deleted: r, pos: i } = t.mapResult(this.anchor), s = e.resolve(i);
    return r ? A.near(s) : new C(s);
  }
  content() {
    return new x(k.from(this.node), 0, 0);
  }
  eq(e) {
    return e instanceof C && e.anchor == this.anchor;
  }
  toJSON() {
    return { type: "node", anchor: this.anchor };
  }
  getBookmark() {
    return new jr(this.anchor);
  }
  /**
  @internal
  */
  static fromJSON(e, t) {
    if (typeof t.anchor != "number")
      throw new RangeError("Invalid input for NodeSelection.fromJSON");
    return new C(e.resolve(t.anchor));
  }
  /**
  Create a node selection from non-resolved positions.
  */
  static create(e, t) {
    return new C(e.resolve(t));
  }
  /**
  Determines whether the given node may be selected as a node
  selection.
  */
  static isSelectable(e) {
    return !e.isText && e.type.spec.selectable !== !1;
  }
}
C.prototype.visible = !1;
A.jsonID("node", C);
class jr {
  constructor(e) {
    this.anchor = e;
  }
  map(e) {
    let { deleted: t, pos: r } = e.mapResult(this.anchor);
    return t ? new Wn(r, r) : new jr(r);
  }
  resolve(e) {
    let t = e.resolve(this.anchor), r = t.nodeAfter;
    return r && C.isSelectable(r) ? new C(t) : A.near(t);
  }
}
class se extends A {
  /**
  Create an all-selection over the given document.
  */
  constructor(e) {
    super(e.resolve(0), e.resolve(e.content.size));
  }
  replace(e, t = x.empty) {
    if (t == x.empty) {
      e.delete(0, e.doc.content.size);
      let r = A.atStart(e.doc);
      r.eq(e.selection) || e.setSelection(r);
    } else
      super.replace(e, t);
  }
  toJSON() {
    return { type: "all" };
  }
  /**
  @internal
  */
  static fromJSON(e) {
    return new se(e);
  }
  map(e) {
    return new se(e);
  }
  eq(e) {
    return e instanceof se;
  }
  getBookmark() {
    return Nc;
  }
}
A.jsonID("all", se);
const Nc = {
  map() {
    return this;
  },
  resolve(n) {
    return new se(n);
  }
};
function at(n, e, t, r, i, s = !1) {
  if (e.inlineContent)
    return T.create(n, t);
  for (let o = r - (i > 0 ? 0 : 1); i > 0 ? o < e.childCount : o >= 0; o += i) {
    let l = e.child(o);
    if (l.isAtom) {
      if (!s && C.isSelectable(l))
        return C.create(n, t - (i < 0 ? l.nodeSize : 0));
    } else {
      let a = at(n, l, t + i, i < 0 ? l.childCount : 0, i, s);
      if (a)
        return a;
    }
    t += l.nodeSize * i;
  }
  return null;
}
function qi(n, e, t) {
  let r = n.steps.length - 1;
  if (r < e)
    return;
  let i = n.steps[r];
  if (!(i instanceof F || i instanceof _))
    return;
  let s = n.mapping.maps[r], o;
  s.forEach((l, a, u, c) => {
    o == null && (o = c);
  }), n.setSelection(A.near(n.doc.resolve(o), t));
}
const Ki = 1, cn = 2, Ji = 4;
class Oc extends Wr {
  /**
  @internal
  */
  constructor(e) {
    super(e.doc), this.curSelectionFor = 0, this.updated = 0, this.meta = /* @__PURE__ */ Object.create(null), this.time = Date.now(), this.curSelection = e.selection, this.storedMarks = e.storedMarks;
  }
  /**
  The transaction's current selection. This defaults to the editor
  selection [mapped](https://prosemirror.net/docs/ref/#state.Selection.map) through the steps in the
  transaction, but can be overwritten with
  [`setSelection`](https://prosemirror.net/docs/ref/#state.Transaction.setSelection).
  */
  get selection() {
    return this.curSelectionFor < this.steps.length && (this.curSelection = this.curSelection.map(this.doc, this.mapping.slice(this.curSelectionFor)), this.curSelectionFor = this.steps.length), this.curSelection;
  }
  /**
  Update the transaction's current selection. Will determine the
  selection that the editor gets when the transaction is applied.
  */
  setSelection(e) {
    if (e.$from.doc != this.doc)
      throw new RangeError("Selection passed to setSelection must point at the current document");
    return this.curSelection = e, this.curSelectionFor = this.steps.length, this.updated = (this.updated | Ki) & ~cn, this.storedMarks = null, this;
  }
  /**
  Whether the selection was explicitly updated by this transaction.
  */
  get selectionSet() {
    return (this.updated & Ki) > 0;
  }
  /**
  Set the current stored marks.
  */
  setStoredMarks(e) {
    return this.storedMarks = e, this.updated |= cn, this;
  }
  /**
  Make sure the current stored marks or, if that is null, the marks
  at the selection, match the given set of marks. Does nothing if
  this is already the case.
  */
  ensureMarks(e) {
    return z.sameSet(this.storedMarks || this.selection.$from.marks(), e) || this.setStoredMarks(e), this;
  }
  /**
  Add a mark to the set of stored marks.
  */
  addStoredMark(e) {
    return this.ensureMarks(e.addToSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Remove a mark or mark type from the set of stored marks.
  */
  removeStoredMark(e) {
    return this.ensureMarks(e.removeFromSet(this.storedMarks || this.selection.$head.marks()));
  }
  /**
  Whether the stored marks were explicitly set for this transaction.
  */
  get storedMarksSet() {
    return (this.updated & cn) > 0;
  }
  /**
  @internal
  */
  addStep(e, t) {
    super.addStep(e, t), this.updated = this.updated & ~cn, this.storedMarks = null;
  }
  /**
  Update the timestamp for the transaction.
  */
  setTime(e) {
    return this.time = e, this;
  }
  /**
  Replace the current selection with the given slice.
  */
  replaceSelection(e) {
    return this.selection.replace(this, e), this;
  }
  /**
  Replace the selection with the given node. When `inheritMarks` is
  true and the content is inline, it inherits the marks from the
  place where it is inserted.
  */
  replaceSelectionWith(e, t = !0) {
    let r = this.selection;
    return t && (e = e.mark(this.storedMarks || (r.empty ? r.$from.marks() : r.$from.marksAcross(r.$to) || z.none))), r.replaceWith(this, e), this;
  }
  /**
  Delete the selection.
  */
  deleteSelection() {
    return this.selection.replace(this), this;
  }
  /**
  Replace the given range, or the selection if no range is given,
  with a text node containing the given string.
  */
  insertText(e, t, r) {
    let i = this.doc.type.schema;
    if (t == null)
      return e ? this.replaceSelectionWith(i.text(e), !0) : this.deleteSelection();
    {
      if (r == null && (r = t), !e)
        return this.deleteRange(t, r);
      let s = this.storedMarks;
      if (!s) {
        let o = this.doc.resolve(t);
        s = r == t ? o.marks() : o.marksAcross(this.doc.resolve(r));
      }
      return this.replaceRangeWith(t, r, i.text(e, s)), !this.selection.empty && this.selection.to == t + e.length && this.setSelection(A.near(this.selection.$to)), this;
    }
  }
  /**
  Store a metadata property in this transaction, keyed either by
  name or by plugin.
  */
  setMeta(e, t) {
    return this.meta[typeof e == "string" ? e : e.key] = t, this;
  }
  /**
  Retrieve a metadata property for a given name or plugin.
  */
  getMeta(e) {
    return this.meta[typeof e == "string" ? e : e.key];
  }
  /**
  Returns true if this transaction doesn't contain any metadata,
  and can thus safely be extended.
  */
  get isGeneric() {
    for (let e in this.meta)
      return !1;
    return !0;
  }
  /**
  Indicate that the editor should scroll the selection into view
  when updated to the state produced by this transaction.
  */
  scrollIntoView() {
    return this.updated |= Ji, this;
  }
  /**
  True when this transaction has had `scrollIntoView` called on it.
  */
  get scrolledIntoView() {
    return (this.updated & Ji) > 0;
  }
}
function Ui(n, e) {
  return !e || !n ? n : n.bind(e);
}
class Rt {
  constructor(e, t, r) {
    this.name = e, this.init = Ui(t.init, r), this.apply = Ui(t.apply, r);
  }
}
const Ac = [
  new Rt("doc", {
    init(n) {
      return n.doc || n.schema.topNodeType.createAndFill();
    },
    apply(n) {
      return n.doc;
    }
  }),
  new Rt("selection", {
    init(n, e) {
      return n.selection || A.atStart(e.doc);
    },
    apply(n) {
      return n.selection;
    }
  }),
  new Rt("storedMarks", {
    init(n) {
      return n.storedMarks || null;
    },
    apply(n, e, t, r) {
      return r.selection.$cursor ? n.storedMarks : null;
    }
  }),
  new Rt("scrollToSelection", {
    init() {
      return 0;
    },
    apply(n, e) {
      return n.scrolledIntoView ? e + 1 : e;
    }
  })
];
class rr {
  constructor(e, t) {
    this.schema = e, this.plugins = [], this.pluginsByKey = /* @__PURE__ */ Object.create(null), this.fields = Ac.slice(), t && t.forEach((r) => {
      if (this.pluginsByKey[r.key])
        throw new RangeError("Adding different instances of a keyed plugin (" + r.key + ")");
      this.plugins.push(r), this.pluginsByKey[r.key] = r, r.spec.state && this.fields.push(new Rt(r.key, r.spec.state, r));
    });
  }
}
class Me {
  /**
  @internal
  */
  constructor(e) {
    this.config = e;
  }
  /**
  The schema of the state's document.
  */
  get schema() {
    return this.config.schema;
  }
  /**
  The plugins that are active in this state.
  */
  get plugins() {
    return this.config.plugins;
  }
  /**
  Apply the given transaction to produce a new state.
  */
  apply(e) {
    return this.applyTransaction(e).state;
  }
  /**
  @internal
  */
  filterTransaction(e, t = -1) {
    for (let r = 0; r < this.config.plugins.length; r++)
      if (r != t) {
        let i = this.config.plugins[r];
        if (i.spec.filterTransaction && !i.spec.filterTransaction.call(i, e, this))
          return !1;
      }
    return !0;
  }
  /**
  Verbose variant of [`apply`](https://prosemirror.net/docs/ref/#state.EditorState.apply) that
  returns the precise transactions that were applied (which might
  be influenced by the [transaction
  hooks](https://prosemirror.net/docs/ref/#state.PluginSpec.filterTransaction) of
  plugins) along with the new state.
  */
  applyTransaction(e) {
    if (!this.filterTransaction(e))
      return { state: this, transactions: [] };
    let t = [e], r = this.applyInner(e), i = null;
    for (; ; ) {
      let s = !1;
      for (let o = 0; o < this.config.plugins.length; o++) {
        let l = this.config.plugins[o];
        if (l.spec.appendTransaction) {
          let a = i ? i[o].n : 0, u = i ? i[o].state : this, c = a < t.length && l.spec.appendTransaction.call(l, a ? t.slice(a) : t, u, r);
          if (c && r.filterTransaction(c, o)) {
            if (c.setMeta("appendedTransaction", e), !i) {
              i = [];
              for (let f = 0; f < this.config.plugins.length; f++)
                i.push(f < o ? { state: r, n: t.length } : { state: this, n: 0 });
            }
            t.push(c), r = r.applyInner(c), s = !0;
          }
          i && (i[o] = { state: r, n: t.length });
        }
      }
      if (!s)
        return { state: r, transactions: t };
    }
  }
  /**
  @internal
  */
  applyInner(e) {
    if (!e.before.eq(this.doc))
      throw new RangeError("Applying a mismatched transaction");
    let t = new Me(this.config), r = this.config.fields;
    for (let i = 0; i < r.length; i++) {
      let s = r[i];
      t[s.name] = s.apply(e, this[s.name], this, t);
    }
    return t;
  }
  /**
  Accessor that constructs and returns a new [transaction](https://prosemirror.net/docs/ref/#state.Transaction) from this state.
  */
  get tr() {
    return new Oc(this);
  }
  /**
  Create a new state.
  */
  static create(e) {
    let t = new rr(e.doc ? e.doc.type.schema : e.schema, e.plugins), r = new Me(t);
    for (let i = 0; i < t.fields.length; i++)
      r[t.fields[i].name] = t.fields[i].init(e, r);
    return r;
  }
  /**
  Create a new state based on this one, but with an adjusted set
  of active plugins. State fields that exist in both sets of
  plugins are kept unchanged. Those that no longer exist are
  dropped, and those that are new are initialized using their
  [`init`](https://prosemirror.net/docs/ref/#state.StateField.init) method, passing in the new
  configuration object..
  */
  reconfigure(e) {
    let t = new rr(this.schema, e.plugins), r = t.fields, i = new Me(t);
    for (let s = 0; s < r.length; s++) {
      let o = r[s].name;
      i[o] = this.hasOwnProperty(o) ? this[o] : r[s].init(e, i);
    }
    return i;
  }
  /**
  Serialize this state to JSON. If you want to serialize the state
  of plugins, pass an object mapping property names to use in the
  resulting JSON object to plugin objects. The argument may also be
  a string or number, in which case it is ignored, to support the
  way `JSON.stringify` calls `toString` methods.
  */
  toJSON(e) {
    let t = { doc: this.doc.toJSON(), selection: this.selection.toJSON() };
    if (this.storedMarks && (t.storedMarks = this.storedMarks.map((r) => r.toJSON())), e && typeof e == "object")
      for (let r in e) {
        if (r == "doc" || r == "selection")
          throw new RangeError("The JSON fields `doc` and `selection` are reserved");
        let i = e[r], s = i.spec.state;
        s && s.toJSON && (t[r] = s.toJSON.call(i, this[i.key]));
      }
    return t;
  }
  /**
  Deserialize a JSON representation of a state. `config` should
  have at least a `schema` field, and should contain array of
  plugins to initialize the state with. `pluginFields` can be used
  to deserialize the state of plugins, by associating plugin
  instances with the property names they use in the JSON object.
  */
  static fromJSON(e, t, r) {
    if (!t)
      throw new RangeError("Invalid input for EditorState.fromJSON");
    if (!e.schema)
      throw new RangeError("Required config field 'schema' missing");
    let i = new rr(e.schema, e.plugins), s = new Me(i);
    return i.fields.forEach((o) => {
      if (o.name == "doc")
        s.doc = Ue.fromJSON(e.schema, t.doc);
      else if (o.name == "selection")
        s.selection = A.fromJSON(s.doc, t.selection);
      else if (o.name == "storedMarks")
        t.storedMarks && (s.storedMarks = t.storedMarks.map(e.schema.markFromJSON));
      else {
        if (r)
          for (let l in r) {
            let a = r[l], u = a.spec.state;
            if (a.key == o.name && u && u.fromJSON && Object.prototype.hasOwnProperty.call(t, l)) {
              s[o.name] = u.fromJSON.call(a, e, t[l], s);
              return;
            }
          }
        s[o.name] = o.init(e, s);
      }
    }), s;
  }
}
function $o(n, e, t) {
  for (let r in n) {
    let i = n[r];
    i instanceof Function ? i = i.bind(e) : r == "handleDOMEvents" && (i = $o(i, e, {})), t[r] = i;
  }
  return t;
}
class ne {
  /**
  Create a plugin.
  */
  constructor(e) {
    this.spec = e, this.props = {}, e.props && $o(e.props, this, this.props), this.key = e.key ? e.key.key : Bo("plugin");
  }
  /**
  Extract the plugin's state field from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const ir = /* @__PURE__ */ Object.create(null);
function Bo(n) {
  return n in ir ? n + "$" + ++ir[n] : (ir[n] = 0, n + "$");
}
class oe {
  /**
  Create a plugin key.
  */
  constructor(e = "key") {
    this.key = Bo(e);
  }
  /**
  Get the active plugin with this key, if any, from an editor
  state.
  */
  get(e) {
    return e.config.pluginsByKey[this.key];
  }
  /**
  Get the plugin's state from an editor state.
  */
  getState(e) {
    return e[this.key];
  }
}
const Lo = (n, e) => n.selection.empty ? !1 : (e && e(n.tr.deleteSelection().scrollIntoView()), !0);
function Fo(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("backward", n) : t.parentOffset > 0) ? null : t;
}
const Vo = (n, e, t) => {
  let r = Fo(n, t);
  if (!r)
    return !1;
  let i = Hr(r);
  if (!i) {
    let o = r.blockRange(), l = o && Ct(o);
    return l == null ? !1 : (e && e(n.tr.lift(o, l).scrollIntoView()), !0);
  }
  let s = i.nodeBefore;
  if (Go(n, i, e, -1))
    return !0;
  if (r.parent.content.size == 0 && (mt(s, "end") || C.isSelectable(s)))
    for (let o = r.depth; ; o--) {
      let l = Vn(n.doc, r.before(o), r.after(o), x.empty);
      if (l && l.slice.size < l.to - l.from) {
        if (e) {
          let a = n.tr.step(l);
          a.setSelection(mt(s, "end") ? A.findFrom(a.doc.resolve(a.mapping.map(i.pos, -1)), -1) : C.create(a.doc, i.pos - s.nodeSize)), e(a.scrollIntoView());
        }
        return !0;
      }
      if (o == 1 || r.node(o - 1).childCount > 1)
        break;
    }
  return s.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos - s.nodeSize, i.pos).scrollIntoView()), !0) : !1;
}, Rc = (n, e, t) => {
  let r = Fo(n, t);
  if (!r)
    return !1;
  let i = Hr(r);
  return i ? Wo(n, i, e) : !1;
}, Dc = (n, e, t) => {
  let r = Ho(n, t);
  if (!r)
    return !1;
  let i = _r(r);
  return i ? Wo(n, i, e) : !1;
};
function Wo(n, e, t) {
  let r = e.nodeBefore, i = r, s = e.pos - 1;
  for (; !i.isTextblock; s--) {
    if (i.type.spec.isolating)
      return !1;
    let c = i.lastChild;
    if (!c)
      return !1;
    i = c;
  }
  let o = e.nodeAfter, l = o, a = e.pos + 1;
  for (; !l.isTextblock; a++) {
    if (l.type.spec.isolating)
      return !1;
    let c = l.firstChild;
    if (!c)
      return !1;
    l = c;
  }
  let u = Vn(n.doc, s, a, x.empty);
  if (!u || u.from != s || u instanceof F && u.slice.size >= a - s)
    return !1;
  if (t) {
    let c = n.tr.step(u);
    c.setSelection(T.create(c.doc, s)), t(c.scrollIntoView());
  }
  return !0;
}
function mt(n, e, t = !1) {
  for (let r = n; r; r = e == "start" ? r.firstChild : r.lastChild) {
    if (r.isTextblock)
      return !0;
    if (t && r.childCount != 1)
      return !1;
  }
  return !1;
}
const jo = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, s = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("backward", n) : r.parentOffset > 0)
      return !1;
    s = Hr(r);
  }
  let o = s && s.nodeBefore;
  return !o || !C.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(C.create(n.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
};
function Hr(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      if (n.index(e) > 0)
        return n.doc.resolve(n.before(e + 1));
      if (n.node(e).type.spec.isolating)
        break;
    }
  return null;
}
function Ho(n, e) {
  let { $cursor: t } = n.selection;
  return !t || (e ? !e.endOfTextblock("forward", n) : t.parentOffset < t.parent.content.size) ? null : t;
}
const _o = (n, e, t) => {
  let r = Ho(n, t);
  if (!r)
    return !1;
  let i = _r(r);
  if (!i)
    return !1;
  let s = i.nodeAfter;
  if (Go(n, i, e, 1))
    return !0;
  if (r.parent.content.size == 0 && (mt(s, "start") || C.isSelectable(s))) {
    let o = Vn(n.doc, r.before(), r.after(), x.empty);
    if (o && o.slice.size < o.to - o.from) {
      if (e) {
        let l = n.tr.step(o);
        l.setSelection(mt(s, "start") ? A.findFrom(l.doc.resolve(l.mapping.map(i.pos)), 1) : C.create(l.doc, l.mapping.map(i.pos))), e(l.scrollIntoView());
      }
      return !0;
    }
  }
  return s.isAtom && i.depth == r.depth - 1 ? (e && e(n.tr.delete(i.pos, i.pos + s.nodeSize).scrollIntoView()), !0) : !1;
}, qo = (n, e, t) => {
  let { $head: r, empty: i } = n.selection, s = r;
  if (!i)
    return !1;
  if (r.parent.isTextblock) {
    if (t ? !t.endOfTextblock("forward", n) : r.parentOffset < r.parent.content.size)
      return !1;
    s = _r(r);
  }
  let o = s && s.nodeAfter;
  return !o || !C.isSelectable(o) ? !1 : (e && e(n.tr.setSelection(C.create(n.doc, s.pos)).scrollIntoView()), !0);
};
function _r(n) {
  if (!n.parent.type.spec.isolating)
    for (let e = n.depth - 1; e >= 0; e--) {
      let t = n.node(e);
      if (n.index(e) + 1 < t.childCount)
        return n.doc.resolve(n.after(e + 1));
      if (t.type.spec.isolating)
        break;
    }
  return null;
}
const Ic = (n, e) => {
  let t = n.selection, r = t instanceof C, i;
  if (r) {
    if (t.node.isTextblock || !We(n.doc, t.from))
      return !1;
    i = t.from;
  } else if (i = Fn(n.doc, t.from, -1), i == null)
    return !1;
  if (e) {
    let s = n.tr.join(i);
    r && s.setSelection(C.create(s.doc, i - n.doc.resolve(i).nodeBefore.nodeSize)), e(s.scrollIntoView());
  }
  return !0;
}, Pc = (n, e) => {
  let t = n.selection, r;
  if (t instanceof C) {
    if (t.node.isTextblock || !We(n.doc, t.to))
      return !1;
    r = t.to;
  } else if (r = Fn(n.doc, t.to, 1), r == null)
    return !1;
  return e && e(n.tr.join(r).scrollIntoView()), !0;
}, zc = (n, e) => {
  let { $from: t, $to: r } = n.selection, i = t.blockRange(r), s = i && Ct(i);
  return s == null ? !1 : (e && e(n.tr.lift(i, s).scrollIntoView()), !0);
}, Ko = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  return !t.parent.type.spec.code || !t.sameParent(r) ? !1 : (e && e(n.tr.insertText(`
`).scrollIntoView()), !0);
};
function qr(n) {
  for (let e = 0; e < n.edgeCount; e++) {
    let { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs())
      return t;
  }
  return null;
}
const $c = (n, e) => {
  let { $head: t, $anchor: r } = n.selection;
  if (!t.parent.type.spec.code || !t.sameParent(r))
    return !1;
  let i = t.node(-1), s = t.indexAfter(-1), o = qr(i.contentMatchAt(s));
  if (!o || !i.canReplaceWith(s, s, o))
    return !1;
  if (e) {
    let l = t.after(), a = n.tr.replaceWith(l, l, o.createAndFill());
    a.setSelection(A.near(a.doc.resolve(l), 1)), e(a.scrollIntoView());
  }
  return !0;
}, Jo = (n, e) => {
  let t = n.selection, { $from: r, $to: i } = t;
  if (t instanceof se || r.parent.inlineContent || i.parent.inlineContent)
    return !1;
  let s = qr(i.parent.contentMatchAt(i.indexAfter()));
  if (!s || !s.isTextblock)
    return !1;
  if (e) {
    let o = (!r.parentOffset && i.index() < i.parent.childCount ? r : i).pos, l = n.tr.insert(o, s.createAndFill());
    l.setSelection(T.create(l.doc, o + 1)), e(l.scrollIntoView());
  }
  return !0;
}, Uo = (n, e) => {
  let { $cursor: t } = n.selection;
  if (!t || t.parent.content.size)
    return !1;
  if (t.depth > 1 && t.after() != t.end(-1)) {
    let s = t.before();
    if (Te(n.doc, s))
      return e && e(n.tr.split(s).scrollIntoView()), !0;
  }
  let r = t.blockRange(), i = r && Ct(r);
  return i == null ? !1 : (e && e(n.tr.lift(r, i).scrollIntoView()), !0);
};
function Bc(n) {
  return (e, t) => {
    if (e.selection instanceof C && e.selection.node.isBlock) {
      let { $from: d } = e.selection;
      return !d.parentOffset || !Te(e.doc, d.pos) ? !1 : (t && t(e.tr.split(d.pos).scrollIntoView()), !0);
    }
    if (!e.selection.$from.depth)
      return !1;
    let r = e.tr;
    !e.selection.empty && (e.selection instanceof T || e.selection instanceof se) && r.deleteSelection();
    let { $from: i } = r.selection, s = r.steps.length, o = [], l, a, u = !1, c = !1;
    for (let d = i.depth; ; d--)
      if (i.node(d).isBlock) {
        u = i.end(d) == i.pos + (i.depth - d), c = i.start(d) == i.pos - (i.depth - d), a = qr(i.node(d - 1).contentMatchAt(i.indexAfter(d - 1))), o.unshift(u && a ? { type: a } : null), l = d;
        break;
      } else {
        if (d == 1)
          return !1;
        o.unshift(null);
      }
    let f = i.pos, h = Te(r.doc, f, o.length, o);
    if (h || (o[0] = a ? { type: a } : null, h = Te(r.doc, f, o.length, o)), !h)
      return !1;
    if (r.split(f, o.length, o), !u && c && i.node(l).type != a) {
      let d = r.mapping.slice(s), p = d.map(i.before(l)), m = r.doc.resolve(p);
      a && i.node(l - 1).canReplaceWith(m.index(), m.index() + 1, a) && r.setNodeMarkup(d.map(i.before(l)), a);
    }
    return t && t(r.scrollIntoView()), !0;
  };
}
const Lc = Bc(), Fc = (n, e) => {
  let { $from: t, to: r } = n.selection, i, s = t.sharedDepth(r);
  return s == 0 ? !1 : (i = t.before(s), e && e(n.tr.setSelection(C.create(n.doc, i))), !0);
};
function Vc(n, e, t) {
  let r = e.nodeBefore, i = e.nodeAfter, s = e.index();
  return !r || !i || !r.type.compatibleContent(i.type) ? !1 : !r.content.size && e.parent.canReplace(s - 1, s) ? (t && t(n.tr.delete(e.pos - r.nodeSize, e.pos).scrollIntoView()), !0) : !e.parent.canReplace(s, s + 1) || !(i.isTextblock || We(n.doc, e.pos)) ? !1 : (t && t(n.tr.join(e.pos).scrollIntoView()), !0);
}
function Go(n, e, t, r) {
  let i = e.nodeBefore, s = e.nodeAfter, o, l, a = i.type.spec.isolating || s.type.spec.isolating;
  if (!a && Vc(n, e, t))
    return !0;
  let u = !a && e.parent.canReplace(e.index(), e.index() + 1);
  if (u && (o = (l = i.contentMatchAt(i.childCount)).findWrapping(s.type)) && l.matchType(o[0] || s.type).validEnd) {
    if (t) {
      let d = e.pos + s.nodeSize, p = k.empty;
      for (let y = o.length - 1; y >= 0; y--)
        p = k.from(o[y].create(null, p));
      p = k.from(i.copy(p));
      let m = n.tr.step(new _(e.pos - 1, d, e.pos, d, new x(p, 1, 0), o.length, !0)), g = m.doc.resolve(d + 2 * o.length);
      g.nodeAfter && g.nodeAfter.type == i.type && We(m.doc, g.pos) && m.join(g.pos), t(m.scrollIntoView());
    }
    return !0;
  }
  let c = s.type.spec.isolating || r > 0 && a ? null : A.findFrom(e, 1), f = c && c.$from.blockRange(c.$to), h = f && Ct(f);
  if (h != null && h >= e.depth)
    return t && t(n.tr.lift(f, h).scrollIntoView()), !0;
  if (u && mt(s, "start", !0) && mt(i, "end")) {
    let d = i, p = [];
    for (; p.push(d), !d.isTextblock; )
      d = d.lastChild;
    let m = s, g = 1;
    for (; !m.isTextblock; m = m.firstChild)
      g++;
    if (d.canReplace(d.childCount, d.childCount, m.content)) {
      if (t) {
        let y = k.empty;
        for (let b = p.length - 1; b >= 0; b--)
          y = k.from(p[b].copy(y));
        let w = n.tr.step(new _(e.pos - p.length, e.pos + s.nodeSize, e.pos + g, e.pos + s.nodeSize - g, new x(y, p.length, 0), 0, !0));
        t(w.scrollIntoView());
      }
      return !0;
    }
  }
  return !1;
}
function Yo(n) {
  return function(e, t) {
    let r = e.selection, i = n < 0 ? r.$from : r.$to, s = i.depth;
    for (; i.node(s).isInline; ) {
      if (!s)
        return !1;
      s--;
    }
    return i.node(s).isTextblock ? (t && t(e.tr.setSelection(T.create(e.doc, n < 0 ? i.start(s) : i.end(s)))), !0) : !1;
  };
}
const Wc = Yo(-1), jc = Yo(1);
function Hc(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: s } = t.selection, o = i.blockRange(s), l = o && Vr(o, n, e);
    return l ? (r && r(t.tr.wrap(o, l).scrollIntoView()), !0) : !1;
  };
}
function Gi(n, e = null) {
  return function(t, r) {
    let i = !1;
    for (let s = 0; s < t.selection.ranges.length && !i; s++) {
      let { $from: { pos: o }, $to: { pos: l } } = t.selection.ranges[s];
      t.doc.nodesBetween(o, l, (a, u) => {
        if (i)
          return !1;
        if (!(!a.isTextblock || a.hasMarkup(n, e)))
          if (a.type == n)
            i = !0;
          else {
            let c = t.doc.resolve(u), f = c.index();
            i = c.parent.canReplaceWith(f, f + 1, n);
          }
      });
    }
    if (!i)
      return !1;
    if (r) {
      let s = t.tr;
      for (let o = 0; o < t.selection.ranges.length; o++) {
        let { $from: { pos: l }, $to: { pos: a } } = t.selection.ranges[o];
        s.setBlockType(l, a, n, e);
      }
      r(s.scrollIntoView());
    }
    return !0;
  };
}
function Kr(...n) {
  return function(e, t, r) {
    for (let i = 0; i < n.length; i++)
      if (n[i](e, t, r))
        return !0;
    return !1;
  };
}
Kr(Lo, Vo, jo);
Kr(Lo, _o, qo);
Kr(Ko, Jo, Uo, Lc);
typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform && os.platform() == "darwin";
function _c(n, e = null) {
  return function(t, r) {
    let { $from: i, $to: s } = t.selection, o = i.blockRange(s);
    if (!o)
      return !1;
    let l = r ? t.tr : null;
    return qc(l, o, n, e) ? (r && r(l.scrollIntoView()), !0) : !1;
  };
}
function qc(n, e, t, r = null) {
  let i = !1, s = e, o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(t) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0)
      return !1;
    let a = o.resolve(e.start - 2);
    s = new Mn(a, a, e.depth), e.endIndex < e.parent.childCount && (e = new Mn(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), i = !0;
  }
  let l = Vr(s, t, r, e);
  return l ? (n && Kc(n, e, l, i, t), !0) : !1;
}
function Kc(n, e, t, r, i) {
  let s = k.empty;
  for (let c = t.length - 1; c >= 0; c--)
    s = k.from(t[c].type.create(t[c].attrs, s));
  n.step(new _(e.start - (r ? 2 : 0), e.end, e.start, e.end, new x(s, 0, 0), t.length, !0));
  let o = 0;
  for (let c = 0; c < t.length; c++)
    t[c].type == i && (o = c + 1);
  let l = t.length - o, a = e.start + t.length - (r ? 2 : 0), u = e.parent;
  for (let c = e.startIndex, f = e.endIndex, h = !0; c < f; c++, h = !1)
    !h && Te(n.doc, a, l) && (n.split(a, l), a += 2 * l), a += u.child(c).nodeSize;
  return n;
}
function Jc(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, s = r.blockRange(i, (o) => o.childCount > 0 && o.firstChild.type == n);
    return s ? t ? r.node(s.depth - 1).type == n ? Uc(e, t, n, s) : Gc(e, t, s) : !0 : !1;
  };
}
function Uc(n, e, t, r) {
  let i = n.tr, s = r.end, o = r.$to.end(r.depth);
  s < o && (i.step(new _(s - 1, o, s, o, new x(k.from(t.create(null, r.parent.copy())), 1, 0), 1, !0)), r = new Mn(i.doc.resolve(r.$from.pos), i.doc.resolve(o), r.depth));
  const l = Ct(r);
  if (l == null)
    return !1;
  i.lift(r, l);
  let a = i.doc.resolve(i.mapping.map(s, -1) - 1);
  return We(i.doc, a.pos) && a.nodeBefore.type == a.nodeAfter.type && i.join(a.pos), e(i.scrollIntoView()), !0;
}
function Gc(n, e, t) {
  let r = n.tr, i = t.parent;
  for (let d = t.end, p = t.endIndex - 1, m = t.startIndex; p > m; p--)
    d -= i.child(p).nodeSize, r.delete(d - 1, d + 1);
  let s = r.doc.resolve(t.start), o = s.nodeAfter;
  if (r.mapping.map(t.end) != t.start + s.nodeAfter.nodeSize)
    return !1;
  let l = t.startIndex == 0, a = t.endIndex == i.childCount, u = s.node(-1), c = s.index(-1);
  if (!u.canReplace(c + (l ? 0 : 1), c + 1, o.content.append(a ? k.empty : k.from(i))))
    return !1;
  let f = s.pos, h = f + o.nodeSize;
  return r.step(new _(f - (l ? 1 : 0), h + (a ? 1 : 0), f + 1, h - 1, new x((l ? k.empty : k.from(i.copy(k.empty))).append(a ? k.empty : k.from(i.copy(k.empty))), l ? 0 : 1, a ? 0 : 1), l ? 0 : 1)), e(r.scrollIntoView()), !0;
}
function Yc(n) {
  return function(e, t) {
    let { $from: r, $to: i } = e.selection, s = r.blockRange(i, (u) => u.childCount > 0 && u.firstChild.type == n);
    if (!s)
      return !1;
    let o = s.startIndex;
    if (o == 0)
      return !1;
    let l = s.parent, a = l.child(o - 1);
    if (a.type != n)
      return !1;
    if (t) {
      let u = a.lastChild && a.lastChild.type == l.type, c = k.from(u ? n.create() : null), f = new x(k.from(n.create(null, k.from(l.type.create(null, c)))), u ? 3 : 1, 0), h = s.start, d = s.end;
      t(e.tr.step(new _(h - (u ? 3 : 1), d, h, d, f, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
const Y = function(n) {
  for (var e = 0; ; e++)
    if (n = n.previousSibling, !n)
      return e;
};
function gt(n) {
  let e = n.assignedSlot || n.parentNode;
  return e && e.nodeType == 11 ? e.host : e;
}
let xr = null;
function ke(n, e, t) {
  let r = xr || (xr = document.createRange());
  return r.setEnd(n, t ?? n.nodeValue.length), r.setStart(n, e || 0), r;
}
function Zc() {
  xr = null;
}
function Bt(n, e, t, r) {
  return t && (Zi(n, e, t, r, -1) || Zi(n, e, t, r, 1));
}
const Yi = /^(img|br|input|textarea|hr)$/i;
function Zi(n, e, t, r, i) {
  for (var s; ; ) {
    if (n == t && e == r)
      return !0;
    if (e == (i < 0 ? 0 : H(n))) {
      let o = n.parentNode;
      if (!o || !v(o) || Kt(n) || Yi.test(n.nodeName) || n.contentEditable == "false")
        return !1;
      e = Y(n) + (i < 0 ? 0 : 1), n = o;
    } else if (v(n)) {
      let o = n.childNodes[e + (i < 0 ? -1 : 0)];
      if (v(o) && o.contentEditable == "false")
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection)
          e += i;
        else
          return !1;
      else {
        if (Kt(o) || Yi.test(o.nodeName))
          return !1;
        n = o, e = i < 0 ? H(n) : 0;
      }
    } else
      return !1;
  }
}
function H(n) {
  return n.nodeType == 3 ? n.nodeValue.length : n.childNodes.length;
}
function v(n) {
  return n.nodeType == 1;
}
function W(n) {
  return n.nodeType == 3;
}
function yt(n, e) {
  return e ? n.contains(v(e) ? e : e.parentNode) : !1;
}
function Jr(n, e) {
  for (; ; ) {
    if (W(n) && e)
      return n;
    if (v(n) && e > 0) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e - 1], e = H(n);
    } else if (n.parentNode && !Kt(n, !0))
      e = Y(n), n = n.parentNode;
    else
      return null;
  }
}
function Ur(n, e) {
  for (; ; ) {
    if (W(n) && e < n.nodeValue.length)
      return n;
    if (v(n) && e < n.childNodes.length) {
      if (n.contentEditable == "false")
        return null;
      n = n.childNodes[e], e = 0;
    } else if (n.parentNode && !Kt(n, !0))
      e = Y(n) + 1, n = n.parentNode;
    else
      return null;
  }
}
function Xc(n, e, t) {
  for (let r = e == 0, i = e == H(n); r || i; ) {
    if (n == t)
      return !0;
    let s = Y(n);
    if (n = n.parentNode, !n)
      return !1;
    r = r && s == 0, i = i && s == H(n);
  }
}
function Kt(n, e = !1) {
  let t;
  for (let r = n; r && !(t = r.pmViewDesc); r = r.parentNode)
    ;
  return t && t.node && (!e || t.node.isBlock) && (t.dom == n || t.contentDOM == n);
}
function jn(n) {
  return n.focusNode && Bt(n.focusNode, n.focusOffset, n.anchorNode, n.anchorOffset);
}
function Zo(n, e) {
  n.collapse(e.anchorNode, e.anchorOffset), (e.focusNode != e.anchorNode || e.focusOffset != e.anchorOffset) && n.extend(e.focusNode, e.focusOffset);
}
function Qc(n, e) {
  let t = document.createEvent("Event");
  return t.initEvent("keydown", !0, !0), t.keyCode = n, t.key = t.code = e, t;
}
function eu(n) {
  let e = n.activeElement;
  for (; e && e.shadowRoot; )
    e = e.shadowRoot.activeElement;
  return e;
}
function tu(n, e, t) {
  if (n.caretPositionFromPoint)
    try {
      let r = n.caretPositionFromPoint(e, t);
      if (r)
        return { node: r.offsetNode, offset: Math.min(H(r.offsetNode), r.offset) };
    } catch {
    }
  if (n.caretRangeFromPoint) {
    let r = n.caretRangeFromPoint(e, t);
    if (r)
      return { node: r.startContainer, offset: Math.min(H(r.startContainer), r.startOffset) };
  }
}
const we = typeof navigator < "u" ? navigator : null, Xi = typeof document < "u" ? document : null, kt = we && we.userAgent || "", pe = /gecko\/(\d+)/i.test(kt) && !/edge?\//i.test(kt);
pe && +(/Firefox\/(\d+)/.exec(kt) || [0, 0])[1];
const wr = /Chrome\/(\d+)/.exec(kt), X = !!wr, Xo = wr ? +wr[1] : 0, Z = !!we && /Apple Computer/.test(we.vendor), bt = Z && (/Mobile\/\w+/.test(kt) || !!we && we.maxTouchPoints > 2), le = bt || (we ? /Mac/.test(we.platform) : !1), Qo = we ? /Win/.test(we.platform) : !1, ve = /Android \d/.test(kt), Hn = !!Xi && "webkitFontSmoothing" in Xi.documentElement.style, nu = Hn ? +(/\bAppleWebKit\/(\d+)/.exec(navigator.userAgent) || [0, 0])[1] : 0;
function ru(n) {
  let e = n.defaultView && n.defaultView.visualViewport;
  return e ? {
    left: 0,
    right: e.width,
    top: 0,
    bottom: e.height
  } : {
    left: 0,
    right: n.documentElement.clientWidth,
    top: 0,
    bottom: n.documentElement.clientHeight
  };
}
function Se(n, e) {
  return typeof n == "number" ? n : n[e];
}
function iu(n) {
  let e = n.getBoundingClientRect(), t = e.width / n.offsetWidth || 1, r = e.height / n.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + n.clientWidth * t,
    top: e.top,
    bottom: e.top + n.clientHeight * r
  };
}
function Qi(n, e, t) {
  for (; ; )
    if (t < 0 ? e : e < H(n)) {
      if (W(n))
        return be(ke(n, e + (t < 0 ? -1 : 0), e + (t > 0 ? 1 : 0)), -t);
      let r = n.childNodes[t < 0 ? e - 1 : e];
      if (W(r))
        n = r, e = t < 0 ? r.nodeValue.length : 0;
      else return v(r) ? be(r, -t) : null;
    } else {
      if (Kt(n, !0) || !n.parentNode)
        return null;
      e = Y(n) + (t < 0 ? 0 : 1), n = n.parentNode;
    }
}
function es(n, e, t) {
  if (!Sr(e) && e.left == 0)
    return;
  let r = n.someProp("scrollThreshold") || 0, i = n.someProp("scrollMargin") || 5, s = n.dom.ownerDocument;
  for (let o = t || n.dom; o; ) {
    if (!v(o)) {
      o = gt(o);
      continue;
    }
    let l = o == s.body, a = l ? ru(s) : iu(o), u = 0, c = 0;
    if (e.top < a.top + Se(r, "top") ? c = -(a.top - e.top + Se(i, "top")) : e.bottom > a.bottom - Se(r, "bottom") && (c = e.bottom - e.top > a.bottom - a.top ? e.top + Se(i, "top") - a.top : e.bottom - a.bottom + Se(i, "bottom")), e.left < a.left + Se(r, "left") ? u = -(a.left - e.left + Se(i, "left")) : e.right > a.right - Se(r, "right") && (u = e.right - a.right + Se(i, "right")), u || c)
      if (l)
        s.defaultView.scrollBy(u, c);
      else {
        let h = o.scrollLeft, d = o.scrollTop;
        c && (o.scrollTop += c), u && (o.scrollLeft += u);
        let p = o.scrollLeft - h, m = o.scrollTop - d;
        e = { left: e.left - p, top: e.top - m, right: e.right - p, bottom: e.bottom - m };
      }
    let f = l ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(f))
      break;
    o = f == "absolute" ? o.offsetParent : gt(o);
  }
}
function su(n) {
  let e = n.dom.getBoundingClientRect(), t = Math.max(0, e.top), r, i;
  for (let s = (e.left + e.right) / 2, o = t + 1; o < Math.min(innerHeight, e.bottom); o += 5) {
    let l = n.root.elementFromPoint(s, o);
    if (!l || l == n.dom || !n.dom.contains(l))
      continue;
    let a = l.getBoundingClientRect();
    if (a.top >= t - 20) {
      r = l, i = a.top;
      break;
    }
  }
  return { refDOM: r, refTop: i, stack: el(n.dom) };
}
function el(n) {
  let e = [], t = n.ownerDocument;
  for (let r = n; r && (e.push({ dom: r, top: r.scrollTop, left: r.scrollLeft }), n != t); r = gt(r))
    ;
  return e;
}
function ou({ refDOM: n, refTop: e, stack: t }) {
  let r = n ? n.getBoundingClientRect().top : 0;
  tl(t, r == 0 ? 0 : r - e);
}
function tl(n, e) {
  for (let t = 0; t < n.length; t++) {
    let { dom: r, top: i, left: s } = n[t];
    r.scrollTop != i + e && (r.scrollTop = i + e), r.scrollLeft != s && (r.scrollLeft = s);
  }
}
let rt = null;
function nl(n) {
  if (n.setActive)
    return n.setActive();
  if (rt)
    return n.focus(rt);
  let e = el(n);
  n.focus(rt == null ? {
    get preventScroll() {
      return rt = { preventScroll: !0 }, !0;
    }
  } : void 0), rt || (rt = !1, tl(e, 0));
}
function rl(n, e) {
  let t, r = 2e8, i, s = 0, o = e.top, l = e.top, a, u;
  for (let c = n.firstChild, f = 0; c; c = c.nextSibling, f++) {
    let h;
    if (v(c))
      h = c.getClientRects();
    else if (W(c))
      h = ke(c).getClientRects();
    else
      continue;
    for (let d = 0; d < h.length; d++) {
      let p = h[d];
      if (p.top <= o && p.bottom >= l) {
        o = Math.max(p.bottom, o), l = Math.min(p.top, l);
        let m = p.left > e.left ? p.left - e.left : p.right < e.left ? e.left - p.right : 0;
        if (m < r) {
          t = c, r = m, i = m && W(t) ? {
            left: p.right < e.left ? p.right : p.left,
            top: e.top
          } : e, v(c) && m && (s = f + (e.left >= (p.left + p.right) / 2 ? 1 : 0));
          continue;
        }
      } else p.top > e.top && !a && p.left <= e.left && p.right >= e.left && (a = c, u = { left: Math.max(p.left, Math.min(p.right, e.left)), top: p.top });
      !t && (e.left >= p.right && e.top >= p.top || e.left >= p.left && e.top >= p.bottom) && (s = f + 1);
    }
  }
  return !t && a && (t = a, i = u, r = 0), t && W(t) ? lu(t, i) : !t || r ? { node: n, offset: s } : rl(t, i);
}
function lu(n, e) {
  let t = n.nodeValue.length, r = document.createRange(), i;
  for (let s = 0; s < t; s++) {
    r.setEnd(n, s + 1), r.setStart(n, s);
    let o = be(r, 1);
    if (o.top != o.bottom && Gr(e, o)) {
      i = { node: n, offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0) };
      break;
    }
  }
  return r.detach(), i || { node: n, offset: 0 };
}
function Gr(n, e) {
  return n.left >= e.left - 1 && n.left <= e.right + 1 && n.top >= e.top - 1 && n.top <= e.bottom + 1;
}
function au(n, e) {
  let t = n.parentNode;
  return t && /^li$/i.test(t.nodeName) && e.left < n.getBoundingClientRect().left ? t : n;
}
function cu(n, e, t) {
  let { node: r, offset: i } = rl(e, t), s = -1;
  if (v(r) && !r.firstChild) {
    let o = r.getBoundingClientRect();
    s = o.left != o.right && t.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return { pos: n.docView.posFromDOM(r, i, s), affinity: il(r, i, t) };
}
function ts(n, e) {
  return n < e.left ? e.left - n : n > e.right ? n - e.right : 0;
}
function il(n, e, t) {
  let r = Qi(n, e, -1), i = Qi(n, e, 1);
  return r ? i ? r.bottom <= i.top ? t.top > (r.bottom + i.top) / 2 ? 1 : -1 : ts(t.left, r) < ts(t.left, i) ? -1 : 1 : -1 : 1;
}
function uu(n, e, t, r) {
  let i = -1;
  for (let s = e; s != n.dom; ) {
    let o = n.docView.nearestDesc(s, !0), l;
    if (!o)
      return null;
    if (v(o.dom) && ((l = o.dom.getBoundingClientRect()).width || l.height)) {
      if (!o.contentDOM && !o.node.isText && r.left >= l.left && r.left <= l.right && r.top >= l.top && r.top <= l.bottom) {
        let a = o.node.isBlock ? r.top < (l.top + l.bottom) / 2 : r.left < (l.left + l.right) / 2;
        return { pos: a ? o.posBefore : o.posAfter, affinity: a ? 1 : -1 };
      }
      o.node.isBlock && o.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(o.dom.nodeName) && (r.top < l.top || r.top > l.bottom) && (i = r.top < l.top ? o.posBefore : o.posAfter);
    }
    s = o.dom.parentNode;
  }
  return i > -1 ? { pos: i, affinity: 0 } : {
    pos: n.docView.posFromDOM(e, t, -1),
    affinity: il(e, t, r)
  };
}
function sl(n, e, t) {
  let r = n.childNodes.length;
  if (r && t.top < t.bottom)
    for (let i = Math.max(0, Math.min(r - 1, Math.floor(r * (e.top - t.top) / (t.bottom - t.top)) - 2)), s = i; ; ) {
      let o = n.childNodes[s];
      if (v(o)) {
        let l = o.getClientRects();
        for (let a = 0; a < l.length; a++) {
          let u = l[a];
          if (Gr(e, u))
            return sl(o, e, u);
        }
      }
      if ((s = (s + 1) % r) == i)
        break;
    }
  return n;
}
function fu(n, e) {
  let t = n.dom.ownerDocument, r, i = 0, s = tu(t, e.left, e.top);
  s && ({ node: r, offset: i } = s);
  let o = (n.root.elementFromPoint ? n.root : t).elementFromPoint(e.left, e.top), l, a = 0;
  if (!o || !n.dom.contains(o)) {
    let c = n.dom.getBoundingClientRect();
    if (!Gr(e, c) || (o = sl(n.dom, e, c), !o))
      return null;
  }
  if (Z)
    for (let c = o; r && c; c = gt(c))
      c.draggable && (r = void 0);
  if (o = au(o, e), r) {
    if (pe && v(r) && (i = Math.min(i, r.childNodes.length), i < r.childNodes.length)) {
      let f = r.childNodes[i], h;
      f.nodeName == "IMG" && (h = f.getBoundingClientRect()).right <= e.left && h.bottom > e.top && i++;
    }
    let c;
    if (Hn && i && v(r) && v(c = r.childNodes[i - 1]) && c.contentEditable == "false" && c.getBoundingClientRect().top >= e.top && i--, r == n.dom && i == r.childNodes.length - 1 && v(r.lastChild) && e.top > r.lastChild.getBoundingClientRect().bottom)
      l = n.state.doc.content.size;
    else if (i == 0 || !v(r) || r.childNodes[i - 1].nodeName != "BR") {
      let f = uu(n, r, i, e);
      f && ({ pos: l, affinity: a } = f);
    }
  }
  l == null && ({ pos: l, affinity: a } = cu(n, o, e));
  let u = n.docView.nearestDesc(o, !0);
  return { pos: l, inside: u ? u.posAtStart - u.border : -1, affinity: a };
}
function Sr(n) {
  return n.top < n.bottom || n.left < n.right;
}
function be(n, e) {
  let t = n.getClientRects();
  if (t.length) {
    let r = t[e < 0 ? 0 : t.length - 1];
    if (Sr(r))
      return r;
  }
  return Array.prototype.find.call(t, Sr) || n.getBoundingClientRect();
}
const hu = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac]/;
function ol(n, e, t) {
  let { node: r, offset: i, atom: s } = n.docView.domFromPos(e, t < 0 ? -1 : 1), o = Hn || pe;
  if (W(r))
    if (o && (hu.test(r.nodeValue) || (t < 0 ? !i : i == r.nodeValue.length))) {
      let a = be(ke(r, i, i), t);
      if (pe && i && /\s/.test(r.nodeValue[i - 1]) && i < r.nodeValue.length) {
        let u = be(ke(r, i - 1, i - 1), -1);
        if (u.top == a.top) {
          let c = be(ke(r, i, i + 1), -1);
          if (c.top != a.top)
            return Mt(c, c.left < u.left);
        }
      }
      return a;
    } else {
      let a = i, u = i, c = t < 0 ? 1 : -1;
      return t < 0 && !i ? (u++, c = -1) : t >= 0 && i == r.nodeValue.length ? (a--, c = 1) : t < 0 ? a-- : u++, Mt(be(ke(r, a, u), c), c < 0);
    }
  if (!n.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && i && (t < 0 || i == H(r))) {
      let a = r.childNodes[i - 1];
      if (v(a))
        return sr(a.getBoundingClientRect(), !1);
    }
    if (s == null && i < H(r)) {
      let a = r.childNodes[i];
      if (v(a))
        return sr(a.getBoundingClientRect(), !0);
    }
    return sr(r.getBoundingClientRect(), t >= 0);
  }
  if (s == null && i && (t < 0 || i == H(r))) {
    let a = r.childNodes[i - 1], u = W(a) ? ke(a, H(a) - (o ? 0 : 1)) : v(a) && (a.nodeName != "BR" || !a.nextSibling) ? a : null;
    if (u)
      return Mt(be(u, 1), !1);
  }
  if (s == null && i < H(r)) {
    let a = r.childNodes[i];
    for (; a.pmViewDesc && a.pmViewDesc.ignoreForCoords; )
      a = a.nextSibling;
    let u = a ? W(a) ? ke(a, 0, o ? 0 : 1) : v(a) ? a : null : null;
    if (u)
      return Mt(be(u, -1), !0);
  }
  return Mt(be(W(r) ? ke(r) : r, -t), t >= 0);
}
function Mt(n, e) {
  if (n.width == 0)
    return n;
  let t = e ? n.left : n.right;
  return { top: n.top, bottom: n.bottom, left: t, right: t };
}
function sr(n, e) {
  if (n.height == 0)
    return n;
  let t = e ? n.top : n.bottom;
  return { top: t, bottom: t, left: n.left, right: n.right };
}
function ll(n, e, t) {
  let r = n.state, i = n.root.activeElement;
  r != e && n.updateState(e), i != n.dom && n.focus();
  try {
    return t();
  } finally {
    r != e && n.updateState(r), i != n.dom && i && i.focus();
  }
}
function du(n, e, t) {
  let r = e.selection, i = t == "up" ? r.$from : r.$to;
  return ll(n, e, () => {
    let { node: s } = n.docView.domFromPos(i.pos, t == "up" ? -1 : 1);
    for (; ; ) {
      let l = n.docView.nearestDesc(s, !0);
      if (!l)
        break;
      if (l.node.isBlock) {
        s = l.contentDOM || l.dom;
        break;
      }
      s = l.dom.parentNode;
    }
    let o = ol(n, i.pos, 1);
    for (let l = s.firstChild; l; l = l.nextSibling) {
      let a;
      if (v(l))
        a = l.getClientRects();
      else if (W(l))
        a = ke(l, 0, l.nodeValue.length).getClientRects();
      else
        continue;
      for (let u = 0; u < a.length; u++) {
        let c = a[u];
        if (c.bottom > c.top + 1 && (t == "up" ? o.top - c.top > (c.bottom - o.top) * 2 : c.bottom - o.bottom > (o.bottom - c.top) * 2))
          return !1;
      }
    }
    return !0;
  });
}
const pu = /[\u0590-\u08ac]/;
function mu(n, e, t) {
  let { $head: r } = e.selection;
  if (!r.parent.isTextblock)
    return !1;
  let i = r.parentOffset, s = !i, o = i == r.parent.content.size, l = n.domSelection();
  return l ? !pu.test(r.parent.textContent) || !l.modify ? t == "left" || t == "backward" ? s : o : ll(n, e, () => {
    let a = n.domSel.readRange(), u = l.caretBidiLevel;
    l.modify("move", t, "character");
    let c = r.depth ? n.docView.domAfterPos(r.before()) : n.dom, { focusNode: f, focusOffset: h } = n.domSel.readRange(), d = f && !yt(c, f) || a.focusNode == f && a.focusOffset == h;
    return Zo(l, a), u != null && (l.caretBidiLevel = u), d;
  }) : r.pos == r.start() || r.pos == r.end();
}
let ns = null, rs = null, is = !1;
function gu(n, e, t) {
  return ns == e && rs == t ? is : (ns = e, rs = t, is = t == "up" || t == "down" ? du(n, e, t) : mu(n, e, t));
}
class Qt {
  constructor(e, t, r, i) {
    this.parent = e, this.children = t, this.dom = r, this.contentDOM = i, this.damage = 0, r.pmViewDesc = this;
  }
  // Used to check whether a given description corresponds to a
  // widget/mark/node.
  matchesWidget(e) {
    return !1;
  }
  matchesMark(e) {
    return !1;
  }
  matchesNode(e, t, r) {
    return !1;
  }
  matchesHack(e) {
    return !1;
  }
  // When parsing in-editor content (in domchange.js), we allow
  // descriptions to determine the parse rules that should be used to
  // parse them.
  parseRule(e) {
    return null;
  }
  // Used by the editor's event handler to ignore events that come
  // from certain descs.
  stopEvent(e) {
    return !1;
  }
  // The size of the content represented by this desc.
  get size() {
    let e = 0;
    for (let t = 0; t < this.children.length; t++)
      e += this.children[t].size;
    return e;
  }
  // For block nodes, this represents the space taken up by their
  // start/end tokens.
  get border() {
    return 0;
  }
  destroy() {
    this.parent = void 0, this.dom.pmViewDesc == this && (this.dom.pmViewDesc = void 0);
    for (let e = 0; e < this.children.length; e++)
      this.children[e].destroy();
  }
  posBeforeChild(e) {
    for (let t = 0, r = this.posAtStart; ; t++) {
      let i = this.children[t];
      if (i == e)
        return r;
      r += i.size;
    }
  }
  get posBefore() {
    return this.parent.posBeforeChild(this);
  }
  get posAtStart() {
    return this.parent ? this.parent.posBeforeChild(this) + this.border : 0;
  }
  get posAfter() {
    return this.posBefore + this.size;
  }
  get posAtEnd() {
    return this.posAtStart + this.size - 2 * this.border;
  }
  localPosFromDOM(e, t, r) {
    if (this.contentDOM && yt(this.contentDOM, e))
      if (r < 0) {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t - 1];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          s = e.previousSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); )
          s = s.previousSibling;
        return s ? this.posBeforeChild(o) + o.size : this.posAtStart;
      } else {
        let s, o;
        if (e == this.contentDOM)
          s = e.childNodes[t];
        else {
          for (; e.parentNode != this.contentDOM; )
            e = e.parentNode;
          s = e.nextSibling;
        }
        for (; s && !((o = s.pmViewDesc) && o.parent == this); )
          s = s.nextSibling;
        return s ? this.posBeforeChild(o) : this.posAtEnd;
      }
    let i;
    if (e == this.dom && this.contentDOM)
      i = t > Y(this.contentDOM);
    else if (this.contentDOM && this.contentDOM != this.dom && this.dom.contains(this.contentDOM)) {
      let s = e.compareDocumentPosition(this.contentDOM);
      s & 16 ? i = t > Array.from(e.childNodes).findIndex((o) => o.contains(this.contentDOM)) : i = !(s & 4);
    } else if (this.dom.firstChild) {
      if (t == 0)
        for (let s = e; ; s = s.parentNode) {
          if (s == this.dom) {
            i = !1;
            break;
          }
          if (s.previousSibling)
            break;
        }
      if (i == null && t == e.childNodes.length)
        for (let s = e; ; s = s.parentNode) {
          if (s == this.dom) {
            i = !0;
            break;
          }
          if (s.nextSibling)
            break;
        }
    }
    return i ?? r > 0 ? this.posAtEnd : this.posAtStart;
  }
  nearestDesc(e, t = !1) {
    for (let r = !0, i = e; i; i = i.parentNode) {
      let s = this.getDesc(i), o;
      if (s && (!t || s.node))
        if (r && (o = s.nodeDOM) && !(v(o) ? yt(o, e) : o == e))
          r = !1;
        else
          return s;
    }
  }
  getDesc(e) {
    let t = e.pmViewDesc;
    for (let r = t; r; r = r.parent)
      if (r == this)
        return t;
  }
  posFromDOM(e, t, r) {
    for (let i = e; i; i = i.parentNode) {
      let s = this.getDesc(i);
      if (s)
        return s.localPosFromDOM(e, t, r);
    }
    return -1;
  }
  // Find the desc for the node after the given pos, if any. (When a
  // parent node overrode rendering, there might not be one.)
  descAt(e) {
    for (let t = 0, r = 0; t < this.children.length; t++) {
      let i = this.children[t], s = r + i.size;
      if (r == e && s != r) {
        for (; !i.border && i.children.length; )
          for (let o = 0; o < i.children.length; o++) {
            let l = i.children[o];
            if (l.size) {
              i = l;
              break;
            }
          }
        return i;
      }
      if (e < s)
        return i.descAt(e - r - i.border);
      r = s;
    }
  }
  domFromPos(e, t) {
    if (!this.contentDOM)
      return { node: this.dom, offset: 0, atom: e + 1 };
    let r = 0, i = 0;
    for (let s = 0; r < this.children.length; r++) {
      let o = this.children[r], l = s + o.size;
      if (l > e) {
        i = e - s;
        break;
      }
      s = l;
    }
    if (i)
      return this.children[r].domFromPos(i - this.children[r].border, t);
    for (; r > 0; r--) {
      let s = this.children[r - 1];
      if (s.size || !(s instanceof cl || s instanceof al && s.side >= 0))
        break;
    }
    if (t <= 0) {
      let s, o = !0;
      for (; s = r ? this.children[r - 1] : null, !(!s || s.dom.parentNode == this.contentDOM); r--, o = !1)
        ;
      return s && t && o && !s.border && !s.domAtom ? s.domFromPos(s.size, t) : { node: this.contentDOM, offset: s ? Y(s.dom) + 1 : 0 };
    } else {
      let s, o = !0;
      for (; s = r < this.children.length ? this.children[r] : null, !(!s || s.dom.parentNode == this.contentDOM); r++, o = !1)
        ;
      return s && o && !s.border && !s.domAtom ? s.domFromPos(0, t) : { node: this.contentDOM, offset: s ? Y(s.dom) : this.contentDOM.childNodes.length };
    }
  }
  // Used to find a DOM range in a single parent for a given changed
  // range.
  parseRange(e, t, r = 0) {
    if (this.children.length == 0)
      return { node: this.contentDOM, from: e, to: t, fromOffset: 0, toOffset: this.contentDOM.childNodes.length };
    let i = -1, s = -1;
    for (let o = r, l = 0; ; l++) {
      let a = this.children[l], u = o + a.size;
      if (i == -1 && e <= u) {
        let c = o + a.border;
        if (e >= c && t <= u - a.border && a.node && a.contentDOM && this.contentDOM.contains(a.contentDOM))
          return a.parseRange(e, t, c);
        e = o;
        for (let f = l; f > 0; f--) {
          let h = this.children[f - 1];
          if (h.size && h.dom.parentNode == this.contentDOM && !h.emptyChildAt(1)) {
            i = Y(h.dom) + 1;
            break;
          }
          e -= h.size;
        }
        i == -1 && (i = 0);
      }
      if (i > -1 && (u > t || l == this.children.length - 1)) {
        t = u;
        for (let c = l + 1; c < this.children.length; c++) {
          let f = this.children[c];
          if (f.size && f.dom.parentNode == this.contentDOM && !f.emptyChildAt(-1)) {
            s = Y(f.dom);
            break;
          }
          t += f.size;
        }
        s == -1 && (s = this.contentDOM.childNodes.length);
        break;
      }
      o = u;
    }
    return { node: this.contentDOM, from: e, to: t, fromOffset: i, toOffset: s };
  }
  emptyChildAt(e) {
    if (this.border || !this.contentDOM || !this.children.length)
      return !1;
    let t = this.children[e < 0 ? 0 : this.children.length - 1];
    return t.size == 0 || t.emptyChildAt(e);
  }
  domAfterPos(e) {
    let { node: t, offset: r } = this.domFromPos(e, 0);
    if (!v(t) || r == t.childNodes.length)
      throw new RangeError("No node after pos " + e);
    return t.childNodes[r];
  }
  ignoreMutation(e) {
    return !this.contentDOM && e.type != "selection";
  }
  get contentLost() {
    return this.contentDOM && this.contentDOM != this.dom && !this.dom.contains(this.contentDOM);
  }
  markDamage(e) {
    e && (this.damage |= e, this.markParentDamage());
  }
  markParentDamage() {
    for (let e = this; ; ) {
      let { parent: t } = e;
      if (!t || t.damage & 1)
        break;
      t.damage |= 1, e = t;
    }
  }
  get domAtom() {
    return !1;
  }
  get ignoreForCoords() {
    return !1;
  }
  get ignoreForSelection() {
    return !1;
  }
  isText(e) {
    return !1;
  }
}
class al extends Qt {
  constructor(e, t, r, i) {
    let s, o = t.type.toDOM;
    if (typeof o == "function" && (o = o(r, () => {
      if (!s)
        return i;
      if (s.parent)
        return s.parent.posBeforeChild(s);
    })), !t.type.spec.raw) {
      let l = v(o) ? o : document.createElement("span");
      l != o && (l.appendChild(o), o = l), l.hasAttribute("contenteditable") || (l.contentEditable = "false"), l.classList.add("ProseMirror-widget");
    }
    super(e, [], o, null), this.widget = t, this.widget = t, s = this;
  }
  matchesWidget(e) {
    return !this.damage && e.type.eq(this.widget.type);
  }
  parseRule() {
    return { ignore: !0 };
  }
  stopEvent(e) {
    let t = this.widget.spec.stopEvent;
    return t ? t(e) : !1;
  }
  ignoreMutation(e) {
    return e.type != "selection" || this.widget.spec.ignoreSelection;
  }
  destroy() {
    this.widget.type.destroy(this.dom), super.destroy();
  }
  get domAtom() {
    return !0;
  }
  get ignoreForSelection() {
    return !!this.widget.type.spec.relaxedSide;
  }
  get side() {
    return this.widget.type.side;
  }
}
class yu extends Qt {
  constructor(e, t, r, i) {
    super(e, [], t, null), this.textDOM = r, this.text = i;
  }
  get size() {
    return this.text.length;
  }
  localPosFromDOM(e, t) {
    return e != this.textDOM ? this.posAtStart + (t ? this.size : 0) : this.posAtStart + t;
  }
  domFromPos(e) {
    return { node: this.textDOM, offset: e };
  }
  ignoreMutation(e) {
    return e.type === "characterData" && e.target.nodeValue == e.oldValue;
  }
}
class $e extends Qt {
  constructor(e, t, r, i, s) {
    super(e, [], r, i), this.mark = t, this.spec = s;
  }
  static create(e, t, r, i) {
    let s = i.nodeViews[t.type.name], o = s && s(t, i, r);
    return (!o || !o.dom) && (o = tt.renderSpec(document, t.type.spec.toDOM(t, r), null, t.attrs)), new $e(e, t, o.dom, o.contentDOM || o.dom, o);
  }
  parseRule() {
    return this.damage & 4 || this.mark.type.spec.reparseInView ? null : { mark: this.mark.type.name, attrs: this.mark.attrs, contentElement: this.contentDOM };
  }
  matchesMark(e) {
    return !(this.damage & 4) && this.mark.eq(e);
  }
  markDamage(e) {
    var t;
    this.damage |= e, (t = this.parent) === null || t === void 0 || t.markDamage(
      2
      /* Damage.ChildList */
    );
  }
  slice(e, t, r) {
    let i = $e.create(this.parent, this.mark, !0, r), s = this.children, o = this.size;
    t < o && (s = Cr(s, t, o, r)), e > 0 && (s = Cr(s, 0, e, r));
    for (let l = 0; l < s.length; l++)
      s[l].parent = i;
    return i.children = s, i;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
}
class Be extends Qt {
  constructor(e, t, r, i, s, o, l) {
    super(e, [], s, o), this.node = t, this.outerDeco = r, this.innerDeco = i, this.nodeDOM = l;
  }
  // By default, a node is rendered using the `toDOM` method from the
  // node type spec. But client code can use the `nodeViews` spec to
  // supply a custom node view, which can influence various aspects of
  // the way the node works.
  //
  // (Using subclassing for this was intentionally decided against,
  // since it'd require exposing a whole slew of finicky
  // implementation details to the user code that they probably will
  // never need.)
  static create(e, t, r, i, s, o) {
    let l = s.nodeViews[t.type.name], a, u = l && l(t, s, () => {
      if (!a)
        return o;
      if (a.parent)
        return a.parent.posBeforeChild(a);
    }, r, i), c = u && u.dom, f = u && u.contentDOM;
    if (t.isText) {
      if (!c)
        c = document.createTextNode(t.text);
      else if (!W(c))
        throw new RangeError("Text must be rendered as a DOM text node");
    } else c || ({ dom: c, contentDOM: f } = tt.renderSpec(document, t.type.spec.toDOM(t), null, t.attrs));
    !f && !t.isText && c.nodeName != "BR" && (c.hasAttribute("contenteditable") || (c.contentEditable = "false"), t.type.spec.draggable && (c.draggable = !0));
    let h = c;
    return c = hl(c, r, t), u ? a = new ul(e, t, r, i, c, f || null, h, u) : t.isText ? new en(e, t, r, i, c, h) : new Be(e, t, r, i, c, f || null, h);
  }
  parseRule(e) {
    if (this.node.type.spec.reparseInView)
      return null;
    let t = { node: this.node.type.name, attrs: this.node.attrs };
    if (this.node.type.whitespace == "pre" && (t.preserveWhitespace = "full"), !this.contentDOM)
      t.getContent = () => this.node.content;
    else if (!this.contentLost)
      t.contentElement = this.contentDOM;
    else {
      for (let r = this.children.length - 1; r >= 0; r--) {
        let i = this.children[r];
        if (this.dom.contains(i.dom.parentNode)) {
          t.contentElement = i.dom.parentNode;
          break;
        }
      }
      if (!t.contentElement) {
        let r = e && e.find((i) => v(i) && e.indexOf(i.parentNode) < 0 && this.dom.contains(i));
        r ? t.contentElement = r : t.getContent = () => k.empty;
      }
    }
    return t;
  }
  matchesNode(e, t, r) {
    return !this.damage && e.eq(this.node) && En(t, this.outerDeco) && r.eq(this.innerDeco);
  }
  get size() {
    return this.node.nodeSize;
  }
  get border() {
    return this.node.isLeaf ? 0 : 1;
  }
  // Syncs `this.children` to match `this.node.content` and the local
  // decorations, possibly introducing nesting for marks. Then, in a
  // separate step, syncs the DOM inside `this.contentDOM` to
  // `this.children`.
  updateChildren(e, t) {
    let r = this.node.inlineContent, i = t, s = e.composing ? this.localCompositionInfo(e, t) : null, o = s && s.pos > -1 ? s : null, l = s && s.pos < 0, a = new bu(this, o && o.node, e), u = this.node.inlineContent, c = u && this.node.isBlock;
    Su(this.node, this.innerDeco, (f, h, d) => {
      f.spec.marks ? a.syncToMarks(f.spec.marks, r, e, h) : f.type.side >= 0 && !d && a.syncToMarks(h == this.node.childCount ? z.none : this.node.child(h).marks, r, e, h), a.placeWidget(f, e, i);
    }, (f, h, d, p) => {
      a.syncToMarks(f.marks, r, e, p), c && f.isAtom && !f.isText && a.addHackNode("IMG", a.top);
      let m;
      a.findNodeMatch(f, h, d, p) || l && e.state.selection.from > i && e.state.selection.to < i + f.nodeSize && (m = a.findIndexWithChild(s.node)) > -1 && a.updateNodeAt(f, h, d, m, e, i) || a.updateNextNode(f, h, d, e, p, i) || a.addNode(f, h, d, e, i), i += f.nodeSize, u && (c = f.isAtom && !f.isText);
    }), a.syncToMarks([], r, e, 0), this.node.isTextblock && a.addTextblockHacks(), a.destroyRest(), (a.changed || this.damage & 2) && (o && this.protectLocalComposition(e, o), fl(this.contentDOM, this.children, e), bt && Cu(this.dom));
  }
  localCompositionInfo(e, t) {
    let { from: r, to: i } = e.state.selection;
    if (!(e.state.selection instanceof T) || r < t || i > t + this.node.content.size)
      return null;
    let s = e.input.compositionNode;
    if (!s || !this.dom.contains(s.parentNode))
      return null;
    if (this.node.inlineContent) {
      let o = s.nodeValue, l = Mu(this.node.content, o, r - t, i - t);
      return l < 0 ? null : { node: s, pos: l, text: o };
    } else
      return { node: s, pos: -1, text: "" };
  }
  protectLocalComposition(e, { node: t, pos: r, text: i }) {
    if (this.getDesc(t))
      return;
    let s = t;
    for (; s.parentNode != this.contentDOM; s = s.parentNode) {
      for (; s.previousSibling; )
        s.parentNode.removeChild(s.previousSibling);
      for (; s.nextSibling; )
        s.parentNode.removeChild(s.nextSibling);
      s.pmViewDesc && (s.pmViewDesc = void 0);
    }
    let o = new yu(this, s, t, i);
    e.input.compositionNodes.push(o), this.children = Cr(this.children, r, r + i.length, e, o);
  }
  // If this desc must be updated to match the given node decoration,
  // do so and return true. pos is the position before the node, or -1
  // for the document.
  update(e, t, r, i, s) {
    return this.damage & 4 || !e.sameMarkup(this.node) ? !1 : (this.updateInner(e, t, r, i, s), !0);
  }
  updateInner(e, t, r, i, s) {
    this.updateOuterDeco(t), this.node = e, this.innerDeco = r, this.contentDOM && this.updateChildren(i, s + 1), this.damage = 0;
  }
  updateOuterDeco(e) {
    if (En(e, this.outerDeco))
      return;
    let t = !v(this.nodeDOM), r = this.dom;
    this.dom = Yr(this.dom, this.nodeDOM, Jt(this.outerDeco, this.node, t), Jt(e, this.node, t)), this.dom != r && (r.pmViewDesc = void 0, this.dom.pmViewDesc = this), this.outerDeco = e;
  }
  // Mark this node as being the selected node.
  selectNode() {
    v(this.nodeDOM) && (this.nodeDOM.classList.add("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && (this.nodeDOM.draggable = !0));
  }
  // Remove selected node marking from this node.
  deselectNode() {
    v(this.nodeDOM) && (this.nodeDOM.classList.remove("ProseMirror-selectednode"), (this.contentDOM || !this.node.type.spec.draggable) && this.nodeDOM.removeAttribute("draggable"));
  }
  get domAtom() {
    return this.node.isAtom;
  }
}
function ss(n, e, t, r, i, s) {
  s ? Yr(r, r, Jt(s, n, !1), Jt(e, n, !1)) : hl(r, e, n);
  let o = new Be(void 0, n, e, t, r, r, r);
  return o.contentDOM && o.updateChildren(i, 0), o;
}
class en extends Be {
  constructor(e, t, r, i, s, o) {
    super(e, t, r, i, s, null, o);
  }
  parseRule() {
    let e = this.nodeDOM.parentNode;
    for (; e && e != this.dom && !e.pmIsDeco; )
      e = e.parentNode;
    return { skip: e || !0 };
  }
  update(e, t, r, i) {
    return this.damage & 4 || this.damage && !this.inParent() || !e.sameMarkup(this.node) ? !1 : (this.updateOuterDeco(t), (this.damage & 8 || e.text != this.node.text) && e.text != this.nodeDOM.nodeValue && (this.nodeDOM.nodeValue = e.text, i.trackWrites == this.nodeDOM && (i.trackWrites = null)), this.node = e, this.damage = 0, !0);
  }
  inParent() {
    let e = this.parent.contentDOM;
    for (let t = this.nodeDOM; t; t = t.parentNode)
      if (t == e)
        return !0;
    return !1;
  }
  domFromPos(e) {
    return { node: this.nodeDOM, offset: e };
  }
  localPosFromDOM(e, t, r) {
    return e == this.nodeDOM ? this.posAtStart + Math.min(t, this.node.text.length) : super.localPosFromDOM(e, t, r);
  }
  ignoreMutation(e) {
    return !1;
  }
  slice(e, t, r) {
    let i = this.node.cut(e, t), s = document.createTextNode(i.text);
    return new en(this.parent, i, this.outerDeco, this.innerDeco, s, s);
  }
  get domAtom() {
    return !1;
  }
  isText(e) {
    return this.node.text == e;
  }
}
class cl extends Qt {
  parseRule() {
    return { ignore: !0 };
  }
  matchesHack(e) {
    return !this.damage && this.dom.nodeName == e;
  }
  get domAtom() {
    return !0;
  }
  get ignoreForCoords() {
    return this.dom.nodeName == "IMG";
  }
}
class ul extends Be {
  constructor(e, t, r, i, s, o, l, a) {
    super(e, t, r, i, s, o, l), this.spec = a;
  }
  // A custom `update` method gets to decide whether the update goes
  // through. If it does, and there's a `contentDOM` node, our logic
  // updates the children.
  update(e, t, r, i, s) {
    if (this.damage & 4)
      return !1;
    if (this.spec.update && (this.node.type == e.type || this.spec.multiType)) {
      let o = this.spec.update(e, t, r);
      return o && this.updateInner(e, t, r, i, s), o;
    } else return !this.contentDOM && !e.isLeaf ? !1 : super.update(e, t, r, i, s);
  }
  selectNode() {
    this.spec.selectNode ? this.spec.selectNode() : super.selectNode();
  }
  deselectNode() {
    this.spec.deselectNode ? this.spec.deselectNode() : super.deselectNode();
  }
  destroy() {
    this.spec.destroy && this.spec.destroy(), super.destroy();
  }
  stopEvent(e) {
    return this.spec.stopEvent ? this.spec.stopEvent(e) : !1;
  }
  ignoreMutation(e) {
    return this.spec.ignoreMutation ? this.spec.ignoreMutation(e) : super.ignoreMutation(e);
  }
}
function fl(n, e, t) {
  let r = n.firstChild, i = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s], l = o.dom;
    if (l.parentNode == n) {
      for (; l != r; )
        r = ls(r), i = !0;
      r = r.nextSibling;
    } else
      i = !0, n.insertBefore(l, r);
    if (o instanceof $e) {
      let a = r ? r.previousSibling : n.lastChild;
      fl(o.contentDOM, o.children, t), r = a ? a.nextSibling : n.firstChild;
    }
  }
  for (; r; )
    r = ls(r), i = !0;
  i && t.trackWrites == n && (t.trackWrites = null);
}
const Lt = function(n) {
  n && (this.nodeName = n);
};
Lt.prototype = /* @__PURE__ */ Object.create(null);
const _e = [new Lt()];
function Jt(n, e, t) {
  if (n.length == 0)
    return _e;
  let r = t ? _e[0] : new Lt(), i = [r];
  for (let s = 0; s < n.length; s++) {
    let o = n[s].type.attrs;
    if (o) {
      o.nodeName && i.push(r = new Lt(o.nodeName));
      for (let l in o) {
        let a = o[l];
        a != null && (t && i.length == 1 && i.push(r = new Lt(e.isInline ? "span" : "div")), l == "class" ? r.class = (r.class ? r.class + " " : "") + a : l == "style" ? r.style = (r.style ? r.style + ";" : "") + a : l != "nodeName" && (r[l] = a));
      }
    }
  }
  return i;
}
function Yr(n, e, t, r) {
  if (t == _e && r == _e)
    return e;
  let i = e;
  for (let s = 0; s < r.length; s++) {
    let o = r[s], l = t[s];
    if (s) {
      let a;
      l && l.nodeName == o.nodeName && i != n && (a = i.parentNode) && a.nodeName.toLowerCase() == o.nodeName || (a = document.createElement(o.nodeName), a.pmIsDeco = !0, a.appendChild(i), l = _e[0]), i = a;
    }
    ku(i, l || _e[0], o);
  }
  return i;
}
function ku(n, e, t) {
  for (let r in e)
    r != "class" && r != "style" && r != "nodeName" && !(r in t) && n.removeAttribute(r);
  for (let r in t)
    r != "class" && r != "style" && r != "nodeName" && t[r] != e[r] && n.setAttribute(r, t[r]);
  if (e.class != t.class) {
    let r = e.class ? e.class.split(" ").filter(Boolean) : [], i = t.class ? t.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < r.length; s++)
      i.indexOf(r[s]) == -1 && n.classList.remove(r[s]);
    for (let s = 0; s < i.length; s++)
      r.indexOf(i[s]) == -1 && n.classList.add(i[s]);
    n.classList.length == 0 && n.removeAttribute("class");
  }
  if (e.style != t.style) {
    if (e.style) {
      let r = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g, i;
      for (; i = r.exec(e.style); )
        n.style.removeProperty(i[1]);
    }
    t.style && (n.style.cssText += t.style);
  }
}
function hl(n, e, t) {
  return Yr(n, n, _e, Jt(e, t, !v(n)));
}
function En(n, e) {
  if (n.length != e.length)
    return !1;
  for (let t = 0; t < n.length; t++)
    if (!n[t].type.eq(e[t].type))
      return !1;
  return !0;
}
function ls(n) {
  let e = n.nextSibling;
  return n.parentNode.removeChild(n), e;
}
class bu {
  constructor(e, t, r) {
    this.lock = t, this.view = r, this.index = 0, this.stack = [], this.changed = !1, this.top = e, this.preMatch = xu(e.node.content, e);
  }
  // Destroy and remove the children between the given indices in
  // `this.top`.
  destroyBetween(e, t) {
    if (e != t) {
      for (let r = e; r < t; r++)
        this.top.children[r].destroy();
      this.top.children.splice(e, t - e), this.changed = !0;
    }
  }
  // Destroy all remaining children in `this.top`.
  destroyRest() {
    this.destroyBetween(this.index, this.top.children.length);
  }
  // Sync the current stack of mark descs with the given array of
  // marks, reusing existing mark descs when possible.
  syncToMarks(e, t, r, i) {
    let s = 0, o = this.stack.length >> 1, l = Math.min(o, e.length);
    for (; s < l && (s == o - 1 ? this.top : this.stack[s + 1 << 1]).matchesMark(e[s]) && e[s].type.spec.spanning !== !1; )
      s++;
    for (; s < o; )
      this.destroyRest(), this.top.damage = 0, this.index = this.stack.pop(), this.top = this.stack.pop(), o--;
    for (; o < e.length; ) {
      this.stack.push(this.top, this.index + 1);
      let a = -1, u = this.top.children.length;
      i < this.preMatch.index && (u = Math.min(this.index + 3, u));
      for (let c = this.index; c < u; c++) {
        let f = this.top.children[c];
        if (f.matchesMark(e[o]) && !this.isLocked(f.dom)) {
          a = c;
          break;
        }
      }
      if (a < 0 && this.index < this.top.children.length) {
        let c = this.top.children[this.index];
        c instanceof $e && !(c.damage & 4) && c.mark.type == e[o].type && c.spec.update && !this.isLocked(c.dom) && c.spec.update(e[o]) && (c.mark = e[o], a = this.index, this.changed = !0);
      }
      if (a > -1)
        a > this.index && (this.changed = !0, this.destroyBetween(this.index, a)), this.top = this.top.children[this.index];
      else {
        let c = $e.create(this.top, e[o], t, r);
        this.top.children.splice(this.index, 0, c), this.top = c, this.changed = !0;
      }
      this.index = 0, o++;
    }
  }
  // Try to find a node desc matching the given data. Skip over it and
  // return true when successful.
  findNodeMatch(e, t, r, i) {
    let s = -1, o;
    if (i >= this.preMatch.index && (o = this.preMatch.matches[i - this.preMatch.index]).parent == this.top && o.matchesNode(e, t, r))
      s = this.top.children.indexOf(o, this.index);
    else
      for (let l = this.index, a = Math.min(this.top.children.length, l + 5); l < a; l++) {
        let u = this.top.children[l];
        if (u.matchesNode(e, t, r) && !this.preMatch.matched.has(u)) {
          s = l;
          break;
        }
      }
    return s < 0 ? !1 : (this.destroyBetween(this.index, s), this.index++, !0);
  }
  updateNodeAt(e, t, r, i, s, o) {
    let l = this.top.children[i];
    return l.damage & 4 && l.dom == l.contentDOM && (l.damage = 2), l.update(e, t, r, s, o) ? (this.destroyBetween(this.index, i), this.index++, !0) : !1;
  }
  findIndexWithChild(e) {
    for (; ; ) {
      let t = e.parentNode;
      if (!t)
        return -1;
      if (t == this.top.contentDOM) {
        let r = e.pmViewDesc;
        if (r) {
          for (let i = this.index; i < this.top.children.length; i++)
            if (this.top.children[i] == r)
              return i;
        }
        return -1;
      }
      e = t;
    }
  }
  // Try to update the next node, if any, to the given data. Checks
  // pre-matches to avoid overwriting nodes that could still be used.
  updateNextNode(e, t, r, i, s, o) {
    for (let l = this.index; l < this.top.children.length; l++) {
      let a = this.top.children[l];
      if (a instanceof Be) {
        let u = this.preMatch.matched.get(a);
        if (u != null && u != s)
          return !1;
        let c = a.dom, f, h = this.isLocked(c) && !(e.isText && a.node && a.node.isText && a.nodeDOM.nodeValue == e.text && !(a.damage & 4) && En(t, a.outerDeco));
        if (!h && a.update(e, t, r, i, o))
          return this.destroyBetween(this.index, l), a.dom != c && (this.changed = !0), this.index++, !0;
        if (!h && (f = this.recreateWrapper(a, e, t, r, i, o)))
          return this.destroyBetween(this.index, l), this.top.children[this.index] = f, f.contentDOM && (f.damage |= 2, f.updateChildren(i, o + 1), f.damage = 0), this.changed = !0, this.index++, !0;
        break;
      }
    }
    return !1;
  }
  // When a node with content is replaced by a different node with
  // identical content, move over its children.
  recreateWrapper(e, t, r, i, s, o) {
    if (e.damage & 3 || t.isAtom || !e.children.length || !e.node.content.eq(t.content) || !En(r, e.outerDeco) || !i.eq(e.innerDeco))
      return null;
    let l = Be.create(this.top, t, r, i, s, o);
    if (l.contentDOM) {
      l.children = e.children, e.children = [];
      for (let a of l.children)
        a.parent = l;
    }
    return e.destroy(), l;
  }
  // Insert the node as a newly created node desc.
  addNode(e, t, r, i, s) {
    let o = Be.create(this.top, e, t, r, i, s);
    o.contentDOM && o.updateChildren(i, s + 1), this.top.children.splice(this.index++, 0, o), this.changed = !0;
  }
  placeWidget(e, t, r) {
    let i = this.index < this.top.children.length ? this.top.children[this.index] : null;
    if (i && i.matchesWidget(e) && (e == i.widget || !i.widget.type.toDOM.parentNode))
      this.index++;
    else {
      let s = new al(this.top, e, t, r);
      this.top.children.splice(this.index++, 0, s), this.changed = !0;
    }
  }
  // Make sure a textblock looks and behaves correctly in
  // contentEditable.
  addTextblockHacks() {
    let e = this.top.children[this.index - 1], t = this.top;
    for (; e instanceof $e; )
      t = e, e = t.children[t.children.length - 1];
    (!e || // Empty textblock
    !(e instanceof en) || /\n$/.test(e.node.text) || this.view.requiresGeckoHackNode && /\s$/.test(e.node.text)) && ((Z || X) && e && e.dom.contentEditable == "false" && this.addHackNode("IMG", t), this.addHackNode("BR", this.top));
  }
  addHackNode(e, t) {
    if (t == this.top && this.index < t.children.length && t.children[this.index].matchesHack(e))
      this.index++;
    else {
      let r = document.createElement(e);
      e == "IMG" && (r.className = "ProseMirror-separator", r.alt = ""), e == "BR" && (r.className = "ProseMirror-trailingBreak");
      let i = new cl(this.top, [], r, null);
      t != this.top ? t.children.push(i) : t.children.splice(this.index++, 0, i), this.changed = !0;
    }
  }
  isLocked(e) {
    return this.lock && (e == this.lock || v(e) && e.contains(this.lock.parentNode));
  }
}
function xu(n, e) {
  let t = e, r = t.children.length, i = [], s = n.childCount, o = /* @__PURE__ */ new Map(), l = [];
  e: for (; s > 0; ) {
    let a;
    for (; ; )
      if (r) {
        let c = t.children[r - 1];
        if (c instanceof $e)
          i.push(r - 1), t = c, r = c.children.length;
        else {
          a = c, r--;
          break;
        }
      } else {
        if (t == e)
          break e;
        r = i.pop(), t = t.parent;
      }
    let u = a.node;
    if (u) {
      if (u != n.child(s - 1))
        break;
      --s, o.set(a, s), l.push(a);
    }
  }
  return { index: s, matched: o, matches: l.reverse() };
}
function wu(n, e) {
  return n.type.side - e.type.side;
}
function Su(n, e, t, r) {
  let i = e.locals(n), s = 0;
  if (i.length == 0) {
    for (let u = 0; u < n.childCount; u++) {
      let c = n.child(u);
      r(c, i, e.forChild(s, c), u), s += c.nodeSize;
    }
    return;
  }
  let o = 0, l = [], a = null;
  for (let u = 0; ; ) {
    let c, f;
    for (; o < i.length && i[o].to == s; ) {
      let g = i[o++];
      g.widget && (c ? (f || (f = [c])).push(g) : c = g);
    }
    if (c)
      if (f) {
        f.sort(wu);
        for (let g = 0; g < f.length; g++)
          t(f[g], u, !!a);
      } else
        t(c, u, !!a);
    let h, d;
    if (a)
      d = -1, h = a, a = null;
    else if (u < n.childCount)
      d = u, h = n.child(u++);
    else
      break;
    for (let g = 0; g < l.length; g++)
      l[g].to <= s && l.splice(g--, 1);
    for (; o < i.length && i[o].from <= s && i[o].to > s; )
      l.push(i[o++]);
    let p = s + h.nodeSize;
    if (h.isText) {
      let g = p;
      o < i.length && i[o].from < g && (g = i[o].from);
      for (let y = 0; y < l.length; y++)
        l[y].to < g && (g = l[y].to);
      g < p && (a = h.cut(g - s), h = h.cut(0, g - s), p = g, d = -1);
    } else
      for (; o < i.length && i[o].to < p; )
        o++;
    let m = h.isInline && !h.isLeaf ? l.filter((g) => !g.inline) : l.slice();
    r(h, m, e.forChild(s, h), d), s = p;
  }
}
function Cu(n) {
  if (n.nodeName == "UL" || n.nodeName == "OL") {
    let e = n.style.cssText;
    n.style.cssText = e + "; list-style: square !important", window.getComputedStyle(n).listStyle, n.style.cssText = e;
  }
}
function Mu(n, e, t, r) {
  for (let i = 0, s = 0; i < n.childCount && s <= r; ) {
    let o = n.child(i++), l = s;
    if (s += o.nodeSize, !o.isText)
      continue;
    let a = o.text;
    for (; i < n.childCount; ) {
      let u = n.child(i++);
      if (s += u.nodeSize, !u.isText)
        break;
      a += u.text;
    }
    if (s >= t) {
      if (s >= r && a.slice(r - e.length - l, r - l) == e)
        return r - e.length;
      let u = l < r ? a.lastIndexOf(e, r - l - 1) : -1;
      if (u >= 0 && u + e.length + l >= t)
        return l + u;
      if (t == r && a.length >= r + e.length - l && a.slice(r - l, r - l + e.length) == e)
        return r;
    }
  }
  return -1;
}
function Cr(n, e, t, r, i) {
  let s = [];
  for (let o = 0, l = 0; o < n.length; o++) {
    let a = n[o], u = l, c = l += a.size;
    u >= t || c <= e ? s.push(a) : (u < e && s.push(a.slice(0, e - u, r)), i && (s.push(i), i = void 0), c > t && s.push(a.slice(t - u, a.size, r)));
  }
  return s;
}
function Mr(n, e) {
  let { $anchor: t, $head: r } = n.selection, i = e > 0 ? t.max(r) : t.min(r), s = i.parent.inlineContent ? i.depth ? n.doc.resolve(e > 0 ? i.after() : i.before()) : null : i;
  return s && A.findFrom(s, e);
}
function Ae(n, e) {
  return n.dispatch(n.state.tr.setSelection(e).scrollIntoView()), !0;
}
function as(n, e, t) {
  let r = n.state.selection;
  if (r instanceof T)
    if (t.indexOf("s") > -1) {
      let { $head: i } = r, s = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter;
      if (!s || s.isText || !s.isLeaf)
        return !1;
      let o = n.state.doc.resolve(i.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return Ae(n, new T(r.$anchor, o));
    } else if (r.empty) {
      if (n.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let i = Mr(n.state, e);
        return i && i instanceof C ? Ae(n, i) : !1;
      } else if (!le || t.indexOf("m") < 0) {
        let i = r.$head, s = i.textOffset ? null : e < 0 ? i.nodeBefore : i.nodeAfter, o;
        if (!s || s.isText)
          return !1;
        let l = e < 0 ? i.pos - s.nodeSize : i.pos;
        return s.isAtom || (o = n.docView.descAt(l)) && !o.contentDOM ? C.isSelectable(s) ? Ae(n, new C(e < 0 ? n.state.doc.resolve(i.pos - s.nodeSize) : i)) : Ae(n, new T(n.state.doc.resolve(e < 0 ? l : l + s.nodeSize))) : !1;
      }
    } else return !1;
  else {
    if (r instanceof C && r.node.isInline)
      return Ae(n, new T(e > 0 ? r.$to : r.$from));
    {
      let i = Mr(n.state, e);
      return i ? Ae(n, i) : !1;
    }
  }
}
function Ft(n, e) {
  let t = n.pmViewDesc;
  return t ? t.size == 0 && (e < 0 || n.nextSibling || n.nodeName != "BR") : v(n) && n.contentEditable == "false";
}
function it(n, e) {
  return e < 0 ? vu(n) : Tu(n);
}
function vu(n) {
  let e = n.domSel.readRange(), t = e.focusNode, r = e.focusOffset;
  if (!t)
    return;
  let i, s, o = !1;
  for (pe && v(t) && r < H(t) && Ft(t.childNodes[r], -1) && (o = !0); ; )
    if (r > 0) {
      if (!v(t))
        break;
      let l = t.childNodes[r - 1];
      if (Ft(l, -1))
        i = t, s = --r;
      else if (W(l))
        t = l, r = t.nodeValue.length;
      else
        break;
    } else {
      if (dl(t))
        break;
      {
        let l = t.previousSibling;
        for (; l && Ft(l, -1); )
          i = t.parentNode, s = Y(l), l = l.previousSibling;
        if (l)
          t = l, r = H(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          r = 0;
        }
      }
    }
  o ? vr(n, t, r) : i && vr(n, i, s);
}
function Tu(n) {
  let e = n.domSel.readRange(), t = e.focusNode, r = e.focusOffset;
  if (!t)
    return;
  let i = H(t), s, o;
  for (; ; )
    if (r < i) {
      if (!v(t))
        break;
      let l = t.childNodes[r];
      if (Ft(l, 1))
        s = t, o = ++r;
      else
        break;
    } else {
      if (dl(t))
        break;
      {
        let l = t.nextSibling;
        for (; l && Ft(l, 1); )
          s = l.parentNode, o = Y(l) + 1, l = l.nextSibling;
        if (l)
          t = l, r = 0, i = H(t);
        else {
          if (t = t.parentNode, t == n.dom)
            break;
          r = i = 0;
        }
      }
    }
  s && vr(n, s, o);
}
function dl(n) {
  for (let e = n; e; e = e.parentNode) {
    let t = e.pmViewDesc;
    if (t)
      return t.node ? t.node.isBlock : !1;
  }
  return !1;
}
function vr(n, e, t) {
  if (!W(e)) {
    let o, l;
    (l = Ur(e, t)) ? (e = l, t = 0) : (o = Jr(e, t)) && (e = o, t = o.nodeValue.length);
  }
  let r = n.domSelection(), i = n.domSel.readRange();
  if (!r)
    return;
  jn(i) ? r.collapse(e, t) : r.extend && (r.collapse(i.anchorNode, i.anchorOffset), r.extend(e, t)), n.domSel.ignore();
  let { state: s } = n;
  setTimeout(() => {
    n.state == s && n.domSel.sync();
  }, 50);
}
function cs(n, e) {
  let t = n.state.doc.resolve(e);
  if (!(X || Qo) && t.parent.inlineContent) {
    let s = n.coordsAtPos(e);
    if (e > t.start()) {
      let o = n.coordsAtPos(e - 1), l = (o.top + o.bottom) / 2;
      if (l > s.top && l < s.bottom && Math.abs(o.left - s.left) > 1)
        return o.left < s.left ? "ltr" : "rtl";
    }
    if (e < t.end()) {
      let o = n.coordsAtPos(e + 1), l = (o.top + o.bottom) / 2;
      if (l > s.top && l < s.bottom && Math.abs(o.left - s.left) > 1)
        return o.left > s.left ? "ltr" : "rtl";
    }
  }
  let r = n.dom;
  for (let s = t.depth; s > 0; s--)
    if (t.node(s).isBlock) {
      r = n.nodeDOM(t.before(s)) || r;
      break;
    }
  return getComputedStyle(r).direction == "rtl" ? "rtl" : "ltr";
}
function us(n, e, t) {
  let r = n.state.selection;
  if (r instanceof T && !r.empty || t.indexOf("s") > -1 || le && t.indexOf("m") > -1)
    return !1;
  let { $from: i, $to: s } = r;
  if (!i.parent.inlineContent || n.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = Mr(n.state, e);
    if (o && o instanceof C)
      return Ae(n, o);
  }
  if (!i.parent.inlineContent) {
    let o = e < 0 ? i : s, l = r instanceof se ? A.near(o, e) : A.findFrom(o, e);
    return l ? Ae(n, l) : !1;
  }
  return !1;
}
function fs(n, e) {
  if (!(n.state.selection instanceof T))
    return !0;
  let { $head: t, $anchor: r, empty: i } = n.state.selection;
  if (!t.sameParent(r))
    return !0;
  if (!i)
    return !1;
  if (n.endOfTextblock(e > 0 ? "forward" : "backward"))
    return !0;
  let s = !t.textOffset && (e < 0 ? t.nodeBefore : t.nodeAfter);
  if (s && !s.isText) {
    let o = n.state.tr;
    return e < 0 ? o.delete(t.pos - s.nodeSize, t.pos) : o.delete(t.pos, t.pos + s.nodeSize), n.dispatch(o), !0;
  }
  return !1;
}
function hs(n, e, t) {
  n.domObserver.stopped(() => e.contentEditable = t);
}
function Eu(n) {
  if (!Z || n.state.selection.$head.parentOffset > 0)
    return !1;
  let { focusNode: e, focusOffset: t } = n.domSel.readRange();
  if (e && v(e) && t == 0 && e.firstChild && v(e.firstChild) && e.firstChild.contentEditable == "false") {
    let r = e.firstChild;
    hs(n, r, "true"), setTimeout(() => hs(n, r, "false"), 20);
  }
  return !1;
}
function Nu(n) {
  let e = "";
  return n.ctrlKey && (e += "c"), n.metaKey && (e += "m"), n.altKey && (e += "a"), n.shiftKey && (e += "s"), e;
}
function Ou(n, e) {
  let t = e.keyCode, r = Nu(e);
  if (t == 8 || le && t == 72 && r == "c")
    return fs(n, -1) || it(n, -1);
  if (t == 46 && !e.shiftKey || le && t == 68 && r == "c")
    return fs(n, 1) || it(n, 1);
  if (t == 13 || t == 27)
    return !0;
  if (t == 37 || le && t == 66 && r == "c") {
    let i = t == 37 ? cs(n, n.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return as(n, i, r) || it(n, i);
  } else if (t == 39 || le && t == 70 && r == "c") {
    let i = t == 39 ? cs(n, n.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return as(n, i, r) || it(n, i);
  } else {
    if (t == 38 || le && t == 80 && r == "c")
      return us(n, -1, r) || it(n, -1);
    if (t == 40 || le && t == 78 && r == "c")
      return Eu(n) || us(n, 1, r) || it(n, 1);
    if (r == (le ? "m" : "c") && (t == 66 || t == 73 || t == 89 || t == 90))
      return !0;
  }
  return !1;
}
function Zr(n, e) {
  n.someProp("transformCopied", (d) => {
    e = d(e, n);
  });
  let t = [], { content: r, openStart: i, openEnd: s } = e;
  for (; i > 1 && s > 1 && r.childCount == 1 && r.firstChild.childCount == 1; ) {
    i--, s--;
    let d = r.firstChild;
    t.push(d.type.name, d.attrs != d.type.defaultAttrs ? d.attrs : null), r = d.content;
  }
  let o = n.someProp("clipboardSerializer") || tt.fromSchema(n.state.schema), l = bl(), a = l.createElement("div");
  a.appendChild(o.serializeFragment(r, { document: l }));
  let u = a.firstChild, c, f = 0;
  for (; u && v(u) && (c = kl[u.nodeName.toLowerCase()]); ) {
    for (let d = c.length - 1; d >= 0; d--) {
      let p = l.createElement(c[d]);
      for (; a.firstChild; )
        p.appendChild(a.firstChild);
      a.appendChild(p), f++;
    }
    u = a.firstChild;
  }
  u && v(u) && u.setAttribute("data-pm-slice", `${i} ${s}${f ? ` -${f}` : ""} ${JSON.stringify(t)}`);
  let h = n.someProp("clipboardTextSerializer", (d) => d(e, n)) || e.content.textBetween(0, e.content.size, `

`);
  return { dom: a, text: h, slice: e };
}
function pl(n, e, t, r, i) {
  let s = i.parent.type.spec.code, o, l;
  if (!t && !e)
    return null;
  let a = !!e && (r || s || !t);
  if (a) {
    if (n.someProp("transformPastedText", (h) => {
      e = h(e, s || r, n);
    }), s)
      return l = new x(k.from(n.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), n.someProp("transformPasted", (h) => {
        l = h(l, n, !0);
      }), l;
    let f = n.someProp("clipboardTextParser", (h) => h(e, i, r, n));
    if (f)
      l = f;
    else {
      let h = i.marks(), { schema: d } = n.state, p = tt.fromSchema(d);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach((m) => {
        let g = o.appendChild(document.createElement("p"));
        m && g.appendChild(p.serializeNode(d.text(m, h)));
      });
    }
  } else
    n.someProp("transformPastedHTML", (f) => {
      t = f(t, n);
    }), o = Iu(t), Hn && Pu(o);
  let u = o && o.querySelector("[data-pm-slice]"), c = u && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(u.getAttribute("data-pm-slice") || "");
  if (c && c[3])
    for (let f = +c[3]; f > 0; f--) {
      let h = o.firstChild;
      for (; h && !v(h); )
        h = h.nextSibling;
      if (!h)
        break;
      o = h;
    }
  if (l || (l = (n.someProp("clipboardParser") || n.someProp("domParser") || zt.fromSchema(n.state.schema)).parseSlice(o, {
    preserveWhitespace: !!(a || c),
    context: i,
    ruleFromNode(h) {
      return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !Au.test(h.parentNode.nodeName) ? { ignore: !0 } : null;
    }
  })), c)
    l = zu(ds(l, +c[1], +c[2]), c[4]);
  else if (l = x.maxOpen(Ru(l.content, i), !0), l.openStart || l.openEnd) {
    let f = 0, h = 0;
    for (let d = l.content.firstChild; f < l.openStart && !d.type.spec.isolating; f++, d = d.firstChild)
      ;
    for (let d = l.content.lastChild; h < l.openEnd && !d.type.spec.isolating; h++, d = d.lastChild)
      ;
    l = ds(l, f, h);
  }
  return n.someProp("transformPasted", (f) => {
    l = f(l, n, r);
  }), l;
}
const Au = /^(a|abbr|acronym|b|cite|code|del|em|i|ins|kbd|label|output|q|ruby|s|samp|span|strong|sub|sup|time|u|tt|var)$/i;
function Ru(n, e) {
  if (n.childCount < 2)
    return n;
  for (let t = e.depth; t >= 0; t--) {
    let i = e.node(t).contentMatchAt(e.index(t)), s, o = [];
    if (n.forEach((l) => {
      if (!o)
        return;
      let a = i.findWrapping(l.type), u;
      if (!a)
        return o = null;
      if (u = o.length && s.length && gl(a, s, l, o[o.length - 1], 0))
        o[o.length - 1] = u;
      else {
        o.length && (o[o.length - 1] = yl(o[o.length - 1], s.length));
        let c = ml(l, a);
        o.push(c), i = i.matchType(c.type), s = a;
      }
    }), o)
      return k.from(o);
  }
  return n;
}
function ml(n, e, t = 0) {
  for (let r = e.length - 1; r >= t; r--)
    n = e[r].create(null, k.from(n));
  return n;
}
function gl(n, e, t, r, i) {
  if (i < n.length && i < e.length && n[i] == e[i]) {
    let s = gl(n, e, t, r.lastChild, i + 1);
    if (s)
      return r.copy(r.content.replaceChild(r.childCount - 1, s));
    if (r.contentMatchAt(r.childCount).matchType(i == n.length - 1 ? t.type : n[i + 1]))
      return r.copy(r.content.append(k.from(ml(t, n, i + 1))));
  }
}
function yl(n, e) {
  if (e == 0)
    return n;
  let t = n.content.replaceChild(n.childCount - 1, yl(n.lastChild, e - 1)), r = n.contentMatchAt(n.childCount).fillBefore(k.empty, !0);
  return n.copy(t.append(r));
}
function Tr(n, e, t, r, i, s) {
  let o = e < 0 ? n.firstChild : n.lastChild, l = o.content;
  return n.childCount > 1 && (s = 0), i < r - 1 && (l = Tr(l, e, t, r, i + 1, s)), i >= t && (l = e < 0 ? o.contentMatchAt(0).fillBefore(l, s <= i).append(l) : l.append(o.contentMatchAt(o.childCount).fillBefore(k.empty, !0))), n.replaceChild(e < 0 ? 0 : n.childCount - 1, o.copy(l));
}
function ds(n, e, t) {
  return e < n.openStart && (n = new x(Tr(n.content, -1, e, n.openStart, 0, n.openEnd), e, n.openEnd)), t < n.openEnd && (n = new x(Tr(n.content, 1, t, n.openEnd, 0, 0), n.openStart, t)), n;
}
const kl = {
  thead: ["table"],
  tbody: ["table"],
  tfoot: ["table"],
  caption: ["table"],
  colgroup: ["table"],
  col: ["table", "colgroup"],
  tr: ["table", "tbody"],
  td: ["table", "tbody", "tr"],
  th: ["table", "tbody", "tr"]
};
function bl() {
  return document.implementation.createHTMLDocument("title");
}
let vt = null;
function Du(n) {
  let e = window.trustedTypes;
  if (!e)
    return n;
  if (!vt) {
    if (vt = e.defaultPolicy)
      try {
        return vt.createHTML(n);
      } catch {
      }
    vt = e.createPolicy("ProseMirrorClipboard", { createHTML: (t) => t });
  }
  return vt.createHTML(n);
}
function Iu(n) {
  let e = /^(\s*<meta [^>]*>)*/.exec(n);
  e && (n = n.slice(e[0].length));
  let t = bl(), r = t.body, i = /<([a-z][^>\s]+)/i.exec(n), s;
  if ((s = i && kl[i[1].toLowerCase()]) && (n = s.map((o) => "<" + o + ">").join("") + n + s.map((o) => "</" + o + ">").reverse().join("")), r.innerHTML = Du(n), s)
    for (let o = 0; o < s.length; o++)
      r = r.querySelector(s[o]) || r;
  for (let o = 0; o < t.styleSheets.length; o++) {
    let l = t.styleSheets[o];
    for (let a = 0; a < l.rules.length; a++) {
      let u = l.rules[a];
      if (u instanceof CSSStyleRule) {
        let c = r.querySelectorAll(u.selectorText);
        for (let f = 0; f < c.length; f++)
          c[f].style.cssText += u.style.cssText;
      }
    }
  }
  return r;
}
function Pu(n) {
  let e = n.querySelectorAll(X ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let t = 0; t < e.length; t++) {
    let r = e[t];
    r.childNodes.length == 1 && r.textContent == " " && r.parentNode && r.parentNode.replaceChild(n.ownerDocument.createTextNode(" "), r);
  }
}
function zu(n, e) {
  if (!n.size)
    return n;
  let t = n.content.firstChild.type.schema, r;
  try {
    r = JSON.parse(e);
  } catch {
    return n;
  }
  let { content: i, openStart: s, openEnd: o } = n;
  for (let l = r.length - 2; l >= 0; l -= 2) {
    let a = t.nodes[r[l]];
    if (!a || a.hasRequiredAttrs() || !a.createAndFill(null, i))
      break;
    try {
      i = k.from(a.create(r[l + 1], i));
    } catch {
      break;
    }
    s++, o++;
  }
  return new x(i, s, o);
}
class re {
  constructor(e, t, r, i) {
    this.anchorNode = e, this.anchorOffset = t, this.focusNode = r, this.focusOffset = i;
  }
  static from(e) {
    return e instanceof re ? e : new re(e.anchorNode, e.anchorOffset, e.focusNode, e.focusOffset);
  }
  eq(e) {
    return e.anchorNode == this.anchorNode && e.anchorOffset == this.anchorOffset && e.focusNode == this.focusNode && e.focusOffset == this.focusOffset;
  }
}
re.null = new re(null, 0, null, 0);
class $u {
  constructor(e) {
    this.view = e, this.range = re.null, this.active = !1, this.synced = !1, this.suppress = !1, this.currentDocument = null, this.onSelectionChange = this.onSelectionChange.bind(this);
  }
  ensureListener() {
    let e = this.view.dom.ownerDocument;
    e != this.currentDocument && (this.currentDocument && this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = e, e.addEventListener("selectionchange", this.onSelectionChange));
  }
  destroy() {
    this.currentDocument && (this.currentDocument.removeEventListener("selectionchange", this.onSelectionChange), this.currentDocument = null), this.active = !1, this.range = re.null;
  }
  suppressChanges() {
    this.suppress = !0, setTimeout(() => this.suppress = !1, 50);
  }
  onSelectionChange() {
    if (this.suppress && this.view.hasFocus())
      return this.sync();
    this.read() && this.view.domObserver.flush(!1);
  }
  // Reads the active range from the DOM, if any.
  readRange() {
    let { view: e } = this, t = e.dom.isConnected !== !1 && e.domSelection();
    return t ? Z && e.root.nodeType === 11 && eu(e.dom.ownerDocument) == e.dom ? re.from(Bu(e, t) || t) : re.from(t) : re.null;
  }
  read() {
    this.ensureListener();
    let e = Sl(this.view);
    if (!e) {
      this.active = !1, this.range = re.null;
      return;
    }
    return this.active = !0, this.range.eq(e) ? !1 : (this.range = e, this.synced = !1, !0);
  }
  // Sync the DOM selection to the state selection
  sync(e = !1) {
    let { view: t } = this;
    t.docView && (this.ensureListener(), t.domObserver.stopped(() => {
      ju(t, t.state.selection);
      let r = t.state.selection;
      if (t.input.mouseSelecting || xl(t)) {
        let { desc: i, start: s } = wl(t.docView, r.from, r.to, 0);
        t.cursorWrapper ? Wu(t) : i instanceof ul && i.spec.setSelection ? i.spec.setSelection(r.anchor - s, r.head - s, t.root) : Lu(t, e, i, s), this.synced = this.active = !0;
      }
      r.visible == t.dom.classList.contains("ProseMirror-hideselection") && (r.visible ? t.dom.classList.remove("ProseMirror-hideselection") : (t.dom.classList.add("ProseMirror-hideselection"), Vu(t))), this.range = this.readRange();
    }));
  }
  ignore(e = this.readRange()) {
    this.range = re.from(e), this.synced = !0;
  }
  // Called when the editor is blurred
  deactivate() {
    this.range = re.null, this.active = this.synced = !1;
  }
}
function Bu(n, e) {
  if (e.getComposedRanges) {
    let i = e.getComposedRanges({ shadowRoots: [n.root] })[0];
    if (i)
      return ps(n, i);
  }
  let t;
  function r(i) {
    i.preventDefault(), i.stopImmediatePropagation(), t = i.getTargetRanges()[0];
  }
  return n.dom.addEventListener("beforeinput", r, !0), document.execCommand("indent"), n.dom.removeEventListener("beforeinput", r, !0), t ? ps(n, t) : null;
}
function ps(n, e) {
  let t = e.startContainer, r = e.startOffset, i = e.endContainer, s = e.endOffset, o = n.domAtPos(n.state.selection.anchor);
  return Bt(o.node, o.offset, i, s) && ([t, r, i, s] = [i, s, t, r]), new re(t, r, i, s);
}
function Xr(n, e, t = null) {
  let r = n.state.doc;
  if (!e.focusNode)
    return null;
  let i = n.docView.nearestDesc(e.focusNode), s = i && i.size == 0, o = n.docView.posFromDOM(e.focusNode, e.focusOffset, 1);
  if (o < 0)
    return null;
  let l = r.resolve(o), a, u;
  if (jn(e)) {
    for (a = o; i && !i.node; )
      i = i.parent;
    if (i && i.node.isAtom && C.isSelectable(i.node) && i.parent && !(i.node.isInline && Xc(e.focusNode, e.focusOffset, i.dom))) {
      let f = i.posBefore;
      u = new C(o == f ? l : r.resolve(f));
    } else if (pe && t == "key" && o > n.state.selection.to && v(e.focusNode) && e.focusOffset == e.focusNode.childNodes.length && i && i.posAtStart > n.state.selection.to)
      for (let f = e.focusNode; ; f = f.parentNode) {
        if (getComputedStyle(f).overflow != "visible") {
          u = A.findFrom(r.resolve(i.posAtStart), 1);
          break;
        }
        if (f == i.dom || f.nextSibling || !f.parentNode || !v(f.parentNode))
          break;
      }
  } else {
    if (e instanceof n.dom.ownerDocument.defaultView.Selection && e.rangeCount > 1) {
      let f = o, h = o;
      for (let d = 0; d < e.rangeCount; d++) {
        let p = e.getRangeAt(d);
        f = Math.min(f, n.docView.posFromDOM(p.startContainer, p.startOffset, 1)), h = Math.max(h, n.docView.posFromDOM(p.endContainer, p.endOffset, -1));
      }
      if (f < 0)
        return null;
      [a, o] = h == n.state.selection.anchor ? [h, f] : [f, h], l = r.resolve(o);
    } else
      a = n.docView.posFromDOM(e.anchorNode, e.anchorOffset, 1);
    if (a < 0)
      return null;
  }
  let c = r.resolve(a);
  if (!u) {
    let f = t == "pointer" || n.state.selection.head < l.pos && !s ? 1 : -1;
    u = xt(n, c, l, f);
  }
  return u;
}
function xl(n) {
  return n.editable ? n.hasFocus() : Cl(n, n.domSel.readRange()) && (!document.activeElement || document.activeElement.contains(n.dom));
}
function Lu(n, e, t, r) {
  let i = n.state.selection, { anchor: s, head: o } = i, l, a;
  ms && !(i instanceof T) && (i.$from.parent.inlineContent || (l = gs(n, i.from)), !i.empty && !i.$from.parent.inlineContent && (a = gs(n, i.to)));
  let u = t.domFromPos(s - r, s > r ? -1 : 1), c = o == s ? u : t.domFromPos(o - r, o > r ? -1 : 1);
  Fu(s, o, u, c, n, e), ms && (l && ys(l), a && ys(a));
}
function wl(n, e, t, r = 0) {
  for (let i = 0, s = r; i < n.children.length; i++) {
    let o = n.children[i], l = s + o.size;
    if (e > s && t < l)
      return wl(o, e, t, s + o.border);
    s = l;
  }
  return { desc: n, start: r };
}
function Fu(n, e, t, r, i, s) {
  let o = !1;
  if ((pe || Z) && n == e) {
    let { node: c, offset: f } = t;
    if (W(c)) {
      if (o = !!(f && c.nodeValue[f - 1] == `
`), o && f == c.nodeValue.length)
        for (let h = c, d; h; h = h.parentNode) {
          if (d = h.nextSibling) {
            d.nodeName == "BR" && (t = r = { node: d.parentNode, offset: Y(d) + 1 });
            break;
          }
          let p = h.pmViewDesc;
          if (p && p.node && p.node.isBlock)
            break;
        }
    } else {
      let h = c.childNodes[f - 1];
      o = h && (h.nodeName == "BR" || h.contentEditable == "false");
    }
  }
  let l = i.domSel.readRange();
  if (pe && l.focusNode && l.focusNode != r.node && v(l.focusNode)) {
    let c = l.focusNode.childNodes[l.focusOffset];
    c && c.contentEditable == "false" && (s = !0);
  }
  if (!(s || o && Z) && Bt(t.node, t.offset, l.anchorNode, l.anchorOffset) && Bt(r.node, r.offset, l.focusNode, l.focusOffset))
    return;
  let a = i.domSelection(), u = i.input.mouseSelecting;
  if (u && u.affinity && n == e && u.pos == n) {
    let { affinity: c } = u, { node: f, offset: h } = r, d, p = 0;
    if (W(f) && (c > 0 ? h < H(f) : h > 0) ? (d = f, p = h + c) : (d = (c > 0 ? Ur : Jr)(f, h), d && (p = c > 0 ? 1 : d.nodeValue.length - 1)), d) {
      a.collapse(d, p), a.modify("move", c > 0 ? "backward" : "forward", "lineboundary");
      let { focusNode: m, focusOffset: g } = a;
      if (Z && i.root.nodeType == 11) {
        let y = a.getComposedRanges({ shadowRoots: [i.root] });
        y.length && (m = y[0].startContainer, g = y[0].startOffset);
      }
      if (Bt(f, h, m, g))
        return;
    }
  }
  Zo(a, {
    focusNode: r.node,
    focusOffset: r.offset,
    anchorNode: t.node,
    anchorOffset: t.offset
  });
}
const ms = Z || X && Xo < 63;
function gs(n, e) {
  let { node: t, offset: r } = n.docView.domFromPos(e, 0), i = r < t.childNodes.length ? t.childNodes[r] : null, s = r ? t.childNodes[r - 1] : null;
  if (Z && i && i.contentEditable == "false")
    return or(i);
  if ((!i || i.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (i)
      return or(i);
    if (s)
      return or(s);
  }
}
function or(n) {
  return n.contentEditable = "true", Z && n.draggable && (n.draggable = !1, n.wasDraggable = !0), n;
}
function ys(n) {
  n.contentEditable = "false", n.wasDraggable && (n.draggable = !0, n.wasDraggable = null);
}
function Vu(n) {
  let e = n.dom.ownerDocument;
  e.removeEventListener("selectionchange", n.input.hideSelectionGuard);
  let t = n.domSel.readRange(), r = t.anchorNode, i = t.anchorOffset;
  e.addEventListener("selectionchange", n.input.hideSelectionGuard = () => {
    (t.anchorNode != r || t.anchorOffset != i) && (e.removeEventListener("selectionchange", n.input.hideSelectionGuard), setTimeout(() => {
      (!xl(n) || n.state.selection.visible) && n.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function Wu(n) {
  let e = n.domSelection();
  if (!e)
    return;
  let t = n.cursorWrapper.dom;
  t.nodeName == "IMG" ? e.collapse(t.parentNode, Y(t) + 1) : e.collapse(t, 0);
}
function ju(n, e) {
  if (e instanceof C) {
    let t = n.docView.descAt(e.from);
    t != n.lastSelectedViewDesc && (ks(n), t && t.selectNode(), n.lastSelectedViewDesc = t);
  } else
    ks(n);
}
function ks(n) {
  n.lastSelectedViewDesc && (n.lastSelectedViewDesc.parent && n.lastSelectedViewDesc.deselectNode(), n.lastSelectedViewDesc = void 0);
}
function xt(n, e, t, r) {
  let i = n.someProp("createSelectionBetween", (s) => s(n, e, t)) || T.between(e, t, r);
  return n.someProp("adjustSelectionFromDOM", (s) => {
    i = s(n, i);
  }), i;
}
function Sl(n) {
  if (n.editable && !n.hasFocus())
    return null;
  let e = n.domSel.readRange();
  return e && Cl(n, e) ? e : null;
}
function Cl(n, e) {
  if (!e.anchorNode)
    return !1;
  try {
    return yt(n.dom, e.anchorNode) && (n.editable || yt(n.dom, e.focusNode));
  } catch {
    return !1;
  }
}
const ee = {}, te = {}, Hu = { touchstart: !0, touchmove: !0 };
class _u {
  constructor() {
    this.shiftKey = !1, this.mouseDown = null, this.lastKeyCode = null, this.lastKeyCodeTime = 0, this.lastKeyDispatched = !1, this.lastClick = { time: 0, x: 0, y: 0, type: "", button: 0 }, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastIOSEnter = 0, this.lastIOSEnterFallbackTimeout = -1, this.lastFocus = 0, this.lastTouch = 0, this.lastChromeDelete = 0, this.composing = !1, this.compositionNode = null, this.composingTimeout = -1, this.compositionNodes = [], this.compositionEndedAt = -2e8, this.compositionID = 1, this.mouseSelecting = null, this.badSafariComposition = !1, this.compositionPendingChanges = 0, this.domChangeCount = 0, this.eventHandlers = /* @__PURE__ */ Object.create(null), this.hideSelectionGuard = null;
  }
}
function qu(n) {
  for (let e in ee) {
    let t = ee[e];
    n.dom.addEventListener(e, n.input.eventHandlers[e] = (r) => {
      Ju(n, r) && (n.input.composing && (r.type == "keydown" || r.type == "beforeinput") && r.isComposing === !1 && Tl(n, !0), !Qr(n, r) && (n.editable || !(r.type in te)) && t(n, r));
    }, Hu[e] ? { passive: !0 } : void 0);
  }
  Z && n.dom.addEventListener("input", () => null), Er(n);
}
function _n(n, e) {
  n.input.lastSelectionOrigin = e, n.input.lastSelectionTime = Date.now();
}
function Ku(n) {
  n.input.mouseDown && n.input.mouseDown.done(), n.domObserver.stop();
  for (let e in n.input.eventHandlers)
    n.dom.removeEventListener(e, n.input.eventHandlers[e]);
  clearTimeout(n.input.composingTimeout), clearTimeout(n.input.lastIOSEnterFallbackTimeout);
}
function Er(n) {
  n.someProp("handleDOMEvents", (e) => {
    for (let t in e)
      n.input.eventHandlers[t] || n.dom.addEventListener(t, n.input.eventHandlers[t] = (r) => Qr(n, r));
  });
}
function Qr(n, e) {
  return n.someProp("handleDOMEvents", (t) => {
    let r = t[e.type];
    return r ? r(n, e) || e.defaultPrevented : !1;
  });
}
function Ju(n, e) {
  if (!e.bubbles)
    return !0;
  if (e.defaultPrevented)
    return !1;
  for (let t = e.target; t != n.dom; t = t.parentNode)
    if (!t || t.nodeType == 11 || t.pmViewDesc && t.pmViewDesc.stopEvent(e))
      return !1;
  return !0;
}
function Uu(n, e) {
  !Qr(n, e) && ee[e.type] && (n.editable || !(e.type in te)) && ee[e.type](n, e);
}
function De(n, e) {
  let { input: t } = n;
  return t.lastKeyDispatched || n.composing ? !1 : (t.lastKeyDispatched = !0, typeof e == "string" && (e = Qc(e == "Backspace" ? 8 : 13, e)), n.someProp("handleKeyDown", (r) => r(n, e)));
}
te.keydown = (n, e) => {
  let t = e;
  if (n.input.shiftKey = t.keyCode == 16 || t.shiftKey, n.input.lastKeyCode = t.keyCode, n.input.lastKeyCodeTime = Date.now(), n.input.lastKeyDispatched = !1, !(ve && X && t.keyCode == 13)) {
    if (bt && t.keyCode == 13 && !t.ctrlKey && !t.altKey && !t.metaKey) {
      let r = Date.now();
      n.input.lastIOSEnter = r, n.input.lastIOSEnterFallbackTimeout = setTimeout(() => {
        n.input.lastIOSEnter == r && (De(n, "Enter"), n.input.lastIOSEnter = 0);
      }, 200);
      return;
    }
    t.keyCode != 229 && n.domObserver.forceFlush(!0), De(n, t) || Ou(n, t) ? t.preventDefault() : _n(n, "key");
  }
};
te.keyup = (n, e) => {
  e.keyCode == 16 && (n.input.shiftKey = !1);
};
te.keypress = (n, e) => {
  let t = e;
  if (rf(n) || !t.charCode || t.ctrlKey && !t.altKey || le && t.metaKey)
    return;
  if (n.someProp("handleKeyPress", (i) => i(n, t))) {
    t.preventDefault();
    return;
  }
  let r = n.state.selection;
  if (!(r instanceof T) || !r.$from.sameParent(r.$to)) {
    let i = String.fromCharCode(t.charCode), s = () => n.state.tr.insertText(i).scrollIntoView();
    !/[\r\n]/.test(i) && !n.someProp("handleTextInput", (o) => o(n, r.$from.pos, r.$to.pos, i, s)) && n.dispatch(s()), t.preventDefault();
  }
};
function Ut(n) {
  return { left: n.clientX, top: n.clientY };
}
function Gu(n, e) {
  let t = e.x - n.clientX, r = e.y - n.clientY;
  return t * t + r * r < 100;
}
function ei(n, e, t, r, i) {
  if (r == -1)
    return !1;
  let s = n.state.doc.resolve(r);
  for (let o = s.depth + 1; o > 0; o--)
    if (n.someProp(e, (l) => o > s.depth ? l(n, t, s.nodeAfter, s.before(o), i, !0) : l(n, t, s.node(o), s.before(o), i, !1)))
      return !0;
  return !1;
}
function Ml(n, e, t) {
  if (n.focused || n.focus(), n.state.selection.eq(e))
    return;
  let r = n.state.tr.setSelection(e);
  r.setMeta("pointer", !0), n.dispatch(r);
}
function Yu(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.doc.resolve(e), r = t.nodeAfter;
  return r && r.isAtom && C.isSelectable(r) ? (Ml(n, new C(t)), !0) : !1;
}
function Zu(n, e) {
  if (e == -1)
    return !1;
  let t = n.state.selection, r, i;
  t instanceof C && (r = t.node);
  let s = n.state.doc.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let l = o > s.depth ? s.nodeAfter : s.node(o);
    if (C.isSelectable(l)) {
      r && t.$from.depth > 0 && o >= t.$from.depth && s.before(t.$from.depth + 1) == t.$from.pos ? i = s.before(t.$from.depth) : i = s.before(o);
      break;
    }
  }
  return i != null ? (Ml(n, C.create(n.state.doc, i)), !0) : !1;
}
function Xu(n, e, t, r, i) {
  return ei(n, "handleClickOn", e, t, r) || n.someProp("handleClick", (s) => s(n, e, r)) || (i ? Zu(n, t) : Yu(n, t));
}
function Qu(n, e, t, r) {
  return ei(n, "handleDoubleClickOn", e, t, r) || n.someProp("handleDoubleClick", (i) => i(n, e, r));
}
function ef(n, e, t, r) {
  return ei(n, "handleTripleClickOn", e, t, r) || n.someProp("handleTripleClick", (i) => i(n, e, r));
}
function bs(n, e, t) {
  if (e == -1)
    return n.inlineContent ? T.create(n, 0, n.content.size) : null;
  let r = n.resolve(e);
  for (let i = r.depth + 1; i > 0; i--) {
    let s = i > r.depth ? r.nodeAfter : r.node(i), o = r.before(i);
    if (s.inlineContent)
      return T.create(n, o + 1, o + 1 + s.content.size);
    if (t && C.isSelectable(s))
      return C.create(n, o);
  }
  return null;
}
let Nr = /[\w_\u00a1-\uffff]+/g;
try {
  Nr = new RegExp("[\\p{L}\\p{N}_]+", "gu");
} catch {
}
function xs(n, e) {
  let t = n.resolve(e), r = t.node(), i = "", s = e, o = e;
  for (let m = t.indexAfter(), g = !1; m > 0; m--) {
    let y = r.child(m - 1);
    if (!y.text)
      break;
    let w = s == e ? e - t.posAtIndex(m - 1) : y.text.length, b = w;
    for (; b > 0; b--)
      if (/\S/.test(y.text[b - 1]))
        g = !0;
      else if (g)
        break;
    if (i = y.text.slice(b, w) + i, s -= w - b, b || s < e - 50)
      break;
  }
  for (let m = t.index(), g = !1; m < r.childCount; m++) {
    let y = r.child(m);
    if (!y.text)
      break;
    let w = o == e ? e - t.posAtIndex(m) : 0, b = w;
    for (; b < y.text.length; b++)
      if (/\S/.test(y.text[b]))
        g = !0;
      else if (g)
        break;
    if (i += y.text.slice(w, b), o += b - w, b < y.text.length || o > e + 50)
      break;
  }
  let l = s, a = o;
  if (Intl.Segmenter) {
    for (let m of new Intl.Segmenter(void 0, { granularity: "word" }).segment(i))
      if (m.isWordLike) {
        let g = m.index + s, y = g + m.segment.length;
        if (y < e)
          l = y;
        else if (g > e) {
          a = g;
          break;
        } else
          return T.create(n, g, y);
      }
  } else {
    Nr.lastIndex = 0;
    for (let m; m = Nr.exec(i); ) {
      let g = m.index + s, y = g + m[0].length;
      if (y < e)
        l = y;
      else if (g > e) {
        a = g;
        break;
      } else
        return T.create(n, g, y);
    }
  }
  let u = i.slice(l - s, e - s), c = i.slice(e - s, a - s), f = /\S*$/.exec(u)[0].length, h = /^\S*/.exec(c)[0].length;
  if (f || h)
    return T.create(n, e - f, e + h);
  let d = /\s*$/.exec(u)[0].length, p = /^\s*/.exec(c)[0].length;
  return T.create(n, e - d, e + p);
}
const vl = le ? "metaKey" : "ctrlKey";
ee.mousedown = (n, e) => {
  let t = e, r = Date.now();
  if (n.input.shiftKey = t.shiftKey, n.input.lastTouch > r - 500)
    return !1;
  Qe(n);
  let i = "singleClick";
  r - n.input.lastClick.time < 500 && Gu(t, n.input.lastClick) && !t[vl] && n.input.lastClick.button == t.button && (n.input.lastClick.type == "singleClick" ? i = "doubleClick" : n.input.lastClick.type == "doubleClick" && (i = "tripleClick")), n.input.lastClick = { time: r, x: t.clientX, y: t.clientY, type: i, button: t.button }, n.input.mouseDown && n.input.mouseDown.done();
  let s = n.posAtCoords(Ut(t));
  if (s)
    if (t.button == 0) {
      if (!n.hasFocus()) {
        nl(n.dom);
        let l = n.root.activeElement;
        l && !l.contains(n.dom) && l.blur();
      }
      (n.input.mouseDown = new tf(n, s, t, i)).mightDrag || t.preventDefault();
    } else
      _n(n, "pointer");
};
class tf {
  constructor(e, t, r, i) {
    var s;
    this.view = e, this.startPos = t, this.event = r, this.type = i, this.didMove = !1, this.lastPos = -1, this.anchorRange = null, this.startDoc = e.state.doc, this.selectNode = !!r[vl], this.extend = r.shiftKey, this.anchorDoc = this.startDoc;
    let o = ws(e);
    if (this.extend) {
      let l = e.state.selection;
      this.anchorRange = l instanceof C ? { from: l.from, to: l.to } : { from: l.anchor, to: l.anchor };
      let a = l instanceof C ? e.nodeDOM(l.from).getBoundingClientRect() : e.coordsAtPos(l.anchor);
      this.anchorOffset = {
        x: (a.left + a.right) / 2 - o.x,
        y: (a.top + a.bottom) / 2 - o.y
      };
    } else
      this.anchorOffset = { x: r.clientX - o.x, y: r.clientY - o.y };
    if (i == "singleClick") {
      let { selection: l } = e.state, a, u, c = !1;
      if (l instanceof C && l.from <= t.pos && l.to >= t.pos)
        u = l.from, a = l.node, c = !0;
      else if (t.inside > -1)
        a = e.state.doc.nodeAt(t.inside), u = t.inside;
      else {
        let f = e.state.doc.resolve(t.pos);
        a = f.parent, u = f.depth ? f.before() : -1;
      }
      if (c || u > -1 && a.type.spec.draggable && a.type.spec.selectable !== !1) {
        let f = (s = e.docView.descAt(u)) === null || s === void 0 ? void 0 : s.nodeDOM;
        this.mightDrag = {
          node: a,
          elt: f,
          pos: u,
          addAttr: !1
        }, f && !f.draggable && (this.mightDrag.addAttr = !0, e.domObserver.stopped(() => f.draggable = !0));
      } else
        this.mightDrag = nf(e, r);
    } else
      this.mightDrag = !1;
    e.root.addEventListener("mouseup", this.up = this.up.bind(this)), e.root.addEventListener("mousemove", this.move = this.move.bind(this)), this.mightDrag || this.select(this.startPos, !0);
  }
  done() {
    this.view.root.removeEventListener("mouseup", this.up), this.view.root.removeEventListener("mousemove", this.move), this.view.input.mouseDown == this && (this.view.input.mouseDown = null), typeof this.mightDrag == "object" && this.mightDrag.addAttr && this.view.domObserver.stopped(() => this.mightDrag.elt.removeAttribute("draggable"));
  }
  maybeRunHandler(e, t) {
    return (this.type == "singleClick" ? Xu : this.type == "doubleClick" ? Qu : ef)(this.view, e.pos, e.inside, t, this.selectNode);
  }
  up(e) {
    if (this.done(), !this.view.dom.contains(e.target))
      return;
    let t = this.startPos;
    this.view.state.doc != this.startDoc && (t = this.view.posAtCoords(Ut(e))), t && (this.didMove || this.maybeRunHandler(t, e) || this.select(t, !0), e.preventDefault());
  }
  move(e) {
    if (e.buttons == 0) {
      this.done();
      return;
    }
    if (!this.didMove && (Math.abs(this.event.x - e.clientX) > 8 || Math.abs(this.event.y - e.clientY) > 8) && (this.didMove = !0, this.mightDrag = !1), !this.mightDrag) {
      let t = this.view.posAtCoords(Ut(e));
      t && this.select(t, !1);
    }
    e.preventDefault();
  }
  select(e, t) {
    if (e.pos == this.lastPos)
      return;
    this.lastPos = e.pos;
    let { view: r } = this, { doc: i } = r.state, s = this.type == "singleClick" ? Ss(r, i, e) : this.type == "doubleClick" ? xs(i, e.pos) : bs(i, e.inside, t);
    s && (t && !this.extend ? this.anchorRange = s : (!t || this.extend) && (i.eq(this.anchorDoc) || this.restoreAnchor(), this.anchorRange && this.anchorRange.from < s.from ? s = xt(r, i.resolve(this.anchorRange.from), i.resolve(s.to)) : this.anchorRange && this.anchorRange.to > s.to && (s = xt(r, i.resolve(this.anchorRange.to), i.resolve(s.from)))), s.eq(r.state.selection) || (r.input.mouseSelecting = e, r.dispatch(r.state.tr.setSelection(s).setMeta("pointer", !0).scrollIntoView()), r.input.mouseSelecting = null));
  }
  restoreAnchor() {
    let e = ws(this.view), t = this.view.posAtCoords({ left: this.anchorOffset.x + e.x, top: this.anchorOffset.y + e.y });
    if (!t)
      this.anchorRange = null;
    else {
      let { doc: r } = this.view.state;
      this.anchorRange = this.type == "singleClick" ? Ss(this.view, r, t) : this.type == "doubleClick" ? xs(r, t.pos) : bs(r, t.inside, !1), this.anchorDoc = this.view.state.doc;
    }
  }
}
function ws(n) {
  let e = n.dom.getBoundingClientRect();
  return { x: e.left - n.dom.scrollLeft, y: e.top - n.dom.scrollTop };
}
function Ss(n, e, t) {
  if (t.inside > -1) {
    let i = e.nodeAt(t.inside);
    if (i.isAtom && C.isSelectable(i))
      return C.create(e, t.inside);
  }
  let r = e.resolve(t.pos);
  return xt(n, r, r);
}
function nf(n, e) {
  let { selection: t } = n.state;
  if (t.empty)
    return !1;
  let r = n.domSelection();
  if (!r || r.rangeCount == 0)
    return !0;
  let i = r.getRangeAt(0).getClientRects();
  for (let s = 0; s < i.length; s++) {
    let o = i[s];
    if (o.left <= e.clientX && o.right >= e.clientX && o.top <= e.clientY && o.bottom >= e.clientY)
      return !0;
  }
  return !1;
}
ee.touchstart = (n) => {
  n.input.lastTouch = Date.now(), Qe(n), _n(n, "pointer");
};
ee.touchmove = (n) => {
  n.input.lastTouch = Date.now(), _n(n, "pointer");
};
ee.contextmenu = (n) => Qe(n);
function rf(n, e) {
  return n.composing ? !0 : Z && Math.abs(Date.now() - n.input.compositionEndedAt) < 500 ? (n.input.compositionEndedAt = -2e8, !0) : !1;
}
const sf = ve ? 5e3 : -1;
te.compositionstart = te.compositionupdate = (n) => {
  if (!n.composing) {
    n.domObserver.flush();
    let { state: e } = n, t = e.selection.$to;
    if (e.selection instanceof T && e.selection.empty && (e.storedMarks || !t.textOffset && t.parentOffset && t.nodeBefore.marks.some((r) => r.type.spec.inclusive === !1) || X && Qo && of(n)))
      n.markCursor = n.state.storedMarks || t.marks(), Qe(n, !0), n.markCursor = null;
    else if (Qe(n, !e.selection.empty), pe && n.domSel.active && e.selection.empty && t.parentOffset && !t.textOffset && t.nodeBefore.marks.length)
      for (let { focusNode: r, focusOffset: i } = n.domSel.range; r && v(r) && i != 0; ) {
        let s = i < 0 ? r.lastChild : r.childNodes[i - 1];
        if (!s)
          break;
        if (W(s)) {
          let o = n.domSelection();
          o && o.collapse(s, s.nodeValue.length);
          break;
        } else
          r = s, i = -1;
      }
    n.input.composing = !0;
  }
  El(n, sf);
};
function of(n) {
  let { focusNode: e, focusOffset: t } = n.domSel.range;
  if (!e || !v(e) || t >= e.childNodes.length)
    return !1;
  let r = e.childNodes[t];
  return v(r) && r.contentEditable == "false";
}
te.compositionend = (n, e) => {
  n.composing && Tl(n);
};
function Tl(n, e = !1) {
  n.input.composing = !1, n.input.compositionEndedAt = Date.now(), n.input.compositionPendingChanges = n.domObserver.pendingRecords().length ? n.input.compositionID : 0, n.input.compositionNode = null, n.input.badSafariComposition ? n.domObserver.forceFlush() : n.input.compositionPendingChanges && Promise.resolve().then(() => n.domObserver.flush()), n.input.compositionID++, e ? Qe(n) : El(n, 20);
}
function El(n, e) {
  clearTimeout(n.input.composingTimeout), e > -1 && (n.input.composingTimeout = setTimeout(() => Qe(n), e));
}
function Nl(n) {
  n.composing && (n.input.composing = !1, n.input.compositionEndedAt = Date.now());
  for (let e; e = n.input.compositionNodes.pop(); )
    e.markParentDamage();
}
function lf(n) {
  let e = n.domSel.range;
  if (!n.domSel.active || !e.focusNode)
    return null;
  let t = Jr(e.focusNode, e.focusOffset), r = Ur(e.focusNode, e.focusOffset);
  if (t && r && t != r) {
    let i = r.pmViewDesc, s = n.domObserver.lastChangedTextNode;
    if (t == s || r == s)
      return s;
    if (!i || !i.isText(r.nodeValue))
      return r;
    if (n.input.compositionNode == r) {
      let o = t.pmViewDesc;
      if (!(!o || !o.isText(t.nodeValue)))
        return r;
    }
  }
  return t || r;
}
function Qe(n, e = !1) {
  if (!(ve && n.domObserver.flushingSoon >= 0) && (n.domObserver.forceFlush(), Nl(n), e || n.docView && n.docView.damage)) {
    let t = Xr(n, n.domSel.readRange()), r = n.state.selection;
    t && !t.eq(r) ? n.dispatch(n.state.tr.setSelection(t)) : (n.markCursor || e) && !r.$from.node(r.$from.sharedDepth(r.to)).inlineContent ? n.dispatch(n.state.tr.deleteSelection()) : n.updateState(n.state);
  }
}
function af(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.dom.parentNode.appendChild(document.createElement("div"));
  t.appendChild(e), t.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let r = getSelection(), i = document.createRange();
  i.selectNodeContents(e), n.dom.blur(), r.removeAllRanges(), r.addRange(i), setTimeout(() => {
    t.parentNode && t.parentNode.removeChild(t), n.focus();
  }, 50);
}
const Gt = bt && nu < 604;
ee.copy = te.cut = (n, e) => {
  let t = e, r = n.state.selection, i = t.type == "cut";
  if (r.empty)
    return;
  let s = Gt ? null : t.clipboardData, o = r.content(), { dom: l, text: a } = Zr(n, o);
  s ? (t.preventDefault(), s.clearData(), s.setData("text/html", l.innerHTML), s.setData("text/plain", a)) : af(n, l), i && n.dispatch(n.state.tr.deleteSelection().scrollIntoView().setMeta("uiEvent", "cut"));
};
function cf(n) {
  return n.openStart == 0 && n.openEnd == 0 && n.content.childCount == 1 ? n.content.firstChild : null;
}
function uf(n, e) {
  if (!n.dom.parentNode)
    return;
  let t = n.input.shiftKey || n.state.selection.$from.parent.type.spec.code, r = n.dom.parentNode.appendChild(document.createElement(t ? "textarea" : "div"));
  t || (r.contentEditable = "true"), r.style.cssText = "position: fixed; left: -10000px; top: 10px", r.focus();
  let i = n.input.shiftKey && n.input.lastKeyCode != 45;
  setTimeout(() => {
    n.focus(), r.parentNode && r.parentNode.removeChild(r), t ? Yt(n, r.value, null, i, e) : Yt(n, r.textContent, r.innerHTML, i, e);
  }, 50);
}
function Yt(n, e, t, r, i) {
  let s = pl(n, e, t, r, n.state.selection.$from);
  if (n.someProp("handlePaste", (a) => a(n, i, s || x.empty)))
    return !0;
  if (!s)
    return !1;
  let o = cf(s), l = o ? n.state.tr.replaceSelectionWith(o, r) : n.state.tr.replaceSelection(s);
  return n.dispatch(l.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function Ol(n) {
  let e = n.getData("text/plain") || n.getData("Text");
  if (e)
    return e;
  let t = n.getData("text/uri-list");
  return t ? t.replace(/\r?\n/g, " ") : "";
}
te.paste = (n, e) => {
  let t = e;
  if (n.composing && !ve)
    return;
  let r = Gt ? null : t.clipboardData, i = n.input.shiftKey && n.input.lastKeyCode != 45;
  r && Yt(n, Ol(r), r.getData("text/html"), i, t) ? t.preventDefault() : uf(n, t);
};
class Al {
  constructor(e, t, r) {
    this.slice = e, this.move = t, this.node = r;
  }
}
const ff = le ? "altKey" : "ctrlKey";
function Rl(n, e) {
  let t;
  return n.someProp("dragCopies", (r) => {
    t = t || r(e);
  }), t != null ? !t : !e[ff];
}
ee.dragstart = (n, e) => {
  let t = e, r = n.input.mouseDown;
  if (r && r.done(), !t.dataTransfer)
    return;
  let i = n.state.selection, s = i.empty ? null : n.posAtCoords(Ut(t)), o;
  if (!(s && s.pos >= i.from && s.pos <= (i instanceof C ? i.to - 1 : i.to))) {
    if (r && typeof r.mightDrag == "object")
      o = C.create(n.state.doc, r.mightDrag.pos);
    else if (t.target && v(t.target)) {
      let f = n.docView.nearestDesc(t.target, !0);
      f && f.node.type.spec.draggable && f != n.docView && (o = C.create(n.state.doc, f.posBefore));
    }
  }
  let l = (o || n.state.selection).content(), { dom: a, text: u, slice: c } = Zr(n, l);
  (!t.dataTransfer.files.length || !X || Xo > 120) && t.dataTransfer.clearData(), t.dataTransfer.setData(Gt ? "Text" : "text/html", a.innerHTML), t.dataTransfer.effectAllowed = "copyMove", Gt || t.dataTransfer.setData("text/plain", u), n.dragging = new Al(c, Rl(n, t), o);
};
ee.dragend = (n) => {
  let e = n.dragging;
  window.setTimeout(() => {
    n.dragging == e && (n.dragging = null);
  }, 50);
};
te.dragover = te.dragenter = (n, e) => e.preventDefault();
te.drop = (n, e) => {
  try {
    hf(n, e, n.dragging);
  } finally {
    n.dragging = null;
  }
};
function hf(n, e, t) {
  if (!e.dataTransfer)
    return;
  let r = n.posAtCoords(Ut(e));
  if (!r)
    return;
  let i = n.state.doc.resolve(r.pos), s = t && t.slice;
  s ? n.someProp("transformPasted", (d) => {
    s = d(s, n, !1);
  }) : s = pl(n, Ol(e.dataTransfer), Gt ? null : e.dataTransfer.getData("text/html"), !1, i);
  let o = !!(t && Rl(n, e));
  if (n.someProp("handleDrop", (d) => d(n, e, s || x.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s)
    return;
  e.preventDefault();
  let l = s ? xc(n.state.doc, i.pos, s) : i.pos;
  l == null && (l = i.pos);
  let a = n.state.tr;
  if (o) {
    let { node: d } = t;
    d ? d.replace(a) : a.deleteSelection();
  }
  let u = a.mapping.map(l), c = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1, f = a.doc;
  if (c ? a.replaceRangeWith(u, u, s.content.firstChild) : a.replaceRange(u, u, s), a.doc.eq(f))
    return;
  let h = a.doc.resolve(u);
  if (c && C.isSelectable(s.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(s.content.firstChild))
    a.setSelection(new C(h));
  else {
    let d = a.mapping.map(l);
    a.mapping.maps[a.mapping.maps.length - 1].forEach((p, m, g, y) => d = y), a.setSelection(xt(n, h, a.doc.resolve(d)));
  }
  n.focus(), n.dispatch(a.setMeta("uiEvent", "drop"));
}
ee.focus = (n) => {
  if (n.input.lastFocus = Date.now(), !n.focused && (n.domObserver.stopped(() => n.dom.classList.add("ProseMirror-focused")), n.focused = !0, n.domSel.read(), !n.domSel.synced)) {
    let e = n.domSel.range;
    setTimeout(() => {
      let t = n.domSel.readRange();
      t && e.eq(t) && n.domSel.sync();
    }, 20);
  }
};
ee.blur = (n, e) => {
  let t = e;
  n.focused && (n.domObserver.stopped(() => n.dom.classList.remove("ProseMirror-focused")), t.relatedTarget && n.dom.contains(t.relatedTarget) && n.domSel.deactivate(), n.focused = !1);
};
ee.beforeinput = (n, e) => {
  if (ve && e.inputType == "deleteContentBackward") {
    n.domObserver.flushSoon();
    let { domChangeCount: r } = n.input;
    setTimeout(() => {
      if (n.input.domChangeCount != r || n.domObserver.pendingRecords().length || (n.dom.blur(), n.focus(), De(n, "Backspace")))
        return;
      let { $cursor: i } = n.state.selection;
      i && i.pos > 0 && n.dispatch(n.state.tr.delete(i.pos - 1, i.pos).scrollIntoView());
    }, 50);
  }
};
for (let n in te)
  ee[n] = te[n];
function Zt(n, e) {
  if (n == e)
    return !0;
  for (let t in n)
    if (n[t] !== e[t])
      return !1;
  for (let t in e)
    if (!(t in n))
      return !1;
  return !0;
}
class Or {
  constructor(e) {
    this.frag = e, this.index = 0, this.off = 0;
  }
  nodeAt(e) {
    for (; this.off <= e && this.index < this.frag.childCount; ) {
      let t = this.frag.child(this.index);
      if (this.off == e)
        return t;
      this.off += t.nodeSize, this.index++;
    }
    return null;
  }
}
class Nn {
  constructor(e, t) {
    this.toDOM = e, this.spec = t || Ye, this.side = this.spec.side || 0;
  }
  map(e, t, r, i) {
    let { pos: s, deleted: o } = e.mapResult(t.from + i, this.side < 0 ? -1 : 1);
    return o ? null : new de(s - r, s - r, this);
  }
  valid() {
    return !0;
  }
  eq(e) {
    return this == e || e instanceof Nn && (this.spec.key && this.spec.key == e.spec.key || this.toDOM == e.toDOM && Zt(this.spec, e.spec));
  }
  destroy(e) {
    this.spec.destroy && this.spec.destroy(e);
  }
}
class Le {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Ye;
  }
  map(e, t, r, i) {
    let s = e.map(t.from + i, this.spec.inclusiveStart ? -1 : 1) - r, o = e.map(t.to + i, this.spec.inclusiveEnd ? 1 : -1) - r;
    return s >= o ? null : new de(s, o, this);
  }
  valid(e, t) {
    return t.from < t.to;
  }
  eq(e) {
    return this == e || e instanceof Le && Zt(this.attrs, e.attrs) && Zt(this.spec, e.spec);
  }
  static is(e) {
    return e.type instanceof Le;
  }
  destroy() {
  }
}
class ti {
  constructor(e, t) {
    this.attrs = e, this.spec = t || Ye;
  }
  map(e, t, r, i) {
    let s = e.mapResult(t.from + i, 1);
    if (s.deleted)
      return null;
    let o = e.mapResult(t.to + i, -1);
    return o.deleted || o.pos <= s.pos ? null : new de(s.pos - r, o.pos - r, this);
  }
  valid(e, t, r) {
    let i = r.nodeAt(t.from);
    return !!i && !i.isText && t.from + i.nodeSize == t.to;
  }
  eq(e) {
    return this == e || e instanceof ti && Zt(this.attrs, e.attrs) && Zt(this.spec, e.spec);
  }
  destroy() {
  }
}
class de {
  /**
  @internal
  */
  constructor(e, t, r) {
    this.from = e, this.to = t, this.type = r;
  }
  /**
  @internal
  */
  copy(e, t) {
    return new de(e, t, this.type);
  }
  /**
  @internal
  */
  eq(e, t = 0) {
    return this.type.eq(e.type) && this.from + t == e.from && this.to + t == e.to;
  }
  /**
  @internal
  */
  map(e, t, r) {
    return this.type.map(e, this, t, r);
  }
  /**
  Creates a widget decoration, which is a DOM node that's shown in
  the document at the given position. It is recommended that you
  delay rendering the widget by passing a function that will be
  called when the widget is actually drawn in a view, but you can
  also directly pass a DOM node. `getPos` can be used to find the
  widget's current document position.
  */
  static widget(e, t, r) {
    return new de(e, e, new Nn(t, r));
  }
  /**
  Creates an inline decoration, which adds the given attributes to
  each inline node between `from` and `to`.
  */
  static inline(e, t, r, i) {
    return new de(e, t, new Le(r, i));
  }
  /**
  Creates a node decoration. `from` and `to` should point precisely
  before and after a node in the document. That node, and only that
  node, will receive the given attributes.
  */
  static node(e, t, r, i) {
    return new de(e, t, new ti(r, i));
  }
  /**
  The spec provided when creating this decoration. Can be useful
  if you've stored extra information in that object.
  */
  get spec() {
    return this.type.spec;
  }
  /**
  @internal
  */
  get inline() {
    return this.type instanceof Le;
  }
  /**
  @internal
  */
  get widget() {
    return this.type instanceof Nn;
  }
}
const ct = [], Ye = {};
class L {
  /**
  @internal
  */
  constructor(e, t) {
    this.local = e.length ? e : ct, this.children = t.length ? t : ct;
  }
  /**
  Create a set of decorations, using the structure of the given
  document. This will consume (modify) the `decorations` array, so
  you must make a copy if you want need to preserve that.
  */
  static create(e, t) {
    return t.length ? On(t, e, 0, Ye) : G;
  }
  /**
  Find all decorations in this set which touch the given range
  (including decorations that start or end directly at the
  boundaries) and match the given predicate on their spec. When
  `start` and `end` are omitted, all decorations in the set are
  considered. When `predicate` isn't given, all decorations are
  assumed to match.
  */
  find(e, t, r) {
    let i = [];
    return this.findInner(e ?? 0, t ?? 1e9, i, 0, r), i;
  }
  findInner(e, t, r, i, s) {
    for (let o = 0; o < this.local.length; o++) {
      let l = this.local[o];
      if (l.from > t)
        break;
      l.to >= e && (!s || s(l.spec)) && r.push(l.copy(l.from + i, l.to + i));
    }
    for (let o = 0; o < this.children.length && !(this.children[o] >= t); o += 3)
      if (this.children[o + 1] > e) {
        let l = this.children[o] + 1;
        this.children[o + 2].findInner(e - l, t - l, r, i + l, s);
      }
  }
  /**
  Map the set of decorations in response to a change in the
  document.
  */
  map(e, t, r) {
    return this == G || e.maps.length == 0 ? this : this.mapInner(e, t, 0, 0, r || Ye);
  }
  /**
  @internal
  */
  mapInner(e, t, r, i, s) {
    let o;
    if (this.local.length) {
      let l = new Or(t.content);
      for (let a = 0; a < this.local.length; a++) {
        let u = this.local[a].map(e, r, i);
        u && u.type.valid(t, u, l) ? (o || (o = [])).push(u) : s.onRemove && s.onRemove(this.local[a].spec);
      }
    }
    return this.children.length ? df(this.children, o || [], e, t, r, i, s) : o ? new L(o.sort(ze), ct) : G;
  }
  /**
  Add the given array of decorations to the ones in the set,
  producing a new set. Consumes the `decorations` array. Needs
  access to the current document to create the appropriate tree
  structure.
  */
  add(e, t) {
    return t.length ? this == G ? L.create(e, t) : this.addInner(e, t, 0) : this;
  }
  addInner(e, t, r) {
    let i, s = 0;
    e.forEach((l, a) => {
      let u = a + r, c;
      if (c = Il(t, l, u)) {
        for (i || (i = this.children.slice()); s < i.length && i[s] < a; )
          s += 3;
        i[s] == a ? i[s + 2] = i[s + 2].addInner(l, c, u + 1) : i.splice(s, 0, a, a + l.nodeSize, On(c, l, u + 1, Ye)), s += 3;
      }
    });
    let o = Dl(s ? Pl(t) : t, -r).sort(ze);
    if (o.length) {
      let l = new Or(e.content);
      for (let a = 0; a < o.length; a++)
        o[a].type.valid(e, o[a], l) || o.splice(a--, 1);
    }
    return new L(o.length ? this.local.concat(o).sort(ze) : this.local, i || this.children);
  }
  /**
  Create a new set that contains the decorations in this set, minus
  the ones in the given array.
  */
  remove(e) {
    return e.length == 0 || this == G ? this : this.removeInner(e, 0);
  }
  removeInner(e, t) {
    let r = this.children, i = this.local;
    for (let s = 0; s < r.length; s += 3) {
      let o, l = r[s] + t, a = r[s + 1] + t;
      for (let c = 0, f; c < e.length; c++)
        (f = e[c]) && f.from > l && f.to < a && (e[c] = null, (o || (o = [])).push(f));
      if (!o)
        continue;
      r == this.children && (r = this.children.slice());
      let u = r[s + 2].removeInner(o, l + 1);
      u != G ? r[s + 2] = u : (r.splice(s, 3), s -= 3);
    }
    if (i.length) {
      for (let s = 0, o; s < e.length; s++)
        if (o = e[s])
          for (let l = 0; l < i.length; l++)
            i[l].eq(o, t) && (i == this.local && (i = this.local.slice()), i.splice(l--, 1));
    }
    return r == this.children && i == this.local ? this : i.length || r.length ? new L(i, r) : G;
  }
  forChild(e, t) {
    if (this == G)
      return this;
    if (t.isLeaf)
      return L.empty;
    let r, i, s = 0, o = this.children.length / 3;
    for (; s < o; ) {
      let u = s + o >>> 1, c = u * 3, f = this.children[c];
      if (f < e)
        s = u + 1;
      else if (f > e)
        o = u;
      else {
        r = this.children[c + 2];
        break;
      }
    }
    let l = e + 1, a = l + t.content.size;
    for (let u = 0; u < this.local.length; u++) {
      let c = this.local[u];
      if (c.from < a && c.to > l && c.type instanceof Le) {
        let f = Math.max(l, c.from) - l, h = Math.min(a, c.to) - l;
        f < h && (i || (i = [])).push(c.copy(f, h));
      }
    }
    if (i) {
      let u = new L(i.sort(ze), ct);
      return r ? new Ie([u, r]) : u;
    }
    return r || G;
  }
  /**
  @internal
  */
  eq(e) {
    if (this == e)
      return !0;
    if (!(e instanceof L) || this.local.length != e.local.length || this.children.length != e.children.length)
      return !1;
    for (let t = 0; t < this.local.length; t++)
      if (!this.local[t].eq(e.local[t]))
        return !1;
    for (let t = 0; t < this.children.length; t += 3)
      if (this.children[t] != e.children[t] || this.children[t + 1] != e.children[t + 1] || !this.children[t + 2].eq(e.children[t + 2]))
        return !1;
    return !0;
  }
  /**
  @internal
  */
  locals(e) {
    return ni(this.localsInner(e));
  }
  /**
  @internal
  */
  localsInner(e) {
    if (this == G)
      return ct;
    if (e.inlineContent || !this.local.some(Le.is))
      return this.local;
    let t = [];
    for (let r = 0; r < this.local.length; r++)
      this.local[r].type instanceof Le || t.push(this.local[r]);
    return t;
  }
  forEachSet(e) {
    e(this);
  }
}
L.empty = new L([], []);
L.removeOverlap = ni;
const G = L.empty;
class Ie {
  constructor(e) {
    this.members = e;
  }
  map(e, t) {
    const r = this.members.map((i) => i.map(e, t, Ye));
    return Ie.from(r);
  }
  forChild(e, t) {
    if (t.isLeaf)
      return L.empty;
    let r = [];
    for (let i = 0; i < this.members.length; i++) {
      let s = this.members[i].forChild(e, t);
      s != G && (s instanceof Ie ? r = r.concat(s.members) : r.push(s));
    }
    return Ie.from(r);
  }
  eq(e) {
    if (!(e instanceof Ie) || e.members.length != this.members.length)
      return !1;
    for (let t = 0; t < this.members.length; t++)
      if (!this.members[t].eq(e.members[t]))
        return !1;
    return !0;
  }
  locals(e) {
    let t, r = !0;
    for (let i = 0; i < this.members.length; i++) {
      let s = this.members[i].localsInner(e);
      if (s.length)
        if (!t)
          t = s;
        else {
          r && (t = t.slice(), r = !1);
          for (let o = 0; o < s.length; o++)
            t.push(s[o]);
        }
    }
    return t ? ni(r ? t : t.sort(ze)) : ct;
  }
  // Create a group for the given array of decoration sets, or return
  // a single set when possible.
  static from(e) {
    switch (e.length) {
      case 0:
        return G;
      case 1:
        return e[0];
      default:
        return new Ie(e.every((t) => t instanceof L) ? e : e.reduce((t, r) => t.concat(r instanceof L ? r : r.members), []));
    }
  }
  forEachSet(e) {
    for (let t = 0; t < this.members.length; t++)
      this.members[t].forEachSet(e);
  }
}
function df(n, e, t, r, i, s, o) {
  let l = n.slice();
  for (let u = 0, c = s; u < t.maps.length; u++) {
    let f = 0;
    t.maps[u].forEach((h, d, p, m) => {
      let g = m - p - (d - h);
      for (let y = 0; y < l.length; y += 3) {
        let w = l[y + 1];
        if (w < 0 || h > w + c - f)
          continue;
        let b = l[y] + c - f;
        d >= b ? l[y + 1] = h <= b ? -2 : -1 : h >= c && g && (l[y] += g, l[y + 1] += g);
      }
      f += g;
    }), c = t.maps[u].map(c, -1);
  }
  let a = !1;
  for (let u = 0; u < l.length; u += 3)
    if (l[u + 1] < 0) {
      if (l[u + 1] == -2) {
        a = !0, l[u + 1] = -1;
        continue;
      }
      let c = t.map(n[u] + s), f = c - i;
      if (f < 0 || f >= r.content.size) {
        a = !0;
        continue;
      }
      let h = t.map(n[u + 1] + s, -1), d = h - i, { index: p, offset: m } = r.content.findIndex(f), g = r.maybeChild(p);
      if (g && m == f && m + g.nodeSize == d) {
        let y = l[u + 2].mapInner(t, g, c + 1, n[u] + s + 1, o);
        y != G ? (l[u] = f, l[u + 1] = d, l[u + 2] = y) : (l[u + 1] = -2, a = !0);
      } else
        a = !0;
    }
  if (a) {
    let u = pf(l, n, e, t, i, s, o), c = On(u, r, 0, o);
    e = c.local;
    for (let f = 0; f < l.length; f += 3)
      l[f + 1] < 0 && (l.splice(f, 3), f -= 3);
    for (let f = 0, h = 0; f < c.children.length; f += 3) {
      let d = c.children[f];
      for (; h < l.length && l[h] < d; )
        h += 3;
      l.splice(h, 0, c.children[f], c.children[f + 1], c.children[f + 2]);
    }
  }
  return new L(e.sort(ze), l);
}
function Dl(n, e) {
  if (!e || !n.length)
    return n;
  let t = [];
  for (let r = 0; r < n.length; r++) {
    let i = n[r];
    t.push(new de(i.from + e, i.to + e, i.type));
  }
  return t;
}
function pf(n, e, t, r, i, s, o) {
  function l(a, u) {
    for (let c = 0; c < a.local.length; c++) {
      let f = a.local[c].map(r, i, u);
      f ? t.push(f) : o.onRemove && o.onRemove(a.local[c].spec);
    }
    for (let c = 0; c < a.children.length; c += 3)
      l(a.children[c + 2], a.children[c] + u + 1);
  }
  for (let a = 0; a < n.length; a += 3)
    n[a + 1] == -1 && l(n[a + 2], e[a] + s + 1);
  return t;
}
function Il(n, e, t) {
  if (e.isLeaf)
    return null;
  let r = t + e.nodeSize, i = null;
  for (let s = 0, o; s < n.length; s++)
    (o = n[s]) && o.from > t && o.to < r && ((i || (i = [])).push(o), n[s] = null);
  return i;
}
function Pl(n) {
  let e = [];
  for (let t = 0; t < n.length; t++)
    n[t] != null && e.push(n[t]);
  return e;
}
function On(n, e, t, r) {
  let i = [], s = !1;
  e.forEach((l, a) => {
    let u = Il(n, l, a + t);
    if (u) {
      s = !0;
      let c = On(u, l, t + a + 1, r);
      c != G && i.push(a, a + l.nodeSize, c);
    }
  });
  let o = Dl(s ? Pl(n) : n, -t).sort(ze);
  if (o.length) {
    let l = new Or(e.content);
    for (let a = 0; a < o.length; a++)
      o[a].type.valid(e, o[a], l) || (r.onRemove && r.onRemove(o[a].spec), o.splice(a--, 1));
  }
  return o.length || i.length ? new L(o, i) : G;
}
function ze(n, e) {
  return n.from - e.from || n.to - e.to;
}
function ni(n) {
  let e = n;
  for (let t = 0; t < e.length - 1; t++) {
    let r = e[t];
    if (r.from != r.to)
      for (let i = t + 1; i < e.length; i++) {
        let s = e[i];
        if (s.from == r.from) {
          s.to != r.to && (e == n && (e = n.slice()), e[i] = s.copy(s.from, r.to), Cs(e, i + 1, s.copy(r.to, s.to)));
          continue;
        } else {
          s.from < r.to && (e == n && (e = n.slice()), e[t] = r.copy(r.from, s.from), Cs(e, i, r.copy(s.from, r.to)));
          break;
        }
      }
  }
  return e;
}
function Cs(n, e, t) {
  for (; e < n.length && ze(t, n[e]) > 0; )
    e++;
  n.splice(e, 0, t);
}
function lr(n) {
  let e = [];
  return n.someProp("decorations", (t) => {
    let r = t(n.state);
    r && r != G && e.push(r);
  }), n.cursorWrapper && e.push(L.create(n.state.doc, [n.cursorWrapper.deco])), Ie.from(e);
}
function mf(n, e, t, r) {
  let { node: i, fromOffset: s, toOffset: o, from: l, to: a } = n.docView.parseRange(e, t), u = n.domSel.range, c, f = u.anchorNode;
  if (f && yt(n.dom, f) && (c = [{ node: f, offset: u.anchorOffset }], jn(u) || c.push({ node: u.focusNode, offset: u.focusOffset })), X && n.input.lastKeyCode === 8)
    for (let y = o; y > s; y--) {
      let w = i.childNodes[y - 1], b = w.pmViewDesc;
      if (w.nodeName == "BR" && !b) {
        o = y;
        break;
      }
      if (!b || b.size)
        break;
    }
  let h = n.state.doc, d = n.someProp("domParser") || zt.fromSchema(n.state.schema), p = h.resolve(l), m = null, g = d.parse(i, {
    topNode: p.parent,
    topMatch: p.parent.contentMatchAt(p.index()),
    topOpen: !0,
    from: s,
    to: o,
    preserveWhitespace: p.parent.type.whitespace == "pre" ? "full" : !0,
    findPositions: c,
    ruleFromNode: gf(r),
    context: p
  });
  if (c && c[0].pos != null) {
    let y = c[0].pos, w = c[1] && c[1].pos;
    w == null && (w = y), m = { anchor: y + l, head: w + l };
  }
  return { doc: g, sel: m, from: l, to: a };
}
const gf = (n) => (e) => {
  let t = e.pmViewDesc;
  if (t)
    return t.parseRule(n);
  if (e.nodeName == "BR" && e.parentNode) {
    if (Z && /^(ul|ol)$/i.test(e.parentNode.nodeName)) {
      let r = document.createElement("div");
      return r.appendChild(document.createElement("li")), { skip: r };
    } else if (e.parentNode.lastChild == e || Z && /^(tr|table)$/i.test(e.parentNode.nodeName))
      return { ignore: !0 };
  } else if (e.nodeName == "IMG" && e.getAttribute("mark-placeholder"))
    return { ignore: !0 };
  return null;
}, yf = /^(a|abbr|acronym|b|bd[io]|big|br|button|cite|code|data(list)?|del|dfn|em|i|img|ins|kbd|label|map|mark|meter|output|q|ruby|s|samp|small|span|strong|su[bp]|time|u|tt|var)$/i;
function kf(n, e, t, r, i, s) {
  let o = n.input.compositionPendingChanges || (n.composing ? n.input.compositionID : 0);
  if (n.input.compositionPendingChanges = 0, e < 0) {
    let E = n.input.lastSelectionTime > Date.now() - 50 ? n.input.lastSelectionOrigin : null, D = Xr(n, n.domSel.range, E);
    if (D && !n.state.selection.eq(D) && n.domSel.active) {
      if (X && ve && n.input.lastKeyCode === 13 && Date.now() - 100 < n.input.lastKeyCodeTime && De(n, "Enter"))
        return;
      let N = n.state.tr.setSelection(D);
      E == "pointer" ? N.setMeta("pointer", !0) : E == "key" && N.scrollIntoView(), o && N.setMeta("composition", o), n.dispatch(N);
    }
    return;
  }
  let l = n.state.doc.resolve(e), a = l.sharedDepth(t);
  e = l.before(a + 1), t = n.state.doc.resolve(t).after(a + 1);
  let u = n.state.selection, c = mf(n, e, t, s), f = n.state.doc, h = f.slice(c.from, c.to), d, p;
  n.input.lastKeyCode === 8 && Date.now() - 100 < n.input.lastKeyCodeTime ? (d = n.state.selection.to, p = "end") : (d = n.state.selection.from, p = "start"), n.input.lastKeyCode = null;
  let m = Sf(h.content, c.doc.content, c.from, d, p);
  if (m && n.input.domChangeCount++, (bt && n.input.lastIOSEnter > Date.now() - 225 || ve) && s.some((E) => v(E) && !yf.test(E.nodeName)) && (!m || m.endA >= m.endB) && De(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (!m)
    if (i && u instanceof T && !u.empty && u.$head.sameParent(u.$anchor) && !n.composing && !(c.sel && c.sel.anchor != c.sel.head))
      m = { start: u.from, endA: u.to, endB: u.to };
    else {
      if (c.sel) {
        let E = Ms(n, n.state.doc, c.sel);
        if (E && !E.eq(n.state.selection)) {
          let D = n.state.tr.setSelection(E);
          o && D.setMeta("composition", o), n.dispatch(D);
        }
      }
      return;
    }
  n.state.selection.from < n.state.selection.to && m.start == m.endB && n.state.selection instanceof T && (m.start > n.state.selection.from && m.start <= n.state.selection.from + 2 && n.state.selection.from >= c.from ? m.start = n.state.selection.from : m.endA < n.state.selection.to && m.endA >= n.state.selection.to - 2 && n.state.selection.to <= c.to && (m.endB += n.state.selection.to - m.endA, m.endA = n.state.selection.to));
  let g = c.doc.resolveNoCache(m.start - c.from), y = c.doc.resolveNoCache(m.endB - c.from), w = f.resolve(m.start), b = g.sameParent(y) && g.parent.inlineContent && w.end() >= m.endA;
  if ((bt && n.input.lastIOSEnter > Date.now() - 225 && (!b || s.some((E) => E.nodeName == "DIV" || E.nodeName == "P")) || !b && wf(c.doc, g.pos, y.pos)) && De(n, "Enter")) {
    n.input.lastIOSEnter = 0;
    return;
  }
  if (n.state.selection.anchor > m.start && (b ? m.endA > m.start && m.endB == m.start : xf(f, m.start, m.endA, g, y)) && De(n, "Backspace")) {
    ve && X && n.domSel.suppressChanges();
    return;
  }
  X && m.endB == m.start && (n.input.lastChromeDelete = Date.now()), ve && !b && g.start() != y.start() && y.parentOffset == 0 && g.depth == y.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == m.endA && (m.endB -= 2, y = c.doc.resolveNoCache(m.endB - c.from), setTimeout(() => De(n, "Enter"), 20));
  let M = m.start, O = m.endA, $ = (E) => {
    let D = E || n.state.tr.replace(M, O, c.doc.slice(m.start - c.from, m.endB - c.from));
    if (c.sel) {
      let N = Ms(n, D.doc, c.sel);
      N && !(X && n.composing && N.empty && (m.start != m.endB || n.input.lastChromeDelete < Date.now() - 100) && (N.head == M || N.head == D.mapping.map(O) - 1)) && D.setSelection(N);
    }
    return o && D.setMeta("composition", o), D.scrollIntoView();
  }, B;
  if (b)
    if (g.pos == y.pos) {
      let E = $(n.state.tr.delete(M, O)), D = f.resolve(m.start).marksAcross(f.resolve(m.endA));
      D && E.ensureMarks(D), n.dispatch(E);
    } else if (
      // Adding or removing a mark
      m.endA == m.endB && (B = bf(g.parent.content.cut(g.parentOffset, y.parentOffset), w.parent.content.cut(w.parentOffset, m.endA - w.start())))
    ) {
      let E = $(n.state.tr);
      B.type == "add" ? E.addMark(M, O, B.mark) : E.removeMark(M, O, B.mark), n.dispatch(E);
    } else if (g.parent.child(g.index()).isText && g.index() == y.index() - (y.textOffset ? 0 : 1)) {
      let E = g.parent.textBetween(g.parentOffset, y.parentOffset), D = () => $(n.state.tr.insertText(E, M, O));
      n.someProp("handleTextInput", (N) => N(n, M, O, E, D)) || n.dispatch(D());
    } else
      n.dispatch($());
  else
    n.dispatch($());
}
function Ms(n, e, t) {
  return Math.max(t.anchor, t.head) > e.content.size ? null : xt(n, e.resolve(t.anchor), e.resolve(t.head));
}
function bf(n, e) {
  let t = n.firstChild.marks, r = e.firstChild.marks, i = t, s = r, o, l, a;
  for (let c = 0; c < r.length; c++)
    i = r[c].removeFromSet(i);
  for (let c = 0; c < t.length; c++)
    s = t[c].removeFromSet(s);
  if (i.length == 1 && s.length == 0)
    l = i[0], o = "add", a = (c) => c.mark(l.addToSet(c.marks));
  else if (i.length == 0 && s.length == 1)
    l = s[0], o = "remove", a = (c) => c.mark(l.removeFromSet(c.marks));
  else
    return null;
  let u = [];
  for (let c = 0; c < e.childCount; c++)
    u.push(a(e.child(c)));
  if (k.from(u).eq(n))
    return { mark: l, type: o };
}
function xf(n, e, t, r, i) {
  if (
    // The content must have shrunk
    t - e <= i.pos - r.pos || // newEnd must point directly at or after the end of the block that newStart points into
    ar(r, !0, !1) < i.pos
  )
    return !1;
  let s = n.resolve(e);
  if (!r.parent.inlineContent) {
    let l = s.nodeAfter;
    return l != null && t == e + l.nodeSize;
  }
  if (s.parentOffset < s.parent.content.size || !s.parent.isTextblock)
    return !1;
  let o = n.resolve(ar(s, !0, !0));
  return !o.parent.isTextblock || o.pos > t || ar(o, !0, !1) < t ? !1 : r.parent.content.cut(r.parentOffset).eq(o.parent.content);
}
function wf(n, e, t) {
  let r = 0, i = 0;
  return n.nodesBetween(e, t, (s, o) => {
    s.isTextblock && o >= e && o < t ? r++ : (s.isText ? /\S/.test(s.text.slice(Math.max(0, e - o), Math.min(s.nodeSize, t - o))) : s.isLeaf) && i++;
  }), i == 0 && r == 1;
}
function ar(n, e, t) {
  let r = n.depth, i = e ? n.end() : n.pos;
  for (; r > 0 && (e || n.indexAfter(r) == n.node(r).childCount); )
    r--, i++, e = !1;
  if (t) {
    let s = n.node(r).maybeChild(n.indexAfter(r));
    for (; s && !s.isLeaf; )
      s = s.firstChild, i++;
  }
  return i;
}
function Sf(n, e, t, r, i) {
  let s = n.findDiffStart(e, t), o = t + n.size, l = t + e.size;
  if (s == null)
    return null;
  let { a, b: u } = n.findDiffEnd(e, o, l);
  if (i == "end") {
    let c = Math.max(0, s - Math.min(a, u));
    r -= a + c - s;
  }
  if (a < s && o < l) {
    let c = r <= s && r >= a ? s - r : 0;
    s -= c, u = s + (u - a), a = s;
  } else if (u < s) {
    let c = r <= s && r >= u ? s - r : 0;
    s -= c, a = s + (a - u), u = s;
  }
  return { start: s, endA: a, endB: u };
}
const Cf = {
  childList: !0,
  characterData: !0,
  characterDataOldValue: !0,
  attributes: !0,
  attributeOldValue: !0,
  subtree: !0
};
class Mf {
  constructor(e) {
    this.view = e, this.queue = [], this.flushingSoon = -1, this.suppressingSelectionUpdates = !1, this.lastChangedTextNode = null, this.started = !1, this.observer = new window.MutationObserver((t) => {
      for (let r = 0; r < t.length; r++)
        this.queue.push(t[r]);
      Z && e.composing && t.some((r) => r.type == "childList" && r.target.nodeName == "TR") ? (e.input.badSafariComposition = !0, this.flushSoon()) : this.flush();
    });
  }
  flushSoon() {
    this.flushingSoon < 0 && (this.flushingSoon = window.setTimeout(() => {
      this.flushingSoon = -1, this.flush();
    }, 20));
  }
  forceFlush(e = !1) {
    this.flushingSoon > -1 ? (window.clearTimeout(this.flushingSoon), this.flushingSoon = -1, this.flush(!0)) : e && this.flush(!0);
  }
  start() {
    this.observer.takeRecords(), this.observer.observe(this.view.dom, Cf), this.started = !0;
  }
  stop() {
    let e = this.observer.takeRecords();
    if (e.length) {
      for (let t = 0; t < e.length; t++)
        this.queue.push(e[t]);
      window.setTimeout(() => this.flush(), 20);
    }
    this.observer.disconnect(), this.started = !1;
  }
  stopped(e) {
    if (!this.started)
      return e();
    this.stop();
    try {
      return e();
    } finally {
      this.start();
    }
  }
  ignoreSelectionChange(e) {
    if (!e.focusNode)
      return !0;
    let t = /* @__PURE__ */ new Set(), r;
    for (let s = e.focusNode; s; s = gt(s))
      t.add(s);
    for (let s = e.anchorNode; s; s = gt(s))
      if (t.has(s)) {
        r = s;
        break;
      }
    let i = r && this.view.docView.nearestDesc(r);
    if (i && i.ignoreMutation({
      type: "selection",
      target: W(r) ? r.parentNode : r
    }))
      return this.view.domSel.ignore(e), !0;
  }
  pendingRecords() {
    for (let e of this.observer.takeRecords())
      this.queue.push(e);
    return this.queue;
  }
  flush(e = !0) {
    let { view: t } = this;
    if (!t.docView || this.flushingSoon > -1)
      return;
    let r = this.pendingRecords();
    r.length && (this.queue = []), e && t.domSel.read();
    let i = !t.domSel.suppress && !t.domSel.synced && !!Sl(t) && !this.ignoreSelectionChange(t.domSel.range), s = -1, o = -1, l = !1, a = [];
    if (t.editable)
      for (let c = 0; c < r.length; c++) {
        let f = this.registerMutation(r[c], a);
        f && (s = s < 0 ? f.from : Math.min(f.from, s), o = o < 0 ? f.to : Math.max(f.to, o), f.typeOver && (l = !0));
      }
    if (a.some((c) => c.nodeName == "BR") && (t.input.lastKeyCode == 8 || t.input.lastKeyCode == 46 || X && (t.composing || t.input.compositionEndedAt > Date.now() - 50) && r.some((c) => c.type == "childList" && c.removedNodes.length))) {
      for (let c of a)
        if (c.nodeName == "BR" && c.parentNode) {
          let f = c.nextSibling;
          for (; f && v(f); ) {
            if (f.contentEditable == "false") {
              c.parentNode.removeChild(c);
              break;
            }
            f = f.firstChild;
          }
        }
    } else if (pe && a.length) {
      let c = a.filter((f) => f.nodeName == "BR");
      if (c.length == 2) {
        let [f, h] = c;
        f.parentNode && f.parentNode.parentNode == h.parentNode ? h.remove() : f.remove();
      } else {
        let { focusNode: f } = t.domSel.range;
        for (let h of c) {
          let d = h.parentNode;
          d && d.nodeName == "LI" && (!f || Tf(t, f) != d) && h.remove();
        }
      }
    }
    let u = null;
    s < 0 && i && t.domSel.active && t.input.lastFocus > Date.now() - 200 && t.input.lastTouch < Date.now() - 300 && jn(t.domSel.range) && (u = Xr(t, t.domSel.range)) && u.eq(A.near(t.state.doc.resolve(0), 1)) ? (t.input.lastFocus = 0, t.domSel.sync(), t.scrollToSelection()) : (s > -1 || i) && (s > -1 && vf(t), t.input.badSafariComposition && (t.input.badSafariComposition = !1, Ef(t, a)), kf(this.view, s, o, i, l, a), t.docView && t.docView.damage ? t.updateState(t.state) : i && t.domSel.sync());
  }
  registerMutation(e, t) {
    var r;
    if (t.indexOf(e.target) > -1)
      return null;
    let i;
    for (let s = e.target; s && !(i = this.view.docView.getDesc(s)); s = s.parentNode)
      ;
    if (e.type == "attributes" && (i == this.view.docView || e.attributeName == "contenteditable" || // Firefox sometimes fires spurious events for null/empty styles
    e.attributeName == "style" && !e.oldValue && !e.target.getAttribute("style")) || !i || i.ignoreMutation(e))
      return null;
    if (e.type == "childList") {
      for (let f = 0; f < e.addedNodes.length; f++) {
        let h = e.addedNodes[f];
        t.push(h), W(h) && (this.lastChangedTextNode = h);
      }
      if (i.contentDOM && i.contentDOM != i.dom && !i.contentDOM.contains(e.target))
        return i.markDamage(
          4
          /* Damage.Structure */
        ), { from: i.posBefore, to: i.posAfter };
      let s = e.previousSibling, o = e.nextSibling, l = s && s.parentNode == e.target ? Y(s) + 1 : 0, a = i.localPosFromDOM(e.target, l, -1), u = o && o.parentNode == e.target ? Y(o) : e.target.childNodes.length, c = i.localPosFromDOM(e.target, u, 1);
      return i.markDamage(
        !((r = i.contentDOM) === null || r === void 0) && r.contains(e.target) ? 2 : 4
        /* Damage.Structure */
      ), { from: a, to: c };
    } else return e.type == "attributes" ? (i.markDamage(
      4
      /* Damage.Structure */
    ), { from: i.posAtStart - i.border, to: i.posAtEnd + i.border }) : (this.lastChangedTextNode = e.target, i.markDamage(
      i instanceof en && e.target == i.nodeDOM ? 8 : 4
      /* Damage.Structure */
    ), {
      from: i.posAtStart,
      to: i.posAtEnd,
      // An event was generated for a text change that didn't change
      // any text. Mark the dom change to fall back to assuming the
      // selection was typed over with an identical value if it can't
      // find another change.
      typeOver: e.target.nodeValue == e.oldValue
    });
  }
}
let vs = /* @__PURE__ */ new WeakMap(), Ts = !1;
function vf(n) {
  if (!vs.has(n) && (vs.set(n, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(n.dom).whiteSpace) !== -1)) {
    if (n.requiresGeckoHackNode = pe, Ts)
      return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), Ts = !0;
  }
}
function Tf(n, e) {
  for (let t = e.parentNode; t && t != n.dom; t = t.parentNode) {
    let r = n.docView.nearestDesc(t, !0);
    if (r && r.node.isBlock)
      return t;
  }
  return null;
}
function Ef(n, e) {
  var t;
  let { focusNode: r, focusOffset: i } = n.domSel.range;
  for (let s of e)
    if (((t = s.parentNode) === null || t === void 0 ? void 0 : t.nodeName) == "TR") {
      let o = s.nextSibling;
      for (; o && o.nodeName != "TD" && o.nodeName != "TH"; )
        o = o.nextSibling;
      if (o) {
        let l = o;
        for (; ; ) {
          let a = l.firstChild;
          if (!a || !v(a) || a.contentEditable == "false" || /^(BR|IMG)$/.test(a.nodeName))
            break;
          l = a;
        }
        l.insertBefore(s, l.firstChild), r == s && n.domSelection().collapse(s, i);
      } else
        s.parentNode.removeChild(s);
    }
}
class zl {
  /**
  Create a view. `place` may be a DOM node that the editor should
  be appended to, a function that will place it into the document,
  or an object whose `mount` property holds the node to use as the
  document container. If it is `null`, the editor will not be
  added to the document.
  */
  constructor(e, t) {
    this._root = null, this.focused = !1, this.trackWrites = null, this.mounted = !1, this.markCursor = null, this.cursorWrapper = null, this.lastSelectedViewDesc = void 0, this.input = new _u(), this.prevDirectPlugins = [], this.pluginViews = [], this.requiresGeckoHackNode = !1, this.dragging = null, this._props = t, this.state = t.state, this.directPlugins = t.plugins || [], this.directPlugins.forEach(Rs), this.dispatch = this.dispatch.bind(this), this.dom = e && e.mount || document.createElement("div"), e && (e.appendChild ? e.appendChild(this.dom) : typeof e == "function" ? e(this.dom) : e.mount && (this.mounted = !0)), this.editable = Os(this), Ns(this), this.nodeViews = As(this), this.docView = ss(this.state.doc, Es(this), lr(this), this.dom, this), this.domObserver = new Mf(this), this.domSel = new $u(this), this.domObserver.start(), this.domSel.read(), qu(this), this.updatePluginViews();
  }
  /**
  Holds `true` when a
  [composition](https://w3c.github.io/uievents/#events-compositionevents)
  is active.
  */
  get composing() {
    return this.input.composing;
  }
  /**
  The view's current [props](https://prosemirror.net/docs/ref/#view.EditorProps).
  */
  get props() {
    if (this._props.state != this.state) {
      let e = this._props;
      this._props = {};
      for (let t in e)
        this._props[t] = e[t];
      this._props.state = this.state;
    }
    return this._props;
  }
  /**
  Update the view's props. Will immediately cause an update to
  the DOM.
  */
  update(e) {
    e.handleDOMEvents != this._props.handleDOMEvents && Er(this);
    let t = this._props;
    this._props = e, e.plugins && (e.plugins.forEach(Rs), this.directPlugins = e.plugins), this.updateStateInner(e.state, t);
  }
  /**
  Update the view by updating existing props object with the object
  given as argument. Equivalent to `view.update(Object.assign({},
  view.props, props))`.
  */
  setProps(e) {
    let t = {};
    for (let r in this._props)
      t[r] = this._props[r];
    t.state = this.state;
    for (let r in e)
      t[r] = e[r];
    this.update(t);
  }
  /**
  Update the editor's `state` prop, without touching any of the
  other props.
  */
  updateState(e) {
    this.updateStateInner(e, this._props);
  }
  updateStateInner(e, t) {
    var r;
    let i = this.state, s = !1, o = !1;
    e.storedMarks && this.composing && (Nl(this), o = !0), this.state = e;
    let l = i.plugins != e.plugins || this._props.plugins != t.plugins;
    if (l || this._props.plugins != t.plugins || this._props.nodeViews != t.nodeViews) {
      let d = As(this);
      Of(d, this.nodeViews) && (this.nodeViews = d, s = !0);
    }
    (l || t.handleDOMEvents != this._props.handleDOMEvents) && Er(this), this.editable = Os(this), Ns(this);
    let a = lr(this), u = Es(this), c = i.plugins != e.plugins && !i.doc.eq(e.doc) ? "reset" : e.scrollToSelection > i.scrollToSelection ? "to selection" : "preserve", f = s || !this.docView.matchesNode(e.doc, u, a);
    (f || !e.selection.eq(i.selection)) && (o = !0);
    let h = c == "preserve" && o && this.dom.style.overflowAnchor == null && su(this);
    o && this.domObserver.stopped(() => {
      let d = f && X && !this.composing && !i.selection.empty && !e.selection.empty && Nf(i.selection, e.selection);
      if (f) {
        let p = X ? this.trackWrites = this.domSel.range.focusNode : null;
        if (this.composing && (this.input.compositionNode = lf(this)), s || !this.docView.update(e.doc, u, a, this, -1)) {
          let m = this.docView.outerDeco;
          this.docView.destroy(), this.docView = ss(e.doc, u, a, this.dom, this, m);
        }
        p && (!this.trackWrites || !this.dom.contains(this.trackWrites)) && (d = !0);
      }
      this.domSel.sync(d);
    }), this.updatePluginViews(i), !((r = this.dragging) === null || r === void 0) && r.node && !i.doc.eq(e.doc) && this.updateDraggedNode(this.dragging, i), c == "reset" ? this.dom.scrollTop = 0 : c == "to selection" ? this.scrollToSelection() : h && ou(h);
  }
  /**
  @internal
  */
  scrollToSelection() {
    let e = this.domSel.range.focusNode;
    if (!(!e || !this.domSel.active)) {
      if (!this.someProp("handleScrollToSelection", (t) => t(this))) if (this.state.selection instanceof C) {
        let t = this.docView.domAfterPos(this.state.selection.from);
        v(t) && es(this, t.getBoundingClientRect(), e);
      } else
        es(this, this.coordsAtPos(this.state.selection.head, 1), e);
    }
  }
  destroyPluginViews() {
    let e;
    for (; e = this.pluginViews.pop(); )
      e.destroy && e.destroy();
  }
  updatePluginViews(e) {
    if (!e || e.plugins != this.state.plugins || this.directPlugins != this.prevDirectPlugins) {
      this.prevDirectPlugins = this.directPlugins, this.destroyPluginViews();
      for (let t = 0; t < this.directPlugins.length; t++) {
        let r = this.directPlugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
      for (let t = 0; t < this.state.plugins.length; t++) {
        let r = this.state.plugins[t];
        r.spec.view && this.pluginViews.push(r.spec.view(this));
      }
    } else
      for (let t = 0; t < this.pluginViews.length; t++) {
        let r = this.pluginViews[t];
        r.update && r.update(this, e);
      }
  }
  updateDraggedNode(e, t) {
    let r = e.node, i = -1;
    if (r.from < this.state.doc.content.size && this.state.doc.nodeAt(r.from) == r.node)
      i = r.from;
    else {
      let s = r.from + (this.state.doc.content.size - t.doc.content.size);
      (s > 0 && s < this.state.doc.content.size && this.state.doc.nodeAt(s)) == r.node && (i = s);
    }
    this.dragging = new Al(e.slice, e.move, i < 0 ? void 0 : C.create(this.state.doc, i));
  }
  someProp(e, t) {
    let r = this._props && this._props[e], i;
    if (r != null && (i = t ? t(r) : r))
      return i;
    for (let o = 0; o < this.directPlugins.length; o++) {
      let l = this.directPlugins[o].props[e];
      if (l != null && (i = t ? t(l) : l))
        return i;
    }
    let s = this.state.plugins;
    if (s)
      for (let o = 0; o < s.length; o++) {
        let l = s[o].props[e];
        if (l != null && (i = t ? t(l) : l))
          return i;
      }
  }
  /**
  Query whether the view has focus.
  */
  hasFocus() {
    return this.root.activeElement == this.dom;
  }
  /**
  Focus the editor.
  */
  focus() {
    this.editable && nl(this.dom), this.domSel.sync();
  }
  /**
  Get the document root in which the editor exists. This will
  usually be the top-level `document`, but might be a [shadow
  DOM](https://developer.mozilla.org/en-US/docs/Web/Web_Components/Shadow_DOM)
  root if the editor is inside one.
  */
  get root() {
    let e = this.dom.isConnected !== !1;
    e || (this._root = null);
    let t = this._root;
    if (t == null && e) {
      for (let r = this.dom.parentNode; r; r = r.parentNode)
        if (r.nodeType == 9 || r.nodeType == 11 && r.host)
          return r.getSelection || (Object.getPrototypeOf(r).getSelection = () => r.ownerDocument.getSelection()), this._root = r;
    }
    return t || document;
  }
  /**
  When an existing editor view is moved to a new document or
  shadow tree, call this to make it recompute its root.
  */
  updateRoot() {
    this._root = null;
  }
  /**
  Given a pair of viewport coordinates, return the document
  position that corresponds to them. May return null if the given
  coordinates aren't inside of the editor. When an object is
  returned, its `pos` property is the position nearest to the
  coordinates, and its `inside` property holds the position of the
  inner node that the position falls inside of, or -1 if it is at
  the top level, not in any node.
  */
  posAtCoords(e) {
    return fu(this, e);
  }
  /**
  Returns the viewport rectangle at a given document position.
  `left` and `right` will be the same number, as this returns a
  flat cursor-ish rectangle. If the position is between two things
  that aren't directly adjacent, `side` determines which element
  is used. When < 0, the element before the position is used,
  otherwise the element after.
  */
  coordsAtPos(e, t = 1) {
    return ol(this, e, t);
  }
  /**
  Find the DOM position that corresponds to the given document
  position. When `side` is negative, find the position as close as
  possible to the content before the position. When positive,
  prefer positions close to the content after the position. When
  zero, prefer as shallow a position as possible.
  
  Note that you should **not** mutate the editor's internal DOM,
  only inspect it (and even that is usually not necessary).
  */
  domAtPos(e, t = 0) {
    return this.docView.domFromPos(e, t);
  }
  /**
  Find the DOM node that represents the document node after the
  given position. May return `null` when the position doesn't point
  in front of a node or if the node is inside an opaque node view.
  
  This is intended to be able to call things like
  `getBoundingClientRect` on that DOM node. Do **not** mutate the
  editor DOM directly, or add styling this way, since that will be
  immediately overriden by the editor as it redraws the node.
  */
  nodeDOM(e) {
    let t = this.docView.descAt(e);
    return t ? t.nodeDOM : null;
  }
  /**
  Find the document position that corresponds to a given DOM
  position. (Whenever possible, it is preferable to inspect the
  document structure directly, rather than poking around in the
  DOM, but sometimes—for example when interpreting an event
  target—you don't have a choice.)
  
  The `bias` parameter can be used to influence which side of a DOM
  node to use when the position is inside a leaf node.
  */
  posAtDOM(e, t, r = -1) {
    let i = this.docView.posFromDOM(e, t, r);
    if (i == null)
      throw new RangeError("DOM position not inside the editor");
    return i;
  }
  /**
  Find out whether the selection is at the end of a textblock when
  moving in a given direction. When, for example, given `"left"`,
  it will return true if moving left from the current cursor
  position would leave that position's parent textblock. Will apply
  to the view's current state by default, but it is possible to
  pass a different state.
  */
  endOfTextblock(e, t) {
    return gu(this, t || this.state, e);
  }
  /**
  Run the editor's paste logic with the given HTML string. The
  `event`, if given, will be passed to the
  [`handlePaste`](https://prosemirror.net/docs/ref/#view.EditorProps.handlePaste) hook.
  */
  pasteHTML(e, t) {
    return Yt(this, "", e, !1, t || new ClipboardEvent("paste"));
  }
  /**
  Run the editor's paste logic with the given plain-text input.
  */
  pasteText(e, t) {
    return Yt(this, e, null, !0, t || new ClipboardEvent("paste"));
  }
  /**
  Serialize the given slice as it would be if it was copied from
  this editor. Returns a DOM element that contains a
  representation of the slice as its children, a textual
  representation, and the transformed slice (which can be
  different from the given input due to hooks like
  [`transformCopied`](https://prosemirror.net/docs/ref/#view.EditorProps.transformCopied)).
  */
  serializeForClipboard(e) {
    return Zr(this, e);
  }
  /**
  Removes the editor from the DOM and destroys all [node
  views](https://prosemirror.net/docs/ref/#view.NodeView).
  */
  destroy() {
    this.docView && (Ku(this), this.domSel.destroy(), this.destroyPluginViews(), this.mounted ? (this.docView.update(this.state.doc, [], lr(this), this, -1), this.dom.textContent = "") : this.dom.parentNode && this.dom.parentNode.removeChild(this.dom), this.docView.destroy(), this.docView = null, Zc());
  }
  /**
  This is true when the view has been
  [destroyed](https://prosemirror.net/docs/ref/#view.EditorView.destroy) (and thus should not be
  used anymore).
  */
  get isDestroyed() {
    return this.docView == null;
  }
  /**
  Used for testing.
  */
  dispatchEvent(e) {
    return Uu(this, e);
  }
  /**
  @internal
  */
  domSelection() {
    return this.root.getSelection();
  }
}
zl.prototype.dispatch = function(n) {
  let e = this._props.dispatchTransaction;
  e ? e.call(this, n) : this.updateState(this.state.apply(n));
};
function Es(n) {
  let e = /* @__PURE__ */ Object.create(null);
  return e.class = "ProseMirror", e.contenteditable = String(n.editable), n.someProp("attributes", (t) => {
    if (typeof t == "function" && (t = t(n.state)), t)
      for (let r in t)
        r == "class" ? e.class += " " + t[r] : r == "style" ? e.style = (e.style ? e.style + ";" : "") + t[r] : !e[r] && r != "contenteditable" && r != "nodeName" && (e[r] = String(t[r]));
  }), e.translate || (e.translate = "no"), [de.node(0, n.state.doc.content.size, e)];
}
function Ns(n) {
  if (n.markCursor) {
    let e = document.createElement("img");
    e.className = "ProseMirror-separator", e.setAttribute("mark-placeholder", "true"), e.setAttribute("alt", ""), n.cursorWrapper = { dom: e, deco: de.widget(n.state.selection.from, e, { raw: !0, marks: n.markCursor }) };
  } else
    n.cursorWrapper = null;
}
function Os(n) {
  return !n.someProp("editable", (e) => e(n.state) === !1);
}
function Nf(n, e) {
  let t = Math.min(n.$anchor.sharedDepth(n.head), e.$anchor.sharedDepth(e.head));
  return n.$anchor.start(t) != e.$anchor.start(t);
}
function As(n) {
  let e = /* @__PURE__ */ Object.create(null);
  function t(r) {
    for (let i in r)
      Object.prototype.hasOwnProperty.call(e, i) || (e[i] = r[i]);
  }
  return n.someProp("nodeViews", t), n.someProp("markViews", t), e;
}
function Of(n, e) {
  let t = 0, r = 0;
  for (let i in n) {
    if (n[i] != e[i])
      return !0;
    t++;
  }
  for (let i in e)
    r++;
  return t != r;
}
function Rs(n) {
  if (n.spec.state || n.spec.filterTransaction || n.spec.appendTransaction)
    throw new RangeError("Plugins passed directly to the view must not have a state component");
}
var Ve = {
  8: "Backspace",
  9: "Tab",
  10: "Enter",
  12: "NumLock",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  44: "PrintScreen",
  45: "Insert",
  46: "Delete",
  59: ";",
  61: "=",
  91: "Meta",
  92: "Meta",
  106: "*",
  107: "+",
  108: ",",
  109: "-",
  110: ".",
  111: "/",
  144: "NumLock",
  145: "ScrollLock",
  160: "Shift",
  161: "Shift",
  162: "Control",
  163: "Control",
  164: "Alt",
  165: "Alt",
  173: "-",
  186: ";",
  187: "=",
  188: ",",
  189: "-",
  190: ".",
  191: "/",
  192: "`",
  219: "[",
  220: "\\",
  221: "]",
  222: "'"
}, An = {
  48: ")",
  49: "!",
  50: "@",
  51: "#",
  52: "$",
  53: "%",
  54: "^",
  55: "&",
  56: "*",
  57: "(",
  59: ":",
  61: "+",
  173: "_",
  186: ":",
  187: "+",
  188: "<",
  189: "_",
  190: ">",
  191: "?",
  192: "~",
  219: "{",
  220: "|",
  221: "}",
  222: '"'
}, Af = typeof navigator < "u" && /Mac/.test(navigator.platform), Rf = typeof navigator < "u" && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent);
for (var U = 0; U < 10; U++) Ve[48 + U] = Ve[96 + U] = String(U);
for (var U = 1; U <= 24; U++) Ve[U + 111] = "F" + U;
for (var U = 65; U <= 90; U++)
  Ve[U] = String.fromCharCode(U + 32), An[U] = String.fromCharCode(U);
for (var cr in Ve) An.hasOwnProperty(cr) || (An[cr] = Ve[cr]);
function Df(n) {
  var e = Af && n.metaKey && n.shiftKey && !n.ctrlKey && !n.altKey || Rf && n.shiftKey && n.key && n.key.length == 1 || n.key == "Unidentified", t = !e && n.key || (n.shiftKey ? An : Ve)[n.keyCode] || n.key || "Unidentified";
  return t == "Esc" && (t = "Escape"), t == "Del" && (t = "Delete"), t == "Left" && (t = "ArrowLeft"), t == "Up" && (t = "ArrowUp"), t == "Right" && (t = "ArrowRight"), t == "Down" && (t = "ArrowDown"), t;
}
const If = typeof navigator < "u" && /Mac|iP(hone|[oa]d)/.test(navigator.platform), Pf = typeof navigator < "u" && /Win/.test(navigator.platform);
function zf(n) {
  let e = n.split(/-(?!$)/), t = e[e.length - 1];
  t == "Space" && (t = " ");
  let r, i, s, o;
  for (let l = 0; l < e.length - 1; l++) {
    let a = e[l];
    if (/^(cmd|meta|m)$/i.test(a))
      o = !0;
    else if (/^a(lt)?$/i.test(a))
      r = !0;
    else if (/^(c|ctrl|control)$/i.test(a))
      i = !0;
    else if (/^s(hift)?$/i.test(a))
      s = !0;
    else if (/^mod$/i.test(a))
      If ? o = !0 : i = !0;
    else
      throw new Error("Unrecognized modifier name: " + a);
  }
  return r && (t = "Alt-" + t), i && (t = "Ctrl-" + t), o && (t = "Meta-" + t), s && (t = "Shift-" + t), t;
}
function $f(n) {
  let e = /* @__PURE__ */ Object.create(null);
  for (let t in n)
    e[zf(t)] = n[t];
  return e;
}
function ur(n, e, t = !0) {
  return e.altKey && (n = "Alt-" + n), e.ctrlKey && (n = "Ctrl-" + n), e.metaKey && (n = "Meta-" + n), t && e.shiftKey && (n = "Shift-" + n), n;
}
function Bf(n) {
  return new ne({ props: { handleKeyDown: Lf(n) } });
}
function Lf(n) {
  let e = $f(n);
  return function(t, r) {
    let i = Df(r), s, o = e[ur(i, r)];
    if (o && o(t.state, t.dispatch, t))
      return !0;
    if (i.length == 1 && i != " ") {
      if (r.shiftKey) {
        let l = e[ur(i, r, !1)];
        if (l && l(t.state, t.dispatch, t))
          return !0;
      }
      if ((r.altKey || r.metaKey || r.ctrlKey) && // Ctrl-Alt may be used for AltGr on Windows
      !(Pf && r.ctrlKey && r.altKey) && (s = Ve[r.keyCode]) && s != i) {
        let l = e[ur(s, r)];
        if (l && l(t.state, t.dispatch, t))
          return !0;
      }
    }
    return !1;
  };
}
var Rn = 200, q = function() {
};
q.prototype.append = function(e) {
  return e.length ? (e = q.from(e), !this.length && e || e.length < Rn && this.leafAppend(e) || this.length < Rn && e.leafPrepend(this) || this.appendInner(e)) : this;
};
q.prototype.prepend = function(e) {
  return e.length ? q.from(e).append(this) : this;
};
q.prototype.appendInner = function(e) {
  return new Ff(this, e);
};
q.prototype.slice = function(e, t) {
  return e === void 0 && (e = 0), t === void 0 && (t = this.length), e >= t ? q.empty : this.sliceInner(Math.max(0, e), Math.min(this.length, t));
};
q.prototype.get = function(e) {
  if (!(e < 0 || e >= this.length))
    return this.getInner(e);
};
q.prototype.forEach = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = this.length), t <= r ? this.forEachInner(e, t, r, 0) : this.forEachInvertedInner(e, t, r, 0);
};
q.prototype.map = function(e, t, r) {
  t === void 0 && (t = 0), r === void 0 && (r = this.length);
  var i = [];
  return this.forEach(function(s, o) {
    return i.push(e(s, o));
  }, t, r), i;
};
q.from = function(e) {
  return e instanceof q ? e : e && e.length ? new $l(e) : q.empty;
};
var $l = /* @__PURE__ */ (function(n) {
  function e(r) {
    n.call(this), this.values = r;
  }
  n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e;
  var t = { length: { configurable: !0 }, depth: { configurable: !0 } };
  return e.prototype.flatten = function() {
    return this.values;
  }, e.prototype.sliceInner = function(i, s) {
    return i == 0 && s == this.length ? this : new e(this.values.slice(i, s));
  }, e.prototype.getInner = function(i) {
    return this.values[i];
  }, e.prototype.forEachInner = function(i, s, o, l) {
    for (var a = s; a < o; a++)
      if (i(this.values[a], l + a) === !1)
        return !1;
  }, e.prototype.forEachInvertedInner = function(i, s, o, l) {
    for (var a = s - 1; a >= o; a--)
      if (i(this.values[a], l + a) === !1)
        return !1;
  }, e.prototype.leafAppend = function(i) {
    if (this.length + i.length <= Rn)
      return new e(this.values.concat(i.flatten()));
  }, e.prototype.leafPrepend = function(i) {
    if (this.length + i.length <= Rn)
      return new e(i.flatten().concat(this.values));
  }, t.length.get = function() {
    return this.values.length;
  }, t.depth.get = function() {
    return 0;
  }, Object.defineProperties(e.prototype, t), e;
})(q);
q.empty = new $l([]);
var Ff = /* @__PURE__ */ (function(n) {
  function e(t, r) {
    n.call(this), this.left = t, this.right = r, this.length = t.length + r.length, this.depth = Math.max(t.depth, r.depth) + 1;
  }
  return n && (e.__proto__ = n), e.prototype = Object.create(n && n.prototype), e.prototype.constructor = e, e.prototype.flatten = function() {
    return this.left.flatten().concat(this.right.flatten());
  }, e.prototype.getInner = function(r) {
    return r < this.left.length ? this.left.get(r) : this.right.get(r - this.left.length);
  }, e.prototype.forEachInner = function(r, i, s, o) {
    var l = this.left.length;
    if (i < l && this.left.forEachInner(r, i, Math.min(s, l), o) === !1 || s > l && this.right.forEachInner(r, Math.max(i - l, 0), Math.min(this.length, s) - l, o + l) === !1)
      return !1;
  }, e.prototype.forEachInvertedInner = function(r, i, s, o) {
    var l = this.left.length;
    if (i > l && this.right.forEachInvertedInner(r, i - l, Math.max(s, l) - l, o + l) === !1 || s < l && this.left.forEachInvertedInner(r, Math.min(i, l), s, o) === !1)
      return !1;
  }, e.prototype.sliceInner = function(r, i) {
    if (r == 0 && i == this.length)
      return this;
    var s = this.left.length;
    return i <= s ? this.left.slice(r, i) : r >= s ? this.right.slice(r - s, i - s) : this.left.slice(r, s).append(this.right.slice(0, i - s));
  }, e.prototype.leafAppend = function(r) {
    var i = this.right.leafAppend(r);
    if (i)
      return new e(this.left, i);
  }, e.prototype.leafPrepend = function(r) {
    var i = this.left.leafPrepend(r);
    if (i)
      return new e(i, this.right);
  }, e.prototype.appendInner = function(r) {
    return this.left.depth >= Math.max(this.right.depth, r.depth) + 1 ? new e(this.left, new e(this.right, r)) : new e(this, r);
  }, e;
})(q);
const Vf = 500;
class fe {
  constructor(e, t) {
    this.items = e, this.eventCount = t;
  }
  // Pop the latest event off the branch's history and apply it
  // to a document transform.
  popEvent(e, t) {
    if (this.eventCount == 0)
      return null;
    let r = this.items.length;
    for (; ; r--)
      if (this.items.get(r - 1).selection) {
        --r;
        break;
      }
    let i, s;
    t && (i = this.remapping(r, this.items.length), s = i.maps.length);
    let o = e.tr, l, a, u = [], c = [];
    return this.items.forEach((f, h) => {
      if (!f.step) {
        i || (i = this.remapping(r, h + 1), s = i.maps.length), s--, c.push(f);
        return;
      }
      if (i) {
        c.push(new ye(f.map));
        let d = f.step.map(i.slice(s)), p;
        d && o.maybeStep(d).doc && (p = o.mapping.maps[o.mapping.maps.length - 1], u.push(new ye(p, void 0, void 0, u.length + c.length))), s--, p && i.appendMap(p, s);
      } else
        o.maybeStep(f.step);
      if (f.selection)
        return l = i ? f.selection.map(i.slice(s)) : f.selection, a = new fe(this.items.slice(0, r).append(c.reverse().concat(u)), this.eventCount - 1), !1;
    }, this.items.length, 0), { remaining: a, transform: o, selection: l };
  }
  // Create a new branch with the given transform added.
  addTransform(e, t, r, i) {
    let s = [], o = this.eventCount, l = this.items, a = !i && l.length ? l.get(l.length - 1) : null;
    for (let c = 0; c < e.steps.length; c++) {
      let f = e.steps[c].invert(e.docs[c]), h = new ye(e.mapping.maps[c], f, t), d;
      (d = a && a.merge(h)) && (h = d, c ? s.pop() : l = l.slice(0, l.length - 1)), s.push(h), t && (o++, t = void 0), i || (a = h);
    }
    let u = o - r.depth;
    return u > jf && (l = Wf(l, u), o -= u), new fe(l.append(s), o);
  }
  remapping(e, t) {
    let r = new _t();
    return this.items.forEach((i, s) => {
      let o = i.mirrorOffset != null && s - i.mirrorOffset >= e ? r.maps.length - i.mirrorOffset : void 0;
      r.appendMap(i.map, o);
    }, e, t), r;
  }
  addMaps(e) {
    return this.eventCount == 0 ? this : new fe(this.items.append(e.map((t) => new ye(t))), this.eventCount);
  }
  // When the collab module receives remote changes, the history has
  // to know about those, so that it can adjust the steps that were
  // rebased on top of the remote changes, and include the position
  // maps for the remote changes in its array of items.
  rebased(e, t) {
    if (!this.eventCount)
      return this;
    t = Math.min(this.items.length, t);
    let r = [], i = this.items.length - t, s = e.mapping, o = e.steps.length, l = this.eventCount;
    this.items.forEach((h) => {
      h.selection && l--;
    }, i);
    let a = t;
    this.items.forEach((h) => {
      let d = s.getMirror(--a);
      if (d == null)
        return;
      o = Math.min(o, d);
      let p = s.maps[d];
      if (h.step) {
        let m = e.steps[d].invert(e.docs[d]), g = h.selection && h.selection.map(s.slice(a + 1, d));
        g && l++, r.push(new ye(p, m, g));
      } else
        r.push(new ye(p));
    }, i);
    let u = [];
    for (let h = t; h < o; h++)
      u.push(new ye(s.maps[h]));
    let c = this.items.slice(0, i).append(u).append(r), f = new fe(c, l);
    return f.emptyItemCount() > Vf && (f = f.compress(this.items.length - r.length)), f;
  }
  emptyItemCount() {
    let e = 0;
    return this.items.forEach((t) => {
      t.step || e++;
    }), e;
  }
  // Compressing a branch means rewriting it to push the air (map-only
  // items) out. During collaboration, these naturally accumulate
  // because each remote change adds one. The `upto` argument is used
  // to ensure that only the items below a given level are compressed,
  // because `rebased` relies on a clean, untouched set of items in
  // order to associate old items with rebased steps.
  compress(e = this.items.length) {
    let t = this.remapping(0, e), r = t.maps.length, i = [], s = 0;
    return this.items.forEach((o, l) => {
      if (l >= e)
        i.push(o), o.selection && s++;
      else if (o.step) {
        let a = o.step.map(t.slice(r)), u = a && a.getMap();
        if (r--, u && t.appendMap(u, r), a) {
          let c = o.selection && o.selection.map(t.slice(r));
          c && s++;
          let f = new ye(u.invert(), a, c), h, d = i.length - 1;
          (h = i.length && i[d].merge(f)) ? i[d] = h : i.push(f);
        }
      } else o.map && r--;
    }, this.items.length, 0), new fe(q.from(i.reverse()), s);
  }
}
fe.empty = new fe(q.empty, 0);
function Wf(n, e) {
  let t;
  return n.forEach((r, i) => {
    if (r.selection && e-- == 0)
      return t = i, !1;
  }), n.slice(t);
}
class ye {
  constructor(e, t, r, i) {
    this.map = e, this.step = t, this.selection = r, this.mirrorOffset = i;
  }
  merge(e) {
    if (this.step && e.step && !e.selection) {
      let t = e.step.merge(this.step);
      if (t)
        return new ye(t.getMap().invert(), t, this.selection);
    }
  }
}
class Re {
  constructor(e, t, r, i, s) {
    this.done = e, this.undone = t, this.prevRanges = r, this.prevTime = i, this.prevComposition = s;
  }
}
const jf = 20;
function Hf(n, e, t, r) {
  let i = t.getMeta(Fe), s;
  if (i)
    return i.historyState;
  t.getMeta(Bl) && (n = new Re(n.done, n.undone, null, 0, -1));
  let o = t.getMeta("appendedTransaction");
  if (t.steps.length == 0)
    return n;
  if (o && o.getMeta(Fe))
    return o.getMeta(Fe).redo ? new Re(n.done.addTransform(t, void 0, r, bn(e)), n.undone, Ds(t.mapping.maps), n.prevTime, n.prevComposition) : new Re(n.done, n.undone.addTransform(t, void 0, r, bn(e)), null, n.prevTime, n.prevComposition);
  if (t.getMeta("addToHistory") !== !1 && !(o && o.getMeta("addToHistory") === !1)) {
    let l = t.getMeta("composition"), a = n.prevTime == 0 || !o && n.prevComposition != l && (n.prevTime < (t.time || 0) - r.newGroupDelay || !_f(t, n.prevRanges)), u = o ? fr(n.prevRanges, t.mapping) : Ds(t.mapping.maps);
    return new Re(n.done.addTransform(t, a ? e.selection.getBookmark() : void 0, r, bn(e)), fe.empty, u, t.time, l ?? n.prevComposition);
  } else return (s = t.getMeta("rebased")) ? new Re(n.done.rebased(t, s), n.undone.rebased(t, s), fr(n.prevRanges, t.mapping), n.prevTime, n.prevComposition) : new Re(n.done.addMaps(t.mapping.maps), n.undone.addMaps(t.mapping.maps), fr(n.prevRanges, t.mapping), n.prevTime, n.prevComposition);
}
function _f(n, e) {
  if (!e)
    return !1;
  if (!n.docChanged)
    return !0;
  let t = !1;
  return n.mapping.maps[0].forEach((r, i) => {
    for (let s = 0; s < e.length; s += 2)
      r <= e[s + 1] && i >= e[s] && (t = !0);
  }), t;
}
function Ds(n) {
  let e = [];
  for (let t = n.length - 1; t >= 0 && e.length == 0; t--)
    n[t].forEach((r, i, s, o) => e.push(s, o));
  return e;
}
function fr(n, e) {
  if (!n)
    return null;
  let t = [];
  for (let r = 0; r < n.length; r += 2) {
    let i = e.map(n[r], 1), s = e.map(n[r + 1], -1);
    i <= s && t.push(i, s);
  }
  return t;
}
function qf(n, e) {
  for (let t = 0; t < e.steps.length; t++) {
    let r = e.mapping.maps[t], i = -1;
    if (r.forEach((s, o) => i = o), i < 0) {
      let s = e.steps[t];
      (s instanceof xe || s instanceof he) && (i = s.to);
    }
    if (i > -1)
      return A.near(n.doc.resolve(i));
  }
  return n.selection;
}
function Kf(n, e, t) {
  let r = bn(e), i = Fe.get(e).spec.config, s = (t ? n.undone : n.done).popEvent(e, r);
  if (!s)
    return null;
  let o = s.selection.resolve(s.transform.doc), l = (t ? n.done : n.undone).addTransform(s.transform, qf(e, s.transform).getBookmark(), i, r), a = new Re(t ? l : s.remaining, t ? s.remaining : l, null, 0, -1);
  return s.transform.setSelection(o).setMeta(Fe, { redo: t, historyState: a });
}
let hr = !1, Is = null;
function bn(n) {
  let e = n.plugins;
  if (Is != e) {
    hr = !1, Is = e;
    for (let t = 0; t < e.length; t++)
      if (e[t].spec.historyPreserveItems) {
        hr = !0;
        break;
      }
  }
  return hr;
}
function Jf(n) {
  return n.setMeta(Bl, !0);
}
const Fe = new oe("history"), Bl = new oe("closeHistory");
function Dm(n = {}) {
  return n = {
    depth: n.depth || 100,
    newGroupDelay: n.newGroupDelay || 500
  }, new ne({
    key: Fe,
    state: {
      init() {
        return new Re(fe.empty, fe.empty, null, 0, -1);
      },
      apply(e, t, r) {
        return Hf(t, r, e, n);
      }
    },
    config: n,
    props: {
      handleDOMEvents: {
        beforeinput(e, t) {
          let r = t.inputType, i = r == "historyUndo" ? Uf : r == "historyRedo" ? Gf : null;
          return !i || !e.editable ? !1 : (t.preventDefault(), i(e.state, e.dispatch));
        }
      }
    }
  });
}
function Ll(n, e) {
  return (t, r) => {
    let i = Fe.getState(t);
    if (!i || (n ? i.undone : i.done).eventCount == 0)
      return !1;
    if (r) {
      let s = Kf(i, t, n);
      s && r(e ? s.scrollIntoView() : s);
    }
    return !0;
  };
}
const Uf = Ll(!1, !0), Gf = Ll(!0, !0);
function Im(n) {
  return n.getMeta(Fe) != null;
}
function qn(n) {
  const { state: e, transaction: t } = n;
  let { selection: r } = t, { doc: i } = t, { storedMarks: s } = t;
  return {
    ...e,
    apply: e.apply.bind(e),
    applyTransaction: e.applyTransaction.bind(e),
    plugins: e.plugins,
    schema: e.schema,
    reconfigure: e.reconfigure.bind(e),
    toJSON: e.toJSON.bind(e),
    get storedMarks() {
      return s;
    },
    get selection() {
      return r;
    },
    get doc() {
      return i;
    },
    get tr() {
      return r = t.selection, i = t.doc, s = t.storedMarks, t;
    }
  };
}
var dt = class Fl {
  constructor(e) {
    this.editor = e.editor, this.rawCommands = this.editor.extensionManager.commands, this.customState = e.state;
  }
  get hasCustomState() {
    return !!this.customState;
  }
  get state() {
    return this.customState || this.editor.state;
  }
  get commands() {
    const { rawCommands: e, editor: t, state: r } = this, { view: i } = t, { tr: s } = r, o = this.buildProps(s);
    return Object.fromEntries(Object.entries(e).map(([l, a]) => [l, (...c) => {
      const f = a(...c)(o);
      return !s.getMeta("preventDispatch") && !this.hasCustomState && i.dispatch(s), f;
    }]));
  }
  get chain() {
    return () => this.createChain();
  }
  get can() {
    return () => this.createCan();
  }
  createChain(e, t = !0) {
    const { rawCommands: r, editor: i, state: s } = this, { view: o } = i, l = [], a = !!e, u = e || s.tr, c = () => (!a && t && !u.getMeta("preventDispatch") && !this.hasCustomState && o.dispatch(u), l.every((h) => h === !0)), f = {
      ...Object.fromEntries(Object.entries(r).map(([h, d]) => [h, (...m) => {
        const g = this.buildProps(u, t), y = d(...m)(g);
        return l.push(y), f;
      }])),
      run: c
    };
    return f;
  }
  /**
  * Creates a chain that safely returns `false` when run.
  * @returns A non-dispatching command chain.
  * @example
  * const chain = CommandManager.createFakeChain()
  * chain.focus().run() // false
  */
  static createFakeChain() {
    const e = new Proxy({}, { get: (t, r) => {
      if (r !== "then")
        return r === "run" ? () => !1 : () => e;
    } });
    return e;
  }
  createCan(e) {
    const { rawCommands: t, state: r } = this, i = !1, s = e || r.tr, o = this.buildProps(s, i);
    return {
      ...Object.fromEntries(Object.entries(t).map(([l, a]) => [l, (...u) => a(...u)({
        ...o,
        dispatch: void 0
      })])),
      chain: () => this.createChain(s, i)
    };
  }
  /**
  * Creates capability checks that safely return `false`.
  * @returns A non-dispatching capability checker.
  * @example
  * const can = CommandManager.createFallbackCan()
  * can.focus() // false
  */
  static createFallbackCan() {
    const e = Fl.createFakeChain();
    return new Proxy({ chain: () => e }, { get: (t, r) => {
      if (r !== "then")
        return r === "chain" ? t.chain : () => !1;
    } });
  }
  buildProps(e, t = !0) {
    const { rawCommands: r, editor: i, state: s } = this, { view: o } = i, l = {
      tr: e,
      editor: i,
      view: o,
      state: qn({
        state: s,
        transaction: e
      }),
      dispatch: t ? () => {
      } : void 0,
      chain: () => this.createChain(e, t),
      can: () => this.createCan(e),
      get commands() {
        return Object.fromEntries(Object.entries(r).map(([a, u]) => [a, (...c) => u(...c)(l)]));
      }
    };
    return l;
  }
};
const Yf = () => ({ editor: n, view: e }) => (requestAnimationFrame(() => {
  if (!n.isDestroyed) {
    var t;
    e.dom.blur(), (t = window) === null || t === void 0 || (t = t.getSelection()) === null || t === void 0 || t.removeAllRanges();
  }
}), !0), Zf = (n = !0) => ({ commands: e }) => e.setContent("", { emitUpdate: n }), Xf = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, { ranges: r } = t;
  if (!e) return !0;
  const i = n.mapping.maps.length;
  return r.forEach(({ $from: s, $to: o }) => {
    const l = s.pos, a = o.pos, u = n.mapping.slice(i);
    let c = 1;
    n.doc.nodesBetween(u.map(l), u.map(a), (f, h) => {
      c = Math.max(c, n.doc.resolve(h).depth + 1);
    });
    for (let f = 0; f < c; f += 1) {
      const h = n.doc, d = n.mapping.maps.length, p = n.mapping.slice(i);
      let m = d, g = n.mapping.slice(d);
      const y = p.map(l), w = p.map(a);
      if (h.nodesBetween(y, w, (b, M) => {
        if (b.type.isText) return;
        n.mapping.maps.length !== m && (m = n.mapping.maps.length, g = n.mapping.slice(d));
        const O = n.doc.resolve(g.map(M)), $ = n.doc.resolve(g.map(M + b.nodeSize)), B = O.blockRange($);
        if (!B) return;
        const E = Ct(B);
        if (b.type.isTextblock) {
          const { defaultType: D } = O.parent.contentMatchAt(O.index()), N = n.doc.nodeAt(B.start);
          D && N && !N.hasMarkup(D) && D.validContent(N.content) && n.setNodeMarkup(B.start, D);
        }
        (E || E === 0) && n.lift(B, E);
      }), n.doc.eq(h)) break;
    }
  }), !0;
}, Qf = (n) => (e) => n(e), eh = () => ({ state: n, dispatch: e }) => Jo(n, e), th = (n, e) => ({ editor: t, tr: r }) => {
  const { state: i } = t, s = i.doc.slice(n.from, n.to);
  r.deleteRange(n.from, n.to);
  const o = r.mapping.map(e);
  return r.insert(o, s.content), r.setSelection(new T(r.doc.resolve(Math.max(o - 1, 0)))), !0;
}, nh = () => ({ tr: n, dispatch: e }) => {
  const { selection: t } = n, r = t.$anchor.node();
  if (r.content.size > 0) return !1;
  const i = n.selection.$anchor;
  for (let s = i.depth; s > 0; s -= 1) if (i.node(s).type === r.type) {
    if (e) {
      const o = i.before(s), l = i.after(s);
      n.delete(o, l).scrollIntoView();
    }
    return !0;
  }
  return !1;
};
function K(n, e) {
  if (typeof n == "string") {
    if (!e.nodes[n]) throw Error(`There is no node type named '${n}'. Maybe you forgot to add the extension?`);
    return e.nodes[n];
  }
  return n;
}
const rh = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const i = K(n, t.schema), s = e.selection.$anchor;
  for (let o = s.depth; o > 0; o -= 1) if (s.node(o).type === i) {
    if (r) {
      const l = s.before(o), a = s.after(o);
      e.delete(l, a).scrollIntoView();
    }
    return !0;
  }
  return !1;
}, ih = (n) => ({ tr: e, dispatch: t }) => {
  const { from: r, to: i } = n;
  return t && e.delete(r, i), !0;
}, sh = (n) => n.content ? /^text(\*|\+)/.test(n.content) : !1, Ps = (n, e, t) => {
  if (!n.parent.isInline || t === "left" && n.pos > n.start() || t === "right" && n.pos < n.end()) return n.pos;
  const r = e.nodes[n.parent.type.name].spec;
  return sh(r) ? t === "left" ? n.start() - 1 : n.end() + 1 : n.pos;
}, oh = (n, e, t) => ({
  from: Ps(n, t, "left"),
  to: Ps(e, t, "right")
}), lh = () => ({ state: n, dispatch: e }) => {
  if (n.selection.empty) return !1;
  if (e) {
    const t = n.tr, { ranges: r } = n.selection, i = n.selection instanceof T ? n.selection.$from.marksAcross(n.selection.$to) : null, s = t.steps.length;
    r.forEach((o) => {
      const l = t.mapping.slice(s), a = t.doc.resolve(l.map(o.$from.pos)), u = t.doc.resolve(l.map(o.$to.pos)), { from: c, to: f } = oh(a, u, n.schema);
      t.deleteRange(c, f);
    }), t.selection.empty || t.setSelection(T.near(t.doc.resolve(t.selection.from))), i && t.ensureMarks(i), t.scrollIntoView(), e(t);
  }
  return !0;
}, ah = () => ({ commands: n }) => n.keyboardShortcut("Enter"), ch = () => ({ state: n, dispatch: e }) => $c(n, e);
function ri(n) {
  return Object.prototype.toString.call(n) === "[object RegExp]";
}
function Dn(n, e, t = { strict: !0 }) {
  const r = Object.keys(e);
  return r.length ? r.every((i) => t.strict ? e[i] === n[i] : ri(e[i]) ? e[i].test(n[i]) : e[i] === n[i]) : !0;
}
function Vl(n, e, t = {}) {
  return n.find((r) => r.type === e && Dn(Object.fromEntries(Object.keys(t).map((i) => [i, r.attrs[i]])), t));
}
function zs(n, e, t = {}) {
  return !!Vl(n, e, t);
}
function ii(n, e, t) {
  if (!n || !e) return;
  let r = n.parent.childAfter(n.parentOffset);
  if ((!r.node || !r.node.marks.some((a) => a.type === e)) && (r = n.parent.childBefore(n.parentOffset)), !r.node || !r.node.marks.some((a) => a.type === e)) return;
  if (!t) {
    const a = r.node.marks.find((u) => u.type === e);
    a && (t = a.attrs);
  }
  if (!Vl([...r.node.marks], e, t)) return;
  let i = r.index, s = n.start() + r.offset, o = i + 1, l = s + r.node.nodeSize;
  for (; i > 0 && zs([...n.parent.child(i - 1).marks], e, t); )
    i -= 1, s -= n.parent.child(i).nodeSize;
  for (; o < n.parent.childCount && zs([...n.parent.child(o).marks], e, t); )
    l += n.parent.child(o).nodeSize, o += 1;
  return {
    from: s,
    to: l
  };
}
function Ee(n, e) {
  if (typeof n == "string") {
    if (!e.marks[n]) throw Error(`There is no mark type named '${n}'. Maybe you forgot to add the extension?`);
    return e.marks[n];
  }
  return n;
}
const uh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const s = Ee(n, r.schema), { doc: o, selection: l } = t, { $from: a, from: u, to: c } = l;
  if (i) {
    const f = ii(a, s, e);
    if (f && f.from <= u && f.to >= c) {
      const h = T.create(o, f.from, f.to);
      t.setSelection(h);
    }
  }
  return !0;
}, fh = (n) => (e) => {
  const t = typeof n == "function" ? n(e) : n;
  for (let r = 0; r < t.length; r += 1) if (t[r](e)) return !0;
  return !1;
};
function Wl(n) {
  return n instanceof T;
}
function qe(n = 0, e = 0, t = 0) {
  return Math.min(Math.max(n, e), t);
}
function Ar(n, e = null) {
  if (!e) return null;
  const t = A.atStart(n), r = A.atEnd(n);
  if (e === "start" || e === !0) return t;
  if (e === "end") return r;
  const i = t.from, s = r.to;
  return e === "all" ? T.create(n, qe(0, i, s), qe(n.content.size, i, s)) : T.create(n, qe(e, i, s), qe(e, i, s));
}
function Rr() {
  return ["Android"].includes(navigator.platform) || /android/i.test(navigator.userAgent);
}
function In() {
  return [
    "iPad Simulator",
    "iPhone Simulator",
    "iPod Simulator",
    "iPad",
    "iPhone",
    "iPod"
  ].includes(navigator.platform) || navigator.userAgent.includes("Mac") && "ontouchend" in document;
}
function hh() {
  return typeof navigator < "u" ? /^((?!chrome|android).)*safari/i.test(navigator.userAgent) : !1;
}
const dh = (n = null, e = {}) => ({ editor: t, view: r, tr: i, dispatch: s }) => {
  e = {
    scrollIntoView: !0,
    ...e
  };
  const o = () => {
    (In() || Rr()) && r.dom.focus(), hh() && !In() && !Rr() && r.dom.focus({ preventScroll: !0 }), requestAnimationFrame(() => {
      t.isDestroyed || (r.focus(), e?.scrollIntoView && t.commands.scrollIntoView());
    });
  };
  try {
    if (r.hasFocus() && n === null || n === !1) return !0;
  } catch {
    return !1;
  }
  if (s && n === null && !Wl(t.state.selection))
    return o(), !0;
  const l = Ar(i.doc, n) || t.state.selection, a = t.state.selection.eq(l);
  return s && (a || i.setSelection(l), a && i.storedMarks && i.setStoredMarks(i.storedMarks), o()), !0;
}, ph = (n, e) => (t) => n.every((r, i) => e(r, {
  ...t,
  index: i
})), mh = (n, e) => ({ tr: t, commands: r }) => r.insertContentAt({
  from: t.selection.from,
  to: t.selection.to
}, n, e), jl = (n) => {
  const e = n.childNodes;
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const r = e[t];
    r.nodeType === 3 && r.nodeValue && /^(\n\s\s|\n)$/.test(r.nodeValue) ? n.removeChild(r) : r.nodeType === 1 && jl(r);
  }
  return n;
};
function un(n) {
  if (typeof window > "u") throw new Error("[tiptap error]: there is no window object available, so this function cannot be used");
  const e = `<body>${n}</body>`, t = new window.DOMParser().parseFromString(e, "text/html").body;
  return jl(t);
}
function Hl(n) {
  return typeof n?.nodesBetween == "function";
}
function wt(n, e, t) {
  if (Hl(n)) return n;
  const r = typeof n == "object" && n !== null;
  t = {
    slice: !0,
    parseOptions: {},
    ...t
  };
  const i = typeof n == "string";
  if (r) try {
    if (Array.isArray(n) && n.length > 0) return k.fromArray(n.map((o) => e.nodeFromJSON(o)));
    const s = e.nodeFromJSON(n);
    return t.errorOnInvalidContent && s.check(), s;
  } catch (s) {
    if (t.errorOnInvalidContent) throw new Error("[tiptap error]: Invalid JSON content", { cause: s });
    return console.warn("[tiptap warn]: Invalid content.", "Passed value:", n, "Error:", s), wt("", e, t);
  }
  if (i) {
    if (t.errorOnInvalidContent) {
      let o = !1, l = "";
      const a = new gn({
        topNode: e.spec.topNode,
        marks: e.spec.marks,
        nodes: e.spec.nodes.append({ __tiptap__private__unknown__catch__all__node: {
          content: "inline*",
          group: "block",
          parseDOM: [{
            tag: "*",
            getAttrs: (u) => (o = !0, l = typeof u == "string" ? u : u.outerHTML, null)
          }]
        } })
      });
      if (t.slice ? zt.fromSchema(a).parseSlice(un(n), t.parseOptions) : zt.fromSchema(a).parse(un(n), t.parseOptions), t.errorOnInvalidContent && o) throw new Error("[tiptap error]: Invalid HTML content", { cause: /* @__PURE__ */ new Error(`Invalid element found: ${l}`) });
    }
    const s = zt.fromSchema(e);
    return t.slice ? s.parseSlice(un(n), t.parseOptions).content : s.parse(un(n), t.parseOptions);
  }
  return wt("", e, t);
}
function _l(n) {
  return !("type" in n);
}
function ql(n, e, t) {
  const r = n.steps.length - 1;
  if (r < e) return;
  const i = n.steps[r];
  if (!(i instanceof F || i instanceof _)) return;
  const s = n.mapping.maps[r];
  let o = 0;
  s.forEach((l, a, u, c) => {
    o === 0 && (o = c);
  }), n.setSelection(A.near(n.doc.resolve(o), t));
}
const gh = (n, e, t) => ({ tr: r, dispatch: i, editor: s }) => {
  if (i) {
    t = {
      parseOptions: s.options.parseOptions,
      updateSelection: !0,
      applyInputRules: !1,
      applyPasteRules: !1,
      ...t
    };
    let l;
    const a = (g) => {
      s.emit("contentError", {
        editor: s,
        error: g,
        disableCollaboration: () => {
          "collaboration" in s.storage && typeof s.storage.collaboration == "object" && s.storage.collaboration && (s.storage.collaboration.isDisabled = !0);
        }
      });
    }, u = {
      preserveWhitespace: "full",
      ...t.parseOptions
    };
    if (!t.errorOnInvalidContent && !s.options.enableContentCheck && s.options.emitContentError) try {
      wt(e, s.schema, {
        parseOptions: u,
        errorOnInvalidContent: !0
      });
    } catch (g) {
      a(g);
    }
    try {
      var o;
      l = wt(e, s.schema, {
        parseOptions: u,
        errorOnInvalidContent: (o = t.errorOnInvalidContent) !== null && o !== void 0 ? o : s.options.enableContentCheck
      });
    } catch (g) {
      return a(g), !1;
    }
    let { from: c, to: f } = typeof n == "number" ? {
      from: n,
      to: n
    } : {
      from: n.from,
      to: n.to
    }, h = !0, d = !0;
    const p = _l(l) ? l.content : [l];
    if (p.forEach((g) => {
      g.check(), h = h ? g.isText && g.marks.length === 0 : !1, d = d ? g.isBlock : !1;
    }), c === f && d) {
      const { parent: g } = r.doc.resolve(c);
      g.isTextblock && !g.type.spec.code && !g.childCount && (c -= 1, f += 1);
    }
    let m;
    if (h)
      Array.isArray(e) ? m = e.map((g) => g.text || "").join("") : Hl(e) ? m = p.map((g) => {
        var y;
        return (y = g.text) !== null && y !== void 0 ? y : "";
      }).join("") : typeof e == "object" && e && e.text ? m = e.text : m = e, r.insertText(m, c, f);
    else {
      m = k.from(p);
      const g = r.doc.resolve(c), y = g.node(), w = g.parentOffset === 0, b = y.isText || y.isTextblock, M = y.content.size > 0;
      w && b && M && d && (c = Math.max(0, c - 1)), r.replaceWith(c, f, p);
    }
    t.updateSelection && ql(r, r.steps.length - 1, -1), t.applyInputRules && r.setMeta("applyInputRules", {
      from: c,
      text: m
    }), t.applyPasteRules && r.setMeta("applyPasteRules", {
      from: c,
      text: m
    });
  }
  return !0;
};
function Kl(n) {
  for (let e = 0; e < n.edgeCount; e += 1) {
    const { type: t } = n.edge(e);
    if (t.isTextblock && !t.hasRequiredAttrs()) return t;
  }
  return null;
}
const yh = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { pos: i, attrs: s, content: o, updateSelection: l = !0 } = n;
  let a;
  typeof i == "number" ? a = e.doc.resolve(i) : i ? a = i : a = e.selection.$from;
  const u = Kl(a.parent.contentMatchAt(a.index()));
  if (!u) return !1;
  const c = Object.keys(u.spec.attrs || {}), f = s ? Object.fromEntries(Object.entries(s).filter(([d]) => c.includes(d))) : {};
  let h;
  if (o) {
    const d = wt(o, r.schema);
    h = u.createAndFill(f, d);
  } else h = u.createAndFill(f);
  return h ? (t && (e.insert(a.pos, h), l && ql(e, e.steps.length - 1, -1)), !0) : !1;
}, kh = () => ({ state: n, dispatch: e }) => Ic(n, e), bh = () => ({ state: n, dispatch: e }) => Pc(n, e), xh = () => ({ state: n, dispatch: e }) => Vo(n, e), wh = () => ({ state: n, dispatch: e }) => _o(n, e), Jl = (n, e) => {
  const t = n.resolve(e), r = t.nodeBefore, i = t.nodeAfter;
  return !r || !i ? !1 : !r.type.spec.isolating && !i.type.spec.isolating;
}, Sh = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Fn(n.doc, n.selection.$from.pos, -1);
    return r == null || !Jl(n.doc, r) ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Ch = () => ({ state: n, dispatch: e, tr: t }) => {
  try {
    const r = Fn(n.doc, n.selection.$from.pos, 1);
    return r == null || !Jl(n.doc, r) ? !1 : (t.join(r, 2), e && e(t), !0);
  } catch {
    return !1;
  }
}, Mh = () => ({ state: n, dispatch: e }) => Rc(n, e), vh = () => ({ state: n, dispatch: e }) => Dc(n, e);
function Ul() {
  return typeof navigator < "u" ? /Mac/.test(navigator.platform) : !1;
}
function Th(n) {
  const e = n.split(/-(?!$)/);
  let t = e[e.length - 1];
  t === "Space" && (t = " ");
  let r, i, s, o;
  for (let l = 0; l < e.length - 1; l += 1) {
    const a = e[l];
    if (/^(cmd|meta|m)$/i.test(a)) o = !0;
    else if (/^a(lt)?$/i.test(a)) r = !0;
    else if (/^(c|ctrl|control)$/i.test(a)) i = !0;
    else if (/^s(hift)?$/i.test(a)) s = !0;
    else if (/^mod$/i.test(a))
      In() || Ul() ? o = !0 : i = !0;
    else throw new Error(`Unrecognized modifier name: ${a}`);
  }
  return r && (t = `Alt-${t}`), i && (t = `Ctrl-${t}`), o && (t = `Meta-${t}`), s && (t = `Shift-${t}`), t;
}
const Eh = (n) => ({ editor: e, view: t, tr: r, dispatch: i }) => {
  const s = Th(n).split(/-(?!$)/), o = s.find((u) => ![
    "Alt",
    "Ctrl",
    "Meta",
    "Shift"
  ].includes(u)), l = new KeyboardEvent("keydown", {
    key: o === "Space" ? " " : o,
    altKey: s.includes("Alt"),
    ctrlKey: s.includes("Ctrl"),
    metaKey: s.includes("Meta"),
    shiftKey: s.includes("Shift"),
    bubbles: !0,
    cancelable: !0
  }), a = e.captureTransaction(() => {
    t.someProp("handleKeyDown", (u) => u(t, l));
  });
  return a?.steps.forEach((u) => {
    const c = u.map(r.mapping);
    c && i && r.maybeStep(c);
  }), !0;
};
function Xt(n, e, t = {}) {
  const { from: r, to: i, empty: s } = n.selection, o = e ? K(e, n.schema) : null, l = [];
  n.doc.nodesBetween(r, i, (c, f) => {
    if (c.isText) return;
    const h = Math.max(r, f), d = Math.min(i, f + c.nodeSize);
    l.push({
      node: c,
      from: h,
      to: d
    });
  });
  const a = i - r, u = l.filter((c) => o ? o.name === c.node.type.name : !0).filter((c) => Dn(c.node.attrs, t, { strict: !1 }));
  return s ? !!u.length : u.reduce((c, f) => c + f.to - f.from, 0) >= a;
}
const Nh = (n, e = {}) => ({ state: t, dispatch: r }) => Xt(t, K(n, t.schema), e) ? zc(t, r) : !1, Oh = () => ({ state: n, dispatch: e }) => Uo(n, e), Ah = (n) => ({ state: e, dispatch: t }) => {
  const r = K(n, e.schema);
  return Jc(r)(e, t);
}, Rh = () => ({ state: n, dispatch: e }) => Ko(n, e);
function Kn(n, e) {
  return e.nodes[n] ? "node" : e.marks[n] ? "mark" : null;
}
function $s(n, e) {
  const t = typeof e == "string" ? [e] : e;
  return Object.keys(n).reduce((r, i) => (t.includes(i) || (r[i] = n[i]), r), {});
}
const Dh = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  let s = null, o = null;
  const l = Kn(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (s = K(n, r.schema)), l === "mark" && (o = Ee(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    r.doc.nodesBetween(u.$from.pos, u.$to.pos, (c, f) => {
      s && s === c.type && (a = !0, i && t.setNodeMarkup(f, void 0, $s(c.attrs, e))), o && c.marks.length && c.marks.forEach((h) => {
        o === h.type && (a = !0, i && t.addMark(f, f + c.nodeSize, o.create($s(h.attrs, e))));
      });
    });
  }), a;
}, Ih = () => ({ tr: n, dispatch: e }) => (e && n.scrollIntoView(), !0), Ph = () => ({ tr: n, dispatch: e }) => {
  if (e) {
    const t = new se(n.doc);
    n.setSelection(t);
  }
  return !0;
}, zh = () => ({ state: n, dispatch: e }) => jo(n, e), $h = () => ({ state: n, dispatch: e }) => qo(n, e), Bh = () => ({ state: n, dispatch: e }) => Fc(n, e), Lh = () => ({ state: n, dispatch: e }) => jc(n, e), Fh = () => ({ state: n, dispatch: e }) => Wc(n, e);
function Dr(n, e, t = {}, r = {}) {
  return wt(n, e, {
    slice: !1,
    parseOptions: t,
    errorOnInvalidContent: r.errorOnInvalidContent
  });
}
const Vh = (n, { errorOnInvalidContent: e, emitUpdate: t = !0, parseOptions: r = {} } = {}) => ({ editor: i, tr: s, dispatch: o, commands: l }) => {
  const { doc: a } = s;
  if (r.preserveWhitespace !== "full") {
    const u = Dr(n, i.schema, r, { errorOnInvalidContent: e ?? i.options.enableContentCheck });
    if (o) {
      const c = _l(u) ? u.content : [u];
      s.replaceWith(0, a.content.size, c).setMeta("preventUpdate", !t);
    }
    return !0;
  }
  return o && s.setMeta("preventUpdate", !t), l.insertContentAt({
    from: 0,
    to: a.content.size
  }, n, {
    parseOptions: r,
    errorOnInvalidContent: e ?? i.options.enableContentCheck
  });
};
function Gl(n, e) {
  const t = Ee(e, n.schema), { from: r, to: i, empty: s } = n.selection, o = [];
  s ? (n.storedMarks && o.push(...n.storedMarks), o.push(...n.selection.$head.marks())) : n.doc.nodesBetween(r, i, (a) => {
    o.push(...a.marks);
  });
  const l = o.find((a) => a.type.name === t.name);
  return l ? { ...l.attrs } : {};
}
function Wh(n, e) {
  const t = new Wr(n);
  return e.forEach((r) => {
    r.steps.forEach((i) => {
      t.step(i);
    });
  }), t;
}
function Pm(n, e, t) {
  const r = [];
  return n.nodesBetween(e.from, e.to, (i, s) => {
    t(i) && r.push({
      node: i,
      pos: s
    });
  }), r;
}
function jh(n, e) {
  for (let t = n.depth; t > 0; t -= 1) {
    const r = n.node(t);
    if (e(r)) return {
      pos: t > 0 ? n.before(t) : 0,
      start: n.start(t),
      depth: t,
      node: r
    };
  }
}
function Jn(n) {
  return (e) => jh(e.$from, n);
}
function S(n, e, t) {
  return n.config[e] === void 0 && n.parent ? S(n.parent, e, t) : typeof n.config[e] == "function" ? n.config[e].bind({
    ...t,
    parent: n.parent ? S(n.parent, e, t) : null
  }) : n.config[e];
}
function si(n) {
  return n.map((e) => {
    const t = S(e, "addExtensions", {
      name: e.name,
      options: e.options,
      storage: e.storage
    });
    return t ? [e, ...si(t())] : e;
  }).flat(10);
}
function oi(n, e) {
  const t = tt.fromSchema(e).serializeFragment(n), r = document.implementation.createHTMLDocument().createElement("div");
  return r.appendChild(t), r.innerHTML;
}
function Yl(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of n) {
    var r;
    const s = (r = t.get(i.type)) !== null && r !== void 0 ? r : /* @__PURE__ */ new Map();
    s.set(i.name, i), t.set(i.type, s);
  }
  return [...Object.values(e.nodes), ...Object.values(e.marks)].flatMap((i) => {
    var s;
    return Object.entries((s = i.spec.attrs) !== null && s !== void 0 ? s : {}).map(([o, l]) => {
      var a;
      const u = (a = t.get(i.name)) === null || a === void 0 ? void 0 : a.get(o), c = Object.hasOwn(l, "default");
      return {
        type: i.name,
        name: o,
        attribute: {
          rendered: !0,
          renderHTML: null,
          parseHTML: null,
          keepOnSplit: !0,
          ...u?.attribute,
          default: l.default,
          isRequired: !c,
          validate: l.validate
        }
      };
    });
  });
}
const Hh = {
  content: "string",
  marks: "string",
  group: "string",
  inline: "boolean",
  atom: "boolean",
  selectable: "boolean",
  draggable: "boolean",
  code: "boolean",
  whitespace: ["pre", "normal"],
  definingAsContext: "boolean",
  definingForContent: "boolean",
  defining: "boolean",
  isolating: "boolean",
  linebreakReplacement: "boolean"
}, _h = {
  inclusive: "boolean",
  excludes: "string",
  group: "string",
  spanning: "boolean",
  code: "boolean"
};
function qh(n, e, t) {
  return Object.fromEntries(Object.entries(e).flatMap(([r, i]) => {
    const s = n[r];
    if (s === void 0) return [];
    if (!(typeof i == "string" ? typeof s === i : typeof s == "string" && i.includes(s))) throw new RangeError(`Invalid schemaSpec field '${t}.${r}'`);
    return [[r, s]];
  }));
}
function Bs(n, e, t, r) {
  return {
    ...Object.fromEntries(Object.entries(e).filter(([i]) => i !== "attrs" && !Object.hasOwn(r, i))),
    ...qh(t, r, n),
    attrs: t.attrs
  };
}
function Ls(n, e, t) {
  for (const r of Object.keys(e)) if (!Object.hasOwn(n, r)) throw new RangeError(`schemaSpec requires a local ${t} extension named '${r}'`);
  for (const r of Object.keys(n)) if (!Object.hasOwn(e, r)) throw new RangeError(`Local ${t} extension '${r}' is not in schemaSpec`);
}
function Kh(n, e) {
  Ls(n.nodes, e.nodes, "node"), Ls(n.marks, e.marks, "mark");
  let t = e.spec.nodes, r = e.spec.marks;
  return e.spec.nodes.forEach((i, s) => {
    t = t.update(i, Bs(i, n.nodes[i], s, Hh));
  }), e.spec.marks.forEach((i, s) => {
    r = r.update(i, Bs(i, n.marks[i], s, _h));
  }), {
    topNode: e.topNodeType.name,
    nodes: t,
    marks: r
  };
}
function Zl(n) {
  const e = n.filter((t, r) => n.indexOf(t) !== r);
  return Array.from(new Set(e));
}
function St(n) {
  return {
    baseExtensions: n.filter((e) => e.type === "extension"),
    nodeExtensions: n.filter((e) => e.type === "node"),
    markExtensions: n.filter((e) => e.type === "mark")
  };
}
function li(n) {
  const e = [], { nodeExtensions: t, markExtensions: r } = St(n), i = [...t, ...r], s = {
    default: null,
    validate: void 0,
    rendered: !0,
    renderHTML: null,
    parseHTML: null,
    keepOnSplit: !0,
    isRequired: !1
  }, o = t.filter((u) => u.name !== "text").map((u) => u.name), l = r.map((u) => u.name), a = [...o, ...l];
  return n.forEach((u) => {
    const c = S(u, "addGlobalAttributes", {
      name: u.name,
      options: u.options,
      storage: u.storage,
      extensions: i
    });
    c && c().forEach((f) => {
      let h;
      Array.isArray(f.types) ? h = f.types : f.types === "*" ? h = a : f.types === "nodes" ? h = o : f.types === "marks" ? h = l : h = [], h.forEach((d) => {
        Object.entries(f.attributes).forEach(([p, m]) => {
          e.push({
            type: d,
            name: p,
            attribute: {
              ...s,
              ...m
            }
          });
        });
      });
    });
  }), i.forEach((u) => {
    const c = S(u, "addAttributes", {
      name: u.name,
      options: u.options,
      storage: u.storage
    });
    if (!c) return;
    const f = c();
    Object.entries(f).forEach(([h, d]) => {
      const p = {
        ...s,
        ...d
      };
      typeof p?.default == "function" && (p.default = p.default()), p?.isRequired && p?.default === void 0 && delete p.default, e.push({
        type: u.name,
        name: h,
        attribute: p
      });
    });
  }), e;
}
function Ir(n) {
  return typeof n == "function";
}
function I(n, e = void 0, ...t) {
  return Ir(n) ? e ? n.bind(e)(...t) : n(...t) : n;
}
function Jh(n = {}) {
  return Object.keys(n).length === 0 && n.constructor === Object;
}
function Uh(n) {
  const e = [];
  let t = "", r = !1, i = !1, s = 0;
  const o = n.length;
  for (let l = 0; l < o; l += 1) {
    const a = n[l];
    if (a === "'" && !i) {
      r = !r, t += a;
      continue;
    }
    if (a === '"' && !r) {
      i = !i, t += a;
      continue;
    }
    if (!r && !i) {
      if (a === "(") {
        s += 1, t += a;
        continue;
      }
      if (a === ")" && s > 0) {
        s -= 1, t += a;
        continue;
      }
      if (a === ";" && s === 0) {
        e.push(t), t = "";
        continue;
      }
    }
    t += a;
  }
  return t && e.push(t), e;
}
function Fs(n) {
  const e = [], t = Uh(n || ""), r = t.length;
  for (let i = 0; i < r; i += 1) {
    const s = t[i], o = s.indexOf(":");
    if (o === -1) continue;
    const l = s.slice(0, o).trim(), a = s.slice(o + 1).trim();
    l && a && e.push([l, a]);
  }
  return e;
}
function Gh(...n) {
  return n.filter((e) => !!e).reduce((e, t) => {
    const r = { ...e };
    return Object.entries(t).forEach(([i, s]) => {
      if (i === "__proto__") {
        Object.defineProperty(r, i, {
          configurable: !0,
          enumerable: !0,
          value: s,
          writable: !0
        });
        return;
      }
      if (!r[i]) {
        r[i] = s;
        return;
      }
      if (i === "class") {
        const o = s ? String(s).split(" ") : [], l = r[i] ? r[i].split(" ") : [], a = o.filter((u) => !l.includes(u));
        r[i] = [...l, ...a].join(" ");
      } else if (i === "style") {
        const o = new Map([...Fs(r[i]), ...Fs(s)]);
        r[i] = Array.from(o.entries()).map(([l, a]) => `${l}: ${a}`).join("; ");
      } else r[i] = s;
    }), r;
  }, {});
}
function Pn(n, e) {
  return e.filter((t) => t.type === n.type.name).filter((t) => t.attribute.rendered).map((t) => t.attribute.renderHTML ? t.attribute.renderHTML(n.attrs) || {} : { [t.name]: n.attrs[t.name] }).reduce((t, r) => Gh(t, r), {});
}
function Yh(n) {
  return typeof n != "string" ? n : n.match(/^[+-]?(?:\d*\.)?\d+$/) ? Number(n) : n === "true" ? !0 : n === "false" ? !1 : n;
}
function Vs(n, e) {
  return "style" in n ? n : {
    ...n,
    getAttrs: (t) => {
      const r = n.getAttrs ? n.getAttrs(t) : n.attrs;
      if (r === !1) return !1;
      const i = e.reduce((s, o) => {
        const l = o.attribute.parseHTML ? o.attribute.parseHTML(t) : Yh(t.getAttribute(o.name));
        return l == null ? s : {
          ...s,
          [o.name]: l
        };
      }, {});
      return {
        ...r,
        ...i
      };
    }
  };
}
function Ws(n) {
  return Object.fromEntries(Object.entries(n).filter(([e, t]) => e === "attrs" && Jh(t) ? !1 : t != null));
}
function js(n) {
  var e, t;
  const r = {};
  return !(!(n == null || (e = n.attribute) === null || e === void 0) && e.isRequired) && "default" in (n?.attribute || {}) && (r.default = n.attribute.default), (n == null || (t = n.attribute) === null || t === void 0 ? void 0 : t.validate) !== void 0 && (r.validate = n.attribute.validate), [n.name, r];
}
function Hs(n, e, t = li(n)) {
  var r;
  const { nodeExtensions: i, markExtensions: s } = St(n);
  return {
    topNode: (r = i.find((o) => S(o, "topNode"))) === null || r === void 0 ? void 0 : r.name,
    nodes: Object.fromEntries(i.map((o) => {
      const l = t.filter((d) => d.type === o.name), a = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e
      }, u = Ws({
        ...n.reduce((d, p) => {
          const m = S(p, "extendNodeSchema", a);
          return {
            ...d,
            ...m ? m(o) : {}
          };
        }, {}),
        content: I(S(o, "content", a)),
        marks: I(S(o, "marks", a)),
        group: I(S(o, "group", a)),
        inline: I(S(o, "inline", a)),
        atom: I(S(o, "atom", a)),
        selectable: I(S(o, "selectable", a)),
        draggable: I(S(o, "draggable", a)),
        code: I(S(o, "code", a)),
        whitespace: I(S(o, "whitespace", a)),
        linebreakReplacement: I(S(o, "linebreakReplacement", a)),
        defining: I(S(o, "defining", a)),
        isolating: I(S(o, "isolating", a)),
        attrs: Object.fromEntries(l.map(js))
      }), c = I(S(o, "parseHTML", a));
      c && (u.parseDOM = c.map((d) => Vs(d, l)));
      const f = S(o, "renderHTML", a);
      f && (u.toDOM = (d) => f({
        node: d,
        HTMLAttributes: Pn(d, l)
      }));
      const h = S(o, "renderText", a);
      return h && (u.toText = h), [o.name, u];
    })),
    marks: Object.fromEntries(s.map((o) => {
      const l = t.filter((h) => h.type === o.name), a = {
        name: o.name,
        options: o.options,
        storage: o.storage,
        editor: e
      }, u = Ws({
        ...n.reduce((h, d) => {
          const p = S(d, "extendMarkSchema", a);
          return {
            ...h,
            ...p ? p(o) : {}
          };
        }, {}),
        inclusive: I(S(o, "inclusive", a)),
        excludes: I(S(o, "excludes", a)),
        group: I(S(o, "group", a)),
        spanning: I(S(o, "spanning", a)),
        code: I(S(o, "code", a)),
        attrs: Object.fromEntries(l.map(js))
      }), c = I(S(o, "parseHTML", a));
      c && (u.parseDOM = c.map((h) => Vs(h, l)));
      const f = S(o, "renderHTML", a);
      return f && (u.toDOM = (h) => f({
        mark: h,
        HTMLAttributes: Pn(h, l)
      })), [o.name, u];
    }))
  };
}
function Zh(n, e, t) {
  if (t === void 0) return new gn(Hs(n, e));
  const r = Zl(n.filter((o) => o.type !== "extension").map((o) => o.name));
  if (r.length) throw new RangeError(`Duplicate local schema types: ${r.join(", ")}`);
  const i = new gn(t), s = Hs(n, e, Yl(li(n), i));
  return new gn(Kh(s, i));
}
function Vt(n) {
  return n.sort((t, r) => {
    const i = S(t, "priority") || 100, s = S(r, "priority") || 100;
    return i > s ? -1 : i < s ? 1 : 0;
  });
}
function Xl(n) {
  const e = Vt(si(n)), t = Zl(e.map((r) => r.name));
  return t.length && console.warn(`[tiptap warn]: Duplicate extension names found: [${t.map((r) => `'${r}'`).join(", ")}]. This can lead to issues.`), e;
}
function Ql(n, e, t) {
  const { from: r, to: i } = e, { blockSeparator: s = `

`, textSerializers: o = {} } = t || {};
  let l = "";
  return n.nodesBetween(r, i, (a, u, c, f) => {
    a.isBlock && u > r && (l += s);
    const h = o?.[a.type.name];
    if (h)
      return c && (l += h({
        node: a,
        pos: u,
        parent: c,
        index: f,
        range: e
      })), !1;
    if (a.isText) {
      var d;
      l += a == null || (d = a.text) === null || d === void 0 ? void 0 : d.slice(Math.max(r, u) - u, i - u);
    }
  }), l;
}
function Xh(n, e) {
  return Ql(n, {
    from: 0,
    to: n.content.size
  }, e);
}
function ea(n) {
  return Object.fromEntries(Object.entries(n.nodes).filter(([, e]) => e.spec.toText).map(([e, t]) => [e, t.spec.toText]));
}
function Qh(n, e) {
  const t = K(e, n.schema), { from: r, to: i } = n.selection, s = [];
  n.doc.nodesBetween(r, i, (l) => {
    s.push(l);
  });
  const o = s.reverse().find((l) => l.type.name === t.name);
  return o ? { ...o.attrs } : {};
}
function ed(n, e) {
  const t = Kn(typeof e == "string" ? e : e.name, n.schema);
  return t === "node" ? Qh(n, e) : t === "mark" ? Gl(n, e) : {};
}
function td(n, e = JSON.stringify) {
  const t = {};
  return n.filter((r) => {
    const i = e(r);
    return Object.prototype.hasOwnProperty.call(t, i) ? !1 : t[i] = !0;
  });
}
function nd(n) {
  const e = td(n);
  return e.length === 1 ? e : e.filter((t, r) => !e.filter((i, s) => s !== r).some((i) => t.oldRange.from >= i.oldRange.from && t.oldRange.to <= i.oldRange.to && t.newRange.from >= i.newRange.from && t.newRange.to <= i.newRange.to));
}
function ta(n) {
  const { mapping: e, steps: t } = n, r = [], i = e.invert();
  return e.maps.forEach((s, o) => {
    const l = [];
    if (s.ranges.length)
      s.forEach((u, c) => {
        l.push({
          from: u,
          to: c
        });
      });
    else {
      const { from: u, to: c } = t[o];
      if (u === void 0 || c === void 0) return;
      l.push({
        from: u,
        to: c
      });
    }
    const a = e.slice(o);
    l.forEach(({ from: u, to: c }) => {
      const f = a.map(u, -1), h = a.map(c), d = i.map(f, -1), p = i.map(h);
      r.push({
        oldRange: {
          from: d,
          to: p
        },
        newRange: {
          from: f,
          to: h
        }
      });
    });
  }), nd(r);
}
function na(n, e, t) {
  const r = [];
  return n === e ? t.resolve(n).marks().forEach((i) => {
    const s = ii(t.resolve(n), i.type);
    s && r.push({
      mark: i,
      ...s
    });
  }) : t.nodesBetween(n, e, (i, s) => {
    !i || i?.nodeSize === void 0 || r.push(...i.marks.map((o) => ({
      from: s,
      to: s + i.nodeSize,
      mark: o
    })));
  }), r;
}
const zm = (n, e, t, r = 20) => {
  const i = n.doc.resolve(t);
  let s = r, o = null;
  for (; s > 0 && o === null; ) {
    const l = i.node(s);
    l?.type.name === e ? o = l : s -= 1;
  }
  return [o, s];
}, $m = (n) => {
  const e = n.depth - 1;
  if (e < 0) return null;
  const t = n.index(e);
  return t === 0 ? null : n.node(e).child(t - 1);
};
function st(n, e) {
  return e.nodes[n] || e.marks[n] || null;
}
function xn(n, e, t) {
  return Object.fromEntries(Object.entries(t).filter(([r]) => {
    const i = n.find((s) => s.type === e && s.name === r);
    return i ? i.attribute.keepOnSplit : !1;
  }));
}
const rd = (n, e = 500) => {
  let t = "";
  const r = n.parentOffset;
  return n.parent.nodesBetween(Math.max(0, r - e), r, (i, s, o, l) => {
    var a, u;
    const c = ((a = (u = i.type.spec).toText) === null || a === void 0 ? void 0 : a.call(u, {
      node: i,
      pos: s,
      parent: o,
      index: l
    })) || i.textContent || "%leaf%";
    t += i.isAtom && !i.isText ? c : c.slice(0, Math.max(0, r - s));
  }), t;
};
function Pr(n, e, t = {}) {
  const { empty: r, ranges: i } = n.selection, s = e ? Ee(e, n.schema) : null;
  if (r) return !!(n.storedMarks || n.selection.$from.marks()).filter((c) => s ? s.name === c.type.name : !0).find((c) => Dn(c.attrs, t, { strict: !1 }));
  let o = 0;
  const l = [];
  if (i.forEach(({ $from: c, $to: f }) => {
    const h = c.pos, d = f.pos;
    n.doc.nodesBetween(h, d, (p, m) => {
      if (s && p.inlineContent && !p.type.allowsMarkType(s)) return !1;
      if (!p.isText && !p.marks.length) return;
      const g = Math.max(h, m), y = Math.min(d, m + p.nodeSize), w = y - g;
      o += w, l.push(...p.marks.map((b) => ({
        mark: b,
        from: g,
        to: y
      })));
    });
  }), o === 0) return !1;
  const a = l.filter((c) => s ? s.name === c.mark.type.name : !0).filter((c) => Dn(c.mark.attrs, t, { strict: !1 })).reduce((c, f) => c + f.to - f.from, 0), u = l.filter((c) => s ? c.mark.type !== s && c.mark.type.excludes(s) : !0).reduce((c, f) => c + f.to - f.from, 0);
  return (a > 0 ? a + u : a) >= o;
}
function id(n, e, t = {}) {
  if (!e) return Xt(n, null, t) || Pr(n, null, t);
  const r = Kn(e, n.schema);
  return r === "node" ? Xt(n, e, t) : r === "mark" ? Pr(n, e, t) : !1;
}
const Bm = (n, e) => {
  const { $from: t, $to: r, $anchor: i } = n.selection;
  if (e) {
    const s = Jn((l) => l.type.name === e)(n.selection);
    if (!s) return !1;
    const o = n.doc.resolve(s.pos + 1);
    return i.pos + 1 === o.end();
  }
  return !(r.parentOffset < r.parent.nodeSize - 2 || t.pos !== r.pos);
}, Lm = (n) => {
  const { $from: e, $to: t } = n.selection;
  return !(e.parentOffset > 0 || e.pos !== t.pos);
};
function _s(n, e) {
  return Array.isArray(e) ? e.some((t) => (typeof t == "string" ? t : t.name) === n.name) : e;
}
function Tt(n, e) {
  const { nodeExtensions: t } = St(e), r = t.find((s) => s.name === n);
  if (!r) return !1;
  const i = I(S(r, "group", {
    name: r.name,
    options: r.options,
    storage: r.storage
  }));
  return typeof i != "string" ? !1 : i.split(" ").includes("list");
}
function ai(n, { checkChildren: e = !0, ignoreWhitespace: t = !1 } = {}) {
  if (t) {
    if (n.type.name === "hardBreak") return !0;
    if (n.isText) {
      var r;
      return !/\S/.test((r = n.text) !== null && r !== void 0 ? r : "");
    }
  }
  if (n.isText) return !n.text;
  if (n.isAtom || n.isLeaf) return !1;
  if (n.content.childCount === 0) return !0;
  if (e) {
    let i = !0;
    return n.content.forEach((s) => {
      i !== !1 && (ai(s, {
        ignoreWhitespace: t,
        checkChildren: e
      }) || (i = !1));
    }), i;
  }
  return !1;
}
function Fm(n) {
  return n instanceof C;
}
function sd(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  return !(typeof e.apply != "function" || typeof e.getMap != "function" || typeof e.invert != "function" || typeof e.map != "function" || typeof e.merge != "function" || typeof e.toJSON != "function");
}
function od(n) {
  if (n === null || typeof n != "object") return !1;
  const e = n;
  if (!sd(e)) return !1;
  const t = e.toJSON();
  return !(t === null || typeof t != "object" || t.stepType !== "replace");
}
var ra = class ia {
  constructor(e) {
    this.position = e;
  }
  /**
  * Creates a MappablePosition from a JSON object.
  */
  static fromJSON(e) {
    return new ia(e.position);
  }
  /**
  * Converts the MappablePosition to a JSON object.
  */
  toJSON() {
    return { position: this.position };
  }
};
function ld(n, e) {
  const t = e.mapping.mapResult(n.position);
  return {
    position: new ra(t.pos),
    mapResult: t
  };
}
function ad(n) {
  return new ra(n);
}
function cd(n, e, t) {
  const { selection: r } = e;
  let i = null;
  if (Wl(r) && (i = r.$cursor), i) {
    var s;
    const l = (s = n.storedMarks) !== null && s !== void 0 ? s : i.marks();
    return i.parent.type.allowsMarkType(t) && (!!t.isInSet(l) || !l.some((a) => a.type.excludes(t)));
  }
  const { ranges: o } = r;
  return o.some(({ $from: l, $to: a }) => {
    let u = l.depth === 0 ? n.doc.inlineContent && n.doc.type.allowsMarkType(t) : !1;
    return n.doc.nodesBetween(l.pos, a.pos, (c, f, h) => {
      if (u) return !1;
      if (c.isInline) {
        const d = !h || h.type.allowsMarkType(t), p = !!t.isInSet(c.marks) || !c.marks.some((m) => m.type.excludes(t));
        u = d && p;
      }
      return !u;
    }), u;
  });
}
const ud = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: s } = t, { empty: o, ranges: l } = s, a = Ee(n, r.schema);
  if (i)
    if (o) {
      const u = Gl(r, a);
      t.addStoredMark(a.create({
        ...u,
        ...e
      }));
    } else l.forEach((u) => {
      const c = u.$from.pos, f = u.$to.pos;
      r.doc.nodesBetween(c, f, (h, d) => {
        const p = Math.max(d, c), m = Math.min(d + h.nodeSize, f);
        h.marks.find((g) => g.type === a) ? h.marks.forEach((g) => {
          a === g.type && t.addMark(p, m, a.create({
            ...g.attrs,
            ...e
          }));
        }) : t.addMark(p, m, a.create(e));
      });
    });
  return cd(r, t, a);
}, fd = (n, e) => ({ tr: t }) => (t.setMeta(n, e), !0), hd = (n, e = {}) => ({ state: t, dispatch: r, chain: i }) => {
  const s = K(n, t.schema);
  let o;
  return t.selection.$anchor.sameParent(t.selection.$head) && (o = t.selection.$anchor.parent.attrs), s.isTextblock ? i().command(({ commands: l }) => Gi(s, {
    ...o,
    ...e
  })(t) ? !0 : l.clearNodes()).command(({ state: l }) => Gi(s, {
    ...o,
    ...e
  })(l, r)).run() : (console.warn('[tiptap warn]: Currently "setNode()" only supports text block nodes.'), !1);
}, dd = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, i = qe(n, 0, r.content.size), s = C.create(r, i);
    e.setSelection(s);
  }
  return !0;
}, pd = (n, e) => ({ tr: t, state: r, dispatch: i }) => {
  const { selection: s } = r;
  let o, l;
  return typeof e == "number" ? (o = e, l = e) : e && "from" in e && "to" in e ? (o = e.from, l = e.to) : (o = s.from, l = s.to), i && t.doc.nodesBetween(o, l, (a, u) => {
    a.isText || t.setNodeMarkup(u, void 0, {
      ...a.attrs,
      dir: n
    });
  }), !0;
}, md = (n) => ({ tr: e, dispatch: t }) => {
  if (t) {
    const { doc: r } = e, { from: i, to: s } = typeof n == "number" ? {
      from: n,
      to: n
    } : n, o = T.atStart(r).from, l = T.atEnd(r).to, a = qe(i, o, l), u = qe(s, o, l), c = T.create(r, a, u);
    e.setSelection(c);
  }
  return !0;
}, gd = (n) => ({ state: e, dispatch: t }) => {
  const r = K(n, e.schema);
  return Yc(r)(e, t);
};
function qs(n, e) {
  const t = n.storedMarks || n.selection.$to.parentOffset && n.selection.$from.marks();
  if (t) {
    const r = t.filter((i) => e?.includes(i.type.name));
    n.tr.ensureMarks(r);
  }
}
const yd = ({ keepMarks: n = !0 } = {}) => ({ tr: e, state: t, dispatch: r, editor: i }) => {
  const { selection: s, doc: o } = e, { $from: l, $to: a } = s, u = i.extensionManager.attributes, c = xn(u, l.node().type.name, l.node().attrs);
  if (s instanceof C && s.node.isBlock)
    return !l.parentOffset || !Te(o, l.pos) ? !1 : (r && (n && qs(t, i.extensionManager.splittableMarks), e.split(l.pos).scrollIntoView()), !0);
  if (!l.parent.isBlock) return !1;
  const f = a.parentOffset === a.parent.content.size, h = l.depth === 0 ? void 0 : Kl(l.node(-1).contentMatchAt(l.indexAfter(-1)));
  let d = f && h ? [{
    type: h,
    attrs: c
  }] : void 0;
  const p = s instanceof T && !s.empty ? Me.create({
    doc: e.doc,
    selection: s
  }).tr.deleteSelection() : null, m = p ? p.doc : e.doc, g = p ? p.mapping.map(l.pos) : l.pos;
  let y = Te(m, g, 1, d);
  if (!d && !y && Te(m, g, 1, h ? [{ type: h }] : void 0) && (y = !0, d = h ? [{
    type: h,
    attrs: c
  }] : void 0), r) {
    if (y) {
      const w = e.steps.length;
      if (s instanceof T && e.deleteSelection(), e.split(e.mapping.slice(w).map(l.pos), 1, d), h && !f && !l.parentOffset && l.parent.type !== h) {
        const b = e.mapping.slice(w).map(l.before()), M = e.doc.resolve(b);
        l.node(-1).canReplaceWith(M.index(), M.index() + 1, h) && e.setNodeMarkup(e.mapping.slice(w).map(l.before()), h);
      }
    }
    n && qs(t, i.extensionManager.splittableMarks), e.scrollIntoView();
  }
  return y;
}, kd = (n, e = {}) => ({ tr: t, state: r, dispatch: i, editor: s }) => {
  const o = K(n, r.schema), { $from: l, $to: a } = r.selection, u = r.selection.node;
  if (u && u.isBlock || l.depth < 2 || !l.sameParent(a)) return !1;
  const c = l.node(-1);
  if (c.type !== o) return !1;
  const f = s.extensionManager.attributes;
  if (l.parent.content.size === 0 && l.node(-1).childCount === l.indexAfter(-1)) {
    if (l.depth === 2 || l.node(-3).type !== o || l.index(-2) !== l.node(-2).childCount - 1) return !1;
    if (i) {
      var h;
      let M = k.empty;
      const O = l.index(-1) ? 1 : l.index(-2) ? 2 : 3;
      for (let Ne = l.depth - O; Ne >= l.depth - 3; Ne -= 1) M = k.from(l.node(Ne).copy(M));
      const $ = l.indexAfter(-1) < l.node(-2).childCount ? 1 : l.indexAfter(-2) < l.node(-3).childCount ? 2 : 3, B = {
        ...xn(f, l.node().type.name, l.node().attrs),
        ...e
      }, E = ((h = o.contentMatch.defaultType) === null || h === void 0 ? void 0 : h.createAndFill(B)) || void 0;
      M = M.append(k.from(o.createAndFill(null, E) || void 0));
      const D = l.before(l.depth - (O - 1));
      t.replace(D, l.after(-$), new x(M, 4 - O, 0));
      let N = -1;
      t.doc.nodesBetween(D, t.doc.content.size, (Ne, nn) => {
        if (N > -1) return !1;
        Ne.isTextblock && Ne.content.size === 0 && (N = nn + 1);
      }), N > -1 && t.setSelection(T.near(t.doc.resolve(N))), t.scrollIntoView();
    }
    return !0;
  }
  const d = a.pos === l.end() ? c.contentMatchAt(0).defaultType : null, p = {
    ...xn(f, c.type.name, c.attrs),
    ...e
  }, m = {
    ...xn(f, l.node().type.name, l.node().attrs),
    ...e
  }, g = l.parentOffset === 0 && l.index(-1) === 0, y = l.before(-1);
  t.delete(l.pos, a.pos);
  const w = g ? c.attrs : p, b = d ? [{
    type: o,
    attrs: w
  }, {
    type: d,
    attrs: m
  }] : [{
    type: o,
    attrs: w
  }];
  if (!Te(t.doc, l.pos, 2)) return !1;
  if (i) {
    const { selection: M, storedMarks: O } = r, { splittableMarks: $ } = s.extensionManager, B = O || M.$to.parentOffset && M.$from.marks();
    if (t.split(l.pos, 2, b).scrollIntoView(), g && t.setNodeMarkup(y, void 0, p), !B || !i) return !0;
    const E = B.filter((D) => $.includes(D.type.name));
    t.ensureMarks(E);
  }
  return !0;
};
function sa(n, e, t) {
  if (!n.validContent(e)) return null;
  try {
    return n.create(t, e);
  } catch {
    return null;
  }
}
function ci(n, e) {
  if (n.pendingContent.length === 0) return !0;
  const t = sa(e, k.from(n.pendingContent));
  return t ? (n.items.push(t), n.pendingContent = [], !0) : !1;
}
function bd(n, e, t) {
  return t.validContent(k.from([...e.pendingContent, n])) ? (e.pendingContent.push(n), !0) : !ci(e, t) || !t.validContent(k.from(n)) ? !1 : (e.pendingContent.push(n), !0);
}
function xd(n, e, t, r) {
  const i = r(n, t);
  if (!i) return !1;
  const s = sa(t.listType, k.from(i), n.attrs);
  return s ? t.itemType.validContent(k.from([...e.pendingContent, s])) ? (e.pendingContent.push(s), !0) : ci(e, t.itemType) ? (e.items.push(...i), !0) : !1 : !1;
}
function wd(n, e, t) {
  const r = {
    items: [],
    pendingContent: []
  };
  for (let i = 0; i < n.childCount; i += 1) {
    const s = n.child(i);
    if (!(e.isListNode(s) ? xd(s, r, e, t) : bd(s, r, e.itemType))) return null;
  }
  return ci(r, e.itemType) ? r.items : null;
}
function oa(n, e) {
  const t = [];
  for (let r = 0; r < n.childCount; r += 1) {
    const i = wd(n.child(r), e, oa);
    if (!i) return null;
    t.push(...i);
  }
  return t;
}
function Ks(n, e) {
  let t = null;
  return n.descendants((r, i) => r !== e ? !0 : (t = i, !1)), t;
}
function Js(n) {
  return !n || n === "1" ? null : n;
}
function la(n, e) {
  return Js(n) === Js(e);
}
const fn = (n, e) => {
  const t = Jn((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(Math.max(0, t.pos - 1)).before(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === i?.type && We(n.doc, t.pos)) || !la(t.node.attrs.type, i?.attrs.type) || n.join(t.pos), !0;
}, hn = (n, e) => {
  const t = Jn((s) => s.type === e)(n.selection);
  if (!t) return !0;
  const r = n.doc.resolve(t.start).after(t.depth);
  if (r === void 0) return !0;
  const i = n.doc.nodeAt(r);
  return !(t.node.type === i?.type && We(n.doc, r)) || !la(t.node.attrs.type, i?.attrs.type) || n.join(r), !0;
};
function Sd(n) {
  const e = n.doc, t = e.firstChild;
  if (!t) return null;
  const r = e.resolve(1), i = e.resolve(t.nodeSize - 1);
  return T.between(r, i);
}
const Cd = (n, e, t, r = {}) => ({ editor: i, tr: s, state: o, dispatch: l, chain: a, commands: u, can: c }) => {
  const { extensions: f, splittableMarks: h } = i.extensionManager, d = K(n, o.schema), p = K(e, o.schema), { selection: m, storedMarks: g } = o, { $from: y, $to: w } = m, b = y.blockRange(w), M = g || m.$to.parentOffset && m.$from.marks();
  if (!b) return !1;
  const O = Jn((ge) => Tt(ge.type.name, f))(m), $ = m.from === 0 && m.to === o.doc.content.size, B = o.doc.content.content, E = B.length === 1 ? B[0] : null, D = $ && E && Tt(E.type.name, f) ? {
    node: E,
    pos: 0
  } : null, N = O ?? D, Ne = !!O && b.depth >= 1 && b.depth - O.depth <= 1, nn = !!D;
  if ((Ne || nn) && N) {
    if (N.node.type === d)
      return $ && nn ? a().command(({ tr: ge, dispatch: je }) => {
        const Oe = Sd(ge);
        return Oe ? (ge.setSelection(Oe), je && je(ge), !0) : !1;
      }).liftListItem(p).run() : u.liftListItem(p);
    if (Tt(N.node.type.name, f) && d.validContent(N.node.content)) return a().command(() => (s.setNodeMarkup(N.pos, d), !0)).command(() => fn(s, d)).command(() => hn(s, d)).run();
    if (Tt(N.node.type.name, f)) {
      var Xn;
      const ge = (Xn = N.node.firstChild) === null || Xn === void 0 ? void 0 : Xn.type;
      if (ge && ge !== p) {
        const je = oa(N.node, {
          listType: d,
          itemType: p,
          isListNode: (rn) => Tt(rn.type.name, f)
        }), Oe = je ? k.from(je) : null;
        return !Oe || !d.validContent(Oe) ? !1 : a().command(() => {
          const { $anchor: rn, $head: xi } = s.selection, wi = rn.parent, Si = xi.parent, Aa = rn.parentOffset, Ra = xi.parentOffset;
          let sn;
          try {
            sn = d.create(r, Oe);
          } catch {
            return !1;
          }
          if (s.replaceWith(N.pos, N.pos + N.node.nodeSize, sn), wi.inlineContent && Si.inlineContent) {
            const Ci = Ks(sn, wi), Mi = Ks(sn, Si);
            if (Ci !== null && Mi !== null) {
              const Da = N.pos + Ci + 2 + Aa, Ia = N.pos + Mi + 2 + Ra;
              s.setSelection(T.create(s.doc, Da, Ia));
            }
          }
          return !0;
        }).command(() => fn(s, d)).command(() => hn(s, d)).run();
      }
    }
  }
  return !t || !M || !l ? a().command(() => c().wrapInList(d, r) ? !0 : u.clearNodes()).wrapInList(d, r).command(() => fn(s, d)).command(() => hn(s, d)).run() : a().command(() => {
    const ge = c().wrapInList(d, r), je = M.filter((Oe) => h.includes(Oe.type.name));
    return s.ensureMarks(je), ge ? !0 : u.clearNodes();
  }).wrapInList(d, r).command(() => fn(s, d)).command(() => hn(s, d)).run();
}, Md = (n, e = {}, t = {}) => ({ state: r, commands: i }) => {
  const { extendEmptyMarkRange: s = !1 } = t, o = Ee(n, r.schema);
  return Pr(r, o, e) ? i.unsetMark(o, { extendEmptyMarkRange: s }) : i.setMark(o, e);
}, vd = (n, e, t = {}) => ({ state: r, commands: i }) => {
  const s = K(n, r.schema), o = K(e, r.schema), l = Xt(r, s, t);
  let a;
  return r.selection.$anchor.sameParent(r.selection.$head) && (a = r.selection.$anchor.parent.attrs), l ? i.setNode(o, a) : i.setNode(s, {
    ...a,
    ...t
  });
}, Td = (n, e = {}) => ({ state: t, commands: r }) => {
  const i = K(n, t.schema);
  return Xt(t, i, e) ? r.lift(i) : r.wrapIn(i, e);
}, Ed = () => ({ state: n, dispatch: e }) => {
  const t = n.plugins;
  for (let r = 0; r < t.length; r += 1) {
    const i = t[r];
    let s;
    if (i.spec.isInputRules && (s = i.getState(n))) {
      if (e) {
        const o = n.tr, l = s.transform;
        for (let a = l.steps.length - 1; a >= 0; a -= 1) o.step(l.steps[a].invert(l.docs[a]));
        if (s.text) {
          const a = o.doc.resolve(s.from).marks();
          o.replaceWith(s.from, s.to, n.schema.text(s.text, a));
        } else o.delete(s.from, s.to);
      }
      return !0;
    }
  }
  return !1;
}, Nd = (n = {}) => ({ tr: e, dispatch: t, editor: r }) => {
  const { ignoreClearable: i = !1 } = n, { selection: s } = e, { empty: o, ranges: l } = s;
  if (o) return !0;
  const { nonClearableMarks: a } = r.extensionManager;
  if (t) {
    const u = Object.values(r.schema.marks).filter((c) => i || !a.includes(c.name));
    l.forEach((c) => {
      for (const f of u) e.removeMark(c.$from.pos, c.$to.pos, f);
    });
  }
  return !0;
}, Od = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  const { extendEmptyMarkRange: s = !1 } = e, { selection: o } = t, l = Ee(n, r.schema), { $from: a, empty: u, ranges: c } = o;
  if (!i) return !0;
  if (u && s) {
    var f;
    let { from: h, to: d } = o;
    const p = ii(a, l, (f = a.marks().find((m) => m.type === l)) === null || f === void 0 ? void 0 : f.attrs);
    p && (h = p.from, d = p.to), t.removeMark(h, d, l);
  } else c.forEach((h) => {
    t.removeMark(h.$from.pos, h.$to.pos, l);
  });
  return t.removeStoredMark(l), !0;
}, Ad = (n) => ({ tr: e, state: t, dispatch: r }) => {
  const { selection: i } = t;
  let s, o;
  return typeof n == "number" ? (s = n, o = n) : n && "from" in n && "to" in n ? (s = n.from, o = n.to) : (s = i.from, o = i.to), r && e.doc.nodesBetween(s, o, (l, a) => {
    if (l.isText) return;
    const u = { ...l.attrs };
    delete u.dir, e.setNodeMarkup(a, void 0, u);
  }), !0;
}, Rd = (n, e = {}) => ({ tr: t, state: r, dispatch: i }) => {
  let s = null, o = null;
  const l = Kn(typeof n == "string" ? n : n.name, r.schema);
  if (!l) return !1;
  l === "node" && (s = K(n, r.schema)), l === "mark" && (o = Ee(n, r.schema));
  let a = !1;
  return t.selection.ranges.forEach((u) => {
    const c = u.$from.pos, f = u.$to.pos;
    let h, d, p, m;
    t.selection.empty ? r.doc.nodesBetween(c, f, (g, y) => {
      s && s === g.type && (a = !0, p = Math.max(y, c), m = Math.min(y + g.nodeSize, f), h = y, d = g);
    }) : r.doc.nodesBetween(c, f, (g, y) => {
      y < c && s && s === g.type && (a = !0, p = Math.max(y, c), m = Math.min(y + g.nodeSize, f), h = y, d = g), y >= c && y <= f && (s && s === g.type && (a = !0, i && t.setNodeMarkup(y, void 0, {
        ...g.attrs,
        ...e
      })), o && g.marks.length && g.marks.forEach((w) => {
        if (o === w.type && (a = !0, i)) {
          const b = Math.max(y, c), M = Math.min(y + g.nodeSize, f);
          t.addMark(b, M, o.create({
            ...w.attrs,
            ...e
          }));
        }
      }));
    }), d && (h !== void 0 && i && t.setNodeMarkup(h, void 0, {
      ...d.attrs,
      ...e
    }), o && d.marks.length && d.marks.forEach((g) => {
      o === g.type && i && t.addMark(p, m, o.create({
        ...g.attrs,
        ...e
      }));
    }));
  }), a;
}, ut = new oe("__tiptap_decorations__"), Dd = (n) => ({ tr: e, dispatch: t }) => (t && e.setMeta(ut, {
  type: "force",
  name: n
}), !0), Id = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = K(n, t.schema);
  return Hc(i, e)(t, r);
}, Pd = (n, e = {}) => ({ state: t, dispatch: r }) => {
  const i = K(n, t.schema);
  return _c(i, e)(t, r);
};
var zd = /* @__PURE__ */ Pa({
  blur: () => Yf,
  clearContent: () => Zf,
  clearNodes: () => Xf,
  command: () => Qf,
  createParagraphNear: () => eh,
  cut: () => th,
  deleteCurrentNode: () => nh,
  deleteNode: () => rh,
  deleteRange: () => ih,
  deleteSelection: () => lh,
  enter: () => ah,
  exitCode: () => ch,
  extendMarkRange: () => uh,
  first: () => fh,
  focus: () => dh,
  forEach: () => ph,
  insertContent: () => mh,
  insertContentAt: () => gh,
  insertDefaultBlock: () => yh,
  joinBackward: () => xh,
  joinDown: () => bh,
  joinForward: () => wh,
  joinItemBackward: () => Sh,
  joinItemForward: () => Ch,
  joinTextblockBackward: () => Mh,
  joinTextblockForward: () => vh,
  joinUp: () => kh,
  keyboardShortcut: () => Eh,
  lift: () => Nh,
  liftEmptyBlock: () => Oh,
  liftListItem: () => Ah,
  newlineInCode: () => Rh,
  resetAttributes: () => Dh,
  scrollIntoView: () => Ih,
  selectAll: () => Ph,
  selectNodeBackward: () => zh,
  selectNodeForward: () => $h,
  selectParentNode: () => Bh,
  selectTextblockEnd: () => Lh,
  selectTextblockStart: () => Fh,
  setContent: () => Vh,
  setMark: () => ud,
  setMeta: () => fd,
  setNode: () => hd,
  setNodeSelection: () => dd,
  setTextDirection: () => pd,
  setTextSelection: () => md,
  sinkListItem: () => gd,
  splitBlock: () => yd,
  splitListItem: () => kd,
  toggleList: () => Cd,
  toggleMark: () => Md,
  toggleNode: () => vd,
  toggleWrap: () => Td,
  undoInputRule: () => Ed,
  unsetAllMarks: () => Nd,
  unsetMark: () => Od,
  unsetTextDirection: () => Ad,
  updateAttributes: () => Rd,
  updateDecorations: () => Dd,
  wrapIn: () => Id,
  wrapInList: () => Pd
});
const ft = /* @__PURE__ */ new WeakMap();
function $d(n, e) {
  var t;
  ft.set(n, ((t = ft.get(n)) !== null && t !== void 0 ? t : 0) + 1);
  try {
    return e();
  } finally {
    var r;
    const i = ((r = ft.get(n)) !== null && r !== void 0 ? r : 1) - 1;
    i > 0 ? ft.set(n, i) : ft.delete(n);
  }
}
function Bd(n) {
  return ft.has(n);
}
var Ld = class {
  constructor() {
    this.callbacks = {};
  }
  on(n, e) {
    return this.callbacks[n] || (this.callbacks[n] = []), this.callbacks[n].push(e), this;
  }
  emit(n, ...e) {
    const t = this.callbacks[n];
    return t && t.forEach((r) => r.apply(this, e)), this;
  }
  off(n, e) {
    const t = this.callbacks[n];
    return t && (e ? this.callbacks[n] = t.filter((r) => r !== e) : delete this.callbacks[n]), this;
  }
  once(n, e) {
    const t = (...r) => {
      this.off(n, t), e.apply(this, r);
    };
    return this.on(n, t);
  }
  removeAllListeners() {
    this.callbacks = {};
  }
};
const aa = typeof process < "u" && process.env.NODE_ENV !== "production";
function Fd(n) {
  return n.kind === "widget";
}
function ca(n, e) {
  const t = [], r = /* @__PURE__ */ new Set();
  for (const i of n)
    i.kind === "widget" && Fd(i) && r.add(i.key), t.push(i.toPMDecoration(e));
  return {
    decorations: t,
    widgetKeys: r
  };
}
function Vd(n, e, t) {
  const { decorations: r, widgetKeys: i } = ca(e, t);
  return {
    set: L.create(n, r),
    widgetKeys: i
  };
}
function ua({ position: n, from: e, to: t, docSize: r }) {
  return n < e ? !1 : n < t ? !0 : n === t && t === r;
}
function Wd({ decorations: n, from: e, to: t, docSize: r, extensionName: i, warnedExtensions: s }) {
  return n.filter((o) => ua({
    position: o.anchor,
    from: e,
    to: t,
    docSize: r
  }) ? !0 : (o.anchor === t || s.has(i) || (s.add(i), console.warn(`[tiptap warn]: Extension "${i}" returned a decoration outside the requested range [${e}, ${t}). It was ignored.`)), !1));
}
function fa(n) {
  var e;
  const t = (e = n.spec) === null || e === void 0 ? void 0 : e.key;
  return typeof t == "string" ? t : void 0;
}
function jd(n) {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  for (const o of n.find()) {
    var r, i, s;
    const l = fa(o);
    if (!l) continue;
    const a = (r = o.spec.extensionName) !== null && r !== void 0 ? r : "unknown", u = (i = e.get(l)) !== null && i !== void 0 ? i : /* @__PURE__ */ new Set();
    u.add(a), e.set(l, u), t.set(l, ((s = t.get(l)) !== null && s !== void 0 ? s : 0) + 1);
  }
  return Array.from(e, ([o, l]) => ({
    key: o,
    extensions: l
  })).filter(({ key: o }) => {
    var l;
    return ((l = t.get(o)) !== null && l !== void 0 ? l : 0) > 1;
  });
}
function ha(n) {
  return n.jsonID === "attr";
}
function Hd(n) {
  let e = !1;
  if (n.getMap().forEach(() => {
    e = !0;
  }), e || ha(n)) return !0;
  const t = n;
  return typeof t.from == "number" && typeof t.to == "number";
}
function _d(n, e) {
  let t = null, r = 0, i = 0;
  for (let s = 0; s < n.childCount && !(i > e.to); s += 1) {
    const o = i + n.child(s).nodeSize;
    o >= e.from && (t === null && (t = i), r = o), i = o;
  }
  return t === null ? null : {
    from: t,
    to: r
  };
}
function qd(n, e) {
  if (n.steps.some((s) => !Hd(s))) return { type: "full" };
  const t = ta(n).map(({ newRange: s }) => s);
  n.steps.forEach((s, o) => {
    if (!ha(s)) return;
    const l = n.mapping.slice(o);
    t.push({
      from: l.map(s.pos, -1),
      to: l.map(s.pos + 1)
    });
  });
  const r = [];
  for (const s of t) {
    const o = _d(e, s);
    o && r.push(o);
  }
  r.sort((s, o) => s.from - o.from);
  const i = [];
  for (const s of r) {
    const o = i[i.length - 1];
    o && s.from <= o.to ? o.to = Math.max(o.to, s.to) : i.push({ ...s });
  }
  return {
    type: "ranges",
    ranges: i
  };
}
function da(n, e, t, r) {
  return n.map(e, t, { onRemove: (i) => {
    const s = i?.key;
    typeof s == "string" && r.delete(s);
  } });
}
function Kd(n, e, t) {
  var r, i;
  const s = (r = e.decorationSetsByExtension[n]) !== null && r !== void 0 ? r : L.empty, o = new Set((i = e.widgetKeysByExtension[n]) !== null && i !== void 0 ? i : []);
  return {
    set: da(s, t.mapping, t.doc, o),
    widgetKeys: o
  };
}
function Us(n, e) {
  const t = Object.values(e).flatMap((r) => r.find());
  return L.create(n, t);
}
function Gs(n) {
  const e = /* @__PURE__ */ new Set();
  for (const t of Object.values(n)) for (const r of t) e.add(r);
  return e;
}
function Jd(n, e) {
  var t;
  switch ((t = e.update) !== null && t !== void 0 ? t : "document") {
    case "document":
      if (e.createInRange) throw new Error(`[tiptap error]: Extension "${n}" provides createInRange() but does not use the "changedRanges" decoration update strategy.`);
      return;
    case "changedRanges":
      if (!e.createInRange) throw new Error(`[tiptap error]: Extension "${n}" uses the "changedRanges" decoration update strategy but does not provide createInRange().`);
      return;
    case "manual":
      if (e.createInRange) throw new Error(`[tiptap error]: Extension "${n}" uses the "manual" decoration update strategy, which is not compatible with createInRange(). createInRange() requires the "changedRanges" strategy.`);
      if (e.shouldUpdate) throw new Error(`[tiptap error]: Extension "${n}" cannot combine the "manual" decoration update strategy with shouldUpdate().`);
      return;
    default:
      throw new Error(`[tiptap error]: Extension "${n}" uses an unknown decoration update strategy. Expected "document", "changedRanges", or "manual".`);
  }
}
function Ud(n, e, t) {
  return t ? !0 : n.update === "manual" ? !1 : n.shouldUpdate ? n.shouldUpdate(e) : e.tr.docChanged;
}
const Gd = /* @__PURE__ */ new Set();
var Yd = class {
  constructor(n) {
    this.warnedWidgetKeys = /* @__PURE__ */ new Set(), this.warnedOutOfRangeExtensions = /* @__PURE__ */ new Set(), this.handleBeforeTransaction = ({ nextState: e }) => {
      const t = ut.getState(e);
      t && this.warnDuplicateWidgetKeys(t);
    }, this.editor = n.editor, this.entries = this.resolveEntries(n.entries), this.entries.forEach(({ name: e, spec: t }) => Jd(e, t)), this.plugin = this.entries.length > 0 ? this.createPlugin() : null, this.editor.on("beforeTransaction", this.handleBeforeTransaction);
  }
  destroy() {
    this.editor.off("beforeTransaction", this.handleBeforeTransaction);
  }
  /**
  * Returns the set of live widget keys from all decoration extensions.
  * @returns A readonly set of widget keys
  */
  liveWidgetKeys() {
    var n, e;
    return (n = (e = ut.getState(this.editor.state)) === null || e === void 0 ? void 0 : e.widgetKeys) !== null && n !== void 0 ? n : Gd;
  }
  /**
  * The mounted editor view, or `null` when destroyed. Decoration callbacks
  * must never receive the placeholder view `editor.view` falls back to.
  * @returns The mounted editor view, or `null`
  */
  get mountedView() {
    return this.editor.isDestroyed ? null : this.editor.view;
  }
  /**
  * Resolves decoration entries by calling the addDecorations function for each extension entry.
  * @param entries The decoration manager entries to resolve
  * @returns An array of resolved decoration entries
  */
  resolveEntries(n) {
    const e = [];
    for (const { name: t, addDecorations: r } of n) {
      const i = r();
      i && e.push({
        name: t,
        spec: i
      });
    }
    return e;
  }
  /**
  * Creates the ProseMirror plugin for managing decorations.
  * @returns A ProseMirror plugin with state management
  */
  createPlugin() {
    const { editor: n, entries: e } = this;
    return new ne({
      key: ut,
      state: {
        init: (t, r) => {
          const i = {}, s = {};
          for (const { name: l, spec: a } of e) {
            const { set: u, widgetKeys: c } = this.buildFullSet(l, a, r);
            i[l] = u, s[l] = c;
          }
          const o = {
            decorationSetsByExtension: i,
            widgetKeysByExtension: s,
            mergedDecorationSet: this.buildMergedSet(r.doc, i),
            widgetKeys: Gs(s)
          };
          return this.warnDuplicateWidgetKeys(o), o;
        },
        apply: (t, r, i, s) => {
          const o = t.getMeta(ut), l = o?.type === "force" && !o.name, a = o?.type === "force" ? o.name : void 0, u = {}, c = {}, f = /* @__PURE__ */ new Set();
          return $d(n, () => {
            for (const { name: h, spec: d } of e) {
              const p = l || a === h;
              if (Ud(d, {
                editor: n,
                tr: t,
                oldState: i,
                newState: s
              }, p))
                if (d.update === "changedRanges" && t.docChanged && !p) {
                  const m = this.applyChangedRangesRecompute(h, d, r, t, s);
                  u[h] = m.set, c[h] = m.widgetKeys, f.add(h);
                } else {
                  const { set: m, widgetKeys: g } = this.buildFullSet(h, d, s);
                  u[h] = m, c[h] = g, f.add(h);
                }
              else {
                const m = Kd(h, r, t);
                u[h] = m.set, c[h] = m.widgetKeys;
              }
            }
          }), f.size === 0 && !t.docChanged ? r : {
            decorationSetsByExtension: u,
            widgetKeysByExtension: c,
            mergedDecorationSet: this.mergeAfterApply({
              entries: e,
              previous: r,
              tr: t,
              decorationSetsByExtension: u,
              recomputedNames: f
            }),
            widgetKeys: Gs(c)
          };
        }
      },
      props: { decorations(t) {
        var r, i;
        return (r = (i = ut.getState(t)) === null || i === void 0 ? void 0 : i.mergedDecorationSet) !== null && r !== void 0 ? r : L.empty;
      } }
    });
  }
  /**
  * Applies changed ranges recomputation to a decoration set, dropping stale decorations and rebuilding only the touched blocks.
  * @param name The name of the decoration extension
  * @param spec The decoration spec
  * @param previous The previous decoration manager state
  * @param tr The transaction to apply
  * @param newState The new editor state
  * @returns The updated decoration set and widget keys
  */
  applyChangedRangesRecompute(n, e, t, r, i) {
    const s = qd(r, i.doc);
    return s.type === "full" ? this.buildFullSet(n, e, i) : this.rebuildRanges(n, e, t, r, i, s.ranges);
  }
  /**
  * Rebuilds decorations for the changed block ranges: maps the previous set
  * forward, then for each range removes stale decorations, calls
  * `createInRange`, and adds the new ones while syncing widget keys.
  * @param name The extension name.
  * @param spec The decoration spec.
  * @param previous The previous decoration manager state.
  * @param tr The transaction to apply.
  * @param newState The new editor state.
  * @param ranges The block ranges to rebuild.
  * @returns The updated decoration set and widget keys.
  */
  rebuildRanges(n, e, t, r, i, s) {
    var o, l;
    const a = (o = t.decorationSetsByExtension[n]) !== null && o !== void 0 ? o : L.empty, u = new Set((l = t.widgetKeysByExtension[n]) !== null && l !== void 0 ? l : []);
    let c = da(a, r.mapping, r.doc, u);
    const f = i.doc.content.size;
    for (const { from: h, to: d } of s) {
      const p = c.find(h, d).filter((y) => ua({
        position: y.from,
        from: h,
        to: d,
        docSize: f
      }));
      for (const y of p) {
        const w = fa(y);
        w && u.delete(w);
      }
      c = c.remove(p);
      const { decorations: m, widgetKeys: g } = ca(Wd({
        decorations: this.runCreate(n, "createInRange", () => e.createInRange({
          editor: this.editor,
          state: i,
          view: this.mountedView,
          from: h,
          to: d
        })),
        from: h,
        to: d,
        docSize: f,
        extensionName: n,
        warnedExtensions: this.warnedOutOfRangeExtensions
      }), n);
      c = c.add(i.doc, m);
      for (const y of g) u.add(y);
    }
    return {
      set: c,
      widgetKeys: u
    };
  }
  /**
  * Builds a full decoration set for the entire document.
  * @param name The name of the decoration extension
  * @param spec The decoration spec
  * @param state The editor state
  * @returns The decoration set and widget keys
  */
  buildFullSet(n, e, t) {
    const r = this.runCreate(n, "create", () => e.create({
      editor: this.editor,
      state: t,
      view: this.mountedView
    }));
    return Vd(t.doc, r, n);
  }
  /**
  * Runs a decoration callback and swallows anything it throws. These run inside
  * `state.apply`, where an uncaught error would abort the whole transaction.
  * @param name The extension name.
  * @param method The callback name, used in the error message.
  * @param create The callback to run.
  * @returns The decorations, or an empty array if the callback threw.
  */
  runCreate(n, e, t) {
    try {
      return t();
    } catch (r) {
      return console.error(`[tiptap error]: Extension "${n}" threw in \`addDecorations().${e}()\`. Its decorations were dropped for this update.`, r), [];
    }
  }
  warnDuplicateWidgetKeys(n) {
    if (!aa) return;
    if (n.widgetKeys.size === 0) {
      this.warnedWidgetKeys.clear();
      return;
    }
    const e = jd(n.mergedDecorationSet), t = new Set(e.map(({ key: r }) => r));
    for (const { key: r, extensions: i } of e) {
      if (this.warnedWidgetKeys.has(r)) continue;
      const s = Array.from(i).map((o) => `"${o}"`).join(", ");
      console.warn(`[tiptap warn]: Duplicate widget decoration key "${r}" in extension${i.size === 1 ? "" : "s"} ${s}. Widget decoration keys must be globally unique, otherwise ProseMirror misplaces the widget DOM. Use a stable, unique key (e.g. \`comment-\${id}\`).`);
    }
    this.warnedWidgetKeys = t;
  }
  /**
  * Builds the merged DecorationSet during init. Skips the merge for a
  * single extension since its per-extension set is already correct.
  * @param doc The document to build the merged set for.
  * @param decorationSetsByExtension The per-extension decoration sets.
  * @returns The merged decoration set.
  */
  buildMergedSet(n, e) {
    const t = Object.keys(e);
    return t.length === 1 ? e[t[0]] : Us(n, e);
  }
  /**
  * Computes the merged DecorationSet after apply. Single extension skips the
  * merge; nothing recomputed maps the previous merged set forward; otherwise
  * the merge is rebuilt from the per-extension sets.
  */
  mergeAfterApply({ entries: n, previous: e, tr: t, decorationSetsByExtension: r, recomputedNames: i }) {
    return n.length === 1 ? r[n[0].name] : i.size === 0 ? e.mergedDecorationSet.map(t.mapping, t.doc) : Us(t.doc, r);
  }
};
function Vm(n, e) {
  const { selection: t } = n, { $from: r } = t;
  if (t instanceof C) {
    const s = r.index();
    return r.parent.canReplaceWith(s, s + 1, e);
  }
  let i = r.depth;
  for (; i >= 0; ) {
    const s = r.index(i);
    if (r.node(i).contentMatchAt(s).matchType(e)) return !0;
    i -= 1;
  }
  return !1;
}
function Zd(n, e, t) {
  const r = document.querySelector("style[data-tiptap-style]");
  if (r !== null) return r;
  const i = document.createElement("style");
  return e && i.setAttribute("nonce", e), i.setAttribute("data-tiptap-style", ""), i.innerHTML = n, document.getElementsByTagName("head")[0].appendChild(i), i;
}
function Xd(n) {
  return typeof n == "number";
}
function Qd(n) {
  return Object.prototype.toString.call(n).slice(8, -1);
}
function dn(n) {
  return Qd(n) !== "Object" ? !1 : n.constructor === Object && Object.getPrototypeOf(n) === Object.prototype;
}
function ep(n, e) {
  return n.replace(/^[ \t]*/, (t) => {
    let i = 0;
    for (const s of t) i += s === "	" ? 4 - i % 4 : 1;
    return " ".repeat(Math.max(0, i - e));
  });
}
function tp(n, e) {
  const t = `text
${n}
`, r = e(t)[0];
  return (r?.type === "paragraph" || r?.type === "text") && r.raw === t;
}
function np(n, e, t) {
  var r;
  const i = e.split(`
`), s = (r = t.isParagraphContinuation) !== null && r !== void 0 ? r : ((l) => tp(l, t.blockTokens));
  let o = 0;
  for (const l of i) {
    if (!l.trim() || !s(l)) break;
    o += 1;
  }
  return {
    mainContent: [n, ...i.slice(0, o).map((l) => l.trimStart())].join(`
`),
    nestedContent: i.slice(o).join(`
`)
  };
}
function Wm(n, e, t) {
  const r = n.split(`
`), i = [];
  let s = "", o = 0;
  const l = e.baseIndentSize || 2;
  for (; o < r.length; ) {
    const c = r[o], f = c.match(e.itemPattern);
    if (!f) {
      if (i.length > 0) break;
      if (c.trim() === "") {
        o += 1, s = `${s}${c}
`;
        continue;
      } else return;
    }
    const h = e.extractItemData(f), { indentLevel: d, mainContent: p } = h;
    s = `${s}${c}
`;
    const m = [p];
    for (o += 1; o < r.length; ) {
      var a;
      const b = r[o];
      if (b.trim() === "") {
        var u;
        const M = r.slice(o + 1).findIndex((O) => O.trim() !== "");
        if (M === -1) break;
        if ((((u = r[o + 1 + M].match(/^(\s*)/)) === null || u === void 0 || (u = u[1]) === null || u === void 0 ? void 0 : u.length) || 0) > d) {
          m.push(b), s = `${s}${b}
`, o += 1;
          continue;
        } else break;
      }
      if ((((a = b.match(/^(\s*)/)) === null || a === void 0 || (a = a[1]) === null || a === void 0 ? void 0 : a.length) || 0) > d)
        m.push(b), s = `${s}${b}
`, o += 1;
      else break;
    }
    let g;
    const y = m.slice(1);
    if (y.length > 0) {
      const b = np(p, y.map((O) => ep(O, d + l)).join(`
`), t);
      h.mainContent = b.mainContent;
      const M = b.nestedContent;
      M.trim() && (e.customNestedParser ? g = e.customNestedParser(M) : g = t.blockTokens(M));
    }
    const w = e.createToken(h, g);
    i.push(w);
  }
  if (i.length !== 0)
    return {
      items: i,
      raw: s.slice(0, n.length)
    };
}
const Ys = 4;
function Zs(n) {
  let e = 0;
  for (const t of n) e = t === "	" ? e + Ys - e % Ys : e + 1;
  return e;
}
function jm(n, e, t, r, i) {
  if (!n || !Array.isArray(n.content)) return "";
  const s = typeof t == "function" ? t(r) : t, [o, ...l] = n.content, a = e.renderChildren([o]);
  let u = `${s}${i?.indentMainContent ? a.split(`
`).map((c, f) => f === 0 ? c : e.indent(c)).join(`
`) : a}`;
  return l && l.length > 0 && l.forEach((c, f) => {
    var h, d;
    const p = (h = (d = e.renderChild) === null || d === void 0 ? void 0 : d.call(e, c, f + 1)) !== null && h !== void 0 ? h : e.renderChildren([c]);
    if (p != null) {
      const m = (y) => {
        if (!i?.alignNestedToPrefix) return e.indent(y);
        const w = e.indent(""), b = Zs(s);
        return (Zs(w) >= b ? w : " ".repeat(b)) + y;
      }, g = p.split(`
`).map((y) => m(y || "")).join(`
`);
      u += c.type === "paragraph" ? `

${g}` : `
${g}`;
    }
  }), u;
}
function pa(n, e) {
  const t = { ...n };
  return dn(n) && dn(e) && Object.keys(e).forEach((r) => {
    dn(e[r]) && dn(n[r]) ? t[r] = pa(n[r], e[r]) : t[r] = e[r];
  }), t;
}
function rp(n, e, t = {}) {
  const { state: r } = e, { doc: i, tr: s } = r, o = n;
  i.descendants((l, a) => {
    const u = s.mapping.map(a), c = s.mapping.map(a) + l.nodeSize;
    let f = null;
    if (l.marks.forEach((d) => {
      if (d !== o) return !1;
      f = d;
    }), !f) return;
    let h = !1;
    if (Object.keys(t).forEach((d) => {
      t[d] !== f.attrs[d] && (h = !0);
    }), h) {
      const d = n.type.create({
        ...n.attrs,
        ...t
      });
      s.removeMark(u, c, n.type), s.addMark(u, c, d);
    }
  }), s.docChanged && e.view.dispatch(s);
}
var Un = class {
  constructor(n) {
    var e;
    this.find = n.find, this.handler = n.handler, this.undoable = (e = n.undoable) !== null && e !== void 0 ? e : !0;
  }
};
const ip = (n, e) => {
  if (ri(e)) return e.exec(n);
  const t = e(n);
  if (!t) return null;
  const r = [t.text];
  return r.index = t.index, r.input = n, r.data = t.data, t.replaceWith && (t.text.includes(t.replaceWith) || console.warn('[tiptap warn]: "inputRuleMatch.replaceWith" must be part of "inputRuleMatch.text".'), r.push(t.replaceWith)), r;
};
function sp(n) {
  const { editor: e, from: t, to: r, text: i, insertText: s } = n;
  if (!s) return {
    inputTransaction: null,
    tr: e.view.state.tr
  };
  const o = e.view.state.tr.insertText(i, t, r);
  return {
    inputTransaction: o,
    tr: Me.create({
      doc: o.doc,
      selection: o.selection,
      storedMarks: o.storedMarks
    }).tr
  };
}
function op(n) {
  const { editor: e, from: t, to: r, text: i, rule: s, match: o, plugin: l, insertText: a } = n, { view: u } = e, { inputTransaction: c, tr: f } = sp({
    editor: e,
    from: t,
    to: r,
    text: i,
    insertText: a
  }), h = c ? t + i.length : r, d = qn({
    state: u.state,
    transaction: f
  }), p = {
    from: t - (o[0].length - i.length),
    to: h
  }, { commands: m, chain: g, can: y } = new dt({
    editor: e,
    state: d
  });
  return s.handler({
    state: d,
    range: p,
    match: o,
    commands: m,
    chain: g,
    can: y
  }) === null || !f.steps.length ? !1 : (c && (u.dispatch(c), !u.state.doc.eq(c.doc)) || (Jf(f), f.setMeta("inputRule", !0), s.undoable && f.setMeta(l, {
    transform: f,
    from: t,
    to: h,
    text: i
  }), u.dispatch(f)), !0);
}
function lp(n, e, t) {
  const r = e[0].length - t.length;
  if (r <= 0) return !0;
  const i = n.parentOffset - r;
  return i >= 0 && n.parent.textBetween(i, n.parentOffset) === e[0].slice(0, r);
}
function pn(n) {
  var e;
  const { editor: t, from: r, to: i, text: s, rules: o, plugin: l, insertText: a } = n, { view: u } = t;
  if (u.composing) return !1;
  const c = u.state.doc.resolve(r);
  if (c.parent.type.spec.code || !((e = c.nodeBefore || c.nodeAfter) === null || e === void 0) && e.marks.find((h) => h.type.spec.code)) return !1;
  const f = rd(c) + s;
  for (const h of o) {
    const d = ip(f, h.find);
    if (!(!d || !lp(c, d, s)) && op({
      editor: t,
      from: r,
      to: i,
      text: s,
      rule: h,
      match: d,
      plugin: l,
      insertText: a
    }))
      return !0;
  }
  return !1;
}
function ap(n) {
  const { editor: e, rules: t } = n, r = new ne({
    state: {
      init() {
        return null;
      },
      apply(i, s, o) {
        var l;
        const a = i.getMeta(r);
        if (a) return a;
        if (s && (!((l = i.getMeta("appendedTransaction")) === null || l === void 0) && l.getMeta(r))) {
          const c = new Wr(s.transform.before);
          for (const f of [...s.transform.steps, ...i.steps]) c.step(f);
          return {
            ...s,
            transform: c
          };
        }
        const u = i.getMeta("applyInputRules");
        return u && setTimeout(() => {
          let { text: c } = u;
          typeof c == "string" ? c = c : c = oi(k.from(c), o.schema);
          const { from: f } = u, h = f + c.length;
          pn({
            editor: e,
            from: f,
            to: h,
            text: c,
            rules: t,
            plugin: r
          });
        }), i.selectionSet || i.docChanged ? null : s;
      }
    },
    props: {
      handleTextInput(i, s, o, l) {
        return pn({
          editor: e,
          from: s,
          to: o,
          text: l,
          rules: t,
          plugin: r,
          insertText: !0
        });
      },
      handleDOMEvents: { compositionend: (i) => (setTimeout(() => {
        const { $cursor: s } = i.state.selection;
        s && pn({
          editor: e,
          from: s.pos,
          to: s.pos,
          text: "",
          rules: t,
          plugin: r
        });
      }), !1) },
      handleKeyDown(i, s) {
        if (s.key !== "Enter") return !1;
        const { $cursor: o } = i.state.selection;
        return o ? pn({
          editor: e,
          from: o.pos,
          to: o.pos,
          text: `
`,
          rules: t,
          plugin: r
        }) : !1;
      }
    },
    isInputRules: !0
  });
  return r;
}
var ui = class {
  constructor(n = {}) {
    this.type = "extendable", this.parent = null, this.child = null, this.name = "", this.config = { name: this.name }, this.config = {
      ...this.config,
      ...n
    }, this.name = this.config.name;
  }
  get options() {
    return { ...I(S(this, "addOptions", { name: this.name })) };
  }
  get storage() {
    return { ...I(S(this, "addStorage", {
      name: this.name,
      options: this.options
    })) };
  }
  configure(n = {}) {
    const e = this.extend({
      ...this.config,
      addOptions: () => pa(this.options, n)
    });
    return e.name = this.name, e.parent = this.parent, this.child = null, e;
  }
  extend(n = {}) {
    const e = new this.constructor({
      ...this.config,
      ...n
    });
    return e.parent = this, this.child = e, e.name = "name" in n ? n.name : e.parent.name, e;
  }
}, cp = class ma extends ui {
  constructor(...e) {
    super(...e), this.type = "mark";
  }
  /**
  * Create a new Mark instance
  * @param config - Mark configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ma(t);
  }
  static handleExit({ editor: e, mark: t }) {
    const { tr: r } = e.state, i = e.state.selection.$from;
    if (i.pos === i.end()) {
      const s = i.marks();
      if (!s.find((l) => l?.type.name === t.name)) return !1;
      const o = s.find((l) => l?.type.name === t.name);
      return o && r.removeStoredMark(o), r.insertText(" ", i.pos), e.view.dispatch(r), !0;
    }
    return !1;
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
}, up = class {
  constructor(n) {
    this.find = n.find, this.handler = n.handler;
  }
};
const fp = (n, e, t) => {
  if (ri(e)) return [...n.matchAll(e)];
  const r = e(n, t);
  return r ? r.map((i) => {
    const s = [i.text];
    return s.index = i.index, s.input = n, s.data = i.data, i.replaceWith && (i.text.includes(i.replaceWith) || console.warn('[tiptap warn]: "pasteRuleMatch.replaceWith" must be part of "pasteRuleMatch.text".'), s.push(i.replaceWith)), s;
  }) : [];
};
function hp(n) {
  const { editor: e, state: t, from: r, to: i, rule: s, pasteEvent: o, dropEvent: l } = n, { commands: a, chain: u, can: c } = new dt({
    editor: e,
    state: t
  }), f = [];
  return t.doc.nodesBetween(r, i, (h, d) => {
    var p, m, g, y;
    if (!((p = h.type) === null || p === void 0 || (p = p.spec) === null || p === void 0) && p.code || !(h.isText || h.isTextblock || h.isInline)) return;
    const w = (m = (g = (y = h.content) === null || y === void 0 ? void 0 : y.size) !== null && g !== void 0 ? g : h.nodeSize) !== null && m !== void 0 ? m : 0, b = Math.max(r, d), M = Math.min(i, d + w);
    if (b >= M) return;
    const O = h.isText ? h.text || "" : h.textBetween(b - d, M - d, void 0, "￼");
    fp(O, s.find, o).forEach(($) => {
      if ($.index === void 0) return;
      const B = b + $.index + 1, E = B + $[0].length, D = {
        from: t.tr.mapping.map(B),
        to: t.tr.mapping.map(E)
      }, N = s.handler({
        state: t,
        range: D,
        match: $,
        commands: a,
        chain: u,
        can: c,
        pasteEvent: o,
        dropEvent: l
      });
      f.push(N);
    });
  }), f.every((h) => h !== null);
}
let ot = null;
const dp = (n) => {
  var e;
  const t = new ClipboardEvent("paste", { clipboardData: new DataTransfer() });
  return (e = t.clipboardData) === null || e === void 0 || e.setData("text/html", n), t;
};
function pp(n) {
  const { editor: e, rules: t } = n;
  let r = null, i = !1, s = !1, o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, l;
  try {
    l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
  } catch {
    l = null;
  }
  const a = ({ state: u, from: c, to: f, rule: h, pasteEvt: d }) => {
    const p = u.tr, m = qn({
      state: u,
      transaction: p
    });
    if (!(!hp({
      editor: e,
      state: m,
      from: Math.max(c - 1, 0),
      to: f.b - 1,
      rule: h,
      pasteEvent: d,
      dropEvent: l
    }) || !p.steps.length)) {
      try {
        l = typeof DragEvent < "u" ? new DragEvent("drop") : null;
      } catch {
        l = null;
      }
      return o = typeof ClipboardEvent < "u" ? new ClipboardEvent("paste") : null, p;
    }
  };
  return e.on("destroy", () => {
    ot === e && (ot = null);
  }), t.map((u) => new ne({
    view(c) {
      const f = (d) => {
        var p;
        r = !((p = c.dom.parentElement) === null || p === void 0) && p.contains(d.target) ? c.dom.parentElement : null, r && (ot = e);
      }, h = () => {
        ot && (ot = null);
      };
      return window.addEventListener("dragstart", f), window.addEventListener("dragend", h), { destroy() {
        window.removeEventListener("dragstart", f), window.removeEventListener("dragend", h);
      } };
    },
    props: { handleDOMEvents: {
      drop: (c, f) => {
        if (s = r === c.dom.parentElement, l = f, !s) {
          const h = ot;
          h?.isEditable && setTimeout(() => {
            if (h.isDestroyed) return;
            const d = h.state.selection;
            d && h.commands.deleteRange({
              from: d.from,
              to: d.to
            });
          }, 10);
        }
        return !1;
      },
      paste: (c, f) => {
        var h;
        const d = (h = f.clipboardData) === null || h === void 0 ? void 0 : h.getData("text/html");
        return o = f, i = !!d?.includes("data-pm-slice"), !1;
      }
    } },
    appendTransaction: (c, f, h) => {
      const d = c[0], p = d.getMeta("uiEvent") === "paste" && !i, m = d.getMeta("uiEvent") === "drop" && !s, g = d.getMeta("applyPasteRules"), y = !!g;
      if (!p && !m && !y) return;
      if (y) {
        let { text: M } = g;
        typeof M == "string" ? M = M : M = oi(k.from(M), h.schema);
        const { from: O } = g, $ = O + M.length, B = dp(M);
        return a({
          rule: u,
          state: h,
          from: O,
          to: { b: $ },
          pasteEvt: B
        });
      }
      const w = f.doc.content.findDiffStart(h.doc.content), b = f.doc.content.findDiffEnd(h.doc.content);
      if (!(!Xd(w) || !b || w === b.b))
        return a({
          rule: u,
          state: h,
          from: w,
          to: b,
          pasteEvt: o
        });
    }
  }));
}
var Gn = class {
  constructor(n, e) {
    this.splittableMarks = [], this.nonClearableMarks = [], this.decorationManager = null, this.editor = e, this.baseExtensions = n, this.extensions = Xl(n), this.hasSchemaSpec = e.options.schemaSpec !== void 0, this.schema = Zh(this.extensions, e, e.options.schemaSpec), this.setupExtensions();
  }
  /**
  * Get all commands from the extensions.
  * @returns An object with all commands where the key is the command name and the value is the command function
  */
  get commands() {
    return this.extensions.reduce((n, e) => {
      const t = S(e, "addCommands", {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: st(e.name, this.schema)
      });
      return t ? {
        ...n,
        ...t()
      } : n;
    }, {});
  }
  /**
  * Get all registered Prosemirror plugins from the extensions.
  * @returns An array of Prosemirror plugins
  */
  get plugins() {
    const { editor: n } = this, e = Vt([...this.extensions].reverse()).flatMap((r) => {
      const i = {
        name: r.name,
        options: r.options,
        storage: this.editor.extensionStorage[r.name],
        editor: n,
        type: st(r.name, this.schema)
      }, s = [], o = S(r, "addKeyboardShortcuts", i);
      let l = {};
      if (r.type === "mark" && S(r, "exitable", i) && (l.ArrowRight = () => cp.handleExit({
        editor: n,
        mark: r
      })), o) {
        const h = Object.fromEntries(Object.entries(o()).map(([d, p]) => [d, () => p({ editor: n })]));
        l = {
          ...l,
          ...h
        };
      }
      const a = Bf(l);
      s.push(a);
      const u = S(r, "addInputRules", i);
      if (_s(r, n.options.enableInputRules) && u) {
        const h = u();
        if (h && h.length) {
          const d = ap({
            editor: n,
            rules: h
          }), p = Array.isArray(d) ? d : [d];
          s.push(...p);
        }
      }
      const c = S(r, "addPasteRules", i);
      if (_s(r, n.options.enablePasteRules) && c) {
        const h = c();
        if (h && h.length) {
          const d = pp({
            editor: n,
            rules: h
          });
          s.push(...d);
        }
      }
      const f = S(r, "addProseMirrorPlugins", i);
      if (f) {
        const h = f();
        s.push(...h);
      }
      return s;
    }), t = this.createDecorationPlugin();
    return t && e.push(t), e;
  }
  /**
  * Aggregates decorations from extensions into a single plugin, or returns null
  * if none exist. Destroys the previous manager to avoid orphaned listeners.
  * @returns A ProseMirror plugin or `null`
  * @example
  * const plugin = editor.extensionManager.createDecorationPlugin()
  */
  createDecorationPlugin() {
    var n;
    const { editor: e } = this;
    (n = this.decorationManager) === null || n === void 0 || n.destroy();
    const t = [];
    return this.extensions.forEach((r) => {
      const i = S(r, "addDecorations", {
        name: r.name,
        options: r.options,
        storage: this.editor.extensionStorage[r.name],
        editor: e,
        type: st(r.name, this.schema)
      });
      i && t.push({
        name: r.name,
        addDecorations: i
      });
    }), this.decorationManager = new Yd({
      editor: e,
      entries: t
    }), this.decorationManager.plugin;
  }
  /**
  * Get all attributes from the extensions.
  * @returns An array of attributes
  */
  get attributes() {
    const n = li(this.extensions);
    return this.hasSchemaSpec ? Yl(n, this.schema) : n;
  }
  /**
  * Get all node views from the extensions.
  * @returns An object with all node views where the key is the node name and the value is the node view function
  */
  get nodeViews() {
    const { editor: n } = this, { nodeExtensions: e } = St(this.extensions);
    return Object.fromEntries(e.filter((t) => !!S(t, "addNodeView")).map((t) => {
      const r = this.attributes.filter((l) => l.type === t.name), i = S(t, "addNodeView", {
        name: t.name,
        options: t.options,
        storage: this.editor.extensionStorage[t.name],
        editor: n,
        type: K(t.name, this.schema)
      });
      if (!i) return [];
      const s = i();
      if (!s) return [];
      const o = (l, a, u, c, f) => {
        const h = Pn(l, r);
        return s({
          node: l,
          view: a,
          getPos: u,
          decorations: c,
          innerDecorations: f,
          editor: n,
          extension: t,
          HTMLAttributes: h
        });
      };
      return [t.name, o];
    }));
  }
  /**
  * Get the composed dispatchTransaction function from all extensions.
  * @param baseDispatch The base dispatch function (e.g. from the editor or user props)
  * @returns A composed dispatch function
  */
  dispatchTransaction(n) {
    const { editor: e } = this;
    return Vt([...this.extensions].reverse()).reduceRight((t, r) => {
      const i = {
        name: r.name,
        options: r.options,
        storage: this.editor.extensionStorage[r.name],
        editor: e,
        type: st(r.name, this.schema)
      }, s = S(r, "dispatchTransaction", i);
      return s ? (o) => {
        s.call(i, {
          transaction: o,
          next: t
        });
      } : t;
    }, n);
  }
  /**
  * Get the composed transformPastedHTML function from all extensions.
  * @param baseTransform The base transform function (e.g. from the editor props)
  * @returns A composed transform function that chains all extension transforms
  */
  transformPastedHTML(n) {
    const { editor: e } = this;
    return Vt([...this.extensions]).reduce((t, r) => {
      const i = {
        name: r.name,
        options: r.options,
        storage: this.editor.extensionStorage[r.name],
        editor: e,
        type: st(r.name, this.schema)
      }, s = S(r, "transformPastedHTML", i);
      return s ? (o, l) => {
        const a = t(o, l);
        return s.call(i, a);
      } : t;
    }, n || ((t) => t));
  }
  get markViews() {
    const { editor: n } = this, { markExtensions: e } = St(this.extensions);
    return Object.fromEntries(e.filter((t) => !!S(t, "addMarkView")).map((t) => {
      const r = this.attributes.filter((o) => o.type === t.name), i = S(t, "addMarkView", {
        name: t.name,
        options: t.options,
        storage: this.editor.extensionStorage[t.name],
        editor: n,
        type: Ee(t.name, this.schema)
      });
      if (!i) return [];
      const s = (o, l, a) => {
        const u = Pn(o, r);
        return i()({
          mark: o,
          view: l,
          inline: a,
          editor: n,
          extension: t,
          HTMLAttributes: u,
          updateAttributes: (c) => {
            rp(o, n, c);
          }
        });
      };
      return [t.name, s];
    }));
  }
  /**
  * Destroy the extension manager and clean up all extension references
  * to prevent memory leaks through parent/child extension chains.
  *
  * Walks each extension's full parent chain and nulls every forward
  * `parent.child → current` link where the parent still points to the
  * current node. This breaks the retention path from module-scope
  * singleton roots through deep extend() chains.
  *
  * Only ancestor `.child` links matching the current chain are cleared.
  * The `.parent` pointer on ancestors is never touched — extensions
  * may be shared across live editors, so their own backward references
  * and non-matching forward links must remain intact.
  */
  destroy() {
    var n;
    (n = this.decorationManager) === null || n === void 0 || n.destroy(), this.extensions.forEach((e) => {
      let t = e;
      for (; t.parent; ) {
        const r = t.parent;
        r.child === t && (r.child = null), t = r;
      }
    }), this.extensions = [], this.baseExtensions = [], this.decorationManager = null, this.schema = null, this.editor = null;
  }
  /**
  * Go through all extensions, create extension storages & setup marks
  * & bind editor event listener.
  */
  setupExtensions() {
    const n = this.extensions;
    this.editor.extensionStorage = Object.fromEntries(n.map((e) => [e.name, e.storage])), n.forEach((e) => {
      const t = {
        name: e.name,
        options: e.options,
        storage: this.editor.extensionStorage[e.name],
        editor: this.editor,
        type: st(e.name, this.schema)
      };
      if (e.type === "mark") {
        var r, i;
        (!((r = I(S(e, "keepOnSplit", t))) !== null && r !== void 0) || r) && this.splittableMarks.push(e.name), !((i = I(S(e, "clearable", t))) !== null && i !== void 0) || i || this.nonClearableMarks.push(e.name);
      }
      const s = S(e, "onBeforeCreate", t), o = S(e, "onCreate", t), l = S(e, "onUpdate", t), a = S(e, "onSelectionUpdate", t), u = S(e, "onTransaction", t), c = S(e, "onFocus", t), f = S(e, "onBlur", t), h = S(e, "onDestroy", t);
      s && this.editor.on("beforeCreate", s), o && this.editor.on("create", o), l && this.editor.on("update", l), a && this.editor.on("selectionUpdate", a), u && this.editor.on("transaction", u), c && this.editor.on("focus", c), f && this.editor.on("blur", f), h && this.editor.on("destroy", h);
    });
  }
};
Gn.resolve = Xl;
Gn.sort = Vt;
Gn.flatten = si;
var me = class ga extends ui {
  constructor(...e) {
    super(...e), this.type = "extension";
  }
  /**
  * Create a new Extension instance
  * @param config - Extension configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ga(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
const mp = me.create({
  name: "clipboardTextSerializer",
  addOptions() {
    return { blockSeparator: void 0 };
  },
  addProseMirrorPlugins() {
    return [new ne({
      key: new oe("clipboardTextSerializer"),
      props: { clipboardTextSerializer: () => {
        const { editor: n } = this, { state: e, schema: t } = n, { doc: r, selection: i } = e, s = ea(t), { blockSeparator: o } = this.options, l = {
          ...o !== void 0 ? { blockSeparator: o } : {},
          textSerializers: s
        };
        return [...i.ranges].sort((a, u) => a.$from.pos - u.$from.pos).map(({ $from: a, $to: u }) => Ql(r, {
          from: a.pos,
          to: u.pos
        }, l)).join(o ?? `

`);
      } }
    })];
  }
}), gp = me.create({
  name: "commands",
  addCommands() {
    return { ...zd };
  }
}), yp = me.create({
  name: "delete",
  onUpdate({ transaction: n, appendedTransactions: e }) {
    var t, r;
    const i = () => {
      var s, o, l;
      if ((s = (o = this.editor.options.coreExtensionOptions) === null || o === void 0 || (o = o.delete) === null || o === void 0 || (l = o.filterTransaction) === null || l === void 0 ? void 0 : l.call(o, n)) !== null && s !== void 0 ? s : n.getMeta("y-sync$")) return;
      const a = Wh(n.before, [n, ...e]);
      ta(a).forEach((c) => {
        a.mapping.mapResult(c.oldRange.from).deletedAfter && a.mapping.mapResult(c.oldRange.to).deletedBefore && a.before.nodesBetween(c.oldRange.from, c.oldRange.to, (f, h) => {
          const d = h + f.nodeSize - 2, p = c.oldRange.from <= h && d <= c.oldRange.to;
          this.editor.emit("delete", {
            type: "node",
            node: f,
            from: h,
            to: d,
            newFrom: a.mapping.map(h),
            newTo: a.mapping.map(d),
            deletedRange: c.oldRange,
            newRange: c.newRange,
            partial: !p,
            editor: this.editor,
            transaction: n,
            combinedTransform: a
          });
        });
      });
      const u = a.mapping;
      a.steps.forEach((c, f) => {
        if (c instanceof he) {
          var h, d;
          const p = u.slice(f).map(c.from, -1), m = u.slice(f).map(c.to), g = u.invert().map(p, -1), y = u.invert().map(m), w = p > 0 ? (h = a.doc.nodeAt(p - 1)) === null || h === void 0 ? void 0 : h.marks.some((M) => M.eq(c.mark)) : !1, b = (d = a.doc.nodeAt(m)) === null || d === void 0 ? void 0 : d.marks.some((M) => M.eq(c.mark));
          this.editor.emit("delete", {
            type: "mark",
            mark: c.mark,
            from: c.from,
            to: c.to,
            deletedRange: {
              from: g,
              to: y
            },
            newRange: {
              from: p,
              to: m
            },
            partial: !!(b || w),
            editor: this.editor,
            transaction: n,
            combinedTransform: a
          });
        }
      });
    };
    !((t = (r = this.editor.options.coreExtensionOptions) === null || r === void 0 || (r = r.delete) === null || r === void 0 ? void 0 : r.async) !== null && t !== void 0) || t ? setTimeout(i, 0) : i();
  }
}), kp = me.create({
  name: "drop",
  addProseMirrorPlugins() {
    return [new ne({
      key: new oe("tiptapDrop"),
      props: { handleDrop: (n, e, t, r) => {
        this.editor.emit("drop", {
          editor: this.editor,
          event: e,
          slice: t,
          moved: r
        });
      } }
    })];
  }
}), bp = me.create({
  name: "editable",
  addProseMirrorPlugins() {
    return [new ne({
      key: new oe("editable"),
      props: { editable: () => this.editor.options.editable }
    })];
  }
}), xp = new oe("focusEvents"), wp = me.create({
  name: "focusEvents",
  addProseMirrorPlugins() {
    const { editor: n } = this;
    return [new ne({
      key: xp,
      props: { handleDOMEvents: {
        focus: (e, t) => {
          n.isFocused = !0;
          const r = n.state.tr.setMeta("focus", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        },
        blur: (e, t) => {
          n.isFocused = !1;
          const r = n.state.tr.setMeta("blur", { event: t }).setMeta("addToHistory", !1);
          return e.dispatch(r), !1;
        }
      } }
    })];
  }
});
function Sp() {
  return new ne({
    key: new oe("androidDelete"),
    props: { handleDOMEvents: { input(n, e) {
      if (!Rr() || e.inputType !== "deleteContentBackward") return !1;
      const { domObserver: t } = n;
      return t.forceFlush(), t.flush(), !1;
    } } }
  });
}
function Cp(n) {
  const { empty: e, from: t, to: r } = n.selection;
  return e ? !1 : t === A.atStart(n.doc).from && r === A.atEnd(n.doc).to;
}
const Mp = me.create({
  name: "keymap",
  addKeyboardShortcuts() {
    const n = () => this.editor.commands.first(({ commands: o }) => [
      () => o.undoInputRule(),
      () => o.command(({ tr: l }) => {
        const { selection: a, doc: u } = l, { empty: c, $anchor: f } = a, { pos: h, parent: d } = f, p = f.parent.isTextblock && h > 0 ? l.doc.resolve(h - 1) : f, m = p.parent.type.spec.isolating, g = f.pos - f.parentOffset, y = m && p.parent.childCount === 1 ? g === f.pos : A.atStart(u).from === h;
        return !c || !d.type.isTextblock || d.textContent.length || !y || y && f.parent.type.name === "paragraph" ? !1 : o.clearNodes();
      }),
      () => o.deleteSelection(),
      () => o.joinBackward(),
      () => o.selectNodeBackward()
    ]), e = () => this.editor.commands.first(({ commands: o }) => [
      () => o.deleteSelection(),
      () => o.deleteCurrentNode(),
      () => o.joinForward(),
      () => o.selectNodeForward()
    ]), r = {
      Enter: () => this.editor.commands.first(({ commands: o }) => [
        () => o.newlineInCode(),
        () => o.createParagraphNear(),
        () => o.liftEmptyBlock(),
        () => o.splitBlock()
      ]),
      "Mod-Enter": () => this.editor.commands.exitCode(),
      Backspace: n,
      "Mod-Backspace": n,
      "Shift-Backspace": n,
      Delete: e,
      "Mod-Delete": e,
      "Mod-a": () => this.editor.commands.selectAll()
    }, i = { ...r }, s = {
      ...r,
      "Ctrl-h": n,
      "Alt-Backspace": n,
      "Ctrl-d": e,
      "Ctrl-Alt-Backspace": e,
      "Alt-Delete": e,
      "Alt-d": e,
      "Ctrl-a": () => this.editor.commands.selectTextblockStart(),
      "Ctrl-e": () => this.editor.commands.selectTextblockEnd()
    };
    return In() || Ul() ? s : i;
  },
  addProseMirrorPlugins() {
    return [Sp(), new ne({
      key: new oe("clearDocument"),
      appendTransaction: (n, e, t) => {
        if (n.some((a) => a.getMeta("composition"))) return;
        const r = n.some((a) => a.docChanged) && !e.doc.eq(t.doc), i = n.some((a) => a.getMeta("preventClearDocument"));
        if (!r || i || !Cp(e) || !ai(t.doc)) return;
        const s = t.tr, o = qn({
          state: t,
          transaction: s
        }), { commands: l } = new dt({
          editor: this.editor,
          state: o
        });
        if (l.clearNodes(), !(!s.steps.length && !t.storedMarks))
          return s.setStoredMarks(null);
      }
    })];
  }
}), vp = me.create({
  name: "paste",
  addProseMirrorPlugins() {
    return [new ne({
      key: new oe("tiptapPaste"),
      props: { handlePaste: (n, e, t) => {
        this.editor.emit("paste", {
          editor: this.editor,
          event: e,
          slice: t
        });
      } }
    })];
  }
}), Tp = me.create({
  name: "tabindex",
  addOptions() {
    return { value: void 0 };
  },
  addProseMirrorPlugins() {
    return [new ne({
      key: new oe("tabindex"),
      props: { attributes: () => {
        var n;
        return !this.editor.isEditable && this.options.value === void 0 ? {} : { tabindex: (n = this.options.value) !== null && n !== void 0 ? n : "0" };
      } }
    })];
  }
}), Ep = me.create({
  name: "textDirection",
  addOptions() {
    return { direction: void 0 };
  },
  addGlobalAttributes() {
    if (!this.options.direction) return [];
    const { nodeExtensions: n } = St(this.extensions);
    return [{
      types: n.filter((e) => e.name !== "text").map((e) => e.name),
      attributes: { dir: {
        default: this.options.direction,
        parseHTML: (e) => {
          const t = e.getAttribute("dir");
          return t && (t === "ltr" || t === "rtl" || t === "auto") ? t : this.options.direction;
        },
        renderHTML: (e) => e.dir ? { dir: e.dir } : {}
      } }
    }];
  },
  addProseMirrorPlugins() {
    return [new ne({
      key: new oe("textDirection"),
      props: { attributes: () => {
        const n = this.options.direction;
        return n ? { dir: n } : {};
      } }
    })];
  }
});
let Xs = !1;
function Np(n) {
  if (Xs) return;
  Xs = !0;
  let e;
  try {
    const t = F.fromJSON(n, {
      from: 0,
      to: 0
    });
    if (!od(t)) return;
    e = t.slice.content;
  } catch {
    return;
  }
  e instanceof k || console.warn("[tiptap warn]: prosemirror-model is loaded more than once. Wrapping and splitting nodes will fail. Deduplicate it in your lock file, or alias it to a single copy in your bundler.");
}
var Op = class Dt {
  get name() {
    return this.node.type.name;
  }
  constructor(e, t, r = !1, i = null) {
    this.currentNode = null, this.actualDepth = null, this.isBlock = r, this.resolvedPos = e, this.editor = t, this.currentNode = i;
  }
  get node() {
    return this.currentNode || this.resolvedPos.node();
  }
  get element() {
    return this.editor.view.domAtPos(this.pos).node;
  }
  get depth() {
    var e;
    return (e = this.actualDepth) !== null && e !== void 0 ? e : this.resolvedPos.depth;
  }
  get pos() {
    return this.resolvedPos.pos;
  }
  get content() {
    return this.node.content;
  }
  set content(e) {
    let t = this.from, r = this.to;
    if (this.isBlock) {
      if (this.content.size === 0) {
        console.error(`You can’t set content on a block node. Tried to set content on ${this.name} at ${this.pos}`);
        return;
      }
      t = this.from + 1, r = this.to - 1;
    }
    this.editor.commands.insertContentAt({
      from: t,
      to: r
    }, e);
  }
  get attributes() {
    return this.node.attrs;
  }
  get textContent() {
    return this.node.textContent;
  }
  get size() {
    return this.node.nodeSize;
  }
  get from() {
    return this.isBlock ? this.pos : this.resolvedPos.start(this.resolvedPos.depth);
  }
  get range() {
    return {
      from: this.from,
      to: this.to
    };
  }
  get to() {
    return this.isBlock ? this.pos + this.size : this.resolvedPos.end(this.resolvedPos.depth) + (this.node.isText ? 0 : 1);
  }
  get parent() {
    if (this.depth === 0) return null;
    const e = this.resolvedPos.start(this.resolvedPos.depth - 1), t = this.resolvedPos.doc.resolve(e);
    return new Dt(t, this.editor);
  }
  get before() {
    let e = this.resolvedPos.doc.resolve(this.from - (this.isBlock ? 1 : 2));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.from - 3)), new Dt(e, this.editor);
  }
  get after() {
    let e = this.resolvedPos.doc.resolve(this.to + (this.isBlock ? 2 : 1));
    return e.depth !== this.depth && (e = this.resolvedPos.doc.resolve(this.to + 3)), new Dt(e, this.editor);
  }
  get children() {
    const e = [];
    return this.node.content.forEach((t, r) => {
      const i = t.isBlock && !t.isTextblock, s = t.isAtom && !t.isText, o = t.isInline, l = this.pos + r + (s ? 0 : 1);
      if (l < 0 || l > this.resolvedPos.doc.nodeSize - 2) return;
      const a = this.resolvedPos.doc.resolve(l);
      if (!i && !o && a.depth <= this.depth) return;
      const u = new Dt(a, this.editor, i, i || o ? t : null);
      i && (u.actualDepth = this.depth + 1), e.push(u);
    }), e;
  }
  get firstChild() {
    return this.children[0] || null;
  }
  get lastChild() {
    const e = this.children;
    return e[e.length - 1] || null;
  }
  closest(e, t = {}) {
    let r = null, i = this.parent;
    for (; i && !r; ) {
      if (i.node.type.name === e)
        if (Object.keys(t).length > 0) {
          const s = i.node.attrs, o = Object.keys(t);
          for (let l = 0; l < o.length; l += 1) {
            const a = o[l];
            if (s[a] !== t[a]) break;
          }
        } else r = i;
      i = i.parent;
    }
    return r;
  }
  querySelector(e, t = {}) {
    return this.querySelectorAll(e, t, !0)[0] || null;
  }
  querySelectorAll(e, t = {}, r = !1) {
    let i = [];
    if (!this.children || this.children.length === 0) return i;
    const s = Object.keys(t);
    return this.children.forEach((o) => {
      r && i.length > 0 || (o.node.type.name === e && s.every((l) => t[l] === o.node.attrs[l]) && i.push(o), !(r && i.length > 0) && (i = i.concat(o.querySelectorAll(e, t, r))));
    }), i;
  }
  setAttribute(e) {
    const { tr: t } = this.editor.state;
    t.setNodeMarkup(this.from, void 0, {
      ...this.node.attrs,
      ...e
    }), this.editor.view.dispatch(t);
  }
};
const Ap = `.ProseMirror {
  position: relative;
}

.ProseMirror {
  word-wrap: break-word;
  white-space: pre-wrap;
  white-space: break-spaces;
  -webkit-font-variant-ligatures: none;
  font-variant-ligatures: none;
  font-feature-settings: "liga" 0; /* the above doesn't seem to work in Edge */
}

.ProseMirror [contenteditable="false"] {
  white-space: normal;
}

.ProseMirror [contenteditable="false"] [contenteditable="true"] {
  white-space: pre-wrap;
}

.ProseMirror pre {
  white-space: pre-wrap;
}

img.ProseMirror-separator {
  display: inline !important;
  border: none !important;
  margin: 0 !important;
  width: 0 !important;
  height: 0 !important;
}

.ProseMirror-gapcursor {
  display: none;
  pointer-events: none;
  position: absolute;
  margin: 0;
}

.ProseMirror-gapcursor:after {
  content: "";
  display: block;
  position: absolute;
  top: -2px;
  width: 20px;
  border-top: 1px solid black;
  animation: ProseMirror-cursor-blink 1.1s steps(2, start) infinite;
}

@keyframes ProseMirror-cursor-blink {
  to {
    visibility: hidden;
  }
}

.ProseMirror-hideselection *::selection {
  background: transparent;
}

.ProseMirror-hideselection *::-moz-selection {
  background: transparent;
}

.ProseMirror-hideselection * {
  caret-color: transparent;
}

.ProseMirror-focused .ProseMirror-gapcursor {
  display: block;
}`;
var Hm = class extends Ld {
  constructor(e = {}) {
    super(), this.css = null, this.className = "tiptap", this.editorView = null, this.isFocused = !1, this.destroyed = !1, this.isInitialized = !1, this.extensionStorage = {}, this.instanceId = Math.random().toString(36).slice(2, 9), this.hasWarnedStaleDecorationRead = !1, this.options = {
      element: typeof document < "u" ? document.createElement("div") : null,
      content: "",
      injectCSS: !0,
      injectNonce: void 0,
      extensions: [],
      autofocus: !1,
      editable: !0,
      textDirection: void 0,
      editorProps: {},
      parseOptions: {},
      coreExtensionOptions: {},
      enableInputRules: !0,
      enablePasteRules: !0,
      enableCoreExtensions: !0,
      enableContentCheck: !1,
      emitContentError: !1,
      onBeforeCreate: () => null,
      onCreate: () => null,
      onMount: () => null,
      onUnmount: () => null,
      onUpdate: () => null,
      onSelectionUpdate: () => null,
      onTransaction: () => null,
      onFocus: () => null,
      onBlur: () => null,
      onDestroy: () => null,
      onContentError: ({ error: r }) => {
        throw r;
      },
      onPaste: () => null,
      onDrop: () => null,
      onDelete: () => null,
      enableExtensionDispatchTransaction: !0
    }, this.isCapturingTransaction = !1, this.capturedTransaction = null, this.utils = {
      getUpdatedPosition: ld,
      createMappablePosition: ad
    }, this.setOptions(e), this.createExtensionManager(), this.createCommandManager(), this.createSchema(), this.on("beforeCreate", this.options.onBeforeCreate), this.emit("beforeCreate", { editor: this }), this.on("mount", this.options.onMount), this.on("unmount", this.options.onUnmount), this.on("contentError", this.options.onContentError), this.on("create", this.options.onCreate), this.on("update", this.options.onUpdate), this.on("selectionUpdate", this.options.onSelectionUpdate), this.on("transaction", this.options.onTransaction), this.on("focus", this.options.onFocus), this.on("blur", this.options.onBlur), this.on("destroy", this.options.onDestroy), this.on("drop", ({ event: r, slice: i, moved: s }) => this.options.onDrop(r, i, s)), this.on("paste", ({ event: r, slice: i }) => this.options.onPaste(r, i)), this.on("delete", this.options.onDelete);
    const t = this.createDoc();
    if (!this.editorState) {
      const r = Ar(t, this.options.autofocus);
      this.editorState = Me.create({
        doc: t,
        schema: this.schema,
        selection: r || void 0
      });
    }
    Np(this.schema), this.options.element && this.mount(this.options.element);
  }
  /**
  * Attach the editor to the DOM, creating a new editor view.
  */
  mount(e) {
    if (typeof document > "u") throw new Error("[tiptap error]: The editor cannot be mounted because there is no 'document' defined in this environment.");
    this.createView(e), this.emit("mount", { editor: this }), this.css && !document.head.contains(this.css) && document.head.appendChild(this.css), window.setTimeout(() => {
      this.isDestroyed || (this.options.autofocus !== !1 && this.options.autofocus !== null && this.commands.focus(this.options.autofocus), this.emit("create", { editor: this }), this.isInitialized = !0);
    }, 0);
  }
  /**
  * Remove the editor from the DOM, but still allow remounting at a different point in time
  */
  unmount() {
    if (this.editorView) {
      this.editorState = this.editorView.state;
      const e = this.editorView.dom;
      e?.editor && delete e.editor, this.editorView.destroy();
    }
    if (this.editorView = null, this.isInitialized = !1, this.css && !document.querySelectorAll(`.${this.className}`).length) try {
      typeof this.css.remove == "function" ? this.css.remove() : this.css.parentNode && this.css.parentNode.removeChild(this.css);
    } catch (e) {
      console.warn("Failed to remove CSS element:", e);
    }
    this.css = null, this.emit("unmount", { editor: this });
  }
  /**
  * Returns the editor storage.
  */
  get storage() {
    return this.extensionStorage;
  }
  /**
  * An object of all registered commands.
  */
  get commands() {
    return this.commandManager.commands;
  }
  /**
  * Create a command chain to call multiple commands at once.
  */
  chain() {
    return this.commandManager ? this.commandManager.chain() : dt.createFakeChain();
  }
  /**
  * Check if a command or a command chain can be executed. Without executing it.
  */
  can() {
    return this.commandManager ? this.commandManager.can() : dt.createFallbackCan();
  }
  /**
  * Inject CSS styles.
  */
  injectCSS() {
    this.options.injectCSS && typeof document < "u" && (this.css = Zd(Ap, this.options.injectNonce));
  }
  /**
  * Update editor options.
  *
  * @param options A list of options
  */
  setOptions(e = {}) {
    this.options = {
      ...this.options,
      ...e
    }, !(!this.editorView || !this.state || this.isDestroyed) && (this.options.editorProps && this.view.setProps({
      ...this.options.editorProps,
      attributes: this.getEditorViewAttributes()
    }), this.view.updateState(this.state));
  }
  /**
  * Update editable state of the editor.
  */
  setEditable(e, t = !0) {
    this.setOptions({ editable: e }), t && this.emit("update", {
      editor: this,
      transaction: this.state.tr,
      appendedTransactions: []
    });
  }
  /**
  * Returns whether the editor is editable.
  */
  get isEditable() {
    return this.options.editable && this.view && this.view.editable;
  }
  /**
  * Returns the editor view.
  */
  get view() {
    return this.editorView ? this.editorView : new Proxy({
      state: this.editorState,
      updateState: (e) => {
        this.editorState = e;
      },
      dispatch: (e) => {
        this.dispatchTransaction(e);
      },
      composing: !1,
      dragging: null,
      editable: !0,
      isDestroyed: !1
    }, { get: (e, t) => {
      if (this.editorView) return this.editorView[t];
      if (t === "state") return this.editorState;
      if (t in e) return Reflect.get(e, t);
      throw new Error(`[tiptap error]: The editor view is not available. Cannot access view['${t}']. The editor may not be mounted yet.`);
    } });
  }
  /**
  * Returns the editor state.
  */
  get state() {
    return aa && !this.hasWarnedStaleDecorationRead && Bd(this) && (this.hasWarnedStaleDecorationRead = !0, console.warn("[tiptap warn]: `editor.state` was read while decoration `create()` was running. It returns the pre-transaction document. Use the `state` argument passed to `create()` instead. Helpers like `editor.isActive()` read `editor.state` too, so pass `state` to their standalone versions instead of calling them on the editor.")), this.editorView && (this.editorState = this.view.state), this.editorState;
  }
  /**
  * Register a ProseMirror plugin.
  *
  * @param plugin A ProseMirror plugin
  * @param handlePlugins Control how to merge the plugin into the existing plugins.
  * @returns The new editor state
  */
  registerPlugin(e, t) {
    const r = Ir(t) ? t(e, [...this.state.plugins]) : [...this.state.plugins, e], i = this.state.reconfigure({ plugins: r });
    return this.view.updateState(i), i;
  }
  /**
  * Unregister a ProseMirror plugin.
  *
  * @param nameOrPluginKeyToRemove The plugins name
  * @returns The new editor state or undefined if the editor is destroyed
  */
  unregisterPlugin(e) {
    if (this.isDestroyed) return;
    const t = this.state.plugins;
    let r = t;
    if ([].concat(e).forEach((s) => {
      const o = typeof s == "string" ? `${s}$` : s.key;
      r = r.filter((l) => !l.key.startsWith(o));
    }), t.length === r.length) return;
    const i = this.state.reconfigure({ plugins: r });
    return this.view.updateState(i), i;
  }
  /**
  * Creates an extension manager.
  */
  createExtensionManager() {
    var e, t;
    const r = [...this.options.enableCoreExtensions ? [
      bp,
      mp.configure({ blockSeparator: (e = this.options.coreExtensionOptions) === null || e === void 0 || (e = e.clipboardTextSerializer) === null || e === void 0 ? void 0 : e.blockSeparator }),
      gp,
      wp,
      Mp,
      Tp.configure({ value: (t = this.options.coreExtensionOptions) === null || t === void 0 || (t = t.tabindex) === null || t === void 0 ? void 0 : t.value }),
      kp,
      vp,
      yp,
      Ep.configure({ direction: this.options.textDirection })
    ].filter((i) => typeof this.options.enableCoreExtensions == "object" ? this.options.enableCoreExtensions[i.name] !== !1 : !0) : [], ...this.options.extensions].filter((i) => [
      "extension",
      "node",
      "mark"
    ].includes(i?.type));
    this.extensionManager = new Gn(r, this);
  }
  /**
  * Creates an command manager.
  */
  createCommandManager() {
    this.commandManager = new dt({ editor: this });
  }
  /**
  * Creates a ProseMirror schema.
  */
  createSchema() {
    this.schema = this.extensionManager.schema;
  }
  /**
  * Creates the initial document.
  */
  createDoc() {
    let e;
    try {
      e = Dr(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: this.options.enableContentCheck });
    } catch (t) {
      if (!(t instanceof Error) || !["[tiptap error]: Invalid JSON content", "[tiptap error]: Invalid HTML content"].includes(t.message)) throw t;
      const r = Dr(this.options.content, this.schema, this.options.parseOptions, { errorOnInvalidContent: !1 });
      return this.editorState = Me.create({
        doc: r,
        schema: this.schema,
        selection: Ar(r, this.options.autofocus) || void 0
      }), this.emit("contentError", {
        editor: this,
        error: t,
        disableCollaboration: () => {
          "collaboration" in this.storage && typeof this.storage.collaboration == "object" && this.storage.collaboration && (this.storage.collaboration.isDisabled = !0), this.options.extensions = this.options.extensions.filter((i) => i.name !== "collaboration"), this.createExtensionManager();
        }
      }), this.editorState.doc;
    }
    return e;
  }
  /**
  * Returns the attributes for the editor element.
  * Merges the default `role="textbox"` with the attributes from `editorProps`,
  * so the role is kept no matter when the props are applied.
  */
  getEditorViewAttributes() {
    var e;
    const t = (e = this.options.editorProps) === null || e === void 0 ? void 0 : e.attributes;
    return Ir(t) ? (r) => ({
      role: "textbox",
      ...t(r)
    }) : {
      role: "textbox",
      ...t
    };
  }
  /**
  * Creates a ProseMirror view.
  */
  createView(e) {
    const { editorProps: t, enableExtensionDispatchTransaction: r } = this.options, i = t.dispatchTransaction || this.dispatchTransaction.bind(this), s = r ? this.extensionManager.dispatchTransaction(i) : i, o = t.transformPastedHTML, l = this.extensionManager.transformPastedHTML(o);
    this.editorView = new zl(e, {
      ...t,
      attributes: this.getEditorViewAttributes(),
      dispatchTransaction: s,
      transformPastedHTML: l,
      state: this.editorState,
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
    const a = this.state.reconfigure({ plugins: this.extensionManager.plugins });
    this.view.updateState(a), this.prependClass(), this.injectCSS();
    const u = this.view.dom;
    u.editor = this;
  }
  /**
  * Creates all node and mark views.
  */
  createNodeViews() {
    this.view.isDestroyed || this.view.setProps({
      markViews: this.extensionManager.markViews,
      nodeViews: this.extensionManager.nodeViews
    });
  }
  /**
  * Prepend class name to element.
  */
  prependClass() {
    this.view.dom.className = `${this.className} ${this.view.dom.className}`;
  }
  captureTransaction(e) {
    this.isCapturingTransaction = !0, e(), this.isCapturingTransaction = !1;
    const t = this.capturedTransaction;
    return this.capturedTransaction = null, t;
  }
  /**
  * The callback over which to send transactions (state updates) produced by the view.
  *
  * @param transaction An editor state transaction
  */
  dispatchTransaction(e) {
    if (this.view.isDestroyed) return;
    if (this.isCapturingTransaction) {
      if (!this.capturedTransaction) {
        this.capturedTransaction = e;
        return;
      }
      e.steps.forEach((c) => {
        var f;
        return (f = this.capturedTransaction) === null || f === void 0 ? void 0 : f.step(c);
      });
      return;
    }
    const { state: t, transactions: r } = this.state.applyTransaction(e), i = !this.state.selection.eq(t.selection), s = r.includes(e), o = this.state;
    if (this.emit("beforeTransaction", {
      editor: this,
      transaction: e,
      nextState: t
    }), !s) return;
    this.view.updateState(t), this.emit("transaction", {
      editor: this,
      transaction: e,
      appendedTransactions: r.slice(1)
    }), i && this.emit("selectionUpdate", {
      editor: this,
      transaction: e
    });
    const l = r.findLast((c) => c.getMeta("focus") || c.getMeta("blur")), a = l?.getMeta("focus"), u = l?.getMeta("blur");
    a && this.emit("focus", {
      editor: this,
      event: a.event,
      transaction: l
    }), u && this.emit("blur", {
      editor: this,
      event: u.event,
      transaction: l
    }), !(e.getMeta("preventUpdate") || !r.some((c) => c.docChanged) || o.doc.eq(t.doc)) && this.emit("update", {
      editor: this,
      transaction: e,
      appendedTransactions: r.slice(1)
    });
  }
  /**
  * Get attributes of the currently selected node or mark.
  */
  getAttributes(e) {
    return ed(this.state, e);
  }
  isActive(e, t) {
    const r = typeof e == "string" ? e : null, i = typeof e == "string" ? t : e;
    return id(this.state, r, i);
  }
  /**
  * Get the document as JSON.
  */
  getJSON() {
    return this.state.doc.toJSON();
  }
  /**
  * Get the document as HTML.
  */
  getHTML() {
    return oi(this.state.doc.content, this.schema);
  }
  /**
  * Get the document as text.
  */
  getText(e) {
    const { blockSeparator: t = `

`, textSerializers: r = {} } = e || {};
    return Xh(this.state.doc, {
      blockSeparator: t,
      textSerializers: {
        ...ea(this.schema),
        ...r
      }
    });
  }
  /**
  * Check if there is no content.
  */
  get isEmpty() {
    return ai(this.state.doc);
  }
  /**
  * Destroy the editor.
  */
  destroy() {
    this.destroyed || (this.destroyed = !0, this.emit("destroy"), this.unmount(), this.removeAllListeners(), this.extensionManager.destroy(), this.extensionManager = null, this.schema = null, this.commandManager = null, this.extensionStorage = {});
  }
  /**
  * Check if the editor is already destroyed.
  */
  get isDestroyed() {
    var e, t;
    return (e = (t = this.editorView) === null || t === void 0 ? void 0 : t.isDestroyed) !== null && e !== void 0 ? e : !0;
  }
  $node(e, t) {
    var r;
    return ((r = this.$doc) === null || r === void 0 ? void 0 : r.querySelector(e, t)) || null;
  }
  $nodes(e, t) {
    var r;
    return ((r = this.$doc) === null || r === void 0 ? void 0 : r.querySelectorAll(e, t)) || null;
  }
  $pos(e) {
    const t = this.state.doc.resolve(e), r = e > 0 && t.nodeAfter && !t.nodeAfter.isText && t.nodeAfter.isAtom ? t.nodeAfter : null;
    return new Op(t, this, !1, r);
  }
  get $doc() {
    return this.$pos(0);
  }
};
function qm(n) {
  return new Un({
    find: n.find,
    handler: ({ state: e, range: t, match: r }) => {
      const i = I(n.getAttributes, void 0, r);
      if (i === !1 || i === null) return null;
      const { tr: s } = e, o = r[r.length - 1], l = r[0];
      if (o) {
        const a = l.search(/\S/), u = t.from + l.indexOf(o), c = u + o.length;
        if (na(t.from, t.to, e.doc).filter((h) => h.mark.type.excluded.find((d) => d === n.type && d !== h.mark.type)).filter((h) => h.to > u).length) return null;
        c < t.to && s.delete(c, t.to), u > t.from && s.delete(t.from + a, u);
        const f = t.from + a + o.length;
        s.addMark(t.from + a, f, n.type.create(i || {})), s.removeStoredMark(n.type);
      }
    },
    undoable: n.undoable
  });
}
function Km(n) {
  return new Un({
    find: n.find,
    handler: ({ state: e, range: t, match: r }) => {
      const i = I(n.getAttributes, void 0, r) || {}, { tr: s } = e, o = t.from;
      let l = t.to;
      const a = n.type.create(i);
      if (r[1]) {
        let u = o + r[0].lastIndexOf(r[1]);
        if (u > l ? u = l : l = u + r[1].length, t.to - t.from < r[0].length) {
          const c = r[0][r[0].length - 1];
          s.insertText(c, o + r[0].length - 1);
        }
        s.replaceWith(u, l, a);
      } else if (r[0]) {
        const u = n.type.isInline ? o : o - 1;
        s.insert(u, n.type.create(i)).delete(s.mapping.map(o), s.mapping.map(l));
      }
      s.scrollIntoView();
    },
    undoable: n.undoable
  });
}
function Jm(n) {
  return new Un({
    find: n.find,
    handler: ({ state: e, range: t, match: r }) => {
      const i = e.doc.resolve(t.from), s = I(n.getAttributes, void 0, r) || {};
      if (!i.node(-1).canReplaceWith(i.index(-1), i.indexAfter(-1), n.type)) return null;
      e.tr.delete(t.from, t.to).setBlockType(t.from, t.from, n.type, s);
    },
    undoable: n.undoable
  });
}
function Um(n) {
  return new Un({
    find: n.find,
    handler: ({ state: e, range: t, match: r, chain: i }) => {
      const s = I(n.getAttributes, void 0, r) || {}, o = e.tr.delete(t.from, t.to), l = o.doc.resolve(t.from).blockRange(), a = l && Vr(l, n.type, s);
      if (!a) return null;
      if (o.wrap(l, a), n.keepMarks && n.editor) {
        const { selection: c, storedMarks: f } = e, { splittableMarks: h } = n.editor.extensionManager, d = f || c.$to.parentOffset && c.$from.marks();
        if (d) {
          const p = d.filter((m) => h.includes(m.type.name));
          o.ensureMarks(p);
        }
      }
      if (n.keepAttributes) {
        const c = n.type.name === "bulletList" || n.type.name === "orderedList" ? "listItem" : "taskList";
        i().updateAttributes(c, s).run();
      }
      const u = o.doc.resolve(t.from - 1).nodeBefore;
      u && u.type === n.type && We(o.doc, t.from - 1) && (!n.joinPredicate || n.joinPredicate(r, u)) && o.join(t.from - 1);
    },
    undoable: n.undoable
  });
}
const Rp = (n) => "touches" in n;
var Gm = class {
  /**
  * Creates a new ResizableNodeView instance.
  *
  * The constructor sets up the resize handles, applies initial sizing from
  * node attributes, and configures all resize behavior options.
  *
  * @param options - Configuration options for the resizable node view
  */
  constructor(n) {
    var e, t, r, i, s, o;
    this.directions = [
      "bottom-left",
      "bottom-right",
      "top-left",
      "top-right"
    ], this.minSize = {
      height: 8,
      width: 8
    }, this.preserveAspectRatio = !1, this.classNames = {
      container: "",
      wrapper: "",
      handle: "",
      resizing: ""
    }, this.initialWidth = 0, this.initialHeight = 0, this.aspectRatio = 1, this.isResizing = !1, this.activeHandle = null, this.startX = 0, this.startY = 0, this.startWidth = 0, this.startHeight = 0, this.isShiftKeyPressed = !1, this.lastEditableState = void 0, this.handleMap = /* @__PURE__ */ new Map(), this.handleEditorUpdate = () => {
      const l = this.editor.isEditable;
      l !== this.lastEditableState && (this.lastEditableState = l, l ? l && this.handleMap.size === 0 && this.attachHandles() : this.removeHandles());
    }, this.handleMouseMove = (l) => {
      if (!this.isResizing || !this.activeHandle) return;
      const a = l.clientX - this.startX, u = l.clientY - this.startY;
      this.handleResize(a, u);
    }, this.handleTouchMove = (l) => {
      if (!this.isResizing || !this.activeHandle) return;
      const a = l.touches[0];
      if (!a) return;
      const u = a.clientX - this.startX, c = a.clientY - this.startY;
      this.handleResize(u, c);
    }, this.handleMouseUp = () => {
      if (!this.isResizing) return;
      const l = this.element.offsetWidth, a = this.element.offsetHeight;
      this.onCommit(l, a), this.isResizing = !1, this.activeHandle = null, this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp);
    }, this.handleKeyDown = (l) => {
      l.key === "Shift" && (this.isShiftKeyPressed = !0);
    }, this.handleKeyUp = (l) => {
      l.key === "Shift" && (this.isShiftKeyPressed = !1);
    }, this.node = n.node, this.editor = n.editor, this.element = n.element, this.element.draggable = !1, this.contentElement = n.contentElement, this.getPos = n.getPos, this.onResize = n.onResize, this.onCommit = n.onCommit, this.onUpdate = n.onUpdate, !((e = n.options) === null || e === void 0) && e.min && (this.minSize = {
      ...this.minSize,
      ...n.options.min
    }), !((t = n.options) === null || t === void 0) && t.max && (this.maxSize = n.options.max), !(n == null || (r = n.options) === null || r === void 0) && r.directions && (this.directions = n.options.directions), !((i = n.options) === null || i === void 0) && i.preserveAspectRatio && (this.preserveAspectRatio = n.options.preserveAspectRatio), !((s = n.options) === null || s === void 0) && s.className && (this.classNames = {
      container: n.options.className.container || "",
      wrapper: n.options.className.wrapper || "",
      handle: n.options.className.handle || "",
      resizing: n.options.className.resizing || ""
    }), !((o = n.options) === null || o === void 0) && o.createCustomHandle && (this.createCustomHandle = n.options.createCustomHandle), this.wrapper = this.createWrapper(), this.container = this.createContainer(), this.applyInitialSize(), this.attachHandles(), this.editor.on("update", this.handleEditorUpdate);
  }
  /**
  * Returns the top-level DOM node that should be placed in the editor.
  *
  * This is required by the ProseMirror NodeView interface. The container
  * includes the wrapper, handles, and the actual content element.
  *
  * @returns The container element to be inserted into the editor
  */
  get dom() {
    return this.container;
  }
  get contentDOM() {
    var n;
    return (n = this.contentElement) !== null && n !== void 0 ? n : null;
  }
  /**
  * Called when the node's content or attributes change.
  *
  * Updates the internal node reference. If a custom `onUpdate` callback
  * was provided, it will be called to handle additional update logic.
  *
  * @param node - The new/updated node
  * @param decorations - Node decorations
  * @param innerDecorations - Inner decorations
  * @returns `false` if the node type has changed (requires full rebuild), otherwise the result of `onUpdate` or `true`
  */
  update(n, e, t) {
    return n.type !== this.node.type ? !1 : (this.node = n, this.onUpdate ? this.onUpdate(n, e, t) : !0);
  }
  /**
  * Cleanup method called when the node view is being removed.
  *
  * Removes all event listeners to prevent memory leaks. This is required
  * by the ProseMirror NodeView interface. If a resize is active when
  * destroy is called, it will be properly cancelled.
  */
  destroy() {
    this.isResizing && (this.container.dataset.resizeState = "false", this.classNames.resizing && this.container.classList.remove(this.classNames.resizing), document.removeEventListener("mousemove", this.handleMouseMove), document.removeEventListener("mouseup", this.handleMouseUp), document.removeEventListener("keydown", this.handleKeyDown), document.removeEventListener("keyup", this.handleKeyUp), this.isResizing = !1, this.activeHandle = null), this.editor.off("update", this.handleEditorUpdate), this.container.remove();
  }
  /**
  * Creates the outer container element.
  *
  * The container is the top-level element returned by the NodeView and
  * wraps the entire resizable node. It's set up with flexbox to handle
  * alignment and includes data attributes for styling and identification.
  *
  * @returns The container element
  */
  createContainer() {
    const n = document.createElement("div");
    return n.dataset.resizeContainer = "", n.dataset.node = this.node.type.name, n.style.display = this.node.type.isInline ? "inline-flex" : "flex", this.classNames.container && (n.className = this.classNames.container), n.appendChild(this.wrapper), n;
  }
  /**
  * Creates the wrapper element that contains the content and handles.
  *
  * The wrapper uses relative positioning so that resize handles can be
  * positioned absolutely within it. This is the direct parent of the
  * content element being made resizable.
  *
  * @returns The wrapper element
  */
  createWrapper() {
    const n = document.createElement("div");
    return n.style.position = "relative", n.style.display = "block", n.dataset.resizeWrapper = "", this.classNames.wrapper && (n.className = this.classNames.wrapper), n.appendChild(this.element), n;
  }
  /**
  * Creates a resize handle element for a specific direction.
  *
  * Each handle is absolutely positioned and includes a data attribute
  * identifying its direction for styling purposes.
  *
  * @param direction - The resize direction for this handle
  * @returns The handle element
  */
  createHandle(n) {
    const e = document.createElement("div");
    return e.dataset.resizeHandle = n, e.style.position = "absolute", this.classNames.handle && (e.className = this.classNames.handle), e;
  }
  /**
  * Positions a handle element according to its direction.
  *
  * Corner handles (e.g., 'top-left') are positioned at the intersection
  * of two edges. Edge handles (e.g., 'top') span the full width or height.
  *
  * @param handle - The handle element to position
  * @param direction - The direction determining the position
  */
  positionHandle(n, e) {
    const t = e.includes("top"), r = e.includes("bottom"), i = e.includes("left"), s = e.includes("right");
    t && (n.style.top = "0"), r && (n.style.bottom = "0"), i && (n.style.left = "0"), s && (n.style.right = "0"), (e === "top" || e === "bottom") && (n.style.left = "0", n.style.right = "0"), (e === "left" || e === "right") && (n.style.top = "0", n.style.bottom = "0");
  }
  /**
  * Creates and attaches all resize handles to the wrapper.
  *
  * Iterates through the configured directions, creates a handle for each,
  * positions it, attaches the mousedown listener, and appends it to the DOM.
  */
  attachHandles() {
    this.directions.forEach((n) => {
      let e;
      this.createCustomHandle ? e = this.createCustomHandle(n) : e = this.createHandle(n), e instanceof HTMLElement || (console.warn(`[ResizableNodeView] createCustomHandle("${n}") did not return an HTMLElement. Falling back to default handle.`), e = this.createHandle(n)), this.createCustomHandle || this.positionHandle(e, n), e.addEventListener("mousedown", (t) => this.handleResizeStart(t, n)), e.addEventListener("touchstart", (t) => this.handleResizeStart(t, n)), this.handleMap.set(n, e), this.wrapper.appendChild(e);
    });
  }
  /**
  * Removes all resize handles from the wrapper.
  *
  * Cleans up the handle map and removes each handle element from the DOM.
  */
  removeHandles() {
    this.handleMap.forEach((n) => n.remove()), this.handleMap.clear();
  }
  /**
  * Applies initial sizing from node attributes to the element.
  *
  * If width/height attributes exist on the node, they're applied to the element.
  * Otherwise, the element's natural/current dimensions are measured. The aspect
  * ratio is calculated for later use in aspect-ratio-preserving resizes.
  */
  applyInitialSize() {
    const n = this.node.attrs.width, e = this.node.attrs.height;
    n ? (this.element.style.width = `${n}px`, this.initialWidth = n) : this.initialWidth = this.element.offsetWidth, e ? (this.element.style.height = `${e}px`, this.initialHeight = e) : this.initialHeight = this.element.offsetHeight, this.initialWidth > 0 && this.initialHeight > 0 && (this.aspectRatio = this.initialWidth / this.initialHeight);
  }
  /**
  * Initiates a resize operation when a handle is clicked.
  *
  * Captures the starting mouse position and element dimensions, sets up
  * the resize state, adds the resizing class and state attribute, and
  * attaches document-level listeners for mouse movement and keyboard input.
  *
  * @param event - The mouse down event
  * @param direction - The direction of the handle being dragged
  */
  handleResizeStart(n, e) {
    n.preventDefault(), n.stopPropagation(), this.isResizing = !0, this.activeHandle = e, Rp(n) ? (this.startX = n.touches[0].clientX, this.startY = n.touches[0].clientY) : (this.startX = n.clientX, this.startY = n.clientY), this.startWidth = this.element.offsetWidth, this.startHeight = this.element.offsetHeight, this.startWidth > 0 && this.startHeight > 0 && (this.aspectRatio = this.startWidth / this.startHeight), this.getPos(), this.container.dataset.resizeState = "true", this.classNames.resizing && this.container.classList.add(this.classNames.resizing), document.addEventListener("mousemove", this.handleMouseMove), document.addEventListener("touchmove", this.handleTouchMove), document.addEventListener("mouseup", this.handleMouseUp), document.addEventListener("keydown", this.handleKeyDown), document.addEventListener("keyup", this.handleKeyUp);
  }
  handleResize(n, e) {
    if (!this.activeHandle) return;
    const t = this.preserveAspectRatio || this.isShiftKeyPressed, { width: r, height: i } = this.calculateNewDimensions(this.activeHandle, n, e), s = this.applyConstraints(r, i, t);
    this.element.style.width = `${s.width}px`, this.element.style.height = `${s.height}px`, this.onResize && this.onResize(s.width, s.height);
  }
  /**
  * Calculates new dimensions based on mouse delta and resize direction.
  *
  * Takes the starting dimensions and applies the mouse movement delta
  * according to the handle direction. For corner handles, both dimensions
  * are affected. For edge handles, only one dimension changes. If aspect
  * ratio should be preserved, delegates to applyAspectRatio.
  *
  * @param direction - The active resize handle direction
  * @param deltaX - Horizontal mouse movement since resize start
  * @param deltaY - Vertical mouse movement since resize start
  * @returns The calculated width and height
  */
  calculateNewDimensions(n, e, t) {
    let r = this.startWidth, i = this.startHeight;
    const s = n.includes("right"), o = n.includes("left"), l = n.includes("bottom"), a = n.includes("top");
    return s ? r = this.startWidth + e : o && (r = this.startWidth - e), l ? i = this.startHeight + t : a && (i = this.startHeight - t), (n === "right" || n === "left") && (r = this.startWidth + (s ? e : -e)), (n === "top" || n === "bottom") && (i = this.startHeight + (l ? t : -t)), this.preserveAspectRatio || this.isShiftKeyPressed ? this.applyAspectRatio(r, i, n) : {
      width: r,
      height: i
    };
  }
  /**
  * Applies min/max constraints to dimensions.
  *
  * When aspect ratio is NOT preserved, constraints are applied independently
  * to width and height. When aspect ratio IS preserved, constraints are
  * applied while maintaining the aspect ratio—if one dimension hits a limit,
  * the other is recalculated proportionally.
  *
  * This ensures that aspect ratio is never broken when constrained.
  *
  * @param width - The unconstrained width
  * @param height - The unconstrained height
  * @param preserveAspectRatio - Whether to maintain aspect ratio while constraining
  * @returns The constrained dimensions
  */
  applyConstraints(n, e, t) {
    var r, i;
    if (!t) {
      var s, o;
      let u = Math.max(this.minSize.width, n), c = Math.max(this.minSize.height, e);
      return !((s = this.maxSize) === null || s === void 0) && s.width && (u = Math.min(this.maxSize.width, u)), !((o = this.maxSize) === null || o === void 0) && o.height && (c = Math.min(this.maxSize.height, c)), {
        width: u,
        height: c
      };
    }
    let l = n, a = e;
    return l < this.minSize.width && (l = this.minSize.width, a = l / this.aspectRatio), a < this.minSize.height && (a = this.minSize.height, l = a * this.aspectRatio), !((r = this.maxSize) === null || r === void 0) && r.width && l > this.maxSize.width && (l = this.maxSize.width, a = l / this.aspectRatio), !((i = this.maxSize) === null || i === void 0) && i.height && a > this.maxSize.height && (a = this.maxSize.height, l = a * this.aspectRatio), {
      width: l,
      height: a
    };
  }
  /**
  * Adjusts dimensions to maintain the original aspect ratio.
  *
  * For horizontal handles (left/right), uses width as the primary dimension
  * and calculates height from it. For vertical handles (top/bottom), uses
  * height as primary and calculates width. For corner handles, uses width
  * as the primary dimension.
  *
  * @param width - The new width
  * @param height - The new height
  * @param direction - The active resize direction
  * @returns Dimensions adjusted to preserve aspect ratio
  */
  applyAspectRatio(n, e, t) {
    const r = t === "left" || t === "right", i = t === "top" || t === "bottom";
    return r ? {
      width: n,
      height: n / this.aspectRatio
    } : i ? {
      width: e * this.aspectRatio,
      height: e
    } : {
      width: n,
      height: n / this.aspectRatio
    };
  }
}, Ym = class ya extends ui {
  constructor(...e) {
    super(...e), this.type = "node";
  }
  /**
  * Create a new Node instance
  * @param config - Node configuration object or a function that returns a configuration object
  */
  static create(e = {}) {
    const t = typeof e == "function" ? e() : e;
    return new ya(t);
  }
  configure(e) {
    return super.configure(e);
  }
  extend(e) {
    const t = typeof e == "function" ? e() : e;
    return super.extend(t);
  }
};
function Zm(n) {
  return new up({
    find: n.find,
    handler: ({ state: e, range: t, match: r, pasteEvent: i }) => {
      const s = I(n.getAttributes, void 0, r, i);
      if (s === !1 || s === null) return null;
      const { tr: o } = e, l = r[r.length - 1], a = r[0];
      let u = t.to;
      if (l) {
        const c = a.search(/\S/), f = t.from + a.indexOf(l), h = f + l.length;
        if (na(t.from, t.to, e.doc).filter((d) => d.mark.type.excluded.find((p) => p === n.type && p !== d.mark.type)).filter((d) => d.to > f).length) return null;
        h < t.to && o.delete(h, t.to), f > t.from && o.delete(t.from + c, f), u = t.from + c + l.length, o.addMark(t.from + c, u, n.type.create(s || {})), r.index !== void 0 && r.input !== void 0 && r.index + r[0].length >= r.input.length || o.removeStoredMark(n.type);
      }
    }
  });
}
function fi() {
  return { async: !1, breaks: !1, extensions: null, gfm: !0, hooks: null, pedantic: !1, renderer: null, silent: !1, tokenizer: null, walkTokens: null };
}
var nt = fi();
function ka(n) {
  nt = n;
}
var He = { exec: () => null };
function R(n, e = "") {
  let t = typeof n == "string" ? n : n.source, r = { replace: (i, s) => {
    let o = typeof s == "string" ? s : s.source;
    return o = o.replace(Q.caret, "$1"), t = t.replace(i, o), r;
  }, getRegex: () => new RegExp(t, e) };
  return r;
}
var Dp = (() => {
  try {
    return !!new RegExp("(?<=1)(?<!1)");
  } catch {
    return !1;
  }
})(), Q = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] +\S/, listReplaceTask: /^\[[ xX]\] +/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (n) => new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (n) => new RegExp(`^ {0,${Math.min(3, n - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (n) => new RegExp(`^ {0,${Math.min(3, n - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (n) => new RegExp(`^ {0,${Math.min(3, n - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (n) => new RegExp(`^ {0,${Math.min(3, n - 1)}}#`), htmlBeginRegex: (n) => new RegExp(`^ {0,${Math.min(3, n - 1)}}<(?:[a-z].*>|!--)`, "i"), blockquoteBeginRegex: (n) => new RegExp(`^ {0,${Math.min(3, n - 1)}}>`) }, Ip = /^(?:[ \t]*(?:\n|$))+/, Pp = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, zp = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, tn = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, $p = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, hi = / {0,3}(?:[*+-]|\d{1,9}[.)])/, ba = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, xa = R(ba).replace(/bull/g, hi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), Bp = R(ba).replace(/bull/g, hi).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), di = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, Lp = /^[^\n]+/, pi = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/, Fp = R(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", pi).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Vp = R(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, hi).getRegex(), Yn = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", mi = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Wp = R("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", mi).replace("tag", Yn).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), wa = R(di).replace("hr", tn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Yn).getRegex(), jp = R(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", wa).getRegex(), gi = { blockquote: jp, code: Pp, def: Fp, fences: zp, heading: $p, hr: tn, html: Wp, lheading: xa, list: Vp, newline: Ip, paragraph: wa, table: He, text: Lp }, Qs = R("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", tn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Yn).getRegex(), Hp = { ...gi, lheading: Bp, table: Qs, paragraph: R(di).replace("hr", tn).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Qs).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", Yn).getRegex() }, _p = { ...gi, html: R(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", mi).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: He, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: R(di).replace("hr", tn).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", xa).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() }, qp = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Kp = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Sa = /^( {2,}|\\)\n(?!\s*$)/, Jp = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, Zn = /[\p{P}\p{S}]/u, yi = /[\s\p{P}\p{S}]/u, Ca = /[^\s\p{P}\p{S}]/u, Up = R(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, yi).getRegex(), Ma = /(?!~)[\p{P}\p{S}]/u, Gp = /(?!~)[\s\p{P}\p{S}]/u, Yp = /(?:[^\s\p{P}\p{S}]|~)/u, va = /(?![*_])[\p{P}\p{S}]/u, Zp = /(?![*_])[\s\p{P}\p{S}]/u, Xp = /(?:[^\s\p{P}\p{S}]|[*_])/u, Qp = R(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Dp ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex(), Ta = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, em = R(Ta, "u").replace(/punct/g, Zn).getRegex(), tm = R(Ta, "u").replace(/punct/g, Ma).getRegex(), Ea = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", nm = R(Ea, "gu").replace(/notPunctSpace/g, Ca).replace(/punctSpace/g, yi).replace(/punct/g, Zn).getRegex(), rm = R(Ea, "gu").replace(/notPunctSpace/g, Yp).replace(/punctSpace/g, Gp).replace(/punct/g, Ma).getRegex(), im = R("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, Ca).replace(/punctSpace/g, yi).replace(/punct/g, Zn).getRegex(), sm = R(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, va).getRegex(), om = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)", lm = R(om, "gu").replace(/notPunctSpace/g, Xp).replace(/punctSpace/g, Zp).replace(/punct/g, va).getRegex(), am = R(/\\(punct)/, "gu").replace(/punct/g, Zn).getRegex(), cm = R(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), um = R(mi).replace("(?:-->|$)", "-->").getRegex(), fm = R("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", um).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), zn = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/, hm = R(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", zn).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Na = R(/^!?\[(label)\]\[(ref)\]/).replace("label", zn).replace("ref", pi).getRegex(), Oa = R(/^!?\[(ref)\](?:\[\])?/).replace("ref", pi).getRegex(), dm = R("reflink|nolink(?!\\()", "g").replace("reflink", Na).replace("nolink", Oa).getRegex(), eo = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/, ki = { _backpedal: He, anyPunctuation: am, autolink: cm, blockSkip: Qp, br: Sa, code: Kp, del: He, delLDelim: He, delRDelim: He, emStrongLDelim: em, emStrongRDelimAst: nm, emStrongRDelimUnd: im, escape: qp, link: hm, nolink: Oa, punctuation: Up, reflink: Na, reflinkSearch: dm, tag: fm, text: Jp, url: He }, pm = { ...ki, link: R(/^!?\[(label)\]\((.*?)\)/).replace("label", zn).getRegex(), reflink: R(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", zn).getRegex() }, zr = { ...ki, emStrongRDelimAst: rm, emStrongLDelim: tm, delLDelim: sm, delRDelim: lm, url: R(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", eo).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: R(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", eo).getRegex() }, mm = { ...zr, br: R(Sa).replace("{2,}", "*").getRegex(), text: R(zr.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() }, mn = { normal: gi, gfm: Hp, pedantic: _p }, Et = { normal: ki, gfm: zr, breaks: mm, pedantic: pm }, gm = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }, to = (n) => gm[n];
function Ce(n, e) {
  if (e) {
    if (Q.escapeTest.test(n)) return n.replace(Q.escapeReplace, to);
  } else if (Q.escapeTestNoEncode.test(n)) return n.replace(Q.escapeReplaceNoEncode, to);
  return n;
}
function no(n) {
  try {
    n = encodeURI(n).replace(Q.percentDecode, "%");
  } catch {
    return null;
  }
  return n;
}
function ro(n, e) {
  let t = n.replace(Q.findPipe, (s, o, l) => {
    let a = !1, u = o;
    for (; --u >= 0 && l[u] === "\\"; ) a = !a;
    return a ? "|" : " |";
  }), r = t.split(Q.splitPipe), i = 0;
  if (r[0].trim() || r.shift(), r.length > 0 && !r.at(-1)?.trim() && r.pop(), e) if (r.length > e) r.splice(e);
  else for (; r.length < e; ) r.push("");
  for (; i < r.length; i++) r[i] = r[i].trim().replace(Q.slashPipe, "|");
  return r;
}
function Nt(n, e, t) {
  let r = n.length;
  if (r === 0) return "";
  let i = 0;
  for (; i < r && n.charAt(r - i - 1) === e; )
    i++;
  return n.slice(0, r - i);
}
function ym(n, e) {
  if (n.indexOf(e[1]) === -1) return -1;
  let t = 0;
  for (let r = 0; r < n.length; r++) if (n[r] === "\\") r++;
  else if (n[r] === e[0]) t++;
  else if (n[r] === e[1] && (t--, t < 0)) return r;
  return t > 0 ? -2 : -1;
}
function km(n, e = 0) {
  let t = e, r = "";
  for (let i of n) if (i === "	") {
    let s = 4 - t % 4;
    r += " ".repeat(s), t += s;
  } else r += i, t++;
  return r;
}
function io(n, e, t, r, i) {
  let s = e.href, o = e.title || null, l = n[1].replace(i.other.outputLinkReplace, "$1");
  r.state.inLink = !0;
  let a = { type: n[0].charAt(0) === "!" ? "image" : "link", raw: t, href: s, title: o, text: l, tokens: r.inlineTokens(l) };
  return r.state.inLink = !1, a;
}
function bm(n, e, t) {
  let r = n.match(t.other.indentCodeCompensation);
  if (r === null) return e;
  let i = r[1];
  return e.split(`
`).map((s) => {
    let o = s.match(t.other.beginningSpace);
    if (o === null) return s;
    let [l] = o;
    return l.length >= i.length ? s.slice(i.length) : s;
  }).join(`
`);
}
var $n = class {
  options;
  rules;
  lexer;
  constructor(n) {
    this.options = n || nt;
  }
  space(n) {
    let e = this.rules.block.newline.exec(n);
    if (e && e[0].length > 0) return { type: "space", raw: e[0] };
  }
  code(n) {
    let e = this.rules.block.code.exec(n);
    if (e) {
      let t = e[0].replace(this.rules.other.codeRemoveIndent, "");
      return { type: "code", raw: e[0], codeBlockStyle: "indented", text: this.options.pedantic ? t : Nt(t, `
`) };
    }
  }
  fences(n) {
    let e = this.rules.block.fences.exec(n);
    if (e) {
      let t = e[0], r = bm(t, e[3] || "", this.rules);
      return { type: "code", raw: t, lang: e[2] ? e[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : e[2], text: r };
    }
  }
  heading(n) {
    let e = this.rules.block.heading.exec(n);
    if (e) {
      let t = e[2].trim();
      if (this.rules.other.endingHash.test(t)) {
        let r = Nt(t, "#");
        (this.options.pedantic || !r || this.rules.other.endingSpaceChar.test(r)) && (t = r.trim());
      }
      return { type: "heading", raw: e[0], depth: e[1].length, text: t, tokens: this.lexer.inline(t) };
    }
  }
  hr(n) {
    let e = this.rules.block.hr.exec(n);
    if (e) return { type: "hr", raw: Nt(e[0], `
`) };
  }
  blockquote(n) {
    let e = this.rules.block.blockquote.exec(n);
    if (e) {
      let t = Nt(e[0], `
`).split(`
`), r = "", i = "", s = [];
      for (; t.length > 0; ) {
        let o = !1, l = [], a;
        for (a = 0; a < t.length; a++) if (this.rules.other.blockquoteStart.test(t[a])) l.push(t[a]), o = !0;
        else if (!o) l.push(t[a]);
        else break;
        t = t.slice(a);
        let u = l.join(`
`), c = u.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        r = r ? `${r}
${u}` : u, i = i ? `${i}
${c}` : c;
        let f = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(c, s, !0), this.lexer.state.top = f, t.length === 0) break;
        let h = s.at(-1);
        if (h?.type === "code") break;
        if (h?.type === "blockquote") {
          let d = h, p = d.raw + `
` + t.join(`
`), m = this.blockquote(p);
          s[s.length - 1] = m, r = r.substring(0, r.length - d.raw.length) + m.raw, i = i.substring(0, i.length - d.text.length) + m.text;
          break;
        } else if (h?.type === "list") {
          let d = h, p = d.raw + `
` + t.join(`
`), m = this.list(p);
          s[s.length - 1] = m, r = r.substring(0, r.length - h.raw.length) + m.raw, i = i.substring(0, i.length - d.raw.length) + m.raw, t = p.substring(s.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return { type: "blockquote", raw: r, tokens: s, text: i };
    }
  }
  list(n) {
    let e = this.rules.block.list.exec(n);
    if (e) {
      let t = e[1].trim(), r = t.length > 1, i = { type: "list", raw: "", ordered: r, start: r ? +t.slice(0, -1) : "", loose: !1, items: [] };
      t = r ? `\\d{1,9}\\${t.slice(-1)}` : `\\${t}`, this.options.pedantic && (t = r ? t : "[*+-]");
      let s = this.rules.other.listItemRegex(t), o = !1;
      for (; n; ) {
        let a = !1, u = "", c = "";
        if (!(e = s.exec(n)) || this.rules.block.hr.test(n)) break;
        u = e[0], n = n.substring(u.length);
        let f = km(e[2].split(`
`, 1)[0], e[1].length), h = n.split(`
`, 1)[0], d = !f.trim(), p = 0;
        if (this.options.pedantic ? (p = 2, c = f.trimStart()) : d ? p = e[1].length + 1 : (p = f.search(this.rules.other.nonSpaceChar), p = p > 4 ? 1 : p, c = f.slice(p), p += e[1].length), d && this.rules.other.blankLine.test(h) && (u += h + `
`, n = n.substring(h.length + 1), a = !0), !a) {
          let m = this.rules.other.nextBulletRegex(p), g = this.rules.other.hrRegex(p), y = this.rules.other.fencesBeginRegex(p), w = this.rules.other.headingBeginRegex(p), b = this.rules.other.htmlBeginRegex(p), M = this.rules.other.blockquoteBeginRegex(p);
          for (; n; ) {
            let O = n.split(`
`, 1)[0], $;
            if (h = O, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), $ = h) : $ = h.replace(this.rules.other.tabCharGlobal, "    "), y.test(h) || w.test(h) || b.test(h) || M.test(h) || m.test(h) || g.test(h)) break;
            if ($.search(this.rules.other.nonSpaceChar) >= p || !h.trim()) c += `
` + $.slice(p);
            else {
              if (d || f.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || y.test(f) || w.test(f) || g.test(f)) break;
              c += `
` + h;
            }
            d = !h.trim(), u += O + `
`, n = n.substring(O.length + 1), f = $.slice(p);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(u) && (o = !0)), i.items.push({ type: "list_item", raw: u, task: !!this.options.gfm && this.rules.other.listIsTask.test(c), loose: !1, text: c, tokens: [] }), i.raw += u;
      }
      let l = i.items.at(-1);
      if (l) l.raw = l.raw.trimEnd(), l.text = l.text.trimEnd();
      else return;
      i.raw = i.raw.trimEnd();
      for (let a of i.items) {
        if (this.lexer.state.top = !1, a.tokens = this.lexer.blockTokens(a.text, []), a.task) {
          if (a.text = a.text.replace(this.rules.other.listReplaceTask, ""), a.tokens[0]?.type === "text" || a.tokens[0]?.type === "paragraph") {
            a.tokens[0].raw = a.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), a.tokens[0].text = a.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
            for (let c = this.lexer.inlineQueue.length - 1; c >= 0; c--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[c].src)) {
              this.lexer.inlineQueue[c].src = this.lexer.inlineQueue[c].src.replace(this.rules.other.listReplaceTask, "");
              break;
            }
          }
          let u = this.rules.other.listTaskCheckbox.exec(a.raw);
          if (u) {
            let c = { type: "checkbox", raw: u[0] + " ", checked: u[0] !== "[ ]" };
            a.checked = c.checked, i.loose ? a.tokens[0] && ["paragraph", "text"].includes(a.tokens[0].type) && "tokens" in a.tokens[0] && a.tokens[0].tokens ? (a.tokens[0].raw = c.raw + a.tokens[0].raw, a.tokens[0].text = c.raw + a.tokens[0].text, a.tokens[0].tokens.unshift(c)) : a.tokens.unshift({ type: "paragraph", raw: c.raw, text: c.raw, tokens: [c] }) : a.tokens.unshift(c);
          }
        }
        if (!i.loose) {
          let u = a.tokens.filter((f) => f.type === "space"), c = u.length > 0 && u.some((f) => this.rules.other.anyLine.test(f.raw));
          i.loose = c;
        }
      }
      if (i.loose) for (let a of i.items) {
        a.loose = !0;
        for (let u of a.tokens) u.type === "text" && (u.type = "paragraph");
      }
      return i;
    }
  }
  html(n) {
    let e = this.rules.block.html.exec(n);
    if (e) return { type: "html", block: !0, raw: e[0], pre: e[1] === "pre" || e[1] === "script" || e[1] === "style", text: e[0] };
  }
  def(n) {
    let e = this.rules.block.def.exec(n);
    if (e) {
      let t = e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r = e[2] ? e[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = e[3] ? e[3].substring(1, e[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : e[3];
      return { type: "def", tag: t, raw: e[0], href: r, title: i };
    }
  }
  table(n) {
    let e = this.rules.block.table.exec(n);
    if (!e || !this.rules.other.tableDelimiter.test(e[2])) return;
    let t = ro(e[1]), r = e[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = e[3]?.trim() ? e[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], s = { type: "table", raw: e[0], header: [], align: [], rows: [] };
    if (t.length === r.length) {
      for (let o of r) this.rules.other.tableAlignRight.test(o) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(o) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(o) ? s.align.push("left") : s.align.push(null);
      for (let o = 0; o < t.length; o++) s.header.push({ text: t[o], tokens: this.lexer.inline(t[o]), header: !0, align: s.align[o] });
      for (let o of i) s.rows.push(ro(o, s.header.length).map((l, a) => ({ text: l, tokens: this.lexer.inline(l), header: !1, align: s.align[a] })));
      return s;
    }
  }
  lheading(n) {
    let e = this.rules.block.lheading.exec(n);
    if (e) return { type: "heading", raw: e[0], depth: e[2].charAt(0) === "=" ? 1 : 2, text: e[1], tokens: this.lexer.inline(e[1]) };
  }
  paragraph(n) {
    let e = this.rules.block.paragraph.exec(n);
    if (e) {
      let t = e[1].charAt(e[1].length - 1) === `
` ? e[1].slice(0, -1) : e[1];
      return { type: "paragraph", raw: e[0], text: t, tokens: this.lexer.inline(t) };
    }
  }
  text(n) {
    let e = this.rules.block.text.exec(n);
    if (e) return { type: "text", raw: e[0], text: e[0], tokens: this.lexer.inline(e[0]) };
  }
  escape(n) {
    let e = this.rules.inline.escape.exec(n);
    if (e) return { type: "escape", raw: e[0], text: e[1] };
  }
  tag(n) {
    let e = this.rules.inline.tag.exec(n);
    if (e) return !this.lexer.state.inLink && this.rules.other.startATag.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(e[0]) && (this.lexer.state.inRawBlock = !1), { type: "html", raw: e[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: !1, text: e[0] };
  }
  link(n) {
    let e = this.rules.inline.link.exec(n);
    if (e) {
      let t = e[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(t)) {
        if (!this.rules.other.endAngleBracket.test(t)) return;
        let s = Nt(t.slice(0, -1), "\\");
        if ((t.length - s.length) % 2 === 0) return;
      } else {
        let s = ym(e[2], "()");
        if (s === -2) return;
        if (s > -1) {
          let o = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + s;
          e[2] = e[2].substring(0, s), e[0] = e[0].substring(0, o).trim(), e[3] = "";
        }
      }
      let r = e[2], i = "";
      if (this.options.pedantic) {
        let s = this.rules.other.pedanticHrefTitle.exec(r);
        s && (r = s[1], i = s[3]);
      } else i = e[3] ? e[3].slice(1, -1) : "";
      return r = r.trim(), this.rules.other.startAngleBracket.test(r) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(t) ? r = r.slice(1) : r = r.slice(1, -1)), io(e, { href: r && r.replace(this.rules.inline.anyPunctuation, "$1"), title: i && i.replace(this.rules.inline.anyPunctuation, "$1") }, e[0], this.lexer, this.rules);
    }
  }
  reflink(n, e) {
    let t;
    if ((t = this.rules.inline.reflink.exec(n)) || (t = this.rules.inline.nolink.exec(n))) {
      let r = (t[2] || t[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = e[r.toLowerCase()];
      if (!i) {
        let s = t[0].charAt(0);
        return { type: "text", raw: s, text: s };
      }
      return io(t, i, t[0], this.lexer, this.rules);
    }
  }
  emStrong(n, e, t = "") {
    let r = this.rules.inline.emStrongLDelim.exec(n);
    if (!(!r || r[3] && t.match(this.rules.other.unicodeAlphaNumeric)) && (!(r[1] || r[2]) || !t || this.rules.inline.punctuation.exec(t))) {
      let i = [...r[0]].length - 1, s, o, l = i, a = 0, u = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (u.lastIndex = 0, e = e.slice(-1 * n.length + i); (r = u.exec(e)) != null; ) {
        if (s = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !s) continue;
        if (o = [...s].length, r[3] || r[4]) {
          l += o;
          continue;
        } else if ((r[5] || r[6]) && i % 3 && !((i + o) % 3)) {
          a += o;
          continue;
        }
        if (l -= o, l > 0) continue;
        o = Math.min(o, o + l + a);
        let c = [...r[0]][0].length, f = n.slice(0, i + r.index + c + o);
        if (Math.min(i, o) % 2) {
          let d = f.slice(1, -1);
          return { type: "em", raw: f, text: d, tokens: this.lexer.inlineTokens(d) };
        }
        let h = f.slice(2, -2);
        return { type: "strong", raw: f, text: h, tokens: this.lexer.inlineTokens(h) };
      }
    }
  }
  codespan(n) {
    let e = this.rules.inline.code.exec(n);
    if (e) {
      let t = e[2].replace(this.rules.other.newLineCharGlobal, " "), r = this.rules.other.nonSpaceChar.test(t), i = this.rules.other.startingSpaceChar.test(t) && this.rules.other.endingSpaceChar.test(t);
      return r && i && (t = t.substring(1, t.length - 1)), { type: "codespan", raw: e[0], text: t };
    }
  }
  br(n) {
    let e = this.rules.inline.br.exec(n);
    if (e) return { type: "br", raw: e[0] };
  }
  del(n, e, t = "") {
    let r = this.rules.inline.delLDelim.exec(n);
    if (r && (!r[1] || !t || this.rules.inline.punctuation.exec(t))) {
      let i = [...r[0]].length - 1, s, o, l = i, a = this.rules.inline.delRDelim;
      for (a.lastIndex = 0, e = e.slice(-1 * n.length + i); (r = a.exec(e)) != null; ) {
        if (s = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !s || (o = [...s].length, o !== i)) continue;
        if (r[3] || r[4]) {
          l += o;
          continue;
        }
        if (l -= o, l > 0) continue;
        o = Math.min(o, o + l);
        let u = [...r[0]][0].length, c = n.slice(0, i + r.index + u + o), f = c.slice(i, -i);
        return { type: "del", raw: c, text: f, tokens: this.lexer.inlineTokens(f) };
      }
    }
  }
  autolink(n) {
    let e = this.rules.inline.autolink.exec(n);
    if (e) {
      let t, r;
      return e[2] === "@" ? (t = e[1], r = "mailto:" + t) : (t = e[1], r = t), { type: "link", raw: e[0], text: t, href: r, tokens: [{ type: "text", raw: t, text: t }] };
    }
  }
  url(n) {
    let e;
    if (e = this.rules.inline.url.exec(n)) {
      let t, r;
      if (e[2] === "@") t = e[0], r = "mailto:" + t;
      else {
        let i;
        do
          i = e[0], e[0] = this.rules.inline._backpedal.exec(e[0])?.[0] ?? "";
        while (i !== e[0]);
        t = e[0], e[1] === "www." ? r = "http://" + e[0] : r = e[0];
      }
      return { type: "link", raw: e[0], text: t, href: r, tokens: [{ type: "text", raw: t, text: t }] };
    }
  }
  inlineText(n) {
    let e = this.rules.inline.text.exec(n);
    if (e) {
      let t = this.lexer.state.inRawBlock;
      return { type: "text", raw: e[0], text: e[0], escaped: t };
    }
  }
}, ce = class $r {
  tokens;
  options;
  state;
  inlineQueue;
  tokenizer;
  constructor(e) {
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || nt, this.options.tokenizer = this.options.tokenizer || new $n(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: !1, inRawBlock: !1, top: !0 };
    let t = { other: Q, block: mn.normal, inline: Et.normal };
    this.options.pedantic ? (t.block = mn.pedantic, t.inline = Et.pedantic) : this.options.gfm && (t.block = mn.gfm, this.options.breaks ? t.inline = Et.breaks : t.inline = Et.gfm), this.tokenizer.rules = t;
  }
  static get rules() {
    return { block: mn, inline: Et };
  }
  static lex(e, t) {
    return new $r(t).lex(e);
  }
  static lexInline(e, t) {
    return new $r(t).inlineTokens(e);
  }
  lex(e) {
    e = e.replace(Q.carriageReturn, `
`), this.blockTokens(e, this.tokens);
    for (let t = 0; t < this.inlineQueue.length; t++) {
      let r = this.inlineQueue[t];
      this.inlineTokens(r.src, r.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, t = [], r = !1) {
    for (this.options.pedantic && (e = e.replace(Q.tabCharGlobal, "    ").replace(Q.spaceLine, "")); e; ) {
      let i;
      if (this.options.extensions?.block?.some((o) => (i = o.call({ lexer: this }, e, t)) ? (e = e.substring(i.raw.length), t.push(i), !0) : !1)) continue;
      if (i = this.tokenizer.space(e)) {
        e = e.substring(i.raw.length);
        let o = t.at(-1);
        i.raw.length === 1 && o !== void 0 ? o.raw += `
` : t.push(i);
        continue;
      }
      if (i = this.tokenizer.code(e)) {
        e = e.substring(i.raw.length);
        let o = t.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + i.raw, o.text += `
` + i.text, this.inlineQueue.at(-1).src = o.text) : t.push(i);
        continue;
      }
      if (i = this.tokenizer.fences(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.heading(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.hr(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.blockquote(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.list(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.html(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.def(e)) {
        e = e.substring(i.raw.length);
        let o = t.at(-1);
        o?.type === "paragraph" || o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + i.raw, o.text += `
` + i.raw, this.inlineQueue.at(-1).src = o.text) : this.tokens.links[i.tag] || (this.tokens.links[i.tag] = { href: i.href, title: i.title }, t.push(i));
        continue;
      }
      if (i = this.tokenizer.table(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      if (i = this.tokenizer.lheading(e)) {
        e = e.substring(i.raw.length), t.push(i);
        continue;
      }
      let s = e;
      if (this.options.extensions?.startBlock) {
        let o = 1 / 0, l = e.slice(1), a;
        this.options.extensions.startBlock.forEach((u) => {
          a = u.call({ lexer: this }, l), typeof a == "number" && a >= 0 && (o = Math.min(o, a));
        }), o < 1 / 0 && o >= 0 && (s = e.substring(0, o + 1));
      }
      if (this.state.top && (i = this.tokenizer.paragraph(s))) {
        let o = t.at(-1);
        r && o?.type === "paragraph" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + i.raw, o.text += `
` + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : t.push(i), r = s.length !== e.length, e = e.substring(i.raw.length);
        continue;
      }
      if (i = this.tokenizer.text(e)) {
        e = e.substring(i.raw.length);
        let o = t.at(-1);
        o?.type === "text" ? (o.raw += (o.raw.endsWith(`
`) ? "" : `
`) + i.raw, o.text += `
` + i.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = o.text) : t.push(i);
        continue;
      }
      if (e) {
        let o = "Infinite loop on byte: " + e.charCodeAt(0);
        if (this.options.silent) {
          console.error(o);
          break;
        } else throw new Error(o);
      }
    }
    return this.state.top = !0, t;
  }
  inline(e, t = []) {
    return this.inlineQueue.push({ src: e, tokens: t }), t;
  }
  inlineTokens(e, t = []) {
    let r = e, i = null;
    if (this.tokens.links) {
      let a = Object.keys(this.tokens.links);
      if (a.length > 0) for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(r)) != null; ) a.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (r = r.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + r.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(r)) != null; ) r = r.slice(0, i.index) + "++" + r.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    let s;
    for (; (i = this.tokenizer.rules.inline.blockSkip.exec(r)) != null; ) s = i[2] ? i[2].length : 0, r = r.slice(0, i.index + s) + "[" + "a".repeat(i[0].length - s - 2) + "]" + r.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    r = this.options.hooks?.emStrongMask?.call({ lexer: this }, r) ?? r;
    let o = !1, l = "";
    for (; e; ) {
      o || (l = ""), o = !1;
      let a;
      if (this.options.extensions?.inline?.some((c) => (a = c.call({ lexer: this }, e, t)) ? (e = e.substring(a.raw.length), t.push(a), !0) : !1)) continue;
      if (a = this.tokenizer.escape(e)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.tag(e)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.link(e)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.reflink(e, this.tokens.links)) {
        e = e.substring(a.raw.length);
        let c = t.at(-1);
        a.type === "text" && c?.type === "text" ? (c.raw += a.raw, c.text += a.text) : t.push(a);
        continue;
      }
      if (a = this.tokenizer.emStrong(e, r, l)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.codespan(e)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.br(e)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.del(e, r, l)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (a = this.tokenizer.autolink(e)) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      if (!this.state.inLink && (a = this.tokenizer.url(e))) {
        e = e.substring(a.raw.length), t.push(a);
        continue;
      }
      let u = e;
      if (this.options.extensions?.startInline) {
        let c = 1 / 0, f = e.slice(1), h;
        this.options.extensions.startInline.forEach((d) => {
          h = d.call({ lexer: this }, f), typeof h == "number" && h >= 0 && (c = Math.min(c, h));
        }), c < 1 / 0 && c >= 0 && (u = e.substring(0, c + 1));
      }
      if (a = this.tokenizer.inlineText(u)) {
        e = e.substring(a.raw.length), a.raw.slice(-1) !== "_" && (l = a.raw.slice(-1)), o = !0;
        let c = t.at(-1);
        c?.type === "text" ? (c.raw += a.raw, c.text += a.text) : t.push(a);
        continue;
      }
      if (e) {
        let c = "Infinite loop on byte: " + e.charCodeAt(0);
        if (this.options.silent) {
          console.error(c);
          break;
        } else throw new Error(c);
      }
    }
    return t;
  }
}, Bn = class {
  options;
  parser;
  constructor(n) {
    this.options = n || nt;
  }
  space(n) {
    return "";
  }
  code({ text: n, lang: e, escaped: t }) {
    let r = (e || "").match(Q.notSpaceStart)?.[0], i = n.replace(Q.endingNewline, "") + `
`;
    return r ? '<pre><code class="language-' + Ce(r) + '">' + (t ? i : Ce(i, !0)) + `</code></pre>
` : "<pre><code>" + (t ? i : Ce(i, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: n }) {
    return `<blockquote>
${this.parser.parse(n)}</blockquote>
`;
  }
  html({ text: n }) {
    return n;
  }
  def(n) {
    return "";
  }
  heading({ tokens: n, depth: e }) {
    return `<h${e}>${this.parser.parseInline(n)}</h${e}>
`;
  }
  hr(n) {
    return `<hr>
`;
  }
  list(n) {
    let e = n.ordered, t = n.start, r = "";
    for (let o = 0; o < n.items.length; o++) {
      let l = n.items[o];
      r += this.listitem(l);
    }
    let i = e ? "ol" : "ul", s = e && t !== 1 ? ' start="' + t + '"' : "";
    return "<" + i + s + `>
` + r + "</" + i + `>
`;
  }
  listitem(n) {
    return `<li>${this.parser.parse(n.tokens)}</li>
`;
  }
  checkbox({ checked: n }) {
    return "<input " + (n ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
  }
  paragraph({ tokens: n }) {
    return `<p>${this.parser.parseInline(n)}</p>
`;
  }
  table(n) {
    let e = "", t = "";
    for (let i = 0; i < n.header.length; i++) t += this.tablecell(n.header[i]);
    e += this.tablerow({ text: t });
    let r = "";
    for (let i = 0; i < n.rows.length; i++) {
      let s = n.rows[i];
      t = "";
      for (let o = 0; o < s.length; o++) t += this.tablecell(s[o]);
      r += this.tablerow({ text: t });
    }
    return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + r + `</table>
`;
  }
  tablerow({ text: n }) {
    return `<tr>
${n}</tr>
`;
  }
  tablecell(n) {
    let e = this.parser.parseInline(n.tokens), t = n.header ? "th" : "td";
    return (n.align ? `<${t} align="${n.align}">` : `<${t}>`) + e + `</${t}>
`;
  }
  strong({ tokens: n }) {
    return `<strong>${this.parser.parseInline(n)}</strong>`;
  }
  em({ tokens: n }) {
    return `<em>${this.parser.parseInline(n)}</em>`;
  }
  codespan({ text: n }) {
    return `<code>${Ce(n, !0)}</code>`;
  }
  br(n) {
    return "<br>";
  }
  del({ tokens: n }) {
    return `<del>${this.parser.parseInline(n)}</del>`;
  }
  link({ href: n, title: e, tokens: t }) {
    let r = this.parser.parseInline(t), i = no(n);
    if (i === null) return r;
    n = i;
    let s = '<a href="' + n + '"';
    return e && (s += ' title="' + Ce(e) + '"'), s += ">" + r + "</a>", s;
  }
  image({ href: n, title: e, text: t, tokens: r }) {
    r && (t = this.parser.parseInline(r, this.parser.textRenderer));
    let i = no(n);
    if (i === null) return Ce(t);
    n = i;
    let s = `<img src="${n}" alt="${t}"`;
    return e && (s += ` title="${Ce(e)}"`), s += ">", s;
  }
  text(n) {
    return "tokens" in n && n.tokens ? this.parser.parseInline(n.tokens) : "escaped" in n && n.escaped ? n.text : Ce(n.text);
  }
}, bi = class {
  strong({ text: n }) {
    return n;
  }
  em({ text: n }) {
    return n;
  }
  codespan({ text: n }) {
    return n;
  }
  del({ text: n }) {
    return n;
  }
  html({ text: n }) {
    return n;
  }
  text({ text: n }) {
    return n;
  }
  link({ text: n }) {
    return "" + n;
  }
  image({ text: n }) {
    return "" + n;
  }
  br() {
    return "";
  }
  checkbox({ raw: n }) {
    return n;
  }
}, ue = class Br {
  options;
  renderer;
  textRenderer;
  constructor(e) {
    this.options = e || nt, this.options.renderer = this.options.renderer || new Bn(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new bi();
  }
  static parse(e, t) {
    return new Br(t).parse(e);
  }
  static parseInline(e, t) {
    return new Br(t).parseInline(e);
  }
  parse(e) {
    let t = "";
    for (let r = 0; r < e.length; r++) {
      let i = e[r];
      if (this.options.extensions?.renderers?.[i.type]) {
        let o = i, l = this.options.extensions.renderers[o.type].call({ parser: this }, o);
        if (l !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(o.type)) {
          t += l || "";
          continue;
        }
      }
      let s = i;
      switch (s.type) {
        case "space": {
          t += this.renderer.space(s);
          break;
        }
        case "hr": {
          t += this.renderer.hr(s);
          break;
        }
        case "heading": {
          t += this.renderer.heading(s);
          break;
        }
        case "code": {
          t += this.renderer.code(s);
          break;
        }
        case "table": {
          t += this.renderer.table(s);
          break;
        }
        case "blockquote": {
          t += this.renderer.blockquote(s);
          break;
        }
        case "list": {
          t += this.renderer.list(s);
          break;
        }
        case "checkbox": {
          t += this.renderer.checkbox(s);
          break;
        }
        case "html": {
          t += this.renderer.html(s);
          break;
        }
        case "def": {
          t += this.renderer.def(s);
          break;
        }
        case "paragraph": {
          t += this.renderer.paragraph(s);
          break;
        }
        case "text": {
          t += this.renderer.text(s);
          break;
        }
        default: {
          let o = 'Token with "' + s.type + '" type was not found.';
          if (this.options.silent) return console.error(o), "";
          throw new Error(o);
        }
      }
    }
    return t;
  }
  parseInline(e, t = this.renderer) {
    let r = "";
    for (let i = 0; i < e.length; i++) {
      let s = e[i];
      if (this.options.extensions?.renderers?.[s.type]) {
        let l = this.options.extensions.renderers[s.type].call({ parser: this }, s);
        if (l !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(s.type)) {
          r += l || "";
          continue;
        }
      }
      let o = s;
      switch (o.type) {
        case "escape": {
          r += t.text(o);
          break;
        }
        case "html": {
          r += t.html(o);
          break;
        }
        case "link": {
          r += t.link(o);
          break;
        }
        case "image": {
          r += t.image(o);
          break;
        }
        case "checkbox": {
          r += t.checkbox(o);
          break;
        }
        case "strong": {
          r += t.strong(o);
          break;
        }
        case "em": {
          r += t.em(o);
          break;
        }
        case "codespan": {
          r += t.codespan(o);
          break;
        }
        case "br": {
          r += t.br(o);
          break;
        }
        case "del": {
          r += t.del(o);
          break;
        }
        case "text": {
          r += t.text(o);
          break;
        }
        default: {
          let l = 'Token with "' + o.type + '" type was not found.';
          if (this.options.silent) return console.error(l), "";
          throw new Error(l);
        }
      }
    }
    return r;
  }
}, It = class {
  options;
  block;
  constructor(n) {
    this.options = n || nt;
  }
  static passThroughHooks = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"]);
  static passThroughHooksRespectAsync = /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"]);
  preprocess(n) {
    return n;
  }
  postprocess(n) {
    return n;
  }
  processAllTokens(n) {
    return n;
  }
  emStrongMask(n) {
    return n;
  }
  provideLexer() {
    return this.block ? ce.lex : ce.lexInline;
  }
  provideParser() {
    return this.block ? ue.parse : ue.parseInline;
  }
}, xm = class {
  defaults = fi();
  options = this.setOptions;
  parse = this.parseMarkdown(!0);
  parseInline = this.parseMarkdown(!1);
  Parser = ue;
  Renderer = Bn;
  TextRenderer = bi;
  Lexer = ce;
  Tokenizer = $n;
  Hooks = It;
  constructor(...n) {
    this.use(...n);
  }
  walkTokens(n, e) {
    let t = [];
    for (let r of n) switch (t = t.concat(e.call(this, r)), r.type) {
      case "table": {
        let i = r;
        for (let s of i.header) t = t.concat(this.walkTokens(s.tokens, e));
        for (let s of i.rows) for (let o of s) t = t.concat(this.walkTokens(o.tokens, e));
        break;
      }
      case "list": {
        let i = r;
        t = t.concat(this.walkTokens(i.items, e));
        break;
      }
      default: {
        let i = r;
        this.defaults.extensions?.childTokens?.[i.type] ? this.defaults.extensions.childTokens[i.type].forEach((s) => {
          let o = i[s].flat(1 / 0);
          t = t.concat(this.walkTokens(o, e));
        }) : i.tokens && (t = t.concat(this.walkTokens(i.tokens, e)));
      }
    }
    return t;
  }
  use(...n) {
    let e = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return n.forEach((t) => {
      let r = { ...t };
      if (r.async = this.defaults.async || r.async || !1, t.extensions && (t.extensions.forEach((i) => {
        if (!i.name) throw new Error("extension name required");
        if ("renderer" in i) {
          let s = e.renderers[i.name];
          s ? e.renderers[i.name] = function(...o) {
            let l = i.renderer.apply(this, o);
            return l === !1 && (l = s.apply(this, o)), l;
          } : e.renderers[i.name] = i.renderer;
        }
        if ("tokenizer" in i) {
          if (!i.level || i.level !== "block" && i.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
          let s = e[i.level];
          s ? s.unshift(i.tokenizer) : e[i.level] = [i.tokenizer], i.start && (i.level === "block" ? e.startBlock ? e.startBlock.push(i.start) : e.startBlock = [i.start] : i.level === "inline" && (e.startInline ? e.startInline.push(i.start) : e.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (e.childTokens[i.name] = i.childTokens);
      }), r.extensions = e), t.renderer) {
        let i = this.defaults.renderer || new Bn(this.defaults);
        for (let s in t.renderer) {
          if (!(s in i)) throw new Error(`renderer '${s}' does not exist`);
          if (["options", "parser"].includes(s)) continue;
          let o = s, l = t.renderer[o], a = i[o];
          i[o] = (...u) => {
            let c = l.apply(i, u);
            return c === !1 && (c = a.apply(i, u)), c || "";
          };
        }
        r.renderer = i;
      }
      if (t.tokenizer) {
        let i = this.defaults.tokenizer || new $n(this.defaults);
        for (let s in t.tokenizer) {
          if (!(s in i)) throw new Error(`tokenizer '${s}' does not exist`);
          if (["options", "rules", "lexer"].includes(s)) continue;
          let o = s, l = t.tokenizer[o], a = i[o];
          i[o] = (...u) => {
            let c = l.apply(i, u);
            return c === !1 && (c = a.apply(i, u)), c;
          };
        }
        r.tokenizer = i;
      }
      if (t.hooks) {
        let i = this.defaults.hooks || new It();
        for (let s in t.hooks) {
          if (!(s in i)) throw new Error(`hook '${s}' does not exist`);
          if (["options", "block"].includes(s)) continue;
          let o = s, l = t.hooks[o], a = i[o];
          It.passThroughHooks.has(s) ? i[o] = (u) => {
            if (this.defaults.async && It.passThroughHooksRespectAsync.has(s)) return (async () => {
              let f = await l.call(i, u);
              return a.call(i, f);
            })();
            let c = l.call(i, u);
            return a.call(i, c);
          } : i[o] = (...u) => {
            if (this.defaults.async) return (async () => {
              let f = await l.apply(i, u);
              return f === !1 && (f = await a.apply(i, u)), f;
            })();
            let c = l.apply(i, u);
            return c === !1 && (c = a.apply(i, u)), c;
          };
        }
        r.hooks = i;
      }
      if (t.walkTokens) {
        let i = this.defaults.walkTokens, s = t.walkTokens;
        r.walkTokens = function(o) {
          let l = [];
          return l.push(s.call(this, o)), i && (l = l.concat(i.call(this, o))), l;
        };
      }
      this.defaults = { ...this.defaults, ...r };
    }), this;
  }
  setOptions(n) {
    return this.defaults = { ...this.defaults, ...n }, this;
  }
  lexer(n, e) {
    return ce.lex(n, e ?? this.defaults);
  }
  parser(n, e) {
    return ue.parse(n, e ?? this.defaults);
  }
  parseMarkdown(n) {
    return (e, t) => {
      let r = { ...t }, i = { ...this.defaults, ...r }, s = this.onError(!!i.silent, !!i.async);
      if (this.defaults.async === !0 && r.async === !1) return s(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof e > "u" || e === null) return s(new Error("marked(): input parameter is undefined or null"));
      if (typeof e != "string") return s(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(e) + ", string expected"));
      if (i.hooks && (i.hooks.options = i, i.hooks.block = n), i.async) return (async () => {
        let o = i.hooks ? await i.hooks.preprocess(e) : e, l = await (i.hooks ? await i.hooks.provideLexer() : n ? ce.lex : ce.lexInline)(o, i), a = i.hooks ? await i.hooks.processAllTokens(l) : l;
        i.walkTokens && await Promise.all(this.walkTokens(a, i.walkTokens));
        let u = await (i.hooks ? await i.hooks.provideParser() : n ? ue.parse : ue.parseInline)(a, i);
        return i.hooks ? await i.hooks.postprocess(u) : u;
      })().catch(s);
      try {
        i.hooks && (e = i.hooks.preprocess(e));
        let o = (i.hooks ? i.hooks.provideLexer() : n ? ce.lex : ce.lexInline)(e, i);
        i.hooks && (o = i.hooks.processAllTokens(o)), i.walkTokens && this.walkTokens(o, i.walkTokens);
        let l = (i.hooks ? i.hooks.provideParser() : n ? ue.parse : ue.parseInline)(o, i);
        return i.hooks && (l = i.hooks.postprocess(l)), l;
      } catch (o) {
        return s(o);
      }
    };
  }
  onError(n, e) {
    return (t) => {
      if (t.message += `
Please report this to https://github.com/markedjs/marked.`, n) {
        let r = "<p>An error occurred:</p><pre>" + Ce(t.message + "", !0) + "</pre>";
        return e ? Promise.resolve(r) : r;
      }
      if (e) return Promise.reject(t);
      throw t;
    };
  }
}, et = new xm();
function P(n, e) {
  return et.parse(n, e);
}
P.options = P.setOptions = function(n) {
  return et.setOptions(n), P.defaults = et.defaults, ka(P.defaults), P;
};
P.getDefaults = fi;
P.defaults = nt;
P.use = function(...n) {
  return et.use(...n), P.defaults = et.defaults, ka(P.defaults), P;
};
P.walkTokens = function(n, e) {
  return et.walkTokens(n, e);
};
P.parseInline = et.parseInline;
P.Parser = ue;
P.parser = ue.parse;
P.Renderer = Bn;
P.TextRenderer = bi;
P.Lexer = ce;
P.lexer = ce.lex;
P.Tokenizer = $n;
P.Hooks = It;
P.parse = P;
P.options;
P.setOptions;
P.use;
P.walkTokens;
P.parseInline;
ue.parse;
ce.lex;
const wm = [
  /^#{1,6}\s/,
  // headings
  /\*\*.+\*\*/,
  // bold
  /\*.+\*/,
  // italic
  /^\s*[-*+]\s/,
  // unordered list
  /^\s*\d+\.\s/,
  // ordered list
  /\[.+\]\(.+\)/,
  // links
  /^>\s/,
  // blockquote
  /^```/,
  // code block
  /`[^`]+`/,
  // inline code
  /^---+$/
  // horizontal rule
];
function Sm(n) {
  const e = n.split(`
`);
  let t = 0;
  for (const r of e)
    for (const i of wm)
      if (i.test(r)) {
        t++;
        break;
      }
  return t >= 2 || t >= 1 && e.length <= 3;
}
function Cm(n) {
  const e = n.replace(/\r\n?/g, `
`).split(`
`), t = /^(\s*)`{3}\s*\S+\s*$/, r = /^(\s*)`{3}\s*$/, i = /* @__PURE__ */ new Set();
  let s = 0;
  for (; s < e.length; ) {
    if (!t.test(e[s])) {
      s++;
      continue;
    }
    const o = s;
    let l = o + 1, a = -1, u = !1;
    for (; l < e.length; ) {
      if (t.test(e[l])) {
        u = !0, l++;
        continue;
      }
      if (r.test(e[l])) {
        let c = l + 1;
        for (; c < e.length && e[c].trim() === ""; ) c++;
        if (c < e.length && r.test(e[c])) {
          a = c;
          break;
        }
        break;
      }
      l++;
    }
    if (a !== -1 && u) {
      i.add(o), i.add(a), s = a + 1;
      continue;
    }
    s = o + 1;
  }
  if (i.size === 0) return n;
  for (const o of i)
    e[o] = e[o].replace(/`{3}/, "````");
  return e.join(`
`);
}
const Mm = {
  title: "title",
  slug: "slug",
  category: "category",
  status: "status",
  "seo title": "meta_title",
  "meta title": "meta_title",
  "meta description": "meta_description",
  "canonical url": "canonical_url",
  "social title": "social_title",
  "social description": "social_description",
  "social preview": "social_description",
  "social image url": "social_image_url",
  excerpt: "excerpt",
  "answer summary": "answer_summary",
  featured: "isFeatured",
  "feature order": "feature_order",
  "faq items": "faq_items",
  "faq items json": "faq_items"
};
function wn(n) {
  return n.toLowerCase().trim().replace(/['"]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function vm(n) {
  const e = n.trim().toLowerCase();
  return ["draft", "published", "scheduled", "archived"].includes(e) ? e : null;
}
function Tm(n) {
  const e = n.trim().toLowerCase();
  return ["true", "yes", "1", "featured", "on"].includes(e) ? !0 : ["false", "no", "0", "off"].includes(e) ? !1 : null;
}
function Em(n) {
  try {
    const e = JSON.parse(n);
    return Array.isArray(e) ? e : null;
  } catch {
    return null;
  }
}
function lt(n, e) {
  if (!n || n.length <= e)
    return n;
  const t = n.slice(0, e - 3), r = t.lastIndexOf(" ");
  return r > Math.max(20, e - 30) ? `${t.slice(0, r).trim()}...` : `${t.trim()}...`;
}
function Nm(n) {
  const e = n.replace(/\r\n?/g, `
`).trim().split(`
`), t = {};
  let r = !1;
  for (e[0]?.match(/^#\s+.+$/) && (t.title = e.shift().replace(/^#\s+/, "").trim(), r = !0); e[0] !== void 0 && e[0].trim() === ""; )
    e.shift();
  for (; e[0] !== void 0; ) {
    const o = e[0].match(/^\*\*(.+?):\*\*\s*(.+)\s*$/);
    if (!o)
      break;
    const l = Mm[o[1].trim().toLowerCase()], a = o[2].trim();
    if (r = !0, e.shift(), !(!l || a === "")) {
      if (l === "status") {
        const u = vm(a);
        u && (t.status = u);
        continue;
      }
      if (l === "isFeatured") {
        const u = Tm(a);
        u !== null && (t.isFeatured = u);
        continue;
      }
      if (l === "feature_order") {
        const u = Number.parseInt(a, 10);
        Number.isFinite(u) && (t.feature_order = u);
        continue;
      }
      if (l === "faq_items") {
        const u = Em(a);
        u && (t.faq_items = u);
        continue;
      }
      t[l] = a;
    }
  }
  for (; e[0] !== void 0 && e[0].trim() === ""; )
    e.shift();
  for (e[0]?.match(/^---+\s*$/) && (r = !0, e.shift()); e[0] !== void 0 && e[0].trim() === ""; )
    e.shift();
  const i = e.join(`
`).trim(), s = i.split(/\n\s*\n/, 1)[0]?.trim() ?? "";
  return !t.excerpt && (s.startsWith("*") && s.endsWith("*") || s.startsWith("_") && s.endsWith("_")) && (t.excerpt = s.slice(1, -1).trim()), !t.slug && t.title && (t.slug = wn(t.title)), t.social_title || (t.social_title = t.meta_title ?? t.title ?? ""), !t.social_description && t.meta_description && (t.social_description = t.meta_description), t.answer_summary || (t.answer_summary = t.excerpt ?? t.meta_description ?? ""), t.meta_title = lt(t.meta_title, 70), t.meta_description = lt(t.meta_description, 160), t.social_title = lt(t.social_title, 200), t.social_description = lt(t.social_description, 320), t.excerpt = lt(t.excerpt, 500), t.answer_summary = lt(t.answer_summary, 1500), {
    bodyMarkdown: i,
    hasDocumentMetadata: r,
    metadata: t
  };
}
function Om(n) {
  const e = n?.options?.element?.closest?.("[wire\\:id]") ?? n?.view?.dom?.closest?.("[wire\\:id]") ?? null;
  return !e || !window.Livewire ? null : window.Livewire.find(e.getAttribute("wire:id"));
}
async function Am(n, e) {
  if (!n || !e)
    return null;
  const t = e.split(/[\/,|]/).map((r) => r.trim()).filter(Boolean);
  if (!t.length)
    return null;
  try {
    const r = await n.$call(
      "callSchemaComponentMethod",
      "form.category_id",
      "getOptionsForJs"
    );
    if (!Array.isArray(r))
      return null;
    const i = t.map((s) => ({
      raw: s,
      slug: wn(s),
      lower: s.toLowerCase()
    }));
    for (const s of i) {
      const o = r.find((l) => {
        const a = String(l?.label ?? "").trim();
        return a.toLowerCase() === s.lower || wn(a) === s.slug;
      });
      if (o?.value)
        return String(o.value);
    }
    for (const s of i) {
      const o = r.find((l) => {
        const a = String(l?.label ?? "").trim();
        return a.toLowerCase().includes(s.lower) || wn(a).includes(s.slug);
      });
      if (o?.value)
        return String(o.value);
    }
  } catch (r) {
    console.warn("Unable to resolve blog category from markdown paste.", r);
  }
  return null;
}
function ae(n, e) {
  if (e == null || e === "")
    return;
  const t = document.getElementById(`form.${n}`);
  t && (t.value = e, t.dispatchEvent(new Event("input", { bubbles: !0 })), t.dispatchEvent(new Event("change", { bubbles: !0 })), t.dispatchEvent(new Event("blur", { bubbles: !0 })));
}
async function Rm(n, e) {
  const t = Om(n);
  if (ae("title", e.title), ae("slug", e.slug), ae("meta_title", e.meta_title), ae("meta_description", e.meta_description), ae("canonical_url", e.canonical_url), ae("social_title", e.social_title), ae("social_description", e.social_description), ae("social_image_url", e.social_image_url), ae("excerpt", e.excerpt), ae("answer_summary", e.answer_summary), ae("feature_order", e.feature_order), !t)
    return;
  e.status && await t.$set("data.status", e.status), e.isFeatured !== void 0 && e.isFeatured !== null && await t.$set("data.isFeatured", e.isFeatured), Array.isArray(e.faq_items) && e.faq_items.length && await t.$set("data.faq_items", e.faq_items);
  const r = await Am(t, e.category);
  r && await t.$set("data.category_id", r);
}
const Xm = me.create({
  name: "markdownPaste",
  addProseMirrorPlugins() {
    const n = this.editor;
    return [
      new ne({
        key: new oe("markdownPaste"),
        props: {
          handlePaste(e, t) {
            const r = t.clipboardData;
            if (!r) return !1;
            const i = r.getData("text/plain");
            if (!i || !i.trim() || !Sm(i)) return !1;
            if (!/^```/m.test(i)) {
              const f = r.getData("text/html");
              if (f && new DOMParser().parseFromString(f, "text/html").body.querySelector("h1,h2,h3,h4,h5,h6,strong,em,ul,ol,table,a[href]"))
                return !1;
            }
            t.preventDefault();
            const { bodyMarkdown: o, hasDocumentMetadata: l, metadata: a } = Nm(i), u = Cm(
              l ? o : i
            ), c = P.parse(u, { async: !1 }).replace(/>\s+</g, "><");
            return Rm(n, a), l && n.commands.clearContent(), u.trim() !== "" && n.commands.insertContent(c), !0;
          }
        }
      })
    ];
  }
});
export {
  Bm as A,
  Dc as B,
  zm as C,
  K as D,
  Hm as E,
  k as F,
  xc as G,
  Lf as H,
  Un as I,
  L as J,
  de as K,
  I as L,
  cp as M,
  Ym as N,
  S as O,
  ne as P,
  Dm as Q,
  F as R,
  x as S,
  T,
  Gf as U,
  Uf as V,
  ai as W,
  Gm as X,
  Xm as Y,
  Zm as a,
  qm as b,
  oe as c,
  A as d,
  Vm as e,
  C as f,
  Wh as g,
  Im as h,
  Fm as i,
  ta as j,
  Pm as k,
  na as l,
  Gh as m,
  Km as n,
  ed as o,
  up as p,
  me as q,
  jm as r,
  Pn as s,
  Jm as t,
  Wm as u,
  Xt as v,
  Um as w,
  $m as x,
  Rc as y,
  Lm as z
};
