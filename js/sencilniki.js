// GLSL. Kamera je vedno v izhodiscu; svet se premika okoli nje (brez tresenja na 200 km).
import * as THREE from './three.min.js';
import {SX,SZ,CX,CZ,OBM} from './obmocje.js';
export const SKUPNO=`precision highp float;precision highp sampler2DArray;precision highp sampler2D;
uniform sampler2D hP,nP,cP,hS,sum;uniform sampler2DArray sS,hD,nD,cD,hK,nK,cK;// najvec 16 tekstur na sencilnik (preveri: test/teksture.py)
uniform vec4 kraj[3];uniform vec2 blok[40];uniform vec2 vel;
uniform vec3 kam,sonce,sSonce,sZenit,sObzor,sAmb;uniform float cas,vid,obl,noc;uniform vec3 fro;uniform vec4 svl;
const float R2=14860000.;// 2*polmer Zemlje z lomom svetlobe
float vKraju(vec2 a,int i){vec2 q=a-kraj[i].xy;q=min(q,5120.-q);return kraj[i].w*smoothstep(0.,160.,min(q.x,q.y));}
// sirsi svet: 1024 km, celica 500 m; krog s srediscem v Dalmaciji, rob izgine v meglici
const vec2 S0=vec2(${SX}.,${SZ}.);const vec2 SR=vec2(${CX}.,${CZ}.);
vec2 uS(vec2 a){return((a-S0)/500.+.5)/2049.;}
float vDal(vec2 a){vec2 e=min(a,vel-a);return smoothstep(0.,4000.,min(e.x,e.y));}
float dobra(float q,float p){return abs(q)<.0005&&p>2.5?0.:1.;}
float visina(vec2 a){float dl=vDal(a),z=dl<1.?textureLod(hS,uS(a),0.).r:0.;if(dl<=0.)return z;a=clamp(a,vec2(0),vel);float p=textureLod(hP,(a*.01+.5)/(vel*.01+1.),0.).r;
 vec2 b=min(floor(a/25600.),vec2(7,4));vec2 q=blok[int(b.y*8.+b.x)];if(q.x>=0.){float g=textureLod(hD,vec3(((a-b*25600.)*.04+.5)/1025.,q.x),0.).r;p=mix(p,g,q.y*dobra(g,p));}
 for(int i=0;i<3;i++){float w=vKraju(a,i);if(w>0.){float g=textureLod(hK,vec3(((a-kraj[i].xy)*.2+.5)/1025.,kraj[i].z),0.).r;p=mix(p,g,w*dobra(g,p));}}return mix(z,p,dl);}float plit(vec2 p){float d=-visina(p);return clamp(d*.25,0.,1.)*(1.+.24*(1.-smoothstep(5.,22.,d))*smoothstep(2.,5.,d));}
vec4 pokrov(vec2 a){vec4 p=textureLod(cP,(a*.01+.5)/(vel*.01+1.),0.);vec2 b=min(floor(a/25600.),vec2(7,4));vec2 q=blok[int(b.y*8.+b.x)];if(q.x>=0.)p=mix(p,textureLod(cD,vec3(((a-b*25600.)*.04+.5)/1025.,q.x),0.),q.y);
 for(int i=0;i<3;i++){float w=vKraju(a,i);if(w>0.)p=mix(p,textureLod(cK,vec3(((a-kraj[i].xy)*.2+.5)/1025.,kraj[i].z),0.),w);}return p;}
// oblacni zid fronte, ki se dviga nad obzorjem
vec3 fronta(vec3 c,vec3 d,float y){if(fro.z<=.01)return c;vec2 h=normalize(d.xz+1e-5);float x=dot(h,vec2(-fro.y,fro.x)),n1=texture(sum,vec2(x*.42+cas*.00012,.31)).g,n2=texture(sum,vec2(x*1.9+cas*.0004,y*2.6)).r,rb=(.02+.42*fro.z*fro.z+.10*fro.z)*(.55+.85*n1)+(n2-.5)*.09*fro.z,k=smoothstep(-.10,.62,dot(h,fro.xy))*min(1.,fro.z*2.5)*(1.-smoothstep(rb-.035-.05*fro.z,rb+.012,y));
 vec3 t=(sObzor*.20+sAmb*.26)*(.62+.75*smoothstep(rb*.35,rb,y)*n2+.55*(1.-smoothstep(0.,.045,y)));return mix(c,t,k*.95);}
vec3 nebo(vec3 d,float disk){float y=max(d.y,0.),m=max(dot(d,sonce),0.);vec3 c=mix(sObzor,sZenit,1.-exp(-y*4.2));
 c+=sSonce*(pow(m,8.)*.10+pow(m,90.)*.22+disk*smoothstep(.99985,.99995,m)*18.);float ni=1.-smoothstep(.10,.42,sonce.y);if(ni>0.)c=mix(c,c*vec3(1.05,.86,.72),ni*pow(m,3.)*exp(-y*2.5)*.8)+sSonce*vec3(1.,.58,.26)*ni*(pow(m,5.)*.10*exp(-y*5.)+pow(m,30.)*.12*exp(-y*2.5));
 return fronta(c,d,y);}
vec3 zrak(vec3 c,vec3 d,float r){float t=1.-exp(-pow(r/(vid*(1.+kam.y/1800.)),1.15));t=max(t,smoothstep(395000.,490000.,length(kam.xz+d.xz*r-SR)));vec3 h=normalize(vec3(d.x,.03,d.z));return mix(c,nebo(h,0.)*.97,t);}
vec3 film(vec3 c){c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));float l=dot(c,vec3(.25,.65,.10));c=mix(vec3(l),c,1.08);c+=mix(vec3(-.010,-.002,.012),vec3(.014,.005,-.012),smoothstep(.10,.85,l));c=clamp(c,0.,1.);return mix(c,c*c*(3.-2.*c),.12);}`;

export const MATER=`uniform sampler2DArray mt;uniform float mF;uniform vec2 kM;
// plasti: 0 korci,1 omet,2 star omet,3 kamen,4 obzidje,5 skala,6 skala od dalec,7 prod,8 gozd,9 makija,10 suha trava,11 zemlja,12 asfalt,13 tlak,14 beton,15 les
vec4 mat(vec2 u,float l,vec2 dx,vec2 dy){vec4 t=textureGrad(mt,vec3(u,l),dx,dy);return vec4(t.rgb*t.rgb*3.,t.a-.5);}
vec3 relief(vec3 n,vec3 p,vec3 a,vec3 b,float ha,float hb,float k){vec3 r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(ha*r1+hb*r2);return normalize(abs(d)*n-k*g+n*1e-9);}`;

