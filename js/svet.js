// Scena: nebo, morje, teren. Trije izrisni klici za ves svet.
import {CX,CZ} from './obmocje.js';
import * as THREE from './three.min.js';
import {teren,morje,neboS,sijS,nizkoS} from './sencilniki.js';
import {SUNKI} from './veter.js';
const ORK_M=1.82;const KOREN=204800,VELIK=12800,NAJM=1600;
export const CASI={
 poldne:{ime:'Poldne',sonce:[-.38,.80,.46],sSonce:[2.35,2.22,1.98],sZenit:[.055,.17,.47],sObzor:[.36,.55,.76],sAmb:[.26,.36,.52],noc:0},
 zlata:{ime:'Zlata ura',sonce:[-.86,.155,.30],sSonce:[3.3,1.55,.62],sZenit:[.085,.13,.29],sObzor:[.78,.40,.22],sAmb:[.25,.235,.32],noc:.35},
 noc:{ime:'Noč',sonce:[.52,.42,.62],sSonce:[.25,.31,.43],sZenit:[.0055,.011,.030],sObzor:[.021,.036,.066],sAmb:[.031,.046,.080],noc:1}};
// smer: od kod piha (stopinje od severa); hitrost v vozlih; obl: oblacnost; vid: vidljivost (m)
export const VETROVI={
 maestral:{ime:'Maestral',smer:310,vozli:17,obl:.30,vid:85000,siv:0,mrtvo:1.5,dol:.80,sir:.85,zm:.05,kot:.34},
 jugo:{ime:'Jugo',smer:150,vozli:27,obl:.97,vid:22000,siv:.88,mrtvo:2.9,dol:1.35,sir:.62,zm:.15,kot:.34},
 burja:{ime:'Burja',smer:45,vozli:39,obl:.14,vid:140000,siv:0,mrtvo:2.3,dol:.62,sir:.75,zm:.40,kot:.42},
 bonaca:{ime:'Bonaca',smer:310,vozli:3,obl:.10,vid:60000,siv:.08,mrtvo:.40,dol:1,sir:.7,zm:0,kot:.3},
 nevera:{ime:'Nevera',smer:305,vozli:45,obl:1,vid:5200,siv:.97,mrtvo:3.3,dol:.80,sir:2.7,zm:1,kot:.42,tema:.62,dez:1,strele:1,razg:32000},
 oluja:{ime:'Oluja',smer:150,vozli:50,obl:1,vid:8500,siv:.93,mrtvo:5.2,dol:1.15,sir:1,zm:.45,kot:.40,tema:.42,dez:.45,strele:.12},
 // orkan piha z odprtega morja (jugo-jugovzhod), zato valovi zrastejo; burja s kopna jih za otoki nima
 orkan:{ime:'Orkan',smer:165,vozli:66,obl:1,vid:3800,siv:.90,mrtvo:7.8,dol:1.5,sir:1.15,zm:.65,kot:.44,tema:.50,dez:.85,strele:.35}};
const gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};const TAU=6.2831853,G=9.81,LN=x=>Math.log(x),DOL=[122,92,70,53,40,30.5,23,17.5],ODM=[0,-.34,.30,-.14,.48,-.52,.20,-.66],KRIZ=[-.12,-.06,-.06,-.16,.42,.46,-.05,.60],vvZ=v=>VETROVI[v].zm||0;
// svetloba za poljubno uro: pot sonca za 43,3° S in dan v letu (d = deklinacija); po mraku luna
export function svetlobaUre(u,d=.31,pol=13){const H=(u-pol)*Math.PI/12,f=.756,y=Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(H),x=-Math.cos(d)*Math.sin(H),z=-(Math.cos(f)*Math.sin(d)-Math.sin(f)*Math.cos(d)*Math.cos(H)),e=Math.asin(y)*57.3,P=CASI.poldne,Z=CASI.zlata,N=CASI.noc,a=gl(4,28,e),n=1-gl(-8,3,e),M=(k)=>P[k].map((p,i)=>{const q=Z[k][i]+(p-Z[k][i])*a;return q+(N[k][i]-q)*n});
 return{sonce:e>-4?[x,Math.max(.03,y),z]:[...N.sonce],sSonce:P.sSonce.map((p,i)=>(Z.sSonce[i]+(p-Z.sSonce[i])*a)*gl(-1.5,3,e)+N.sSonce[i]*(1-gl(-9,-5,e))),sZenit:M('sZenit'),sObzor:M('sObzor'),sAmb:M('sAmb'),noc:.35*(1-a)+(1-.35*(1-a))*n}}
