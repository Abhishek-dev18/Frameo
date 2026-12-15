// One Page · Deep Work (Cal Newport) · EP 04/14
// Topic: "Attention residue: the task-switch hangover". Newport brings in Sophie Leroy's idea: when you switch tasks,
// part of your attention stays on the old one. Leroy 2009 (OBHDP): people whose first task was left unfinished did
// worse on the next. Desi example: "just one second" on WhatsApp while studying, back on the same page, mind still in the
// group chat. Catch: switching is sometimes needed, the constant quick check is the problem. Action: one task, 45 min,
// phone in another room; if you must switch, first write one line "stopped here / next" (Leroy & Glomb 2018 ready-to-resume plan).
// Style: Lemo-Opuscar pixel-rpg via lemo/books/kit-deepwork (rig unchanged). Protected colour = FOCUS cyan.
// Shots: S1 meeting room, hero at the table, thought bubble stuck on a MAIL, NOW: MEETING / STILL: EMAIL bars, WHY?
//        S2 title DEEP WORK / Cal Newport → SOPHIE LEROY → ATTENTION RESIDUE → hero walks door A → door B, cyan focus
//           pixels stay behind at A (FOCUS bar 100 → 60) → chai cup empties, a layer stays at the bottom: RESIDUE
//        S3 study desk, phone pops a CHAT bubble, 1 SEC → back, PAGE 42 SAME PAGE, chat slime hangs over the head
//        S4 LEROY · 2009 study: first task DONE vs UNFINISHED → next task bars (schematic) → THE CATCH: ✓ switching is
//           sometimes needed / X quick check again and again, each check drips a cyan pixel off the FOCUS bar
//        S5 quest log: 1 task, 45 min, phone in another room, switch? write 1 line → note STOPPED HERE / NEXT → QUEST ACCEPTED
//        S6 callback: a tab closes with one click (EASY), the tab in the head stays (HARD); choice WHATSAPP / EMAIL
// Voice starts 0.5 s in (mix.py VO=0.5): every cue below is tighten.py time + 0.5.
(function(){
const O=.5, DUR=63.5;
const RAW=[
[0.06,'Sitting in a meeting,'],[1.244,'but your mind is still stuck on that email'],[3.786,'you just checked.'],
[5.181,'The last task isn’t done, nor this one.'],[7.514,'Why does this happen?',8.6],
[8.777,'Cal Newport,'],[9.939,'in Deep Work,'],[11.1,'brings in researcher Sophie Leroy’s idea:'],[13.892,'attention residue.'],
[15.161,'When you switch from one task to another,'],[17.65,'a part of your attention stays behind.'],
[20.128,'Like emptying a cup,'],[21.55,'a little chai still left at the bottom.',23.35],
[23.536,'Studying, you check WhatsApp for one second.'],[25.671,'You come back,'],[26.703,'same page,'],[27.611,'but your mind'],[28.531,'is still in that group chat.',30.55],
[30.725,'In Leroy’s 2009 study,'],[33.034,'people whose first task was left unfinished'],[35.526,'did worse on the next one.'],
[37.656,'The catch:'],[38.805,'switching is sometimes needed.'],[40.785,'The problem is the constant “quick check”:'],[42.963,'each time, a bit of focus stays behind.',44.9],
[45.082,'Today, pick one task,'],[46.449,'45 minutes,'],[47.516,'phone in another room.'],[48.893,'If you must switch, first write one line:'],[52.484,'“Stopped here,'],[53.529,'next, do this.”',54.5],
[54.69,'Closing a tab is easy,'],[56.184,'closing the tab in your head is hard.'],[58.177,'Comment:'],[59.109,'what pulls you more,'],[60.542,'WhatsApp or email?',DUR-.3],
];
const SUBS=[];RAW.forEach(([t,s,e])=>{SUBS.push([t+O,s,e!==undefined?e+O:undefined])});
const c=t=>t+O;
const SH=[0,c(8.67),c(23.43),c(30.62),c(44.97),c(54.58),DUR];
const ev=[];const E=(t,type,k=0)=>ev.push({t:+t.toFixed(3),type,k});
SH.slice(1,-1).forEach(t=>E(t,'shot'));
// S1
E(c(0.3),'open');E(c(1.3),'ping',2);E(c(1.9),'blip',1);E(c(3.786),'down');E(c(5.181),'open');E(c(5.6),'buzz');E(c(6.4),'buzz');E(c(7.514),'appear');
// S2
E(c(8.8),'title');E(c(11.1),'open');E(c(13.892),'levelup');for(let i=0;i<8;i++)E(c(15.3+i*.28),'step');E(c(17.65),'down');E(c(20.128),'swirl');E(c(21.55),'blip',0);
// S3
E(c(23.6),'ping',0);E(c(24.2),'ping',3);E(c(25.671),'open');E(c(26.703),'tick');E(c(27.611),'appear');E(c(28.531),'buzz');
// S4
E(c(30.8),'open');E(c(33.1),'up');E(c(35.6),'down');E(c(37.656),'open');E(c(38.805),'blip',1);E(c(40.785),'blip',3);for(let i=0;i<5;i++)E(c(42.96+i*.35),'ping',i);
// S5
E(c(45.1),'open');E(c(45.3),'tick');E(c(46.6),'tick');E(c(47.7),'tick');E(c(49.0),'open');E(c(52.5),'blip',0);E(c(53.6),'blip',2);E(c(54.0),'fanfare');
// S6
E(c(54.8),'hit2');E(c(56.184),'shimmer');E(c(58.177),'open');E(c(59.3),'blip',2);E(c(60.6),'blip',0);
const shakeAt=[c(7.514)];
function shakeOff(t){for(const s of shakeAt){const k=Math.floor((t-s)*24);if(k>=0&&k<8)return [3,3,2,2,1,1,1,0][k]*(k%2?-1:1)}return 0}

const PHONE=PX.spr(['kkkkkkkk','kssssssk','kggggggk','kgwwwwgk','kggggggk','kgwwwggk','kggggggk','kssssssk','kkkkkkkk'],{k:PX.C.ink,s:PX.C.dslate,g:PX.C.green,w:PX.C.white});
const BUB=PX.spr(['.kkkkkkk.','kwwwwwwwk','kwkwkwkwk','kwwwwwwwk','.kkkkkkk.','..kk.....','.k.......'],{k:PX.C.ink,w:PX.C.lime});
function bubble(P,x,y,w,h){const{fb,C}=P;P.win(fb,x,y,w,h);fb.px(x+w/2-2,y+h+3,C.white);fb.rect(x+w/2-4,y+h+6,2,2,C.white);fb.px(x+w/2-6,y+h+10,C.white)}
function door(P,x,y,lab,lit){const{fb,C}=P;fb.rect(x,y,30,44,C.ink);fb.rect(x+2,y+2,26,42,lit?C.brown:C.dbrown);fb.rect(x+20,y+22,3,3,C.amber);P.textC(fb,lab,x+15,y-10,C.white,C.night)}
function room(P,cols){const{fb,C}=P;fb.gradV(0,20,180,130,cols);fb.gradV(0,150,180,74,[C.dslate,C.night,C.night]);for(let x=0;x<180;x+=18)fb.vline(x,150,224,C.dslate)}
function focusBar(P,x,y,f,lab='FOCUS'){const{fb,C}=P;P.text(fb,lab,x,y,C.fc,C.night);P.bar(fb,x+38,y+1,60,f,C.fc,C.fw)}

function S1(P,t){const{fb,C}=P;room(P,[C.dslate,C.slate,C.slate]);
 // whiteboard
 fb.rect(14,62,64,40,C.ink);fb.rect(16,64,60,36,C.white);P.textC(fb,'MEETING',46,68,C.navy);for(let i=0;i<3;i++)fb.rect(22,80+i*6,36-i*8,2,C.steel);
 // table + people
 fb.rect(10,176,160,6,C.ink);fb.rect(11,177,158,4,C.tan);
 fb.blit(P.HERO,84,156);for(const [x,col] of [[30,C.teal],[140,C.crimson]]){fb.rect(x,158,10,18,C.ink);fb.rect(x+1,164,8,12,col);fb.rect(x+2,159,6,6,C.skin)}
 // thought bubble stuck on mail
 if(t>c(1.244)){const bx=104,by=60;bubble(P,bx,by,50,30);const j=Math.floor(t*8)%2;fb.blit(P.MAIL,bx+20+(j&&t<c(3.786)?1:0),by+12);fb.rect(124,96,2,2,C.white);fb.px(110,150,C.white)}
 // status window
 const x=P.slide(t,c(0.2),-170,8);P.win(fb,x,26,164,30);
 P.text(fb,'NOW: MEETING',x+8,32,C.white,C.night);P.bar(fb,x+92,33,64,.5*P.seg(t,c(0.4),c(1.0)),C.fc,C.fw);
 P.text(fb,'STILL: EMAIL',x+8,44,C.pink,C.night);P.bar(fb,x+92,45,64,.5*P.seg(t,c(1.4),c(2.2)),C.pink,C.white);
 if(t>c(5.181)&&t<c(7.514)){const y=P.slide(t,c(5.181),230,110);P.win(fb,24,y,132,36);P.text(fb,'OLD TASK',34,y+8,C.white,C.night);P.text(fb,'THIS TASK',34,y+21,C.white,C.night);
  if(t>c(5.6))P.text(fb,'X',136,y+8,C.red);if(t>c(6.4))P.text(fb,'X',136,y+21,C.red)}
 if(t>c(7.514)){P.win(fb,60,112,60,26);P.title(fb,'WHY?',90,118,2)}}
function S2(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 for(let i=0;i<30;i++){const x=Math.floor(P.hash(i,5)*180),y=22+Math.floor(P.hash(i,6)*200);if(Math.floor(t*2+i)%6)fb.px(x,y,i%5?C.slate:C.fc)}
 if(t<c(13.892)){if(t>c(8.8)){P.title(fb,'DEEP',90,50,3);P.title(fb,'WORK',90,80,3)}
  if(t>c(9.2)){P.win(fb,40,118,100,20);P.textC(fb,'Cal Newport',90,124,C.yellow,C.night)}
  if(t>c(11.1)){const y=P.slide(t,c(11.1),230,146);P.win(fb,24,y,132,32);P.textC(fb,'SOPHIE LEROY',90,y+7,C.white,C.night);P.textC(fb,'researcher',90,y+19,C.steel,C.night)}
  fb.blit(P.HERO,84,196);return}
 if(t<c(15.161)){P.title(fb,'ATTENTION',90,70,2);P.title(fb,'RESIDUE',90,96,2);P.textC(fb,'focus left behind',90,130,C.fc);fb.blit(P.HERO,84,190);return}
 if(t<c(20.128)){ // doors
  door(P,16,120,'TASK A',t<c(16.5));door(P,134,120,'TASK B',t>c(16.5));fb.rect(0,164,180,2,C.slate);
  const k=P.seg(t,c(15.3),c(17.5));const hx=Math.round(34+k*96);fb.blit(k>0&&k<1&&Math.floor(t*8)%2?P.HERO_W1:P.HERO,hx,144);
  // residue pixels stay at A
  const left=P.seg(t,c(16.0),c(17.8));for(let i=0;i<14;i++){if(i/14>left)break;const x=20+Math.floor(P.hash(i,9)*24),y=126+Math.floor(P.hash(i,10)*34)+(Math.floor(t*3+i)%2);fb.px(x,y,i%3?C.fc:C.fw)}
  focusBar(P,30,34,1-.35*P.seg(t,c(16.0),c(17.8)));
  if(t>c(17.65)){P.win(fb,26,52,128,22);P.textC(fb,'SOME FOCUS STAYS AT A',90,59,C.pink,C.night)}
  return}
 // cup
 const lvl=1-.85*P.seg(t,c(20.3),c(21.4));fb.rect(62,90,56,70,C.ink);fb.rect(64,92,52,66,C.white);const top=92+Math.round((1-lvl)*58);
 fb.rect(64,top,52,158-top,C.amber);fb.rect(64,146,52,12,C.orange);fb.rect(64,154,52,4,C.umber);fb.rect(118,104,10,4,C.ink);fb.rect(124,104,4,30,C.ink);fb.rect(118,130,10,4,C.ink);
 if(t>c(21.55)){P.win(fb,30,172,120,22);P.textC(fb,'RESIDUE',90,179,C.fc,C.night);fb.vline(90,160,171,C.fc)}
 P.win(fb,40,40,100,20);P.textC(fb,'1 CUP OF CHAI',90,46,C.white,C.night)}
function S3(P,t){const{fb,C}=P;room(P,[C.dslate,C.night,C.night]);
 fb.rect(10,160,160,6,C.ink);fb.rect(11,161,158,4,C.tan);
 // open book
 fb.rect(46,130,88,30,C.ink);fb.rect(48,132,41,26,C.sand);fb.rect(91,132,41,26,C.sand);for(let i=0;i<4;i++){fb.rect(52,136+i*5,32,1,C.steel);fb.rect(95,136+i*5,32,1,C.steel)}
 fb.blit(P.HERO_BACK,84,174);
 const ph=t<c(25.671);const py=ph?P.slide(t,c(23.5),230,90):P.slide(t,c(25.671),90,230);if(py<224){fb.blit(PHONE,140,py);if(ph&&t>c(23.8))fb.blit(BUB,136,py-12);if(ph&&t>c(24.3))fb.blit(BUB,146,py-22,true)}
 if(ph){P.win(fb,20,40,70,22);P.text(fb,'TIMER',28,47,C.white,C.night);P.text(fb,'1 SEC',60,47,C.yellow,C.night)}
 if(t>c(26.703)){P.win(fb,20,40,96,22);P.text(fb,'PAGE 42',28,47,C.white,C.night);P.text(fb,'SAME',84,47,C.yellow,C.night)}
 if(t>c(27.611)){bubble(P,100,70,64,34);P.textC(fb,'GROUP',132,76,C.lime,C.night);P.textC(fb,'CHAT',132,88,C.lime,C.night);P.slime(fb,128,58,t);}
 if(t>c(28.531))focusBar(P,30,108,.3)}
function S4(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 if(t<c(37.656)){const x=P.slide(t,c(30.7),190,8);P.win(fb,x,28,164,30);P.textC(fb,'LEROY · 2009',x+82,34,C.yellow,C.night);P.textC(fb,'study, in the book',x+82,46,C.steel,C.night);
  if(t>c(33.034)){P.win(fb,8,70,164,92);P.textC(fb,'NEXT TASK SCORE',90,77,C.white,C.night);
   P.text(fb,'1st DONE',16,96,C.lime,C.night);P.bar(fb,80,97,84,.85*P.seg(t,c(33.2),c(33.9)),C.fc,C.fw);
   P.text(fb,'1st LEFT',16,118,C.pink,C.night);P.text(fb,'HALF-DONE',16,128,C.pink,C.night);if(t>c(35.526))P.bar(fb,80,119,84,.5*P.seg(t,c(35.6),c(36.3)),C.fc,C.fw);
   P.textC(fb,'(schematic)',90,148,C.steel,C.night)}
  fb.blit(P.HERO,84,190);return}
 const x=P.slide(t,c(37.656),-170,8);P.win(fb,x,30,164,24);P.textC(fb,'THE CATCH',x+82,37,C.pink,C.night);
 if(t>c(38.805)){P.win(fb,8,64,164,50);P.text(fb,'✓',16,72,C.lime);P.text(fb,'switching: sometimes',28,72,C.white,C.night);P.text(fb,'needed',28,82,C.white,C.night);
  if(t>c(40.785)){P.text(fb,'X',16,98,C.red);P.text(fb,'quick check, again',28,98,C.white,C.night)}}
 // each check drips focus
 let f=1;if(t>c(42.9)){const n=Math.min(5,Math.floor((t-c(42.96))/.35)+1);f=1-n*.12;for(let i=0;i<n;i++){fb.blit(P.MAIL,18+i*32,128);const dy=Math.min(40,Math.floor((t-c(42.96+i*.35))*60));fb.px(22+i*32,138+dy,C.fc);fb.px(23+i*32,139+dy,C.fw)}}
 focusBar(P,40,206,f);fb.blit(P.HERO,84,180)}
function S5(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.navy,C.night,C.night]);
 const x=P.slide(t,SH[4]+.1,190,8);P.win(fb,x,26,164,96);P.textC(fb,'TODAY’S QUEST',x+82,33,C.yellow,C.night);
 const items=[['1 task',c(45.082)],['45 min',c(46.449)],['phone: other room',c(47.516)],['switch? 1 line first',c(48.893)]];
 items.forEach(([s,t0],i)=>{const y=50+i*17;fb.rect(x+10,y-1,9,9,C.ink);fb.rect(x+11,y,7,7,C.night);if(t>t0+.15)P.text(fb,'✓',x+11,y,C.lime);P.text(fb,s,x+24,y,t>t0?C.white:C.steel,C.night)});
 if(t>c(52.3)){const y=P.slide(t,c(52.3),230,128);fb.rect(20,y,140,44,C.ink);fb.rect(21,y+1,138,42,C.sand);
  P.text(fb,'STOPPED HERE: p.42',28,y+8,C.dbrown);if(t>c(53.529))P.text(fb,'NEXT: Q 3-5',28,y+24,C.dbrown)}
 if(t>c(54.0))P.textC(fb,'QUEST ACCEPTED',90,180,Math.floor(t*6)%2?C.yellow:C.amber,C.night);
 fb.blit(P.HERO,60,196);P.crystal(fb,100,204,t,4)}