export const teren={v:SKUPNO+`
in vec2 position;in vec4 iA;in vec2 iB;out vec3 vR;out vec2 vA;out float vH0;
uniform float N,K;uniform mat4 projectionMatrix,viewMatrix;
void main(){vec2 g=position;vec2 r=iA.xy+g*iA.z;float d=length(vec3(r,kam.y)),k=smoothstep(1.55*K*iA.z,1.95*K*iA.z,d);
 g-=fract(g*N*.5)*2./N*k;r=iA.xy+g*iA.z;vA=iB+g*iA.z;float vH=visina(vA);vH0=vH;
 vR=vec3(r.x,max(vH,-3.)-dot(r,r)/R2-kam.y,r.y);gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+MATER+`uniform sampler2D satP,satS;uniform sampler2DArray satD;uniform vec2 blokA[40];uniform float satF;in vec3 vR;in vec2 vA;in float vH0;out vec4 o;
void main(){vec3 pa=dFdx(vR),pb=dFdy(vR);float vH=vH0;if(dot(vR,vR)>9e8)vH=visina(vA);if(vH<=0.)discard;float r=length(vR.xz),dh=sqrt(R2*max(kam.y,1.)),za=r-dh;if(za>0.&&vH<za*za/R2)discard;
 vec2 dx=dFdx(vA),dy=dFdy(vA);vec4 n4=vec4(0),pk=vec4(0);
 vec2 b=min(floor(vA/25600.),vec2(7,4));vec2 q=blok[int(b.y*8.+b.x)];
 /* groba karta se bere samo tam, kjer je podrobna ne pokrije */float qd=0.;if(q.x>=0.){vec3 u=vec3(((vA-b*25600.)*.04+.5)/1025.,q.x);vec4 t=textureGrad(nD,u,dx*.04/1025.,dy*.04/1025.);qd=q.y*step(.5,t.a);if(qd>0.){n4=t;pk=textureGrad(cD,u,dx*.04/1025.,dy*.04/1025.);}}
 if(qd<1.){vec2 u=(vA*.01+.5)/(vel*.01+1.);n4=mix(textureGrad(nP,u,dx/vel,dy/vel),n4,qd);pk=mix(textureGrad(cP,u,dx/vel,dy/vel),pk,qd);}
 if(r<16000.)for(int i=0;i<3;i++){float w=vKraju(vA,i);if(w>0.){vec3 u=vec3(((vA-kraj[i].xy)*.2+.5)/1025.,kraj[i].z);vec4 t=textureGrad(nK,u,dx*.2/1025.,dy*.2/1025.);w*=step(.5,t.a);n4=mix(n4,t,w);pk=mix(pk,textureGrad(cK,u,dx*.2/1025.,dy*.2/1025.),w);}}
{float dl=vDal(vA);if(dl<1.){vec2 u=uS(vA),ux=dx/1024500.,uy=dy/1024500.;n4=mix(textureGrad(sS,vec3(u,0.),ux,uy),n4,dl);pk=mix(textureGrad(sS,vec3(u,1.),ux,uy),pk,dl);}}
 vec2 nn=n4.xy*2.-1.;vec4 s1=texture(sum,vA/5200.),s2=(texture(sum,vA/610.)+texture(sum,mat2(.857,.515,-.515,.857)*vA/970.)-1.)*.76+.5,s3=vec4(.5);if(r<4200.){const mat2 Z3=mat2(.766,.643,-.643,.766);s3=mix((textureGrad(sum,vA/47.,dx/47.,dy/47.)+textureGrad(sum,Z3*vA/73.,Z3*dx/73.,Z3*dy/73.)-1.)*.74+.5,s3,smoothstep(900.,4200.,r));}
 float bl=exp(-r/2600.),bl2=exp(-r/420.);nn+=((s2.ba-.5)*.30+(s3.ba-.5)*.55*bl2)*exp(-r/9000.);
 vec3 n=normalize(vec3(nn.x,sqrt(max(1.-dot(nn,nn),.05)),nn.y));float str=1.-n.y;
 float sw=0.;vec3 sB=vec3(0);if(satF>0.){ // prava barva tal iz posnetkov Sentinel-2
  float dl=vDal(vA);vec2 qa=blokA[int(b.y*8.+b.x)];float qm=qa.x>=0.?qa.y*step(0.,min(min(vA.x,vA.y),min(vel.x-vA.x,vel.y-vA.y))):0.;if(qm<1.){sB=textureGrad(satP,(vA*.01+.5)/(vel*.01+1.),dx/vel,dy/vel).rgb;if(dl<1.)sB=mix(textureGrad(satS,uS(vA),dx/1024500.,dy/1024500.).rgb,sB,dl);
  }if(qm>0.)sB=mix(sB,textureGrad(satD,vec3((vA-b*25600.+100.)/25800.,qa.x),dx/25800.,dy/25800.).rgb,qm);
  sw=satF*smoothstep(.02,.06,max(sB.r,sB.g))*(1.-.38*exp(-r/170.));sB=pow(sB,vec3(1.95))*vec3(.585,.575,.61);sB/=1.+1.25*max(sB.r,sB.g);}
 float g=s2.r*.55+s1.g*.45,dr=mix(.5,s3.g,.25+.75*bl);
 vec3 makija=mix(vec3(.040,.056,.024),vec3(.088,.092,.046),s1.r),bor=vec3(.018,.034,.017),trava=vec3(.170,.142,.082),kam_=mix(vec3(.135,.127,.108),vec3(.215,.203,.175),s2.g*.6+s3.r*.4);
 float plz=pk.g*pk.b;vec3 c=sB;float skala=max(pk.b*(1.-pk.g)*smoothstep(.15,.6,g+pk.b*.45),smoothstep(.22,.42,str+(g-.5)*.25)*(1.-pk.r*.6)),vrste=.5;
 if(sw<.996){/* narisana tla samo tam, kjer jih satelitski posnetek ne prekrije */c=mix(makija,bor*(.8+.5*s2.g),smoothstep(.25,.75,pk.r+(s2.r-.5)*.4));
 vrste=mix(.5,smoothstep(.25,.75,sin(dot(vA,normalize(vec2(1.,.45)))*2.6)*.5+.5),exp(-r/260.));
 vec3 polje=mix(mix(trava,vec3(.19,.135,.085),smoothstep(.45,.6,s1.g)),vec3(.075,.105,.035),smoothstep(.40,.62,s2.g)*.6+vrste*.35); {// parcele: vinogradi, oljke, strnisca, zorana zemlja; robovi so mehki in rahlo zviti, dalec se zlijejo
  float pd=1.-smoothstep(4500.,15000.,r);if(pk.g>.1&&pd>0.){vec2 q=mat2(.72,.69,-.69,.72)*(vA+(textureLod(sum,vA/9100.,5.).rg-.5)*1700.)/vec2(132.,52.),f0=floor(q);q.x+=fract(sin(f0.y*41.3)*917.);f0=floor(q);vec2 f1=fract(q),e1=min(f1,1.-f1)*vec2(132.,52.);float hh1=fract(sin(dot(f0,vec2(12.99,78.23)))*43758.5),hh2=fract(hh1*57.3),fw=fwidth(vA.x)+fwidth(vA.y);
   vec3 pc=hh1<.30?vec3(.082,.108,.040):hh1<.52?vec3(.20,.168,.092):hh1<.70?vec3(.125,.128,.062):hh1<.84?vec3(.215,.142,.086):vec3(.060,.082,.032);pc*=.86+.28*hh2;pc=mix(pc,vec3(.062,.074,.036),(1.-smoothstep(0.,2.5+fw,min(e1.x,e1.y)))*.55);if(hh1<.30)pc*=.8+.4*vrste;polje=mix(polje,pc,pd*.85);}polje=mix(polje,vec3(.135,.125,.066)*(.8+.4*s1.g),smoothstep(5000.,15000.,r)*.85);}
 c=mix(c,polje,pk.g*(1.-pk.b)*.9);
 c=mix(c,kam_,skala*.85);
 vec3 mesto=mix(vec3(.135,.122,.10),vec3(.055,.066,.032),smoothstep(.45,.60,s2.g*.45+s3.g*.55)*.82);mesto=mix(mesto,mix(vec3(.26,.10,.05),vec3(.34,.31,.27),step(.62,s3.r)),smoothstep(6500.,11000.,r)*.45);c=mix(c,mesto,pk.a*.9);c=mix(c,sB,sw);}
 c=mix(c,vec3(.34,.315,.26)*(.75+.5*s3.r),(1.-sw*(.45+.4*smoothstep(1500.,6000.,r)))*smoothstep(1.1+s2.g*1.2,.35,vH)*(1.-pk.a*.5)*(1.-pk.g*(1.-pk.b))*(1.-smoothstep(9000.,30000.,r)));c=mix(c,vec3(.62,.66,.72),smoothstep(1900.,2500.,vH+(s2.r-.5)*500.)*.85);c=mix(c,vec3(.36,.325,.25),smoothstep(.5,.9,plz));
 // hribi od 500 m do 10 km: grape, skalne stene, grmicevje in kamenje. Barva posnetka ostane osnova, vzorec jo samo svetli in temni.
 // Vse gre skozi textureGrad: ko je vzorec manjsi od pike, ga mipmape same zgladijo in ne migota. Merila si niso veckratniki in so zasukana, zato se ne ponavlja.
 {float sr=smoothstep(350.,1000.,r)*(1.-smoothstep(9000.,14000.,r))*smoothstep(1.,14.,vH)*(1.-pk.a*.85)*(1.-pk.g*(1.-pk.b)*.75);if(sr>.01){
  vec2 pz=vA+(s1.rg-.5)*260.;const mat2 Z1=mat2(.819,.574,-.574,.819);vec2 x1=Z1*dx,y1=Z1*dy;
  float ze=smoothstep(.02,.20,(c.g-.5*(c.r+c.b))/max(c.g,.01)),st=smoothstep(.10,.30,str),sk=clamp(st*(1.-ze*.65)+skala*.3,0.,1.);
  vec4 b1=textureGrad(sum,Z1*pz/211.,x1/211.,y1/211.),b0=textureGrad(sum,Z1*(pz+sonce.xz*11.)/211.,x1/211.,y1/211.),b2=vec4(.5);float bz=1.-smoothstep(3500.,6500.,r);if(bz>0.)b2=mix(b2,textureGrad(sum,pz/67.,dx/67.,dy/67.),bz);
  float m=1.+(b1.g-b0.g)*(1.6+2.2*st);
  // grape tecejo po strmini: stiri stalne smeri, uteznjene po padnici, da se vzorec ne lomi
  float gs=smoothstep(.02,.10,str);if(gs>0.){vec2 fa=nn/max(length(nn),1e-3);vec2 e=abs(fa.x)>abs(fa.y)?vec2(1.,0.):vec2(0.,1.),e2=fa.x*fa.y>0.?vec2(.7071,.7071):vec2(.7071,-.7071);float wa=pow(abs(dot(fa,e)),8.),wb=pow(abs(dot(fa,e2)),8.);
   mat2 A=transpose(mat2(vec2(-e.y,e.x)/790.,e/3700.)),B=transpose(mat2(vec2(-e2.y,e2.x)/730.,e2/3300.));
   float ga=textureGrad(sum,A*pz,A*dx,A*dy).g,gb=textureGrad(sum,B*pz,B*dx,B*dy).g,gr=((ga-.5)*wa+(gb-.5)*wb)/(wa+wb);m*=1.+clamp(gr*3.4,-.5,.42)*gs;}
  // skalne stene: vodoravni skladi apnenca po visini
  float ste=smoothstep(.17,.36,str)*(1.-ze*.6);if(ste>0.){float hx=pa.y,hy=pb.y,q=abs(nn.x)>abs(nn.y)?vA.y:vA.x;vec2 qx=abs(nn.x)>abs(nn.y)?vec2(dx.y,hx):vec2(dx.x,hx),qy=abs(nn.x)>abs(nn.y)?vec2(dy.y,hy):vec2(dy.x,hy),sm=vec2(1./830.,1./97.);float sl=textureGrad(sum,vec2(q,vH+(s2.g-.5)*70.+(s1.r-.5)*160.)*sm,qx*sm,qy*sm).g;m*=1.+clamp((sl-.5)*3.2,-.5,.4)*ste*smoothstep(.36,.62,s2.r*.6+b1.r*.4)*1.15;}
  // grmicevje in kamenje
  float gm=smoothstep(.49,.61,b1.g*.55+s2.r*.3+b2.g*.15+(s1.g-.5)*.3)*(1.-sk*.6),kn=(b2.r-.5)*(.35+.75*sk);
  vec3 h=c*m*(1.+kn);h=mix(h,h*vec3(.42,.53,.36),gm*.78);
  if(bz>0.&&mF>0.)h*=mix(vec3(1.),mat(pz/139.,sk>.5?6.:9.,dx/139.,dy/139.).rgb,.55*mF*bz*min(1.,abs(sk-.5)*3.));
  c=mix(c,h,sr);}}
 float mw=mF*exp(-r/520.)*step(r,1900.),hh=0.,bmp=0.;c*=mix(1.,.30+1.4*smoothstep(.25,.72,dr*.55+s2.r*.45),(.30+.55*bl)*(1.-sw*(1.-.5*bl2)));
 if(mw>.02){float sk2=skala*(1.-pk.a),l=pk.r+(s2.r-.5)*.5>.5?8.:9.;if(pk.g*(1.-pk.b)+(s2.g-.5)*.4>.45)l=s1.g>.52?11.:10.;if(sk2+(s3.g-.5)*.5>.5)l=str>.25?5.:6.;if(pk.a>.55)l=s2.g>.6?10.:13.;if(vH<1.+s2.g*1.2)l=5.;if(plz>.4)l=7.;
  float sz=l==6.?14.:l==5.?6.:l==7.?2.5:l==14.?5.:3.;vec2 w=vR.xz+kM,u=w/sz;vec2 ux=dx/sz,uy=dy/sz;vec4 m=mat(u,l,ux,uy);float dl=mF*exp(-r/1500.);
  vec2 u2=vec2(u.y,-u.x)*.25;vec4 m2=mat(u2+.37,l,vec2(ux.y,-ux.x)*.25,vec2(uy.y,-uy.x)*.25);vec3 t=mix(vec3(1),m.rgb,exp(-r/160.)*.95+.05)*mix(vec3(1),m2.rgb,.55);c*=mix(vec3(1),t,dl);
  hh=m.a*sz*.035*exp(-r/110.)+m2.a*sz*.09;}
 {float ha=dFdx(hh),hb=dFdy(hh);/* na stiku dveh materialov visina skoci: tam reliefa ni, sicer nastanejo crne pike */float gr=max(abs(ha)/max(length(pa),1e-4),abs(hb)/max(length(pb),1e-4));if(mw>.02&&gr<1.)n=relief(n,vR,pa,pb,ha,hb,1.6*mF*exp(-r/400.)*(1.-smoothstep(.45,1.,gr)));}
 float ao=clamp(n4.z*1.7,.45,1.15);
 float nl=max(dot(n,sonce),0.);vec3 l=sSonce*nl+sAmb*(.55+.45*n.y)*ao+sObzor*.10*max(-dot(n,sonce),0.);
 c*=l*ao;if(noc>.05)c+=vec3(1.,.58,.24)*noc*smoothstep(.15,.9,pk.a)*(.03+.55*smoothstep(2500.,30000.,length(vR)))*(.35+1.3*smoothstep(.40,.72,mix(s2.r,s3.g,exp(-r/20000.))));vec3 d=normalize(vR);o=vec4(film(zrak(c,d,length(vR))),1.);}`};

// OBLAKI (panorama neba): r soncna svetloba, g svetloba neba, b razdalja, a pokritost; navpicno gostejsa ob obzorju
export const OBU=`uniform vec4 obK;vec2 obU(vec3 d){return vec2(atan(d.x,-d.z)/6.2831853+.5,pow(clamp(asin(clamp(d.y,0.,1.))/1.5707963,0.,1.),.6667));}
vec3 obB(vec4 q,vec3 d){float m=max(dot(d,sonce),0.),f=.50+.42*m*m*m+1.5*pow(m,24.)*(1.-q.a*.75);vec3 a=mix(sAmb*.85+sObzor*.30,sAmb*.55+sObzor*.45,obl),h=nebo(normalize(vec3(d.x,max(d.y,.03),d.z)),0.);
 vec3 c=(sSonce*f*q.r+a*q.g)/max(q.a,.01);return mix(c,h,1.-exp(-q.b/max(q.a,.01)*60000./(max(vid,14000.)*1.6)));}`;
export const oblakiS=`precision highp float;precision highp sampler2D;uniform sampler2D sum,sm3;uniform vec2 vel;uniform vec3 son;uniform vec4 pol;uniform float dz;out vec4 o;
// pol: xz odmik (m), z oblacnost, w cas
float n3(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec2 g=textureLod(sm3,(i.xy+vec2(37.,239.)*i.z+f.xy+.5)/256.,0.).rg;return mix(g.x,g.y,f.z);}
float H,HB,PR;
float pokr(vec2 x){float a=textureLod(sum,x/17000.,0.).r*.62+textureLod(sum,x.yx/6100.+.37,0.).g*.38;return a;}
float gost(vec3 p,float h,int kako){float c=pokr(p.xz),k=(c-PR)/.20;if(k<-.55)return 0.;k=min(k,1.35);
 float prof=smoothstep(0.,.12,h),vrh=1.-smoothstep(.15,1.,h/clamp(.25+k*.75,.2,1.2));
 vec3 q=p/vec3(620.,430.,620.);q.y-=pol.w*.006;float n=n3(q)*.56+n3(q*2.13+7.1)*.28+n3(q*4.4+3.7)*.16;if(kako>0){float b=1.-abs(2.*n3(q*8.7+1.3)-1.),e=1.-abs(2.*n3(q*17.9+5.3)-1.);n=n*.86+(b*.62+e*.38)*.14;}
 float d=k*.62+(n-.5)*1.75-(1.-vrh)*1.05-.12;return smoothstep(0.,.42,d)*prof;}
void main(){vec2 u=gl_FragCoord.xy/vel;float az=(u.x-.5)*6.2831853,el=pow(u.y,1.5)*1.5707963;vec3 d=vec3(sin(az)*cos(el),sin(el),-cos(az)*cos(el));
 float ob=pol.z,poln=smoothstep(.55,1.,ob);PR=mix(.68,.14,pow(ob,1.12));HB=mix(1050.,620.,poln);H=mix(900.,1500.,poln);
 const float R=6371000.;float s=d.y,t0=-R*s+sqrt(R*R*s*s+2.*R*HB),t1=-R*s+sqrt(R*R*s*s+2.*R*(HB+H));t1=min(t1,t0+26000.);
 float N=mix(56.,44.,smoothstep(.1,.6,s)),dt=(t1-t0)/N,j=mix(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),.5,.35+.60*smoothstep(.05,.30,s)),T=1.,D=0.;vec2 L=vec2(0);
 float kE=mix(.0085,.0050,poln),t=t0+dt*j;int ob0=dt>220.?0:1;

 // sklenjena oblacnost: debelejsi deli so temnejsi, v dno so vrezane grbe in proge
 float TE=1.;if(poln>.01){vec2 x=d.xz*t0+pol.xy;float g1=textureLod(sum,x/9000.,0.).r,g2=textureLod(sum,x.yx/3300.+.2+g1*.12,0.).g,g3=n3(vec3(x/520.,pol.w*.01)),g4=n3(vec3(x/210.,3.+pol.w*.01));TE=.10+.86*smoothstep(.26,.74,g1*.52+g2*.34+(g3*.65+g4*.35)*.26-.06);}
 for(int i=0;i<56;i++){if(float(i)>=N||T<.02)break;float y=s*t+t*t/(2.*R),h=(y-HB)/H;vec3 p=vec3(d.x*t,y,d.z*t);p.xz+=pol.xy;float g=gost(p,h,ob0);
  if(g>.01){float od=0.,ls=70.;vec3 q=p;for(int k=0;k<5;k++){q+=son*ls;float hh=(q.y-HB)/H;if(hh>1.||hh<0.)break;od+=gost(q,hh,0)*ls;ls*=1.75;}
   float tau=od*kE,sv=exp(-tau)*.80+exp(-tau*.20)*.20,pr=1.-exp(-g*dt*kE*2.-.35),am=mix(.20+.95*h,TE,poln);
   float a=1.-exp(-g*dt*kE);L+=T*a*vec2(sv*mix(pr*1.25,1.,.45),am);D+=T*a*t;T*=1.-a;}t+=dt;}
 float A0=1.-T;if(dz>.02&&el<.42){float n=textureLod(sum,vec2(u.x*2.+pol.w*.0006,.23),0.).r*.65+textureLod(sum,vec2(u.x*5.-pol.w*.0004,.61),0.).g*.35,pr=n3(vec3(az*22.+el*8.,1.,2.))*.7+n3(vec3(az*47.+el*17.,3.,5.))*.3,z=smoothstep(.42,.70,n)*smoothstep(.36,.05,el)*dz*(.72+.40*pr);L.y=mix(L.y,A0*.50,z*.75);L.x*=1.-.8*z;D*=1.-.55*z;}
 float A=1.-T;o=vec4(L.x,L.y*.8,min(D/60000.,A),A);}`;
export const oblMS=`precision highp float;precision highp sampler2D;uniform sampler2D t;uniform vec2 vel;out vec4 o;void main(){vec2 u=gl_FragCoord.xy/vel;o=vec4(0);float w=0.;for(int y=0;y<9;y++)for(int x=0;x<9;x++){vec2 e=(vec2(x,y)-4.)*.25;float k=exp(-dot(e,e)*1.6);o+=k*textureLod(t,vec2(u.x+e.x/vel.x,clamp(u.y+e.y/vel.y,.002,.998)),0.);w+=k;}o/=w;}`;
// sij sonca: mehak krog cez sliko; zakrijejo ga jadra (senca colna), oblaki in hribi. En sam izris, brez dodatnih prehodov
export const sijS={v:SKUPNO+OBU+`in vec2 position;uniform mat4 projectionMatrix,viewMatrix,sM;uniform sampler2D sT,obC;uniform vec4 lad;uniform vec2 sij;out vec2 q;flat out vec3 k;
void main(){vec4 p=projectionMatrix*viewMatrix*vec4(sonce*9000.,1.);k=vec3(0);q=position;gl_Position=vec4(9,9,9,1);if(p.w<=0.||sij.x<=.01)return;vec2 c=p.xy/p.w,as=vec2(projectionMatrix[0][0]/projectionMatrix[1][1],1.);if(abs(c.x)>1.9||abs(c.y)>1.7)return;
 float v=sij.x;if(lad.w>.5){float a=0.;vec3 X=normalize(cross(sonce,vec3(0,1,.01))),Y=cross(X,sonce);for(int i=0;i<9;i++){vec3 u=(sM*vec4(X*(float(i%3)-1.)*.28+Y*(float(i/3)-1.)*.28,1.)).xyz*.5+.5;a+=(u.x<.01||u.y<.01||u.x>.99||u.y>.99)?1.:step(min(u.z,.999),textureLod(sT,u.xy,0.).r+.0005);}v*=mix(.12,1.,a/9.);}
 if(obK.y>.5){float a=0.;vec2 e=obU(sonce);for(int i=0;i<5;i++)a+=textureLod(obC,e+vec2(float(i-2)*.004,0.),0.).a;v*=1.-.82*a/5.;}
 float L=dot(sSonce,vec3(.3,.5,.2)),ni=1.-smoothstep(.10,.45,sonce.y);k=sSonce/max(L,.01)*v*min(1.,L*.55)*mix(.46,.72,ni)*mix(1.,.45,noc*noc)*(1.-smoothstep(1.1,1.8,max(abs(c.x),abs(c.y))));k=mix(vec3(dot(k,vec3(.3,.5,.2))),k,.85)*mix(vec3(1),vec3(1.,.74,.46),ni);
 gl_Position=vec4(c+position*sij.y*as,0.,1.);}`,
f:`precision highp float;in vec2 q;flat in vec3 k;out vec4 o;void main(){float d=length(q);if(d>1.)discard;float r=1.-d;r*=r;o=vec4(k*(.62*exp(-d*13.)+.34*exp(-d*4.6)+.10*r)*smoothstep(1.,.75,d),1.);}`};
export const morje={v:SKUPNO+`
in vec3 position;out vec3 vR;out vec2 vA,vB;out float vC;uniform vec2 kA;uniform mat4 projectionMatrix,viewMatrix;uniform vec4 val[8];uniform sampler2D fA,fW;uniform vec3 wP;uniform vec2 wC,kP,ladM,ladV;uniform vec4 lad;uniform float dalV;
void main(){vec2 r=position.xy*position.z;vec2 a=mod(kA,vec2(8000.))+r;float y=0.,m=1e-4;vec2 od=vec2(0);vC=0.;
 float R0=position.z,pl=R0<2600.?plit(kA+r):0.;if(pl>.001&&R0<2600.){float dr=max(0.,R0-55.)*.019;for(int i=0;i<8;i++){float k=length(val[i].xy),da=max(0.,R0-55.)*k*.013,w=val[i].w*mix(exp(-dr*k),exp(-da*da)*(1.-smoothstep(2000.,2600.,R0)),dalV),f=dot(val[i].xy,a)-val[i].z*cas;y+=w*sin(f);m+=val[i].w;od+=val[i].xy/k*w*cos(f)*.85;}vC=y/m;
  float bl=1.-smoothstep(45.,190.,R0);if(bl>0.){vec4 q=textureLod(fA,(kP+r)/64.+.5/256.,0.);y+=q.x*bl;od+=q.yz*bl;vC+=q.x*1.2*bl;}y*=pl;od*=pl;}
 if(wP.z>.5&&R0<100.){vec2 u=(wP.xy+r)/wP.z*256.,w0=floor(u),f=u-w0;ivec2 i=ivec2(w0);float a=mix(mix(texelFetch(fW,i&255,0).a,texelFetch(fW,(i+ivec2(1,0))&255,0).a,f.x),mix(texelFetch(fW,(i+ivec2(0,1))&255,0).a,texelFetch(fW,(i+1)&255,0).a,f.x),f.y);float dl=length(r-lad.xy);if(a<0.)a*=mix(.3,1.,smoothstep(5.*ladM.y,10.*ladM.y,dl));else if(lad.w>.5){vec2 q=r-lad.xy;a*=smoothstep(.70,1.12,length(vec2(dot(q,vec2(-ladV.y,ladV.x))/max(lad.z,.4),dot(q,ladV)/(6.4*ladM.y))));/* dvig vode zunaj trupa, na palubo ne */}y+=a*(1.-smoothstep(.27,.42,length(r-wC)/wP.z));}
 vA=kA+r;vB=r;vec2 p=r+od;vR=vec3(p.x,y-dot(r,r)/R2-kam.y,p.y);gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
// v obrisu trupa morja ni (kokpit ostane suh)
maska:SKUPNO+`in vec3 vR;in vec2 vA,vB;in float vC;out vec4 o;uniform vec4 lad,ladR;uniform vec2 ladV,ladM;void main(){vec2 q=vR.xz-lad.xy;float y=dot(q,ladV),xs=dot(q,vec2(-ladV.y,ladV.x)),x=abs(xs),t=(6.4*ladM.y-y)/(12.8*ladM.y);if(vR.y<ladR.x+y*ladR.y+xs*ladR.z&&t>0.&&t<1.&&x<lad.z*(1.-pow(1.-min(t/.62,1.),2.2))*mix(1.,.90,smoothstep(.62,1.,t))-.12*ladM.x)discard;o=vec4(0);}`,
f:SKUPNO+MATER+OBU+`in vec3 vR;in vec2 vA,vB;in float vC;out vec4 o;uniform sampler2D obM;uniform float lom,dalV,nizk;uniform vec4 val[8];uniform float pen,sun,hrap,prog,visV,dez;uniform sampler2D vetT;uniform vec4 vetP;uniform vec2 veterG,oblP,kP;uniform sampler2D rip,wk,zrT,sT,fA,fB,luT;uniform vec3 wP;uniform vec2 wC;uniform vec4 wkM,lad;uniform vec2 ladV,zrR,ladM;uniform vec4 zrB;uniform mat4 sM;
mat2 ro(float c,float s){return mat2(c,s,-s,c);}float iskra(float a){a=smoothstep(1.10,1.60,a);return a*a*a;}
// mehko branje (kubicni B-zlepek v 4 vzorcih): brez vidnih celic mreze
vec4 mehko(sampler2D t,vec2 u,float n,float l){vec2 q=u*n-.5,f=fract(q),i=q-f,f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,a=w0+w1,b=w2+w3,ua=(i-.5+w1/a)/n,ub=(i+1.5+w3/b)/n;return (textureLod(t,ua,l)*a.x+textureLod(t,vec2(ub.x,ua.y),l)*b.x)*a.y+(textureLod(t,vec2(ua.x,ub.y),l)*a.x+textureLod(t,ub,l)*b.x)*b.y;}
void main(){float r=length(vR);vec3 d=vR/r,V=-d;float h=visina(vA),g=max(-h,0.);
 if(h>.6){o=vec4(film(zrak(vec3(.10,.11,.06)*(sSonce*max(sonce.y,.12)+sAmb),d,r)),1.-nizk);return;}
 vec2 p=vB+kP,w=oblP,a=mod(kam.xz,vec2(8000.))+vB;float pl=clamp(g*.25,0.,1.),zr=exp(-r/900.);
 // veliki valovi
 vec2 nn=vec2(0);float str=0.;if(r<1900.)for(int i=0;i<8;i++){float f=dot(val[i].xy,a)-val[i].z*cas,k=length(val[i].xy);nn-=val[i].xy*val[i].w*cos(f)*mix(exp(-r*k*.011),exp(-r*k*.004)*(1.-smoothstep(1300.,1900.,r)),dalV)*pl;str+=val[i].w*k*sin(f)*pl;}
 // prelom velikih valov v hudem vremenu: greben se lomi po odsekih, spredaj oster rob, za njim pena, ki pocasi razpade
 float lk=0.,lf=0.;if(lom>.01&&r<1000.&&pl>.5){float rz=texture(rip,p*.031+.2).b*.6+texture(rip,p*.0093).b*.4+(texture(rip,p*.12).b-.5)*.35;for(int i=2;i<4;i++){float k=length(val[i].xy),f=dot(val[i].xy,a)-val[i].z*cas,q=1.5708-f+.35*sin(dot(vec2(-val[i].y,val[i].x),a)/k*.11+float(i)*2.)+(rz-.5)*k*9.,cr=floor(q/6.2831853),lag=q-cr*6.2831853,Y=dot(vec2(-val[i].y,val[i].x),a)/k,n=textureLod(sum,vec2(Y/260.+float(i)*.37,cr*.137+cas*.005),0.).r,w=smoothstep(.25,.95,val[i].w)*min(1.,lom*1.6),M=smoothstep(.56-.16*lom,.72-.14*lom,n)*w,s=lag/k,n2=0.,M2=0.;if(lag>4.6){/* pred grebenom velja ze naslednji val, zato na meji ni reza */n2=textureLod(sum,vec2(Y/260.+float(i)*.37,(cr+1.)*.137+cas*.005),0.).r;M2=smoothstep(.56-.16*lom,.72-.14*lom,n2)*w;}
  lk=max(lk,max(M*exp(-s/(4.+9.*lom))*(1.-smoothstep(5.6,6.28,lag)),M2*smoothstep(5.55,6.28,lag)));lf=max(lf,smoothstep(.50-.16*lom,.88-.14*lom,n2)*M2*smoothstep(4.7,6.,lag)*(1.-smoothstep(6.05,6.28,lag)));}}
 // drobni valcki v treh velikostih, ukrivljeni in prelivajoci se, da se vzorec ne ponavlja
 vec2 wb=vec2(sin(p.y*.0105+p.x*.0035),sin(p.x*.0085-p.y*.0055))*14.+vec2(sin(p.y*.0305+1.7),sin(p.x*.0265+.6))*4.4;float mk=smoothstep(.35,.65,texture(rip,p*.00235+.31).b);
 vec4 r1=mix(texture(rip,(p+wb)*.0185+w*.011),texture(rip,ro(.31,.95)*(p-wb)*.026+w*.013+.37),mk),r2=mix(texture(rip,ro(.80,.60)*(p+wb*.6)*.0535+w*.021),texture(rip,ro(-.47,.88)*(p-wb*.4)*.0415+w*.017+.61),1.-mk),r3=texture(rip,ro(.92,-.39)*p*.00865-w*.004);
 float da=1.-smoothstep(400.,2600.,r);vec2 rp=((r1.xy-.502)*.85+(r2.xy-.502)*.5+(r3.xy-.502)*.5)*mix(.16,1.,da*da)*mix(.10,.62,smoothstep(60.,420.,r));
 vec2 uA=p/64.+.5/256.;float bz1=1.-smoothstep(220.,900.,r);if(bz1>0.){vec4 s1=texture(fB,uA),s2=texture(fB,ro(.7547,.6561)*p/41.+.37);nn-=(s1.xy*.95+ro(.7547,-.6561)*s2.xy*.30)*pl*bz1;}
 float gu=texture(rip,p*.00155+w*.0016).b*.65+texture(rip,p*.00415-w*.002).b*.35;rp*=.55+gu*.95;
 float cl=1.-smoothstep(28.,190.,r);if(cl>0.){float c2=1.-smoothstep(10.,60.,r);rp+=((texture(rip,ro(.6,.8)*p*.1315+w*.034).xy-.502)*.72+(texture(rip,p*.205-w*.027).xy-.502)*.60)*cl*.44;if(c2>0.&&nizk<.5){/* v manjsi sliki tega vzorca ni vec: drobne valcke doda nizkoS */rp+=(texture(rip,ro(.28,.96)*p*.465+w*.06).xy-.502)*.55*c2*cl*.44;}}
 // sunki: temne, hrapave lise hitijo z vetrom
 float re=0.,fv=1.;vec2 vt=vec2(dot(p,veterG),dot(p,vec2(-veterG.y,veterG.x)));if(vetP.w>.5){vec2 u=(kam.xz-vetP.xy+vB)/vetP.z,e=min(u,1.-u);float w=smoothstep(0.,.08,min(e.x,e.y));if(w>0.)fv=mix(1.,texture(vetT,u).r*2.,w);}
 float zav=smoothstep(.22,.85,fv);if(sun>.01){re=smoothstep(.44,.66,texture(sum,vec2(vt.x*.8-cas*11.,vt.y)/520.).r*.65+texture(sum,vec2(vt.x-cas*14.,vt.y*1.3)/170.).g*.35)*sun*(1.-.85*smoothstep(1300.,5500.,r))*(1.-smoothstep(9000.,30000.,r))*zav;rp*=1.+re*1.0;}
 {float la=1.-smoothstep(.14,.32,hrap);rp*=mix(1.,.40+3.0*re,la)*mix(.30,1.,zav)*(1.+.25*max(0.,fv-1.));nn*=mix(.62,1.,zav);}
 rp*=hrap;
 if(dez>.02&&r<90.){float kd=exp(-r/26.)*dez;for(int i=0;i<2;i++){vec2 q=p*(i==0?2.1:3.3)+float(i)*7.3,c=floor(q);vec3 h=fract(vec3(dot(c,vec2(.1271,.3117)),dot(c,vec2(.2695,.1833)),dot(c,vec2(.4192,.0713)))*43.758);h=fract(h+dot(h,h.yzx+19.19));float t=fract(cas*1.5+h.z);vec2 e=fract(q)-.25-.5*h.xy;float l=length(e);rp+=normalize(e+1e-4)*sin((l-t*.42)*46.)*exp(-abs(l-t*.42)*22.)*(1.-t)*kd*.75;}}
 // valovi, ki jih naredi jadrnica
 vec2 bz=vec2(0);if(wkM.w>.5){vec2 u=(kam.xz-wkM.xy+vB)/wkM.z;if(all(greaterThan(u,vec2(.004)))&&all(lessThan(u,vec2(.996)))){vec2 e=min(u,1.-u);bz=(r<70.?mix(mehko(wk,u,float(textureSize(wk,0).x),0.).rg,textureLod(wk,u,0.).rg,smoothstep(45.,70.,r)):textureLod(wk,u,0.).rg)*smoothstep(.004,.07,min(e.x,e.y));}}
 if(wP.z>.5){float w=1.-smoothstep(.27,.42,length(vR.xz-wC)/wP.z);if(w>0.){float ce=wP.z/256.,l=clamp(log2(r*.0016/ce)+.5*log2(1./max(V.y,.06)),0.,5.);vec2 uq=(wP.xy+vB)/wP.z+.5/256.,q=l<1.5?mix(mehko(fB,uq,256.,l).zw,textureLod(fB,uq,l).zw,smoothstep(.8,1.5,l)):textureLod(fB,uq,l).zw;nn-=q*w*4.4/(1.+6.*length(q));}}
 float mir=smoothstep(.05,.8,bz.y);rp*=1.-.62*mir;nn*=1.-.18*mir;
 vec3 n=normalize(vec3(nn.x-rp.x,1.,nn.y-rp.y));
 float nv=max(dot(n,V),.02),F=.02+.98*pow(1.-nv,5.),Fm=.02+.98*pow(1.-max(V.y,.02),5.);F=min(mix(F,Fm*.8,.38),mix(.62,.40,smoothstep(80.,900.,r)))*(1.-.50*re);
 // svetloba skozi vodo
 vec2 zv_=(textureLod(sum,vA/7300.,4.).rg-.5)*1500.,qA=mat2(.819,.574,-.574,.819)*vA;float dp=smoothstep(900.,5000.,r); // brez ponavljanja: zvit in zasukan vzorec, dalec se umiri
 float sv=max(sonce.y,.10),pot=g*(1.+.55/max(V.y,.35)),vd=1.-smoothstep(62.,78.,pot);vec3 dno=vec3(.30,.30,.24);vec2 dqx=dFdx(p),dqy=dFdy(p);
 if(vd>0.){float ps=mix(texture(sum,(vA+zv_)/330.).r*.3+texture(sum,(qA-zv_)/470.).r*.2+texture(sum,vA/71.).g*.25,.375,dp*.75)+texture(sum,(qA+zv_*.6)/2900.).r*.25,bd=mF*(1.-smoothstep(70.,170.,r))*(1.-smoothstep(9.,14.,g)),vod=bd>.98?.5:texture(sum,(p+n.xz*min(g,4.)*1.4)/6.).g;
  dno=mix(dno,mix(vec3(.60,.57,.45)*(.82+.36*vod),vec3(.09,.15,.09),smoothstep(.44,.62,ps)*smoothstep(2.,7.,g)*.8),vd);
  // pravo dno od blizu: pesek z gubami, skale, pozidonija; tocka na dnu je tam, kamor lomljeni zarek res pade
  if(bd>.01){vec2 dq=d.xz*.75/sqrt(1.-.5625*dot(d.xz,d.xz))*min(g,9.),q=p+dq+n.xz*min(g,4.)*.7,qx=dqx,qy=dqy;
   float m1=texture(sum,(vA+dq)/71.).r*.62+texture(sum,(qA+dq)/23.).g*.38,sk=0.,tr=0.;vec4 t=mat(q/8.,18.,qx/8.,qy/8.);float gb=t.g*t.g;vec3 b=vec3(.64,.59,.45)*t.rgb*mix(1.,gb,.75)*(.62+.85*ps);
   float ks=m1-.055*min(g,6.)+.05;if(ks>.40){vec4 a=mat(q.yx/8.+.3,5.,qx.yx/8.,qy.yx/8.);sk=smoothstep(.50,.56,ks+a.a*.30);b*=1.-.55*smoothstep(.40,.52,ks+a.a*.30);b=mix(b,vec3(.27,.255,.17)*a.rgb*(.75+.9*(a.a+.3)),sk);}
   float kt=m1*.6+ps*.55-.09;if(kt>.42&&g>2.){vec4 a=mat(q/4.,9.,qx/4.,qy/4.);tr=smoothstep(.50,.55,kt+a.a*.22)*smoothstep(2.,4.,g);b=mix(b*(1.-.35*smoothstep(.42,.52,kt)*smoothstep(2.,4.,g)),vec3(.055,.10,.045)*a.rgb,tr);}
   dno=mix(dno,b,bd);}}
 if(g<9.&&r<700.){vec2 q=p+n.xz*min(g,4.)*.8;float ca=min(texture(rip,q*.046+cas*vec2(.012,.009)).b,texture(rip,q*.0395-cas*vec2(.010,.013)).b);dno*=1.+pow(smoothstep(.30,.60,ca),2.)*exp(-g*.20)*smoothstep(.15,1.,g)*2.1*sv*min(1.,sSonce.g);}
 vec3 sig=vec3(.36,.066,.046)*1.25,luc=sSonce*sv*.42+sAmb*.72;vec3 raz=mix(mix(vec3(.004,.105,.112),vec3(.0022,.046,.096),smoothstep(3.,17.,g)),vec3(.0022,.030,.070),smoothstep(17.,60.,g));
 vec3 c=dno*luc*exp(-sig*pot)*.80+raz*luc*1.35*(1.-exp(-(sig+vec3(.02,.035,.03))*pot*.85));
 // sonce presveti tanke grebene
 c+=vec3(.01,.10,.085)*sSonce*pow(max(dot(V,-sonce),0.)*.5+.5,3.)*max(0.,vC)*min(1.,abs(val[2].w)*2.+val[4].w*4.+.25)*zr*.60;
 {vec2 vv=normalize(V.xz+1e-5);float st=max(0.,dot(nn,vv)),pr=pow(max(0.,-dot(vv,normalize(sonce.xz+1e-5)))*.5+.5,2.);c+=vec3(.012,.115,.105)*(sSonce*.75+sAmb*.5)*smoothstep(.10,.55,st)*(.25+.75*pr)*exp(-r/160.)*smoothstep(-.2,.7,vC);}
 vec3 R=reflect(d,n);R.y=sqrt(R.y*R.y+.012)+mix(.0,.18,smoothstep(60.,900.,r));vec3 Rn=normalize(R),od=nebo(Rn,0.);if(obK.y>.5){vec4 q=textureLod(obM,obU(Rn),0.);float ka=q.a*mix(.88,.20,smoothstep(.06,.38,V.y));od=mix(od,obB(q,Rn),ka);}od*=mix(vec3(.80,.93,1.),vec3(1),smoothstep(.2,.7,sObzor.r));float sen=1.;
 if(lad.w>.5&&r<220.){vec2 u0=gl_FragCoord.xy*zrR;if(lad.w>1.5&&u0.x>zrB.x&&u0.y>zrB.y&&u0.x<zrB.z&&u0.y<zrB.w){vec2 u=u0;float q=22./(r+14.);vec2 e=n.xz*q,f=vec2(.0035,.010)*q*(.6+hrap)*(.35+2.6*abs(fract(r2.b*9.+r1.b*7.)-.5));vec4 m=(texture(zrT,u+e*vec2(.09,.24)+f)+texture(zrT,u+e*vec2(-.04,.15)-f)+texture(zrT,u+e*vec2(.05,.33)+f*vec2(-1.6,1.4))+texture(zrT,u+e*vec2(.02,.08)+f*vec2(1.4,-1.8)))*.25;od=mix(od,m.rgb/max(m.a,.01),smoothstep(.0,1.,m.a)*mix(.92,.70,clamp(hrap*.8,0.,1.)));}
  vec4 q=sM*vec4(vR+vec3(n.x,0.,n.z)*1.2,1.);vec3 u=q.xyz*.5+.5;if(all(greaterThan(u,vec3(.01)))&&all(lessThan(u,vec3(.99)))){vec2 G=u.xy*160.-.5,g0=floor(G),gf=G-g0;gf=gf*gf*(3.-2.*gf);vec4 a;for(int i=0;i<4;i++)a[i]=step(u.z-.002,textureLod(sT,(g0+vec2(float(i&1),float(i>>1))+.5)/160.,0.).r);sen=mix(mix(a.x,a.y,gf.x),mix(a.z,a.w,gf.x),gf.y);}c*=mix(.66,1.,sen);}
 {float vh=clamp(vC,-1.2,1.2)*visV*exp(-r/mix(700.,1700.,dalV))*pl;c*=1.+vh*.42;c+=vec3(.003,.036,.043)*(sSonce*.5+sAmb)*max(vh,0.)*.9;float ob=dot(nn,normalize(sonce.xz+1e-5));c*=1.+clamp(ob*1.1,-.28,.34);F*=1.-.18*max(-vh,0.);}
 c=mix(c,od,F);
 {vec3 H=normalize(sonce+V),nl=n;float bl=1.-smoothstep(40.,230.,r),mk=nizk>.5?bl:0.;/* blizu v manjsi sliki le mehak sij brez zrn */if(mk>.0)nl=normalize(mix(n,vec3(nn.x,1.,nn.y),.75*mk));if(nizk<.5&&bl>0.&&obl<.96&&dot(n,H)>.90){vec2 m=texture(rip,ro(.86,.51)*p*.71+vec2(cas*.045,-cas*.03)+n.xz*.10).xy+texture(rip,ro(.34,-.94)*p*1.63-vec2(cas*.05,cas*.035)).xy*.8+texture(rip,ro(-.62,.785)*p*.29+cas*.021).xy*.7-1.255;nl=normalize(n+vec3(m.x,0.,m.y)*.34*bl);}float nh=max(dot(nl,H),0.),al=mix(.0072,.012,smoothstep(80.,1400.,r))+hrap*.0040+mk*.020,dn=nh*nh*(al-1.)+1.,D=al/(3.1416*dn*dn);D/=1.+D/22.;c+=sen*sSonce*D*mix(1.,.34,smoothstep(.35,.8,V.y))*(.02+.98*pow(1.-max(dot(H,V),0.),5.))*.42*(1.-.82*mk);}
 // bleščanje: drobne iskre v soncevi ali lunini poti; vzorec se z razdaljo veca, zato iskra ostane majhna in ne miglja
 if(obl<.96&&nizk<.5){/* v manjsi sliki jih doda nizkoS v polni ostrini */vec3 H=normalize(sonce+V);float kb=smoothstep(.950-.02*hrap,.998,dot(normalize(vec3(nn.x*.8,1.,nn.y*.8)),H))*(1.-smoothstep(2500.,7000.,r))*mix(.45,1.,smoothstep(8.,45.,r))*sen;if(kb>.02){float L=log2(max(r,6.)/6.*clamp(zrR.y*760.,.75,1.7)),i=floor(L);vec2 q=p*1.85*exp2(-i),t1=vec2(cas*.031,-cas*.023),t2=vec2(-cas*.027,cas*.035);mat2 R1=ro(.6,.8);
  float w=smoothstep(.35,.65,L-i),s=0.,lo=clamp(log2(r*zrR.y/max(V.y,.08)*1.5*exp2(-i)*float(textureSize(rip,0).x))-.9,1.6,3.4);/* dve velikosti le v ozkem prehodu, drugod ena: polovica branj */if(w<1.)s+=(1.-w)*iskra(textureLod(rip,q+t1,lo).b+textureLod(rip,R1*q*1.31+t2,lo).b);if(w>0.)s+=w*iskra(textureLod(rip,q*.5+t1,lo-1.).b+textureLod(rip,R1*q*.655+t2,lo-1.).b);c+=sSonce*s*kb*(noc>.6?2.2:1.25)*(1.-.75*obl);}}
 // luci krajev: navpicne proge na nocni vodi (luT: razdalja do obale in moc luci po smereh)
 if(noc>.35){vec2 l=textureLod(luT,vec2(atan(d.x,-d.z)/6.2831853+.5+(n.x*d.z-n.z*d.x)*.004,.5),0.).rg;if(l.y>.02){float R=60.*exp(l.x*5.01),r0=R*max(kam.y,1.2)/(max(kam.y,1.2)+9.);if(r<R*1.02){vec2 Q=kam.xz+normalize(d.xz)*R;float t=textureLod(sum,Q/310.,0.).r*.5+textureLod(sum,Q/83.,0.).g*.5,lg=log(r/r0),w=lg<0.?exp(-lg*lg*(.55+hrap)):1.,z=smoothstep(.30,.78,texture(rip,p*.085+w*.02).b*.5+r1.b*.5);
  c+=mix(vec3(1.,.50,.19),vec3(1.,.80,.52),smoothstep(.55,.75,t))*smoothstep(.50,.68,t)*w*l.y*noc*(.10+.75*z)*mix(.55,.22,clamp(hrap,0.,1.))*exp(-R/9000.);}}}
 // jadrnica: senca pod trupom
 if(lad.w>.5){vec2 q=vR.xz-lad.xy;float y=dot(q,ladV),x=dot(q,vec2(-ladV.y,ladV.x));c*=1.-.42*exp(-max(0.,length(vec2(x/(2.2*ladM.x),y/(6.6*ladM.y)))-.85)*5.);}
 c=mix(c,vec3(.050,.215,.255)*luc*1.1,smoothstep(.04,1.0,bz.x*.8+bz.y*.30)*.42);
 c+=vec3(.005,.060,.062)*(sSonce*.8+sAmb)*lf*(.55+.8*r1.b)*smoothstep(6.,30.,r)*exp(-r/260.);
 // pena: lomljeni grebeni, vetrne proge, obala, brazda
 float pe=0.,ce=texture(rip,p*.0275+w*.006+n.xz*.05).a,fi=texture(rip,p*.105-w*.01).b;
 if(pen>.003){float kr=smoothstep(.62-.36*pen,1.02-.36*pen,str*mix(1.5,.80,smoothstep(.75,1.35,pen))+(r1.b-.5)*1.1+max(vC,0.)*.22)*smoothstep(.25,.85,ce*.55+fi*.65)*exp(-r/420.)*1.25;
  float dl=0.;if(r>90.&&r<13000.)dl=smoothstep(.735-.115*pen-.05*re,.80-.10*pen-.04*re,texture(sum,vec2(vt.x-cas*2.6,vt.y*.42)/83.).r*.55+texture(sum,vec2(vt.y*.5+vt.x*.31,vt.x-cas*2.2-vt.y*.12)/27.).g*.45)*smoothstep(90.,420.,r)*(1.-smoothstep(4000.,13000.,r))*smoothstep(.36,.62,texture(sum,vec2(vt.x-cas*3.,vt.y)/437.).r*.6+texture(sum,vec2(vt.y,vt.x-cas*3.)/143.).g*.4+.10*re)*mix(1.,.55,smoothstep(600.,3500.,r));
  pe+=max(kr,dl)*smoothstep(1.,5.,g)*zav;}
 if(lk>.02){float z1=texture(rip,p*.052+n.xz*.04).a*.55+fi*.35+texture(rip,p*.0135-w*.004).b*.30;float z2=texture(rip,ro(.6,.8)*p*.19+n.xz*.03).a*.5+texture(rip,p*.41+n.xz*.03).a*.5;z1=mix(z1,z1*.55+z2*.62,1.-smoothstep(40.,130.,r));float pr1=texture(rip,vec2(dot(p,veterG*1.),dot(p,vec2(-veterG.y,veterG.x)))*vec2(.016,.085)).a;pe+=smoothstep(1.10-lk*.62,1.50-lk*.44,z1+lk*.10+(pr1-.5)*.75*(1.-lk))*(.16+.70*lk*lk)*exp(-r/420.);}
 if(prog>.01){float pr=texture(rip,vec2(vt.x*.0060+cas*-.013,vt.y*.085)*.62).b*.6+texture(rip,vec2(vt.x*.0145-cas*.03,vt.y*.23)).b*.4;pe+=smoothstep(.54,.80,pr)*(.25+.75*re)*(.5+.5*fi)*prog*zav*exp(-r/520.)*.42*smoothstep(.5,3.,g)*smoothstep(25.,120.,r);}
 if(g<2.2+pen*3.){float zi=texture(rip,p*.006).b*7.,tk=.10+(.10+.30*min(1.,val[1].w+val[3].w*2.))*(.5+.5*sin(cas*.62+zi)),ck=smoothstep(.20,.72,ce*.55+fi*.55),ob=exp(-r/3500.);float cb=1.-smoothstep(60.,150.,r);if(cb>0.){float l2=texture(rip,ro(.6,.8)*p*.19+n.xz*.03).a*.45+texture(rip,p*.41+n.xz*.03).a*.33+texture(rip,p*.83).b*.30;ck=mix(ck,ck*.45+.55*smoothstep(.30,.86,l2+ce*.12),cb*.85);}float ro_=1.-smoothstep(tk*.40,tk+.18,g);pe+=ro_*(.42+.58*ck)*.8*ob;float fo=fract(g*.62+cas*.085+zi*.12);pe+=smoothstep(.36,.5,fo)*(1.-smoothstep(.5,.62,fo))*smoothstep(.12,.4,g)*(1.-smoothstep(.9+pen*2.,2.1+pen*3.,g))*ck*(.14+pen)*ob;}
 if(bz.x>.004){float bf=1.-smoothstep(35.,130.,r),wf=clamp(bz.x,0.,1.),n1=texture(rip,p*.0415+n.xz*.03).a,n2=texture(rip,ro(.8,.6)*p*.105+n.xz*.02).a,n3=texture(rip,p*.185).b,wn=n1*.40+n2*.34+n3*.34;if(bf>0.){float n4=texture(rip,ro(.6,-.8)*p*.33+n.xz*.03).a,n5=texture(rip,ro(-.28,.96)*p*.74+n.xz*.03).a;wn+=((n4-.5)*.42+(n5-.5)*.30)*bf;}pe+=smoothstep(.80-wf*.55,1.50-wf*.42,wn+wf*.12)*smoothstep(0.,.35,wf)*(.18+.62*wf);}
 if(pen>.02&&r<700.){float ga=texture(fA,uA).a;if(r<90.&&ga>.004)ga=mix(min(1.,mehko(fA,uA,256.,0.).a*1.12),ga,smoothstep(50.,90.,r));float gb=ga*smoothstep(.02,.35,pen)*zav*(1.-smoothstep(200.,700.,r));pe+=gb*smoothstep(.35,.95,ce*.5+fi*.6+gb*.25)*smoothstep(.40,.62,texture(sum,p/190.).r+.12*re)*1.1*smoothstep(1.,4.,g);
  float ob2=exp(-r/160.);if(pe>.01&&g>2.5&&nizk<.5){float la=texture(rip,ro(.6,.8)*p*.135+n.xz*.03).a*.5+texture(rip,p*.29+n.xz*.03).a*.32+texture(rip,p*.41).b*.34;pe=mix(pe,smoothstep(.94-min(pe,.80)*.72,1.22-min(pe,.80)*.50,la+min(pe,.8)*.12)*min(1.,pe*1.5+.2),ob2);}}
 // v manjsi sliki gre v alfo samo gostota pene; cipkast vzorec in barvo doda nizkoS v polni ostrini
 if(pe>.012&&nizk<.5){float bp=exp(-r/240.),t1=texture(rip,p*.23+n.xz*.04).b,t2=texture(rip,ro(.6,.8)*p*.71).b;vec3 pb=vec3(.80,.84,.86)*(sSonce*sv*.40+sAmb*1.02)*mix(1.,.42+.55*t1+.45*t2,bp)*(1.+clamp(dot(nn,normalize(sonce.xz+1e-5))*.7,-.22,.22)*bp);c=mix(c,pb,clamp(pe,0.,.92)*mix(1.,.62+.38*smoothstep(.3,.7,t1*.5+ce*.5),bp));}
 // daljni veliki valovi: strmina proti gledalcu je temna, greben svetel in penast, zato se vidijo do obzorja
 if(dalV>.01&&r>110.){float q=dalV*smoothstep(110.,380.,r)*(1.-smoothstep(1700.,2500.,r))*pl,gb=smoothstep(.55,1.25,vC+(ce-.5)*.9+(fi-.5)*.5);c*=1.+q*(clamp(vC*.55,-.42,.30)-clamp(dot(nn,normalize(V.xz+1e-5))*1.5,-.12,.42));if(nizk>.5)pe=max(pe,q*gb*.62);else c=mix(c,vec3(.80,.84,.86)*(sSonce*sv*.40+sAmb*1.02),q*gb*.62);}
 if(svl.w>0.&&r<60.){vec3 q=svl.xyz-vR;float e=dot(q,q);q=normalize(q);c+=svl.w*(vec3(.05,.34,.28)*(.55+.45*n.y)*2.2/(e+2.2)+vec3(1.,.80,.50)*pow(max(dot(normalize(n),normalize(q+V)),0.),70.)*5./(e+3.));}
 o=vec4(film(zrak(c,d,r)),nizk>.5?clamp(pe*.66,0.,1.):1.);}`};

