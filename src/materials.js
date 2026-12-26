// Every surface in the city. Hand-painted looking textures (photo scans pushed through a brush filter), procedural siding,
// shingles and windows, image-based sky light, cascaded sun shadows, and a top-down glow map that lets street lamps light things.
import * as THREE from 'three'; import MEANS from './matmeans.json' with { type: 'json' }; import { PHONE, shedPicture } from './phone.js';
const blank = (d) => { const t = new THREE.DataArrayTexture(new Uint8Array(d), 1, 1, d.length / 4); t.needsUpdate = true; return t; };
export const U = { uTime: { value: 0 }, uNight: { value: 0 }, uWet: { value: new THREE.Vector2() }, uMask: { value: null }, uMaskT: { value: new THREE.Vector4() }, uAlb: { value: blank(Array(MEANS.length * 4).fill(128)) }, uNrm: { value: blank(Array(MEANS.length * 4).fill(128)) }, uMean: { value: MEANS.map((m) => new THREE.Vector4(...m)) }, uGlow: { value: new THREE.Texture() }, uGlowT: { value: new THREE.Vector4(0, 0, 1e-9, 0) }, uHead: { value: new THREE.Vector4(0, 0, 0, -1) }, uHeadY: { value: new THREE.Vector2(0, 0) }, uTree: { value: null }, uSunS: { value: new THREE.Vector2() }, CSM_cascades: { value: [new THREE.Vector2(), new THREE.Vector2(), new THREE.Vector2()] }, cameraNear: { value: .45 }, shadowFar: { value: 400 } };
export async function loadTextures(aniso = 8) {
  const get = async (n, srgb) => { const b = await createImageBitmap(await (await fetch('tex/' + n)).blob()), c = document.createElement('canvas'), w = b.width, N = b.height / b.width; c.width = w; c.height = w * N; const g = c.getContext('2d', { willReadFrequently: true }); for (let i = 0; i < N; i++) g.drawImage(b, 0, i * b.width, b.width, b.width, 0, i * w, w, w); b.close(); const d = g.getImageData(0, 0, w, w * N).data, t = shedPicture(new THREE.DataArrayTexture(new Uint8Array(d.buffer), w, w, N)); c.width = c.height = 1; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
  if (PHONE) { U.uAlb.value = await get('mat_s.jpg', true); return; } /* the same at half size (tools/phone_tex.py), and no bump maps there */ const [a, n] = await Promise.all([get('mat_a.jpg', true), get('mat_n.jpg')]); U.uAlb.value = a; U.uNrm.value = n;
}
export const CASCADES = 3;
// phones look the soft noise up in a small picture of the same random numbers, one look instead of sixteen multiplied-out hashes: roads and ground ask for it a dozen times a pixel
const h21 = (x, y) => { const f = (v) => v - Math.floor(v); x = f(x * 123.34); y = f(y * 456.21); const d = x * (x + 45.32) + y * (y + 45.32); return f((x + d) * (y + d)); };
if (PHONE) { const n = 256, d = new Uint16Array(n * n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) d[y * n + x] = THREE.DataUtils.toHalfFloat(h21(x, y)); const t = new THREE.DataTexture(d, n, n, THREE.RedFormat, THREE.HalfFloatType); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; U.uNoise = { value: t }; }
export const NOISE = 'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}' + (PHONE ? 'uniform highp sampler2D uNoise;float vn(vec2 p){vec2 i=floor(p),f=p-i;return textureLod(uNoise,(i+f*f*(3.-2.*f)+.5)/256.,0.).r;}' : 'float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}');
const TEX = `uniform lowp sampler2DArray uAlb;uniform lowp sampler2DArray uNrm;uniform vec4 uMean[${MEANS.length}];
  vec3 tAlb(int l,vec2 uv,vec2 dx,vec2 dy){return textureGrad(uAlb,vec3(uv,float(l)),dx,dy).rgb/max(uMean[l].rgb,vec3(.02));}
#ifdef LQ
  vec3 tNrm(int l,vec2 uv,vec2 dx,vec2 dy){return vec3(0.,0.,1.);}
#else
  vec3 tNrm(int l,vec2 uv,vec2 dx,vec2 dy){vec3 n=textureGrad(uNrm,vec3(uv,float(l)),dx,dy).rgb;return vec3(n.xy*2.-1.,n.z);}
#endif
`;
// low-detail switch: every surface drops its bump map and the furniture behind shop glass
let lq = false; const ALLM = new Set(); export function lowDetail(on) { if (on === lq) return; lq = on; for (const r of ALLM) { const m = r.deref(); if (!m) { ALLM.delete(r); continue; } if (on) m.defines.LQ = 1; else delete m.defines.LQ; m.needsUpdate = true; } }
// rain: everything facing up darkens a little (wetR); pavement turns dark and shiny, with flat puddles in the low spots and rings where drops land
const WET = 'if(uWet.x>0.){ float wu=uWet.x*smoothstep(.55,.92,inverseTransformDirection(normal,viewMatrix).y); diffuseColor.rgb*=1.-wu*wetR; roughnessFactor=mix(roughnessFactor,.55,wu*wetR); }';
const POOL = `if(uWet.x>0.){ vec3 wn=inverseTransformDirection(normal,viewMatrix); float wu=uWet.x*wetR*smoothstep(.5,.85,wn.y),wd=length(vViewPosition); vec2 wq=vWp.xz; if(wu>.01){
    float lo=vn(wq*.13+31.)*.62+vn(wq*.47+9.)*.38,pl=smoothstep(.635-.07*uWet.x,.70-.07*uWet.x,lo)*smoothstep(.35,.8,wu); vec3 up=vec3(0.,1.,0.);
#ifndef LQ
    if(uWet.y>.02&&wd<24.){ vec2 rn=vec2(0.); for(int i=0;i<2;i++){ vec2 g=wq*(i==0?1.1:1.7)+float(i)*5.3,c=floor(g); float r=h21(c+3.1),tt=uTime*1.1+r*9.; float s=h21(c+floor(tt)*1.7),f=fract(tt); vec2 o=fract(g)-.5-(vec2(r,s)-.5)*.3; float l=length(o),w=l-f*.40; rn+=o/max(l,.02)*sin(w*26.)*exp(-w*w*130.)*(1.-f)*step(s,.3+.5*uWet.y); } up.xz+=rn*(.05+.22*pl)*(1.-smoothstep(9.,24.,wd))*uWet.y; }
#endif
    vec3 wv=normalize(mix(wn,up,max(pl,.55*wu))); normal=normalize((viewMatrix*vec4(wv,0.)).xyz); diffuseColor.rgb*=1.-wu*mix(.46,.62,pl); roughnessFactor=mix(roughnessFactor,mix(.36,.09,pl),wu); wetS=wu*mix(.42,.95,pl);
    if(uNight>.1){ vec3 rr=reflect(normalize(vWp-cameraPosition),wv); if(rr.y>.02){ vec2 gq=(wq+rr.xz/rr.y*min(6.5,rr.y*60.)-uGlowT.xy)*uGlowT.z; if(all(lessThan(abs(gq-.5),vec2(.49)))){ vec3 gg=texture2D(uGlow,gq).rgb; wetGlow=gg*gg*wu*(.10+.34*pl)*uNight*(1.-.7*rr.y); } } } } }`;
// v/vm vertex head and body, vn normal stage; f head, fc colour, fr roughness+metal, fn normal, fl after BRDF setup, fe emissive
// phones: a dull surface shows next to no shine, so it gets a fixed small share of the light in place of the full calculation. Glass, car paint, metal and wet streets keep the real one
const PHYS = PHONE ? [['Direct', 'vec3 e_=saturate(dot(geometryNormal,directLight.direction))*directLight.color;reflectedLight.directDiffuse+=e_*BRDF_Lambert(material.diffuseContribution)*.96;reflectedLight.directSpecular+=e_*.007;'], ['IndirectDiffuse', 'reflectedLight.indirectDiffuse+=irradiance*BRDF_Lambert(material.diffuseContribution)*.955;'], ['IndirectSpecular', 'reflectedLight.indirectSpecular+=radiance*.04;']].reduce((s, [n, code]) => { const at = new RegExp(`void RE_${n}_Physical\\s*\\([^{]*\\{`); if (!at.test(s)) throw new Error('three.js changed: ' + n); return s.replace(at, (q) => q + `\nif(material.roughness>.62&&material.metalness<.01){${code}return;}\n`); }, THREE.ShaderChunk.lights_physical_pars_fragment) : null;
export const inject = (m, { v = '', vm = '', vn = '', f = '', fc = '', fr = '', fn = '', fl = '', fe = '', fw = '' }, key, prev) => {
  m.defines = { ...(m.defines || {}), USE_CSM: 1, CSM_CASCADES: CASCADES, CSM_FADE: '' }; if (lq) m.defines.LQ = 1; if (!m.userData.own) ALLM.add(new WeakRef(m));
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;varying vec3 vWp;\n' + v).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + vn).replace('#include <begin_vertex>', '#include <begin_vertex>\n' + vm).replace('#include <project_vertex>', `vec4 wp_=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wp_=instanceMatrix*wp_;
#endif
 vWp=(modelMatrix*wp_).xyz;
#include <project_vertex>`);
    if (PHYS) s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', () => PHYS);
    if (fw) s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\ngl_FragColor.a=1.-wetS;'); /* how much of a mirror this is, for post.js */ s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTime,uNight;varying vec3 vWp;uniform sampler2D uGlow;uniform vec4 uGlowT,uHead;uniform vec2 uHeadY,uWet;float wetR,wetS=0.;vec3 wetGlow=vec3(0.);\n' + f).replace('#include <color_fragment>', '#include <color_fragment>\n' + fc).replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + fr).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nwetR=.22;\n' + fn + (fw || WET)).replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + (fw ? 'if(uWet.x>0.) material.specularF90=1.-.62*wetS;\n' : '') + fl)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=wetGlow;\n' + fe + `
  if(uNight>0.){ vec2 gq=(vWp.xz-uGlowT.xy)*uGlowT.z; if(all(lessThan(abs(gq-.5),vec2(.5)))){ float gh=vWp.y-uGlowT.w; vec3 gg=texture2D(uGlow,gq).rgb; vec3 gw=gg*gg*2.6; gw/=1.+.9*max(gw.r,max(gw.g,gw.b)); totalEmissiveRadiance+=diffuseColor.rgb*gw*(1.35-.55*max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)))*uNight*(1.-smoothstep(3.,13.,gh)); }
    if(uHeadY.y>0.){ vec2 hd=vWp.xz-uHead.xy; float hf=dot(hd,uHead.zw); if(hf>.4&&hf<64.){ float hu=dot(hd,vec2(-uHead.w,uHead.z)),hw=.6+hf*.17,a1=(hu-.62-hf*.018)/hw,a2=(hu+.62+hf*.018)/hw,hh=(vWp.y-uHeadY.x-hf*.012)/(.7+hf*.055); float hb=exp(-a1*a1*1.6)+exp(-a2*a2*1.6); hb*=smoothstep(.4,3.5,hf)*(1.-smoothstep(24.,64.,hf))*exp(-max(hh,0.)*max(hh,0.)*1.3)/(1.+hf*.022); totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.93,.76)*hb*uHeadY.y; } } }`); };
  m.customProgramCacheKey = () => key; return m; };
