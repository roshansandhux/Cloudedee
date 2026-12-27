// Sketchfab models inside the ink studio: load, normalise (feet on the floor, size in metres), ink outline, play clips by shot time.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
const M={},INK='#2b096a';
// three.js dropped the old specular-glossiness extension: move its colour texture to the standard place
const modern=buf=>{const d=new DataView(buf),n=d.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,n)));const X='KHR_materials_pbrSpecularGlossiness';
  for(const m of j.materials||[]){const e=m.extensions?.[X];if(e){m.pbrMetallicRoughness={baseColorFactor:e.diffuseFactor||[1,1,1,1],metallicFactor:0,roughnessFactor:.9,...(e.diffuseTexture?{baseColorTexture:e.diffuseTexture}:{})};delete m.extensions[X];}}
  for(const k of['extensionsUsed','extensionsRequired'])if(j[k]){j[k]=j[k].filter(x=>x!==X);if(!j[k].length)delete j[k];}
  let s=new TextEncoder().encode(JSON.stringify(j));const p=(4-s.length%4)%4,rest=new Uint8Array(buf,20+n),out=new Uint8Array(20+s.length+p+rest.length).fill(32,20,20+s.length+p),o=new DataView(out.buffer);
  out.set(new Uint8Array(buf,0,20));out.set(s,20);out.set(rest,20+s.length+p);o.setUint32(8,out.length,true);o.setUint32(12,s.length+p,true);return out.buffer;};
