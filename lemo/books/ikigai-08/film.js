// One Page · Ikigai (Héctor García & Francesc Miralles) · EP 08/12
// Topic: "meaning: the logotherapy idea". The book brings in Viennese psychiatrist Viktor Frankl and his logotherapy
// (help in finding life's meaning, looking ahead rather than digging into the past). Frankl spent about 2.5 years in Nazi
// camps and saw that people with a reason to live often held on longer; his own reason was rewriting the manuscript taken
// from him. Frankl's three sources of meaning: a work, a person, your attitude in hard times. Honest catch: meaning doesn't
// fall from the sky, you look for it; and if emptiness lasts weeks, talk to a counsellor. Action: three lines tonight.
// Style: Lemo-Opuscar ink-wash via lemo/books/kit-ikigai (rig unchanged). Motif: "one circle = one idea".
// Shots: S1 a house roof, a desk, a figure → a huge faint hollow enso around a tiny figure ("empty?") · S2 IKIGAI, authors,
//        LOGOTHERAPY, one long path stroke to a small sun wash ("logos = meaning") · S3 dry fence posts + wire ("2½ years"),
//        a figure under a small light ("a reason to live"), an open book of brush lines ("rewrite the book") · S4 three small
//        ensos: work / a person / attitude, then the catch: stillness, a dry flying-white search stroke ("look for it"),
//        two figures side by side ("talk to a counsellor") · S5 three vertical brush columns, one per question · S6 enso,
//        the path inside it, the red seal.
HEADER.ep='08';
(function(){
const DUR=59.4;
const I=window.INK, {wash,mk,draw,blot,mass,circlePts,seal,title,inscription,followPill,TONE,L,seg,ss,vnoise,W}=I;

const SUBS=[
 [0.06,'Everything’s fine: a job, a home.'],
 [3.26,'Yet sometimes it feels empty inside?'],
 [5.06,'Like… what is all this for?'],
 [6.38,'In the book Ikigai,'],
 [7.46,'Héctor García and Francesc Miralles'],
 [10.31,'bring in one doctor’s idea for this:'],
 [12.33,'Vienna psychiatrist Viktor Frankl'],
 [14.99,'and his logotherapy.'],
 [16.51,'In short:'],
 [17.13,'help in finding your life’s meaning.'],
 [19.24,'Frankl spent two and a half years in Nazi camps.'],
 [22.38,'He noticed:'],
 [23.36,'people with a reason to live'],
 [25.51,'often held on longer.'],
 [27.04,'His own reason:'],
 [28.41,'to rewrite the book taken from him in the camp.'],
 [31.56,'For Frankl, meaning comes from three places:'],
 [34.49,'a work,'],
 [35.37,'a person,'],
 [36.31,'and your attitude in hard times.'],
 [38.05,'But notice:'],
 [39.24,'meaning doesn’t fall from the sky,'],
 [40.93,'you have to look for it.'],
 [42.08,'And if the emptiness lasts for weeks,'],
 [43.89,'talk to a counsellor.'],
 [45.88,'Tonight, write three lines.'],
 [47.48,'What work do I get lost in?'],
 [49.08,'Who needs me?'],
 [50.48,'What hard time have I come through?'],
 [52.18,'With a reason,'],
 [52.89,'you can bear the road.'],
 [54.33,'Tell me in the comments:'],
 [55.34,'is your reason'],
 [56.40,'a work, or a person?'],
];
const SUB_END=SUBS.slice(1).map(s=>s[0]-.05);SUB_END.push(58.9);
// hold lines across part gaps
SUB_END[2]=6.25;SUB_END[9]=19.1;SUB_END[15]=31.4;SUB_END[24]=45.75;SUB_END[28]=52.05;

const ell=(cx,cy,rx,ry,a0,sw,n)=>{const o=[];for(let i=0;i<=n;i++){const a=a0+sw*i/n;o.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry])}return o};
const robe=(x,y,s)=>[[x-48*s,y+150*s],[x-30*s,y+40*s],[x,y+22*s],[x+30*s,y+40*s],[x+48*s,y+150*s]];
function person(x,y,s,a,seed){if(a<=0)return;mass(L.wet,robe(x,y,s),.34*a,6*s,seed,[0,y+20*s,0,y+150*s,1,.45]);wash(L.wet,x,y-8*s,30*s,.62*a)}

