// Pena in gladka sled za ladjo: mreza potuje z ladjo. R pena, G zmehcana (zracna) voda.
// B, A: visina in hitrost valov v obliki crke V. Valovna enacba s hitrostjo c < hitrost ladje sama naredi V, ki se v zavoju ukrivi.
import * as THREE from './three.min.js';
const MAKS=64;
export class Brazda{
 constructor(rend,U){this.r=rend;this.U=U;this.N=448;this.D=224;this.dx=this.D/this.N;this.ox=0;this.oz=0;this.akt=false;this.n=0;
  const mk=()=>new THREE.WebGLRenderTarget(this.N,this.N,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,generateMipmaps:false});this.a=mk();this.b=mk();
  this.kam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const R=(v,f,u,o)=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'precision highp float;'+v,fragmentShader:'precision highp float;out vec4 o;'+f,uniforms:u,depthTest:false,depthWrite:false,...o});
  this.S={t:{value:null},px:{value:1/this.N},pm:{value:new THREE.Vector2()},dt:{value:0},cr:{value:0}};this.c=0;
  const m=new THREE.Mesh(tri,R('in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',`in vec2 u;uniform sampler2D t;uniform float px,dt,cr;uniform vec2 pm;vec4 B(vec2 q){return texture(t,q);}
   void main(){vec2 q=u+pm;if(any(lessThan(q,vec2(.004)))||any(greaterThan(q,vec2(.996)))){o=vec4(0);return;}vec4 C=B(q),S=(B(q+vec2(px,0))+B(q-vec2(px,0))+B(q+vec2(0,px))+B(q-vec2(0,px)))*.25;vec2 c=mix(C.rg,S.rg,vec2(.9,1.1)*dt);float v=mix(C.a,S.a,.010)+cr*4.*(S.b-C.b),h=C.b+cr*v,rb=exp(-dt*.045)*smoothstep(.0,.05,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));c.r=c.r*exp(-dt*.13)-dt*.012;c.g*=exp(-dt*.045);o=vec4(clamp(c,0.,1.5),clamp(vec2(h,v)*rb,-2.,2.));}`,this.S,{blending:THREE.NoBlending}));m.frustumCulled=false;this.sim=new THREE.Scene();this.sim.add(m);
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);this.A=new THREE.InstancedBufferAttribute(new Float32Array(MAKS*4),4);this.B=new THREE.InstancedBufferAttribute(new Float32Array(MAKS*4),4);g.setAttribute('a',this.A);g.setAttribute('b',this.B);g.instanceCount=0;this.g=g;
  const p=new THREE.Mesh(g,R(`in vec3 position;in vec4 a,b;uniform float D;out vec2 q;out vec3 k;void main(){q=position.xy;k=vec3(b.zw,a.w);float c=cos(a.z),s=sin(a.z);vec2 l=q*b.xy/D;gl_Position=vec4((a.xy+vec2(l.x*c+l.y*s,l.x*s-l.y*c))*2.-1.,0.,1.);}`,'in vec2 q;in vec3 k;void main(){float d=dot(q,q),f=exp(-d*3.2)-.04;o=vec4(max(f,0.)*k.xy,k.z*(1.-d*5.)*exp(-d*5.)*step(d,1.),0.);}',this.M={D:{value:this.D}},{transparent:true,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor}));p.frustumCulled=false;this.pot=new THREE.Scene();this.pot.add(p)}
 zacni(x,z,od=9){this.akt=true;this.D=od<6?112:224;this.dx=this.D/this.N;this.M.D.value=this.D;this.c=0;const q=this.dx;this.ox=Math.round((x-this.D/2)/q)*q;this.oz=Math.round((z-this.D/2)/q)*q;this.pocisti=true}
 ustavi(){this.akt=false;this.U.wkM.value.w=0}
 // pega: polozaj, smer, polsirina, poldolzina, pena, gladka voda
 dodaj(x,z,s,w,l,p,g,h=0){if(this.n>=MAKS||!(x+z+s+w+l+p+g<1e9))return;const i=this.n++*4,A=this.A.array,B=this.B.array;A[i]=x;A[i+1]=z;A[i+2]=s;A[i+3]=h;B[i]=Math.max(w,this.dx*1.3);B[i+1]=Math.max(l,this.dx*1.3);B[i+2]=p;B[i+3]=g}
 // val V: krma ali premec; h = visina, ki jo trup dvigne v sekundi
 val(x,z,w,h){w=Math.max(w,this.dx*4.5);this.dodaj(x,z,0,w,w,0,0,h)}
 // u: hitrost ladje, dv: pretecen cas igre. Pocasen coln ima V okoli 20 stopinj, hiter ozjega
 korak(dt,x,z,u=0,dv=dt){const cc=Math.min(.36*u,2.3+.10*u);this.c=cc>this.c?cc:Math.max(cc,this.c-dt*.12);this.S.cr.value=Math.min(.62,this.c*dv/this.dx);if(!this.akt){this.n=0;return}const r=this.r,st=r.getRenderTarget(),ac=r.autoClear;r.autoClear=false;
  if(this.pocisti){this.pocisti=false;for(const t of[this.a,this.b]){r.setRenderTarget(t);r.setClearColor(0,0);r.clear()}}
  const nx=Math.round((x-this.D/2)/this.dx)*this.dx,nz=Math.round((z-this.D/2)/this.dx)*this.dx;this.S.pm.value.set((nx-this.ox)/this.D,(nz-this.oz)/this.D);
  if(this.n){const A=this.A.array;for(let i=0;i<this.n;i++){A[i*4]=(A[i*4]-this.ox)/this.D;A[i*4+1]=(A[i*4+1]-this.oz)/this.D}this.g.instanceCount=this.n;this.A.needsUpdate=this.B.needsUpdate=true;r.setRenderTarget(this.a);r.render(this.pot,this.kam);this.n=0}
  this.S.dt.value=dt;this.S.t.value=this.a.texture;r.setRenderTarget(this.b);r.render(this.sim,this.kam);[this.a,this.b]=[this.b,this.a];this.ox=nx;this.oz=nz;
  r.setRenderTarget(st);r.autoClear=ac;this.U.wk.value=this.a.texture;this.U.wkM.value.set(this.ox,this.oz,this.D,1)}
}
