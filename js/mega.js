// Mega jadrnici: Albatros (88 m, trije vrtljivi jambori s krizi) in Severnica (128 m, trije prosti jambori).
// Jadra in krizi so v merah: x = vzdolz krila, z = trebuh; sencnik (LEGA, d 30 do 38) jih zavrti okoli jambora. JAM = [z jamborov]
import {clovek} from './ribici.js';
import {radar} from './barke.js';
import {lupina,krogla,mizaS,kavc,stoli,luci,palubaY,nagni,mx,om,gl} from './jahte.js';
import {tloris,streha,stena,zadaj,letve,tla,ogr,cezKrmo,lezalnik,bazen,sencnik,krmilnica} from './superjahte.js';
const PI=Math.PI;
export const JAM={albatros:[-24,1.5,27],severnica:[-37,-3,31]};

export function modelAlbatros(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),hL=44,dy=palubaY(H,-44,-34,.20),D=r(0)+.12,F2=D+2.95,Z=JAM.albatros;
 lupina(G,H,hL,77,77,.12);mreza((u,v)=>{const z=mx(-44,43,v),x=(u*2-1)*(b(z)-.01);return[x,dy(x,z),z]},22,60,63);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-43.8,43,v),B=b(z);return[s*mx(B-.34,B-.005,u),r(z)+.012+.62*gl(-43.8,-41,z)*gl(43,40,z)*Math.pow(Math.sin(u*PI),.22),z]},6,60,63);
 // premec: vitla, sidro, jambor z radarji
 cev([[0,r(-43)+.2,-43],[0,r(-43)+1.0,-46.5]],v=>mx(.26,.12,v),1,0,10);for(const s of[-1,1]){sk(Math.min(s*.7,s*1.5),Math.max(s*.7,s*1.5),dy(1,-36),dy(1,-36)+.8,-37,-35.4,4,0,.15);cev([[s*(b(-39)-.1),r(-39)-1.5,-38.4],[s*(b(-39)+.08),r(-39)-2.4,-37.9]],.2,4,0,7);lezalnik(G,s*2.0,-16.6,D);lezalnik(G,s*3.1,-16.2,D);sk(Math.min(s*1.7,s*3.6),Math.max(s*1.7,s*3.6),D-.05,D+.75,-31.5,-28.6,1,0,.15)}
 cev([[0,D,-33.4],[0,D+9.5,-33.0]],v=>mx(.24,.11,v),4,0,10);for(const[h,w]of[[4.6,1.5],[6.4,1.1]]){sk(-w,w,D+h,D+h+.12,-33.6,-32.7,4,0,.04);radar(G,0,D+h+.12,-33.6,1.2)}krogla(G,.0,D+8.0,-33.0,.42,1,1.1);krogla(G,.0,D+9.4,-33.0,.32,1,1.1);
 // dve ovalni nadstropji s srebrnimi loki
 const W1=tloris(4.45,-13.5,9,22,4.3),R1=tloris(5.35,-19,12,28,5.0),W2=tloris(3.25,-8.5,6,9.5,3.1),R2=tloris(4.15,-12,9,14.5,3.7);
 stena(G,W1,D-.1,D+.45,0,0,1);stena(G,W1,D+.45,D+2.5,0,.22,64);zadaj(G,W1,D,D+2.5,.05);letve(G,W1,D+.45,D+2.5,0,.22,[.05,.12,.19,.26,.33,.40,.46,.54,.60,.67,.74,.81,.88,.95],4,.05);streha(G,R1,F2,.42,79,.06,.34,84);
 stena(G,W2,F2-.05,F2+.55,0,0,1);stena(G,W2,F2+.55,F2+2.4,0,.20,65);zadaj(G,W2,F2,F2+2.4,.05);letve(G,W2,F2+.55,F2+2.4,0,.20,[.08,.17,.25,.32,.38,.44,.56,.62,.68,.75,.83,.92],3,.045);streha(G,R2,F2+2.85,.38,79,.10,.30,76);
 for(const s of[-1,1])for(const k of[0,1,2])cev(Array.from({length:15},(_,i)=>{const q=i/14;return[s*mx(5.2-.35*k,5.6-.45*k,Math.sin(q*PI)),D+.35+k*.5+(1.9-k*.25)*Math.sin(q*PI),mx(-20+k*2,30-k*2,q)]}),.10,79,0,7);
 {const T=tloris(5.0,-17,11,27.4,4.7);tla(G,tloris(4.9,9.6,.01,27.2,4.65),F2+.03,0);ogr(G,T,F2-.05,.1,0,.30,16);ogr(G,T,F2-.05,.1,.70,1,16);cezKrmo(G,T,F2-.05,.1,7)}
 krmilnica(G,F2,-5.6,1.9);{const y=F2+2.87;tla(G,tloris(3.3,3.4,.01,13.8,3.2),y+.02,0);ogr(G,tloris(3.6,-6,7,14,3.3),y,.05,.0,1,30);cezKrmo(G,tloris(3.6,-6,7,14,3.3),y,.05,5);kavc(G,-2.6,2.6,y,11.8,12.7,'z');mizaS(G,0,10.6,y,1.0,.6);clovek(G,.9,y+.55,12.25,{tla:y,druzba:0});clovek(G,-.7,y+.55,12.25,{tla:y,druzba:1});for(const s of[-1,1])lezalnik(G,s*1.9,7.2,y)}
 // zadnja paluba
 mizaS(G,0,18.8,F2,1.2,2.0);stoli(G,[[-1.8,17.4],[-1.8,18.8],[-1.8,20.2],[1.8,17.4],[1.8,18.8],[1.8,20.2]],F2);bazen(G,0,33.4,D,2.0,1.6);for(const s of[-1,1]){lezalnik(G,s*3.4,32.6,D,-1);lezalnik(G,s*3.4,35.2,D,-1);kavc(G,Math.min(s*1.0,s*4.0),Math.max(s*1.0,s*4.0),D,23.6,24.5,'-z');sencnik(G,s*2.2,37.6,D);lezalnik(G,s*1.2,39.4,D,-1)}clovek(G,2.4,D+.55,24.1,{tla:D,druzba:2});sk(-3.6,3.6,.7,1.1,43.2,46.4,77,0,.12,63);for(let i=0;i<7;i++)sk(-1.6,1.6,.8,mx(D,1.1,(i+1)/7),42.2+i*.42,42.2+(i+1.2)*.42,1,0,.03,63);cev([[0,D,43.2],[0,D+2.6,44.4]],.04,4,0,6);
 // vrtljivi jambori: prosto stojeci, sest krizev in pet jader na vsakem
 const VY=[F2+4.6,17.8,25.4,33.0,40.6,47.6],VX=[10.4,11.3,11.4,10.8,9.6,7.6];
 Z.forEach((z,i)=>{cev([[0,i===1?F2+2.6:D-.1,z],[0,20,z],[0,38,z],[0,52.5,z]],v=>mx(.62,.24,v*v),4,0,16);if(i!==1)sk(-.95,.95,D,D+.35,z-.95,z+.95,79,0,.12);
  VY.forEach((y,k)=>{const w=VX[k];cev(Array.from({length:17},(_,j)=>{const c=j/8-1;return[c*w,y,1.55*(1-c*c)-1.05]}),v=>.20-.09*Math.abs(v*2-1),21,36+i,8);cev([[0,y,-.9],[0,y,.45]],.16,4,30+i,8)});
  for(let k=0;k<5;k++){const y0=VY[k]+.16,y1=VY[k+1]-.16,w0=VX[k],w1=VX[k+1];mreza((u,v)=>{const c=u*2-1,w=mx(w0,w1,v)+.35*Math.sin(v*PI);return[c*w*.985,mx(y0,y1,v),1.55*(1-c*c)-1.05+1.05*Math.sin(v*PI)*(1-c*c*.8)+.05]},16,8,i===1&&k===2?80:76,33+i)}
  sk(-.10,.10,52.5,52.7,z-.1,z+.1,17,0,.02);kv([0,50.9,z+.25],[0,50.9,z+2.3],[0,52.1,z+2.3],[0,52.1,z+.25],i===1?78:1)});
 luci(G,3.9,F2+.8,-4);nagni(G,H,5.5,-20,1.7);return konec()}

