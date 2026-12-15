// One Page · The Alchemist (Paulo Coelho) · EP 03/10
// Topic: "Omens: paying attention to signs, and the confirmation-bias catch". Santiago learns to read omens; at a desert oasis
// he sees two hawks fight, reads it as a sign that an attack is coming, warns the tribal chieftains, and the oasis is ready.
// Coelho's view: life gives signs, you just have to notice. Desi example: Dadi reads dark clouds and a long line of ants and
// says it will rain (noticing, not magic). Catch: confirmation bias, the mind hunts for signs that prove what it already
// believes (like someone → every message looks like a hint); treat a sign as a question, not proof. Action: write the sign
// you see, one thing that could prove it wrong, and check it. No quote from the book.
// Style: Lemo-Opuscar watercolor via lemo/books/kit-alchemist (rig unchanged). Accent = vermilion #c8442a (key words, rings, ticks).
// Shots: S1 road, interview folder, a painted cat crosses, "something will go wrong…", "a SIGN?" / "or just a cat?"
//        S2 title; Santiago; "omens = signs"; oasis palms + pond; two hawks circle and fight; vermilion ring; chieftains; tick
//        S3 Dadi, dark clouds, a long line of ants, "rain today", rain strokes, "not magic → careful noticing"
//        S4 THE CATCH: dots of evidence, the mind keeps what fits (ringed), the rest fade, CONFIRMATION BIAS; phone with
//           messages each tagged "hint?"; a sign: PROOF struck → a question?
//        S5 journal: the sign I see / what could prove it wrong / check it, ticks, painted pencil
//        S6 dusk dunes, hawks gliding calm, Santiago, "Read the signs, but keep your eyes open.", choice SIGNS / FACTS
// Voice starts 0.5 s in (mix.py VO=0.5): every cue = tighten.py time + 0.5.
(function(){
const O=.5,c_=t=>t+O,DUR=63.3;
const RAW=[
[0.06,'On interview day, a cat crossed your path.'],[2.786,'Your heart said:'],[3.887,'something will go wrong today.'],[5.133,'But was it really a sign,'],[7.046,'or just a cat?',7.913],
[8.133,"In Paulo Coelho's The Alchemist,"],[10.405,'Santiago learns to read omens, or signs.'],[13.611,'At a desert oasis, he sees two hawks fighting'],[17.05,'and understands that an attack is coming.'],
[19.459,'He warns the chieftains,'],[21.116,'and the oasis is ready.'],[22.699,"In Coelho's view, life gives you signs;"],[25.273,'you just have to pay attention.',26.381],
[26.601,'Like Dadi,'],[27.704,'seeing dark clouds and a long line of ants,'],[31.007,"would say: it'll rain today."],[32.282,"That's not magic,"],[33.35,"it's careful noticing.",34.414],
[34.634,"But there's a catch."],[35.745,'Our mind looks for signs that prove what we already believe.'],[40.412,"That's called confirmation bias."],[42.553,'Like someone? Every message looks like a hint.'],
[45.543,"So don't treat a sign as proof;"],[47.296,'treat it as a question.',48.018],
[48.238,"So today, do this: write down the sign you're seeing."],[51.338,'Then write one thing'],[52.505,'that could prove it wrong.'],[54.507,'And check it.',55.274],
[55.494,'Read the signs,'],[56.571,'but keep your eyes open.'],[57.831,'Comment:'],[58.889,'do you trust signs,'],[60.214,'or only facts?',DUR-.3],
];
const SUBS=RAW.map(([t,s,e])=>[t+O,s,e!==undefined?e+O:undefined]);
const SH=[0,c_(7.95),c_(26.45),c_(34.48),c_(48.08),c_(55.33),DUR];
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
  if(o.turban)L.push(mk(qcurve(x-16*s,y-156*s,x+16*s,y-158*s,-8,6),16*s,o.turban,{prof:'even',nb:0,a:.92}));
  if(o.beard)L.push(mk(qcurve(x,y-128*s,x,y-104*s,0,5),18*s,'#e8e2d4',{prof:'leaf',nb:0,a:.9}));
  if(o.folder)L.push(mk(qcurve(x-36*s,y-80*s,x-36*s,y-50*s,0,4),26*s,'#e4b23a',{prof:'even',nb:0,a:.9}));
  return L;}
function ring(x,y,r,ry){return mk(blob(x,y,r,ry||r*.92,30,.06,x).concat([[x+r,y-12]]),9,ACC,{prof:'even',nb:4,a:.8});}
function box(x,y,sz){return mk(rectPts(x,y,x+sz,y+sz,3),6,INK2,{prof:'even',nb:2,a:.8});}
function tick(x,y){return [mk(qcurve(x+8,y+30,x+24,y+48,0,5),11,ACC,{prof:'tip',a:.9}),mk(qcurve(x+24,y+48,x+60,y-6,4,8),11,ACC,{prof:'tip',a:.9})];}
function hawk(s){return [mk(qcurve(-72*s,-20*s,0,0,-16*s,8),10*s,INK,{prof:'tip',a:.85}),mk(qcurve(72*s,-20*s,0,0,16*s,8),10*s,INK,{prof:'tip',a:.85}),
  mk(qcurve(0,-8*s,0,28*s,0,5),15*s,INKB,{prof:'leaf',nb:0,a:.9})];}
function drawHawk(c,L,x,y,rot,flap,p,a=1){if(p<=0||a<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(1,flap);drawList(c,L,p,null,a);c.restore();}
function palm(x,y,h){const L=[mk(qcurve(x,y,x+24,y-h,-30,10),16,INKB,{prof:'even',nb:2,a:.85})];const tx=x+24,ty=y-h;
  for(const [dx,dy,b] of [[-120,40,-30],[-80,-50,20],[10,-70,10],[100,-40,-20],[130,50,30]])L.push(mk(qcurve(tx,ty,tx+dx,ty+dy,b,8),24,LEAF,{prof:'leaf',a:.8}));return L;}
function cat(){const K='#3a332d';return {w:[mkWash(blob(0,0,72,36,22,.06,1),K,.9,3),mkWash(blob(74,-40,30,27,16,.05,2),K,.92,2),
  mkWash([[54,-56],[60,-86],[74,-62]],K,.92,2),mkWash([[80,-62],[94,-88],[100,-56]],K,.92,2)],
  s:[mk(qctrl(-66,-6,-120,-30,-110,-90,10),11,K,{prof:'tip',a:.9}),mk(qcurve(-40,20,-46,62,0,4),11,K,{prof:'even',nb:0,a:.9}),mk(qcurve(40,20,46,62,0,4),11,K,{prof:'even',nb:0,a:.9})]};}
function drawCat(c,k,x,y,p,a=1){if(p<=0)return;c.save();c.translate(x,y);k.w.forEach(w=>drawWash(c,w,ss(p)*a));drawList(c,k.s,seg(p,.3,1),null,a);c.restore();}
function init(){withSeed(2028,()=>{
  // S1 road + cat
  S.road=mkWash([[-40,1240],[1120,1200],[1120,1420],[-40,1450]],'#cbb79a',.6,8);
  S.lane=[];for(let i=0;i<6;i++)S.lane.push(mk(qcurve(40+i*190,1330-i*7,140+i*190,1327-i*7,0,4),8,'#efe5d0',{prof:'even',nb:0,a:.8}));
  S.me=person(840,1260,1.5,'#7d97a8',{hair:INK,folder:true});
  S.cat=cat();
  // S2 oasis
  S.sant=person(210,1460,1.35,'#a8643a',{staff:true});
  S.ground=mkWash([[-40,1250],[400,1230],[1120,1260],[1120,1560],[-40,1560]],SAND,.5,8);
  S.pond=mkWash(blob(800,1300,170,42,26,.06,3),SLATE,.6,4);
  S.palms=[palm(640,1270,300),palm(960,1280,360)];
  S.hk=[hawk(1),hawk(.9)];
  S.hring=ring(540,800,230,150);
  S.chiefs=person(700,1470,1.15,'#6b5443',{turban:'#efe9dc',beard:true}).concat(person(860,1470,1.15,'#7d97a8',{turban:'#efe9dc',beard:true}));
  S.okt=tick(150,600);
  // S3 Dadi
  S.dadi=person(250,1460,1.9,'#8ea06a',{hair:'#d8d0c0'});
  S.clouds=[mkWash(blob(560,700,300,90,26,.12,4),'#8a99a3',.75,6),mkWash(blob(820,640,240,80,26,.12,5),'#6f7f8a',.75,6),mkWash(blob(400,640,200,70,24,.12,6),'#9eabb3',.7,6)];
  S.ants=[];for(let i=0;i<20;i++){const x=470+i*30,y=1440-Math.sin(i*.6)*10;S.ants.push(mkWash(blob(x,y,8,5,10,.05,i),INK,.9,1));}
  S.rain=[];for(let i=0;i<26;i++){const x=420+(i*67)%600,y=820+((i*131)%380);S.rain.push(mk(qcurve(x,y,x-18,y+64,0,4),5,SLATE,{prof:'tip',nb:0,a:.7}));}
  // S4 catch
  S.dots=[];for(let i=0;i<12;i++){const x=170+(i%6)*148,y=700+Math.floor(i/6)*150,fit=[0,3,4,8,11].includes(i);S.dots.push({x,y,fit,w:mkWash(blob(x,y,40,40,16,.07,i+30),fit?SAND:SLATE,.8,2),r:fit?ring(x,y,62):null});}
  S.phone=[mkWash(rectPts(300,580,720,1260,4),'#f6ead2',.9,3)];S.pframe=[mk(rectPts(300,580,720,1260,4),16,INK2,{prof:'even',nb:2,a:.85})];
  S.bub=[[340,660,600,740,SLATE],[420,800,680,880,SAND],[340,940,620,1020,SLATE],[360,1080,680,1160,SAND]].map(([a,b,c2,d,col],i)=>mkWash(rectPts(a,b,c2,d,3),col,.45,3));
  S.strike=[mk(qcurve(270,1396,500,1388,0,8),9,ACC,{prof:'even',nb:2,a:.9})];
  // S5
  S.b1=box(110,690,56);S.b2=box(110,890,56);S.b3=box(110,1090,56);S.k1=tick(110,690);S.k2=tick(110,890);S.k3=tick(110,1090);
  S.pen=[mk(qcurve(1000,560,920,1400,-20,14),30,SAND,{prof:'even',nb:5}),mk(qcurve(920,1400,912,1470,0,5),30,INKB,{prof:'tip'})];
  // S6
  S.dusk=[mkWash(rectPts(-40,240,1120,700,8),'#f0b98a',.55,10),mkWash(rectPts(-40,650,1120,1060,8),'#e39a76',.45,10),mkWash(rectPts(-40,1000,1120,1600,8),DUNE,.55,10)];
  S.dune=mkWash([[-40,1250],[300,1150],[650,1230],[1120,1130],[1120,1600],[-40,1600]],SAND,.7,8);
  S.s6=person(260,1430,1.1,'#a8643a',{staff:true});S.hk6=[hawk(.6),hawk(.5)];
  S.ch1=mkWash(blob(290,770,200,62,24,.06,7),SAND,.6);S.ch2=mkWash(blob(790,770,200,62,24,.06,8),SLATE,.5);
});}
// ---- scenes ----
const sc=[
function s1(c,t){hand(c,'interview day',W/2,440,P(t,c_(.06),1),{size:72,align:'center'});
  const r=P(t,c_(.2),1);drawWash(c,S.road,ss(r));drawList(c,S.lane,seg(r,.3,1));drawList(c,S.me,P(t,c_(.4),1.2));
  const k=ss(P(t,c_(1.0),1.9)),cx=lerp(-160,500,k),bob=Math.sin(t*14)*4*(k>0&&k<1?1:0);drawCat(c,S.cat,cx,1300+bob,P(t,c_(.9),.4));
  hand(c,'a cat crosses your path',W/2,1540,P(t,c_(1.4),1.3),{size:54,align:'center',col:INKB});
  hand(c,'heart: "something will go wrong…"',W/2,560,P(t,c_(2.8),2),{size:52,align:'center',col:INKB});
  serif(c,'a SIGN?',W/2,700,96,{col:ACC,a:ss(P(t,c_(5.13),.6)),halo:true});
  hand(c,'or just a cat?',W/2,820,P(t,c_(7.05),.8),{size:64,align:'center'});},
function s2(c,t){drawWash(c,S.ground,ss(P(t,SH[1],1)));
  const ta=ss(P(t,c_(8.1),.8))*fade(t,c_(10.25));serif(c,'THE ALCHEMIST',W/2,440,104,{ls:8,a:ta,halo:true});serif(c,'Paulo Coelho',W/2,515,60,{it:true,a:ta,col:INKB,halo:true});
  drawList(c,S.sant,P(t,c_(8.4),1.3));hand(c,'Santiago',210,1540,P(t,c_(9.6),.8),{size:50,align:'center'});
  const n1=fade(t,c_(13.45));hand(c,'he learns to read',W/2,440,P(t,c_(10.45),1)*n1,{size:58,align:'center'});
  serif(c,'omens = signs',W/2,540,84,{it:true,col:ACC,a:ss(P(t,c_(11.3),.7))*n1,halo:true});
  drawWash(c,S.pond,ss(P(t,c_(13.6),.8)));S.palms.forEach((L,i)=>drawList(c,L,P(t,c_(13.7)+i*.3,1.1)));
  const n2=fade(t,c_(16.9));hand(c,'an oasis · two hawks fight',W/2,440,P(t,c_(13.7),1.3)*n2,{size:58,align:'center'});
  // hawks: circle, then lunge at each other
  const hp=P(t,c_(14.0),.8),th=t*1.6,lunge=Math.max(0,Math.sin((t-c_(15))*5))*ss(P(t,c_(15),.3))*(1-ss(P(t,c_(18.5),1)));
  const calm=ss(P(t,c_(18.5),1.5));
  for(let i=0;i<2;i++){const a=th+i*Math.PI,rr=lerp(150,150-lunge*80,1),x=540+Math.cos(a)*rr*(1-.4*calm)+ (calm*(i?160:-160)),y=800+Math.sin(a)*rr*.45-calm*60;
    drawHawk(c,S.hk[i],x,y,Math.cos(a)*.3+lunge*(i?-.5:.5),.75+.25*Math.sin(t*9+i*2),hp);}
  drawS(c,S.hring,P(t,c_(17.2),.8),null,fade(t,c_(22.5)));
  const n3=fade(t,c_(22.55));hand(c,'→ an attack is coming!',W/2,440,P(t,c_(17.05),1.3)*n3,{size:62,align:'center',col:ACC});
  drawList(c,S.chiefs,P(t,c_(19.4),1.2));hand(c,'he warns the chieftains',780,1560,P(t,c_(19.6),1.3)*n3,{size:48,align:'center',col:INKB});
  hand(c,'the oasis is ready',W/2+40,600,P(t,c_(21.1),1.1)*n3,{size:56,align:'center',col:LEAF});drawList(c,S.okt,P(t,c_(21.9),.35),null,n3);
  hand(c,'Coelho: life gives signs',W/2,440,P(t,c_(22.75),1.4),{size:60,align:'center'});
  serif(c,'→ pay attention',W/2,545,80,{it:true,col:ACC,a:ss(P(t,c_(25.3),.6)),halo:true});},
function s3(c,t){hand(c,"Dadi's forecast",W/2,440,P(t,c_(26.6),1.1)*fade(t,c_(32.2)),{size:68,align:'center'});
  drawList(c,S.dadi,P(t,c_(26.7),1.3));
  S.clouds.forEach((w,i)=>drawWash(c,w,ss(P(t,c_(27.7)+i*.3,.8))));hand(c,'dark clouds',800,800,P(t,c_(28.3),.9),{size:48,align:'center',col:INKB});
  S.ants.forEach((w,i)=>drawWash(c,w,ss(P(t,c_(29.0)+i*.07,.25))));hand(c,'a long line of ants',740,1520,P(t,c_(29.6),1.2),{size:48,align:'center',col:INKB});
  serif(c,'“rain today.”',300,1100,72,{it:true,a:ss(P(t,c_(31.0),.6)),halo:true});
  drawList(c,S.rain,P(t,c_(31.3),1.2));
  hand(c,'not magic',W/2,440,P(t,c_(32.3),.8),{size:62,align:'center',col:INKB});
  serif(c,'→ careful noticing',W/2,540,74,{it:true,col:ACC,a:ss(P(t,c_(33.35),.6)),halo:true});},
function s4(c,t){serif(c,'THE CATCH',W/2,440,88,{ls:6,a:ss(P(t,c_(34.65),.7)),halo:true});
  const g=fade(t,c_(42.4),.6);
  hand(c,'the mind keeps what fits',W/2,560,P(t,c_(35.8),1.6)*g,{size:54,align:'center',col:INKB});
  S.dots.forEach((o,i)=>{const fa=o.fit?1:1-.8*ss(P(t,c_(38.2)+i*.05,.6));drawWash(c,o.w,ss(P(t,c_(36.0)+i*.08,.35))*fa*g);if(o.r)drawS(c,o.r,P(t,c_(37.4)+i*.06,.6),null,g);});
  hand(c,'fits my belief',300,1020,P(t,c_(38.0),.9)*g,{size:46,align:'center',col:ACC});hand(c,'the rest: missed',790,1020,P(t,c_(38.8),.9)*g,{size:46,align:'center',col:INKB});
  serif(c,'CONFIRMATION BIAS',W/2,1180,76,{ls:3,col:ACC,a:ss(P(t,c_(40.45),.7))*g,halo:true});
  const pa=ss(P(t,c_(42.5),.6))*fade(t,c_(45.4),.5);if(pa>0){
    S.phone.forEach(w=>drawWash(c,w,pa));drawList(c,S.pframe,P(t,c_(42.5),.7),null,pa);
    hand(c,'like someone?',W/2,560,P(t,c_(42.6),.9),{size:54,align:'center',col:INKB});
    const tx=[['ok',360,712],['haha',440,852],['see you',360,992],['good night',380,1132]];
    S.bub.forEach((w,i)=>{const p=P(t,c_(43.0)+i*.4,.4);drawWash(c,w,ss(p)*pa);hand(c,tx[i][0],tx[i][1],tx[i][2],p*pa,{size:46});hand(c,'hint?',870,tx[i][2],P(t,c_(43.3)+i*.4,.5)*pa,{size:50,align:'center',col:ACC});});}
  hand(c,'a sign is not',W/2,1260,P(t,c_(45.55),1),{size:60,align:'center',col:INKB});
  serif(c,'PROOF',385,1400,84,{ls:4,a:ss(P(t,c_(45.9),.5)),halo:true});drawList(c,S.strike,P(t,c_(46.6),.4));
  hand(c,'a question?',760,1400,P(t,c_(47.3),.7),{size:72,align:'center',col:ACC});},
function s5(c,t){hand(c,'Today:',110,560,P(t,c_(48.25),.8),{size:90});
  drawS(c,S.b1,P(t,c_(49.6),.4));drawS(c,S.b2,P(t,c_(51.35),.4));drawS(c,S.b3,P(t,c_(54.5),.4));
  hand(c,'the sign I see: _____',200,740,P(t,c_(49.7),1.3),{size:54});
  hand(c,'what could prove',200,940,P(t,c_(51.4),1),{size:54});hand(c,'it wrong: _____',200,1012,P(t,c_(52.5),1),{size:54,col:ACC});
  hand(c,'check it',200,1140,P(t,c_(54.5),.7),{size:54});
  drawList(c,S.k1,P(t,c_(51.0),.35));drawList(c,S.k2,P(t,c_(54.0),.35));drawList(c,S.k3,P(t,c_(55.1),.35));
  drawList(c,S.pen,P(t,c_(48.4),1));},
function s6(c,t){S.dusk.forEach((w,i)=>drawWash(c,w,ss(P(t,SH[5]+i*.2,1))));drawWash(c,S.dune,ss(P(t,SH[5]+.4,1)));
  drawList(c,S.s6,P(t,SH[5]+.3,1));
  for(let i=0;i<2;i++){const x=620+i*170+Math.sin(t*.6+i)*40,y=1000-i*50+Math.sin(t*.9+i*2)*14;drawHawk(c,S.hk6[i],x,y,Math.sin(t*.6+i)*.12,.85+.15*Math.sin(t*3+i),P(t,SH[5]+.6,1));}
  serif(c,'Read the signs,',W/2,500,84,{a:ss(P(t,c_(55.5),.8)),halo:true});serif(c,'but keep your eyes open.',W/2,585,66,{it:true,col:ACC,a:ss(P(t,c_(56.6),.8)),halo:true});
  const ca=P(t,c_(57.85),.9);drawWash(c,S.ch1,ss(ca));drawWash(c,S.ch2,ss(seg(ca,.3,1)));serif(c,'SIGNS',290,786,50,{ls:3,a:ss(seg(ca,.4,1))});serif(c,'FACTS',790,786,50,{ls:3,a:ss(seg(ca,.6,1))});
  hand(c,'or',W/2+5,786,P(t,c_(60.2),.5),{size:46,align:'center',col:INKB});}
];
function draw(c,t){let i=0;while(i<SH.length-2&&t>=SH[i+1])i++;
  const tw=.9;if(i>0&&t<SH[i]+tw){sc[i-1](c,t);c.save();wipeClip(c,(t-SH[i])/tw,i);c.clip();paper(c);sc[i](c,t);c.restore();}
  else sc[i](c,t);}
// ---- sound cues ----
E(c_(.06),'pencil',1);E(c_(.2),'brush',1);E(c_(.4),'brush',1.2);E(c_(1.0),'steps',1.9);E(c_(1.4),'pencil',1.3);E(c_(2.8),'pencil',2);E(c_(5.13),'chime',0);E(c_(7.05),'pencil',.8);
E(c_(8.1),'chime',1);E(c_(8.4),'brush',1.3);E(c_(9.6),'pencil',.8);E(c_(10.45),'pencil',1);E(c_(11.3),'chime',0);E(c_(13.6),'brush',1.4);E(c_(13.7),'pencil',1.3);E(c_(13.6),'wind',6);
E(c_(14.2),'hawk',0);E(c_(15.4),'hawk',1);E(c_(16.5),'hawk',2);E(c_(17.05),'pencil',1.3);E(c_(17.2),'brush',.8);E(c_(19.4),'brush',1.2);E(c_(19.6),'pencil',1.3);E(c_(21.1),'pencil',1.1);E(c_(21.9),'tick',0);
E(c_(22.75),'pencil',1.4);E(c_(25.3),'chime',2);
E(c_(26.6),'pencil',1.1);E(c_(26.7),'brush',1.3);E(c_(27.7),'brush',1.5);E(c_(28.3),'pencil',.9);E(c_(29.0),'brush',1.4);E(c_(29.6),'pencil',1.2);E(c_(31.0),'thump',0);E(c_(31.3),'rain',3.4);E(c_(32.3),'pencil',.8);E(c_(33.35),'chime',0);
E(c_(34.65),'chime',0);E(c_(35.8),'pencil',1.6);for(let i=0;i<12;i++)E(c_(36.0)+i*.08,'brush',.3);E(c_(37.4),'brush',.8);E(c_(38.2),'mist',1.2);E(c_(38.0),'pencil',.9);E(c_(38.8),'pencil',.9);E(c_(40.45),'chime',1);
E(c_(42.5),'brush',.7);E(c_(42.6),'pencil',.9);for(let i=0;i<4;i++){E(c_(43.0)+i*.4,'glass',i*2);E(c_(43.3)+i*.4,'pencil',.5);}E(c_(45.55),'pencil',1);E(c_(46.6),'thump',0);E(c_(47.3),'pencil',.7);
E(c_(48.25),'pencil',.8);E(c_(48.4),'brush',1);E(c_(49.7),'pencil',1.3);E(c_(51.0),'tick',0);E(c_(51.4),'pencil',1);E(c_(52.5),'pencil',1);E(c_(54.0),'tick',1);E(c_(54.5),'pencil',.7);E(c_(55.1),'tick',2);
E(c_(55.5),'chime',3);E(c_(55.9),'wind',5);E(c_(57.85),'brush',.9);E(c_(60.2),'pencil',.5);
window.FILM={dur:DUR,ep:3,total:10,book:'THE ALCHEMIST',subs:SUBS,follow:c_(55.49),ev,init,draw};
})();
