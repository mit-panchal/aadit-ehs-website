/* compare 2 to 4 different products; the choice sits in the address, so the page can be shared */
const TYPE=Object.fromEntries([...TYPES,...GTYPES].map(t=>[t[0],t]));const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ids=()=>decodeURIComponent(location.hash.slice(1)).split('--').filter((x,i,a)=>BY[x]&&a.indexOf(x)===i).slice(0,4);const go=a=>{location.hash=a.join('--')||'none'};
const and=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l.at(-1);let all=false;
const page=()=>{const I=ids(),P=I.map(i=>BY[i]),W=$('#cw');W.replaceChildren();
if(!P.length){W.append(el('p','','Open My List, tick 2 to 4 products and press Compare. Or open any product and press Compare with similar products.'));const a=el('a','btn main','See all products');a.href=U('products','#all');W.append(a);return}
const lines=new Set(P.map(p=>p.q)),jobs=new Set(P.map(p=>job(p)||p.id)),sug=rivals(P[0],P);
/* say it plainly when a comparison does not help */
const twins=P.filter(p=>P.some(x=>x!==p&&x.q===p.q));
if(twins.length){const b=el('div','note'),g=twins.filter(p=>p.q===twins[0].q);b.append(el('p','',(lines.size<2?'These are the same product. ':'Some of these are the same product. ')+'Only the '+(new Set(g.map(p=>spec(p,'Colour')||tag(p))).size===g.length&&!g[0].f?'colour':'size or colour')+' is different: '+and(g.map(p=>tag(p)))+'.'));if(sug.length&&lines.size<2)b.append(el('p','','Choose a different product below to see a useful comparison.'));W.append(b)}
else if(P.length>1&&jobs.size>1){const b=el('div','note');b.append(el('p','','These products do different jobs, so only a few details can be compared.'));W.append(b)}
const keys=[...new Set(P.flatMap(p=>(p.s||[]).map(s=>s[0])))],val=(p,k)=>k==='Pack'?p.k:k==='Brand'?p.b:k==='Type'?TYPE[p.t][1]:k==='Works with system'?p.y?.join(', '):spec(p,k);
const S=el('div','cs'),T=el('table');T.style.setProperty('--n',P.length);const h=el('tr');h.append(el('td','','' ));P.forEach(p=>{const c=el('th');c.scope='col';const a=el('a');a.href=PU(p.id);a.append(thumb(p),el('span','n',p.n));const d=el('span','c',[p.b,p.c].filter(Boolean).join(' · ')),v=kin(p).filter(x=>x!==p);c.append(a,d);if(v.length)c.append(el('span','c',(p.f&&p.f!=='microfibre'?'Also in size ':'Also available: ')+and(v.map(x=>tag(x)))));const b=el('button','','Remove');b.setAttribute('aria-label','Remove '+p.n);b.onclick=()=>go(I.filter(i=>i!==p.id));const q=el('button','btn');q.dataset.big=p.id;q.onclick=()=>toggle(p.id);c.append(q,b);h.append(c)});const th=el('thead');th.append(h);T.append(th);
const line=(k,v,c)=>{const r=el('tr',c),t=el('th','',k);t.scope='row';r.append(t);v.forEach(x=>{const d=el('td');x?d.textContent=x:d.append(el('span','no','Not given'));r.append(d)});return r};
const D=[],E=[];['Brand','Type',...keys,'Pack','Works with system'].forEach(k=>{const v=P.map(p=>val(p,k)||'');if(!v.some(Boolean))return;const u=new Set(v.filter(Boolean));P.length<2||(u.size<2&&v.every(Boolean))?E.push([k,v]):D.push([k,v,u.size>1])});D.sort((a,b)=>b[2]-a[2]);
const group=(t,l,c)=>{const b=el('tbody',c),r=el('tr','gr'),x=el('th','',t);x.colSpan=P.length+1;x.scope='colgroup';r.append(x);b.append(r,...l.map(([k,v,d])=>line(k,v,d?'df':'')));return b};
if(P.length<2)T.append(group('Details',E));else{if(D.length)T.append(group('What is different',D));if(E.length){const b=group('Same for '+(P.length===2?'both':'all '+P.length),E,'same');b.hidden=!all;T.append(b)}}
S.append(T);W.append(S);
if(P.length>1&&E.length){const b=el('button','btn sm');const t=()=>{b.textContent=all?'Hide what is the same':`Show what is the same (${E.length})`;b.setAttribute('aria-expanded',all)};b.onclick=()=>{all=!all;T.querySelector('.same').hidden=!all;t()};t();W.append(b)}
if(P.length<4&&sug.length){const f=el('section','sug');f.append(el('h2','sec',lines.size<2?'Compare it with':'Add another one'),el('p','','Products that do the same job.'));const u=el('ul','grid all');sug.slice(0,4).forEach(p=>{const li=tile(p),b=el('button','btn','Compare');b.setAttribute('aria-label','Compare with '+p.n);b.onclick=()=>{go([...(lines.size<2?[I[0]]:I),p.id]);scrollTo({top:0,behavior:'instant'})};li.querySelector('.add').replaceWith(b);li.classList.add('sg');u.append(li)});f.append(u);W.append(f)}
marks()};
addEventListener('hashchange',page);page();
