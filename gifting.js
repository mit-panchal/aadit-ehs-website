/* gift enquiry: writes the message, the visitor sends it */
const gv=i=>$('#'+i).value.trim(),keep=['g-for','g-q','g-d','g-n','g-name','g-co','g-ph'];
/* no dates in the past */
const today=new Date(Date.now()+(new Date().getTimezoneOffset()+330)*6e4),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');$('#g-d').min=iso(today);
try{const s=JSON.parse(sessionStorage.getItem('aadit-gift')||'{}');keep.forEach(i=>{if(s[i])$('#'+i).value=s[i]});$('#g-l').checked=!!s.logo;$$('.gc').forEach(c=>c.checked=(s.g||[]).includes(c.value))}catch{}
const up=()=>{const g=$$('.gc').filter(c=>c.checked).map(c=>c.value),d=gv('g-d');$('#gsel').textContent=g.length?'You picked: '+g.join(', '):'No gifts picked yet. You can still send your question.';
const t=['Gift enquiry for Aadit eHS',gv('g-name')&&'Name: '+gv('g-name'),gv('g-co')&&'Company: '+gv('g-co'),gv('g-ph')&&'Phone: '+gv('g-ph'),g.length&&'Gifts: '+g.join(', '),'For: '+gv('g-for'),gv('g-q')&&'People: '+gv('g-q'),d&&'Needed by: '+d.split('-').reverse().join('/'),$('#g-l').checked&&'With our company logo',gv('g-n')&&'Note: '+gv('g-n')].filter(Boolean).join('\n');
$('#g-w').href='https://wa.me/'+CO.wa+'?text='+encodeURIComponent(t);$('#g-m').href='mailto:'+CO.mail+'?subject='+encodeURIComponent('Gift enquiry')+'&body='+encodeURIComponent(t);
try{sessionStorage.setItem('aadit-gift',JSON.stringify({...Object.fromEntries(keep.map(i=>[i,$('#'+i).value])),logo:$('#g-l').checked,g}))}catch{}};
document.addEventListener('input',up);$('#gf').noValidate=true;$('#gf').addEventListener('submit',e=>e.preventDefault());
/* check name, phone and date before WhatsApp or email opens */
['g-w','g-m'].forEach(i=>$('#'+i).addEventListener('click',e=>{const p=phoneBad(gv('g-ph')),bad=gv('g-d')&&gv('g-d')<iso(today)?['g-d','Please choose a date from today onwards.']:!gv('g-name')?['g-name','Please type your name.']:p?['g-ph',p]:null,x=$('#g-x');$$('#gf [aria-invalid]').forEach(n=>n.removeAttribute('aria-invalid'));x.hidden=!bad;if(!bad)return;e.preventDefault();x.textContent=bad[1];$('#'+bad[0]).setAttribute('aria-invalid','true');$('#'+bad[0]).focus()}));up();