function S6(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 // browser tab closing
 const shut=t>c(55.0);P.win(fb,10,30,100,40,'nes');fb.rect(16,38,40,10,shut?C.dslate:C.slate);if(!shut){P.text(fb,'TAB',20,40,C.white);P.text(fb,'X',48,40,C.red)}
 if(t>c(54.69)&&t<c(55.2))P.hand(fb,48,44,t,false);if(shut)P.text(fb,'EASY',70,54,C.silver,C.night);
 // head tab stays
 fb.blit(P.HERO,30,192);if(t>c(56.184)){bubble(P,10,140,64,30);fb.rect(16,148,40,10,C.slate);P.text(fb,'TAB',20,150,C.white);P.text(fb,'HARD',48,160,C.fc,C.night)}
 P.win(fb,10,80,160,40);P.textC(fb,'CLOSING A TAB: EASY',90,88,C.silver,C.night);if(t>c(56.184))P.textC(fb,'IN YOUR HEAD: HARD',90,104,C.fc,C.night);
 if(t>c(58.177)){const x=P.slide(t,c(58.177),190,80);P.win(fb,x,140,90,44);P.text(fb,'WHATSAPP',x+20,148,C.lime,C.night);P.text(fb,'EMAIL',x+20,165,C.pink,C.night);
  const cur=t>c(61.0)?1:0;P.hand(fb,x+6,148+cur*17,t,true)}}
window.FILM={dur:DUR,ep:'04',subs:SUBS,follow:c(54.69),ev,
 port:t=>t<c(8.67)?(t>c(3.7)?'worry':'n'):t>c(27.5)&&t<c(30.6)?'worry':t>c(40.7)&&t<c(44.9)?'worry':t>c(53.9)?'smile':'n',
 draw(t,P){const s=shakeOff(t);const sh=[S1,S2,S3,S4,S5,S6];let i=0;while(i<5&&t>=SH[i+1])i++;sh[i](P,t);
  if(s){const d=P.fb.d.slice();const W=P.W;for(let y=20;y<224;y++)for(let x=0;x<W;x++){const sx=Math.min(W-1,Math.max(0,x-s));P.fb.d[y*W+x]=d[y*W+sx]}}},
 mosaic(t){let n=1;SH.slice(1,-1).forEach((s,i)=>{const d=Math.abs(t-s);if(d<.3)n=Math.max(n,1+11*(1-d/.3))});return n},
 lut(t){if(t<.4)return{fade:1-t/.4};if(t>DUR-.8)return{fade:Math.min(1,(t-(DUR-.8))/.6)};return{}}};
})();
