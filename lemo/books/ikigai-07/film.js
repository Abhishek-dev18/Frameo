// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 07/12
// Topic: "flow: getting lost in the work". The book borrows Mihaly Csikszentmihalyi's term for full immersion and gives
// three hints: a task a little hard but not impossible, a clear goal, one task at a time. Why single-tasking: switching
// between tasks can cost up to 40% of productive time (APA, David Meyer). Honest catch: reels also make time fly, but that
// is not flow (no challenge, no skill growing). Action: one task, a 25-minute timer, phone in another room.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Motif: "one circle = one idea".
// Shots: S1 a figure bent over a desk while a sun wash crosses the sky ("3 hours, gone") vs a heavy mountain ("10 minutes")
//        · S2 IKIGAI title, FLOW, one long river stroke, "named by psychologist Mihaly Csikszentmihalyi", "lost in the work"
//        · S3 three small ensos: a little hard / clear goal / one task; a guitar and a step one level up · S4 four small circles,
//        a dry line zig-zagging between them, "up to 40%", then the catch: a phone, "time flies here too", stillness, a dry
//        slash, "not flow" · S5 an enso clock "25 min", the phone far away, "just this" · S6 enso, three dots, the red seal.
HEADER.ep='07';
(function(){
const DUR=57.8;
const I=window.INK, {wash,mk,draw,drawSeq,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.06,'Ever been so lost in a task that three hours just vanished?'],
 [3.34,'And other times, ten minutes feel like a mountain.'],
 [5.62,'What’s the difference?'],
 [6.36,'In the book Ikigai,'],
 [7.59,'Héctor García and Francesc Miralles'],
 [10.20,'call this state flow.'],
 [11.91,'The name comes from psychologist'],
 [13.32,'Mihaly Csikszentmihalyi.'],
 [15.45,'Flow means'],
 [16.27,'getting completely lost in the work.'],
 [18.01,'The book gives three hints.'],
 [19.14,'The task should be a little hard,'],
 [20.49,'but not impossible.'],
 [21.73,'The goal should be clear.'],
 [22.86,'And one thing at a time,'],
 [23.97,'just one task.'],
 [24.86,'Like a new song on the guitar:'],
 [26.40,'one level above you,'],
 [27.74,'and the mind stays right there.'],
 [29.05,'And multitasking?'],
 [30.29,'It’s really just switching fast.'],
 [32.40,'Per the American Psychological Association,'],
 [35.17,'that switching can eat up to 40% of productive time.'],
 [38.55,'But notice:'],
 [39.44,'time flies on reels too.'],
 [40.95,'That’s not flow.'],
 [41.87,'There’s no challenge,'],
 [43.15,'and no skill grows.'],
 [44.22,'Today, pick one task,'],
 [45.49,'set a 25-minute timer,'],
 [47.18,'phone in another room,'],
 [48.65,'and do only that.'],
 [49.86,'A little hard,'],
 [50.91,'a clear goal,'],
 [51.94,'one task.'],
 [52.74,'Tell me in the comments:'],
 [53.86,'where do you find flow,'],
 [55.95,'at work, or in a hobby?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(57.2);
SUB_END[2]=6.25;SUB_END[9]=17.9;SUB_END[18]=28.95;SUB_END[27]=44.1;SUB_END[31]=49.75;

const ell=(cx,cy,rx,ry,a0,sw,n)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+sw*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return o};
const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a)}

