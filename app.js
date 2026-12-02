const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ---------- SKY ---------- */
const cv=$('#sky'),cx=cv.getContext('2d');let W,H,clouds=[],stars=[],prog=0,mx=0;
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
addEventListener('resize',rs);rs();
for(let i=0;i<40;i++)clouds.push({x:Math.random(),y:Math.random(),s:.5+Math.random()*1.5,z:.2+Math.random()*.8,p:Math.random()*6});
for(let i=0;i<160;i++)stars.push({x:Math.random(),y:Math.random(),r:Math.random()*1.4+.2,p:Math.random()*6});
const stops=[[0,[112,185,235],[22,90,170]],[.25,[48,120,200],[10,50,120]],[.6,[8,30,80],[4,12,40]],[.85,[3,8,26],[5,13,31]],[1,[40,110,190],[10,40,100]]];
function mix(a,b,t){return a.map((v,i)=>Math.round(v+(b[i]-v)*t));}
function grad(p){let i=0;while(i<stops.length-2&&p>stops[i+1][0])i++;const a=stops[i],b=stops[i+1],t=Math.min(1,Math.max(0,(p-a[0])/(b[0]-a[0])));return [mix(a[1],b[1],t),mix(a[2],b[2],t)];}
function draw(t){
  const [top,bot]=grad(prog),g=cx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,`rgb(${top})`);g.addColorStop(1,`rgb(${bot})`);cx.fillStyle=g;cx.fillRect(0,0,W,H);
  const night=Math.max(0,Math.min(1,(prog-.4)/.25))*(prog>.9?Math.max(0,1-(prog-.9)/.1):1);
  stars.forEach(s=>{cx.globalAlpha=night*(.5+.5*Math.sin(t/700+s.p));cx.fillStyle='#fff';cx.beginPath();cx.arc(s.x*W+mx*8*s.r,s.y*H,s.r,0,7);cx.fill();});
  cx.globalAlpha=1;
  clouds.forEach(c=>{
    const sp=t/(14000/c.z)+c.p,x=((c.x+sp*.02*c.z)%1.3-.15)*W+mx*20*c.z;
    const y=((c.y*1.2-prog*c.z*.9)%1.2+1.2)%1.2*H-.1*H,r=90*c.s*c.z+30;
    const a=(.18+.22*c.z)*(1-night*.7);
    for(let k=0;k<5;k++){const gg=cx.createRadialGradient(x+k*r*.5,y+Math.sin(k)*r*.15,0,x+k*r*.5,y,r);
      gg.addColorStop(0,`rgba(255,255,255,${a})`);gg.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gg;cx.beginPath();cx.arc(x+k*r*.5,y+Math.sin(k)*r*.15,r,0,7);cx.fill();}
  });
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
/* ---------- SCROLL ---------- */
const IMG={tl:['early','wright','rise','jet','modern','future'],air:{'Airbus A320':'a320','Boeing 737-800':'b737','Airbus A380':'a380','Boeing 747-8F':'b747f','Gulfstream G650':'g650','F-22 Raptor':'f22','Canadair CL-415':'cl415'},fut:['electric','saf','supersonic',null,'bwb','uam']};
const src=(d,n)=>`assets/images/${d}/${n}.webp`;
const scenes=$$('.scene'),ph=$('.hero-photo'),pe=$('.plane-end');
function onScroll(){
  const max=document.documentElement.scrollHeight-innerHeight,y=scrollY;prog=max>0?y/max:0;
  $('#progress i').style.width=prog*100+'%';
  const alt=Math.round(Math.sin(Math.min(1,prog/.85)*Math.PI/2)*(prog>.92?(1-(prog-.92)/.08*.9):1)*38000);
  $('#alt').textContent=alt.toLocaleString();$('#spd').textContent=Math.round(Math.min(1,prog*12)*(120+prog*360));
  const hh=innerHeight;if(y<hh*1.5){const k=y/hh;ph.style.transform=`translateY(${k*12}vh) scale(${1+k*.08})`;ph.style.opacity=Math.max(0,1-k*1.0);}
  const er=$('#s8').getBoundingClientRect();if(er.top<hh){const k=Math.min(1,1-er.top/hh);pe.style.transform=`translateY(${(1-k)*30}px) scale(${.94+k*.06})`;}
  let cur=scenes[0];scenes.forEach(s=>{if(s.getBoundingClientRect().top<hh*.5)cur=s;});$('#scene').textContent=cur.dataset.scene;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
addEventListener('mousemove',e=>mx=e.clientX/innerWidth-.5);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
function reveal(){$$('.sh,.tl,.tabs,.showcase,.xray,.sci,.cards4,.cmp-pick,.cmp-vis,.cmp,.fut article').forEach(el=>{el.classList.add('rv');io.observe(el);});}
/* ---------- TIMELINE ---------- */
let ti=0;const tn=$('#tlNodes');
TIMELINE.forEach((t,i)=>{const b=document.createElement('button');b.innerHTML=`<b>${t.y.split('–')[0]}</b><span>${t.k}</span>`;b.onclick=()=>tl(i);tn.appendChild(b);});
function tl(i){ti=(i+TIMELINE.length)%TIMELINE.length;const t=TIMELINE[ti];
  $$('button',tn).forEach((b,j)=>b.classList.toggle('on',j===ti));
  const pct=ti/(TIMELINE.length-1)*100;$('.tl-fill').style.width=pct+'%';$('.tl-plane').style.left=pct+'%';
  const c=$('#tlCard');c.style.animation='none';c.offsetWidth;c.style.animation='';
  c.innerHTML=`<div class="tl-art"><img src="${src('tl',IMG.tl[ti])}" alt="${t.k}" loading="lazy"><small>CHAPTER ${ti+1} / ${TIMELINE.length}</small></div><div><div class="yr">${t.y}</div><h3>${t.k}: ${t.t}</h3><p>${t.d}</p><p class="fact">${t.f}</p></div>`;}
$('#tlPrev').onclick=()=>tl(ti-1);$('#tlNext').onclick=()=>tl(ti+1);tl(0);
/* ---------- EXPLORER ---------- */
let cat='Commercial',ai=0;const ct=$('#catTabs');
Object.keys(CATS).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{cat=k;ai=0;showCat();};ct.appendChild(b);});
function showCat(){$$('button',ct).forEach(b=>b.classList.toggle('on',b.textContent===cat));
  const L=$('#scList');L.innerHTML='';CATS[cat].forEach((a,i)=>{const b=document.createElement('button');b.innerHTML=`${a.n}<small>${a.s}</small>`;b.onclick=()=>{ai=i;showAc();};L.appendChild(b);});showAc();}
