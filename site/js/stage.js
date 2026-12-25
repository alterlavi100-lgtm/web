// The haircut: a field of hair that a chrome clipper mows. One WebGL canvas, moved between the opening and the scroll scene.
import * as T from '../vendor/three.module.min.js';
const HAIR = `
attribute vec4 aR; attribute vec3 aD; uniform float uP,uN,uT,uFly; uniform vec2 uV; uniform vec3 uL,uB; varying float vS,vG,vA,vC;
float cutAt(vec2 q,out float c){ float k=clamp(q.x/uV.x+.5,0.,.9999)*uN; c=uN-1.-floor(k); float y=clamp(q.y/uV.y+.5,0.,1.); if(mod(c,2.)>.5) y=1.-y; return c+y*.84; }
void main(){
  vec2 q=aR.xy*uV; float c; float at=cutAt(q,c)+aR.z*.012; float age=uP-at; float s=position.y; float side=position.x;
  float k=smoothstep(0.,.018,age), stub=.085*(1.-smoothstep(.10,.75,age)); float L=aD.y; float a=aD.x;
  vec2 to=q-uB.xy; float near=exp(-dot(to,to)*2.6)*uB.z; a+=near*(.5+.3*sin(uT*60.+aR.z*40.))*sign(to.x+.001)*(1.-k);
  a+=sin(uT*.7+q.x*1.7+q.y*1.1)*.05; vec2 d=vec2(cos(a),sin(a)); vec2 n=vec2(-d.y,d.x); vec3 p; vec3 tg; float W=aD.z;
  if(uFly<.5){ float len=mix(L,stub,k); float b=(aR.w-.5)*.7; p=vec3(q+d*len*s+n*len*b*s*s, .015+len*(.42*s-.30*s*s)); tg=normalize(vec3(d+n*2.*b*s,.42-.6*s)); vA=(age>.8)?0.:1.; }
  else { float t=age*3.2; float al=step(0.,age)*(1.-smoothstep(.45,.95,age)); float r=aR.z*6.28+t*(aR.w-.5)*9.; vec2 e=vec2(cos(a+r),sin(a+r)); vec2 v=vec2((aR.z-.5)*2.2,(aR.w-.2)*1.6); vec3 o=vec3(q+d*L*.5+v*t*.55+vec2(0.,-1.9*t*t*.5),.25+t*.55*aR.w); p=o+vec3(e*L*.55*(s-.5)+vec2(-e.y,e.x)*L*.22*s*s,0.); tg=vec3(e,0.); n=vec2(-e.y,e.x); vA=al; W*=1.25; }
  p.xy+=n*side*W*(1.-s*.75); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
  vec3 l=normalize(uL-p), v2=normalize(cameraPosition-p), h=normalize(l+v2); float th=dot(tg,h); vS=pow(max(0.,1.-th*th),70.)*(.35+.9*aR.z)/(1.+.22*dot(uL-p,uL-p)); vG=aR.w; vC=s;
  float th2=dot(tg,normalize(normalize(vec3(-2.5,2.6,2.2)-p)+v2)); vS+=pow(max(0.,1.-th2*th2),38.)*.13;
  if(vA<.01) gl_Position=vec4(2.,2.,2.,1.);
}`;
const HF = `precision mediump float; varying float vS,vG,vA,vC; uniform float uO; void main(){ vec3 b=mix(vec3(.006,.0055,.005),vec3(.030,.025,.022),vG*vG)*(.45+.75*vC); vec3 c=b+vS*vec3(.62,.60,.58); gl_FragColor=vec4(pow(c,vec3(.4545)),vA*uO); }`;
const SKIN = `varying vec2 q; uniform vec2 uV; void main(){ q=position.xy*uV; gl_Position=projectionMatrix*modelViewMatrix*vec4(q,0.,1.); }`;
const SF = `precision highp float; varying vec2 q; uniform vec2 uV; uniform float uP,uN,uO; float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);} void main(){
  float k=clamp(q.x/uV.x+.5,0.,.9999)*uN; float c=uN-1.-floor(k); float y=clamp(q.y/uV.y+.5,0.,1.); if(mod(c,2.)>.5) y=1.-y; float tooth=abs(fract(k*17.)-.5)*.028; float g=uP-(c+y*.84)+tooth; if(g>.0){ float f=1.-smoothstep(.0,.34,g); if(h(floor(q*150.))>f*.55||f<=0.) discard; gl_FragColor=vec4(vec3(.03),1.); return; }
  float e=exp(g*60.); gl_FragColor=vec4(vec3(.012,.011,.011)+vec3(.55,.09,.05)*e*.5,uO); }`;
