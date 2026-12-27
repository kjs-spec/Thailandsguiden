{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const P=id=>PL.find(p=>p.id===id),MN=['jan','feb','mar','apr','maj','jun','jul','aug','sep','okt','nov','dec'],ML=['januari','februari','mars','april','maj','juni','juli','augusti','september','oktober','november','december'];
const nf=n=>Math.round(n).toLocaleString('sv-SE'),X=lo=>(lo-97.1)*97.087,Y=la=>(20.6-la)*100;
const HEART='<svg class="ic" viewBox="0 0 24 24"><path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.500C20 15 12 20 12 20z"/></svg>',CROSS='<svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const gmap=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q+', Thailand');
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),fmt=d=>d.getDate()+' '+ML[d.getMonth()]+' '+d.getFullYear();

/* Sparat i den här webbläsaren */
const S={reg:'',man:'',typ:'',trip:[['bangkok',3],['chiangmai',4],['krabi',4],['phiphi',2],['phuket',1]],own:false,ck:[],kon:'f',cat:'',p:2,l:'2800',r:0.31,d1:iso(plus(new Date(),30)),d2:iso(plus(new Date(),43)),bd:14,lay:{r:1,s:1,f:0,u:1}};
try{Object.assign(S,JSON.parse(localStorage.getItem('thailandsguiden')||'{}'))}catch(e){}
const keep=()=>{try{localStorage.setItem('thailandsguiden',JSON.stringify(S))}catch(e){}};
self.claude?.hot?.snapshot?.(()=>S);
S.trip=S.trip.filter(t=>P(t[0]));

