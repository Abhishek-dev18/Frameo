// One Page · The Alchemist (Paulo Coelho) · EP 02/10
// Topic: "'The universe conspires' + beginner's luck: the book's claim, and the other side". An old king tells Santiago that
// when you truly want something, the whole world helps you get it; later Santiago calls his early luck "beginner's luck".
// Coelho's view: take the first step toward a dream and life gives a little push. Desi example: Neha starts selling cakes
// from home, two orders from a party next door in week one. Other side: a story's idea, not science; we remember the lucky
// coincidences and forget the misses; those who lost early often quit, so their stories never reach us (survivorship);
// Gabriele Oettingen's research: positive fantasies alone can sap effort. Action: write the dream, its biggest obstacle,
// and one if-then line (mental contrasting / WOOP idea, said in our words). No quote from the book.
// Style: Lemo-Opuscar watercolor via lemo/books/kit-alchemist (rig unchanged). Accent = vermilion #c8442a (dream mark, key words).
// Shots: S1 painted carrom board, coins, "won!", "beginner's luck!", "kind to beginners?"
//        S2 title; old king (crown) + Santiago; "truly want it → the whole world helps" with vermilion rings; mist; "early luck
//           = beginner's luck"; dashed vermilion first step toward small pyramids, sage wind strokes = "a little push"
//        S3 Neha + painted cake on a stand, two order slips ticked, "the universe on my side?"
//        S4 "the other side": story idea ≠ science; row of chances, two lucky ones ringed, misses fade; row of beginners, most
//           fade ("quit early"); Oettingen panel: dream cloud vs an effort bar that drains
//        S5 journal: DREAM / BIGGEST OBSTACLE / IF … THEN …, ticks, painted pencil
//        S6 pyramids at dusk, Santiago's vermilion footprints, "Universe or not, the first step is yours.", choice REAL / COINCIDENCE
// Voice starts 0.5 s in (mix.py VO=0.5): every cue = tighten.py time + 0.5.
(function(){
const O=.5,c_=t=>t+O,DUR=69.4;
const RAW=[
[0.06,'First time playing carrom,'],[1.465,'and you win the very first game.'],[3.094,'Everyone says:'],[3.977,"Beginner's luck!"],[5.012,'But really,'],[5.889,'is luck kind to beginners?',7.85],
[7.967,"In Paulo Coelho's The Alchemist,"],[10.428,'an old king tells Santiago:'],[12.749,'when you truly want something,'],[14.536,'the whole world helps you get it.'],
[16.976,"Later, Santiago calls his early luck “beginner's luck”."],[20.375,"In Coelho's view,"],[22.26,'take the first step toward a dream'],[23.485,'and life gives you a little push.',25.45],
[25.554,'Like Neha, who started selling cakes from home.'],[28.25,'In the very first week,'],[29.275,'two orders came from a party next door.'],[31.618,'It felt like'],[32.176,'the universe was on her side.',33.2],
[33.329,'But hear the other side too.'],[34.683,"It's an idea from a story,"],[36.343,'not science.'],[37.206,'We remember the lucky coincidences'],[39.359,'and forget the misses.'],
[40.808,'Those who lost at the start often quit,'],[43.485,'so their stories never reach us.'],[45.61,'And psychologist Gabriele Oettingen’s research says:'],[49.263,'only dreaming sweet dreams'],[51.092,'can cut your effort.',52.65],
[52.744,'So today, do this:'],[54.173,'write down your dream.'],[55.379,'Then its biggest obstacle.'],[57.153,'Then one line:'],[58.137,'if this obstacle comes,'],[59.682,"then I'll do this.",60.75],
[60.838,'Universe helps or not,'],[62.855,'the first step is yours.'],[64.383,'Comment:'],[65.405,"beginner's luck:"],[66.53,'real,'],[67.283,'or coincidence?',DUR-.3],
];
const SUBS=RAW.map(([t,s,e])=>[t+O,s,e!==undefined?e+O:undefined]);
const SH=[0,c_(7.85),c_(25.45),c_(33.22),c_(52.63),c_(60.73),DUR];
const ev=[];const E=(t,type,k=0)=>ev.push({t:+t.toFixed(3),type,k});
SH.slice(1,-1).forEach(t=>E(t,'page'));
const P=(t,a,d=1)=>seg(t,a,a+d);
const fade=(t,a,d=.5)=>1-ss(P(t,a,d));
let S={};
// ---- builders ----
function person(x,y,s,col,o={}){const L=[];
  L.push(mk(qcurve(x-9*s,y-40*s,x-12*s,y,2,6),9*s,INK2,{prof:'even',nb:0,a:.8}),mk(qcurve(x+9*s,y-40*s,x+12*s,y,-2,6),9*s,INK2,{prof:'even',nb:0,a:.8}));
  for(let i=0;i<5;i++){const f=i/4-.5;L.push(mk(qcurve(x+f*34*s,y-118*s,x+f*58*s,y-34*s,rnd(-3,3),8),16*s,col,{prof:'even',a:.8}));}
  L.push(mk(qcurve(x-20*s,y-112*s,x-30*s,y-62*s,4,6),10*s,col,{prof:'tip',a:.85}),mk(qcurve(x+20*s,y-112*s,x+30*s,y-62*s,-4,6),10*s,col,{prof:'tip',a:.85}));
  L.push(mk(qcurve(x,y-150*s,x,y-124*s,0,6),30*s,'#c98f62',{prof:'leaf',nb:0,a:.9}),mk(qcurve(x-13*s,y-150*s,x+13*s,y-152*s,-6,6),10*s,o.hair||INK,{prof:'even',nb:0,a:.85}));
  if(o.staff)L.push(mk(qcurve(x+34*s,y-170*s,x+38*s,y,3,10),5*s,INKB,{prof:'even',nb:0,a:.9}));
  if(o.crown){for(const d of[-10,0,10])L.push(mk(qcurve(x+d*s,y-156*s,x+d*1.2*s,y-178*s,0,4),6*s,'#e4b23a',{prof:'tip',nb:0,a:.95}));
    L.push(mk(qcurve(x-14*s,y-157*s,x+14*s,y-157*s,0,5),7*s,'#e4b23a',{prof:'even',nb:0,a:.95}));}
  if(o.beard)L.push(mk(qcurve(x,y-128*s,x,y-104*s,0,5),18*s,'#e8e2d4',{prof:'leaf',nb:0,a:.9}));
  return L;}
function pyramid(x,y,w,h){return {lit:mkWash([[x-w/2,y],[x,y-h],[x+w*.1,y]],SAND,.85,4),sh:mkWash([[x,y-h],[x+w/2,y],[x+w*.1,y]],DUNE,.85,4),
  e:[mk(qcurve(x,y-h,x+w*.1,y,0,8),3,INKB,{prof:'even',nb:0,a:.7}),mk(qcurve(x-w/2,y,x+w/2,y,0,10),4,INKB,{prof:'even',nb:0,a:.5})]};}
function drawPyr(c,p,a,am=1){drawWash(c,p.lit,ss(a)*am);drawWash(c,p.sh,ss(seg(a,.2,1))*am);drawList(c,p.e,seg(a,.4,1),null,am);}
function ring(x,y,r,ry){return mk(blob(x,y,r,ry||r*.92,30,.06,x).concat([[x+r,y-12]]),9,ACC,{prof:'even',nb:4,a:.8});}
function box(x,y,sz){return mk(rectPts(x,y,x+sz,y+sz,3),6,INK2,{prof:'even',nb:2,a:.8});}
function tick(x,y){return [mk(qcurve(x+8,y+30,x+24,y+48,0,5),11,ACC,{prof:'tip',a:.9}),mk(qcurve(x+24,y+48,x+60,y-6,4,8),11,ACC,{prof:'tip',a:.9})];}
function init(){withSeed(2027,()=>{
  // S1 carrom
  S.board=mkWash(rectPts(200,640,880,1320,6),'#e8c48e',.85,4);S.frame=[mk(rectPts(200,640,880,1320,4),26,INKB,{prof:'even',nb:3,a:.85})];
  S.pock=[[236,676],[844,676],[236,1284],[844,1284]].map(([x,y],i)=>mkWash(blob(x,y,24,24,14,.06,i),INK,.8,2));
  S.cring=mk(blob(540,980,110,110,30,.03,2).concat([[650,972]]),4,ACC,{prof:'even',nb:0,a:.55});
  S.coins=[[500,960,INK],[580,950,'#efe5d0'],[540,1010,INK],[470,1030,'#efe5d0'],[610,1020,INK],[300,800,'#efe5d0'],[760,1180,INK]].map(([x,y,col],i)=>mkWash(blob(x,y,24,24,14,.05,i+5),col,.85,2));
  S.strk=mkWash(blob(540,1230,32,32,16,.05,9),'#7fa6b8',.85,2);
  S.won=ring(780,800,120,80);
  // S2 king + Santiago
  S.king=person(300,1330,1.7,'#7a5c8e',{hair:'#d8d0c0',crown:true,beard:true});S.sant=person(700,1330,1.6,'#a8643a',{staff:true});
  S.ground=mkWash([[-40,1330],[300,1300],[700,1320],[1120,1290],[1120,1600],[-40,1600]],SAND,.45,8);
  S.r1=ring(700,1180,170,230);S.r2=ring(700,1180,215,280);
  S.pyr=[pyramid(920,1330,200,140),pyramid(1000,1335,120,80)];
  S.route=[];{const pts=qctrl(760,1350,830,1440,890,1350,40);for(let i=0;i<38;i+=4)S.route.push(mk(pts.slice(i,i+3),8,ACC,{prof:'even',nb:0,a:.8}));}
  S.wind=[0,1,2].map(i=>mk(qcurve(380,1060+i*70,560,1040+i*70,-30,10),10,SAGE,{prof:'tip',a:.75}));
  // S3 Neha + cake
  S.neha=person(290,1380,2.0,'#c95f78',{hair:INK});
  S.stand=[mk(qcurve(560,1300,880,1300,0,10),12,INKB,{prof:'even',nb:2}),mk(qcurve(720,1300,720,1380,0,5),14,INKB,{prof:'even',nb:0}),mk(qcurve(660,1385,780,1385,0,5),12,INKB,{prof:'even',nb:0})];
  S.cake=[mkWash(rectPts(590,1130,850,1296,4),'#f3e2c4',.9,3),mkWash(rectPts(590,1190,850,1222,3),'#e58aa0',.8,3),mkWash(blob(720,1130,135,26,24,.08,3),'#fbf3e6',.95,3)];
  S.cherry=mkWash(blob(720,1092,16,16,12,.05,4),ACC,.9,2);
  S.slip=[mkWash(rectPts(560,720,880,830,3),SLATE,.3,3),mkWash(rectPts(600,880,920,990,3),SLATE,.3,3)];
  S.t1=tick(570,745);S.t2=tick(610,905);
  // S4
  S.chance=[];for(let i=0;i<8;i++){const x=150+i*112,y=790+((i*37)%3)*16;S.chance.push({x,y,w:mkWash(blob(x,y,34,34,16,.07,i+20),(i===2||i===6)?SAND:SLATE,.75,2),lucky:i===2||i===6});}
  S.cr1=ring(374,822,58);S.cr2=ring(822,822,58);
  S.crowd=[];for(let i=0;i<7;i++)S.crowd.push(person(170+i*123,1340,.85,['#a8643a','#7d97a8','#8ea06a','#c95f78','#d39a3c','#7a5c8e','#6b5443'][i]));
  S.cloud=mkWash(blob(360,1080,230,150,30,.14,7),SKY,.85,6);S.cloudP=pyramid(360,1130,160,110);
  S.bar=[mk(rectPts(690,860,830,1360,4),6,INK2,{prof:'even',nb:2,a:.8})];
  // S5
  S.b1=box(130,690,56);S.b2=box(130,890,56);S.b3=box(130,1090,56);S.k1=tick(130,690);S.k2=tick(130,890);S.k3=tick(130,1090);
  S.pen=[mk(qcurve(990,560,900,1400,-20,14),30,SAND,{prof:'even',nb:5}),mk(qcurve(900,1400,892,1470,0,5),30,INKB,{prof:'tip'})];
  // S6
  S.dusk=[mkWash(rectPts(-40,240,1120,700,8),'#f0b98a',.55,10),mkWash(rectPts(-40,650,1120,1060,8),'#e39a76',.45,10),mkWash(rectPts(-40,1000,1120,1600,8),DUNE,.55,10)];
  S.pyr6=[pyramid(640,1240,520,360),pyramid(950,1250,280,190)];
  S.s6=person(220,1430,1.1,'#a8643a',{staff:true});
  S.steps=[];for(let i=0;i<6;i++){const x=300+i*62,y=1420-i*28;S.steps.push(mk(blob(x,y,10,6,10,.05,i).concat([[x+10,y]]),7,ACC,{prof:'even',nb:0,a:.85}));}
  S.ch1=mkWash(blob(290,770,200,62,24,.06,7),SAND,.6);S.ch2=mkWash(blob(790,770,230,62,24,.06,8),SLATE,.5);
});}
// ---- scenes ----
const sc=[
function s1(c,t){hand(c,'first carrom game ever',W/2,440,P(t,c_(.06),1.2),{size:70,align:'center'});
  const b=P(t,c_(.3),1.3);drawWash(c,S.board,ss(b));drawList(c,S.frame,seg(b,.2,1));S.pock.forEach(p=>drawWash(c,p,ss(seg(b,.5,1))));drawS(c,S.cring,seg(b,.5,1));
  S.coins.forEach((w,i)=>drawWash(c,w,ss(P(t,c_(1.0)+i*.08,.3))));
  const k=ss(P(t,c_(1.6),.5));c.save();c.translate(0,-380*(1-k));drawWash(c,S.strk,ss(P(t,c_(1.5),.2)));c.restore();
  drawS(c,S.won,P(t,c_(2.0),.7));hand(c,'won!',780,822,P(t,c_(2.2),.6),{size:70,align:'center',col:LEAF});
  hand(c,'everyone:',W/2,540,P(t,c_(3.1),.7),{size:54,align:'center',col:INKB});
  serif(c,"“Beginner's luck!”",W/2,620,80,{col:ACC,a:ss(P(t,c_(3.98),.6)),halo:true,it:true});
  hand(c,'is luck kind to beginners?',W/2,1470,P(t,c_(5.9),1.3),{size:62,align:'center'});},
function s2(c,t){drawWash(c,S.ground,ss(P(t,SH[1],1)));
  const ta=ss(P(t,c_(8.0),.8))*fade(t,c_(10.2));serif(c,'THE ALCHEMIST',W/2,440,104,{ls:8,a:ta,halo:true});serif(c,'Paulo Coelho',W/2,515,60,{it:true,a:ta,col:INKB,halo:true});
  drawList(c,S.king,P(t,c_(8.3),1.3));drawList(c,S.sant,P(t,c_(9.0),1.2));
  hand(c,'an old king',300,1440,P(t,c_(10.4),.9),{size:52,align:'center'});hand(c,'Santiago',700,1440,P(t,c_(10.9),.8),{size:52,align:'center'});
  const g1=fade(t,c_(16.8),.5);
  hand(c,'when you truly want something,',W/2,470,P(t,c_(12.75),1.5)*g1,{size:56,align:'center'});
  hand(c,'the whole world helps',W/2,560,P(t,c_(14.54),1.4)*g1,{size:66,align:'center',col:ACC});
  drawS(c,S.r1,P(t,c_(14.6),.8),null,g1);drawS(c,S.r2,P(t,c_(15.0),.8),null,g1);
  hand(c,'his early luck =',W/2,470,P(t,c_(17.1),1.1),{size:56,align:'center'});
  serif(c,"“beginner's luck”",W/2,570,78,{it:true,col:ACC,a:ss(P(t,c_(18.4),.7)),halo:true});
  hand(c,"Coelho: take the 1st step",W/2,690,P(t,c_(20.4),1.4),{size:54,align:'center',col:INKB});
  S.pyr.forEach((p,i)=>drawPyr(c,p,P(t,c_(21.6)+i*.2,1)));drawList(c,S.route,P(t,c_(22.3),1.1));
  drawList(c,S.wind,P(t,c_(23.5),.9));hand(c,'→ life gives a little push',W/2,790,P(t,c_(23.6),1.3),{size:54,align:'center',col:LEAF});},
function s3(c,t){hand(c,'Neha · cakes from home',W/2,470,P(t,c_(25.6),1.3),{size:68,align:'center'});
  drawList(c,S.neha,P(t,c_(25.7),1.3));drawList(c,S.stand,P(t,c_(26.3),.7));S.cake.forEach((w,i)=>drawWash(c,w,ss(P(t,c_(26.6)+i*.3,.6))));drawWash(c,S.cherry,ss(P(t,c_(27.6),.3)));
  hand(c,'week 1',W/2,610,P(t,c_(28.25),.8),{size:58,align:'center',col:INKB});
  drawWash(c,S.slip[0],ss(P(t,c_(29.3),.5)));hand(c,'order #1',660,795,P(t,c_(29.4),.7),{size:50});drawList(c,S.t1,P(t,c_(30.0),.35));
  drawWash(c,S.slip[1],ss(P(t,c_(30.0),.5)));hand(c,'order #2',700,955,P(t,c_(30.1),.7),{size:50});drawList(c,S.t2,P(t,c_(30.8),.35));
  hand(c,'"the universe is on my side!"',W/2,1530,P(t,c_(31.6),1.5),{size:58,align:'center',col:ACC});},
function s4(c,t){serif(c,'THE OTHER SIDE',W/2,440,88,{ls:6,a:ss(P(t,c_(33.35),.7)),halo:true});
  hand(c,'an idea from a story  ≠  science',W/2,560,P(t,c_(34.7),1.8),{size:54,align:'center',col:INKB});
  const ga=fade(t,c_(45.4),.6);
  hand(c,'chances:',150,720,P(t,c_(37.2),.6)*ga,{size:48,col:INKB});
  S.chance.forEach((o,i)=>{const fa=o.lucky?1:1-.8*ss(P(t,c_(39.4)+i*.06,.6));drawWash(c,o.w,ss(P(t,c_(37.3)+i*.1,.4))*fa*ga);});
  drawS(c,S.cr1,P(t,c_(38.2),.6),null,ga);drawS(c,S.cr2,P(t,c_(38.5),.6),null,ga);
  hand(c,'remembered: the lucky two',W/2,940,P(t,c_(38.4),1.2)*ga,{size:50,align:'center',col:ACC});
  hand(c,'forgotten: the misses',W/2,1020,P(t,c_(39.5),1.1)*ga,{size:50,align:'center',col:INKB});
  S.crowd.forEach((L,i)=>{const quit=(i!==3);const fa=quit?1-.85*ss(P(t,c_(42.0)+i*.12,.7)):1;drawList(c,L,P(t,c_(40.85)+i*.1,.6),null,fa*ga);});
  hand(c,'lost early → quit',W/2,1440,P(t,c_(41.4),1)*ga,{size:52,align:'center'});
  hand(c,'their stories never reach us',W/2,1530,P(t,c_(43.5),1.4)*ga,{size:52,align:'center',col:INKB});
  // Oettingen panel
  const oa=ss(P(t,c_(45.7),.6));if(oa>0){
    hand(c,'psychologist Gabriele Oettingen:',W/2,690,P(t,c_(45.8),1.6),{size:52,align:'center'});
    drawWash(c,S.cloud,ss(P(t,c_(49.3),.8)));drawPyr(c,S.cloudP,P(t,c_(49.6),.8));hand(c,'only sweet dreams',360,1320,P(t,c_(49.4),1.2),{size:50,align:'center',col:INKB});
    drawList(c,S.bar,P(t,c_(48.0),.8));const lv=.92-.72*ss(P(t,c_(51.1),1.2));const by=1360-500*lv;
    if(P(t,c_(48.4),.6)>0){c.save();c.globalAlpha=.75*ss(P(t,c_(48.4),.6));c.fillStyle=LEAF;c.fillRect(700,by,120,1352-by);c.restore();}
    hand(c,'effort',760,1430,P(t,c_(48.2),.6),{size:52,align:'center'});
    hand(c,'↓ can cut your effort',W/2,790,P(t,c_(51.1),.7),{size:50,align:'center',col:ACC});}},
function s5(c,t){hand(c,'Today:',130,560,P(t,c_(52.8),.8),{size:90});
  drawS(c,S.b1,P(t,c_(54.1),.4));drawS(c,S.b2,P(t,c_(55.3),.4));drawS(c,S.b3,P(t,c_(57.1),.4));
  hand(c,'my dream: ______',220,740,P(t,c_(54.2),1.2),{size:54});
  hand(c,'biggest obstacle: ______',220,940,P(t,c_(55.4),1.5),{size:54});
  hand(c,'if ______ happens,',220,1140,P(t,c_(58.1),1.2),{size:54});hand(c,"then I'll ______",220,1215,P(t,c_(59.7),1),{size:54,col:ACC});
  drawList(c,S.k1,P(t,c_(55.0),.35));drawList(c,S.k2,P(t,c_(56.8),.35));drawList(c,S.k3,P(t,c_(60.4),.35));
  drawList(c,S.pen,P(t,c_(53.0),1));},
function s6(c,t){S.dusk.forEach((w,i)=>drawWash(c,w,ss(P(t,SH[5]+i*.2,1))));S.pyr6.forEach(p=>drawPyr(c,p,1));
  drawList(c,S.s6,P(t,SH[5]+.3,1));drawList(c,S.steps,P(t,c_(62.9),1.4));
  serif(c,'Universe or not,',W/2,500,84,{a:ss(P(t,c_(60.9),.8)),halo:true});serif(c,'the first step is yours.',W/2,585,66,{it:true,col:ACC,a:ss(P(t,c_(62.86),.8)),halo:true});
  const ca=P(t,c_(64.4),.9);drawWash(c,S.ch1,ss(ca));drawWash(c,S.ch2,ss(seg(ca,.3,1)));serif(c,'REAL',290,786,48,{ls:3,a:ss(seg(ca,.4,1))});serif(c,'COINCIDENCE',790,786,44,{ls:2,a:ss(seg(ca,.6,1))});
  hand(c,'or',W/2+5,786,P(t,c_(66.5),.5),{size:46,align:'center',col:INKB});}
];
function draw(c,t){let i=0;while(i<SH.length-2&&t>=SH[i+1])i++;
  const tw=.9;if(i>0&&t<SH[i]+tw){sc[i-1](c,t);c.save();wipeClip(c,(t-SH[i])/tw,i);c.clip();paper(c);sc[i](c,t);c.restore();}
  else sc[i](c,t);}
// ---- sound cues ----
E(c_(.1),'pencil',1.2);E(c_(.3),'brush',1.3);for(let i=0;i<7;i++)E(c_(1.0)+i*.08,'click',i);E(c_(2.1),'click',9);E(c_(2.0),'brush',.7);E(c_(2.2),'pencil',.6);E(c_(3.1),'pencil',.7);E(c_(3.98),'chime',0);E(c_(5.9),'pencil',1.3);
E(c_(8.0),'chime',1);E(c_(8.3),'brush',1.3);E(c_(9.0),'brush',1.2);E(c_(10.4),'pencil',.9);E(c_(10.9),'pencil',.8);E(c_(12.75),'pencil',1.5);E(c_(14.54),'pencil',1.4);E(c_(14.6),'brush',1.2);
E(c_(17.1),'pencil',1.1);E(c_(18.4),'chime',0);E(c_(20.4),'pencil',1.4);E(c_(21.6),'brush',1.2);E(c_(22.3),'thump',0);E(c_(23.5),'wind',2.5);E(c_(23.6),'pencil',1.3);
E(c_(25.6),'pencil',1.3);E(c_(25.7),'brush',1.3);E(c_(26.6),'brush',1.2);E(c_(28.25),'pencil',.8);E(c_(29.3),'brush',.5);E(c_(30.0),'tick',0);E(c_(30.0),'brush',.5);E(c_(30.8),'tick',1);E(c_(31.6),'pencil',1.5);
E(c_(33.35),'chime',0);E(c_(34.7),'pencil',1.8);for(let i=0;i<8;i++)E(c_(37.3)+i*.1,'brush',.3);E(c_(38.2),'brush',.6);E(c_(38.4),'pencil',1.2);E(c_(39.4),'mist',1.2);E(c_(39.5),'pencil',1.1);
E(c_(40.85),'brush',1.2);E(c_(41.4),'pencil',1);E(c_(42.0),'mist',1.6);E(c_(43.5),'pencil',1.4);E(c_(45.8),'pencil',1.6);E(c_(48.0),'brush',.8);E(c_(49.3),'brush',1.2);E(c_(49.4),'pencil',1.2);E(c_(51.1),'fall',1.2);E(c_(51.3),'pencil',1.2);
E(c_(52.8),'pencil',.8);E(c_(53.0),'brush',1);E(c_(54.2),'pencil',1.2);E(c_(55.0),'tick',0);E(c_(55.4),'pencil',1.5);E(c_(56.8),'tick',1);E(c_(58.1),'pencil',1.2);E(c_(59.7),'pencil',1);E(c_(60.4),'tick',2);
E(c_(60.9),'chime',3);E(c_(62.9),'brush',1.4);E(c_(64.4),'brush',.9);E(c_(66.5),'pencil',.5);
window.FILM={dur:DUR,ep:2,total:10,book:'THE ALCHEMIST',subs:SUBS,follow:c_(60.84),ev,init,draw};
})();
