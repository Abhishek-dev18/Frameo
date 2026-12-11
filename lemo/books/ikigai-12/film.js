// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 12/12 (series finale)
// Topic: "The 10 rules of ikigai · recap". The book closes with ten rules: stay active, don't retire · take it slow ·
// don't fill your stomach · surround yourself with good friends · get in shape for your next birthday · smile ·
// reconnect with nature · give thanks · live in the moment · follow your ikigai (said in our own words).
// Honest catch: the rules come from what people in one village told the authors, not hard scientific proof; and the
// popular four-circle ikigai diagram isn't Japanese (a 2014 blog merged a Western "purpose" Venn with the word).
// Action: pick ONE rule (e.g. stop dinner a little before full) and keep it for a whole week.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Motif: "one circle = one idea".
// Shots: S1 twelve ink dots (12 reels), a small paper note, "?" · S2 IKIGAI, authors, a hanging-scroll list: rules 1–5
//        · S3 rules 6–10, then a slow morning walk (two figures, a path, the sun) = four rules at once
//        · S4 a few village roofs ("not hard proof"), four pale overlapping circles, silence, a dry flying-white stroke
//        ("not from Japan") · S5 ten dashes → one circled, a bowl filled to ~80 %, seven dots for seven days
//        · S6 one big enso around "10 rules", the red seal, the A-or-B question.
// Voice starts 0.5 s in (mix.py VO=0.5), so every cue below is tighten.py time + 0.5.
HEADER.ep='12';
(function(){
const DUR=60.2, O=.5;
const I=window.INK, {wash,mk,draw,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const RAW=[
 [0.06,'Twelve reels, one book,'],
 [1.769,'and today, the last episode.'],
 [3.648,'If all of Ikigai had to fit on one small note,'],
 [6.862,'what would you write?'],
 [7.888,'At the end of the book, Héctor García and Francesc Miralles'],
 [11.408,'give ten rules of their own. Stay active,'],
 [13.771,'don’t retire.'],
 [14.821,'Take it slow.'],
 [15.758,'Don’t fill your stomach.'],
 [17.044,'Keep good friends close.'],
 [18.589,'Get fit for your next birthday.'],
 [20.065,'Smile.'],
 [20.874,'Reconnect with nature.'],
 [22.101,'Give thanks.'],
 [23.122,'Live in the moment.'],
 [24.209,'And follow your ikigai.'],
 [26.101,'A morning walk in the park, with a friend,'],
 [28.295,'slowly:'],
 [29.551,'four rules at once.'],
 [31.257,'But remember: these rules come from what people in one village said,'],
 [35.146,'not hard'],
 [35.358,'scientific proof.'],
 [36.915,'And that four-circle diagram'],
 [39.147,'didn’t come from Japan. It came later, from the internet.'],
 [41.656,'Today, out of the ten, just'],
 [43.337,'pick one rule.'],
 [44.466,'Like dinner:'],
 [46.009,'stop a little before you’re full.'],
 [47.94,'Just one rule,'],
 [49.009,'but for one whole week.'],
 [50.235,'Ten rules,'],
 [51.104,'one circle,'],
 [52.157,'twelve reels in one.'],
 [53.514,'Tell me in the comments:'],
 [54.424,'your rule:'],
 [55.259,'take it slow,'],
 [56.131,'or live in the moment?'],
];
const SUBS=RAW.map(([t,s])=>[t+O,s]);
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(59.4);
SUB_END[19]=SUBS[21][0]-.05; // "not hard" is a 0.2 s chunk: merge it into the line before
SUBS[20]=[SUBS[20][0],''];SUB_END[20]=SUBS[20][0];
SUBS[21]=[SUBS[21][0],'not hard scientific proof.'];
// part ends (hold lines across part gaps)
SUB_END[3]=7.668+O+.15;SUB_END[10]=19.845+O+.15;SUB_END[18]=31.037+O+.15;SUB_END[23]=41.436+O+.15;SUB_END[29]=50.015+O+.15;

const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed,tone=1){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a*tone,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a*tone)}

// ---------- strokes (built once, fixed seeds) ----------
// S1: twelve dots (blots, drawn live), a small note
const note=[mk([[330,880,.6],[750,860,1]],{w:10,tone:TONE.nong,dry:.55,prof:'tip',seed:1101}),
  mk([[750,860,.8],[765,1140,.7]],{w:9,tone:TONE.nong,dry:.6,prof:'tip',seed:1102}),
  mk([[765,1140,.7],[345,1160,.9]],{w:10,tone:TONE.nong,dry:.55,prof:'tip',seed:1103}),
  mk([[345,1160,.7],[330,880,.6]],{w:9,tone:TONE.zhong,dry:.6,prof:'tip',seed:1104})];
// S2/S3: hanging-scroll edge and one dash per rule
const scroll=mk([[150,600,.6],[155,900,1],[150,1240,.5]],{w:14,tone:TONE.nong,dry:.55,prof:'tip',seed:1201});
const dashes=Array.from({length:10},(_,i)=>{const y=650+(i%5)*125;return mk([[190,y-14,.6],[245,y-18,1],[270,y-15,.4]],{w:11,tone:i===9?TONE.jiao:TONE.nong,dry:.5,prof:'tip',seed:1210+i})});
const scroll2=mk([[150,600,.6],[146,900,1],[152,1240,.5]],{w:14,tone:TONE.nong,dry:.55,prof:'tip',seed:1301});
const RULES=['stay active, don’t retire','take it slow','don’t fill your stomach','good friends close','fit for your next birthday',
  'smile','reconnect with nature','give thanks','live in the moment','follow your ikigai'];
// S3 walk: ground path, two figures, sun, grass
const path=mk([[120,1180,.5],[420,1160,1],[700,1175,.8],[960,1150,.4]],{w:16,tone:TONE.zhong,dry:.6,prof:'tip',seed:1311});
const grass=[0,1,2,3].map(i=>mk([[200+i*190,1185,.9],[205+i*190+(i%2?10:-10),1130,.3]],{w:7,tone:TONE.nong,dry:.5,prof:'tip',seed:1320+i}));
const legs=[0,1].map(i=>[mk([[0,0,1],[-12,70,.6]],{w:6,tone:TONE.jiao,dry:.4,prof:'tip',seed:1330+i*2}),mk([[0,0,1],[14,70,.6]],{w:6,tone:TONE.jiao,dry:.4,prof:'tip',seed:1331+i*2})]);
// S4: village roofs, four pale circles, the slash
const roofs=[[330,980,.8],[540,940,1],[750,990,.75]].map(([x,y,s],i)=>[
  mk([[x-110*s,y,.5],[x,y-70*s,1],[x+110*s,y,.5]],{w:16*s,tone:TONE.jiao,dry:.5,prof:'brush',seed:1401+i*3}),
  mk([[x-75*s,y+5,.7],[x-75*s,y+110*s,.5]],{w:8*s,tone:TONE.zhong,dry:.6,prof:'tip',seed:1402+i*3}),
  mk([[x+75*s,y+5,.7],[x+75*s,y+110*s,.5]],{w:8*s,tone:TONE.zhong,dry:.6,prof:'tip',seed:1403+i*3})]);
const four=[[-110,-100],[110,-100],[-110,100],[110,100]].map(([dx,dy],i)=>mk(circlePts(540+dx,940+dy,175,-1.9+i*.7,5.9,40,70+i),{w:18,tone:TONE.dan,dry:.6,wet:.15,prof:'enso',seed:1411+i,nb:30}));
const slash=mk([[130,1000,.5],[420,960,1],[700,985,.9],[950,935,.6]],{w:52,tone:TONE.jiao,dry:.85,prof:'nail',seed:1441,nb:56});
// S5: ten dashes in a row, one circled; bowl; seven dots
const row=Array.from({length:10},(_,i)=>mk([[150+i*82,900,.6],[195+i*82,895,1],[205+i*82,898,.4]],{w:12,tone:TONE.nong,dry:.5,prof:'tip',seed:1501+i}));
const pickC=mk(circlePts(150+2*82+28,898,58,-1.9,5.9,24,81),{w:9,tone:TONE.jiao,dry:.5,prof:'enso',seed:1521});
const bowl=mk([[330,900,.6],[380,1060,1],[540,1110,1],[700,1060,1],[750,900,.6]],{w:18,tone:TONE.jiao,dry:.45,prof:'brush',seed:1531});
const bowlRim=mk([[330,900,.5],[540,925,.8],[750,900,.5]],{w:8,tone:TONE.zhong,dry:.6,prof:'tip',seed:1532});
const line80=mk([[360,955,.6],[720,955,.6]],{w:5,tone:TONE.zhong,dry:.7,prof:'tip',seed:1533});
// S6: closing enso
const ensoEnd=mk(circlePts(540,860,300,-1.9,5.9,52,98),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:1601,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));
const RT=[12.0,14.3,15.35,16.3,17.6,20.62,21.42,22.65,23.67,24.76]; // when each rule is painted