export const neboS={v:SKUPNO+`in vec2 position;out vec2 vP;void main(){vP=position;gl_Position=vec4(position,.99999,1.);}`,
f:SKUPNO+OBU+`in vec2 vP;out vec4 o;uniform mat4 obr;uniform float nizk;uniform vec2 oblP;uniform sampler2D obA,obC;
float zv(vec3 d){vec3 p=d*190.,c=floor(p);vec3 q=fract(c*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);float h=fract((q.x+q.y)*q.z);if(h<.965)return 0.;vec3 f=fract(p)-.5;return smoothstep(.34,.0,length(f))*pow((h-.965)/.035,3.)*(.75+.25*sin(cas*3.+h*900.));}
void main(){vec4 p=obr*vec4(vP,1.,1.);vec3 d=normalize(p.xyz/p.w);if(d.y<-.03&&kam.y<20000.){o=vec4(film(sObzor*.5),1.-nizk);return;}
 float lu=smoothstep(.88,.99,noc);vec3 c=nebo(d,1.-lu);
 if(noc>.5&&d.y>0.){c+=vec3(.75,.82,1.)*zv(d)*smoothstep(.0,.25,d.y)*(noc-.5)*2.*(1.-obl)*.9;float m=dot(d,sonce);vec3 t=d-sonce*m;float R=length(t)/.0135;if(m>0.&&R<1.15){float pg=texture(sum,t.xy*9.+.3).r;c=mix(c,vec3(1.05,1.02,.92)*(.62+.6*pg)*(1.-obl*.8),smoothstep(1.06,.96,R)*lu);}}
 if(obK.y>.5){if(d.y>0.){vec2 u=d.xz/(d.y+.12);
  // visoki tanki oblaki, nato kopasti iz panorame; droben sum izostri robove
  float ci=smoothstep(.42,.78,texture(sum,vec2(u.x*.9+u.y*.35,u.y*.22-u.x*.1)*.16+oblP*.00012).r*.7+texture(sum,vec2(u.x+u.y*.5,u.y*.3-u.x*.12)*.62+oblP*.0002).g*.3)*smoothstep(.03,.30,d.y);c=mix(c,sSonce*.34+sAmb*.75+sObzor*.35,ci*.34*(1.-obl*.8));
  vec2 v=obU(d);vec4 q=mix(textureLod(obA,v,0.),textureLod(obC,v,0.),obK.x);if(q.a>.003){float e=texture(sum,u*1.9+oblP*.0009).g*.6+texture(sum,u.yx*4.7+oblP*.0009).g*.4-.5,a=clamp(q.a+e*2.6*q.a*(1.-q.a)*smoothstep(.02,.15,d.y),0.,1.);vec3 b=obB(q,d);c=mix(c,b*(1.+e*.10),a*smoothstep(0.,.018,d.y));}c=fronta(c,d,d.y);}}
 else if(d.y>.012){vec2 u=d.xz/(d.y+.12),v=oblP;float a=texture(sum,u*.055+v*.0006).r*.6+texture(sum,u.yx*.17+v.yx*.0008).g*.4;float me=mix(.80,.30,obl),ob=smoothstep(me-.19,me+.08,a)*smoothstep(.012,.20-.12*obl,d.y);
  float gs=smoothstep(me-.05,me+.22,a);vec3 sv=sSonce*.36+sAmb*.62+sObzor*obl*.45,te=mix(sv,(sAmb*.55+sObzor*.42)*(.62+.30*a),obl*.85);c=mix(c,mix(sv,te,gs*obl+obl*.4),ob*mix(.5,.93,obl));c=fronta(c,d,d.y);}
 o=vec4(film(c),1.-nizk);}`};