// ---------- strokes (built once, fixed seeds) ----------
// S1: roof, desk, hollow enso
const roof=mk([[150,900,.5],[290,780,1],[430,900,.6]],{w:16,tone:TONE.nong,dry:.45,prof:'brush',seed:801});
const wallL=mk([[180,900,.6],[180,1060,.5]],{w:9,tone:TONE.zhong,dry:.5,prof:'tip',seed:802});
const wallR=mk([[400,900,.6],[400,1060,.5]],{w:9,tone:TONE.zhong,dry:.5,prof:'tip',seed:803});
const desk=mk([[650,1060,.6],[800,1064,1],[950,1058,.6]],{w:13,tone:TONE.zhong,dry:.5,prof:'brush',seed:804});
const hollow=mk(circlePts(540,960,330,-1.9,5.7,56,81),{w:26,tone:TONE.dan,dry:.6,wet:.1,prof:'enso',seed:805,nb:48});
// S2: long path to a small sun
const path=mk(Array.from({length:36},(_,k)=>{const u=k/35;return [130+u*780,1120-u*230+Math.sin(u*5)*40,.4+.6*Math.sin(u*Math.PI*.9+.1)]}),{w:26,tone:TONE.nong,dry:.5,wet:.2,prof:'brush',seed:811,nb:46});
// S3: fence posts + wire, open book
const posts=[220,380,540,700,860].map((x,i)=>mk([[x,820,.7],[x+4,1180,.9]],{w:14,tone:TONE.jiao,dry:.7,prof:'tip',seed:821+i}));
const wire1=mk([[170,880,.6],[540,890,.9],[910,872,.6]],{w:5,tone:TONE.nong,dry:.75,prof:'tip',seed:830});
const wire2=mk([[170,990,.6],[540,1002,.9],[910,984,.6]],{w:5,tone:TONE.nong,dry:.75,prof:'tip',seed:831});
const pageL=mk([[260,1060,.6],[300,960,.8],[540,985,1]],{w:10,tone:TONE.jiao,dry:.35,prof:'tip',seed:842});
const pageR=mk([[540,985,1],[780,960,.8],[820,1060,.6]],{w:10,tone:TONE.jiao,dry:.35,prof:'tip',seed:843});
const spine=mk([[540,985,.9],[540,1100,.7]],{w:8,tone:TONE.nong,dry:.4,prof:'tip',seed:844});
const lines=[0,1,2].flatMap(r=>[mk([[320,1005+r*28,.5],[500,1015+r*28,.7]],{w:5,tone:TONE.zhong,dry:.6,prof:'tip',seed:850+r}),mk([[580,1015+r*28,.5],[760,1005+r*28,.7]],{w:5,tone:TONE.zhong,dry:.6,prof:'tip',seed:860+r})]);
// S4: three ensos, search stroke
const triX=[250,540,830];
const tri=triX.map((x,i)=>mk(circlePts(x,900,115,-1.9,5.9,36,91+i),{w:20,tone:TONE.jiao,dry:.5,wet:.15,prof:'enso',seed:871+i,nb:40}));
const search=mk([[140,1000,.5],[420,960,1],[700,985,.9],[940,940,.6]],{w:52,tone:TONE.jiao,dry:.85,prof:'nail',seed:881,nb:56});
// S5: three vertical columns
const colX=[290,540,790];
const cols=colX.map((x,i)=>mk([[x,760,.6],[x+6,960,1],[x-4,1180,.7]],{w:22,tone:TONE.nong,dry:.55,wet:.1,prof:'brush',seed:891+i,nb:36}));
// S6: closing enso with a path inside
const ensoEnd=mk(circlePts(540,820,290,-1.9,5.9,52,99),{w:46,tone:TONE.jiao,dry:.55,wet:.2,prof:'enso',seed:901,nb:56});
const pathIn=mk([[360,960,.4],[520,880,1],[700,760,.5]],{w:14,tone:TONE.zhong,dry:.6,prof:'tip',seed:902});