/* Karta */
$('#defs').innerHTML=`<g id="g-base"><path d="${GEO.nb}" fill="var(--nb)"/><rect x="640" y="-5" width="232" height="1530" fill="url(#fr)"/><rect x="-5" y="1330" width="877" height="196" fill="url(#fb)"/><rect x="-5" y="-5" width="877" height="150" fill="url(#ft)"/><rect x="-5" y="-5" width="110" height="1530" fill="url(#fl)"/><path d="${GEO.land}" fill="var(--gap)"/><path d="${GEO.prov}" fill="var(--land)"/></g><g id="g-low"><path d="${GEO.low}" fill="var(--land)"/></g>${[["fr",0,0,1,0],["fl",1,0,0,0],["fb",0,0,0,1],["ft",0,1,0,0]].map(g=>`<linearGradient id="${g[0]}" x1="${g[1]}" y1="${g[2]}" x2="${g[3]}" y2="${g[4]}"><stop offset="0" style="stop-color:var(--sea);stop-opacity:0"/><stop offset=".92" style="stop-color:var(--sea)"/></linearGradient>`).join("")}<pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#ff7a2b" fill-opacity=".28"/><rect width="2.600" height="7" fill="#e2520f"/></pattern><clipPath id="cl"><path d="${GEO.land}"/></clipPath>`;
const UDL=`<g class="ud" pointer-events="none"><path d="${GEO.ud}" fill="url(#hatch)"/><g clip-path="url(#cl)"><path d="${GEO.border}M${X(102.745)} ${Y(12.073)}L${X(102.8)} ${Y(11.9)}L${X(102.91)} ${Y(11.65)}" fill="none" stroke="url(#hatch)" stroke-width="36" stroke-linejoin="round"/></g></g>`;
class Karta{
 constructor(el,o={}){this.el=el;this.o=o;this.pins=[];
  el.insertAdjacentHTML('afterbegin',`<svg class="g" role="group" aria-label="${o.label||'Karta över Thailand'}"><use href="#g-base"/>${o.ud?UDL:''}<path class="rt0" fill="none" stroke="#e2520f" stroke-width="3" stroke-dasharray="7 6" vector-effect="non-scaling-stroke"/><g class="pp"></g></svg><div class="zoom"><button aria-label="Zooma in">+</button><button aria-label="Zooma ut">−</button><button aria-label="Visa hela" style="font-size:17px">⤢</button></div>`);
  this.svg=el.querySelector('svg.g');this.pp=this.svg.querySelector('.pp');const z=el.querySelectorAll('.zoom button');
  z[0].onclick=()=>this.zoom(.6);z[1].onclick=()=>this.zoom(1/.6);z[2].onclick=()=>this.fit(this.home);
  const pt=new Map();let moved=0,last=null;const s=this.svg;
  s.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1)moved=0;last=null});
  const mv=e=>{if(!pt.has(e.pointerId))return;const a=pt.get(e.pointerId),dx=e.clientX-a[0],dy=e.clientY-a[1];
   if(pt.size===1){moved+=Math.abs(dx)+Math.abs(dy);if(moved<6)return;this.cx-=dx*this.k;this.cy-=dy*this.k;pt.set(e.pointerId,[e.clientX,e.clientY]);this.draw()}
   else{pt.set(e.pointerId,[e.clientX,e.clientY]);moved=99;const[q,w]=[...pt.values()],d=Math.hypot(q[0]-w[0],q[1]-w[1]);if(last)this.zoom(last/d,(q[0]+w[0])/2,(q[1]+w[1])/2);last=d}};
  const up=e=>{pt.delete(e.pointerId);last=null};
  addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  s.addEventListener('wheel',e=>{if(!o.wheel&&!e.ctrlKey)return;e.preventDefault();this.zoom(e.deltaY>0?1.18:1/1.18,e.clientX,e.clientY)},{passive:false});
  s.addEventListener('click',e=>{if(moved>6)return;const g=e.target.closest('.pin');if(g)this.pins[g.dataset.i].f?.()});
  s.addEventListener('keydown',e=>{const g=e.target.closest('.pin');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();this.pins[g.dataset.i].f?.()}});
  this.ro=new ResizeObserver(()=>{if(this.svg.clientWidth)this.want?this.fit(this.want):this.draw()});this.ro.observe(s)}
 fit(b){this.want=b;const W=this.svg.clientWidth,H=this.svg.clientHeight;if(!W)return;const w=Math.max(b[2]-b[0],14),h=Math.max(b[3]-b[1],14);this.k=Math.max(w/(W*.8),h/(H*.76));this.cx=(b[0]+b[2])/2;this.cy=(b[1]+b[3])/2;this.min=this.min||0;this.draw()}
 near(p,span=1.4){this.fit([X(p[1])-span*50,Y(p[0])-span*50,X(p[1])+span*50,Y(p[0])+span*50])}
 zoom(f,x,y){const r=this.svg.getBoundingClientRect(),mx=x==null?0:x-r.left-r.width/2,my=y==null?0:y-r.top-r.height/2,k2=Math.min(3.4,Math.max(.03,this.k*f));this.cx+=mx*(this.k-k2);this.cy+=my*(this.k-k2);this.k=k2;this.draw()}
 set(pins,home){this.pins=pins;this.home=home||this.home||[0,0,864,1520];this.pp.innerHTML=pins.map((p,i)=>`<g class="pin ${p.k||'d'}" data-i="${i}" ${p.f?`tabindex="0" role="button"`:''} aria-label="${esc(p.n)}"><circle r="22" fill="transparent"/>${p.k==='f'?'<rect x="-9" y="-9" width="18" height="18" rx="5" fill="var(--ink)"/><path d="M0-6l1.400 4 5 3v1.600l-5-1.400-.4 2.800 1.500 1.200v1l-2.500-.6-2.500.6v-1l1.500-1.200-.4-2.800-5 1.400V1l5-3z" fill="var(--bg)"/>':p.k==='s'?`<circle r="${p.no?11:6}" fill="light-dark(#0b5a50,#eafff8)" stroke="var(--bg)" stroke-width="2"/>${p.no?`<text class="no" y="4.500" text-anchor="middle" style="stroke:none;fill:var(--bg);font-size:13px">${p.no}</text>`:''}`:`<circle r="${p.no?13:8.5}" fill="#ff7a2b" stroke="#fff" stroke-width="2.500"/>${p.no?`<text y="5" text-anchor="middle" style="stroke:none;fill:#2b0f00;font-size:14px">${p.no}</text>`:''}`}<text class="lb" x="${p.no?17:13}" y="5">${esc(p.l||p.n)}</text></g>`).join('');this.gs=[...this.pp.children];this.draw()}
 line(ps){this.svg.querySelector('.rt0').setAttribute('d',ps.map((p,i)=>(i?'L':'M')+X(p[1])+' '+Y(p[0])).join(''))}
 draw(){if(this.q||!this.k)return;this.q=requestAnimationFrame(()=>{this.q=0;const W=this.svg.clientWidth,H=this.svg.clientHeight,k=this.k;if(!W||!k)return;
  this.cx=Math.max(-60,Math.min(924,this.cx));this.cy=Math.max(-60,Math.min(1580,this.cy));
  const x0=this.cx-W*k/2,y0=this.cy-H*k/2;this.svg.setAttribute('viewBox',`${x0} ${y0} ${W*k} ${H*k}`);this.svg.style.touchAction=this.o.free||k<1?'none':'pan-y';
  const box=[];this.pins.forEach((p,i)=>{const g=this.gs[i],x=X(p.c[1]),y=Y(p.c[0]),sx=(x-x0)/k,sy=(y-y0)/k,off=sx<-40||sy<-40||sx>W+40||sy>H+40,hid=off||(p.k==='s'&&!p.no&&k>.42)||(!p.no&&p.p>3&&k>1.5);g.style.display=hid?'none':'';if(hid)return;g.setAttribute('transform',`translate(${x} ${y}) scale(${k})`);box.push([sx-9,sy-9,sx+9,sy+9,i])});
  const lb=[];[...this.pins.keys()].filter(i=>this.gs[i].style.display!=='none').sort((a,b)=>(this.pins[a].p||5)-(this.pins[b].p||5)).forEach(i=>{const p=this.pins[i],t=this.gs[i].querySelector('.lb'),sx=(X(p.c[1])-x0)/k,sy=(Y(p.c[0])-y0)/k,w=(p.l||p.n).length*7.6+4,o=p.no?17:13;
   const hit=b=>[...lb,...box].some(q=>q[4]!==i&&b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]);let r=[sx+o,sy-9,sx+o+w,sy+9],l=[sx-o-w,sy-9,sx-o,sy+9],side=0;if(r[2]<W-2&&!hit(r)){lb.push(r);side=1}else if(l[0]>2&&!hit(l)){lb.push(l);side=-1}
   t.style.display=side?'':'none';t.setAttribute('x',side<0?-o:o);t.setAttribute('text-anchor',side<0?'end':'start')})})}
}
const bounds=(cs,m=20)=>{const x=cs.map(c=>X(c[1])),y=cs.map(c=>Y(c[0]));return[Math.min(...x)-m,Math.min(...y)-m,Math.max(...x)+m,Math.max(...y)+m]};
const mini=c=>`<svg viewBox="0 0 864 1520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#g-low"/><circle cx="${X(c[1])}" cy="${Y(c[0])}" r="74" fill="#ff7a2b" stroke="#fff" stroke-width="26"/></svg>`;
const locator=c=>{const x=X(c[1]),y=Y(c[0]);return`<svg viewBox="${x-160} ${y-120} 320 240" aria-hidden="true"><use href="#g-base"/><circle cx="${x}" cy="${y}" r="30" fill="#ff7a2b" fill-opacity=".3"/><circle cx="${x}" cy="${y}" r="9" fill="#ff7a2b" stroke="#fff" stroke-width="3"/></svg>`};

