{
const C=window.CALS,$=s=>document.querySelector(s),P=699,CB=2999;let cart={};
try{cart=JSON.parse(localStorage.getItem('bbbcart')||'{}')||{}}catch(e){}
const save=()=>{try{localStorage.setItem('bbbcart',JSON.stringify(cart))}catch(e){}};
const count=()=>C.reduce((a,_,i)=>a+(cart[i]||0),0),rs=n=>'₹'+n.toLocaleString('en-IN');
/* Combo offer: every full set of all five designs costs CB, however it was added. The order script applies the same rule. */
const sets=()=>Math.min(...C.map((_,i)=>cart[i]||0)),off=()=>sets()*(C.length*P-CB);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const api=async d=>{const r=await fetch(window.API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)});return r.json()};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const WA='<a href="https://wa.me/919003731939">WhatsApp us</a>';
const msg=t=>{const m=$('#msg');m.innerHTML=t;m.classList.toggle('on',!!t)};
let busy=false;
function draw(){const n=count();
 $('#ls').innerHTML=n?C.map((c,i)=>cart[i]>0?`<div class="li"><img src="img/hero${i+1}.jpg?v=2" alt=""><div><b>${c[0]}</b><span class="muted">${c[1]} · ₹${P}</span></div><div class="qty"><button type="button" data-m="${i}" aria-label="One less ${c[1]}">−</button><span>${cart[i]}</span><button type="button" data-p="${i}" aria-label="One more ${c[1]}">+</button></div></div>`:'').join('')+(sets()?`<div class="cbo"><span>Combo offer${sets()>1?' × '+sets():''}</span><b>− ${rs(off())}</b></div>`:''):'<p class="empty">Your cart is empty.<br><a href="index.html#shop">Choose a calendar</a></p>';
 $('#tot').textContent=rs(n*P-off());if(!busy){$('#pay').textContent=n?`Pay ${rs(n*P-off())}`:'Pay';$('#pay').disabled=!n}}
$('#ls').addEventListener('click',e=>{const d=e.target.dataset;if(busy)return;if(d.m){if(--cart[d.m]<=0)delete cart[d.m]}else if(d.p)cart[d.p]=Math.min(100,cart[d.p]+1);else return;save();draw()});
const ok={name:v=>v.length>1,phone:v=>/^[6-9]\d{9}$/.test(v.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'')),email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),address:v=>v.length>7,city:v=>v.length>1,pincode:v=>/^[1-9]\d{5}$/.test(v),state:v=>!!v};
const chk=el=>{const f=ok[el.name],b=!!f&&!f(el.value.trim());el.classList.toggle('er',b);el.setAttribute('aria-invalid',b);return !b};
$('#fm').addEventListener('focusout',e=>{if(e.target.name&&e.target.value)chk(e.target)});
$('#fm').addEventListener('input',e=>{if(e.target.classList.contains('er'))chk(e.target)});
/* Pincode fills city and state. pin/<first digit>.json: d = "district|state" list, p = pincode -> index in d.
   Built from India Post's list (npm india-pincode, MIT). An unknown pincode only warns: new ones may be missing here. */
const pins={},F=$('#fm').elements;let filled='',mine='';
async function pin(){const v=F.pincode.value.trim(),m=$('#pinMsg'),say=(t,no)=>{m.textContent=t;m.classList.toggle('no',!!no)};
 if(!ok.pincode(v)){say('');filled='';return}if(v===filled)return;filled=v;
 let j;try{j=await(pins[v[0]]||=fetch(`pin/${v[0]}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}))}catch(x){delete pins[v[0]];filled='';return}
 if(F.pincode.value.trim()!==v)return;const e=j.d[j.p[v]];
 if(!e){say('We could not find this pincode. Please check it, then enter your city and state.',1);return}
 const [c,s]=e.split('|');if(!F.city.value.trim()||F.city.value===mine)F.city.value=mine=c;F.state.value=s;chk(F.city);chk(F.state);say(`${v}: ${c}, ${s}. Is this right? You can change the city to your town.`)}
F.pincode.addEventListener('input',pin);F.pincode.addEventListener('change',pin);
function lock(t){busy=!!t;$('#pay').disabled=busy;if(t)$('#pay').textContent=t;else draw()}
$('#fm').addEventListener('submit',async e=>{e.preventDefault();if(busy||!count())return;msg('');
 const els=[...e.target.elements].filter(x=>x.name),bad=els.filter(x=>!chk(x));if(bad.length){bad[0].focus();return}
 if(!window.Cashfree){msg('The payment window did not load. Check your connection and refresh the page.');return}
 const d={action:'create',cart};els.forEach(x=>d[x.name]=x.value.trim());lock('Opening payment…');
 let r;try{r=await api(d)}catch(x){lock();msg('We could not reach our server. You have not been charged. Please try again.');return}
 if(!r.ok){lock();msg(esc(r.error));return}
 let res={};try{res=await Cashfree({mode:r.mode}).checkout({paymentSessionId:r.session,redirectTarget:'_modal'})||{}}catch(x){res={error:x}}
 if(res.redirect)return;
 lock('Checking your payment…');await finish(r.order,res.error?2:8)});
async function finish(id,tries){let s={};
 for(let k=0;k<tries;k++){try{s=await api({action:'status',order:id})}catch(x){s={}}
  if(s.status&&s.status!=='PENDING'||s.ok===false)break;await wait(2500)}
 if(s.status==='PAID'){cart={};save();screen('Thank you!','Your pre-booking is confirmed. We print to order and dispatch in the first week of January.</p><p>We have emailed your confirmation. <b>If you don\'t see it in a few minutes, check your Spam folder</b> and tap Not spam.</p><p>Please add <b>bogansevents@gmail.com</b> to your contacts so our order updates reach your inbox.',id,'<a class="btn" href="index.html">Back to the shop</a>');return}
 lock();if(s.status==='CHECK AMOUNT'){screen('Payment received','We need to check the amount on this order. '+WA+' with your order number and we will sort it out.',id,'');return}
 msg(`Payment for order <b>${esc(id)}</b> is not confirmed. If money has left your account, do not pay again: ${WA} with this order number. Otherwise you can try again.`)}
function screen(h,p,id,b){$('#co').innerHTML=`<div class="box done"><h1 tabindex="-1">${h}</h1><p>${p}</p><div class="no">Order ${esc(id)}</div><p class="muted">Please take a screenshot of this order number.</p>${b}</div>`;$('#co h1').focus({preventScroll:true});scrollTo({top:0,behavior:'instant'})}
draw();if(F.pincode.value)pin();
const back=new URLSearchParams(location.search).get('order_id');
if(back&&/^(TEST-)?BC63\d{1,8}$/.test(back)){history.replaceState(null,'',location.pathname);lock('Checking your payment…');finish(back,8)}
}
