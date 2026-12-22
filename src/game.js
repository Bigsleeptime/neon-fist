let casts=[],save,serial=0
function retry(){
 if(mode!=='lost')return start()
 hero=fighter(225,415,save.w,120);hero.ammo=save.ammo;kills=save.kills
 hitstop=shake=flash=comboT=0;keys={};pressed={};mode='play';loadStage()
}
let mode='intro',hero,mobs,loot,fx,stage=0,spawned,spawnTime,between,t=0,hitstop=0,shake=0,kills,combo,comboT,notice,noticeT,flash=0
let keys={},pressed={},ac,sound=true
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rand=(a,b)=>a+Math.random()*(b-a),abs=Math.abs
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function line(x,y,X,Y,c,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.lineCap='round';g.stroke()}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()}
function txt(s,x,y,size,c=white,align='left',italic=false){g.fillStyle=c;g.font=(italic?'italic ':'')+'900 '+size+'px "Microsoft YaHei",system-ui,sans-serif';g.textAlign=align;g.fillText(s,x,y)}
function grad(y,Y,a,b){let q=g.createLinearGradient(0,y,0,Y);q.addColorStop(0,a);q.addColorStop(1,b);return q}
function tone(f,end,len,vol=.08,type='triangle'){
 if(!ac||!sound)return
 let o=ac.createOscillator(),v=ac.createGain(),n=ac.currentTime
 o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(end,n+len)
 v.gain.setValueAtTime(vol,n);v.gain.exponentialRampToValueAtTime(.0001,n+len)
 o.connect(v);v.connect(ac.destination);o.start();o.stop(n+len)
}
function audio(){try{ac??=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}}
function say(s){notice=s;noticeT=1.45}
function fighter(x,y,w,h,boss=false){return {id:serial++,role:w,ult:false,wait:1.95,phase:false,x,y,w,h,max:h,boss,ammo:weapons[w][4],z:0,v:0,dir:x<480?1:-1,cd:.6,stun:0,inv:0,blink:0,walk:0,moving:false,knock:0,pose:0,wind:0,spin:0,energy:100,chain:0,used:w}}
function loadStage(){
 save={w:hero.w,ammo:hero.ammo,kills};casts=[];mobs=[];loot=[];fx=[];spawned=0;spawnTime=.2;between=0;hero.x=225;hero.y=415;hero.dir=1
 hero.inv=1;hero.knock=hero.stun=hero.spin=hero.z=hero.v=hero.pose=hero.cd=0
 drop(283,432,[1,2,7,5,6,4,3,7][stage])
 say('0'+(stage+1)+'  /  '+levels[stage][0])
}
function start(){
 audio();hero=fighter(225,415,0,120);stage=kills=combo=comboT=hitstop=shake=flash=0
 keys={};pressed={};mode='play';loadStage();tone(280,770,.3)
}
function pause(){if(mode==='play')mode='pause';else if(mode==='pause')mode='play';keys={};pressed={};$('pause').textContent=mode==='pause'?'继续 P':'暂停 P'}
$('sound').onclick=()=>{audio();sound=!sound;$('sound').textContent='音效 '+(sound?'开':'关');tone(500,800,.12)}
$('restart').onclick=()=>{start();$('pause').textContent='暂停 P'}
$('pause').onclick=pause
cv.onclick=()=>{if(mode==='pause')pause();else if(mode!=='play')retry()}
window.onkeydown=e=>{
 const k=e.code.replace('Key','')
 if(!['A','D','W','S','J','K','L','E','P','R','Enter','Space'].includes(k)||e.ctrlKey||e.metaKey||e.altKey)return
 e.preventDefault();if(e.repeat)return
 if(k==='R')return $('restart').onclick()
 if(k==='P'||(k==='Enter'&&mode==='pause'))return pause()
 if(mode!=='play'){if(mode!=='pause'&&['Enter','Space','J'].includes(k))retry();return}
 keys[k]=pressed[k]=true
}
window.onkeyup=e=>keys[e.code.replace('Key','')]=false
window.onblur=()=>{if(mode==='play')pause()}
function drop(x,y,w,ammo=weapons[w][4]){loot.push({x:clamp(x,50,910),y,w,ammo})}
function near(){return loot.map(a=>[a,Math.hypot(hero.x-a.x,(hero.y-a.y)*1.3)]).sort((a,b)=>a[1]-b[1]).find(a=>a[1]<78)?.[0]}
function equip(){
 const p=near();if(!p)return
 loot.splice(loot.indexOf(p),1)
 if(hero.w)drop(hero.x,hero.y,hero.w,hero.ammo)
 hero.w=p.w;hero.ammo=p.ammo;hero.cd=0;hero.pose=0;say('获得 '+weapons[p.w][0]);tone(450,1150,.15)
}