const std = (o = {}) => new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, ...o });
export const plain = (o, key = 'plain') => inject(std(o), {}, key); // for one-off coloured things
const APPLYN = 'normal=normalize(vTv*gN.x+vBv*gN.y+normal);';

export function terrainMat(map) {
  return inject(std({ map }), { f: TEX + NOISE, v: '', fc: `
    vec3 mp=diffuseColor.rgb; vec2 q=vWp.xz,dx=dFdx(q),dy=dFdy(q); float vd=length(vViewPosition),mx=max(mp.r,max(mp.g,mp.b)),mi=min(mp.r,min(mp.g,mp.b)),sat=(mx-mi)/max(mx,.001);
    float g=smoothstep(.02,.16,mp.g-max(mp.r,mp.b)), pave=(1.-g)*(1.-smoothstep(.22,.42,sat)), dirt=(1.-g)*(1.-pave); float near=1.-smoothstep(60.,240.,vd); vec3 gN=vec3(0.); float gRo=.95;
    float big=vn(q*.018),mid=vn(q*.09+7.),fin=vn(q*.8);
    if(g>.01){ vec3 a=tAlb(9,q/3.1,dx/3.1,dy/3.1),b=tAlb(9,q.yx/7.7,dx.yx/7.7,dy.yx/7.7); float l=dot(mix(a,b,.45),vec3(.35,.5,.15)); vec3 c=mp*mix(1.,l,.85*g); c*=mix(vec3(1.),mix(vec3(.72,.90,.72),vec3(1.34,1.10,.80),mid*.6+fin*.4),.75); c*=.80+.40*big; float wild=1.-smoothstep(.10,.30,mp.g); if(wild>.01){ vec3 lf=tAlb(10,q/3.4,dx/3.4,dy/3.4); c=mix(c,vec3(.115,.085,.035)*lf*1.15,wild*smoothstep(.38,.62,vn(q*.16)*.7+fin*.3)*.8); } mp=mix(mp,c,g); vec3 n=tNrm(9,q/3.1,dx/3.1,dy/3.1); gN+=vec3(n.x,0.,-n.y)*.55*g*near; }
    float brk=smoothstep(.60,.68,mp.b/max(mp.g,.001))*step(2.,mp.r/max(mp.g,.001))*smoothstep(.14,.2,mp.r); dirt*=1.-brk; if(brk>.01){ vec3 a=tAlb(11,q/2.1,dx/2.1,dy/2.1); mp*=mix(vec3(1.),a,.9*brk)*(.86+.26*mid); vec3 n=tNrm(11,q/2.1,dx/2.1,dy/2.1); gN+=vec3(n.x,0.,-n.y)*.7*brk*near; gRo=mix(gRo,.82,brk); }
    if(pave>.01){ float dark=1.-smoothstep(.20,.42,mx); vec3 a=mix(tAlb(12,q/3.2,dx/3.2,dy/3.2),tAlb(8,q/4.2,dx/4.2,dy/4.2),dark); mp*=mix(vec3(1.),a,.55*pave)*(1.-pave*.14*smoothstep(.5,.8,vn(q*.35)*.6+mid*.4)); vec3 n=tNrm(12,q/3.2,dx/3.2,dy/3.2); gN+=vec3(n.x,0.,-n.y)*.4*pave*near; gRo=mix(gRo,.8,pave); }
    if(pave>.01){ float gv=pave*smoothstep(.02,.06,mx-mi)*smoothstep(.27,.32,mx)*(1.-smoothstep(.40,.48,mx))*step(mp.b,mp.r); if(gv>.01){ vec3 a=tAlb(18,q/2.4,dx/2.4,dy/2.4); mp*=mix(vec3(1.),a,.9*gv); vec3 n=tNrm(18,q/2.4,dx/2.4,dy/2.4); gN+=vec3(n.x,0.,-n.y)*.8*gv*near; } }
    if(dirt>.01){ float leaf=1.-smoothstep(.275,.34,mx),straw=(1.-leaf)*(1.-smoothstep(.41,.49,mx)),clay=1.-leaf-straw; vec3 a=vec3(0.),n=vec3(0.);
      if(leaf>.01){ a+=leaf*mix(tAlb(10,q/2.6,dx/2.6,dy/2.6),vec3(1.),.15); n+=leaf*tNrm(10,q/2.6,dx/2.6,dy/2.6); } if(straw>.01){ a+=straw*tAlb(19,q/2.2,dx/2.2,dy/2.2); n+=straw*tNrm(19,q/2.2,dx/2.2,dy/2.2); } if(clay>.01){ a+=clay*mix(vec3(1.),tAlb(14,q/1.8,dx/1.8,dy/1.8),.6); n+=clay*tNrm(14,q/1.8,dx/1.8,dy/1.8); }
      mp*=mix(vec3(1.),a,.85*dirt)*(.84+.32*big); gN+=vec3(n.x,0.,-n.y)*.65*dirt*near; }
    diffuseColor.rgb=mp;`, fr: 'roughnessFactor=gRo;', fn: 'normal=normalize(normal+(viewMatrix*vec4(gN,0.)).xyz);if(uWet.x>0.)wetR=mix(.45,1.,smoothstep(.4,.9,pave));', fw: POOL }, 'terr');
}
// lettering, murals and road markings from a chunk's own sheet
export function decalMat(map) { return inject(std({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, roughness: .6 }), { v: 'attribute float aG;varying float vG;', vm: 'vG=aG;', f: 'varying float vG;', fc: 'if(diffuseColor.a<.02)discard;diffuseColor.rgb/=diffuseColor.a;', fe: 'totalEmissiveRadiance+=diffuseColor.rgb*vG*(.10+uNight*1.35);' }, 'decal'); }
export const roadMat = inject(std({ color: 0xffffff, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -6 }), {
  v: 'attribute vec4 aR0;attribute vec4 aR1;attribute vec4 aR2;attribute vec4 aR3;attribute vec4 aR4;varying vec4 r0;flat varying vec4 r1;flat varying vec4 r2;flat varying vec4 r3;flat varying vec4 r4;flat varying vec4 r5;', vm: 'r0=aR0;r1=aR1;r3=vec4(mod(aR3.x,16.),aR3.yzw);r4=aR4;r2=vec4(aR2.xy,mod(aR2.zw,4.));r5=vec4(floor(aR2.z/4.)*.05,floor(aR2.w/4.),floor(aR3.x/16.)*.01,0.);',
  f: 'varying vec4 r0;flat varying vec4 r1;flat varying vec4 r2;flat varying vec4 r3;flat varying vec4 r4;flat varying vec4 r5;' + TEX + NOISE + `
  float bar(float x,float w,float p){return clamp((w*.5-abs(x))/p+.5,0.,1.)*min(1.,w/p);}
  float dash(float v,float on,float per,float p){float t=mod(v,per);return clamp((on*.5-abs(t-on*.5))/p+.5,0.,1.);}
  float seg(vec2 q,vec2 a,vec2 b,float w,float p){vec2 d=b-a;float t=clamp(dot(q-a,d)/dot(d,d),0.,1.);return clamp((w-length(q-a-d*t))/p+.5,0.,1.);}
  float head(vec2 q,vec2 tip,vec2 dir,float p){vec2 r=q-tip;float a=-dot(r,dir),b=abs(r.x*dir.y-r.y*dir.x);return clamp((min(a*.42-b,1.5-a))/p+.5,0.,1.);}
  float arrow(vec2 q,float k,float p){ // q: x right, y ahead
    float m=0.; bool th=k==1.||k==4.||k==5.,l=k==2.||k==4.||k==6.,r=k==3.||k==5.||k==6.; if(k==0.)return 0.;
    if(th)m=max(max(m,seg(q,vec2(0,-1.8),vec2(0,.9),.13,p)),head(q,vec2(0,2.2),vec2(0,1),p));
    if(l)m=max(max(m,max(seg(q,vec2(0,-1.8),vec2(0,-.1),.13,p),seg(q,vec2(0,-.1),vec2(-.55,.35),.13,p))),head(q,vec2(-1.35,.35),vec2(-1,0),p));
    if(r)m=max(max(m,max(seg(q,vec2(0,-1.8),vec2(0,-.1),.13,p),seg(q,vec2(0,-.1),vec2(.55,.35),.13,p))),head(q,vec2(1.35,.35),vec2(1,0),p)); return m;}
  float bikeSym(vec2 q,float p){ vec2 b=vec2(q.x,q.y/1.7); p=max(p,.02); float w=max(smoothstep(.05+p,.05,abs(length(b-vec2(-.36,0.))-.23)),smoothstep(.05+p,.05,abs(length(b-vec2(.36,0.))-.23))); // cyclist, stretched the way road paint is, with an arrow ahead
    w=max(w,max(seg(b,vec2(-.36,0.),vec2(-.12,.38),.045,p),max(seg(b,vec2(-.12,.38),vec2(.26,.40),.045,p),max(seg(b,vec2(.36,0.),vec2(.24,.52),.045,p),max(seg(b,vec2(-.12,.38),vec2(0.,.02),.045,p),seg(b,vec2(.26,.4),vec2(0.,.02),.045,p))))));
    w=max(w,max(seg(b,vec2(-.18,.52),vec2(.08,.86),.085,p),seg(b,vec2(.08,.84),vec2(.27,.58),.05,p))); w=max(w,smoothstep(.12+p,.12,length(b-vec2(.17,1.05)))); vec2 h=q-vec2(0.,3.1); return max(w,max(seg(h,vec2(0.,-.4),vec2(0.,.9),.07,p),max(seg(h,vec2(-.3,.45),vec2(0.,.95),.07,p),seg(h,vec2(.3,.45),vec2(0.,.95),.07,p)))); }
  vec2 two(float p){return vec2(mod(p,1024.),floor(p/1024.))*.05-25.;}
  float turn(float pk,float i){return mod(floor(pk/pow(8.,i)+.001),8.);}`,
  fc: `vec3 gN=vec3(0.); float gRo=.93; { float u=r0.x,v=r0.y,L=r0.z,ew=r0.w,hw=min(ew,r5.z+.005),lb=r1.x,lc=r1.y,lf=r1.z,lw=r1.w,cl=r3.x; float pu=max(fwidth(u),.004),pv=max(fwidth(v),.004); bool one=mod(floor(r3.y/2.),2.)>.5,bike=mod(floor(r3.y/4.),2.)>.5; float surf=mod(floor(r3.y/16.),8.); bool grs=surf>5.5; if(surf>6.5) surf=5.; /* grass shoulder: no curb or gutter */
    vec2 q=vWp.xz,dx=dFdx(q),dy=dFdy(q); float near=1.-smoothstep(40.,170.,length(vViewPosition)); vec3 W=vec3(.92,.91,.86),Y=vec3(1.,.60,.05);
    float n1=vn(q*.35),n2=vn(q*.06+3.),age=mod(floor(r3.y/128.),32.)/31.,tan_=mod(floor(r3.y/4096.),8.)/7.; vec3 a=age<.5?mix(vec3(.120,.125,.128),vec3(.246,.256,.260),age*2.):mix(vec3(.246,.256,.260),vec3(.352,.362,.358),age*2.-1.); a*=mix(vec3(.90,1.,1.13),vec3(.97,1.,1.03),tan_)*(.86+.17*n1+.13*n2);
    if(cl<.5) a=mix(a,vec3(.292,.283,.262)*(.90+.13*n1+.08*n2),.8*smoothstep(-4900.,-4300.,vWp.x));
    if(surf==1.) a=mix(vec3(.18,.18,.185),vec3(.225,.22,.215),n1); if(surf==3.) a=vec3(.33,.135,.090);
    if(surf==3.){ a*=mix(vec3(1.),tAlb(11,q/2.2,dx/2.2,dy/2.2),.75); vec3 n=tNrm(11,q/2.2,dx/2.2,dy/2.2); gN+=vec3(n.x,0.,-n.y)*.8*near; }
    else { a*=mix(vec3(1.),tAlb(8,q/3.6,dx/3.6,dy/3.6),.65); vec3 n=tNrm(8,q/2.6,dx/2.6,dy/2.6); gN+=vec3(n.x,0.,-n.y)*.5*near; }
    if(cl>8.5&&cl<9.5){ a=mix(vec3(.30,.25,.21),vec3(.42,.36,.31),vn(vWp.xz*9.)); float tie=bar(mod(v,.8)-.4,.26,pv)*bar(u,2.6,pu); a=mix(a,vec3(.20,.12,.07),tie); float rail=max(bar(u-.72,.13,pu),bar(u+.72,.13,pu)); a=mix(a,vec3(.62,.64,.68),rail); gRo=mix(gRo,.3,rail); }
    else if(cl>9.5){ a=mix(vec3(.42,.25,.12),vec3(.52,.33,.17),h21(vec2(floor(v/.25),1.)))*(1.-.5*bar(mod(v,.25)-.12,.03,pv)); if(hw>2.9) a=mix(vec3(.56,.55,.52),vec3(.64,.62,.58),vn(q*.7))*(1.-.35*bar(mod(v,3.)-1.5,.03,pv)); }
    else { bool in_=v>r2.x&&v<L-r2.y; float mk=0.,yk=0.; float old=surf==3.?0.:smoothstep(.10,.75,age)*(cl>4.5?1.:cl<.5?.25:.8);
      // years of traffic: tar-sealed cracks, square utility patches, polished wheel paths, an oily stripe down each lane
      vec2 cq=q/6.; float cr=abs(vn(cq*1.7+vn(cq*4.)*.3)-.5); float crw=.0055+pu*.04,cz=vn(q*.045+9.); float seal=(1.-smoothstep(crw*.5,crw*1.5,cr))*smoothstep(.70-.18*age,.80-.12*age,cz)*old; a=mix(a,vec3(.055,.056,.062),seal*.55*near); gRo=mix(gRo,.55,seal*near);
      if(cl<8.&&old>.3&&near>.05){ float vv=v+vn(vec2(u*.9,floor(v/11.)*7.))*.7,kk=floor(vv/11.),h=h21(vec2(kk,floor(L)+3.)),tx=1.-smoothstep(.012,.05+pv,abs(mod(vv,11.)-2.-h*7.)); a=mix(a,a*.5,tx*step(h,old*.75)*near*.8); float fz=smoothstep(.55,.75,vn(q*.11+21.))*smoothstep(.45,.9,age); if(fz>.02){ float fine=vn(q*2.6+vn(q*7.)*.8); a*=1.-.30*near*(1.-smoothstep(.0,.05+pu,abs(fine-.5)))*fz; } }
      vec2 pc=vec2(floor(v/9.),floor((u+hw)/3.4)); float ph=h21(pc+floor(r1.w*7.)+floor(L)); if(ph<.017*old&&cl>.5&&cl<7.5){ vec2 pf=vec2(mod(v,9.),mod(u+hw,3.4)); float w=2.+ph*280.,pm=bar(pf.x-4.5,w,pv)*bar(pf.y-1.7,2.4,pu),pi=bar(pf.x-4.5,w-.24,pv)*bar(pf.y-1.7,2.16,pu); a=mix(a,a*.68,pm); a=mix(a,mix(a*.62,a*.8,h21(pc+4.)*.6)*(.9+.3*n1),pi); }
      if(surf==4.){ float me=-hw+.45,pl=hw-(hw>3.5?2.75:1.75),hp=step(3.5,hw); // measured street: yellow by the median, one lane, then parking or a bike lane
        a*=1.+.10*(bar(abs(u-(me+pl)*.5)-.85,.6,.5))-.14*bar(u-(me+pl)*.5,.7,.6)*(.5+.5*n1);
        if(in_){ yk=max(yk,bar(u-me,.11,pu)); mk=max(mk,bar(u-pl,.13,pu)*(hw>3.5?1.:dash(v,3.,4.6,pv)*.0+1.)); float pk=mod(v,6.7)-3.35; mk=max(mk,hp*max(bar(pk,.11,pv)*step(hw-1.35,u)*step(u,hw-.45),bar(u-(hw-1.35),.11,pu)*bar(pk,1.1,pv)));
          vec2 b=vec2(u-(hw>3.5?(me+pl)*.5+.75:(pl+hw)*.5-.1),mod(v,58.)-29.); if(abs(b.y)<2.4){ float w=.045; float r1_=abs(length(b-vec2(0.,-.55))-.30),r2_=abs(length(b-vec2(0.,.50))-.30); float bk=max(clamp((w-r1_)/pu+.5,0.,1.),clamp((w-r2_)/pu+.5,0.,1.)); bk=max(bk,max(seg(b,vec2(0.,-.55),vec2(.22,.0),w,pu),max(seg(b,vec2(.22,0.),vec2(0.,.5),w,pu),max(seg(b,vec2(0.,-.55),vec2(.34,-.35),w,pu),seg(b,vec2(.34,-.35),vec2(.22,.42),w,pu))))); for(int i=0;i<2;i++){ float y=1.15+float(i)*.45; bk=max(bk,max(seg(b,vec2(-.4,y),vec2(0.,y+.38),.055,pu),seg(b,vec2(.4,y),vec2(0.,y+.38),.055,pu))); } mk=max(mk,bk); }
          if(r2.w==1.||r2.w==2.) mk=max(mk,bar(L-r2.y-v-.35,.55,pv)*step(me,u)*step(u,pl)); }
        float e=(surf==5.?u:abs(u))-ew; a*=1.-.18*smoothstep(-1.3,-.45,e)*(.6+.4*n1); if(e>-.42){ float gt=clamp((e+.42)/pu,0.,1.); vec3 gc=vec3(.50,.485,.44)*mix(vec3(1.),tAlb(12,q/2.4,dx/2.4,dy/2.4),.5)*(1.-.35*bar(mod(v,3.)-1.5,.03,pv)); a=mix(a,gc,gt); } }
      else if(in_&&cl<7.5){ float sh=r5.z-(lf+lb+lc)*lw*.5; float c0=-r5.z+sh+lb*lw,c1=c0+lc*lw,el=-r5.z+sh,er=r5.z-sh,dv=v-r5.x; vec4 nb=mod(floor(r5.y/vec4(1.,8.,64.,512.)+.001),8.); // where the street carries on with other lanes, ease into them
        float tp=min(26.,L*.45),wa=1.-smoothstep(0.,tp,v),wb=1.-smoothstep(0.,tp,L-v); { vec4 own=vec4(c0,c1,el,er),t=own+wa*(vec4(two(r4.x),two(r4.y))-own)+wb*(vec4(two(r4.z),two(r4.w))-own); c0=t.x; c1=t.y; el=t.z; er=t.w; } float wf=lf>.5?(er-c1)/lf:lw,wk=lb>.5?(c0-el)/lb:lw; bool loc=cl>4.5&&cl<5.5&&(lf+lb+lc)<2.5;
        float lp=mod(u-c1+lw*20.,lw)-lw*.5; if(!loc||cl<4.5){ a*=1.+.10*(bar(abs(lp)-.85,.6,.5))-.16*bar(lp,.7,.6)*(.5+.5*n1); }
        float nearStop=max((r2.w==1.||r2.w==2.)?1.-smoothstep(24.,25.,L-r2.y-v):0.,0.),nearStopA=(r2.z==1.||r2.z==2.)?1.-smoothstep(24.,25.,v-r2.x):0.;
        a*=1.-.22*max((r2.w==1.||r2.w==2.)?1.-smoothstep(2.,16.,L-r2.y-v):0.,(r2.z==1.||r2.z==2.)?1.-smoothstep(2.,16.,v-r2.x):0.)*bar(lp,.9,.6);
        if(cl<.5&&hw>5.){ float au=abs(u),rs=bar(au-(hw-sh+.7),.4,pu)*step(.4,sh); a*=1.-.30*rs*near*bar(mod(v,.34)-.17,.16,pv); if(age>.45){ float j=bar(mod(v,4.8)-2.4,.05,pv); a*=1.-.30*j*near; } } bool park_=mod(floor(r3.y/8.),2.)>.5; if(cl>1.5&&cl<4.5&&sh>1.05&&!park_&&!bike&&!loc){ mk=max(mk,bar(u-er,.12,pu)); if(!one) mk=max(mk,bar(u-el,.12,pu)); } /* a wide paved shoulder has an edge line */ if(cl>1.5&&sh>1.89&&park_){ float pk=mod(v,6.7)-3.35,au=abs(u); mk=max(mk,max(bar(pk,.11,pv)*step(hw-2.15,au)*step(au,hw-.45),bar(au-(hw-2.15),.11,pu)*bar(pk,1.1,pv))); } if(!loc){ if(lb>.5){ if(lc<.5) yk=max(bar(u-c0-.12,.1,pu),bar(u-c0+.12,.1,pu)); else { yk=max(bar(u-c0,.11,pu),bar(u-c1,.11,pu)); yk=max(yk,dash(dv,3.,12.,pv)*max(bar(u-c0-.24,.11,pu),bar(u-c1+.24,.11,pu))); } }
          for(int i=1;i<8;i++){ float k=float(i); if(k<lf) mk=max(mk,bar(u-(c1+k*wf),.12,pu)*(1.-step(nb.y,k)*step(.4,wa))*(1.-step(nb.w,k)*step(.4,wb))*max(dash(dv,3.,12.,pv),nearStop)); if(k<lb) mk=max(mk,bar(u-(c0-k*wk),.12,pu)*(1.-step(nb.x,k)*step(.4,wa))*(1.-step(nb.z,k)*step(.4,wb))*max(dash(dv,3.,12.,pv),nearStopA)); }
          if(cl<3.5&&cl>1.5&&one&&!bike) yk=max(yk,bar(u-el,.12,pu)); if(cl<1.5||cl>5.5&&cl<7.5||bike){ mk=max(mk,bar(u-er,.13,pu)); if(one) yk=max(yk,bar(u-el,.13,pu)); else mk=max(mk,bar(u-el,.13,pu)); } }
        if(lc>.5&&lb>.5&&lf>.5&&cl>1.5&&v>r2.x+22.&&L-v>r2.y+22.){ float cv=mod(v,64.)-32.,cu=u-(c0+c1)*.5; mk=max(mk,max(arrow(vec2(cu,cv+5.),2.,pu),arrow(vec2(-cu,5.-cv),2.,pu))); } /* two-way turn lane: a pair of facing arrows now and then */
        if((r2.w==1.||r2.w==2.)&&u>c1+.15&&u<hw-sh) mk=max(mk,bar(L-r2.y-v-.35,.55,pv)); if((r2.z==1.||r2.z==2.)&&u<c0-.15&&u>-hw+sh&&!one) mk=max(mk,bar(v-r2.x-.35,.55,pv));
        for(int i=0;i<8;i++){ float k=float(i); if(k<lf&&r3.z>0.) mk=max(mk,arrow(vec2(u-(c1+(k+.5)*lw),-(L-r2.y-v-9.)),turn(r3.z,k),pu)*step(18.,L-r2.x-r2.y)); if(k<lb&&r3.w>0.) mk=max(mk,arrow(vec2(-(u-(c0-(k+.5)*lw)),-(v-r2.x-9.)),turn(r3.w,k),pu)*step(18.,L-r2.x-r2.y)); }
        if(bike&&cl>1.5&&cl<5.5&&hw-er>1.1&&hw-er<1.88){ float bc=(er+hw-.42)*.5; if(near>.02&&L>40.){ if(u>er) mk=max(mk,near*bikeSym(vec2(u-bc,mod(L-v-r2.y+40.,70.)*-1.+62.),pu)); else if(!one&&u<-er) mk=max(mk,near*bikeSym(vec2(-u-bc,mod(v-r2.x+40.,70.)*-1.+62.),pu)); } }
        if(grs){ float e=(surf==5.?u:abs(u))-ew,ln=hw-.5; if(!bike&&cl<4.5) mk=max(mk,bar((one||surf==5.?u:abs(u))-ln,.12,pu)); float rag=e+.10+.22*vn(q*1.7)*vn(q*.6+7.)+.10*vn(q*6.); a=mix(a,vec3(.34,.27,.19)*(.85+.3*n1),smoothstep(0.,.05,rag)); mk*=1.-smoothstep(0.,.05,rag); }
        else if(cl>1.5&&cl<5.5){ float e=(surf==5.?u:abs(u))-ew; a*=1.-.18*smoothstep(-1.3,-.45,e)*(.6+.4*n1); if(e>-.42){ float gt=clamp((e+.42)/pu,0.,1.); vec3 gc=vec3(.50,.485,.44)*mix(vec3(1.),tAlb(12,q/2.4,dx/2.4,dy/2.4),.5)*(1.-.35*bar(mod(v,3.)-1.5,.03,pv)); a=mix(a,gc,gt); } }
        else if(cl<1.5){ float e=abs(u)-ew; a=mix(a,a*1.35,smoothstep(-2.6,-2.3,e)*.6); } }
      // paint wears off where tyres cross it
      float wear=1.-.75*smoothstep(.50,.74,vn(q*1.9)*.55+vn(q*7.)*.45)*(.25+.7*age); wear*=1.-.22*age; a=mix(a,Y,yk*.95*wear); a=mix(a,W,mk*.92*wear); gRo=mix(gRo,.6,max(yk,mk)*wear); }
    diffuseColor.rgb=a; }`, fr: 'roughnessFactor=gRo;', fn: 'normal=normalize(normal+(viewMatrix*vec4(gN,0.)).xyz);wetR=1.;', fw: POOL }, 'road');
