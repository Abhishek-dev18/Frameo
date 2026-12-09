// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 10/12
// Topic: "Light movement: radio taiso, yoga, tai chi". The book's point: Ogimi's long-lived people don't go to gyms;
// they move gently every day (garden, walk, radio taiso for 5–10 minutes). Radio taiso has aired since 1928 (NHK, 6:30 am).
// The book also gives yoga and tai chi (yoga came from India). Honest catch: the book's sitting numbers aren't solid, but
// WHO: any activity beats none; aim for at least 150 min a week. Action: hourly alarm, stand, 5 minutes stretch or walk.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Motif: "one circle = one idea".
// Shots: S1 a heavy dumbbell, sweat drops ("heavy gym?") · S2 IKIGAI, authors, Ogimi hills, a figure tending a garden,
//        "no gym" · S3 a radio box with an enso speaker, a figure with arms raised, "yoga · tai chi", a chai cup
//        · S4 seven blots = every day, a chair and a seated figure, stillness, a dry flying-white stroke ("numbers: not solid"),
//        "WHO: some > none", "150 min / week" · S5 an enso clock, figure standing, "5 min" · S6 enso, a walking path, the red seal.
// Voice starts 0.5 s in (mix.py VO=0.5), so every cue below is tighten.py time + 0.5.
HEADER.ep='10';
(function(){
const DUR=60.6, O=.5;
const I=window.INK, {wash,mk,draw,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const RAW=[
 [0.06,'Took a gym membership,'],
 [1.418,'went for three days,'],
 [2.394,'then stopped.'],
 [3.257,'Because exercise means'],
 [4.537,'sweat and pain.'],
 [5.658,'But for a long life,'],
 [7.121,'do you really need a heavy gym?'],
 [8.318,'In the book Ikigai, Héctor García and Francesc Miralles say:'],
 [12.531,'Ogimi’s long-lived people don’t go to the gym.'],
 [15.376,'They move gently, every day:'],
 [17.017,'the garden, a walk, and Japan’s radio taiso,'],
 [20.144,'just five to ten minutes.'],
 [21.631,'Radio taiso has been on the radio since 1928,'],
 [24.599,'on NHK at 6:30 in the morning.'],
 [26.402,'The book also suggests yoga and tai chi,'],
 [28.524,'and yoga went from here, India.'],
 [30.502,'Your version: five minutes of stretching before chai.'],
 [33.097,'The point isn’t intensity,'],
 [34.549,'it’s moving every day.'],
 [35.701,'The book says sitting for long slows the body down,'],
 [39.274,'but some of its numbers aren’t solid.'],
 [40.877,'WHO says it too: a little movement beats none.'],
 [44.264,'The target:'],
 [45.064,'at least 150 minutes a week.'],
 [47.361,'Today, set one alarm:'],
 [49.149,'every hour, stand up,'],
 [50.247,'and for five minutes stretch'],
 [52.136,'or walk.'],
 [53.063,'Not sweat,'],
 [54.133,'just gentle movement, every day.'],
 [55.761,'Tell me in the comments: are you the gym type,'],
 [57.945,'or the walk type?'],
];
const SUBS=RAW.map(([t,s])=>[t+O,s]);
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(59.8);
// part ends (hold lines across part gaps)
SUB_END[6]=8.6+O;SUB_END[11]=21.41+O+.15;SUB_END[16]=32.88+O+.15;SUB_END[23]=47.14+O+.15;SUB_END[27]=52.84+O+.15;

const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed,tone=1){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a*tone,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a*tone)}

// ---------- strokes (built once, fixed seeds) ----------
// S1: dumbbell
const bar=mk([[340,900,.6],[540,896,1],[740,902,.6]],{w:16,tone:TONE.jiao,dry:.45,prof:'brush',seed:1001});
// S2: hills of Ogimi, a hoe, plant stems
const hills=mk([[100,1150,.4],[330,980,1],[520,1060,.7],[760,940,.9],[980,1150,.4]],{w:20,tone:TONE.nong,dry:.55,wet:.15,prof:'brush',seed:1011,nb:44});
const hoe=mk([[600,1010,.6],[700,1160,1]],{w:7,tone:TONE.jiao,dry:.5,prof:'tip',seed:1012});
const stems=[0,1,2].map(i=>mk([[320+i*70,1260,.4],[322+i*70,1205,.8]],{w:6,tone:TONE.zhong,dry:.6,prof:'tip',seed:1013+i}));
// S3: radio, raised arms, chai cup
const radio=mk([[310,820,.6],[770,820,.9],[770,1080,.8],[310,1080,.6],[310,820,.6]],{w:10,tone:TONE.nong,dry:.5,prof:'tip',seed:1021});
const aerial=mk([[700,820,.5],[780,700,.8]],{w:6,tone:TONE.zhong,dry:.6,prof:'tip',seed:1022});
const speaker=mk(circlePts(430,950,80,-1.9,5.9,30,41),{w:14,tone:TONE.jiao,dry:.5,prof:'enso',seed:1023,nb:30});
const armL=mk([[520,930,.6],[455,840,.9],[430,760,.5]],{w:9,tone:TONE.nong,dry:.5,prof:'tip',seed:1024});
const armR=mk([[560,930,.6],[625,840,.9],[650,760,.5]],{w:9,tone:TONE.nong,dry:.5,prof:'tip',seed:1025});
const cup=mk([[440,980,.6],[455,1110,1],[625,1110,1],[640,980,.6]],{w:16,tone:TONE.jiao,dry:.45,prof:'brush',seed:1026});
const handle=mk(circlePts(660,1035,42,-1.3,1.6,14,42),{w:9,tone:TONE.nong,dry:.5,prof:'tip',seed:1027});
const steam=[0,1].map(i=>mk([[505+i*70,950,.3],[520+i*70,890,.7],[500+i*70,830,.3]],{w:6,tone:TONE.dan,dry:.7,prof:'tip',seed:1028+i}));
// S4: chair, dry slash
const chair=mk([[640,860,.6],[640,1060,1],[480,1060,.9],[480,1210,.5]],{w:12,tone:TONE.zhong,dry:.5,prof:'tip',seed:1031});
const chairLeg=mk([[640,1060,.6],[640,1210,.5]],{w:10,tone:TONE.zhong,dry:.55,prof:'tip',seed:1032});
const slash=mk([[140,1000,.5],[420,960,1],[700,985,.9],[940,940,.6]],{w:52,tone:TONE.jiao,dry:.85,prof:'nail',seed:1041,nb:56});
// S5: enso clock
const ensoClock=mk(circlePts(540,860,200,-1.9,5.9,44,97),{w:30,tone:TONE.jiao,dry:.5,wet:.15,prof:'enso',seed:1051,nb:44});
const hHand=mk([[540,860,.8],[540,740,.5]],{w:12,tone:TONE.jiao,dry:.5,prof:'tip',seed:1052});
const mHand=mk([[540,860,.8],[630,900,.5]],{w:9,tone:TONE.nong,dry:.5,prof:'tip',seed:1053});
// S6: closing enso with a walking path
const ensoEnd=mk(circlePts(540,820,290,-1.9,5.9,52,98),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:1061,nb:56});
const pathIn=mk([[360,980,.4],[470,900,.8],[560,860,1],[700,760,.5]],{w:14,tone:TONE.zhong,dry:.6,prof:'tip',seed:1062});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–9.1 the heavy gym
  if(t<9.6){const am=fade(t,9.0,9.5);
    draw(bar,P(t,.5,1.0),am);
    [[340,1],[740,2]].forEach(([x,s])=>{blot(L.wet,x,900,58,.78*ss(seg(q12(t),.8+s*.15,1.2+s*.15))*am,0,1.3,1002+s);blot(L.wet,x+(x<540?-48:48),900,34,.6*ss(seg(q12(t),1.1+s*.15,1.4+s*.15))*am,0,1.5,1004+s)});
    title('gym  ·  3 days',W/2,560,58,ss(seg(t,1.9,2.4))*fade(t,3.6,3.9),{italic:true,alpha:.85});
    if(t>3.7){title('sweat  ·  pain',W/2,560,58,ss(seg(t,4.0,4.5))*am*fade(t,6.0,6.3),{italic:true,alpha:.85});
      for(let i=0;i<5;i++){const y=1060+((t-4.5-i*.37)*140)%260;blot(L.wet,400+i*70,y,8,.5*ss(seg(q12(t),4.6+i*.15,4.8+i*.15))*am,0,1.6,1006+i)}}
    if(t>6.1)title('heavy gym?',W/2,1380,62,ss(seg(t,7.6,8.1))*am,{italic:true,alpha:.9});
  }
  // S2 8.82–22.06 IKIGAI · Ogimi · garden, walk, radio taiso
  if(t>8.7&&t<22.6){const a1=fade(t,12.8,13.2),am=fade(t,22.0,22.55);
    title('IKIGAI',W/2,560,118,ss(seg(t,8.9,9.7))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,650,40,ss(seg(t,9.9,10.7))*a1,{italic:true,alpha:.75});
    if(t>12.9){
      draw(hills,P(t,13.0,13.8),am);
      title('Ogimi, Okinawa',W/2,560,64,ss(seg(t,13.2,13.7))*fade(t,15.6,15.9),{italic:true,alpha:.85});
      title('no gym',W/2,560,64,ss(seg(t,15.9,16.3))*fade(t,17.3,17.6),{italic:true,alpha:.9});
      person(540,1000,.8,ss(seg(q12(t),16.0,16.5))*am,1091);draw(hoe,P(t,16.4,16.8),am);
      stems.forEach((s,i)=>{draw(s,P(t,17.6+i*.2,17.9+i*.2),am);blot(L.wet,320+i*70,1200,14,.55*ss(seg(q12(t),17.8+i*.2,18.0+i*.2))*am,.4,.6,1095+i)});
      title('every day, gently',W/2,560,58,ss(seg(t,17.7,18.2))*am,{italic:true,alpha:.85});
      title('garden  ·  walk  ·  radio taiso',W/2,1360,46,ss(seg(t,18.4,18.9))*am,{italic:true,alpha:.85});
      title('5–10 min',W/2,1430,52,ss(seg(t,20.7,21.1))*am,{italic:true})}
  }
  // S3 22.13–33.53 radio taiso · yoga, tai chi · chai stretch
  if(t>22.0&&t<34.2){const a1=fade(t,26.7,27.1),a2=fade(t,30.8,31.2),am=fade(t,33.5,34.1);
    draw(radio,P(t,22.2,22.9),a1);draw(aerial,P(t,22.8,23.0),a1);draw(speaker,P(t,23.0,23.6),a1);
    title('RADIO TAISO',W/2,1160,44,ss(seg(t,23.3,23.7))*a1,{track:6,alpha:.8});
    title('since 1928',W/2,560,62,ss(seg(t,22.6,23.1))*a1,{italic:true,alpha:.85});
    title('NHK  ·  6:30 am',W/2,1250,52,ss(seg(t,25.1,25.6))*a1,{italic:true,alpha:.85});
    if(t>26.8){
      person(540,940,.85,ss(seg(q12(t),26.9,27.4))*a2,1092);draw(armL,P(t,27.3,27.7),a2);draw(armR,P(t,27.4,27.8),a2);
      title('yoga  ·  tai chi',W/2,600,62,ss(seg(t,27.1,27.6))*a2,{italic:true,alpha:.9});
      title('yoga: from India',W/2,1330,48,ss(seg(t,29.1,29.6))*a2,{italic:true,alpha:.8})}
    if(t>30.9){
      draw(cup,P(t,31.0,31.6),am);draw(handle,P(t,31.5,31.8),am);steam.forEach((s,i)=>draw(s,P(t,31.8+i*.2,32.3+i*.2),am));
      title('your version',W/2,600,52,ss(seg(t,31.0,31.4))*am,{italic:true,alpha:.75});
      title('5 min stretch  ·  before chai',W/2,1260,48,ss(seg(t,32.0,32.5))*am,{italic:true,alpha:.9})}
  }
  // S4 33.6–48.0 every day · sitting · the catch · WHO
  if(t>33.5&&t<48.6){const a1=fade(t,36.0,36.4),a2=fade(t,41.2,41.6),am=fade(t,47.9,48.5);
    title('not intensity',W/2,600,58,ss(seg(t,33.7,34.2))*a1,{italic:true,alpha:.85});
    for(let i=0;i<7;i++)blot(L.wet,330+i*70,960,16,.62*ss(seg(q12(t),35.05+i*.1,35.2+i*.1))*a1,0,1,1071+i);
    title('every day',W/2,1060,54,ss(seg(t,35.2,35.6))*a1,{italic:true});
    if(t>36.1){draw(chair,P(t,36.3,36.9),a2);draw(chairLeg,P(t,36.8,37.0),a2);person(560,900,.8,ss(seg(q12(t),36.9,37.4))*a2,1093);
      title('sitting too long',W/2,600,56,ss(seg(t,36.5,37.0))*a2,{italic:true,alpha:.85});
      title('slows the body',W/2,1320,46,ss(seg(t,37.4,37.8))*a2*fade(t,39.3,39.6),{italic:true,alpha:.75});
      if(t>=39.77){draw(slash,ss(seg(t,39.77,40.02)),a2);const k=seg(t,39.77,40.05);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*9,(vnoise(t*60+9)-.5)*9];
        title('the book’s numbers: not solid',W/2,1330,48,ss(seg(t,39.9,40.3))*a2,{italic:true})}}
    if(t>41.3){title('WHO',W/2,620,96,ss(seg(t,41.4,41.9))*am,{track:12});
      title('a little  >  none',W/2,760,62,ss(seg(t,42.6,43.1))*am,{italic:true,alpha:.9});
            title('150 min / week',W/2,1120,64,ss(seg(t,45.6,46.1))*am,{italic:true});
      title('at least',W/2,1040,38,ss(seg(t,45.6,46.0))*am,{italic:true,alpha:.65})}
  }
  // S5 47.86–53.5 hourly alarm · stand · 5 min
  if(t>47.8&&t<54.1){const am=fade(t,53.5,54.0);
    title('today',W/2,560,64,ss(seg(t,47.9,48.4))*am,{italic:true,alpha:.85});
    draw(ensoClock,P(t,48.3,49.1),am);draw(hHand,P(t,49.0,49.3),am);draw(mHand,P(t,49.2,49.5),am);
    title('every hour',W/2,1130,54,ss(seg(t,49.7,50.1))*am,{italic:true});
    title('stand up  ·  5 min',W/2,1220,46,ss(seg(t,50.8,51.2))*am,{italic:true,alpha:.85});
    title('stretch  or  walk',W/2,1300,46,ss(seg(t,52.0,52.4))*am,{italic:true,alpha:.8})}
  // S6 53.56–60.6 enso, a walking path, seal
  if(t>53.4){const am=1-ss(seg(t,59.9,60.5));
    draw(ensoEnd,P(t,53.56,54.5),am);draw(pathIn,P(t,54.7,55.5),am);
    [[420,945],[485,905],[555,870],[625,820]].forEach(([x,y],i)=>blot(L.wet,x,y,9,.55*ss(seg(q12(t),55.0+i*.18,55.15+i*.18))*am,.5,.6,1081+i));
    title('gentle  ·  every day',W/2,1220,44,ss(seg(t,54.7,55.3))*am*fade(t,56.6,57.0),{italic:true,alpha:.85});
    if(t>56.7){title('gym',400,1260,54,ss(seg(t,57.0,57.4))*am,{italic:true});title('or',540,1260,38,ss(seg(t,58.4,58.6))*am,{italic:true,alpha:.6});title('walk',680,1260,54,ss(seg(t,58.6,59.0))*am,{italic:true})}
    if(t>=56.26){const k=seg(t,56.26,56.38);seal(790,1050,96,am*(k>0?1:0),7);if(t<56.48)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,55.8,56.4))*(1-ss(seg(t,59.9,60.4))));
}

