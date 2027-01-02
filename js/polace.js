// Zaliv Polače: vas iz SeaPalace (hiše, riva, palača, ulice) v motorju Adriatic Skipperja.
// Naloži se pred app.js in igre ne ureja: dopolni samo tri funkcije, in še te le za ta zaliv. Podatki (mljet/polace.bin, 2,5 MB) se prenesejo šele ob Mljetu.
import * as THREE from './three.min.js';
import {OBM} from './obmocje.js';
import {RIVE} from './rive.js';
import {SKUPNO,MATER} from './sencilniki.js';
import {Karta} from './karta.js';
import {Znamenja} from './znamenja.js';
import {Marina} from './marina.js';
const KRAJ=[122225,93050],SR=[125979.9,95076.7,-.0251492,1200,-1300],VAS=[808.5,-1506.85,920,460],DOSEG=6500;// ploščica karte; lega otoka; pravokotnik vasi v metrih otoka
const pf=new Float32Array(1),pu=new Uint32Array(pf.buffer),pol=v=>{pf[0]=v;const x=pu[0],s=x>>>16&0x8000,e=(x>>>23&255)-112;return e<=0?s:e>=31?s|0x7bff:s|e<<10|(x&0x7fffff)>>13};
const C=Math.cos(SR[2]),S=Math.sin(SR[2]),vVasi=(x,z,r=0)=>{const u=x-SR[0],v=z-SR[1],a=SR[3]+u*C+v*S-VAS[0],b=SR[4]-u*S+v*C-VAS[1];return a>r&&b>r&&a<VAS[2]-r&&b<VAS[3]-r};
const SKU=SKUPNO+MATER+`uniform sampler2D tx,tn;`;
const HISE={v:SKUPNO+`in vec4 position;in vec4 normal;in vec3 color;in vec2 uv;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR,vN,vC;out vec2 vU;flat out float vM;flat out float vH;
void main(){vec3 p=position.xyz*.015+plos;vR=vec3(p.x,p.y-kam.y-dot(p.xz,p.xz)/R2,p.z);vN=normal.xyz;vC=color*color;vM=position.w;vU=uv/(vM>5.5&&vM<6.5||vM>9.5?4096.:256.);vH=normal.w;gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKU+`in vec3 vR,vN,vC;in vec2 vU;flat in float vM;flat in float vH;out vec4 o;
void main(){vec3 pa=dFdx(vR),pb=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);float r=length(vR),m=floor(vM+.5),ha=0.;vec3 n=normalize(vN),V=-vR/r;if(dot(n,V)<0.)n=-n;vec3 c=m>8.5&&m<9.5?vC*vec3(1.55,1.48,1.38):vC,si=vec3(0);
 // 1 les, 2 tlak, 3 kamen, 4 korci, 5 okno, 6 zelenje, 7 omet, 8 svetilka, 9 rimski zid, 10 napis
 if(m>5.5&&m<6.5){vec4 t=textureGrad(tx,vU,ux*.7,uy*.7);if(t.a<.40-.16*smoothstep(60.,500.,r))discard;c*=pow(t.rgb,vec3(2.2));n=normalize(n+vec3(0,.55,0));}
 if(m>9.5)c=pow(textureGrad(tn,vU,ux,uy).rgb,vec3(2.2));
 float l=m<.5?-1.:m<1.5?15.:m<2.5?13.:m<3.5?3.:m<4.5?0.:m>6.5&&m<7.5?1.:m>8.5&&m<9.5?4.:-1.,z=m<1.5?1.6:m<2.5?3.2:m<3.5?3.:m<4.5?2.4:4.;
 if(l>=0.&&mF>0.){vec2 k2=vec2(1.,-1.)/z;vec4 q=mat(vU*k2,l,ux*k2,uy*k2);float k=mF*(1.-smoothstep(260.,700.,r));c*=mix(vec3(1),q.rgb,k);ha=q.a*.05*k;}
 {float x=dFdx(ha),y=dFdy(ha);if(abs(x)+abs(y)<.12&&ha!=0.)n=relief(n,vR,pa,pb,x,y,1.2*exp(-r/90.));}
 if(m>4.5&&m<5.5){vec3 d=reflect(-V,n);d.y=abs(d.y);float f=(.10+.75*pow(1.-max(dot(n,V),0.),4.))*(1.-.75*max(n.y,0.));c=c*.5;si=nebo(d,0.)*f*(1.-.6*noc)+vec3(1.,.62,.26)*noc*step(.42,vH)*(.35+.75*vH);}
 if(m>7.5&&m<8.5)si=vC*(.10+3.6*noc);
 float nl=max(dot(n,sonce),0.);vec3 li=sSonce*nl*.62+mix(sAmb*.62+sSonce*.06,sAmb*1.1,n.y*.5+.5);vec3 q=c*li+c*vec3(1.6,.95,.45)*noc*.24*(1.-smoothstep(4.,16.,vR.y+kam.y)*.7)+si;o=vec4(film(zrak(q,vR/r,r)),1.);}`};
const TLA={v:SKUPNO+`in vec3 position;in vec2 uv;in float aA;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR;out vec2 vU,vP;out float vA;
void main(){vec3 p=position+plos;vR=vec3(p.x,p.y-kam.y-dot(p.xz,p.xz)/R2,p.z);vU=uv;vP=position.xz;vA=aA;gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKU+`in vec3 vR;in vec2 vU,vP;in float vA;out vec4 o;void main(){float r=length(vR);vec2 ux=dFdx(vP),uy=dFdy(vP);vec3 n=normalize(cross(dFdx(vR),dFdy(vR)));if(n.y<0.)n=-n;if(vA<.02)discard;vec3 c=pow(texture(tx,vU).rgb,vec3(2.2));float h=0.;
 if(mF>0.){vec4 q=mat(vP/2.6,11.,ux/2.6,uy/2.6);float k=mF*(1.-smoothstep(120.,420.,r));c*=mix(vec3(1),q.rgb,k*.7);h=q.a*k;}
 float a=smoothstep(.25,.75,vA+h*.5);vec3 li=sSonce*max(dot(n,sonce),0.)*.62+mix(sAmb*.62,sAmb*1.1,n.y*.5+.5);vec3 q=c*li+c*vec3(1.6,.95,.45)*noc*.20;o=vec4(film(zrak(q,vR/r,r)),a);}`};
