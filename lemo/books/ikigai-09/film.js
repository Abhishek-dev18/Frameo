// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 09/12
// Topic: "Morita therapy: accept the feeling, do the work". The book presents the method of Japanese psychiatrist
// Shoma Morita (1874–1938; about a century old): don't try to control feelings, accept them, and do what needs doing;
// feelings come and go like weather and shift as you act. Honest catch: scientific evidence is still weak (Cochrane 2015:
// very low-quality evidence for anxiety), and accepting is not suppressing; if fear stays heavy for weeks, see a doctor.
// Action: pick one task put off "until the mood comes", name the feeling, do it for ten minutes.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Motif: "one circle = one idea".
// Shots: S1 a figure at a desk under a grey cloud wash ("first let the fear go?") · S2 IKIGAI, authors, Shoma Morita,
//        MORITA THERAPY, a cloud wash ("feeling: accept") + one firm stroke ("the work: do it") · S3 a board, a figure,
//        heart blots ("dhak dhak"), then a small boat: a pale figure (fear) sits, a dark figure holds the oar ("you steer")
//        · S4 a mountain, clouds drift past ("feelings = weather"), the catch: stillness, a dry flying-white stroke
//        ("proof: still weak"), "accept, not suppress", two figures ("talk to a doctor") · S5 one enso around one task,
//        ten small blots = ten minutes · S6 enso, a cloud drifts through while the path goes on, the red seal.
HEADER.ep='09';
(function(){
const DUR=62.6;
const I=window.INK, {wash,mk,draw,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.06,'Nerves before the exam, cold hands before the interview.'],
 [3.23,'And you think:'],
 [4.44,'first let this fear go,'],
 [5.85,'then I’ll start.'],
 [6.84,'But the fear never goes,'],
 [8.01,'right?'],
 [8.43,'In the book Ikigai,'],
 [9.69,'Héctor García and Francesc Miralles'],
 [11.96,'share a 100-year-old Japanese method:'],
 [14.91,'from psychiatrist Shoma Morita,'],
 [16.77,'Morita therapy.'],
 [17.84,'The idea is simple:'],
 [18.78,'don’t control your feelings,'],
 [20.35,'accept them.'],
 [21.25,'And do the work that needs doing.'],
 [22.99,'Say,'],
 [23.88,'you have a presentation tomorrow'],
 [25.10,'and your heart is pounding.'],
 [26.50,'The Morita way:'],
 [27.82,'admit it,'],
 [28.67,'“yes, I’m nervous.”'],
 [30.03,'And open the slides.'],
 [31.30,'The fear stays beside you,'],
 [32.82,'but you hold the steering.'],
 [34.20,'For Morita, feelings are like the weather:'],
 [37.03,'they come and go.'],
 [37.99,'Keep working, and feelings slowly shift too.'],
 [40.67,'But notice:'],
 [41.53,'the scientific proof is still weak.'],
 [43.63,'And accepting'],
 [44.77,'is not suppressing.'],
 [45.77,'If fear stays heavy for weeks,'],
 [47.35,'talk to a doctor.'],
 [48.49,'Today,'],
 [49.17,'pick one task'],
 [50.08,'you’ve been putting off, waiting for the mood.'],
 [52.29,'Name the feeling,'],
 [53.42,'and do it for just ten minutes.'],
 [55.21,'Let the feeling come,'],
 [56.54,'let the work go on.'],
 [57.63,'Tell me in the comments:'],
 [58.67,'do you wait for the mood first,'],
 [60.44,'or just start?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(62.0);
// hold lines across part gaps
SUB_END[5]=8.38;SUB_END[14]=22.94;SUB_END[23]=34.15;SUB_END[32]=48.44;SUB_END[37]=55.16;

const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed,tone=1){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a*tone,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a*tone)}
function cloud(x,y,s,a){if(a<=0)return;[[-70,10,60],[-15,-20,75],[50,0,65],[0,25,70]].forEach(([dx,dy,r])=>wash(L.wet,x+dx*s,y+dy*s,r*s,.16*a))}

// ---------- strokes (built once, fixed seeds) ----------
// S1: desk
const desk=mk([[330,1080,.6],[540,1086,1],[750,1078,.6]],{w:14,tone:TONE.zhong,dry:.5,prof:'brush',seed:901});
const legL=mk([[370,1086,.6],[372,1230,.5]],{w:8,tone:TONE.zhong,dry:.55,prof:'tip',seed:902});
const legR=mk([[710,1086,.6],[708,1230,.5]],{w:8,tone:TONE.zhong,dry:.55,prof:'tip',seed:903});
// S2: one firm stroke = the work
const work=mk([[620,1060,.5],[760,1050,1],[940,1064,.7]],{w:30,tone:TONE.jiao,dry:.45,wet:.15,prof:'brush',seed:911,nb:40});
// S3: board, boat, oar, water
const board=mk([[250,800,.6],[620,800,.9],[620,1040,.8],[250,1040,.6],[250,800,.6]],{w:9,tone:TONE.zhong,dry:.5,prof:'tip',seed:921});
const boat=mk(Array.from({length:24},(_,k)=>{const u=k/23;return [220+u*640,1100+Math.sin(u*Math.PI)*70-(u<.08||u>.92?30:0),.5+.5*Math.sin(u*Math.PI)]}),{w:24,tone:TONE.jiao,dry:.45,wet:.15,prof:'brush',seed:931,nb:40});
const oar=mk([[730,880,.6],[790,1060,1],[840,1210,.7]],{w:10,tone:TONE.jiao,dry:.5,prof:'tip',seed:932});
const water=[0,1].map(i=>mk([[150+i*60,1230+i*40,.4],[540,1220+i*40,.8],[930-i*60,1236+i*40,.4]],{w:6,tone:TONE.dan,dry:.7,prof:'tip',seed:933+i}));
// S4: mountain, dry slash
const mtn=mk([[140,1180,.5],[400,880,1],[560,1000,.8],[740,860,.9],[960,1180,.5]],{w:22,tone:TONE.nong,dry:.55,wet:.15,prof:'brush',seed:941,nb:44});
const slash=mk([[140,1000,.5],[420,960,1],[700,985,.9],[940,940,.6]],{w:52,tone:TONE.jiao,dry:.85,prof:'nail',seed:951,nb:56});
// S5: one enso around one task
const ensoTask=mk(circlePts(540,880,190,-1.9,5.9,44,95),{w:30,tone:TONE.jiao,dry:.5,wet:.15,prof:'enso',seed:961,nb:44});
// S6: closing enso with a path inside
const ensoEnd=mk(circlePts(540,820,290,-1.9,5.9,52,99),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:971,nb:56});
const pathIn=mk([[360,960,.4],[520,880,1],[700,760,.5]],{w:14,tone:TONE.zhong,dry:.6,prof:'tip',seed:972});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–8.38 waiting for the fear to go
  if(t<9.0){const am=fade(t,8.3,8.9);
    draw(desk,P(t,.2,.7),am);draw(legL,P(t,.6,.8),am);draw(legR,P(t,.7,.9),am);
    person(540,930,.9,ss(seg(q12(t),.6,1.1))*am,981);
    title('exam  ·  interview',W/2,560,58,ss(seg(t,.4,.9))*fade(t,3.1,3.4),{italic:true,alpha:.85});
    cloud(540+Math.sin(t*.6)*20,760,1.25,ss(seg(q12(t),1.2,2.6))*am);
    if(t>4.3)title('first, let the fear go?',W/2,560,58,ss(seg(t,4.5,5.0))*am*fade(t,6.7,7.0),{italic:true,alpha:.85});
    if(t>6.7)title('it doesn’t go',W/2,1380,60,ss(seg(t,6.9,7.3))*am,{italic:true,alpha:.9});
  }
  // S2 8.43–22.94 IKIGAI · Morita · accept + act
  if(t>8.3&&t<23.5){const a1=fade(t,11.8,12.2),a2=fade(t,17.6,18.0),am=fade(t,22.85,23.45);
    title('IKIGAI',W/2,560,118,ss(seg(t,8.5,9.3))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,650,40,ss(seg(t,9.7,10.5))*a1,{italic:true,alpha:.75});
    if(t>11.9){
      title('Japan  ·  ~100 years old',W/2,560,52,ss(seg(t,12.1,12.6))*fade(t,14.6,14.9),{italic:true,alpha:.8});
      title('Shoma Morita',W/2,560,96,ss(seg(t,14.9,15.6))*a2,{track:6});
      title('psychiatrist  ·  1874–1938',W/2,640,38,ss(seg(t,15.3,15.9))*a2,{italic:true,alpha:.7});
      title('MORITA THERAPY',W/2,1000,74,ss(seg(t,16.8,17.4))*a2,{track:12})}
    if(t>17.7){
      title('the idea',W/2,600,52,ss(seg(t,17.9,18.4))*am,{italic:true,alpha:.75});
      cloud(330,960,1.0,ss(seg(q12(t),18.8,19.8))*am);
      title('feeling',330,1140,44,ss(seg(t,18.9,19.3))*am,{italic:true,alpha:.85});
      title('don’t control',330,1200,34,ss(seg(t,19.0,19.4))*am*fade(t,20.3,20.5),{italic:true,alpha:.6});
      title('accept',330,1200,40,ss(seg(t,20.4,20.8))*am,{italic:true});
      draw(work,P(t,21.25,21.9),am);
      title('the work',780,1140,44,ss(seg(t,21.4,21.8))*am,{italic:true,alpha:.85});
      title('do it',780,1200,40,ss(seg(t,21.8,22.2))*am,{italic:true})}
  }
  // S3 22.99–34.15 presentation · the boat
  if(t>22.9&&t<34.8){const a1=fade(t,30.9,31.3),am=fade(t,34.1,34.7);
    draw(board,P(t,23.9,24.6),a1);title('tomorrow',435,930,44,ss(seg(t,24.2,24.6))*a1,{italic:true,alpha:.7});
    person(790,900,.85,ss(seg(q12(t),24.0,24.5))*a1,982);
    if(t>25.1){const k=(t-25.1)%0.9;const beat=t<27.6?Math.max(0,1-k*4)+Math.max(0,1-Math.abs(k-.22)*4)*.7:0;
      blot(L.wet,790,980,10+beat*6,.55*a1*ss(seg(t,25.1,25.3)),0,1,983);
      title('dhak  dhak',790,1260,40,ss(seg(t,25.3,25.7))*a1*fade(t,27.6,27.9),{italic:true,alpha:.75})}
    if(t>27.8)title('“yes, I’m nervous”',W/2,600,58,ss(seg(t,28.7,29.2))*a1,{italic:true,alpha:.9});
    if(t>30.0)title('open the slides',W/2,1330,48,ss(seg(t,30.1,30.5))*a1,{italic:true,alpha:.85});
    if(t>31.0){
      draw(boat,P(t,31.3,32.0),am);water.forEach((s,i)=>draw(s,P(t,31.6+i*.2,32.2+i*.2),am));
      person(400,930,.75,ss(seg(q12(t),31.6,32.1))*am,984,.45);
      title('fear',400,860,36,ss(seg(t,31.8,32.2))*am,{italic:true,alpha:.6});
      person(660,920,.8,ss(seg(q12(t),32.6,33.0))*am,985);draw(oar,P(t,32.8,33.3),am);
      title('you steer',W/2,1380,58,ss(seg(t,32.9,33.4))*am,{italic:true,alpha:.9})}
  }
  // S4 34.20–48.44 weather · the catch · a doctor
  if(t>34.15&&t<49.1){const a1=fade(t,40.5,40.9),a2=fade(t,45.6,46.0),am=fade(t,48.35,48.95);
    draw(mtn,P(t,34.3,35.2),a1);
    const cx=-150+(t-34.2)*190;cloud(cx,820,1.1,ss(seg(q12(t),34.6,35.4))*a1);
    title('feelings  =  weather',W/2,560,62,ss(seg(t,34.9,35.5))*a1,{italic:true,alpha:.85});
    title('they come and go',W/2,1300,46,ss(seg(t,37.1,37.5))*a1,{italic:true,alpha:.8});
    if(t>37.9)title('keep working',W/2,1370,40,ss(seg(t,38.1,38.5))*a1,{italic:true,alpha:.65});
    if(t>40.6&&t<46.1){title('but notice',W/2,600,52,ss(seg(t,40.7,41.1))*a2,{italic:true,alpha:.7});
      if(t>=41.53){draw(slash,ss(seg(t,41.53,41.78)),a2);const k=seg(t,41.53,41.8);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*9,(vnoise(t*60+9)-.5)*9];
        title('proof: still weak',W/2,1180,66,ss(seg(t,41.65,42.05))*a2,{italic:true});
        title('Cochrane review 2015: very low-quality evidence',W/2,1250,30,ss(seg(t,42.2,42.6))*a2,{italic:true,alpha:.6})}
      if(t>43.6)title('accept, not suppress',W/2,760,56,ss(seg(t,43.7,44.2))*a2,{italic:true,alpha:.9})}
    if(t>45.7){title('heavy for weeks?',W/2,600,58,ss(seg(t,45.8,46.3))*am,{italic:true,alpha:.85});
      person(450,960,.85,ss(seg(q12(t),47.3,47.8))*am,986);person(630,960,.85,ss(seg(q12(t),47.5,48.0))*am,987);
      title('talk to a doctor',W/2,1300,52,ss(seg(t,47.4,47.9))*am,{italic:true,alpha:.9})}
  }
  // S5 48.49–55.16 one task · name it · ten minutes
  if(t>48.4&&t<55.8){const am=fade(t,55.1,55.7);
    title('today',W/2,560,64,ss(seg(t,48.5,49.0))*am,{italic:true,alpha:.85});
    draw(ensoTask,P(t,49.1,49.9),am);title('1 task',W/2,895,52,ss(seg(t,49.5,49.9))*am,{italic:true});
    title('put off for the mood',W/2,1130,38,ss(seg(t,50.2,50.6))*am,{italic:true,alpha:.65});
    title('name the feeling',W/2,640,44,ss(seg(t,52.3,52.7))*am,{italic:true,alpha:.8});
    for(let i=0;i<10;i++){const x=330+i*46.7;blot(L.wet,x,1240,9,.6*ss(seg(q12(t),53.5+i*.12,53.6+i*.12))*am,0,1,990+i)}
    title('10 min',W/2,1320,52,ss(seg(t,53.6,54.0))*am,{italic:true})}
  // S6 55.21–62.6 enso, passing cloud, path, seal
  if(t>55.0){const am=1-ss(seg(t,61.9,62.5));
    draw(ensoEnd,P(t,55.21,56.2),am);cloud(260+(t-55.2)*70,760,.7,ss(seg(q12(t),55.4,56.0))*am);draw(pathIn,P(t,56.54,57.2),am);
    title('let it come  ·  keep going',W/2,1220,44,ss(seg(t,55.5,56.2))*am*fade(t,58.4,58.8),{italic:true,alpha:.85});
    if(t>58.5){title('mood first',380,1260,50,ss(seg(t,59.0,59.4))*am,{italic:true});title('or',560,1260,38,ss(seg(t,60.3,60.5))*am,{italic:true,alpha:.6});title('just start',740,1260,50,ss(seg(t,60.5,60.9))*am,{italic:true})}
    if(t>=57.63){const k=seg(t,57.63,57.75);seal(790,1050,96,am*(k>0?1:0),7);if(t<57.85)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,57.2,57.8))*(1-ss(seg(t,61.9,62.4))));
}

