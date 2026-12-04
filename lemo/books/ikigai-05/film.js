// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 05/12
// Topic: "moai — a small circle of friends who look out for each other for life". The book's idea: in Okinawa, informal
// groups with shared interests meet regularly; members pay a set amount each month into a common fund that pays for
// meetings, meals and games (go, shogi), and a member in trouble can get help from it. Honest catch: the wider science
// (Holt-Lunstad et al., PLoS Med 2010: 148 studies, ~50% higher odds of survival with stronger social ties) is
// observational, not proof of cause; and the real thing is company, not money.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Structure: "one circle = one idea".
// Shots: S1 a kitty party: low round table, five seated friends, cups, a few coins, a question mark · S2 IKIGAI title,
//        "moai", an enso with five friends around its rim ("a small circle", "for life") · S3 a jar = the common fund,
//        coins drop in month by month, "meet · eat · play" with go stones, an arc from the jar to one figure ("help")
//        · S4 a lone figure, a second one appears ("less alone"), "one big study" ~50%, stillness, a dry slash through
//        "proof?", "observational", "company, not money" · S5 a week of seven dots, one circled, four friends,
//        "chai · walk · call" · S6 enso with four friend-dots inside + the red seal, follow pill.
HEADER.ep='05';
(function(){
const DUR=59.6;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.06,'Mum’s kitty party.'],
 [1.63,'Every month: the same friends,'],
 [3.05,'the same laughter,'],
 [3.88,'and a little money too.'],
 [5.37,'Just a party, or a secret to a long life?'],
 [8.29,'In the book Ikigai,'],
 [9.55,'Héctor García and Francesc Miralles'],
 [11.70,'describe the Okinawan moai.'],
 [13.91,'A moai: a small circle of friends'],
 [15.89,'who look out for each other'],
 [17.82,'for life.'],
 [19.41,'Per the book, each member pays a little every month.'],
 [22.57,'It pays for meetings, meals and games.'],
 [25.83,'And if someone is in trouble, that money helps them.'],
 [28.70,'Why does it work?'],
 [30.23,'When someone is waiting for you,'],
 [32.18,'you feel less alone.'],
 [33.74,'In one big study,'],
 [35.04,'people with strong relationships'],
 [38.26,'had about 50% better odds of survival.'],
 [39.82,'But that’s observation,'],
 [41.13,'not hard proof.'],
 [42.40,'The real thing isn’t money. It’s company.'],
 [45.65,'So today,'],
 [46.60,'pick three or four friends,'],
 [47.79,'and fix one day every week.'],
 [50.18,'Chai, a walk, or just a call.'],
 [52.58,'A long life:'],
 [53.61,'not alone,'],
 [54.49,'together.'],
 [55.26,'Tell me in the comments:'],
 [56.20,'do you have a moai, or will you start one?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(59.0);
SUB_END[4]=8.15;SUB_END[10]=19.25;SUB_END[13]=28.55;SUB_END[22]=45.5;SUB_END[26]=52.45;

const ell=(cx,cy,rx,ry,a0,sw,n)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+sw*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return o};
// a seated figure: head wash + a robe mass (drawn by caller)
const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a)}

// ---------- strokes (built once, fixed seeds) ----------
// S1: low round table, cups, question mark
const table=mk(ell(540,1050,300,90,-2.9,6.0,44),{w:15,tone:TONE.nong,dry:.42,prof:'enso',seed:101});
const seats=[[260,860],[430,800],[650,800],[820,860]];
const cups=[[420,1040],[540,1070],[660,1040]];
const qm=[mk([[790,1250],[840,1210],[885,1240],[875,1300],[830,1335],[828,1385]],{w:20,tone:TONE.jiao,dry:.3,prof:'brush',seed:151})];
// S2: moai enso with five friends around the rim
const ensoMoai=mk(circlePts(540,900,260,-1.9,5.9,48,13),{w:40,tone:TONE.jiao,dry:.5,wet:.2,prof:'enso',seed:201,nb:52});
const rim=[0,1,2,3,4].map(i=>{const a=-1.57+i*1.2566;return [540+Math.cos(a)*170,900+Math.sin(a)*170]});
// S3: jar (common fund), go grid, help arc
const jar=[mk([[440,880],[420,960],[400,1080],[430,1200],[540,1230],[650,1200],[680,1080],[660,960],[640,880]],{w:16,tone:TONE.nong,dry:.42,prof:'brush',seed:301}),
           mk(ell(540,880,100,26,0,6.28,26),{w:10,tone:TONE.zhong,dry:.45,prof:'tip',seed:302})];