function ruleRow(i,t,am){const y=650+(i%5)*125;draw(dashes[i],P(t,RT[i],RT[i]+.35),am);
  title(String(i+1),232,y-34,30,ss(seg(t,RT[i],RT[i]+.3))*am,{alpha:.55});
  title(RULES[i],300,y,i===9?58:52,ss(seg(t,RT[i]+.1,RT[i]+.5))*am,{align:'left',italic:true,alpha:i===9?.95:.88})}

function draw_(t){
  let shake=[0,0];
  // S1 0–8.35 twelve reels, one note, "?"
  if(t<8.6){const am=fade(t,8.0,8.4),ad=fade(t,4.0,4.4);
    for(let i=0;i<12;i++){const a=ss(seg(q12(t),.6+i*.1,.75+i*.1))*ad;if(a>0)blot(L.wet,210+i*60,760,13+(i%3)*2,.78*a,i,1,i)}
    title('12 reels  ·  1 book',W/2,640,60,ss(seg(t,.7,1.2))*ad,{italic:true,alpha:.85});
    title('the last episode',W/2,900,52,ss(seg(t,2.3,2.8))*ad,{italic:true,alpha:.8});
    if(t>4.1){note.forEach((s,i)=>draw(s,P(t,4.2+i*.25,4.5+i*.25),am));
      title('all of it, on one note?',W/2,700,54,ss(seg(t,5.0,5.5))*am,{italic:true,alpha:.85});
      title('?',W/2,1060,170,ss(seg(t,7.4,7.8))*am,{italic:true,alpha:.92})}
  }
  // S2 8.39–20.5 IKIGAI · rules 1–5
  if(t>8.3&&t<20.7){const a1=fade(t,11.5,11.9),am=fade(t,20.2,20.6);
    title('IKIGAI',W/2,620,118,ss(seg(t,8.5,9.3))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,720,40,ss(seg(t,9.5,10.3))*a1,{italic:true,alpha:.75});
    title('the book’s last chapter',W/2,1150,46,ss(seg(t,10.1,10.6))*a1,{italic:true,alpha:.7});
    if(t>11.8){title('10  RULES',W/2,470,64,ss(seg(t,11.9,12.4))*am,{track:12});
      draw(scroll,P(t,11.9,12.4),am);for(let i=0;i<5;i++)ruleRow(i,t,am)}
  }
  // S3 20.56–31.6 rules 6–10, then the slow walk
  if(t>20.4&&t<31.8){const a1=fade(t,26.2,26.6),am=fade(t,31.3,31.7);
    title('10  RULES',W/2,470,64,a1*ss(seg(t,20.4,20.6)),{track:12});
    draw(scroll2,P(t,20.5,20.9),a1);for(let i=5;i<10;i++)ruleRow(i,t,a1);
    if(t>26.4){
      wash(L.wet,790,640,70,.42*ss(seg(t,26.6,27.4))*am);
      draw(path,P(t,26.6,27.3),am);grass.forEach((s,i)=>draw(s,P(t,27.2+i*.12,27.4+i*.12),am));
      const walk=q12(t)-26.6,ap=ss(seg(t,27.0,27.6))*am;
      [[360,0],[470,1]].forEach(([x0,k])=>{const x=x0+walk*14,y=990,step=Math.floor(q12(t)*3)%2;
        person(x,y,.9,ap,1340+k,k?.85:1);
        if(ap>0){const lg=legs[k];for(let j=0;j<2;j++){const s=lg[j];const dx=(j===step?8:-4);
          // legs drawn from the robe hem, swapped on twos
          I.g; L.dry.save();L.dry.translate(x+dx*(j?1:-1),y+130);draw(s,1,ap);L.dry.restore()}}});
      title('morning walk  ·  a friend  ·  slow',W/2,560,46,ss(seg(t,26.7,27.2))*am,{italic:true,alpha:.8});
      title('active · slow · friends · nature',W/2,1290,44,ss(seg(t,28.9,29.4))*am,{italic:true,alpha:.75});
      title('4 rules at once',W/2,1370,58,ss(seg(t,30.05,30.5))*am,{italic:true})}
  }
  // S4 31.76–42.1 one village, not proof · four circles · not from Japan
  if(t>31.6&&t<42.3){const a1=fade(t,37.0,37.4),am=fade(t,41.7,42.1);
    roofs.forEach((r,i)=>r.forEach((s,j)=>draw(s,P(t,31.9+i*.35+j*.15,32.3+i*.35+j*.15),a1)));
    title('one village',W/2,640,60,ss(seg(t,32.0,32.5))*a1,{italic:true,alpha:.85});
    title('what people said',W/2,1240,48,ss(seg(t,33.2,33.7))*a1,{italic:true,alpha:.75});
    title('≠ hard proof',W/2,1320,56,ss(seg(t,35.7,36.2))*a1,{italic:true});
    if(t>37.2){four.forEach((s,i)=>draw(s,P(t,37.45+i*.3,37.95+i*.3),am));
      title('the 4-circle diagram',W/2,560,56,ss(seg(t,37.5,38.0))*am,{italic:true,alpha:.85});
      if(t>=39.65){draw(slash,ss(seg(t,39.65,39.9)),am);const k=seg(t,39.65,39.92);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*9,(vnoise(t*60+9)-.5)*9];
        title('not from Japan',W/2,1310,60,ss(seg(t,39.8,40.2))*am,{italic:true});
        title('added later, online',W/2,1390,44,ss(seg(t,40.6,41.0))*am,{italic:true,alpha:.7})}}
  }
  // S5 42.16–50.7 pick one · stop before full · one week
  if(t>42.0&&t<50.9){const a1=fade(t,44.8,45.1),am=fade(t,50.3,50.7);
    title('today: pick one',W/2,640,60,ss(seg(t,42.2,42.7))*a1,{italic:true,alpha:.9});
    row.forEach((s,i)=>draw(s,P(t,42.3+i*.09,42.5+i*.09),a1*(i===2?1:fade(t,43.8,44.2)*.9+.1)));
    draw(pickC,P(t,43.9,44.4),a1);
    if(t>44.9){draw(bowl,P(t,45.0,45.6),am);draw(bowlRim,P(t,45.5,45.8),am);
      mass(L.wet,[[372,965],[708,965],[690,1050],[540,1095],[390,1050]],.3*ss(seg(t,45.8,46.4))*am,5,1534,[0,960,0,1100,1,.5]);
      draw(line80,P(t,46.4,46.7),am);
      title('like dinner',W/2,640,56,ss(seg(t,45.0,45.4))*fade(t,48.2,48.5)*am,{italic:true,alpha:.85});
      title('stop a little before full',W/2,1230,50,ss(seg(t,46.5,47.0))*am,{italic:true});
      if(t>48.3)title('1 rule  ·  7 days',W/2,640,60,ss(seg(t,48.45,48.9))*am,{italic:true});
      for(let i=0;i<7;i++){const a=ss(seg(q12(t),49.5+i*.1,49.65+i*.1))*am;if(a>0)blot(L.wet,330+i*70,1330,12,.75*a,i,1,40+i)}}
  }
  // S6 50.74–60.2 enso, seal, A-or-B
  if(t>50.6){const am=1-ss(seg(t,59.4,60.0)),ai=fade(t,53.9,54.3);
    draw(ensoEnd,P(t,50.74,51.7),am);
    title('10 rules',W/2,850,72,ss(seg(t,50.8,51.2))*am*ai,{italic:true});
    title('1 circle',W/2,940,56,ss(seg(t,51.65,52.0))*am*ai,{italic:true,alpha:.8});
    title('12 reels in one',W/2,1270,50,ss(seg(t,52.7,53.1))*am*ai,{italic:true,alpha:.85});
    if(t>54.0){title('your rule?',W/2,880,64,ss(seg(t,54.9,55.3))*am,{italic:true});
      title('take it slow',W/2,1270,54,ss(seg(t,55.8,56.2))*am,{italic:true});
      title('or',W/2,1335,38,ss(seg(t,56.6,56.8))*am,{italic:true,alpha:.6});
      title('live in the moment',W/2,1405,54,ss(seg(t,56.7,57.1))*am,{italic:true})}
    if(t>=52.66){const k=seg(t,52.66,52.78);seal(880,1170,96,am*(k>0?1:0),7);if(t<52.88)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>{if(s)inscription(s,t,t0,SUB_END[i])});
  followPill(ss(seg(t,54.3,54.9))*(1-ss(seg(t,59.4,59.9))));
}

