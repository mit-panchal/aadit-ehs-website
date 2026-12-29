/* smart washroom: device photos and the dispensers that can be connected (Tork's own list) */
$$('[data-ph]').forEach(s=>{const p=BY[s.dataset.ph];if(p)s.append(thumb(p))});
$('#smgrid').append(...['552504','552550','552000','552100','551000','551100','460004','564500'].map(i=>BY[i]).filter(Boolean).map(tile));marks();