const goGrid=[0,1,2,3].map(i=>mk([[460+i*55,1290],[462+i*55,1455]],{w:4,tone:TONE.dan,dry:.3,prof:'tip',seed:320+i}))
  .concat([0,1,2,3].map(i=>mk([[460,1290+i*55],[625,1292+i*55]],{w:4,tone:TONE.dan,dry:.3,prof:'tip',seed:330+i})));
const stones=[[515,1345,1],[570,1400,0],[460,1400,1],[625,1345,0]];
const stoneW=stones.map(([x,y],i)=>mk(circlePts(x,y,18,-1.9,6.1,16,i+3),{w:5,tone:TONE.jiao,dry:.2,prof:'tip',seed:85+i}));
const helpArc=mk([[690,1000,.6],[790,860,1],[880,900,.6]],{w:12,tone:TONE.zhong,dry:.55,prof:'tip',seed:340});
// S4: a slash through "proof?"
const slash=mk([[290,1060,.6],[540,860,1],[820,640,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
// S5: week of seven dots, one circled
const dayX=i=>210+i*110;
const ring=mk(circlePts(dayX(5),760,48,-1.9,5.9,30,9),{w:9,tone:TONE.jiao,dry:.45,prof:'enso',seed:601});
const ensoEnd=mk(circlePts(540,820,290,-1.9,5.9,52,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–8.15 kitty party
  if(t<8.9){const am=fade(t,8.0,8.7);
    title('kitty party',W/2,520,66,ss(seg(t,.2,.8))*am,{italic:true,alpha:.8});
    seats.forEach(([x,y],i)=>person(x,y,.95,ss(seg(q12(t),.5+i*.25,.9+i*.25))*am,40+i));
    draw(table,P(t,1.6,2.4),am);
    cups.forEach(([x,y],i)=>blot(L.dry,x,y,15,.75*ss(seg(q12(t),3.1+i*.12,3.25+i*.12))*am,0,.55,i+5));
    title('the same friends',W/2,640,40,ss(seg(t,1.9,2.4))*am*fade(t,5.2,5.6),{italic:true,alpha:.6});
    if(t>3.8){[[500,1110],[540,1118],[580,1110]].forEach(([x,y],i)=>blot(L.dry,x,y,10,.9*ss(seg(q12(t),3.95+i*.15,4.05+i*.15))*am,0,.5,i+11));
      title('+ a little money',W/2,1170,38,ss(seg(t,4.2,4.6))*am,{italic:true,alpha:.65})}
    if(t>5.4){drawSeq(qm,P(t,5.6,6.3),am);blot(L.dry,828,1425,12,ss(seg(t,6.3,6.4))*am*.95,0,1,3);
      title('or a long life?',W/2,640,48,ss(seg(t,6.0,6.5))*am,{italic:true,alpha:.8})}
  }
  // S2 8.29–19.25 title, moai enso
  if(t>8.2&&t<19.9){const am=fade(t,19.1,19.8),a1=fade(t,13.4,13.9);
    title('IKIGAI',W/2,560,118,ss(seg(t,8.4,9.2))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,640,40,ss(seg(t,9.6,10.4))*a1,{italic:true,alpha:.75});
    title('Okinawa',W/2,760,52,ss(seg(t,11.8,12.4))*a1,{italic:true,alpha:.7});
    if(t>13.6){title('moai',W/2,470,96,ss(seg(t,13.8,14.4))*am,{italic:true});
      draw(ensoMoai,P(t,14.6,15.9),am);
      rim.forEach(([x,y],i)=>{wash(L.wet,x,y,34,.6*ss(seg(q12(t),15.9+i*.25,16.3+i*.25))*am)});
      title('a small circle of friends',W/2,1250,44,ss(seg(t,14.9,15.4))*am,{italic:true,alpha:.75});
      if(t>17.8)title('for life',W/2,1330,56,ss(seg(t,17.9,18.3))*am,{italic:true,alpha:.9})}
  }
  // S3 19.41–28.55 the common fund
  if(t>19.3&&t<29.2){const am=fade(t,28.4,29.1);
    title('as per the book',W/2,520,40,ss(seg(t,19.5,20.0))*am,{italic:true,alpha:.65});
    drawSeq(jar,P(t,19.6,20.6),am);
    title('the common fund',W/2,1300-40,40,ss(seg(t,20.4,20.9))*am*fade(t,22.4,22.8),{italic:true,alpha:.7});
    // coins drop in, month by month
    for(let i=0;i<6;i++){const t0=20.6+i*.32,k=ss(seg(t,t0,t0+.28));if(k>0)blot(L.dry,500+((i*37)%80),lerpY(760,1150-i*16,k),12,.9*am,0,.5,i+70)}
    title('every month',W/2,720,44,ss(seg(t,20.8,21.3))*am*fade(t,22.4,22.8),{italic:true,alpha:.75});
    if(t>22.5){title('meet  ·  eat  ·  play',W/2,720,52,ss(seg(t,22.6,23.1))*am,{italic:true});
      drawSeq(goGrid,P(t,23.2,24.2),am*.9);
      stones.forEach(([x,y,b],i)=>{const a=ss(seg(q12(t),24.0+i*.25,24.2+i*.25))*am;b?blot(L.dry,x,y,20,.92*a,0,1,i+80):draw(stoneW[i],a>0?1:0,a)})}
    if(t>25.8){person(900,1010,.85,ss(seg(q12(t),25.9,26.4))*am,91);
      draw(helpArc,P(t,26.4,27.2),am);
      title('when in trouble',900,1230,38,ss(seg(t,26.6,27.0))*am,{italic:true,alpha:.75})}
  }
  // S4 28.70–45.5 why: less alone, the study, the catch
  if(t>28.6&&t<46.2){const am=fade(t,45.4,46.1),a1=fade(t,33.3,33.8),a2=fade(t,39.6,39.9);
    title('why?',W/2,560,72,ss(seg(t,28.8,29.3))*a1,{italic:true,alpha:.85});
    person(400,880,1.1,ss(seg(q12(t),29.0,29.6))*a1,101);
    if(t>30.2){person(690,880,1.1,ss(seg(q12(t),30.4,31.0))*a1,102);
      title('waiting for you',690,1110,38,ss(seg(t,30.9,31.3))*a1,{italic:true,alpha:.7})}
    if(t>32.2)title('less alone',W/2,1240,58,ss(seg(t,32.3,32.8))*a1,{italic:true,alpha:.9});
    if(t>33.7){title('one big study',W/2,560,52,ss(seg(t,33.8,34.3))*a2,{italic:true,alpha:.8});
      title('148 studies  ·  ~3 lakh people',W/2,640,36,ss(seg(t,34.4,34.9))*a2,{italic:true,alpha:.6});
      title('strong relationships',W/2,820,50,ss(seg(t,35.1,35.6))*a2,{italic:true,alpha:.85});
      title('~50%',W/2,1010,150,ss(seg(t,38.2,38.8))*a2,{track:4});
      title('better odds of survival',W/2,1110,42,ss(seg(t,38.6,39.1))*a2,{italic:true,alpha:.75});
      title('Holt-Lunstad et al., 2010',W/2,1200,30,ss(seg(t,38.9,39.3))*a2,{italic:true,alpha:.55})}
    if(t>39.8){title('proof?',W/2,880,110,ss(seg(t,39.85,40.3))*am,{italic:true})}
    // stillness, then the dry stroke cuts across the claim
    if(t>=41.1){draw(slash,ss(seg(t,41.1,41.35)),am);const k=seg(t,41.1,41.4);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10]}
    if(t>41.5)title('observational, not cause & effect',W/2,1200,40,ss(seg(t,41.5,42.0))*am,{italic:true,alpha:.75});
    if(t>42.4){title('not money',W/2,560,52,ss(seg(t,42.5,43.0))*am,{italic:true,alpha:.6});
      title('company',W/2,1340,80,ss(seg(t,43.9,44.4))*am,{italic:true})}
  }
  // S5 45.65–52.45 a week, one day circled, friends, chai · walk · call
  if(t>45.5&&t<53.1){const am=fade(t,52.3,53.0);
    title('this week',W/2,560,64,ss(seg(t,45.7,46.2))*am,{italic:true,alpha:.8});
    [0,1,2,3].forEach(i=>person(300+i*160,1000,.8,ss(seg(q12(t),46.7+i*.2,47.1+i*.2))*am,110+i));
    ['M','T','W','T','F','S','S'].forEach((d,i)=>{blot(L.dry,dayX(i),760,9,.85*ss(seg(q12(t),47.8+i*.08,47.9+i*.08))*am,0,1,120+i);title(d,dayX(i),700,30,ss(seg(t,47.8+i*.08,48.0+i*.08))*am,{alpha:.55})});
    draw(ring,P(t,48.8,49.5),am);
    title('one fixed day',dayX(5),860,36,ss(seg(t,49.2,49.6))*am,{italic:true,alpha:.75});
    if(t>50.1)title('chai  ·  walk  ·  call',W/2,1290,52,ss(seg(t,50.2,51.6))*am,{italic:true,alpha:.9});
  }
  // S6 52.58–59.6 enso with friends inside + seal
  if(t>52.4){const am=1-ss(seg(t,58.9,59.5));
    draw(ensoEnd,P(t,52.6,53.9),am);
    [[460,770],[620,770],[470,900],[610,900]].forEach(([x,y],i)=>wash(L.wet,x,y,30,.6*ss(seg(q12(t),53.6+i*.15,53.9+i*.15))*am));
    title('not alone',W/2,1220,56,ss(seg(t,53.7,54.1))*am*fade(t,55.6,56.0),{italic:true,alpha:.8});
    title('together',W/2,1300,64,ss(seg(t,54.5,54.9))*am*fade(t,55.6,56.0),{italic:true});
    if(t>56.0){title('a moai',390,1260,52,ss(seg(t,56.4,56.8))*am,{italic:true});title('or',560,1260,40,ss(seg(t,56.9,57.2))*am,{italic:true,alpha:.6});title('not yet',710,1260,52,ss(seg(t,57.2,57.6))*am,{italic:true})}
    if(t>=55.0){const k=seg(t,55.0,55.12);seal(790,1050,96,am*(k>0?1:0),7);if(t<55.2)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}
function lerpY(a,b,k){return a+(b-a)*k}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,54.6,55.2))*(1-ss(seg(t,58.9,59.4))));
}

function events(){const e=[];
  e.push({t:.2,type:'swell'},{t:.5,type:'pluck',k:0},{t:1.6,type:'brush'},{t:3.1,type:'pluck',k:2},{t:3.95,type:'drop'},{t:4.25,type:'drop'},{t:5.6,type:'brush'},{t:6.3,type:'drop'});
  e.push({t:8.29,type:'shot'},{t:8.4,type:'pluck',k:4},{t:13.8,type:'harm',k:2},{t:14.6,type:'brush'},{t:15.9,type:'pluck',k:1},{t:16.4,type:'pluck',k:3},{t:17.9,type:'harm',k:1});
  e.push({t:19.41,type:'shot'},{t:19.6,type:'brush'},{t:20.6,type:'drop'},{t:21.2,type:'drop'},{t:21.9,type:'drop'},{t:22.6,type:'pluck',k:2},{t:24.0,type:'drum'},{t:24.5,type:'drum'},{t:26.4,type:'brush'},{t:26.6,type:'harm',k:3});
  e.push({t:28.70,type:'shot'},{t:29.0,type:'pluck',k:0},{t:30.4,type:'pluck',k:2},{t:32.3,type:'harm',k:1},{t:33.8,type:'pluck',k:4},{t:38.2,type:'drum'},{t:39.85,type:'harm',k:0},{t:40.4,type:'silence',d:.7},{t:41.1,type:'slash'},{t:43.9,type:'pluck',k:3});
  e.push({t:45.65,type:'shot'},{t:46.7,type:'pluck',k:1},{t:47.8,type:'brush'},{t:48.8,type:'brush'},{t:50.2,type:'harm',k:2});
  e.push({t:52.58,type:'shot'},{t:52.6,type:'brush'},{t:53.6,type:'pluck',k:0},{t:54.5,type:'pluck',k:2},{t:55.0,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
