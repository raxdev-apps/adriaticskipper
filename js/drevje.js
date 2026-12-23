// Drevje: trije pasovi okoli kamere + posamezna prava drevesa (palme na rivah ipd.). Stirje izrisni klici.
import * as THREE from './three.min.js';
import {drevje,drevesa} from './sencilniki.js';
export class Drevje{
 constructor(svet,G){this.s=svet;const kv=new THREE.BufferAttribute(new Float32Array([-.5,-.5,.5,-.5,.5,.5,-.5,.5]),2),ix=new THREE.BufferAttribute(new Uint16Array([0,1,2,0,2,3]),1);this.kv=kv;this.ix=ix;
  // [razmik, notranji polmer, zunanji polmer, gostota grmov]
  const P=G.les;
  this.pas=P.map(([s,a,b,g])=>{const n=Math.ceil(b/s),L=[];for(let j=-n;j<n;j++)for(let i=-n;i<n;i++){const d=Math.hypot(i+.5,j+.5)*s;if(d<b+s*1.5&&d>a*.84-s*1.5)L.push([i,j,d])}L.sort((x,y)=>x[2]-y[2]);
   const ge=new THREE.InstancedBufferGeometry();ge.setAttribute('position',kv);ge.setIndex(ix);ge.setAttribute('iG',new THREE.InstancedBufferAttribute(new Float32Array(L.flatMap(q=>[q[0],q[1]])),2));ge.instanceCount=L.length;
   const m=svet.mat(drevje,{side:THREE.DoubleSide});m.uniforms={...svet.U,mreza:{value:new THREE.Vector4(s,a,b,g)},c0:{value:new THREE.Vector2()},o0:{value:new THREE.Vector2()}};return this.dodaj(ge,m,2.5+a/1e5,s)})}
 dodaj(g,m,r,s){g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=r;x.razmik=s;this.s.scena.add(x);return x}
 prava(L){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',this.kv);g.setIndex(this.ix);g.setAttribute('iT',new THREE.InstancedBufferAttribute(new Float32Array(L),4));g.instanceCount=L.length/4;const m=this.s.mat(drevesa,{side:THREE.DoubleSide});this.p=this.dodaj(g,m,2.4)}
 ogrej(){const m=this.s.mat(drevesa,{side:THREE.DoubleSide});return[m,this.pas[0].material]}
 osvezi(x,y,z,tla){const v=y-tla;for(const m of this.pas){const s=m.razmik,u=m.material.uniforms;m.visible=v<u.mreza.value.z*.9;const i=Math.floor(x/s),j=Math.floor(z/s);u.c0.value.set(i,j);u.o0.value.set(i*s-x,j*s-z)}if(this.p)this.p.visible=v<2400}
}