export function modelSevernica(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,tz}=H,b=z=>bok(tz(z)),r=z=>rob(tz(z)),hL=64,Z=JAM.severnica,sir=z=>b(z)*(1-.10*gl(-20,30,z));
 lupina(G,H,hL,78,78,.05);
 // zgornja ploskev sledi crti trupa; spredaj paluba, zadaj terasa v tiku
 mreza((u,v)=>{const z=mx(-64,64,v),x=(u*2-1)*(b(z)-.01);return[x,r(z)+.22*(1-(u*2-1)**2),z]},16,110,81);
 mreza((u,v)=>{const z=mx(-59,-44,v),x=(u*2-1)*(b(z)-1.0);return[x,r(z)+.25,z]},10,12,63);mreza((u,v)=>{const z=mx(40.6,53.6,v),x=(u*2-1)*(b(z)-.6);return[x,r(z)+.25,z]},8,8,63);kv([-7.4,r(41)+.3,39.75],[7.4,r(41)+.3,39.75],[7.4,r(41)+2.9,39.05],[-7.4,r(41)+2.9,39.05],64);for(let i=0;i<=8;i++){const x=mx(-7.4,7.4,i/8);cev([[x,r(41)+.3,39.8],[x,r(41)+2.9,39.1]],.06,4,0,4)}{const y=r(47)+.25;mizaS(G,0,44.4,y,2.0,.8);stoli(G,[[-1.8,43],[-.6,43],[.6,43],[1.8,43],[-1.8,45.8],[-.6,45.8],[.6,45.8],[1.8,45.8]],y);for(const s of[-1,1]){kavc(G,Math.min(s*4.2,s*7.2),Math.max(s*4.2,s*7.2),y,42.2,43.1,'-z');for(const q of[2.2,3.8,5.4])lezalnik(G,s*q,50.4,r(50)+.25,-1);sencnik(G,s*6.6,49.2,r(49)+.25)}}ogr(G,u=>[mx(-8.2,8.2,u),53.5],r(53)+.25,0,0,1,12);mreza((u,v)=>{const z=mx(55.2,63.4,v),x=(u*2-1)*(b(z)-.5);return[x,r(z)+.25,z]},6,6,63);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-63.8,-28,v),B=b(z);return[s*mx(B-.40,B-.005,u),r(z)+.01+1.0*gl(-63.8,-60,z)*gl(-28,-34,z)*Math.pow(Math.sin(u*PI),.2),z]},6,40,78);
 // poveljniski most: nizek temen lok cez vso sirino z razgledom naprej
 const Y=r(16)+.1,W=tloris(8.2,2.5,9,30,7.2),R=tloris(9.0,-.8,11,33,7.7);stena(G,W,r(26)-1.2,Y+.75,0,0,78);stena(G,W,Y+.75,Y+2.95,0,.35,65);zadaj(G,W,r(30)-.5,Y+2.95,.05);letve(G,W,Y+.75,Y+2.95,0,.35,[.12,.22,.31,.39,.46,.54,.61,.69,.78,.88],3,.05);streha(G,R,Y+3.4,.45,78,.30,.36,84);tla(G,tloris(8.0,3,9,29.8,7),Y+.02,.1,81);krmilnica(G,Y,6.4,3.0);
 {const y=Y+3.42;tla(G,tloris(6.2,12,3,30.5,6.2),y+.30,0);ogr(G,tloris(6.6,10,4,31.5,6.5),y+.25,.1,0,1,30);cezKrmo(G,tloris(6.6,10,4,31.5,6.5),y+.25,.1,8);bazen(G,0,16.6,y+.3,2.4,1.6);for(const s of[-1,1]){lezalnik(G,s*3.8,16,y+.3);lezalnik(G,s*4.9,16.4,y+.3);kavc(G,Math.min(s*1.4,s*4.8),Math.max(s*1.4,s*4.8),y+.3,25.0,25.9,'z')}mizaS(G,0,24.2,y+.3,1.2,.7);clovek(G,2.2,y+.85,25.4,{tla:y+.3,druzba:0});clovek(G,-2.4,y+.85,25.4,{tla:y+.3,druzba:1});for(const s of[-1,1])krogla(G,s*4.4,y+.3,28.8,.95,78,1.2)}
 // premec: pristajalni krog, vitla, radarski jambor
 {for(const s of[-1,1]){sk(Math.min(s*1.0,s*2.0),Math.max(s*1.0,s*2.0),r(-57)+.2,r(-57)+1.1,-58,-56,4,0,.15);cev([[s*(b(-54)-.12),r(-54)-3.2,-53.4],[s*(b(-54)+.10),r(-54)-4.4,-52.8]],.3,4,0,7)}}
 cev([[0,r(-42.5),-42.5],[0,r(-42.5)+17,-42.2]],v=>mx(.42,.2,v),82,0,12);for(const[h,w]of[[9,2.2],[12.5,1.6],[15.5,1.1]]){sk(-w,w,r(-42)+h,r(-42)+h+.16,-43,-41.8,82,0,.05);radar(G,0,r(-42)+h+.16,-42.9,1.6)}
 // krma: bazen, spust do vode
 bazen(G,0,58.6,r(59)+.22,2.6,1.7);for(const s of[-1,1]){lezalnik(G,s*4.4,58.2,r(59)+.25,-1);lezalnik(G,s*5.6,58.2,r(59)+.25,-1);sencnik(G,s*7.0,60,r(60)+.25)}sk(-8.2,8.2,.6,1.15,63.6,68.0,78,0,.15,63);sk(-7.6,7.6,.05,.6,65,67.4,21,0,.1);for(const s of[-1,1]){lezalnik(G,s*3,66,1.15,-1);for(let i=0;i<12;i++)sk(Math.min(s*6.2,s*8.0),Math.max(s*6.2,s*8.0),.7,mx(r(63),1.2,(i+1)/12),62.4+i*.34,62.4+(i+1.25)*.34,78,0,.03,63)}
 // trije prosto stojeci jambori, rahlo nazaj ukrivljeni, dolgi bumi in jadra
 const VR=[74,79,72],BY=[r(-37)+5.4,r(-3)+5.2,Y+9.2],BL=[27,28,27];
 Z.forEach((z,i)=>{const y0=i===2?Y+3.2:r(z)-.1,T=VR[i];cev([0,.25,.5,.75,1].map(q=>[0,mx(y0,T,q),z+.2*q*q]),v=>mx(1.05,.40,Math.pow(v,1.3)),82,0,18);sk(-1.7,1.7,y0,y0+.55,z-1.7,z+1.7,82,0,.2);
  cev([[.2,BY[i],0],[BL[i]*.5,BY[i]+.45,0],[BL[i],BY[i]+1.2,0]],v=>mx(.72,.34,v),82,30+i,12);
  mreza((u,v)=>{const c=mx(BL[i]-1.2,3.2,Math.pow(v,1.18))+2.6*Math.sin(v*PI),y=mx(BY[i]+.95,T-2.2,v);return[.5+c*u,y+(1-v)*u*.9,3.6*6.75/4*u*(1-u)*(1.25-u*.5)*(.35+.65*Math.sin(Math.min(v*1.5+.25,1.57)))*mx(1,.35,v)]},18,28,83,33+i);
  sk(-.14,.14,T,T+.3,z+.05,z+.35,17,0,.02)});
 luci(G,9.0,Y+1.2,8);nagni(G,H,-7.5,-34,1.35);return konec()}