function events(){const e=[];
  e.push({t:.4,type:'swell'},{t:.6,type:'drip'},{t:1.2,type:'pluck',k:1},{t:2.3,type:'harm',k:2},{t:4.2,type:'brush'},{t:4.3,type:'pluck',k:0},{t:7.4,type:'pluck',k:4});
  e.push({t:8.39,type:'shot'},{t:8.5,type:'pluck',k:4},{t:10.1,type:'harm',k:1},{t:11.9,type:'brush'},{t:12.0,type:'pluck',k:0});
  RT.forEach((r,i)=>{if(i>0)e.push({t:r,type:'pluck',k:(i*3)%8})});
  e.push({t:20.565,type:'shot'},{t:20.5,type:'brush'},{t:24.76,type:'harm',k:3},{t:26.6,type:'swell'},{t:26.6,type:'brush'},{t:28.9,type:'pluck',k:2},{t:30.05,type:'harm',k:0});
  e.push({t:31.757,type:'shot'},{t:31.9,type:'pluck',k:1},{t:32.6,type:'pluck',k:2},{t:35.7,type:'harm',k:1},{t:37.45,type:'brush'},{t:37.5,type:'pluck',k:3},{t:38.1,type:'pluck',k:5},{t:38.9,type:'silence',d:.72},{t:39.65,type:'slash'});
  e.push({t:42.156,type:'shot'},{t:42.2,type:'pluck',k:1},{t:43.9,type:'harm',k:2},{t:45.0,type:'brush'},{t:45.1,type:'pluck',k:0},{t:46.4,type:'drip'},{t:48.45,type:'pluck',k:3},{t:49.5,type:'harm',k:4});
  e.push({t:50.735,type:'shot'},{t:50.74,type:'brush'},{t:50.9,type:'pluck',k:0},{t:51.7,type:'pluck',k:2},{t:52.66,type:'seal'},{t:55.8,type:'pluck',k:3},{t:56.7,type:'harm',k:2});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