/* Upptäck */
const inTrip=id=>S.trip.some(t=>t[0]===id);
const heart=id=>`<button class="save" data-save="${id}" aria-pressed="${inTrip(id)}" aria-label="${inTrip(id)?'Ta bort från':'Lägg till i'} min resa: ${esc(P(id).n)}">${HEART}</button>`;
const card=p=>`<article class="card">${heart(p.id)}<div style="position:relative"><button class="pic" data-plats="${p.id}" aria-label="Öppna ${esc(p.n)}">${p.img?`<img src="img/${p.img}.jpg" alt="" loading="lazy">`:locator(p.c)}</button><button class="mini" data-map="${p.id}" aria-label="Visa ${esc(p.n)} på kartan">${mini(p.c)}</button></div><h3><button data-plats="${p.id}">${esc(p.n)}</button></h3><p>${esc(p.x)}</p><small>${REG[p.r].n}, ${p.d}</small></article>`;
function cards(){const l=PL.filter(p=>(!S.reg||p.r===S.reg)&&(!S.typ||p.t.includes(S.typ))&&(S.man===''||REG[p.r].s[S.man]>1)).sort((a,b)=>S.man!==''?REG[b.r].s[S.man]-REG[a.r].s[S.man]||a.p-b.p:a.p-b.p);
 $('#cards').innerHTML=l.map(card).join('')||'<p>Inga resmål passar alla val. Ta bort ett filter.</p>';$('#f-n').textContent=l.length+' av '+PL.length+' resmål';$('#f-reg').value=S.reg;$('#f-man').value=S.man;$$('#f-typ button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===S.typ));keep()}
$('#f-reg').innerHTML='<option value="">Hela landet</option>'+Object.entries(REG).map(([k,r])=>`<option value="${k}">${r.n}</option>`).join('');
$('#f-man').innerHTML='<option value="">Alla månader</option>'+ML.map((m,i)=>`<option value="${i}">Bra i ${m}</option>`).join('');
$('#f-typ').innerHTML='<button class="b" data-t="">Allt</button>'+Object.entries(TYP).map(([k,n])=>`<button class="b" data-t="${k}">${n}</button>`).join('');
$('#f-reg').onchange=e=>{S.reg=e.target.value;cards()};$('#f-man').onchange=e=>{S.man=e.target.value===''?'':+e.target.value;cards()};$('#f-typ').onclick=e=>{const b=e.target.closest('button');if(b){S.typ=b.dataset.t;cards()}};
const ORD=['','Mycket regn, hetta eller smog','Går bra','Bäst'];
$('#st').innerHTML='<tr><th></th>'+MN.map(m=>`<th scope="col">${m[0].toUpperCase()}</th>`).join('')+'</tr>'+Object.entries(REG).map(([k,r])=>`<tr><th scope="row">${r.n}</th>${r.s.map((v,i)=>`<td><button class="s${v}" data-r="${k}" data-m="${i}" aria-label="${r.n} i ${ML[i]}: ${ORD[v]}"></button></td>`).join('')}</tr>`).join('');
$('#st').onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=REG[b.dataset.r].s[b.dataset.m];S.reg=b.dataset.r;S.typ='';S.man=v>1?+b.dataset.m:'';cards();if(v===1)toast('Inte bästa tiden: visar området utan månadsfilter');$('#resmal').scrollIntoView()};
$('#rt').innerHTML=Object.values(REG).map(r=>`<div><b>${r.n}</b><span>${r.t}</span></div>`).join('');
$('#food').innerHTML=MAT.map(m=>`<div><h3>${m[0]}</h3><div class="th">${m[1]}, uttalas ”${m[2]}”</div><p>${m[3]}</p><small>${['Mild','Lite het','Het','Mycket het'][m[4]]}${m[6]?'. Innehåller ofta '+m[6]:''}</small><button data-reg="${m[5]}">Vanlig i ${REG[m[5]].n}, se på kartan</button></div>`).join('');
$('#helg').innerHTML=HELG.map(h=>`<div><b>${fmt(day(h[0])).replace(' 2027','')}: ${h[1]}</b><span>${h[2]}</span>${h[3]?` <a href="#${h[3]}">Se ${P(h[3]).n}</a>`:''}</div>`).join('');

/* Stora kartan */
let big,pop;
const regB=k=>bounds(PL.filter(p=>p.r===k).map(p=>p.c));
function bigPins(){const a=[];if(S.lay.r)PL.forEach(p=>a.push({n:p.n,l:p.n.split(' och ')[0],c:p.c,p:p.p,f:()=>popP(p)}));if(S.lay.s)PL.forEach(p=>p.s.forEach(s=>a.push({n:s[0],l:s[0].split(',')[0],c:[s[1],s[2]],k:'s',p:6,f:()=>popS(p,s)})));if(S.lay.f)AIR.forEach(f=>a.push({n:f[1]+' flygplats, '+f[0],l:f[0],c:[f[2],f[3]],k:'f',p:3,f:()=>popF(f)}));big.set(a,[0,0,864,1520]);big.svg.querySelector('.ud').style.display=S.lay.u?'':'none';$$('.ly button').forEach(b=>b.setAttribute('aria-pressed',!!S.lay[b.dataset.l]));keep()}
function mkBig(){if(big)return;const el=$('#bigmap');big=new Karta(el,{ud:1,wheel:1,free:1});el.insertAdjacentHTML('beforeend','<div class="ly"><button class="b" data-l="r">Resmål</button><button class="b" data-l="s">Sevärdheter</button><button class="b" data-l="f">Flygplatser</button><button class="b" data-l="u">UD avråder</button></div><div class="pop" hidden></div>');pop=el.querySelector('.pop');el.querySelector('.ly').onclick=e=>{const b=e.target.closest('button');if(b){S.lay[b.dataset.l]=S.lay[b.dataset.l]?0:1;bigPins();if(b.dataset.l==='s'&&S.lay.s&&big.k>.42)toast('Zooma in för att se sevärdheterna')}};bigPins();big.fit(big.home);mlist()}
const popH=h=>{pop.innerHTML=h+`<button class="x" aria-label="Stäng">${CROSS}</button>`;pop.hidden=false;pop.querySelector('.x').onclick=()=>pop.hidden=true};
const popP=p=>popH(`<h3>${esc(p.n)}</h3><p>${esc(p.x)}</p><div class="row"><a class="b hot" href="#${p.id}">Läs mer</a><button class="b" data-zoom="${p.id}">Zooma in</button><a class="b" href="${gmap(p.n)}">Google Maps</a></div>`);
const popS=(p,s)=>popH(`<h3>${esc(s[0])}</h3><p>${esc(s[3])}</p><div class="row"><a class="b hot" href="#${p.id}">Mer om ${esc(p.n)}</a><a class="b" href="${gmap(s[0]+', '+p.n)}">Google Maps</a></div>`);
const popF=f=>popH(`<h3>${esc(f[1])} (${f[0]})</h3><p>Flygplats</p><div class="row"><a class="b hot" href="${gmap(f[1]+' airport '+f[0])}">Google Maps</a></div>`);
function mlist(){const q=norm($('#mq').value.trim()),l=[];PL.forEach(p=>{if(norm(p.n+' '+p.th+' '+REG[p.r].n).includes(q))l.push([p.n,REG[p.r].n,p.id,-1]);if(q)p.s.forEach((s,i)=>{if(norm(s[0]).includes(q))l.push([s[0],p.n,p.id,i])})});$('#mlist').innerHTML=l.map(a=>`<li><button data-g="${a[2]}" data-i="${a[3]}">${esc(a[0])}<small>${esc(a[1])}</small></button></li>`).join('')||'<li>Ingen träff</li>'}
$('#mq').oninput=mlist;$('#mlist').onclick=e=>{const b=e.target.closest('button');if(b)focus(b.dataset.g,+b.dataset.i)};
function focus(id,i=-1){const p=P(id);if(i>=0){big.near([p.s[i][1],p.s[i][2]],.5);popS(p,p.s[i])}else{big.fit(bounds([p.c,...p.s.map(s=>[s[1],s[2]])],14));popP(p)}}
const toMap=f=>{location.hash='karta';view();requestAnimationFrame(()=>requestAnimationFrame(f))};

/* Resmålsruta */
const pd=$('#pd');let base='upptack';
function open(p){pd.innerHTML=`<button class="cl" data-close aria-label="Stäng">${CROSS}</button>${p.img?`<div class="dh"><img src="img/${p.img}.jpg" alt=""></div>`:'<div style="height:30px"></div>'}<div class="dc"><h2>${esc(p.n)}<span lang="th">${p.th}</span></h2><p style="margin-top:10px">${esc(p.x)}</p>${p.ic?`<p class="note">${p.ic}</p>`:''}${p.w?`<p class="warn">${esc(p.w)}</p>`:''}<div class="row" style="margin:14px 0"><button class="b hot" data-save="${p.id}" data-txt aria-pressed="${inTrip(p.id)}">${HEART}<span>${inTrip(p.id)?'Med i min resa':'Lägg till i min resa'}</span></button><button class="b" data-map="${p.id}">Öppna i stora kartan</button><a class="b" href="${gmap(p.n)}">Google Maps</a></div><p><b>Så tar du dig dit:</b> ${esc(p.g)}</p><p><b>Lagom tid:</b> ${p.d}</p><h3 style="margin-top:18px">Bästa månaderna</h3><div class="mth">${REG[p.r].s.map((v,i)=>`<span><i class="s${v}" title="${ORD[v]}"></i>${MN[i]}</span>`).join('')}</div><h3>Att se</h3><div class="map" id="pmap"></div><ol class="sg">${p.s.map((s,i)=>`<li><i>${i+1}</i><div><b>${esc(s[0])}</b>${s[4]?`<img src="img/${s[4]}.jpg" alt="${esc(s[0])}" loading="lazy">`:''}<p>${esc(s[3])}</p><a href="#karta" data-sight="${p.id}:${i}">Visa på kartan</a><a href="${gmap(s[0]+', '+p.n)}">Google Maps</a></div></li>`).join('')}</ol><h3 style="margin-top:14px">Nära</h3><div class="row" style="margin-top:8px">${PL.filter(q=>q!==p).sort((a,b)=>km(p.c,a.c)-km(p.c,b.c)).slice(0,4).map(q=>`<a class="b" href="#${q.id}">${esc(q.n)}, ${nf(km(p.c,q.c))} km</a>`).join('')}</div></div>`;
 if(!pd.open)pd.showModal();pd.scrollTop=0;const m=new Karta($('#pmap'),{label:'Karta över '+p.n});const near=PL.filter(q=>q!==p&&km(p.c,q.c)<160).map(q=>({n:q.n,c:q.c,p:7,f:()=>{location.hash=q.id}}));m.set([...near,...p.s.map((s,i)=>({n:s[0],l:s[0].split(',')[0],c:[s[1],s[2]],k:'s',no:i+1,p:1+i,f:()=>pd.querySelectorAll('.sg li')[i].scrollIntoView({block:'center'})}))],bounds([p.c,...p.s.map(s=>[s[1],s[2]])],8));m.fit(m.home)}
pd.addEventListener('close',()=>{if(P(location.hash.slice(1)))history.replaceState(null,'','#'+base)});
const km=(a,b)=>{const r=Math.PI/180,q=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 12742*Math.asin(Math.sqrt(q))};

/* Fakta */
$('#nod').innerHTML=NOD.map(n=>`<a href="tel:${n[1].replace(/\s/g,'')}">${n[0]}<b>${n[1]}</b></a>`).join('');
$('#flnk').innerHTML=FAKTA.map(g=>`<a class="b" href="#${g.id}">${g.n}</a>`).join('');
$('#flist').innerHTML=FAKTA.map(g=>`<section class="fg" id="${g.id}"><h2>${g.n}</h2><div class="fx">${g.a.map(a=>`<article class="${a[3]?'w':''}" data-s="${esc(norm(a[0]+' '+a[1].join(' ')))}"><h3>${a[0]}</h3>${a[1].map(t=>`<p>${esc(t)}</p>`).join('')}${a[4]==='ud'?'<div class="map" id="udmap"></div>':a[4]==='air'?'<div class="map" id="airmap"></div>':a[4]?`<p><a href="#${a[4]}">Se ${P(a[4]).n} med karta</a></p>`:''}${a[2].length?`<p class="src">Källa: ${a[2].map(k=>`<a href="${SRC[k][1]}">${SRC[k][0]}</a>`).join(', ')}</p>`:''}</article>`).join('')}</div></section>`).join('');
$('#fq').oninput=e=>{const q=norm(e.target.value.trim());$$('.fg').forEach(g=>{let n=0;g.querySelectorAll('article').forEach(a=>{const h=a.dataset.s.includes(q);a.hidden=!h;n+=h});g.hidden=!n})};
let fk=0;function mkFakta(){if(fk++)return;const u=new Karta($('#udmap'),{ud:1,label:'Områden UD avråder från'});u.set(PL.filter(p=>['bangkok','kohchang','kohkood','lipe','phuket','samui','surin'].includes(p.id)).map(p=>({n:p.n,c:p.c,p:p.p,f:()=>{location.hash=p.id}})),[100,520,860,1480]);u.fit(u.home);
 const a=new Karta($('#airmap'),{label:'Flygplatser'});a.set(AIR.map((f,i)=>({n:f[1]+' '+f[0],l:f[0],c:[f[2],f[3]],k:'f',p:i,f:()=>toMap(()=>{S.lay.f=1;bigPins();big.near([f[2],f[3]],1.6);popF(f)})})),[60,40,800,1400]);a.fit(a.home);
 const k=new Karta($('#konsmap'),{label:'Svenska beskickningar'});k.set(HJ.map((h,i)=>({n:h[0],l:h[0].split(', ')[1],c:[h[1],h[2]],p:i+1,f:()=>toast(h[0]+'. '+h[3])})),[0,120,560,1340]);k.fit(k.home)}

/* Parlör */
const cats=[...new Set(FRAS.map(f=>f[0]))];$('#pcat').innerHTML='<button class="b" data-c="">Alla</button>'+cats.map(c=>`<button class="b" data-c="${c}">${c}</button>`).join('');
const say=f=>{const m=S.kon==='m',num=f[0]==='Siffror',end=num?['','']:m?['ครับ','krapp']:/ไหม$|ไหน$|ไหร่$/.test(f[2])?['คะ','ka']:['ค่ะ','ka'];return[(m?f[2].replace(/^ฉัน/,'ผม'):f[2])+end[0],(m?f[3].replace(/^tjan /,'pomm '):f[3])+(end[1]?' '+end[1]:'')]};
function fraser(){const q=norm($('#pq').value.trim());$('#p-f').setAttribute('aria-pressed',S.kon==='f');$('#p-m').setAttribute('aria-pressed',S.kon==='m');$$('#pcat button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===S.cat));$('#ph').innerHTML=FRAS.map((f,i)=>[f,i]).filter(([f])=>(!S.cat||f[0]===S.cat)&&norm(f[1]+' '+f[3]).includes(q)).map(([f,i])=>{const s=say(f);return`<button data-f="${i}"><b>${f[1]}</b><span class="t" lang="th">${s[0]}</span><span class="u">${s[1]}</span></button>`}).join('')||'<p>Ingen fras matchar.</p>';keep()}
$('#pq').oninput=fraser;$('#p-f').onclick=()=>{S.kon='f';fraser()};$('#p-m').onclick=()=>{S.kon='m';fraser()};$('#pcat').onclick=e=>{const b=e.target.closest('button');if(b){S.cat=b.dataset.c;fraser()}};
const visa=i=>{const f=FRAS[i],s=say(f);$('#show').innerHTML=`<div class="t" lang="th">${s[0]}</div><div style="font-size:22px">${s[1]}</div><div>${f[1]}</div><div><button class="b" data-close>Stäng</button></div>`;$('#show').showModal()};
$('#ph').onclick=e=>{const b=e.target.closest('button');if(b)visa(b.dataset.f)};

/* Min resa */
let trip,prev=null;const nights=()=>S.trip.reduce((a,t)=>a+t[1],0);
const legT=d=>d<60?'Kort transfer':d<200?'Buss, bil eller båt':d<450?'Tåg, buss eller flyg':'Flyg eller nattåg';
function resa(){const n=nights();$('#rsum').textContent=S.trip.length?`${S.trip.length} stopp och ${n} nätter${S.own?'':' i exempelresan. Ändra fritt eller börja om med ett annat förslag.'}${S.own&&n>29?'. Längre än 30 dagar, kontrollera visumet nedan.':''}`:'Lägg till resmål här eller med hjärtat på varje plats.';
 $('#stops').innerHTML=S.trip.map((t,i)=>{const p=P(t[0]),q=S.trip[i+1]&&P(S.trip[i+1][0]),d=q&&km(p.c,q.c);return`<div class="stop"><i>${i+1}</i><b>${esc(p.n)}</b><input type="number" min="1" max="60" value="${t[1]}" data-n="${i}" aria-label="Nätter i ${esc(p.n)}"><div class="act"><a class="b" href="#${p.id}">Visa</a><button class="b" data-up="${i}" ${i?'':'disabled'} aria-label="Flytta upp ${esc(p.n)}">Upp</button><button class="b" data-dn="${i}" ${q?'':'disabled'} aria-label="Flytta ner ${esc(p.n)}">Ner</button><button class="b" data-rm="${i}" aria-label="Ta bort ${esc(p.n)}">Ta bort</button></div></div>${q?`<div class="leg">${legT(d)}, ${nf(d)} km fågelvägen</div>`:''}`}).join('');
 $('#add').innerHTML='<option value="">Lägg till resmål</option>'+PL.filter(p=>!inTrip(p.id)).sort((a,b)=>a.n.localeCompare(b.n,'sv')).map(p=>`<option value="${p.id}">${esc(p.n)}</option>`).join('');$('#undo').hidden=!prev;$('#copy').hidden=!S.trip.length;
 if(trip){const c=S.trip.map(t=>P(t[0]).c);trip.set(S.trip.map((t,i)=>({n:P(t[0]).n,c:P(t[0]).c,no:i+1,p:1+i,f:()=>{location.hash=t[0]}})),c.length?bounds(c,60):[0,0,864,1520]);trip.line(c);trip.fit(trip.home)}keep()}
const change=f=>{prev=JSON.stringify(S.trip);f();S.own=true;resa();calc()};
const toggle=id=>{change(()=>{inTrip(id)?S.trip=S.trip.filter(t=>t[0]!==id):S.trip.push([id,parseInt(P(id).d)+1||2])});toast(inTrip(id)?P(id).n+' finns nu i din resa':P(id).n+' är borttagen');$$(`[data-save="${id}"]`).forEach(b=>{b.setAttribute('aria-pressed',inTrip(id));const s=b.querySelector('span');if(s)s.textContent=inTrip(id)?'Med i min resa':'Lägg till i min resa'})};
$('#rutt').innerHTML=RUTT.map((r,i)=>`<button class="b" data-r="${i}">${r[0]}, ${r[1]}</button>`).join('');
$('#rutt').onclick=e=>{const b=e.target.closest('button');if(b){change(()=>S.trip=RUTT[b.dataset.r][2].map(x=>[...x]));cards()}};
$('#add').onchange=e=>{if(e.target.value){const v=e.target.value;change(()=>S.trip.push([v,3]));cards()}};
$('#undo').onclick=()=>{S.trip=JSON.parse(prev);prev=null;resa();cards()};
$('#stops').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.rm)change(()=>S.trip.splice(+d.rm,1));else{const i=+(d.up??d.dn),j=d.up!=null?i-1:i+1;change(()=>{[S.trip[i],S.trip[j]]=[S.trip[j],S.trip[i]]})}cards()};
$('#stops').onchange=e=>{if(e.target.dataset.n)change(()=>S.trip[e.target.dataset.n][1]=Math.max(1,Math.min(60,+e.target.value||1)))};
$('#copy').onclick=async()=>{const t='Min resa i Thailand, '+nights()+' nätter\n'+S.trip.map((x,i)=>`${i+1}. ${P(x[0]).n}, ${x[1]} nätter`).join('\n');try{await navigator.clipboard.writeText(t);toast('Resplanen är kopierad')}catch(e){toast('Det gick inte att kopiera här')}};
function calc(){const a=day($('#d1').value||S.d1),b=day($('#d2').value||S.d2),n=Math.round((b-a)/864e5)+1;S.d1=iso(a);S.d2=iso(b);
 if(n<1){$('#vres').textContent='Kontrollera datumen';$('#vtxt').textContent='Avresan ligger före ankomsten.'}else{$('#vres').textContent=n<=30?`Ja, ${n} dagar`:`Nej, ${n} dagar`;$('#vtxt').textContent=(n<=30?'Du klarar dig utan visum. ':n<=60?'Du behöver förlängning på plats eller turistvisum före resan. ':'Du behöver visum. Kontakta Thailands ambassad i god tid. ')+`Visumfri vistelse räcker till och med ${fmt(plus(a,29))}. Fyll i TDAC tidigast ${fmt(plus(a,-3))}.`}
 S.p=Math.max(1,+$('#b-p').value||1);S.bd=Math.max(1,+$('#b-d').value||1);S.l=$('#b-l').value;S.r=+$('#b-r').value||.31;const t=S.p*S.bd*S.l;$('#bres').textContent=`${nf(t*S.r)} kr`;$('#bres').insertAdjacentHTML('beforeend',`<span class="note" style="display:block;font:400 16px Sarabun">${nf(t)} baht för ${S.p} ${S.p>1?'personer':'person'} i ${S.bd} dagar</span>`);keep()}
$('#d1').value=S.d1;$('#d2').value=S.d2;$('#b-p').value=S.p;$('#b-d').value=S.bd;$('#b-l').value=S.l;$('#b-r').value=S.r;$('#c-t').value=100;$('#c-s').value=Math.round(100*S.r);
['d1','d2','b-p','b-d','b-l','b-r'].forEach(i=>$('#'+i).oninput=calc);$('#c-t').oninput=e=>$('#c-s').value=(e.target.value*S.r).toFixed(0);$('#c-s').oninput=e=>$('#c-t').value=(e.target.value/S.r).toFixed(0);
const ckn=()=>{const t=CHECK.reduce((a,c)=>a+c[1].length,0);$('#ckn').textContent=`${S.ck.length} av ${t} klara. Sparas i den här webbläsaren.`};
$('#ck').innerHTML=CHECK.map((c,i)=>`<fieldset><legend>${c[0]}</legend>${c[1].map((t,j)=>`<label><input type="checkbox" id="ck-${i}-${j}" ${S.ck.includes(i+'-'+j)?'checked':''}><span>${t}</span></label>`).join('')}</fieldset>`).join('');
$('#ck').onchange=e=>{const k=e.target.id.slice(3);S.ck=S.ck.filter(x=>x!==k);if(e.target.checked)S.ck.push(k);ckn();keep()};

/* Sök */
const IDX=[];PL.forEach(p=>{IDX.push(['Resmål',p.n,REG[p.r].n,'#'+p.id,p.n+' '+p.th+' '+p.x+' '+p.t.map(t=>TYP[t]).join(' ')+' '+REG[p.r].n]);p.s.forEach((s,i)=>IDX.push(['Sevärdheter',s[0],p.n,'#karta',s[0]+' '+s[3]+' '+p.n,p.id+':'+i]))});
FAKTA.forEach(g=>g.a.forEach(a=>IDX.push(['Fakta',a[0],g.n,'#'+g.id,a[0]+' '+a[1].join(' ')+' '+g.n])));MAT.forEach(m=>IDX.push(['Mat',m[0],m[3],'#mat',m.join(' ')]));FRAS.forEach((f,i)=>IDX.push(['Parlör',f[1],f[3],'#parlor',f[1]+' '+f[3],null,i]));HELG.forEach(h=>IDX.push(['Högtider',h[1],fmt(day(h[0])),'#helger',h[1]+' '+h[2]]));AIR.forEach(f=>IDX.push(['Flygplatser',f[1],f[0],'#karta',f[0]+' '+f[1]+' flygplats',null,null,f[0]]));IDX.forEach(r=>{r.a=norm(r[1]);r.b=norm(r[4])});
function sok(){const w=norm($('#sq').value.trim()).split(/\s+/).filter(Boolean),out={};let n=0;if(!w.length){$('#sr').innerHTML='<h3>Vanliga sökningar</h3>'+['visum','TDAC','snorkling','tempel','dengue','Koh Lanta','inte starkt','flygplats'].map(t=>`<a href="#" data-q="${t}">${t}</a>`).join('');return}
 IDX.map(r=>[r,w.every(x=>r.b.includes(x)||r.a.includes(x))?(r.a.startsWith(w[0])?3:w.some(x=>r.a.includes(x))?2:1):0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).forEach(([r])=>{(out[r[0]]=out[r[0]]||[]).length<8&&out[r[0]].push(r);n++});
 $('#sr').innerHTML=Object.entries(out).map(([k,l])=>`<h3>${k}</h3>`+l.map(r=>`<a href="${r[3]}" ${r[5]?`data-sight="${r[5]}"`:''} ${r[6]!=null?`data-fras="${r[6]}"`:''} ${r[7]?`data-air="${r[7]}"`:''}>${esc(r[1])}<small>${esc(r[2])}</small></a>`).join('')).join('')||'<p style="padding:20px 8px">Ingen träff. Prova ett kortare ord.</p>'}
const sd=$('#sd'),openS=()=>{sd.showModal();sok();$('#sq').focus();$('#sq').select()};$('#so').onclick=openS;$('[data-sok]').onclick=openS;$('#sq').oninput=sok;
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT/.test(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();openS()}});

