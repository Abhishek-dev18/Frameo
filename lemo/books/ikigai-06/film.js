// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 06/12
// Topic: "a long life: an active mind, less stress, good sleep". The book's anti-aging ideas: give the brain something
// new (new things build new connections); a little stress is fine, constant stress ages the body; sleep makes melatonin,
// which the book says starts falling after about 30. Honest catch: calling melatonin "anti-aging" is the book's claim,
// not proof, and a pill is no shortcut; what the science does say: adults need 7+ hours of sleep (CDC).
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Structure: "one circle = one idea".
// Shots: S1 2 am: a moon, a figure lying on a mat lit by a small phone, tension scribbles, "why so tired?" · S2 IKIGAI title,
//        three small ensos: active mind / less stress / good sleep · S3 a road that branches (something new: song, route,
//        recipe), a gentle wave vs a heavy dark mass (a little stress vs always), a moon + "melatonin, drops after 30"
//        · S4 "anti-aging?", a pill, stillness, a dry slash through "a shortcut?", "7+ hours" · S5 tonight: the phone
//        set far away, "30 min before bed", tomorrow one new thing · S6 enso with three dots inside + the red seal, pill.
HEADER.ep='06';
(function(){
const DUR=58.6;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.06,'Reels till 2 am,'],
 [1.74,'the same routine all day,'],
 [3.11,'and tension over everything.'],
 [4.70,'Then you wonder: why am I so tired already?'],
 [6.64,'In the book Ikigai,'],
 [7.69,'Héctor García and Francesc Miralles'],
 [10.25,'name three companions of a long life:'],
 [12.19,'an active mind,'],
 [13.21,'less stress,'],
 [14.14,'and good sleep.'],
 [15.13,'Give your brain something new every day.'],
 [16.97,'A new song, a new route, a new recipe.'],
 [19.84,'The book says'],
 [20.90,'a little stress is fine,'],
 [22.33,'but constant stress'],
 [23.84,'makes the body age faster.'],
 [25.71,'And in sleep your body makes melatonin,'],
 [27.83,'which, per the book,'],
 [29.23,'starts to drop after 30.'],
 [31.23,'But let’s be clear.'],
 [32.37,'Calling melatonin anti-aging'],
 [33.56,'is the book’s claim,'],
 [34.87,'not hard proof.'],
 [35.93,'Its pill is no shortcut.'],
 [37.22,'Science only says this:'],
 [38.84,'adults need 7 hours of sleep'],
 [40.33,'or more, every night.'],
 [43.50,'So tonight,'],
 [45.05,'half an hour before bed,'],
 [46.42,'phone away.'],
 [47.23,'And tomorrow, learn one small new thing.'],
 [49.70,'Mind awake,'],
 [50.74,'heart light,'],
 [51.73,'sleep full.'],
 [52.75,'Tell me in the comments:'],
 [53.79,'what do you lack,'],
 [55.31,'sleep, or stress?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(58.0);
SUB_END[3]=6.5;SUB_END[9]=15.0;SUB_END[18]=31.1;SUB_END[26]=43.35;SUB_END[30]=49.55;

const ell=(cx,cy,rx,ry,a0,sw,n)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+sw*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return o};
const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a)}

// ---------- strokes (built once, fixed seeds) ----------
// S1: a mat, a lying figure, a small phone, tension scribbles
const mat=mk([[220,1180,.6],[540,1190,1],[860,1180,.6]],{w:14,tone:TONE.zhong,dry:.5,prof:'brush',seed:101});
const lying=[[300,1160],[330,1110],[520,1095],[720,1105],[760,1160]];
const phone=[mk([[600,1010],[600,1070],[640,1070],[640,1010],[600,1010]],{w:7,tone:TONE.jiao,dry:.2,prof:'tip',seed:111})];
const scrib=[0,1,2].map(i=>{const x=330+i*40,y=900-i*20,o=[];for(let k=0;k<=18;k++){const u=k/18;o.push([x+u*80+Math.sin(u*28+i)*14,y+Math.cos(u*31+i)*16-u*10])}return mk(o,{w:5,tone:TONE.nong,dry:.35,prof:'tip',seed:120+i})});
// S2: three small ensos
const triX=[250,540,830];
const tri=triX.map((x,i)=>mk(circlePts(x,900,115,-1.9,5.9,36,21+i),{w:20,tone:TONE.jiao,dry:.5,wet:.15,prof:'enso',seed:201+i,nb:40}));
// S3a: a road that branches
const road=mk([[540,1420,.5],[545,1180,.9],[540,960,1]],{w:22,tone:TONE.nong,dry:.45,prof:'brush',seed:301});
const forks=[mk([[540,960,1],[430,830,.8],[330,740,.4]],{w:16,tone:TONE.zhong,dry:.55,prof:'tip',seed:302}),
             mk([[540,960,1],[560,830,.8],[545,720,.4]],{w:16,tone:TONE.zhong,dry:.55,prof:'tip',seed:303}),
             mk([[540,960,1],[660,840,.8],[760,760,.4]],{w:16,tone:TONE.zhong,dry:.55,prof:'tip',seed:304})];
