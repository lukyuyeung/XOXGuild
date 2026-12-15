// The artwork and the lettering stay separate. Each particle follows the same
// trajectory on a slow phone as it does on a high refresh rate display.
(()=>{
const ids=[6,8,9,11,12,13], names=['交易王者','銀穹交易師','赤曜交易師','邀請王者','銀翼召集者','星火召集者'];
const colors=[['#ffe280','#ff950e','#984205','#fffbd8'],['#adf5ff','#359aff','#254592','#f2ffff'],['#ffbb86','#ff5425','#851d0b','#fff2ca']];
const coin=new Image();coin.src='token.svg';
const motion=matchMedia('(prefers-reduced-motion: reduce)'), PI=Math.PI;
const limit=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-limit(x))**3;
const items=new Map(),seen=new Set();
function paint(o,t) {
 const {ctx:c,canvas,rank:r,invite,large,hero,seed}=o;
 const [light,core,shade,white]=colors[r],W=canvas.width,H=canvas.height;
 const S=W/(large?600:hero?490:380);
 c.setTransform(S,0,0,S,W/2,H/2);c.clearRect(-400,-270,800,540);
 const tau=t%6.4,shot=tau-.43,pulse=Math.exp(-((shot-.13)**2)/.024);
 const release=ease((6.4-tau)*1.72),launch=ease(shot*2.9)*release,after=Math.exp(-Math.max(shot,0)*1.55);
 const breathe=.5+.5*Math.sin(t*3.2);
 let k=seed;
 const rnd=()=>((k=Math.imul(1664525,k)+1013904223>>>0)/4294967296);
 function glow(x,y,w,h,col,a){
  if(a<=0||w<=0||h<=0)return;
  c.save();c.translate(x,y);c.scale(w,h);
  let g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,col);g.addColorStop(.34,col+'85');g.addColorStop(1,col+'00');
  c.globalAlpha=limit(a);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 function path(pts,col,stroke=0){
  c.beginPath();c.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  if(stroke){c.strokeStyle=col;c.lineWidth=stroke;c.stroke()}else{c.closePath();c.fillStyle=col;c.fill()}
 }
 function star(x,y,d){
  glow(x,y,d*1.8,d*1.8,core,.7);
  path([x-d*1.5,y,x-d*.14,y-d*.13,x,y-d,x+d*.14,y-d*.13,x+d*1.5,y,x+d*.14,y+d*.13,x,y+d,x-d*.14,y+d*.13],white)
 }
 function metal(x,y,X,Y) {
  const g=c.createLinearGradient(x,y,X,Y);
  [shade,light,white,core,shade,light,white].forEach((col,i)=>g.addColorStop([0,.18,.26,.39,.64,.89,1][i],col));return g;
 }
 const span=large?1:hero?.62:.28,boost=.88+.12*breathe;
 c.globalCompositeOperation='lighter';
 glow(0,0,270,120,core,.34+.28*boost+pulse);
 glow(0,-21,200,55,light,.40+.3*pulse);
 for(let sign of [-1,1]){
  c.save();c.scale(sign,1);
  const ex=120+65*span*launch;
  glow(117,0,104,86,core,.54+.4*pulse);
  glow(110,-26,140,4+6*pulse,light,.85);
  glow(105,26,130,3,light,.8);
  // Narrow shafts open outward from each clasp.
  for(let j=0;j<(large?38:12);j++){
   let a=rnd()*2.45-1.52,l=(35+125*rnd())*span*(.52+launch*.48),y=18-rnd()*43;
   let x=95+Math.cos(a)*l,Y=y+Math.sin(a)*l;
   c.globalAlpha=(.09+.22*pulse)*(.6+.4*Math.sin(3*t+j));
   path([85,y-4,x,Y,85,y+4],j%4?core:white);
  }
  c.globalAlpha=1;
  // Multi-strand trails. Silver forks like lightning, bronze curls into fire.
  for(let j=0;j<(large?12:5);j++){
   let pts=[],base=56+rnd()*48,phase=rnd()*6;
   for(let n=0;n<=30;n++){
    let f=n/30,x=base+f*(87+106*span)*(.73+.27*launch);
    let y=-21-(8+58*span)*Math.sin(f*2.35)*(.4+launch*.6)+Math.sin(phase+f*6-t*3)*(6+f*13);
    if(r===1)y+=Math.sin(Math.sin(n*5.73+j*7.5)*17+Math.floor(t*11)+phase)*8*f;
    if(r===2)y+=Math.sin(f*12-t*6+phase)*16*f-42*f*f;
    if(invite)y+=Math.sin(f*6+phase+t*3)*28;
    pts.push(x,y);
   }
   const arc=c.createLinearGradient(base,0,pts.at(-2),0);arc.addColorStop(0,core+'00');arc.addColorStop(.38,j%3?core:light);arc.addColorStop(1,light+'00');
   c.globalAlpha=.35+.42*pulse;path(pts,arc,j%3?1.35:3.2);
  }
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  if(r===2){
   c.globalCompositeOperation='lighter';
   for(let j=0;j<(large?34:10);j++){
    const q=(j*.618+t*.74)%1,y=-8-j%6*3,x=106+(j%9)*7*span;
    const h=(22+q*64)*span*launch,dx=Math.sin(j*41+t*4)*13;
    c.globalAlpha=(1-q)*.64;
    c.beginPath();c.moveTo(x-24,y+6);
    c.bezierCurveTo(x-8,y-h*.5,x+38+dx,y-h*.33,x+25+dx,y-h);
    c.quadraticCurveTo(x+53+dx,y-h*.28,x,y+7);
    const fire=c.createLinearGradient(x,y+7,x,y-h);fire.addColorStop(0,white);fire.addColorStop(.3,core);fire.addColorStop(1,shade+'00');c.fillStyle=fire;c.fill();
   }
   c.globalAlpha=1;c.globalCompositeOperation='source-over';
  }
  // Layered facets hinge open in sequence.
  for(let j=4;j>=0;j--){
   const f=ease((shot-.043*j)*3.1)*release,w=span*(.19+.81*f);
   const u=118+(131-j*15)*w,v=-9+(j*20-86)*w+Math.sin(t*3+j*.5)*3;
   const base=104+j*2,Y=-19+j*10;
   if(invite){
    c.save();c.translate(u-12,v);c.rotate(.77+t*.35+j*.3);
    let a=(17-1.5*j)*(.6+w*.6);
    path([-a,0,0,-a*1.3,a,0,0,a*1.3],metal(-a,-a,a,a));
    path([-.68*a,0,0,-.86*a,.68*a,0,0,.86*a],shade);
    path([-.54*a,0,0,-.8*a,0,0],white);
    path([.56*a,0,0,.8*a,0,0],light);
    c.restore();
   }else{
    const mid=u-(u-base)*.24;
    path([base,Y,mid-18,v+12,u,v,mid+6,v+23,base+2,Y+17],metal(base,Y,u,v+16));
    path([base,Y,mid-18,v+12,u,v,mid-9,v+16],white);
    path([base+4,Y+14,mid-9,v+16,u,v,mid+6,v+23],shade+'bc');
   }
  }
  c.globalCompositeOperation='lighter';
  if(shot>0&&shot<1.4)glow(ex,-8,135,72,light,pulse);
  star(123,-16,7+8*breathe+pulse*20);
  c.restore();
 }
 // Central crest rises from behind the nameplate.
 const lift=(large?1:hero?.73:.44)*(.6+.4*launch);
 c.save();c.translate(0,-21);c.scale(lift,lift);c.globalCompositeOperation='source-over';
 const y=-41-4*breathe;
 if(r===0){
  const p=[-54,0,-71,-39,-36,-21,-31,-53,-14,-32,0,-71,14,-32,31,-53,36,-21,71,-39,54,0];
  path(p,metal(-42,-65,-30,1));path([-50,-6,-60,-28,-32,-12,0,-49,32,-12,60,-28,50,-6],shade);
  path([-55,-5,0,-18,55,-5,50,3,-50,3],metal(-10,-20,0,1));
 }else{
  for(let s of [-1,1])path([s*6,0,s*23,-42,s*30,-21,s*51,-38,s*35,0],metal(2,-43,4,0));
 }
 const gem=invite?24:17;
 path([-gem,y+12,0,y-13,gem,y+12,0,y+35],metal(-gem,y,gem,y+16));
 path([-gem*.65,y+12,0,y-6,gem*.65,y+12,0,y+28],core);
 path([-gem*.65,y+12,0,y-6,0,y+12],white);
 path([gem*.65,y+12,0,y+28,0,y+12],shade);
 star(0,y-13,6+9*breathe);
 c.restore();
 // Ballistic coin shower, ice splinters and embers. No particle covers text.
 for(let i=0;i<(large?122:hero?42:22);i++){
  const a=rnd()*PI*2,speed=60+235*rnd(),delay=rnd()*.39,freq=rnd(),size=1+4*rnd();
  const age=shot-delay,big=i%7===0;
  const burst=age>0&&age<1.85;
  const q=burst?age/1.85:((t*(.15+.19*freq)+delay*3)%1);
  let x=Math.cos(a)*(75+speed*q*1.4),Y=Math.sin(a)*speed*q-75*q+210*q*q;
  if(!burst){x=Math.cos(a)*(126+52*freq)+Math.sin(t*3+freq*8)*16;Y=67-q*190;}
  x*=large?1:.85;
  if(Math.abs(x)>292||Math.abs(Y)>174)continue;
  if(big && Math.abs(x)<60*lift && Y<0 && Y>-108)continue;
  if(burst&&large&&q<.62){
   c.globalAlpha=(1-q/.62)*.57;
   const tail=24+speed*.08;
   const X=x-Math.cos(a)*tail,Y0=Y-Math.sin(a)*tail;
   const ray=c.createLinearGradient(X,Y0,x,Y);ray.addColorStop(0,core+'00');ray.addColorStop(1,light);
   path([X,Y0,x,Y],ray,1.6);
  }
  c.globalAlpha=Math.sin(PI*q)**.65;
  if(big&&r===0&&coin.naturalWidth){
   const d=(large?13:10)+size*2,cos=Math.cos(t*7+freq*12);
   c.save();c.translate(x,Y);c.rotate(a+q*3);c.scale(.18+.82*Math.abs(cos),1);
   c.globalCompositeOperation='source-over';c.drawImage(coin,-d,-d,d*2,d*2);c.restore();
  }else if(big&&r===1){
   path([x-size,Y,x,Y-4*size,x+size,Y,x,Y+size*3],light);
   path([x-size,Y,x,Y-size*4,x,Y+size*3],white);
  }else{
   const d=burst?size*2:2;
   path([x,Y,x+Math.cos(a)*d,Y+Math.sin(a)*d+(r===2?8:0)],i%3?light:core,size*.55);
  }
 }
 c.globalAlpha=1;
 if(shot>=0&&shot<1.5)glow(0,0,315,12+25*after,white,pulse);
 c.globalCompositeOperation='source-over';
}
let frame=0;
function schedule(){
 if(!frame&&seen.size&&!document.hidden)frame=requestAnimationFrame(run);
}
function run(now){
 frame=0;
 for(const el of seen){
  const o=items.get(el);
  if(!o||!el.isConnected){seen.delete(el);continue}
  if(now-o.last<(o.large?16:o.hero?31:48))continue;
  o.last=now;
  paint(o,motion.matches?2:Math.max(0,now-o.start)/1000);
 }
 if(!motion.matches)schedule();
}
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
  const o=items.get(e.target);if(!o)continue;
  if(!e.isIntersecting){seen.delete(e.target);continue;}
  seen.add(e.target);o.start=performance.now()-o.rank*71;o.last=-Infinity;
 }
 schedule();
});
function mount(el,id){
 if(items.has(el))return;
 const canvas=document.createElement('canvas'),large=el.closest('.vfxStage')!==null,hero=!!el.closest('.titlePlate,#conditionTip');
 canvas.width=large?1200:hero?640:384;canvas.height=large?720:hero?312:208;
 canvas.setAttribute('aria-hidden','true');canvas.className='fxScene';
 el.prepend(canvas);el.classList.add('medalist');
 const o={canvas,ctx:canvas.getContext('2d'),rank:ids.indexOf(id)%3,invite:id>10,seed:id*153,large,hero,start:performance.now(),last:-Infinity};
 items.set(el,o);observer.observe(el);
}
function inspect(node){
 if(node.nodeType!==1)return;
 for(const el of node.matches('.engraved')?[node]:node.querySelectorAll('.engraved')){
  const id=ids.find(i=>el.classList.contains('plate'+i));
  if(id)mount(el,id);
 }
}
function replay(el){
 const o=items.get(el);
 if(o){o.start=performance.now();o.last=-Infinity;schedule()}
}
const stage=document.querySelector('.vfxStage');
if(stage){

 function select(idx){
  const id=ids[idx];
  stage.querySelector('.stageArt').innerHTML='<span class="engraved plate'+id+'" style="--face:url(plate-'+id+'.svg)"><span>'+names[idx]+'</span></span>';
  stage.querySelector('.stageRank').textContent=(idx>2?'INVITATION SPRINT':'VIP LEVEL-UP SPRINT')+'   /   0'+(1+idx%3);
  stage.querySelectorAll('[data-choice]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===idx)));
  stage.style.setProperty('--tone',colors[idx%3][1]);
 }
 stage.querySelectorAll('[data-choice]').forEach((b,i)=>b.onclick=()=>select(i));
 stage.querySelector('.stageArt').onclick=()=>replay(stage.querySelector('.engraved'));
 document.querySelectorAll('article .engraved').forEach(el=>{
  const i=ids.findIndex(id=>el.classList.contains('plate'+id));if(i<0)return;
  el.tabIndex=0;el.setAttribute('role','button');
  el.onclick=()=>{select(i);stage.scrollIntoView({block:'center',behavior:motion.matches?'instant':'smooth'})};
  el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};
 });
 const initial=ids.indexOf(Number(new URLSearchParams(location.search).get("title")));
 select(initial<0?0:initial);
}
inspect(document.body);
new MutationObserver(list=>{
 for(const m of list)for(const n of m.addedNodes)inspect(n);
 for(const el of items.keys())if(!el.isConnected){observer.unobserve(el);items.delete(el);seen.delete(el)}
}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('pointerdown',e=>replay(e.target.closest('.medalist')));
document.addEventListener('visibilitychange',schedule);
motion.addEventListener('change',()=>{for(const el of seen)replay(el)});
})();