// ---------- strokes (built once, fixed seeds) ----------
// S1: desk, sun arc, mountain
const desk=mk([[260,1130,.6],[540,1135,1],[820,1128,.6]],{w:14,tone:TONE.zhong,dry:.5,prof:'brush',seed:101});
const sunPath=mk(ell(540,980,360,330,Math.PI,Math.PI,30),{w:5,tone:TONE.dan,dry:.6,prof:'tip',seed:102});
const mount=[[560,1240],[680,1000],[740,1040],[820,880],[930,1240]];
// S2: river
const river=mk(Array.from({length:40},(_,k)=>{const u=k/39;return [120+u*840,980+Math.sin(u*7.5)*90*(1-u*.3),.5+.5*Math.sin(u*Math.PI)]}),{w:34,tone:TONE.nong,dry:.45,wet:.25,prof:'brush',seed:201,nb:48});
// S3: three ensos, guitar, steps
const triX=[250,540,830];
const tri=triX.map((x,i)=>mk(circlePts(x,900,115,-1.9,5.9,36,21+i),{w:20,tone:TONE.jiao,dry:.5,wet:.15,prof:'enso',seed:211+i,nb:40}));
const gBody=mk(ell(420,1020,120,140,-1.6,6.1,40),{w:16,tone:TONE.nong,dry:.4,prof:'enso',seed:301});
const gNeck=mk([[470,900,1],[620,700,.8],[660,650,.6]],{w:14,tone:TONE.jiao,dry:.35,prof:'tip',seed:302});
const steps=mk([[650,1240,.6],[760,1240,.8],[760,1140,.9],[870,1140,1]],{w:12,tone:TONE.zhong,dry:.55,prof:'tip',seed:303});
// S4: four small circles + zig-zag switch line, phone, slash
const quad=[[300,820],[780,820],[300,1180],[780,1180]];
const qc=quad.map(([x,y],i)=>mk(circlePts(x,y,70,-1.9,5.9,24,61+i),{w:12,tone:TONE.zhong,dry:.5,prof:'enso',seed:401+i,nb:30}));
const zig=mk([[300,820],[780,1180],[300,1180],[780,820],[300,820],[780,1180]].map(([x,y],i)=>[x+(i%2?-30:30),y,.7]),{w:7,tone:TONE.nong,dry:.7,prof:'tip',seed:410});
const phone=mk([[460,780],[460,1120],[620,1120],[620,780],[460,780]],{w:10,tone:TONE.jiao,dry:.25,prof:'tip',seed:420});
const slash=mk([[260,1150,.6],[540,950,1],[830,750,.7]],{w:58,tone:TONE.jiao,dry:.82,prof:'nail',seed:501,nb:56});
// S5: enso clock, far phone
const clock=mk(circlePts(380,900,150,-1.57,5.2,40,71),{w:22,tone:TONE.jiao,dry:.45,wet:.15,prof:'enso',seed:511,nb:44});
const hand=mk([[380,900,1],[380,790,.6]],{w:9,tone:TONE.jiao,dry:.3,prof:'tip',seed:512});
const phone2=mk([[840,820],[840,900],[885,900],[885,820],[840,820]],{w:6,tone:TONE.jiao,dry:.2,prof:'tip',seed:513});
const away=mk([[560,960,.4],[700,930,1],[820,900,.5]],{w:8,tone:TONE.zhong,dry:.6,prof:'tip',seed:514});
const ensoEnd=mk(circlePts(540,820,290,-1.9,5.9,52,31),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:701,nb:56});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–6.25 lost hours vs a mountain
  if(t<6.9){const am=fade(t,6.2,6.8),a1=fade(t,3.2,3.6);
    draw(desk,P(t,.2,.8),a1);person(400,970,1.0,ss(seg(q12(t),.5,1.1))*a1,131);
    draw(sunPath,P(t,.8,2.6),a1*.8);
    const u=ss(seg(t,.8,2.8)),sx=540-Math.cos(u*Math.PI)*360,sy=980-Math.sin(u*Math.PI)*330;
    wash(L.wet,sx,sy,46,.5*ss(seg(t,.8,1.2))*a1);
    title('3 hours, gone',W/2,560,64,ss(seg(t,1.6,2.1))*a1,{italic:true,alpha:.85});
    if(t>3.3){mass(L.wet,mount,.55*ss(seg(q12(t),3.4,4.2))*am,8,51,[0,880,0,1240,1,.5]);
      person(400,1080,.75,ss(seg(q12(t),3.7,4.2))*am,132);
      title('10 minutes',W/2,560,64,ss(seg(t,3.5,4.0))*am,{italic:true,alpha:.85});
      if(t>5.6)title('the difference?',W/2,1400,58,ss(seg(t,5.65,6.0))*am,{italic:true,alpha:.9})}
  }
  // S2 6.36–17.9 IKIGAI · FLOW · river
  if(t>6.2&&t<18.6){const am=fade(t,17.8,18.5),a1=fade(t,9.9,10.3);
    title('IKIGAI',W/2,560,118,ss(seg(t,6.4,7.2))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,650,40,ss(seg(t,7.6,8.4))*a1,{italic:true,alpha:.75});
    if(t>10.1){title('FLOW',W/2,600,150,ss(seg(t,10.2,10.9))*am,{track:18});
      draw(river,P(t,10.3,11.8),am);
      title('named by psychologist',W/2,1240,40,ss(seg(t,11.95,12.4))*am*fade(t,15.3,15.6),{italic:true,alpha:.65});
      title('Mihaly Csikszentmihalyi',W/2,1310,52,ss(seg(t,13.35,13.9))*am*fade(t,15.3,15.6),{italic:true,alpha:.9});
      if(t>15.4)title('lost in the work',W/2,1280,58,ss(seg(t,16.3,16.8))*am,{italic:true,alpha:.9})}
  }
  // S3 18.0–28.95 three hints + guitar
  if(t>17.9&&t<29.6){const a1=fade(t,24.5,24.9),am=fade(t,28.9,29.5);
    title('three hints',W/2,600,64,ss(seg(t,18.05,18.5))*a1,{italic:true,alpha:.85});
    const lab=['a little hard','clear goal','one task'],t0=[19.14,21.73,22.86];
    tri.forEach((s,i)=>{draw(s,P(t,t0[i]-.1,t0[i]+.6),a1);title(lab[i],triX[i],1080,36,ss(seg(t,t0[i],t0[i]+.4))*a1,{italic:true,alpha:.85})});
    if(t>20.4)title('not impossible',triX[0],1140,28,ss(seg(t,20.5,20.9))*a1,{italic:true,alpha:.6});
    if(t>24.6){title('a new song',W/2,600,58,ss(seg(t,24.9,25.4))*am,{italic:true,alpha:.85});
      draw(gBody,P(t,24.9,25.6),am);wash(L.wet,420,1040,30,.5*ss(seg(q12(t),25.5,25.8))*am);draw(gNeck,P(t,25.5,26.0),am);
      draw(steps,P(t,26.4,27.1),am);blot(L.dry,870,1100,11,.9*ss(seg(t,27.0,27.1))*am,0,1,141);
      title('one level up',800,1320,40,ss(seg(t,26.5,26.9))*am,{italic:true,alpha:.8});
      if(t>27.7)title('mind: right here',W/2,1420,46,ss(seg(t,27.8,28.2))*am,{italic:true,alpha:.9})}
  }
  // S4 29.05–44.1 multitasking, then the catch
  if(t>28.9&&t<44.8){const a1=fade(t,38.3,38.7),am=fade(t,44.0,44.6);
    title('multitasking?',W/2,600,64,ss(seg(t,29.1,29.6))*a1,{italic:true,alpha:.85});
    qc.forEach((s,i)=>draw(s,P(t,29.3+i*.2,29.8+i*.2),a1*(1-.6*ss(seg(t,32.6,33.2)))));
    draw(zig,P(t,30.3,32.0),a1*fade(t,32.6,33.2));
    title('switching',W/2,1000,44,ss(seg(t,30.6,31.0))*a1*fade(t,32.3,32.6),{italic:true,alpha:.8});
    if(t>32.3){title('up to',W/2,960,40,ss(seg(t,35.2,35.6))*a1,{italic:true,alpha:.7});
      title('40%',W/2,1080,150,ss(seg(t,35.3,35.9))*a1,{track:4});
      title('of productive time',W/2,1170,40,ss(seg(t,36.0,36.4))*a1,{italic:true,alpha:.75});
      title('APA',W/2,1250,30,ss(seg(t,32.5,32.9))*a1,{alpha:.5,track:6})}
    if(t>38.4){title('but notice',W/2,600,52,ss(seg(t,38.6,39.0))*am,{italic:true,alpha:.7});
      draw(phone,P(t,39.4,40.0),am);wash(L.wet,540,950,60,.06*ss(seg(t,39.8,40.2))*am);
      title('time flies here too',W/2,1220,44,ss(seg(t,39.6,40.0))*am*fade(t,40.6,40.8),{italic:true,alpha:.8});
      if(t>=40.95&&t<44.8){draw(slash,ss(seg(t,40.95,41.2)),am);const k=seg(t,40.95,41.25);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*10,(vnoise(t*60+9)-.5)*10];
        title('not flow',W/2,1240,72,ss(seg(t,41.1,41.5))*am,{italic:true});
        title('no challenge  ·  no skill grows',W/2,1340,40,ss(seg(t,41.9,43.4))*am,{italic:true,alpha:.75})}}
  }
  // S5 44.22–49.75 today
  if(t>44.1&&t<50.4){const am=fade(t,49.7,50.3);
    title('today',W/2,600,64,ss(seg(t,44.3,44.8))*am,{italic:true,alpha:.85});
    draw(clock,P(t,45.5,46.3),am);draw(hand,P(t,46.2,46.5),am);
    title('25 min',380,1120,44,ss(seg(t,45.8,46.2))*am,{italic:true,alpha:.85});
    draw(away,P(t,47.2,47.7),am);draw(phone2,P(t,47.6,47.9),am);
    title('phone away',860,1000,36,ss(seg(t,47.4,47.8))*am,{italic:true,alpha:.8});
    if(t>48.6)title('just this one task',W/2,1330,50,ss(seg(t,48.7,49.1))*am,{italic:true,alpha:.9});
  }
  // S6 49.86–57.8 enso, three dots, seal
  if(t>49.7){const am=1-ss(seg(t,57.1,57.7));
    draw(ensoEnd,P(t,49.86,51.0),am);
    [[420,830],[540,830],[660,830]].forEach(([x,y],i)=>wash(L.wet,x,y,30,.6*ss(seg(q12(t),[49.9,50.9,51.95][i],[50.2,51.2,52.25][i]))*am));
    title('a little hard  ·  clear goal  ·  one task',W/2,1220,40,ss(seg(t,50.0,52.0))*am*fade(t,53.7,54.1),{italic:true,alpha:.85});
    if(t>53.7){title('work',430,1260,54,ss(seg(t,55.4,55.8))*am,{italic:true});title('or',560,1260,40,ss(seg(t,55.8,56.0))*am,{italic:true,alpha:.6});title('hobby',700,1260,54,ss(seg(t,56.0,56.4))*am,{italic:true})}
    if(t>=52.74){const k=seg(t,52.74,52.86);seal(790,1050,96,am*(k>0?1:0),7);if(t<52.95)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,52.3,52.9))*(1-ss(seg(t,57.1,57.6))));
}

