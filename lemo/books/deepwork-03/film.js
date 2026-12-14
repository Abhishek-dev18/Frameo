// One Page · Deep Work (Cal Newport) · EP 03/14
// Topic: "Busyness as proxy for productivity". Newport: when it's hard to measure what good knowledge work is, people fall
// back on doing lots of visible stuff. Desi example: 2 hours decorating exam notes, 0 questions solved. Book cites a McKinsey
// (2012) figure: ~60% of the workweek on electronic communication + internet searching. Catch: emails aren't bad, they're
// needed; busy just isn't proof of results. Action: tonight one line, "what did I make or move forward today?"
// Style: Lemo-Opuscar pixel-rpg via lemo/books/kit-deepwork (rig unchanged). Protected colour = FOCUS cyan.
// Shots: S1 office RPG: hero at desk, counters EMAILS → 50, MEETINGS → 3, DONE! popups, BUSY bar full → dusk, ITEMS MADE: 0
//        S2 title DEEP WORK / Cal Newport → status window LOOKS BUSY (full) vs REAL WORK (low), "BUSY ≠ PRODUCTIVE",
//           "how to measure good work?" → hero on a stage, watching eyes: LOTS OF WORK / IN PUBLIC
//        S3 exam desk: notes with 3 pen colours + highlighter, NOTES ★★★, BUSY SLIME boss, QUESTIONS SOLVED 0 (buzz)
//        S4 week bar MON–SUN, ~60% fills pink: MESSAGES + SEARCH (McKinsey, cited in the book) → catch: ✓ emails needed / X busy ≠ proof
//        S5 quest log: tonight 1 line, "what did I MAKE?", output not activity → QUEST ACCEPTED
//        S6 callback LOOKING BUSY: EASY (grey) / SHOWING WORK: HARD (cyan), choice BUSY / PRODUCTIVE with the hand cursor
// Voice starts 0.5 s in (mix.py VO=0.5): every cue below is tighten.py time + 0.5.
(function(){
const O=.5, DUR=59.1;
const RAW=[
[0.06,'All day at the office: 50 email replies,'],[3.079,'3 meetings, "done" on every message.'],[5.808,'By evening it felt like a lot of work.'],
[8.084,'But really,'],[8.848,'what got made?',9.3],
[9.508,'Cal Newport,'],[10.633,'in Deep Work, calls this:'],[12.259,'mistaking busyness for productivity.'],
[14.485,'When good work is hard to measure, we do what’s visible:'],[19.07,'lots of work,'],[20.136,'in front of everyone.',20.9],
[21.085,'Like before an exam: 2 hours decorating notes.'],[24.02,'3 colour pens, a highlighter, neat headings.'],[26.944,'The desk looked so busy,'],[28.566,'but not one question got solved.',30.0],
[30.174,'The book cites a McKinsey study:'],[32.224,'knowledge workers spend about 60% of the week'],[35.108,'on messages and internet search.'],
[37.75,'But here’s the catch:'],[39.205,'emails aren’t bad, they’re needed.'],[41.384,'Being busy just'],[42.649,'isn’t proof of results.',43.85],
[44.056,'Tonight, write just one line:'],[46.292,'what did I make today,'],[48.16,'or move forward?'],[49.585,'Not activity,'],[50.533,'write the output.',51.3],
[51.497,'Looking busy is easy,'],[53.207,'showing work is hard.'],[54.541,'Comment: is your day more busy,'],[56.809,'or productive?',DUR-.3],
];
const SUBS=[];RAW.forEach(([t,s,e])=>{const t1=e!==undefined?e+O:undefined;if(SUBS.length&&SUBS[SUBS.length-1][1]===s){SUBS[SUBS.length-1][2]=t1;return}SUBS.push([t+O,s,t1])});
const c=t=>t+O;
const SH=[0,c(9.4),c(21.0),c(30.08),c(43.95),c(51.4),DUR];
const ev=[];const E=(t,type,k=0)=>ev.push({t:+t.toFixed(3),type,k});
SH.slice(1,-1).forEach(t=>E(t,'shot'));
// S1
for(let i=0;i<10;i++)E(c(0.4+i*.26),'tick');E(c(3.079),'open');for(let i=0;i<3;i++)E(c(3.3+i*.5),'blip',i);
for(let i=0;i<4;i++)E(c(4.4+i*.3),'ping',i);E(c(5.808),'levelup');E(c(8.084),'down');E(c(8.848),'buzz');E(c(8.848),'shake');
// S2
E(c(9.55),'title');E(c(12.259),'open');E(c(12.6),'up');E(c(13.2),'down');E(c(14.485),'blip',3);E(c(19.07),'appear');E(c(20.136),'blip',1);
// S3
E(c(21.1),'swirl');for(let i=0;i<6;i++)E(c(24.1+i*.4),'blip',i%3);E(c(26.944),'appear');E(c(28.566),'buzz');E(c(28.566),'shake');
// S4
E(c(30.3),'open');for(let i=0;i<7;i++)E(c(32.4+i*.35),'tick');E(c(35.108),'blip',2);E(c(37.75),'open');E(c(39.205),'blip',1);E(c(41.384),'blip',3);E(c(42.649),'ko');
// S5
E(c(44.1),'open');E(c(46.292),'tick');E(c(48.16),'tick');E(c(49.585),'tick');E(c(50.533),'tick');E(c(50.9),'fanfare');
// S6
E(c(51.6),'shimmer');E(c(53.207),'levelup');E(c(54.541),'open');E(c(55.6),'blip',2);E(c(56.809),'blip',0);
const shakeAt=[c(8.848),c(28.566)];
function shakeOff(t){for(const s of shakeAt){const k=Math.floor((t-s)*24);if(k>=0&&k<8)return [3,3,2,2,1,1,1,0][k]*(k%2?-1:1)}return 0}

const EYE=PX.spr(['.kkkkk.','kwwwwwk','kwwbbwk','kwwbbwk','.kkkkk.'],{k:PX.C.ink,w:PX.C.white,b:PX.C.navy});
const STAR=PX.spr(['..k..','.kyk.','kyyyk','.kyk.','k.k.k'],{k:PX.C.ink,y:PX.C.yellow});
const PEN=(col)=>PX.spr(['kk','kc','kc','kc','kc','kc','kc','kk','.k'],{k:PX.C.ink,c:col});

function office(P,t,dusk){const{fb,C}=P;
 fb.gradV(0,20,180,110,dusk?[C.plum,C.rose,C.clay]:[C.dslate,C.slate,C.slate]);
 // window
 fb.rect(118,30,52,40,C.ink);fb.gradV(120,32,48,36,dusk?[C.rose,C.amber,C.orange]:[C.blue,C.cyan,C.cyan]);fb.vline(144,32,68,C.ink);fb.hline(120,168,50,C.ink);
 fb.gradV(0,130,180,94,[C.dbrown,C.brown,C.dbrown]);for(let x=0;x<180;x+=20)fb.vline(x,130,224,C.dbrown);
 // desk + monitor
 fb.rect(20,150,140,6,C.ink);fb.rect(21,151,138,4,C.tan);fb.rect(26,156,4,40,C.ink);fb.rect(150,156,4,40,C.ink);
 fb.rect(66,118,48,30,C.ink);fb.rect(68,120,44,24,C.navy);fb.rect(86,148,8,3,C.ink)}
function S1(P,t){const{fb,C}=P;const dusk=t>c(5.808);office(P,t,dusk);
 // screen: mail stream
 if(!dusk){for(let i=0;i<3;i++){const y=122+((Math.floor(t*6)+i*3)%8)*2.5;fb.blit(P.MAIL,72+i*13,Math.round(y))}}
 else {P.textC(fb,'5:59',90,128,C.yellow)}
 fb.blit(P.HERO_BACK,84,160);
 // stat window
 const x=P.slide(t,c(0.2),-100,6);P.win(fb,x,26,104,64);
 const em=Math.min(50,Math.floor(P.seg(t,c(0.3),c(3.0))*50));const mt=t>c(4.8)?3:t>c(4.0)?2:t>c(3.3)?1:0;
 P.text(fb,'EMAILS',x+8,34,C.white,C.night);P.text(fb,String(em),x+70,34,C.yellow,C.night);
 P.text(fb,'MEETINGS',x+8,48,C.white,C.night);P.text(fb,String(mt),x+70,48,C.yellow,C.night);
 P.text(fb,'BUSY',x+8,64,C.white,C.night);P.bar(fb,x+36,65,60,P.seg(t,c(0.3),c(5.6)),C.pink,C.white);
 if(t>c(5.808)&&t<c(8.0)){P.text(fb,'MAX!',x+70,76,C.pink,C.night)}
 // DONE popups
 if(t>c(4.4)&&t<c(5.9)){for(let i=0;i<4;i++){if(t<c(4.4+i*.3))continue;const k=t-c(4.4+i*.3);const px=[22,120,40,130][i],py=100-Math.round(k*12);P.win(fb,px,py,38,14);P.textC(fb,'DONE!',px+19,py+3,C.lime,C.night)}}
 if(t>c(8.084)){const y=P.slide(t,c(8.084),230,96);P.win(fb,24,y,132,40);P.textC(fb,'ITEMS MADE',90,y+8,C.white,C.night);
  const b=Math.floor((t-c(8.848))*6)%2;P.textC(fb,t>c(8.848)?'0':'...',90,y+22,t>c(8.848)?(b?C.red:C.hot):C.steel,C.night)}}
function S2(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 for(let i=0;i<30;i++){const x=Math.floor(P.hash(i,5)*180),y=22+Math.floor(P.hash(i,6)*200);if(Math.floor(t*2+i)%6)fb.px(x,y,i%5?C.slate:C.fc)}
 if(t<c(12.259)){if(t>c(9.55)){P.title(fb,'DEEP',90,66,3);P.title(fb,'WORK',90,96,3)}
  if(t>c(9.9)){P.win(fb,40,134,100,20);P.textC(fb,'Cal Newport',90,140,C.yellow,C.night)}fb.blit(P.HERO,84,190);return}
 if(t<c(19.07)){const x=P.slide(t,c(12.259),190,8);P.win(fb,x,30,164,76);P.textC(fb,'THE BUSY TRAP',x+82,38,C.yellow,C.night);
  P.text(fb,'LOOKS BUSY',x+10,58,C.white,C.night);P.bar(fb,x+80,59,74,P.seg(t,c(12.4),c(13.0)),C.pink,C.white);
  P.text(fb,'REAL WORK',x+10,74,C.white,C.night);P.bar(fb,x+80,75,74,.15*P.seg(t,c(12.9),c(13.4)),C.fc,C.fw);
  if(t>c(13.4))P.textC(fb,'BUSY ≠ PRODUCTIVE',x+82,90,C.fc,C.night);
  if(t>c(14.485)){const y=P.slide(t,c(14.485),230,124);P.win(fb,16,y,148,34);P.textC(fb,'GOOD WORK = ?',90,y+7,C.white,C.night);P.textC(fb,'hard to measure',90,y+20,C.steel,C.night)}
  fb.blit(P.HERO,84,190);return}
 // stage: visible busyness
 fb.rect(30,176,120,6,C.ink);fb.rect(31,177,118,4,C.brown);
 for(let i=0;i<6;i++){const sx=i*30+4,sy=196+(i%2)*10;if(t>c(19.1+i*.1))fb.blit(EYE,sx,sy)}
 const sp=Math.floor(t*4)%2;fb.gradV(70,40,40,136,[C.night,C.slate,C.dslate]);
 fb.blit(P.HERO,84,156);for(let i=0;i<4;i++){const a=t*3+i*1.6;fb.blit(P.MAIL,86+Math.round(Math.cos(a)*18),146+Math.round(Math.sin(a)*8))}
 P.win(fb,20,40,140,20);P.textC(fb,'LOTS OF WORK',90,47,C.pink,C.night);
 if(t>c(20.136)){P.win(fb,40,64,100,20);P.textC(fb,'IN PUBLIC',90,71,sp?C.yellow:C.amber,C.night)}}
function S3(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.dslate,C.night,C.night]);
 P.win(fb,30,26,120,18);P.textC(fb,'EXAM: TOMORROW',90,31,C.white,C.night);
 // desk
 fb.rect(10,150,160,6,C.ink);fb.rect(11,151,158,4,C.tan);
 // notebook
 fb.rect(30,82,120,66,C.ink);fb.rect(32,84,116,62,C.sand);fb.vline(90,84,146,C.clay);
 const lines=Math.floor(P.seg(t,c(21.3),c(26.9))*12);const cols=[C.red,C.blue,C.green];
 for(let i=0;i<lines;i++){const side=i%2,row=Math.floor(i/2);const x=36+side*58,y=90+row*9;fb.rect(x,y,i<2?36:48,2,cols[i%3]);if(i%4==1)fb.rect(x-1,y-1,30,4,C.yellow),fb.rect(x,y,i<2?36:48,2,cols[i%3])}
 if(t>c(24.02)){[C.red,C.blue,C.green].forEach((col,i)=>{const y=P.slide(t,c(24.02+i*.3),-20,138);fb.blit(PEN(col),148+i*5,y-8)});const y=P.slide(t,c(25.0),-20,138);fb.blit(PEN(C.yellow),164,y-8)}
 fb.blit(P.HERO_BACK,84,172);
 if(t>c(26.944)&&t<c(28.566)){P.win(fb,40,50,100,22);P.text(fb,'NOTES',50,57,C.white,C.night);for(let i=0;i<3;i++)fb.blit(STAR,98+i*10,57)}
 if(t>c(26.944)){P.slime(fb,150,196,t);P.text(fb,'BUSY',146,186,C.pink,C.night)}
 if(t>c(28.566)){const y=P.slide(t,c(28.566),230,50);P.win(fb,20,y,140,24);P.text(fb,'QUESTIONS SOLVED',28,y+8,C.white,C.night);const b=Math.floor(t*6)%2;P.text(fb,'0',140,y+8,b?C.red:C.hot,C.night)}}