// raztegne manjso sliko morja in neba: bikubicno (5 branj), da ostane mehko, brez kvadratkov in brez meglenosti
export const nizkoS={v:SKUPNO+`in vec2 position;out vec2 u;flat out vec3 vO,vO1,vO2,vO3;uniform mat4 obr;void main(){u=position*.5+.5;gl_Position=vec4(position,.99999,1.);vec4 h=obr*vec4(0.,0.,1.,1.);vec3 e=normalize(h.xyz/h.w),luc=sSonce*max(sonce.y,.10)*.42+sAmb*.72;/* barva neba minus barva vode: toliko se pika spremeni, ko jo valcek nagne */vO=film(nebo(normalize(vec3(e.x,.22,e.z)),0.)*.9)-film(vec3(.0024,.036,.078)*luc*1.3);/* nebo nad pogledom na treh visinah: tja kazejo valcki ob colnu */vec2 z=normalize(e.xz+1e-5);vO1=nebo(normalize(vec3(z.x,.06,z.y)),0.);vO2=nebo(normalize(vec3(z.x,.45,z.y)),0.);vO3=nebo(normalize(vec3(z.x*.3,1.,z.y*.3)),0.);}`,
f:SKUPNO+`in vec2 u;flat in vec3 vO,vO1,vO2,vO3;out vec4 o;uniform sampler2D nzT,nzD,rip,fB;uniform vec4 val[8];uniform vec2 zrR;uniform float ostr,hrap,dez,drob;uniform vec2 kP,oblP;uniform mat4 obr,projectionMatrix,viewMatrix;
mat2 ro(float c,float s){return mat2(c,s,-s,c);}
void main(){vec2 n=vec2(textureSize(nzT,0)),q=u*n,v=vec2(0.),p=vec2(0.);float r=1e5,gl=0.,dF=0.,rb=0.;vec3 e=vec3(0.,0.,-1.);
 // drobni valcki v polni ostrini: tocko na valu dobimo iz globine manjse slike
 {ivec2 g=ivec2(floor(q-.5)),M=ivec2(n)-1;vec2 f=q-.5-vec2(g);float d0=texelFetch(nzD,clamp(g,ivec2(0),M),0).r,d1=texelFetch(nzD,clamp(g+ivec2(1,0),ivec2(0),M),0).r,d2=texelFetch(nzD,clamp(g+ivec2(0,1),ivec2(0),M),0).r,d3=texelFetch(nzD,clamp(g+1,ivec2(0),M),0).r,D=mix(mix(d0,d1,f.x),mix(d2,d3,f.x),f.y);
  if(max(max(d0,d1),max(d2,d3))<1.){float z=abs(projectionMatrix[3][2]/(D*2.-1.+projectionMatrix[2][2]));
   // rob grebena: globina skoci bolj kot na ravni vodi; tam ni drobnih valckov, slika pa se zgladi vzdolz grebena
   {vec4 zz=abs(projectionMatrix[3][2]/(vec4(d0,d1,d2,d3)*2.-1.+projectionMatrix[2][2]));float z0=min(min(zz.x,zz.y),min(zz.z,zz.w)),z1=max(max(zz.x,zz.y),max(zz.z,zz.w)),ra=2./(n.y*projectionMatrix[1][1])*z0/max(kam.y,1.5);rb=smoothstep(3.,6.,(z1/z0-1.)/ra);int X=f.x<.5?0:1;vec2 zy=abs(projectionMatrix[3][2]/(vec2(texelFetch(nzD,clamp(g+ivec2(X,-1),ivec2(0),M),0).r,texelFetch(nzD,clamp(g+ivec2(X,2),ivec2(0),M),0).r)*2.-1.+projectionMatrix[2][2]));/* se vrstica nad in pod: rob se zgladi z obeh strani */z0=min(z0,min(zy.x,zy.y));z1=max(z1,max(zy.x,zy.y));rb=max(rb,smoothstep(2.6,5.,(z1/z0-1.)/(ra*3.)))*smoothstep(6.,14.,z0);}vec4 h=obr*vec4(u*2.-1.,1.,1.);e=normalize(h.xyz/h.w);vec3 nap=-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);r=z/max(dot(e,nap),.05);p=(e*r).xz+kP;
   if(r<900.&&ostr>.01){vec2 W=oblP,V=normalize(-e.xz+1e-5),S=normalize(sonce.xz+1e-5);float str=smoothstep(.20,.50,-e.y)/* pogled navzdol: tam valcke vidimo po svetlobi v vodi in odsevu neba, zato dobijo pravi naklon za ta veter (Cox in Munk) in segajo dlje */,bl=1.-smoothstep(45.,mix(95.,150.,str),r);
    // blizu kamere: sirok, mehak valcek; drugi vzorec je zvit po prvem, zato se ne poravnata v brazde
    // isti izracunani valovi kot v velikem morju, le v manjsem merilu in zasukani: prave podolgovate oblike namesto zrnatega suma
    if(bl>0.){mat2 A=ro(.974,.225),B=ro(.930,-.367);v=texture(fB,A*p*.0672+W*.0030,str*.9).xy*A*mix(.80,1.05,str);if(str>.02){/* od zgoraj nosijo sliko meter dolgi valcki; brez njih je voda le modra barva */mat2 D=ro(.829,.559);v+=texture(fB,D*p*.0371+W*.0019,.6).xy*D*.85*str;}float b2=(1.-smoothstep(10.,34.,r))*mix(1.,.55,str);if(b2>0.)v+=texture(fB,B*p*.214+W*.0105+v*.02).xy*B*.66*b2;float b3=(1.-smoothstep(6.,20.,r))*(1.-str);if(b3>0.){mat2 C=ro(.59,.807);v+=texture(fB,C*p*.61+W*.034+v*.03).xy*C*.50*b3;}v*=ostr*bl*mix(1.,drob,str);}
    // pravi drobni valovi (isti vzorci kot v morju): razlika med ostrim in mehkim branjem je prav tisto, kar je manjsa slika izgubila
    // pri strmem pogledu v vodo se odsev skoraj ne spremeni, zato se tam ne bere
    {float fr=1.-max(-e.y,.05);fr*=fr;fr*=fr*3.565;if(fr>.10&&r<700.){vec2 uA=p/64.+.5/256.;float BI=clamp(.45-log2(n.y*zrR.y),.4,2.2);vec2 z=(texture(fB,uA).xy-texture(fB,uA,BI).xy)*(1.-smoothstep(220.,700.,r))*1.02;
     float cl=1.-smoothstep(28.,110.,r);if(cl>0.){vec2 ua=ro(.6,.8)*p*.1315+W*.034;z+=(texture(rip,ua).xy-texture(rip,ua,BI).xy)*cl*.42*hrap;}
     dF=dot(z,V)*fr*smoothstep(.10,.22,fr);}}
    // odsevi sledijo drobnim valckom, zato rob med svetlo in temno vodo ni zamegljen
    v*=1.-rb;dF*=1.-rb;q.y+=dot(v,V)*1.7*smoothstep(6.,30.,r);
    gl=dot(v,S)*mix(.30,1.45,smoothstep(.18,.60,-e.y))*min(1.,sSonce.g*.5);/* od zgoraj: pobocja proti soncu prepustijo vec svetlobe v vodo */}}}
 vec2 c=floor(q-.5)+.5,f=q-c,f2=f*f,f3=f2*f;const float K=-.60;
 vec2 w0=K*(f3-2.*f2+f),w1=(K+2.)*f3-(K+3.)*f2+1.,w2=-(K+2.)*f3+(2.*K+3.)*f2-K*f,w3=K*(f2-f3),w=w1+w2,m=(c+w2/w)/n,a=(c-1.)/n,b=(c+2.)/n;
 float v0=w.x*w0.y,v1=w0.x*w.y,v2=w.x*w.y,v3=w3.x*w.y,v4=w.x*w3.y;vec4 s=(texture(nzT,vec2(m.x,a.y))*v0+texture(nzT,vec2(a.x,m.y))*v1+texture(nzT,m)*v2+texture(nzT,vec2(b.x,m.y))*v3+texture(nzT,vec2(m.x,b.y))*v4)/(v0+v1+v2+v3+v4);if(rb>.02){vec4 t=(texture(nzT,(q+vec2(-3.4,-.8))/n)+texture(nzT,(q+vec2(3.4,.8))/n)+texture(nzT,(q+vec2(-3.4,.8))/n)+texture(nzT,(q+vec2(3.4,-.8))/n))*.6+(texture(nzT,(q+vec2(-1.2,-.4))/n)+texture(nzT,(q+vec2(1.2,.4))/n))*.8;s=mix(s,t*.25,rb);}vec3 k=clamp(s.rgb,0.,1.);float pe=clamp(s.a,0.,1.)/.66;
 {float w=1.-clamp(pe*1.3,0.,1.);gl*=w;dF*=w;}k*=1.+gl/(1.+abs(gl)*2.2);
  // odsev neba v valckih po Fresnelu, v pravi svetlobi: barva piksla nazaj v svetlobo, razlika odseva, spet v barvo
  float wn=1.-clamp(pe*1.3,0.,1.);if(wn>.02&&dot(v,v)>1e-7){vec3 n1=normalize(vec3(-v.x,1.,-v.y)),R=reflect(e,n1),y=pow(k,vec3(2.2)),a1=2.51-2.43*y,b1=.03-.59*y,c0=(-b1+sqrt(b1*b1+.56*a1*y))/(2.*a1*.92);float f1=1.-max(-dot(n1,e),.03),f0=1.-max(-e.y,.03),q1=f1*f1,q0=f0*f0;f1=min(.02+.98*q1*q1*f1,.55);f0=min(.02+.98*q0*q0*f0,.55);
   float h1=abs(R.y),h0=-e.y;vec3 L1=mix(mix(vO1,vO2,smoothstep(.05,.45,h1)),vO3,smoothstep(.40,.95,h1)),L0=mix(mix(vO1,vO2,smoothstep(.05,.45,h0)),vO3,smoothstep(.40,.95,h0));vec3 dl=(L1*f1-L0*f0)*.85-c0*(f1-f0);dl*=wn;const vec3 lu=vec3(.25,.65,.10);float m=dot(dl,lu)/max(dot(c0,lu),1e-4);/* svetleje se pristeje, temneje pa sorazmerno, da voda ne postane vijolicno modra */k+=film(m>0.?c0+dl/(1.+m*.32):c0/(1.-m*1.05))-film(c0);}k=max(k+vO*(dF/(1.+abs(dF)*1.6)),k*.45);
 // pena: gostota je iz manjse slike, cipkast vzorec, rob in barva pa v polni ostrini
 if(pe>.01){vec3 b=vec3(.80,.84,.86)*(sSonce*max(sonce.y,.10)*.40+sAmb*1.02);float A=min(pe,.92);if(r<900.){float bp=exp(-r/240.),ob=exp(-r/160.);vec4 q1=texture(rip,ro(.6,.8)*p*.155);vec2 pw=p+(q1.xy-.502)*.42;/* zvit po prvem vzorcu: ni vec enakomerna mreza */vec4 q2=texture(rip,pw*.37),q3=texture(rip,ro(.8,-.6)*pw*.62);float la=q1.a*.34+q2.a*.40+q3.b*.22+q3.a*.20,x=min(pe,.8);if(r<26.)la+=((texture(rip,ro(.6,.8)*p*.71).a-.5)*.34+(texture(rip,p*1.7).b-.5)*.36)*(1.-smoothstep(7.,26.,r));/* tik pred kamero so mehurcki drobnejsi */
   float ct=smoothstep(.94-x*.72,1.22-x*.50,la+x*.12),te=smoothstep(.74-x*.70,1.40-x*.36,la+x*.10);A=min(mix(pe,(ct*.52+te*te*.50)*min(1.,pe*1.5+.2),ob),.92)*mix(1.,.62+.38*smoothstep(.3,.7,q2.b*.5+q1.a*.5),bp)*mix(1.,smoothstep(.04,.34,pe),ob);/* tanka pena blizu se razblini, namesto da bi bila siv madez */b*=mix(1.,.50+.50*q2.b+.42*q3.b,bp)*mix(vec3(1),mix(vec3(.66,.86,.90),vec3(1.05),smoothstep(.10,.75,ct)),bp);/* tanka pena prepusca barvo vode */}
  k=mix(k,film(zrak(b,e,min(r,9e3))),A);}
 // bleščanje sonca in lune: drobne, ciste iskre v polni ostrini, samo na pobocjih valov, ki kazejo proti soncu
 if(obl<.96&&r<2600.&&r>3.){vec3 H=normalize(sonce-e);if(H.y>.80){vec2 a=mod(kam.xz,vec2(8000.))+(e*r).xz,nn=vec2(0);for(int i=0;i<8;i++){float kv=length(val[i].xy);nn-=val[i].xy*val[i].w*cos(dot(val[i].xy,a)-val[i].z*cas)*exp(-r*kv*.008);}
  float kb=smoothstep(.952-.02*hrap,.999,dot(normalize(vec3(nn.x*.8,1.,nn.y*.8)),H))*(1.-smoothstep(1200.,2600.,r))*mix(.55,1.,smoothstep(8.,45.,r));
  if(kb>.02){float L=log2(max(r,6.)/6.),i=floor(L),w=smoothstep(.35,.65,L-i),s2=0.;vec2 W0=oblP,g=p*2.5*exp2(-i),t1=vec2(cas*.031,-cas*.023),t2=vec2(-cas*.027,cas*.035);mat2 R1=ro(.6,.8);float lo=clamp(log2(r*zrR.y/max(-e.y,.08)*1.5*exp2(-i)*1.35*float(textureSize(rip,0).x))-1.2,1.,3.),gm=1.28-.31*smoothstep(.35,.75,texture(rip,p*.031+W0*.02).b);
   if(w<1.){float x=smoothstep(gm-.04,gm+.52,textureLod(rip,g+t1,lo).b+textureLod(rip,R1*g*1.31+t2,lo).b);s2+=(1.-w)*x*x*x;}if(w>0.){float x=smoothstep(gm-.04,gm+.52,textureLod(rip,g*.5+t1,max(lo-1.,.5)).b+textureLod(rip,R1*g*.655+t2,max(lo-1.,.5)).b);s2+=w*x*x*x;}
   k=mix(k,film(sSonce*(noc>.6?2.6:1.5)+k*.2),min(.92,1.-exp(-s2*kb*5.5))*(1.-.75*obl)*(1.-min(pe,1.)));}}}
 o=vec4(clamp(k,0.,1.),1.);}`};
