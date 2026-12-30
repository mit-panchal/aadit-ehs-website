/* smart washroom: device photos and the dispensers that can be connected (Tork's own list) */
$$('[data-ph]').forEach(s=>{const p=BY[s.dataset.ph];if(p)s.append(thumb(p))});
$('#smgrid').append(...['552504','551100','552000','564500','552550','551000','552100','681000'].map(i=>BY[i]).filter(Boolean).map(tile));marks();

/* My List buttons, and links that open one sensor (#s-652845) */
$$('.smd [data-big]').forEach(b=>b.onclick=()=>toggle(b.dataset.big));
const fromS=()=>{const l=/^#s-\d+$/.test(location.hash)&&$(location.hash);if(l){l.querySelector('details').open=true;l.scrollIntoView({block:'center'})}};fromS();addEventListener('hashchange',fromS);
