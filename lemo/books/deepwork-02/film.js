// One Page · Deep Work (Cal Newport) · EP 02/14
// Topic: "Two core abilities for the new economy". Newport: to thrive, you need (1) the ability to quickly master hard
// things and (2) the ability to produce at an elite level, in quality and speed. Both depend on deep work; his formula
// high-quality work produced = time spent × intensity of focus. Catch: the formula is his rule of thumb, not a measured law.
// Action: pick one hard skill, 45 minutes on one topic, phone away, test yourself at the end.
// Style: Lemo-Opuscar pixel-rpg via lemo/books/kit-deepwork (rig unchanged). Protected colour = FOCUS cyan.
// Shots: S1 town quest board: EXCEL / PYTHON / AI TOOLS scrolls pinned one after another, older ones go grey "OLD",
//           LEARNED! → ...OLD (buzz, shake), WHICH SKILL LASTS?
//        S2 title DEEP WORK / Cal Newport → skill tree "NEW ECONOMY · 2 CORE SKILLS": node 1 LEARN HARD THINGS FAST,
//           node 2 TOP QUALITY AT SPEED unlock in cyan (level-up)
//        S3 split-screen race: left friend watches tutorials (DAY → 60, PROJECT 0%), right hero practises 1 hr a day,
//           phone away (DAY → 14, PROJECT 100%, PROJECT BUILT!)
//        S4 one root: crystal DEEP WORK feeds both skill nodes → formula window GOOD WORK = TIME × FOCUS (bars) →
//           catch window: Newport's rule of thumb ✓ useful idea / X not a lab-measured law
//        S5 quest log: 1 hard skill, 45 MIN · 1 TOPIC, phone away, test yourself → QUEST ACCEPTED
//        S6 board of grey "OLD" tools, hero lifts the cyan crystal: TOOLS CHANGE / LEARNING STAYS; choice LEARN FAST / BETTER WORK
// Voice starts 0.5 s in (mix.py VO=0.5): every cue below is tighten.py time + 0.5.
(function(){
const O=.5, DUR=63.3;
const RAW=[
[0.06,'Every year, new tools in job posts.'],[2.478,'Last year Excel,'],[3.851,'this year Python,'],[5.005,'now AI tools.'],
[6.293,'Learned today,'],[7.349,'old tomorrow.'],[8.234,'So which skill will always be useful?',10.8],
[10.93,'Cal Newport,'],[11.928,'says in Deep Work:'],[13.269,'in the new economy, the ones ahead'],[15.252,'are the ones with two abilities.'],
[17.078,'One: learning hard things fast.'],[17.758,'One: learning hard things fast.'],[19.562,'Two: top-quality work,'],[20.197,'Two: top-quality work,'],[21.4,'and fast, too.',22.85],
[22.979,'Say a new tool comes out.'],[24.474,'One friend'],[25.156,'just watched tutorials for 2 months.'],[27.5,'The other: 1 hour a day, phone away,'],
[29.7,'kept practising.'],[30.753,'In 2 weeks,'],[31.843,'he built a real project.',34.15],
[34.301,'For Newport, both have one root:'],[37.174,'deep work.'],[37.805,'His formula:'],[38.096,'His formula:'],[39.091,'good work'],
[40.034,'= time × focus.'],[40.823,'= time × focus.'],[42.245,'But here’s the catch:'],[43.532,'it’s his rule of thumb,'],[45.209,'not a measured scientific law.',47.05],
[47.193,'Today, just do this:'],[48.877,'pick one hard skill.'],[50.546,'45 minutes,'],[51.581,'one topic,'],[52.654,'phone away.'],[53.462,'And at the end,'],[54.442,'test yourself.',55.3],
[55.454,'Tools will keep changing,'],[56.948,'your ability to learn won’t.'],[58.631,'Comment: what do you need more,'],[60.413,'learning fast, or better work?',DUR-.3],
];
const SUBS=[];RAW.forEach(([t,s,e])=>{const t1=e!==undefined?e+O:undefined;if(SUBS.length&&SUBS[SUBS.length-1][1]===s){SUBS[SUBS.length-1][2]=t1;return}SUBS.push([t+O,s,t1])});
const c=t=>t+O;
const SH=[0,c(10.82),c(22.87),c(34.2),c(47.08),c(55.35),DUR];
const ev=[];const E=(t,type,k=0)=>ev.push({t:+t.toFixed(3),type,k});
SH.slice(1,-1).forEach(t=>E(t,'shot'));
// S1
E(c(0.5),'step');E(c(0.9),'step');E(c(1.3),'step');E(c(2.478),'open');E(c(3.851),'open');E(c(5.005),'open');E(c(3.9),'down');E(c(5.05),'down');
E(c(6.293),'levelup');E(c(7.349),'buzz');E(c(7.349),'shake');E(c(8.234),'blip',3);
// S2
E(c(11.0),'title');E(c(13.269),'open');E(c(15.3),'blip',1);E(c(17.078),'levelup');E(c(17.2),'shimmer');E(c(19.562),'levelup');E(c(21.4),'blip',2);
// S3
E(c(23.0),'swirl');E(c(24.474),'blip',0);for(let i=0;i<6;i++)E(c(25.3+i*.35),'tick');E(c(27.0),'buzz');
E(c(27.5),'blip',2);E(c(27.9),'chomp');for(let i=0;i<6;i++)E(c(28.3+i*.55),'hit2');E(c(31.843),'fanfare');
// S4
E(c(34.4),'shimmer');E(c(37.174),'levelup');E(c(37.805),'open');E(c(39.091),'blip',0);E(c(40.034),'up');E(c(42.245),'open');E(c(43.6),'blip',1);E(c(45.209),'blip',3);
// S5
E(c(47.3),'open');E(c(48.877),'tick');E(c(50.6),'tick');E(c(51.65),'tick');E(c(52.7),'tick');E(c(54.5),'tick');E(c(54.85),'fanfare');
// S6
E(c(55.5),'shimmer');E(c(56.948),'levelup');E(c(58.631),'open');E(c(59.8),'blip',2);E(c(60.413),'blip',0);
const shakeAt=[c(7.349)];
function shakeOff(t){for(const s of shakeAt){const k=Math.floor((t-s)*24);if(k>=0&&k<8)return [3,3,2,2,1,1,1,0][k]*(k%2?-1:1)}return 0}

const PHONE=PX.spr(['.kkkkkkkk.','kwwwwwwwwk','kwbbbbbbwk','kwbEbbEbwk','kwbbbbbbwk','kwbbmmbbwk','kwbbbbbbwk','kwbbbbbbwk','kwwwwwwwwk','kwwwkkwwwk','.kkkkkkkk.'],
 {k:PX.C.ink,w:PX.C.silver,b:PX.C.navy,E:PX.C.white,m:PX.C.red});
const BOOKI=PX.spr(['kkkkkkkkkkk','kRRRRkRRRRk','kRwwRkRwwRk','kRRRRkRRRRk','kRRRRkRRRRk','kRRRRkRRRRk','.kkkkkkkkk.'],{k:PX.C.ink,R:PX.C.crimson,w:PX.C.sand});
const STAR=PX.spr(['....k....','...kyk...','kkkkyykkk','kyyyyyyyk','.kyyyyyk.','..kyyyk..','.kyykyyk.','kyk...kyk','kk.....kk'],{k:PX.C.ink,y:PX.C.yellow});
const LOCK=PX.spr(['.kkk.','k...k','kkkkk','kgggk','kgkgk','kkkkk'],{k:PX.C.ink,g:PX.C.steel});
// friend: same body, rust hair, no headband (amber band stays the hero's mark)
const FM={};{const C=PX.C;FM[C.umber]=C.rust;FM[C.amber]=C.rust;FM[C.orange]=C.skin;FM[C.navy]=C.green;FM[C.blue]=C.lime;
 for(const k in C){const v=C[k];if(FM[v]===undefined)FM[v]=v}}

function town(P,t,dusk){const{fb,C}=P;
 fb.gradV(0,20,180,120,dusk?[C.plum,C.rose,C.clay]:[C.blue,C.cyan,C.cyan]);
 for(let i=0;i<5;i++){const x=i*40-10,h=30+Math.floor(P.hash(i,3)*24);fb.rect(x,140-h,34,h,C.dslate);fb.rect(x+4,140-h-6,26,6,C.slate);
  for(let w=0;w<3;w++)fb.rect(x+6+w*9,146-h,4,5,dusk?C.amber:C.steel)}
 fb.gradV(0,140,180,84,[C.tan,C.brown,C.dbrown]);for(let x=0;x<180;x+=16)fb.hline(x+((x/16)%2)*8,x+((x/16)%2)*8+6,180+((x/16)%3)*10,C.clay)}
const SCROLLS=[['EXCEL','last yr',c(2.478)],['PYTHON','this yr',c(3.851)],['AI','tools',c(5.005)]];
function board(P,t,allOld,oy=0){const{fb,C}=P;const Y=y=>y+oy;
 fb.rect(36,Y(118),5,62,C.ink);fb.rect(37,Y(118),3,62,C.dbrown);fb.rect(139,Y(118),5,62,C.ink);fb.rect(140,Y(118),3,62,C.dbrown);
 fb.rect(22,Y(40),136,82,C.ink);fb.rect(24,Y(42),132,78,C.brown);for(let y=48;y<120;y+=9)fb.hline(25,154,Y(y),C.dbrown);
 fb.rect(22,Y(34),136,10,C.ink);fb.rect(24,Y(35),132,7,C.rust);P.textC(fb,'JOB BOARD',90,Y(35),C.sand);
 SCROLLS.forEach(([a,b,t0],i)=>{if(!allOld&&t<t0)return;const x=26+i*44,drop=allOld?0:Math.round(10*(1-P.eo(P.seg(t,t0,t0+.25))));const y=Y(52)-drop;
  const old=allOld||(i<2&&t>SCROLLS[i+1][2])||(i===2&&t>c(7.349));
  fb.rect(x,y,40,46,C.ink);fb.rect(x+1,y+1,38,44,old?C.steel:C.sand);fb.hline(x+1,x+38,y+1,old?C.silver:C.white);fb.disc(x+20,y+3,1.5,C.red);
  P.textC(fb,a,x+20,y+12,old?C.slate:C.ink);P.textC(fb,b,x+20,y+24,old?C.slate:C.umber);
  if(old){fb.rect(x+6,y+34,28,10,C.crimson);P.textC(fb,'OLD',x+20,y+36,C.white)}})}
function S1(P,t){const{fb,C}=P;town(P,t,false);board(P,t,false);
 const walk=P.seg(t,c(0.2),c(1.6));const hx=Math.round(-14+walk*96);fb.blit(walk<1&&Math.floor(t*8)%2?P.HERO_W1:P.HERO,hx,188,false);
 if(t>c(6.293)){const y=P.slide(t,c(6.293),230,150);const old=t>c(7.349);P.win(fb,44,y,92,22);
  if(!old)P.textC(fb,'LEARNED!',90,y+8,C.lime,C.night);else{const b=Math.floor((t-c(7.349))*6)%2;P.textC(fb,'...OLD.',90,y+8,b?C.pink:C.hot,C.night)}}
 if(t>c(8.234)){const x=P.slide(t,c(8.234),190,14);P.win(fb,x,126,152,20);P.textC(fb,'WHICH SKILL LASTS?',x+76,133,C.yellow,C.night);
  const b=Math.floor(t*4)%2;P.win(fb,100,174,18,18);P.text(fb,'?',107,179-b,C.white,C.night)}}
function node(P,x,y,w,on,t0,t,icon,l1,l2){const{fb,C}=P;P.win(fb,x,y,w,38);
 if(on){const g=Math.floor((t-t0)*8);if(g<6&&g%2===0){fb.rect(x-2,y-2,w+4,2,C.fc);fb.rect(x-2,y+38,w+4,2,C.fc);fb.rect(x-2,y,2,38,C.fc);fb.rect(x+w,y,2,38,C.fc)}
  fb.blit(icon,x+8,y+19-Math.floor(icon.h/2));P.text(fb,l1,x+26,y+9,C.white,C.night);P.text(fb,l2,x+26,y+22,C.fc,C.night)}
 else{fb.blit(LOCK,x+10,y+16);P.text(fb,'LOCKED',x+26,y+16,C.steel,C.night)}}
function S2(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 for(let i=0;i<34;i++){const x=Math.floor(P.hash(i,5)*180),y=22+Math.floor(P.hash(i,6)*200);if(Math.floor(t*2+i)%6)fb.px(x,y,i%5?C.slate:C.fc)}
 if(t<c(13.269)){if(t>c(10.95)){P.title(fb,'DEEP',90,66,3);P.title(fb,'WORK',90,96,3)}
  if(t>c(11.3)){P.win(fb,40,134,100,20);P.textC(fb,'Cal Newport',90,140,C.yellow,C.night)}fb.blit(P.HERO,84,190);return}
 const x=P.slide(t,c(13.269),190,8);P.win(fb,x,28,164,34);P.textC(fb,'NEW ECONOMY',x+82,34,C.yellow,C.night);
 if(t>c(15.252))P.textC(fb,'2 CORE SKILLS',x+82,47,C.white,C.night);
 if(t>c(15.252)){const on1=t>c(17.078),on2=t>c(19.562);
  fb.vline(90,186,176,on1||on2?C.fc:C.steel);fb.hline(30,150,176,on1?C.fc:C.steel);fb.vline(30,156,176,on1?C.fc:C.steel);fb.vline(150,156,176,on2?C.fc:C.steel);
  node(P,8,74,164,on1,c(17.078),t,BOOKI,'SKILL 1','LEARN HARD THINGS FAST');
  node(P,8,118,164,on2,c(19.562),t,STAR,'SKILL 2',t>c(21.4)?'TOP QUALITY, AT SPEED':'TOP QUALITY WORK');}
 fb.blit(P.HERO_BACK,84,186);
 if(t>c(17.2)&&t<c(18.4)){P.win(fb,50,160,80,16);P.textC(fb,'LEVEL UP!',90,164,C.yellow,C.night)}}
function S3(P,t){const{fb,C}=P;
 fb.gradV(0,20,90,204,[C.dslate,C.night,C.night]);fb.gradV(90,20,90,204,[C.navy,C.night,C.night]);fb.rect(89,20,2,204,C.ink);
 // labels
 P.win(fb,4,24,82,18);P.textC(fb,'FRIEND 1',45,30,C.white,C.night);P.win(fb,94,24,82,18);P.textC(fb,'FRIEND 2',135,30,C.white,C.night);
 // left: tutorials
 const lOn=t>c(24.474);fb.rect(14,80,62,42,C.ink);fb.rect(16,82,58,38,lOn?C.slate:C.night);
 if(lOn){const b=Math.floor(t*2)%2;P.text(fb,'▶',41,96,C.white);fb.rect(18,114,Math.round(54*((t*.4)%1)),2,C.red);P.textC(fb,'TUTORIAL #'+Math.min(99,Math.floor(P.seg(t,c(25.2),c(27.5))*58)+1),45,128,C.silver,C.night)}
 fb.rect(40,122,10,6,C.ink);fb.blit(P.HERO,39,152,false,FM);
 const ld=Math.round(1+59*P.seg(t,c(25.2),c(27.4)));P.text(fb,'DAY',10,186,C.white,C.night);P.text(fb,lOn?String(ld):'0',32,186,C.yellow,C.night);
 P.text(fb,'PROJECT',10,200,C.white,C.night);P.bar(fb,10,211,70,0,C.lime,C.yellow);P.text(fb,'0%',62,200,C.red,C.night);
 // right: practice, phone away
 const rOn=t>c(27.5);fb.rect(104,80,62,42,C.ink);fb.rect(106,82,58,38,rOn?C.navy:C.night);
 if(rOn){for(let i=0;i<5;i++){const w=8+Math.floor(P.hash(i,Math.floor(t*3))*30);fb.rect(110,86+i*6,Math.min(w,Math.round(P.seg(t,c(27.6+i*.2),c(28.2+i*.2))*40)),2,i%2?C.fc:C.lime)}}
 fb.rect(130,122,10,6,C.ink);fb.blit(P.HERO,129,152,true);
 if(rOn){P.crystal(fb,152,140,t,3);const px=P.slide(t,c(27.9),150,190);fb.blit(PHONE,px,170);P.text(fb,'PHONE AWAY',112,72-0,C.pink,C.night)}
 const prog=P.seg(t,c(28.0),c(31.8));const rd=rOn?Math.round(1+13*P.seg(t,c(28.0),c(31.7))):0;
 P.text(fb,'DAY',100,186,C.white,C.night);P.text(fb,String(rd),122,186,C.yellow,C.night);P.textC(fb,'1 HR/DAY',135,128,C.fc,C.night);
 P.text(fb,'PROJECT',100,200,C.white,C.night);P.bar(fb,100,211,70,prog,C.fc,C.fw);P.text(fb,Math.round(prog*100)+'%',148,200,prog>=1?C.lime:C.white,C.night);
 if(t>c(31.843)){const y=P.slide(t,c(31.843),-30,48);const w=124;P.win(fb,90-w/2,y,w,20);P.textC(fb,'PROJECT BUILT!',90,y+7,Math.floor(t*6)%2?C.yellow:C.amber,C.night)}
 else if(t>c(22.95)&&t<c(24.474)){P.win(fb,30,50,120,20);P.textC(fb,'A new tool appears!',90,57,C.white,C.night)}}
function S4(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.night,C.navy,C.night]);
 if(t<c(37.805)){
  // root crystal feeds two skill nodes
  const lit=t>c(37.174);P.crystal(fb,90,176,t,7);P.win(fb,52,200,76,18);P.textC(fb,'DEEP WORK',90,206,C.fc,C.night);
  const f=P.seg(t,c(34.6),c(37.1));const yTop=86;
  for(const sx of [44,136]){const n=24;for(let i=0;i<=n;i++){const q=i/n;if(q>f)break;const x=Math.round(90+(sx-90)*q),y=Math.round(160+(yTop+20-160)*q);fb.rect(x,y,2,2,C.fc)}}
  P.win(fb,8,yTop-6,74,32);fb.blit(BOOKI,14,yTop+3);P.text(fb,'SKILL 1',30,yTop+4,lit?C.white:C.steel,C.night);P.text(fb,'learn fast',30,yTop+14,lit?C.fc:C.steel,C.night);
  P.win(fb,98,yTop-6,74,32);fb.blit(STAR,103,yTop+2);P.text(fb,'SKILL 2',118,yTop+4,lit?C.white:C.steel,C.night);P.text(fb,'top work',118,yTop+14,lit?C.fc:C.steel,C.night);
  P.win(fb,30,34,120,20);P.textC(fb,'ONE ROOT',90,41,C.yellow,C.night);return}
 if(t<c(42.245)){const x=P.slide(t,c(37.805),190,8);P.win(fb,x,30,164,112);P.textC(fb,'NEWPORT’S FORMULA',x+82,38,C.yellow,C.night);
  if(t>c(39.091))P.textC(fb,'GOOD WORK',x+82,56,C.white,C.night);
  if(t>c(40.034)){P.textC(fb,'= TIME × FOCUS',x+82,70,C.fc,C.night);
   P.text(fb,'TIME',x+10,90,C.white,C.night);P.bar(fb,x+50,91,104,P.seg(t,c(40.3),c(41.0)),C.yellow,C.white);
   P.text(fb,'FOCUS',x+10,104,C.white,C.night);P.bar(fb,x+50,105,104,P.seg(t,c(40.8),c(41.5)),C.fc,C.fw);
   P.text(fb,'WORK',x+10,122,C.white,C.night);const w=P.seg(t,c(41.3),c(42.0));P.bar(fb,x+50,123,104,w*w,C.lime,C.yellow)}
  fb.blit(P.HERO,84,178);P.crystal(fb,110,186,t,4);return}
 const x=P.slide(t,c(42.245),-170,8);P.win(fb,x,30,164,40);P.textC(fb,'THE CATCH',x+82,37,C.pink,C.night);
 if(t>c(43.532))P.textC(fb,'his rule of thumb',x+82,52,C.white,C.night);
 if(t>c(43.9)){P.win(fb,8,84,164,48);P.text(fb,'✓',18,94,C.lime);P.text(fb,'a useful idea',30,94,C.white,C.night);
  if(t>c(45.209)){P.text(fb,'X',18,112,C.red);P.text(fb,'not a measured law',30,112,C.white,C.night)}}
 fb.blit(P.HERO,84,178)}