const SVET=`float dif(vec3 n){return max(dot(n,sonce),0.);}vec3 luc(vec3 c,vec3 n,float ao){return c*(sSonce*dif(n)+sAmb*(.6+.4*n.y)*ao+sObzor*.10*max(-dot(n,sonce),0.)+sSonce*vec3(1.08,1.,.82)*(.05*ao*max(sonce.y,.15)*(1.-max(n.y,0.))));}
float hs(float x){return fract(sin(x*12.9898)*43758.547);}`;
// stene: na severu ometi (oker, breskev, krem, siva, beneska rdeca), v Dalmaciji kamen in svetel omet
const OMET=OBM==='sever'?`vec3 omet(float h){return h<.24?vec3(.37,.325,.235):h<.42?vec3(.385,.285,.155):h<.56?vec3(.375,.255,.175):h<.72?vec3(.355,.34,.30):h<.84?vec3(.30,.29,.265):h<.93?vec3(.34,.175,.125):vec3(.27,.30,.265);}
#define OMETP mix(omet(hs(vH+3.)),vec3(.35,.31,.235),.35)*(.86+.22*t2)
`:`vec3 omet(float h){return h<.42?vec3(.40,.365,.295):h<.68?vec3(.50,.48,.435):h<.86?vec3(.44,.355,.23):vec3(.41,.28,.20);}
#define OMETP mix(vec3(.39,.355,.29),vec3(.48,.455,.40),t2)
`;
const FAS=OMET+`vec3 sij=vec3(0);float sip=0.,sipP=.5,kri=0.;float PA(float x,float h,float e){return smoothstep(e,-e,abs(x)-h);}
// okno s kamnitim okvirjem, polico, sipo in polkni, vrata v pritlicju, kamniti vogali; drobno samo od blizu, robovi se sirijo s slikovno tocko, zato ne miglja
vec3 fasada(vec2 u,float L,float H,float id,float r,vec3 z,vec2 fw){if(noc>.05)sij=vec3(1.,.60,.27)*noc*.085*step(hs(id+2.),.6)*smoothstep(350.,1000.,r)*step(2.6,H)*(1.+2.5*smoothstep(1500.,6000.,r));float bl=1.-smoothstep(350.,900.,r);if(bl<=0.||H<2.6||L<2.5)return z*mix(1.,.86,step(2.6,H));
 float nx=max(1.,floor(L/3.1)),px=L/nx,ce=floor(u.x/px),fx=u.x-ce*px-px*.5,fl=floor(u.y/2.95),fy=u.y-fl*2.95-1.65,ok=step(0.,u.y)*step(fl*2.95+2.7,H),pr=hs(id*7.3+fl*13.1+ce*3.7),bd=1.-smoothstep(70.,210.,r);vec2 e=max(vec2(.012),fw*.6);
 float vr=step(fl,.5)*step(fract(pr*31.),.22),pk=step(2.45,px)*step(hs(id+5.),.72)*(1.-vr),za=pk*step(fract(pr*53.),.17);
 vec3 ka=mix(vec3(.50,.47,.40),vec3(.43,.395,.325),hs(id+6.))*(.9+.2*fract(pr*11.)),sc=hs(id+3.)<.55?vec3(.045,.125,.075):hs(id+3.)<.8?vec3(.16,.085,.045):vec3(.11,.17,.22),c=z;
 if(bd>0.&&L<900.){float q=min(u.x,L-u.x),v=floor(u.y/.34);c=mix(c,ka*(.86+.2*hs(v+id)),step(hs(id+11.),.55)*smoothstep(e.x,-e.x,q-.24-.15*mod(v,2.))*bd*(.72+.28*smoothstep(0.,.03+e.y,abs(fract(u.y/.34)-.5)*-.34+.17)));}
 if(u.y<0.&&bd>0.&&step(fract(hs(id*7.3+ce*3.7)*31.),.22)>.5){float q=-floor(u.y/.17),t=fract(u.y/.17);c=mix(c,ka*(.62+.38*t),PA(fx,.62+.10*min(q,9.),e.x)*bd);}// stopnice pod vrati na pobocju
 float dy=mix(fy,u.y-1.02,vr),ho=mix(.68,1.04,vr),ro=PA(fx,.47,e.x)*PA(dy,ho,e.y)*ok;
 c=mix(c,ka,PA(fx,.59,e.x)*PA(dy,ho+.12,e.y)*ok*(.15+.85*bd)*bl);
 if(bd>0.){float p=PA(fx,.66,e.x)*ok*(1.-vr);c*=1.-.34*bd*p*smoothstep(-1.22,-.86,fy)*step(fy,-.85);c=mix(c,ka*1.12,p*PA(fy+.81,.045,e.y)*bd);}
 float sk=(PA(abs(fx)-.88,.27,e.x)*(1.-za)+PA(fx,.49,e.x)*za)*PA(fy,.70,e.y)*ok*pk*bl;
 vec3 g=mix(vec3(.035,.045,.055),vec3(.12,.155,.19),fract(pr*7.)*smoothstep(-.5,.7,fy)*(1.-vr));
 if(vr>.5)g=sc*(.75+.25*smoothstep(0.,.05,abs(fx))*bd)*(1.-.35*bd*PA(abs(fx)-.24,.15,.03)*PA(abs(dy+.05)-.5,.36,.03));
 else if(bd>0.){vec3 kr=hs(id+8.)<.6?vec3(.40,.39,.355):sc;kri=bd*max(1.-PA(fx,.41,e.x)*PA(fy,.62,e.y),max(PA(fx,.032,e.x),PA(fy-.22,.026,e.y)));g=mix(g,kr,kri);}
 g*=1.-.55*bd*smoothstep(ho-.24,ho,dy);c=mix(c,g,ro*bl);
 if(sk>0.)c=mix(c,sc*(1.-.30*bd*(1.-smoothstep(20.,70.,r))*smoothstep(-.3,.6,sin(u.y*78.))),sk);
 sip=ro*bl*(1.-vr)*(1.-za);sipP=pr;if(noc>.05)sij+=mix(vec3(1.,.56,.22),vec3(1.,.80,.52),fract(pr*17.))*step(pr,.36)*noc*sip*.95*(1.-.85*kri)*mix(1.,.45+.5*smoothstep(-.7,.5,fy)+.25*PA(fx,.3,.3),bd);return c*mix(.88,1.,bl);}
// odsev v sipah: nebo pod ostrim kotom in blisk nizkega sonca; vsaka sipa je malo drugace nagnjena
vec3 sipe(vec3 n,vec3 V){if(sip<.02)return vec3(0);n=normalize(n+vec3(sipP-.5,(fract(sipP*19.)-.5)*.6,fract(sipP*5.)-.5)*.07);vec3 R=reflect(-V,n);float f=1.-abs(dot(n,V));f*=f;return sip*(1.-.8*noc)*(mix(sObzor,sAmb,clamp(R.y*1.6,0.,1.))*(.045+.55*f*f)*mix(.5,1.,smoothstep(.0,.35,1.-f))+sSonce*smoothstep(.975,.999,dot(R,sonce))*1.3);}`;
export const skatle={v:SKUPNO+`in vec3 position;in vec2 vrst;in vec2 iP;in vec4 iD;in float iO;in vec2 iV;
uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR,vN;out vec2 vU;flat out vec4 vI;flat out vec2 vL;
void main(){float l=iD.x*.5,w=iD.y*.5,a=iD.z/256.*3.14159265,h=iD.w*.2,c=cos(a),s=sin(a);float ra=iV.x>.5&&iV.x<1.5?1.:0.;float sl=ra>.5?0.:min(w*.5*.42,3.6);
 float st=step(1.5,vrst.x);float pre=st*(1.-ra)*.35;vec2 od=-(iP*.1+plos.xz);float sg=vrst.x<.5?(dot(od,vec2(-s,c))<0.?-1.:1.):vrst.x<1.5?(dot(od,vec2(c,s))<0.?-1.:1.):1.;vec3 po=position;if(vrst.x<.5)po.z*=sg;else if(vrst.x<1.5)po.x*=sg;vec2 p=vec2(po.x*(l+pre*2.),po.z*(w+pre*2.));float y=position.y<.5?-4.:position.y<1.5?h-pre*sl/(w*.5):h+sl;
 vec3 n=vrst.x<.5?vec3(0,0,sg):vrst.x<1.5?vec3(sg,0,0):normalize(vec3(0,w*.5,vrst.y*max(sl,.0001)));
 vec2 q=vec2(p.x*c-p.y*s,p.x*s+p.y*c)+iP*.1;vN=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);vU=vrst.x<.5?vec2(p.x+l*.5,y):vrst.x<1.5?vec2(p.y+w*.5,y):p;vL=vec2(vrst.x<.5?l:w,h);vI=vec4(iV.y,ra,iV.x,st);
 vec2 r=q+plos.xz;vR=vec3(r.x,y+iO*.1-dot(r,r)/R2-kam.y,r.y);gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+MATER+SVET+FAS+`in vec3 vR,vN;in vec2 vU;flat in vec4 vI;flat in vec2 vL;out vec4 o;
void main(){vec3 pa=dFdx(vR),pb=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);float r=length(vR),mw=mF*(1.-smoothstep(350.,800.,r)),hh=0.;vec3 mm=vec3(1);vec3 n=normalize(vN);float k=vI.x,h1=hs(k+1.),h2=hs(k+9.);vec3 c;
 if(mw>.02){float l,z;vec2 u=vU+vec2(h2*7.,0.);if(vI.w>.5){l=vI.y>.5?14.:0.;z=vI.y>.5?4.:2.2;}else if(vI.z>1.5||h1<.30){l=h2<.6?3.:4.;z=2.4;}else{l=h2<.22?2.:1.;z=3.4;}vec2 q=vec2(u.x,vI.w>.5?u.y*1.08:-u.y)/z;vec4 m=mat(q,l,ux/z,uy/z*vec2(1.,vI.w>.5?1.08:-1.));mm=mix(vec3(1),l==2.?mix(vec3(1),m.rgb,.55):m.rgb,mw);hh=m.a*(l==0.?.10:l>2.5&&l<4.5?.05:.012);}
 if(vI.w>.5){if(vI.y>.5)c=mix(vec3(.25,.24,.215),vec3(.25,.095,.05),step(.60,h1));else{c=mix(vec3(.255,.078,.032),vec3(.33,.128,.060),h1);c=mix(c,vec3(.19,.115,.075),h2*.35);c*=mix(1.,.80+.4*smoothstep(-.6,.9,sin(vU.x*18.)),exp(-r/70.)*(1.-mF));c*=.85+.3*texture(sum,vU/23.+h1).r;float ro=1.-smoothstep(120.,320.,r);if(ro>0.){float fy=max(abs(ux.y),abs(uy.y)),a=abs(vU.y);c*=1.+ro*(.22*smoothstep(.17+fy,.13-fy,a)-.30*smoothstep(.06,0.,abs(a-.21)-fy*.3)*smoothstep(.1,.02,fy)-.38*smoothstep(vL.x*.5+.18-fy,vL.x*.5+.30,a));}}}
 else{c=omet(h1);if(vI.z>1.5)c=vec3(.37,.335,.27);c*=.86+.22*texture(sum,vU/9.+h2).g;c*=mm;mm=vec3(1);if(vI.z<1.5){c=fasada(vU,vL.x,vL.y,k,r,c,max(abs(ux),abs(uy)));if(vI.z<.5)c*=mix(.56,1.,smoothstep(.05,.85,vL.y-vU.y));}c*=mix(.72,1.,smoothstep(-.5,3.,vU.y));}
 c*=mm;{float ha=dFdx(hh),hb=dFdy(hh);if(mw>.02&&abs(ha)+abs(hb)<.06)n=relief(n,vR,pa,pb,ha,hb,1.3*mw*(1.-sip)*exp(-r/260.));}
 o=vec4(film(zrak(luc(c,n,1.)+sij+sipe(dot(n,vR)>0.?-n:n,-vR/r),vR/r,r)),1.);}`};
// tlak pomolov: na severu pristaniski beton, v Dalmaciji velike kamnite plosce (Poly Haven)
const PLO=OBM==='sever'?'16.':'17.',PLB=OBM==='sever'?'.30,.29,.265':'.345,.325,.275';
export const poligoni={v:SKUPNO+`in vec3 position;in vec4 aA;in vec2 aU;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;out vec3 vR,vN;out vec2 vU;flat out float vK,vH;
void main(){vec2 r=position.xz*.1-500.+plos.xz;vR=vec3(r.x,position.y*.05-10.-dot(r,r)/R2-kam.y,r.y);vec2 n=aA.xy*2.-1.;vN=aA.z>.5?vec3(0,1,0):vec3(n.x,0,n.y);vU=aU*.1-500.;vK=floor(aA.w*255.+.5);vH=floor(aA.z*255.+.5);gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+MATER+SVET+FAS+`in vec3 vR,vN;in vec2 vU;flat in float vK,vH;out vec4 o;
void main(){vec3 pa=dFdx(vR),pb=dFdy(vR);vec2 ux=dFdx(vU),uy=dFdy(vU);float r=length(vR),mw=mF*(1.-smoothstep(350.,800.,r)),hh=0.;vec3 mm=vec3(1);vec3 n=normalize(vN);bool st=n.y>.5;vec3 c;float t=texture(sum,vU/7.).r,t2=texture(sum,vU/31.).g;
 if(mw>.02&&!(vK>12.5&&vK<15.)){float l=vK>14.5&&vK<15.5?0.:vK>11.5?(vK>16.5?3.:4.):vK>10.5?5.:vK>9.5?(st?${PLO}:3.):st?(vK>.5&&vK<1.5?14.:0.):1.,z=l==5.?3.:l==14.?4.:l==16.?5.5:l==17.?3.6:l==13.?3.:2.4;vec4 m=mat(vU*vec2(1.,st?1.:-1.)/z,l,ux/z*vec2(1.,st?1.:-1.),uy/z*vec2(1.,st?1.:-1.));mm=mix(vec3(1),m.rgb,mw);hh=m.a*(l>15.5?.045:l==5.?.25:l==1.||l>12.5?.015:.07);}
 if(vK>16.5)c=vec3(.40,.365,.29)*(.8+.35*t);else if(vK>15.5){c=vec3(.42,.385,.31)*(.8+.35*t);if(!st){float f=fract(vU.y/6.2)*6.2,x=abs(fract(vU.x/2.1)-.5)*2.1;float v=smoothstep(.04,-.04,x-.62)*step(1.6,f)*smoothstep(.04,-.04,length(vec2(x,max(f-3.9,0.)))-.62);c=mix(c,vec3(.03,.035,.04),v*(1.-smoothstep(500.,1500.,r))*.9);}}
 else if(vK>14.5)c=vec3(.27,.10,.05)*(.8+.4*t);else if(vK>12.5&&vK<13.5)c=vec3(.74,.73,.70);else if(vK>13.5)c=st?vec3(.10,.26,.16):vec3(.55,.62,.60);
 else if(vK>11.5)c=vec3(.33,.295,.23)*(.75+.5*t);else if(vK>10.5)c=vec3(.32,.305,.27)*(.55+.9*t);else if(vK>9.5){/* pomol: madezi v vec velikostih, da se vzorec ne ponavlja; ob vodi moker in porasel */float y=vR.y+kam.y,t3=texture(sum,vU.yx/2.3+.37).g;c=vec3(${PLB})*(.60+.34*t+.30*t2+.22*(t3-.5));if(!st){c*=1.25;c=mix(vec3(.060,.068,.034)*(.6+.8*t),c,smoothstep(.10,.85,y+(t-.5)*.5));}else c*=mix(1.,.80,smoothstep(.55,.75,t2)*(1.-smoothstep(60.,220.,r)));}
 else if(st)c=vK>.5&&vK<1.5?vec3(.26,.25,.225)*(.8+.35*t2):vec3(.29,.10,.046)*(.8+.4*t2);else{c=OMETP;c=fasada(vU,1e3,40.,floor(t2*4.),r,c*mm,max(abs(ux),abs(uy)));mm=vec3(1);}
 c*=mm;{float ha=dFdx(hh),hb=dFdy(hh);if(mw>.02&&abs(ha)+abs(hb)<.12)n=relief(n,vR,pa,pb,ha,hb,1.3*mw*(1.-sip)*exp(-r/260.));}
 o=vec4(film(zrak(luc(c,n,1.)+sij+sipe(dot(n,vR)>0.?-n:n,-vR/r),vR/r,r)),1.);}`};
