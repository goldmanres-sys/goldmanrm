// Goldman 3D introduction (three.js). Source for intro.min.js: npx esbuild intro.js --bundle --minify --format=esm --loader:.svg=text --outfile=intro.min.js
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import markSvg from './mark.svg';

const root = document.getElementById('intro'), canvas = document.getElementById('introCanvas');
const caps = [...root.querySelectorAll('.icap')], ticks = [...root.querySelectorAll('.idots button')];
const START = [0, 4.6, 9.2, 13.8, 18.6, 24.6], END = 30;
const cl = x => Math.min(1, Math.max(0, x)), pr = (t, a, b) => cl((t - a) / (b - a));
const io = x => { x = cl(x); return x * x * (3 - 2 * x); }, out = x => 1 - Math.pow(1 - cl(x), 3);
const back = x => { x = cl(x); return 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2); };
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

// Materials and small builders
const mat = (c, o = {}) => new THREE.MeshStandardMaterial({color: c, roughness: .55, metalness: .02, ...o});
const gold = new THREE.MeshStandardMaterial({color: '#FFC53D', roughness: .28, metalness: .7, envMapIntensity: 2.6, emissive: '#d08a10', emissiveIntensity: .5});
const kraft = mat('#C8975A', {roughness: .9}), pulp = mat('#B99B74', {roughness: 1}), white = mat('#FFFDF6', {roughness: .45}),
  green = mat('#2BB673', {roughness: .4}), deep = mat('#0F5C3A', {roughness: .5}), dark = mat('#2a2a2c', {roughness: .5}), cream = mat('#FFF1D0');
const mesh = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
const box = (w, h, d, m, r = .06) => mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m);
const cyl = (a, b, h, m, s = 40) => mesh(new THREE.CylinderGeometry(a, b, h, s), m);
const at = (o, x, y, z) => (o.position.set(x, y, z), o);
const group = (...c) => { const g = new THREE.Group(); g.add(...c); return g; };
const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const face = (w, h, draw) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({map: tex(Math.round(w * 220), Math.round(h * 220), draw), roughness: .6, transparent: true}));
const extr = (s, d, m, b = .03) => { const g = new THREE.ExtrudeGeometry(s, {depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 16}); g.center(); return mesh(g, m); };
const pop = (o, k) => { o.visible = k > 0; o.scale.setScalar(Math.max(.0001, back(k)) * (o.userData.s || 1)); };