export const crossMat = inject(std({ color: 0xffffff, roughness: .65, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -14, transparent: true, depthWrite: false }), { v: 'varying vec2 vU;', vm: 'vU=uv;', f: 'varying vec2 vU;' + NOISE, fc: 'float w=fwidth(vU.x);float t=mod(vU.x,1.2);diffuseColor.rgb=vec3(.93,.92,.87);diffuseColor.a=mix(clamp((.3-abs(t-.3))/max(w,.01)+.5,0.,1.),.5,smoothstep(.5,1.4,w))*.95;if(vU.y>5.){float y=vU.y-11.5,wy=max(fwidth(vU.y),.01);diffuseColor.a=.95*clamp((.17-abs(abs(y)-1.3))/wy+.5,0.,1.);}diffuseColor.a*=(1.-.6*smoothstep(.55,.75,vn(vWp.xz*2.1)*.5+vn(vWp.xz*8.)*.5));if(diffuseColor.a<.02)discard;' }, 'cross');

// aW = (window cell u, cell v, style + 32 * material, seed)
export { MAT } from './materials_ids.js';
const SURF = `
  // repeating lines averaged over the width of a pixel (e, in repeats), so they blur with distance and never shimmer. lip: a shadow that deepens from a to the end of each repeat. band: solid from a to b
  float lip(float y,float a,float e){ e=max(e,.02); vec2 p=vec2(y+e*.5,y-e*.5),t=clamp((fract(p)-a)/(1.-a),0.,1.),o=floor(p)-floor(y); vec2 I=(1.-a)*(o*.5+t*t*t*(1.-.5*t)); return (I.x-I.y)/e; }
  float band(float x,float a,float b,float e){ e=max(e,.02); vec2 p=vec2(x+e*.5,x-e*.5),o=floor(p)-floor(x),I=o*(b-a)+clamp(fract(p)-a,0.,b-a); return (I.x-I.y)/e; }
  void surface(int id,vec2 uv,vec2 dx,vec2 dy,float sd,inout vec3 b,inout vec2 n,inout float ro,inout float me){
    vec2 pw=max(abs(dx)+abs(dy),vec2(1e-4));
    if(id==1||id==2||id==5||id==6||id==9||id==10||id==12){ int l=id==1?0:id==2?1:id==5?4:id==6?12:id==9?15:id==10?11:8; float s=id==1?1.9:id==2?2.6:id==9?1.7:id==10?1.8:2.4; vec3 a=tAlb(l,uv/s,dx/s,dy/s),q=tNrm(l,uv/s,dx/s,dy/s); float pt=smoothstep(.45,.65,b.b); if(id<3) b=mix(b,vec3(dot(b,vec3(.34,.54,.12)))*vec3(1.10,.99,.88),.34*(1.-pt)); b*=mix(vec3(1.),mix(clamp(a,.3,2.2),vec3(clamp(dot(a,vec3(.34,.33,.33)),.6,1.25)),pt),(id==1||id==2?.80:id==9?.8:.5)*(1.-pt*.55)); n+=q.xy*(id==5?.35:id==9?.55:.75); ro=clamp(q.z+.05,.5,1.); }
    else if(id==3||id==14){ float h=id==3?.21:.17,y=uv.y/h,q=fract(y),e=pw.y/h,f=1.-smoothstep(.2,.7,e); float r=h21(vec2(floor(y),sd*77.)); b*=1.+(r-.5)*(id==14?.40:.05)*f; b*=1.-(.42*lip(y,.76,e)-.07*lip(-y,.78,e)); n.y+=(1.-smoothstep(.4,1.,e))*(-.16+.5*lip(y,.86,e)); ro=id==3?.62:.75; if(id==14){ float j=fract(uv.x/2.6+r*3.); b*=1.-.4*f*band(uv.x/2.6+r*3.,0.,.012,pw.x/2.6); } }
    else if(id==4||id==16){ float h=id==4?.27:.34,wd=id==4?.42:.26; float y=uv.y/h,r=floor(y),q=fract(y),x=uv.x/wd+mod(r,2.)*.5+h21(vec2(r,sd))*.35,t=floor(x),g=fract(x),e=max(pw.y/h,pw.x/wd),f=1.-smoothstep(.15,.6,e); float z=h21(vec2(t,r+sd*31.)); b*=mix(1.,(id==4?.76+.46*z:.72+.5*z),f*.85+.0); b*=1.-.45*lip(y,.80,pw.y/h)-f*(.26*(1.-smoothstep(.0,.07+pw.x/wd,min(g,1.-g)))); b*=1.+f*.10*smoothstep(.25,0.,q); n.y+=f*(-.10+.45*lip(y,.85,pw.y/h)); n.x+=f*(z-.5)*.10; ro=.92; b*=.90+.2*vn(uv*.45+sd*9.); }
    else if(id==7){ float w=.42,q=fract(uv.x/w)-.5,e=pw.x/w,f=1.-smoothstep(.2,.7,e); b*=1.-.30*band(uv.x/w,.62,.67,e); n.x+=f*.7*(smoothstep(.09,.13,abs(q))-smoothstep(.13,.17,abs(q)))*sign(q); ro=.6; }
    else if(id==8){ float w=.48,q=fract(uv.x/w)-.5,e=pw.x/w,f=1.-smoothstep(.2,.7,e); b*=1.+.35*band(uv.x/w,.445,.515,e)-.45*band(uv.x/w,.515,.585,e); n.x+=f*.6*(smoothstep(.0,.04,abs(q))-smoothstep(.05,.09,abs(q)))*sign(q); ro=.38; me=.35; }
    else if(id==15){ float w=.30,e=pw.x/w,f=1.-smoothstep(.2,.6,e),q=uv.x/w*6.2832; n.x+=f*.55*cos(q); b*=1.+f*.10*sin(q); ro=.5; me=.25; }
    else if(id==13){ vec2 g=vec2(uv.x/1.5,uv.y/1.35); vec2 q=fract(g),i=floor(g); float t=max(band(g.x,0.,.13,pw.x/1.5),band(g.y,0.,.14,pw.y/1.35)); float dg=abs(q.x-(mod(i.x,2.)<1.?q.y:1.-q.y)); if(h21(i+sd)>.5) t=max(t,clamp((.10-dg)/max(.01,pw.x/1.5+pw.y/1.35)+.5,0.,1.)); float f=1.-smoothstep(.25,.6,max(pw.x,pw.y)); b=mix(b,vec3(.085,.050,.032),t*mix(.4,1.,f)); ro=.8; }
    else if(id==17){ vec2 g=vec2(uv.x/.406,uv.y/.203); float r=floor(g.y),x=g.x+mod(r,2.)*.5,e=max(pw.x/.406,pw.y/.203),f=1.-smoothstep(.25,.8,e); float z=h21(vec2(floor(x),r+sd*31.)),j=max(band(x,0.,.045,pw.x/.406),band(g.y,0.,.085,pw.y/.203)); b*=1.+(z-.5)*.13*f; b*=1.-.30*j; b*=.96+.08*vn(uv*9.)*f; n.y+=f*.35*(band(g.y,.085,.17,pw.y/.203)-band(g.y,.92,1.,pw.y/.203)); ro=.93; }
    else if(id==11){ b*=.94+.12*vn(uv*vec2(1.5,9.)); ro=.6; }
    b*=.93+.14*vn(uv*.55+sd*13.); }`;
