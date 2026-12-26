/* addresses: plain files in the preview, real pages in WordPress (AE is set by the theme) */
const BASE=window.AE?.base||'',U=(p,h='')=>(window.AE?AE.pages[p]:p+'.html')+h,PU=id=>BY[id]?.u||'product.html#'+id;
const CO=window.AE?.co||{wa:'919898506682',wan:'+91 98985 06682',tel:'079-35007373',mob:'+91 99740 88293',mail:'aadit@aaditehs.com',addr:'Kshetrapal House, 204-205, Azad Society, Gate No:1, Brahmabhatt Hall Lane, Ambawadi, Ahmedabad 380015'};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
/* header: hides on the way down, returns on the way up */
const bar=$('#bar'),mega=$('#mega'),openers=[$('#products-btn'),$('#menu-btn')];let last=0;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)<6)return;bar.classList.toggle('up',y>last&&y>120&&mega.hidden&&!bar.contains(document.activeElement?.matches(':focus-visible')?document.activeElement:null));last=y},{passive:true});
const menu=o=>{mega.hidden=!o;openers.forEach(b=>b.setAttribute('aria-expanded',o));document.documentElement.style.overflow=o&&innerWidth<=1100?'hidden':''};
openers.forEach(b=>b.onclick=()=>menu(mega.hidden));
addEventListener('click',e=>{if(!mega.hidden&&!bar.contains(e.target))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!mega.hidden){menu(false);openers.find(b=>b.offsetParent)?.focus()}});
/* links to pages that are not built yet */
let t;const toast=m=>{const x=$('#toast');x.textContent=m;x.classList.add('on');clearTimeout(t);t=setTimeout(()=>x.classList.remove('on'),2600)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;if(a.getAttribute('href')==='#next'){e.preventDefault();toast('This page comes in the next stage.')}else if(!mega.hidden)menu(false)});
/* product rows */
$$('.products').forEach(s=>{const g=s.querySelector('.grid'),l=s.querySelector('.load'),[p,n]=s.querySelectorAll('.arrows button');
l.onclick=()=>{const o=g.classList.toggle('all');l.setAttribute('aria-expanded',o);l.textContent=o?'Show fewer':'Show 4 more'};
const st=()=>{p.disabled=g.scrollLeft<4;n.disabled=g.scrollLeft+g.clientWidth>g.scrollWidth-4};g.addEventListener('scroll',st,{passive:true});[p,n].forEach(b=>b.onclick=()=>g.scrollBy({left:b.dataset.dir*g.firstElementChild.offsetWidth*2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}))});
/* customers by type */
if($(".customers")){const cg=$('.customers .logos'),ca=$('#cu-all'),tabs=$$('.tabs button');const show=(t,all)=>{tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));cg.classList.toggle('all',!!t||all);[...cg.children].forEach(l=>l.hidden=!!t&&l.dataset.g!==t);ca.hidden=!!t;ca.style.display=t?'none':'';ca.setAttribute('aria-expanded',all);ca.textContent=all?'Show fewer':'Show all 74'};
tabs.forEach(b=>b.onclick=()=>show(b.dataset.t,false));ca.onclick=()=>show('',!cg.classList.contains('all'));}
/* products */
const BY=Object.fromEntries(PRODUCTS.map(p=>[p.id,p])),[TC,TR]=TILES;
const thumb=p=>{const s=document.createElement('span');s.className='th';if(p.im){s.style.background=`#fff url("${encodeURI(p.im)}") center/contain no-repeat`}else if(p.i==null){s.classList.add('none');s.textContent=p.b}else s.style.backgroundPosition=`${(p.i%TC)/(TC-1)*100}% ${Math.floor(p.i/TC)/(TR-1)*100}%`;return s};
const tile=p=>{const li=document.createElement('li');li.className='tile'+(p.i==null?' text':'');const a=document.createElement('a');a.href=PU(p.id);const ph=document.createElement('span');ph.className='ph';const n=document.createElement('span');n.className='n';n.textContent=p.n;if(p.i==null){ph.append(n)}else ph.append(thumb(p));const c=document.createElement('span');c.className='c';c.textContent=[p.b,p.c||p.k].filter(Boolean).join(' · ');a.append(ph,...(p.i==null?[]:[n]),c);const b=document.createElement('button');b.className='add';b.dataset.code=p.id;b.setAttribute('aria-label','Add '+p.n+' to My List');li.append(a,b);return li};
/* My List, remembered on this device */
let list=[];const load=()=>{try{list=(JSON.parse(localStorage.getItem('aadit-list'))||[]).filter(c=>BY[c])}catch{}};load();
const marks=()=>{$('#count').textContent=list.length;$$('.add').forEach(b=>b.setAttribute('aria-pressed',list.includes(b.dataset.code)));$$('[data-big]').forEach(b=>b.textContent=list.includes(b.dataset.big)?'Saved in My List':'Add to My List')};
let cmp=[];const cmpBtn=()=>{cmp=cmp.filter(c=>list.includes(c));const n=cmp.length,ok=n>1&&n<5;$('#l-c').disabled=!ok;$('#l-c').textContent=n?'Compare '+n+(n===1?' product':' products'):'Compare';$('#l-t').textContent=n>4?'You can compare up to 4 products.':'Tick 2 to 4 products to compare them.';$('#l-p').textContent=list.length===1?'Download PDF':'Download one PDF with all '+list.length};
const draw=()=>{try{localStorage.setItem('aadit-list',JSON.stringify(list))}catch{}marks();
$('#l-r').replaceChildren(...list.map(c=>{const p=BY[c],li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('small'),b=document.createElement('button');a.href=PU(c);a.textContent=p.n;s.textContent=[p.b,p.c].filter(Boolean).join(' · ');a.append(s);a.onclick=()=>$('#list').close();b.textContent='Remove';b.setAttribute('aria-label','Remove '+p.n);b.onclick=()=>{set(c);($('#l-r button')||$('#list form button')).focus()};const k=document.createElement('input');k.type='checkbox';k.checked=cmp.includes(c);k.setAttribute('aria-label','Compare '+p.n);k.onchange=()=>{cmp=k.checked?[...cmp,c]:cmp.filter(x=>x!==c);cmpBtn()};li.append(k,thumb(p),a,b);return li}));
cmpBtn();$('#l-e').hidden=!!list.length;$('#l-a').hidden=!list.length;
const txt='Please send a quote for:\n'+list.map(c=>[BY[c].b,BY[c].n,BY[c].c].filter(Boolean).join(' ')).join('\n');$('#l-m').href='mailto:'+CO.mail+'?subject='+encodeURIComponent('Quote request')+'&body='+encodeURIComponent(txt);$('#l-w').href='https://wa.me/'+CO.wa+'?text='+encodeURIComponent(txt)};
const set=c=>{list=list.includes(c)?list.filter(x=>x!==c):[...list,c];draw()};const toggle=c=>{set(c);toast(list.includes(c)?'Added to My List':'Removed from My List')};
document.addEventListener('click',e=>{const b=e.target.closest('.add');if(b)toggle(b.dataset.code)});draw();addEventListener('storage',()=>{load();draw()});
$('#l-c').onclick=()=>{$('#list').close();location.href=U('compare','#'+cmp.join('--'))};
$('#list-btn').onclick=()=>{menu(false);$('#list').showModal()};
/* search across the client's product list */
const dlg=$('#search'),q=$('#q');const find=()=>{const w=q.value.trim().toLowerCase().replace(/iz/g,'is').split(/\s+/).filter(Boolean),r=w.length?PRODUCTS.filter(p=>{const s=[p.n,p.b,p.r,p.c,p.no,TYPES.find(t=>t[0]===p.t)[1]].join(' ').toLowerCase().replace(/iz/g,'is');return w.every(x=>s.includes(x))}):[];
$('#q-n').textContent=!w.length?`Search ${PRODUCTS.length} products`:r.length?`${r.length} found${r.length>12?', first 12 shown':''}`:'Nothing found. Try a product code, or a word like soap, towel or glove.';
r.sort((a,b)=>(b.i!=null)-(a.i!=null));$('#q-r').replaceChildren(...r.slice(0,12).map(p=>{const li=document.createElement('li'),a=document.createElement('a');a.href=PU(p.id);a.onclick=()=>dlg.close();a.append(thumb(p));[p.n,TYPES.find(t=>t[0]===p.t)[1],[p.b,p.c].filter(Boolean).join(' · ')].forEach((x,i)=>{const e=document.createElement(i?'span':'b');e.textContent=x;a.append(e)});li.append(a);return li}))};q.oninput=find;
[$('#search-btn'),$('#search-foot')].forEach(b=>b.onclick=()=>{menu(false);q.value='';find();dlg.showModal();q.focus()});
[dlg,$('#list')].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
q.addEventListener('keydown',e=>{if(e.key==='Enter')e.preventDefault();if(e.key==='Escape'){e.preventDefault();dlg.close()}});

/* the map loads from Google only after a press */
$$('[data-map]').forEach(b=>b.onclick=()=>{const f=document.createElement('iframe');f.src='https://maps.google.com/maps?q=Aaditehs&z=15&output=embed';f.title='Map to Aadit eHS Solutions, Ambawadi, Ahmedabad';f.loading='lazy';b.replaceWith(f)});
