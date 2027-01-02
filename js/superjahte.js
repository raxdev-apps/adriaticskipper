// Superjahti: siva Neptun (58 m) z ravnim premcem in bela Delfin (72 m) s plavutjo namesto jambora.
import {clovek} from './ribici.js';
import {ograja,radar} from './barke.js';
import {zobla,mehko,zaobli} from './motorni.js';
const blaz=(...a)=>mehko(...a);
import {lupina,volan,krogla,kabina,lezisce,mizaS,kavc,stoli,luci,palubaY,nagni,premecOgr,mx,om,gl} from './jahte.js';
const PI=Math.PI;
// tloris nadstropja: elipticen nos od z0 do z0+al, nato ravna boka do z1; u 0 levo zadaj, .5 nos, 1 desno zadaj; d = odmik navznoter
export const tloris=(B,z0,al,z1,Bs=B,n=1)=>(u,d=0)=>{const c=u*2-1,q=Math.abs(c),s=Math.sign(c)||1;if(q<.5){const a=q*PI;return[s*(B-d)*Math.pow(Math.sin(a),n),z0+d+(al-d)*(1-Math.cos(a))]}const k=(q-.5)*2;return[s*(mx(B,Bs,gl(0,1,k))-d),mx(z0+al,z1,k)]};
// streha z zaobljenim robom in rahlim napihom; m barva
// zadnja vogala strehe sta zaobljena: prvih in zadnjih 8 % tockov tece po loku polmera c
const vogal=(T0,c)=>{const z1=T0(0)[1],W=Math.abs(T0(0)[0]);let a=0,b=.45;for(let i=0;i<24;i++){const m=(a+b)/2;if(T0(m)[1]>z1-c)a=m;else b=m}const q=.08;return(u,d=0)=>{const e=Math.min(u,1-u),s=u<.5?-1:1;if(e<q){const g=e/q*PI/2;return[s*(W-c+(c-d)*Math.sin(g)),z1-c+(c-d)*Math.cos(g)]}return T0(a+(u-q)/(1-2*q)*(1-2*a),d)}};
export const streha=({mreza,kv},T0,y,t,m,kr=.12,ru=.22,n=72)=>{const T=vogal(T0,Math.min(.75,Math.abs(T0(0)[0])*.2));mreza((u,v)=>{const p=T(u);return[p[0]*v,y+kr*(1-v*v),p[1]]},n,3,m);mreza((u,v)=>{const a=v*PI,p=T(u,-ru*Math.sin(a));return[p[0],y-t/2+t/2*Math.cos(a),p[1]]},n,6,m);mreza((u,v)=>{const p=T(u);return[p[0]*v,y-t,p[1]]},n,1,1);const a=T(0),b=T(1);/* zadnji rob */mreza((u,v)=>{const q=v*PI;return[mx(a[0],b[0],u),y-t/2+t/2*Math.cos(q),a[1]+ru*Math.sin(q)]},2,6,m);mreza((u,v)=>{const x=u*2-1;return[b[0]*x,y+kr*(1-x*x)*v,a[1]]},16,1,m)};
export const stena=({mreza},T,y0,y1,d0,d1,m,u0=0,u1=1,n=64)=>mreza((u,v)=>{const p=T(mx(u0,u1,u),mx(d0,d1,v));return[p[0],mx(y0,y1,v),p[1]]},n,2,m);
export const zadaj=({kv,cev},T,y0,y1,d)=>{const a=T(0,d),b=T(1,d);kv([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]],64);for(let i=0;i<=5;i++){const x=mx(a[0],b[0],i/5);cev([[x,y0,a[1]+.03],[x,y1,a[1]+.03]],.045,4,0,4)}};
export const letve=({cev},T,y0,y1,d0,d1,U,m=21,r=.045)=>{for(const u of U){const a=T(u,d0-.02),b=T(u,d1-.02);cev([[a[0],y0,a[1]],[b[0],y1,b[1]]],r,m,0,4)}};
export const tla=({mreza},T,y,d,m=63,n=64)=>mreza((u,v)=>{const p=T(u,d);return[p[0]*v,y+.11*(1-v*v)/* streha pod njimi je napihnjena */,p[1]]},n,4,m);
export const ogr=(G,T,y,d,u0,u1,n,h=1.0)=>ograja(G,Array.from({length:n+1},(_,i)=>{const p=T(mx(u0,u1,i/n),d);return[p[0],y,p[1]]}),h,4,.026,3);
export const cezKrmo=(G,T,y,d,n,h=1.0)=>{const a=T(0,d),b=T(1,d);ograja(G,Array.from({length:n+1},(_,i)=>[mx(a[0],b[0],i/n),y,a[1]-.15]),h,4,.026,3)};
export const lezalnik=(G,x,z,y,s=1)=>{G.sk(x-.36,x+.36,y+.05,y+.24,z-1.0,z+1.0,63,0,.03);const B=(a,b,c,t)=>zobla(G,x-.345,x+.345,c,c+t,a,b,53,{t:.045,e:.22,nu:12});B(z-.98,z+.98,y+.23,.13);B(z-s*.78-.18,z-s*.78+.18,y+.33,.17)};
// poenostavljen lezalnik za krizarko
export const lezalnikP=(G,x,z,y,s=1)=>{const blaz=({sk},x0,x1,y,z0,z1,d,m)=>sk(x0,x1,y,y+d,z0,z1,m,0,.045);G.sk(x-.36,x+.36,y,y+.24,z-1.0,z+1.0,63,0,.03);blaz(G,x-.34,x+.34,y+.24,z-.98,z+.98,.10,53);blaz(G,x-.32,x+.32,y+.32,z-s*.78-.18,z-s*.78+.18,.22,53)};
export const bazen=(G,x,z,y,a,b,m=1)=>{G.mreza((u,v)=>{const t=u*2*PI,k=mx(1.16,1,v);return[x+a*k*Math.cos(t),y+.34*Math.sin(v*PI/2),z+b*k*Math.sin(t)]},32,3,m);G.mreza((u,v)=>{const t=u*2*PI;return[x+a*v*Math.cos(t),y+.27,z+b*v*Math.sin(t)]},32,2,70)};
export const sencnik=(G,x,z,y)=>{G.cev([[x,y,z],[x,y+2.5,z]],.035,4,0,6);G.vrt([[1.65,2.28],[.9,2.52],[.05,2.72]],x,y,z,53,8)};
export const krmilnica=(G,y,z,w)=>{zobla(G,-w,w,y,y+.95,z-.55,z+.30,21,{t:.09,e:.14,nu:24});for(const x of[-1.35,-.62,.62,1.35])G.kv([x-.25,y+.93,z+.02],[x+.25,y+.93,z+.02],[x+.25,y+1.10,z-.07],[x-.25,y+1.10,z-.07],44);volan(G,0,y+.92,z+.56,.25);for(const x of[0,-1.4,1.4]){G.sk(x-.08,x+.08,y,y+.56,z+1.15,z+1.31,4,0,.02);blaz(G,x-.34,x+.34,y+.54,z+.90,z+1.50,.13,53);blaz(G,x-.32,x+.32,y+.64,z+1.42,z+1.56,.72,53)}clovek(G,0,y+.73,z+1.22,{tla:y,volan:[0,y+.92,z+.56,.25,.45]})};
export const krmneStopnice=(G,H,x0,x1,y0,y1,z0,z1,n,m)=>{for(const s of[-1,1])for(let i=0;i<n;i++)G.sk(Math.min(s*x0,s*x1),Math.max(s*x0,s*x1),y0-.4,mx(y1,y0,(i+1)/n),mx(z0,z1,i/n),mx(z0,z1,(i+1.25)/n),m,0,.03,63)};

