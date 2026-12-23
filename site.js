{
const C=window.CALS||[],$=s=>document.querySelector(s),cart={};
try{Object.assign(cart,JSON.parse(localStorage.getItem('bbbcart')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('bbbcart',JSON.stringify(cart))}catch(e){}};
const n=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const badge=()=>{const b=$('#badge');b.textContent=n();b.classList.toggle('on',n()>0)};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2200)};
const EX={0:'img/scene1.jpg',3:'img/scene4.jpg'};const imgs=i=>[`img/hero${i+1}.jpg`,`img/page${i+1}.jpg`].concat(EX[i]?[EX[i]]:[]);
function add(i,q){cart[i]=Math.min(100,(cart[i]||0)+q);save();badge();draw();toast(`${q} × ${C[i][1]} added to cart`);const b=$('#badge');b.animate([{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:400})}
/* hero */
const hero=$('#hero');
if(hero){hero.innerHTML=C.map((c,i)=>`<div class="slide${i?'':' on'}${i==4?' dk':''}" style="background:${c[5]}"><div class="ph"><img src="img/hero${i+1}.jpg" style="object-position:${i==0?'85%':'50%'} 50%" alt="${c[1]} calendar" ${i?'loading="lazy"':''}></div>
<div class="tx"><div class="k" style="color:${i==4?'#c8a24a':c[4]}">Big Bang Bogan · Calendar 2027</div><h2>${c[0]}<small>${c[1]}</small></h2><div class="hl" style="color:${i==4?'#f0d9a0':c[4]}">${c[6]}</div><p>${c[3]}</p><div class="b"><button class="btn" data-add="${i}">Add to cart · ₹600</button><button class="btn line" data-qv="${i}">Take a look</button></div></div></div>`).join('')+
`<button class="arw l" aria-label="Previous">‹</button><button class="arw r" aria-label="Next">›</button><div class="dots">${C.map((_,i)=>`<button aria-label="Slide ${i+1}"${i?'':' class="on"'}></button>`).join('')}</div>`;
 const sl=[...hero.querySelectorAll('.slide')],ds=[...hero.querySelectorAll('.dots button')];let k=0,t;
 const go=j=>{k=(j+sl.length)%sl.length;hero.classList.toggle('dk',k===4);sl.forEach((s,x)=>s.classList.toggle('on',x===k));ds.forEach((d,x)=>{d.classList.remove('on');void d.offsetWidth;d.classList.toggle('on',x===k)});clearInterval(t);t=setInterval(()=>go(k+1),6000)};
 ds.forEach((d,x)=>d.onclick=()=>go(x));hero.querySelector('.l').onclick=()=>go(k-1);hero.querySelector('.r').onclick=()=>go(k+1);
 hero.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)add(+a.dataset.add,1);const q=e.target.closest('[data-qv]');if(q)openQV(+q.dataset.qv)});
 let sx=0;hero.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(k+(dx<0?1:-1))});
 go(0);}
/* grid */
const grid=$('#grid');
if(grid){grid.innerHTML=C.map((c,i)=>`<article class="card rv"><div class="im" data-qv="${i}"><img class="main" src="img/hero${i+1}.jpg" alt="${c[1]} desk calendar" loading="lazy"><img class="alt" src="img/page${i+1}.jpg" alt="" loading="lazy"><button class="qv" data-qv="${i}">Quick view</button></div>
<div class="bd"><h3>${c[0]}</h3><div class="en">${c[1]}</div><p>${c[2]}</p><div class="row"><span class="pr">₹600</span><div class="qty"><button data-m="${i}" aria-label="Less">−</button><span id="q${i}">1</span><button data-p="${i}" aria-label="More">+</button></div><button class="btn add" data-a="${i}">Add</button></div></div></article>`).join('');
 grid.addEventListener('click',e=>{const t=e.target.closest('button,[data-qv]');if(!t)return;const d=t.dataset;
  if(d.m){const q=$('#q'+d.m);q.textContent=Math.max(1,+q.textContent-1)}else if(d.p){const q=$('#q'+d.p);q.textContent=Math.min(100,+q.textContent+1)}
  else if(d.a){add(+d.a,+$('#q'+d.a).textContent);t.textContent='Added ✓';t.classList.add('ok');setTimeout(()=>{t.textContent='Add';t.classList.remove('ok')},1500)}
  else if(d.qv!==undefined)openQV(+d.qv)});}
/* quick view */
let cur=0,qq=1;const qv=$('#qv');
function openQV(i){cur=i;qq=1;$('#qvQ').textContent=1;const c=C[i];$('#qvT').textContent=c[0];$('#qvE').textContent=c[1];$('#qvD').textContent=c[2];
 const L=imgs(i);$('#qvBig').src=L[0];$('#qvTh').innerHTML=L.map((s,x)=>`<img src="${s}" alt=""${x?'':' class="on"'}>`).join('');qv.classList.add('on')}
if(qv){$('#qvTh').addEventListener('click',e=>{if(e.target.tagName!=='IMG')return;$('#qvBig').src=e.target.src;[...$('#qvTh').children].forEach(x=>x.classList.toggle('on',x===e.target))});
 $('#qvX').onclick=()=>qv.classList.remove('on');qv.addEventListener('click',e=>{if(e.target===qv)qv.classList.remove('on')});
 $('#qvM').onclick=()=>{qq=Math.max(1,qq-1);$('#qvQ').textContent=qq};$('#qvP').onclick=()=>{qq=Math.min(100,qq+1);$('#qvQ').textContent=qq};
 $('#qvA').onclick=()=>{add(cur,qq);qv.classList.remove('on');setTimeout(()=>$('#dr').classList.add('on'),250)};}
addEventListener('keydown',e=>{if(e.key==='Escape'){qv&&qv.classList.remove('on');$('#dr').classList.remove('on')}});
/* cart */
const dr=$('#dr');
function draw(){const ks=Object.keys(cart).filter(k=>cart[k]>0);
 $('#ls').innerHTML=ks.length?ks.map(k=>`<div class="li"><img src="img/hero${+k+1}.jpg" alt=""><div><b>${C[k][0]}</b><span class="muted">${C[k][1]} · ₹600</span></div>
 <div class="qty"><button data-cm="${k}" aria-label="Less">−</button><span>${cart[k]}</span><button data-cp="${k}" aria-label="More">+</button></div></div>`).join(''):'<p class="empty">Your cart is empty.</p>';
 $('#tot').textContent='₹'+(n()*600).toLocaleString('en-IN');$('#go').href=window.ORDER+'?'+C.map((c,i)=>cart[i]>0?c[1].toLowerCase().split(/\s+/).join('_')+'='+cart[i]:'').filter(Boolean).join('&');$('#go').style.opacity=n()?1:.5}
$('#ls').addEventListener('click',e=>{const d=e.target.dataset;if(d.cm){cart[d.cm]--;if(cart[d.cm]<=0)delete cart[d.cm]}else if(d.cp){cart[d.cp]=Math.min(100,cart[d.cp]+1)}else return;save();badge();draw()});
dr.querySelectorAll('[data-x]').forEach(x=>x.onclick=()=>dr.classList.remove('on'));
$('#go').addEventListener('click',e=>{if(!n()){e.preventDefault();toast('Add a calendar first')}});
$('#cartBtn').onclick=()=>{draw();dr.classList.add('on')};
draw();badge();
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08});
document.querySelectorAll('.rv,.doc h2').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*90+'ms';io.observe(el)});
}
