// Megla zgodbe: mreza 4 km cez cel Jadran. Nasa obala je pod rahlo meglo, tuja pod gosto. Plovba, kraji in svetilniki jo odgrnejo.
const W=128,H=203,C=4000;
export class Megla{
 constructor(k,ox,oz){this.k=k;this.ox=ox;this.oz=oz;this.b=new Uint8Array(W*H);const c=this.c=document.createElement('canvas');c.width=W;c.height=H;this.um=true;
  const M=[[13,45.85],[13.3,45.5],[13.1,45.1],[13.6,44.5],[14.5,43.9],[15.3,43.45],[15.9,42.95],[16.3,42.5],[17.6,42.2]].map(q=>k.vXZ(...q)),V=k.vXZ(18.5,42.62);
  // gosta megla: zahodno od sredine Jadrana, juzno od Lastova in vzhodno od Prevlake
  this.gost=(x,z)=>{if(x>V[0]&&z>V[1])return true;if(z>=M.at(-1)[1])return true;if(z<M[0][1])return x<M[0][0];let i=0;while(z>M[i+1][1])i++;const f=(z-M[i][1])/(M[i+1][1]-M[i][1]);return x<M[i][0]+(M[i+1][0]-M[i][0])*f};
  const zah=k.vXZ(12.9,45)[0];this.g=new Uint8Array(W*H);this.m=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=ox+(i+.5)*C,z=oz+(j+.5)*C,o=j*W+i;if(this.gost(x,z))this.g[o]=1;else if(x>zah&&k.h0(x,z)<-2)this.m.push(o)}}
 brisi(){this.b.fill(0);this.um=true}
 odkrij(x,z,R){const i0=(x-this.ox)/C,j0=(z-this.oz)/C,r=R/C;let n=0;for(let j=Math.max(0,Math.floor(j0-r));j<=Math.min(H-1,j0+r);j++)for(let i=Math.max(0,Math.floor(i0-r));i<=Math.min(W-1,i0+r);i++){const o=j*W+i;if(!this.b[o]&&Math.hypot(i+.5-i0,j+.5-j0)<=Math.max(r,.75)){this.b[o]=1;n++}}if(n)this.um=true;return n}
 je(x,z){const i=Math.floor((x-this.ox)/C),j=Math.floor((z-this.oz)/C);return i>=0&&j>=0&&i<W&&j<H&&!!this.b[j*W+i]}
 get delez(){let n=0;for(const o of this.m)n+=this.b[o];return n/this.m.length}
 zapis(){let s='';for(let i=0;i<W*H;i+=8){let v=0;for(let k=0;k<8;k++)v|=this.b[i+k]<<k;s+=String.fromCharCode(v)}return btoa(s.replace(/\0{1,255}/g,m=>'\0'+String.fromCharCode(m.length)))}
 preberi(t){this.brisi();try{const s=atob(t);let i=0;for(let q=0;q<s.length;q++){const v=s.charCodeAt(q);if(!v){i+=8*s.charCodeAt(++q);continue}for(let k=0;k<8;k++)this.b[i+k]=v>>k&1;i+=8}}catch{this.b.fill(0)}}
 // prosojnost v majhni sliki; zameglitev poskrbi, da ni vidnih kvadratov
 alfa(){if(!this.um)return this.c;this.um=false;let a=new Float32Array(W*H);for(let i=0;i<W*H;i++)a[i]=this.b[i]?0:this.g[i]?.93:.58;for(let p=0;p<2;p++){const q=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){let s=0,n=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const I=Math.max(0,Math.min(W-1,i+u)),J=Math.max(0,Math.min(H-1,j+v)),w=(u?1:2)*(v?1:2);s+=a[J*W+I]*w;n+=w}q[j*W+i]=s/n}a=q}
  const x=this.c.getContext('2d'),d=x.createImageData(W,H);for(let i=0;i<W*H;i++)d.data[i*4+3]=a[i]*255;x.putImageData(d,0,0);return this.c}
 oblaki(){if(this.o)return this.o;const n=256,F=new Float32Array(n*n);for(let k=0,f=4,A=1;k<5;k++,f*=2,A*=.55){const R=new Float32Array(f*f);let s=7+k*31;for(let i=0;i<f*f;i++){s=(s*1103515245+12345)&0x7fffffff;R[i]=s/0x7fffffff}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=i/n*f,v=j/n*f,a=u|0,b=v|0,g=q=>q*q*(3-2*q),p=g(u-a),q=g(v-b),r=(X,Y)=>R[(Y%f)*f+X%f];F[j*n+i]+=A*((r(a,b)*(1-p)+r(a+1,b)*p)*(1-q)+(r(a,b+1)*(1-p)+r(a+1,b+1)*p)*q)}}
  const c=this.o=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),d=x.createImageData(n,n);for(let i=0;i<n*n;i++){const t=Math.max(0,Math.min(1,(F[i]/2.1-.3)*2.4));d.data[i*4]=176+t*68;d.data[i*4+1]=198+t*50;d.data[i*4+2]=214+t*38;d.data[i*4+3]=255}x.putImageData(d,0,0);return c}
 risi(x,X,Y,m,w,h){const q=2.5,f=this.f||(this.f=document.createElement('canvas')),a=Math.ceil(w/q),b=Math.ceil(h/q);if(f.width!==a||f.height!==b){f.width=a;f.height=b}const y=f.getContext('2d');y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='copy';y.imageSmoothingEnabled=true;y.imageSmoothingQuality='high';y.drawImage(this.alfa(),X(this.ox)/q,Y(this.oz)/q,W*C/m/q,H*C/m/q);
  // oblaki so pripeti na svet, velikost se menja v mehkih stopnjah
  y.globalCompositeOperation='source-in';const v=90000/m/q*Math.pow(2,Math.round(Math.log2(m/420))),p=y.createPattern(this.oblaki(),'repeat');y.setTransform(v*2/256,0,0,v*2/256,X(this.ox)/q%(v*2),Y(this.oz)/q%(v*2));y.fillStyle=p;y.fillRect(-256,-256,a*256/v+1024,b*256/v+1024);x.imageSmoothingEnabled=true;x.drawImage(f,0,0,a*q,b*q)}
}
