// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 04/12
// Topic: "hara hachi bu — eat until about 80% full". The book's idea: Okinawans stop eating before they feel full;
// the book cites ~1,785 kcal/day in Okinawa vs ~2,068 in the rest of Japan (≈14% less). Honest catch: long life isn't the food
// alone (movement, friends, purpose), and the human evidence for mild calorie restriction is mostly observational
// (Willcox et al., Ann N Y Acad Sci 2007; Mech Ageing Dev 2014: "mild caloric restriction, 10–15%").
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Structure: "one circle = one idea".
// Shots: S1 a wedding buffet: plate heaped, a second plate, a slumped round figure, a question mark · S2 IKIGAI title,
//        "hara hachi bu", an enso painted only 80% of the way and the brush stops ("…and stop") · S3 a thali with a stack
//        of rotis; the last roti is lifted away (emptiness), "bas." · S4 two ink columns 1,785 vs 2,068 "as per the book",
//        stillness, a dry slash through "only the food?", "movement · friends · purpose", "human evidence: mostly observational"
//        · S5 a smaller plate, "eat slowly", a stroke that halts before the rim · S6 the 80% enso again + the red seal, follow pill.
HEADER.ep='04';
(function(){
const DUR=58.0;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.56,'A wedding buffet.'],
 [1.69,'Plate piled high, then a second round.'],
 [3.79,'Half an hour later, even breathing is hard.'],
 [6.41,'But do we really need a full stomach?'],
 [8.45,'In the book Ikigai,'],
 [9.55,'Héctor García and Francesc Miralles'],
 [12.12,'describe an Okinawan habit:'],
 [13.81,'hara hachi bu.'],
 [15.06,'Meaning: fill your stomach to 80%,'],
 [17.52,'and stop.'],
 [18.24,'Think of home.'],
 [19.27,'Mum says, “one more roti.”'],
 [21.05,'And you say, “bas, that’s enough today.”'],
 [23.25,'Leaving that last roti:'],
 [25.04,'that is 80%.'],
 [26.52,'Per the book, Okinawa’s elders'],
 [29.28,'ate about 1,785 calories a day,'],
 [32.11,'about 14% less than the rest of Japan.'],
 [34.48,'But know one truth too.'],
 [36.01,'A long life isn’t the food alone,'],
 [38.25,'and the human evidence is mostly from observation.'],
 [41.33,'So tonight, take a slightly smaller plate,'],
 [43.75,'eat slowly,'],
 [44.62,'and when the hunger is gone,'],
 [46.17,'stop before you’re full.'],
 [48.43,'Not full, just not hungry.'],
 [50.81,'Tell me in the comments:'],
 [51.80,'you: one more roti, or “bas”?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(57.4);
SUB_END[3]=8.25;SUB_END[9]=18.1;SUB_END[14]=26.4;SUB_END[20]=41.15;SUB_END[24]=48.3;

const ell=(cx,cy,rx,ry,a0,sw,n)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+sw*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return o};
// ---------- strokes (built once, fixed seeds) ----------
// S1: two plates, heaps, slumped round figure, question mark
const plate1=mk(ell(380,800,230,70,-2.9,6.0,40),{w:14,tone:TONE.nong,dry:.42,prof:'enso',seed:101});
const plate2=mk(ell(700,1000,200,60,-2.6,6.0,40),{w:12,tone:TONE.nong,dry:.42,prof:'enso',seed:102});
const heap1=[[300,790,24],[350,770,30],[410,775,28],[460,790,22],[380,745,22],[330,750,16],[430,750,15]];
const heap2=[[640,985,24],[700,970,28],[760,988,22],[690,945,18]];
const figBody=[[430,1390],[450,1260],[540,1210],[640,1250],[660,1390]];
const fig=[mk([[455,1390],[440,1290],[480,1220],[545,1205]],{w:20,tone:TONE.jiao,dry:.25,prof:'brush',seed:121}),
           mk([[545,1205],[625,1235],[660,1310],[650,1390]],{w:20,tone:TONE.jiao,dry:.25,prof:'brush',seed:122}),
           mk([[470,1300],[400,1340],[380,1395]],{w:10,tone:TONE.jiao,dry:.2,prof:'tip',seed:123})];
const qm=[mk([[790,1120],[840,1080],[885,1110],[875,1170],[830,1205],[828,1260]],{w:20,tone:TONE.jiao,dry:.3,prof:'brush',seed:151})];
// S2: 80% enso (sweep = 0.8 × 2π), brush halts
const enso80=mk(circlePts(540,880,250,-1.57,5.03,48,11),{w:42,tone:TONE.jiao,dry:.5,wet:.2,prof:'enso',seed:201,nb:52});
// S3: thali + roti stack
const thali=mk(ell(540,1080,330,110,-2.2,6.1,48),{w:16,tone:TONE.nong,dry:.45,prof:'enso',seed:301});
const rotis=[0,1,2,3].map(i=>mk(ell(540,1060-i*30,150,42,.15,2.85,24),{w:11,tone:TONE.zhong,dry:.45,prof:'tip',seed:310+i})); // front arcs only: a stack of discs
const rotiMass=i=>ell(540,1060-i*30,148,40,0,6.28,24);
const rotiTop=mk(ell(540,1060-4*30,150,42,-2.9,6.0,30),{w:12,tone:TONE.nong,dry:.45,prof:'enso',seed:320});
// S4: two ink columns (heights ∝ 1785 : 2068), slash
const colA=mk([[400,1300],[402,1300-520*1785/2068]],{w:70,tone:TONE.dan,dry:.35,prof:'press',seed:401});
const colB=mk([[680,1300],[681,780]],{w:70,tone:TONE.nong,dry:.35,prof:'press',seed:402});
const ground=mk([[280,1310,.5],[540,1306,1],[800,1312,.5]],{w:10,tone:TONE.zhong,dry:.5,prof:'tip',seed:403});
const slash=mk([[180,1000,.6],[540,700,1],[930,400,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
// S5: smaller plate, a stroke that halts
const plateS=mk(ell(540,980,190,62,-2.6,6.0,40),{w:13,tone:TONE.nong,dry:.42,prof:'enso',seed:601});
const halt=mk([[300,1220,.6],[460,1214,1],[600,1218,.9]],{w:22,tone:TONE.nong,dry:.5,prof:'brush',seed:602});
const ensoEnd=mk(circlePts(540,820,290,-1.57,5.03,52,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0.5–8.25 buffet
  if(t<8.9){const am=fade(t,8.1,8.8);
    title('the buffet',W/2,520,64,ss(seg(t,.5,1.1))*am,{italic:true,alpha:.8});
    draw(plate1,P(t,.7,1.5),am);heap1.forEach(([x,y,r],i)=>blot(L.dry,x,y,r,.8*ss(seg(q12(t),1.7+i*.1,1.85+i*.1))*am,i*.4,.55,i+5));
    if(t>2.6){draw(plate2,P(t,2.7,3.4),am);heap2.forEach(([x,y,r],i)=>blot(L.dry,x,y,r,.8*ss(seg(q12(t),3.0+i*.12,3.15+i*.12))*am,i*.5,.55,i+15));
      title('round 2',700,1110,44,ss(seg(t,3.0,3.5))*am,{italic:true,alpha:.7})}
    if(t>3.8){mass(L.wet,figBody,.3*ss(seg(t,3.9,4.6))*am,8,7,[0,1210,0,1390,1,.5]);drawSeq(fig,P(t,4.0,5.0),am);
      wash(L.wet,545,1160,34,.45*ss(seg(t,4.6,5.0))*am);title('…phew',300,1180,44,ss(seg(t,5.2,5.7))*am,{italic:true,alpha:.7})}
    if(t>6.4){drawSeq(qm,P(t,6.5,7.1),am);blot(L.dry,828,1300,12,ss(seg(t,7.1,7.2))*am*.95,0,1,3)}
  }
  // S2 8.45–18.1 title, hara hachi bu, 80% enso
  if(t>8.3&&t<18.8){const am=fade(t,18.0,18.7),a1=fade(t,13.3,13.8);
    title('IKIGAI',W/2,560,118,ss(seg(t,8.6,9.4))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,640,40,ss(seg(t,9.6,10.4))*a1,{italic:true,alpha:.75});
    title('Okinawa',W/2,760,52,ss(seg(t,12.2,12.8))*a1,{italic:true,alpha:.7});
    if(t>13.6){title('hara hachi bu',W/2,400,78,ss(seg(t,13.8,14.4))*am,{italic:true});
      title('belly · eight · parts',W/2,470,34,ss(seg(t,14.3,14.8))*am,{italic:true,alpha:.55});
      draw(enso80,P(t,15.2,16.6),am);
      title('80%',W/2,910,110,ss(seg(t,16.0,16.6))*am,{track:4});
      // the brush stops: a small dry lift-off mark at the gap
      if(t>17.5)title('and stop',W/2,1220,52,ss(seg(t,17.5,17.9))*am,{italic:true,alpha:.85})}
  }
  // S3 18.24–26.4 thali, rotis, the last one lifted
  if(t>18.1&&t<27.1){const am=fade(t,26.3,27.0);
    title('home',W/2,560,64,ss(seg(t,18.3,18.8))*am,{italic:true,alpha:.8});
    draw(thali,P(t,18.6,19.4),am);[0,1,2,3].forEach(i=>mass(L.wet,rotiMass(i),.12*ss(seg(t,19.3+i*.25,19.6+i*.25))*am,3,i+60));drawSeq(rotis,P(t,19.3,20.4),am);
    const lift=ss(seg(t,23.3,24.4));
    mass(L.wet,rotiMass(4),.14*ss(seg(t,20.0,20.4))*am*(1-lift),3,64);draw(rotiTop,P(t,20.0,20.6),am*(1-lift));
    title('“one more roti”',W/2,760,50,ss(seg(t,19.6,20.1))*am*fade(t,21.0,21.4),{italic:true,alpha:.8});
    title('bas.',W/2,760,90,ss(seg(t,21.6,22.1))*am,{italic:true});
    if(t>25.0)title('= 80%',W/2,1290,72,ss(seg(t,25.1,25.6))*am,{track:3});
  }
  // S4 26.5–41.15 numbers, then the catch
  if(t>26.4&&t<41.9){const am=fade(t,41.0,41.7),a1=fade(t,33.9,34.4);
    title('as per the book',W/2,520,40,ss(seg(t,26.6,27.1))*a1,{italic:true,alpha:.65});
    draw(ground,P(t,26.8,27.3),a1);
    draw(colA,P(t,29.3,30.2),a1);title('1,785',400,800-30,58,ss(seg(t,29.8,30.3))*a1,{weight:600});title('Okinawa',400,1370,40,ss(seg(t,29.6,30.1))*a1,{italic:true,alpha:.8});
    if(t>32.0){draw(colB,P(t,32.1,32.9),a1);title('2,068',680,740,58,ss(seg(t,32.5,33.0))*a1,{weight:600});title('rest of Japan',680,1370,40,ss(seg(t,32.3,32.8))*a1,{italic:true,alpha:.8});
      title('kcal / day  ·  ≈14% less',W/2,640,40,ss(seg(t,32.8,33.3))*a1,{italic:true,alpha:.7})}
    if(t>34.3){const a2=fade(t,35.95,36.3);
      title('a truth',W/2,760,72,ss(seg(t,34.5,35.0))*a2,{italic:true,alpha:.8})}
    if(t>35.9){title('only the food?',W/2,760,92,ss(seg(t,35.95,36.4))*am,{italic:true})}
    // stillness, then the dry stroke cuts across the claim
    if(t>=37.2){draw(slash,ss(seg(t,37.2,37.45)),am);const k=seg(t,37.2,37.5);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10]}
    if(t>37.6)title('movement  ·  friends  ·  purpose',W/2,1060,46,ss(seg(t,37.6,38.1))*am,{italic:true,alpha:.85});
    if(t>38.4){title('human evidence:',W/2,1180,40,ss(seg(t,38.5,39.0))*am,{italic:true,alpha:.7});
      title('mostly observational',W/2,1240,40,ss(seg(t,38.8,39.3))*am,{italic:true,alpha:.7});
      title('Willcox et al., 2007 · 2014',W/2,1380,30,ss(seg(t,39.6,40.1))*am,{italic:true,alpha:.55})}
  }
  // S5 41.33–48.3 smaller plate, eat slowly, halt
  if(t>41.2&&t<49.0){const am=fade(t,48.2,48.9);
    title('tonight',W/2,560,64,ss(seg(t,41.4,41.9))*am,{italic:true,alpha:.8});
    draw(plateS,P(t,42.0,42.8),am);title('smaller plate',W/2,1110,42,ss(seg(t,42.6,43.1))*am,{italic:true,alpha:.75});
    title('slowly',W/2,760,56,ss(seg(t,43.8,44.3))*am,{italic:true,alpha:.85});
    draw(halt,P(t,44.7,45.9),am);
    if(t>46.2)title('stop  before  full',W/2,1320,54,ss(seg(t,46.2,46.7))*am,{italic:true,alpha:.9});
  }
  // S6 48.43–58 80% enso + seal
  if(t>48.3){const am=1-ss(seg(t,57.0,57.9));
    draw(ensoEnd,P(t,48.5,49.9),am);
    title('not full',W/2,790,56,ss(seg(t,48.7,49.2))*am*fade(t,50.6,51.0),{italic:true,alpha:.8});
    title('just not hungry',W/2,870,56,ss(seg(t,49.6,50.1))*am*fade(t,50.6,51.0),{italic:true,alpha:.8});
    if(t>51.0){title('one more',405,830,52,ss(seg(t,52.0,52.4))*am,{italic:true});title('or',560,830,40,ss(seg(t,52.6,52.9))*am,{italic:true,alpha:.6});title('bas',670,830,62,ss(seg(t,53.0,53.4))*am,{italic:true})}
    if(t>=54.6){const k=seg(t,54.6,54.72);seal(752,1010,96,am*(k>0?1:0),7);if(t<54.8)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,50.2,50.8))*(1-ss(seg(t,57.1,57.8))));
}

function events(){const e=[];
  e.push({t:.4,type:'swell'},{t:.7,type:'brush'},{t:1.7,type:'pluck',k:0},{t:2.7,type:'brush'},{t:3.0,type:'pluck',k:2},{t:4.0,type:'pluck',k:1},{t:5.2,type:'harm',k:1},{t:6.5,type:'brush'},{t:7.1,type:'drop'});
  e.push({t:8.45,type:'shot'},{t:8.6,type:'pluck',k:4},{t:13.8,type:'harm',k:2},{t:15.2,type:'brush'},{t:16.0,type:'pluck',k:3},{t:17.5,type:'drop'});
  e.push({t:18.24,type:'shot'},{t:18.6,type:'brush'},{t:19.3,type:'pluck',k:0},{t:21.6,type:'pluck',k:2},{t:23.3,type:'harm',k:3},{t:25.1,type:'pluck',k:4});
  e.push({t:26.5,type:'shot'},{t:26.8,type:'brush'},{t:29.3,type:'drum'},{t:32.1,type:'drum'},{t:34.5,type:'harm',k:1},{t:36.6,type:'silence',d:.6},{t:37.2,type:'slash'},{t:37.6,type:'pluck',k:3},{t:38.5,type:'harm',k:0});
  e.push({t:41.33,type:'shot'},{t:42.0,type:'brush'},{t:43.8,type:'pluck',k:1},{t:44.7,type:'brush'},{t:46.2,type:'harm',k:2});
  e.push({t:48.43,type:'shot'},{t:48.5,type:'brush'},{t:52.0,type:'pluck',k:0},{t:53.0,type:'pluck',k:2},{t:54.6,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
