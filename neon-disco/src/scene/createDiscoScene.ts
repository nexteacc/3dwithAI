import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export const TRACK_HALF = 1.44;
export const BALL_Z = 0.2;

const GROOVE_R = 1.065;
const GROOVE_DEPTH = 0.8;

type Panel = [c: number, i: number, w: number, h: number, x: number, y: number, z: number, rz?: number];

const DAY_PANELS: Panel[] = [
  [0xeae4d6, 1.35, 22, 22, 0, 0, -10.5], [0x0a0b0d, 1, 24, 24, 0, 0, 10.5],
  [0x16171a, 1, 24, 24, -10, 0, 1], [0x141518, 1, 24, 24, 10, 0, 1],
  [0x1c1d20, 1, 24, 24, 0, 10, 1], [0x161719, 1, 24, 24, 0, -10, 1],
  [0x9b968a, 1.15, 16, 2.4, 0.5, 4.8, 7.2, 0.18], [0x8d887d, 1.1, 2.8, 15, -6.8, -0.4, 5.2, -0.14],
  [0x858178, 1.05, 2.8, 15, 7.2, 0.8, 4.8, 0.16], [0x969084, 1.15, 15, 2.6, -0.4, -6.5, 5, -0.08],
  [0xd8d1c2, 1.1, 14, 14, -9.2, 0, -5.5], [0xd2cbbd, 1.05, 14, 14, 9.2, 0, -5.5],
  [0xdcd6c8, 1.1, 14, 14, 0, 9.2, -5.5], [0xd6d0c2, 1.1, 14, 14, 0, -9.2, -5.5],
  [0xfffdf6, 7.2, 2.8, 2.6, -4.4, 3, 6.2], [0xc2e6ff, 4.2, 5.6, 2.5, 0.8, -0.6, 7.2, 0.44],
  [0xcceaff, 3.8, 4.2, 2.2, -3.2, -2.8, 6.6, 0.3], [0xffffff, 7.8, 1.5, 1.5, -1.2, -6.4, 4.8],
  [0xe4f2ff, 4.6, 2.4, 2.2, 4.4, 4.6, 5.2], [0xdfe8f0, 3.2, 2.2, 4.6, -7.6, 1.2, 2.4],
  [0xede8dc, 2.8, 2, 3.6, 7.8, -1.8, 2.2],
];

const CLUB_PANELS: Panel[] = [
  [0x140e28, 0.65, 28, 28, 0, 0, -10], [0x3f0a30, 0.9, 20, 18, -10.2, 0, 1],
  [0x0b1f52, 0.9, 20, 18, 10.2, 0, 1], [0x19152c, 0.72, 20, 16, 0, 10.2, 1],
  [0x100c20, 0.58, 20, 16, 0, -10.2, 1], [0x262338, 0.72, 18, 2.8, 0, 5, 9.2, 0.12],
  [0x1f1c30, 0.68, 18, 2.8, 0, -5, 9.2, -0.1],
  [0xff0d88, 6.2, 2.2, 2.2, -5.2, 0.4, 6.4], [0xfff6e8, 6.4, 2, 2, 2.8, 3.6, 6.8],
  [0x1e5cff, 6.6, 2.2, 2.2, 4.6, -3.4, 6.4],
];

function bakeEnv(pmrem: THREE.PMREMGenerator, bg: number, panels: Panel[], sigma: number) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(bg);
  const g = new THREE.PlaneGeometry(1, 1);
  const mats = panels.map(([c, i, w, h, x, y, z, rz = 0]) => {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide });
    const m = new THREE.Mesh(g, mat);
    m.scale.set(w, h, 1);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    if (rz) m.rotateZ(rz);
    s.add(m);
    return mat;
  });
  const rt = pmrem.fromScene(s, sigma);
  g.dispose();
  mats.forEach((m) => m.dispose());
  return rt;
}

