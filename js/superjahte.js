// Superjahti: siva Neptun (58 m) z ravnim premcem in bela Delfin (72 m) s plavutjo namesto jambora.
import {clovek} from './ribici.js';
import {ograja,radar} from './barke.js';
import {blaz} from './jadra.js';
import {lupina,volan,krogla,kabina,lezisce,mizaS,kavc,stoli,luci,palubaY,nagni,premecOgr,mx,om,gl} from './jahte.js';
const PI=Math.PI;
// tloris nadstropja: elipticen nos od z0 do z0+al, nato ravna boka do z1; u 0 levo zadaj, .5 nos, 1 desno zadaj; d = odmik navznoter
const tloris=(B,z0,al,z1,Bs=B,n=1)=>(u,d=0)=>{const c=u*2-1,q=Math.abs(c),s=Math.sign(c)||1;if(q<.5){const a=q*PI;return[s*(B-d)*Math.pow(Math.sin(a),n),z0+d+(al-d)*(1-Math.cos(a))]}const k=(q-.5)*2;return[s*(mx(B,Bs,gl(0,1,k))-d),mx(z0+al,z1,k)]};
// streha z zaobljenim robom in rahlim napihom; m barva
const streha=({mreza,kv},T,y,t,m,kr=.12,ru=.22,n=72)=>{mreza((u,v)=>{const p=T(u);return[p[0]*v,y+kr*(1-v*v),p[1]]},n,3,m);mreza((u,v)=>{const a=v*PI,p=T(u,-ru*Math.sin(a));return[p[0],y-t/2+t/2*Math.cos(a),p[1]]},n,6,m);mreza((u,v)=>{const p=T(u);return[p[0]*v,y-t,p[1]]},n,1,1);const a=T(0),b=T(1);kv([a[0]-ru,y-t,a[1]],[b[0]+ru,y-t,b[1]],[b[0]+ru*.4,y,b[1]],[a[0]+ru*.4,y,a[1]],m)};
const stena=({mreza},T,y0,y1,d0,d1,m,u0=0,u1=1,n=64)=>mreza((u,v)=>{const p=T(mx(u0,u1,u),mx(d0,d1,v));return[p[0],mx(y0,y1,v),p[1]]},n,2,m);
const zadaj=({kv,cev},T,y0,y1,d)=>{const a=T(0,d),b=T(1,d);kv([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],64);for(let i=0;i<=5;i++){const x=mx(a[0],b[0],i/5);cev([[x,y0,a[1]+.03],[x,y1,a[1]+.03]],.045,4,0,4)}};
const letve=({cev},T,y0,y1,d0,d1,U,m=21,r=.045)=>{for(const u of U){const a=T(u,d0-.02),b=T(u,d1-.02);cev([[a[0],y0,a[1]],[b[0],y1,b[1]]],r,m,0,4)}};
const tla=({mreza},T,y,d,m=63,n=64)=>mreza((u,v)=>{const p=T(u,d);return[p[0]*v,y,p[1]]},n,2,m);
const ogr=(G,T,y,d,u0,u1,n,h=1.0)=>ograja(G,Array.from({length:n+1},(_,i)=>{const p=T(mx(u0,u1,i/n),d);return[p[0],y,p[1]]}),h,4,.026,3);
const cezKrmo=(G,T,y,d,n,h=1.0)=>{const a=T(0,d),b=T(1,d);ograja(G,Array.from({length:n+1},(_,i)=>[mx(a[0],b[0],i/n),y,a[1]-.15]),h,4,.026,3)};
const lezalnik=(G,x,z,y,s=1)=>{G.sk(x-.36,x+.36,y,y+.24,z-1.0,z+1.0,63,0,.03);blaz(G,x-.34,x+.34,y+.24,z-.98,z+.98,.10,53);blaz(G,x-.32,x+.32,y+.32,z-s*.78-.18,z-s*.78+.18,.22,53)};
const bazen=(G,x,z,y,a,b,m=1)=>{G.mreza((u,v)=>{const t=u*2*PI,k=mx(1.16,1,v);return[x+a*k*Math.cos(t),y+.34*Math.sin(v*PI/2),z+b*k*Math.sin(t)]},32,3,m);G.mreza((u,v)=>{const t=u*2*PI;return[x+a*v*Math.cos(t),y+.27,z+b*v*Math.sin(t)]},32,2,70)};
const sencnik=(G,x,z,y)=>{G.cev([[x,y,z],[x,y+2.5,z]],.035,4,0,6);G.vrt([[1.65,2.28],[.9,2.52],[.05,2.72]],x,y,z,53,8)};
const krmilnica=(G,y,z,w)=>{G.sk(-w,w,y,y+.95,z-.55,z+.30,21,0,.08);for(const x of[-1.35,-.62,.62,1.35])G.kv([x-.25,y+.93,z+.02],[x+.25,y+.93,z+.02],[x+.25,y+1.10,z-.07],[x-.25,y+1.10,z-.07],44);volan(G,0,y+.92,z+.56,.25);for(const x of[0,-1.4,1.4]){G.sk(x-.08,x+.08,y,y+.56,z+1.15,z+1.31,4,0,.02);blaz(G,x-.34,x+.34,y+.54,z+.90,z+1.50,.13,53);blaz(G,x-.32,x+.32,y+.64,z+1.42,z+1.56,.72,53)}clovek(G,0,y+.73,z+1.22,{tla:y,volan:[0,y+.92,z+.56,.25,.45]})};
const krmneStopnice=(G,H,x0,x1,y0,y1,z0,z1,n,m)=>{for(const s of[-1,1])for(let i=0;i<n;i++)G.sk(Math.min(s*x0,s*x1),Math.max(s*x0,s*x1),y0-.4,mx(y1,y0,(i+1)/n),mx(z0,z1,i/n),mx(z0,z1,(i+1.25)/n),m,0,.03,63)};