const q12=t=>Math.floor(t*12)/12;
const P=(t,a,b)=>ss(seg(q12(t),a,b));
const fade=(t,a,b)=>1-ss(seg(t,a,b));

function draw_(t){
  let shake=[0,0];
  // S1 0–6.25 all fine, yet empty
  if(t<6.9){const am=fade(t,6.2,6.8),a1=fade(t,3.1,3.5);
    draw(roof,P(t,.2,.7),a1);draw(wallL,P(t,.6,.8),a1);draw(wallR,P(t,.7,.9),a1);
    title('a home',290,1140,40,ss(seg(t,1.2,1.6))*a1,{italic:true,alpha:.8});
    draw(desk,P(t,.9,1.3),a1);person(800,900,.9,ss(seg(q12(t),1.0,1.5))*a1,831);
    title('a job',800,1140,40,ss(seg(t,1.5,1.9))*a1,{italic:true,alpha:.8});
    title('all fine',W/2,560,64,ss(seg(t,.4,.9))*a1,{italic:true,alpha:.85});
    if(t>3.2){draw(hollow,P(t,3.3,4.3),am);person(540,1000,.55,ss(seg(q12(t),3.5,4.0))*am,832);
      title('empty inside?',W/2,560,64,ss(seg(t,3.5,4.0))*am,{italic:true,alpha:.85});
      if(t>5.0)title('what for?',W/2,1400,58,ss(seg(t,5.1,5.5))*am,{italic:true,alpha:.9})}
  }
  // S2 6.38–19.1 IKIGAI · LOGOTHERAPY · path
  if(t>6.2&&t<19.7){const am=fade(t,19.0,19.6),a1=fade(t,10.0,10.4);
    title('IKIGAI',W/2,560,118,ss(seg(t,6.4,7.2))*a1,{track:14});
    title('Héctor García  &  Francesc Miralles',W/2,650,40,ss(seg(t,7.5,8.3))*a1,{italic:true,alpha:.75});
    if(t>10.2){
      title('one doctor’s idea',W/2,600,52,ss(seg(t,10.4,10.9))*fade(t,12.2,12.5),{italic:true,alpha:.8});
      title('Viktor Frankl',W/2,560,96,ss(seg(t,12.4,13.1))*am,{track:6});
      title('psychiatrist  ·  Vienna',W/2,640,38,ss(seg(t,13.0,13.6))*am,{italic:true,alpha:.7});
      title('LOGOTHERAPY',W/2,1290,72,ss(seg(t,15.0,15.6))*am,{track:12});
      draw(path,P(t,15.2,16.6),am);wash(L.wet,910,880,50,.55*ss(seg(q12(t),16.4,16.9))*am);
      title('logos  =  meaning',W/2,1380,40,ss(seg(t,17.1,17.6))*am,{italic:true,alpha:.75})}
  }
  // S3 19.24–31.4 camps · a reason · the book
  if(t>19.1&&t<32.0){const a1=fade(t,26.8,27.2),am=fade(t,31.3,31.9);
    posts.forEach((s,i)=>draw(s,P(t,19.3+i*.18,19.7+i*.18),a1*(1-.55*ss(seg(t,22.3,22.9)))));
    draw(wire1,P(t,20.3,21.0),a1*(1-.55*ss(seg(t,22.3,22.9))));draw(wire2,P(t,20.6,21.3),a1*(1-.55*ss(seg(t,22.3,22.9))));
    title('2½ years',W/2,600,96,ss(seg(t,19.8,20.4))*a1*fade(t,22.3,22.6),{track:4});
    title('Nazi camps',W/2,1290,44,ss(seg(t,20.8,21.2))*a1*fade(t,22.3,22.6),{italic:true,alpha:.75});
    if(t>22.3){title('a reason to live',W/2,600,58,ss(seg(t,23.4,23.9))*a1,{italic:true,alpha:.85});
      person(540,1040,.8,ss(seg(q12(t),23.4,24.0))*a1,833);wash(L.wet,540,860,40,.45*ss(seg(q12(t),24.2,24.7))*a1);
      title('held on longer',W/2,1330,46,ss(seg(t,25.6,26.0))*a1,{italic:true,alpha:.85})}
    if(t>26.9){title('his own reason',W/2,600,58,ss(seg(t,27.1,27.6))*am,{italic:true,alpha:.85});
      draw(pageL,P(t,28.4,28.9),am);draw(pageR,P(t,28.7,29.2),am);draw(spine,P(t,29.1,29.3),am);
      lines.forEach((s,i)=>draw(s,P(t,29.3+i*.15,29.5+i*.15),am));
      title('rewrite the book',W/2,1260,52,ss(seg(t,29.0,29.5))*am,{italic:true,alpha:.9})}
  }
  // S4 31.56–45.75 three places · the catch · a counsellor
  if(t>31.4&&t<46.4){const a1=fade(t,37.9,38.3),a2=fade(t,41.9,42.3),am=fade(t,45.6,46.2);
    title('meaning comes from',W/2,600,58,ss(seg(t,31.7,32.2))*a1,{italic:true,alpha:.85});
    const lab=['a work','a person','attitude'],t0=[34.49,35.37,36.31];
    tri.forEach((s,i)=>{draw(s,P(t,t0[i]-.1,t0[i]+.5),a1);title(lab[i],triX[i],1080,38,ss(seg(t,t0[i],t0[i]+.4))*a1,{italic:true,alpha:.85})});
    if(t>36.6)title('in hard times',triX[2],1135,28,ss(seg(t,36.8,37.2))*a1,{italic:true,alpha:.6});
    if(t>38.0&&t<42.4){title('but notice',W/2,600,52,ss(seg(t,38.1,38.5))*a2,{italic:true,alpha:.7});
      title('not from the sky',W/2,760,58,ss(seg(t,39.3,39.8))*a2,{italic:true,alpha:.85});
      [[400,840],[560,900],[700,860]].forEach(([x,y],i)=>blot(L.wet,x,y+ss(seg(t,39.5+i*.2,40.3+i*.2))*60,8,.5*ss(seg(t,39.4+i*.2,39.6+i*.2))*a2,0,1,861+i));
      if(t>=40.93){draw(search,ss(seg(t,40.93,41.18)),a2);const k=seg(t,40.93,41.2);if(k>0&&k<1)shake=[(vnoise(t*60)-.5)*9,(vnoise(t*60+9)-.5)*9];
        title('look for it',W/2,1200,72,ss(seg(t,41.05,41.45))*a2,{italic:true})}}
    if(t>42.0){title('empty for weeks?',W/2,600,58,ss(seg(t,42.2,42.7))*am,{italic:true,alpha:.85});
      person(450,960,.85,ss(seg(q12(t),43.9,44.4))*am,834);person(630,960,.85,ss(seg(q12(t),44.1,44.6))*am,835);
      title('talk to a counsellor',W/2,1300,52,ss(seg(t,44.0,44.5))*am,{italic:true,alpha:.9})}
  }
  // S5 45.88–52.05 three lines tonight
  if(t>45.75&&t<52.7){const am=fade(t,51.95,52.6);
    title('tonight  ·  3 lines',W/2,600,64,ss(seg(t,45.95,46.5))*am,{italic:true,alpha:.85});
    const lab=['lost in…','who needs me','came through'],t0=[47.48,49.08,50.48];
    cols.forEach((s,i)=>{draw(s,P(t,t0[i]-.1,t0[i]+.6),am);title(lab[i],colX[i],1270,36,ss(seg(t,t0[i]+.1,t0[i]+.5))*am,{italic:true,alpha:.85})});
  }
  // S6 52.18–59.4 enso, path, seal
  if(t>52.0){const am=1-ss(seg(t,58.7,59.3));
    draw(ensoEnd,P(t,52.18,53.2),am);draw(pathIn,P(t,52.9,53.6),am);
    title('a reason  ·  a road',W/2,1220,44,ss(seg(t,52.4,53.2))*am*fade(t,55.2,55.6),{italic:true,alpha:.85});
    if(t>55.3){title('work',420,1260,54,ss(seg(t,56.5,56.9))*am,{italic:true});title('or',560,1260,40,ss(seg(t,56.9,57.1))*am,{italic:true,alpha:.6});title('a person',720,1260,54,ss(seg(t,57.1,57.5))*am,{italic:true})}
    if(t>=54.33){const k=seg(t,54.33,54.45);seal(790,1050,96,am*(k>0?1:0),7);if(t<54.55)shake=[(vnoise(t*90)-.5)*5,(vnoise(t*90+3)-.5)*5]}
  }
  return {shake};
}