const WALL_CAUSTIC_GLSL = /* glsl */ `
  varying vec3 vWp, vWn;
  uniform vec3 uBallCenter;
  uniform float uBallYaw, uDarkT, uBeat;
  float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*0.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
  float sdCap(vec2 p){return length(vec2(p.x-clamp(p.x,-1.44,1.44),p.y))-1.065;}
  float facet(vec3 rel,float yaw,float beat,float seed,float dens,float dk,float jit){
    float r=length(rel.xy), dz=mix(-rel.z,mix(-rel.z,0.48,0.68),dk);
    float rc=atan(r,max(dz,0.20))*mix(19.5,25.0,dk)-beat*0.28, ri=floor(rc), rv=fract(rc)-0.5;
    float cols=mix(34.0,36.0,dk)+floor(h12(vec2(ri,seed+3.1))*8.0);
    float cc=(atan(rel.y,rel.x)+yaw+h12(vec2(ri,seed))*6.2831853)/6.2831853*cols;
    vec2 cell=vec2(floor(mod(cc,cols)),ri), rnd=h22(cell+seed*7.13);
    float act=smoothstep(1.0-dens,1.16-dens,rnd.x);
    if(act<0.001) return 0.0;
    vec2 uv=vec2(fract(cc)-0.5,rv)+(rnd-0.5)*jit;
    float t=(rnd.y-0.5)*mix(0.22,0.72,dk), c=cos(t), s=sin(t);
    uv=vec2(uv.x*c-uv.y*s,uv.x*s+uv.y*c);
    uv.x+=uv.y*(rnd.x-0.5)*mix(0.12,0.44,dk);
    float dn=clamp((r-1.02)/3.4,0.0,1.0);
    vec2 hw=vec2(mix(mix(0.21,0.155,dk),mix(0.25,0.205,dk),rnd.y),mix(mix(0.20,0.155,dk),mix(0.24,0.215,dk),rnd.x)+dn*0.045+beat*0.055);
    vec2 q=abs(uv)-hw;
    float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-0.012, f=mix(0.052,0.140,dn)+beat*0.032;
    return (1.0-smoothstep(-f,f,d))*act*mix(0.62,1.32,h12(cell*2.71+seed));
  }
  vec3 caustics(vec3 P,vec3 N){
    vec3 rel=P-uBallCenter;
    float r=length(rel.xy), outerR=mix(3.6,8.2,uDarkT)*(1.0+uBeat*0.16);
    if(r<0.94||r>outerR) return vec3(0.0);
    float env=smoothstep(0.96,1.22,r)*smoothstep(outerR,1.12,r)/(0.68+0.15*r*r);
    vec2 d2=rel.xy/r;
    float dn=clamp((r-1.02)/3.4,0.0,1.0), sd=sdCap(P.xy);
    vec3 col=vec3(0.0);
    if(uDarkT<0.995){
      float f=facet(rel,uBallYaw*0.62,0.0,1.7,0.72,0.0,0.14);
      float ul=smoothstep(-0.35,0.85,dot(d2,vec2(-0.597,0.802)))*0.78+0.22;
      float sh=1.0-0.72*smoothstep(0.15,0.85,dot(d2,vec2(0.520,-0.854)))*smoothstep(2.6,1.1,r);
      float uw=1.0+1.15*smoothstep(0.25,0.95,P.y)*smoothstep(0.05,-0.15,sd);
      col+=vec3(1.0,0.99,0.92)*f*(1.0-uDarkT)*ul*sh*uw*env*0.56;
    }
    if(uDarkT>0.005){
      float pz=smoothstep(-0.22,0.55,dot(d2,vec2(-0.973,0.232))), bz=smoothstep(-0.22,0.55,dot(d2,vec2(0.862,-0.507))), wz=smoothstep(0.30,0.92,dot(d2,vec2(0.254,0.967)));
      float fA=facet(rel,uBallYaw*0.65,uBeat,11.3,0.64,uDarkT,0.28);
      float fB=facet(rel*vec3(1.06,1.06,1.0),uBallYaw*0.48+0.35,uBeat*1.12,29.7,0.40,uDarkT,0.28);
      float tail=(dn>0.12&&(fA>0.005||uBeat>0.04))?facet(vec3(rel.xy*(1.0-(0.048+uBeat*0.088)*dn),rel.z),uBallYaw*0.65,uBeat,11.3,0.64,uDarkT,0.28)*(0.28+uBeat*0.36)*smoothstep(0.12,0.65,dn):0.0;
      float fP=fA*pz+fB*smoothstep(0.02,0.82,-d2.x)*0.72+tail*pz, fBl=fA*bz+fB*smoothstep(0.02,0.82,d2.x)*0.72+tail*bz, fW=fB*(wz*1.05+0.10)+(fA+tail)*wz*0.42;
      float lf=1.0-0.35*exp(-pow((sd+0.04)*7.5,2.0))*smoothstep(0.5,-0.8,P.x), cap=1.0-0.45*smoothstep(-1.95,-2.58,P.x)*smoothstep(1.15,0.0,abs(P.y));
      float pw=(0.76+uBeat*0.54)*(1.0+0.12*(1.0-clamp(N.z,0.0,1.0)))*cap*lf;
      vec3 cP=vec3(0.96,0.045,0.54), cB=vec3(0.09,0.30,1.00);
      col+=(cP*fP+cB*fBl+vec3(0.92,0.86,0.96)*fW)*uDarkT*env*pw+(cP*pz*0.55+cB*bz*0.65)*exp(-r*0.65)*(0.028+uBeat*0.048)*uDarkT;
    }
    return col;
  }
`;

