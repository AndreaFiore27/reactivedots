# Webflow Contact Modal + Lead Source Tracking — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Agganciare l'invio reale del modal contatti esistente a un webhook Make che scrive su Google Sheets e manda email, includendo l'etichetta leggibile della pagina di provenienza.

**Architecture:** Il modal custom esistente (`webflow-paste/contact-modal.html`, HTML+CSS+JS in base64) viene patchato nel solo handler di submit: raccoglie i campi + `provenienza` (risolta da `#rd-page-source` → `window.RD_SOURCE` → `document.title`) e fa `fetch` POST a un webhook Make. Lo scenario Make aggiunge una riga su Sheets e invia l'email. Le pagine espongono l'etichetta via `window.RD_SOURCE` (statiche) o `#rd-page-source` con campo CMS (progetti).

**Tech Stack:** JavaScript (modal embed), Node.js (script di patch del base64), Make (Custom Webhook + Google Sheets + Email), Webflow Page custom code.

**Spec:** [../specs/2026-05-24-webflow-contact-modal-lead-source-design.md](../specs/2026-05-24-webflow-contact-modal-lead-source-design.md)

**Nota:** il modal e le pagine esistono già; il prefill servizio (`data-rd-service`) è già implementato. Si modifica solo il submit + si configura Make + si aggiungono le etichette di provenienza.

---

### Task 1: Creare lo scenario Make e ottenere l'URL del webhook

**Files:** nessuno (Make + Google Sheets).

- [ ] **Step 1: Preparare il Google Sheet**

Crea un foglio con intestazioni in riga 1: `Timestamp`, `Nome`, `Email`, `Azienda`, `Tipo progetto`, `Messaggio`, `Privacy`, `Provenienza`, `Page URL`, `Stato`, `Note`.

- [ ] **Step 2: Creare lo scenario con trigger Custom Webhook**

Make → Create a new scenario → primo modulo **Webhooks → Custom webhook** → Add → nominalo `reactivedots-lead`. Copia l'**URL del webhook** generato (servirà nel Task 2).

- [ ] **Step 3: Aggiungere Google Sheets → Add a Row**

Secondo modulo **Google Sheets → Add a Row**: connetti l'account, seleziona il foglio dello Step 1, mappa:
`Timestamp ← submittedAt`, `Nome ← name`, `Email ← email`, `Azienda ← company`,
`Tipo progetto ← projectType`, `Messaggio ← message`, `Privacy ← privacy`,
`Provenienza ← provenienza`, `Page URL ← pageUrl`.

- [ ] **Step 4: Aggiungere il modulo Email**

Terzo modulo **Email → Send an email** (o Gmail → Send): destinatario = indirizzo studio.
Oggetto: `Nuovo brief — {{provenienza}}`. Corpo con tutti i campi, incluso `Provenienza`.

- [ ] **Step 5: Determinare la struttura dati del webhook**

Tieni lo scenario in attesa ("Determine data structure" / Run once), così il Task 4 può
inviare un payload di prova e Make rileva i campi. Non attivare ancora lo scenario in ON.

---

### Task 2: Patchare il submit handler del modal

**Files:**
- Create: `scripts/patch-contact-modal.cjs`
- Modify: `webflow-paste/contact-modal.html` (variabile base64 `B64`)

- [ ] **Step 1: Scrivere lo script di patch**

Crea `scripts/patch-contact-modal.cjs`. Decodifica il base64, sostituisce l'handler di submit
demo con la versione che fa POST a Make, re-encoda e riscrive la `B64` nel file HTML.

```js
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
```

- [ ] **Step 2: Eseguire e verificare il fallimento se già patchato**

Run: `node scripts/patch-contact-modal.cjs`
Expected: `OK — contact-modal.html patchato (...)`. Una seconda esecuzione deve dare
`Error: Handler di submit demo non trovato — già patchato?` (idempotenza protetta).

- [ ] **Step 3: Verificare il contenuto decodificato**

Run:
```bash
node -e "const fs=require('fs');const h=fs.readFileSync('webflow-paste/contact-modal.html','utf8');const b=h.match(/var B64 = \"([^\"]+)\"/)[1];const r=Buffer.from(b,'base64').toString('utf8');console.log(r.includes('MAKE_WEBHOOK_URL')&&r.includes('resolveSource')&&r.includes('FormData')?'PATCH OK':'PATCH MANCANTE');"
```
Expected: `PATCH OK`

- [ ] **Step 4: Commit**

```bash
git add scripts/patch-contact-modal.cjs webflow-paste/contact-modal.html
git commit -m "feat(modal): submit reale verso webhook Make + provenienza"
```

---

### Task 3: Inserire l'URL del webhook e ripubblicare il modal

**Files:**
- Modify: `webflow-paste/contact-modal.html` (placeholder URL)

- [ ] **Step 1: Sostituire il placeholder con l'URL reale**