function events(){const e=[];
  e.push({t:.2,type:'swell'},{t:.2,type:'brush'},{t:.7,type:'pluck',k:0},{t:1.3,type:'harm',k:0},{t:4.5,type:'pluck',k:3},{t:6.9,type:'harm',k:2});
  e.push({t:8.43,type:'shot'},{t:8.5,type:'pluck',k:4},{t:12.1,type:'pluck',k:1},{t:14.9,type:'harm',k:2},{t:16.8,type:'drum'},{t:18.8,type:'swell'},{t:20.4,type:'pluck',k:2},{t:21.25,type:'brush'},{t:21.3,type:'pluck',k:4});
  e.push({t:22.99,type:'shot'},{t:23.9,type:'brush'},{t:24.0,type:'pluck',k:0},{t:25.1,type:'drum'},{t:25.32,type:'drum'},{t:26.0,type:'drum'},{t:26.22,type:'drum'},{t:28.7,type:'harm',k:1},{t:30.1,type:'pluck',k:3},{t:31.3,type:'brush'},{t:32.8,type:'pluck',k:4});
  e.push({t:34.2,type:'shot'},{t:34.3,type:'brush'},{t:34.6,type:'swell'},{t:35.0,type:'pluck',k:2},{t:37.1,type:'pluck',k:0},{t:38.1,type:'pluck',k:3},{t:40.7,type:'harm',k:1},{t:40.83,type:'silence',d:.7},{t:41.53,type:'slash'},{t:43.7,type:'pluck',k:1},{t:47.3,type:'pluck',k:1},{t:47.5,type:'pluck',k:3});
  e.push({t:48.49,type:'shot'},{t:48.5,type:'pluck',k:1},{t:49.1,type:'brush'},{t:49.2,type:'pluck',k:0},{t:52.3,type:'harm',k:2},{t:53.5,type:'pluck',k:2},{t:54.1,type:'pluck',k:4});
  e.push({t:55.21,type:'shot'},{t:55.21,type:'brush'},{t:55.3,type:'pluck',k:0},{t:56.6,type:'pluck',k:3},{t:57.63,type:'seal'},{t:59.0,type:'harm',k:2});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