export function modelNeptun(G,H){const{mreza,cev,kv,konec}=G,sk=zaobli(G),{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),dy=palubaY(H,-29,-22,.16),ZK=29,F1=5.62,F2=8.72,F3=11.72;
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
 premecOgr(G,H,.20,9,.42,.55,.026);for(const s of[-1,1])cev([[s*(b(-27.6)-.05),r(-27.6)-2.0,-27.6],[s*(b(-27.6)+.12),r(-27.6)-2.7,-27.55]],.16,4,0,7);cev([[0,r(-29)+.5,-28.3],[0,r(-29)+2.6,-28.35]],v=>mx(.05,.02,v),1,0,6);luci(G,4.15,F2+.62,-3.5,2,.66);return konec()}

export function modelDelfin(G,H){const{mreza,cev,kv,konec}=G,sk=zaobli(G),{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),ZK=36,F1=6.62,F2=10.0,dy=(x,z)=>r(z)+.012+.42*gl(-36,-26,z)*(1-Math.pow(om(Math.abs(x)/b(z)),2.6));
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
 for(const s of[-1,1])cev([[s*(b(-33.6)-.02),r(-33.6)-2.3,-33.6],[s*(b(-33.6)+.14),r(-33.6)-3.1,-33.5]],.18,4,0,7);luci(G,4.3,F2+.62,.5,2,.6);nagni(G,H,-1.6,-14,1.5);return konec()}