function mark() {
  const g = new THREE.Group();
  new SVGLoader().parse(markSvg).paths.forEach(p => SVGLoader.createShapes(p).forEach(s => g.add(new THREE.Mesh(new THREE.ExtrudeGeometry(s, {depth: 1, bevelEnabled: false, curveSegments: 3}), gold))));
  const b = new THREE.Box3().setFromObject(g), z = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3()), k = 3 / z.y;
  g.children.forEach(x => { x.geometry.translate(-c.x, -c.y, -.5); x.geometry.scale(k, -k, .26); x.geometry.computeVertexNormals(); x.castShadow = true; });
  return g;
}
gold.side = THREE.DoubleSide;
function bubble(label, m, col) {
  const s = new THREE.Shape(), w = .62, h = .42, r = .16;
  s.moveTo(-w + r, -h); s.lineTo(-.25, -h); s.lineTo(-.38, -h - .24); s.lineTo(.02, -h); s.lineTo(w - r, -h); s.quadraticCurveTo(w, -h, w, -h + r); s.lineTo(w, h - r); s.quadraticCurveTo(w, h, w - r, h); s.lineTo(-w + r, h); s.quadraticCurveTo(-w, h, -w, h - r); s.lineTo(-w, -h + r); s.quadraticCurveTo(-w, -h, -w + r, -h);
  const f = face(1.1, .7, (c, W, H) => { c.fillStyle = col; c.font = `900 ${H * .56}px Inter,"PingFang SC","Noto Sans SC",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, W / 2, H / 2); });
  return group(extr(s, .16, m, .04), at(f, 0, .12, .14));
}
function paper() {
  const f = face(1.36, 1.86, (c, W, H) => { c.fillStyle = '#0F5C3A'; c.fillRect(W * .1, H * .08, W * .5, H * .05); c.fillStyle = '#cfc6b2'; for (let i = 0; i < 9; i++) c.fillRect(W * .1, H * (.2 + i * .065), W * (i % 4 == 3 ? .5 : .8), H * .022); c.fillStyle = '#F6C445'; c.beginPath(); c.arc(W * .78, H * .88, W * .09, 0, 7); c.fill(); });
  return group(box(1.5, 2, .05, white, .02), at(f, 0, 0, .031));
}
function bottle() {
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(.305, .305, .5, 32, 1, true), new THREE.MeshStandardMaterial({roughness: .5, map: tex(512, 160, (c, W, H) => { c.fillStyle = '#0F5C3A'; c.fillRect(0, 0, W, H); c.fillStyle = '#F6C445'; [0, .5].forEach(o => { const x = W * (.25 + o), y = H / 2; c.fillRect(x - 12, y - 42, 24, 84); c.fillRect(x - 42, y - 12, 84, 24); }); })}));
  lab.rotation.y = 0;
  return group(at(cyl(.3, .3, 1, mat('#dff6ea', {roughness: .12, transparent: true, opacity: .92})), 0, .5, 0), at(lab, 0, .48, 0), at(cyl(.12, .3, .16, mat('#dff6ea', {roughness: .12})), 0, 1.07, 0), at(cyl(.12, .12, .12, white), 0, 1.2, 0), at(cyl(.04, .04, .2, white, 16), 0, 1.33, 0), at(box(.34, .09, .14, white, .04), .08, 1.45, 0));
}
function cup() {
  return group(at(cyl(.32, .24, .78, white), 0, .39, 0), at(cyl(.315, .275, .36, kraft), 0, .42, 0), at(cyl(.35, .35, .07, dark), 0, .8, 0), at(cyl(.28, .33, .08, dark), 0, .87, 0));
}
function tray() {
  const g = group(at(box(2.3, .16, 2.3, pulp, .08), 0, .1, 0));
  [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]].forEach(([x, z]) => {
    const r = mesh(new THREE.TorusGeometry(.38, .075, 12, 36), pulp); r.rotation.x = Math.PI / 2; g.add(at(r, x, .34, z), at(mesh(new THREE.CylinderGeometry(.42, .5, .26, 36, 1, true), pulp), x, .22, z), at(cyl(.34, .34, .02, mat('#8d7350', {roughness: 1})), x, .2, z)); });
  g.add(at(box(.5, .34, .5, pulp, .1), 0, .28, 0));
  return g;
}
const carrier = () => { const g = tray(); [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]].forEach(([x, z]) => g.add(at(cup(), x, .22, z))); return g; };
function bag() {
  const h = z => { const o = mesh(new THREE.TorusGeometry(.24, .03, 10, 30, Math.PI), kraft); return at(o, 0, 1.4, z); };
  return group(at(box(1.05, 1.4, .55, kraft, .03), 0, .7, 0), h(.2), h(-.2));
}
function person(c, hair) {
  return group(at(mesh(new THREE.CapsuleGeometry(.3, .42, 8, 24), c), 0, .5, 0), at(mesh(new THREE.SphereGeometry(.24, 28, 20), mat('#D9A074')), 0, 1.2, 0), at(mesh(new THREE.SphereGeometry(.255, 28, 16, 0, 7, 0, 1.4), mat(hair)), 0, 1.23, -.03));
}
function shield() {
  const h = new THREE.Shape(); h.moveTo(0, .8); h.quadraticCurveTo(.33, .64, .64, .6); h.quadraticCurveTo(.7, -.33, 0, -.8); h.quadraticCurveTo(-.7, -.33, -.64, .6); h.quadraticCurveTo(-.33, .64, 0, .8);
  const k = new THREE.Shape(); [[-.36, .02], [-.24, .14], [-.08, -.03], [.27, .33], [.39, .21], [-.08, -.27]].forEach((p, i) => i ? k.lineTo(...p) : k.moveTo(...p));
  return at(group(extr(h, .16, green, .05), at(extr(k, .08, white, .02), 0, 0, .18)), 0, .9, 0);
}
function chart() { return group(...[[.5, kraft], [.85, green], [1.2, gold], [1.6, gold]].map(([h, m], i) => at(box(.26, h, .3, m, .05), -.54 + i * .36, h / 2, 0))); }
function laptop() {
  const s = face(1.42, .86, (c, W, H) => { c.fillStyle = '#0F5C3A'; c.fillRect(0, 0, W, H); c.fillStyle = '#FFF6E3'; c.fillRect(W * .06, H * .1, W * .4, H * .34); c.fillRect(W * .06, H * .54, W * .4, H * .34); c.fillStyle = '#F6C445'; c.fillRect(W * .54, H * .1, W * .4, H * .78); c.fillStyle = '#1E8A55'; [.3, .5, .7].forEach((h, i) => c.fillRect(W * (.59 + i * .11), H * (.82 - h * .8), W * .07, H * h * .8)); });
  const lid = group(box(1.55, 1, .06, dark, .05), at(s, 0, 0, .034)); lid.position.set(0, .56, -.48); lid.rotation.x = -.22;
  return group(at(box(1.55, .08, 1, dark, .04), 0, .06, .05), lid);
}

export function boot() {
  const r = new THREE.WebGLRenderer({canvas, alpha: true, antialias: true, powerPreference: 'low-power'});
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NeutralToneMapping;
  const sc = new THREE.Scene(), pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .55;
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 60);
  const sun = new THREE.DirectionalLight('#fff0d0', 2.4); sun.position.set(4, 8, 6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, {left: -5, right: 5, top: 5, bottom: -4, near: 1, far: 22}); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 5; sc.add(sun);
  const rim = new THREE.PointLight('#5BE39A', 30, 20); rim.position.set(-5, 3, -4); sc.add(rim);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({opacity: .32})); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.5; floor.receiveShadow = true; sc.add(floor);
  const S = START.map(() => { const g = new THREE.Group(); sc.add(g); return g; });

  // Mark, shared by the opening and the ending
  const M = mark(); sc.add(M);
  // Gold dust that gathers into the mark
  const N = 1500, tgt = new Float32Array(N * 3), src = new Float32Array(N * 3), pos = new Float32Array(N * 3), src2 = M.children.map(c => c.geometry.attributes.position);
  const tri = new THREE.Vector3(), tb = new THREE.Vector3(), tc = new THREE.Vector3();
  // pick by triangle area so thin edges are not overweighted
  const tris = []; let area = 0; src2.forEach((p, pi) => { const ix = M.children[pi].geometry.index; const n = ix ? ix.count : p.count; for (let i = 0; i < n; i += 3) { const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2; tri.fromBufferAttribute(p, a); tb.fromBufferAttribute(p, b).sub(tri); tc.fromBufferAttribute(p, c).sub(tri); area += tb.cross(tc).length(); tris.push([area, p, a, b, c]); } });
  for (let i = 0; i < N; i++) {
    const w = rnd() * area; let lo = 0, hi = tris.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; tris[m][0] < w ? lo = m + 1 : hi = m; }
    const [, p, a, b, c] = tris[lo]; let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    tri.fromBufferAttribute(p, a); tb.fromBufferAttribute(p, b).sub(tri).multiplyScalar(u); tc.fromBufferAttribute(p, c).sub(tri).multiplyScalar(v); tri.add(tb).add(tc).toArray(tgt, i * 3);
    const q = rnd() * 6.283, R = 3 + rnd() * 5; src.set([Math.cos(q) * R, (rnd() - .5) * 7, Math.sin(q) * R], i * 3);
  }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dot = tex(64, 64, c => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.4, '#ffe39a'); g.addColorStop(1, '#ffe39a00'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  const pmz = new THREE.PointsMaterial({color: '#F6C445', size: .075, map: dot, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending});
  const dust = new THREE.Points(pg, pmz); dust.frustumCulled = false; sc.add(dust);
  // Slow background sparkle
  const bg = new THREE.BufferGeometry(), bp = new Float32Array(360); for (let i = 0; i < 120; i++) bp.set([(rnd() - .5) * 16, (rnd() - .5) * 9, -2 - rnd() * 6], i * 3); bg.setAttribute('position', new THREE.BufferAttribute(bp, 3));
  const spark = new THREE.Points(bg, new THREE.PointsMaterial({color: '#F6C445', size: .07, map: dot, transparent: true, opacity: .55, depthWrite: false})); sc.add(spark);

  // 1. 2017, words
  const docs = [[-1.15, -.1, -.5, .3], [.2, .05, 0, -.05], [1.45, -.15, -.6, -.35]].map(([x, y, z, ry]) => { const p = paper(); p.userData.b = [x, y, z, ry]; S[1].add(p); return p; });
  const bub = [bubble('EN', gold, '#17181A'), bubble('BM', green, '#ffffff'), bubble('中文', cream, '#0F5C3A')]; [[-1.6, 1.35, .5], [.15, 1.65, .4], [1.8, 1.25, .5]].forEach((p, i) => { bub[i].userData.b = p; S[1].add(bub[i]); });
  // 2. 2020, sanitiser
  const bots = []; for (let z = 0; z < 4; z++) for (let x = 0; x < 5 + z % 2; x++) { const b = bottle(); b.userData.b = [(x - (4 + z % 2) / 2) * .84, -1.5, 1.3 - z * .95]; b.userData.d = z * .18 + Math.abs(x - 2) * .08; b.position.set(...b.userData.b); b.rotation.y = -1.2; S[2].add(b); bots.push(b); }
  const heart = (() => { const h = new THREE.Shape(); h.moveTo(0, .25); h.bezierCurveTo(0, .45, -.28, .6, -.45, .42); h.bezierCurveTo(-.68, .18, -.4, -.12, 0, -.45); h.bezierCurveTo(.4, -.12, .68, .18, .45, .42); h.bezierCurveTo(.28, .6, 0, .45, 0, .25); return extr(h, .16, gold, .06); })(); heart.userData.s = 1.15; S[2].add(at(heart, 0, 1.35, 0));
  // 3. 2021 to 2023, the loop
  const ring = new THREE.Group(); S[3].add(ring); ring.position.y = .1; ring.rotation.x = 1.15;
  for (let i = 0; i < 3; i++) { const a = new THREE.Group(), arc = mesh(new THREE.TorusGeometry(2.05, .13, 14, 60, 1.62), i == 1 ? gold : green), tip = mesh(new THREE.ConeGeometry(.33, .55, 28), i == 1 ? gold : green); tip.position.set(Math.cos(1.72) * 2.05, Math.sin(1.72) * 2.05, 0); tip.rotation.z = 1.72; a.add(arc, tip); a.rotation.z = i * 2.094; ring.add(a); }
  const candle = new THREE.Group(); { const pts = []; for (let i = 0; i <= 14; i++) { const q = i / 14 * 1.45; pts.push(new THREE.Vector2(Math.sin(q) * .95 + .001, -Math.cos(q) * .95)); } const shell = mesh(new THREE.LatheGeometry(pts, 48), new THREE.MeshStandardMaterial({color: '#5b3a22', roughness: .95, side: THREE.DoubleSide}));
    const rimm = mesh(new THREE.TorusGeometry(.93, .06, 12, 48), mat('#f3e6cf')); rimm.rotation.x = Math.PI / 2; candle.add(shell, at(rimm, 0, -.11, 0), at(cyl(.88, .84, .12, cream), 0, -.19, 0), at(cyl(.02, .02, .22, dark, 8), 0, -.03, 0)); }
  const flame = new THREE.Mesh(new THREE.SphereGeometry(.13, 20, 20), new THREE.MeshBasicMaterial({color: '#FFD76A'})); flame.scale.set(.8, 1.8, .8); candle.add(at(flame, 0, .27, 0)); const fl = new THREE.PointLight('#FFB84d', 6, 6); candle.add(at(fl, 0, .6, .2)); candle.position.y = -.1; candle.userData.s = 1.15; S[3].add(candle);
  // 4. 2025, pressed fibre
  const press = new THREE.Group(); S[4].add(press); press.position.y = -1.42;
  const lower = at(box(2.9, .3, 2.9, deep, .08), 0, .15, 0), upper = group(at(box(2.9, .34, 2.9, gold, .08), 0, .17, 0), at(cyl(.22, .22, 9, mat('#e4e4e6', {metalness: .35, roughness: .3})), 0, 4.8, 0)); press.add(lower, upper);
  const matt = at(box(2.5, .34, 2.5, mat('#EFE3CB', {roughness: 1}), .15), 0, .5, 0), tr = at(tray(), 0, .3, 0), cups = [[-.55, -.55], [.55, -.55], [-.55, .55], [.55, .55]].map(([x, z]) => { const c = cup(); c.userData.b = [x, .52, z]; press.add(c); return c; }); press.add(matt, tr);
  const FN = 420, fp = new Float32Array(FN * 3), fs = [...Array(FN)].map(() => [(rnd() - .5) * 2.4, rnd(), (rnd() - .5) * 2.4]), fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.BufferAttribute(fp, 3));
  const fibre = new THREE.Points(fg, new THREE.PointsMaterial({color: '#FFF3DA', size: .11, map: dot, transparent: true, depthWrite: false})); fibre.frustumCulled = false; press.add(fibre);
  // 5. Today, everything round the mark
  const orb = new THREE.Group(); S[5].add(orb); orb.position.y = -1.5;
  const items = [group(at(person(green, '#2b211c'), -.36, 0, 0), at(person(gold, '#4a2f1c'), .36, 0, .1)), shield(), chart(), laptop(), at(bubble('A文', gold, '#17181A'), 0, .85, 0), group(at(carrier(), -.35, 0, .2), at(bag(), .75, 0, -.5))];
  items.forEach((o, i) => { const p = group(at(cyl(.92, 1, .16, i % 2 ? deep : white, 56), 0, .08, 0), at(o, o.position.x, o.position.y + .16, o.position.z)); if (i == 5) o.scale.setScalar(.62); else if (i == 4) o.scale.setScalar(1.15); p.userData.s = .92; const a = (i + .5) / 6 * 6.283; p.position.set(Math.sin(a) * 2.75, 0, Math.cos(a) * 2.75); orb.add(p); items[i] = p; });

  let W = 1, H = 1, drag = 0, spin = 0;
  function size() {
    W = root.clientWidth; H = root.clientHeight; r.setPixelRatio(Math.min(devicePixelRatio || 1, W < 700 ? 1.5 : 1.75)); r.setSize(W, H, false);
    cam.aspect = W / H; const wide = W > 860;
    // keep the scene clear of the words: right half on wide screens, upper part on phones
    if (wide) cam.setViewOffset(W, H, -W * .2, 0, W, H); else cam.setViewOffset(W, H, 0, H * .17, W, H);
    cam.updateProjectionMatrix();
    dist = wide ? Math.max(9.6, 9.6 * 1.62 / (W / H)) : Math.max(10.4, 7 / (W / H));
    zoom = wide ? [1, 1, 1.04, .95, 1.05, 1.28] : [1, 1.3, 1.28, 1.2, 1.25, 1.75];
  }
  let dist = 10, zoom = [1, 1, 1, 1, 1, 1], shown = -1;
  function render(t, idle = 0) {
    const n = START.reduce((a, s, i) => t >= s ? i : a, 0);
    S.forEach((g, i) => { const a = START[i], b = START[i + 1] ?? 1e9, k = i == 0 ? 1 : pr(t, a - .1, a + .5), o = io(pr(t, b - .55, b)); g.visible = t >= a - .1 && t < b; g.position.y = -o * .6; g.scale.setScalar(Math.max(.001, 1 - o)); g.rotation.y = (1 - out(k)) * -.5 + o * .8; });
    // mark
    const g0 = io(pr(t, .2, 2.4)), solid = pr(t, 1.7, 2.6), o0 = io(pr(t, START[1] - .6, START[1])), e = pr(t, START[5] + .1, START[5] + 1.2), last = t >= START[5];
    M.visible = last ? e > 0 : solid > 0 && o0 < 1; gold.opacity = 1;
    if (last) { M.position.set(0, .7, 0); M.scale.setScalar(.95 * Math.max(.001, back(e))); M.rotation.y = (1 - out(e)) * -5 + Math.sin(idle * .7) * .35 + spin; }
    else { M.position.set(0, .1, 0); M.scale.setScalar(Math.max(.001, (.75 + .25 * back(solid)) * (1 - o0) * out(solid * 1.6))); M.rotation.y = Math.sin((t - 2.2) * 1.1) * .4 + o0 * 3; }
    dust.visible = t < START[1]; pmz.opacity = (1 - pr(t, 2.1, 3.2) * .75) * (1 - o0);
    if (dust.visible) { for (let i = 0; i < N; i++) { const d = io(cl(g0 * 1.35 - (i % 100) / 100 * .35)), j = i * 3, q = (1 - d) * 3 + t * .15 * (1 - d), c = Math.cos(q), s = Math.sin(q), burst = pr(t, 2.1, 3.6) * (i % 3 ? .12 : 1.3); const x = src[j] + (tgt[j] - src[j]) * d, z = src[j + 2] + (tgt[j + 2] - src[j + 2]) * d, f = 1 + burst; pos[j] = (x * c - z * s) * f; pos[j + 1] = (src[j + 1] + (tgt[j + 1] - src[j + 1]) * d) * f + .1; pos[j + 2] = (x * s + z * c) * f; } pg.attributes.position.needsUpdate = true; }
    spark.rotation.y = Math.sin(t * .1) * .1; spark.position.y = Math.sin(t * .4) * .2;
    // 1
    let u = t - START[1]; if (S[1].visible) { docs.forEach((d, i) => { const [x, y, z, ry] = d.userData.b, k = pr(u, .1 + i * .22, 1 + i * .22); d.position.set(x, y - .2 - (1 - back(k)) * 3.4 + Math.sin(t * 1.4 + i) * .05, z); d.rotation.set(-.06, ry + (1 - out(k)) * 2.5, (1 - out(k)) * .5); }); bub.forEach((b, i) => { const p = b.userData.b; pop(b, pr(u, 1 + i * .3, 1.6 + i * .3)); b.position.set(p[0], p[1] + Math.sin(t * 1.8 + i * 1.7) * .08, p[2]); b.rotation.y = Math.sin(t * .9 + i) * .22; }); }
    // 2
    u = t - START[2]; if (S[2].visible) { bots.forEach(b => { const k = pr(u, .1 + b.userData.d, .75 + b.userData.d); b.visible = k > 0; b.position.y = -1.5 - (1 - back(k)) * 1.6 + Math.max(0, Math.sin((u - 1.6) * 3 - b.userData.b[0] * 1.2)) * .1 * pr(u, 1.6, 2); b.scale.setScalar(Math.max(.001, out(k))); }); pop(heart, pr(u, 1.4, 2)); heart.rotation.y = u * 1.3; heart.scale.multiplyScalar(1 + Math.max(0, Math.sin(u * 5)) * .06); S[2].rotation.y += Math.sin(u * .5) * .16; }
    // 3
    u = t - START[3]; if (S[3].visible) { ring.children.forEach((a, i) => { const k = back(pr(u, .15 + i * .3, .8 + i * .3)); a.scale.setScalar(Math.max(.001, k)); }); ring.rotation.z = -u * -.75; pop(candle, pr(u, .7, 1.4)); candle.rotation.y = u * .4; flame.scale.set(.8, 1.7 + Math.sin(t * 11) * .15, .8); fl.intensity = 6 + Math.sin(t * 13) * 1.2; }
    // 4: fibre falls, the press closes, the carrier comes out, cups drop in
    u = t - START[4]; if (S[4].visible) { const fall = pr(u, .1, 1.7), dn = io(pr(u, 1.7, 2.3)) * (1 - io(pr(u, 2.8, 3.4))), formed = u > 2.5; fibre.visible = u < 1.9; for (let i = 0; i < FN; i++) { const [x, d, z] = fs[i], k = cl(fall * 1.9 - d * .9), yy = .5 + fall * .12 + (1 - k * k) * 3.4; fp.set([x + Math.sin(d * 40 + t * 2) * .12 * (1 - k), yy, z], i * 3); } fg.attributes.position.needsUpdate = true; fibre.material.opacity = (1 - pr(u, 1.5, 1.9)) * pr(u, 0, .3);
      matt.visible = !formed && fall > .25; matt.scale.set(1, Math.max(.01, pr(fall, .25, 1) * (1 - dn * .55)), 1); matt.position.y = .32 + .17 * matt.scale.y; tr.visible = formed; upper.position.y = 2.75 - dn * 2.05 + io(pr(u, 3.2, 4)) * 4; const up = io(pr(u, 3, 3.7)); tr.position.y = .3 + up * .5; tr.rotation.y = up * .5; cups.forEach((c, i) => { const k = pr(u, 3.7 + i * .17, 4.2 + i * .17), q = tr.rotation.y, [x, y, z] = c.userData.b; c.visible = k > 0; c.position.set(x * Math.cos(q) + z * Math.sin(q), tr.position.y + .22 + (1 - k * k) * 2.6, z * Math.cos(q) - x * Math.sin(q)); }); press.rotation.y = .35 + u * .07; }
    // 5
    if (S[5].visible) { u = t - START[5]; orb.rotation.y = (1 - out(pr(u, .3, 2.6))) * -2.2 + idle * .22 + spin; items.forEach((p, i) => { pop(p, pr(u, .5 + i * .16, 1.15 + i * .16)); p.rotation.y = -orb.rotation.y; }); }
    const cx = last ? 0 : Math.sin(t * .35) * .9, cy = [.5, .7, 1.7, 1.9, 2.5, 2.3][n]; const z = START.reduce((v, a, i) => i ? v + (zoom[i] - zoom[i - 1]) * io(pr(t, a - .5, a + .3)) : v, zoom[0]); cam.position.set(cx, last ? 3.4 : cy, dist * z); cam.lookAt(0, last ? -.35 : 0, 0);
    r.render(sc, cam);
    if (n !== shown) { shown = n; caps.forEach((c, i) => c.classList.toggle('on', i === n)); ticks.forEach((b, i) => i === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')); }
    ticks.forEach((b, i) => b.style.setProperty('--p', pr(t, START[i], START[i + 1] ?? END)));
  }

  // Playback
  const btn = document.getElementById('introPlay'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let seenIt = false; try { seenIt = !!sessionStorage.goldmanIntro; sessionStorage.goldmanIntro = 1; } catch {} // plays once per visit
  let t = still || seenIt ? END : 0, idle = 0, playing = !still, seen = true, lastT = 0, raf = 0;
  const label = () => { const e = t >= END; btn.textContent = e && !playing || e ? 'Replay' : playing ? 'Pause' : 'Play'; };
  const loop = now => { raf = 0; const dt = Math.min(.05, (now - lastT) / 1000 || 0); lastT = now; if (playing) { t = Math.min(END, t + dt); if (t >= START[5]) idle += dt; if (idle > 24) playing = false; } if (!grab) drag *= .94; spin += drag * (grab ? 0 : 1); render(t, idle); label(); if (seen && !document.hidden && (playing || Math.abs(drag) > .0005 || grab)) kick(); };
  const kick = () => { if (!raf) { raf = requestAnimationFrame(loop); } };
  const go = () => { lastT = performance.now(); kick(); };
  btn.onclick = () => { if (t >= END) { t = 0; idle = 0; spin = 0; playing = true; } else playing = !playing; label(); go(); };
  ticks.forEach((b, i) => b.onclick = () => { t = i === 5 && still ? END : START[i] + (still ? 3.4 : 0); idle = 0; playing = !still; go(); });
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) go(); }, {threshold: .05}).observe(root);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) go(); });
  let grab = false, px = 0; canvas.addEventListener('pointerdown', e => { grab = true; px = e.clientX; go(); }); addEventListener('pointermove', e => { if (grab) { drag = (e.clientX - px) * .008; spin += drag; px = e.clientX; go(); } }, {passive: true}); ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { if (grab) { grab = false; go(); } }));
  new ResizeObserver(() => { size(); render(t, idle); }).observe(root);
  size(); render(t, idle); label(); root.classList.add('ready'); go();
  window.goldmanIntro = {render: (x, i = 0) => { playing = false; t = x; render(x, i); }};
}
try { boot(); } catch (e) { root.classList.add('flat'); console.warn('3D introduction unavailable', e.message); }
