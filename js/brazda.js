// Pena in gladka sled za ladjo: mreza potuje z ladjo. R pena, G zmehcana (zracna) voda.
import * as THREE from './three.min.js';
const MAKS=36;
export class Brazda{
 constructor(rend,U,N){this.r=rend;this.U=U;this.N=N||448;this.D=288;this.dx=this.D/this.N;this.ox=0;this.oz=0;this.akt=false;this.n=0;
  const mk=()=>new THREE.WebGLRenderTarget(this.N,this.N,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,generateMipmaps:false});this.a=mk();this.b=mk();
  this.kam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);const tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  const R=(v,f,u,o)=>new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'precision highp float;'+v,fragmentShader:'precision highp float;out vec4 o;'+f,uniforms:u,depthTest:false,depthWrite:false,...o});
  this.S={t:{value:null},px:{value:1/this.N},pm:{value:new THREE.Vector2()},dt:{value:0}};
  const m=new THREE.Mesh(tri,R('in vec3 position;out vec2 u;void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',`in vec2 u;uniform sampler2D t;uniform float px,dt;uniform vec2 pm;vec2 B(vec2 q){return texture(t,q).rg;}
   void main(){vec2 q=u+pm;if(any(lessThan(q,vec2(.004)))||any(greaterThan(q,vec2(.996)))){o=vec4(0);return;}vec2 c=B(q),s=(B(q+vec2(px,0))+B(q-vec2(px,0))+B(q+vec2(0,px))+B(q-vec2(0,px)))*.25;c=mix(c,s,vec2(.9,1.1)*dt);c.r=c.r*exp(-dt*.075)-dt*.007;c.g*=exp(-dt*.028);o=vec4(clamp(c,0.,1.5),0,0);}`,this.S,{blending:THREE.NoBlending}));m.frustumCulled=false;this.sim=new THREE.Scene();this.sim.add(m);
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);this.A=new THREE.InstancedBufferAttribute(new Float32Array(MAKS*4),4);this.B=new THREE.InstancedBufferAttribute(new Float32Array(MAKS*4),4);g.setAttribute('a',this.A);g.setAttribute('b',this.B);g.instanceCount=0;this.g=g;
  const p=new THREE.Mesh(g,R(`in vec3 position;in vec4 a,b;uniform float D;out vec2 q;out vec2 k;void main(){q=position.xy;k=b.zw;float c=cos(a.z),s=sin(a.z);vec2 l=q*b.xy/D;gl_Position=vec4((a.xy+vec2(l.x*c+l.y*s,l.x*s-l.y*c))*2.-1.,0.,1.);}`,'in vec2 q;in vec2 k;void main(){float d=length(q),f=exp(-d*d*3.2)-.04;o=vec4(max(f,0.)*k,0.,0.);}',this.M={D:{value:this.D}},{transparent:true,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor}));p.frustumCulled=false;this.pot=new THREE.Scene();this.pot.add(p)}
 zacni(x,z,od=9){this.akt=true;this.D=od<3.5?112:od<8?176:288;this.px=this.pz=0;this.dx=this.D/this.N;this.M.D.value=this.D;const q=this.dx;this.ox=Math.round((x-this.D/2)/q)*q;this.oz=Math.round((z-this.D/2)/q)*q;this.pocisti=true}
 ustavi(){this.akt=false;this.U.wkM.value.w=0}
 // pega: polozaj, smer, polsirina, poldolzina, pena, gladka voda
 dodaj(x,z,s,w,l,p,g){if(this.n>=MAKS||!(x+z+s+w+l+p+g<1e9))return;const i=this.n++*4,A=this.A.array,B=this.B.array;A[i]=x;A[i+1]=z;A[i+2]=s;B[i]=Math.max(w,this.dx*1.3);B[i+1]=Math.max(l,this.dx*1.3);B[i+2]=p;B[i+3]=g}
 korak(dt,x,z){if(!this.akt){this.n=0;return}const r=this.r,st=r.getRenderTarget(),ac=r.autoClear;r.autoClear=false;
  if(this.pocisti){this.pocisti=false;for(const t of[this.a,this.b]){r.setRenderTarget(t);r.setClearColor(0,0);r.clear()}}
  const nx=Math.round((x-this.D/2)/this.dx)*this.dx,nz=Math.round((z-this.D/2)/this.dx)*this.dx;this.S.pm.value.set((nx-this.ox)/this.D,(nz-this.oz)/this.D);
  if(this.n){const A=this.A.array;for(let i=0;i<this.n;i++){A[i*4]=(A[i*4]-this.ox)/this.D;A[i*4+1]=(A[i*4+1]-this.oz)/this.D}this.g.instanceCount=this.n;this.A.needsUpdate=this.B.needsUpdate=true;r.setRenderTarget(this.a);r.render(this.pot,this.kam);this.n=0}
  this.S.dt.value=dt;this.S.t.value=this.a.texture;r.setRenderTarget(this.b);r.render(this.sim,this.kam);[this.a,this.b]=[this.b,this.a];this.ox=nx;this.oz=nz;
  r.setRenderTarget(st);r.autoClear=ac;this.U.wk.value=this.a.texture;this.U.wkM.value.set(this.ox,this.oz,this.D,1)}
}