// skupen vrh: zgornja streha s podporniki, dim nika z izpuhi, resetkast jambor
const jamborS=(G,Y,z,h,m)=>{const{cev}=G,sk=zaobli(G);for(const s of[-1,1])for(const q of[-1,1])cev([[s*1.25,Y,z+q*1.5],[s*.32,Y+h,z+.9+q*.35]],v=>mx(.17,.09,v),m,0,8);for(let i=1;i<6;i++){const k=i/6,w=mx(1.25,.32,k),l=mx(1.5,.35,k),y=Y+h*k,c=z+.9*k;sk(-w-.25,w+.25,y-.07,y+.07,c-l-.2,c+l+.2,m,0,.03)}sk(-1.7,1.7,Y+h*.52,Y+h*.52+.14,z-1.9,z+.2,m,0,.04);sk(-1.25,1.25,Y+h*.76,Y+h*.76+.12,z-1.2,z+.6,m,0,.04);radar(G,0,Y+h*.52+.14,z-1.3,1.7);radar(G,0,Y+h*.76+.12,z-.7,1.2);for(const s of[-1,1]){krogla(G,s*1.45,Y+h*.52+.14,z-.6,.42,1,1.1);krogla(G,s*1.05,Y+h*.76+.12,z+.1,.32,1,1.1)}cev([[0,Y+h,z+.9],[0,Y+h+2.6,z+1.05]],v=>mx(.07,.03,v),m,0,6);sk(-.10,.10,Y+h+2.5,Y+h+2.7,z+.95,z+1.15,17,0,.02)};
const kupola=(G,x,y,z,r)=>{G.cev([[x,y,z],[x,y+r*.7,z]],r*.45,1,0,10);G.mreza((u,v)=>{const a=u*2*PI,b=mx(-.45,.5,v)*PI;return[x+r*Math.cos(b)*Math.cos(a),y+r*1.35+r*Math.sin(b),z+r*Math.cos(b)*Math.sin(a)]},18,10,1)};
const visiCoin=(G,s,x,y,z)=>{const{cev,mreza}=G,sk=zaobli(G);mreza((u,v)=>{const t=v*2-1,a=u*PI,w=1.15*Math.pow(1-Math.pow(Math.abs(t),3),.6);return[x+w*Math.cos(a),y+1.0-1.0*Math.sin(a)*Math.pow(1-Math.pow(Math.abs(t),4),.5),z+3.6*t]},12,14,21);sk(x-1.0,x+1.0,y+.95,y+1.10,z-3.0,z+3.0,1,0,.05);sk(x-.7,x+.7,y+1.10,y+1.85,z-1.5,z+1.6,60,0,.15,1);for(const q of[-2.2,2.2]){cev([[x-s*1.9,y+3.2,z+q],[x-s*.2,y+3.3,z+q],[x,y+2.9,z+q]],.09,1,0,6);cev([[x,y+2.9,z+q],[x,y+1.1,z+q]],.03,4,0,4)}};
const krmaS=(G,H,hL,TL,z0,z1,m)=>{const b=z=>H.bok(H.tz(z)),r=z=>H.rob(H.tz(z));G.mreza((u,v)=>{const z=mx(z0,z1,v);return[(u*2-1)*(b(z)-.38),TL,z]},2,8,63);for(const s of[-1,1]){G.mreza((u,v)=>{const z=mx(z0,hL,v),B=b(z);return[s*mx(B-.40,B-.004,u),Math.max(r(z),1.25)+.012+.10*Math.pow(Math.sin(u*PI),.4),z]},5,30,m);G.mreza((u,v)=>{const z=mx(z0,hL,v),k=z<z1?TL:1.0;return[s*(b(z)-.39),mx(k,Math.max(k+.02,r(z)),u),z]},1,36,m)}G.sk(-2.9,2.9,1.0,TL+.02,z1-.4,z1+.05,m,0,.05,63);G.kv([-2.5,1.25,z1+.07],[2.5,1.25,z1+.07],[2.5,TL-.2,z1+.07],[-2.5,TL-.2,z1+.07],21)};

