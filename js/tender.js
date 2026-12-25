// Gumenjak z jahte: kjer je pristan za jahto preplitev ali pretesen, ostane jahta na sidru, skiper pa gre na obalo z gumenjakom.
const PI=Math.PI,HY=Math.hypot;
// A = aplikacija, H = {K, LUKE, tu, h, ovira, shrani, kurz, pristani, eur}
export function tender(A,H){const MS=new Map(),C=25;let N=null,odlog=0;const s=()=>A.jad.s;
 // dovolj globoko in brez pomolov ali brega v krogu r
 const prosto=(x,z,g,r,rg)=>{if(H.h(x,z)>-g)return false;for(let i=0;i<12;i++){const a=x+Math.sin(i*PI/6)*r,b=z+Math.cos(i*PI/6)*r;if(H.h(a,b)>-rg||H.ovira(x,z,a,b,4))return false}return true};
 // od kraja po vodi navzven do prvega mesta, kjer se jahta varno zasidra; null = lahko pristane sama
 const isci=k=>{const L=H.LUKE[k],T=A.jad.T,g=(T.ug||1.2),M=A.karta,a=M.globi,b=M.velG;M.globi=M.velG=null;try{
   let pro=false;for(let r=0;r<=130&&!pro;r+=16)for(let i=0;i<(r?14:1);i++)if(prosto(L.x+Math.sin(i*.449)*r,L.z+Math.cos(i*.449)*r,g+1.6,Math.max(24,(T.od||8)+5),g+.5)){pro=true;break}
   // pomol, ob katerem je dovolj globoko in pred njim prostora za obracanje
   if(pro&&(T.od||8)<34&&(L.m||(A.jad.pris.P||[]).some(p=>{if(HY(p.x-L.x,p.z-L.z)>280||p.g<g+.8)return false;const a=Math.sin(p.s),b=-Math.cos(p.s);for(let f=6;f<T.od*2+14;f+=5)if(H.h(p.x+a*f,p.z+b*f)>-g-.4)return false;return true})))return null;
   const R=1900/C|0,W=2*R+1;let rez=null;const V=new Uint8Array(W*W),Q=[];let z0=[0,0];if(H.h(L.x,L.z)>-.5)iz:for(let r=1;r<8;r++)for(let i=0;i<16;i++){const x=Math.round(Math.sin(i*.3927)*r),z=Math.round(Math.cos(i*.3927)*r);if(H.h(L.x+x*C,L.z+z*C)<-.6){z0=[x,z];break iz}}
   Q.push([z0[0],z0[1],0]);V[(z0[1]+R)*W+z0[0]+R]=1;
   for(let q=0;q<Q.length;q++){const[i,j,d]=Q[q],x=L.x+i*C,z=L.z+j*C;if(d>5&&prosto(x,z,g+2.4,Math.max(55,(T.od||8)*2),g+1.4))return{x,z,d:d*C};if(!rez&&d>4&&(T.od||8)>=34&&prosto(x,z,g+1.6,Math.max(45,T.od*1.05),g+.6))rez={x,z,d:d*C};
    for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]]){const m=i+u,n=j+v;if(Math.abs(m)>R||Math.abs(n)>R)continue;const o=(n+R)*W+m+R;if(V[o])continue;V[o]=1;const X=L.x+m*C,Z=L.z+n*C;if(H.h(X,Z)>-.6||H.ovira(x,z,X,Z,1.2))continue;Q.push([m,n,d+1])}}
   return rez}finally{M.globi=a;M.velG=b}};
 const sidr=k=>{if(N||!A.jad.T.tend||!H.LUKE[k])return null;const c=A.jad.tip+k;if(!MS.has(c)){if(!A.jad.pris.mr?.size)return null;MS.set(c,isci(k))}return MS.get(c)};
 const poc=()=>{N=null;A.jad.sidrana(null)};
 // jahta spusti sidro, igralec sede v gumenjak
 const zacni=k=>{if(N)return;const b=s(),K=H.K(),Y={k,t:K.t,x:b.x,z:b.z,h:b.h,trup:b.trup,gor:b.gor,vdor:b.vdor,moc:b.moc},T=A.jad.T;A.ustavi();
  A.vm().prehod(()=>{if(N||H.tu())return;N=Y;odlog=performance.now()+4000;A.jad.sidrana(Y.t,Y.x,Y.z,Y.h);A.tip('gumenjak');const L=H.LUKE[k],a=Math.atan2(L.x-Y.x,-(L.z-Y.z));let o=null;for(const q of[1,-1,2,-2]){const u=Y.h+PI/2*Math.sign(q),r=(T.eb||1)*2.05+3.5+Math.abs(q)*2,x=Y.x+Math.sin(u)*r,z=Y.z-Math.cos(u)*r;if(H.h(x,z)<-1&&(!o||HY(x-L.x,z-L.z)<HY(o[0]-L.x,o[1]-L.z)-4))o=[x,z]}
   o||=[Y.x,Y.z];A.jad.postavi(o[0],o[1],(a+2*PI)%(2*PI));Object.assign(s(),{trup:100,u:1});A.poglej(a);H.kurz(k);A.pelji();A.sporoci('Jahta je na sidru. Z gumenjakom greš na obalo: '+H.LUKE[k].i+'.')})};
 // jahta je spet pod nogami, na istem mestu
 const vrni=()=>{const Y=N;if(!Y)return null;N=null;A.ustavi();A.jad.sidrana(null);A.tip(Y.t);A.jad.postavi(Y.x,Y.z,Y.h);Object.assign(s(),{u:0,trup:Y.trup,gor:Y.gor,vdor:Y.vdor,moc:Y.moc});A.poglej(Y.h);return Y};
 const nazaj=()=>{if(!N)return;A.ustavi();A.vm().prehod(()=>{const Y=vrni();if(Y){H.kurz(Y.k);H.shrani();A.sporoci('Spet si na jahti.')}})};
 // klice hud 4-krat na sekundo: ob pomolu se gumenjak sam priveze
 const korak=()=>{if(!N||H.tu())return;const L=H.LUKE[N.k],b=s(),d=HY(L.x-b.x,L.z-b.z);if(d<38||d<100&&!A.avto()&&HY(b.u,b.v)<1.2&&performance.now()>odlog){odlog=performance.now()+1500;const k=N.k;A.ustavi();b.u*=.3;A.vm().prehod(()=>{if(N&&vrni())H.pristani(k)})}};
 // v kraju: jahta stoji na sidru
 const zasidraj=k=>{const S=sidr(k),b=s();if(!S)return false;const L=H.LUKE[k];if(HY(b.x-L.x,b.z-L.z)<140||HY(b.x-S.x,b.z-S.z)>600){b.x=S.x;b.z=S.z}const w=A.svet.vt?.zd,a=w?Math.atan2(-w.x,w.z):b.h;b.h=b.hc=(a+2*PI)%(2*PI);b.u=b.v=b.r=0;const D=Math.max(2,-H.h(b.x,b.z)),q=A.jad.T.sid+D*2.6;Object.assign(A.jad.pris.sid,{st:2,t:9,D:D+1.2,L:Math.round((D+1.2)*5),Lc:(D+1.2)*3,drsi:0,F:0,x:b.x+Math.sin(b.h)*q,z:b.z-Math.cos(b.h)*q});return true};
 return{sidr,zacni,nazaj,korak,zasidraj,poc,vrni,get N(){return N},_ms:MS}}