export const ceste={v:SKUPNO+`in vec2 position;in vec3 aN;uniform mat4 projectionMatrix,viewMatrix;uniform vec3 plos;uniform float pik;out vec3 vR;out vec2 vA;out float vS;out float vP;flat out float vK;
void main(){float k=floor(aN.z*.5);vK=k;vS=(aN.z-k*2.)*2.-1.;vec2 r=position+plos.xz;float d=length(vec3(r.x,kam.y,r.y)),w=length(aN.xy),m=d*pik*.7;vP=w/max(w,m);r+=aN.xy*max(1.,m/w);
 vA=r+kam.xz;float h=max(visina(vA),.6);vR=vec3(r.x,h+.25-dot(r,r)/R2-kam.y,r.y)*(1.-min(.012,.0015+3./(d+200.)));gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`,
f:SKUPNO+MATER+SVET+`in vec3 vR;in vec2 vA;in float vS,vP;flat in float vK;out vec4 o;void main(){float r=length(vR),t=texture(sum,vA/11.).r;vec2 w=vR.xz+kM,wx=dFdx(vA),wy=dFdy(vA);
 vec3 c=vK<.5?vec3(.27,.24,.18)*(.75+.5*t):vK<1.5?vec3(.19,.18,.16)*(.85+.3*t):vec3(.135,.135,.138)*(.85+.3*t);
 if(r<500.){float l=vK<.5?11.:vK<1.5?13.:12.,z=vK<1.5?3.:4.;c*=mix(vec3(1),mat(w/z,l,wx/z,wy/z).rgb,mF*exp(-r/150.));}
 if(vK>2.5)c=mix(c,vec3(.55),smoothstep(.06,.03,abs(vS))*exp(-r/260.)*.8);
 float a=vP*(1.-smoothstep(vK>3.5?11000.:vK>1.5?4600.:2300.,vK>3.5?14000.:vK>1.5?6500.:3600.,r))*(vK<.5?.7:1.)*smoothstep(1.,.90,abs(vS));o=vec4(film(zrak(luc(c,vec3(0,1,0),1.),vR/r,r)),a);}`};

