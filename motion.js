/* Movement. Everything here is an extra: with "reduce motion" on, or if this file is missing, the pages look and work the same. */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
const root=document.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));root.classList.add('mo');

/* 1. things that follow the scroll. Only the parts on screen are updated */
const fx=[];let tick=0;const run=()=>{tick=0;const h=innerHeight,w=innerWidth;fx.forEach(f=>{if(f.on)f.go(f.box.getBoundingClientRect(),h,w)})};
const ask=()=>{if(!tick)tick=requestAnimationFrame(run)};
const seen=new IntersectionObserver(l=>{l.forEach(e=>fx.forEach(f=>{if(f.box===e.target)f.on=e.isIntersecting}));ask()},{rootMargin:'10% 0px'});
const follow=(box,go)=>{if(!box)return;fx.push({box,go,on:false});seen.observe(box)};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
/* big headlines slide apart as you leave them */
[['.hero','h1'],['.ghero','h1']].forEach(([s,t])=>{const box=$(s),l=box?[...box.querySelectorAll(t+' span')]:[];
const pic=box?.querySelector('.big img');
follow(box,(r,h,w)=>{const c=clamp(-r.top/r.height,0,1),d=c*w*(w<768?.12:.26);l.forEach((x,i)=>x.style.translate=-d*[1,.3,.65][i%3]+'px 0');if(pic)pic.style.scale=1+c*.1})});
/* and this one slides together as it arrives */
{const box=$('.feature'),l=box?[...box.querySelectorAll('h2 span')]:[];follow(box,(r,h,w)=>{const c=1-clamp((h-r.top)/(h*.85),0,1);l.forEach((x,i)=>x.style.translate=c*w*.13*(i+1)+'px 0')})}
/* the three business cards move at different speeds */
{const box=$('.stories'),l=box?[...box.querySelectorAll('li')]:[];follow(box,(r,h,w)=>{const c=clamp((h-r.top)/(h+r.height),0,1);l.forEach((x,i)=>x.style.translate=w<768?'':'0 '+c*[24,-84,-44][i]+'px')})}
/* steps on the About page light up one by one */
{const box=$('.hw ol'),l=box?[...box.children]:[];follow(box,(r,h)=>{let k=-1;l.forEach((x,i)=>{if(x.getBoundingClientRect().top<h*.62)k=i});l.forEach((x,i)=>{x.classList.toggle('past',i<=k);x.classList.toggle('now',i===k)})})}

/* 2. parts below the screen rise in when you reach them */
const io=new IntersectionObserver(l=>{let n=0;l.filter(e=>e.isIntersecting||e.boundingClientRect.top<0).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach(e=>{const x=e.target;io.unobserve(x);x.style.animationDelay=Math.min(n++*45,400)+'ms';x.classList.add('go');x.addEventListener('animationend',v=>{if(v.target!==x)return;x.classList.remove('rv','go');x.style.animationDelay=''})})},{rootMargin:'0px 100% -7% 100%'});
const rise=(s,c='')=>$$(s).forEach(x=>{if(x.offsetParent&&x.getBoundingClientRect().top>innerHeight*.92){x.classList.add('rv');if(c)x.classList.add(c);io.observe(x)}});
rise('.ehs b','let');rise('.ehs h3,.ehs p,.head,.ehs>.sec,.grid>.tile:not(.fi),.stories .x,.ft,.customers .logos>li,.words a,.about>div>*,.contact h2,.cg>p,.lead p,.mv p,.tl li,.tm li,.hwl>*,.hw li>*,.show li,.hrs b,.hrs p,.cert p,.cul p,.gform>div>*,.gform figure');

/* 3. a button that follows the mouse over the big pictures */
if(fine){const go=[['.hero .big','Browse products','products','#all'],['.feature .f1','See workplace products','products','#workplace'],['.about>img','Read our story','about','']];
const c=document.createElement('span');c.id='cur';c.setAttribute('aria-hidden','true');let x=0,y=0,tx=0,ty=0,raf=0,first=true;
const step=()=>{x+=(tx-x)*.18;y+=(ty-y)*.18;c.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;raf=requestAnimationFrame(step)};
const off=()=>{c.classList.remove('on');cancelAnimationFrame(raf);raf=0};
go.forEach(([s,t,p,h])=>{const e=$(s);if(!e)return;e.classList.add('gocur');e.addEventListener('pointerenter',v=>{if(v.pointerType!=='mouse')return;c.textContent=t;x=tx=v.clientX;y=ty=v.clientY;c.classList.add('on');if(!raf)step()});e.addEventListener('pointermove',v=>{tx=v.clientX;ty=v.clientY});e.addEventListener('pointerleave',off);e.addEventListener('click',()=>location.href=U(p,h))});
addEventListener('scroll',()=>{if(raf){const e=document.elementFromPoint(tx,ty);if(!e?.closest('.gocur'))off()}},{passive:true});document.body.append(c)}

