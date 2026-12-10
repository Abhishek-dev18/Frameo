// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 11/12
// Topic: "Resilience, wabi-sabi and ichi-go ichi-e". The book's chapter: resilience = getting back up and focusing on what
// is in your hands; wabi-sabi = beauty in imperfect, incomplete, impermanent things; ichi-go ichi-e = each meeting happens
// only once. The book's example: Ise Grand Shrine, rebuilt every 20 years (the tradition is kept, not the building).
// Honest catch: wabi-sabi isn't ignoring mistakes (fix what you can, accept what you can't), and kintsugi (gold-mended
// pottery) is often shown with these ideas online but is not from this book. Action: keep one imperfect-but-useful thing;
// at the next chai, phone down, just listen.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Motif: "one circle = one idea".
// Shots: S1 a chai cup with a thin dry crack, steam ("throw it, or keep it?") · S2 IKIGAI, authors, a reed bent then upright
//        (resilience), two ensos: an open, uneven one (wabi-sabi) and a single-stroke one (ichi-go ichi-e)
//        · S3 a shrine roof drawn, then fading and redrawn ("every 20 years"), three cups (Sunday family chai)
//        · S4 a broken line joined (fix what you can), stillness, a bowl with a crack, a dry flying-white stroke
//        ("kintsugi: not from this book") · S5 the cracked cup kept, a phone face down · S6 enso around the cup, the red seal.
// Voice starts 0.5 s in (mix.py VO=0.5), so every cue below is tighten.py time + 0.5.
HEADER.ep='11';
(function(){
const DUR=68.0, O=.5;
const I=window.INK, {wash,mk,draw,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const RAW=[
 [0.06,'Your favourite chai cup,'],
 [1.919,'a small crack on the rim.'],
 [3.69,'Throw it away,'],
 [4.456,'or keep drinking chai from it?'],
 [5.862,'Can a broken thing be beautiful too?'],
 [7.89,'In the book Ikigai,'],
 [9.179,'Héctor García and Francesc Miralles talk about resilience:'],
 [12.95,'falling and getting back up,'],
 [14.303,'and focusing on what is in your hands.'],
 [17.132,'Along with two Japanese ideas:'],
 [19.07,'wabi-sabi,'],
 [20.072,'beauty in things unfinished and changing.'],
 [22.528,'And ichi-go ichi-e:'],
 [24.354,'every meeting'],
 [25.515,'happens just once.'],
 [26.611,'The book gives the Ise shrine as an example,'],
 [28.97,'rebuilt every twenty years.'],
 [31.601,'Not the building,'],
 [32.62,'the tradition is what survives.'],
 [33.878,'In your home:'],
 [35.032,'the Sunday family chai.'],
 [36.422,'Those talks'],
 [37.468,'won’t come back the same way.'],
 [39.059,'But wabi-sabi doesn’t mean'],
 [40.6,'staying quiet about a mistake.'],
 [42.088,'What can be fixed, fix it.'],
 [44.082,'What can’t,'],
 [44.857,'accept it.'],
 [45.934,'And kintsugi,'],
 [47.271,'the pot mended with gold,'],
 [49.147,'shows up online with these ideas,'],
 [51.134,'but it isn’t from this book.'],
 [52.52,'Today,'],
 [53.202,'one thing that isn’t perfect'],
 [54.845,'but still works:'],
 [55.85,'let it stay.'],
 [56.792,'And at the next chai,'],
 [57.804,'phone down,'],
 [58.794,'just listen.'],
 [59.528,'The cracked cup,'],
 [60.465,'and today’s chai:'],
 [61.699,'both happen only once.'],
 [62.946,'Tell me in the comments:'],
 [63.96,'are you the “perfect” type,'],
 [65.387,'or the “it’ll do” type?'],
];
const SUBS=RAW.map(([t,s])=>[t+O,s]);
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(67.3);
// part ends (hold lines across part gaps)
SUB_END[4]=7.67+O+.15;SUB_END[14]=26.39+O+.15;SUB_END[22]=38.84+O+.15;SUB_END[31]=52.3+O+.15;SUB_END[38]=59.31+O+.15;

const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed,tone=1){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a*tone,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a*tone)}

// ---------- strokes (built once, fixed seeds) ----------
// a chai cup (reused S1, S5, S6) at (cx, cy)
function cupSet(cx,cy,s,seed){return{
  body:mk([[cx-100*s,cy-65*s,.6],[cx-85*s,cy+65*s,1],[cx+85*s,cy+65*s,1],[cx+100*s,cy-65*s,.6]],{w:16*s,tone:TONE.jiao,dry:.45,prof:'brush',seed}),
  handle:mk(circlePts(cx+118*s,cy-5*s,40*s,-1.3,1.6,14,seed%50),{w:9*s,tone:TONE.nong,dry:.5,prof:'tip',seed:seed+1}),
  crack:mk([[cx-20*s,cy-62*s,.9],[cx-8*s,cy-30*s,.7],[cx-22*s,cy-5*s,.5],[cx-12*s,cy+20*s,.2]],{w:5*s,tone:TONE.jiao,dry:.75,prof:'tip',seed:seed+2}),
  steam:[0,1].map(i=>mk([[cx-30*s+i*60*s,cy-90*s,.3],[cx-15*s+i*60*s,cy-150*s,.7],[cx-35*s+i*60*s,cy-210*s,.3]],{w:6*s,tone:TONE.dan,dry:.7,prof:'tip',seed:seed+3+i}))}}
function drawCup(c,t,a,t0,am){draw(c.body,a(t,t0,t0+.6),am);draw(c.handle,a(t,t0+.5,t0+.8),am)}
const cup1=cupSet(540,960,1.5,1101), cup5=cupSet(540,960,1.2,1151), cup6=cupSet(540,880,.9,1161);
// S2: reed bent then upright, two ensos
const reedBent=mk([[540,1250,1],[560,1100,.9],[650,990,.6],[780,960,.3]],{w:12,tone:TONE.nong,dry:.5,prof:'tip',seed:1201});
const reedUp=mk([[540,1250,1],[548,1080,.9],[552,920,.6],[545,790,.3]],{w:12,tone:TONE.jiao,dry:.45,prof:'tip',seed:1202});
const leaves=[mk([[548,1000,.4],[610,950,1],[660,930,.3]],{w:9,tone:TONE.zhong,dry:.5,prof:'tip',seed:1203}),mk([[550,900,.4],[490,850,1],[450,840,.3]],{w:9,tone:TONE.zhong,dry:.5,prof:'tip',seed:1204})];
const ensoWabi=mk(circlePts(330,960,150,-1.4,5.2,38,61),{w:30,tone:TONE.nong,dry:.65,wet:.15,prof:'enso',seed:1211,nb:44});
const ensoIchi=mk(circlePts(750,960,150,-1.9,5.9,40,62),{w:30,tone:TONE.jiao,dry:.45,wet:.15,prof:'enso',seed:1212,nb:44});
// S3: shrine roof (gable with crossed finials), posts; three small cups
function shrine(seed){return[
  mk([[300,880,.5],[540,760,1],[780,880,.5]],{w:22,tone:TONE.jiao,dry:.5,prof:'brush',seed}),
  mk([[470,800,.5],[610,700,.5]],{w:8,tone:TONE.nong,dry:.6,prof:'tip',seed:seed+1}),
  mk([[610,800,.5],[470,700,.5]],{w:8,tone:TONE.nong,dry:.6,prof:'tip',seed:seed+2}),
  mk([[360,880,.7],[360,1120,.6]],{w:12,tone:TONE.zhong,dry:.5,prof:'tip',seed:seed+3}),
  mk([[720,880,.7],[720,1120,.6]],{w:12,tone:TONE.zhong,dry:.5,prof:'tip',seed:seed+4}),
  mk([[280,1130,.5],[800,1130,.8]],{w:10,tone:TONE.zhong,dry:.6,prof:'tip',seed:seed+5})]}
const shrineA=shrine(1301), shrineB=shrine(1311);
const cups3=[290,540,790].map((x,i)=>cupSet(x,1000,.55,1321+i*10));
// S4: a broken line joined, bowl with crack, dry slash
const lineL=mk([[200,820,.6],[500,815,1]],{w:14,tone:TONE.nong,dry:.5,prof:'tip',seed:1401});
const lineR=mk([[580,825,1],[880,820,.6]],{w:14,tone:TONE.nong,dry:.5,prof:'tip',seed:1402});
const join=mk([[490,816,.6],[590,824,.6]],{w:12,tone:TONE.jiao,dry:.4,prof:'tip',seed:1403});
const bowl=mk([[330,900,.6],[380,1060,1],[540,1110,1],[700,1060,1],[750,900,.6]],{w:18,tone:TONE.jiao,dry:.45,prof:'brush',seed:1411});
const bowlRim=mk([[330,900,.5],[540,925,.8],[750,900,.5]],{w:8,tone:TONE.zhong,dry:.6,prof:'tip',seed:1412});
const bowlCrack=mk([[520,925,.8],[545,990,.6],[525,1040,.5],[550,1100,.2]],{w:5,tone:TONE.jiao,dry:.75,prof:'tip',seed:1413});
const slash=mk([[140,1000,.5],[420,960,1],[700,985,.9],[940,940,.6]],{w:52,tone:TONE.jiao,dry:.85,prof:'nail',seed:1441,nb:56});
// S5: phone face down
const phone=mk([[420,1270,.6],[660,1270,.9],[660,1320,.8],[420,1320,.6],[420,1270,.6]],{w:10,tone:TONE.nong,dry:.5,prof:'tip',seed:1501});
// S6: closing enso
const ensoEnd=mk(circlePts(540,860,300,-1.9,5.9,52,98),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:1601,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–8.4 the cracked cup
  if(t<8.9){const am=fade(t,8.3,8.8);
    drawCup(cup1,t,P,.5,am);cup1.steam.forEach((s,i)=>draw(s,P(t,1.1+i*.2,1.6+i*.2),am));
    title('favourite cup',W/2,560,58,ss(seg(t,.9,1.4))*fade(t,2.3,2.6),{italic:true,alpha:.85});
    draw(cup1.crack,ss(seg(t,2.5,2.8)),am);
    if(t>2.4)title('a small crack',W/2,560,58,ss(seg(t,2.6,3.1))*fade(t,4.1,4.4),{italic:true,alpha:.85});
    if(t>4.2){title('throw it',360,1300,56,ss(seg(t,4.2,4.6))*am,{italic:true});title('or',540,1300,38,ss(seg(t,4.96,5.2))*am,{italic:true,alpha:.6});title('keep it?',720,1300,56,ss(seg(t,5.1,5.5))*am,{italic:true})}
    if(t>6.3)title('broken  =  beautiful?',W/2,560,60,ss(seg(t,6.4,6.9))*am,{italic:true,alpha:.9});
  }
  // S2 8.39–27.0 IKIGAI · resilience · wabi-sabi · ichi-go ichi-e
  if(t>8.3&&t<27.6){const a1=fade(t,13.1,13.5),a2=fade(t,17.4,17.8),am=fade(t,26.9,27.5);
    title('IKIGAI',W/2,560,118,ss(seg(t,8.5,9.3))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,650,40,ss(seg(t,9.8,10.6))*a1,{italic:true,alpha:.75});
    title('resilience',W/2,1300,64,ss(seg(t,11.6,12.2))*a1,{italic:true});
    if(t>13.2){
      draw(reedBent,P(t,13.4,13.9),fade(t,14.6,15.0)*a2);
      if(t>14.7){draw(reedUp,P(t,14.8,15.4),a2);leaves.forEach((s,i)=>draw(s,P(t,15.4+i*.2,15.7+i*.2),a2))}
      title('fall  ·  get up',W/2,560,60,ss(seg(t,13.5,14.0))*a2,{italic:true,alpha:.85});
      title('what’s in your hands',W/2,1360,50,ss(seg(t,15.3,15.8))*a2,{italic:true,alpha:.85})}
    if(t>17.5){
      title('two Japanese ideas',W/2,560,54,ss(seg(t,17.7,18.2))*am,{italic:true,alpha:.8});
      draw(ensoWabi,P(t,19.6,20.4),am);
      title('wabi-sabi',330,1180,54,ss(seg(t,19.7,20.1))*am,{italic:true});
      title('imperfect',330,1250,38,ss(seg(t,20.6,21.0))*am,{italic:true,alpha:.7});
      title('unfinished · changing',330,1300,34,ss(seg(t,21.2,21.6))*am,{italic:true,alpha:.65});
      draw(ensoIchi,P(t,23.1,23.8),am);
      title('ichi-go ichi-e',750,1180,54,ss(seg(t,23.2,23.6))*am,{italic:true});
      title('one time,',750,1250,38,ss(seg(t,24.9,25.3))*am,{italic:true,alpha:.7});
      title('one meeting',750,1300,38,ss(seg(t,26.0,26.4))*am,{italic:true,alpha:.7})}
  }
  // S3 27.11–39.4 Ise shrine · Sunday family chai
  if(t>27.0&&t<39.9){const a1=fade(t,34.1,34.5),am=fade(t,39.3,39.8);
    title('ISE  SHRINE',W/2,560,56,ss(seg(t,27.3,27.8))*a1,{track:10,alpha:.85});
    shrineA.forEach((s,i)=>draw(s,P(t,27.6+i*.25,28.1+i*.25),fade(t,30.1,30.8)*a1));
    if(t>30.4)shrineB.forEach((s,i)=>draw(s,P(t,30.6+i*.2,31.0+i*.2),a1));
    title('rebuilt every 20 years',W/2,1260,52,ss(seg(t,29.6,30.1))*a1,{italic:true});
    title('not the building',W/2,1340,44,ss(seg(t,32.2,32.6))*a1*fade(t,33.2,33.4),{italic:true,alpha:.7});
    if(t>33.2)title('the tradition stays',W/2,1340,48,ss(seg(t,33.3,33.7))*a1,{italic:true,alpha:.9});
    if(t>34.2){cups3.forEach((c,i)=>{drawCup(c,t,P,34.5+i*.3,am);c.steam.forEach((s,j)=>draw(s,P(t,35.6+i*.15+j*.1,36.0+i*.15+j*.1),am))});
      title('Sunday  ·  family chai',W/2,600,56,ss(seg(t,35.6,36.1))*am,{italic:true,alpha:.85});
      title('won’t come again',W/2,1260,52,ss(seg(t,38.0,38.5))*am,{italic:true})}
  }
  // S4 39.56–53.0 fix what you can · accept · kintsugi not from the book
  if(t>39.4&&t<53.5){const a1=fade(t,46.2,46.6),am=fade(t,52.8,53.4);
    title('wabi-sabi  ≠  ignore mistakes',W/2,600,52,ss(seg(t,39.8,40.3))*a1,{italic:true,alpha:.85});
    draw(lineL,P(t,40.4,40.8),a1);draw(lineR,P(t,40.7,41.1),a1);
    draw(join,P(t,42.7,43.1),a1);
    title('fix what you can',W/2,960,52,ss(seg(t,42.7,43.2))*a1,{italic:true});
    title('accept what you can’t',W/2,1040,52,ss(seg(t,45.4,45.9))*a1,{italic:true,alpha:.8});
    if(t>46.3){
      title('kintsugi',W/2,600,72,ss(seg(t,46.5,47.0))*am,{italic:true});
      draw(bowl,P(t,46.7,47.3),am);draw(bowlRim,P(t,47.2,47.5),am);draw(bowlCrack,P(t,47.8,48.2),am);
      title('mended with gold',W/2,1220,44,ss(seg(t,47.9,48.3))*am*fade(t,50.5,50.8),{italic:true,alpha:.75});
      title('seen online with these ideas',W/2,1290,40,ss(seg(t,49.7,50.1))*am*fade(t,50.5,50.8),{italic:true,alpha:.65});
      if(t>=51.63){draw(slash,ss(seg(t,51.63,51.88)),am);const k=seg(t,51.63,51.9);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*9,(vnoise(t*60+9)-.5)*9];
        title('not from this book',W/2,1300,56,ss(seg(t,51.75,52.15))*am,{italic:true})}}
  }
  // S5 53.02–60.0 keep one imperfect thing · phone down
  if(t>52.9&&t<60.4){const am=fade(t,59.9,60.3);
    title('today',W/2,560,64,ss(seg(t,53.1,53.6))*am,{italic:true,alpha:.85});
    drawCup(cup5,t,P,53.5,am);draw(cup5.crack,P(t,54.2,54.5),am);
    title('not perfect  ·  still works',W/2,1180,46,ss(seg(t,54.4,54.9))*am,{italic:true,alpha:.85});
    title('let it stay',W/2,640,52,ss(seg(t,56.4,56.8))*am,{italic:true});
    draw(phone,P(t,58.3,58.8),am);
    title('phone down',W/2,1400,46,ss(seg(t,58.4,58.8))*am,{italic:true,alpha:.8});
    title('just listen',W/2,1460,46,ss(seg(t,59.3,59.6))*am,{italic:true})}
  // S6 60.03–68 enso around the cracked cup, seal
  if(t>59.9){const am=1-ss(seg(t,67.3,67.9));
    draw(ensoEnd,P(t,60.03,61.0),am);drawCup(cup6,t,P,60.6,am);draw(cup6.crack,P(t,61.0,61.2),am);cup6.steam.forEach((s,i)=>draw(s,P(t,61.2+i*.2,61.6+i*.2),am));
    title('only once',W/2,1260,48,ss(seg(t,62.2,62.7))*am*fade(t,63.6,64.0),{italic:true,alpha:.85});
    if(t>63.7){title('perfect',380,1270,54,ss(seg(t,64.5,64.9))*am,{italic:true});title('or',540,1270,38,ss(seg(t,65.9,66.1))*am,{italic:true,alpha:.6});title('it’ll do',700,1270,54,ss(seg(t,66.0,66.4))*am,{italic:true})}
    if(t>=62.7){const k=seg(t,62.7,62.82);seal(880,1170,96,am*(k>0?1:0),7);if(t<62.92)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,62.3,62.9))*(1-ss(seg(t,67.3,67.8))));
}

