import { world as E, system as z, Player as Pt, InputMode as Gt, CommandPermissionLevel as Ut, CustomCommandStatus as ft } from "@minecraft/server";
import { world as gt, GameMode as yt } from "@minecraft/server";
var D = 64, It = 8, v = 2, _t = 8, Q = new Set(["coal_ore", "copper_ore", "diamond_ore", "emerald_ore", "gold_ore", "iron_ore", "lapis_ore", "redstone_ore", "nether_gold_ore", "quartz_ore", "ancient_debris"].map((t) => `minecraft:${t}`)), T = 3, B = { Up: [0, -1, 0], Down: [0, 1, 0], North: [0, 0, 1], South: [0, 0, -1], West: [1, 0, 0], East: [-1, 0, 0] }, vt = /* @__PURE__ */ new Set(["minecraft:air", "minecraft:bedrock", "minecraft:barrier", "minecraft:water", "minecraft:flowing_water", "minecraft:lava", "minecraft:flowing_lava"]), N = /* @__PURE__ */ new Map();
function M(t, e, n) {
  if (!e || vt.has(e.typeId) || e.getComponent("minecraft:inventory")) return false;
  if (t.getGameMode() === yt.Creative || e.typeId.endsWith("_leaves")) return true;
  let o = N.get(e.typeId);
  if (o === void 0) {
    let s = gt.getLootTableManager().generateLootFromBlock(e, n);
    o = !!s && s.length > 0, N.set(e.typeId, o);
  }
  return o;
}
function C(t, e, n, o) {
  try {
    return t.getBlock({ x: e, y: n, z: o });
  } catch {
    return;
  }
}
function P(t) {
  return t.replace("lit_", "").replace("deepslate_", "");
}
var G = [];
for (let t = -1; t <= 1; t++) for (let e = -1; e <= 1; e++) for (let n = -1; n <= 1; n++) (t || e || n) && G.push([t, e, n]);
G.sort((t, e) => t.filter(Boolean).length - e.filter(Boolean).length);
var U = [];
for (let t = -v; t <= v; t++) for (let e = -v; e <= v; e++) for (let n = -v; n <= v; n++) (t || e || n) && U.push([t, e, n]);
U.sort((t, e) => Math.max(...t.map(Math.abs)) - Math.max(...e.map(Math.abs)) || t.filter(Boolean).length - e.filter(Boolean).length);
var bt = { enabled: true };
function H(t, e) {
  return !bt.enabled || !e || !Q.has(P(t.typeId)) ? false : e.hasTag("minecraft:is_pickaxe") || e.typeId.endsWith("_pickaxe");
}
function zt(t, e, n) {
  let o = P(e.typeId), s = Q.has(o), c = s ? U : G, r = [e.location], l = /* @__PURE__ */ new Set([`${e.x},${e.y},${e.z}`]);
  for (let d = 0; d < r.length && r.length < D; d++) {
    let u = r[d];
    for (let [a, p, h] of c) {
      let m = u.x + a, i = u.y + p, f = u.z + h, I = `${m},${i},${f}`;
      if (l.has(I) || r.length >= D || s && Math.max(Math.abs(m - e.x), Math.abs(i - e.y), Math.abs(f - e.z)) > _t) continue;
      l.add(I);
      let x = C(e.dimension, m, i, f);
      x && P(x.typeId) === o && M(t, x, n) && r.push({ x: m, y: i, z: f });
    }
  }
  return r;
}
function Mt(t, e, n, o) {
  let [s, c, r] = B[n], l = c !== 0 ? 0 : e.y > Math.floor(t.location.y) ? -1 : 1, d = l === 0 ? [0] : [0, l], u = [];
  for (let a = 0; a < It; a++) for (let p of d) {
    let h = e.x + s * a, m = e.y + c * a + p, i = e.z + r * a;
    M(t, C(e.dimension, h, m, i), o) && u.push({ x: h, y: m, z: i });
  }
  return u;
}
function wt(t, e, n, o) {
  let s = B[n], [c, r] = [0, 1, 2].filter((d) => s[d] === 0), l = [];
  for (let d = -1; d <= 1; d++) for (let u = -1; u <= 1; u++) {
    let a = [e.x, e.y, e.z];
    a[c] += d, a[r] += u, M(t, C(e.dimension, a[0], a[1], a[2]), o) && l.push({ x: a[0], y: a[1], z: a[2] });
  }
  return l;
}
function St(t, e) {
  if (e !== "Up" && e !== "Down") return B[e];
  let { x: n, z: o } = t.getViewDirection();
  return Math.abs(n) > Math.abs(o) ? [Math.sign(n), 0, 0] : [0, 0, Math.sign(o) || 1];
}
function $t(t, e, n, o, s) {
  let [c, , r] = St(t, n), l = Math.floor(t.location.y + 0.01), d = e.y - Math.min(Math.max(e.y - l, 0), T - 1), u = [];
  for (let a = 0; u.length + T <= D && a < D / T; a++) for (let p = 0; p < T; p++) {
    let h = e.x + c * a, m = d + s * a + p, i = e.z + r * a;
    M(t, C(e.dimension, h, m, i), o) && u.push({ x: h, y: m, z: i });
  }
  return u;
}
function b(t, e, n, o, s) {
  return N.clear(), !B[o] || !M(t, n, s) ? [] : e === 0 ? zt(t, n, s) : e === 1 ? Mt(t, n, o, s) : e === 2 ? wt(t, n, o, s) : $t(t, n, o, s, e === 3 ? 1 : -1);
}
import { world as Z, system as tt } from "@minecraft/server";
var F = "nvm:outline", w = /* @__PURE__ */ new Map();
function Et(t) {
  let e = new Set(t.map((s) => `${s.x},${s.y},${s.z}`)), n = /* @__PURE__ */ new Set(), o = [];
  for (let s of t) {
    let c = [s.x, s.y, s.z], r = 0;
    for (let l = 0; l < 3; l++) {
      let [d, u] = [0, 1, 2].filter((a) => a !== l);
      for (let a = 0; a < 2; a++) for (let p = 0; p < 2; p++) {
        let h = [...c];
        h[d] += a, h[u] += p;
        let m = `${l}:${h.join(",")}`;
        if (n.has(m)) continue;
        n.add(m);
        let i = (_, xt) => {
          let V = [...h];
          return V[d] += _, V[u] += xt, e.has(V.join(","));
        }, f = i(-1, -1), I = i(0, -1), x = i(-1, 0), y = i(0, 0), g = f + I + x + y;
        (g === 1 || g === 3 || g === 2 && f === y) && (r |= 1 << l * 4 + a * 2 + p);
      }
    }
    r && o.push({ block: s, mask: r });
  }
  return o;
}
function O(t) {
  for (let e of t) try {
    e.remove();
  } catch {
  }
}
function j(t) {
  O(w.get(t)?.values() ?? []), w.delete(t);
}
function et(t) {
  return [...w.get(t)?.values() ?? []].every((e) => e.isValid);
}
function nt(t, e) {
  let n = w.get(t.id) ?? /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (let { block: s, mask: c } of Et(e)) {
    let r = `${t.dimension.id}|${s.x},${s.y},${s.z}|${c}`, l = n.get(r);
    if (l?.isValid) {
      o.set(r, l), n.delete(r);
      continue;
    }
    try {
      let d = t.dimension.spawnEntity(F, { x: s.x + 0.5, y: s.y, z: s.z + 0.5 });
      d.setProperty("nvm:edges", c), o.set(r, d);
    } catch {
    }
  }
  w.set(t.id, o), tt.run(() => O(n.values()));
}
Z.afterEvents.entityLoad.subscribe(({ entity: t }) => {
  t.typeId === F && O([t]);
});
tt.run(() => {
  for (let t of ["overworld", "nether", "the_end"]) O(Z.getDimension(t).getEntities({ type: F }));
});
import { world as kt, system as Tt, GameMode as Dt, ItemStack as ot } from "@minecraft/server";
var Bt = { coal_ore: [0, 2], nether_gold_ore: [0, 1], diamond_ore: [3, 7], emerald_ore: [3, 7], lapis_ore: [2, 5], quartz_ore: [2, 5], redstone_ore: [1, 5], lit_redstone_ore: [1, 5] };
function st(t, e, n) {
  let o = t.dimension;
  if (o.getBlock(n)?.typeId !== "minecraft:air") return;
  let s = t.getGameMode() === Dt.Creative, c = t.selectedSlotIndex, r = t.getComponent("minecraft:inventory").container, l = r.getItem(c), d = l?.getComponent("minecraft:durability"), u = l?.getComponent("minecraft:enchantable"), a = u?.getEnchantment("unbreaking")?.level ?? 0, p = u?.hasEnchantment("silk_touch") ?? false, h = kt.getLootTableManager(), m = { x: n.x + 0.5, y: n.y + 0.5, z: n.z + 0.5 }, i = /* @__PURE__ */ new Map(), f = 0, I = 0;
  for (let x of e) {
    if (x.x === n.x && x.y === n.y && x.z === n.z) continue;
    if (!s && d && d.damage + f >= d.maxDurability - 1) break;
    let y = o.getBlock(x);
    if (!(!y || y.typeId === "minecraft:air")) {
      if (!s) {
        for (let _ of h.generateLootFromBlock(y, l) ?? []) i.set(_.typeId, (i.get(_.typeId) ?? 0) + _.amount);
        let g = Bt[y.typeId.replace("minecraft:", "").replace("deepslate_", "")];
        g && !p && (I += g[0] + Math.floor(Math.random() * (g[1] - g[0] + 1))), d && Math.random() < 1 / (a + 1) && f++;
      }
      y.setType("minecraft:air");
    }
  }
  f > 0 && (d.damage += f, r.setItem(c, l));
  for (let [x, y] of i) {
    let g = new ot(x).maxAmount;
    for (let _ = y; _ > 0; _ -= g) o.spawnItem(new ot(x, Math.min(_, g)), m);
  }
  Tt.runJob((function* () {
    for (let x = 0; x < I; x++) o.spawnEntity("minecraft:xp_orb", m), yield;
  })());
}
import { GameMode as Ct, BlockPermutation as Ot } from "@minecraft/server";
var rt = 64, Rt = 8, At = /^minecraft:((oak|spruce|birch|jungle|acacia|dark_oak|mangrove|cherry|pale_oak|poplar)_(log|wood)|(crimson|warped)_(stem|hyphae))$/, Y = { shovel: { results: ["minecraft:grass_path", "minecraft:dirt_path"], sources: ["grass_block", "dirt", "coarse_dirt", "podzol", "mycelium", "dirt_with_roots"], sound: "use.grass" }, hoe: { results: ["minecraft:farmland"], sources: ["grass_block", "dirt", "grass_path", "dirt_path"], sound: "use.gravel" }, axe: { sound: "use.wood" } };
function R(t) {
  if (t) return ["shovel", "hoe", "axe"].find((e) => t.hasTag(`minecraft:is_${e}`) || t.typeId.endsWith(`_${e}`));
}
function W(t, e, n, o) {
  try {
    return t.getBlock({ x: e, y: n, z: o });
  } catch {
    return;
  }
}
function q(t) {
  return !!t && W(t.dimension, t.x, t.y + 1, t.z)?.typeId === "minecraft:air";
}
function K(t, e, n) {
  return t === "axe" ? At.test(e.typeId) : !!t && n !== "Down" && Y[t].sources.includes(e.typeId.replace("minecraft:", "")) && q(e);
}
function X(t, e, n, o, s, c, r) {
  if (s === "axe") {
    if (e > 2) return [];
    let i = { x: n.x, y: n.y, z: n.z, dimension: n.dimension, typeId: o, location: { x: n.x, y: n.y, z: n.z }, getComponent: () => {
    } };
    return b(t, e, i, c, r).filter((f) => f.x === n.x && f.y === n.y && f.z === n.z || W(n.dimension, f.x, f.y, f.z)?.typeId === o);
  }
  let { dimension: l, x: d, y: u, z: a } = n, p = (i) => !!i && i.typeId === o && q(i), h = [{ x: d, y: u, z: a }], m = (i, f) => {
    p(W(l, i, u, f)) && h.push({ x: i, y: u, z: f });
  };
  if (e === 0) {
    let i = /* @__PURE__ */ new Set([`${d},${a}`]);
    for (let f = 0; f < h.length && h.length < rt; f++) for (let [I, x] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      let y = h[f].x + I, g = h[f].z + x, _ = `${y},${g}`;
      i.has(_) || h.length >= rt || (i.add(_), m(y, g));
    }
  } else if (e === 1) {
    let i = t.getViewDirection(), f = Math.abs(i.x) > Math.abs(i.z), I = Math.sign(f ? i.x : i.z) || 1;
    for (let x = 1; x < Rt; x++) m(d + (f ? I * x : 0), a + (f ? 0 : I * x));
  } else if (e === 2) for (let i = -1; i <= 1; i++) for (let f = -1; f <= 1; f++) (i || f) && m(d + i, a + f);
  else return [];
  return h;
}
function it(t, e, n, o, s) {
  let c = t.getComponent("minecraft:inventory").container, r = t.selectedSlotIndex, l = c.getItem(r);
  if (R(l) !== e) return;
  let d = t.getGameMode() === Ct.Creative, u = l.getComponent("minecraft:durability"), a = l.getComponent("minecraft:enchantable")?.getEnchantment("unbreaking")?.level ?? 0, p = 0, h = 0, [m] = n;
  for (let i of n) {
    if (i.x === m.x && i.y === m.y && i.z === m.z) continue;
    if (!d && u && u.damage + p >= u.maxDurability - 1) break;
    let f = t.dimension.getBlock(i);
    !f || f.typeId !== o || e !== "axe" && !q(f) || (e === "axe" ? f.setPermutation(Ot.resolve(s, { pillar_axis: f.permutation.getState("pillar_axis") })) : f.setType(s), h++, !d && u && Math.random() < 1 / (a + 1) && p++);
  }
  p > 0 && (u.damage += p, c.setItem(r, l)), h > 0 && t.dimension.playSound(Y[e].sound, t.location);
}
function ct(t, e, n) {
  return t === "axe" ? e === n.replace("minecraft:", "minecraft:stripped_") : Y[t].results.includes(e);
}
var A = { enabled: true, protectedTools: ["pickaxe", "axe", "shovel", "hoe"], protectUtilityTools: false, utilityTools: ["minecraft:shears", "minecraft:brush"] }, Lt = [8, 7, 6, 5, 4, 3, 2, 1, 0], Vt = [6, 5, 4, 3, 2, 1, 0, 8, 7];
function Nt(t) {
  return !A.enabled || !t ? false : A.protectUtilityTools && A.utilityTools.includes(t.typeId) ? true : A.protectedTools.some((e) => t.hasTag(`minecraft:is_${e}`) || t.typeId.endsWith(`_${e}`));
}
function L(t, e) {
  return !Nt(t.getComponent("minecraft:inventory")?.container?.getItem(e));
}
function at(t, e) {
  let n = (c) => c !== e && L(t, c), o = Lt.find(n) ?? -1, s = Vt.find((c) => c !== o && n(c)) ?? -1;
  return { toggle: o, mode: s };
}
var ut = ["Vein", "Tunnel", "Area", "Staircase Up", "Staircase Down"], dt = "nvm:mode", J = /* @__PURE__ */ new Map();
function k(t) {
  let e = J.get(t.id);
  if (!e) {
    let n = Number(t.getDynamicProperty(dt));
    e = { held: t.selectedSlotIndex, mode: Number.isInteger(n) && n >= 0 && n < ut.length ? n : 0, active: false, title: "", titleAt: -99, buttons: { toggle: -1, mode: -1 } }, J.set(t.id, e);
  }
  return e;
}
var S = /* @__PURE__ */ new Map();
E.afterEvents.playerLeave.subscribe(({ playerId: t }) => {
  J.delete(t), S.delete(t), j(t);
});
function Ht(t) {
  return t.getComponent("minecraft:inventory")?.container?.getItem(t.selectedSlotIndex);
}
function $(t, e) {
  S.has(t.id) && (S.delete(t.id), j(t.id)), e && (e.labelToken = "");
}
function Ft(t, e, n) {
  let o = t.getBlockFromViewDirection({ maxDistance: 7 });
  if (!o) return $(t, e);
  let { block: s, face: c } = o, r = Ht(t);
  if (!e.active && !H(s, r)) return $(t, e);
  let l = e.active ? e.mode : "auto", d = `${t.dimension.id}|${s.x},${s.y},${s.z}|${s.typeId}|${c}|${l}|${r?.typeId}`, u = S.get(t.id);
  if (u && u.target === d && n - u.at < 20) return;
  let a = R(r), p;
  if (e.active) a === "hoe" && K(a, s, c) ? p = X(t, e.mode, s, s.typeId) : p = b(t, e.mode, s, c, r);
  else {
    let m = b(t, 0, s, c, r);
    p = m.length > 1 ? m : [];
  }
  e.labelToken = e.active && e.mode !== 0 && p.length > 0 ? `.c${Math.min(p.length, 64)}..mm${e.mode}.` : "";
  let h = p.map((m) => `${m.x},${m.y},${m.z}`).sort().join(";");
  if (u && u.shape === h && et(t.id)) {
    u.target = d, u.at = n;
    return;
  }
  S.set(t.id, { target: d, shape: h, at: n }), nt(t, p);
}
E.beforeEvents.playerBreakBlock.subscribe((t) => {
  let { player: e, block: n } = t, o = k(e);
  if (t.cancel || !o.active && !H(n, t.itemStack)) return;
  let s = e.getBlockFromViewDirection({ maxDistance: 10 })?.face ?? "Up", c = b(e, o.active ? o.mode : 0, n, s, t.itemStack);
  if (c.length < 2) return;
  let r = { x: n.x, y: n.y, z: n.z };
  z.run(() => {
    e.isValid && ($(e, o), st(e, c, r));
  });
});
var lt = (t) => t.inputInfo.lastInputModeUsed === Gt.Touch;
function mt(t, e) {
  e.active = !e.active, e.active || $(t, e);
}
function ht(t, e) {
  e.mode = (e.mode + 1) % ut.length;
  try {
    t.setDynamicProperty(dt, e.mode);
  } catch {
  }
}
E.beforeEvents.playerInteractWithBlock.subscribe((t) => {
  let { player: e, block: n, blockFace: o, itemStack: s } = t;
  if (t.cancel || !t.isFirstEvent) return;
  let c = k(e), r = R(s);
  if (!c.active || !K(r, n, o)) return;
  let l = n.typeId, d = { x: n.x, y: n.y, z: n.z };
  z.run(() => {
    if (!e.isValid) return;
    let u = e.dimension.getBlock(d);
    if (!u || !ct(r, u.typeId, l)) return;
    let a = X(e, c.mode, { dimension: e.dimension, ...d }, l, r, o, s);
    $(e, c), it(e, r, a, l, u.typeId);
  });
});
function pt(t, e) {
  let n = t.selectedSlotIndex;
  if (n === e.held) return;
  if (!lt(t)) {
    e.held = n;
    return;
  }
  let o = e.held, s = n === e.buttons.toggle && (e.active || t.isSneaking) && L(t, n), c = e.active && n === e.buttons.mode && L(t, n);
  if (!s && !c) {
    e.held = n;
    return;
  }
  t.selectedSlotIndex = o, s ? mt(t, e) : ht(t, e);
}
E.afterEvents.playerHotbarSelectedSlotChange.subscribe(({ player: t }) => {
  t?.isValid && pt(t, k(t));
});
function jt(t, e) {
  let L2 = e.labelToken ?? "";
  if (!lt(t) || (e.buttons = at(t, e.held), !e.active && !t.isSneaking)) return "nvm:" + L2;
  let { toggle: n, mode: o } = e.buttons, s = `nvm:${e.active ? ".on." : ".off."}`;
  return n >= 0 && (s += `.t${n + 1}.`), e.active && o >= 0 && (s += `.k${o + 1}.`), s + L2;
}
function Wt(t, e, n) {
  let o = jt(t, e);
  if (!(o === e.title && n - e.titleAt < 30)) try {
    t.onScreenDisplay.setTitle(o, { fadeInDuration: 0, stayDuration: o === "nvm:" ? 1 : 60, fadeOutDuration: 0 }), e.title = o, e.titleAt = n;
  } catch {
  }
}
z.runInterval(() => {
  let t = z.currentTick;
  for (let e of E.getAllPlayers()) {
    if (!e.isValid) continue;
    let n = k(e);
    pt(e, n), Ft(e, n, t), Wt(e, n, t);
  }
}, 1);
z.beforeEvents.startup.subscribe(({ customCommandRegistry: t }) => {
  let e = (n, o, s) => {
    t.registerCommand({ name: n, description: o, permissionLevel: Ut.Any, cheatsRequired: false }, (c) => {
      let r = c.initiator ?? c.sourceEntity;
      return r instanceof Pt ? (z.run(() => {
        r.isValid && s(r, k(r));
      }), { status: ft.Success }) : { status: ft.Failure, message: "" };
    });
  };
  e("nvm:toggle", "", mt), e("nvm:mode", "", ht);
});
