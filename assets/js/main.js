
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#bg')&&$('#bg').addEventListener('click',()=>$('#ml').classList.toggle('open'));
function cnt(el){const n=+el.dataset.n,s=el.dataset.s||'';let i=0;const t=setInterval(()=>{i+=n/60;if(i>=n){i=n;clearInterval(t)}el.textContent=Math.round(i).toLocaleString()+s},25)}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');if(x.target.dataset.n)cnt(x.target);io.unobserve(x.target)}}),{threshold:.15});
$$('.rv,[data-n]').forEach(e=>io.observe(e));
addEventListener('scroll',()=>{const h=document.documentElement;$('#pg').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';$('#up').classList.toggle('on',h.scrollTop>500)});
$('#up').onclick=()=>scrollTo({top:0});
$('#yr').textContent=new Date().getFullYear();
const bill=$('#bill');if(bill)bill.onchange=()=>$$('.pr').forEach(p=>p.textContent='$'+Math.round(p.dataset.p*(bill.checked?.85:1)));
$$('.fl').forEach(b=>b.onclick=()=>{$$('.fl').forEach(x=>x.classList.remove('on'));b.classList.add('on');$$('.pf').forEach(c=>c.style.display=(b.dataset.f=='all'||c.dataset.c==b.dataset.f)?'':'none')});
const bud=$('#bud');if(bud){const f=()=>{const v=+bud.value,im=v/3*1000,cl=im*.012,ld=cl*.08;$('#bv').textContent='$'+v;$('#r1').textContent=Math.round(im).toLocaleString();$('#r2').textContent=Math.round(cl).toLocaleString();$('#r3').textContent=Math.round(ld).toLocaleString()};bud.oninput=f;f()}
const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const d=new FormData(cf);location.href='mailto:reachora.ads.bd@gmail.com?subject='+encodeURIComponent('New enquiry: '+d.get('service'))+'&body='+encodeURIComponent([...d].map(([k,v])=>k+': '+v).join('\n'));$('#fm').textContent='Thank you! Your email app has opened with your message. We will reply within 24 hours.'};
$$('.nl').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.innerHTML='<p>Thanks for subscribing!</p>'});
