// Krizarka Kraljica Jadrana (240 m): sest vrst balkonov, resilni colni, steklen salon nad premcem, bazeni, tobogani in dva dimnika.
import {clovek} from './ribici.js';
import {radar} from './barke.js';
import {zobla} from './motorni.js';
import {lupina,krogla,mizaS,kavc,luci,palubaY,nagni,mx,om,gl} from './jahte.js';
import {tloris,streha,stena,tla,ogr,cezKrmo,lezalnikP as lezalnik,sencnik,krmilnica} from './superjahte.js';
const PI=Math.PI;
// 85 trup z valom, 86 resilni colni (spodaj bel, zgoraj rumen), 87 dimnika, 71 balkoni, 65 temno steklo, 70 bazen
export function modelKraljica(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,tz,pre}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),dy=palubaY(H,-120,-96,.3),D=11.95,B=15.9,F=14.75,N=6,V=2.9,Z1=104,T1=F+N*V;
 lupina(G,H,120,85,1,.2);mreza((u,v)=>{const z=mx(-120,119.6,v),x=(u*2-1)*(b(z)-.02);return[x,dy(x,z),z]},20,70,63);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-119.6,-72,v),q=b(z);return[s*mx(q-.5,q-.01,u),r(z)+1.15*gl(-119.6,-117,z)*Math.pow(Math.sin(u*PI),.22),z]},6,40,1);
 // premec: krog za helikopter, vitla, sidro
 for(const[R,w]of[[5.2,.12],[2.4,.09]])cev(Array.from({length:45},(_,i)=>{const a=i/44*2*PI,x=R*Math.cos(a),z=-91+R*Math.sin(a);return[x,dy(x,z)+.08,z]}),w,1,0,5);for(const s of[-1,1]){cev([[s*.9,dy(1,-91)+.08,-92.6],[s*.9,dy(1,-91)+.08,-89.4]],.12,1,0,5);for(const z of[-106,-101.5])sk(Math.min(s*1.4,s*3.0),Math.max(s*1.4,s*3.0),dy(2,z)-.1,dy(2,z)+1.1,z-1,z+1,4,0,.2);sk(Math.min(s*(b(-104)-1.2),s*(b(-104)+.12)),Math.max(s*(b(-104)-1.2),s*(b(-104)+.12)),r(-104)-6.4,r(-104)-4.4,-104.8,-102.8,21,0,.2)}cev([[-.9,dy(0,-91)+.08,-91],[.9,dy(0,-91)+.08,-91]],.12,1,0,5);
 // sprehajalna paluba z resilnimi colni: stena je pomaknjena noter
 const W0=tloris(13.1,-70,14,Z1,13.1),TT=tloris(B,-73,18,Z1,B);stena(G,W0,D-1.6,D+.7,0,0,1,0,1,90);stena(G,W0,D+.7,F-.3,0,.05,64,0,1,90);streha(G,TT,F,.5,1,.02,.15,96);
 for(const s of[-1,1]){for(let i=0;i<8;i++){const z=-36+i*15.4,x=s*14.9,y=D+.05,h=5.4;mreza((u,v)=>{const a=u*2*PI,q=v*PI,k=Math.pow(Math.sin(q),.55);return[x+1.75*k*Math.cos(a),y+.95+1.45*k*Math.sin(a)*(Math.sin(a)>0?1.05:.85),z-h*Math.cos(q)]},14,12,86);for(let j=0;j<5;j++)sk(x+s*1.45-.1,x+s*1.45+.1,y+1.45,y+1.95,z-3.4+j*1.5,z-2.5+j*1.5,65,0,.03);for(const e of[-1,1])cev([[s*13.3,F-.5,z+e*3.8],[s*15.2,F-.35,z+e*3.8],[s*15.0,y+2.3,z+e*3.8]],.14,4,0,6)}
  ogr(G,(u,d=0)=>[s*(b(mx(-60,110,u))-.25),mx(-60,110,u)],D-1.35,0,0,1,46)}
 // sest nadstropij: ravna boka z balkoni, polkrozno celo z okni
 const zn=k=>-66+k*2.1,NT=(k,d=0)=>tloris(B-d,zn(k),17,Z1,B-d);
 for(let k=0;k<N;k++){const y=F+k*V,T=NT(k),z0=zn(k)+17;for(const s of[-1,1]){mreza((u,v)=>[s*B,mx(y,y+V,v),mx(z0,Z1,u)],2,1,71);for(let i=0;i<4;i++){const z=z0+6+i*(Z1-z0-12)/3;sk(Math.min(s*(B-.3),s*(B+.22)),Math.max(s*(B-.3),s*(B+.22)),y,y+V,z-.7,z+.7,1,0,.03)}}
  stena(G,T,y,y+.75,0,0,1,.25,.75,40);stena(G,T,y+.75,y+2.0,.03,.10,65,.25,.75,40);stena(G,T,y+2.0,y+V,.0,0,1,.25,.75,40);for(let i=1;i<26;i++){const p=T(.25+i/52,-.01);cev([[p[0],y+.7,p[1]],[p[0],y+2.05,p[1]]],.09,1,0,4)}
  // krma: terase v stopnicah
  const ze=Z1+(N-1-k)*2.0;kv([-B+1,y,ze],[B-1,y,ze],[B-1,y+V-.3,ze],[-B+1,y+V-.3,ze],64);for(let i=0;i<=9;i++){const x=mx(-B+1,B-1,i/9);sk(x-.12,x+.12,y,y+V-.2,ze-.1,ze+.12,1,0,.02)}sk(-B+.6,B-.6,y+V-.32,y+V,ze-2.2,ze+1.7,1,0,.05,63);if(k)cezKrmo(G,tloris(B-1.2,0,5,Z1+(N-k)*2.0+1.5,B-1.2),y,.1,12);for(const s of[-1,1])if(k<N-1)sk(Math.min(s*(B-1.1),s*B),Math.max(s*(B-1.1),s*B),y,y+V,Z1-.1,ze,1,0,.03)}
 // most: sirok, s krili cez bok
 {const y=T1,W=tloris(14.6,-54.5,12,-38,14.6),R=tloris(15.6,-56.5,14,-36,15.6);stena(G,W,y,y+.8,0,0,1);stena(G,W,y+.8,y+2.5,-.35,.25,65);for(let i=1;i<24;i++){const p=W(i/24,-.4),q=W(i/24,.2);cev([[p[0],y+.8,p[1]],[q[0],y+2.55,q[1]]],.07,1,0,4)}streha(G,R,y+2.95,.45,1,.05,.3,72);for(const s of[-1,1]){sk(Math.min(s*13.5,s*18.6),Math.max(s*13.5,s*18.6),y-.1,y+.8,-48.4,-44.6,1,0,.12);sk(Math.min(s*13.5,s*18.4),Math.max(s*13.5,s*18.4),y+.8,y+2.4,-48.2,-44.8,65,0,.12);sk(Math.min(s*13.5,s*18.8),Math.max(s*13.5,s*18.8),y+2.4,y+2.8,-48.6,-44.4,1,0,.12)}
  tla(G,tloris(15.6,-60,16,Z1,15.6),y+.02,.1,63,84);ogr(G,tloris(15.6,-36,.01,Z1,15.6),y,.1,0,.25,34,1.2);ogr(G,tloris(15.6,-36,.01,Z1,15.6),y,.1,.75,1,34,1.2)}
 // steklen salon v dveh nadstropjih z belimi rebri
 {const y=T1+3,W=tloris(12.2,-50,15,-18,12.2),W2=tloris(10.2,-45.5,13,-19,10.2);stena(G,W,y-3,y+.5,0,0,1);stena(G,W,y+.5,y+3.4,0,2.1,64,0,1,72);for(let i=0;i<=26;i++){const p=W(i/26,-.05),q=W(i/26,2.05);cev([[p[0],y+.4,p[1]],[q[0],y+3.45,q[1]]],.10,1,0,5)}cev(Array.from({length:73},(_,i)=>{const p=W(i/72,1.02);return[p[0],y+1.95,p[1]]}),.07,1,0,5);streha(G,W2,y+3.7,.5,1,.7,.35,72);kv([-12,y-2.9,-18],[12,y-2.9,-18],[10.2,y+3.4,-18.6],[-10.2,y+3.4,-18.6],64);
  const m=y+4.2;zobla(G,-1.6,1.6,m-.2,m+5,-31.5,-28.5,1,{t:.5,e:.4,nu:32});sk(-5.4,5.4,m+2.2,m+2.6,-31,-29,1,0,.12);radar(G,-3.2,m+2.6,-30,2.6);radar(G,3.2,m+2.6,-30,2.6);cev([[0,m+5,-30],[0,m+10,-29.6]],v=>mx(.3,.10,v),1,0,8);for(const s of[-1,1]){krogla(G,s*6.6,m-.1,-24.5,2.1,1,1.25);krogla(G,s*4.7,m-.2,-37,1.3,1,1.2)}radar(G,0,m+5,-31,1.6)}
 // paluba s soncem: bazena, lezalniki, sencniki, bar
 const y=T1+.04,baz=(x,z,a,c)=>{mreza((u,v)=>{const t=u*2*PI,q=Math.pow(Math.abs(Math.cos(t)),.55)*Math.sign(Math.cos(t)),w=Math.pow(Math.abs(Math.sin(t)),.55)*Math.sign(Math.sin(t)),k=mx(1.12,1,v);return[x+a*k*q,y+.55*Math.sin(v*PI/2),z+c*k*w]},44,3,1);mreza((u,v)=>{const t=u*2*PI,q=Math.pow(Math.abs(Math.cos(t)),.55)*Math.sign(Math.cos(t)),w=Math.pow(Math.abs(Math.sin(t)),.55)*Math.sign(Math.sin(t));return[x+a*v*q,y+.46,z+c*v*w]},44,2,70)};
 baz(0,-7,5.2,7.2);baz(0,16,6.2,9);for(const s of[-1,1]){baz(s*9.6,4.5,1.7,1.7);baz(s*9.6,-14,1.7,1.7);for(let i=0;i<17;i++)if(i%6!==5){lezalnik(G,s*12.7,-15+i*2.5,y);if(i>1)lezalnik(G,s*11.2,-15+i*2.5,y)}for(let i=0;i<4;i++)sencnik(G,s*9.4,10+i*5,y)}
 sk(-4.6,4.6,y,y+1.15,27.6,29.4,1,0,.15,63);zobla(G,-5.2,5.2,y+3.1,y+3.42,26.6,31,1,{t:.14,e:.14,nu:36});for(const s of[-1,1])cev([[s*4.8,y,30.4],[s*4.8,y+3.2,30.4]],.12,1,0,6);
 for(let i=0;i<9;i++)clovek(G,-3.6+i*.95,y+.55,26.6-(i%3)*.5,{tla:y,druzba:i%3});
 // tobogana: dva zavita polzljiva traka s stolpa
 {const zc=44,h=11;sk(-1.3,1.3,y,y+h,zc-1.3,zc+1.3,1,0,.15);sk(-2.4,2.4,y+h,y+h+.3,zc-2.4,zc+2.4,1,0,.1);ogr(G,(u,d=0)=>[2.3*Math.sin(u*2*PI),zc+2.3*Math.cos(u*2*PI)],y+h+.3,0,.05,.95,14);for(const s of[-1,1])cev(Array.from({length:110},(_,i)=>{const q=i/109,a=q*PI*4.5*s+(s>0?0:PI),R=mx(3.0,6.8,Math.sin(q*PI*.5));return[s*2.6*Math.sin(q*PI)+R*Math.cos(a),y+h-.2-(h-1.1)*q,zc+R*Math.sin(a)]}),.62,s>0?86:87,0,8)}
 // igrisce, plezalna stena, zadnji bazen
 {const z=88;sk(-7,7,y,y+.10,z-9,z+9,87,0,.03);for(const x of[-6.4,6.4])cev([[x,y+.13,z-8.4],[x,y+.13,z+8.4]],.07,1,0,4);for(const e of[-8.4,0,8.4])cev([[-6.4,y+.13,z+e],[6.4,y+.13,z+e]],.07,1,0,4);for(const s of[-1,1]){cev([[0,y,z+s*8.9],[0,y+3.4,z+s*8.9]],.10,4,0,6);sk(-.9,.9,y+2.9,y+4.1,z+s*8.75-.04,z+s*8.75+.04,1,0,.02);for(let i=0;i<7;i++)cev([[s*7,y,z-9+i*3],[s*7,y+4.2,z-9+i*3]],.07,4,0,5);cev([[s*7,y+4.2,z-9],[s*7,y+4.2,z+9]],.07,4,0,5)}}
 // dimnika: nagnjena, z vetrnimi krili
 for(const s of[-1,1]){const x=s*6.2,z=64;zobla(G,x-3.2,x+3.2,y,y+3.2,z-6,z+7,1,{t:.5,e:.3,nu:36});mreza((u,v)=>{const a=u*2*PI,k=mx(1,.80,v);return[x+2.6*k*Math.cos(a),y+3+10.2*v,z+3.4*v+4.0*k*Math.sin(a)]},26,8,87);mreza((u,v)=>{const a=u*2*PI;return[x+2.1*v*Math.cos(a),y+13.15,z+3.4+3.2*v*Math.sin(a)]},26,1,21);for(let k=0;k<3;k++)cev(Array.from({length:27},(_,i)=>{const a=i/26*2*PI,q=.80+k*.07,w=mx(1,.80,q)*1.06;return[x+2.6*w*Math.cos(a),y+3+10.2*q,z+3.4*q+4.0*w*Math.sin(a)]}),.16,1,0,5);for(const e of[-1,1])cev([[x+e*1,y+13,z+3.6],[x+e*1,y+15,z+4.3]],.42,4,0,9)}
 // most za krmarja, sidrne luci, napis na premcu
 krmilnica(G,T1,-50.5,3.0);luci(G,18.75,T1+2.9,-46.5,4);
 {const C={K:[[[0,0],[0,1]],[[.55,1],[0,.42],[.58,0]]],R:[[[0,0],[0,1],[.38,.98],[.55,.76],[.38,.52],[0,.48]],[[.25,.5],[.58,0]]],A:[[[0,0],[.33,1],[.66,0]],[[.12,.34],[.54,.34]]],L:[[[0,1],[0,0],[.5,0]]],J:[[[.42,1],[.42,.28],[.32,.06],[.14,.02],[0,.2]]],I:[[[0,0],[0,1]]],C:[[[.6,.82],[.42,.98],[.2,.94],[.04,.7],[.04,.3],[.2,.06],[.42,.02],[.6,.18]]]},S={K:.62,R:.62,A:.7,L:.54,J:.48,I:.06,C:.66},T='KRALJICA',h=3.0,g=.75,L=[...T].reduce((q,c)=>q+S[c]*h+g,0),bx=(z,Y)=>{const t=tz(z);let a=0,c=1;for(let k=0;k<16;k++){const u=(a+c)/2;pre(t,u)[1]<Y?a=u:c=u}return pre(t,(a+c)/2)[0]};
  for(const s of[-1,1]){let p=0;for(const c of T){for(const P of C[c]){const Q=[];for(let i=1;i<P.length;i++)for(let k=0;k<5;k++)Q.push([mx(P[i-1][0],P[i][0],k/5),mx(P[i-1][1],P[i][1],k/5)]);Q.push(P.at(-1));cev(Q.map(([x,q])=>{const e=p+x*h,z=s>0?-68-e:-68-L+e,Y=8.6+q*h;return[s*(bx(z,Y)+.03),Y,z]}),.17,87,0,5)}p+=S[c]*h+g}}}
 nagni(G,H,13,-62,1.6);return konec()}