function S5(P,t){const{fb,C}=P;fb.gradV(0,20,180,204,[C.navy,C.night,C.night]);
 const x=P.slide(t,SH[4]+.1,190,8);P.win(fb,x,30,164,140);P.textC(fb,'NEW QUEST',x+82,38,C.yellow,C.night);
 if(t>c(48.877))P.textC(fb,'1 hard skill',x+82,54,C.fc,C.night);
 const items=[['45 MIN',c(50.546)],['1 TOPIC',c(51.581)],['Phone away',c(52.654)],['Test yourself',c(54.442)]];
 items.forEach(([s,t0],i)=>{const y=74+i*20;fb.rect(x+10,y-1,9,9,C.ink);fb.rect(x+11,y,7,7,C.night);if(t>t0+.1)P.text(fb,'✓',x+11,y,C.lime);P.text(fb,s,x+24,y,t>t0?C.white:C.steel,C.night)});
 if(t>c(54.85))P.textC(fb,'QUEST ACCEPTED',x+82,156,Math.floor(t*6)%2?C.yellow:C.amber,C.night);
 fb.blit(P.HERO,82,190);P.crystal(fb,110,196,t,4)}
function S6(P,t){const{fb,C}=P;town(P,t,true);board(P,t,true,6);
 const up=P.seg(t,c(55.6),c(56.4));fb.blit(P.HERO,30,190);P.crystal(fb,36,180-Math.round(up*10),t,5);
 P.title(fb,'TOOLS CHANGE',90,128,1);
 if(t>c(56.948))P.title(fb,'LEARNING STAYS',90,142,2,[C.fw,C.fw,C.fc,C.fc,C.fc,C.fb,C.fb,C.fb,C.fb,C.fb,C.fb,C.fb,C.fb,C.fb]);
 if(t>c(58.631)){const x=P.slide(t,c(58.631),190,80);P.win(fb,x,168,96,44);P.text(fb,'LEARN FAST',x+20,176,C.fc,C.night);P.text(fb,'BETTER WORK',x+20,193,C.yellow,C.night);
  const cur=t>c(60.413)?1:0;P.hand(fb,x+6,176+cur*17,t,true)}}
window.FILM={dur:DUR,ep:'02',subs:SUBS,follow:c(55.454),ev,
 port:t=>t<c(10.8)?(t>c(7.3)?'worry':'n'):t>c(31.8)&&t<c(34.2)?'smile':t>c(42.2)&&t<c(47.0)?'worry':t>c(54.8)?'smile':'n',
 draw(t,P){const s=shakeOff(t);const sh=[S1,S2,S3,S4,S5,S6];let i=0;while(i<5&&t>=SH[i+1])i++;sh[i](P,t);
  if(s){const d=P.fb.d.slice();const W=P.W;for(let y=20;y<224;y++)for(let x=0;x<W;x++){const sx=Math.min(W-1,Math.max(0,x-s));P.fb.d[y*W+x]=d[y*W+sx]}}},
 mosaic(t){let n=1;SH.slice(1,-1).forEach((s,i)=>{const d=Math.abs(t-s);if(d<.3)n=Math.max(n,1+11*(1-d/.3))});return n},
 lut(t){if(t<.4)return{fade:1-t/.4};if(t>DUR-.8)return{fade:Math.min(1,(t-(DUR-.8))/.6)};if(t>c(31.843)&&t<c(31.99))return{white:.5};return{}}};
})();