/* 4. products show their second photo under the mouse */
const cell=i=>{const c=i%9;return[`${BASE}img/sheets/b${Math.floor(i/9)}.webp`,`${(c%3)*50}% ${Math.floor(c/3)*50}%`]};
const ready=(u,f)=>{const m=new Image;m.onload=f;m.src=u};
if(fine)document.addEventListener('mouseover',e=>{const t=e.target.closest?.('.tile');if(!t||t.dataset.two)return;const p=BY[t.querySelector('.add')?.dataset.code],ph=t.querySelector('.ph');t.dataset.two=1;if(!ph||!p?.g||p.g.length<2||typeof p.g[1]!=='number')return;const[u,pos]=cell(p.g[1]);ready(u,()=>{const s=document.createElement('i');s.className='two';s.style.backgroundImage=`url(${u})`;s.style.backgroundPosition=pos;ph.append(s);s.offsetWidth;t.classList.add('has2')})});

/* 5. "Everything we supply": a product appears beside the mouse */
{const w=$('.words p');if(w&&fine&&innerWidth>1000){const f=document.createElement('i');f.id='peek';f.setAttribute('aria-hidden','true');document.body.append(f);let x=0,y=0,tx=0,ty=0,raf=0,want='';
const step=()=>{x+=(tx-x)*.12;y+=(ty-y)*.12;f.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%) rotate(${clamp((ty-y)*.04,-6,6)}deg)`;raf=requestAnimationFrame(step)};
const off=()=>{want='';f.classList.remove('on');setTimeout(()=>{if(!want){cancelAnimationFrame(raf);raf=0}},300)};
w.querySelectorAll('a').forEach(a=>{const k=a.hash.slice(1),p=PRODUCTS.find(p=>p.t===k&&p.g&&typeof p.g[0]==='number');a.addEventListener('pointerenter',v=>{if(v.pointerType!=='mouse')return;const[u,pos,size]=p?[...cell(p.g[0]),'300%']:[BASE+'img/g-tea.webp','50% 50%','contain'];want=u+pos;const mine=want;put(v);if(!raf){x=tx-innerWidth*.12;y=ty;step()}ready(u,()=>{if(want!==mine)return;f.style.backgroundImage=`url(${u})`;f.style.backgroundPosition=pos;f.style.backgroundSize=size;f.classList.add('on')})})});
const put=v=>{tx=innerWidth*.085+8;ty=clamp(v.clientY,f.offsetHeight/2+20,innerHeight-f.offsetHeight/2-20)};w.addEventListener('pointermove',put);w.addEventListener('pointerleave',off);addEventListener('scroll',()=>{if(want)off()},{passive:true})}}

/* 6. brands move in one line, with a pause button */
{const s=$('.brands'),u=s?.querySelector('.logos');if(u){const box=document.createElement('div');box.className='strip';u.before(box);const two=u.cloneNode(true);two.setAttribute('aria-hidden','true');box.append(u,two);
const b=document.createElement('button');b.className='btn hold';b.textContent='Pause';b.onclick=()=>{const p=box.classList.toggle('off');b.textContent=p?'Play':'Pause'};b.setAttribute('aria-label','Pause or play the moving brand logos');s.querySelector('.head').append(b);
new IntersectionObserver(l=>box.classList.toggle('run',l[0].isIntersecting)).observe(box)}}

/* 7. small replies: customer logos after a filter, and the My List number */
$$('.customers .tabs button').concat($('#cu-all')||[]).forEach(b=>b.addEventListener('click',()=>{[...$$('.customers .logos li')].filter(l=>l.offsetParent).forEach((l,i)=>l.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,delay:Math.min(i*12,380),easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'}))}));
const n=$('#count');if(n)new MutationObserver(()=>n.animate([{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],{duration:380,easing:'cubic-bezier(.2,.7,.2,1)'})).observe(n,{childList:true});
ask()})();