export async function load(names){const L=new GLTFLoader();await Promise.all(names.map(async n=>{const r=await fetch(`/project/models/${n}.glb`);if(!r.ok)throw Error(`models/${n}.glb is missing: run python3 fetch.py`);const g=await L.parseAsync(modern(await r.arrayBuffer()),'');M[n]={root:g.scene,clips:g.animations};}));}
export const clips=n=>M[n].clips.map(c=>c.name);
const hull=(w)=>{const m=new T.MeshBasicMaterial({color:INK,side:T.BackSide});m.onBeforeCompile=s=>{s.uniforms.uW={value:w};s.vertexShader='uniform float uW;\n'+s.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
  vec3 hn=normal;
  #ifdef USE_SKINNING
  mat4 sm=bindMatrixInverse*(skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW)*bindMatrix;hn=(sm*vec4(normal,0.)).xyz;
  #endif
  vec4 hc=projectionMatrix*modelViewMatrix*vec4(transformed,1.);vec3 hv=normalize(normalMatrix*hn);gl_Position=hc;gl_Position.xy+=normalize(hv.xy+1e-5)*uW*min(hc.w,6.)*vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);gl_Position.z+=.0006*hc.w;`);};return m;};
// o: node (use only this part), h height | l length in metres, yaw, clip, sat colour boost, line outline width, tint, keep(material name)
export function model(n,o={}){const src=o.node?M[n].root.getObjectByName(o.node):M[n].root;if(!src)throw Error(`${n}: no part "${o.node}"`);
  M[n].root.updateMatrixWorld(true);let c;
  if(o.near){c=new T.Group();const B=new T.Box3().setFromObject(src),v=new T.Vector3();B.expandByScalar(.02*B.getSize(v).length());M[n].root.traverse(q=>{if(q.isMesh&&B.containsPoint(new T.Box3().setFromObject(q).getCenter(v))){const k=q.clone();q.matrixWorld.decompose(k.position,k.quaternion,k.scale);c.add(k);}});}
  else{c=clone(src);if(o.node)src.matrixWorld.decompose(c.position,c.quaternion,c.scale);}
  const inn=new T.Group(),out=new T.Group();inn.add(c);out.add(inn);inn.rotation.y=o.yaw||0;
  const mix=M[n].clips.length?new T.AnimationMixer(c):null;let act=null,cur=null,sac=null;
  const saved=new Map();const play=(name,t)=>{for(const[b,q]of saved)b.quaternion.copy(q);saved.clear();if(sac)sac.visible=false;if(!mix||!name)return;if(cur!==name){mix.stopAllAction();const k=M[n].clips.find(q=>q.name===name);if(!k)throw Error(`${n}: no clip ${name}: ${clips(n)}`);act=mix.clipAction(k);act.play();cur=name;}const d=act.getClip().duration;act.time=((t%d)+d)%d;mix.update(0);};
  play(o.clip,o.at||0);out.updateMatrixWorld(true);const b=new T.Box3().setFromObject(out,true),z=b.getSize(new T.Vector3()),s=o.h?o.h/z.y:(o.l||1)/Math.max(z.x,z.z);
  inn.scale.setScalar(s);inn.position.set(-(b.min.x+b.max.x)/2*s,-b.min.y*s,-(b.min.z+b.max.z)/2*s);out.userData.size=z.multiplyScalar(s).toArray();
  if(o.crush){out.updateMatrixWorld(true);const v=new T.Vector3(),H=o.crush;c.traverse(q=>{if(!q.isMesh)return;const g=q.geometry=q.geometry.clone(),p=g.attributes.position,i=q.matrixWorld.clone().invert();for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k).applyMatrix4(q.matrixWorld);const u=Math.exp(-((v.x/1.5)**2));if(v.y>H)v.y=H+(v.y-H)*(1-.85*u);v.y-=u*.12*Math.max(0,v.y-.3);v.applyMatrix4(i);p.setXYZ(k,v.x,v.y,v.z);}g.computeVertexNormals();});}
  if(o.floor){out.updateMatrixWorld(true);inn.position.y-=new T.Box3().setFromObject(c.getObjectByName(o.floor)).max.y;}
  const add=[];c.traverse(q=>{if(!q.isMesh)return;q.frustumCulled=false;q.castShadow=q.receiveShadow=true;const f=m=>{const k=new T.MeshLambertMaterial({map:m.map,color:o.tint?new T.Color(o.tint):m.color,vertexColors:m.vertexColors,transparent:m.transparent&&m.opacity<.99,opacity:m.opacity,alphaTest:m.alphaTest,side:m.side,emissive:m.map?'#ffffff':m.color,emissiveMap:m.map,emissiveIntensity:o.glow??.16});if(o.paint)o.paint(k,m.name);
      if(o.sat)k.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=clamp(mix(vec3(l),diffuseColor.rgb,${(o.sat).toFixed(2)})*${(o.lift||1).toFixed(2)},0.,1.);}`);},k.customProgramCacheKey=()=>'s'+o.sat+'_'+o.lift;return k;};
    q.material=Array.isArray(q.material)?q.material.map(f):f(q.material);if(o.line!==0&&q.geometry.attributes.normal)add.push(q);});
  for(const q of add){const w=o.line||.0022;let h;if(q.isSkinnedMesh){h=new T.SkinnedMesh(q.geometry,hull(w));h.bind(q.skeleton,q.bindMatrix);h.bindMode=q.bindMode;}else h=new T.Mesh(q.geometry,hull(w));h.position.copy(q.position);h.quaternion.copy(q.quaternion);h.scale.copy(q.scale);h.morphTargetInfluences=q.morphTargetInfluences;h.frustumCulled=false;h.userData.line=1;q.parent.add(h);}
  out.userData.play=play;
  // turn bones on top of the clip: {bone:[x,y,z]}
  out.userData.turn=b=>{for(const k in b){const q=c.getObjectByName(k);if(!q)throw Error(`${n}: no bone ${k}`);if(!saved.has(q))saved.set(q,q.quaternion.clone());q.quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(...b[k])));}};
  out.userData.sac=(bone,off,r)=>{if(!sac){sac=new T.Group();const g=new T.SphereGeometry(1,28,20);sac.add(Object.assign(new T.Mesh(g,new T.MeshLambertMaterial({color:'#b98a68',emissive:'#b98a68',emissiveIntensity:.18})),{castShadow:true}),new T.Mesh(g,hull(.0022)));out.add(sac);}
    out.updateMatrixWorld(true);sac.visible=r>.02;const p=c.getObjectByName(bone).getWorldPosition(new T.Vector3());out.worldToLocal(p);sac.position.set(p.x+off[0],p.y+off[1],p.z+off[2]);sac.scale.set(r*1.05,r*.95,r*1.1);};
  out.userData.bone=b=>{out.updateMatrixWorld(true);return out.worldToLocal(c.getObjectByName(b).getWorldPosition(new T.Vector3()));};out.userData.node=c;return out;}
// a prop for a shot: glb(id, make-options, {clip,speed,from}, pos, rot)
export const MODEL=(n,o)=>model(n,JSON.parse(o||'{}'));
export const glb=(n,o,a={},pos=[0,0,0],rot=[0,0,0],x={})=>({type:'glb',id:'glb:'+n+(x.n||''),args:[n,JSON.stringify(o)],pos,rot,motion:(q,t)=>{const c=typeof a.clip==='function'?a.clip(t):[a.clip,(a.from||0)+t*(a.speed??1)];if(c[0])q.userData.play(...c);x.fx?.(q,t);},...(x.act?{act:x.act}:{})});