const DAYS=['M','T','W','T','F','S','S'];
function S4(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 if(t<c(37.75)){const x=P.slide(t,c(30.2),190,8);P.win(fb,x,28,164,30);P.textC(fb,'McKINSEY STUDY',x+82,34,C.yellow,C.night);P.textC(fb,'cited in the book',x+82,46,C.steel,C.night);
  // week bar
  if(t>c(32.224)){const f=P.seg(t,c(32.4),c(34.8))*0.6;P.win(fb,8,70,164,70);P.textC(fb,'1 WORK WEEK',90,77,C.white,C.night);
   fb.rect(16,92,148,20,C.ink);fb.rect(17,93,146,18,C.night);fb.rect(17,93,Math.round(146*f),18,C.pink);
   for(let i=1;i<7;i++)fb.vline(17+Math.round(146*i/7),93,110,C.ink);DAYS.forEach((d,i)=>P.textC(fb,d,17+Math.round(146*(i+.5)/7),116,C.silver,C.night));
   P.textC(fb,Math.round(f*100)+'%',17+Math.round(146*f/2),98,C.white)}
  if(t>c(35.108)){P.win(fb,20,150,140,22);P.textC(fb,'MESSAGES + SEARCH',90,157,C.pink,C.night)}
  fb.blit(P.HERO,84,190);for(let i=0;i<3;i++)P.slime(fb,30+i*44+(i>0?40:0),208,t,i);return}
 const x=P.slide(t,c(37.75),-170,8);P.win(fb,x,30,164,24);P.textC(fb,'THE CATCH',x+82,37,C.pink,C.night);
 if(t>c(39.205)){P.win(fb,8,66,164,60);fb.blit(P.MAIL,16,76);P.text(fb,'✓',30,76,C.lime);P.text(fb,'emails are needed',42,76,C.white,C.night);
  if(t>c(41.384)){P.text(fb,'X',30,100,C.red);P.text(fb,'busy = proof',42,100,C.white,C.night);if(t>c(42.649))fb.hline(40,120,104,C.red)}}
 fb.blit(P.HERO,84,178);
 if(t>c(42.649)){const k=Math.floor((t-c(42.649))*12);if(k<6&&k%2)return;if(k<6)P.slime(fb,120,200,t);}
 else P.slime(fb,120,200,t)}
