/* catalogue: filters live in the page, the chosen category lives in the address (#dispensers) */
const NAMES={w:'Washroom',k:'Workplace'},KEY={washroom:'w',workplace:'k'},TYPE=Object.fromEntries(TYPES.map(t=>[t[0],t]));
const ORD=Object.fromEntries(TYPES.map((t,i)=>[t[0],i]));let biz='',type='',on={b:new Set,col:new Set},shown=24,from=0;
const colour=p=>{const c=(p.s||[]).find(s=>s[0]==='Colour');return c?c[1].replace('Dark Magenta','Magenta'):''};
const base=()=>PRODUCTS.filter(p=>(!type||p.t===type)&&(!biz||TYPE[p.t][2]===biz));
const count=(l,f)=>{const m=new Map;l.forEach(p=>{const v=f(p);v&&m.set(v,(m.get(v)||0)+1)});return [...m].sort((a,b)=>b[1]-a[1])};
const result=()=>{const l=base().filter(p=>(!on.b.size||on.b.has(p.b))&&(!on.col.size||on.col.has(colour(p)))),s=$('#sort').value;
if(s==='n')l.sort((a,b)=>a.n.localeCompare(b.n,'en',{numeric:true}));else if(s==='b')l.sort((a,b)=>a.b.localeCompare(b.b)||a.n.localeCompare(b.n));else l.sort((a,b)=>(b.i!=null)-(a.i!=null)||ORD[a.t]-ORD[b.t]);return l};
const boxes=(t,k,vals)=>{if(vals.length<2)return null;const d=document.createElement('details');d.open=true;d.innerHTML=`<summary>${t}</summary>`;const w=document.createElement('div');vals.forEach(([v,n])=>{const l=document.createElement('label'),i=document.createElement('input');i.type='checkbox';i.checked=on[k].has(v);i.onchange=()=>{i.checked?on[k].add(v):on[k].delete(v);shown=24;list_()};const s=document.createElement('span');s.textContent=v;const c=document.createElement('small');c.textContent=n;l.append(i,s,c);w.append(l)});d.append(w);return d};
const filters=()=>{const l=base();$('#filters').replaceChildren(...[boxes('Brand','b',count(l,p=>p.b)),boxes('Colour','col',count(l,colour))].filter(Boolean));const none=!$('#filters').children.length;$('#fbtn').hidden=none;$('.cwrap').classList.toggle('wide',none)};
const list_=()=>{const r=result();$('#cgrid').replaceChildren(...r.slice(0,shown).map((p,i)=>{const e=tile(p);if(i>=from){e.classList.add('fi');e.style.setProperty('--i',Math.min(i-from,11))}return e}));from=0;marks();$('#ccount').textContent=r.length+(r.length===1?' product':' products');$('#cmore').hidden=r.length<=shown;$('#cmore').textContent='Show '+Math.min(24,r.length-shown)+' more';$('#cnone').hidden=!!r.length;const n=on.b.size+on.col.size;$('#fbtn').textContent=n?`Filters (${n})`:'Filters'};
const page=()=>{const h=location.hash.slice(1);biz=KEY[h]||'';type=TYPE[h]?h:'';on={b:new Set,col:new Set};shown=24;const g=type?TYPE[type][2]:biz,t=type?TYPE[type][1]:biz?NAMES[biz]:'Products';
$('#ct').textContent=t;$('#crumb').textContent=t;$('#ctop').dataset.g=g;document.title=t+' | Aadit eHS';
$('#types').replaceChildren(...[[g?(g==='w'?'washroom':'workplace'):'all',g?'All '+NAMES[g].toLowerCase():'All'],...TYPES.filter(x=>!g||x[2]===g)].map(([k,n])=>{const a=document.createElement('a');a.href='#'+k;a.textContent=n;if(k===type||(!type&&(k===h||(k==='all'&&!biz))))a.setAttribute('aria-current','page');return a}));
filters();list_()};
$('#cmore').onclick=()=>{const n=from=shown;shown+=24;list_();$('#cgrid').children[n]?.querySelector('a').focus({preventScroll:true})};$('#sort').onchange=()=>{shown=24;list_()};$('#creset').onclick=()=>{on={b:new Set,col:new Set};filters();list_()};
$('#fbtn').onclick=()=>{const o=$('#filters').classList.toggle('open');$('#fbtn').setAttribute('aria-expanded',o)};
addEventListener('hashchange',()=>{page();scrollTo(0,0)});page();