Apri `webflow-paste/contact-modal.html` nel browser, ma prima sostituisci nel base64 il
placeholder. Modo semplice: rilancia lo script di patch dopo aver impostato l'URL — oppure
crea `scripts/set-webhook-url.cjs` analogo che fa `raw.replace('REPLACE_WITH_MAKE_WEBHOOK_URL', '<URL>')`
e ri-encoda. Incolla l'URL del Task 1 Step 2.

```js
// scripts/set-webhook-url.cjs — uso: node scripts/set-webhook-url.cjs "https://hook.eu2.make.com/xxxx"
const fs=require('fs'),path=require('path');
const url=process.argv[2];if(!url)throw new Error('Passa l\\'URL del webhook');
const FILE=path.join(__dirname,'..','webflow-paste','contact-modal.html');
const html=fs.readFileSync(FILE,'utf8');
let raw=Buffer.from(html.match(/var B64 = "([^"]+)";/)[1],'base64').toString('utf8');
if(raw.indexOf('REPLACE_WITH_MAKE_WEBHOOK_URL')===-1)throw new Error('Placeholder non trovato');
raw=raw.replace('REPLACE_WITH_MAKE_WEBHOOK_URL',url);
const b64=Buffer.from(raw,'utf8').toString('base64');
fs.writeFileSync(FILE,html.replace(/var B64 = "[^"]+";/,'var B64 = "'+b64+'";'));
console.log('OK — URL webhook impostato');
```

Run: `node scripts/set-webhook-url.cjs "https://hook.eu2.make.com/XXXX"`
Expected: `OK — URL webhook impostato`

- [ ] **Step 2: Copiare e incollare in Webflow**

Apri `webflow-paste/contact-modal.html` nel browser → "Copia Codice". In Webflow, su ogni
pagina con CTA (Home, Services template, Projects listing, Project template):
Page Settings → Custom Code → **Before `</body>` tag** → sostituisci il vecchio blocco modal
con quello copiato. Salva.

- [ ] **Step 3: Commit**

```bash
git add webflow-paste/contact-modal.html scripts/set-webhook-url.cjs
git commit -m "chore(modal): imposta URL webhook Make"
```

---

### Task 4: Etichette di provenienza per pagina

**Files:** nessuno (Webflow Page custom code + canvas).

- [ ] **Step 1: Finalizzare la mappa etichette**

In Webflow → Pages, elenca le pagine reali e assegna l'etichetta (vedi tabella nello spec).

- [ ] **Step 2: Pagine statiche — variabile RD_SOURCE**

Su ogni pagina statica: Page Settings → Custom Code → **Inside `<head>` tag**:

```html
<script>window.RD_SOURCE = "Home";</script>
```

Sostituisci `"Home"` con l'etichetta della pagina (es. `"Servizi"`, `"Chi siamo"`, `"Lavori"`).

- [ ] **Step 3: Pagina template progetti (CMS) — elemento nascosto**

Sulla pagina template della Collection progetti, aggiungi sul canvas un **Div Block** con
ID `rd-page-source`, `display: none`, contenente un testo con `Progetto — ` + il **campo CMS**
del nome progetto legato come testo. Render: `Progetto — Nike Campaign`.

- [ ] **Step 4: Verifica (sito pubblicato)**

Publish. In console su una pagina statica: `window.RD_SOURCE` → etichetta giusta.
Su una pagina progetto: `document.getElementById('rd-page-source').textContent` → `Progetto — {nome}`.

---

### Task 5: Attivare Make e verifica end-to-end

**Files:** nessuno.

- [ ] **Step 1: Invio di prova per la struttura dati**

Con lo scenario Make in "Run once", invia un brief di prova dalla Home del sito pubblicato.
Make riceve il payload e rileva i campi. Completa le mappature Sheets/Email rimaste.

- [ ] **Step 2: Attivare lo scenario**

Imposta lo scenario Make su **ON** (scheduling immediate).

- [ ] **Step 3: Test dalle 3 tipologie di pagina**

Invia un brief da: (a) Home, (b) una pagina Servizi, (c) una pagina progetto. Per ciascuno
verifica che SIA l'email SIA la riga del foglio riportino `Provenienza`:
- Home → `Home`
- Servizi → etichetta servizio
- Progetto → `Progetto — {nome reale dal CMS}`

- [ ] **Step 4: Verifica fallback ed errori**

- Pagina senza `RD_SOURCE`/`#rd-page-source` → arriva `document.title` (non vuoto).
- Spegni temporaneamente lo scenario Make e invia → il modal mostra l'alert d'errore e
  NON il success; riattiva lo scenario.

- [ ] **Step 5: Verifica UX invariata**

Apertura da tutti i CTA, prefill servizio (`data-rd-service`), scroll lock, Esc, success
"GRAZIE", nessun doppio invio (bottone disabilitato durante l'invio).