function events(){const e=[];
  e.push({t:.4,type:'swell'},{t:.5,type:'brush'},{t:.9,type:'pluck',k:0},{t:2.5,type:'drip'},{t:4.2,type:'pluck',k:2},{t:5.1,type:'pluck',k:3},{t:6.4,type:'harm',k:2});
  e.push({t:8.39,type:'shot'},{t:8.5,type:'pluck',k:4},{t:11.6,type:'harm',k:1},{t:13.4,type:'brush'},{t:13.5,type:'pluck',k:1},{t:14.8,type:'pluck',k:3},{t:15.3,type:'harm',k:0},{t:17.7,type:'swell'},{t:19.6,type:'brush'},{t:19.7,type:'pluck',k:2},{t:23.1,type:'brush'},{t:23.2,type:'pluck',k:4},{t:26.0,type:'harm',k:3});
  e.push({t:27.11,type:'shot'},{t:27.3,type:'pluck',k:0},{t:27.6,type:'brush'},{t:29.6,type:'pluck',k:2},{t:30.6,type:'brush'},{t:33.3,type:'harm',k:1},{t:34.5,type:'pluck',k:1},{t:34.8,type:'pluck',k:2},{t:35.1,type:'pluck',k:3},{t:38.0,type:'harm',k:2});
  e.push({t:39.56,type:'shot'},{t:39.8,type:'pluck',k:2},{t:40.4,type:'brush'},{t:42.7,type:'pluck',k:4},{t:45.4,type:'harm',k:1},{t:46.5,type:'swell'},{t:46.7,type:'brush'},{t:47.8,type:'drip'},{t:49.7,type:'harm',k:3},{t:50.8,type:'silence',d:.8},{t:51.63,type:'slash'});
  e.push({t:53.02,type:'shot'},{t:53.1,type:'pluck',k:1},{t:53.5,type:'brush'},{t:54.4,type:'pluck',k:0},{t:56.4,type:'harm',k:2},{t:58.3,type:'pluck',k:3},{t:59.3,type:'pluck',k:1});
  e.push({t:60.03,type:'shot'},{t:60.03,type:'brush'},{t:60.2,type:'pluck',k:0},{t:61.2,type:'pluck',k:3},{t:62.7,type:'seal'},{t:64.5,type:'harm',k:2},{t:66.0,type:'pluck',k:4});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
