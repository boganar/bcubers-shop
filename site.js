{
const C=window.CALS||[],$=s=>document.querySelector(s),cart={},P=699,CB=2999;
try{Object.assign(cart,JSON.parse(localStorage.getItem('bbbcart')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bbbcart',JSON.stringify(cart))}catch(e){}};
const n=()=>Object.values(cart).reduce((a,b)=>a+b,0);
/* Combo offer: every full set of all five designs costs CB, however it was added. The order script applies the same rule. */
const sets=()=>Math.min(...C.map((_,i)=>cart[i]||0)),off=()=>sets()*(C.length*P-CB),total=()=>n()*P-off(),rs=x=>'₹'+x.toLocaleString('en-IN');
const badge=()=>{const b=$('#badge');b.textContent=n();b.classList.toggle('on',n()>0)};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};
const EX={0:'img/scene1.jpg',3:'img/scene4.jpg'};const imgs=i=>[`img/hero${i+1}.jpg?v=2`,`img/page${i+1}.jpg?v=2`].concat(EX[i]?[EX[i]]:[]);
function set(i,q){const was=cart[i]||0;q=Math.max(0,Math.min(100,q));if(q)cart[i]=q;else delete cart[i];save();sync();
 if(!was&&q)toast(C[i][1]+' added to your cart');if(q>was)$('#badge').animate([{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:400})}
function combo(d){if(d<0&&!sets())return;const t=Math.max(...C.map((_,i)=>(cart[i]||0)+d));if(t>100)return;
 C.forEach((_,i)=>{const q=(cart[i]||0)+d;if(q>0)cart[i]=q;else delete cart[i]});save();sync();
 if(d>0){toast('All five calendars added');$('#badge').animate([{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:400})}}
/* banner */
const hero=$('#hero');
if(hero){hero.innerHTML=C.map((c,i)=>`<div class="slide${i?'':' on'}"><img src="img/hero${i+1}.jpg?v=2" style="object-position:${[78,60,45,85,50][i]}% ${[45,45,50,55,50][i]}%" alt=""><div class="tx"><h2>${c[0]}</h2><p>${window.TAG[i]}</p></div></div>`).join('')+
 `<div class="dots">${C.map((c,i)=>`<button aria-label="Show ${c[1]}"${i?'':' class="on"'}></button>`).join('')}</div>`;
 const sl=[...hero.querySelectorAll('.slide')],ds=[...hero.querySelectorAll('.dots button')];let k=0,t;
 const go=j=>{k=(j+sl.length)%sl.length;[sl,ds].forEach(a=>a.forEach((e,x)=>e.classList.toggle('on',x===k)));clearInterval(t);t=setInterval(()=>go(k+1),3000)};
 ds.forEach((d,x)=>d.onclick=()=>go(x));
 let sx=0;hero.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(k+(dx<0?1:-1))});
 go(0)}
/* grid: the number between - and + is always what is in the cart */
const grid=$('#grid');
if(grid){grid.innerHTML=C.map((c,i)=>`<article class="card"><div class="im" data-qv="${i}"><img class="main" src="img/hero${i+1}.jpg?v=2" alt="${c[1]} desk calendar"${i>1?' loading="lazy"':''}><img class="alt" src="img/page${i+1}.jpg?v=2" alt="" loading="lazy"><button class="qv" data-qv="${i}">Quick view</button></div>
<div class="bd"><h3>${c[0]}</h3><div class="en">${c[1]}</div><p>${c[2]}</p><div class="row"><span class="pr">₹${P}</span><div class="qty"><button data-m="${i}" aria-label="One less ${c[1]}">−</button><span id="q${i}" aria-live="polite">0</span><button data-p="${i}" aria-label="One more ${c[1]}">+</button></div></div></div></article>`).join('')+`<article class="card combo"><div class="im"><img class="main" src="img/combo.jpg?v=2" alt="All five calendars laid out together on a wooden table" loading="lazy"></div>
<div class="bd"><h3>Combo: 5 calendars</h3><div class="en">One of each design <span class="tag">Save ${rs(C.length*P-CB)}</span></div><p>All five worlds together. Add one of each design yourself and the combo price applies on its own.</p><div class="row"><span class="pr">${rs(CB)} <s>${rs(C.length*P)}</s></span><div class="qty"><button data-k="-1" aria-label="One less combo">−</button><span id="qk" aria-live="polite">0</span><button data-k="1" aria-label="One more combo">+</button></div></div></div></article>`;
 grid.addEventListener('click',e=>{const t=e.target.closest('button,[data-qv]');if(!t){return}const d=t.dataset;
  if(d.k)combo(+d.k);else if(d.m)set(+d.m,(cart[d.m]||0)-1);else if(d.p)set(+d.p,(cart[d.p]||0)+1);else if(d.qv!==undefined)openQV(+d.qv)});
 $('#ckGo').addEventListener('click',e=>{if(!n()){e.preventDefault();toast('Choose a calendar first');grid.scrollIntoView({behavior:'smooth'})}})}
/* quick view */
let cur=0;const qv=$('#qv');
function openQV(i){cur=i;sync();const c=C[i];$('#qvT').textContent=c[0];$('#qvE').textContent=c[1];$('#qvD').textContent=c[2];
 const L=imgs(i);$('#qvBig').src=L[0];$('#qvTh').innerHTML=L.map((s,x)=>`<img src="${s}" alt=""${x?'':' class="on"'}>`).join('');qv.classList.add('on')}
if(qv){$('#qvTh').addEventListener('click',e=>{if(e.target.tagName!=='IMG')return;$('#qvBig').src=e.target.src;[...$('#qvTh').children].forEach(x=>x.classList.toggle('on',x===e.target))});
 $('#qvX').onclick=$('#qvA').onclick=()=>qv.classList.remove('on');qv.addEventListener('click',e=>{if(e.target===qv)qv.classList.remove('on')});
 $('#qvM').onclick=()=>set(cur,(cart[cur]||0)-1);$('#qvP').onclick=()=>set(cur,(cart[cur]||0)+1)}
addEventListener('keydown',e=>{if(e.key==='Escape'){qv&&qv.classList.remove('on');$('#dr').classList.remove('on')}});
/* cart */
const dr=$('#dr');
function draw(){const ks=Object.keys(cart).filter(k=>cart[k]>0);
 $('#ls').innerHTML=ks.length?ks.map(k=>`<div class="li"><img src="img/hero${+k+1}.jpg?v=2" alt=""><div><b>${C[k][0]}</b><span class="muted">${C[k][1]} · ₹${P}</span></div>
 <div class="qty"><button data-cm="${k}" aria-label="Less">−</button><span>${cart[k]}</span><button data-cp="${k}" aria-label="More">+</button></div></div>`).join('')+(sets()?`<div class="cbo"><span>Combo offer${sets()>1?' × '+sets():''}</span><b>− ${rs(off())}</b></div>`:''):'<p class="empty">Your cart is empty.</p>';
 $('#tot').textContent=rs(total());$('#go').href=window.ORDER;$('#go').style.opacity=n()?1:.5}
$('#ls').addEventListener('click',e=>{const d=e.target.dataset;if(d.cm)set(+d.cm,cart[d.cm]-1);else if(d.cp)set(+d.cp,cart[d.cp]+1)});
function sync(){badge();draw();if(grid){C.forEach((_,i)=>$('#q'+i).textContent=cart[i]||0);$('#qvQ').textContent=cart[cur]||0;$('#qk').textContent=sets();
 $('#ckT').textContent=n()?`${n()} calendar${n()>1?'s':''} · ${rs(total())}${sets()?' (combo price)':''}`:'No calendars chosen yet'}}
dr.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>dr.classList.remove('on'));
$('#go').addEventListener('click',e=>{if(!n()){e.preventDefault();toast('Choose a calendar first')}});
$('#cartBtn').onclick=()=>{draw();dr.classList.add('on')};
sync();
addEventListener('pageshow',e=>{if(!e.persisted)return;Object.keys(cart).forEach(k=>delete cart[k]);try{Object.assign(cart,JSON.parse(localStorage.getItem('bbbcart')||'{}'))}catch(x){}sync()});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.rv,.doc h2').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
}