// Drevje: mreza okoli kamere, gostota in vrsta iz pokrovnosti; graficna sama odloci, kje drevo stoji.
const DR=`uniform mat4 projectionMatrix,viewMatrix;out vec3 vR;out vec2 vU;flat out vec4 vI;
float h1(vec2 c,float k){vec3 p=fract(vec3(c.xyx)*vec3(.1031,.1030,.0973)+k*.137);p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
void postavi(vec2 r,float h,float vis,float sir,float t,float id){vec3 R=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),U=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);U=normalize(mix(vec3(0,1,0),U,.55));
 vU=position*2.;vR=vec3(r.x,h-.3-dot(r,r)/R2-kam.y,r.y)+R*position.x*sir+U*(position.y+.5)*vis;vI=vec4(t,id,sir,vis);gl_Position=projectionMatrix*viewMatrix*vec4(vR,1.);}`;
const DF=`in vec3 vR;in vec2 vU;flat in vec4 vI;out vec4 o;
void main(){float r=length(vR),t=vI.x,id=vI.y;vec2 u=vU;float y=u.y*.5+.5;float z=texture(sum,u*.21+id*7.).g-.5;vec3 c;float rb;vec2 q;float a;
 if(t<.5){q=vec2(u.x,(y-.60)/.40);a=length(q)-1.;c=vec3(.034,.050,.019);}
 else if(t<1.5){q=vec2(u.x,(y-.64)/.36);a=length(q)-1.;c=vec3(.022,.037,.016);}
 else if(t<2.5){q=vec2(u.x/(.30+.7*pow(max(1.-y,0.),.55)),(y-.5)*2.);a=max(abs(q.x)-1.,y-.98);c=vec3(.013,.025,.012);q.y*=.6;}
 else if(t<3.5){q=vec2(u.x,(y-.58)/.42);a=length(q)-1.;c=vec3(.062,.073,.046);}
 else if(t<4.5){vec2 w=vec2(u.x,(y-.80)*2.1);float an=atan(w.y,w.x),l=length(w);a=l-(.55+.42*abs(sin(an*4.5+id*9.)))+max(-w.y-.35,0.)*1.2;q=w;c=vec3(.040,.060,.020);}
 else{q=vec2(u.x,(y-.40)/.60);a=length(q)-1.;c=mix(vec3(.034,.046,.021),vec3(.060,.063,.032),fract(id*13.7));}
 float deb=(t>1.5&&t<2.5)||t>4.5?1.:abs(u.x)*vI.z*.5-(t>3.5&&t<4.5?.20:.16);
 if(a+z*(t>3.5&&t<4.5?.2:.75)>0.){if(deb>0.||y>.7)discard;c=vec3(.075,.058,.042);q=vec2(u.x*3.,0.);}
 vec3 R=normalize(cross(vec3(0,1,0),-vR/r));vec3 n=normalize(R*q.x+vec3(0,1,0)*(q.y*.8+.35)-vR/r*.75);
 c*=(.80+.45*fract(id*5.3))*(.60+1.0*(z+.5))*mix(.50,1.12,smoothstep(.0,.9,y));
 vec3 l=sSonce*max(dot(n,sonce)*.8+.2,0.)*.95+sAmb*(.95+.45*n.y)+sObzor*.12;o=vec4(film(zrak(c*l,vR/r,r)),1.);}`;