/* Gemensamt */
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.hidden=false;e.style.whiteSpace=t.length>38?'normal':'';e.style.width=t.length>38?'min(90vw,420px)':'';clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};
$('#foto').innerHTML=FOTO.filter(f=>PL.some(p=>p.img===f[0]||p.s.some(s=>s[4]===f[0]))).map(f=>`<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURI(f[4])}">${f[1]}</a>, ${f[2]}, ${f[3]}</li>`).join('');
$('#kallor').innerHTML=Object.values(SRC).map(s=>`<li><a href="${s[1]}">${s[0]}</a></li>`).join('');
document.addEventListener('click',e=>{const t=e.target.closest('[data-close],[data-save],[data-plats],[data-map],[data-sight],[data-reg],[data-zoom],[data-q],[data-fras],[data-air]');if(e.target.matches('dialog.s'))return e.target.close();if(!t){if(e.target.closest('#sr a'))sd.close();return}const d=t.dataset;
 if('close' in d)t.closest('dialog').close();else if(d.save)toggle(d.save);else if(d.plats)location.hash=d.plats;
 else if(d.map){pd.close();toMap(()=>focus(d.map))}else if(d.sight){e.preventDefault();pd.close();sd.close();const[a,i]=d.sight.split(':');toMap(()=>focus(a,+i))}
 else if(d.reg)toMap(()=>big.fit(regB(d.reg)));else if(d.zoom)focus(d.zoom);else if(d.q){e.preventDefault();$('#sq').value=d.q;sok()}
 else if(d.fras){sd.close();location.hash='parlor';visa(+d.fras)}else if(d.air){e.preventDefault();sd.close();const f=AIR.find(a=>a[0]===d.air);toMap(()=>{S.lay.f=1;bigPins();big.near([f[2],f[3]],1.6);popF(f)})}});
const V=['upptack','karta','fakta','parlor','resa'];let cur='';
function view(){const h=decodeURIComponent(location.hash.slice(1))||'upptack',p=P(h),el=!p&&!V.includes(h)&&document.getElementById(h);let v=V.includes(h)?h:p?(cur||'upptack'):el?.closest('.v')?.id.slice(2)||'upptack';
 if(v!==cur){cur=base=v;$$('.v').forEach(s=>s.classList.toggle('on',s.id==='v-'+v));$$('nav.m a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));$('#foot').hidden=v==='karta';scrollTo(0,0);if(v==='karta')mkBig();if(v==='fakta')mkFakta();if(v==='resa'){trip=trip||new Karta($('#tripmap'),{label:'Din rutt'});resa()}}
 if(p)open(p);else{if(pd.open)pd.close();if(el)requestAnimationFrame(()=>el.scrollIntoView())}}
addEventListener('hashchange',view);
const start=d=>{if(d&&d.trip){Object.assign(S,d)}cards();fraser();calc();ckn();resa();view()};
self.claude?.hot?.ready?self.claude.hot.ready(start):start(self.claude?.hot?.data);
}