const MIRROR_FACET_GLSL = /* glsl */ `
  vec3 dL=normalize(vObjP);
  float lat=asin(clamp(dL.y,-1.0,1.0)), lon=atan(dL.z,dL.x), rowF=(lat/3.14159265+0.5)*24.0;
  float row=clamp(floor(rowF),0.0,23.0), lv=fract(rowF)-0.5, rLat=((row+0.5)/24.0-0.5)*3.14159265, cLat=max(0.18,cos(rLat));
  float cols=max(10.0,floor(48.0*cLat+0.5)), colF=(lon/6.2831853+0.5)*cols, col=mod(floor(colF),cols), lu=fract(colF)-0.5;
  vec2 tid=vec2(col,row);
  float jx=(mh(tid+1.3)-0.5)*0.13, jy=(mh(tid+2.7)-0.5)*0.13, cLon=((col+0.5)/cols-0.5)*6.2831853;
  vec3 cN=vec3(cLat*cos(cLon),sin(rLat),cLat*sin(cLon));
  vec3 tg=normalize(cross(abs(cN.y)>0.96?vec3(1.0,0.0,0.0):vec3(0.0,1.0,0.0),cN)), bt=cross(cN,tg);
  float bev=smoothstep(0.37,0.45,max(abs(lu),abs(lv)));
  vec2 bd=vec2(lu,lv)/max(max(abs(lu),abs(lv)),1e-4);
  vec3 fL=normalize(cN+tg*(jx+bd.x*bev*0.15)+bt*(jy+bd.y*bev*0.15));
  vec3 facetViewN=normalize(vBx*fL.x+vBy*fL.y+vBz*fL.z);
  vec2 bq=abs(vec2(lu,lv))-0.448;
  float glassMask=1.0-smoothstep(-0.018,0.018,length(max(bq,0.0))+min(max(bq.x,bq.y),0.0));
  float tone=0.86+mh(tid+5.1)*0.14;
  diffuseColor.rgb*=mix(vec3(0.14),vec3(tone,tone*0.99,tone*0.97),glassMask);
`;