export const drevje={v:SKUPNO+`in vec2 position;in vec2 iG;uniform vec4 mreza;uniform vec2 c0,o0;uniform vec3 naprej;`+DR+`
void main(){gl_Position=vec4(0,0,-9,1);vec2 ce=c0+iG,m=mod(ce,4096.);float s=mreza.x;vec2 r=o0+(iG+.5+(vec2(h1(m,1.),h1(m,2.))-.5)*.85)*s;float d=length(r);
 if(dot(r,naprej.xz)<-15.-kam.y*.8||d>mreza.z)return;float rob=smoothstep(mreza.y*.86,mreza.y,d+.001);if(mreza.y>0.&&h1(m,7.)>rob)return;if(mreza.y<=0.||d>mreza.z*.86){if(h1(m,8.)<smoothstep(mreza.z*.86,mreza.z,d))return;}
 vec2 a=kam.xz+r;vec2 iz=abs(a-clamp(a,vec2(0),vel));if(iz.x+iz.y>0.)return;vec4 p=pokrov(a);float x=h1(m,3.),id=h1(m,4.),k=h1(m,5.),t,v,w;
 float g=p.r*.88,ol=p.g*(1.-p.b)*.34,me=p.a*.10,gr=max(0.,1.-p.r-p.g-p.b-p.a)*mreza.w;
 if(x<g){t=k<.12?2.:k<.62?1.:0.;v=7.+6.*id;w=t>1.5?v*.27:v*.85;}else if(x<g+ol){t=3.;v=3.4+1.8*id;w=v*1.05;}else if(x<g+ol+me){t=k<.25?2.:k<.5?1.:0.;v=5.+4.*id;w=t>1.5?v*.27:v*.8;}else if(x<g+ol+me+gr){t=5.;v=1.3+2.2*id*id;w=v*1.7;}else return;
 float h=visina(a);if(h<1.6)return;float sk=sqrt(s/8.);w*=mix(1.,sk,.85);v*=mix(1.,sk,.16);postavi(r,h,v,w,t,id);}`,f:SKUPNO+DF};
export const drevesa={v:SKUPNO+`in vec2 position;in vec4 iT;uniform vec3 naprej;`+DR+`
void main(){gl_Position=vec4(0,0,-9,1);vec2 r=iT.xy-kam.xz;float d=length(r);if(d>2600.||dot(r,naprej.xz)<-15.-kam.y*.8)return;float id=fract(iT.x*.317+iT.y*.713),t=iT.z,v=iT.w>1.?iT.w:t>3.5?8.+3.*id:t>2.5?4.+id:t>1.5?10.+3.*id:7.+4.*id;
 float w=t>3.5?4.6:t>2.5?v:t>1.5?v*.27:v*.85;float h=visina(iT.xy);if(h<.5)h=1.2;postavi(r,h,v,w,t,id);}`,f:SKUPNO+DF};
// Drevje: trije pasovi okoli kamere + posamezna prava drevesa (palme na rivah ipd.). Stirje izrisni klici.
export class Drevje{
 constructor(svet,G){this.s=svet;const kv=new THREE.BufferAttribute(new Float32Array([-.5,-.5,.5,-.5,.5,.5,-.5,.5]),2),ix=new THREE.BufferAttribute(new Uint16Array([0,1,2,0,2,3]),1);this.kv=kv;this.ix=ix;
  // [razmik, notranji polmer, zunanji polmer, gostota grmov]
  const P=G.les;
  this.pas=P.map(([s,a,b,g])=>{const n=Math.ceil(b/s),L=[];for(let j=-n;j<n;j++)for(let i=-n;i<n;i++){const d=Math.hypot(i+.5,j+.5)*s;if(d<b+s*1.5&&d>a*.84-s*1.5)L.push([i,j,d])}L.sort((x,y)=>x[2]-y[2]);
   const m=svet.mat(drevje,{side:THREE.DoubleSide});m.uniforms={...svet.U,mreza:{value:new THREE.Vector4(s,a,b,g)},c0:{value:new THREE.Vector2()},o0:{value:new THREE.Vector2()}};
   /* 12 izsekov in sredina: za hrbtom in nad odprtim morjem se drevesa sploh ne racunajo */const KS=12,D=Array.from({length:KS+1},()=>[]);for(const q of L)D[q[2]<6*s?KS:Math.min(KS-1,Math.floor((Math.atan2(q[1]+.5,q[0]+.5)+Math.PI)/(2*Math.PI)*KS))].push(q);
   const deli=D.map((Q,k)=>{if(!Q.length)return null;const ge=new THREE.InstancedBufferGeometry();ge.setAttribute('position',kv);ge.setIndex(ix);ge.setAttribute('iG',new THREE.InstancedBufferAttribute(new Float32Array(Q.flatMap(q=>[q[0],q[1]])),2));ge.instanceCount=Q.length;const x=this.dodaj(ge,m,2.5+a/1e5,s);x.kot=k<KS?[k/KS*2*Math.PI-Math.PI,(k+1)/KS*2*Math.PI-Math.PI]:null;x.ok=[1e9,-1e9,1e9,-1e9];for(const q of Q){const o=x.ok;o[0]=Math.min(o[0],q[0]*s);o[1]=Math.max(o[1],q[0]*s);o[2]=Math.min(o[2],q[1]*s);o[3]=Math.max(o[3],q[1]*s)}return x}).filter(Boolean);return{razmik:s,material:m,deli}})}
 dodaj(g,m,r,s){g.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e6);const x=new THREE.Mesh(g,m);x.frustumCulled=false;x.renderOrder=r;x.razmik=s;this.s.scena.add(x);return x}
 prava(L){const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',this.kv);g.setIndex(this.ix);this.pL=new Float32Array(L);g.setAttribute('iT',new THREE.InstancedBufferAttribute(new Float32Array(L),4).setUsage(THREE.DynamicDrawUsage));g.instanceCount=L.length/4;this.pX=1e9;const m=this.s.mat(drevesa,{side:THREE.DoubleSide});this.p=this.dodaj(g,m,2.4)}
 ogrej(){const m=this.s.mat(drevesa,{side:THREE.DoubleSide});return[m,this.pas[0].material]}
 osvezi(x,y,z,tla){const v=y-tla,S=this.s,nov=!(Math.hypot(x-this.kX,z-this.kZ)<40);if(nov){this.kX=x;this.kZ=z}for(const p of this.pas){const s=p.razmik,u=p.material.uniforms,vi=v<u.mreza.value.z*.9,i=Math.floor(x/s),j=Math.floor(z/s);u.c0.value.set(i,j);u.o0.value.set(i*s-x,j*s-z);for(const m of p.deli){const o=m.ok;if(nov)m.kopno=S.vrh(x+o[0]-s-45,z+o[2]-s-45,x+o[1]+s+45,z+o[3]+s+45)>1.2;m.visible=vi&&m.kopno&&(!m.kot||S.vidi(m.kot[0],m.kot[1],.36))||!!S.vseM&&vi}}
  if(this.p){/* prava drevesa: samo tista v dosegu */if(!(Math.hypot(x-this.pX,z-this.pZ)<120)){this.pX=x;this.pZ=z;const L=this.pL,A=this.p.geometry.getAttribute('iT'),B=A.array;let n=0;for(let i=0;i<L.length;i+=4)if(Math.hypot(L[i]-x,L[i+1]-z)<2740){B[n]=L[i];B[n+1]=L[i+1];B[n+2]=L[i+2];B[n+3]=L[i+3];n+=4}A.clearUpdateRanges();A.addUpdateRange(0,n);A.needsUpdate=true;this.p.geometry.instanceCount=n/4}this.p.visible=v<2400&&this.p.geometry.instanceCount>0}}
}
// panorama oblakov: racuna se po delih v ozadju (en stolpec na slicico), prikaz mehko prehaja iz prejsnje v novo
export class Oblaki{
 constructor(r,U,G){this.r=r;this.U=U;const[W,H]=this.v=G.obl||[1024,256],rt=(w,h)=>{const t=new THREE.WebGLRenderTarget(w,h,{type:THREE.UnsignedByteType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,wrapS:THREE.RepeatWrapping,depthBuffer:false,generateMipmaps:false});t.scissorTest=true;return t};
  this.t=[rt(W,H),rt(W,H),rt(W,H)];this.m=rt(96,24);this.m.scissor.set(0,0,96,24);
  let q=9;const n=256,R=new Float32Array(n*n).map(()=>(q=(q*16807)%2147483647)/2147483647*255),d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x;d[i*4]=R[i];d[i*4+1]=R[((y+239)%n)*n+(x+37)%n]}const sm=new THREE.DataTexture(d,n,n);sm.wrapS=sm.wrapT=THREE.RepeatWrapping;sm.magFilter=sm.minFilter=THREE.LinearFilter;sm.needsUpdate=true;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));const P=(f,u)=>{const m=new THREE.Mesh(g,new THREE.RawShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:'in vec3 position;void main(){gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false,blending:THREE.NoBlending}));m.frustumCulled=false;const s=new THREE.Scene();s.add(m);s.u=u;return s};
  this.p=P(oblakiS,{sum:U.sum,sm3:{value:sm},vel:{value:new THREE.Vector2(W,H)},son:{value:new THREE.Vector3(0,1,0)},pol:{value:new THREE.Vector4()},dz:U.dez});this.pm=P(oblMS,{t:{value:null},vel:{value:new THREE.Vector2(96,24)}});this.kam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  this.D=W/32;this.i=0;this.hitro=2;this.n=0}
 vklop(n){const k=this.U.obK.value;k.w=n?0:1;if(!n)k.y=0;else if(k.y<.5){this.hitro=2;this.i=0}}
 // x,z kamera; n = koliko stolpcev zdaj
 korak(x,z,cas,zas){const U=this.U;if(U.obK.value.w>.5)return;/* zas: v tej slicici se racunajo valovi, zato stolpec pocaka eno */this.n=zas&&!(this.n%2)&&!this.cak?(this.cak=1,this.n):(this.cak=0,this.n+1);let n=this.hitro>0?6:this.n%2?1:0;const ob=U.obl.value;if(!this.hitro&&Math.abs(ob-this.ob)>.30){this.hitro=2;this.i=0}
  const st=this.r.getRenderTarget(),ac=this.r.autoClear;this.r.autoClear=false;while(n-->0)this.del(x,z,cas);this.r.setRenderTarget(st);this.r.autoClear=ac;if(!this.hitro)U.obK.value.x=Math.min(1,(this.i+(this.n%2?0:.5))/this.D)}
 del(x,z,cas){const U=this.U,p=this.p.u,[W,H]=this.v,C=this.t[2];if(this.i===0){const w=U.oblP.value;p.son.value.copy(U.sonce.value);p.son.value.y=Math.max(.05,p.son.value.y);p.son.value.normalize();this.ob=U.obl.value;p.pol.value.set(x%170000-w.x*16,z%170000-w.y*16,this.ob,cas)}
  C.scissor.set(this.i*32,0,32,H);this.r.setRenderTarget(C);this.r.render(this.p,this.kam);if(++this.i<this.D)return;
  // cela slika je gotova: zamenjaj, naredi majhno za odsev v morju
  this.i=0;this.t=[this.t[1],this.t[2],this.t[0]];const h=this.hitro>0;if(h)this.hitro--;U.obA.value=(h?this.t[1]:this.t[0]).texture;U.obC.value=this.t[1].texture;U.obK.value.x=0;this.pm.u.t.value=this.t[1].texture;this.r.setRenderTarget(this.m);this.r.render(this.pm,this.kam);U.obM.value=this.m.texture;U.obK.value.y=1}
 polno(x,z,cas){this.i=0;this.hitro=2;const n=this.r.getRenderTarget(),a=this.r.autoClear;this.r.autoClear=false;for(let k=0;k<this.D;k++)this.del(x,z,cas);this.hitro=0;this.r.setRenderTarget(n);this.r.autoClear=a}
}
