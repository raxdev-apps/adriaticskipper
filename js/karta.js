// Podatki karte: nalaganje, dekodiranje v delavcu (worker), bloki po potrebi, projekcija.
import {O} from './obmocje.js';
import {TEREN} from './marina.js';import {naRivi} from './rive.js';
const polF=new Float32Array(1),polU=new Uint32Array(polF.buffer),pol=v=>{polF[0]=v;const x=polU[0],s=(x>>>16)&0x8000,e=((x>>>23)&255)-112,m=x&0x7fffff;return e<=0?s:e>=31?s|0x7bff:s|(e<<10)|(m>>13)};
import * as THREE from './three.min.js';
export const BLOK=25600, POGLED_CELICA=100, CELICA=25;
const osnova=new URL('../map/',import.meta.url);

const delavecKoda=`
const LUT=new Uint16Array(65536),f=new Float32Array(1),u=new Uint32Array(f.buffer);
for(let v=0;v<65536;v++){f[0]=v/10-400;const x=u[0],s=(x>>>16)&0x8000,e=((x>>>23)&255)-112,m=x&0x7fffff;
 LUT[v]=e<=0?s:e>=31?s|0x7bff:s|(e<<10)|(m>>13)}
const VEK=new Map();
async function mat({id,buf}){const b=await createImageBitmap(new Blob([buf],{type:'image/webp'}),{colorSpaceConversion:'none'}),S=512,N=b.height/S|0,c=new OffscreenCanvas(S*2,S).getContext('2d',{willReadFrequently:true}),o=new Uint8Array(S*S*4*N);
 for(let n=0;n<N;n++){c.drawImage(b,0,n*S,S*2,S,0,0,S*2,S);const p=c.getImageData(0,0,S*2,S).data;let q=n*S*S*4;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=(y*S*2+x)*4;o[q++]=p[i];o[q++]=p[i+1];o[q++]=p[i+2];o[q++]=p[i+S*4]}}b.close();postMessage({id,o},[o.buffer])}
async function vek({id,buf,kljuc,j}){let D=VEK.get(kljuc);
 if(buf){const b=await createImageBitmap(new Blob([buf],{type:'image/webp'}),{colorSpaceConversion:'none',premultiplyAlpha:'none'}),c=new OffscreenCanvas(b.width,b.height).getContext('2d',{willReadFrequently:true});c.drawImage(b,0,0);b.close();const w0=c.canvas.width,h0=c.canvas.height;
  const p=c.getImageData(0,0,w0,h0).data;D=new Uint8Array(w0*h0*3);for(let i=0,o=0;i<p.length;i+=4){D[o++]=p[i];D[o++]=p[i+1];D[o++]=p[i+2]}VEK.set(kljuc,D);if(VEK.size>7)VEK.delete(VEK.keys().next().value)}
 if(!D){postMessage({id,manjka:true});return}
 const v=new DataView(D.buffer),gl=k=>[v.getUint32(8+j*36+k*12,true),v.getUint32(12+j*36+k*12,true),v.getUint32(16+j*36+k*12,true)],out={id},tr=[];
 {const[o,l,n]=gl(0);out.nb=n;if(n){const b=out.b=D.slice(o,o+l);tr.push(b.buffer)}}
 {const[o0,l,n]=gl(1);if(n){let o=o0,nv=0,ps=0;const R=[],M=new Uint32Array(n);for(let q=0;q<n;q++){const c=D[o],t=D[o+1],V=D[o+6];let x0=1e9,x1=0,z0=1e9,z1=0;for(let i=0;i<c;i++){const x=v.getUint16(o+7+i*4,true),z=v.getUint16(o+9+i*4,true);if(x<x0)x0=x;if(x>x1)x1=x;if(z<z0)z0=z;if(z>z1)z1=z}if(V>1)ps++;R.push([V>1?1e12:(x1-x0)*(z1-z0),o]);nv+=V===15?c*3:c*6+t*3;o+=7+c*4+t*3}R.sort((a,b)=>b[0]-a[0]);
  const P=new Uint16Array(nv*4),A=new Uint8Array(nv*4),U=new Uint16Array(nv*2);let k=0;
  const dod=(x,y,z,a,b,w,vr,u,h)=>{P[k*4]=(x+500)*10+.5;P[k*4+1]=(y+10)*20+.5;P[k*4+2]=(z+500)*10+.5;A[k*4]=127.5+127.5*a;A[k*4+1]=127.5+127.5*b;A[k*4+2]=w;A[k*4+3]=vr;U[k*2]=(u+500)*10+.5;U[k*2+1]=(h+500)*10+.5;k++};
  for(let q=0;q<n;q++){M[q]=k;o=R[q][1];const c=D[o],t=D[o+1],os=v.getInt16(o+2,true)/10,h=v.getUint16(o+4,true)/10,vr=D[o+6];o+=7;const X=[],Z=[];
   for(let i=0;i<c;i++,o+=4){X.push(v.getUint16(o,true)/10-500);Z.push(v.getUint16(o+2,true)/10-500)}
   const T=os+h,d=vr>15?os-.3:os-3.5;let ar=0;
   if(vr===15){let mx=0,mz=0;for(let i=0;i<c;i++){mx+=X[i]/c;mz+=Z[i]/c}for(let i=0;i<c;i++){const m=(i+1)%c,ex=(X[i]+X[m])/2-mx,ez=(Z[i]+Z[m])/2-mz,L=Math.hypot(ex,ez)||1;dod(X[i],os,Z[i],ex/L,ez/L,0,vr,0,0);dod(X[m],os,Z[m],ex/L,ez/L,0,vr,1,0);dod(mx,T,mz,ex/L,ez/L,0,vr,.5,h)}o+=t*3;continue}
   for(let i=0;i<c;i++){const m=(i+1)%c;ar+=X[i]*Z[m]-X[m]*Z[i]}const sg=ar>0?1:-1,id=Math.round(Math.abs(X[0]*7+Z[0]*13))%120;
   for(let i=0,u=0;i<c;i++){const m=(i+1)%c,dx=X[m]-X[i],dz=Z[m]-Z[i],L=Math.hypot(dx,dz)||1,a=dz/L*sg,b=-dx/L*sg;
    dod(X[i],d,Z[i],a,b,id,vr,u,-3.5);dod(X[m],d,Z[m],a,b,id,vr,u+L,-3.5);dod(X[m],T,Z[m],a,b,id,vr,u+L,h);dod(X[i],d,Z[i],a,b,id,vr,u,-3.5);dod(X[m],T,Z[m],a,b,id,vr,u+L,h);dod(X[i],T,Z[i],a,b,id,vr,u,h);u+=L}
   for(let i=0;i<t*3;i++){const m=D[o++];dod(X[m],T,Z[m],0,0,255,vr,X[m],Z[m])}}
  for(let q=0;q<n;q++)M[q]=q<n-1?M[q+1]:k;out.pM=M;out.pS=ps;out.pP=P;out.pA=A;out.pU=U;tr.push(P.buffer,A.buffer,U.buffer)}}
 {const[o0,l,n]=gl(2);if(n){let o=o0,nt=0,ns=0;const cR=out.cR=[0,0,0];for(let q=0;q<n;q++){const c=D[o],r=D[o+2];nt+=c;ns+=c-1;if(r>3)cR[0]=ns*6;if(r>1)cR[1]=ns*6;cR[2]=ns*6;o+=3+c*4}
  const P=new Float32Array(nt*4),N=new Float32Array(nt*6),I=new Uint32Array(ns*6);let k=0,e=0;o=o0;
  for(let q=0;q<n;q++){const c=D[o],w=D[o+1]/20,r=D[o+2];o+=3;const X=[],Z=[];for(let i=0;i<c;i++,o+=4){X.push(v.getUint16(o,true)/10-500);Z.push(v.getUint16(o+2,true)/10-500)}
   for(let i=0;i<c;i++){let dx=0,dz=0;const a=Math.max(0,i-1),b=Math.min(c-1,i+1);dx=X[b]-X[a];dz=Z[b]-Z[a];const L=Math.hypot(dx,dz)||1;
    for(const s of[-1,1]){P[k*2]=X[i];P[k*2+1]=Z[i];N[k*3]=-dz/L*s*w;N[k*3+1]=dx/L*s*w;N[k*3+2]=r*2+(s>0?1:0);k++}
    if(i<c-1){const z=k-2;I[e++]=z;I[e++]=z+1;I[e++]=z+2;I[e++]=z+1;I[e++]=z+3;I[e++]=z+2}}}
  out.cP=P;out.cN=N;out.cI=I;tr.push(P.buffer,N.buffer,I.buffer)}}
 postMessage(out,tr)}
onmessage=async({data})=>{const{id,buf,rob,cel,pregled}=data;try{if(data.vek)return await vek(data);if(data.jeSat){const S=data.sat,b=await createImageBitmap(new Blob([buf],{type:'image/webp'}),{colorSpaceConversion:'none'}),w=S||b.width,h=S||b.height,c=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true});c.imageSmoothingQuality='high';c.drawImage(b,0,0,w,h);b.close();const o=new Uint8Array(c.getImageData(0,0,w,h).data.buffer);return postMessage({id,o,w,h},[o.buffer])}if(data.mat)return await mat(data);
 const b=await createImageBitmap(new Blob([buf],{type:'image/webp'}),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
 const W=b.width,H=b.height,c=new OffscreenCanvas(W,H).getContext('2d',{willReadFrequently:true});c.drawImage(b,0,0);b.close();
 const p=c.getImageData(0,0,W,H).data,V=new Uint16Array(W*H),Bp=new Uint8Array(W*H);
 for(let i=0,j=0;i<V.length;i++,j+=4){V[i]=p[j]<<8|p[j+1];Bp[i]=p[j+2]}
 const w=W-2*rob,h=H-2*rob,hf=new Uint16Array(w*h),n=new Uint8Array(w*h*4),pk=new Uint8Array(w*h*4),k=1/(20*cel);
 for(let y=0,o=0;y<h;y++)for(let x=0;x<w;x++,o++){
  const X=x+rob,Y=y+rob,i=Y*W+X,l=X?i-1:i,r=X<W-1?i+1:i,t=Y?i-W:i,d=Y<H-1?i+W:i;
  hf[o]=LUT[V[i]];const a=(V[l]-V[r])*k,g=(V[t]-V[d])*k,q=1/Math.sqrt(a*a+g*g+1);
  const kr=(V[l]+V[r]+V[t]+V[d]-4*V[i])*k*2;
  n[o*4]=127.5+127.5*a*q;n[o*4+1]=127.5+127.5*g*q;n[o*4+2]=Math.max(0,Math.min(255,150-kr*110));n[o*4+3]=255;
  const B=Bp[i];if(B===230){pk[o*4+1]=pk[o*4+2]=255}else if(B===220)pk[o*4+3]=255;else{pk[o*4]=(B/36|0)*51;pk[o*4+1]=((B/6|0)%6)*51;pk[o*4+2]=B%6*51}}
 postMessage({id,w,h,hf,n,pk,V,W},[hf.buffer,n.buffer,pk.buffer,V.buffer])}catch(e){postMessage({id,napaka:String(e)})}}`;

