const $ = (s, p = document) => p.querySelector(s);
const $$ = (s, p = document) => [...p.querySelectorAll(s)];
const portal = $('.portal'), backdrop = $('.portal-backdrop'), toast = $('.toast');
function notify(message){ toast.textContent = message; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2600); }
function openPortal(view='dashboard'){ portal.classList.add('open'); portal.setAttribute('aria-hidden','false'); backdrop.hidden=false; showView(view); }
function closePortal(){portal.classList.remove('open');portal.setAttribute('aria-hidden','true');backdrop.hidden=true;}
$$('.portal-trigger').forEach(b=>b.addEventListener('click',()=>openPortal()));
$('.close-portal').addEventListener('click',closePortal); backdrop.addEventListener('click',closePortal);
function showView(id){ $$('.view').forEach(v=>v.classList.toggle('active',v.id===id)); $$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===id)); const titles={dashboard:'Good morning, Amara.',application:'New loan application',repayment:'Repayments',documents:'Your documents',support:'Support center',admin:'Operations console'}; $('#portal-title').textContent=titles[id]; $('.portal-content').scrollTo({top:0,behavior:'smooth'}); }
$$('.nav-item[data-view]').forEach(n=>n.addEventListener('click',()=>showView(n.dataset.view)));
$$('[data-view-target]').forEach(n=>n.addEventListener('click',()=>showView(n.dataset.viewTarget)));
$('.admin-switch').addEventListener('click',()=>showView('admin')); $('#back-customer').addEventListener('click',()=>showView('dashboard'));
$('.mobile-menu').addEventListener('click',()=>$('.portal-sidebar').classList.toggle('mobile-open'));
$('.theme-toggle').addEventListener('click',()=>{document.body.classList.toggle('dark');notify(document.body.classList.contains('dark')?'Dark mode enabled':'Light mode enabled');});
let amount=15000, months=36, apr=.099;
function payment(){const r=apr/12;const p=amount*r*Math.pow(1+r,months)/(Math.pow(1+r,months)-1);$('#monthly-payment').innerHTML=`$${Math.round(p).toLocaleString()}<span>/mo</span>`;}
$('#amount').addEventListener('input',e=>{amount=+e.target.value;$('#amount-output').textContent='$'+amount.toLocaleString();payment();});
$$('.term').forEach((t,i)=>t.addEventListener('click',()=>{$$('.term').forEach(x=>x.classList.remove('active'));t.classList.add('active');months=+t.dataset.months;apr=[.099,.104,.109][i];payment();}));
$$('.goal').forEach(g=>g.addEventListener('click',()=>{$$('.goal').forEach(x=>x.classList.remove('selected'));g.classList.add('selected');}));
$('.wizard-next').addEventListener('click',()=>notify('Progress saved — next step unlocked.'));
$$('.support-grid button').forEach(b=>b.addEventListener('click',()=>notify('A support specialist will be with you shortly.')));