export function modelPerla(G,H){const{mreza,cev,kv,konec}=G,sk=zaobli(G),{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),hL=46,F1=7.2,F2=10.45,F3=13.7,F4=16.9,dy=palubaY(H,-46,-36,.22);
 lupina(G,H,hL,72,72,.10);mreza((u,v)=>{const z=mx(-46,31,v),x=(u*2-1)*(b(z)-.01);return[x,dy(x,z),z]},24,60,1);mreza((u,v)=>{const z=mx(-44,-19,v),x=(u*2-1)*(b(z)-.85);return[x,dy(x,z)+.03,z]},14,26,63);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-45.8,31,v),B=b(z);return[s*mx(B-.42,B-.005,u),r(z)+.012+.85*gl(-45.8,-43,z)*gl(31,27,z)*Math.pow(Math.sin(u*PI),.22),z]},6,60,72);
 // premec: dvignjen pristajalni krog, vitla, jambor z zastavo
 {const y=dy(0,-31)+.42;mreza((u,v)=>{const a=u*2*PI;return[4.1*v*Math.cos(a),y,-31+4.9*v*Math.sin(a)]},40,2,1);mreza((u,v)=>{const a=u*2*PI;return[4.1*Math.cos(a),mx(y-.6,y,v),-31+4.9*Math.sin(a)]},40,1,1);for(const[R,w]of[[3.3,.09],[1.5,.06]])cev(Array.from({length:45},(_,i)=>{const a=i/44*2*PI;return[R*Math.cos(a),y+.02,-31+R*Math.sin(a)]}),w,21,0,4);for(const s of[-1,1])cev([[s*.55,y+.02,-31.9],[s*.55,y+.02,-30.1]],.08,21,0,4);cev([[-.55,y+.02,-31],[.55,y+.02,-31]],.08,21,0,4);for(const s of[-1,1])sk(Math.min(s*.7,s*1.5),Math.max(s*.7,s*1.5),dy(0,-39.5),dy(0,-39.5)+.8,-40.4,-38.8,4,0,.15);cev([[0,r(-46)+.4,-45.4],[0,r(-46)+3.6,-45.5]],v=>mx(.07,.03,v),4,0,6)}
 // stiri nadstropja: temno steklo, siroke bele strehe z visecim robom
 const N=[[F1,tloris(6.05,-19.5,8,24,5.9),tloris(7.0,-26,16,31.5,6.0)],[F2,tloris(5.35,-13.5,7,19.5,5.1),tloris(6.3,-19.5,14,27,5.4)],[F3,tloris(4.6,-7,6,14.5,4.3),tloris(5.5,-12.5,12,21.5,4.6)],[F4,tloris(3.1,.5,4,8.5,3.0),tloris(4.2,-4,8,12.5,3.6)]];
 N.forEach(([F,W,R],i)=>{const fp=i===2;stena(G,W,F-.1,F+.5,0,0,1);stena(G,W,F+.5,F+2.6,0,.18,fp?65:64);zadaj(G,W,F,F+2.6,.05);letve(G,W,F+.5,F+2.6,0,.18,fp?[.05,.13,.21,.29,.37,.44,.56,.63,.71,.79,.87,.95]:[.03,.08,.13,.18,.23,.28,.34,.40,.46,.54,.60,.66,.72,.77,.82,.87,.92,.97],fp?3:21,.05);streha(G,R,F+3.12,.56,1,.07,.40,88)});
 for(const[i,z0,z1,B,Bs]of[[0,19.6,31.1,6.4,5.8],[1,14.6,26.6,5.8,5.2],[2,8.6,21.1,5.1,4.4]]){const T=tloris(B,z0,.01,z1,Bs),F=[F2,F3,F4][i];tla(G,T,F-.05,0);ogr(G,T,F-.05,0,.01,.24,8);ogr(G,T,F-.05,0,.76,.99,8);cezKrmo(G,T,F-.05,0,7)}
 {const T=tloris(5.0,-10.2,8,8.6,5.1);tla(G,T,F4-.02,.3);ogr(G,T,F4-.03,.35,.03,.97,34)}
 krmilnica(G,F3,-5.0,2.5);
 // oprema: bazeni, kavci, lezalniki, viseca colna
 bazen(G,0,-5.6,F4,1.9,1.6);for(const s of[-1,1]){lezalnik(G,s*3.2,-4.8,F4);lezalnik(G,s*3.6,-2.2,F4);visiCoin(G,s,s*7.0,F2+.5,6);for(const z of[14.5,17.2])for(const x of[1.0,2.4])lezalnik(G,s*x,z,F4,-1);kavc(G,Math.min(s*3.3,s*4.3),Math.max(s*3.3,s*4.3),F3-.05,16.5,20,s>0?'x':'-x');kavc(G,Math.min(s*3.9,s*4.9),Math.max(s*3.9,s*4.9),F2-.05,21.5,25.5,s>0?'x':'-x')}mizaS(G,0,18.2,F3-.05,1.0,1.7);stoli(G,[[-1.6,17],[-1.6,18.2],[-1.6,19.4],[1.6,17],[1.6,18.2],[1.6,19.4]],F3-.05);bazen(G,0,23.6,F2-.05,1.9,1.9);kavc(G,-2,2,F4,10.6,11.5,'z');clovek(G,.8,F4+.55,11.05,{tla:F4,druzba:0});clovek(G,-.5,F4+.55,11.05,{tla:F4,druzba:1});
 for(const s of[-1,1])cev([[s*3.0,F4,11.8],[s*2.9,F4+2.7,11.5]],.12,1,0,8);
 // dimnik, izpuhi, jambor, kupole
 {const Y=F4+3.1;zobla(G,-1.9,1.9,Y-.05,Y+1.5,5.0,10.2,1,{t:.42,e:.36,nu:40});for(const s of[-1,1])for(let i=0;i<2;i++)cev([[s*(.75+i*.6),Y+1.2,9.0],[s*(.75+i*.6),Y+3.0,9.8]],.20,4,0,10);jamborS(G,Y+1.4,5.6,5.6,4);for(const s of[-1,1]){kupola(G,s*2.7,Y-.02,.6,.85);kupola(G,s*2.5,Y-.02,4.0,.6)}}
 // krma v dveh nivojih
 const TL=4.0;kv([-6.2,TL,31],[6.2,TL,31],[6.2,F1+.1,31],[-6.2,F1+.1,31],64);kv([-b(31),F1-.5,31.02],[b(31),F1-.5,31.02],[b(31),r(31)+.02,31.02],[-b(31),r(31)+.02,31.02],72);krmaS(G,H,hL,TL,31,41.5,72);bazen(G,0,36.2,TL,2.4,1.9);for(const s of[-1,1]){lezalnik(G,s*3.6,35.4,TL,-1);lezalnik(G,s*3.6,38.0,TL,-1);sencnik(G,s*4.6,36.8,TL);kavc(G,Math.min(s*1.0,s*4.4),Math.max(s*1.0,s*4.4),TL,32.0,32.9,'-z');lezalnik(G,s*2.0,46.6,1.12,-1)}clovek(G,2.4,TL+.55,32.5,{tla:TL,druzba:2});krmneStopnice(G,H,3.0,5.4,1.1,TL,41.2,45,10,72);sk(-6.0,6.0,.72,1.12,41.3,49,72,0,.12,63);sk(-5.5,5.5,.1,.72,45,47.8,21,0,.1);
 for(const s of[-1,1])cev([[s*(b(-40)-.1),r(-40)-2.6,-39.2],[s*(b(-40)+.1),r(-40)-3.6,-38.6]],.24,4,0,7);luci(G,4.9,F3+.66,-3,2.2,.7);nagni(G,H,5.2,-20,1.7);return konec()}