const FAC = `float lit=0.,gRo=.82,gMe=0.,gCC=1.; vec2 gN=vec2(0.); vec3 gEm=vec3(0.);
{ float mz=vW.z+.25,ml=floor(mz/32.),st=mz-ml*32.-.25,sd=vW.w; int mid=int(ml+.5); vec2 c=vW.xy,muv=vMuv,mdx=dFdx(vMuv),mdy=dFdy(vMuv); vec2 px=max(fwidth(c),vec2(.0005)); vec3 base=diffuseColor.rgb; bool wide=abs(dFdx(c.x))+abs(dFdy(c.x))>1e-7;
  if(mid>0) surface(mid,muv,mdx,mdy,sd,base,gN,gRo,gMe);
  if(st>28.5&&st<29.5){ gRo=.05; gMe=.35; if(c.x>.5) lit=step(h21(floor(c)*1.7+sd*37.),.42)*.7; } else if(st>27.5&&st<28.5){ gRo=.16; gMe=1.; } else if(st>26.5&&st<27.5){ gRo=.95; gCC=0.; }
  if(st>.5&&wide&&st<20.&&c.x>-.01&&c.y>=0.){ vec2 f=fract(c),id=floor(c); float far=clamp(max(px.x,px.y)*1.6-.25,0.,1.),hh=h21(id*1.7+sd*37.);
    vec4 R=vec4(.31,.69,.32,.84); vec2 mu=vec2(2.,2.); float fw=.045,rec=.16,pr=.88,lp=.5,sh=0.,room=0.,gm=0.,sill=1.,curt=1.; vec3 fcC=vec3(.95,.93,.87),gc=vec3(.10,.19,.27),shC=base*vec3(.32,.38,.46);
    if(st<1.5){ sh=step(.35,sd); }
    else if(st<2.5){ R=vec4(.17,.83,.20,.86); mu=vec2(4.,3.); fcC=vec3(.90,.87,.78); pr=1.; curt=0.; }
    else if(st<3.5){ if(id.y<.5){ R=vec4(.05,.95,.05,.74); mu=vec2(2.,1.); room=1.; lp=.95; fcC=vec3(.12,.12,.13); curt=0.; pr=1.; sill=0.; rec=.22; } else { R=vec4(.26,.74,.2,.82); mu=vec2(2.,2.); } }
    else if(st<4.5){ R=vec4(-.02,1.02,.28,.80); mu=vec2(2.,1.); fcC=vec3(.20,.21,.23); gm=.45; gc=vec3(.16,.30,.40); lp=.42; curt=0.; pr=1.; fw=.03; }
    else if(st<5.5){ R=vec4(-.02,1.02,.09,1.); mu=vec2(2.,1.); fcC=vec3(.62,.66,.70); gm=.62; gc=mix(vec3(.13,.32,.50),vec3(.30,.55,.72),clamp(c.y/30.,0.,1.)); lp=.40; curt=0.; pr=1.; fw=.025; rec=.08; sill=0.; }
    else if(st<6.5){ R=vec4(.25,.75,.62,.84); mu=vec2(3.,1.); fcC=vec3(.30,.32,.34); curt=0.; pr=step(.35,hh); }
    else if(st<7.5){ R=vec4(.15,.85,.14,.88); mu=vec2(2.,1.); fcC=vec3(.93,.92,.88); curt=1.; }
    else if(st<8.5){ R=vec4(.02,.98,.34,.92); mu=vec2(1.,1.); fw=0.; gc=vec3(.035,.037,.045); lp=0.; rec=.5; curt=0.; pr=1.; sill=0.; }
    else if(st<9.5){ R=vec4(.32,.68,.18,.86); mu=vec2(2.,6.); fcC=vec3(.86,.82,.72); gc=mix(vec3(.45,.08,.10),mix(vec3(.10,.22,.50),vec3(.65,.38,.06),step(.6,h21(floor(f*vec2(12.,18.))))),step(.35,h21(floor(f*vec2(12.,18.))+3.))); curt=0.; pr=1.; lp=.9; }
    else if(st<10.5){ R=vec4(.03,.97,.03,.97); mu=vec2(1.,1.); gc=vec3(.55,.75,.72); fcC=vec3(.9); gm=.2; curt=0.; pr=1.; sill=0.; }
    else if(st<12.5){ R=vec4(.27,.73,.14,.86); mu=vec2(3.,4.); fcC=vec3(.93,.91,.85); pr=1.; curt=0.; rec=.3; }
    else if(st<13.5){ R=vec4(.34,.66,.20,.88); mu=vec2(1.,2.); fcC=vec3(.96,.94,.88); fw=.06; }
    else if(st<14.5){ R=vec4(.18,.82,.34,.86); mu=vec2(2.,1.); fcC=vec3(.95,.92,.83); fw=.05; }
    else if(st<15.5){ if(hh<.4) R=vec4(.08,.92,.28,.80); else R=vec4(.27,.73,.38,.80); mu=vec2(hh<.4?3.:2.,1.); sh=hh<.4?0.:step(.4,sd); fcC=vec3(.95,.94,.90); }
    else if(st<16.5){ R=vec4(.24,.76,.18,.90); mu=vec2(2.,3.); fcC=vec3(.022,.023,.026); fw=.035; pr=.95; }
    else if(st<17.5){ R=vec4(.27,.73,.32,.84); mu=vec2(5.,6.); fcC=vec3(.13,.09,.06); }
    else if(st<18.5){ R=vec4(.33,.67,.28,.86); mu=vec2(3.,4.); sh=1.; pr=1.; shC=sd<.34?vec3(.018,.024,.024):sd<.43?vec3(.025,.075,.045):sd<.50?vec3(.07,.08,.085):sd<.70?vec3(.02,.028,.05):sd<.76?vec3(.09,.16,.22):sd<.91?vec3(.10,.012,.012):sd<.97?vec3(.085,.048,.03):vec3(.80,.78,.70); /* SHUT in houses.js picks among these */ }
    else { R=vec4(.04,.96,.10,.94); mu=vec2(2.,2.); fcC=vec3(.05,.05,.055); gm=.4; gc=vec3(.12,.24,.33); curt=0.; pr=1.; sill=0.; }
    #define BX(q,x0,x1,y0,y1) (clamp((q.x-(x0))/px.x+.5,0.,1.)*clamp(((x1)-q.x)/px.x+.5,0.,1.)*clamp((q.y-(y0))/px.y+.5,0.,1.)*clamp(((y1)-q.y)/px.y+.5,0.,1.))
    float has=step(hh,pr)*step(.01,1.-far*.0); vec3 vd=normalize(vViewPosition); vec3 tv=vec3(-dot(vd,vTv),dot(vd,vBv),max(.18,dot(vd,normal*faceDirection))); vec2 off=tv.xy/tv.z/3.4; vec2 fs=f-off*rec*(1.-far);
    if(sh>0.&&has>0.){ float w=(R.y-R.x)*.42; float s1=max(BX(f,R.x-fw-w,R.x-fw,R.z,R.w),BX(f,R.y+fw,R.y+fw+w,R.z,R.w)); base=mix(base,shC*(.75+.35*smoothstep(.3,.5,abs(fract(f.y*18.)-.5)*(1.-far)+.35*far)),s1); }
    float fo=BX(f,R.x-fw,R.y+fw,R.z-fw,R.w+fw*1.6)*has,op=BX(f,R.x,R.y,R.z,R.w)*has; if(st>12.5&&st<13.5) fo=max(fo,BX(f,R.x-.10,R.y+.10,R.w+.02,R.w+.09)*has); if(sill>0.) { float sl=BX(f,R.x-fw*2.,R.y+fw*2.,R.z-fw*2.2,R.z-fw)*has; base=mix(base,fcC*.96,sl); base*=1.-.42*BX(f,R.x-fw*1.8,R.y+fw*1.8,R.z-fw*4.,R.z-fw*2.2)*smoothstep(R.z-fw*4.,R.z-fw*2.2,f.y)*has*(1.-far); }
    base=mix(base,fcC,fo);
    if(op>0.){ vec2 q=(fs-R.xz)/(R.yw-R.xz); float in_=BX(fs,R.x,R.y,R.z,R.w); vec2 g=abs(fract(q*mu)-.5)*(R.yw-R.xz)/mu,hf=(R.yw-R.xz)/mu*.5; if(st>16.5&&st<17.5){ vec2 r=vec2(q.x*3.+q.y*4.,q.x*3.-q.y*4.); g=abs(fract(r)-.5)*.08; hf=vec2(.04); } float bw=st>16.5&&st<17.5?.004:.013; float mt=max(clamp((g.x-hf.x+bw)/px.x+.5,0.,1.)*min(1.,2.*bw/px.x),clamp((g.y-hf.y+bw)/px.y+.5,0.,1.)*min(1.,2.*bw/px.y)); if(mu.x*mu.y<1.5) mt=0.; mt*=step(.1,fw+.2)*(1.-far*.7);
      vec3 gl=gc*(.8+.4*hh); if(st>8.5&&st<9.5) gl*=1.2;
      if(room>0.){ // peek into the shop: floor, side walls and shelves at a fixed depth behind the glass
        vec3 d=vec3(-off*1.,1.),p=vec3(fract(fs.x),fs.y,0.); float D=.95; vec2 s=vec2(d.x>0.?1.-p.x:-p.x,d.y>0.?.92-p.y:-p.y)/(d.xy+vec2(1e-4)); float t=min(D,min(s.x,s.y)); vec3 hp=p+d*t; vec3 w=mix(vec3(.62,.50,.36),vec3(.42,.56,.60),h21(vec2(id.x,sd*9.))); if(t>=D-.001){ float sf=step(.72,fract(hp.y*5.5)); vec3 gd=.25+.6*vec3(h21(floor(hp.xy*vec2(16.,5.5))),h21(floor(hp.xy*vec2(16.,5.5))+7.),h21(floor(hp.xy*vec2(16.,5.5))+13.)); w=mix(gd,vec3(.35,.26,.18),sf); } else if(s.y<s.x) w=d.y>0.?vec3(.9,.88,.8):vec3(.36,.27,.20); w*=mix(1.,.42,t/D); gl=mix(w*.62,gl,far*.6); gEm+=w*op*in_*(1.-mt)*mix(.10,.85,uNight); }
      if(curt>0.&&hh<.72){ float cz=smoothstep(.30,.20,min(q.x,1.-q.x)); float bl=step(1.-fract(hh*7.)*.55,q.y); vec3 cc=mix(vec3(.80,.76,.66),vec3(.62,.50,.46),fract(hh*13.)); gl=mix(gl,cc*.55,max(cz,bl)*.75*(1.-far*.6)); }
      gl*=1.-.55*smoothstep(.80,1.02,q.y)*(1.-far)-.0; vec3 rv=base*.45; vec3 w2=mix(rv,mix(gl,fcC*.9,mt),in_); base=mix(base,w2,op); float gg=op*in_*(1.-mt); float on=step(hh,lp); lit=gg*on*(curt>0.?1.:.8); gRo=mix(gRo,st>7.5&&st<8.5?.9:.045,gg); gMe=mix(gMe,gm,gg); gN=mix(gN,(vec2(hh,fract(hh*17.))-.5)*.035,gg); }
    if(st>6.5&&st<7.5){ float bal=step(.55,fract(id.x*.5+sd))*has; float rl=BX(f,.04,.96,.0,.30)*bal; vec3 rc=mix(vec3(.10,.10,.11),vec3(.82,.81,.77),step(.5,sd)); float bars=max(step(.45,abs(fract(f.x*16.)-.5)),max(BX(f,.04,.96,.27,.30),BX(f,.04,.96,.0,.035))); base=mix(base,rc,rl*mix(bars,.35,far)); }
    if(c.y<.6) base*=mix(.80,1.,smoothstep(0.,.35,c.y)); }
  if(st>19.5&&st<26.5&&c.y>=0.){ // a pane onto a modelled room: c = metres along the shop and above its floor
    int k=int(st+.5)-20; vec3 vd=normalize(vViewPosition); vec3 tv=vec3(-dot(vd,vTv),-dot(vd,vBv),max(.12,abs(dot(vd,normal)))); tv/=tv.z; float far=clamp(max(px.x,px.y)*3.-.2,0.,1.),nt=uNight; vec3 q; vec3 w=vec3(.3); float D=k==5?2.6:4.6,Hc=k==5?9.:3.5,sg=sd*61.;
    float tb=D,tf=tv.y<0.?c.y/-tv.y:1e3,tc=tv.y>0.?(Hc-c.y)/tv.y:1e3,t=min(tb,min(tf,tc)); q=vec3(c.x+tv.x*t,c.y+tv.y*t,t); bool bk=t==tb,fl=t==tf; vec2 g=vec2(floor(q.x/1.3),floor(q.y/.42)); float r0_=h21(g+sg),nx=fract(q.x/1.3);
    if(k==0){ w=bk?mix(vec3(.42,.25,.13),vec3(.55,.36,.2),step(.5,fract(q.y*2.5))):fl?vec3(.30,.18,.11):vec3(.16,.13,.11); if(bk){ vec2 a=vec2(fract(q.x/2.2),q.y); float fr=step(.2,a.x)*step(a.x,.8)*step(1.4,a.y)*step(a.y,2.3); w=mix(w,.25+.6*vec3(h21(vec2(floor(q.x/2.2),sg)),h21(vec2(floor(q.x/2.2),sg+3.)),.35),fr); } }
    else if(k==1){ w=bk?mix(vec3(.78,.76,.70),mix(vec3(.62,.12,.09),h21(vec2(sg,3.))<.5?vec3(.16,.34,.36):vec3(.42,.30,.18),step(.38,h21(vec2(sg,7.)))),step(q.y,1.15)):fl?mix(vec3(.55,.50,.44),vec3(.36,.10,.08),step(.5,fract(floor(q.x*1.6)*.5+floor(q.z*1.6)*.5))):vec3(.62,.61,.58); if(bk){ float b=step(2.1,q.y)*step(q.y,2.9)*step(.06,nx)*step(nx,.94); w=mix(w,vec3(.06,.055,.05),b); float ln=step(.45,fract(q.y*9.))*step(h21(vec2(floor(q.x*5.),floor(q.y*9.))+sg),.6)*step(.12,nx)*step(nx,.88); w=mix(w,vec3(1.,.82,.35),b*ln); } }
    else if(k==2){ w=bk?mix(vec3(.80,.78,.74),.2+.75*vec3(r0_,h21(g+sg+5.),h21(g+sg+9.)),step(.12,nx)*step(nx,.88)*step(.25,fract(q.y/.42))*step(.4,q.y)*step(q.y,2.4)):fl?vec3(.50,.42,.34):vec3(.75,.74,.70); }
    else if(k==3){ vec2 b=vec2(floor(q.x*9.),floor(q.y/.36)); w=bk?mix(vec3(.24,.18,.13),.12+.8*vec3(h21(b+sg),h21(b+sg+2.)*.8,h21(b+sg+4.)*.6),step(.18,fract(q.y/.36))*step(.14,fract(q.x*9.))*step(q.y,2.5)):fl?vec3(.42,.40,.36):vec3(.70,.70,.68); }
    else if(k==4){ w=bk?vec3(.085,.045,.035):fl?vec3(.05,.035,.03):vec3(.03); if(bk){ vec2 a=vec2(mod(q.x+sg,3.1)-1.55,q.y-2.05); float ri=abs(length(a*vec2(.8,1.2))-.42),glo=smoothstep(.09,.0,ri); vec3 nc=mix(vec3(1.,.12,.16),mix(vec3(.15,.6,1.),vec3(1.,.65,.1),step(.66,h21(vec2(floor((q.x+sg)/3.1),2.)))),step(.33,h21(vec2(floor((q.x+sg)/3.1),2.)))); w+=nc*glo*1.6; } }
    else if(k==5){ float lk=h21(floor(vec2(vWp.x+vWp.z,vWp.y)*.31)+sg),bl=smoothstep(-.02,.02,c.y-floor(c.y)-1.); w=bk?mix(vec3(.10,.13,.16),vec3(.20,.20,.19),lk):fl?vec3(.13,.12,.11):vec3(.30,.31,.31); nt*=step(.45,lk); }
    else { w=bk?mix(vec3(.66,.63,.57),vec3(.40,.46,.48),step(.55,h21(vec2(floor(q.x/2.6),sg)))):fl?vec3(.48,.46,.43):vec3(.8); }
    w*=mix(1.,.45,t/D)*(1.-.45*smoothstep(1.2,.0,tf)*.4);
    // furniture and people a step inside the glass
#ifndef LQ
    if(k<5){ float zf=1.5; vec2 p=vec2(c.x+tv.x*zf,c.y+tv.y*zf); float un=k==0||k==4?1.9:2.5,cx=(fract(p.x/un)-.5)*un,hs=h21(vec2(floor(p.x/un),sg+1.)); vec3 fc_=vec3(0.); float m=0.;
      if(k==0||k==4){ m=max(step(abs(p.y-.76),.03)*step(abs(cx),.42),step(abs(cx),.03)*step(p.y,.76)); fc_=vec3(.10,.07,.05); float hd=step(length(vec2(abs(cx)-.62,p.y-1.22)),.13),bd=step(abs(abs(cx)-.62),.19*smoothstep(1.35,.9,p.y)+.05)*step(.42,p.y)*step(p.y,1.09); if(hs>.38){ if(bd>.5){ m=1.; fc_=.12+.6*vec3(fract(hs*7.),fract(hs*13.),fract(hs*23.)); } if(hd>.5){ m=1.; fc_=mix(vec3(.62,.40,.27),vec3(.26,.15,.09),step(.5,fract(hs*31.))); } } }
      else if(k==1){ m=step(p.y,1.08); fc_=p.y>1.02?vec3(.85,.83,.78):vec3(.50,.10,.08); if(hs>.4){ float hd=step(length(vec2(cx,p.y-1.62)),.13),bd=step(abs(cx),.21)*step(1.08,p.y)*step(p.y,1.47); if(bd>.5){ m=1.; fc_=vec3(.12,.12,.14); } if(hd>.5){ m=1.; fc_=mix(vec3(.62,.40,.27),vec3(.26,.15,.09),step(.5,fract(hs*31.))); } } }
      else if(k==2){ m=step(abs(cx),.85)*step(.45,p.y)*step(p.y,1.35)*step(.15,fract(p.x*11.)); fc_=.15+.7*vec3(h21(vec2(floor(p.x*11.),1.)+sg),h21(vec2(floor(p.x*11.),2.)+sg),h21(vec2(floor(p.x*11.),3.)+sg)); m=max(m,step(abs(p.y-1.38),.025)*step(abs(cx),.9)); }
      else { m=step(p.y,1.25)*step(abs(cx),.95); vec2 b=vec2(floor(p.x*8.),floor(p.y/.31)); fc_=mix(vec3(.2,.16,.12),.1+.8*vec3(h21(b+sg),h21(b+sg+7.),h21(b+sg+8.)*.7),step(.2,fract(p.y/.31))*step(.15,fract(p.x*8.))); }
      w=mix(w,fc_*.8,m); float lz=2.2; vec2 l=vec2(c.x+tv.x*lz,c.y+tv.y*lz); float lm=smoothstep(.17,.12,length(vec2((fract(l.x/1.8)-.5)*1.8,l.y-2.55))); if(k!=2&&k!=3) w+=vec3(1.,.72,.36)*lm*1.1; }
#endif
    vec3 av=k==4?vec3(.10,.05,.045):k==5?vec3(.13,.16,.18):vec3(.36,.29,.22); w=mix(w,av,far*.75); float rf=.5+.5*smoothstep(.3,3.2,c.y); base=mix(w*mix(.62,1.,uNight),vec3(.075,.11,.14)*(.7+.6*rf),(k==5?.35:.42*rf)*(1.-uNight*.6)); gEm+=w*(k==5?mix(.0,1.3,nt)*vec3(1.,.80,.52):vec3(mix(k==4?.22:.13,k==4?1.2:k==6?.55:.78,uNight))); gRo=.045; gMe=k==5?.35:.06; gN=vec2(0.); }
  diffuseColor.rgb=base; }`;