export function createDiscoScene(container: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const offBg = new THREE.Color(0xeae5d9);
  const onBg = new THREE.Color(0x130d26);
  const offWall = new THREE.Color(0xf6f1e4);
  scene.background = offBg.clone();

  const camera = new THREE.PerspectiveCamera(31, 4 / 3, 0.1, 60);
  camera.position.set(0, 0, 11.4);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envOff = bakeEnv(pmrem, 0x0d0e11, DAY_PANELS, 0.012);
  const envOn = bakeEnv(pmrem, 0x060410, CLUB_PANELS, 0.014);

  const uBallCenter = { value: new THREE.Vector3(-TRACK_HALF, 0, BALL_Z) };
  const uBallYaw = { value: 0.42 };
  const uDarkT = { value: 0 };
  const uBeat = { value: 0 };

  const wallMat = new THREE.MeshStandardMaterial({ color: offWall.clone(), roughness: 0.94, metalness: 0, envMapIntensity: 0.1 });
  wallMat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uBallCenter, uBallYaw, uDarkT, uBeat });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWp,vWn;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWp=(modelMatrix*vec4(transformed,1.0)).xyz;\nvWn=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\n${WALL_CAUSTIC_GLSL}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=1.0+(h12(floor(vWp.xy*44.0))*0.6+h12(floor(vWp.xy*16.0)+7.1)*0.4-0.5)*mix(0.065,0.09,uDarkT);')
      .replace('#include <opaque_fragment>', 'outgoingLight+=caustics(vWp,normalize(vWn));\n#include <opaque_fragment>');
  };
  wallMat.customProgramCacheKey = () => 'disco-wall-gpu-v2';

  const wallShape = new THREE.Shape().moveTo(-13, -10).lineTo(13, -10).lineTo(13, 10).lineTo(-13, 10).closePath();
  const hole = new THREE.Path()
    .absarc(-TRACK_HALF, 0, GROOVE_R, Math.PI * 0.5, Math.PI * 1.5, false)
    .absarc(TRACK_HALF, 0, GROOVE_R, -Math.PI * 0.5, Math.PI * 0.5, false);
  wallShape.holes.push(hole);

  const bevel = 0.028;
  const wallGeo = new THREE.ExtrudeGeometry(wallShape, { depth: GROOVE_DEPTH - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: 0.02, bevelSegments: 4, curveSegments: 52 });
  wallGeo.translate(0, 0, -GROOVE_DEPTH + bevel);
  wallGeo.computeVertexNormals();

  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.castShadow = wallMesh.receiveShadow = true;
  scene.add(wallMesh);

  const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), wallMat);
  floorMesh.position.z = -GROOVE_DEPTH;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  const mirrorMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 1, metalness: 1, clearcoat: 0.9, clearcoatRoughness: 0.025, envMap: envOff.texture, envMapIntensity: 1.28 });
  mirrorMat.onBeforeCompile = (sh) => {
    sh.uniforms.uEnvMapOn = { value: envOn.texture };
    sh.uniforms.uDarkT = uDarkT;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjP,vBx,vBy,vBz;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP=position;vBx=normalize(normalMatrix*vec3(1.0,0.0,0.0));vBy=normalize(normalMatrix*vec3(0.0,1.0,0.0));vBz=normalize(normalMatrix*vec3(0.0,0.0,1.0));');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <envmap_physical_pars_fragment>', 'uniform sampler2D uEnvMapOn;uniform float uDarkT;varying vec3 vObjP,vBx,vBy,vBz;\nfloat mh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}\n#include <envmap_physical_pars_fragment>')
      .replace('vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );', 'vec4 envMapColor=mix(textureCubeUV(envMap,envMapRotation*worldNormal,1.0),textureCubeUV(uEnvMapOn,envMapRotation*worldNormal,1.0),uDarkT);')
      .replace('vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );', 'vec4 envMapColor=mix(textureCubeUV(envMap,envMapRotation*reflectVec,roughness),textureCubeUV(uEnvMapOn,envMapRotation*reflectVec,roughness),uDarkT);')
      .replace('#include <color_fragment>', `#include <color_fragment>\n${MIRROR_FACET_GLSL}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(0.92,0.032,glassMask);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=mix(0.05,1.0,glassMask);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,facetViewN,glassMask));')
      .replace('#include <clearcoat_normal_fragment_maps>', '#include <clearcoat_normal_fragment_maps>\nclearcoatNormal=normalize(mix(clearcoatNormal,facetViewN,glassMask));');
  };
  mirrorMat.customProgramCacheKey = () => 'disco-mirror-gpu-v2';

  const ballMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48), mirrorMat);
  ballMesh.position.set(-TRACK_HALF, 0, BALL_Z);
  ballMesh.castShadow = ballMesh.receiveShadow = true;
  scene.add(ballMesh);

  const keyLight = new THREE.DirectionalLight(0xfff7e8, 4.65);
  keyLight.position.set(-3, 5.4, 4.9);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(512, 512);
  Object.assign(keyLight.shadow.camera, { near: 1, far: 18, left: -5.2, right: 5.2, top: 4, bottom: -4 });
  keyLight.shadow.bias = -0.0006;
  keyLight.shadow.radius = 14;
  keyLight.shadow.blurSamples = 20;
  scene.add(keyLight);

  const hemiLight = new THREE.HemisphereLight(0xfffaf0, 0xc8c1b2, 0.72);
  scene.add(hemiLight);

  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.24, 0.45, 1.35);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  let lastShadowX = -999;

  return {
    resize(w: number, h: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = aspect < 1.15 ? 31 * (1.28 / Math.max(aspect, 0.55)) : 31;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      composer.setPixelRatio(dpr);
      composer.setSize(w, h);
      bloom.resolution.set(Math.max(1, Math.round(w * dpr * 0.5)), Math.max(1, Math.round(h * dpr * 0.5)));
      renderer.shadowMap.needsUpdate = true;
    },

    render(p: number, yaw: number, pitch: number, beat: number, px: number, py: number, hover: number) {
      const t = Math.max(0, Math.min(1, (p - 0.18) / 0.72));
      const dk = t * t * (3 - 2 * t);
      const bEff = beat * Math.max(0, Math.min(1, (p - 0.3) / 0.45));

      camera.position.set(px * 0.24, -py * 0.16, 11.4);
      camera.lookAt(0, 0, 0);

      const bx = THREE.MathUtils.lerp(-TRACK_HALF, TRACK_HALF, p);
      ballMesh.position.set(bx, 0, BALL_Z + hover * 0.02);
      ballMesh.rotation.set(0.14 + pitch, yaw, 0);

      if (Math.abs(bx - lastShadowX) > 0.002 && dk < 0.94) {
        renderer.shadowMap.needsUpdate = true;
        lastShadowX = bx;
      }

      wallMat.color.lerpColors(offWall, onBg, dk);
      wallMat.envMapIntensity = 0.1 * (1 - dk);
      wallMat.roughness = 0.94 + 0.06 * dk;
      (scene.background as THREE.Color).lerpColors(offBg, onBg, dk);

      uBallCenter.value.copy(ballMesh.position);
      uBallYaw.value = yaw;
      uDarkT.value = dk;
      uBeat.value = bEff;

      mirrorMat.envMapIntensity = THREE.MathUtils.lerp(1.28, 1.05 + bEff * 0.45, dk);
      keyLight.intensity = THREE.MathUtils.lerp(4.65, 0.04, dk);
      hemiLight.intensity = THREE.MathUtils.lerp(0.72, 0.34, dk);
      bloom.threshold = THREE.MathUtils.lerp(1.35, 1.18, dk);
      bloom.strength = THREE.MathUtils.lerp(0.24, 0.36 + bEff * 0.24, dk);
      bloom.radius = THREE.MathUtils.lerp(0.45, 0.55, dk);

      composer.render();
    },

    dispose() {
      composer.dispose();
      rt.dispose();
      envOff.dispose();
      envOn.dispose();
      pmrem.dispose();
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
