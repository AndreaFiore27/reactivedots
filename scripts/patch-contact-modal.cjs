/*
 * Patcha il submit handler del modal contatti (webflow-paste/contact-modal.html).
 * Sostituisce la demo-mode (`classList.add('is-success')`) con un invio reale:
 * raccoglie i campi + "provenienza" e fa POST a un webhook Make.
 * Idempotente: rilanciandolo dà errore se già patchato.
 * Uso: node scripts/patch-contact-modal.cjs
 */
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'webflow-paste', 'contact-modal.html');
const html = fs.readFileSync(FILE, 'utf8');

const b64Match = html.match(/var B64 = "([^"]+)";/);
if (!b64Match) throw new Error('B64 non trovato');
let raw = Buffer.from(b64Match[1], 'base64').toString('utf8');

const OLD = `form.addEventListener('submit',function(e){
 e.preventDefault();
 if(!form.checkValidity()){form.reportValidity();return;}
 cm.classList.add('is-success');
});`;

const NEW = `var MAKE_WEBHOOK_URL='REPLACE_WITH_MAKE_WEBHOOK_URL';
function resolveSource(){
 var el=document.getElementById('rd-page-source');
 if(el&&el.textContent.trim())return el.textContent.trim();
 if(window.RD_SOURCE)return String(window.RD_SOURCE);
 return document.title;
}
form.addEventListener('submit',function(e){
 e.preventDefault();
 if(!form.checkValidity()){form.reportValidity();return;}
 var btn=form.querySelector('.rd-cm__b');if(btn&&btn.disabled)return;
 var label=btn?btn.textContent:'';if(btn){btn.disabled=true;btn.textContent='INVIO…';}
 var fd=new FormData(form);
 var payload={
  name:fd.get('name')||'',email:fd.get('email')||'',company:fd.get('company')||'',
  projectType:fd.get('projectType')||'',message:fd.get('message')||'',
  privacy:fd.get('privacy')?'Sì':'No',provenienza:resolveSource(),
  pageUrl:location.href,submittedAt:new Date().toISOString()
 };
 fetch(MAKE_WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)})
  .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);cm.classList.add('is-success');})
  .catch(function(){if(btn){btn.disabled=false;btn.textContent=label;}alert('Invio non riuscito. Riprova o scrivici a hello@reactivedots.com');});
});`;

if (raw.indexOf(OLD) === -1) throw new Error('Handler di submit demo non trovato — già patchato?');
raw = raw.replace(OLD, NEW);

const newB64 = Buffer.from(raw, 'utf8').toString('base64');
fs.writeFileSync(FILE, html.replace(/var B64 = "[^"]+";/, 'var B64 = "' + newB64 + '";'));
console.log('OK — contact-modal.html patchato (' + raw.length + ' char)');