// S3b: gentle wave (a little stress) vs heavy mass (always)
const gentle=mk(Array.from({length:24},(_,k)=>{const u=k/23;return [150+u*320,1000+Math.sin(u*9)*22,1]}),{w:10,tone:TONE.zhong,dry:.4,prof:'tip',seed:311});
const heavy=[[620,1150],[660,930],[720,860],[800,900],[860,820],[930,1150]];
// S3c: moon
const moon=mk(circlePts(540,860,120,-1.2,4.4,30,41),{w:26,tone:TONE.jiao,dry:.45,wet:.2,prof:'enso',seed:321,nb:44});
const dropLine=mk([[300,1180,.9],[540,1230,.8],[780,1320,.5]],{w:9,tone:TONE.zhong,dry:.5,prof:'tip',seed:322});
// S4: pill + slash
const pill=mk(ell(540,960,150,62,-1.9,6.0,40),{w:14,tone:TONE.nong,dry:.35,prof:'enso',seed:401});
const pillMid=mk([[540,902],[540,1018]],{w:6,tone:TONE.zhong,dry:.3,prof:'tip',seed:402});
const slash=mk([[260,1100,.6],[540,900,1],[830,700,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
// S5: phone far away, a line
const phone2=[mk([[820,760],[820,860],[880,860],[880,760],[820,760]],{w:7,tone:TONE.jiao,dry:.2,prof:'tip',seed:511})];
const away=mk([[330,900,.4],[560,860,1],[780,820,.5]],{w:10,tone:TONE.zhong,dry:.6,prof:'tip',seed:512});
const ensoEnd=mk(circlePts(540,820,290,-1.9,5.9,52,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–6.5 2 am
  if(t<7.2){const am=fade(t,6.4,7.0);
    wash(L.wet,820,440,70,.16*ss(seg(t,.1,.7))*am);
    title('2 am',W/2,560,72,ss(seg(t,.2,.7))*am,{italic:true,alpha:.8});
    draw(mat,P(t,.4,1.0),am);
    mass(L.wet,lying,.34*ss(seg(q12(t),.7,1.3))*am,6,51,[0,1095,0,1160,1,.5]);
    wash(L.wet,270,1120,32,.6*ss(seg(q12(t),1.0,1.4))*am);
    drawSeq(phone,P(t,1.2,1.6),am);wash(L.wet,620,1040,60,.06*ss(seg(t,1.5,1.9))*am);
    title('the same routine',W/2,660,40,ss(seg(t,1.8,2.3))*am*fade(t,3.0,3.3),{italic:true,alpha:.6});
    drawSeq(scrib,P(t,3.2,4.0),am);
    if(t>3.2)title('tension',W/2,660,44,ss(seg(t,3.3,3.7))*am*fade(t,4.6,4.9),{italic:true,alpha:.7});
    if(t>4.7)title('why so tired?',W/2,660,58,ss(seg(t,4.8,5.3))*am,{italic:true,alpha:.9});
  }
  // S2 6.64–15.0 title, three ensos
  if(t>6.5&&t<15.7){const am=fade(t,14.9,15.6);
    title('IKIGAI',W/2,520,118,ss(seg(t,6.7,7.5))*am,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,600,40,ss(seg(t,7.7,8.5))*am,{italic:true,alpha:.75});
    title('three companions of a long life',W/2,690,40,ss(seg(t,10.3,10.9))*am,{italic:true,alpha:.65});
    const lab=['active mind','less stress','good sleep'],t0=[12.2,13.2,14.15];
    tri.forEach((s,i)=>{draw(s,P(t,t0[i]-.1,t0[i]+.6),am);title(lab[i],triX[i],1080,36,ss(seg(t,t0[i],t0[i]+.4))*am,{italic:true,alpha:.85})});
  }
  // S3 15.13–31.1 new things · stress · sleep
  if(t>15.0&&t<31.8){
    const aA=fade(t,19.5,19.9),aB=fade(t,25.3,25.7),aC=fade(t,31.0,31.7);
    if(t<20){title('something new',W/2,520,64,ss(seg(t,15.2,15.7))*aA,{italic:true,alpha:.85});
      draw(road,P(t,15.3,16.0),aA);drawSeq(forks,P(t,16.9,18.2),aA);
      ['song','route','recipe'].forEach((s,i)=>title(s,[300,545,800][i],[690,670,710][i],40,ss(seg(t,17.1+i*.6,17.5+i*.6))*aA,{italic:true,alpha:.8}));
      title('new connections',W/2,1510-60,36,ss(seg(t,18.6,19.0))*aA,{italic:true,alpha:.6})}
    if(t>19.7&&t<26){title('per the book',W/2,520,40,ss(seg(t,19.85,20.3))*aB,{italic:true,alpha:.65});
      draw(gentle,P(t,20.9,21.6),aB);title('a little: fine',310,1120,38,ss(seg(t,21.2,21.6))*aB,{italic:true,alpha:.8});
      if(t>22.3){mass(L.wet,heavy,.5*ss(seg(q12(t),22.4,23.2))*aB,8,61,[0,820,0,1150,1,.55]);
        title('always',775,1230,44,ss(seg(t,22.5,22.9))*aB,{italic:true,alpha:.85})}
      if(t>23.8)title('ages the body faster',W/2,1340,46,ss(seg(t,23.9,24.4))*aB,{italic:true,alpha:.9})}
    if(t>25.5){title('sleep',W/2,520,64,ss(seg(t,25.7,26.2))*aC,{italic:true,alpha:.85});
      draw(moon,P(t,25.7,26.6),aC);
      title('melatonin',W/2,1090,64,ss(seg(t,26.6,27.2))*aC,{italic:true});
      if(t>29.2){draw(dropLine,P(t,29.3,30.2),aC);title('after 30  ↓',780,1390,44,ss(seg(t,29.4,29.9))*aC,{italic:true,alpha:.85});
        title('(the book’s claim)',W/2,1470-20,30,ss(seg(t,29.9,30.3))*aC,{italic:true,alpha:.55})}}
  }
  // S4 31.23–43.35 the catch
  if(t>31.1&&t<44.0){const am=fade(t,43.3,43.9),a1=fade(t,37.0,37.4);
    title('let’s be clear',W/2,520,52,ss(seg(t,31.3,31.8))*a1,{italic:true,alpha:.7});
    title('anti-aging?',W/2,700,72,ss(seg(t,32.4,32.9))*a1,{italic:true,alpha:.9});
    draw(pill,P(t,33.0,33.7),a1);draw(pillMid,P(t,33.6,33.8),a1);
    title('the book’s claim',W/2,1140,44,ss(seg(t,33.6,34.0))*a1,{italic:true,alpha:.75});
    title('not proof',W/2,1220,52,ss(seg(t,34.9,35.3))*a1,{italic:true,alpha:.9});
    if(t>35.9&&t<37.5){title('a shortcut?',W/2,820,60,ss(seg(t,35.95,36.3))*a1,{italic:true})}
    // stillness, then the dry stroke cuts across the pill
    if(t>=36.35&&t<37.6){draw(slash,ss(seg(t,36.35,36.6)),a1);const k=seg(t,36.35,36.65);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10]}
    if(t>37.2){title('what the science says',W/2,560,46,ss(seg(t,37.3,37.8))*am,{italic:true,alpha:.7});
      title('7+',W/2,900,200,ss(seg(t,38.9,39.5))*am,{track:4});
      title('hours of sleep, adults',W/2,1040,46,ss(seg(t,39.2,39.7))*am,{italic:true,alpha:.8});
      title('every night',W/2,1110,40,ss(seg(t,40.4,40.9))*am,{italic:true,alpha:.65});
      title('CDC',W/2,1200,30,ss(seg(t,40.9,41.3))*am,{alpha:.5,track:6})}
  }
  // S5 43.50–49.55 tonight + tomorrow
  if(t>43.4&&t<50.2){const am=fade(t,49.5,50.1);
    title('tonight',W/2,560,64,ss(seg(t,43.6,44.1))*am,{italic:true,alpha:.85});
    person(300,880,1.0,ss(seg(q12(t),43.8,44.4))*am,131);
    title('30 min before bed',W/2,1140,44,ss(seg(t,45.1,45.6))*am,{italic:true,alpha:.8});
    draw(away,P(t,46.4,46.9),am);drawSeq(phone2,P(t,46.8,47.1),am);
    title('phone away',850,940,38,ss(seg(t,46.6,47.0))*am,{italic:true,alpha:.8});
    if(t>47.2){blot(L.dry,W/2,1270,12,.9*ss(seg(t,47.9,48.0))*am,0,1,141);
      title('tomorrow: one small new thing',W/2,1360,44,ss(seg(t,47.6,48.1))*am,{italic:true,alpha:.9})}
  }
  // S6 49.70–58.6 enso with three dots + seal
  if(t>49.5){const am=1-ss(seg(t,57.9,58.5));
    draw(ensoEnd,P(t,49.7,50.9),am);
    [[420,830],[540,830],[660,830]].forEach(([x,y],i)=>wash(L.wet,x,y,30,.6*ss(seg(q12(t),[49.8,50.8,51.8][i],[50.1,51.1,52.1][i]))*am));
    title('mind awake  ·  heart light  ·  sleep full',W/2,1220,40,ss(seg(t,50.0,51.9))*am*fade(t,53.6,54.0),{italic:true,alpha:.85});
    if(t>53.6){title('sleep',420,1260,54,ss(seg(t,54.0,54.4))*am,{italic:true});title('or',560,1260,40,ss(seg(t,55.3,55.6))*am,{italic:true,alpha:.6});title('stress',700,1260,54,ss(seg(t,55.5,55.9))*am,{italic:true})}
    if(t>=52.8){const k=seg(t,52.8,52.92);seal(790,1050,96,am*(k>0?1:0),7);if(t<53.0)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,52.4,53.0))*(1-ss(seg(t,57.9,58.4))));
}

function events(){const e=[];
  e.push({t:.2,type:'swell'},{t:.4,type:'brush'},{t:1.2,type:'pluck',k:0},{t:3.2,type:'brush'},{t:4.8,type:'pluck',k:3});
  e.push({t:6.64,type:'shot'},{t:6.7,type:'pluck',k:4},{t:10.3,type:'harm',k:2},{t:12.1,type:'pluck',k:0},{t:13.1,type:'pluck',k:2},{t:14.05,type:'pluck',k:4});
  e.push({t:15.13,type:'shot'},{t:15.3,type:'brush'},{t:16.9,type:'pluck',k:1},{t:17.5,type:'pluck',k:3},{t:18.1,type:'pluck',k:4},{t:20.9,type:'harm',k:1},{t:22.4,type:'drum'},{t:23.9,type:'drum'},{t:25.7,type:'brush'},{t:26.6,type:'harm',k:3},{t:29.3,type:'drop'});
  e.push({t:31.23,type:'shot'},{t:32.4,type:'pluck',k:2},{t:33.0,type:'brush'},{t:34.9,type:'harm',k:0},{t:35.6,type:'silence',d:.7},{t:36.35,type:'slash'},{t:38.9,type:'drum'},{t:40.4,type:'pluck',k:1});
  e.push({t:43.50,type:'shot'},{t:43.8,type:'pluck',k:1},{t:46.4,type:'brush'},{t:47.9,type:'drop'},{t:48.0,type:'harm',k:2});
  e.push({t:49.70,type:'shot'},{t:49.7,type:'brush'},{t:49.8,type:'pluck',k:0},{t:50.8,type:'pluck',k:2},{t:51.8,type:'pluck',k:4},{t:52.8,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