export function modelNeptun(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),dy=palubaY(H,-29,-22,.16),ZK=29,F1=5.62,F2=8.72,F3=11.72;
 lupina(G,H,ZK,68,68,.07);
 // zgornja paluba trupa: siv rob, tik na premcu, pristajalni krog
 mreza((u,v)=>{const z=mx(-29,20.5,v),x=(u*2-1)*(b(z)-.01);return[x,dy(x,z),z]},24,60,68);mreza((u,v)=>{const z=mx(-27.4,-11,v),x=(u*2-1)*(b(z)-.55);return[x,dy(x,z)+.02,z]},14,26,63);for(const s of[-1,1])mreza((u,v)=>{const z=mx(-28.8,20.5,v),B=b(z);return[s*mx(B-.34,B-.005,u),r(z)+.012+.55*gl(-28.8,-27,z)*gl(20.5,17.5,z)*Math.pow(Math.sin(u*PI),.22),z]},6,60,68);
 for(const[R,w]of[[2.55,.05],[1.1,.04]])cev(Array.from({length:41},(_,i)=>{const a=i/40*2*PI,x=R*Math.cos(a),z=-20.3+R*Math.sin(a);return[x,dy(x,z)+.03,z]}),w,1,0,4);for(const s of[-1,1])cev([[s*.42,dy(.4,-20.3)+.03,-21],[s*.42,dy(.4,-20.3)+.03,-19.6]],.05,1,0,4);cev([[-.42,dy(0,-20.3)+.03,-20.3],[.42,dy(0,-20.3)+.03,-20.3]],.05,1,0,4);
 for(const s of[-1,1]){sk(Math.min(s*.7,s*1.35),Math.max(s*.7,s*1.35),dy(0,-25.5),dy(0,-25.5)+.55,-26.2,-25.2,4,0,.12);sk(Math.min(s*1.2,s*2.2),Math.max(s*1.2,s*2.2),dy(1.7,-16),dy(1.7,-16)+.30,-16.9,-15.2,68,0,.08)}
 // 1. nadstropje nad trupom
 const W1=tloris(4.45,-13.2,6.5,12.5,4.35),R1=tloris(5.12,-17.6,11,18.2,4.55),W2=tloris(3.9,-6.8,5.2,8.8,3.7),R2=tloris(4.42,-10.6,9,14.0,3.8),R3=tloris(3.15,-3.4,6.4,8.4,2.7),W3=tloris(2.35,.2,2.4,4.6,2.2);
 stena(G,W1,F1-.1,F1+.5,0,0,68);stena(G,W1,F1+.5,F1+2.5,0,.16,64);zadaj(G,W1,F1,F1+2.5,.05);letve(G,W1,F1+.5,F1+2.5,0,.16,[.04,.10,.16,.22,.29,.36,.43,.5,.57,.64,.71,.78,.84,.90,.96]);streha(G,R1,F1+3.0,.52,1,.05,.34,84);
 stena(G,W2,F2-.1,F2+.42,0,0,68);stena(G,W2,F2+.42,F2+2.35,0,.30,65,0,1);zadaj(G,W2,F2,F2+2.35,.05);letve(G,W2,F2+.42,F2+2.35,0,.30,[.05,.13,.21,.30,.38,.46,.54,.62,.70,.79,.87,.95],3,.04);streha(G,R2,F2+2.92,.50,1,.04,.32,76);
 tla(G,tloris(4.5,8.8,.01,17.8,4.3),F2-.06,0);mreza((u,v)=>{const z=mx(12.6,20.2,v),x=(u*2-1)*4.55;return[x,dy(x,z)+.02,z]},6,8,63);for(const s of[-1,1])kavc(G,Math.min(s*3.2,s*4.2),Math.max(s*3.2,s*4.2),dy(3.6,19),17.4,20.0,s>0?'x':'-x');
 // soncna paluba z manjso trdno streho
 tla(G,tloris(3.95,-7.6,6,13.6,3.55),F3+.01,.25);stena(G,W3,F3,F3+2.35,0,.1,64);zadaj(G,W3,F3,F3+2.35,.05);for(const s of[-1,1])for(const z of[1.2,6.8])cev([[s*2.45,F3,z+.5],[s*2.35,F3+2.4,z]],.11,1,0,8);streha(G,R3,F3+2.75,.42,1,.08,.28,64);for(let i=0;i<7;i++)for(const s of[-1,1])sk(s*3.18-.02,s*3.18+.02,F3+2.42,F3+2.66,3.6+i*.55,3.88+i*.55,21,0,.005);
 // visok bel jambor
 {const Y=F3+2.75;mreza((u,v)=>{const a=u*2*PI,k=mx(1,.62,v);return[.52*k*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.6),Y+4.7*v,4.6+.5*v+1.15*k*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.6)]},20,6,1);sk(-.34,.34,Y+4.66,Y+4.76,4.35,5.8,1,0,.04);for(const[y,w,z]of[[1.5,1.5,3.6],[2.6,1.3,3.75],[3.7,1.05,3.9]]){sk(-w,w,Y+y,Y+y+.12,z-.55,z+.45,1,0,.04)}radar(G,0,Y+1.6,3.4,1.3);radar(G,0,Y+2.7,3.55,.95);kabina(G,0,Y+4.72,5.05,.62);for(const s of[-1,1]){kabina(G,s*1.5,Y+.02,2.0,.55);krogla(G,s*1.0,Y+3.82,3.8,.24,1);cev([[s*2.2,Y,1.5],[s*2.3,Y+4.2,2.1]],v=>mx(.03,.01,v),1,0,5)}cev([[0,Y+5.1,5.3],[0,Y+6.6,5.4]],.025,1,0,5);sk(-.07,.07,Y+6.5,Y+6.64,5.33,5.47,17,0,.02)}
 // ograje, ljudje in oprema na zgornjih palubah
 ogr(G,tloris(4.35,8.8,.01,17.7,4.2),F2-.05,0,.01,.24,6);ogr(G,tloris(4.35,8.8,.01,17.7,4.2),F2-.05,0,.76,.99,6);cezKrmo(G,tloris(4.35,8.8,.01,17.7,4.2),F2-.05,.0,6);const O3=tloris(3.95,-7.6,6,13.6,3.55);ogr(G,O3,F3,.22,.012,.988,40);cezKrmo(G,O3,F3,.22,5);
 krmilnica(G,F2,-5.0,2.3);kavc(G,-2.6,2.6,F2-.05,15.6,16.5,'z');mizaS(G,0,13.2,F2-.05,1.9,.75);stoli(G,[[-1.4,11.9],[-.5,11.9],[.4,11.9],[1.3,11.9],[-1.4,14.5],[-.5,14.5],[.4,14.5],[1.3,14.5]],F2-.05);
 bazen(G,0,-3.9,F3,1.45,1.25);for(const s of[-1,1]){lezalnik(G,s*2.5,-3.2,F3);for(const z of[9.9,12.3])for(const x of[.8,2.2])lezalnik(G,s*x,z,F3,-1)}kavc(G,-1.9,1.9,F3,6.4,7.2,'z');mizaS(G,0,5.6,F3,.9,.42,.6);clovek(G,.7,F3+.55,6.75,{tla:F3,druzba:0});clovek(G,-.4,F3+.55,6.75,{tla:F3,druzba:1});
 // glavna krmna paluba, spuscena za nadgradnjo
 const TL=2.72;kv([-4.7,TL,18.4],[4.7,TL,18.4],[4.7,F1+.02,18.4],[-4.7,F1+.02,18.4],64);for(let i=0;i<=6;i++)cev([[mx(-4.7,4.7,i/6),TL,18.43],[mx(-4.7,4.7,i/6),F1,18.43]],.05,4,0,4);kv([-b(20.5),F1-.35,20.5],[b(20.5),F1-.35,20.5],[b(20.5),r(20.5)+.02,20.5],[-b(20.5),r(20.5)+.02,20.5],68);kv([-b(19.5),F1-.35,18.4],[b(19.5),F1-.35,18.4],[b(20.5),F1-.35,20.5],[-b(20.5),F1-.35,20.5],1);
 mreza((u,v)=>{const z=mx(18.4,27.0,v);return[(u*2-1)*(b(z)-.30),TL,z]},2,8,63);for(const s of[-1,1]){mreza((u,v)=>{const z=mx(18.4,ZK,v),B=b(z);return[s*mx(B-.32,B-.004,u),Math.max(r(z),.95)+.012+.06*Math.sin(u*PI),z]},4,24,68);mreza((u,v)=>{const z=mx(18.4,27,v);return[s*(b(z)-.31),mx(TL,Math.max(TL+.02,r(z)),u),z]},1,14,1)}
 kavc(G,-2.3,2.3,TL,21.2,22.1,'-z');mizaS(G,0,23.2,TL,1.5,.55,.6);for(const s of[-1,1]){kavc(G,Math.min(s*2.9,s*3.8),Math.max(s*2.9,s*3.8),TL,20.8,23.4,s>0?'x':'-x');lezalnik(G,s*1.1,25.4,TL,-1);sencnik(G,s*3.3,24.6,TL)}clovek(G,.5,TL+.55,21.75,{tla:TL,druzba:2});
 sk(-3.0,3.0,.9,TL+.02,26.6,27.1,68,0,.05,63);kv([-2.6,1.05,27.12],[2.6,1.05,27.12],[2.6,2.45,27.12],[-2.6,2.45,27.12],21);krmneStopnice(G,H,3.1,4.5,.95,TL,26.9,29.0,7,68);sk(-4.55,4.55,.62,.94,26.9,31.2,68,0,.08,63);sk(-4.1,4.1,.10,.62,28.8,30.2,21,0,.08);for(const s of[-1,1])lezalnik(G,s*1.4,29.6,.94,-1);
 // premec, sidri, luci
 premecOgr(G,H,.20,9,.42,.55,.026);for(const s of[-1,1])cev([[s*(b(-27.6)-.05),r(-27.6)-2.0,-27.6],[s*(b(-27.6)+.12),r(-27.6)-2.7,-27.55]],.16,4,0,7);cev([[0,r(-29)+.5,-28.3],[0,r(-29)+2.6,-28.35]],v=>mx(.05,.02,v),1,0,6);luci(G,4.05,F2+.7,-3.5);return konec()}

