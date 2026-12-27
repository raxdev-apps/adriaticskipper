// Stavbe, ceste, pomoli: ploscice 3,2 km okoli kamere, najvec trije izrisni klici na ploscico.
import * as THREE from './three.min.js';
import {skatle,poligoni,ceste} from './sencilniki.js';
const T=3200;
export class Mesto{
 constructor(karta,svet,G){this.k=karta;this.s=svet;this.doseg=G.dos;this.G=G;this.pl=new Map();this.dat=new Map(karta.meta.vek.map(([i,j])=>[j*8+i,null]));this.vTeku=0;this.gost=1;this.novi=[];this.sveze=null;
  const m=(s,o)=>{const x=svet.mat(s,o);x.uniforms={...svet.U,plos:{value:new THREE.Vector3()}};return x};this.nar=()=>[m(skatle,{side:THREE.DoubleSide}),m(poligoni,{side:THREE.DoubleSide}),m(ceste,{side:THREE.DoubleSide,transparent:true,depthWrite:false})];
  // hisa: stene, zatrep, streha; polozaj (x,nivo,z), vrst (0 vzdolzna stena, 1 celna, 2 streha; predznak normale)
  const P=[],V=[],t=(a,b,c,v)=>{for(const q of[a,b,c]){P.push(...q);V.push(...v)}},q4=(a,b,c,d,v)=>{t(a,b,c,v);t(a,c,d,v)},h=.5;
  // ena vzdolzna in ena celna stena: sencilnik ju obrne h kameri, hrbtnih sten se nikoli ne vidi (9 namesto 14 trikotnikov)
  q4([-h,0,h],[h,0,h],[h,1,h],[-h,1,h],[0,1]);q4([h,0,-h],[h,0,h],[h,1,h],[h,1,-h],[1,1]);t([h,1,-h],[h,1,h],[h,2,0],[1,1]);
  for(const s of[-h,h])q4([-h,1,s],[h,1,s],[h,2,0],[-h,2,0],[2,s*2]);
  this.gP=new THREE.BufferAttribute(new Float32Array(P),3);this.gV=new THREE.BufferAttribute(new Float32Array(V),2)}
 osvezi(kx,ky,kz,pik){this.s.U.pik.value=pik;const R=this.doseg,M=new Map();
  if(ky<9000)for(let j=Math.max(0,Math.floor((kz-R)/T));j<=Math.min(39,(kz+R)/T);j++)for(let i=Math.max(0,Math.floor((kx-R)/T));i<=Math.min(63,(kx+R)/T);i++){
    const d=Math.hypot(Math.max(i*T-kx,0,kx-(i+1)*T),Math.max(j*T-kz,0,kz-(j+1)*T),ky);if(d<R&&this.dat.has((j>>3)*8+(i>>3)))M.set(j*64+i,d)}
  if(this.sveze){const m=this.sveze;this.sveze=null;m.frustumCulled=true}
  for(const[k,p]of this.pl){const d=M.get(k);if(d===undefined){if(!p.nalaga&&(p.d=1e9)&&this.pl.size>this.G.oh)this.zbrisi(k,p);else for(const m of p.m||[])m.visible=false;continue}
   p.d=d;for(const m of p.m||[]){if(m.renderOrder<4)m.renderOrder=2+d/1e5;m.visible=!m.cak;const u=m.material.uniforms.plos.value;u.set(p.i*T-kx,0,p.j*T-kz);m.position.set(u.x,-ky,u.z);m.updateMatrixWorld(true);const f=Math.max(.25,Math.min(1,1.35-d/(this.G.lod*this.gost)));if(m.nb)m.geometry.instanceCount=Math.ceil(m.nb*f);else if(m.vr!==undefined){const n=(m.vr?d>6500?p.cN[0]:d>3600?p.cN[1]:p.cN[2]:p.pM[Math.max(p.pS,Math.ceil(p.pM.length*f))-1])-m.nq;m.visible=n>0&&!m.cak;if(n>0)m.geometry.setDrawRange(0,Math.min(m.nd,n))}}}
  // nov kos se enkrat narise zunaj pogleda z enim trikotnikom, da se prenos zgodi zdaj in ne v gruci, ko se kamera obrne
  // samo na slicico, ko karta nima svojega dela: dva prenosa skupaj sta bila zatik
  {const m=this.k.zadnjeOpr?null:this.novi.shift();if(m){m.cak=false}if(m&&m.parent){m.frustumCulled=false;m.visible=true;if(m.nb)m.geometry.instanceCount=Math.max(1,m.geometry.instanceCount);else if(!(m.geometry.drawRange.count<Infinity&&m.geometry.drawRange.count>0))m.geometry.setDrawRange(0,3);this.sveze=m;this.k.odmor=Math.max(this.k.odmor||0,1)}}
  // velika mesta (Trst, Reka): dalec stran ostanejo vecje stavbe, da slika ostane ostra in tekoca
  {let s=0;for(const p of this.pl.values())for(const m of p.m||[])if(m.visible&&m.vr!==1)s+=m.nb?m.geometry.instanceCount*9:Math.min(m.nd,m.geometry.drawRange.count)/3;const c=s>this.G.hise?.62:1;if(s>this.G.hise||s<this.G.hise*.72)this.gost+=(c-this.gost)*.03}
  if(this.vTeku<2){let q=-1,dm=1e9;for(const[k,d]of M)if(!this.pl.has(k)&&d<dm){dm=d;q=k}if(q>=0)this.nalozi(q)}
  this.caka=this.vTeku>0||[...M.keys()].some(k=>!this.pl.has(k))}
 zbrisi(k,p){for(const m of p.m||[]){this.s.scena.remove(m);m.geometry.dispose();m.material.dispose()}this.pl.delete(k)}
 async nalozi(k){const i=k%64,j=k/64|0,p={i,j,nalaga:true,m:[],d:0};this.pl.set(k,p);this.vTeku++;const bi=i>>3,bj=j>>3,kl=bj*8+bi,n=(j&7)*8+(i&7);
  try{let d=this.dat.get(kl)?await this.k.vek(kl,n):{manjka:true};if(d.manjka){d=await this.k.vek(kl,n,await this.k.beri(`s${bi}_${bj}.webp`));this.dat.set(kl,1)}
   await this.k.naslednja('stavbe');
   const br=this.zna?.brisec(i*T+T/2,j*T+T/2);if(br&&d.pP)for(let q=0,t=performance.now();q<d.pP.length;q+=4){if(!(q&1023)&&performance.now()-t>2){await this.k.naslednja('stavbe');t=performance.now()}if(br(i*T+d.pP[q]*.1-500,j*T+d.pP[q+2]*.1-500))d.pP[q+1]=0}
   const[a,b,c]=this.nar(),dod=(g,m,r)=>{g.boundingSphere=new THREE.Sphere(new THREE.Vector3(T/2,150,T/2),T*.85);const x=new THREE.Mesh(g,m);x.renderOrder=r;x.visible=false;x.cak=true;x.matrixAutoUpdate=true;this.s.scena.add(x);p.m.push(x);this.novi.push(x);this.k.odmor=Math.max(this.k.odmor||0,1);return x};
   if(d.nb){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',this.gP);g.setAttribute('vrst',this.gV);const u=d.b,n=d.nb,v=new DataView(u.buffer),A=new Uint16Array(n*2),D=new Uint8Array(n*4),O=new Int16Array(n),W=new Uint8Array(n*2);
     for(let q=0,o=0;q<n;q++,o+=12){A[q*2]=v.getUint16(o,true);A[q*2+1]=v.getUint16(o+2,true);D.set(u.subarray(o+4,o+8),q*4);if(br&&br(i*T+A[q*2]*.1,j*T+A[q*2+1]*.1)){D[q*4]=D[q*4+1]=D[q*4+3]=0;A[q*2]=0}O[q]=v.getInt16(o+8,true);W[q*2]=u[o+10];W[q*2+1]=u[o+11]}
     for(const[im,q,z]of[['iP',A,2],['iD',D,4],['iO',O,1],['iV',W,2]])g.setAttribute(im,new THREE.InstancedBufferAttribute(q,z));g.instanceCount=n;const x=dod(g,a,2);x.nb=n;await this.k.naslednja()}
   // v kosih do 220 kB, da prenos v graficno nikoli ne ustavi slike
   const pavza=async()=>{this.k.odmor=Math.max(this.k.odmor||0,1);await this.k.naslednja('stavbe')};
   p.pM=d.pM;p.pS=d.pS;p.cN=d.cR;
   if(d.pP){const nv=d.pP.length/4,KO=8400;for(let q=0;q<nv;q+=KO){const e=Math.min(nv,q+KO),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.pP.slice(q*4,e*4),4));g.setAttribute('aA',new THREE.BufferAttribute(d.pA.slice(q*4,e*4),4,true));g.setAttribute('aU',new THREE.BufferAttribute(d.pU.slice(q*2,e*2),2));const x=dod(g,b,2);x.vr=0;x.nq=q;x.nd=e-q;await pavza()}}
   if(d.cP){const I=d.cI,KO=18000;for(let q=0;q<I.length;q+=KO){const e=Math.min(I.length,q+KO),v0=I[q],J=I.slice(q,e);let v1=0;for(let i=0;i<J.length;i++){if(J[i]>v1)v1=J[i];J[i]-=v0}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(d.cP.slice(v0*2,(v1+1)*2),2));g.setAttribute('aN',new THREE.BufferAttribute(d.cN.slice(v0*3,(v1+1)*3),3));g.setIndex(new THREE.BufferAttribute(J,1));const x=dod(g,c,5);x.vr=1;x.nq=q;x.nd=e-q;await pavza()}}}
  catch(e){console.warn('mesto',e);setTimeout(()=>this.pl.delete(k),5000)}p.nalaga=false;this.vTeku--}
}
