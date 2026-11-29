// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 01/12
// Topic: ikigai = a reason to get up in the morning / a reason to live. The four-circle Venn diagram IS printed in the
// book, but it is not Japanese: in 2014 blogger Marc Winn put the word "ikigai" on Andrés Zuzunaga's Spanish "purpose" diagram.
// In Japan, ikigai lives in small everyday things.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Structure: "one circle = one idea".
// Shots: S1 four circles painted, "Ikigai?" · S2 horizon + rising sun + small figure, Okinawa hills, "100"
//        · S3 nani waters the tulsi, a paratha · S4 the circles return and one dry stroke cuts them, "2014", a tea bowl
//        · S5 three lines on a sheet · S6 one enso, the red seal (the only red), follow pill.
(function(){
const VO=0.5, DUR=56.0;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,qpts,circlePts,seal,title,inscription,followPill,TONE,L,clamp,lerp,seg,ss,eo,vnoise,W,H}=I;

const SUBS=[
 [0.56,'You’ve surely seen this four-circle diagram on Instagram.'],
 [3.39,'Passion, mission, money…'],
 [5.33,'and in the middle: Ikigai.'],
 [7.03,'But is it really from Japan?'],
 [8.62,'The book Ikigai, by Héctor García and Francesc Miralles, says:'],
 [13.17,'ikigai means a reason to live.'],
 [15.02,'The thing you get up for in the morning.'],
 [17.65,'The book learns from the elders of Okinawa,'],
 [20.57,'people who live to 100.'],
 [22.38,'Think of your nani.'],
 [23.59,'No job. No career plan.'],
 [25.37,'But watering the tulsi every morning,'],
 [27.40,'making parathas for her grandson.'],
 [29.24,'That is her reason.'],
 [30.50,'And those four circles?'],
 [31.82,'Yes, they’re printed in the book,'],
 [33.20,'but they didn’t come from Japan.'],
 [34.50,'In 2014, a blogger simply wrote “ikigai”'],
 [37.04,'on a Spanish “purpose” diagram.'],
 [39.81,'In Japan, ikigai lives in small things.'],
 [43.10,'So tonight, on a piece of paper,'],
 [44.21,'write 3 small things'],
 [46.36,'you’d want to wake up for tomorrow.'],
 [48.49,'Ikigai isn’t a diagram. It’s a reason.'],
 [50.11,'Tell me in the comments:'],
 [51.97,'your reason: work, or people?'],
];
const SUB_END=[...SUBS.slice(1).map(s=>s[0]-.05)];SUB_END[7]=8.45;SUB_END[13]=30.3;SUB_END[19]=42.9;SUB_END[22]=48.3;SUB_END.push(55.6);
// fix ends at part boundaries where the next sub starts much later
SUB_END[3]=8.5;

// ---------- strokes (built once, fixed seeds) ----------
const CX=540,CY=800,R=200,OFF=118;
const circ=[[CX,CY-OFF],[CX+OFF,CY],[CX,CY+OFF],[CX-OFF,CY]].map(([x,y],i)=>mk(circlePts(x,y,R,-1.7+i*1.4,5.75,44,i*9+2),{w:17,tone:TONE.nong,dry:.42,wet:.25,prof:'enso',seed:101+i}));
const circLab=[['love',CX,CY-OFF-R-22],['skill',CX+OFF+R+18,CY+10],['need',CX,CY+OFF+R+62],['paid',CX-OFF-R-18,CY+10]];
// question mark (S1 end)
const qm=[mk([[810,470],[860,430],[905,460],[895,520],[850,555],[848,610]],{w:22,tone:TONE.jiao,dry:.3,prof:'brush',seed:211})];
// S2: horizon, sun, figure, hills, "100"
const horizon=mk([[60,1110,.6],[400,1100,1],[760,1114,1],[1020,1104,.5]],{w:16,tone:TONE.zhong,dry:.62,prof:'even',seed:301});
const fig=[mk([[700,1092],[702,1040],[700,1000]],{w:16,tone:TONE.jiao,dry:.2,prof:'tip',seed:311}), // body
           mk([[700,1018],[722,990],[736,958]],{w:6,tone:TONE.jiao,dry:.15,prof:'tip',seed:312})];       // raised arm, stretching
const hills=[[[0,1180],[150,1060],[290,1130],[420,1020],[600,1140],[760,1060],[900,1120],[1080,1040],[1080,1300],[0,1300]],
             [[0,1260],[210,1170],[380,1240],[560,1160],[740,1250],[930,1180],[1080,1230],[1080,1380],[0,1380]]];
const roofs=[[300,1236],[360,1252],[690,1262]].map(([x,y],i)=>mk([[x-34,y+8],[x,y-14],[x+34,y+8]],{w:9,tone:TONE.jiao,dry:.25,prof:'press',seed:330+i}));
const waves=[0,1,2,3].map(i=>mk([[120+i*60,1440+i*26],[420,1432+i*26],[760-i*40,1446+i*26]],{w:4,tone:TONE.zhong,dry:.75,prof:'tip',seed:340+i}));
const hundred=[mk([[320,400],[335,380],[340,560]],{w:26,tone:TONE.jiao,dry:.28,prof:'nail',seed:351}),
               mk(circlePts(500,470,78,-1.6,6.0,36,7),{w:22,tone:TONE.jiao,dry:.35,prof:'enso',seed:352}),
               mk(circlePts(700,470,78,-1.6,6.0,36,8),{w:22,tone:TONE.jiao,dry:.35,prof:'enso',seed:353})];
// S3: nani + tulsi + paratha
const nani=[mk([[300,1180],[310,1080],[350,990],[410,960]],{w:30,tone:TONE.dan,dry:.15,wet:.7,prof:'brush',seed:401}),
            mk([[318,1185],[326,1090],[362,1004]],{w:12,tone:TONE.nong,dry:.3,prof:'tip',seed:402}),
            mk([[404,990],[452,1010],[492,1000]],{w:7,tone:TONE.jiao,dry:.15,prof:'tip',seed:403})];       // arm with the lota
const lota=[[492,986],[528,980],[540,1004],[524,1024],[494,1022],[484,1004]];
const pot=[[600,1180],[760,1180],[740,1290],[620,1290]];
const stems=[mk([[680,1180],[676,1080],[690,990]],{w:7,tone:TONE.nong,dry:.3,prof:'tip',seed:411}),
             mk([[680,1130],[640,1070],[620,1030]],{w:5,tone:TONE.nong,dry:.3,prof:'tip',seed:412}),
             mk([[682,1110],[730,1050],[752,1012]],{w:5,tone:TONE.nong,dry:.3,prof:'tip',seed:413})];
const leaves=[[690,985,-.4],[618,1022,.6],[756,1004,-.9],[660,1050,.9],[712,1060,-.5],[700,940,0],[640,990,.4],[740,975,-.7]];
const paratha=mk(circlePts(540,640,150,-1.2,6.1,40,12),{w:20,tone:TONE.zhong,dry:.4,wet:.3,prof:'enso',seed:421});
const tawa=mk([[300,800],[540,812],[780,800]],{w:14,tone:TONE.nong,dry:.45,prof:'even',seed:422});
// S4: slash, "2014", tea bowl, leaf
const slash=mk([[140,1240,.6],[540,800,1],[960,360,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
const bowl=[[390,1060],[690,1060],[650,1170],[430,1170]];
const bowlRim=mk([[380,1058],[540,1072],[700,1058]],{w:12,tone:TONE.jiao,dry:.3,prof:'even',seed:511});
const steam=[0,1,2].map(i=>mk([[480+i*60,1030],[470+i*60,980],[492+i*60,930],[480+i*60,880]],{w:6,tone:TONE.dan,dry:.6,prof:'tip',seed:520+i}));
// S5: sheet + three lines
const sheet=[mk([[250,560],[830,552]],{w:5,tone:TONE.zhong,dry:.5,prof:'even',seed:601}),mk([[830,552],[838,1320]],{w:5,tone:TONE.zhong,dry:.5,prof:'even',seed:602}),
             mk([[838,1320],[244,1326]],{w:5,tone:TONE.zhong,dry:.5,prof:'even',seed:603}),mk([[244,1326],[250,560]],{w:5,tone:TONE.zhong,dry:.5,prof:'even',seed:604})];
const lines3=[0,1,2].map(i=>mk([[400,760+i*200,.8],[560,754+i*200,1],[740,762+i*200,.6]],{w:20,tone:TONE.nong,dry:.48,prof:'brush',seed:611+i}));
// S6: enso
const enso=mk(circlePts(540,820,300,-1.75,5.95,56,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

// on twos: stroke progress steps at 12 fps
const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function circlesAt(t,t0,am){circ.forEach((s,i)=>draw(s,P(t,t0+i*.55,t0+i*.55+.7),am))}

function draw_(t){
  let shake=[0,0];
  // S1 0–8.5
  if(t<9.3){const am=fade(t,8.4,9.2);
    circlesAt(t,.5,am);
    circLab.forEach(([s,x,y],i)=>{const a=ss(seg(t,3.3+i*.45,3.7+i*.45))*am;title(s,x,y,44,a,{italic:true,alpha:.8,align:i===1?'left':i===3?'right':'center'})});
    if(t>5.3){const k=ss(seg(t,5.3,5.6));for(const c of [L.dry,L.wet]){c.save();c.globalCompositeOperation='destination-out';c.globalAlpha=k;c.beginPath();c.ellipse(CX,CY,118,44,0,0,7);c.fill();c.restore()}}
    if(t>5.3)title('IKIGAI',CX,CY+18,54,ss(seg(t,5.3,5.8))*am,{track:6});
    drawSeq(qm,P(t,7.0,7.7),am);blot(L.dry,848,668,13,ss(seg(t,7.7,7.8))*am*.95,0,1,3);
  }
  // S2 8.5–22.2
  if(t>8.4&&t<23.0){const am=fade(t,22.1,22.9),a1=fade(t,17.4,18.2);
    // title
    title('IKIGAI',W/2,420,118,ss(seg(t,8.8,9.6))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,500,40,ss(seg(t,9.4,10.1))*a1,{italic:true,alpha:.75});
    // sun: pale wash rising behind the horizon
    const sy=lerp(1180,900,eo(seg(t,12.6,15.4)));
    if(t>12.6){L.wet.save();L.wet.beginPath();L.wet.rect(0,0,W,1104);L.wet.clip();wash(L.wet,540,sy,130,.28*a1);L.wet.restore()}
    draw(horizon,P(t,8.7,9.5),a1);
    drawSeq(fig,P(t,15.0,15.8),a1);blot(L.dry,700,982,15,ss(seg(t,15.6,15.7))*a1*.9,0,1.1,9);
    // Okinawa: hills, roofs, sea
    if(t>17.5){const h=ss(seg(t,17.6,19.0))*am;
      mass(L.wet,hills[0],.14*h,10,2,[0,1020,0,1300,1,.1]);mass(L.wet,hills[1],.26*h,9,3,[0,1160,0,1380,1,.15]);
      [[300,1236],[360,1252],[690,1262]].forEach(([x,y],i)=>mass(L.dry,[[x-24,y+4],[x+24,y+4],[x+22,y+40],[x-22,y+40]],.55*ss(seg(t,18.8+i*.2,19.2+i*.2))*am,2,60+i));drawSeq(roofs,P(t,18.6,19.6),am);drawSeq(waves,P(t,19.0,20.4),am*.8);
      title('Okinawa',W/2,1000,64,ss(seg(t,17.9,18.5))*am,{italic:true,alpha:.85});drawSeq(hundred,P(t,20.6,21.6),am);
    }
  }
  // S3 22.4–30.3
  if(t>22.3&&t<31.0){const am=fade(t,30.2,30.9),a1=fade(t,27.2,27.8);
    mass(L.wet,[[270,1190],[300,1040],[350,975],[400,958],[420,1010],[390,1100],[400,1190]],.3*ss(seg(t,22.4,23.2))*a1,8,4,[0,960,0,1190,.6,1]);
    wash(L.wet,392,922,36,.3*ss(seg(t,22.6,23.2))*a1);             // head, clear wash
    drawSeq(nani,P(t,22.5,23.6),a1);
    mass(L.dry,lota,.75*ss(seg(t,24.6,25.0))*a1,3,5);
    mass(L.wet,pot,.42*ss(seg(t,23.6,24.4))*a1,6,6,[0,1180,0,1290,1,.6]);
    drawSeq(stems,P(t,24.0,25.0),a1);
    leaves.forEach(([x,y,r],i)=>blot(L.dry,x,y,16,.85*ss(seg(q12(t),24.6+i*.12,24.8+i*.12))*a1,r,.45,i+20));
    // water drops from the lota onto the tulsi
    for(let i=0;i<6;i++){const k=((t-25.4)*1.6+i/6)%1;if(t>25.4&&t<27.4){const x=lerp(540,650,k),y=lerp(1010,1000,k)+k*k*60;blot(L.dry,x,y,4,.6*a1,0,1.3,i)}}
    // paratha on the tawa
    if(t>27.2){draw(tawa,P(t,27.3,27.9),am);draw(paratha,P(t,27.6,28.6),am);
      mass(L.wet,circlePts(540,640,138,0,6.28,24,4),.13*ss(seg(t,28.4,29.0))*am,6,8);
      [[480,590],[600,610],[530,690],[610,700],[470,670]].forEach(([x,y],i)=>blot(L.dry,x,y,9,.7*ss(seg(t,28.6+i*.1,28.8+i*.1))*am,i,.7,40+i));}
  }
  // S4 30.5–42.9
  if(t>30.4&&t<43.6){const am=fade(t,42.8,43.5),a1=fade(t,39.6,40.3);
    circ.forEach((s,i)=>draw(s,P(t,30.5+i*.2,30.9+i*.2),a1*.9));
    // stillness, then the dry stroke cuts across in a few frames
    if(t>=33.25){draw(slash,ss(seg(t,33.25,33.5)),a1);const k=seg(t,33.25,33.55);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10]}
    title('2014',W/2,400,120,ss(seg(t,34.5,35.1))*a1,{track:10});
    title('a blogger + a Spanish “purpose” diagram',W/2,470,40,ss(seg(t,37.0,37.6))*a1,{italic:true,alpha:.75});
    if(t>39.8){mass(L.wet,bowl,.4*ss(seg(t,40.0,40.8))*am,6,9,[0,1060,0,1170,.7,1]);draw(bowlRim,P(t,40.2,40.8),am);drawSeq(steam,P(t,40.8,42.0),am);
      title('small things',W/2,720,70,ss(seg(t,40.6,41.2))*am,{italic:true,alpha:.85});}
  }
  // S5 43.1–48.3
  if(t>43.0&&t<49.0){const am=fade(t,48.2,48.9);
    drawSeq(sheet,P(t,43.1,43.9),am*.8);
    ['1','2','3'].forEach((n,i)=>{const t0=44.3+i*1.1;title(n,330,780+i*200,70,ss(seg(t,t0,t0+.3))*am,{weight:600});draw(lines3[i],P(t,t0+.15,t0+.9),am)});
    title('tomorrow',W/2,660,56,ss(seg(t,46.4,46.9))*am,{italic:true,alpha:.8});
  }
  // S6 48.5–56
  if(t>48.4){const am=1-ss(seg(t,55.0,55.9));
    draw(enso,P(t,48.6,50.0),am);
    title('work',420,830,60,ss(seg(t,51.9,52.3))*am,{italic:true});title('or',540,830,40,ss(seg(t,52.3,52.6))*am,{italic:true,alpha:.6});title('people',670,830,60,ss(seg(t,52.5,52.9))*am,{italic:true});
    if(t>=53.0){const k=seg(t,53.0,53.12);seal(752,1010,96,am*(k>0?1:0),7);if(t<53.2)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,49.0,49.6))*(1-ss(seg(t,55.2,55.9))));
}

function events(){const e=[];
  // brush plucks on each painted stroke
  [.5,1.05,1.6,2.15].forEach(t=>e.push({t,type:'pluck',k:0}));[3.3,3.75,4.2,4.65].forEach((t,i)=>e.push({t,type:'harm',k:i}));
  e.push({t:5.3,type:'pluck',k:3},{t:7.0,type:'brush'},{t:7.7,type:'drop'});
  e.push({t:8.7,type:'brush'},{t:8.8,type:'shot'},{t:12.6,type:'swell'},{t:15.0,type:'pluck',k:4},{t:17.6,type:'shot'},{t:18.6,type:'pluck',k:1},{t:20.6,type:'pluck',k:2},{t:21.0,type:'pluck',k:3},{t:21.3,type:'pluck',k:4});
  e.push({t:22.4,type:'shot'},{t:24.6,type:'harm',k:2},{t:25.4,type:'drip'},{t:27.3,type:'brush'},{t:28.6,type:'pluck',k:1});
  e.push({t:30.5,type:'shot'},{t:32.6,type:'silence',d:.65},{t:33.25,type:'slash'},{t:34.5,type:'drum'},{t:39.8,type:'shot'},{t:40.8,type:'harm',k:4});
  e.push({t:43.1,type:'shot'},{t:44.3,type:'pluck',k:0},{t:45.4,type:'pluck',k:1},{t:46.5,type:'pluck',k:2});
  e.push({t:48.6,type:'brush'},{t:48.6,type:'shot'},{t:53.0,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