// prenos velikih datotek se zacne takoj, se pred graficnim cipom (med nalaganjem)
const PRED=new Map();export const prednalozi=()=>{for(const f of['karta.json','pregled.webp','svet.webp']){const p=fetch(new URL((f==='svet.webp'?'':O.mapa)+f,osnova)).then(r=>{if(!r.ok)throw new Error(f);return r.arrayBuffer()});p.catch(()=>{});PRED.set(f,p)}};
export class Karta{
  constructor(steviloPlasti=6,rend,G={}){this.satV=G.sat||1024;this.satN=G.satN||3;this.rend=rend;rend.getContext().getExtension('EXT_color_buffer_half_float');rend.getContext().getExtension('EXT_color_buffer_float');this.plasti=steviloPlasti;this.caka=new Map();this.st=0;this.bajti=0;this.opr=[];
    this.del=new Worker(URL.createObjectURL(new Blob([delavecKoda],{type:'text/javascript'})));
    this.del.onmessage=({data})=>{const c=this.caka.get(data.id);this.caka.delete(data.id);data.napaka?c[1](new Error(data.napaka)):c[0](data)}}
  // vec sosednjih datotek karte je v enem paketu zN.webp (tools/zdruzi.py); zadnjih nekaj paketov ostane v pomnilniku
  async izPaketa([n,o,d]){const Q=this.pak||=new Map();let p=Q.get(n);if(p)Q.delete(n);else{p=this.beri('z'+n+'.webp');p.catch(()=>Q.delete(n))}Q.set(n,p);while(Q.size>8)Q.delete(Q.keys().next().value);return(await p).slice(o,o+d)}
  async beri(ime,napredek){const g=PRED.get(ime);if(g){PRED.delete(ime);try{const b=await g;this.bajti+=b.byteLength;napredek?.(b.byteLength);return b}catch{}}const pk=this.meta?.paket?.[ime.replace('.webp','')];if(pk)return this.izPaketa(pk);const r=await fetch(new URL((/^(svet\.|mat4\.|satsvet\.|zk|ljudje)/.test(ime)?'':O.mapa)+ime,osnova));if(!r.ok)throw new Error(ime+' '+r.status);
    if(!napredek||!r.body){const b=await r.arrayBuffer();this.bajti+=b.byteLength;return b}
    const k=[],br=r.body.getReader();let n=0;for(;;){const{done,value}=await br.read();if(done)break;k.push(value);n+=value.length;napredek(n)}
    this.bajti+=n;const o=new Uint8Array(n);let q=0;for(const x of k){o.set(x,q);q+=x.length}return o.buffer}
  vek(kljuc,j,buf){const id=++this.st;return new Promise((a,b)=>{this.caka.set(id,[a,b]);this.del.postMessage({vek:1,id,kljuc,j,buf},buf?[buf]:[])})}
  dekodiraj(buf,rob,cel,pregled){const id=++this.st;return new Promise((a,b)=>{this.caka.set(id,[a,b]);this.del.postMessage({id,buf,rob,cel,pregled},[buf])})}
  async zacni(napredek){
    const m=this.meta=JSON.parse(new TextDecoder().decode(await this.beri('karta.json')));
    const vs=m.pregled+m.svet.b;let n1=0,n2=0;const[b1,b2]=await Promise.all([this.beri('pregled.webp',n=>napredek(((n1=n)+n2)/vs)),this.beri('svet.webp',n=>napredek(((n2=n)+n1)/vs))]);
    const[d,sv]=await Promise.all([this.dekodiraj(b1,0,100,true),this.dekodiraj(b2,0,m.svet.c,true)]);
    this.V=d.V;this.vw=d.w;this.vh=d.h;this.mx=m.mx;this.mw=128;this.mh=80;this.sirina=(d.w-1)*100;this.visina=(d.h-1)*100;
    this.Vs=sv.V;const t=(T,niz,f,tip,d_=d)=>{const x=new T(niz,d_.w,d_.h,f,tip);x.magFilter=x.minFilter=THREE.LinearFilter;x.needsUpdate=true;return x};
    this.hP=t(THREE.DataTexture,d.hf,THREE.RedFormat,THREE.HalfFloatType);
    this.nP=t(THREE.DataTexture,d.n,THREE.RGBAFormat,THREE.UnsignedByteType);this.nP.minFilter=THREE.LinearMipmapLinearFilter;this.nP.generateMipmaps=true;
    this.cP=t(THREE.DataTexture,d.pk,THREE.RGBAFormat,THREE.UnsignedByteType);this.cP.minFilter=THREE.LinearMipmapLinearFilter;this.cP.generateMipmaps=true;
    this.hS=t(THREE.DataTexture,sv.hf,THREE.RedFormat,THREE.HalfFloatType,sv);this.hS.unpackAlignment=1;{const q=new Uint8Array(sv.n.length*2);q.set(sv.n);q.set(sv.pk,sv.n.length);const x=this.sS=new THREE.DataArrayTexture(q,sv.w,sv.h,2);x.format=THREE.RGBAFormat;x.type=THREE.UnsignedByteType;x.magFilter=THREE.LinearFilter;x.minFilter=THREE.LinearMipmapLinearFilter;x.generateMipmaps=true;x.needsUpdate=true}
    const S=m.nb+1,P=this.plasti;this.S=S;
    const sk=(P)=>{const q=[new THREE.DataArrayTexture(null,S,S,P),new THREE.DataArrayTexture(null,S,S,P),new THREE.DataArrayTexture(null,S,S,P)];q[0].format=THREE.RedFormat;q[0].type=THREE.HalfFloatType;
      q.forEach((x,i)=>{x.magFilter=x.minFilter=THREE.LinearFilter;x.unpackAlignment=1;if(i){x.format=THREE.RGBAFormat;x.minFilter=THREE.LinearMipmapLinearFilter;x.generateMipmaps=true}x.source.dataReady=false;x.needsUpdate=true;this.rend.initTexture(x)});return q};
    {const q=new THREE.DataArrayTexture(null,this.satV,this.satV,this.satN);q.format=THREE.RGBAFormat;q.magFilter=THREE.LinearFilter;q.minFilter=THREE.LinearMipmapLinearFilter;q.generateMipmaps=true;q.anisotropy=4;q.unpackAlignment=1;q.source.dataReady=false;q.needsUpdate=true;this.rend.initTexture(q);this.satD=q;const e=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat,THREE.UnsignedByteType);e.needsUpdate=true;this.satPr=e;
     this.blokA=Array.from({length:m.bx*m.by},()=>new THREE.Vector2(-1,0));this.satL=new Map((m.sat||[]).map(([i,j])=>[j*m.bx+i,{i,j,plast:-1,nalaga:false,d:1e9}]));this.satPr0=[...Array(this.satN).keys()]}
    [this.hD,this.nD,this.cD]=sk(P);[this.hK,this.nK,this.cK]=sk(3);this.hP.unpackAlignment=1;
    this.kraj=[0,1,2].map(()=>new THREE.Vector4(-1e6,-1e6,0,0));this.krS=m.kraji.map(([ime,x,z],n)=>({n,x,z,plast:-1,nalaga:false}));this.krP=[0,1,2];
    this.blok=Array.from({length:m.bx*m.by},()=>new THREE.Vector2(-1,0));
    this.stanje=new Map(m.blocks.map(([i,j])=>[j*m.bx+i,{i,j,plast:-1,nalaga:false}]));
    this.prosto=[...Array(P).keys()];this.vTeku=0}
  // izbere najblizje bloke, nalaga najvec 2 hkrati, daljne odstrani
  // fotografski materiali: po prvi sliki, plast za plastjo
  async nalozTeksture(U,rend){const d=await(async b=>{const id=++this.st;return new Promise((a,c)=>{this.caka.set(id,[a,c]);this.del.postMessage({mat:1,id,buf:b},[b])})})(await this.beri('mat4.webp')),S=512,NP=d.o.length/(S*S*4),gl=rend.getContext();
    const t=new THREE.DataArrayTexture(d.o,S,S,NP);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;for(let n=0;n<NP;n++){await this.naslednja();t.addLayerUpdate(n);t.needsUpdate=true;/* pomanjsave sele pri zadnji plasti; generateMipmaps mora ostati ves cas true, ker Three ob menjavi naredi novo teksturo in vse plasti razen zadnje ostanejo crne */if(n<NP-1)gl.generateMipmap=()=>{};try{rend.initTexture(t)}finally{delete gl.generateMipmap}}U.mt.value=t;await this.naslednja();
    const f=()=>{U.mF.value=this.hitro?1:Math.min(1,U.mF.value+.03);if(U.mF.value<1)this.naslednja().then(f)};f()}
  // stiri na menjavo: vpis v teksturo, iz katere graficna se prepisuje, ustavi celo sliko
  pomozna(visine,S=this.S){this.pomI=((this.pomI||0)+1)%4;const k=(visine?'pR':S!==this.S?'pS':'pA')+(S!==this.S?this.pomI&1:this.pomI);if(!this[k]){const gl=this.rend.getContext(),T=this[k]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,T);gl.texStorage2D(gl.TEXTURE_2D,visine?1:Math.floor(Math.log2(S))+1,visine?gl.R16F:gl.RGBA8,S,S)}return this[k]}
  // pravi satelitski posnetki (Sentinel-2): pregled obmocja in svet po prvi sliki, bloki 25,6 km po potrebi
  satDek(buf,sat){const id=++this.st;return new Promise((a,b)=>{this.caka.set(id,[a,b]);this.del.postMessage({id,buf,sat:sat||0,jeSat:1},[buf])})}
  async nalozSatelit(U,rend){const n=async(ime,k)=>{const d=await this.satDek(await this.beri(ime)),t=new THREE.DataTexture(d.o,d.w,d.h,THREE.RGBAFormat,THREE.UnsignedByteType);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;await this.naslednja('satelit');rend.initTexture(t);U[k].value=t};
    await n('satp.webp','satP');await n('satsvet.webp','satS');const f=()=>{U.satF.value=this.hitro?1:Math.min(1,U.satF.value+.04);if(U.satF.value<1)this.naslednja().then(f)};f();this.satOn=true}
  async nalozSat(k,b,p){b.nalaga=true;this.satT=(this.satT||0)+1;try{const d=await this.satDek(await this.beri(`a${b.i}_${b.j}.webp`),this.satV);await this.plastNa(this.satD,p,d.o,'satelit',this.satV);b.plast=p;this.blokA[k].set(p,0)}catch(e){console.warn('satelit',k,e);this.satPr0.push(p);await new Promise(r=>setTimeout(r,4000))}b.nalaga=false;this.satT--}
  satKorak(x,z,y,dt){const L=[];for(const[k,b]of this.satL){const dx=Math.max(b.i*BLOK-x,0,x-(b.i+1)*BLOK),dz=Math.max(b.j*BLOK-z,0,z-(b.j+1)*BLOK);b.d=Math.hypot(dx,dz,y*.5);if(b.d<26000&&y<34000)L.push(k);if(b.plast>=0&&this.blokA[k].y<1)this.blokA[k].y=this.hitro?1:Math.min(1,this.blokA[k].y+dt*1.2)}
    L.sort((a,b)=>this.satL.get(a).d-this.satL.get(b).d);L.length=Math.min(L.length,this.satN);const M=new Set(L);
    for(const k of L){const b=this.satL.get(k);if(b.plast>=0||b.nalaga||this.satT>0||this.vTeku>0)continue;if(!this.satPr0.length){let q=-1,dm=-1;for(const[n,c]of this.satL)if(c.plast>=0&&!M.has(n)&&c.d>dm){dm=c.d;q=n}if(q<0)break;const c=this.satL.get(q);this.satPr0.push(c.plast);c.plast=-1;this.blokA[q].set(-1,0)}this.nalozSat(k,b,this.satPr0.pop())}
    this.satC=L.some(k=>this.satL.get(k).plast<0)}
  get mirna(){return!this.vTeku&&!this.opr.length&&!this.satT&&!(this.satOn&&this.satC)}
  // en prazen prenos v vsako polje med nalaganjem, da se pomnilnik ne pripravlja med plovbo
  async ogrej(){const n=this.S*this.S,v=new Uint16Array(n),b=new Uint8Array(n*4),L=[[this.hD,v],[this.nD,b],[this.cD,b],[this.hK,v],[this.nK,b],[this.cK,b]].map(([t,q])=>()=>this.plastNa(t,0,q,'ogrevanje'));for(const f of L){let k=false;const o=f().then(()=>k=true);while(!k){this.opr.length&&this.opr.shift()();await new Promise(r=>setTimeout(r,0))}await o}this.rend.getContext().finish()}
  // majhne teksture v krogu: vsak trak podatkov gre v svojo, ki je graficna ze dolgo ne uporablja. Vpis v teksturo, ki je se v delu, je ustavil sliko (zatiki 'prenos')
  trak(gl,visine,S,vr){const k='tr'+(visine?'v':'b')+S,R=this[k]||(this[k]={i:0,L:[]});R.i=(R.i+1)%14;let T=R.L[R.i];gl.activeTexture(gl.TEXTURE0);if(!T){T=R.L[R.i]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,T);gl.texStorage2D(gl.TEXTURE_2D,1,visine?gl.R16F:gl.RGBA8,S,vr)}else gl.bindTexture(gl.TEXTURE_2D,T);return T}
  // Prenos plasti brez cakanja: najprej v majhno pomozno teksturo, nato jo graficna sama prepise v polje.
  // (Neposreden vpis v polje, ki se ravno rise, na telefonih prisili gonilnik v kopijo celega polja.)
  plastNa(...a){const p=(this.vrsta||Promise.resolve()).then(()=>this.plastNa1(...a));this.vrsta=p.catch(()=>{});return p} // en prenos naenkrat: pomozna tekstura je skupna
  async plastNa1(t,plast,data,ime,S=this.S){const gl=this.rend.getContext(),visine=data instanceof Uint16Array,cilj=this.rend.properties.get(t).__webglTexture;await this.naslednja(ime+' prenos');
    const T=this.pomozna(visine,S);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T);gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,null);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);for(const q of['UNPACK_ROW_LENGTH','UNPACK_SKIP_ROWS','UNPACK_SKIP_PIXELS'])gl.pixelStorei(gl[q],0);
    const vr=43,DE=Math.ceil(S/vr),TF=gl.createFramebuffer();let tr=!this.neposredno&&!(this.brezTr||={})[visine];for(let d=0;d<DE;d++){const v=Math.min(vr,S-d*vr),D=data.subarray(d*vr*S*(visine?1:4),(d*vr+v)*S*(visine?1:4));if(d){await this.naslednja(ime+' prenos');gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
    if(tr){const R=this.trak(gl,visine,S,vr);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,S,v,visine?gl.RED:gl.RGBA,visine?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,D);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,TF);gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,R,0);
     if(d===0&&gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){tr=false;this.brezTr[visine]=true}gl.bindTexture(gl.TEXTURE_2D,T);if(tr)gl.copyTexSubImage2D(gl.TEXTURE_2D,0,0,d*vr,0,0,S,v);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null)}
    if(!tr)gl.texSubImage2D(gl.TEXTURE_2D,0,0,d*vr,S,v,visine?gl.RED:gl.RGBA,visine?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,D);this.rend.resetState();this.odmor=1}gl.deleteFramebuffer(TF);
    await this.naslednja(ime+' prepis');const F=gl.createFramebuffer();gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F);gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,T,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,cilj);
    if(!this.neposredno&&((this.fbOk||={})[(visine?'v':'b')+S]??=gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE)){const CE=S>1100?7:4,/* manj prepisov: vsak zase lahko ustavi sliko, ker se polje medtem rise */cv=S/CE|0;for(let d=0;d<CE;d++){if(d){this.rend.resetState();this.odmor=1;await this.naslednja(ime+' prepis');gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,cilj)}gl.copyTexSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,d*cv,plast,0,d*cv,S,d===CE-1?S-d*cv:cv)}}
    else{gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,plast,S,S,1,visine?gl.RED:gl.RGBA,visine?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,data)}
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);gl.deleteFramebuffer(F);this.rend.resetState();this.odmor=1;
    // nekateri racunalniki prepis tiho izgubijo: preberi nekaj tock nazaj (brez cakanja) in po potrebi vpisi neposredno
    if(visine&&ime!=='ogrevanje'&&!((this.dobrih||0)>=4&&!this.neposredno)){let ok=await this.preveri(gl,cilj,plast,data,S,ime);if(ok)this.dobrih=(this.dobrih||0)+1;if(!ok){this.popravki=(this.popravki||0)+1;this.neposredno=true;await this.naslednja(ime+' popravek');gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,cilj);gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER,null);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);for(const q of['UNPACK_ROW_LENGTH','UNPACK_SKIP_ROWS','UNPACK_SKIP_PIXELS','UNPACK_IMAGE_HEIGHT','UNPACK_SKIP_IMAGES'])gl.pixelStorei(gl[q],0);
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,plast,S,S,1,gl.RED,gl.HALF_FLOAT,data);this.rend.resetState();this.odmor=1;ok=await this.preveri(gl,cilj,plast,data,S,ime);if(!ok)throw new Error('plast visin je prazna')}}
    if(!visine){ // pomanjsave nastanejo v pomozni teksturi, ki je ne rise nihce; v polje gredo z enakim prepisom kot slika (risanje v polje samo je ustavilo sliko)
      await this.naslednja(ime+' pomanjsave');gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T);gl.generateMipmap(gl.TEXTURE_2D);this.rend.resetState();this.odmor=1;
      const A=gl.createFramebuffer(),N=Math.floor(Math.log2(S)),D=[];for(let n=1;n<=N;n++){const b=S>>n,c=n===1?(S>1100?5:3):1;for(let d=0;d<c;d++)D.push([n,b,d*(b/c|0),d===c-1?b-d*(b/c|0):b/c|0])}
      for(const[n,b,y,h]of D){if(n<4){await this.naslednja(ime+' prepis pomanjsav');gl.bindFramebuffer(gl.READ_FRAMEBUFFER,A);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D_ARRAY,cilj)}
        gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,T,n);gl.copyTexSubImage3D(gl.TEXTURE_2D_ARRAY,n,0,y,plast,0,y,b,h);if(n<3||n===N){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);this.rend.resetState();this.odmor=1}}
      gl.deleteFramebuffer(A)}}
  // rocno urejeni pristani: poglobljen vhod in nasuta riva
  uredi(d,b){for(const[x0,z0,x1,z1,h,rob]of TEREN){const W=d.W,w=W-2,I=(v,o)=>Math.max(1,Math.min(w,Math.round((v-o)/5+1)));if(x1<b.x||z1<b.z||x0>b.x+5120||z0>b.z+5120)continue;const a=I(x0-rob,b.x),c=I(x1+rob,b.x),e=I(z0-rob,b.z),f=I(z1+rob,b.z),V=d.V,H=(h+400)*10;
     for(let j=e;j<=f;j++)for(let i=a;i<=c;i++){const X=b.x+(i-1)*5,Z=b.z+(j-1)*5,q=Math.max(x0-X,X-x1,z0-Z,Z-z1),k=q<=0?1:rob?Math.max(0,1-q/rob):0,o=j*W+i;if(k<=0)continue;V[o]=Math.round(h<0?V[o]+(Math.min(V[o],H)-V[o])*k*k*(3-2*k):H);const p=((j-1)*w+i-1)*4;d.pk[p]=d.pk[p+1]=d.pk[p+2]=0;d.pk[p+3]=h>0?255:0}
     for(let j=Math.max(1,e-1);j<=Math.min(w,f+1);j++)for(let i=Math.max(1,a-1);i<=Math.min(w,c+1);i++){const o=j*W+i,p=(j-1)*w+i-1,k=1/100,A=(V[o-1]-V[o+1])*k,B=(V[o-W]-V[o+W])*k,q=1/Math.sqrt(A*A+B*B+1);d.hf[p]=pol(V[o]/10-400);d.n[p*4]=127.5+127.5*A*q;d.n[p*4+1]=127.5+127.5*B*q}}}
  // tocke z najvisjo vrednostjo v sestih pasovih; true, ce so v graficnem pomnilniku res zapisane
  async preveri(gl,cilj,plast,D,S,ime){const T=[];for(let p=0;p<6;p++){let m=0,o=-1;for(let i=(p*S*S/6|0),e=((p+1)*S*S/6|0);i<e;i+=7)if(D[i]<0x7c00&&D[i]>m){m=D[i];o=i}if(m>0x4000)T.push([o%S,o/S|0,Math.pow(2,(m>>10)-15)*(1+(m&1023)/1024)])}if(!T.length)return true;
    await this.naslednja(ime+' pregled');const F=gl.createFramebuffer(),B=gl.createBuffer();gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F);gl.framebufferTextureLayer(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,cilj,0,plast);const mo=gl.checkFramebufferStatus(gl.READ_FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;let f=null;
    if(mo){gl.bindBuffer(gl.PIXEL_PACK_BUFFER,B);gl.bufferData(gl.PIXEL_PACK_BUFFER,T.length*16,gl.STREAM_READ);T.forEach((t,i)=>gl.readPixels(t[0],t[1],1,1,gl.RGBA,gl.FLOAT,i*16));f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null)}
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);gl.deleteFramebuffer(F);this.rend.resetState();let ok=true;if(mo&&f){let n=0,s=0;do{await this.naslednja(ime+' pregled');s=gl.clientWaitSync(f,0,0)}while(s===gl.TIMEOUT_EXPIRED&&n++<240);if(s!==gl.TIMEOUT_EXPIRED&&s!==gl.WAIT_FAILED){const v=new Float32Array(T.length*4);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,B);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,v);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);ok=T.every((t,i)=>Math.abs(v[i*4]-t[2])<.6+t[2]*.01)}gl.deleteSync(f)}gl.deleteBuffer(B);this.rend.resetState();return ok}
  naslednja(ime='mesto'){return new Promise(r=>{const f=()=>{this.zadnjeOpr=ime;r()};f.s=ime==='mesto'||ime==='stavbe'?1:0;this.opr.push(f)})}
  // stavbe imajo prednost, ker se med plovbo vidijo prve; po 10 delih stavb pride na vrsto najvec 6 delov terena
  izvedi(){const O=this.opr;let i=O.findIndex(f=>f.s===1);if(i>=0&&(this.stS=(this.stS||0)+1)>10){const j=O.findIndex(f=>f.s===0);if(j<0||this.stS>16)this.stS=0;else i=j}if(i<0)i=0;O.splice(i,1)[0]()}
  posodobi(x,z,y,dt){if(this.satOn)this.satKorak(x,z,y,dt);this.zadnjeOpr='';if(this.hitro)this.odmor=0;/* kose poganja app.js */else if(this.odmor>0){this.odmor--;if(dt>.021&&(this.podalj||0)<3){this.podalj=(this.podalj||0)+1;this.odmor=dt>.030?3:2}}else if(this.opr.length){this.podalj=0;this.izvedi()}const zel=[];const doseg=y<20000?34000:0;
    for(const[k,b]of this.stanje){const dx=Math.max(b.i*BLOK-x,0,x-(b.i+1)*BLOK),dz=Math.max(b.j*BLOK-z,0,z-(b.j+1)*BLOK);b.d=Math.hypot(dx,dz,y*.5);if(b.d<doseg)zel.push(k);
      if(b.plast>=0&&this.blok[k].y<1)this.blok[k].y=this.hitro?1:Math.min(1,this.blok[k].y+dt*1.6)}
    zel.sort((a,b)=>this.stanje.get(a).d-this.stanje.get(b).d);zel.length=Math.min(zel.length,this.plasti);const M=new Set(zel);
    for(const k of zel){const b=this.stanje.get(k);if(b.plast>=0||b.nalaga||this.vTeku>=2)continue;
      if(!this.prosto.length){let q=-1,dm=-1;for(const[n,c]of this.stanje)if(c.plast>=0&&!M.has(n)&&c.d>dm){dm=c.d;q=n}
        if(q<0)break;const c=this.stanje.get(q);this.prosto.push(c.plast);c.plast=-1;c.V=null;this.blok[q].set(-1,0)}
      this.nalozi(k,b,this.prosto.pop())}
    // znani kraji (5 m): najblizji trije
    const kz=[];for(const b of this.krS){b.d=Math.hypot(Math.max(b.x-x,0,x-b.x-5120),Math.max(b.z-z,0,z-b.z-5120),y*.8);if(b.d<9000)kz.push(b);if(b.plast>=0){const v=this.kraj[b.plast];if(v.w<1)v.w=this.hitro?1:Math.min(1,v.w+dt*1.6)}}
    kz.sort((a,b)=>a.d-b.d);kz.length=Math.min(3,kz.length);
    for(const b of kz)if(b.plast<0&&!b.nalaga&&this.vTeku<2){if(!this.krP.length){const q=this.krS.filter(c=>c.plast>=0&&!kz.includes(c)).sort((a,b)=>b.d-a.d)[0];if(!q)break;this.krP.push(q.plast);this.kraj[q.plast].set(-1e6,-1e6,0,0);q.plast=-1;q.V=null}this.naloziKraj(b,this.krP.pop())}
    this.caka2=kz.some(b=>b.plast<0)||zel.some(k=>this.stanje.get(k).plast<0)}
  async nalozi(k,b,p){b.nalaga=true;this.vTeku++;
    try{const d=await this.dekodiraj(await this.beri(`b${b.i}_${b.j}.webp`),1,25,false);
      for(const[t,q]of[[this.hD,d.hf],[this.nD,d.n],[this.cD,d.pk]])await this.plastNa(t,p,q,'blok');
      await this.naslednja('karta konec');b.V=d.V;b.W=d.W;
      b.plast=p;this.blok[k].set(p,0)}
    catch(e){console.warn('blok',k,e);this.prosto.push(p);await new Promise(r=>setTimeout(r,4000))}
    b.nalaga=false;this.vTeku--}
  async naloziKraj(b,p){b.nalaga=true;this.vTeku++;
    try{const d=await this.dekodiraj(await this.beri(`k${b.n}.webp`),1,5,false);this.uredi(d,b);for(const[t,q]of[[this.hK,d.hf],[this.nK,d.n],[this.cK,d.pk]])await this.plastNa(t,p,q,'kraj');
      await this.naslednja('karta konec');b.V=d.V;b.W=d.W;b.plast=p;this.kraj[p].set(b.x,b.z,p,0)}
    catch(e){console.warn('kraj',e);this.krP.push(p);await new Promise(r=>setTimeout(r,4000))}b.nalaga=false;this.vTeku--}
  // visina terena / globina (m) za fiziko in kamero
  // pristan in njegov dovoz sta poglobljena: podatki o globini so ob rivah pregrobi in coln bi po nedolznem nasedel
  // velG: za velik coln zgodbe je dovolj globoka vsaka voda nad slabo polovico ugreza (globine ob obali so pregrobe)
  h(x,z){const R=naRivi(x,z);if(R!==null)return R;let v=this.hh(x,z);const g=this.globi,w=this.velG;if(w&&v<w[0]&&v>w[1])v=w[1];if(g&&v<-.10)for(const q of g)if(v>-q[3]&&Math.abs(x-q[0])<q[2]&&Math.abs(z-q[1])<q[2])v=-q[3];
    // dokler podrobna karta kraja se ni nalozena, je obala na grobi karti lahko 100 m iz prave lege: voda pred krajem ostane voda
    if(g&&v>=-.10&&v<6&&!this.fino(x,z))for(const q of g)if(Math.abs(x-q[0])<240&&Math.abs(z-q[1])<240)return-q[3];return v}
  // vhodi v marine, kraje in na crpalke: do 4 najblizje poglobljene ploskve za ugrez ug
  poglobi(T,x,z,ug,vel){const R=vel?820:440,d=Math.max(1.9,ug+(vel?1.7:.8)),L=[];for(const q of T){const e=Math.hypot(q.x-x,q.z-z);if(e<R*2.4)L.push([q.x,q.z,R,d,e])}L.sort((a,b)=>a[4]-b[4]);L.length=Math.min(4,L.length);this.globi=L.length?L:null;this.pris=L.length?L[0][4]<R*1.25:false;this.velG=vel?[-Math.max(1.1,ug*.45),-(ug+1.7)]:[-.35,-(ug+.55)]}
  hh(x,z){for(const b of this.krS)if(b.V&&x>b.x&&z>b.z&&x<b.x+5115&&z<b.z+5115)return this.iz(b.V,b.W,(x-b.x)/5+1,(z-b.z)/5+1);
    const bi=Math.floor(x/BLOK),bj=Math.floor(z/BLOK),b=bi>=0&&bi<this.meta.bx?this.stanje.get(bj*this.meta.bx+bi):null;if(b?.V)return this.iz(b.V,b.W,(x-bi*BLOK)/25+1,(z-bj*BLOK)/25+1);return this.h0(x,z)}
  fino(x,z){for(const b of this.krS)if(b.V&&x>b.x&&z>b.z&&x<b.x+5115&&z<b.z+5115)return true;const i=Math.floor(x/BLOK),j=Math.floor(z/BLOK);return i>=0&&i<this.meta.bx&&!!this.stanje.get(j*this.meta.bx+i)?.V}
  iz(V,W,u,v){const i=u|0,j=v|0,a=u-i,b=v-j,o=j*W+i;return((V[o]*(1-a)+V[o+1]*a)*(1-b)+(V[o+W]*(1-a)+V[o+W+1]*a)*b)/10-400}
  h0(x,z){if(x<0||z<0||x>this.sirina||z>this.visina){const m=this.meta.svet,u=Math.max(0,Math.min(m.n-1.01,(x-m.x)/m.c)),v=Math.max(0,Math.min(m.n-1.01,(z-m.z)/m.c));return this.iz(this.Vs,m.n,u,v)}
    const u=Math.max(0,Math.min(this.vw-1.001,x/100)),v=Math.max(0,Math.min(this.vh-1.001,z/100)),i=u|0,j=v|0,a=u-i,b=v-j,o=j*this.vw+i,V=this.V;
    return ((V[o]*(1-a)+V[o+1]*a)*(1-b)+(V[o+this.vw]*(1-a)+V[o+this.vw+1]*a)*b)/10-400}
  vXZ(lon,lat){const[e,n]=tm(lon,lat);return[e-this.meta.e0,this.meta.n1-n]}
  vLL(x,z){let e=x+this.meta.e0,n=this.meta.n1-z,lon=16.5+(e-500000)/81400,lat=n/111100;
    for(let i=0;i<5;i++){const[a,b]=tm(lon,lat);lon+=(e-a)/81400;lat+=(n-b)/111100}return[lon,lat]}
}
// HTRS96/TM (EPSG:3765): uradna hrvaska projekcija, GRS80, lon0=16.5, k=0.9999
export function tm(lon,lat){const a=6378137,f=1/298.257222101,k=.9999,e2=f*(2-f),r=Math.PI/180,p=lat*r,s=Math.sin(p),c=Math.cos(p),t=(s/c)**2,ep=e2/(1-e2),C=ep*c*c,A=(lon-16.5)*r*c,N=a/Math.sqrt(1-e2*s*s),e4=e2*e2,e6=e4*e2;
  const M=a*((1-e2/4-3*e4/64-5*e6/256)*p-(3*e2/8+3*e4/32+45*e6/1024)*Math.sin(2*p)+(15*e4/256+45*e6/1024)*Math.sin(4*p)-35*e6/3072*Math.sin(6*p));
  return[500000+k*N*(A+(1-t+C)*A**3/6+(5-18*t+t*t+72*C-58*ep)*A**5/120),k*(M+N*s/c*(A*A/2+(5-t+9*C+4*C*C)*A**4/24+(61-58*t+t*t+600*C-330*ep)*A**6/720))]}
