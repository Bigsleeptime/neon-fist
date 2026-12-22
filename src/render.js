function city(){
 const [, ,sky,haze,sun]=levels[stage]
 box(-20,-20,1000,360,grad(0,330,sky,haze))
 for(let i=0;i<56;i++)dot(i*377%960,i*i*19%210,1,'#ffffff55')
 let sx=695
 g.save();g.shadowColor=haze;g.shadowBlur=45;dot(sx,193,98,grad(95,270,white,sun));g.restore()
 for(let i=0;i<8;i++)box(sx-103,178+i*12,206,2+i*.65,haze)
 for(let j=0;j<2;j++){
  let c=j?'#191932':'#393058'
  for(let i=-1;i<24;i++){
   let x=i*48+j*21,y=154+((i+13)*71+j*137)%102+44*j+(i>11&&i<16?40:0)
   box(x,y,46,335-y,c);box(x+7,y-9,23,11,c)
   if(i%3===0){line(x+12,y,x+12,y-43,c,3);dot(x+12,y-43,2,red)}
   for(let k=0;k<4;k++)for(let m=0;m<9;m++)if((i*31+k*7+m*11)%5<2)box(x+6+k*10,y+9+m*12,5,4,(i%2?cyan:sun)+'88')
  }
 }
 if(stage===1||stage===5||stage===7)for(let i=0;i<95;i++){
  let yy=(i*71+t*380)%540,xx=(i*193-yy*.24+960)%960;line(xx,yy,xx-4,yy+14,'#d2ffff50',1)
 }
 if(stage===2||stage===4)for(let i=0;i<12;i++){
  let x=30+i*84,y=158+Math.sin(i*.8)*22;line(x,y-37,x,y,ink,2);dot(x,y,11,stage===2?red:'#98fecd');box(x-7,y-12,14,4,ink)
 }
 if(stage===3||stage===6)for(let i=0;i<50;i++)dot(i*113%960,330-(i*71+t*54)%230,2,gold)
 for(let x of [95,866]){
  line(x,329,x,132,ink,7);line(x-25,137,x+25,137,ink,9);line(x-19,139,x+19,139,cyan,3)
  g.beginPath();g.moveTo(x,145);g.quadraticCurveTo(x-120,236,x-310,136);g.strokeStyle=ink;g.lineWidth=3;g.stroke()
 }
 box(-20,324,1000,240,grad(324,540,'#393151','#141328'))
 for(let x=-550;x<1600;x+=112)line(480+(x-480)*.42,325,x,555,'#70679266',1)
 for(let y of [340,365,400,447,511])line(-20,y,980,y,'#82759555',1)
 for(let x=0;x<970;x+=60)line(x,324,x,274,ink,4)
 for(let y of [275,296,324])line(-20,y,980,y,ink,5)
 line(-20,326,980,326,cyan,2)
 for(let i=0;i<50;i++)box(i*193%960,333+i*73%190,i%5*10+6,2,i%2?cyan+'22':haze+'33')
 for(let i=-1;i<40;i++)line(i*27,535,i*27+10,525,'#d9ad59',6)
}
function weapon(w,c){
 if(w===1){
  line(-9,0,72,0,ink,11);line(3,0,71,0,'#d9f8ff',7);line(12,-3,73,-3,c,2);line(5,-11,5,11,gold,4)
 }else if(w===2){
  line(-27,0,108,0,ink,7);line(-27,0,108,0,gold,3);line(87,0,110,0,white,8);line(97,2,88,13,red,4)
 }else if(w===5){
 line(-14,0,48,0,ink,9);line(-14,0,48,0,gold,3);box(38,-21,24,42,ink);box(40,-18,20,36,'#696b87');box(44,-17,5,34,c);box(40,-19,20,5,white)
 }else if(w===6){
 arc(-23,0,36,-1.18,1.18,c,5);line(-10,-33,-29,0,white,1);line(-10,33,-29,0,white,1);line(-29,0,34,0,gold,3);line(24,-4,34,0,white,3)
 }else if(w===7){
 line(-7,0,35,0,ink,9);line(2,0,37,0,'#ffe8fa',5);line(6,-2,35,-2,'#ff65db',2);line(2,-6,2,6,c,3)
 }else if(w>=3){
  let l=w===4?54:29;box(-6,-9,l,14,ink);box(-4,-8,l-3,4,c);line(0,0,-3,13,ink,8)
  if(w===4){box(43,-6,16,6,ink);line(14,2,17,16,ink,8);box(-19,-5,14,10,ink)}
 }else{dot(0,0,10,ink);dot(0,0,8,c);line(0,-4,5,-4,white,2)}
}
function arc(x,y,r,a,b,c,width){g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=width;g.stroke()}
function field(q,warning){
 let w=q.w,c=warning?red:q.a===hero?weapons[w][5]:'#ff623f'
 g.save();g.translate(q.x,q.y);g.scale(q.dir,1)
 if(warning)g.globalAlpha=.65+.3*Math.sin(t*19)
 else g.globalAlpha=Math.min(1,q.life*4)
 if(q.rad){
  dot(0,0,q.rad,c+'36');arc(0,0,q.rad,0,Math.PI*2,c,3)
 }else{
  box(-16,-q.depth,q.width+16,q.depth*2,c+'44')
  for(let y of [-q.depth,q.depth])line(-16,y,q.width,y,c,2)
 }
 if(!warning){
  let k=1-Math.min(1,q.life/.35)
  if(w===0||w===5){
   arc(0,-24,q.rad*(.5+k*.5),0,7,c,11)
   for(let i=-4;i<=4;i++)line(i*32,2,i*32+9,-(w===5?135:74)*(1-k),i%2?white:c,5)
  }else if(w===6){
   for(let i=-4;i<=4;i++){let Y=(t*540+i*i*27)%185-182;line(i*21,Y,i*21+9,Y-65,c,4);dot(i*21,Y,4,white)}
  }else if(w===7){
   for(let i=0;i<4;i++)arc(0,-38,116-i*8,t*18+i*1.57,t*18+i*1.57+1.4,i%2?white:c,7)
  }else if(w===1||w===2){
   line(0,-37,q.width,w===1?-115:-37,c,20);line(0,-37,q.width,w===1?-115:-37,white,6)
  }else for(let i=-2;i<=2;i++)line(0,-47,q.width,-48+i*q.depth*.5+Math.sin(t*50)*8,i%2?c:white,3)
 }
 g.restore()
}
function actor(a){
 let p=a===hero,c=a.boss?gold:p?cyan:red,body=a.blink?white:'#0b1021'
 let f=a.pose/.18,w=f?a.used:a.w,h=a.wind>0,stride=a.moving?Math.sin(a.walk)*16:0
 let bob=a.z?0:abs(stride)*.18,lean=h?-9:a.stun?-13:f?10:0
 g.save();g.translate(a.x,a.y);g.scale(1,.22);dot(0,0,37,'#09081888');g.restore()
 g.save();g.translate(a.x,a.y-a.z);g.scale(a.dir,1)
 if(a.boss)g.scale(1.16,1.16)
 if(p&&a.inv>0&&a.inv<.7)arc(0,-44,58,0,Math.PI*2,cyan+'77',2)
 const armor=p?'#225780':a.boss?'#795127':a.role===7?'#662a76':a.role===5?'#48526a':'#903547'
 const limb=(x,y,u,v,X,Y)=>{
  line(x,y,u,v,body,14);line(u,v,X,Y,body,11)
  line(x,y,u,v,armor,8);line(u,v,X,Y,'#3b4563',6);dot(u,v,5,body)
  line(u-2,v-2,u+2,v-2,c,2)
 }
 for(let s of [-1,1]){
  let foot=s*(17+stride),lift=a.z?(s===1?27:10):Math.max(0,-s*stride*.65)
  limb(0,-34+bob,foot*.55+7,-19-lift,foot,-5-lift)
  line(foot-2,-6-lift,foot+8,-5-lift,body,10);line(foot-3,-2-lift,foot+10,-2-lift,c,3)
 }
 let y=-61+bob
 line(0,-34+bob,lean,y+4,body,a.role===5?33:26)
 line(0,-35+bob,lean,y+4,armor,a.role===5?26:19)
 line(-9,-34+bob,9,-34+bob,ink,6);box(-2,-37+bob,6,5,gold)
 line(lean-4,y,lean-31,y+3+Math.sin(t*9)*4,c,6);line(lean-29,y+3,lean-45,y+8+Math.sin(t*9)*5,c,3)
 dot(lean+1,y-15,15,body);dot(lean+4,y-15,11,'#ecae83')
 box(lean-6,y-21,21,6,'#ffce9f');line(lean+8,y-17,lean+12,y-16,ink,2)
 line(lean-2,y-9,lean+13,y-9,body,10)
 line(lean-10,y-22,lean+12,y-24,body,10)
 for(let i=0;i<4;i++)line(lean-10+i*5,y-23,lean-17+i*6,y-32+(i%2)*4,p?'#a1ddef':armor,6)
 if(!p&&a.role===5)line(lean-10,y-24,lean+14,y-24,'#8391ac',13)
 if(!p){
  if(a.role===6){
   for(let k=0;k<3;k++)line(-10,y+10,-39-k*4,y-14+k*10,'#a8f79e',4)
   arc(lean,y-14,15,2.5,6.5,'#519665',6)
  }
  if(a.role===7){
   for(let side of [-1,1])line(lean+side*8,y-24,lean+side*15,y-35,'#f78bff',5)
   line(lean-2,y-15,lean+13,y-16,'#ff96ec',3)
  }
  if(a.role===2){line(lean-9,y-25,lean-24,y-34,red,6);line(lean-10,y-24,lean+12,y-24,'#aab3dd',8)}
  if(a.role===3||a.role===4){
   line(lean-10,y-25,lean+17,y-25,'#425172',7);line(lean,y-16,lean+14,y-16,ink,7);dot(lean+10,y-16,3,red)
   if(a.role===4)box(-22,y+4,15,26,'#505771')
  }
  if(a.role===5){dot(-11,y+5,11,ink);dot(-11,y+5,8,'#989bb3');dot(-11,y+5,3,gold)}
 }
 if(a.boss){line(lean-8,y-25,lean-16,y-40,gold,5);line(lean+7,y-27,lean+9,y-40,gold,5)}
 line(lean-12,y-21,lean+11,y-21,c,3);line(lean-7,y-1,lean+7,y+1,c,5)
 let punch=f>0,reach=h?5:a.spin?43:punch?(w===2?56:45):26
 limb(lean,y+6,-8,y+22,12,y+13);dot(12,y+13,7,c);if(w===7){g.save();g.translate(12,y+13);g.rotate(.64);weapon(7,c);g.restore()}
 let yy=y+(h?-6:punch?8:10)
 limb(lean,y+6,reach*.5,y+(punch?12:24),reach,yy)
 g.save();g.translate(reach,yy)
 g.rotate(ranged(w)?f*-.13:w===1?(h?-2.3:punch?.67-f*1.25:-.93):w===2?(h?-.5:punch?0:-.19):w===5||w===7?(punch?.6-f:-.83):0)
 weapon(w,c);g.restore()
 if(punch&&!ranged(w)){
  let r=w===1?115:w===2?158:w===5?105:w===7?86:63
  if(w===2)line(70,-45,171,-45,white,3)
  else{arc(0,-48,r,-1.3,.9,c+'bb',6*f);arc(0,-48,r-7,-.9,.7,white,3*f)}
 }
 g.restore()
 if(mode==='intro')return
 let Y=a.y-a.z-(a.boss?141:109)
 if(!p){box(a.x-24,Y,48,6,ink);box(a.x-23,Y+1,46*a.h/a.max,4,c)
 let label=a.ult?'！'+skills[a.w]:h?'！':a.boss?'首领 · '+names[a.w]:names[a.role]
 let cx=clamp(a.x,60,900)
 box(cx-52,Y-24,104,21,h?'#c31944':'#090b21c9');txt(label,cx,Y-8,14,h?white:a.boss?gold:white,'center')}
 else txt('▼',a.x,Y+3,14,cyan,'center')
}
function hud(){
 box(0,0,W,102,grad(0,102,'#080b20ee','#090d2200'))
 txt('P1',22,31,21,cyan,'left',true);txt(hero.h+' / 120',299,30,16,white,'right')
 box(22,39,280,13,ink);box(24,41,276*hero.h/120,9,hero.h<35?red:cyan)
 box(22,57,280,7,ink);box(24,58,276*hero.energy/100,5,gold)
 txt(hero.energy>=100?'L  '+skills[hero.w]+' · 就绪':skills[hero.w]+' '+Math.floor(hero.energy)+'%',22,83,14,gold)
 txt('0'+(stage+1)+' / 08   '+levels[stage][0],480,34,19,white,'center')
 txt('击倒 '+kills,480,59,15,white,'center')
 txt(weapons[hero.w][0],937,35,24,weapons[hero.w][5],'right')
 txt(hero.w?(ranged(hero.w)?'弹药 ':'耐久 ')+hero.ammo+' / '+weapons[hero.w][4]:'无限耐久',937,60,16,white,'right')
 if(comboT>0&&combo>1)txt(combo+' HIT',30,138,36,gold,'left',true)
 if(noticeT>0){box(332,93,296,35,'#090a22d9');txt(notice,480,117,17,white,'center')}
}
function draw(){
 g.save();if(shake>0)g.translate(rand(-shake,shake),rand(-shake,shake))
 city()
 if(mode==='intro'){
  box(0,0,W,H,'#0e10302e')
  let a=fighter(685,433,1,120),b=fighter(852,433,2,50);hero=a;a.dir=1;a.pose=.14;b.wind=.3
  g.save();g.translate(-416,-218);g.scale(1.5,1.5);actor(a);actor(b);g.restore()
  let q=g.createLinearGradient(0,0,710,0);q.addColorStop(0,'#080a1dfa');q.addColorStop(.52,'#0d1029de');q.addColorStop(1,'#10132900');box(0,0,W,H,q)
  txt('N E O N   /   B R E A K',60,110,19,cyan,'left',true)
  txt('霓虹突围',56,221,94,'#df4066','left',true);txt('霓虹突围',51,215,94,white,'left',true)
  txt('八道关卡   /   八种武器   /   双首领',64,272,20,white)
  box(64,339,266,63,cyan);txt('开始战斗   ↵ ENTER',197,380,22,ink,'center')
  txt('点击画面或按回车开始',65,438,15,'#b9bbd2')
  g.restore();return
 }
 let choice=near()
 for(let p of loot){
  let y=p.y-14+Math.sin(t*5)*3,c=weapons[p.w][5]
  line(p.x-25,p.y,p.x+25,p.y,c,3)
  g.save();g.translate(p.x-10,y);g.scale(.5,.5);weapon(p.w,c);g.restore()
  let X=clamp(p.x,75,885);box(X-60,y-39,120,22,ink);txt((p===choice?'E  ':'')+weapons[p.w][0]+' ×'+p.ammo,X,y-23,14,c,'center')
 }
 for(let a of mobs)if(a.ult)field(a.zone,true)
 for(let q of casts)field(q,false)
 ;[hero,...mobs].sort((a,b)=>a.y-b.y).forEach(actor)
 for(let f of fx){
  g.globalAlpha=Math.min(1,2*f.life/f.total)
  if(f.trace){line(f.x,f.y,f.X,f.y,gold,3);dot(f.x,f.y,9,white)}
  else if(f.label)txt(f.label,f.x,f.y,23,f.c,'center',true)
  else line(f.x,f.y,f.x-f.vx*.041,f.y-f.vy*.041,f.c,3)
 }
 g.restore()
 if(flash>0)box(0,0,W,H,'#ff204626')
 hud()
 if(mode!=='play'){
  box(0,0,W,H,'#090b20d9')
  txt(mode==='won'?'突围成功':mode==='lost'?'再战一次':'暂停',480,234,60,mode==='lost'?red:cyan,'center',true)
  txt('击倒 '+kills+' 人    /    第 '+(stage+1)+' 关',480,283,21,white,'center')
  txt(mode==='pause'?'按 P 继续':mode==='lost'?'回车重试本关    ·    R 从头开始':'按回车重新挑战',480,351,22,gold,'center')
 }
}
