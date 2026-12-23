// Leseni ribiski coln na vesla, 4 m. Veslac sedi s hrbtom naprej. Deli: d=11/12 vesli, 13 trup veslaca, 14/15 roki (lega v sencilniku).
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t;
export const PIN=[.70,.60,.08];// ležišče vesla: x, y, z
export function modelVesla({mreza,cev,kv,sk,vrt,konec},H){const{bok,rob,zz,tz,pre}=H,ZK=2.0,TL=.05,HL=25,NO=26,KL=27;
 // trup: zunaj rjav, znotraj bel
 for(const s of[-1,1]){mreza((u,v)=>{const t=Math.pow(v,1.2),q=pre(t,u);return[s*q[0],q[1],zz(t)]},16,34,HL);
  mreza((u,v)=>{const t=mx(.05,.992,v),q=pre(t,mx(.28,1,u));return[s*Math.max(.004,q[0]-.032),Math.max(TL-.02,q[1]+.008),zz(t)]},10,26,NO)}
 {const n=12;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],HL);if(b[1]>TL)kv([-a[0],Math.max(TL,a[1]),ZK-.04],[a[0],Math.max(TL,a[1]),ZK-.04],[b[0],b[1],ZK-.04],[-b[0],b[1],ZK-.04],NO)}sk(-bok(1),bok(1),rob(1)-.015,rob(1)+.022,ZK-.05,ZK+.012,KL,0,.008)}
 // robna letev, bocni letvi, gredelj spredaj
 for(const s of[-1,1]){const A=[],B=[],C=[];for(let i=0;i<=28;i++){const t=i/28,b=bok(t),q=pre(t,.74);A.push([s*(b-.012),rob(t)+.010,zz(t)]);B.push([s*(b+.010),rob(t)-.055,zz(t)]);C.push([s*(q[0]+.006),q[1],zz(t)])}cev(A,.026,KL,0,7);cev(B,.013,KL,0,5);cev(C.slice(1),.012,KL,0,5);
  const N=[];for(let i=0;i<=20;i++){const t=mx(.08,.97,i/20);N.push([s*(bok(t)-.045),rob(t)-.14,zz(t)])}cev(N,.020,KL,0,5)}
 cev([[0,-.10,-1.93],[0,.20,-2.015],[0,rob(0)+.02,-2.03],[0,rob(0)+.10,-2.03]],.030,KL,0,6);
 // rebra, letve na dnu
 for(const t of[.16,.25,.34,.43,.52,.61,.70,.79,.88,.95])for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const q=pre(t,mx(.42,.985,i/8));L.push([s*(q[0]-.040),Math.max(TL,q[1]),zz(t)])}cev(L,.013,NO,0,5)}
 mreza((u,v)=>{const t=mx(.10,.985,v);return[(u*2-1)*Math.max(.02,pre(t,.54)[0]-.05),TL,zz(t)]},2,16,NO);
 for(const x of[-.30,-.18,-.06,.06,.18,.30])sk(x-.045,x+.045,TL+.005,TL+.028,-1.0+Math.abs(x)*.7,1.25,28,0,.006);
 // klopi: spredaj, veslac, zadaj; ob krmi bel zaboj, stranski klopi
 const klop=(z,g,y=.32)=>{const b=bok(tz(z))-.045;sk(-b,b,y,y+.028,z-g,z+g,KL,0,.007)};klop(-1.18,.12,.36);klop(-.36,.14);klop(.72,.12);
 {const b=bok(tz(1.7))-.06;for(const s of[-1,1])sk(Math.min(s*.36,s*b),Math.max(s*.36,s*b),.30,.326,.84,1.95,KL,0,.006);sk(-.36,.36,.31,.335,1.50,1.95,NO,0,.01)}
 // vrv na premcu in krmi, zaboj, vedro, plutovinast motek z laksom, mreza za ulov
 for(let k=0;k<4;k++){const L=[],r=.13-.012*k;for(let i=0;i<=18;i++){const a=i/18*2*PI;L.push([r*Math.cos(a)-.02,TL+.045+k*.024,-.92+r*Math.sin(a)])}cev(L,.012,23,0,5)}cev([[.09,.13,-.95],[.06,.40,-1.42],[0,rob(.02)+.05,-1.93],[.03,rob(0)+.06,-2.02]],.011,23,0,5);
 cev([[-.38,rob(1)+.03,1.93],[-.30,.34,1.72],[-.10,.345,1.64],[.08,.345,1.74],[-.05,.345,1.84],[-.20,.345,1.76]],.011,23,0,5);
 for(const s of[-1,1]){sk(Math.min(s*.02,s*.24),Math.max(s*.02,s*.24),TL+.03,TL+.20,1.20,1.21,28,0,.003);}{const x0=-.24,x1=.24,z0=.88,z1=1.21,y=TL+.03;for(const h of[0,.07,.14]){sk(x0,x1,y+h,y+h+.052,z0-.012,z0,28,0,.003);sk(x0,x1,y+h,y+h+.052,z1,z1+.012,28,0,.003);sk(x0-.012,x0,y+h,y+h+.052,z0,z1,28,0,.003);sk(x1,x1+.012,y+h,y+h+.052,z0,z1,28,0,.003)}mreza((u,v)=>[mx(x0,x1,u),y+.10+.025*Math.sin(u*9+v*4)*Math.sin(v*11),mx(z0,z1,v)],10,8,33)}
 vrt([[.075,0],[.105,.20],[.108,.205],[.092,.205],[.068,.02]],.40,TL+.03,.42,22,12);cev(Array.from({length:9},(_,i)=>{const a=i/8*PI;return[.40+.10*Math.cos(a),TL+.235+.06*Math.sin(a),.42]}),.005,4,0,4);
 cev([[-.44,.350,.70],[-.36,.350,.74]],.030,29,0,8);cev([[-.42,.350,.71],[-.38,.350,.73]],.034,30,0,8);
 // palica ob boku
 cev([[-.52,.36,1.75],[-.60,.56,.1],[-.42,.74,-1.75]],v=>mx(.014,.004,v),21,0,6);
 // ležišči vesel
 for(const s of[-1,1]){const[x,y,z]=PIN;sk(Math.min(s*(x-.05),s*(x+.035)),Math.max(s*(x-.05),s*(x+.035)),rob(tz(z))+.012,rob(tz(z))+.045,z-.13,z+.13,KL,0,.006);cev([[s*x,rob(tz(z))+.03,z],[s*x,y-.035,z]],.010,4,0,6);cev(Array.from({length:9},(_,i)=>{const a=PI+i/8*PI;return[s*x,y+.034*Math.sin(a)+.006,z+.034*Math.cos(a)]}),.007,4,0,5)}
 // vesli: x navzven od lezisca
 for(const d of[11,12]){cev([[-.60,0,0],[-.46,0,0]],.019,29,d,7);cev([[-.46,0,0],[-.05,0,0],[1.25,0,0]],v=>mx(.026,.021,v),28,d,8);cev([[-.09,0,0],[.07,0,0]],.030,23,d,8);
  mreza((u,v)=>{const w=.030+.045*Math.sin(Math.min(1,v*1.5)*PI*.5);return[1.22+.56*v,(u*2-1)*w,.010*(1-v*.6)*Math.cos((u*2-1)*1.4)]},6,8,28,d);mreza((u,v)=>{const w=.030+.045*Math.sin(Math.min(1,v*1.5)*PI*.5);return[1.22+.56*v,(u*2-1)*w,-.010*(1-v*.6)*Math.cos((u*2-1)*1.4)]},6,8,28,d);
  mreza((u,v)=>[1.60+.183*v,(u*2-1)*.0765,.0085],1,2,31,d);mreza((u,v)=>[1.60+.183*v,(u*2-1)*.0765,-.0085],1,2,31,d)}
 // veslac: noge mirujejo, trup se nagiba okoli kolka
 const[hx,hy,hz]=[0,.40,-.34];
 for(const s of[-1,1]){cev([[s*.10,hy+.03,hz],[s*.13,.50,-.10],[s*.14,.555,.10]],v=>mx(.082,.060,v),32,0,9);cev([[s*.14,.555,.10],[s*.14,.42,.21],[s*.13,.17,.36]],v=>mx(.060,.046,v),32,0,9);cev([[s*.13,.20,.345],[s*.13,.11,.40]],.036,34,0,8);sk(Math.min(s*.085,s*.18),Math.max(s*.085,s*.18),TL+.03,TL+.085,.33,.56,30,0,.02)}
 mreza((u,v)=>{const a=u*2*PI,y=v*.56,w=mx(.150,.200,Math.sin(Math.min(1,v*1.15)*PI*.5))*(v>.82?Math.sqrt(Math.max(0,1-((v-.82)/.18)**2))*.72+.28:1),e=(v>.9?mx(1,.55,(v-.9)/.1):1);return[w*Math.cos(a),hy+y,hz+mx(.115,.118,v)*e*Math.sin(a)]},20,14,35,13);
 cev([[0,hy+.53,hz+.005],[0,hy+.64,hz+.02]],.050,34,13,10);
 mreza((u,v)=>{const a=u*2*PI,b=v*PI;return[.082*Math.sin(b)*Math.cos(a),hy+.735-.115*Math.cos(b),hz+.03+.098*Math.sin(b)*Math.sin(a)]},14,12,34,13);
 sk(-.014,.014,hy+.70,hy+.745,hz+.115,hz+.148,34,13,.01);
 mreza((u,v)=>{const a=u*2*PI,r=mx(.09,.205,v);return[r*Math.cos(a),hy+.785-.022*v*v,hz+.025+r*1.04*Math.sin(a)]},22,3,36,13);mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5,r=.098*Math.pow(Math.cos(b),.5);return[r*Math.cos(a),hy+.785+.095*Math.sin(b),hz+.025+r*1.1*Math.sin(a)]},18,7,36,13);mreza((u,v)=>{const a=u*2*PI;return[.101*Math.cos(a),hy+.79+.026*v,hz+.025+.111*Math.sin(a)]},18,1,30,13);
 for(const d of[14,15]){mreza((u,v)=>{const a=u*2*PI,r=mx(.058,.047,v);return[r*Math.cos(a),mx(-.02,.44,v),r*Math.sin(a)]},9,8,35,d);mreza((u,v)=>{const a=u*2*PI,t=mx(.42,1.03,v),r=v>.86?.038*Math.sqrt(Math.max(0,1-((v-.93)/.075)**2)):mx(.040,.028,v/.86);return[r*Math.cos(a),t,r*Math.sin(a)]},9,14,34,d)}
 return konec()}
