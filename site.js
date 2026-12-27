{
const C=window.CALS||[],$=s=>document.querySelector(s),cart={},P=699;
try{Object.assign(cart,JSON.parse(localStorage.getItem('bbbcart')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bbbcart',JSON.stringify(cart))}catch(e){}};
const n=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const badge=()=>{const b=$('#badge');b.textContent=n();b.classList.toggle('on',n()>0)};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};
const EX={0:'img/scene1.jpg',3:'img/scene4.jpg'};const imgs=i=>[`img/hero${i+1}.jpg`,`img/page${i+1}.jpg`].concat(EX[i]?[EX[i]]:[]);
function set(i,q){const was=cart[i]||0;q=Math.max(0,Math.min(100,q));if(q)cart[i]=q;else delete cart[i];save();sync();
 if(!was&&q)toast(C[i][1]+' added to your cart');if(q>was)$('#badge').animate([{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:400})}
/* banner */
const hero=$('#hero');
if(hero){hero.innerHTML=C.map((c,i)=>`<div class="slide${i?'':' on'}"><img src="img/hero${i+1}.jpg" style="object-position:${[78,60,45,85,50][i]}% ${[45,45,50,55,50][i]}%" alt=""><div class="tx"><h2>${c[0]}</h2><p>${window.TAG[i]}</p></div></div>`).join('')+
 `<div class="dots">${C.map((c,i)=>`<button aria-label="Show ${c[1]}"${i?'':' class="on"'}></button>`).join('')}</div>`;
 const sl=[...hero.querySelectorAll('.slide')],ds=[...hero.querySelectorAll('.dots button')];let k=0,t;
 const go=j=>{k=(j+sl.length)%sl.length;[sl,ds].forEach(a=>a.forEach((e,x)=>e.classList.toggle('on',x===k)));clearInterval(t);t=setInterval(()=>go(k+1),3000)};
 ds.forEach((d,x)=>d.onclick=()=>go(x));
 let sx=0;hero.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(k+(dx<0?1:-1))});
 go(0)}
/* grid: the number between - and + is always what is in the cart */
const grid=$('#grid');
if(grid){grid.innerHTML=C.map((c,i)=>`<article class="card"><div class="im" data-qv="${i}"><img class="main" src="img/hero${i+1}.jpg" alt="${c[1]} desk calendar"${i>1?' loading="lazy"':''}><img class="alt" src="img/page${i+1}.jpg" alt="" loading="lazy"><button class="qv" data-qv="${i}">Quick view</button></div>
<div class="bd"><h3>${c[0]}</h3><div class="en">${c[1]}</div><p>${c[2]}</p><div class="row"><span class="pr">₹${P}</span><div class="qty"><button data-m="${i}" aria-label="One less ${c[1]}">−</button><span id="q${i}" aria-live="polite">0</span><button data-p="${i}" aria-label="One more ${c[1]}">+</button></div></div></div></article>`).join('');
 grid.addEventListener('click',e=>{const t=e.target.closest('button,[data-qv]');if(!t){return}const d=t.dataset;
  if(d.m)set(+d.m,(cart[d.m]||0)-1);else if(d.p)set(+d.p,(cart[d.p]||0)+1);else if(d.qv!==undefined)openQV(+d.qv)});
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
 $('#ls').innerHTML=ks.length?ks.map(k=>`<div class="li"><img src="img/hero${+k+1}.jpg" alt=""><div><b>${C[k][0]}</b><span class="muted">${C[k][1]} · ₹${P}</span></div>
 <div class="qty"><button data-cm="${k}" aria-label="Less">−</button><span>${cart[k]}</span><button data-cp="${k}" aria-label="More">+</button></div></div>`).join(''):'<p class="empty">Your cart is empty.</p>';
 $('#tot').textContent='₹'+(n()*P).toLocaleString('en-IN');$('#go').href=window.ORDER;$('#go').style.opacity=n()?1:.5}
$('#ls').addEventListener('click',e=>{const d=e.target.dataset;if(d.cm)set(+d.cm,cart[d.cm]-1);else if(d.cp)set(+d.cp,cart[d.cp]+1)});
function sync(){badge();draw();if(grid){C.forEach((_,i)=>$('#q'+i).textContent=cart[i]||0);$('#qvQ').textContent=cart[cur]||0;
 $('#ckT').textContent=n()?`${n()} calendar${n()>1?'s':''} · ₹${(n()*P).toLocaleString('en-IN')}`:'No calendars chosen yet'}}
dr.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>dr.classList.remove('on'));
$('#go').addEventListener('click',e=>{if(!n()){e.preventDefault();toast('Choose a calendar first')}});
$('#cartBtn').onclick=()=>{draw();dr.classList.add('on')};
sync();
addEventListener('pageshow',e=>{if(!e.persisted)return;Object.keys(cart).forEach(k=>delete cart[k]);try{Object.assign(cart,JSON.parse(localStorage.getItem('bbbcart')||'{}'))}catch(x){}sync()});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.rv,.doc h2').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
}