function events(){const e=[];
  e.push({t:.4,type:'swell'},{t:.5,type:'brush'},{t:.9,type:'drum'},{t:1.2,type:'drum'},{t:2.0,type:'pluck',k:0},{t:4.6,type:'drip'},{t:5.0,type:'drip'},{t:7.6,type:'harm',k:2});
  e.push({t:8.82,type:'shot'},{t:8.9,type:'pluck',k:4},{t:13.0,type:'brush'},{t:13.2,type:'pluck',k:1},{t:16.0,type:'pluck',k:2},{t:17.6,type:'pluck',k:3},{t:18.4,type:'harm',k:1},{t:20.7,type:'pluck',k:4});
  e.push({t:22.13,type:'shot'},{t:22.2,type:'brush'},{t:22.6,type:'pluck',k:0},{t:23.6,type:'drum'},{t:24.1,type:'drum'},{t:24.6,type:'drum'},{t:25.1,type:'drum'},{t:27.1,type:'swell'},{t:27.3,type:'pluck',k:2},{t:29.1,type:'harm',k:3},{t:31.0,type:'brush'},{t:32.0,type:'pluck',k:1});
  e.push({t:33.6,type:'shot'},{t:33.7,type:'pluck',k:2},{t:35.05,type:'pluck',k:0},{t:35.4,type:'pluck',k:3},{t:36.3,type:'brush'},{t:37.4,type:'harm',k:1},{t:38.9,type:'silence',d:.8},{t:39.77,type:'slash'},{t:41.4,type:'pluck',k:1},{t:42.6,type:'harm',k:2},{t:45.6,type:'swell'},{t:45.6,type:'pluck',k:4});
  e.push({t:47.86,type:'shot'},{t:47.9,type:'pluck',k:1},{t:48.3,type:'brush'},{t:49.7,type:'pluck',k:0},{t:50.8,type:'pluck',k:2},{t:52.0,type:'harm',k:3});
  e.push({t:53.56,type:'shot'},{t:53.56,type:'brush'},{t:53.7,type:'pluck',k:0},{t:54.7,type:'pluck',k:3},{t:56.26,type:'seal'},{t:57.0,type:'harm',k:2});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
