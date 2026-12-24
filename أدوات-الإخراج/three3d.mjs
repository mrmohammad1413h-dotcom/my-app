/* محرّك المجسّمات (three.js) لهوية «الرق والحبر»: كلمات بخط الرقعة الحقيقي تُبثق مجسّمة بحافة مشطوفة،
   وتلقي ظلها على الورق. المشهد يُرسم في كانفس WebGL جانبي، ثم يُلصق في الإطار بـ ctx.drawImage. */
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const SZ = 1080;
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
R.setPixelRatio(1); R.setSize(SZ, SZ, false); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;
R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.NoToneMapping;
const S = new THREE.Scene();
S.environment = new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; S.environmentIntensity = 0.12;
const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100); cam.position.set(0, 0, 7); cam.lookAt(0, 0, 0);
S.add(new THREE.HemisphereLight(0xfff6e8, 0x8a6a45, 0.6));
const sun = new THREE.DirectionalLight(0xfff4e6, 2.0); sun.position.set(-3, 5, 6); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.5, far: 30 }); sun.shadow.radius = 6; sun.shadow.bias = -0.0005;
S.add(sun);
// الورق: مستوى لا يُرى، يلتقط الظل فقط
const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ color: 0x5a3a22, opacity: 0.22 }));
floor.receiveShadow = true; floor.position.z = -0.6; S.add(floor);
let WORDS = {}; const OBJ = {};
function build(text, o = {}) {
  const d = WORDS[text]; if (!d) throw new Error('3D word missing: ' + text);
  const k = (o.height ?? 1) / d.upem;
  const sp = new SVGLoader().parse(`<svg><path d="${d.d}"/></svg>`).paths[0]; sp.userData.style.fillRule = 'nonzero';
  const depth = (o.depth ?? 0.24) / k, bev = (o.bevel ?? 0.03) / k;
  const geo = new THREE.ExtrudeGeometry(sp.toShapes(true), { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.8, bevelSegments: 5, curveSegments: 12 });
  geo.scale(k, k, k); geo.computeBoundingBox();
  const c = geo.boundingBox.getCenter(new THREE.Vector3()); geo.translate(-c.x, -c.y, -c.z); geo.computeVertexNormals();
  const face = new THREE.MeshStandardMaterial({ color: o.face ?? 0x9C3D2E, roughness: 0.6, metalness: 0, envMapIntensity: 0.15, transparent: true });
  const side = new THREE.MeshStandardMaterial({ color: o.side ?? 0x5E1C12, roughness: 0.7, metalness: 0, envMapIntensity: 0.15, transparent: true });
  const m = new THREE.Mesh(geo, [face, side]); m.castShadow = true;
  const g = new THREE.Group(); g.add(m); g.visible = false; g.userData = { size: geo.boundingBox.getSize(new THREE.Vector3()), mats: [face, side] };
  S.add(g); return g;
}
// منشور بوجوه مرسومة: draw(i, g, w, h) يرسم الوجه i على كانفس ثنائي الأبعاد
function buildPrism(faces, draw, o = {}) {
  const w = o.w ?? 3.4, h = o.h ?? 1.7, TW = 1024, TH = Math.round(1024 * h / w);
  const tex = i => { const c = document.createElement('canvas'); c.width = TW; c.height = i === 4 ? TW : TH; draw(i, c.getContext('2d'), c.width, c.height);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t };
  const plain = new THREE.MeshStandardMaterial({ color: o.edge ?? 0xE9DCC4, roughness: 0.8, transparent: true });
  // ترتيب BoxGeometry: px nx py ny pz nz — الوجوه المرئية بالدوران حول y: pz(0) ثم px(1) ثم nz(2) ثم nx(3)؛ والعلوي py(4) مربّع
  const M = [1, 3, 4, -1, 0, 2].map(k => k < 0 ? plain : (t => new THREE.MeshStandardMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.2, roughness: 0.75, transparent: true }))(tex(k)));
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w, 1, 1, 1), M); m.castShadow = true;
  const g = new THREE.Group(); g.add(m); g.visible = false; g.userData = { mats: [...new Set(M)] }; S.add(g); return g;
}
// ورقة مصحف تنقلب بانحناء حقيقي: الكعب على الحافة اليمنى، وتُقلب من اليسار إلى اليمين
function buildLeaf(canvas, o = {}) {
  const w = o.w ?? 2.6, h = o.h ?? 3.6, N = 48;
  const geo = new THREE.PlaneGeometry(w, h, N, 1);
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const front = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22, roughness: 0.85, side: THREE.FrontSide, transparent: true });
  const back = new THREE.MeshStandardMaterial({ color: 0xF1E7D6, emissive: 0xF1E7D6, emissiveIntensity: 0.25, roughness: 0.9, side: THREE.BackSide, transparent: true });
  const g = new THREE.Group(); for (const m of [front, back]) { const me = new THREE.Mesh(geo, m); me.castShadow = true; me.receiveShadow = !!o.receive; g.add(me) }
  g.visible = false; g.userData = { mats: [front, back], tex, geo, w, N, x0: Float32Array.from(geo.attributes.position.array) }; S.add(g); return g;
}
function curl(g, th) {
  const { geo, w, N, x0 } = g.userData, pos = geo.attributes.position, ds = w / N;
  const c = 2.2 * Math.sin(Math.min(th, Math.PI)) / w; const P = []; let x = w / 2, z = 0;
  for (let j = 0; j <= N; j++) { P.push([x, z]); const ph = Math.min(Math.PI, th + c * (j + 0.5) * ds); x -= Math.cos(ph) * ds; z += Math.sin(ph) * ds }
  for (let i = 0; i < pos.count; i++) { const j = Math.round((w / 2 - x0[i * 3]) / ds); pos.setX(i, P[j][0]); pos.setZ(i, P[j][1]) }
  pos.needsUpdate = true; geo.computeVertexNormals();
}
// لفافة ورق: الجزء المفتوح مستوٍ من الأعلى، والباقي ملفوف حول أسطوانة تنزل كلما انفتحت
function buildScroll(canvas, o = {}) {
  const w = o.w ?? 2.4, h = o.h ?? 4.8, N = 220;
  const geo = new THREE.PlaneGeometry(w, h, 1, N); geo.translate(0, -h / 2, 0);
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const front = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22, roughness: 0.85, side: THREE.FrontSide, transparent: true });
  const back = new THREE.MeshStandardMaterial({ color: 0xE9DCC4, emissive: 0xE9DCC4, emissiveIntensity: 0.2, roughness: 0.9, side: THREE.BackSide, transparent: true });
  const g = new THREE.Group(); for (const m of [front, back]) { const me = new THREE.Mesh(geo, m); me.castShadow = true; me.receiveShadow = true; g.add(me) }
  const rodM = new THREE.MeshStandardMaterial({ color: 0x6B4A32, roughness: 0.55, transparent: true });
  const capM = new THREE.MeshStandardMaterial({ color: 0x9C3D2E, roughness: 0.5, transparent: true });
  const mkRod = r => { const rg = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, w + 0.22, 32), rodM); c.rotation.z = Math.PI / 2; c.castShadow = true; rg.add(c);
    for (const sx of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(r * 1.45, 20, 14), capM); k.position.x = sx * (w / 2 + 0.13); k.castShadow = true; rg.add(k) } g.add(rg); return rg };
  const top = mkRod(0.055); top.position.set(0, 0.03, 0.02);
  const bot = mkRod(0.05);
  g.visible = false; g.userData = { mats: [front, back, rodM, capM], tex, geo, h, N, y0: Float32Array.from(geo.attributes.position.array), bot }; S.add(g); return g;
}
function unroll(g, L) {
  const { geo, h, y0, bot } = g.userData, pos = geo.attributes.position; const r = 0.085;
  for (let i = 0; i < pos.count; i++) { const d = -y0[i * 3 + 1]; let y, z;
    if (d <= L) { y = -d; z = 0 } else { const rr = r + 0.006 * (d - L) / (2 * Math.PI * r); const an = (d - L) / rr; y = -L - rr * Math.sin(an); z = rr * (1 - Math.cos(an)) }
    pos.setY(i, y); pos.setZ(i, z) }
  pos.needsUpdate = true; geo.computeVertexNormals(); bot.position.set(0, -L, r);
}
window.R3 = {
  scroll(name, canvas, o) { return OBJ[name] || (OBJ[name] = buildScroll(canvas, o)) },
  scrollUpdate(name, L) { const g = OBJ[name]; g.userData.tex.needsUpdate = true; unroll(g, L) },
  leaf(name, canvas, o) { return OBJ[name] || (OBJ[name] = buildLeaf(canvas, o)) },
  leafUpdate(name, th = 0) { const g = OBJ[name]; g.userData.tex.needsUpdate = true; curl(g, th) },
  prism(name, faces, draw, o) { return OBJ[name] || (OBJ[name] = buildPrism(faces, draw, o)) },
  ready: (async () => { WORDS = await (await fetch(window.WORDS3D || 'words3d.json')).json(); return true })(),
  obj(name, text, o) { return OBJ[name] || (OBJ[name] = build(text, o)) },
  hideAll() { for (const k in OBJ) OBJ[k].visible = false },
  // st: {x,y,z,rx,ry,rz,s,al}
  set(name, st) { const g = OBJ[name]; g.visible = (st.al ?? 1) > 0.005; g.position.set(st.x || 0, st.y || 0, st.z || 0); g.rotation.set(st.rx || 0, st.ry || 0, st.rz || 0);
    g.scale.setScalar(st.s ?? 1); for (const m of g.userData.mats) { m.opacity = st.al ?? 1 } },
  cam(st = {}) { cam.position.set(st.x || 0, st.y || 0, st.z ?? 7); cam.lookAt(st.lx ?? 0, st.ly ?? 0, 0); },
  shadow(op) { floor.material.opacity = op },
  sun(x = -3, y = 5, z = 6) { sun.position.set(x, y, z) },
  // مقاس الكانفس: مربّع (الافتراضي) أو عمودي بملء الشاشة، مع حفظ حجم الأجسام بالبكسل
  frame(w = SZ, h = SZ) { if (R.domElement.width !== w || R.domElement.height !== h) { R.setSize(w, h, false); cam.aspect = w / h; cam.fov = 2 * Math.atan(Math.tan(16 * Math.PI / 180) * h / SZ) * 180 / Math.PI; cam.updateProjectionMatrix() } },
  render() { R.render(S, cam); return R.domElement },
  SZ, THREE
};