function sumTekstura(){const S=256,d=new Uint8Array(S*S*4);let sm=7;const rnd=()=>(sm=(sm*16807)%2147483647)/2147483647;
 const fbm=(z)=>{const o=new Float32Array(S*S);let a=1,s=0;for(let f=z;f<=128;f*=2){const m=new Float32Array(f*f).map(rnd);s+=a;
   for(let y=0;y<S;y++){const v=y/S*f,j=v|0;let t=v-j;t=t*t*(3-2*t);for(let x=0;x<S;x++){const u=x/S*f,i=u|0;let q=u-i;q=q*q*(3-2*q);const i2=(i+1)%f,j2=(j+1)%f;
     o[y*S+x]+=a*((m[j*f+i]*(1-q)+m[j*f+i2]*q)*(1-t)+(m[j2*f+i]*(1-q)+m[j2*f+i2]*q)*t)}}a*=.62}return o.map(v=>v/s)};
 const A=fbm(4),B=fbm(8),gx=new Float32Array(S*S),gy=new Float32Array(S*S);const TA=6.2831853/S;
 for(let k=0;k<26;k++){const fx=Math.round((rnd()*2-.7)*13),fy=Math.round((rnd()*2-1)*11),f=Math.hypot(fx,fy)||1,p=rnd()*6.28,a=.30/Math.sqrt(26)*1.5;
  for(let y=0;y<S;y++)for(let x=0;x<S;x++){const c=Math.cos((x*fx+y*fy)*TA+p)*a;gx[y*S+x]+=c*fx/f;gy[y*S+x]+=c*fy/f}}
 for(let i=0;i<S*S;i++){d[i*4]=A[i]*255;d[i*4+1]=B[i]*255;d[i*4+2]=127.5+gx[i]*200;d[i*4+3]=127.5+gy[i]*200}
 const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
// prsec: r = stirje oblaki drobnih kapljic (2 x 2), g = enakomerne kapljice brez roba za list curka
function prsTekstura(){const S=512,d=new Uint8Array(S*S*4);let sm=31;const r=()=>(sm=(sm*16807)%2147483647)/2147483647;
 const pika=(c,x,y,q,m,x0,y0,w)=>{const R=Math.ceil(q+1);for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const l=Math.hypot(i,j)/q;if(l>1.25)continue;let X=Math.round(x)+i,Y=Math.round(y)+j;if(c){X=(X+S)%S;Y=(Y+S)%S}else if(X<x0||Y<y0||X>=x0+w||Y>=y0+w)continue;const k=(Y*S+X)*4+c,v=m*Math.min(1,(1.25-l)*2);d[k]=Math.max(d[k],v*255)}};
 for(let e=0;e<4;e++){const x0=(e&1)*256,y0=(e>>1)*256;for(let i=0;i<900;i++){const a=r()*6.283,l=Math.pow(r(),.72)*(70+48*Math.sin(a*2+e)*r()+r()*24),q=.65+1.5*Math.pow(r(),6);pika(0,x0+128+Math.cos(a)*l,y0+128+Math.sin(a)*l,q,.45+.55*r(),x0+3,y0+3,250)}}
 for(let i=0;i<3600;i++)pika(1,r()*S,r()*S,.7+1.8*Math.pow(r(),6),.35+.65*r());
 const t=new THREE.DataTexture(d,S,S);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t}
