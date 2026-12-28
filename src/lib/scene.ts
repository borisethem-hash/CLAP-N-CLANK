import { GLOBE } from './globe-data';

/** 粒子シーン：地球 → 電波塔（技術） → 円卓（大人） → 子ども → 地球 */
type V3 = [number, number, number];
type Program = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null; a: (n: string) => number };

/* ---------- 形状 ---------- */
let seed = 11;
const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const TAU = Math.PI * 2;
const onSphere = (lon: number, lat: number, r: number): V3 => {
  const a = (lon * Math.PI) / 180, b = (lat * Math.PI) / 180;
  return [r * Math.cos(b) * Math.sin(a), r * Math.sin(b), r * Math.cos(b) * Math.cos(a)];
};
const ball = (c: V3, r: number, sx = 1, sy = 1, sz = 1): V3 => {
  const y = R() * 2 - 1, t = R() * TAU, q = Math.sqrt(1 - y * y);
  return [c[0] + r * q * Math.cos(t) * sx, c[1] + r * y * sy, c[2] + r * q * Math.sin(t) * sz];
};
const tube = (a: V3, b: V3, r0: number, r1: number): V3 => {
  const t = R(), w = R() * TAU, r = r0 + (r1 - r0) * t, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, c = Math.cos(w) * r;
  return [a[0] + dx * t - (dy / l) * c, a[1] + dy * t + (dx / l) * c, a[2] + (b[2] - a[2]) * t + Math.sin(w) * r];
};

function buildShapes() {
  seed = 11;
  const raw = atob(GLOBE), n = raw.length / 4;
  const i16 = (o: number) => { const v = raw.charCodeAt(o) | (raw.charCodeAt(o + 1) << 8); return v > 32767 ? v - 65536 : v; };
  const land = new Float32Array(n), geo: [number, number][] = [];
  for (let i = 0; i < n; i++) { const c = i16(i * 4 + 2); land[i] = c & 1; geo.push([i16(i * 4) / 100, (c - (c & 1)) / 200]); }
  const make = (fn: (i: number, u: number) => V3) => { const f = new Float32Array(n * 3); for (let i = 0; i < n; i++) f.set(fn(i, i / n), i * 3); return f; };

  const globe = make((i) => onSphere(geo[i][0], geo[i][1], 1));

  const tower = make((_, u) => {
    const w = (y: number) => 0.3 * Math.pow((0.62 - y) / 1.4, 1.35) + 0.022;
    if (u < 0.34) { // 鉄塔
      const y = -0.78 + 1.4 * R(), k = R(), s = R() < 0.5 ? 1 : -1, z = R() < 0.5 ? 1 : -1;
      if (k < 0.42) return [s * w(y), y, z * w(y)];
      const h = 1.4 / 8, t = R(), y0 = -0.78 + Math.floor(R() * 8) * h;
      let q = y0 + h * t, x = (t * 2 - 1) * w(q) * s;
      if (k > 0.86) { q = y0; x = (t * 2 - 1) * w(q); }
      return R() < 0.5 ? [x, q, z * w(q)] : [z * w(q), q, x];
    }
    if (u < 0.52) { // 電波
      const r = 0.1 + (1 + Math.floor(R() * 4)) * 0.15, a = (R() * 2 - 1) * 0.8, s = R() < 0.5 ? 1 : -1;
      return [s * Math.cos(a) * r, 0.66 + Math.sin(a) * r, (R() - 0.5) * 0.015];
    }
    const th = R() * TAU, r = Math.round(Math.sqrt(R()) * 1.45 * 13) / 13 + (R() - 0.5) * 0.02; // 地表の波紋
    return [Math.cos(th) * r, -0.8, Math.sin(th) * r];
  });

  const table = make((i, u) => {
    if (u < 0.2) { const r = R() < 0.4 ? 0.62 : 0.62 * Math.sqrt(R()), t = R() * TAU; return [Math.cos(t) * r, -0.14, Math.sin(t) * r]; }
    const an = ((i % 8) / 8) * TAU + 0.3, cx = Math.cos(an), cz = Math.sin(an);
    let p: V3;
    if (R() < 0.34) p = ball([0, 0.4, 0], 0.125);
    else { p = ball([0, -0.12, 0], 1, 0.23, 0.34, 0.14); if (p[1] < -0.34) p[1] = -0.34 + R() * 0.1; }
    return [cx * 0.98 - cz * p[0] + cx * p[2], p[1], cz * 0.98 + cx * p[0] + cz * p[2]];
  });

  const child = make((i, u) => {
    const s = i % 2 ? 1 : -1;
    let p: V3;
    if (u < 0.4) {
      const [lon, lat] = geo[i];
      p = onSphere(lon, lat, 0.36);
      if (!land[i] && i % 3) p = R() < 0.5 ? onSphere(Math.round(lon / 45) * 45, lat, 0.36) : onSphere(lon, Math.round(lat / 30) * 30, 0.36);
      p[1] += 0.93;
    } else if (u < 0.56) p = ball([0, 0.3, 0], 0.2);
    else if (u < 0.74) p = tube([0, 0.08, 0], [0, -0.42, 0], 0.1, 0.27);
    else if (u < 0.88) p = tube([s * 0.09, 0.03, 0], [s * 0.33, 0.66, 0], 0.055, 0.042);
    else p = tube([s * 0.11, -0.42, 0], [s * 0.13, -0.86, 0], 0.062, 0.055);
    p[1] -= 0.2;
    return p;
  });

  const rnd = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) { rnd[i * 2] = R(); rnd[i * 2 + 1] = land[i]; }
  return { n, rnd, shapes: [globe, tower, table, child, globe] };
}