function S5(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.navy,C.night,C.night]);
 const x=P.slide(t,SH[4]+.1,190,8);P.win(fb,x,30,164,130);P.textC(fb,'TONIGHT’S QUEST',x+82,38,C.yellow,C.night);
 P.textC(fb,'write 1 line',x+82,54,C.fc,C.night);
 const items=[['What did I MAKE?',c(46.292)],['What moved forward?',c(48.16)],['Not activity',c(49.585)],['Output',c(50.533)]];
 items.forEach(([s,t0],i)=>{const y=72+i*18;fb.rect(x+10,y-1,9,9,C.ink);fb.rect(x+11,y,7,7,C.night);if(t>t0+.1)P.text(fb,i==2?'X':'✓',x+11,y,i==2?C.red:C.lime);P.text(fb,s,x+24,y,t>t0?C.white:C.steel,C.night)});
 if(t>c(50.9))P.textC(fb,'QUEST ACCEPTED',x+82,146,Math.floor(t*6)%2?C.yellow:C.amber,C.night);
 fb.blit(P.HERO,82,190);P.crystal(fb,110,196,t,4)}
function S6(P,t){const{fb,C}=P;office(P,t,true);
 const up=P.seg(t,c(51.6),c(52.4));fb.blit(P.HERO,30,190);P.crystal(fb,36,180-Math.round(up*10),t,5);
 P.win(fb,14,44,152,52);P.textC(fb,'LOOKING BUSY: EASY',90,54,C.silver,C.night);
 if(t>c(53.207))P.textC(fb,'SHOWING WORK: HARD',90,76,C.fc,C.night);
 if(t>c(54.541)){const x=P.slide(t,c(54.541),190,76);P.win(fb,x,168,98,44);P.text(fb,'BUSY',x+20,176,C.pink,C.night);P.text(fb,'PRODUCTIVE',x+20,193,C.fc,C.night);
  const cur=t>c(56.809)?1:0;P.hand(fb,x+6,176+cur*17,t,true)}}
window.FILM={dur:DUR,ep:'03',subs:SUBS,follow:c(51.497),ev,
 port:t=>t<c(9.4)?(t>c(8.0)?'worry':'smile'):t>c(28.5)&&t<c(30.0)?'worry':t>c(37.7)&&t<c(43.9)?'worry':t>c(50.8)?'smile':'n',
 draw(t,P){const s=shakeOff(t);const sh=[S1,S2,S3,S4,S5,S6];let i=0;while(i<5&&t>=SH[i+1])i++;sh[i](P,t);
  if(s){const d=P.fb.d.slice();const W=P.W;for(let y=20;y<224;y++)for(let x=0;x<W;x++){const sx=Math.min(W-1,Math.max(0,x-s));P.fb.d[y*W+x]=d[y*W+sx]}}},
 mosaic(t){let n=1;SH.slice(1,-1).forEach((s,i)=>{const d=Math.abs(t-s);if(d<.3)n=Math.max(n,1+11*(1-d/.3))});return n},
 lut(t){if(t<.4)return{fade:1-t/.4};if(t>DUR-.8)return{fade:Math.min(1,(t-(DUR-.8))/.6)};return{}}};
})();
