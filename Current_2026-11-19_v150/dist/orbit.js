/* Decorative 2.5D orbital choreography, independent of guild/battle state. */
const stage=document.querySelector('.orbit-stage'),vessel=document.querySelector('.orbit-vessel'),phaseLabel=document.querySelector('.orbit-phase'),statusLabel=document.querySelector('.orbit-status');
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
// Both offscreen endpoints connect while invisible; the far pass is behind the planet.
const orbitPoses=[
{t:0,x:31,y:67,s:1,r:0,a:1,z:3,thrust:.15,wake:0},
{t:5,x:31,y:67,s:1,r:0,a:1,z:3,thrust:.2,wake:0},
{t:5.35,x:25,y:65,s:1.02,r:4,a:1,z:3,thrust:1,wake:.7},
{t:6.15,x:-42,y:48,s:.85,r:12,a:1,z:3,thrust:1,wake:1},
{t:6.2,x:-50,y:48,s:.5,r:0,a:0,z:1,thrust:1,wake:1},
{t:6.25,x:125,y:21,s:.25,r:-8,a:0,z:1,thrust:.8,wake:.5},
{t:6.65,x:100,y:26,s:.28,r:-7,a:.8,z:1,thrust:.8,wake:.4},
{t:7.5,x:79,y:34,s:.3,r:-5,a:1,z:1,thrust:.7,wake:.3},
{t:8.3,x:60,y:45,s:.4,r:-9,a:1,z:1,thrust:.6,wake:.2},
{t:8.6,x:50,y:51,s:.48,r:-8,a:1,z:1,thrust:.7,wake:.3},
{t:8.65,x:49,y:52,s:.49,r:-8,a:1,z:3,thrust:.8,wake:.4},
{t:9.4,x:38,y:63,s:.85,r:-4,a:1,z:3,thrust:.6,wake:.3},
{t:10.7,x:31,y:67,s:1,r:0,a:1,z:3,thrust:.15,wake:0}
];
function orbitPose(time){const t=((time%10.7)+10.7)%10.7;let i=0;while(i<orbitPoses.length-2&&t>=orbitPoses[i+1].t)i++;const a=orbitPoses[i],b=orbitPoses[i+1],u=Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t)));const q=a.t>=9.4?1-Math.pow(1-u,3):a.t===5?u*u:u;const p={};for(const k of ['x','y','s','r','a','thrust','wake'])p[k]=a[k]+(b[k]-a[k])*q;p.z=a.z;p.t=t;return p}
let elapsed=0,last=0;function paintOrbit(t){const p=orbitPose(t),holding=p.t<5;vessel.style.left=p.x+'%';vessel.style.top=(p.y+(holding?Math.sin(t*1.2)*.4:0))+'%';vessel.style.transform=`translate(-50%,-50%) scale(${p.s}) rotate(${p.r}deg)`;vessel.style.opacity=p.a;vessel.style.zIndex=p.z;vessel.style.setProperty('--thrust',p.thrust);vessel.style.setProperty('--wake',p.wake);phaseLabel.textContent=holding?'HOLDING POSITION':p.t<6.25?'DEPARTURE / FULL THRUST':p.t<8.65?'FAR-SIDE ORBIT':'RETURN / APPROACH';statusLabel.textContent=holding?'DOCKED · '+String(Math.ceil(5-p.t)).padStart(2,'0'):p.t<8.65?'ORBITAL TRANSIT':'DECELERATING';}
function frame(now){if(!document.hidden&&!reduced?.matches){elapsed+=last?Math.min((now-last)/1000,.05):0;paintOrbit(elapsed)}last=now;requestAnimationFrame(frame)}document.querySelector('.orbit-replay').addEventListener('click',()=>{elapsed=0;last=0;paintOrbit(0)});document.addEventListener('visibilitychange',()=>last=0);reduced?.addEventListener?.('change',()=>{elapsed=0;last=0;paintOrbit(0)});paintOrbit(0);requestAnimationFrame(frame);