function showAc(){const a=CATS[cat][ai];$$('#scList button').forEach((b,i)=>b.classList.toggle('on',i===ai));
  $('#scName').textContent=a.n;const sv=$('#scPlane');sv.src=src('air',IMG.air[a.n]);sv.alt=a.n;
  $('#scInfo').innerHTML=`<p class="eyebrow">${a.tag.toUpperCase()}</p><p>${a.d}</p><div class="specs"><div>TYPE<b>${a.type}</b></div><div>SEATS<b>${a.pax}</b></div><div>RANGE<b>${a.range.toLocaleString()} km</b></div><div>LENGTH<b>${a.len} m</b></div><div>WINGSPAN<b>${a.span} m</b></div><div>CRUISE<b>${a.speed} km/h</b></div></div>`;}
showCat();
/* ---------- X-RAY ---------- */
function part(k){const p=PARTS[k];$$('#xrBtns button').forEach(h=>h.classList.toggle('on',h.dataset.k===k));$('#xrImg').src=src('parts',k);$('#xrImg').alt=p.n;$('#xrHint').textContent='SELECTED: '+p.n.toUpperCase();$('#xrCard').innerHTML=`<p class="eyebrow">COMPONENT</p><h3>${p.n}</h3><p>${p.d}</p>`;}
Object.keys(PARTS).forEach(k=>{const b=document.createElement('button');b.dataset.k=k;b.textContent=PARTS[k].n;b.onclick=()=>part(k);$('#xrBtns').appendChild(b);});part('wings');
/* ---------- FORCES ---------- */
function forces(){
  const th=+$('#rThrust').value,aoa=+$('#rAoa').value,wt=+$('#rWeight').value;
  const speed=th*1.1;const stall=aoa>16;const cl=stall?Math.max(.4,1.6-(aoa-16)*.15):aoa/10*1.5+.2;
  const lift=speed*cl*.7,drag=speed*.35+aoa*aoa*.12+(stall?30:0),weight=wt*1.4,thrust=th*1.2;
  const sc=(id,v,dx,dy)=>{const k=Math.max(.15,Math.min(1.4,v/110));$(id).style.transformOrigin='300px 180px';$(id).style.transform=`scale(${dx?k:1},${dy?k:1})`;};
  $('#arrLift').style.transformOrigin='300px 170px';$('#arrLift').style.transform=`scaleY(${Math.max(.1,Math.min(1.5,lift/110))})`;
  $('#arrWeight').style.transformOrigin='300px 190px';$('#arrWeight').style.transform=`scaleY(${Math.min(1.5,weight/110)})`;
  $('#arrThrust').style.transformOrigin='440px 180px';$('#arrThrust').style.transform=`scaleX(${Math.max(.1,Math.min(1.5,thrust/110))})`;
  $('#arrDrag').style.transformOrigin='160px 180px';$('#arrDrag').style.transform=`scaleX(${Math.max(.1,Math.min(1.5,drag/110))})`;
  const d=lift-weight,vy=Math.max(-40,Math.min(40,d*.6)),ang=Math.max(-10,Math.min(14,aoa*.5+d*.05));
  $('#fp').style.transform=`translate(150px,${140-vy}px) rotate(${-ang}deg)`;$('#fp').style.transformOrigin='300px 180px';
  const s=$('#fStatus');
  if(stall){s.textContent='STALL: wing angle too steep, lift collapses';s.style.color='#ff6b8b';}
  else if(d>8){s.textContent='CLIMBING: lift is greater than weight';s.style.color='#2dd4ff';}
  else if(d<-8){s.textContent='DESCENDING: weight is greater than lift';s.style.color='#ffb84d';}
  else{s.textContent='LEVEL FLIGHT: forces are balanced';s.style.color='#7dff9f';}
}
$$('.sliders input').forEach(i=>i.oninput=forces);forces();
TOPICS.forEach(([t,d])=>{const e=document.createElement('details');e.innerHTML=`<summary>${t}</summary><p>${d}</p>`;$('#topics').appendChild(e);});
/* ---------- COMPARE ---------- */
const all=Object.values(CATS).flat();const sa=$('#cA'),sb=$('#cB');
all.forEach((a,i)=>{[sa,sb].forEach(s=>s.add(new Option(a.n,i)));});sa.value=1;sb.value=0;
function cmp(){const a=all[sa.value],b=all[sb.value],mx2=Math.max(a.len,b.len);
  $('#cmpVis').innerHTML=[a,b].map(p=>`<div class="cmp-row"><span>${p.n.toUpperCase()} · ${p.len} m</span><img src="${src('air',IMG.air[p.n])}" alt="${p.n}" style="width:${Math.max(30,p.len/mx2*100)*.62}%"></div>`).join('');
  const rows=[['Aircraft type','type'],['Passenger capacity','pax'],['Range (km)','range',1],['Length (m)','len',1],['Wingspan (m)','span',1],['Cruise speed (km/h)','speed',1]];
  $('#cmpTbl').innerHTML=`<tr><th></th><th>${a.n}</th><th>${b.n}</th></tr>`+rows.map(([l,k,n])=>{const w=n?(a[k]>b[k]?1:a[k]<b[k]?2:0):0;return `<tr><th>${l.toUpperCase()}</th><td class="${w==1?'win':''}">${n?a[k].toLocaleString():a[k]}</td><td class="${w==2?'win':''}">${n?b[k].toLocaleString():b[k]}</td></tr>`}).join('');}
