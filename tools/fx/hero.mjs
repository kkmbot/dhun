// Dhun FX — tiny three.js "sound orb" for the home hero + landing page. Built by tools/fx/build.sh -> site/vendor/dhun-fx.js
// Speed rules: DPR <= 1.5, fps cap, renders only while visible (IntersectionObserver + page visibility), one draw call each.
import { WebGLRenderer, Scene, PerspectiveCamera, IcosahedronGeometry, ShaderMaterial, Mesh, BufferGeometry, BufferAttribute, Points, AdditiveBlending, Color } from "three";

const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

export function mount(host, opt = {}) {
  const lite = !!opt.lite; // app: kam detail, kam fps
  const fpsCap = opt.fps || (lite ? 30 : 50);
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  host.appendChild(canvas);
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" }); }
  catch (e) { canvas.remove(); return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lite ? 1.25 : 1.5));
  const scene = new Scene();
  const cam = new PerspectiveCamera(40, 1, 0.1, 50); cam.position.set(0, 0, opt.z || 4.2);
  const u = { uT: { value: 0 }, uE: { value: 0.25 }, uA: { value: new Color(opt.a || "#7c4dff") }, uB: { value: new Color(opt.b || "#ff80ab") }, uM: { value: [0, 0] } };
  const orb = new Mesh(new IcosahedronGeometry(1, lite ? 24 : 48), new ShaderMaterial({
    uniforms: u, transparent: true,
    vertexShader: NOISE + `uniform float uT,uE;uniform vec2 uM;varying float vN;varying vec3 vNorm;varying vec3 vView;
      void main(){float n=snoise(normal*1.05+vec3(uT*.28,uT*.18,uM.x*.5));float d=n*(.08+uE*.16);vec3 p=position+normal*d;vN=n;
      vec4 mv=modelViewMatrix*vec4(p,1.);vNorm=normalize(normalMatrix*normal);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 uA,uB;uniform float uE;varying float vN;varying vec3 vNorm;varying vec3 vView;
      void main(){float f=pow(1.-max(dot(vNorm,vView),0.),2.2);vec3 c=mix(uA,uB,smoothstep(-.6,.7,vN));c+=f*(.55+uE*.6);
      gl_FragColor=vec4(c,.55+f*.35);
      #include <colorspace_fragment>
      }`,
  }));
  scene.add(orb);
  // particle ring = waveform
  const N = lite ? 520 : 1400, pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; const r = 1.55 + Math.random() * 0.5; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = (Math.random() - 0.5) * 0.12; pos[i * 3 + 2] = Math.sin(a) * r; seed[i] = Math.random(); }
  const pg = new BufferGeometry(); pg.setAttribute("position", new BufferAttribute(pos, 3)); pg.setAttribute("aS", new BufferAttribute(seed, 1));
  const ring = new Points(pg, new ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform float uT,uE;attribute float aS;varying float vS;void main(){vec3 p=position;float a=atan(p.z,p.x);
      p.y+=sin(a*6.+uT*1.6+aS*6.28)*(.06+uE*.22)+sin(a*13.-uT*2.3)*.03;vS=aS;vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_PointSize=(1.6+aS*2.4)*(3./-mv.z)*${lite ? "1.0" : "1.2"};gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 uA,uB;varying float vS;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(uA,uB,vS),(1.-d*2.)*.9);
      #include <colorspace_fragment>
      }`,
  }));
  ring.rotation.x = 0.42; scene.add(ring);
  orb.position.set(opt.x || 0, opt.y || 0, 0); ring.position.copy(orb.position);

  let w = 0, h = 0;
  const size = () => { const r = host.getBoundingClientRect(); if (r.width === w && r.height === h) return; w = r.width; h = r.height; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const s = opt.scale || (w < 520 ? 0.78 : 1); orb.scale.setScalar(s); ring.scale.setScalar(s); };
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(size) : null; if (ro) ro.observe(host); size();

  let visible = true, pageOn = !document.hidden, raf = 0, last = 0, t0 = performance.now(), energy = 0.25, target = 0.25, mx = 0, my = 0, tmx = 0, tmy = 0, dead = false;
  const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }, { threshold: 0.01 }) : null; if (io) io.observe(host);
  const onVis = () => { pageOn = !document.hidden; kick(); }; document.addEventListener("visibilitychange", onVis);
  const onMove = e => { const p = e.touches ? e.touches[0] : e; if (!p) return; tmx = (p.clientX / window.innerWidth) * 2 - 1; tmy = (p.clientY / window.innerHeight) * 2 - 1; };
  window.addEventListener("pointermove", onMove, { passive: true });
  function frame(now) {
    raf = 0; if (dead || !visible || !pageOn) return;
    raf = requestAnimationFrame(frame);
    if (now - last < 1000 / fpsCap - 1) return; last = now;
    size();
    const t = (now - t0) / 1000; energy += (target - energy) * 0.05; mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
    u.uT.value = t; u.uE.value = energy; u.uM.value = [mx, my];
    orb.rotation.y = t * 0.12 + mx * 0.35; orb.rotation.x = my * 0.25; ring.rotation.y = -t * 0.08; ring.rotation.z = mx * 0.08;
    renderer.render(scene, cam);
  }
  function kick() { if (!raf && visible && pageOn && !dead) raf = requestAnimationFrame(frame); }
  kick();
  return {
    energy(v) { target = Math.max(0, Math.min(1, +v || 0)); }, // 0..1 (gaana chal raha ho to orb zyada "saans" leta hai)
    destroy() { dead = true; if (raf) cancelAnimationFrame(raf); if (io) io.disconnect(); if (ro) ro.disconnect(); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("pointermove", onMove); renderer.dispose(); canvas.remove(); },
  };
}