const facOpts = (v, vm, packed) => ({ v: (packed ? 'attribute vec2 aU,aZ;\n#define aW vec4(aU,aZ.x,aZ.y/65535.)\n' : 'attribute vec4 aW;') + 'varying vec4 vW;varying vec2 vMuv;varying vec3 vTv,vBv;' + v, vm: 'vW=aW;' + (packed ? 'vColor.rgb*=vColor.rgb;' : '') + vm + `
  { vec3 on=objectNormal; vec4 fp=vec4(transformed,1.);
  #ifdef USE_INSTANCING
   on=mat3(instanceMatrix)*on; fp=instanceMatrix*fp;
  #endif
   vec3 wn=normalize(mat3(modelMatrix)*on),wq=(modelMatrix*fp).xyz,T=abs(wn.y)>.97?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),wn)),Bn=cross(wn,T); vMuv=vec2(dot(wq,T),dot(wq,Bn)); vTv=(viewMatrix*vec4(T,0.)).xyz; vBv=(viewMatrix*vec4(Bn,0.)).xyz; }`,
  f: 'varying vec4 vW;varying vec2 vMuv;varying vec3 vTv,vBv;' + TEX + NOISE + SURF, fc: '', fr: '', fn: FAC + APPLYN + 'roughnessFactor=gRo;metalnessFactor=gMe;', fl: '',
  fe: 'totalEmissiveRadiance+=gEm+lit*uNight*mix(vec3(1.,.66,.26),vec3(1.,.84,.55),h21(floor(vW.xy)+vW.w))*1.5; { float s_=mod(vW.z+.25,32.); if(s_>30.75)totalEmissiveRadiance+=diffuseColor.rgb*(.35+uNight*2.6); }' });