export function modelKorzar(G,H){const{mreza,cev,kv,konec}=G,sk=zaobli(G),{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),hL=52,F0=6.05,D=2.9,dy=palubaY(H,-52,-42,.16);
 lupina(G,H,hL,73,73,.11);mreza((u,v)=>{const z=mx(-52,43,v),x=(u*2-1)*(b(z)-.01);return[x,dy(x,z),z]},22,60,1);mreza((u,v)=>{const z=mx(-50.4,-18,v),x=(u*2-1)*(b(z)-.5);return[x,dy(x,z)+.03,z]},14,30,63);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-51.8,43,v),B=b(z);return[s*mx(B-.36,B-.005,u),r(z)+.012+1.0*gl(-51.8,-49,z)*gl(-20,-25,z)*Math.pow(Math.sin(u*PI),.2),z]},6,60,73);
 // terase: vsako nadstropje je spredaj pomaknjeno nazaj, zadaj se v loku spusca
 for(let i=0;i<6;i++){const F=F0+D*i,z0=-29+6.2*i,z1=[43,41.5,38.5,34,28,21][i],B=b(0)-.25-.42*i,W=tloris(B-1.0,z0+5.2,8,z1-3.2,B-1.1),R=tloris(B,z0,13,z1,B-.5),q=.25;
  stena(G,W,F-.06,F+D-.42,0,0,71,0,q,30);stena(G,W,F-.06,F+D-.42,0,0,71,1-q,1,30);stena(G,W,F-.06,F+D-.42,0,.10,i===4?65:64,q,1-q,40);letve(G,W,F,F+D-.42,0,.10,i===4?[.27,.33,.39,.45,.55,.61,.67,.73]:[.27,.31,.35,.39,.43,.47,.53,.57,.61,.65,.69,.73],i===4?3:1,.06);zadaj(G,W,F,F+D-.42,.02);streha(G,R,F+D-.02,.40,1,.03,.34,84);
  // steklena ograja na robu strehe in terasa zadaj
  if(i<5){const n1=tloris(B-.3,z0+.3,13,z1-.25,B-.8);ogr(G,n1,F+D-.02,0,.30,.70,16,.9);const T=tloris(B-.35,z1-7.8,.01,z1-.3,B-.75);tla(G,T,F+D+.04,0);cezKrmo(G,T,F+D,0,6,.95);for(const s of[-1,1])if(i<4)lezalnik(G,s*(B-2.6),z1-1.9,F+D+.03,-1)}}
 krmilnica(G,F0+D*4,3.2,2.6);
 // vrh: sun deck, kupole, bel jambor z dimnikom
 {const Y=F0+D*6;tla(G,tloris(3.7,5.5,6,19.6,3.7),Y+.03,.3);ogr(G,tloris(3.9,4.4,8,20.4,3.9),Y,0,.02,.98,30);cezKrmo(G,tloris(3.9,4.4,8,20.4,3.9),Y,0,5);bazen(G,0,8.6,Y,1.5,1.2);for(const s of[-1,1]){lezalnik(G,s*2.6,8.8,Y);kupola(G,s*2.4,Y,12.4,1.25)}kupola(G,0,Y+3.3,18.0,1.0);zobla(G,-2.0,2.0,Y,Y+3.3,14.6,19.4,1,{t:.45,e:.36,nu:40});for(const s of[-1,1])cev([[s*.8,Y+3.0,18.6],[s*.8,Y+4.6,19.8]],.24,21,0,10);jamborS(G,Y+3.2,14.6,4.6,1);kavc(G,-1.6,1.6,Y,13.5,14.3,'z');clovek(G,.6,Y+.55,13.85,{tla:Y,druzba:0});clovek(G,-.6,Y+.55,13.85,{tla:Y,druzba:1})}
 // bel jambor na premcu, vitla, zerjav, resilni colni
 cev([[0,dy(0,-37),-37],[0,dy(0,-37)+8.5,-36.6]],v=>mx(.30,.14,v),1,0,10);sk(-1.1,1.1,dy(0,-37)+6.4,dy(0,-37)+6.54,-37.1,-36.2,1,0,.04);sk(-.10,.10,dy(0,-37)+8.4,dy(0,-37)+8.62,-36.7,-36.5,17,0,.02);for(const s of[-1,1]){sk(Math.min(s*.9,s*1.9),Math.max(s*.9,s*1.9),dy(1,-44),dy(1,-44)+.95,-45,-43,4,0,.2);sk(Math.min(s*2.2,s*3.6),Math.max(s*2.2,s*3.6),dy(3,-33),dy(3,-33)+.7,-34.4,-32,1,0,.1);cev([[s*(b(-46)-.1),r(-46)-2.4,-45.2],[s*(b(-46)+.1),r(-46)-3.4,-44.6]],.26,4,0,7);for(const z of[8,17]){visiCoin(G,s,s*(b(z)+.55),F0+D+.2,z)}}
 // krma
 kv([-b(43)+.4,F0-.5,43.02],[b(43)-.4,F0-.5,43.02],[b(43)-.4,F0,43.02],[-b(43)+.4,F0,43.02],1);const TL=3.7;kv([-b(43)+.4,TL,43],[b(43)-.4,TL,43],[b(43)-.4,F0,43],[-b(43)+.4,F0,43],64);krmaS(G,H,hL,TL,43,49.2,73);for(const s of[-1,1]){lezalnik(G,s*2.2,46.4,TL,-1);sencnik(G,s*4.2,46.2,TL);lezalnik(G,s*2.2,53.0,1.15,-1)}clovek(G,0,TL+.55,44.6,{tla:TL,druzba:2});kavc(G,-1.8,1.8,TL,44.0,44.9,'-z');krmneStopnice(G,H,3.1,5.6,1.12,TL,48.9,52.4,9,73);sk(-6.2,6.2,.72,1.15,49,55,73,0,.12,63);sk(-5.7,5.7,.1,.72,51.5,53.8,21,0,.1);
 luci(G,5.0,F0+D*4+.66,.5,2.2,.7);nagni(G,H,5.6,-24,1.6);return konec()}

