/* catalogue: the chosen category lives in the address (#dispensers); ticks, sort and "show more" are remembered for the Back button */
const NAMES={w:'Washroom',k:'Workplace'},KEY={washroom:'w',workplace:'k'},TYPE=Object.fromEntries(TYPES.map(t=>[t[0],t]));
const ORD=Object.fromEntries(TYPES.map((t,i)=>[t[0],i])),STEP=24;let biz='',type='',on={},shown=STEP,from=0;
const colour=p=>spec(p,'Colour').replace('Dark Magenta','Magenta');
/* what a product is used for, in a few plain groups. Read from the maker's facts; a product with no fact gets no group */
const USES={chem:[[/toilet|bathroom|hard water/,'Toilets and bathrooms'],[/glass/,'Glass'],[/food|kitchen|dishes/,'Kitchen and food'],[/drain/,'Drains'],[/floor|carpet|marble/,'Floors and carpets'],[/disinfect/,'Disinfecting'],[/./,'Furniture, steel and surfaces']],
laundry:[[/final rinse/,'Final rinse'],[/soften.*linen/,'Softening'],[/boost|wash water/,'Wash boosters'],[/stain|whiten/,'Stains and whitening'],[/./,'Main wash']],
kitchen:[[/dish machine/,'Dish machines'],[/by hand|soaking/,'Washing by hand'],[/sanitis/,'Sanitising'],[/label/,'Food labels'],[/./,'Limescale, tarnish and grease']],
tools:[[/sweep/,'Sweeping'],[/scrub/,'Scrubbing'],[/checking/,'Test strips'],[/spray|diluted/,'Spray bottles'],[/mops,/,'Handles and holders'],[/four mops/,'Handles and holders'],[/./,'Mopping and drying']],
machine:[[/vacuum/,'Vacuuming'],[/scrub/,'Scrubbing floors']]},use=p=>{if(!type||!USES[p.t])return'';const u=spec(p,'Used for').toLowerCase();return u?(USES[p.t].find(r=>r[0].test(u))||[])[1]||'':p.t==='machine'?'Parts':''};
/* the filter groups. Each one reads its value from a product */
const SETS=[['u','Used for',use],['b','Brand',p=>p.b],['t','Product type',p=>type?'':TYPE[p.t][1]],['c','Colour',colour]];
const fresh=()=>Object.fromEntries(SETS.map(s=>[s[0],new Set]));
let hits=null;const base=()=>(hits||PRODUCTS).filter(p=>(!type||p.t===type)&&(!biz||TYPE[p.t][2]===biz));
/* recommended order: one from each kind of product in turn, photos first, so the whole range shows at the top */
const mix=l=>{const g=new Map,seen=new Set;[...l].sort((a,b)=>(b.i!=null)-(a.i!=null)||ORD[a.t]-ORD[b.t]).forEach(p=>{const again=seen.has(p.q);seen.add(p.q);const k=(p.i!=null?0:2)+(again?1:0),m=g.get(k)||g.set(k,new Map).get(k),n=type?job(p):p.t;(m.get(n)||m.set(n,[]).get(n)).push(p)});return[...g].sort((a,b)=>a[0]-b[0]).flatMap(([,m])=>{const r=[...m.values()],o=[];for(let i=0;r.some(x=>i<x.length);i++)r.forEach(x=>i<x.length&&o.push(x[i]));return o})};
const passes=(p,skip)=>SETS.every(([k,,f])=>k===skip||!on[k].size||on[k].has(f(p)));
const result=()=>{const l=base().filter(p=>passes(p)),s=$('#sort').value;
if(s==='n')l.sort((a,b)=>a.n.localeCompare(b.n,'en',{numeric:true}));else if(s==='b')l.sort((a,b)=>a.b.localeCompare(b.b)||a.n.localeCompare(b.n));else return hits?l:mix(l);return l};
const say=n=>n+(n===1?' product':' products'),ticks=()=>SETS.flatMap(([k])=>[...on[k]].map(v=>[k,v]));
/* tick boxes are made once for a category; the numbers beside them change with every tick */
let rows=[];const filters=()=>{const all=base();rows=[];const l=SETS.map(([k,name,f])=>{const m=new Map;all.forEach(p=>{const v=f(p);v&&m.set(v,(m.get(v)||0)+1)});if(m.size<2)return null;
const d=document.createElement('details');d.open=innerWidth>1000||k==='b'||k==='u';d.innerHTML='<summary></summary><div></div>';d.firstChild.textContent=name;[...m].sort((a,b)=>b[1]-a[1]).forEach(([v])=>{const w=document.createElement('label'),i=document.createElement('input'),s=document.createElement('span'),c=document.createElement('small');i.type='checkbox';s.textContent=v;i.onchange=()=>{i.checked?on[k].add(v):on[k].delete(v);change()};w.append(i,s,c);d.lastChild.append(w);rows.push({k,v,f,i,w,c})});return d}).filter(Boolean);
const go=document.createElement('button');go.className='btn main';go.id='fgo';go.onclick=()=>{panel(false);top_()};$('#filters').replaceChildren(...l,go);$('#fbtn').hidden=!l.length;$('.cwrap').classList.toggle('wide',!l.length)};
const numbers=()=>{const all=base();rows.forEach(r=>{const n=new Set(all.filter(p=>r.f(p)===r.v&&passes(p,r.k)).map(p=>p.q)).size;r.c.textContent=n;r.i.checked=on[r.k].has(r.v);r.i.disabled=!n&&!r.i.checked;r.w.classList.toggle('off',r.i.disabled)})};
/* what is chosen now, each with its own remove button */
const chosen=()=>{const t=ticks();$('#chosen').hidden=!t.length;$('#chosen').replaceChildren(...t.map(([k,v])=>{const b=document.createElement('button');b.textContent=v;b.setAttribute('aria-label','Remove filter '+v);b.onclick=()=>{on[k].delete(v);change();($('#chosen button')||$('#sort')).focus({preventScroll:true})};return b}),...(t.length?[Object.assign(document.createElement('button'),{textContent:'Clear all',className:'all',onclick:clear})]:[]))};
const clear=()=>{on=fresh();change()};
const top_=()=>{const y=$('.cbar').getBoundingClientRect().top+scrollY-bar.offsetHeight;if(scrollY>y)scrollTo({top:y,behavior:'instant'})};
const keep=()=>{try{history.replaceState({on:Object.fromEntries(SETS.map(([k])=>[k,[...on[k]]])),shown,sort:$('#sort').value},'')}catch{}};
const change=()=>{shown=STEP;from=0;list_();if(innerWidth>1000)top_()};
const list_=()=>{const r=result(),n=ticks().length;$('#cgrid').classList.remove('pl');const seen=new Set,k=r.filter(p=>!seen.has(p.q)&&seen.add(p.q));/* one card for each product */$('#cgrid').replaceChildren(...k.slice(0,shown).map((p,i)=>{const e=tile(p);if(i>=from){e.classList.add('fi');e.style.setProperty('--i',Math.min(i-from,11))}return e}));from=0;marks();numbers();chosen();keep();
$('#ccount').textContent=say(k.length);if(k.length<r.length){const x=document.createElement('span');x.textContent=' in '+r.length+' sizes, colours and packs';$('#ccount').append(x)}$('#fgo')&&($('#fgo').textContent=r.length?'Show '+say(k.length):'No products');$('#cmore').hidden=k.length<=shown;$('#cmore').textContent='Show '+Math.min(STEP,k.length-shown)+' more';$('#cnone').hidden=!!r.length;$('#cnone p').textContent=r.length?'':'No products match these filters.';$('#fbtn').textContent=n?`Filters (${n})`:'Filters'};
const page=()=>{const h=location.hash.slice(1),was=history.state,cert=h.startsWith('cert-')?(PRODUCTS.flatMap(p=>spec(p,'Certificates').split(', ')).find(x=>x&&slug(x)===h.slice(5))||''):'',find=h.startsWith('find-')?decodeURIComponent(h.slice(5)):'',made=h.startsWith('brand-')?[...new Set(PRODUCTS.map(p=>p.b))].find(b=>slug(b)===h.slice(6)):'';if(find){const{w,r}=seek(find);hits=best(r,w)}else hits=cert?PRODUCTS.filter(p=>spec(p,'Certificates').split(', ').includes(cert)):null;biz=KEY[h]||'';type=TYPE[h]?h:'';on=fresh();shown=STEP;if(was?.on){SETS.forEach(([k])=>on[k]=new Set(was.on[k]||[]));shown=was.shown||STEP;$('#sort').value=was.sort||'p'}const g=type?TYPE[type][2]:biz,t=find?'“'+find+'”':cert?cert:made?made:type?TYPE[type][1]:biz?NAMES[biz]:'Products';if(made&&!was?.on)on.b.add(made);
$('#ct').textContent=t;$('#crumb').textContent=t;$('#ctop').dataset.g=g;document.title=t+' | Aadit eHS';$$('.cint').forEach(p=>p.hidden=!!type||p.dataset.for!==biz);
$('#csmart').hidden=!(biz==='w'||type==='sensor');
$('#types').replaceChildren(...[[g?(g==='w'?'washroom':'workplace'):'all',g?'All '+NAMES[g].toLowerCase():'All'],...TYPES.filter(x=>!g||x[2]===g)].map(([k,n])=>{const a=document.createElement('a');a.href='#'+k;a.textContent=n;if(k===type||(!type&&(k===h||(k==='all'&&!biz&&!find&&!cert&&!made))))a.setAttribute('aria-current','page');return a}));
filters();list_()};
const panel=o=>{$('#filters').classList.toggle('open',o);$('#fbtn').setAttribute('aria-expanded',o)};
$('#cmore').onclick=()=>{const n=from=shown;shown+=STEP;list_();$('#cgrid').children[n]?.querySelector('a').focus({preventScroll:true})};$('#sort').onchange=()=>{shown=STEP;list_()};$('#creset').onclick=clear;
$('#fbtn').onclick=()=>panel(!$('#filters').classList.contains('open'));
addEventListener('hashchange',()=>{const back=history.state;panel(false);page();if(!back)scrollTo({top:0,behavior:'instant'})});page();
