// One Page · The Alchemist (Paulo Coelho) · EP 01/10
// Topic: "Personal Legend: the dream you knew as a kid". Santiago, an Andalusian shepherd boy, keeps having the same dream
// of treasure near Egypt's pyramids; Coelho calls what you always wanted to do your Personal Legend: as kids we know it,
// growing up we start to believe it's impossible. Desi example: Mama ji loved singing, took a bank job, still first on the
// mic at every wedding. Catch: a fable, not a plan; Santiago is robbed and works months in a crystal shop. Dream + work + patience.
// Action: write one line (what did you do as a kid unasked?) + 15 minutes for it this week. No quote from the book.
// Style: Lemo-Opuscar watercolor via lemo/books/kit-alchemist (rig unchanged). Accent = vermilion #c8442a (the dream / treasure mark).
// Shots: S1 hand-written question, painter's palette + rocket specimens, today's spreadsheet, vermilion rings "still calling?"
//        S2 lateral dolly over one painted world: Spanish hills, tree, sheep, shepherd → sea → dunes → pyramids, vermilion X;
//           title, PERSONAL LEGEND, mist rises as "growing up: impossible"
//        S3 specimen plate: Mama ji, ledger "bank job", microphone + notes "loves singing", marigold garland "every wedding"
//        S4 "a story ≠ a plan": Santiago robbed, crystal shop shelves with glass jars, DREAM + WORK + PATIENCE
//        S5 journal checklist with painted pencil, ticks; miniature palette + rocket
//        S6 pyramids at dusk, "Not forgotten. Just quieter.", choice REMEMBER IT / FORGOT IT
// Voice starts 0.5 s in (mix.py VO=0.5): every cue = tighten.py time + 0.5.
(function(){
const O=.5,c_=t=>t+O,DUR=68.5;
const RAW=[
[0.06,'Someone once asked you:'],[1.615,'what will you be when you grow up?'],[2.939,'Painter? Astronaut?'],[4.184,'And today? Spreadsheets.'],[6.034,'Does that childhood dream still call to you?',8.6],
[8.726,"In Paulo Coelho's The Alchemist,"],[10.054,'a shepherd boy named Santiago'],[11.42,'sees the same dream again and again:'],[13.568,"treasure hidden near Egypt's pyramids."],
[15.535,'Coelho calls it your Personal Legend:'],[18.046,'the thing you always wanted to do.'],[20.654,'As kids, he says, we all know it.'],[23.306,'Growing up, we start to believe'],[26.019,"that it's impossible.",29.2],
[29.346,'Like Mama ji.'],[30.306,'Loved singing since childhood,'],[31.781,'but took a bank job.'],[33.14,'Still, at every wedding,'],[35.169,"he's the first to grab the mic."],[37.167,"The dream didn't die,"],[38.723,'it just went quiet.',39.4],
[39.533,"But here's the catch:"],[40.89,"it's a story, not a plan."],[42.275,'Santiago gets robbed too,'],[44.651,'then works for months in a crystal shop.'],[47.361,"So a dream doesn't mean quitting your job tomorrow."],[49.811,'Dream + hard work + patience.',51.9],
[52.017,'Today, just do this:'],[53.268,'write one line.'],[54.292,'As a kid, without anyone asking,'],[56.276,'what did you keep doing?'],[57.648,'Then this week, give it just 15 minutes.',60.8],
[60.945,"The dream isn't forgotten,"],[62.147,'it just got quieter.'],[63.331,'Comment: your childhood dream,'],[65.91,'do you remember it, or forgot it?',DUR-.3],
];
const SUBS=RAW.map(([t,s,e])=>[t+O,s,e!==undefined?e+O:undefined]);
const SH=[0,c_(8.6),c_(29.2),c_(39.4),c_(51.9),c_(60.85),DUR];
const ev=[];const E=(t,type,k=0)=>ev.push({t:+t.toFixed(3),type,k});
SH.slice(1,-1).forEach(t=>E(t,'page'));
const P=(t,a,d=1)=>seg(t,a,a+d);
let S={};
// ---- builders ----
function person(x,y,s,col,o={}){const L=[];
  L.push(mk(qcurve(x-9*s,y-40*s,x-12*s,y,2,6),9*s,INK2,{prof:'even',nb:0,a:.8}),mk(qcurve(x+9*s,y-40*s,x+12*s,y,-2,6),9*s,INK2,{prof:'even',nb:0,a:.8}));
  for(let i=0;i<5;i++){const f=i/4-.5;L.push(mk(qcurve(x+f*34*s,y-118*s,x+f*58*s,y-34*s,rnd(-3,3),8),16*s,col,{prof:'even',a:.8}));}
  L.push(mk(qcurve(x-20*s,y-112*s,x-30*s,y-62*s,4,6),10*s,col,{prof:'tip',a:.85}),mk(qcurve(x+20*s,y-112*s,x+30*s,y-62*s,-4,6),10*s,col,{prof:'tip',a:.85}));
  L.push(mk(qcurve(x,y-150*s,x,y-124*s,0,6),30*s,'#c98f62',{prof:'leaf',nb:0,a:.9}),mk(qcurve(x-13*s,y-150*s,x+13*s,y-152*s,-6,6),10*s,o.hair||INK,{prof:'even',nb:0,a:.85}));
  if(o.staff)L.push(mk(qcurve(x+34*s,y-170*s,x+38*s,y,3,10),5*s,INKB,{prof:'even',nb:0,a:.9}));
  return L;}
function sheep(L,x,y,s){clump(L,x,y,24*s,16,['#efe5d0','#ddd0b4','#cdbb98'],{w0:10*s,w1:16*s,l0:7*s,l1:13*s,sx:1.3,sy:.7});
  L.push(mk(qcurve(x+30*s,y-8*s,x+40*s,y+2*s,2,5),12*s,INK2,{prof:'leaf',nb:0,a:.85}));
  for(const d of[-12,10])L.push(mk(qcurve(x+d*s,y+10*s,x+d*s,y+26*s,0,4),3.5*s,INK2,{prof:'even',nb:0,a:.8}));}
function tree(L,x,y,s){const tr=mk(qcurve(x,y,x+12*s,y-240*s,-14*s,12),34*s,INKB,{prof:'trunk'});L.push(tr,edgeOf(tr,1,3,INK,.6));
  for(const [a,l] of[[-2.3,110],[-1.0,120],[-1.7,90]])L.push(mk(polar(x+10*s,y-190*s,a,l*s,10,6),12*s,INKB,{prof:'tip'}));
  for(const [cx,cy,r] of[[-80,-300,90],[60,-320,100],[0,-380,90],[-20,-260,80],[100,-250,70]])clump(L,x+cx*s,y+cy*s,r*s,30,[LEAF,SAGE,'#7b9455'],{w0:10,w1:18,l0:14,l1:26});}
function pyramid(x,y,w,h){return {lit:mkWash([[x-w/2,y],[x,y-h],[x+w*.1,y]],SAND,.85,4),sh:mkWash([[x,y-h],[x+w/2,y],[x+w*.1,y]],DUNE,.85,4),
  e:[mk(qcurve(x,y-h,x+w*.1,y,0,8),3,INKB,{prof:'even',nb:0,a:.7}),mk(qcurve(x-w/2,y,x+w/2,y,0,10),4,INKB,{prof:'even',nb:0,a:.5})]};}
function drawPyr(c,p,a){drawWash(c,p.lit,ss(a));drawWash(c,p.sh,ss(seg(a,.2,1)));drawList(c,p.e,seg(a,.4,1));}
function ring(x,y,r){return mk(blob(x,y,r,r*.92,30,.06,x).concat([[x+r,y-12]]),9,ACC,{prof:'even',nb:4,a:.8});}
function micro(L,x,y,s){L.push(mk(qcurve(x,y,x-6*s,y+260*s,3,10),9*s,INK2,{prof:'even',nb:0}));L.push(mk(qcurve(x,y-50*s,x,y+16*s,0,6),54*s,'#5f6b74',{prof:'leaf',nb:4,a:.9}));}
function note8(L,x,y,s){L.push(mk(qcurve(x,y,x+4,y-60*s,0,5),5*s,INK2,{prof:'even',nb:0}),mk(qcurve(x-14*s,y+2,x+2,y+4,-8,5),16*s,INK2,{prof:'leaf',nb:0}),mk(qcurve(x+4,y-60*s,x+26*s,y-40*s,-6,5),5*s,INK2,{prof:'tip',nb:0}));}
function box(x,y,sz){return mk(rectPts(x,y,x+sz,y+sz,3),6,INK2,{prof:'even',nb:2,a:.8});}
function tick(x,y){return [mk(qcurve(x+8,y+30,x+24,y+48,0,5),11,ACC,{prof:'tip',a:.9}),mk(qcurve(x+24,y+48,x+60,y-6,4,8),11,ACC,{prof:'tip',a:.9})];}
function init(){withSeed(2026,()=>{
  // S1 specimens
  S.pal=[];const pw=mkWash(blob(300,840,150,100,30,.1,1),'#e0c49a',.8);S.palW=pw;S.pal.push(mk(blob(330,870,22,18,12,.05,3),10,INKB,{prof:'even',nb:0,a:.7}));
  [[ACC,230,790],['#3e7cb1',300,770],['#e4b23a',370,790],[LEAF,240,880],['#8a4f9e',395,860]].forEach(([col,x,y])=>S.pal.push(mk(qcurve(x-14,y,x+14,y+4,6,5),30,col,{prof:'leaf',nb:2})));
  S.pal.push(mk(qcurve(420,960,250,700,-20,10),10,INKB,{prof:'tip'}),mk(qcurve(250,700,232,676,0,4),18,ACC,{prof:'leaf',nb:0}));
  S.rocW=mkWash(blob(780,790,24,24,14,.05,4),'#3e5f7a',.85,2);S.roc=[mk(qcurve(780,980,780,640,0,12),110,'#a9bccb',{prof:'leaf',nb:6}),
    mk(qcurve(735,930,690,1010,6,5),26,ACC,{prof:'tip'}),mk(qcurve(825,930,870,1010,-6,5),26,ACC,{prof:'tip'}),mk(qcurve(780,1000,780,1090,0,6),40,'#e4b23a',{prof:'tip',nb:3})];
  S.grid=[mkWash(rectPts(300,1220,780,1420),SLATE,.35)];S.gridL=[];for(let i=0;i<=4;i++)S.gridL.push(mk(qcurve(300,1220+i*50,780,1220+i*50,0,8),3,INK2,{prof:'even',nb:0,a:.55}));
  for(let i=0;i<=4;i++)S.gridL.push(mk(qcurve(300+i*120,1220,300+i*120,1420,0,8),3,INK2,{prof:'even',nb:0,a:.55}));
  S.r1=ring(300,840,190);S.r2=ring(780,860,170);
  // S2 world
  S.sky=mkWash(rectPts(-40,240,2700,1040,12),SKY,.6,10);
  S.hills=mkWash([[-40,1060],[200,930],[480,980],[760,900],[1000,1020],[1000,1600],[-40,1600]],SAGE,.6,8);
  S.hills2=mkWash([[-40,1120],[300,1040],[700,1080],[980,1050],[1000,1600],[-40,1600]],LEAF,.35,8);
  S.sea=mkWash(rectPts(960,1040,1380,1600,6),SLATE,.55,6);
  S.dune1=mkWash([[1340,1090],[1650,1000],[1950,1060],[2300,980],[2700,1040],[2700,1600],[1340,1600]],SAND,.6,8);
  S.dune2=mkWash([[1340,1250],[1700,1180],[2100,1270],[2500,1190],[2700,1230],[2700,1600],[1340,1600]],DUNE,.45,8);
  S.spain=[];tree(S.spain,700,1200,1.1);[[220,1260,1],[360,1300,1.1],[150,1360,.9],[430,1390,1]].forEach(([x,y,s])=>sheep(S.spain,x,y,s));
  S.shep=person(560,1330,1.25,'#a8643a',{staff:true});
  S.pyr=[pyramid(2160,1240,520,360),pyramid(2480,1250,300,200),pyramid(1820,1240,240,150)];
  S.X=[mk(qcurve(2250,1290,2310,1350,0,5),16,ACC,{prof:'even',nb:3}),mk(qcurve(2310,1290,2250,1350,0,5),16,ACC,{prof:'even',nb:3})];
  S.route=[];{const pts=qctrl(600,1150,1400,640,2270,1300,60);for(let i=0;i<58;i+=3)S.route.push(mk(pts.slice(i,i+3),7,ACC,{prof:'even',nb:0,a:.75}));}
  S.cam=monotone([[0,0],[c_(11.7),0],[c_(14.1),1560],[DUR,1560]]);
  // S3 Mama ji
  S.mama=person(540,1360,2.1,'#d39a3c',{hair:'#8b8b8b'});S.led=[mkWash(rectPts(130,1180,330,1420),SLATE,.55)];S.ledL=[];for(let i=1;i<6;i++)S.ledL.push(mk(qcurve(150,1180+i*40,310,1180+i*40,0,6),3,INK2,{prof:'even',nb:0,a:.6}));
  S.mic=[];micro(S.mic,850,1010,1.4);S.notes=[];note8(S.notes,900,880,1);note8(S.notes,960,800,.8);note8(S.notes,800,820,.7);
  S.gar=[];{const pts=qctrl(60,600,540,780,1020,600,30);pts.forEach(([x,y],i)=>clump(S.gar,x,y,16,7,i%2?['#f09a1e','#e8781a']:['#f4b72a','#e8961e'],{w0:8,w1:12,l0:6,l1:10}));}
  S.r3=ring(850,1000,90);
  // S4
  S.sant=person(270,1260,1.5,'#a8643a',{staff:true});S.shelf=[mk(qcurve(470,1000,1000,1000,0,12),14,INKB,{prof:'even',nb:3}),mk(qcurve(470,1220,1000,1220,0,12),14,INKB,{prof:'even',nb:3})];
  S.jars=[];[[530,940,40,56],[640,930,46,66],[760,945,36,50],[880,925,50,72],[560,1160,46,58],[690,1150,52,68],[820,1165,40,52],[930,1155,44,62]].forEach(([x,y,rx,ry],i)=>
    S.jars.push(mkWash(blob(x,y,rx,ry,22,.08,i),i%3?'#7fa6b8':'#9fc0b0',.5,4)));
  S.jarE=S.jars.map((w,i)=>null);
  S.plus=[];for(const x of[395,690]){S.plus.push(mk(qcurve(x-24,1430,x+24,1430,0,5),12,ACC,{prof:'even',nb:2}),mk(qcurve(x,1406,x,1454,0,5),12,ACC,{prof:'even',nb:2}));}
  // S5
  S.b1=box(150,700,60);S.b2=box(150,980,60);S.t1=tick(150,700);S.t2=tick(150,980);
  S.pen=[mk(qcurve(980,560,880,1400,-20,14),30,SAND,{prof:'even',nb:5}),mk(qcurve(880,1400,872,1470,0,5),30,INKB,{prof:'tip'})];
  // S6
  S.dusk=[mkWash(rectPts(-40,240,1120,700,8),'#f0b98a',.55,10),mkWash(rectPts(-40,650,1120,1060,8),'#e39a76',.45,10),mkWash(rectPts(-40,1000,1120,1600,8),DUNE,.55,10)];
  S.pyr6=[pyramid(470,1240,560,380),pyramid(820,1250,320,210)];S.X6=[mk(qcurve(560,1300,610,1350,0,5),14,ACC,{prof:'even',nb:3}),mk(qcurve(610,1300,560,1350,0,5),14,ACC,{prof:'even',nb:3})];
  S.ch1=mkWash(blob(290,880,210,62,24,.06,7),SAND,.6);S.ch2=mkWash(blob(790,880,210,62,24,.06,8),SLATE,.5);
});}
// ---- scenes ----
const sc=[
function s1(c,t){hand(c,'When you grow up,',W/2,430,P(t,c_(.06),1.2),{size:78,align:'center'});hand(c,'what will you be?',W/2,520,P(t,c_(1.0),1.3),{size:78,align:'center'});
  const dim=1-.55*ss(P(t,c_(4.184),.8))+.55*ss(P(t,c_(6.034),.8));const pa=P(t,c_(2.9),1.1),ra=P(t,c_(3.4),1.1);
  drawWash(c,S.palW,ss(pa)*dim);drawList(c,S.pal,pa,null,dim);drawList(c,S.roc,ra,null,dim);drawWash(c,S.rocW,ss(seg(ra,.5,1))*dim);
  hand(c,'painter?',300,1040,P(t,c_(3.0),.7),{size:56,align:'center',a:dim});hand(c,'astronaut?',780,1160,P(t,c_(3.6),.7),{size:56,align:'center',a:dim});
  const g=P(t,c_(4.184),1);drawWash(c,S.grid[0],ss(g));drawList(c,S.gridL,g);hand(c,'today: spreadsheets',W/2,1500,P(t,c_(4.5),.9),{size:56,align:'center',col:INKB});
  drawS(c,S.r1,P(t,c_(6.034),.8));drawS(c,S.r2,P(t,c_(6.4),.8));hand(c,'still calling?',W/2,640,P(t,c_(6.8),1),{size:70,align:'center',col:ACC});},
function s2(c,t){const cx=S.cam(t);c.save();c.translate(-cx,0);const vis=x=>clamp((cx+W+200-x)/500);
  drawWash(c,S.sky,1);drawWash(c,S.hills,ss(P(t,c_(8.6),1.2)));drawWash(c,S.hills2,ss(P(t,c_(8.9),1.2)));
  drawList(c,S.spain,P(t,c_(8.8),2.2));drawList(c,S.shep,P(t,c_(9.9),1));
  drawWash(c,S.sea,ss(vis(1100)));drawWash(c,S.dune1,ss(vis(1500)));drawWash(c,S.dune2,ss(vis(1700)));
  S.pyr.forEach((p,i)=>drawPyr(c,p,clamp(P(t,c_(12.8)+i*.25,1.4))));drawList(c,S.route,P(t,c_(11.5),2.6));drawList(c,S.X,P(t,c_(14.0),.35));
  leader(c,470,1060,540,1150,P(t,c_(10.1),.6)*(1-P(t,c_(11.6),.4)));hand(c,'Santiago, a shepherd boy',150,1040,P(t,c_(10.1),1)*(1-P(t,c_(11.6),.4)),{size:52});
  leader(c,2100,1460,2270,1350,P(t,c_(14.2),.6));hand(c,'treasure near the pyramids',1720,1510,P(t,c_(14.2),1.1),{size:52});
  c.restore();
  const ta=ss(P(t,c_(8.65),.8))*(1-ss(P(t,c_(11.3),.5)));serif(c,'THE ALCHEMIST',W/2,420,104,{ls:8,a:ta,halo:true});serif(c,'Paulo Coelho',W/2,495,60,{it:true,a:ta,col:INKB,halo:true});
  const da=1-ss(P(t,c_(15.3),.4));hand(c,'the same dream, again & again',W/2,470,P(t,c_(11.5),1.4)*da,{size:58,align:'center'});
  const pa=ss(P(t,c_(15.535),.9));serif(c,'PERSONAL LEGEND',W/2,440,100,{ls:6,col:ACC,a:pa,halo:true});
  hand(c,'= what you always wanted to do',W/2,525,P(t,c_(18.0),1.3),{size:54,align:'center'});
  hand(c,'as a kid: you know it',W/2,650,P(t,c_(20.7),1.1),{size:56,align:'center',col:LEAF});
  mist(c,.42*P(t,c_(23.3),3.5),1.3);hand(c,"growing up: 'impossible'",W/2,740,P(t,c_(26.0),1.2),{size:56,align:'center',col:INKB});},
function s3(c,t){hand(c,'Mama ji',W/2,470,P(t,c_(29.3),.8),{size:84,align:'center'});drawList(c,S.gar,P(t,c_(33.1),1.4));
  drawList(c,S.mama,P(t,c_(29.4),1.4));drawList(c,S.mic,P(t,c_(30.3),.9));const sw=Math.sin(t*2)*8;c.save();c.translate(0,sw);drawList(c,S.notes,P(t,c_(30.6),1));c.restore();
  hand(c,'loves singing',870,1340,P(t,c_(30.5),.9),{size:52,align:'center'});
  drawWash(c,S.led[0],ss(P(t,c_(31.8),.8)));drawList(c,S.ledL,P(t,c_(32.0),.8));hand(c,'bank job',230,1500,P(t,c_(32.0),.8),{size:52,align:'center'});
  hand(c,'every wedding',W/2,600,P(t,c_(33.6),1),{size:58,align:'center',col:INKB});drawS(c,S.r3,P(t,c_(35.2),.8));hand(c,'first on the mic',850,790,P(t,c_(35.5),.9),{size:50,align:'center',col:ACC});
  hand(c,"didn't die · just quiet",W/2,1560,P(t,c_(37.3),1.4),{size:58,align:'center',col:ACC});},
function s4(c,t){hand(c,'a story ≠ a plan',W/2,480,P(t,c_(39.6),1.2),{size:80,align:'center'});
  drawList(c,S.sant,P(t,c_(42.2),1));hand(c,'robbed',270,1360,P(t,c_(42.6),.7),{size:54,align:'center',col:INKB});
  drawList(c,S.shelf,P(t,c_(44.6),.8));S.jars.forEach((j,i)=>drawWash(c,j,ss(P(t,c_(44.9)+i*.12,.5))));hand(c,'months in a crystal shop',740,1320,P(t,c_(45.2),1.2),{size:48,align:'center'});
  hand(c,"≠ quit your job tomorrow",W/2,600,P(t,c_(47.4),1.4),{size:58,align:'center',col:INKB});
  hand(c,'dream',250,1450,P(t,c_(49.8),.5),{size:66,align:'center'});drawList(c,S.plus.slice(0,2),P(t,c_(50.2),.3));hand(c,'work',540,1450,P(t,c_(50.5),.5),{size:66,align:'center'});
  drawList(c,S.plus.slice(2),P(t,c_(50.9),.3));hand(c,'patience',850,1450,P(t,c_(51.1),.6),{size:66,align:'center'});},
function s5(c,t){hand(c,'Today:',150,560,P(t,c_(52.0),.8),{size:90});drawS(c,S.b1,P(t,c_(53.2),.4));drawS(c,S.b2,P(t,c_(57.6),.4));
  hand(c,'1 line: as a kid, what did',250,750,P(t,c_(53.3),1.6),{size:52});hand(c,'I do without being told?',250,815,P(t,c_(54.6),1.6),{size:52});
  hand(c,'15 min for it, this week',250,1030,P(t,c_(57.7),1.6),{size:52});drawList(c,S.t1,P(t,c_(59.6),.35));drawList(c,S.t2,P(t,c_(60.1),.35));
  drawList(c,S.pen,P(t,c_(52.4),1));const m=P(t,c_(55),1.2);c.save();c.translate(150,700);c.scale(.55,.55);drawWash(c,S.palW,ss(m));drawList(c,S.pal,m);drawList(c,S.roc,m);drawWash(c,S.rocW,ss(m));c.restore();},
function s6(c,t){S.dusk.forEach((w,i)=>drawWash(c,w,ss(P(t,SH[5]+i*.2,1))));S.pyr6.forEach((p,i)=>drawPyr(c,p,1));const gl=.75+.25*Math.sin(t*3);drawList(c,S.X6,1,null,gl);
  serif(c,'Not forgotten.',W/2,520,92,{a:ss(P(t,c_(61.0),.8)),halo:true});serif(c,'just quieter.',W/2,600,66,{it:true,col:INKB,a:ss(P(t,c_(62.15),.8)),halo:true});
  const ca=P(t,c_(63.4),.9);drawWash(c,S.ch1,ss(ca));drawWash(c,S.ch2,ss(seg(ca,.3,1)));serif(c,'REMEMBER IT',290,896,46,{ls:3,a:ss(seg(ca,.4,1))});serif(c,'FORGOT IT',790,896,46,{ls:3,a:ss(seg(ca,.6,1))});
  hand(c,'or',W/2,896,P(t,c_(64.2),.5),{size:50,align:'center',col:INKB});}
];
function draw(c,t){let i=0;while(i<SH.length-2&&t>=SH[i+1])i++;
  const tw=.9;if(i>0&&t<SH[i]+tw){sc[i-1](c,t);c.save();wipeClip(c,(t-SH[i])/tw,i);c.clip();paper(c);sc[i](c,t);c.restore();
    // wet brush edge
  }else sc[i](c,t);}
// ---- sound cues ----
E(c_(.1),'pencil',1.2);E(c_(1.0),'pencil',1.3);E(c_(2.9),'brush',1.1);E(c_(3.4),'brush',1.1);E(c_(3.0),'pencil',.7);E(c_(3.6),'pencil',.7);E(c_(4.184),'brush',1);E(c_(4.5),'pencil',.9);
E(c_(6.034),'brush',.8);E(c_(6.4),'brush',.8);E(c_(6.8),'chime',0);
E(c_(8.7),'brush',2.2);E(c_(8.7),'wind',20);E(c_(8.65),'chime',1);E(c_(9.9),'brush',1);E(c_(10.1),'pencil',1);E(c_(10.6),'sheep',0);E(c_(11.5),'pencil',1.4);E(c_(11.7),'whoosh',2.4);
E(c_(12.8),'brush',1.8);E(c_(14.0),'thump',0);E(c_(14.2),'pencil',1.1);E(c_(15.535),'chime',2);E(c_(18.0),'pencil',1.3);E(c_(20.7),'pencil',1.1);E(c_(23.3),'mist',3.5);E(c_(26.0),'pencil',1.2);
E(c_(29.3),'pencil',.8);E(c_(29.4),'brush',1.4);E(c_(30.3),'brush',.9);E(c_(30.6),'hum',0);E(c_(31.8),'brush',.8);E(c_(33.1),'brush',1.4);E(c_(33.6),'pencil',1);E(c_(35.2),'brush',.8);E(c_(35.5),'pencil',.9);E(c_(37.3),'pencil',1.4);
E(c_(39.6),'pencil',1.2);E(c_(42.2),'brush',1);E(c_(42.6),'thump',1);E(c_(44.6),'brush',.8);for(let i=0;i<8;i++)E(c_(44.9)+i*.12,'glass',i);E(c_(45.2),'pencil',1.2);E(c_(47.4),'pencil',1.4);
E(c_(49.8),'pencil',.5);E(c_(50.2),'brush',.3);E(c_(50.5),'pencil',.5);E(c_(50.9),'brush',.3);E(c_(51.1),'pencil',.6);
E(c_(52.0),'pencil',.8);E(c_(52.4),'brush',1);E(c_(53.3),'pencil',1.6);E(c_(54.6),'pencil',1.6);E(c_(57.7),'pencil',1.6);E(c_(59.6),'tick',0);E(c_(60.1),'tick',1);
E(c_(61.0),'chime',3);E(c_(63.4),'brush',.9);E(c_(64.2),'pencil',.5);
window.FILM={dur:DUR,ep:1,total:10,book:'THE ALCHEMIST',subs:SUBS,follow:c_(60.95),ev,init,draw};
})();