// solarni katamaran Volk X: dva trupa, nad vsakim temen lok od premca do krme, vmes predlnica in salon
export const lokY=z=>{const t=om((z+21.5)/43,0,1);return .55+5.9*(1-Math.pow(1-om(t/.44,0,1),2.5))-3.6*gl(.56,1,t)};
export function modelVolk(G,H){const{mreza,cev,kv,konec}=G,sk=zaobli(G),K=4.9,sir=z=>{const t=om((z+21.5)/43,0,1);return(.07+1.88*(1-Math.pow(1-om(t/.46,0,1),2.1)))*mx(1,.95,gl(.7,1,t))},UD=6.2,GD=3.0,FB=UD;
 for(const s of[-1,1]){// presek trupa: v od kobilice zunaj do loka in po notranji strani nazaj
  const T=(o,v,z)=>{const w=sir(z),Y=lokY(z),dn=-1.85*Math.pow(om((z+21.6)/7,0,1),.5)*mx(1,.45,gl(12,21.5,z)),y=mx(dn,Y,v),q=y<1.1?mx(.22,1,Math.pow(om((y-dn)/(1.1-dn),0,1),.55)):1-.20*Math.pow((y-1.1)/5.4,2)*(o===s?1:.4);return[s*K+o*w*q,y,z]};
  for(const o of[-1,1])mreza((u,v)=>T(o,v,mx(-21.5,21.5,Math.pow(u,1.15))),70,22,74);
  mreza((u,v)=>{const z=mx(-21.5,20.9,Math.pow(u,1.15)),a=T(-1,1,z),b=T(1,1,z);return[mx(a[0],b[0],v),lokY(z)+.16*Math.sin(v*PI)*Math.min(1,sir(z)),z]},70,6,21);
  {const z=21.5;mreza((u,v)=>{const a=T(-1,v,z),b=T(1,v,z);return[mx(a[0],b[0],u),a[1],z]},2,14,74)}
  // stopnice na krmi trupa in ograja na loku
  for(let i=0;i<5;i++)sk(s*K-1.0,s*K+1.0,.2,2.75-.45*i,21.3+.42*i,21.3+.42*(i+1.2),74,0,.04,63);
  ograja(G,Array.from({length:13},(_,i)=>{const z=mx(-7.5,15,i/12);return[s*(K+1.25),lokY(z)+.10,z]}),.95,4,.026,3);}
 // most med trupoma, spodnja stran in nos z sidrom
 sk(-3.4,3.4,1.75,GD,-13.4,19.2,74,0,.25,63);mreza((u,v)=>{const x=(u*2-1)*3.4,a=v*2*PI,q=1-Math.pow(1-Math.abs(u*2-1),2);return[x,2.3-.25*(1-q)+.38*Math.sin(a),-13.6-.9*(1-q)+1.0*Math.cos(a)]},20,14,74);
 mreza((u,v)=>{const a=v*2*PI,k=Math.pow(1-u,.55),z=mx(-13,-20.6,u);return[1.15*k*Math.cos(a),2.55-.25*u+.42*k*Math.sin(a),z]},18,18,1);cev([[0,2.1,-20.0],[0,1.2,-20.5]],.10,4,0,7);cev([[0,1.2,-20.5],[.35,1.35,-20.35]],.06,4,0,5);cev([[0,1.2,-20.5],[-.35,1.35,-20.35]],.06,4,0,5);
 // sprednji salon na prostem s streho na stebrih
 for(const s of[-1,1]){kavc(G,Math.min(s*1.2,s*2.9),Math.max(s*1.2,s*2.9),GD,-12.6,-11.7,'-z');kavc(G,Math.min(s*2.1,s*3.0),Math.max(s*2.1,s*3.0),GD,-11.6,-8.6,s>0?'x':'-x');lezalnik(G,s*.75,-14.6+4.9,GD)}mizaS(G,0,-11.9,GD,.75,.5,.5);
 {const y=UD+.95;sk(-3.7,3.7,y,y+.20,-14.2,-7.6,21,0,.09);for(let i=0;i<2;i++)for(const s of[-1,1])kv([s>0?.12:-3.5,y+.215,-14+i*3.2+3.0],[s>0?3.5:-.12,y+.215,-14+i*3.2+3.0],[s>0?3.5:-.12,y+.215,-14+i*3.2],[s>0?.12:-3.5,y+.215,-14+i*3.2],75);for(const x of[-3.3,3.3])for(const z of[-13.8,-10.6])cev([[x,lokY(z)*.55,z],[x,y,z]],.11,21,0,8);for(const x of[-3.3,3.3])cev([[x,UD-.3,-7.9],[x,y,-7.9]],.11,21,0,8)}
 // salon: poseveno sprednje steklo, streha s celicami
 kv([-3.3,GD,-7.4],[3.3,GD,-7.4],[3.6,UD-.35,-5.6],[-3.6,UD-.35,-5.6],64);for(let i=0;i<=5;i++){const x=mx(-3.3,3.3,i/5);cev([[x,GD,-7.44],[x*1.09,UD-.35,-5.64]],.05,21,0,4)}
 mreza((u,v)=>{const x=(u*2-1),z=mx(-6.6,13.4,v),q=1-Math.pow(Math.abs(x),6);return[x*(K+.35),UD+.10*q,z]},16,20,21);sk(-3.5,3.5,UD-.42,UD+.02,-6.6,13.4,21,0,.1);sk(-(K+.4),K+.4,UD-.42,UD+.04,7.5,13.4,21,0,.12);
 for(const s of[-1,1])for(let i=0;i<2;i++)kv([s>0?.25:-4.4,UD+.125,-3.6+i*2.6],[s>0?4.4:-.25,UD+.125,-3.6+i*2.6],[s>0?4.4:-.25,UD+.125,-6.0+i*2.6],[s>0?.25:-4.4,UD+.125,-6.0+i*2.6],75);
 for(const s of[-1,1])for(let i=0;i<5;i++)cev([[s*3.0,GD,9+i*.01],[s*3.0,UD-.4,9]],.05,21,0,4);kv([-3.4,GD,9],[3.4,GD,9],[3.4,UD-.4,9],[-3.4,UD-.4,9],64);for(const s of[-1,1])for(const z of[11,13.1])cev([[s*3.3,GD,z],[s*3.3,UD-.3,z]],.12,21,0,8);
 // krma: jedilnica, lezalniki, spust do vode
 mizaS(G,0,12.2,GD,1.5,.75);stoli(G,[[-1.2,11],[0,11],[1.2,11],[-1.2,13.4],[0,13.4],[1.2,13.4]],GD);for(const s of[-1,1]){lezalnik(G,s*1.0,16.8,GD,-1);lezalnik(G,s*2.4,16.8,GD,-1)}for(let i=0;i<5;i++)sk(-2.9,2.9,.3,GD-.45*i,19.0+.42*i,19.0+.42*(i+1.2),1,0,.04,63);sk(-3.1,3.1,.35,.75,20.8,23.2,21,0,.1,63);clovek(G,2.4,GD+.35,16.6,{tla:GD,druzba:0});
 // zgornja paluba: krmarjenje, kavci, streha s celicami
 krmilnica(G,FB+.1,.2,1.9);kv([-2.9,FB+.1,-.9],[2.9,FB+.1,-.9],[2.7,FB+.85,-.55],[-2.7,FB+.85,-.55],65);for(const s of[-1,1]){kavc(G,Math.min(s*1.9,s*2.9),Math.max(s*1.9,s*2.9),FB+.1,3.0,6.2,s>0?'x':'-x');for(const x of[1.2,3.2])lezalnik(G,s*x,10.6,FB+.1,-1);cev([[s*3.5,FB,7.6],[s*3.45,FB+1.6,6.4],[s*3.1,FB+2.6,5.0]],.24,21,0,10);cev([[s*3.5,FB,1.0],[s*3.3,FB+2.6,1.9]],.09,21,0,8)}mizaS(G,0,4.6,FB+.1,.8,1.1);clovek(G,2.4,FB+.65,4.4,{tla:FB+.1,druzba:1});clovek(G,-2.4,FB+.65,5.2,{tla:FB+.1,druzba:2});
 {const y=FB+2.6;mreza((u,v)=>{const x=u*2-1,z=mx(-1.2,8.0,v);return[x*3.9*(1-.10*Math.pow(Math.abs(v*2-1),4)),y+.24-.10*x*x,z]},16,12,21);sk(-3.7,3.7,y,y+.15,-1.0,7.9,21,0,.07);for(const s of[-1,1])for(let i=0;i<3;i++)kv([s>0?.12:-3.3,y+.245,1.5+i*2.1],[s>0?3.3:-.12,y+.17,1.5+i*2.1].map((q,j)=>j===1?y+.245:q),[s>0?3.3:-.12,y+.245,-.5+i*2.1],[s>0?.12:-3.3,y+.245,-.5+i*2.1],75);
  // temen jambor
  mreza((u,v)=>{const a=u*2*PI,k=mx(1,.42,v);return[.42*k*Math.cos(a),y+.15+4.2*v,6.3+.9*v+.75*k*Math.sin(a)]},20,8,21);mreza((u,v)=>{const a=u*2*PI,q=Math.cos(v*PI/2)+.004;return[.1764*q*Math.cos(a),y+4.35+.10*Math.sin(v*PI/2),7.2+.315*q*Math.sin(a)]},20,4,21);for(const[h,w]of[[1.3,1.9],[2.5,1.5],[3.6,1.0]]){const c=6.3+.9*h/4.2;sk(-w,w,y+.15+h,y+.29+h,c-.55,c+.35,21,0,.05);for(const s of[-1,1])krogla(G,s*(w-.32),y+.29+h,c-.1,.30-.03*h,21,1.15)}radar(G,0,y+.44+1.3,5.95,1.5);radar(G,0,y+.44+2.5,6.25,1.1);cev([[0,y+4.3,7.2],[0,y+6.6,7.4]],v=>mx(.06,.025,v),21,0,6);for(const s of[-1,1])cev([[s*.8,y+3.9,7.1],[s*.85,y+5.8,7.3]],.02,4,0,4);sk(-.09,.09,y+6.5,y+6.7,7.32,7.5,17,0,.02)}
 luci(G,3.9,FB+.62,-5,1.8,.55);return konec()}