sa.onchange=sb.onchange=cmp;cmp();
/* ---------- FUTURE ---------- */
FUTURE.forEach((f,i)=>{const a=document.createElement('article');const im=IMG.fut[i];a.innerHTML=(im?`<img class="fimg" src="${src('future',im)}" alt="${f.t}" loading="lazy">`:`<div class="fimg nophoto">CONCEPT ONLY · NO REAL PHOTO EXISTS</div>`)+`<span class="tag t-${f.tag}">${f.l.toUpperCase()}</span><h3>${f.t}</h3><p>${f.d}</p>`;$('#fut').appendChild(a);});
reveal();
$('#again').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'});};
/* ---------- OPTIONAL AMBIENT SOUND (WebAudio, generated, no files) ---------- */
let ac,on=false,nodes;
$('#snd').onclick=()=>{if(!on){ac=ac||new (window.AudioContext||window.webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3;}
  const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=ac.createGain();g.gain.value=.25;s.connect(f).connect(g).connect(ac.destination);s.start();nodes=s;on=true;$('#snd').textContent='♪ SOUND ON';}
  else{nodes.stop();on=false;$('#snd').textContent='♪ SOUND OFF';}};

$('#crl').onclick=e=>{e.preventDefault();const d=$('#credits');d.hidden=!d.hidden;if(!d.innerHTML)d.innerHTML=CREDITS.map(c=>`<div>${c.file.split('/').slice(-2).join('/')} · ${c.author} · <a href="${c.page}" target="_blank" rel="noopener">${c.license}</a></div>`).join('');};