function events(){const e=[];
  e.push({t:.2,type:'swell'},{t:.3,type:'brush'},{t:.8,type:'pluck',k:0},{t:1.6,type:'pluck',k:2},{t:3.4,type:'drum'},{t:5.65,type:'pluck',k:3});
  e.push({t:6.36,type:'shot'},{t:6.4,type:'pluck',k:4},{t:10.2,type:'harm',k:2},{t:10.3,type:'brush'},{t:11.0,type:'pluck',k:1},{t:11.6,type:'pluck',k:3},{t:13.35,type:'harm',k:0},{t:16.3,type:'pluck',k:4});
  e.push({t:18.0,type:'shot'},{t:19.04,type:'pluck',k:0},{t:21.63,type:'pluck',k:2},{t:22.76,type:'pluck',k:4},{t:24.9,type:'brush'},{t:25.6,type:'pluck',k:1},{t:26.5,type:'pluck',k:3},{t:26.9,type:'pluck',k:5},{t:27.05,type:'drop'});
  e.push({t:29.05,type:'shot'},{t:29.3,type:'pluck',k:1},{t:30.3,type:'brush'},{t:30.8,type:'pluck',k:4},{t:31.2,type:'pluck',k:0},{t:31.6,type:'pluck',k:3},{t:35.3,type:'drum'},{t:38.6,type:'harm',k:1},{t:39.4,type:'brush'},{t:40.2,type:'silence',d:.7},{t:40.95,type:'slash'});
  e.push({t:44.22,type:'shot'},{t:44.3,type:'pluck',k:1},{t:45.5,type:'brush'},{t:46.3,type:'harm',k:2},{t:47.2,type:'brush'},{t:48.7,type:'pluck',k:4});
  e.push({t:49.86,type:'shot'},{t:49.86,type:'brush'},{t:49.9,type:'pluck',k:0},{t:50.9,type:'pluck',k:2},{t:51.95,type:'pluck',k:4},{t:52.74,type:'seal'});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