if(OBM==='dalm'&&self.DecompressionStream){
 // riva igre stoji na pravi rivi vasi: isti tlak pod nogami, isti privez, samo na svojem mestu
 const q=RIVE.polace,A=45*Math.PI/180;if(q){q[0]=125922;q[1]=95141;q[2]=45;q[5]=[Math.round(125922-26*Math.cos(A)),Math.round(95141-26*Math.sin(A))];q[6].kl=0}
 let D=null,tece=null,M=null,svet=null,karta=null;
 const prenesi=()=>tece||=(async()=>{const o=new URL('../mljet/',import.meta.url),sl=u=>{const i=new Image();i.src=new URL(u,o);return i.decode().then(()=>i)},[r,...I]=await Promise.all([fetch(new URL('polace.bin',o)),sl('otok/tex/zelenje.webp'),sl('polace.webp'),sl('napisi.webp')]);if(!r.ok)throw new Error(r.status);
   const b=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),n=new DataView(b).getUint32(0,true),g=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));g.b=b;g.o=4+n;g.I=I;{const t=g.teren,o=g.o+t.o;t.H=new Int16Array(b.slice(o,o+t.w*t.h*2));t.U=new Uint8Array(b.slice(o+t.w*t.h*2,o+t.w*t.h*3))}{const f=g.fino;f.V=new Int16Array(b.slice(g.o+f.o,g.o+f.o+f.w*f.h*2))}D=g;return g})().catch(e=>{console.warn('polace',e);setTimeout(()=>tece=null,6000);return null});
 // 1. karta: višine vasi v podrobni ploščici zaliva
 const K=Karta.prototype,nal=K.naloziKraj,ure=K.uredi,nasa=b=>b.x===KRAJ[0]&&b.z===KRAJ[1];
 K.naloziKraj=async function(b,p){if(!nasa(b))return nal.call(this,b,p);b.nalaga=true;await prenesi();b.vas=!!D;return nal.call(this,b,p)};
 K.uredi=function(d,b){ure.call(this,d,b);if(!D||!nasa(b))return;const t=D.teren,W=d.W,w=W-2,V=d.V,H=t.H,U=t.U;
   for(let j=0;j<t.h;j++)for(let i=0;i<t.w;i++){const o=(j+t.j0)*W+i+t.i0,k=j*t.w+i;V[o]=H[k]+4000;if(U[k]){const p=((j+t.j0-1)*w+i+t.i0-1)*4;d.pk[p]=U[k]===2?255:0;d.pk[p+1]=d.pk[p+2]=0;d.pk[p+3]=U[k]===1?255:0}}
   for(let j=Math.max(1,t.j0-1);j<=Math.min(w,t.j0+t.h);j++)for(let i=Math.max(1,t.i0-1);i<=Math.min(w,t.i0+t.w);i++){const o=j*W+i,p=(j-1)*w+i-1,a=(V[o-1]-V[o+1])*.01,e=(V[o-W]-V[o+W])*.01,q=1/Math.sqrt(a*a+e*e+1);d.hf[p]=pol(V[o]/10-400);d.n[p*4]=127.5+127.5*a*q;d.n[p*4+1]=127.5+127.5*e*q}};
 // ceste igre se umaknejo ulicam vasi (samo na ploščici mesta, ki jo pokriva vas)
 const vk=K.vek;K.vek=async function(k,n,b){const d=await vk.call(this,k,n,b),x0=((k%8)*8+(n&7))*3200,z0=((k>>3)*8+(n>>3))*3200;if(!d?.cP||x0>126560||x0+3200<125400||z0>95460||z0+3200<94700)return d;await prenesi();if(!D)return d;
   const P=d.cP,I=d.cI,f=D.fino,v=new Uint8Array(P.length/2);for(let i=0;i<v.length;i++){const u=x0+P[i*2]-SR[0],w=z0+P[i*2+1]-SR[1],a=(SR[3]+u*C+w*S-VAS[0])/2|0,e=(SR[4]-u*S+w*C-VAS[1])/2|0;v[i]=a>=0&&e>=0&&a<f.w&&e<f.h&&f.V[e*f.w+a]>-3e4?1:0}
   for(let i=0;i<I.length;i+=3)if(v[I[i]]&&v[I[i+1]]&&v[I[i+2]])I[i+1]=I[i+2]=I[i];return d};
 // čoln se dotakne prave rive: v vasi velja 2 m mreža višin, drugod karta igre nespremenjena
 const hK=K.h;K.h=function(x,z){if(D&&x>125400&&x<126560&&z>94700&&z<95460){const u=x-SR[0],v=z-SR[1],a=(SR[3]+u*C+v*S-VAS[0])/2,b=(SR[4]-u*S+v*C-VAS[1])/2,f=D.fino,i=a|0,j=b|0;if(a>=0&&b>=0&&i<f.w-1&&j<f.h-1&&this.fino(x,z)){const V=f.V,o=j*f.w+i,p=V[o],q=V[o+1],r=V[o+f.w],s=V[o+f.w+1];if(p>-3e4&&q>-3e4&&r>-3e4&&s>-3e4){const m=a-i,n=b-j,y=((p+(q-p)*m)*(1-n)+(r+(s-r)*m)*n)/100;return y>.1?y:Math.min(y<-.5?-.9:y,hK.call(this,x,z))}}}return hK.call(this,x,z)};
 // 2. splošne hiše in splošna ruševina se umaknejo pravim
 const Z=Znamenja.prototype,br=Z.brisec,zo=Z.osvezi;
 Z.brisec=function(x,z){const f=br.call(this,x,z);if(Math.abs(x-SR[0])>1200||Math.abs(z-SR[1])>1000)return f;return(a,b)=>vVasi(a,b,12)||!!f&&f(a,b)};
 Z.osvezi=function(...a){if(!this.brezP){this.brezP=1;this.L=this.L.filter(q=>q.m!=='polace')}return zo.apply(this,a)};
 // 3. vas: gradi se po kosih, riše samo tisto, kar je v kadru, z razdaljo manj podrobno
 const ST=[[32,4],[85,3],[230,2],[850,1],[1e9,0]];
 const zgradi=()=>{const s=svet,tk=(i,o={})=>Object.assign(new THREE.CanvasTexture(i),{anisotropy:4,...o});
   const mk=(q,u,o)=>{const m=s.mat(q,{side:THREE.DoubleSide,...o});m.uniforms={...m.uniforms,plos:{value:new THREE.Vector3()},tx:{value:u},tn:{value:null}};return m};
   M={kosi:[],mh:mk(HISE,tk(D.I[0],{wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping})),mt:mk(TLA,tk(D.I[1],{flipY:false}),{transparent:true}),i:0};M.mh.uniforms.tn.value=tk(D.I[2],{flipY:false});
   M.dod=(g,m,r)=>{const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=r;x.visible=false;s.scena.add(x);return x}};
 const kos=(b,o,q)=>{const ge=new THREE.BufferGeometry(),B=new Int16Array(b.slice(o+q.o,o+q.o+q.nv*20)),B8=new Int8Array(B.buffer),P=new Int16Array(q.nv*4),u=new Int16Array(q.nv*2),n=new Int8Array(q.nv*4),c=new Uint8Array(q.nv*4);
    for(let i=0;i<q.nv;i++){const a=i*20,b=i*10,k=i*4;P[k]=B[b];P[k+1]=B[b+1];P[k+2]=B[b+2];P[k+3]=B[b+3];u[i*2]=B[b+8];u[i*2+1]=B[b+9];n[k]=B8[a+8];n[k+1]=B8[a+9];n[k+2]=B8[a+10];n[k+3]=B8[a+11];c[k]=B8[a+12];c[k+1]=B8[a+13];c[k+2]=B8[a+14]}
    ge.setAttribute('position',new THREE.BufferAttribute(P,4));ge.setAttribute('uv',new THREE.BufferAttribute(u,2));ge.setAttribute('normal',new THREE.BufferAttribute(n,4,true));ge.setAttribute('color',new THREE.BufferAttribute(c,4,true));
    ge.setIndex(new THREE.BufferAttribute(new Uint32Array(b.slice(o+q.o+q.nv*20,o+q.o+q.nv*20+q.ni*4)),1));ge.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);const x=M.dod(ge,M.mh,1.64);x.q=q;return x};
 const korak=()=>{const g=D,o=g.o;if(M.i<g.kosi.length){M.kosi.push(kos(g.b,o,g.kosi[M.i++]));return}
   if(!M.tla){const q=g.tla,ge=new THREE.BufferGeometry(),B=new Float32Array(g.b.slice(o+q.o,o+q.o+q.nv*24)),de=(s,n)=>{const r=new Float32Array(q.nv*n);for(let i=0;i<q.nv;i++)for(let k=0;k<n;k++)r[i*n+k]=B[i*6+s+k];return new THREE.BufferAttribute(r,n)};ge.setAttribute('position',de(0,3));ge.setAttribute('uv',de(3,2));ge.setAttribute('aA',de(5,1));
    ge.setIndex(new THREE.BufferAttribute(new Uint32Array(g.b.slice(o+q.o+q.nv*24,o+q.o+q.nv*24+q.ni*4)),1));ge.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);M.tla=M.dod(ge,M.mt,3.2);M.r=480;g.b=null}};
 // podrobnosti hiš, izposoja in kolesa: svoja datoteka, prenese se šele v zalivu, riše se samo nekaj deset metrov okoli
 const malo=(()=>{try{return localStorage.getItem('as-grafika')==='nizka'}catch{return false}})(),SD=[[14,3],[26,2],[48,1],[95,0]];let P2=0;
 const blizu=(dx,dz,ky,on)=>{if(malo)return;if(!P2){P2=1;(async()=>{const r=await fetch(new URL('../mljet/polace2.bin',import.meta.url));if(!r.ok)throw new Error(r.status);const b=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),n=new DataView(b).getUint32(0,true);M.p={b,o:4+n,i:0,...JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)))};M.pk=[]})().catch(e=>{console.warn('polace2',e);setTimeout(()=>P2=0,8000)})}
  const p=M.p;if(!p)return;if(p.i<p.kosi.length){M.pk.push(kos(p.b,p.o,p.kosi[p.i++]));if(p.i===p.kosi.length)p.b=null}
  for(const x of M.pk){const q=x.q,X=dx+q.c[0],Zz=dz+q.c[2],e=Math.hypot(Math.max(0,dx+q.k[0],-dx-q.k[2]),Math.max(0,dz+q.k[1],-dz-q.k[3]),Math.max(0,ky-12)),s=SD.find(s=>e<s[0]);x.visible=on&&!!s&&vid(X,Zz,q.r);if(x.visible)x.geometry.setDrawRange(0,q.st[s[1]])}};
 const vid=(x,z,r)=>{const d=Math.hypot(x,z);if(d<r*1.15)return true;const a=Math.atan2(z,x),h=Math.asin(Math.min(1,r/d));return svet.vidi(a-h,a+h,.12)};
 const osvezi=(kx,ky,kz)=>{const dx=125930-kx,dz=95070-kz,d=Math.hypot(dx,dz,ky*.6);if(d<14000&&karta&&!D)prenesi();if(d>DOSEG){if(M?.vid){for(const x of[...M.kosi,M.tla])if(x)x.visible=false;M.vid=false}return}
   const b=karta?.krS?.find(nasa),g=b?.plast>=0&&b.V?karta.kraj[b.plast].w:0;if(!D||!svet)return;if(b?.plast>=0&&!b.vas){/* podatki vasi so prišli pozneje kot karta: ploščica se naloži še enkrat */const p=b.plast;karta.kraj[p].set(-1e6,-1e6,0,0);karta.krP.push(p);b.plast=-1;b.V=null;return}if(!M)zgradi();if(M.i<D.kosi.length||!M.tla){korak();return}
   M.vid=true;M.mh.uniforms.plos.value.set(dx,0,dz);M.mt.uniforms.plos.value.set(dx,0,dz);const on=g>.5;
   for(const x of M.kosi){const q=x.q,X=dx+q.c[0],Zz=dz+q.c[2],e=Math.hypot(Math.max(0,dx+q.k[0],-dx-q.k[2]),Math.max(0,dz+q.k[1],-dz-q.k[3]),Math.max(0,ky-20));x.visible=on&&vid(X,Zz,q.r);if(x.visible)x.geometry.setDrawRange(0,q.st[ST.find(s=>e<s[0])[1]])}
   M.tla.visible=on&&d<4200&&vid(dx,dz,M.r);if(d<700)blizu(dx,dz,ky,on);else if(M.pk)for(const x of M.pk)x.visible=false};
 const R=Marina.prototype,mo=R.osvezi,mg=R.gradi,mn=R.nadaljuj;
 R.osvezi=function(kx,ky,kz,...a){svet=this.s;karta=this.k;osvezi(kx,ky,kz);return mo.call(this,kx,ky,kz,...a)};
 // na tej rivi ostanejo ljudje in galebi, tlak in hiše pa so iz vasi
 R.gradi=function(T){mg.call(this,T);if(T.ime!=='polace')return;this.del.V.length=0;for(const q of this.lju)q.L=q.L.filter(p=>p[4]===1).map(p=>{p=[...p];p[1]=.93;return p})};
 R.nadaljuj=function(){const r=mn.call(this);if(this.A?.ime==='polace'&&this.pt)this.pt.geometry.instanceCount=9;return r};
 self.__polace=()=>({D,M,karta})
}