function overlay(t){
  SUBS.forEach(([t0,s],i)=>inscription(s,t,t0,SUB_END[i]));
  followPill(ss(seg(t,53.9,54.5))*(1-ss(seg(t,58.7,59.2))));
}

function events(){const e=[];
  e.push({t:.2,type:'swell'},{t:.2,type:'brush'},{t:.9,type:'pluck',k:0},{t:1.5,type:'pluck',k:2},{t:3.3,type:'harm',k:0},{t:3.5,type:'brush'},{t:5.1,type:'pluck',k:3});
  e.push({t:6.38,type:'shot'},{t:6.4,type:'pluck',k:4},{t:10.4,type:'pluck',k:1},{t:12.4,type:'harm',k:2},{t:15.0,type:'drum'},{t:15.2,type:'brush'},{t:16.5,type:'pluck',k:4},{t:17.2,type:'pluck',k:2});
  e.push({t:19.24,type:'shot'},{t:19.3,type:'brush'},{t:19.8,type:'pluck',k:0},{t:23.4,type:'harm',k:1},{t:24.3,type:'pluck',k:3},{t:27.1,type:'pluck',k:1},{t:28.4,type:'brush'},{t:29.4,type:'pluck',k:4});
  e.push({t:31.56,type:'shot'},{t:34.39,type:'pluck',k:0},{t:35.27,type:'pluck',k:2},{t:36.21,type:'pluck',k:4},{t:38.1,type:'harm',k:1},{t:39.5,type:'drip'},{t:39.9,type:'drip'},{t:40.2,type:'silence',d:.7},{t:40.93,type:'slash'},{t:43.9,type:'pluck',k:1},{t:44.1,type:'pluck',k:3});
  e.push({t:45.88,type:'shot'},{t:46.0,type:'pluck',k:1},{t:47.38,type:'brush'},{t:47.5,type:'pluck',k:0},{t:48.98,type:'brush'},{t:49.1,type:'pluck',k:2},{t:50.38,type:'brush'},{t:50.5,type:'pluck',k:4});
  e.push({t:52.18,type:'shot'},{t:52.18,type:'brush'},{t:52.3,type:'pluck',k:0},{t:53.0,type:'pluck',k:3},{t:54.33,type:'seal'},{t:56.5,type:'harm',k:2});
  return e}

window.FILM={dur:DUR,draw:draw_,overlay,events};
})();