/* ---------- 都市（お知らせ・ブログに登場する渡航先）---------- */
const cities: [string, number, number][] = [['東京', 139.7, 35.7], ['プラハ', 14.4, 50.1], ['マルタ', 14.5, 35.9], ['ダラス', -96.8, 32.8], ['シカゴ', -87.6, 41.9]];
function buildArcs() {
  const out: number[] = [], a = onSphere(cities[0][1], cities[0][2], 1), per = 150;
  cities.slice(1).forEach(([, lon, lat], n) => {
    const b = onSphere(lon, lat, 1), d = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]), s = Math.sin(d);
    for (let i = 0; i < per; i++) {
      const t = i / (per - 1), p = Math.sin((1 - t) * d) / s, q = Math.sin(t * d) / s, h = 1 + 0.22 * Math.sin(Math.PI * t);
      out.push((a[0] * p + b[0] * q) * h, (a[1] * p + b[1] * q) * h, (a[2] * p + b[2] * q) * h, t + n * 0.27);
    }
  });
  return new Float32Array(out);
}

/* ---------- シェーダー ---------- */
const COMMON = `precision mediump float;uniform vec2 off;uniform float asp,zoom,dpr;
vec3 rot(vec3 p,vec2 r){float c=cos(r.x),s=sin(r.x);p=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);c=cos(r.y);s=sin(r.y);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
vec4 proj(vec3 p){float w=(3.4-p.z)/3.4;return vec4(p.x*zoom/asp+off.x*w,p.y*zoom+off.y*w,0.,w);}
`;
const POINT_VS = `${COMMON}attribute vec3 a,b;attribute vec2 r;uniform vec2 ra,rb,fade,wave;uniform float t,time;varying float al,mx;
vec3 wv(vec3 p,float k){float d=length(p.xz);p.y+=step(p.y,-.79)*k*sin(d*11.-time*2.2)*.045;return p;}
void main(){float e=clamp(t*1.6-r.x*.6,0.,1.);e=e*e*(3.-2.*e);
vec3 p=rot(wv(a,wave.x),ra),q=rot(wv(b,wave.y),rb);vec3 m=mix(p,q,e);float k=sin(e*3.1416);
m+=k*.42*vec3(sin(r.x*41.+m.y*3.),cos(r.x*67.+m.x*3.),sin(r.x*23.));
gl_Position=proj(m);float w=gl_Position.w;gl_PointSize=(1.5+r.x*1.5+r.y*.7)*dpr/w*(.8+zoom*.35);
float f=mix(fade.x,fade.y,e);al=mix(1.,.06+.94*smoothstep(-.25,.45,m.z),f)*mix(1.,.4+.6*r.y,f);mx=smoothstep(-.75,.75,m.x-m.y*.25+(r.x-.5)*.35);}`;
const POINT_FS = `precision mediump float;uniform vec3 ca,cb;uniform float ga;varying float al,mx;
void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(ca,cb,mx),smoothstep(.5,.36,d)*al*ga);}`;
const ARC_VS = `${COMMON}attribute vec4 a;uniform vec2 ra;uniform float time;varying float al;
void main(){vec3 p=rot(a.xyz,ra);gl_Position=proj(p);float h=fract(a.w-time*.16);float g=smoothstep(.72,1.,h);
gl_PointSize=(1.6+g*3.2)*dpr;al=(.28+.72*g)*smoothstep(-.35,.25,p.z);}`;
const ARC_FS = `precision mediump float;uniform vec3 ca;uniform float ga;varying float al;
void main(){gl_FragColor=vec4(ca,smoothstep(.5,.3,length(gl_PointCoord-.5))*al*ga);}`;