const DS = { vertexColors: true, side: THREE.DoubleSide };
export const facadeMat = inject(std(DS), facOpts('', ''), 'fac'), blockMat = inject(std(DS), facOpts('', '', 1), 'facp'); // the same look; blockMat reads the packed meshes of whole blocks
export const propMat = inject(std(DS), facOpts('attribute vec3 iTint;', 'if(aW.z>29.5&&aW.z<30.5)vColor.rgb=iTint;'), 'prop');
const cf = facOpts('', ''); cf.fn += 'if(vW.z<.5||vW.z>29.5){roughnessFactor=.42;}'; cf.fl = 'material.clearcoat*=gCC*step(vW.z,.5);';
export const carMat = inject(new THREE.MeshPhysicalMaterial({ ...DS, roughness: .42, metalness: 0, clearcoat: 1, clearcoatRoughness: .06 }), cf, 'car');
const pf = facOpts('attribute vec3 iTint;', 'if(aW.z>29.5&&aW.z<30.5)vColor.rgb=iTint;'); pf.fn += 'if(vW.z<.5||vW.z>29.5){roughnessFactor=.25;}'; export const parkedMat = inject(std(DS), pf, 'parked');
// far scenery hides itself wherever the detailed chunk is loaded
const MASK = 'uniform sampler2D uMask;uniform vec4 uMaskT;', MASKF = 'if(texture2D(uMask,(vWp.xz-uMaskT.xy)*uMaskT.zw).r>.5)discard;';
export const farGroundMat = inject(std({ vertexColors: true }), { f: MASK, fc: MASKF }, 'farg');
const so = facOpts('', '', 1); so.f += MASK; so.fc = MASKF; export const farSkyMat = inject(std(DS), so, 'fars');
// lamps on signal heads read the shared light cycle directly
export const lampMat = inject(new THREE.MeshBasicMaterial({ color: 0xffffff }), { v: 'attribute vec3 iSig;varying vec3 vS;', vm: 'vS=iSig;', f: 'varying vec3 vS;', fc: `float p=mod(uTime+vS.x*7.3+vS.y*15.,30.); float s=p<11.5?0.:p<14.?1.:2.; float on=abs(s-(2.-vS.z))<.5?1.:0.; vec3 c=vS.z<.5?vec3(1.,.08,.05):vS.z<1.5?vec3(1.,.72,.05):vec3(.08,1.,.35); diffuseColor.rgb=mix(c*.06,c*2.4,on);` }, 'lamp');
export function skyDome() {
  const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, low: { value: new THREE.Color() }, gnd: { value: new THREE.Color() }, sun: { value: new THREE.Vector3() }, sunC: { value: new THREE.Color() }, env: { value: 0 }, over: { value: 0 }, bow: { value: 0 }, ...U }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: NOISE + `varying vec3 d;uniform vec3 top,mid,low,gnd,sun,sunC;uniform float uNight,env,uTime,over,bow;void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(low,mid,smoothstep(0.,.20,h));c=mix(c,top,smoothstep(.10,.80,h));float s=max(dot(n,sun),0.);
      vec2 w=n.xz/(n.y+.22); float ci=vn(w*vec2(1.6,4.2)+uTime*.004)*.6+vn(w*vec2(5.,13.)+3.)*.4; c=mix(c,mix(low,vec3(1.),.4)*1.05,smoothstep(.56,.86,ci)*.38*smoothstep(.06,.3,n.y)*(1.-uNight*.8)*(1.-over));
      if(over>0.){ float cv=vn(w*1.1+uTime*.012)*.6+vn(w*2.9-uTime*.017)*.4; c*=mix(1.,.80+.42*smoothstep(.25,.75,cv),over*smoothstep(.02,.22,n.y)); } if(bow>0.&&env<.5){ vec2 sh=normalize(sun.xz); float bd=(dot(n,vec3(-sh.x*.985,-.17,-sh.y*.985))-.745)/.030; if(bd>0.&&bd<1.){ vec3 rb=clamp(abs(fract(bd*.78+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.); c=mix(c,rb*vec3(1.25,.80,.90),bow*.72*smoothstep(0.,.18,bd)*smoothstep(1.,.82,bd)*smoothstep(.0,.12,n.y)); } } float cr=1.-over; c+=sunC*(pow(s,350.)*.8*cr+pow(s,40.)*.16*cr+pow(s,6.)*.10*(.35+.65*cr))*(1.-uNight*.6); if(env<.5&&over<.98) c=mix(c,sunC*mix(9.,2.2,step(.9,uNight)),smoothstep(.9985,.9990,s)*cr);
      vec2 g=n.xz/(n.y+.35)*70.;float st=step(.985,h21(floor(g)))*smoothstep(.25,.0,length(fract(g)-.5));c+=st*uNight*1.6*cr*step(.03,n.y); if(env>.5) c=mix(vec3(dot(c,vec3(.25,.6,.15))),c,mix(.42,1.,uNight)); if(env>.5) c=mix(c,gnd,smoothstep(.02,-.10,n.y)); gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }); const s = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m); s.scale.setScalar(6000); s.frustumCulled = false; s.renderOrder = -10; return s;
}
