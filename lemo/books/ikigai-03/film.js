// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 03/12
// Topic: "no retirement — stay active". The book's idea: whoever knows their ikigai never fully retires; Ogimi's elders
// keep doing something at 80–90. Honest catch: the book says Japanese has no word like "retire" — not quite true
// (intai 引退, teinen 定年 exist); what is true is that about half of Japanese aged 65–69 still work (Statistics Bureau, 2023).
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Structure: "one circle = one idea".
// Shots: S1 "60", a cake, then a sofa + TV and a slumped figure, a question mark · S2 IKIGAI title, an enso left OPEN
//        ("never fully retires"), an elder with a basket walking a hill path, "80 · 90" · S3 three small circles:
//        vegetables / teaching / accounts, "small work · big reason" · S4 'no word for "retire"?', stillness, a dry slash,
//        "intai · teinen", then "1 in 2" with two figures · S5 a paper slip, "1" + a written line · S6 one enso,
//        "rest or work", the red seal (the only red), follow pill.
HEADER.ep='03';
(function(){
const DUR=56.0;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.56,'Sixty. A farewell party, a cake,'],
 [3.50,'and then: sofa and TV, every day.'],
 [6.05,'But is retirement really rest?'],
 [8.90,'In the book Ikigai, Héctor García and Francesc Miralles say:'],
 [14.59,'whoever knows their ikigai never fully retires.'],
 [17.25,'Ogimi’s elders, even at 80 or 90,'],
 [19.74,'keep doing something or other.'],
 [21.17,'Think of your nanaji.'],
 [22.54,'Even retired, every morning he buys vegetables,'],
 [25.01,'teaches his grandson, keeps the temple accounts.'],
 [27.55,'The work is small, but the reason is big.'],
 [29.32,'But know one truth too.'],
 [30.83,'The book says Japanese has no word for “retire”.'],
 [35.57,'Not quite: words like intai and teinen exist.'],
 [37.81,'Still, about half of Japanese aged 65 to 69'],
 [40.03,'are working even today.'],
 [42.40,'So today, write down one thing'],
 [44.26,'you’d still want to do after 60,'],
 [46.67,'even without a salary.'],
 [48.02,'Retire from a job, not from life.'],
 [50.33,'Tell me in the comments:'],
 [51.30,'your plan: rest, or some work?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(55.4);
SUB_END[2]=8.7;SUB_END[6]=21.0;SUB_END[10]=29.15;SUB_END[15]=42.25;SUB_END[18]=47.85;

// ---------- strokes (built once, fixed seeds) ----------
// S1: "60", cake, sofa + TV + slumped figure, question mark
const sixty=[mk([[500,330],[430,340],[390,420],[395,520],[440,560],[490,530],[485,470],[440,455],[398,490]],{w:24,tone:TONE.jiao,dry:.3,prof:'brush',seed:101}),
             mk(circlePts(630,450,95,-1.6,6.0,36,5),{w:22,tone:TONE.jiao,dry:.35,prof:'enso',seed:102})];
const cakeBody=[[380,1060],[700,1060],[690,1200],[390,1200]];
const cakeTop=mk([[372,1060,.6],[540,1050,1],[708,1062,.6]],{w:14,tone:TONE.nong,dry:.4,prof:'even',seed:111});
const candles=[0,1,2].map(i=>mk([[470+i*70,1050],[472+i*70,980]],{w:9,tone:TONE.jiao,dry:.2,prof:'press',seed:112+i}));
const sofaBase=[[220,1260],[760,1260],[770,1360],[210,1360]];
const sofaBack=mk([[230,1260],[225,1130],[490,1120],[760,1130],[755,1260]],{w:16,tone:TONE.nong,dry:.45,prof:'even',seed:121});
const slump=[mk([[470,1250],[460,1180],[485,1130]],{w:30,tone:TONE.jiao,dry:.25,prof:'brush',seed:122}),
             mk([[470,1250],[560,1255],[600,1320]],{w:14,tone:TONE.jiao,dry:.25,prof:'tip',seed:123})];
const tv=[mk([[800,900],[980,898]],{w:8,tone:TONE.nong,dry:.4,prof:'even',seed:131}),mk([[980,898],[984,1030]],{w:8,tone:TONE.nong,dry:.4,prof:'even',seed:132}),
          mk([[984,1030],[798,1034]],{w:8,tone:TONE.nong,dry:.4,prof:'even',seed:133}),mk([[798,1034],[800,900]],{w:8,tone:TONE.nong,dry:.4,prof:'even',seed:134}),
          mk([[890,1034],[890,1100],[850,1110],[930,1110]],{w:6,tone:TONE.zhong,dry:.4,prof:'even',seed:135})];
const qm=[mk([[480,720],[530,680],[575,710],[565,770],[520,805],[518,860]],{w:22,tone:TONE.jiao,dry:.3,prof:'brush',seed:151})];
// S2: open enso, hill path, elder with basket, footprints
const openEnso=mk(circlePts(540,860,250,-1.4,5.0,48,11),{w:40,tone:TONE.jiao,dry:.5,wet:.2,prof:'enso',seed:201,nb:52});
const hill=mk([[60,1300,.4],[300,1220,.9],[560,1150,1],[820,1120,.8],[1020,1140,.4]],{w:26,tone:TONE.zhong,dry:.55,prof:'tip',seed:211});
const elder=[mk([[650,1130],[640,1040],[660,960]],{w:30,tone:TONE.jiao,dry:.22,prof:'brush',seed:221}),
             mk([[648,1060],[628,1100],[610,1135]],{w:12,tone:TONE.jiao,dry:.2,prof:'tip',seed:222}),
             mk([[655,1060],[680,1100],[700,1138]],{w:12,tone:TONE.jiao,dry:.2,prof:'tip',seed:223}),
             mk([[668,990],[720,1030],[735,1130]],{w:8,tone:TONE.nong,dry:.3,prof:'even',seed:224})]; // walking stick
const basket=[[580,960],[640,955],[632,1040],[588,1040]];
const steps=[[300,1245],[360,1228],[420,1212],[480,1196],[540,1180]];
// S3: three small circles: vegetables / teaching / accounts
const small3=[[260,'vegetables'],[540,'teaching'],[820,'accounts']].map(([x,l],i)=>({x,l,s:mk(circlePts(x,900,115,-1.7+i*.8,5.8,36,i*5+3),{w:15,tone:TONE.nong,dry:.42,wet:.2,prof:'enso',seed:340+i})}));
const vegLeaves=[[240,880,-.5],[275,905,.6],[255,925,-.2],[290,870,.9]];
const slate=[mk([[480,880,.7],[510,868],[540,890]],{w:9,tone:TONE.nong,dry:.35,prof:'tip',seed:351}),mk([[540,890],[570,868],[600,880,.7]],{w:9,tone:TONE.nong,dry:.35,prof:'tip',seed:352}),
             mk([[480,920,.7],[510,908],[540,930]],{w:8,tone:TONE.nong,dry:.35,prof:'tip',seed:353}),mk([[540,930],[570,908],[600,920,.7]],{w:8,tone:TONE.nong,dry:.35,prof:'tip',seed:354}),
             mk([[540,890],[540,930]],{w:5,tone:TONE.zhong,dry:.4,prof:'even',seed:355})]; // open book
const tally=[0,1,2,3].map(i=>mk([[788+i*20,860],[790+i*20,940]],{w:6,tone:TONE.jiao,dry:.3,prof:'press',seed:360+i})).concat([mk([[776,930],[862,868]],{w:6,tone:TONE.jiao,dry:.3,prof:'tip',seed:365})]);
// S4: slash, two figures
const slash=mk([[180,1150,.6],[540,760,1],[930,380,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
const fig=(x,tone,s)=>[mk([[x,1250],[x+4,1160],[x,1090]],{w:26,tone,dry:.22,prof:'tip',seed:s}),mk([[x+2,1120],[x+40,1170]],{w:8,tone,dry:.2,prof:'tip',seed:s+1})];
const figs=[...fig(440,TONE.jiao,520),...fig(640,TONE.qing,530)];
// S5: paper slip + written line
const slip=[mk([[330,640],[750,634]],{w:8,tone:TONE.zhong,dry:.45,prof:'even',seed:601}),mk([[750,634],[756,1100]],{w:8,tone:TONE.zhong,dry:.45,prof:'even',seed:602}),
            mk([[756,1100],[326,1106]],{w:8,tone:TONE.zhong,dry:.45,prof:'even',seed:603}),mk([[326,1106],[330,640]],{w:8,tone:TONE.zhong,dry:.45,prof:'even',seed:604})];
const line1=mk([[430,820,.8],[560,814,1],[690,822,.6]],{w:20,tone:TONE.nong,dry:.48,prof:'brush',seed:620});
// S6: enso
const enso=mk(circlePts(540,820,300,-1.75,5.95,56,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–8.7
  if(t<9.4){const am=fade(t,8.6,9.3),a1=fade(t,3.2,3.7);
    drawSeq(sixty,P(t,.5,1.6),am);
    mass(L.wet,cakeBody,.3*ss(seg(t,1.3,2.0))*a1,6,4,[0,1060,0,1200,1,.55]);draw(cakeTop,P(t,1.5,2.0),a1);
    drawSeq(candles,P(t,2.0,2.7),a1);[0,1,2].forEach(i=>blot(L.dry,470+i*70,962,8,.9*ss(seg(q12(t),2.6+i*.08,2.7+i*.08))*a1,0,1.6,i+9));
    if(t>3.5){mass(L.wet,sofaBase,.34*ss(seg(t,3.6,4.3))*am,8,7,[0,1260,0,1360,1,.5]);draw(sofaBack,P(t,3.7,4.5),am);
      drawSeq(slump,P(t,4.3,5.0),am);wash(L.wet,500,1100,30,.45*ss(seg(t,4.6,5.0))*am);
      drawSeq(tv,P(t,4.5,5.4),am*.9);wash(L.wet,890,966,60,.1*ss(seg(t,5.2,5.8))*am);
      title('every day',W/2,760,52,ss(seg(t,5.0,5.5))*am*fade(t,6.4,6.8),{italic:true,alpha:.7})}
    if(t>6.6){drawSeq(qm,P(t,6.7,7.3),am);blot(L.dry,518,912,12,ss(seg(t,7.3,7.4))*am*.95,0,1,3)}
  }
  // S2 8.9–21.0
  if(t>8.8&&t<21.7){const am=fade(t,20.9,21.6),a1=fade(t,14.2,14.7),a2=fade(t,16.9,17.4);
    title('IKIGAI',W/2,560,118,ss(seg(t,9.0,9.8))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,640,40,ss(seg(t,9.8,10.6))*a1,{italic:true,alpha:.75});
    if(t>14.4){draw(openEnso,P(t,14.6,15.8),a2);
      title('never fully retires',W/2,880,58,ss(seg(t,15.4,16.0))*a2,{italic:true,alpha:.88});
      title('the circle stays open',W/2,950,36,ss(seg(t,15.8,16.3))*a2,{italic:true,alpha:.6})}
    if(t>17.2){draw(hill,P(t,17.3,18.1),am);mass(L.wet,basket,.4*ss(seg(t,18.0,18.6))*am,5,3,[0,955,0,1040,1,.6]);
      drawSeq(elder,P(t,18.1,19.3),am);wash(L.wet,666,930,26,.45*ss(seg(t,18.7,19.1))*am);
      title('80  ·  90',W/2,600,96,ss(seg(t,17.6,18.2))*am,{track:6});
      if(t>19.7)steps.forEach(([x,y],i)=>blot(L.dry,x,y,7,.7*ss(seg(q12(t),19.8+i*.2,19.95+i*.2))*am,.3,.55,i+40));
      title('still busy',W/2,700,46,ss(seg(t,19.9,20.4))*am,{italic:true,alpha:.72})}
  }
  // S3 21.1–29.15
  if(t>21.0&&t<29.9){const am=fade(t,29.1,29.8);
    title('nanaji',W/2,620,72,ss(seg(t,21.2,21.8))*am,{italic:true,alpha:.85});
    small3.forEach(({x,l,s},i)=>{const t0=[22.6,25.0,26.2][i];draw(s,P(t,t0,t0+.7),am);title(l,x,1080,42,ss(seg(t,t0+.5,t0+.9))*am,{italic:true,alpha:.85})});
    vegLeaves.forEach(([x,y,r],i)=>blot(L.dry,x,y+10,17,.85*ss(seg(q12(t),23.3+i*.12,23.5+i*.12))*am,r,.45,i+20));
    drawSeq(slate,P(t,25.6,26.3),am);drawSeq(tally,P(t,26.8,27.5),am);
    title('small work  ·  big reason',W/2,1240,54,ss(seg(t,27.7,28.3))*am,{italic:true,alpha:.88});
  }
  // S4 29.3–42.25
  if(t>29.2&&t<43.0){const am=fade(t,42.2,42.9),a1=fade(t,37.4,37.9);
    if(t<30.9)title('a truth',W/2,800,72,ss(seg(t,29.4,29.9))*fade(t,30.4,30.8),{italic:true,alpha:.8});
    if(t>30.8){title('no word',W/2,720,96,ss(seg(t,31.0,31.6))*a1,{italic:true});
      title('for “retire”?',W/2,830,96,ss(seg(t,31.4,32.0))*a1,{italic:true});
      title('— says the book',W/2,920,38,ss(seg(t,32.2,32.7))*a1*fade(t,34.4,34.8),{italic:true,alpha:.6})}
    // stillness, then the dry stroke cuts across the claim
    if(t>=35.45){draw(slash,ss(seg(t,35.45,35.7)),a1);const k=seg(t,35.45,35.75);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10]}
    if(t>35.9)title('intai  ·  teinen',W/2,1080,64,ss(seg(t,35.9,36.5))*a1,{italic:true,alpha:.9});
    if(t>36.2)title('Japanese words for retiring',W/2,1150,36,ss(seg(t,36.3,36.8))*a1,{italic:true,alpha:.65});
    if(t>37.8){title('≈ 1 in 2',W/2,760,140,ss(seg(t,37.9,38.5))*am,{track:4});
      drawSeq(figs,P(t,38.4,39.6),am);wash(L.wet,440,1062,24,.45*ss(seg(t,38.8,39.2))*am);wash(L.wet,640,1062,24,.16*ss(seg(t,39.4,39.8))*am);
      title('aged 65–69 in Japan  ·  still working',W/2,880,38,ss(seg(t,38.6,39.2))*am,{italic:true,alpha:.72});
      title('Statistics Bureau of Japan, 2023',W/2,1340,30,ss(seg(t,40.2,40.7))*am,{italic:true,alpha:.55})}
  }
  // S5 42.4–47.85
  if(t>42.3&&t<48.5){const am=fade(t,47.8,48.4);
    drawSeq(slip,P(t,42.5,43.5),am*.85);
    title('write one thing',W/2,520,56,ss(seg(t,42.7,43.3))*am,{italic:true,alpha:.8});
    title('1',380,840,70,ss(seg(t,43.8,44.2))*am,{weight:600});draw(line1,P(t,44.0,45.0),am);
    title('after 60',W/2,960,52,ss(seg(t,44.6,45.2))*am,{italic:true,alpha:.85});
    title('even unpaid',W/2,1040,44,ss(seg(t,46.8,47.3))*am,{italic:true,alpha:.7});
  }
  // S6 48.0–56.0
  if(t>47.9){const am=1-ss(seg(t,55.0,55.9));
    draw(enso,P(t,48.1,49.5),am);
    title('a job ends',W/2,790,56,ss(seg(t,48.4,49.0))*am*fade(t,50.0,50.4),{italic:true,alpha:.8});
    title('life doesn’t',W/2,870,56,ss(seg(t,49.0,49.6))*am*fade(t,50.0,50.4),{italic:true,alpha:.8});
    if(t>50.4){title('rest',405,830,62,ss(seg(t,51.4,51.8))*am,{italic:true});title('or',540,830,40,ss(seg(t,51.8,52.1))*am,{italic:true,alpha:.6});title('work',670,830,62,ss(seg(t,52.0,52.4))*am,{italic:true})}
    if(t>=53.2){const k=seg(t,53.2,53.32);seal(752,1010,96,am*(k>0?1:0),7);if(t<53.4)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,49.0,49.6))*(1-ss(seg(t,55.1,55.8))));
}

function events(){const e=[];
  e.push({t:.4,type:'swell'},{t:.5,type:'pluck',k:0},{t:1.0,type:'pluck',k:2},{t:1.5,type:'brush'},{t:2.0,type:'harm',k:1},{t:3.6,type:'brush'},{t:4.3,type:'pluck',k:1},{t:4.5,type:'pluck',k:0},{t:6.7,type:'brush'},{t:7.3,type:'drop'});
  e.push({t:8.9,type:'shot'},{t:9.0,type:'pluck',k:4},{t:14.6,type:'brush'},{t:15.4,type:'harm',k:2},{t:17.3,type:'brush'},{t:18.1,type:'pluck',k:1},{t:19.8,type:'harm',k:0},{t:20.2,type:'harm',k:3});
  e.push({t:21.1,type:'shot'},{t:21.2,type:'pluck',k:3},{t:22.6,type:'pluck',k:0},{t:25.0,type:'pluck',k:1},{t:26.2,type:'pluck',k:2},{t:27.7,type:'harm',k:4});
  e.push({t:29.3,type:'shot'},{t:31.0,type:'drum'},{t:34.85,type:'silence',d:.6},{t:35.45,type:'slash'},{t:35.9,type:'pluck',k:3},{t:37.9,type:'drum'},{t:38.4,type:'harm',k:1});
  e.push({t:42.4,type:'shot'},{t:42.5,type:'brush'},{t:44.0,type:'pluck',k:3},{t:46.8,type:'harm',k:2});
  e.push({t:48.0,type:'shot'},{t:48.1,type:'brush'},{t:51.4,type:'pluck',k:0},{t:52.0,type:'pluck',k:2},{t:53.2,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