export function modelDelfin(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),ZK=36,F1=6.62,F2=10.0,dy=(x,z)=>r(z)+.012+.42*gl(-36,-26,z)*(1-Math.pow(om(Math.abs(x)/b(z)),2.6));
 lupina(G,H,ZK,69,69,.10);
 mreza((u,v)=>{const z=mx(-36,15,v),x=(u*2-1)*(b(z)-.01);return[x,dy(x,z),z]},28,64,69);
 // premec: gladka bela paluba, okrogla kotanja s kavcem, bazen
 {const D=(x,z)=>dy(x,z);mreza((u,v)=>{const a=u*2*PI,x=1.9*v*Math.cos(a),z=-28.6+2.6*v*Math.sin(a);return[x,D(x,z)+.03,z]},34,3,63);cev(Array.from({length:27},(_,i)=>{const a=mx(PI*.95,PI*2.05,i/26),x=1.75*Math.cos(a),z=-28.6+2.4*Math.sin(a);return[x,D(x,z)+.22,z]}),.26,53,0,9);bazen(G,0,-22.6,dy(0,-22.6)-.03,1.35,2.1,69)}
 // 1. nadstropje: teraso na premcu objame zaobljena ograja
 const W1=tloris(5.05,-12.0,7.5,14.5,4.9),R1=tloris(6.15,-18.8,17,23.5,5.0),W2=tloris(4.0,-3.4,5.5,9.5,3.7),R2=tloris(4.95,-8.8,13,14.5,3.9),T1=tloris(4.7,-18.0,6.5,-9.0,4.8);
 tla(G,T1,dy(0,-13)+.05,.25,63,44);mreza((u,v)=>{const p=T1(mx(.10,.90,u),-.16+.32*v);return[p[0],dy(p[0],p[1])+.02+.62*Math.pow(Math.sin(v*PI),.35),p[1]]},48,7,69);{const y=dy(0,-14)+.05;cev(Array.from({length:23},(_,i)=>{const p=T1(mx(.27,.73,i/22),.75);return[p[0],y+.30,p[1]]}),.33,53,0,9);mizaS(G,0,-14.6,y,.7,.7,.5)}
 stena(G,W1,F1-.1,F1+.35,0,0,69);stena(G,W1,F1+.35,F1+2.75,0,.18,64);zadaj(G,W1,F1,F1+2.75,.05);letve(G,W1,F1+.35,F1+2.75,0,.18,[.05,.12,.19,.26,.34,.42,.5,.58,.66,.74,.81,.88,.95]);streha(G,R1,F1+3.32,.60,69,.10,.44,96);
 // 2. nadstropje z krmilnico in napihnjeno streho
 const T2=tloris(3.7,-7.9,6,-2.2,3.8);tla(G,T2,F2+.03,.2,63,40);mreza((u,v)=>{const p=T2(mx(.10,.90,u),-.14+.28*v);return[p[0],F2+.75*Math.pow(Math.sin(v*PI),.35),p[1]]},44,7,69);bazen(G,0,-5.4,F2,1.2,.95,69);
 stena(G,W2,F2-.05,F2+.38,0,0,69);stena(G,W2,F2+.38,F2+2.55,0,.34,65);zadaj(G,W2,F2,F2+2.55,.05);letve(G,W2,F2+.38,F2+2.55,0,.34,[.06,.15,.24,.33,.435,.565,.67,.76,.85,.94],3,.04);streha(G,R2,F2+3.05,.55,69,.62,.42,84);
 // plavut: spredaj navpicna, zadaj v dolgem loku
 {const Y=F2+3.45,HF=9.2,zp=v=>-.6+1.15*v-.35*Math.sin(v*PI),gz=v=>8.4*Math.pow(1-v,1.95)+.20*(1-v)+.07,w=v=>1.45*Math.pow(1-v,1.15)+.035;mreza((u,v)=>{const a=u*2*PI,q=.5-.5*Math.cos(a),x=Math.sin(a);return[w(v)*Math.sign(x)*Math.pow(Math.abs(x),.75)*(1-.55*q),Y+HF*v-.5*(1-v)*q,zp(v)+gz(v)*q]},32,34,69);
  mreza((u,v)=>{const q=v*.86,x=(u*2-1);return[x*w(q)*.60,Y+HF*q+.12,zp(q)-.045+.10*Math.abs(x)*w(q)]},6,16,5);for(const s of[-1,1])cev(Array.from({length:19},(_,i)=>{const q=i/18*.9;return[s*w(q)*.62,Y+HF*q+.12,zp(q)-.02+.06*w(q)]}),.035,4,0,5);cev([[0,Y+HF-.1,zp(1)+.05],[0,Y+HF+1.1,zp(1)+.12]],.022,4,0,5);sk(-.07,.07,Y+HF+1.02,Y+HF+1.16,zp(1)+.05,zp(1)+.19,17,0,.02);for(const s of[-1,1])kabina(G,s*2.3,F2+3.35,4.8,.50)}
 // odprte palube zadaj
 const O2=tloris(4.6,9.5,.01,22.8,4.6);tla(G,O2,F2+.02,0);ogr(G,O2,F2,0,.01,.24,8);ogr(G,O2,F2,0,.76,.99,8);cezKrmo(G,O2,F2,0,7);bazen(G,0,18.6,F2,2.0,2.0,69);for(const s of[-1,1]){for(const z of[16.6,20.4])lezalnik(G,s*3.6,z,F2,-1);kavc(G,Math.min(s*3.1,s*4.1),Math.max(s*3.1,s*4.1),F2,11.0,14.2,s>0?'x':'-x')}mizaS(G,0,12.6,F2,1.3,.8);stoli(G,[[-.9,11.3],[0,11.3],[.9,11.3],[-.9,13.9],[0,13.9],[.9,13.9]],F2);clovek(G,3.55,F2+.55,12.0,{tla:F2,druzba:0});clovek(G,3.55,F2+.55,13.1,{tla:F2,druzba:1});
 krmilnica(G,F2,-1.6,2.4);
 // glavna paluba za salonom: pol metra nizje, bok se v dolgem loku spusti
 const TL=5.35,T3=3.05;kv([-5.4,TL,14.6],[5.4,TL,14.6],[5.4,F1+.05,14.6],[-5.4,F1+.05,14.6],69);mreza((u,v)=>{const z=mx(14.6,24.5,v);return[(u*2-1)*(b(z)-.36),TL,z]},2,8,63);mreza((u,v)=>{const z=mx(24.5,32.6,v);return[(u*2-1)*(b(z)-.36),T3,z]},2,8,63);kv([-b(24.5)+.36,T3,24.5],[b(24.5)-.36,T3,24.5],[b(24.5)-.36,TL,24.5],[-b(24.5)+.36,TL,24.5],64);
 for(const s of[-1,1]){mreza((u,v)=>{const z=mx(14.6,ZK,v),B=b(z);return[s*mx(B-.38,B-.004,u),Math.max(r(z),1.15)+.012+.12*Math.pow(Math.sin(u*PI),.4),z]},5,34,69);mreza((u,v)=>{const z=mx(14.6,ZK,v),k=z<24.5?TL:z<32.6?T3:.9;return[s*(b(z)-.37),mx(k,Math.max(k+.02,r(z)),u),z]},1,40,69);
  // loki med strehama in bokom
  mreza((u,v)=>{const y=mx(F1+2.8,r(20.5)+.1,v),q=Math.pow(v,1.5);return[s*mx(5.0,b(20.5)-.2,v),y,mx(mx(12.5,16.5,u),mx(18.6,21.6,u),q)]},5,14,69);mreza((u,v)=>{const y=mx(F1+2.8,r(20.5)+.1,v),q=Math.pow(v,1.5);return[s*(mx(5.0,b(20.5)-.2,v)-.12),y,mx(mx(12.5,16.5,u),mx(18.6,21.6,u),q)]},5,14,69);for(const e of[0,1])cev(Array.from({length:15},(_,i)=>{const v=i/14;return[s*(mx(5.0,b(20.5)-.2,v)-.06),mx(F1+2.8,r(20.5)+.1,v),mx(mx(12.5,16.5,e),mx(18.6,21.6,e),Math.pow(v,1.5))]}),.075,69,0,6);
  krmneStopnice(G,H,3.2,4.4,T3,TL,24.4,27.2,9,69);krmneStopnice(G,H,3.0,4.4,1.1,T3,32.4,34.8,7,69);kavc(G,Math.min(s*3.6,s*4.6),Math.max(s*3.6,s*4.6),TL,16.5,20.0,s>0?'x':'-x');lezalnik(G,s*3.2,29.6,T3,-1);lezalnik(G,s*1.6,31.0,T3,-1)}
 mizaS(G,0,18.2,TL,.9,1.9);stoli(G,[[-1.6,16.8],[-1.6,17.7],[-1.6,18.7],[-1.6,19.6],[1.6,16.8],[1.6,17.7],[1.6,18.7],[1.6,19.6]],TL);bazen(G,0,27.8,T3,1.9,1.55,69);clovek(G,-3.95,TL+.55,18.2,{tla:TL,druzba:2});
 {const w=b(24.5)-.5;ograja(G,Array.from({length:7},(_,i)=>[mx(-w,w,i/6),TL,24.35]),.95,4,.026,3)}kv([-2.9,1.2,32.62],[2.9,1.2,32.62],[2.9,T3-.12,32.62],[-2.9,T3-.12,32.62],21);kv([-b(32.6)+.36,.9,32.6],[b(32.6)-.36,.9,32.6],[b(32.6)-.36,T3,32.6],[-b(32.6)+.36,T3,32.6],69);
 sk(-4.75,4.75,.78,1.12,32.5,38.4,69,0,.10,63);sk(-4.3,4.3,.10,.78,35.8,37.4,21,0,.08);for(const s of[-1,1]){lezalnik(G,s*1.5,36.6,1.12,-1);sencnik(G,s*3.0,36.4,1.12)}
 for(const s of[-1,1])cev([[s*(b(-33.6)-.02),r(-33.6)-2.3,-33.6],[s*(b(-33.6)+.14),r(-33.6)-3.1,-33.5]],.18,4,0,7);luci(G,4.2,F2+.6,.5);nagni(G,H,-1.6,-14,1.5);return konec()}