const rnd = (s => () => (s = s * 16807 % 2147483647) / 2147483647)(77);
function roundRect(w, h, r) { const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return s; }
function body(k, top = -.3, bot = -3.3) { const s = new T.Shape(), P = [[.50, top], [.52, -.62], [.43, -1.5], [.45, -2.5], [.38, -3.1]]; s.moveTo(-P[0][0] * k, P[0][1]); s.lineTo(P[0][0] * k, P[0][1]); s.bezierCurveTo(P[1][0] * k, -.62, .47 * k, -1.0, P[2][0] * k, -1.5); s.bezierCurveTo(.40 * k, -2.0, .47 * k, -2.3, P[3][0] * k, -2.6); s.quadraticCurveTo(.43 * k, bot, .16 * k, bot); s.lineTo(-.16 * k, bot); s.quadraticCurveTo(-.43 * k, bot, -P[3][0] * k, -2.6); s.bezierCurveTo(-.47 * k, -2.3, -.40 * k, -2.0, -P[2][0] * k, -1.5); s.bezierCurveTo(-.47 * k, -1.0, -P[1][0] * k, -.62, -P[0][0] * k, P[0][1]); return s; }
function clipper() {
  const g = new T.Group(), M = (c, r, m = 1, e = 1) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, envMapIntensity: e });
  const chrome = M(0xf2f3f6, .13, 1, 1.35), gun = M(0x3b3c41, .26, 1, 1.5), dark = M(0x0c0c0e, .38, .7, 1), steel = M(0xcfd1d6, .22, 1, 1.25), red = new T.MeshBasicMaterial({ color: 0xff4a32 });
  const ex = (s, d, b, m, z = 0) => { const q = new T.Mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * .8, bevelOffset: -b * .8, bevelSegments: 5, curveSegments: 14 }), m); q.position.z = z; g.add(q); return q; };
  ex(body(1), .34, .16, gun, -.17); ex(body(.70, -.42, -3.12), .05, .05, chrome, .33); { const q = ex(roundRect(.5, 1.95, .1), .03, .025, dark, .42); q.position.y = -1.86; }
  for (const x of [-1, 1]) { const r = ex(roundRect(.03, 1.7, .012), .02, .012, chrome, .455); r.position.set(x * .2, -1.85, .455); }
  // blade: fixed comb, moving cutter, screws
  const pl = ex(roundRect(1.06, .34, .05), .06, .02, steel, .06); pl.position.y = -.19; const p2 = ex(roundRect(.98, .26, .03), .05, .015, chrome, .17); p2.position.y = -.24;
  const n = 23, tooth = new T.Shape(); tooth.moveTo(-.015, 0); tooth.lineTo(.015, 0); tooth.lineTo(.009, .17); tooth.quadraticCurveTo(0, .19, -.009, .17); const tg = new T.ExtrudeGeometry(tooth, { depth: .05, bevelEnabled: true, bevelSize: .004, bevelThickness: .008, bevelSegments: 2 }), mt = new T.Matrix4();
  const fix = new T.InstancedMesh(tg, steel, n); for (let i = 0; i < n; i++) fix.setMatrixAt(i, mt.makeTranslation((i - (n - 1) / 2) * .0455, -.05, .055)); g.add(fix);
  const cut = new T.InstancedMesh(tg, chrome, n - 3); for (let i = 0; i < n - 3; i++) cut.setMatrixAt(i, mt.makeScale(.8, .72, .8).setPosition((i - (n - 4) / 2) * .0455, -.075, .14)); g.add(cut);
  for (const x of [-.3, .3]) { const s = new T.Mesh(new T.CylinderGeometry(.055, .055, .05, 20), chrome); s.rotation.x = Math.PI / 2; s.position.set(x, -.25, .235); g.add(s); const l = new T.Mesh(new T.BoxGeometry(.08, .014, .012), dark); l.position.set(x, -.25, .262); l.rotation.z = x * 2; g.add(l); }
  const lev = new T.Group(), a = new T.Mesh(new T.CapsuleGeometry(.05, .5, 6, 12), chrome); a.position.y = -.28; lev.add(a); const kn = new T.Mesh(new T.CylinderGeometry(.09, .09, .12, 24), chrome); kn.rotation.x = Math.PI / 2; lev.add(kn); lev.position.set(-.56, -.5, .12); lev.rotation.z = -.16; g.add(lev);
  const ring = new T.Mesh(new T.TorusGeometry(.085, .012, 10, 40), red); ring.position.set(0, -.78, .425); g.add(ring); const btn = new T.Mesh(new T.CylinderGeometry(.07, .07, .04, 30), chrome); btn.rotation.x = Math.PI / 2; btn.position.set(0, -.78, .42); g.add(btn);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 128; const x = cv.getContext('2d'); x.font = '700 118px Karantina'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillStyle = '#e9e6df'; x.fillText('גמרס ברבר', 256, 66); const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
  const lb = new T.Mesh(new T.PlaneGeometry(1.5, .375), new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: .92 })); lb.rotation.z = Math.PI / 2; lb.position.set(0, -1.86, .492); g.add(lb);
  g.userData = { cut, ring: red }; return g;
}
export class Stage {
  constructor() {
    const c = this.el = document.createElement('canvas'); c.className = 'glc'; c.setAttribute('aria-hidden', 'true'); const small = Math.min(innerWidth, innerHeight) < 700;
    const r = this.r = new T.WebGLRenderer({ canvas: c, alpha: true, antialias: true, powerPreference: 'high-performance' }); r.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.6 : 1.5)); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    this.s = new T.Scene(); this.c = new T.PerspectiveCamera(30, 1, .05, 60); this.U = { uP: { value: 0 }, uN: { value: 2 }, uT: { value: 0 }, uV: { value: new T.Vector2(2, 4) }, uL: { value: new T.Vector3(0, 0, 1.2) }, uB: { value: new T.Vector3(0, -9, 0) }, uO: { value: 1 } };
    this.env(); const N = this.N = small ? 9000 : 17000, G = n => { const b = new T.InstancedBufferGeometry(), S = 5, v = [], ix = []; for (let i = 0; i < S; i++) { v.push(-1, i / (S - 1), 0, 1, i / (S - 1), 0); if (i) { const k = i * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } } b.setAttribute('position', new T.Float32BufferAttribute(v, 3)); b.setIndex(ix); const R = new Float32Array(n * 4), D = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const x = rnd() * 1.1 - .55, y = rnd() * 1.16 - .5; R.set([x, y, rnd(), rnd()], i * 4); D.set([-Math.PI / 2 + Math.sin(x * 7 + y * 3) * .35 + Math.sin(y * 9) * .2 + (rnd() - .5) * .55, .34 + rnd() * .3, .005 + rnd() * .0042], i * 3); } b.setAttribute('aR', new T.InstancedBufferAttribute(R, 4)); b.setAttribute('aD', new T.InstancedBufferAttribute(D, 3)); b.instanceCount = n; return b; };
    const mk = (fly, n) => { const m = new T.Mesh(G(n), new T.ShaderMaterial({ vertexShader: HAIR, fragmentShader: HF, uniforms: { ...this.U, uFly: { value: fly } }, transparent: true, side: T.DoubleSide, toneMapped: false })); m.frustumCulled = false; this.s.add(m); return m; };
    this.skin = new T.Mesh(new T.PlaneGeometry(1.4, 1.4), new T.ShaderMaterial({ vertexShader: SKIN, fragmentShader: SF, uniforms: this.U, transparent: true, toneMapped: false })); this.skin.frustumCulled = false; this.skin.renderOrder = -1; this.s.add(this.skin); this.hair = mk(0, N); this.fly = mk(1, small ? 1700 : 3200); this.fly.renderOrder = 3;
    this.k = clipper(); this.k.traverse(o => o.renderOrder = 2); this.s.add(this.k); this.s.add(new T.AmbientLight(0xffffff, .25)); const d = new T.DirectionalLight(0xffffff, 1.6); d.position.set(-2, 3, 4); this.s.add(d); const e = new T.DirectionalLight(0xff5a3c, 1.1); e.position.set(3, -1, 1.5); this.s.add(e);
    this.p = 0; this.macro = 0; this.on = 0; this.dt = 0; this.fade = 1;
  }
  env() { // soft boxes in a dark room, for the chrome
    const s = new T.Scene(), box = (w, h, x, y, z, i, c = 0xffffff) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }; s.background = new T.Color(0x070708);
    box(2.4, 7, -5, 1, 3, 9); box(1, 8, 4.6, 0, 2.6, 6); box(7, 1.4, 0, 5, 3, 8); box(1, 4, -1.4, -.5, 6.5, 2.2); box(5, 1.6, 2, -5, 2, 2.4, 0xff4a30); box(4, 4, 0, 0, -6, .7); const g = new T.PMREMGenerator(this.r); this.s.environment = g.fromScene(s, .025).texture; g.dispose();
  }
  /** for phones that struggle: fewer hairs, fewer pixels */
  lite() { this.r.setPixelRatio(.8); this.w = 0; this.size(); this.hair.geometry.instanceCount = this.N * .5 | 0; this.fly.geometry.instanceCount = 500; }
  mount(host) { this.host = host; host.append(this.el); this.size(); }
  size() { const h = this.host; if (!h) return; const w = h.clientWidth || innerWidth, t = h.clientHeight || innerHeight; if (w === this.w && t === this.h) return; this.w = w; this.h = t; this.r.setSize(w, t, false); this.c.aspect = w / t; this.vh = 4; this.vw = 4 * w / t; this.n = w / t < .8 ? 2 : w / t < 1.4 ? 3 : 4; this.U.uV.value.set(this.vw, this.vh); this.U.uN.value = this.n; this.z = 2 / Math.tan(Math.PI / 12); this.c.updateProjectionMatrix(); }
  /** p: 0..n, how many strips are done */
  render(dt) {
    const U = this.U, n = this.n, p = this.p, c = Math.min(n - 1, Math.max(0, Math.floor(p))), f = Math.min(1, Math.max(0, p - c)), up = c % 2 === 0, w = this.vw / n, sc = w * .96, x = this.vw / 2 - w * (c + .5), H = this.vh, t = U.uT.value += dt, K = this.k;
    let y = -H / 2 + f / .84 * H; const over = Math.max(0, f - .84) / .16; if (!up) y = -y; const buzz = this.on ? Math.sin(t * 190) * .006 : 0, wob = Math.sin(t * 2.3) * .03; K.scale.setScalar(sc);
    K.position.set(x + buzz + wob * .5, y + (up ? 1 : -1) * (over * sc * 3.9 + (p <= 0 ? -.35 : 0)), .32 * sc + over * .3); K.rotation.set((up ? .36 : -.36), wob * .8 + Math.sin(p * 2.2) * .22, (up ? 0 : Math.PI) + wob * .6); K.visible = p < n && !this.hide;
    const m = this.macro; if (m > 0) { const e = m * m * (3 - 2 * m); K.position.lerp(new T.Vector3(.0, .12 * sc, .55), e); K.rotation.x += (-.42 - K.rotation.x) * e; K.rotation.y += (.62 - K.rotation.y) * e; K.rotation.z += (.34 - K.rotation.z) * e; this.c.position.set(-.05 * e, .10 * e, this.z + ((this.vw < 3 ? 3.1 : 2.3) * Math.max(sc, .8) - this.z) * e); } else this.c.position.set((this.mx || 0) * .25, (this.my || 0) * .18, this.z); this.c.lookAt(0, 0, 0);
    if (this.on) this.b = (this.b || 0) + dt; K.userData.cut.position.x = this.on ? Math.sin(t * 150) * .016 : 0;
    U.uP.value = p; const by = K.position.y; U.uB.value.set(K.position.x, by, this.on && f < .84 && m < .5 ? 1 : 0); U.uL.value.set(m > .5 ? Math.sin(t * 1.4) * 1.4 : K.position.x + (this.mx || 0), m > .5 ? .6 : Math.max(-H / 2, Math.min(H / 2, by)) + .5, 1.05); U.uO.value = this.fade; this.el.style.opacity = this.fade; this.r.render(this.s, this.c);
  }
}
