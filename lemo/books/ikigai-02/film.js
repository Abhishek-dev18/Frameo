// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 02/12
// Topic: the authors went to Ogimi, a "village of longevity" in northern Okinawa, and talked with more than 100 elders.
// What they saw: friends, gardens, always some work. The catch: after fast food and lifestyle change, Okinawan men fell
// from 1st among Japan's prefectures (1985) to 26th (2000) — so habits, not the place, add the years.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Structure: "one circle = one idea".
// Shots: S1 hills + an old farmer with a hoe, "90", a question mark · S2 IKIGAI title, an island stroke, a dot "Ogimi",
//        100+ small blots (elders), "village of longevity" · S3 three friends under a tree, a rooftop pot, three small
//        circles friends/garden/work · S4 a big "1", stillness, a dry slash, "26" · S5 a phone, one line "1 daily thing"
//        · S6 one enso, "friends or work", the red seal (the only red), follow pill.
HEADER.ep='02';
(function(){
const DUR=58.5;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,qpts,circlePts,seal,title,inscription,followPill,TONE,L,clamp,lerp,seg,ss,eo,vnoise,W,H}=I;

const SUBS=[
 [0.56,'A small village in Japan'],
 [2.19,'where, even at 90,'],
 [4.18,'people still work in their fields every day.'],
 [6.45,'What’s their secret?'],
 [7.95,'For the book Ikigai, Héctor García and Francesc Miralles'],
 [11.94,'went to Ogimi, a village in Okinawa,'],
 [13.92,'and talked with more than 100 elders.'],
 [16.15,'It’s called the village of longevity.'],
 [18.73,'Think of that uncle in your colony'],
 [20.70,'who laughs with friends in the park every morning'],
 [23.44,'and tends his little rooftop garden.'],
 [25.83,'Ogimi showed the same thing:'],
 [27.42,'friends, a garden, and always some work.'],
 [30.33,'But know one truth too.'],
 [31.59,'After fast food and a new lifestyle,'],
 [34.07,'Okinawa’s men, once No. 1 in Japan,'],
 [37.64,'had slid to 26th by 2000.'],
 [39.60,'So it’s not the place. Habits add the years.'],
 [42.73,'So today, call an elder in your family'],
 [45.77,'and ask: what’s the one daily thing'],
 [49.63,'they never skip?'],
 [51.07,'A long life comes from small daily habits.'],
 [53.99,'Tell me in the comments:'],
 [54.98,'your secret: friends, or work?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(58.0);
SUB_END[3]=7.75;SUB_END[7]=18.5;SUB_END[12]=30.15;SUB_END[17]=42.5;SUB_END[20]=50.9;

// ---------- strokes (built once, fixed seeds) ----------
// S1: hills, field rows, farmer bent over a hoe, "90", question mark
const hills1=[[0,1120],[180,980],[330,1060],[520,930],[700,1050],[880,970],[1080,1040],[1080,1240],[0,1240]];
const rows=[0,1,2,3].map(i=>mk([[120+i*30,1290+i*40,.6],[540,1280+i*40,1],[960-i*30,1292+i*40,.5]],{w:7,tone:TONE.zhong,dry:.7,prof:'tip',seed:120+i}));
const SC=(pts,cx,cy,k)=>pts.map(([x,y,p])=>[cx+(x-cx)*k,cy+(y-cy)*k,p]);
const farmer=[mk(SC([[600,1270],[610,1200],[640,1140],[690,1110]],620,1300,1.7),{w:34,tone:TONE.jiao,dry:.22,prof:'brush',seed:131}), // bent back
              mk(SC([[612,1205],[590,1260],[575,1290]],620,1300,1.7),{w:16,tone:TONE.jiao,dry:.2,prof:'tip',seed:132}),            // leg
              mk(SC([[660,1140],[640,1190],[610,1240]],620,1300,1.7),{w:11,tone:TONE.jiao,dry:.2,prof:'tip',seed:133}),             // arms
              mk(SC([[560,1160],[600,1220],[640,1300]],620,1300,1.7),{w:9,tone:TONE.nong,dry:.3,prof:'even',seed:134}),             // hoe shaft
              mk(SC([[620,1300],[668,1296]],620,1300,1.7),{w:16,tone:TONE.jiao,dry:.2,prof:'press',seed:135})];                     // hoe blade
const ninety=[mk([[470,430],[420,400],[400,460],[450,500],[480,460],[478,420],[470,600]],{w:24,tone:TONE.jiao,dry:.3,prof:'brush',seed:141}),
              mk(circlePts(610,500,80,-1.6,6.0,36,5),{w:22,tone:TONE.jiao,dry:.35,prof:'enso',seed:142})];
const qm=[mk([[810,640],[860,600],[905,630],[895,690],[850,725],[848,780]],{w:22,tone:TONE.jiao,dry:.3,prof:'brush',seed:151})];
// S2: island stroke, Ogimi dot, 100+ blots
const island=mk([[300,1320,.4],[380,1200,.9],[470,1080,1],[560,980,1],[650,900,.8],[720,860,.4]],{w:60,tone:TONE.zhong,dry:.35,wet:.45,prof:'tip',seed:201});
const elders=[];{const R=I.mulberry(77);for(let i=0;i<110;i++){const c=i%11,r=Math.floor(i/11);elders.push([200+c*68+(R()-.5)*22,760+r*62+(R()-.5)*18,7+R()*5,R()*3])}}
// S3: three friends under a tree, rooftop pot + plant, three small circles
const tree=[mk([[330,1250],[320,1100],[340,960],[330,880]],{w:30,tone:TONE.nong,dry:.4,prof:'nail',seed:301}),
            mk([[334,980],[420,920],[500,900]],{w:12,tone:TONE.nong,dry:.4,prof:'tip',seed:302}),
            mk([[328,1030],[240,980],[190,960]],{w:10,tone:TONE.nong,dry:.4,prof:'tip',seed:303})];
const canopy=[[300,850,70],[400,880,60],[230,920,55],[480,900,50],[350,800,55]];
const friends=[0,1,2].map(i=>{const x=560+i*130,y=1250;return [mk([[x,y],[x+4,y-80],[x,y-140]],{w:20,tone:TONE.jiao,dry:.2,prof:'tip',seed:310+i*3}),
              mk([[x+2,y-110],[x+(i===1?-40:40),y-150]],{w:6,tone:TONE.jiao,dry:.2,prof:'tip',seed:311+i*3})]}).flat();
const heads=[0,1,2].map(i=>[560+i*130,1250-172]);
const ground=mk([[120,1262,.5],[540,1255,1],[960,1266,.5]],{w:10,tone:TONE.zhong,dry:.6,prof:'even',seed:320});
const pot=[[460,1240],[620,1240],[600,1340],[480,1340]];
const roof=mk([[200,1345,.6],[540,1350,1],[880,1342,.6]],{w:14,tone:TONE.nong,dry:.5,prof:'even',seed:330});
const stems=[mk([[540,1240],[536,1140],[550,1050]],{w:7,tone:TONE.nong,dry:.3,prof:'tip',seed:331}),
             mk([[540,1190],[500,1130],[480,1090]],{w:5,tone:TONE.nong,dry:.3,prof:'tip',seed:332}),
             mk([[542,1170],[590,1110],[612,1072]],{w:5,tone:TONE.nong,dry:.3,prof:'tip',seed:333})];
const leaves=[[550,1045,-.4],[478,1082,.6],[616,1064,-.9],[520,1110,.9],[572,1120,-.5],[560,1000,0],[500,1050,.4],[600,1035,-.7]];
const small3=[[260,'friends'],[540,'garden'],[820,'work']].map(([x,l],i)=>({x,l,s:mk(circlePts(x,820,110,-1.7+i*.8,5.8,36,i*5+3),{w:15,tone:TONE.nong,dry:.42,wet:.2,prof:'enso',seed:340+i})}));
// S4: big "1", slash, "26"
const one=[mk([[470,560],[540,470],[548,1000]],{w:48,tone:TONE.jiao,dry:.25,prof:'nail',seed:401}),mk([[440,1000],[660,996]],{w:26,tone:TONE.jiao,dry:.3,prof:'press',seed:402})];
const slash=mk([[180,1150,.6],[540,760,1],[930,380,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
// S5: phone + one line
const phone=[mk([[420,560],[660,556]],{w:9,tone:TONE.nong,dry:.4,prof:'even',seed:601}),mk([[660,556],[668,1020]],{w:9,tone:TONE.nong,dry:.4,prof:'even',seed:602}),
             mk([[668,1020],[414,1026]],{w:9,tone:TONE.nong,dry:.4,prof:'even',seed:603}),mk([[414,1026],[420,560]],{w:9,tone:TONE.nong,dry:.4,prof:'even',seed:604})];
const waveL=[0,1,2].map(i=>mk(circlePts(540,780,60+i*45,-.7,1.4,10,i+40),{w:6,tone:TONE.dan,dry:.5,prof:'tip',seed:610+i}));
const line1=mk([[330,1250,.8],[540,1244,1],[750,1252,.6]],{w:22,tone:TONE.nong,dry:.48,prof:'brush',seed:620});
// S6: enso
const enso=mk(circlePts(540,820,300,-1.75,5.95,56,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–7.75
  if(t<8.6){const am=fade(t,7.7,8.5);
    mass(L.wet,hills1,.16*ss(seg(t,.4,1.4))*am,10,2,[0,930,0,1240,1,.1]);
    drawSeq(rows,P(t,1.0,2.2),am*.8);
    drawSeq(farmer,P(t,2.0,3.4),am);wash(L.wet,756,958,40,.4*ss(seg(t,2.6,3.0))*am);
    drawSeq(ninety,P(t,2.3,3.5),am);
    title('years old · still farming',W/2,700,44,ss(seg(t,4.2,4.8))*am*(1-ss(seg(t,6.3,6.6))),{italic:true,alpha:.75});
    drawSeq(qm,P(t,6.5,7.1),am);blot(L.dry,848,838,13,ss(seg(t,7.1,7.2))*am*.95,0,1,3);
  }
  // S2 7.9–18.5
  if(t>7.8&&t<19.2){const am=fade(t,18.4,19.1),a1=fade(t,11.6,12.3),a2=fade(t,15.9,16.4);
    title('IKIGAI',W/2,520,118,ss(seg(t,8.0,8.8))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,600,40,ss(seg(t,8.8,9.6))*a1,{italic:true,alpha:.75});
    // island + Ogimi near its north tip
    const aI=fade(t,13.6,14.1);draw(island,P(t,11.8,13.0),aI*.9);
    if(t>12.6){blot(L.dry,640,915,14,ss(seg(t,12.6,12.75))*aI,0,1,5);
      title('Ogimi',740,930,60,ss(seg(t,12.7,13.2))*aI,{italic:true,align:'left',alpha:.85});
      title('northern Okinawa',740,980,36,ss(seg(t,13.0,13.5))*aI,{italic:true,align:'left',alpha:.65})}
    // more than 100 elders: small blots, painted on twos
    if(t>14.0){const k=seg(q12(t),14.0,15.8);elders.forEach(([x,y,r,rot],i)=>{if(i/elders.length<k)blot(L.dry,x,y-140,r,.8*a2,rot,1.2,i)});
      title('100+',W/2,500,120,ss(seg(t,14.2,14.8))*a2,{track:8})}
    if(t>16.0){title('village of longevity',W/2,820,78,ss(seg(t,16.2,16.9))*am,{italic:true,alpha:.88});
      wash(L.wet,W/2,1060,120,.12*ss(seg(t,16.4,17.4))*am)}
  }
  // S3 18.6–30.15
  if(t>18.5&&t<30.9){const am=fade(t,30.1,30.8),a1=fade(t,23.2,23.8),a2=fade(t,25.7,26.3);
    draw(ground,P(t,18.7,19.3),a1);drawSeq(tree,P(t,18.9,20.0),a1);
    canopy.forEach(([x,y,r],i)=>blot(L.wet,x,y,r,.28*ss(seg(q12(t),19.6+i*.15,19.9+i*.15))*a1,i,.8,60+i));
    drawSeq(friends,P(t,20.6,22.0),a1);heads.forEach(([x,y],i)=>wash(L.wet,x,y,26,.42*ss(seg(t,21.0+i*.3,21.4+i*.3))*a1));
    // laughter: tiny dry ticks above the heads
    if(t>21.8)heads.forEach(([x,y],i)=>draw(mk([[x-16,y-46],[x,y-60],[x+16,y-46]],{w:4,tone:TONE.dan,dry:.5,prof:'tip',seed:370+i}),P(t,21.8+i*.2,22.2+i*.2),a1));
    if(t>23.3){draw(roof,P(t,23.4,24.0),a2);mass(L.wet,pot,.42*ss(seg(t,23.6,24.3))*a2,6,6,[0,1240,0,1340,1,.6]);drawSeq(stems,P(t,24.0,24.9),a2);
      leaves.forEach(([x,y,r],i)=>blot(L.dry,x,y,16,.85*ss(seg(q12(t),24.5+i*.1,24.7+i*.1))*a2,r,.45,i+20))}
    if(t>25.9)small3.forEach(({x,l,s},i)=>{const t0=26.0+i*.75;draw(s,P(t,t0,t0+.7),am);title(l,x,835,44,ss(seg(t,t0+.5,t0+.9))*am,{italic:true,alpha:.85})});
  }
  // S4 30.3–42.5
  if(t>30.2&&t<43.2){const am=fade(t,42.4,43.1),a1=fade(t,37.2,37.8);
    if(t<31.6)title('a truth',W/2,800,72,ss(seg(t,30.4,30.9))*fade(t,31.2,31.6),{italic:true,alpha:.8});
    if(t>31.6){mass(L.wet,[[380,1180],[700,1180],[660,1290],[420,1290]],.3*ss(seg(t,31.7,32.4))*fade(t,33.6,34.1),6,9,[0,1180,0,1290,.7,1]);
      title('fast food · cars · a new lifestyle',W/2,1120,42,ss(seg(t,32.0,32.6))*fade(t,33.6,34.1),{italic:true,alpha:.75})}
    drawSeq(one,P(t,34.2,35.0),a1);
    title('1985 · No. 1 in Japan',W/2,1120,46,ss(seg(t,35.0,35.5))*a1,{italic:true,alpha:.8});
    // stillness, then the dry stroke cuts across
    if(t>=37.05){draw(slash,ss(seg(t,37.05,37.3)),a1);const k=seg(t,37.05,37.35);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10]}
    if(t>37.6){title('26th',W/2,800,170,ss(seg(t,37.7,38.3))*am,{track:6});
      title('Okinawan men · 2000 · among 47 prefectures',W/2,900,38,ss(seg(t,38.1,38.7))*am*fade(t,39.5,39.9),{italic:true,alpha:.72});
      title('habits  >  place',W/2,1060,64,ss(seg(t,40.0,40.6))*am,{italic:true,alpha:.88})}
  }
  // S5 42.6–50.9
  if(t>42.5&&t<51.6){const am=fade(t,50.8,51.5);
    drawSeq(phone,P(t,42.8,43.8),am*.85);wash(L.wet,540,960,14,.4*ss(seg(t,43.6,44.0))*am);
    drawSeq(waveL,P(t,44.0,45.0),am);
    title('call an elder',W/2,500,56,ss(seg(t,43.2,43.8))*am,{italic:true,alpha:.8});
    title('1',300,1270,70,ss(seg(t,46.4,46.8))*am,{weight:600});draw(line1,P(t,46.6,47.6),am);
    title('daily thing they never skip',W/2,1180,44,ss(seg(t,47.4,48.0))*am,{italic:true,alpha:.78});
  }
  // S6 51.0–58.5
  if(t>50.9){const am=1-ss(seg(t,57.5,58.4));
    draw(enso,P(t,51.1,52.5),am);
    title('small daily habits',W/2,830,54,ss(seg(t,52.4,53.0))*am*fade(t,54.6,55.0),{italic:true,alpha:.8});
    if(t>55.0){title('friends',400,830,60,ss(seg(t,55.0,55.4))*am,{italic:true});title('or',540,830,40,ss(seg(t,55.4,55.7))*am,{italic:true,alpha:.6});title('work',665,830,60,ss(seg(t,55.6,56.0))*am,{italic:true})}
    if(t>=56.2){const k=seg(t,56.2,56.32);seal(752,1010,96,am*(k>0?1:0),7);if(t<56.4)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,51.5,52.1))*(1-ss(seg(t,57.6,58.3))));
}

function events(){const e=[];
  e.push({t:.4,type:'swell'},{t:1.0,type:'brush'},{t:2.0,type:'pluck',k:0},{t:2.3,type:'pluck',k:2},{t:3.0,type:'pluck',k:3},{t:4.2,type:'harm',k:1},{t:6.5,type:'brush'},{t:7.1,type:'drop'});
  e.push({t:7.95,type:'shot'},{t:8.0,type:'pluck',k:4},{t:11.8,type:'brush'},{t:12.6,type:'drop'},{t:14.0,type:'harm',k:0},{t:14.6,type:'harm',k:2},{t:15.2,type:'harm',k:4},{t:16.2,type:'pluck',k:1});
  e.push({t:18.7,type:'shot'},{t:18.9,type:'pluck',k:0},{t:20.6,type:'pluck',k:2},{t:21.8,type:'harm',k:3},{t:23.4,type:'brush'},{t:24.5,type:'harm',k:1},{t:26.0,type:'pluck',k:0},{t:26.75,type:'pluck',k:1},{t:27.5,type:'pluck',k:2});
  e.push({t:30.3,type:'shot'},{t:31.7,type:'brush'},{t:34.2,type:'drum'},{t:36.4,type:'silence',d:.6},{t:37.05,type:'slash'},{t:37.7,type:'drum'},{t:40.0,type:'harm',k:4});
  e.push({t:42.7,type:'shot'},{t:42.8,type:'brush'},{t:44.0,type:'harm',k:2},{t:46.6,type:'pluck',k:3});
  e.push({t:51.0,type:'shot'},{t:51.1,type:'brush'},{t:55.0,type:'pluck',k:0},{t:55.6,type:'pluck',k:2},{t:56.2,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
