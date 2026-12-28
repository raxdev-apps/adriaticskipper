// Valovanje: oceanski spekter in ladijska brazda v frekvencnem prostoru, vsako sliko obrnjena z FFT 256 x 256 (radix-4, 8 prehodov).
// Vsaka valovna dolzina potuje s svojo hitrostjo (w^2 = g k), zato brazda sama dobi pravo Kelvinovo obliko.
import * as THREE from './three.min.js';
const N=256,LA=64,LB=192,G=9.81,TAU=Math.PI*2;
export class Valovanje{
 constructor(rend,U){this.LB=LB;this.pot=0;this.r=rend;this.U=U;let sm=4211;const rn=()=>(sm=(sm*16807)%2147483647)/2147483647,X=this.X=new Float32Array(N*N*4),ga=()=>Math.sqrt(-Math.log(rn()+1e-9));
  for(let i=0;i<N*N;i++){const a=ga(),p=rn()*TAU;X[i*4]=a*Math.cos(p);X[i*4+1]=a*Math.sin(p)}for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=(((N-j)%N)*N+(N-i)%N)*4,k=(j*N+i)*4;X[k+2]=X[q];X[k+3]=X[q+1]}
  const xt=new THREE.DataTexture(X,N,N,THREE.RGBAFormat,THREE.FloatType);xt.needsUpdate=true;
  const rt=(t,f,o)=>new THREE.WebGLRenderTarget(N,N,{type:t,format:THREE.RGBAFormat,minFilter:f,magFilter:f,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,depthBuffer:false,generateMipmaps:false,...o}),H=THREE.HalfFloatType,B=THREE.NearestFilter;
  const gl=rend.getContext(),fl=!!gl.getExtension('EXT_color_buffer_float')?THREE.FloatType:H;this.s=[rt(fl,B),rt(fl,B)];this.f=[rt(fl,B),rt(fl,B)];this.nac=0;this.wi=-1;this.wt=0;this.nw=()=>[rt(fl,B),rt(fl,B)];
  const L={magFilter:THREE.LinearFilter,minFilter:THREE.LinearMipmapLinearFilter,generateMipmaps:true,count:2};this.o=[rt(H,THREE.LinearFilter,L),rt(H,THREE.LinearFilter,L)];for(const o of this.o)for(const t of o.textures){t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4}
  this.kam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const gls=`precision highp float;precision highp int;precision highp sampler2D;const float PI=3.14159265,G=9.81;const int N=256;vec2 cm(vec2 a,vec2 b){return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);}vec2 ei(float a){return vec2(cos(a),sin(a));}vec2 red(ivec2 p){return vec2(p.x<N/2?p.x:p.x-N,p.y<N/2?p.y:p.y-N);}`;
  const P=(f,u)=>{const m=new THREE.Mesh(tri,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:gls+f,uniforms:u,depthTest:false,depthWrite:false,blending:THREE.NoBlending}));m.frustumCulled=false;const s=new THREE.Scene();s.add(m);s.u=u;return s};
  // 1. brazda: z = h + i v/w; zavrti fazo, dodaj vir trupa (tanka ladja), zadusi
  this.pB=P(`uniform sampler2D t,cist;uniform float dt,uh,vy,vb,LB,od;uniform vec2 pos,smer;uniform vec3 trup;uniform vec4 dA[4],dB[4];out vec4 o;
   // vir enega trupa: pretok vode okoli njega
   vec2 vir(vec2 k,float q,vec2 ps,vec2 sm,vec3 tr,float u){float a=dot(k,sm),b=dot(k,vec2(-sm.y,sm.x)),x=a*6.3*tr.x,D=abs(x)<.05?1.:3.*(sin(x)-x*cos(x))/(x*x*x);float oz=exp(-b*b*.55*tr.z-q*.30*tr.x-a*a*.10*tr.z);return cm(vec2(0.,-u*a*D*11.*tr.y*oz),ei(-dot(k,ps)));}
   void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec2 n=red(p),k=n*2.*PI/LB;float q=length(k);if(q<1e-5||abs(n.x)>126.||abs(n.y)>126.){o=vec4(0);return;}
   float w=sqrt(G*q);vec2 z=texelFetch(t,p,0).rg;if(od>=0.){vec2 c=texelFetch(cist,p,0).rg;z-=cm(vec2(c.x,-c.y),ei(-w*od))*exp(-od*(.030+.013*q*q));}z=cm(z,ei(-w*dt))*exp(-dt*(.030+.013*q*q));
   float a=dot(k,smer),b=dot(k,vec2(-smer.y,smer.x));float A=1./(LB*LB);vec2 f=ei(-dot(k,pos));
   vec2 S=vir(k,q,pos,smer,trup,uh)*A;for(int i=0;i<4;i++)if(dB[i].w>0.)S+=vir(k,q,dA[i].xy,dA[i].zw,dB[i].xyz,dB[i].w)*A;// tudi drugi colni v blizini
   S+=f*(-vy*13.*trup.y*A)*exp(-a*a*5.*trup.z-b*b*.7*trup.z-q*.25*trup.x);S+=cm(f,ei(-a*4.6*trup.x))*(-vb*5.*trup.y*A)*exp(-(a*a*1.3+b*b*.6)*trup.z-q*.2*trup.x);
   z+=S*dt;o=dot(z,z)<1e6?vec4(z,0,0):vec4(0);}`,{t:{value:null},cist:{value:null},od:{value:-1},LB:this.uL={value:LB},dt:{value:0},uh:{value:0},vy:{value:0},vb:{value:0},pos:{value:new THREE.Vector2()},smer:{value:new THREE.Vector2(0,1)},trup:{value:new THREE.Vector3(1,1,1)},dA:{value:[0,1,2,3].map(()=>new THREE.Vector4())},dB:{value:[0,1,2,3].map(()=>new THREE.Vector4())}});
  // 2. spekter: visina, vodoraven pomik (ostri grebeni), brazda
  this.pS=P(`uniform sampler2D xi,z;uniform float cas;uniform vec4 js;uniform vec2 veter;out vec4 o;
   float am(vec2 k,float q){float f=sqrt(G*q)/(2.*PI),r=js.x/f,S=js.y*G*G*pow(2.*PI,-4.)*pow(f,-5.)*exp(-1.25*r*r*r*r)*exp2(exp(-(f/js.x-1.)*(f/js.x-1.)/.0128));float c=dot(k,veter)/q,D=mix(c>0.?.6366*c*c:0.,.159,.10+.25*smoothstep(1.,6.,q));return sqrt(S*D*f/(2.*q*q)*${(TAU/LA)**2}*.5)*smoothstep(${TAU/16.5},${TAU/13},q)*exp(-q*q*.0022);}
   void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec2 n=red(p);float ro=step(abs(n.x),126.)*step(abs(n.y),126.);vec2 k=n*2.*PI/${LA}.;float q=max(length(k),1e-4),w=sqrt(G*q);vec4 x=texelFetch(xi,p,0);
   vec2 h=(cm(x.rg,ei(-w*cas))*am(k,q)+cm(vec2(x.b,-x.a),ei(w*cas))*am(-k,q))*js.z*ro*step(.05,q);
   vec2 ih=vec2(-h.y,h.x),dx=ih*k.x/q,dz=ih*k.y/q;ivec2 m=(ivec2(N)-p)%N;vec2 a=texelFetch(z,p,0).rg,b=texelFetch(z,m,0).rg,br=.5*vec2(a.x+b.x,a.y-b.y);
   o=vec4(h+vec2(-dx.y,dx.x),dz+vec2(-br.y,br.x));}`,{xi:{value:xt},z:{value:null},cas:U.cas,js:U.js={value:new THREE.Vector4(.3,.01,0,0)},veter:U.veter});
  // 3. FFT radix-4
  this.pF=P(`uniform sampler2D t;uniform int ns,os;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);int j=os==0?p.x:p.y,b=(j/(ns*4))*ns+j%ns;float a=2.*PI*float(j%(ns*4))/float(ns*4);o=vec4(0);for(int r=0;r<4;r++){int i=b+r*(N/4);vec4 v=texelFetch(t,os==0?ivec2(i,p.y):ivec2(p.x,i),0);vec2 e=ei(a*float(r));o+=vec4(cm(v.xy,e),cm(v.zw,e));}}`,{t:{value:null},ns:{value:1},os:{value:0}});
  this.pF16=P(`uniform sampler2D t;uniform int ns,os;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);int j=os==0?p.x:p.y,m=j%(ns*16),b=(j/(ns*16))*ns+j%ns;vec2 e=ei(2.*PI*float(m)/float(ns*16));o=vec4(0);for(int r=15;r>=0;r--){int i=b+r*(N/16);o=vec4(cm(o.xy,e),cm(o.zw,e))+texelFetch(t,os==0?ivec2(i,p.y):ivec2(p.x,i),0);}}`,{t:{value:null},ns:{value:1},os:{value:0}});
  // 4. izhod: pomik + pena grebenov, nakloni morja in brazde
  this.pO=P(`uniform sampler2D t,pr;uniform float dt,LB;layout(location=0) out vec4 a;layout(location=1) out vec4 b;vec4 T(ivec2 p){return texelFetch(t,(p+N)%N,0);}void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 c=T(p),l=T(p-ivec2(1,0)),r=T(p+ivec2(1,0)),d=T(p-ivec2(0,1)),u=T(p+ivec2(0,1));const float ea=${N/LA/2}.;
   float xx=(r.y-l.y)*ea,zz=(u.z-d.z)*ea,xz=(r.z-l.z)*ea,J=(1.+xx)*(1.+zz)-xz*xz;float f=texelFetch(pr,p,0).a*exp(-dt*.75);f=max(f,1.-smoothstep(.34,.76,J));if(!(f>=0.&&f<=1.))f=0.;
   a=vec4(c.xyz,f);b=vec4((r.x-l.x)*ea,(u.x-d.x)*ea,(r.w-l.w)*128./LB,(u.w-d.w)*128./LB);}`,{t:{value:null},pr:{value:null},dt:{value:0},LB:this.uL});
  // 5. okno: stari valovi na robu mreze izginejo, da se ne pojavijo pred ladjo
  this.pM=P(`uniform sampler2D t;uniform float LB,ob;uniform vec2 sr;out vec4 o;void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec2 d=vec2(p)/256.-sr;d-=floor(d+.5);float m=1.-smoothstep(.35,.48,length(d));if(ob>.5)m=1.-m;vec2 z=texelFetch(t,p,0).rg*m/65536.;o=vec4(z.x,-z.y,0.,0.);}`,{t:{value:null},LB:this.uL,sr:{value:new THREE.Vector2()},ob:{value:0}});
  this.pK=P(`uniform sampler2D t;out vec4 o;void main(){vec2 z=texelFetch(t,ivec2(gl_FragCoord.xy),0).rg;o=vec4(z.x,-z.y,0.,0.);}`,{t:{value:null}});
  U.fA={value:this.o[0].textures[0]};U.fB={value:this.o[0].textures[1]};U.fW={value:this.f[0].texture};U.wP={value:new THREE.Vector3()};U.wC={value:new THREE.Vector2()};this.vir=null;this.praz=true;this.ml=0;
  // nacini, ki jih cuti trup (valovi nad 5 m), za racun na procesorju
  this.M=[];for(let j=-20;j<=20;j++)for(let i=-20;i<=20;i++){const n=Math.hypot(i,j);if(n<3.8||n>20)continue;const q=(((j+N)%N)*N+(i+N)%N)*4,k=n*TAU/LA;this.M.push({x:i*TAU/LA,z:j*TAU/LA,q:k,w:Math.sqrt(G*k),m:Math.hypot(X[q],X[q+1]),f:Math.atan2(X[q+1],X[q]),a:0,n})}this.T=[];this.st=28}
 amp(k,x,z){const[fp,al,ja]=this.U.js.value.toArray(),v=this.U.veter.value,f=Math.sqrt(G*k)/TAU,r=fp/f,S=al*G*G*TAU**-4*f**-5*Math.exp(-1.25*r**4)*2**Math.exp(-((f/fp-1)**2)/.0128),c=(x*v.x+z*v.y)/k,g=(a,b)=>{const t=Math.min(1,Math.max(0,(k-a)/(b-a)));return t*t*(3-2*t)},D=(c>0?.6366*c*c:0)*(.9-.25*g(1,6))+.159*(.10+.25*g(1,6));return Math.sqrt(S*D*f/(2*k*k)*(TAU/LA)**2*.5)*g(TAU/16.5,TAU/13)*ja}
 izberi(){for(const m of this.M)m.a=2*m.m*this.amp(m.q,m.x,m.z)*Math.exp(-m.q*m.q*.0022);this.M.sort((a,b)=>b.a-a.a);this.T=(this.st>40?this.M:this.M.filter(m=>m.n<=12)).slice(0,this.st);
  // celotna energija kratkih valov
  const[fp,al,ja]=this.U.js.value.toArray();let e=0;for(let f=.335;f<1.4;f*=1.06){const r=fp/f;e+=al*G*G*TAU**-4*f**-5*Math.exp(-1.25*r**4)*2**Math.exp(-((f/fp-1)**2)/.0128)*f*.058}this.e=e*ja*ja}
 visina(x,z,t){let h=0;for(const m of this.T)h+=m.a*Math.cos(m.x*(x%LA)+m.z*(z%LA)-m.w*t+m.f);return h}
 pomik(x,z,t,a,b){x%=LA;z%=LA;const T=this.T,n=Math.min(16,T.length);for(let i=0;i<n;i++){const m=T[i],s=m.a*Math.sin(m.x*x+m.z*z-m.w*t+m.f)/m.q;a-=m.x*s;b-=m.z*s}return[a,b]}
 visina2(x,z,t){x%=LA;z%=LA;let h=0,w=0;for(const m of this.T){const f=m.x*x+m.z*z-m.w*t+m.f;h+=m.a*Math.cos(f);w+=m.a*m.w*Math.sin(f)}return[h,w]}
 risi(s,c){this.r.setRenderTarget(c);this.r.render(s,this.kam)}
 // k-ti prehod FFT v par T; r16: 4 prehodi, sicer 8
 del(k,T,vh){const r16=this.nac===2,S=r16?this.pF16:this.pF,f=S.u,n=r16?2:4;f.t.value=vh||T[0].texture;f.ns.value=(r16?16:4)**(k%n);f.os.value=k<n?0:1;this.risi(S,T[1]);T.reverse()}
 korakOkna(){const n=this.nac===2?4:8,k=this.wi++,m=a=>((a%this.LB)+this.LB)%this.LB/this.LB,u=this.pM.u,W=this.w||(this.w=this.nw());if(k===0){this.wt=0;this.wm=[m(this.cx),m(this.cz)];this.del(0,W,this.s[0].texture)}else if(k<n)this.del(k,W);else if(k===n){u.t.value=W[0].texture;u.sr.value.set(...this.wm);u.ob.value=1;this.risi(this.pM,W[1]);u.ob.value=0;W.reverse()}else{this.del(k-n-1,W);if(k===2*n)this.wi=99}}
 nacin(n){this.nac=n;this.wi=-1;}
 fft(){if(this.nac===2){for(let k=0;k<4;k++)this.del(k,this.f);return}const f=this.pF.u;for(let o=0;o<2;o++)for(let n=1;n<N;n*=4){f.t.value=this.f[0].texture;f.ns.value=n;f.os.value=o;this.risi(this.pF,this.f[1]);this.f.reverse()}}
 okno(cx,cz){const L=this.LB,m=a=>((a%L)+L)%L/L;[this.f[0],this.s[0]]=[this.s[0],this.f[0]];this.fft();this.pM.u.t.value=this.f[0].texture;this.pM.u.sr.value.set(m(cx),m(cz));this.risi(this.pM,this.f[1]);this.f.reverse();this.fft();this.pK.u.t.value=this.f[0].texture;this.risi(this.pK,this.s[0])}
 // majhen coln: manjsa in zato finejsa mreza (celica .31 m), velika ladja vecja
 mreza(od){const L=od<3.5?80:od<8?112:od<30?192:288;if(L!==this.LB){this.LB=L;this.uL.value=L;this.praz=true;this.ml=0;this.wi=-1}}
 // v: {x,z,h,u,vy,vb} ali null
 korak(dt,v,kx,kz){if(v&&!(Math.abs(v.x+v.z+v.h+v.u+v.vy+v.vb)<1e9))v=null;const r=this.r,st=r.getRenderTarget(),ac=r.autoClear,U=this.U;r.autoClear=false;
  if(this.praz){this.praz=false;r.setClearColor(0,0);for(const t of[...this.s,...this.o]){r.setRenderTarget(t);r.clear()}}
  const LB=this.LB,b=this.pB.u;if(v||this.ml>0){this.ml=v?25:this.ml-dt;if(v){b.pos.value.set(v.x%LB,v.z%LB);b.smer.value.set(Math.sin(v.h),-Math.cos(v.h))}b.uh.value=v?v.u:0;if(v?.T)b.trup.value.set(...v.T);b.vy.value=v?v.vy:0;b.vb.value=v?v.vb:0;b.t.value=this.s[0].texture;{const D=v&&this.drugi||[];for(let i=0;i<4;i++){const q=D[i];if(q){b.dA.value[i].set(q.x%LB,q.z%LB,Math.sin(q.h),-Math.cos(q.h));b.dB.value[i].set(...q.T,q.u)}else b.dB.value[i].w=0}}
   // ob hitrejsem casu sled tece z ladjo, zato ostane prave oblike
   b.dt.value=Math.min(dt*(v?.P||1),v?.P>1.5?.35:.05);b.od.value=this.wi===99?this.wt:-1;if(this.wi===99){b.cist.value=this.w[0].texture;this.wi=-1}else this.wt+=b.dt.value;this.risi(this.pB,this.s[1]);this.s.reverse();if(v){this.sm=[Math.sin(v.h),-Math.cos(v.h)];this.cx=v.x-this.sm[0]*LB*.20;this.cz=v.z-this.sm[1]*LB*.20;this.pot+=Math.abs(v.u)*dt*(v.P||1)+dt*LB*.05;if(this.nac){if(this.wi<0&&this.pot>LB*.03){this.pot=0;this.wi=0}if(this.wi>=0&&this.wi<99)this.korakOkna()}else if(this.pot>LB*.03){this.pot=0;this.okno(this.cx,this.cz)}}U.wC.value.set((this.cx??kx)-kx,(this.cz??kz)-kz)}
  this.pS.u.z.value=this.s[0].texture;this.risi(this.pS,this.f[0]);this.fft();
  const q=this.pO.u;q.t.value=this.f[0].texture;q.pr.value=this.o[0].textures[0];q.dt.value=dt;this.risi(this.pO,this.o[1]);this.o.reverse();U.fA.value=this.o[0].textures[0];U.fB.value=this.o[0].textures[1];U.fW.value=this.f[0].texture;
  const m=a=>((a%LB)+LB)%LB;U.wP.value.set(m(kx),m(kz),this.ml>0?LB:0);r.setRenderTarget(st);r.autoClear=ac}
 pocisti(){this.praz=true;this.ml=0}
}