// drobni valcki: normala (rg), visina (b), celice pene (a) - po SeaPalace
function valcki(n){let sm=91;const r=()=>(sm=(sm*16807)%2147483647)/2147483647,H=new Float32Array(n*n),V=[];for(let i=0;i<46;i++){const a=i*2.39996+r()*.5,f=5+Math.pow(r(),1.3)*25,x=Math.round(Math.cos(a)*f),y=Math.round(Math.sin(a)*f);if(x||y)V.push([x,y,r()*6.283,1/Math.pow(Math.hypot(x,y),1.3)])}
 const S=Float32Array.from({length:n},(_,i)=>Math.sin(i/n*6.283185));for(const[x,y,p,a]of V){const o=Math.round(p/6.283*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++)H[j*n+i]+=S[(((i*x+j*y+o)%n)+n)%n]*a}
 const g=16,cs=n/g,C=Array.from({length:g*g},()=>[]);for(let i=0;i<150;i++){const q=[r()*n,r()*n];C[((q[1]/cs)|0)*g+((q[0]/cs)|0)].push(q)}
 const d=new Uint8Array(n*n*4),w=i=>(i+n)%n;let mx=0,rm=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++){rm+=(H[j*n+w(i+1)]-H[j*n+w(i-1)])**2;mx=Math.max(mx,Math.abs(H[j*n+i]))}const ks=34/(Math.sqrt(rm/n/n));
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;let m1=1e9,m2=1e9;const ci=(i/cs)|0,cj=(j/cs)|0;for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++)for(const p of C[((cj+v+g)%g)*g+((ci+u+g)%g)]){let x=Math.abs(p[0]-i),y=Math.abs(p[1]-j);if(x>n/2)x=n-x;if(y>n/2)y=n-y;const q=Math.hypot(x,y);if(q<m1){m2=m1;m1=q}else if(q<m2)m2=q}
  d[k]=Math.max(0,Math.min(255,128-(H[j*n+w(i+1)]-H[j*n+w(i-1)])*ks));d[k+1]=Math.max(0,Math.min(255,128-(H[w(j+1)*n+i]-H[w(j-1)*n+i])*ks));d[k+2]=128+H[j*n+i]/mx*127;d[k+3]=255*Math.max(0,1-Math.min(1,(Math.min(m2,1e3)-m1)/(n*.05)))}
 const t=new THREE.DataTexture(d,n,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
export class Svet{
 constructor(karta,G){this.karta=karta;this.hs=0;this.um=1;this.vozliZdaj=0;this.K=G.K;const V=(x,y,a,b)=>{const r=Math.hypot(x,y);return new THREE.Vector4(x/r,y/r,a,b)};
  const U=this.U={satP:{value:karta.satPr},satS:{value:karta.satPr},satD:{value:karta.satD},blokA:{value:karta.blokA},satF:{value:0},hP:{value:karta.hP},hS:{value:karta.hS},sS:{value:karta.sS},nP:{value:karta.nP},hD:{value:karta.hD},nD:{value:karta.nD},cP:{value:karta.cP},cD:{value:karta.cD},hK:{value:karta.hK},nK:{value:karta.nK},cK:{value:karta.cK},kraj:{value:karta.kraj},pik:{value:.001},mt:{value:(()=>{const t=new THREE.DataArrayTexture(new Uint8Array(4).fill(147),1,1,1);t.needsUpdate=true;return t})()},mF:{value:0},kM:{value:new THREE.Vector2()},naprej:{value:new THREE.Vector3()},sum:{value:sumTekstura()},blok:{value:karta.blok},vel:{value:new THREE.Vector2(karta.sirina,karta.visina)},
   kam:{value:new THREE.Vector3()},kA:{value:new THREE.Vector2()},cas:{value:0},vid:{value:1},N:{value:64},K:{value:this.K},obr:{value:new THREE.Matrix4()},
   // 8 valov: (kx, kz, krozna frekvenca, amplituda); vektorji so veckratniki 2pi/8000, da se vzorec nikjer ne prelomi
   val:{value:DOL.map(()=>new THREE.Vector4())},visV:{value:0},dalV:{value:0},rip:{value:valcki(G.rip)},wk:{value:(()=>{const t=new THREE.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t})()},wkM:{value:new THREE.Vector4(0,0,192,0)},hrap:{value:.42},kP:{value:new THREE.Vector2()},lad:{value:new THREE.Vector4(0,0,0,0)},ladV:{value:new THREE.Vector2(0,1)},ladM:{value:new THREE.Vector2(1,1)},prT:{value:prsTekstura()},pen:{value:0},lom:{value:0},sun:{value:0},obl:{value:.3},noc:{value:0},svl:{value:new THREE.Vector4()},veter:{value:new THREE.Vector2(1,0)},veterG:{value:new THREE.Vector2(1,0)},oblP:{value:new THREE.Vector2()},obA:{value:null},obC:{value:null},obM:{value:null},obK:{value:new THREE.Vector4()},fro:{value:new THREE.Vector3(0,1,0)}};this.stopnja=0;this.zdaj=null;this.vetr='maestral';this.casK='poldne';this.razb=2e5;
  for(const k of ['sonce','sSonce','sZenit','sObzor','sAmb'])U[k]={value:new THREE.Vector3()};this.nastavi('poldne','maestral',true);U.rip.value.anisotropy=Math.max(2,G.af>>1);/* 4 je na racunalniku petino drazje, na sliki se ne vidi */U.sum.value.anisotropy=Math.max(2,G.af>>1);
  const mat=(s,o)=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:s.v,fragmentShader:s.f,uniforms:U,...o});
  this.scena=new THREE.Scene();this.scena.matrixWorldAutoUpdate=false;const dodaj=(g,m,r)=>{const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=r;this.scena.add(x);return x};
  this.mat=mat;
  // teren: ena mreza, veliko primerkov
  const N=G.kljuc==='ultra'?64:32;this.maN=64/N;U.N.value=N;/* 32: cetrtina trikotnikov, ob obali so ploscice zato pol manjse */
  const p=new Float32Array((N+1)**2*2),ix=new Uint16Array(N*N*6);let q=0;for(let y=0;y<=N;y++)for(let x=0;x<=N;x++){p[q++]=x/N;p[q++]=y/N}q=0;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=y*(N+1)+x;ix.set((x+y)&1?[a,a+N+1,a+1,a+1,a+N+1,a+N+2]:[a,a+N+1,a+N+2,a,a+N+2,a+1],q);q+=6}
  const g=this.g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,2));g.setIndex(new THREE.BufferAttribute(ix,1));
  this.A=new THREE.InstancedBufferAttribute(new Float32Array(1024*4),4).setUsage(THREE.DynamicDrawUsage);this.B=new THREE.InstancedBufferAttribute(new Float32Array(1024*2),2).setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('iA',this.A);g.setAttribute('iB',this.B);
  // morje: krozna mreza okoli kamere, gostejsa blizu
  this.dalN=G.ms>=160?1:.5;const RR=[0,1.2];{let r=1.2;while(r<70)RR.push(r*=G.mr);let q=1.05;{const g=G.ms>=192?1.055:G.ms>=160?1.07:0;while(g&&r<1900)RR.push(r*=g)}/* gosteje do 1,9 km: daljni valovi imajo pravo obliko */while(r<1700000){q=Math.min(q*1.012,1.14);RR.push(r*=q)}}const RI=RR.length-1,SE=G.ms,mp=new Float32Array((RI+1)*SE*3),mi=new Uint32Array(RI*SE*6);q=0;
  for(let i=0;i<=RI;i++){const r=RR[i];for(let j=0;j<SE;j++){const a=(j+(i&1)*.5)/SE*Math.PI*2;mp[q++]=Math.cos(a);mp[q++]=Math.sin(a);mp[q++]=r}}q=0;
  for(let i=RI-1;i>=0;i--)for(let j=0;j<SE;j++){const a=i*SE+j,b=i*SE+(j+1)%SE;mi.set([a,b,a+SE,b,b+SE,a+SE],q);q+=6}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(mp,3));mg.setIndex(new THREE.BufferAttribute(mi,1));
  const ng=new THREE.BufferGeometry();for(const q of [g,mg,ng])q.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);ng.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,3,-1,-1,3]),2));
  this.tM=dodaj(g,mat(teren),3);const mM=this.mM=dodaj(mg,mat(morje,{depthWrite:false,side:THREE.DoubleSide}),1);this.maska=dodaj(mg,mat({v:morje.v,f:morje.maska},{colorWrite:false,side:THREE.DoubleSide}),1.5);/* morje po izsekih: narise se samo del kroga, ki ga kamera vidi; izseki so v indeksu dvakrat, da gre okno cez nic v enem kosu */const izs=n=>{const NS=SE/8,e=new Uint32Array(n*SE*12);let q=0;for(let k=0;k<NS*2;k++)for(let i=0;i<n;i++)for(let c=0;c<8;c++){const j=(k%NS)*8+c,a=i*SE+j,b=i*SE+(j+1)%SE;e.set([a,b,a+SE,b,b+SE,a+SE],q);q+=6}return e},izG=n=>{const z=new THREE.BufferGeometry();z.setAttribute('position',mg.getAttribute('position'));z.setIndex(new THREE.BufferAttribute(izs(n),1));z.boundingSphere=mg.boundingSphere;z.izN=n*48;return z};this.izS=SE/8;this.maska.geometry=izG(RR.findIndex(r=>r>420));this.maska.visible=false;const mN=this.mN=dodaj(ng,mat(neboS,{depthWrite:false,depthTest:false}),0);
  // morje in nebo v manjsi sliki: narise se pred vsem drugim in brez globine, zato ju je mogoce raztegniti pod ostre colne in obalo
  // novo morje: od blizu proti dalec in z globino, zato se zakriti valovi ne barvajo; brez glajenja, ki bi na robovih drobnih trikotnikov isto piko barvalo veckrat
  {const z=this.izM=izG(RI);this.scN=new THREE.Scene();this.scN.matrixWorldAutoUpdate=false;for(const[G_,M_,o]of[[ng,mN.material,0],[z,mat(morje,{side:THREE.DoubleSide,depthFunc:2/* manjsa globina */}),1]]){const x=new THREE.Mesh(G_,M_);x.frustumCulled=false;x.renderOrder=o;this.scN.add(x)}}
  this.U.nzT={value:null};this.U.nzD={value:null};this.U.ostr={value:1};this.U.drob={value:1.4};this.U.nizk={value:0};this.U.ladN={value:1};this.U.palP={value:0};this.nz=dodaj(ng,mat(nizkoS,{depthWrite:false,depthTest:false}),0);this.nz.visible=false;this.nzM=G.morje||1;
  // sij sonca (screen: 1-(1-a)(1-b)), za prosojnimi deli in pred kapljicami
  this.U.sij={value:new THREE.Vector2(0,1.25)};{const s=new THREE.BufferGeometry();s.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),2));s.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);this.sijM=dodaj(s,mat(sijS,{transparent:true,depthTest:false,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:203/* 1 - barva sija */}),30)}
  this.fr=new THREE.Frustum();this.m4=new THREE.Matrix4();this.kr=new THREE.Sphere()}
 // cilj svetlobe za uro in vreme
 cilj(){const c=this.ura!=null?svetlobaUre(this.ura,this.dekl,this.pol):CASI[this.casK];let v=VETROVI[this.vetr];if(this.razv)v={...v,vid:2500,dez:1,tema:.58};/* razvit orkan: zrak je poln prsca */if(this.obN){const w=VETROVI[this.obN[0]],k=this.obN[1],L=(a,b)=>a+(b-a)*k;v={...v,siv:L(v.siv,Math.max(v.siv,w.siv)),obl:L(v.obl,Math.max(v.obl,w.obl)),vid:Math.exp(L(LN(v.vid),LN(Math.max(12000,w.vid)))),tema:(v.tema||0)}}const mg=this.meg||0,g=v.siv,o={};for(const n of ['sonce','sSonce','sZenit','sObzor','sAmb'])o[n]=[...c[n]];
  if(g){const L=q=>q[0]*.3+q[1]*.5+q[2]*.2,z=L(c.sZenit),h=L(c.sObzor),a=L(c.sAmb);o.sSonce=c.sSonce.map(x=>x*(1-g*.86));o.sZenit=c.sZenit.map((x,i)=>x*(1-g)+g*(z*.75+h*.42)*[.88,1,1.16][i]);o.sObzor=c.sObzor.map((x,i)=>x*(1-g)+g*h*.66*[.94,1,1.07][i]);o.sAmb=c.sAmb.map((x,i)=>x*(1-g)+g*a*1.02*[.95,1,1.05][i])}
  if(v.tema)for(const n of['sSonce','sZenit','sObzor','sAmb'])o[n]=o[n].map(x=>x*(1-v.tema*(c.noc>.9?.45:1)*(n==='sSonce'?1:n==='sAmb'?.75:.9)));
  if(mg>0){for(const n of['sZenit','sObzor'])o[n]=o[n].map((x,i)=>{const b=o.sObzor[i]*.72+o.sAmb[i]*.55;return x+(b-x)*mg});o.sSonce=o.sSonce.map(x=>x*(1-.86*mg))}
  return{...o,ost:[LN(v.vid*(c.noc>.9?.7:1))*(1-mg)+LN(320)*mg,v.obl*(1-mg),c.noc]}}
 vrV(){const v=VETROVI[this.vetr];return{dez:v.dez||0,strele:Math.max(v.strele||0,(this.frS||0)>.35?this.frS*.22:0)}}
 blisk(f=this.blF||0){if(!(f>=0))f=0;this.blF=f;if(f<=0&&!this.bil)return;this.bil=f>0;const q=this.zdaj,U=this.U;for(const[n,k]of[['sZenit',[.55,.62,.85]],['sObzor',[.62,.70,.95]],['sAmb',[.50,.58,.80]]])U[n].value.set(...q[n].map((x,i)=>x+k[i]*f*.75))}
 // pocasen prehod (samodejno vreme): veter se obrne, dolgi valovi se zamenjajo eden za drugim, morje nikoli ne obstane
 prehod(vetr,moc=1,T=26,dol=0){if(!dol)this.razv=0;const a0=Math.atan2(this.smV[0],-this.smV[1]),v0=this.vozli,s0=this.sunk,st=this.vetr;this.vetr=vetr;this.moc=moc;this.novi=null;this.jak=Math.max(this.jak,.02);this.c=this.cilj();const v=VETROVI[vetr],a1=(v.smer+180)*Math.PI/180;this.meh={t:0,T,a0,da:Math.atan2(Math.sin(a1-a0),Math.cos(a1-a0)),v0,v1:v.vozli*moc,s0,s1:SUNKI[vetr],kom:this.komZa(dol?{...v,dol}:v,a1),z:[],g:st===vetr&&Math.abs(a1-a0)<.02}}
 mehko(dt){const m=this.meh;m.t+=dt;const f=Math.min(1,m.t/m.T),e=f*f*(3-2*f),a=m.a0+m.da*e;this.smV=[Math.sin(a),-Math.cos(a)];this.U.veter.value.set(...this.smV);this.vozli=(m.v0+(m.v1-m.v0)*e)*(1-.42*Math.sin(Math.PI*f)*Math.min(1,Math.abs(m.da)/1.2));this.sunk=m.s0+(m.s1-m.s0)*e;
  if(!m.g){this.sg=Math.max(0,Math.abs(f-.5)*2*1.15-.15);if(f>=.5&&!m.x){m.x=1;this.smG=[Math.sin(m.a0+m.da),-Math.cos(m.a0+m.da)];this.U.veterG.value.set(...this.smG)}}
  const d=m.T/9.5;for(let i=0;i<8;i++){const p=(m.t-i*d)/(d*1.25);if(p>=1&&!m.z[i]){m.z[i]=1;this.kom[i]=m.kom[i]}this.ovoj[i]=p<=0?1:p<1?1-p:p<2?p-1:1}
  if(f>=1){this.kom=m.kom;this.ovoj.fill(1);this.sg=1;this.vozli=m.v1;this.meh=null}}
 nastavi(cas,vetr,takoj){const menjava=vetr!==this.vetr;if(this.razv&&(menjava||takoj)){this.razv=0;this.moc=1}this.casK=cas;if(menjava)this.novi=vetr;this.vetr=vetr;this.c=this.cilj();if(takoj){this.zdaj=structuredClone(this.c);this.novi=null;this.meh=null;this.smeri();this.jak=1;this.mr=undefined;this.pt=0;this.razb=0;this.vpisi()}}
 komZa(v,a){const E=TAU/8000;return DOL.map((L,i)=>{const b=a+ODM[i]*(v.sir||1),k=TAU/(L*v.dol),x=Math.round(Math.sin(b)*k/E)*E,z=Math.round(-Math.cos(b)*k/E)*E,q=Math.hypot(x,z);return[x,z,Math.sqrt(G*q),q]})}
 smeri(){if(!this.auto)this.meh=null;const v=VETROVI[this.vetr],a=(v.smer+180)*Math.PI/180;this.smV=[Math.sin(a),-Math.cos(a)];this.smG=[...this.smV];this.U.veter.value.set(...this.smV);this.U.veterG.value.set(...this.smG);this.kom=this.komZa(v,a);this.ovoj=[1,1,1,1,1,1,1,1];this.sg=1;this.sunk=SUNKI[this.vetr];this.vozli=v.vozli*(this.moc??1)}
 // spekter JONSWAP: visina valov iz hitrosti vetra in razdalje do kopna v smeri, od koder piha
 spekter(U,F){this.U.js?.value.set(Math.max(.13*G/U,3.5*G/U*Math.pow(G*F/(U*U),-.33)),Math.min(.02,.076*Math.pow(U*U/(G*F),.22)),this.jak*this.um,0);const fp=Math.max(.13*G/U,3.5*G/U*Math.pow(G*F/(U*U),-.33)),al=Math.min(.02,.076*Math.pow(U*U/(G*F),.22));return DOL.map((L,i)=>{const f=this.kom[i][2]/TAU,r=fp/f,S=al*G*G*Math.pow(TAU,-4)*Math.pow(f,-5)*Math.exp(-1.25*r**4)*Math.pow(2,Math.exp(-((f/fp-1)**2)/.0128));return Math.min(Math.sqrt(2*S*f*.14),.13/this.kom[i][3])})}
 zavetrje(x,z){const k=this.karta,b=Math.atan2(-this.smV[0],this.smV[1]);let s=0,w=0;for(const o of[-.6,-.3,0,.3,.6]){const X=Math.sin(b+o),Z=-Math.cos(b+o);let d=70,h=70;for(;d<2.2e5;h*=1.13,d+=h){if((d<4000?k.h(x+X*d,z+Z*d):k.h0(x+X*d,z+Z*d))>.4)break}const c=Math.cos(o)**2;s+=Math.min(d,2.2e5)*c;w+=c}return Math.max(120,s/w)}
 vpisi(){const U=this.U,q=this.zdaj;for(const n of ['sonce','sSonce','sZenit','sObzor','sAmb'])U[n].value.fromArray(q[n]);U.sonce.value.normalize();U.vid.value=Math.exp(q.ost[0]);U.obl.value=q.ost[1];U.noc.value=q.ost[2]}
 // korak pred glavnim izrisom; W, H velikost glavne slike
 nizko(r,kam,W,H){const v=this.nzM<1,vS=1-.15*gl(3,7,this.hs);if(!(Math.abs(vS-(this.nzV??9))<.03))this.nzV=vS;/* v korakih: vsaka nova velikost pomeni novo sliko v pomnilniku */const s=this.nzM*(v?this.nzV*(this.nzK||1):1);/* v visokem morju je vecina pena, zato zadosca manjsa slika */this.nz.visible=v;this.mM.visible=this.mN.visible=!v;if(!v)return;/* valovi v daljavi so plosceni: vec vrstic in manj stolpcev pri istem stevilu pik, zato grebeni niso stopnicasti */const sN=Math.max(s,this.nzS||.74),w=Math.max(64,Math.round(W*s*sN)),h=Math.max(64,Math.round(H*s/sN));let T=this.nzR;if(!T){const D=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);D.minFilter=D.magFilter=THREE.NearestFilter;T=this.nzR=new THREE.WebGLRenderTarget(w,h,{type:THREE.UnsignedByteType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,depthTexture:D,generateMipmaps:false,samples:0});this.U.nzD.value=D}if(T.width!==w||T.height!==h)T.setSize(w,h);
  const U=this.U,z=U.zrR.value,x=z.x,y=z.y,st=r.getRenderTarget();z.set(1/w,1/h);const ac=r.autoClear;r.autoClear=false;r.setRenderTarget(T);r.clear();U.nizk.value=1;r.render(this.scN,kam);U.nizk.value=0;r.setRenderTarget(st);r.autoClear=ac;z.set(x,y);U.nzT.value=T.texture}
 morje(x,z,dt,t){ // klic na sliko
  // sonce za hribom: zarek proti soncu vsake cetrt sekunde
  if((this.siT=(this.siT||0)-dt)<=0){this.siT=.25;const s=this.U.sonce.value,k=this.U.kam.value,n=Math.hypot(s.x,s.z)||1,m=s.y/n;let v=1;for(let d=60;d<45000;d*=1.32){const y=k.y+d*m-this.karta.h(k.x+s.x/n*d,k.z+s.z/n*d);v=Math.min(v,Math.max(0,y/(d*.012)+.2));if(k.y+d*m>1900)break}this.siC=Math.min(1,v)*(1-(this.meg||0))}this.U.sij.value.x+=((this.siC??0)-this.U.sij.value.x)*Math.min(1,dt*3);
  /* izbran orkan se v treh minutah in pol razvije: srednji veter 222 km/h, sunki cez 280, daljsi in visji valovi. V zgodbi, Realnem in izzivu (auto) ostane, kot je bil */
  if(this.vetr==='orkan'&&!this.auto&&!this.novi&&!this.meh&&!this.razv&&this.jak>=1&&(this.moc??1)>=1){this.razv=1;this.prehod('orkan',ORK_M,this.razT||210,2.75)}
  if(this.meh)this.mehko(dt);if(this.auto&&(this.cT=(this.cT||0)-dt)<=0){this.cT=.4;this.c=this.cilj()}{const w=this.U.veter.value;this.U.oblP.value.x+=w.x*dt;this.U.oblP.value.y+=w.y*dt;const f=this.front||[0,0],b=f[0]*Math.PI/180;if(f[1]>0){this.U.fro.value.x=Math.sin(b);this.U.fro.value.y=-Math.cos(b)}this.U.fro.value.z+=(f[1]-this.U.fro.value.z)*Math.min(1,dt*.25)}
  const K=1-Math.exp(-dt*(this.razv?.012:this.auto?.16:this.vetr==='nevera'?.22:1.1)),c=this.c,q=this.zdaj;let r=0;for(const n in c)for(let i=0;i<c[n].length;i++){const d=c[n][i]-q[n][i];q[n][i]+=d*K;r+=Math.abs(d)}if(r>1e-4)this.vpisi();if(this.blF>0)this.blisk();
  if(this.novi){this.jak-=dt*1.4;if(this.jak<=0){this.novi=null;this.smeri();this.jak=0;this.pt=0;this.razb=0}}else this.jak=Math.min(1,this.jak+dt*({nevera:.12,oluja:.20,orkan:.20}[this.vetr]||.5));
  this.pt=(this.pt||0)-dt;if(this.pt<=0){this.pt=.5;this.rc=Math.min(this.zavetrje(x,z),this.auto?VETROVI[this.vetr].razg||1e9:1e9)}this.razb=this.razb?this.razb*Math.exp(Math.log(this.rc/this.razb)*Math.min(1,dt*1.2)):this.rc;
  if(!this.vt)this.vozliZdaj=this.vozli;const Um=Math.max(1.2,this.vozli*.5144),A=this.spekter(Um,this.auto?this.razb:Math.min(this.razb,VETROVI[this.vetr].razg||1e9));let e=0;
  {const q=Math.max(0,Math.min(1,Math.log(this.razb/420)/Math.log(20))),w=[.02,.10,.26,.30,.20,.09,.03,0];const vv=VETROVI[this.vetr],mt=vv.mrtvo*(this.razv?1.75:this.moc??1),kt=gl(180,900,this.razb)*vv.kot;this.mr=(this.mr??mt)+(mt-(this.mr??mt))*Math.min(1,dt*(this.razv?.022:this.auto?.05:.3));const E=(this.mr*Math.max(.14,kt+(1-kt)*q*q*(3-2*q)))**2/16;w.forEach((g,i)=>{A[i]=Math.sqrt(A[i]*A[i]*this.jak*this.jak+2*E*g)})}
  // zmesano morje: ko tlak pada (samodejno vreme) ali po znacaju vremena, gre vec moci v valove, ki prihajajo s strani
  {const c=Math.max(vvZ(this.vetr)*this.jak,this.zmT||0);this.zm=(this.zm??c)+(c-(this.zm??c))*Math.min(1,dt*.25);for(let i=0;i<8;i++)A[i]*=1+this.zm*KRIZ[i]}
  for(let i=0;i<8;i++)A[i]*=this.ovoj[i];
  {let st=0;this.kom.forEach((k,i)=>st+=A[i]*k[3]);if(st>.92){const q=.92/st;for(let i=0;i<8;i++)A[i]*=q}} // vrhovi se ne smejo prepogniti
  this.kom.forEach((k,i)=>{const a=A[i];e+=a*a/2;this.U.val.value[i].set(k[0],k[1],k[2],a*this.um)});if(this.fft){this.izT=(this.izT||0)-dt;if(this.izT<=0||this.jak<1){this.izT=this.meh?.05:.4;this.fft.izberi()}e+=this.fft.e/(this.um*this.um)}this.hs=4*Math.sqrt(e);this.U.visV.value=Math.min(1,this.hs*this.um);this.U.dalV.value=this.dalN*gl(3,7,this.hs);const W=3.84e-6*Math.pow(Um,3.41)*Math.max(.12,Math.min(1,this.razb/9000)**.5);this.U.lom.value=gl(32,50,this.vozli)*this.jak*Math.min(1,this.hs/2.6);this.U.pen.value=Math.min(this.vozli>42?Math.min(2.3,1+(this.vozli-42)*.028):1,W/.026)*this.jak;{const h=.12+.30*Math.min(1,this.vozli/14)+.42*Math.max(0,Math.min(1.25,(this.vozli-14)/20));this.U.hrap.value+=(h-this.U.hrap.value)*(1-Math.exp(-dt*1.5));this.U.drob.value=1.35+.60*(1-gl(2,13,this.vozli))}if(this.U.prog)this.U.prog.value=Math.max(0,Math.min(1,(this.vozli-16)/16))*this.jak*this.sg}
 // visina gladine in naklon v tocki (za trup in kamero); enaka formula kot v sencilniku
 plit(x,z){const d=-this.karta.h(x,z);return d<=0?0:Math.min(1,d/4)*(1+.24*(1-gl(5,22,d))*gl(2,5,d))}
 gladina(x,z,t){const X=((x%8000)+8000)%8000,Z=((z%8000)+8000)%8000,pl=this.plit(x,z);let y=0,a=0,b=0;for(const v of this.U.val.value){const f=v.x*X+v.y*Z-v.z*t,w=v.w*pl;y+=w*Math.sin(f);const c=w*Math.cos(f);a+=v.x*c;b+=v.y*c}if(this.fft&&pl>0)y+=this.fft.visina(x,z,t)*pl;return[y,a,b]}
 // koliko soncne moci pride na celice: 0 ponoci, 1 opoldne brez oblakov
 osonc(){const c=this.U.sSonce.value,g=c.y??c.g??c[1]??0;return Math.max(0,Math.min(1,g/2.1))*Math.max(0,1-this.U.noc.value*1.6)}
 // valovi colnov, ki peljejo mimo: ladijski val pod 19 stopinjami, zaziba tudi igralcev coln
 mimoV(x,z){let y=0,w=0;for(const q of this.mimo||[]){const S=Math.sin(q.h),C=-Math.cos(q.h),dx=x-q.x,dz=z-q.z,s=q.L*.45-(dx*S+dz*C),l=Math.abs(dx*C-dz*S);if(s<=0||s>190)continue;const k=Math.max(14.7/(q.v*q.v+.1),2.9/q.L),e=(l-q.B*.4-s*.33)*k*.30,A=Math.min(.55,.045*q.B*Math.min(1.3,(q.v/(1.25*Math.sqrt(q.L)))**2))/Math.sqrt(1+s/(2.5*q.L))*Math.min(1,s/q.L*2)*Math.exp(-e*e);if(A<.003)continue;const f=k*(l*.574-s*.819);y+=A*Math.cos(f);w+=A*k*.819*q.v*Math.sin(f)}return[y,w]}
 voda(x,z,t){const pl=this.plit(x,z);if(pl<=0)return[0,0];const V=this.U.val.value,F=this.fft,m=q=>((q%8000)+8000)%8000,Q=this.vQ||=V.map(()=>[NaN,0,1]);for(let i=0;i<V.length;i++){const v=V[i],q=Q[i];if(q[0]!==v.x||q[1]!==v.y){q[0]=v.x;q[1]=v.y;q[2]=Math.hypot(v.x,v.y)||1}}let X=m(x),Z=m(z),dx=0,dz=0;
  for(let i=0;i<V.length;i++){const v=V[i],f=v.x*X+v.y*Z-v.z*t,c=v.w*Math.cos(f)*.85/Q[i][2];dx+=v.x*c;dz+=v.y*c}if(this.hs>1.2)for(let n=0;n<2;n++){const X1=X-dx*pl,Z1=Z-dz*pl;dx=dz=0;for(let i=0;i<V.length;i++){const v=V[i],f=v.x*X1+v.y*Z1-v.z*t,c=v.w*Math.cos(f)*.85/Q[i][2];dx+=v.x*c;dz+=v.y*c}}if(F)[dx,dz]=F.pomik(x,z,t,dx,dz);x-=dx*pl;z-=dz*pl;X=m(x);Z=m(z);let y=0,w=0;for(const v of V){const f=v.x*X+v.y*Z-v.z*t;y+=v.w*Math.sin(f);w-=v.w*v.z*Math.cos(f)}if(F){const q=F.visina2(x,z,t);y+=q[0];w+=q[1]}if(this.mimo?.length){const q=this.mimoV(x,z);y+=q[0];w+=q[1]}return[y*pl,w*pl]}
 /* kos kopna, ki je ves pod gladino, se nikoli ne vidi, zato se ne rise. Preveri vse tocke mreze kosa, po en kos na slicico; do izida se rise kot prej */
 podVodo(x,z,s){const M=this.pvM||=new Map(),k=x+'/'+z+'/'+s,q=M.get(k),t=this.pvT;if(q&&t-q[1]<480)return q[0];if(this.pvN>0)return q?q[0]:false;this.pvN=1;let v=true;const K=this.karta,d=s/32;o:for(const c of[8,1])for(let j=0;j<=32;j+=c)for(let i=0;i<=32;i+=c)if(K.h(x+i*d,z+j*d)>-1.2){v=false;break o}if(M.size>600)M.clear();M.set(k,[v,t]);return v}
 najvisje(x,z,s){const k=this.karta,c=1600,i0=x/c|0,j0=z/c|0,n=s/c;let m=-400;for(let j=j0;j<j0+n&&j<k.mh;j++)for(let i=i0;i<i0+n&&i<k.mw;i++){const v=k.mx[j*k.mw+i];if(v>m)m=v}return m}
 pripravi(){ // vnaprej izracunane najvisje tocke za vse velikosti
  const m=this.karta.meta.svet;this.S0=[m.x,m.z];this.pir=new Map();
  for(let s=6400;s>=NAJM;s/=2){const w=Math.ceil(this.karta.sirina/s),h=Math.ceil(this.karta.visina/s),a=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)a[j*w+i]=this.najvisje(i*s,j*s,s);this.pir.set(s,[w,a])}
  let w=80,a=Float32Array.from(m.mx);for(let j=0;j<10;j++)for(let i=0;i<16;i++){const q=(j-m.z/VELIK)*80+i-m.x/VELIK;a[q]=Math.max(a[q],this.najvisje(i*VELIK,j*VELIK,VELIK))}
  for(let s=VELIK;s<=KOREN;s*=2){this.pir.set(s,[w,a]);if(s===KOREN)break;const W=w/2,b=new Float32Array(W*W).fill(-400);for(let j=0;j<w;j++)for(let i=0;i<w;i++){const q=(j>>1)*W+(i>>1);b[q]=Math.max(b[q],a[j*w+i])}w=W;a=b}}
 // vodoravni koti, ki jih kamera vidi (od, do); null = vsi (pogled navzdol ali navzgor)
 okno(kam){const m=this.m4.elements,v=this.v3||=new THREE.Vector3(),w=Math.abs(m[7]);this.vid=null;if(!(Math.abs(m[4])<=w*1.02&&Math.abs(m[5])<=w*1.02)){const q=kam.matrixWorld.elements,s=Math.atan2(-q[10],-q[8]);let a=9,b=-9;for(let i=0;i<4;i++){v.set(i&1?1:-1,i&2?1:-1,.5).applyMatrix4(kam.projectionMatrixInverse).transformDirection(kam.matrixWorld);let d=Math.atan2(v.z,v.x)-s;d=Math.atan2(Math.sin(d),Math.cos(d));a=Math.min(a,d);b=Math.max(b,d)}if(b-a<2.9)this.vid=[s+a,s+b]}
  const NS=this.izS,f=2*Math.PI/NS;let o=0,n=NS;if(this.vid&&!this.vseM){/* valovi premaknejo tocke mreze, zato je ob velikem morju rob sirsi */const r=.2+Math.min(this.hs>9?.8:.42,(this.hs||0)*(this.hs>9?.065:.1))+(this.U.kam.value.y<4?.25:0);o=Math.floor((this.vid[0]-r)/f);n=Math.min(NS,Math.ceil((this.vid[1]+r)/f)-o);o=n===NS?0:((o%NS)+NS)%NS}for(const g of[this.izM,this.maska.geometry])g.setDrawRange(o*g.izN,n*g.izN)}
 // ali je izsek od kota a do b (z robom r) v pogledu
 vidi(a,b,r){if(!this.vid||this.vseM)return true;const[p,q]=this.vid,c=(a+b)/2,d=(p+q)/2,e=Math.atan2(Math.sin(c-d),Math.cos(c-d));return Math.abs(e)<(b-a)/2+(q-p)/2+r}
 // najvisja tocka v pravokotniku (mreza 1600 m)
 vrh(x0,z0,x1,z1){const s=1600,[w,a]=this.pir.get(s),h=a.length/w;let m=-400;for(let j=Math.max(0,Math.floor(z0/s)),J=Math.min(h-1,Math.floor(z1/s));j<=J;j++)for(let i=Math.max(0,Math.floor(x0/s)),I=Math.min(w-1,Math.floor(x1/s));i<=I;i++){const v=a[j*w+i];if(v>m)m=v}return m}
 osvezi(kam,kx,ky,kz,t){const U=this.U;U.kam.value.set(kx,ky,kz);U.kA.value.set(kx,kz);U.kM.value.set(kx%480,kz%480);U.kP.value.set(kx-Math.floor(kx/4096)*4096,kz-Math.floor(kz/4096)*4096);U.cas.value=t;
  this.m4.multiplyMatrices(kam.projectionMatrix,kam.matrixWorldInverse);this.fr.setFromProjectionMatrix(this.m4);this.okno(kam);const q=kam.matrixWorld.elements,l=Math.hypot(q[8],q[10])||1;U.naprej.value.set(-q[8]/l,0,-q[10]/l);U.obr.value.copy(this.m4).invert();
  this.pvT=(this.pvT||0)+1;this.pvN=0;let n=0;const A=this.A.array,B=this.B.array,K=this.K,W=this.karta.sirina,H=this.karta.visina;
  const[X0,Z0]=this.S0,obisci=(x,z,s,m0)=>{let mx=m0;const nt=x>=0&&z>=0&&x<W&&z<H;if(s>=VELIK){const[w,a]=this.pir.get(s);mx=a[((z-Z0)/s)*w+(x-X0)/s]}else if(s>=NAJM){const[w,a]=this.pir.get(s);mx=a[(z/s)*w+x/s]}if(mx<=0)return;if(Math.hypot(x+s/2-CX,z+s/2-CZ)-s*.71>492000)return;
   const cx=x+s/2-kx,cz=z+s/2-kz,r2=cx*cx+cz*cz;this.kr.center.set(cx,mx/2-ky-r2/14860000,cz);this.kr.radius=Math.hypot(s*.7072,mx/2)+s*s/14860000+s*.02;
   if(!this.fr.intersectsSphere(this.kr))return;
   const dx=Math.max(Math.abs(cx)-s/2,0),dz=Math.max(Math.abs(cz)-s/2,0);
   {const za=Math.hypot(dx,dz)-Math.sqrt(14860000*Math.max(1,ky));if(za>0&&mx<za*za/14860000)return} // za obzorjem
   if((s>VELIK||(nt&&s>NAJM/this.maN)||(s>400/this.maN&&this.karta.krS.some(b=>b.plast>=0&&x<b.x+5120&&z<b.z+5120&&x+s>b.x&&z+s>b.z)))&&Math.hypot(dx,dz,ky)<K*s){const p=s/2;obisci(x,z,p,mx);obisci(x+p,z,p,mx);obisci(x,z+p,p,mx);obisci(x+p,z+p,p,mx);return}
   if(s<=1600&&nt&&this.podVodo(x,z,s))return;
   if(n<1024){const o=Q[n]||(Q[n]={});o.x=x;o.z=z;o.s=s;o.d=Math.hypot(dx,dz)*1e3+Math.hypot(cx,cz);n++}};const Q=this.kosi||=[];
  // blizje najprej, da skriti deli ne porabljajo risanja
  const ko=[];for(let j=0;j<5;j++)for(let i=0;i<5;i++)ko.push([X0+i*KOREN,Z0+j*KOREN]);ko.sort((a,b)=>Math.hypot(a[0]+KOREN/2-kx,a[1]+KOREN/2-kz)-Math.hypot(b[0]+KOREN/2-kx,b[1]+KOREN/2-kz));for(const[x,z]of ko)obisci(x,z,KOREN);
  // vsi kosi od najblizjega do najdaljnega: graficna hribov, ki so skriti za blizjimi, potem ne barva
  {const L=this.kosR||=[];L.length=n;for(let i=0;i<n;i++)L[i]=Q[i];L.sort((a,b)=>a.d-b.d);for(let i=0;i<n;i++){const o=L[i];A[i*4]=o.x-kx;A[i*4+1]=o.z-kz;A[i*4+2]=o.s;B[i*2]=o.x;B[i*2+1]=o.z}}
  this.g.instanceCount=n;for(const a of [this.A,this.B]){a.clearUpdateRanges();a.addUpdateRange(0,n*a.itemSize);a.needsUpdate=true}this.n=n}
}
