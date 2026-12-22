let last=performance.now()
function frame(n){let dt=Math.min(.04,(n-last)/1000);last=n;if(mode==='play')step(dt);draw();requestAnimationFrame(frame)}
requestAnimationFrame(frame)
