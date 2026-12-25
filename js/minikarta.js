// Mini karta: v istem krogu kot kompas in veter, premec je vedno zgoraj. Obala iz istih visin kot 3D svet, izracun po malem, da slika nikoli ne caka.
const N=208,ST=[420,840,1680,3400,7000],GL=[0,3,8,20,45,80,140],BA=[[158,220,222],[126,202,214],[92,180,203],[62,152,188],[42,124,168],[30,100,147],[21,78,122]];
const barva=(h,d,o)=>{let r,g,b;if(h>0){const u=Math.min(1,h/260);r=226-u*78;g=214-u*62;b=170-u*66;if(h>4){r-=14;g+=4;b-=22}}else{const D=-h;let k=1;while(k<6&&D>GL[k])k++;const u=Math.min(1,(D-GL[k-1])/(GL[k]-GL[k-1])),A=BA[k-1],C=BA[k];r=A[0]+(C[0]-A[0])*u;g=A[1]+(C[1]-A[1])*u;b=A[2]+(C[2]-A[2])*u}d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255};
export class MiniKarta{
 constructor(c,karta,nk,H){this.c=c;this.x=c.getContext('2d');this.k=karta;this.nk=nk;this.H=H;this.R=840;this.sl=null;this.ur=null;this.t=0;this.tS=9;this.seznam=[];this.W=0}
 *risi(cx,cz,R){const L=R*3.1,m=L/N,x0=cx-L/2,z0=cz-L/2,s=document.createElement('canvas');s.width=s.height=N;const x=s.getContext('2d'),im=x.createImageData(N,N),d=im.data;let t=performance.now();
  for(let j=0;j<N;j++){for(let i=0;i<N;i++){const X=x0+(i+.5)*m,Z=z0+(j+.5)*m;let h=this.k.hh(X,Z);
    // ob obali mehak prehod med kopnim in vodo
    const o=(j*N+i)*4;barva(h,d,o);if(h>-.9&&h<1.2){d[o]=252;d[o+1]=243;d[o+2]=214}}
    if(performance.now()-t>1.1){yield;t=performance.now()}}
  // dvakratno mehcanje 3 x 3: obala brez zobcev
  for(let k=0;k<2;k++){const q=d.slice();for(let j=1;j<N-1;j++){for(let i=1;i<N-1;i++){const o=(j*N+i)*4;for(let e=0;e<3;e++)d[o+e]=(q[o+e]*4+(q[o+e-4]+q[o+e+4]+q[o+e-N*4]+q[o+e+N*4])*2+q[o+e-N*4-4]+q[o+e-N*4+4]+q[o+e+N*4-4]+q[o+e+N*4+4])/16}if(performance.now()-t>1.1){yield;t=performance.now()}}}
  x.putImageData(im,0,0);this.sl={s,x0,z0,L,cx,cz,R}}
 // vsako sliko; b = stanje ladje, posp = pospesek casa
 korak(dt,b,posp){if(this.ur&&this.ur.next().done)this.ur=null;this.t+=dt;this.tS+=dt;if(this.t<.066)return;this.t=0;
  const v=Math.hypot(b.u,b.v)*Math.max(1,posp)*11,i=ST.indexOf(this.R);if(v>this.R&&i<ST.length-1)this.R=ST[i+1];else if(i>0&&v<ST[i-1]*.55&&(this.zmT=(this.zmT||0)+.066)>1.5){this.R=ST[i-1];this.zmT=0}else if(!(i>0&&v<ST[i-1]*.55))this.zmT=0;
  const q=this.sl;if(!this.ur&&(!q||q.R!==this.R||Math.hypot(b.x-q.cx,b.z-q.cz)>this.R*.42)){const n=Math.min(1,this.R*.35/(v/11*2+1)),V=Math.hypot(b.u,b.v)*posp*2.5*n;this.ur=this.risi(b.x+Math.sin(b.h)*Math.min(V,this.R*.3),b.z-Math.cos(b.h)*Math.min(V,this.R*.3),this.R)}
  if(this.tS>1){this.tS=0;this.seznam=this.H.znaki(b,this.R*1.1)}this.slika(b)}
 slika(b){const c=this.c,d=Math.min(3,devicePixelRatio||1),w=c.clientWidth;if(!w)return;if(c.width!==Math.round(w*d)){c.width=c.height=Math.round(w*d)}const x=this.x,r=w/2;
  if(this.Rp===undefined)this.Rp=this.R;this.Rp+=(this.R-this.Rp)*.22;const m=this.Rp/r,X=a=>(a-b.x)/m,Z=a=>(a-b.z)/m,sh=Math.sin(-b.h),ch=Math.cos(-b.h),rot=(a,e)=>{const u=X(a),t=Z(e);return[u*ch-t*sh,u*sh+t*ch]};
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,w);x.save();x.beginPath();x.arc(r,r,r-1,0,7);x.clip();x.fillStyle='#3a86ab';x.fillRect(0,0,w,w);x.translate(r,r);x.save();x.rotate(-b.h);const q=this.sl;if(q){x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(q.s,X(q.x0),Z(q.z0),q.L/m,q.L/m)}
  const M=this.H.obmocje?.();if(M){x.beginPath();x.arc(X(M.x),Z(M.z),M.R/m,0,7);x.fillStyle=M.gl?'rgba(255,186,40,.34)':'rgba(47,134,255,.3)';x.fill()}
  const tm=this.H.tema?.()||0;if(tm){x.fillStyle=`rgba(4,16,40,${tm})`;x.fillRect(-r*3,-r*3,r*6,r*6)}const T=this.nk.crta;if(T?.length){x.beginPath();x.moveTo(0,0);for(const p of T)x.lineTo(X(p[0]),Z(p[1]));x.lineCap=x.lineJoin='round';x.strokeStyle='rgba(90,20,90,.55)';x.lineWidth=5;x.stroke();x.strokeStyle='#ffa6ea';x.lineWidth=2.6;x.stroke()}x.restore();
  const na=(p,ro)=>{let[u,t]=rot(p.x,p.z);const D=Math.hypot(u,t),z=r-(ro||10);let rob=false;if(D>z){if(!ro)return null;u*=z/D;t*=z/D;rob=true}return[u,t,rob]};
  for(const p of this.seznam){const a=na(p);if(!a)continue;if(p.v==='r'){x.beginPath();x.arc(a[0],a[1],3.4,0,7);x.fillStyle=p.p?'rgba(255,255,255,.55)':'#fff';x.strokeStyle='#0d6f8c';x.lineWidth=1.6;x.fill();x.stroke()}else{const s=this.nk.zn[p.v],k=p.v==='G'?8:9;x.drawImage(s,a[0]-k,a[1]-k,2*k,2*k)}}
  // drugi colni: majhni trikotniki; policija in zasledovalci mocneje
  for(const s of this.H.ladje(b,this.Rp)){const a=na(s,s.pol?9:0);if(!a)continue;x.save();x.translate(a[0],a[1]);x.rotate(s.h-b.h);const k=s.pol?6.5:3.6;x.beginPath();x.moveTo(0,-k*1.4);x.lineTo(k*.85,k);x.lineTo(-k*.85,k);x.closePath();x.fillStyle=s.pol?s.b||'#e2372a':'#f2f6f8';x.strokeStyle=s.pol?'#fff':'rgba(10,34,52,.8)';x.lineWidth=s.pol?1.6:1;x.fill();x.stroke();x.restore()}
  const C=this.H.cilj();if(C){const a=na(C,11);if(a)this.H.znakC(x,a[0],a[1],C,a[2])}
  // moja ladja
  x.beginPath();x.moveTo(0,-9);x.lineTo(6.2,7);x.lineTo(0,3.6);x.lineTo(-6.2,7);x.closePath();x.fillStyle='#ff7a35';x.strokeStyle='#fff';x.lineWidth=2;x.lineJoin='round';x.shadowColor='rgba(5,28,46,.6)';x.shadowBlur=4;x.stroke();x.shadowBlur=0;x.fill();x.restore()}
}
