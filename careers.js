/* job form: prepares an email, the visitor sends it */
const jv=i=>$('#'+i).value.trim();$('#jf').noValidate=true;remember('aadit-job',['j-n','j-r','j-e','j-p','j-c','j-l','j-a']);
$('#jf').onsubmit=e=>{e.preventDefault();if(faults($('#jf'),[['j-n',noName(jv('j-n'))],['j-p',phoneBad(jv('j-p'))]]))return;
store('Job',{name:jv('j-n'),phone:jv('j-p'),city:jv('j-c'),about:jv('j-r'),via:'Email',need:[jv('j-e')&&'Experience: '+jv('j-e')+' years',jv('j-l')&&'LinkedIn: '+jv('j-l'),jv('j-a')].filter(Boolean).join('\n')});
const t=['Name: '+jv('j-n'),'Work: '+jv('j-r'),jv('j-e')&&'Experience: '+jv('j-e')+' years','Phone: '+jv('j-p'),jv('j-c')&&'City: '+jv('j-c'),jv('j-l')&&'LinkedIn: '+jv('j-l'),jv('j-a')&&'\n'+jv('j-a'),'\nMy CV is attached.'].filter(Boolean).join('\n');const a=document.createElement('a');a.href='mailto:'+CO.mail+'?subject='+encodeURIComponent('Job application: '+jv('j-r'))+'&body='+encodeURIComponent(t);a.id='j-go';a.hidden=true;$('#j-go')?.remove();document.body.append(a);a.click();toast('Attach your CV before you send.')};
/* a button on each kind of work fills the form */
$$('[data-role]').forEach(b=>b.addEventListener('click',()=>{$('#j-r').value=b.dataset.role}));
