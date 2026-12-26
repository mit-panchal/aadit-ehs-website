/* gift enquiry: writes the message, the visitor sends it */
const gv=i=>$('#'+i).value.trim(),keep=['g-for','g-q','g-d','g-n'];
try{const s=JSON.parse(sessionStorage.getItem('aadit-gift')||'{}');keep.forEach(i=>{if(s[i])$('#'+i).value=s[i]});$('#g-l').checked=!!s.logo;$$('.gc').forEach(c=>c.checked=(s.g||[]).includes(c.value))}catch{}
const up=()=>{const g=$$('.gc').filter(c=>c.checked).map(c=>c.value),d=gv('g-d');$('#gsel').textContent=g.length?'You picked: '+g.join(', '):'No gifts picked yet. You can still send your question.';
const t=['Gift enquiry for Aadit eHS',g.length&&'Gifts: '+g.join(', '),'For: '+gv('g-for'),gv('g-q')&&'People: '+gv('g-q'),d&&'Needed by: '+d.split('-').reverse().join('/'),$('#g-l').checked&&'With our company logo',gv('g-n')&&'Note: '+gv('g-n')].filter(Boolean).join('\n');
$('#g-w').href='https://wa.me/'+CO.wa+'?text='+encodeURIComponent(t);$('#g-m').href='mailto:'+CO.mail+'?subject='+encodeURIComponent('Gift enquiry')+'&body='+encodeURIComponent(t);
try{sessionStorage.setItem('aadit-gift',JSON.stringify({...Object.fromEntries(keep.map(i=>[i,$('#'+i).value])),logo:$('#g-l').checked,g}))}catch{}};
document.addEventListener('input',up);$('#gf').addEventListener('submit',e=>e.preventDefault());up();