const rgb = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255);
/* 各場面：色a(左)・色b(右)・拡大率・傾き・奥行きの減衰・波 */
const LOOKS = [
  { a: rgb('#ff7a63'), b: rgb('#32d6ff'), zoom: 0.98, tilt: 0.36, fade: 1, wave: 0 },
  { a: rgb('#ffffff'), b: rgb('#32d6ff'), zoom: 0.84, tilt: 0.2, fade: 0, wave: 1 },
  { a: rgb('#7fe3ff'), b: rgb('#ffb09f'), zoom: 0.74, tilt: 0.5, fade: 0, wave: 0 },
  { a: rgb('#ef5a43'), b: rgb('#f39a2d'), zoom: 0.74, tilt: 0.06, fade: 0, wave: 0 },
  { a: rgb('#ef4f3c'), b: rgb('#1847c7'), zoom: 1, tilt: 0.36, fade: 1, wave: 0 },
];
const NAVY_LINE = rgb('#1847c7'), WHITE = [1, 1, 1];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/** シーンを開始し、後始末の関数を返す */
export function startScene(journey: HTMLElement, view: HTMLElement, cityLayer: HTMLElement): () => void {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) return () => {};
  view.insertBefore(canvas, cityLayer);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { n, rnd, shapes } = buildShapes(), arcs = buildArcs();

  const program = (vs: string, fs: string): Program => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) console.error(gl.getShaderInfoLog(s));
    }
    gl.linkProgram(p);
    const cache = new Map<string, WebGLUniformLocation | null>();
    return { p, a: (k) => gl.getAttribLocation(p, k), u: (k) => { if (!cache.has(k)) cache.set(k, gl.getUniformLocation(p, k)); return cache.get(k)!; } };
  };
  const buffer = (d: Float32Array) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); return b; };
  const attr = (loc: number, b: WebGLBuffer | null, size: number) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0); };
  const points = program(POINT_VS, POINT_FS), lines = program(ARC_VS, ARC_FS);
  const shapeBuf = shapes.map(buffer), rndBuf = buffer(rnd), arcBuf = buffer(arcs);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const scenes = [...journey.querySelectorAll<HTMLElement>('.scene')], skies = [...journey.querySelectorAll<HTMLElement>('.sky i')];
  const labels = cities.map(([name]) => { const s = document.createElement('span'); s.textContent = name; cityLayer.appendChild(s); return s; });

  let W = 1, H = 1, phone = false, tops: number[] = [], q = 0, visible = true, last = 0, clock = 0, raf = 0;
  let px = 0, py = 0, mx = 0, my = 0, cap = 1.75, slow = 0, dpr = 1;

  const size = () => {
    W = canvas.clientWidth || 1; H = canvas.clientHeight || 1; phone = W <= 820;
    dpr = Math.min(devicePixelRatio || 1, cap);
    canvas.width = W * dpr; canvas.height = H * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
    const y0 = journey.getBoundingClientRect().top + scrollY;
    tops = scenes.map((s, i) => (i ? y0 + s.offsetTop + (s.offsetHeight - innerHeight) / 2 : 0));
  };
  const target = () => {
    for (let i = 0; i < 4; i++) if (scrollY < tops[i + 1]) return i + Math.max(0, (scrollY - tops[i]) / (tops[i + 1] - tops[i]));
    return 4;
  };
  const yaw = (k: number) => k % 4 === 0 ? -1.25 - clock * 0.09 : k === 1 ? 0.5 + Math.sin(clock * 0.25) * 0.35 : k === 2 ? clock * 0.12 : Math.sin(clock * 0.4) * 0.4;

  const draw = () => {
    const i = Math.min(3, Math.floor(q)), t = smooth(0.28, 0.74, q - i), A = LOOKS[i], B = LOOKS[i + 1];
    const rad = Math.min(W * 0.45, Math.max(100, (H - 470) / 2));
    const ox = phone ? 0 : 0.49, oy = phone ? 1 - (78 + rad) / (H / 2) : -0.05;
    const zoom = lerp(A.zoom, B.zoom, t) * (phone ? rad / (H / 2) : Math.min(1, W / H / 1.6) * 0.79);
    px += (mx - px) * 0.05; py += (my - py) * 0.05;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const ra = [yaw(i) + px * 0.25, A.tilt + py * 0.12], rb = [yaw(i + 1) + px * 0.25, B.tilt + py * 0.12];
    const use = (P: Program, r: number[]) => {
      gl.useProgram(P.p); gl.uniform2f(P.u('off'), ox, oy); gl.uniform1f(P.u('asp'), W / H); gl.uniform1f(P.u('zoom'), zoom);
      gl.uniform1f(P.u('dpr'), dpr); gl.uniform1f(P.u('time'), clock); gl.uniform2fv(P.u('ra'), r);
    };
    const intro = still ? 1 : smooth(0, 1.6, clock);
    use(points, ra);
    gl.uniform2fv(points.u('rb'), rb); gl.uniform1f(points.u('t'), t);
    gl.uniform2f(points.u('fade'), A.fade, B.fade); gl.uniform2f(points.u('wave'), A.wave, B.wave);
    gl.uniform3fv(points.u('ca'), A.a.map((v, k) => lerp(v, B.a[k], t))); gl.uniform3fv(points.u('cb'), A.b.map((v, k) => lerp(v, B.b[k], t)));
    gl.uniform1f(points.u('ga'), 0.95 * intro);
    attr(points.a('a'), shapeBuf[i], 3); attr(points.a('b'), shapeBuf[i + 1], 3); attr(points.a('r'), rndBuf, 2);
    gl.drawArrays(gl.POINTS, 0, n);

    // 航路と都市名は地球の場面だけ
    const g = i === 0 ? 1 - smooth(0, 0.3, t) : i === 3 ? smooth(0.8, 1, t) : 0, r = i === 3 ? rb : ra;
    if (g > 0) {
      gl.disableVertexAttribArray(points.a('a')); gl.disableVertexAttribArray(points.a('b')); gl.disableVertexAttribArray(points.a('r'));
      use(lines, r); gl.uniform3fv(lines.u('ca'), i ? NAVY_LINE : WHITE); gl.uniform1f(lines.u('ga'), g * intro);
      attr(lines.a('a'), arcBuf, 4); gl.drawArrays(gl.POINTS, 0, arcs.length / 4);
    }
    cities.forEach(([, lon, lat], k) => {
      const p = onSphere(lon, lat, 1), c = Math.cos(r[0]), s = Math.sin(r[0]), x = c * p[0] + s * p[2], z0 = -s * p[0] + c * p[2];
      const c2 = Math.cos(r[1]), s2 = Math.sin(r[1]), y = c2 * p[1] - s2 * z0, d = s2 * p[1] + c2 * z0, w = (3.4 - d) / 3.4;
      labels[k].style.transform = `translate(${(((x * zoom) / (W / H) / w + ox + 1) / 2) * W}px,${((1 - ((y * zoom) / w + oy)) / 2) * H}px)`;
      labels[k].style.opacity = String(g * intro * smooth(0.15, 0.4, d));
    });
    skies.forEach((e, k) => { if (k) e.style.opacity = String(k <= i ? 1 : k === i + 1 ? t : 0); });
    journey.classList.toggle('is-light', i + t > 2.5);
    scenes.forEach((e, k) => { const o = Math.abs(q - k); e.style.setProperty('--o', String(k === 4 && q > 3.9 ? 1 : 1 - smooth(0.27, 0.47, o))); e.classList.toggle('is-off', o > 0.47); });
  };
  const frame = (ts: number) => {
    const gap = last ? (ts - last) / 1000 : 0; last = ts;
    // 描画が遅い端末では解像度を下げて滑らかさを優先
    slow = gap > 0.034 ? slow + 1 : Math.max(0, slow - 1);
    if (cap > 0.7 && slow > 24) { cap = cap > 1 ? 1 : 0.7; slow = 0; size(); }
    clock += Math.min(0.05, gap); q += (target() - q) * Math.min(1, Math.min(0.2, gap) * 7);
    draw(); raf = visible ? requestAnimationFrame(frame) : 0;
  };
  const drawStill = () => { q = Math.round(target()); draw(); };

  const ctl = new AbortController(), on = { signal: ctl.signal, passive: true };
  const resize = new ResizeObserver(() => { size(); if (still) drawStill(); });
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf && !still) { last = 0; raf = requestAnimationFrame(frame); }
  });
  size(); q = target();
  if (still) { drawStill(); addEventListener('scroll', drawStill, on); }
  else {
    raf = requestAnimationFrame(frame);
    addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth) * 2 - 1; my = (e.clientY / innerHeight) * 2 - 1; }, on);
  }
  resize.observe(journey); resize.observe(canvas); seen.observe(journey);

  return () => {
    ctl.abort(); resize.disconnect(); seen.disconnect(); visible = false; cancelAnimationFrame(raf);
    labels.forEach((l) => l.remove()); canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
