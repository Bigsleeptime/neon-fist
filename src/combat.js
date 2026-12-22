function particle(x,y,vx,vy,life,c,label=''){fx.push({x,y,vx,vy,life,total:life,c,label})}
function damage(a,d,dir,strong=false){
 if(a.h<=0||a.inv>0)return
 const player=a===hero
 if(!player&&a.role===5&&!strong)d=Math.ceil(.72*d);a.h=Math.max(0,a.h-d);a.blink=.12;if(!(a.boss&&a.ult&&!strong)){a.knock=dir*(strong?570:175);a.stun=player?.16:.23;a.wind=0;a.ult=false;a.pose=0}
 if(player){a.inv=.72;combo=0;flash=.16;a.energy=Math.min(100,a.energy+15)}
 else{combo=comboT>0?combo+1:1;comboT=1.3;if(!strong)hero.energy=Math.min(100,hero.energy+(hero.used===4?5:12))}
 const x=a.x,y=a.y-a.z-48
 for(let i=0;i<(strong?24:10);i++)particle(x,y,rand(-250,250)+dir*65,rand(-280,90),rand(.12,.32),i%2?white:gold)
 particle(x,y-32,rand(-35,35),-115,.54,player?red:gold,'−'+d)
 shake=Math.max(shake,strong?11:player?6:4);hitstop=Math.max(hitstop,strong?.085:hero.used===4&&!player?.018:.047)
 tone(strong?135:190,38,.19,.22);tone(680,60,.07,.055,'sawtooth')
 if(!player&&!a.h){kills++;if(a.w)drop(a.x,a.y,a.w);else if(!a.role)drop(a.x,a.y,2)}
}
function attack(a){
 const player=a===hero,w=a.w,gun=ranged(w),info=weapons[w]
 a.used=w;a.pose=.18;a.chain=(a.chain+1)%3;a.cd=player?info[3]:gun?(w===4?.48:.95):.85
 let targets=player?mobs:[hero],range=player?info[2]:Math.min(info[2],gun?600:info[2])
 if(player){
  let close=mobs.filter(b=>b.h>0&&abs(a.y-b.y)<39&&abs(b.x-a.x)<range).sort((b,c)=>abs(b.x-a.x)-abs(c.x-a.x))[0]
  if(close)a.dir=Math.sign(close.x-a.x)||a.dir
 }
 let hits=targets.filter(b=>b.h>0&&abs(a.y-b.y)<(gun?27:38)&&b.z<(gun?38:51)&&a.z<53&&(b.x-a.x)*a.dir>=-10&&abs(b.x-a.x)<=range).sort((b,c)=>abs(b.x-a.x)-abs(c.x-a.x))
 if(gun){
  if(w!==6)hits=hits.slice(0,1);a.knock=-a.dir*55
  fx.push({trace:true,x:a.x+42*a.dir,y:a.y-49-a.z,X:hits[0]?.x??a.x+a.dir*range,life:.08,total:.08,c:gold})
  tone(w===6?880:320,w===6?230:45,.12,.105,w===6?'triangle':'sawtooth')
 }else tone(300,75,.11,.05,'triangle')
 for(const b of hits)damage(b,player?info[1]+(!w&&!a.chain?10:0):a.boss?15:(w===4?4:w===5?10:6)+Math.floor(stage*.7),a.dir,player&&!w&&!a.chain)
 if(w&&--a.ammo<=0){a.w=0;a.ammo=Infinity;if(player)say('武器耗尽 · 切回拳套')}
}
// 必杀范围由同一组参数负责预警、判定与动画
function area(a){
 let w=a.w,rad=[145,0,0,0,0,199,104,125][w],dir=a.dir
 let width=[0,344,445,675,724,0,0,0][w],depth=[0,65,30,37,56,0,0,0][w]
 let target=a===hero?mobs.filter(b=>b.h>0).sort((b,c)=>abs(a.x-b.x)-abs(a.x-c.x))[0]:hero
 if(target&&a===hero)dir=a.dir=Math.sign(target.x-a.x)||dir
 return {a,w,x:w===6&&target?target.x:a.x,y:w===6&&target?target.y:a.y,dir,rad,width,depth}
}
function inside(b,q){
 let dx=(b.x-q.x)*q.dir,dy=abs(b.y-q.y)
 return q.rad?Math.hypot(dx,dy)<=q.rad:dx>=-16&&dx<=q.width&&dy<=q.depth
}
function cast(a,q){
 const w=q.w
 a.spin=.32;a.cd=.85;a.wind=0;a.ult=false;a.pose=0;a.wait=a.boss?2.7:6.5
 if(a===hero){a.energy=0;a.inv=.76;say(skills[w])}
 let count=[1,1,1,3,7,1,4,5][w]
 casts.push({...q,count,left:count,delay:0,life:.34+(count-1)*.095})
 tone([100,800,330,530,195,73,1200,560][w],w===2?1150:48,.36,.12,w===6?'sine':'sawtooth')
}
function magic(dt){
 for(let q of casts){
  q.life-=dt;q.delay-=dt
  if(q.left&&q.delay<=0){
   q.left--;q.delay=.095
   let player=q.a===hero,w=q.w
   if(w===3&&player&&q.left<2){let b=mobs.find(b=>b.h>0&&abs(b.x-q.x)<q.width);if(b){q.y=b.y;q.dir=Math.sign(b.x-q.x)||q.dir}}
   if(q.count>1)tone(450+w*55,56,.08,.055)
   for(let b of player?mobs:[hero]){
    if(!inside(b,q)||(!player&&b.z>27))continue
    let d=player?[91,98,111,39,19,129,33,29][w]:13+stage+(q.a.boss?6:0)
    damage(b,d,Math.sign(b.x-q.x)||q.dir,q.left===0)
   }
   if(w===2)q.a.x=clamp(q.x+q.dir*265,30,930)
  }
 }
 casts=casts.filter(q=>q.life>0)
}
function update(a,dt){
 for(let k of ['stun','inv','blink','pose','cd','spin'])a[k]=Math.max(0,a[k]-dt)
 a.x+=a.knock*dt;a.knock*=Math.exp(-10*dt)
 a.z=Math.max(0,a.z+a.v*dt);a.v=a.z>0?a.v-1300*dt:0;a.moving=false
 if(a.boss&&a.wait<=0&&a.cd<=0&&!a.wind&&a.spin<=0&&inside(hero,area(a)))a.stun=0
 if(a.stun<=0&&a.spin<=0){
  if(a===hero){
   let dx=+!!keys.D-!!keys.A,dy=+!!keys.S-!!keys.W,n=Math.hypot(dx,dy)||1
   a.x+=dx/n*265*dt;a.y+=dy/n*190*dt;a.moving=!!(dx||dy)
   if(dx&&!a.pose)a.dir=dx
   if(pressed.K&&!a.z){a.v=505;a.z=1;tone(180,570,.2)}
   if(pressed.E)equip()
   if(pressed.L&&a.energy>=100){
    cast(a,area(a))
   }else if((keys.J||pressed.J)&&!a.cd)attack(a)
  }else{
   let dx=hero.x-a.x,dy=hero.y-a.y,gun=ranged(a.w),r=gun?(a.w===6?510:385):weapons[a.w][2]-16
   a.wait-=dt
   if(a.boss&&!a.phase&&a.h<a.max*.5){
    a.phase=true;a.w=stage===7?7:2;a.ammo=weapons[a.w][4];a.wait=0;a.wind=0;a.ult=false
    say('首领换武器 · '+weapons[a.w][0])
   }
   if(a.wind>0){a.wind-=dt;if(a.wind<=0){if(a.ult)cast(a,a.zone);else attack(a)}}
   else if(!a.pose){
    a.dir=Math.sign(dx)||a.dir
    let speed=(a.role===7?182:a.role===5?75:106)+stage*9
    let zone=area(a)
    if(a.wait<=0&&inside(hero,zone)&&!a.cd&&!mobs.some(b=>b.ult)){
     a.wind=a.boss?.82:1.03-stage*.035;a.ult=true;a.zone=zone;tone(255,530,.18,.043)
    }else{
     if(abs(dx)>r){a.x+=a.dir*speed*dt;a.moving=true}
     else if(gun&&abs(dx)<173&&a.x>68&&a.x<892){a.x-=a.dir*80*dt;a.moving=true}
     if(abs(dy)>10){a.y+=Math.sign(dy)*(a.role===7?160:85+stage*6)*dt;a.moving=true}
     if(abs(dx)<=r+3&&abs(dy)<19&&!a.cd)a.wind=a.w===4?.3:a.w===5?.58:.46-stage*.018
    }
   }
  }
 }
 if(a.moving)a.walk+=dt*15
 a.x=clamp(a.x,28,932);a.y=clamp(a.y,345,498)
}
function step(dt){
 t+=dt;shake=Math.max(0,shake-42*dt);flash-=dt
 if(hitstop>0){hitstop-=dt;return}
 for(let f of fx){f.life-=dt;if(!f.trace){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=dt*(f.label?90:720)}}
 fx=fx.filter(f=>f.life>0);noticeT-=dt;comboT-=dt
 let wave=levels[stage][1]
 if(spawned<wave.length&&mobs.length<(stage>=5?3:2)&&(spawnTime-=dt)<=0){
  let boss=(stage===3||stage===7)&&spawned===wave.length-1
  let w=wave[spawned++],hp=boss?(stage===3?195:315):50+stage*9+(w===5?22:0)
  let b=fighter(hero.x<480?890:70,clamp(hero.y+rand(-75,75),350,488),w,hp,boss)
  b.wait=boss?.25:stage<1?4:Math.max(.38,1.6-stage*.18)
  mobs.push(b);spawnTime=2.4-stage*.14
 }
 hero.energy=Math.min(100,hero.energy+dt*3.5)
 update(hero,dt);magic(dt);pressed={}
 mobs=mobs.filter(a=>a.h>0)
 for(let a of mobs)update(a,dt)
 if(mobs.length===2&&abs(mobs[0].x-mobs[1].x)<46&&abs(mobs[0].y-mobs[1].y)<24){
  let d=Math.sign(mobs[0].x-mobs[1].x)||1;mobs[0].x+=d*50*dt;mobs[1].x-=d*50*dt
 }
 if(!hero.h){mode='lost';tone(260,42,.7);return}
 if(!mobs.length&&spawned===wave.length){
  if(!between)say(stage===7?'全场清空':'街区已清空 · 抓紧拾取武器')
  between+=dt
  if(between>2.6){
   if(stage===7){mode='won';tone(330,1200,.65)}
   else{stage++;hero.h=Math.min(hero.max,hero.h+35);hero.energy=100;loadStage()}
  }
 }
}
