# Webflow Contact Modal + Lead Source Tracking — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Modal "Start a project" su Webflow con form nativo, che registra a ogni submission l'etichetta leggibile della pagina di provenienza, recapitando i lead via email e in un Google Sheet.

**Architecture:** Modal = Component globale Webflow con form nativo + campo nascosto `Provenienza`. Uno script site-wide valorizza quel campo con l'etichetta della pagina corrente (CMS field per i progetti, variabile per le pagine statiche, fallback `document.title`). Output: email nativa Webflow + Make → Google Sheets.

**Tech Stack:** Webflow Designer (Components, Interactions IX2, Forms nativi), JavaScript embed, Make (Integromat), Google Sheets.

**Spec:** [docs/superpowers/specs/2026-05-24-webflow-contact-modal-lead-source-design.md](../specs/2026-05-24-webflow-contact-modal-lead-source-design.md)

**Nota:** quasi tutti i passi sono configurazione GUI in Webflow/Make. Le "verifiche" sostituiscono i test automatici. L'unico artefatto in repo è `webflow-paste/lead-source.js` (già creato).

---

### Task 1: Definire la mappa etichette pagine

**Files:**
- Modify: `docs/superpowers/specs/2026-05-24-webflow-contact-modal-lead-source-design.md` (tabella etichette)

- [ ] **Step 1: Elencare le pagine reali del progetto Webflow**

In Webflow → pannello Pages. Annotare ogni pagina statica pubblicata e il suo slug/URL.

- [ ] **Step 2: Assegnare un'etichetta leggibile a ciascuna**

Compilare la tabella sostituendo gli URL indicativi con quelli reali. Esempio:

| Pagina | URL | Etichetta `RD_SOURCE` |
|---|---|---|
| Home | `/` | `Home` |
| Servizi | `/servizi` | `Servizi` |
| Chi siamo | `/chi-siamo` | `Chi siamo` |
| Lavori | `/lavori` | `Lavori` |
| Progetto (CMS) | `/progetti/{slug}` | `Progetto — {Nome}` (auto) |

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/specs/2026-05-24-webflow-contact-modal-lead-source-design.md
git commit -m "docs: finalizza mappa etichette pagine per lead source"
```

---

### Task 2: Costruire il modal + form nativo in Webflow

**Files:** nessuno (Webflow Designer).

- [ ] **Step 1: Creare la struttura del modal**

Aggiungi in cima al `<body>` di una pagina (es. Home): un `Div Block` `modal-overlay` (`position: fixed`, `inset: 0`, sfondo `rgba(8,8,9,0.8)`, `display: none`, z-index alto) contenente un `Div Block` `modal-panel` (max-width ~720px, sfondo `#111113`, padding, scroll interno) + un `Link/Button` `modal-close` ("✕").

- [ ] **Step 2: Inserire un Form nativo dentro il pannello**

Trascina un elemento **Form Block** dentro `modal-panel`. Dentro il `Form` aggiungi i campi (ognuno con il suo **Name**, visibile in email/Make):

| Campo | Tipo elemento | Name | Required |
|---|---|---|---|
| Nome e cognome | Text Input | `Nome` | sì |
| Email | Email Input | `Email` | sì |
| Azienda / Brand | Text Input | `Azienda` | no |
| Tipo di progetto | Select | `Tipo progetto` | sì |
| Racconta il progetto | Textarea | `Messaggio` | sì |
| Allegato | File Upload | `Allegato` | no |
| Privacy | Checkbox | `Privacy` | sì |

Opzioni del Select (`Tipo progetto`): Campaign Films, Branded Content, Photography, AI Production, Motion, Events & Live, Altro.

- [ ] **Step 3: Aggiungere il campo nascosto `Provenienza`**

Dentro il Form aggiungi un **Text Input**, impostalo a `display: none`, **Name = `Provenienza`**, e in Settings → **Custom attributes** aggiungi `data-rd-source` = (valore vuoto). Questo è il campo che lo script popolerà.

- [ ] **Step 4: Personalizzare success/error state**

Seleziona il blocco **Success Message** del form e scrivici il messaggio "GRAZIE — Abbiamo ricevuto il tuo brief. Ti ricontatteremo entro 48 ore." (Webflow lo mostra in automatico al submit andato a buon fine.)

- [ ] **Step 5: Verifica**

In Preview Webflow: il pannello modale mostra tutti i campi; il Select ha le opzioni; il campo `Provenienza` è invisibile ma presente nel DOM (ispeziona: `<input ... name="Provenienza" data-rd-source>`).

---

### Task 3: Aprire/chiudere il modal (Interactions + Esc + scroll lock)

**Files:** nessuno (Webflow Designer + 1 embed).

- [ ] **Step 1: Interaction di apertura**

Seleziona ogni bottone trigger ("Start a project" in navbar, hero, footer, sezione servizi). Interactions → on **click** → azione *Set `modal-overlay` → display: flex* + fade/opacity da 0 a 1 (200ms).

- [ ] **Step 2: Interaction di chiusura**

Su `modal-close` e su `modal-overlay` (click sullo sfondo): on **click** → *Set `modal-overlay` → display: none*. Per non chiudere cliccando dentro il pannello, su `modal-panel` aggiungi un'interaction click vuota che ferma la propagazione, oppure gestiscila con `stopPropagation` nello script dello Step 4.

- [ ] **Step 3: Verifica apertura/chiusura**

Preview: ogni bottone apre il modal; ✕ e click sullo sfondo lo chiudono; click dentro il pannello NON chiude.

- [ ] **Step 4: Embed Esc + blocco scroll**

Aggiungi un **Embed** nel pannello (o nel footer code del progetto) con:

```html
<script>
(function () {
  var overlay = document.querySelector('.modal-overlay');
  if (!overlay) return;
  var panel = overlay.querySelector('.modal-panel');
  function open() { document.body.style.overflow = 'hidden'; }
  function close() { overlay.style.display = 'none'; document.body.style.overflow = ''; }
  // i trigger usano già le Interactions per mostrare l'overlay: agganciamo il lock
  document.querySelectorAll('[data-open-modal], .open-modal').forEach(function (b) {
    b.addEventListener('click', open);
  });
  overlay.addEventListener('click', close);
  if (panel) panel.addEventListener('click', function (e) { e.stopPropagation(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.style.display !== 'none') close();
  });
})();
</script>
```

Aggiungi la classe `open-modal` (o l'attributo `data-open-modal`) ai bottoni trigger perché lo script applichi il blocco scroll.

- [ ] **Step 5: Verifica**

Preview: all'apertura la pagina dietro non scrolla; Esc chiude; alla chiusura lo scroll torna.

---

### Task 4: Trasformare il modal in Component globale

**Files:** nessuno (Webflow Designer).

- [ ] **Step 1: Creare il Component**

Seleziona `modal-overlay` → click destro → **Create Component**. Nominalo `Contact Modal`.

- [ ] **Step 2: Inserirlo su tutte le pagine**

Aggiungi l'istanza del Component `Contact Modal` su ogni pagina (Home, Servizi, Chi siamo, Lavori, Contatti) e sulla **pagina template CMS** dei progetti. Verifica che i bottoni trigger di ogni pagina aprano il modal.

- [ ] **Step 3: Verifica**

Preview di 3 pagine diverse: il modal si apre e il form è identico ovunque.

---

### Task 5: Sorgente etichetta — pagina template CMS progetti

**Files:** nessuno (Webflow Designer).

- [ ] **Step 1: Aggiungere l'elemento nascosto con campo dinamico**

Sulla **pagina template** della Collection progetti, aggiungi un **Div Block** con ID `rd-page-source`, impostato `display: none`. Dentro, inserisci un testo e **lega il campo CMS** del nome progetto, anteponendo `Progetto — `. Risultato renderizzato: `Progetto — Nike Campaign`.

- [ ] **Step 2: Verifica**

Preview di una voce CMS: ispeziona il DOM → `<div id="rd-page-source" style="display:none">Progetto — {nome reale}</div>`.

---

### Task 6: Sorgente etichetta — pagine statiche

**Files:** nessuno (Webflow Designer, una riga per pagina).

- [ ] **Step 1: Aggiungere la variabile per ogni pagina statica**

Su ciascuna pagina statica: Page Settings → **Inside <head> tag** (o un Embed in cima), incolla (usando l'etichetta dalla tabella del Task 1):

```html
<script>window.RD_SOURCE = "Home";</script>
```

Cambia `"Home"` con l'etichetta della pagina specifica (es. `"Servizi"`, `"Chi siamo"`).

- [ ] **Step 2: Verifica**

Preview di 2 pagine statiche: in console `window.RD_SOURCE` restituisce l'etichetta giusta.

---

### Task 7: Script di tracking site-wide

**Files:**
- Use: `webflow-paste/lead-source.js` (già creato in repo)

- [ ] **Step 1: Incollare lo script nel footer code del progetto**

Webflow → Project Settings → **Custom Code** → **Footer Code**. Incolla il contenuto di `webflow-paste/lead-source.js` avvolto in `<script>...</script>`.

- [ ] **Step 2: Pubblicare**

Publish del sito (lo script gira solo sul sito pubblicato, non in Designer).

- [ ] **Step 3: Verifica popolamento campo**

Sul sito pubblicato, apri il modal su una pagina statica, ispeziona il campo nascosto: `value` = etichetta della pagina. Ripeti su una pagina progetto: `value` = `Progetto — {nome}`.

---

### Task 8: Email di notifica nativa

**Files:** nessuno (Webflow Forms settings).

- [ ] **Step 1: Impostare l'email destinataria**

Webflow → Project Settings → **Forms** → **Form notification email**: inserisci l'indirizzo dello studio. (Opzionale: notifica per-form via Form settings.)

- [ ] **Step 2: Verifica**

Submission di prova → arriva l'email con tutti i campi, **incluso `Provenienza`** con l'etichetta corretta.

---

### Task 9: Make → Google Sheets

**Files:** nessuno (Make + Google Sheets).

- [ ] **Step 1: Preparare il foglio**

Crea un Google Sheet con intestazioni: `Timestamp`, `Nome`, `Email`, `Azienda`, `Tipo progetto`, `Messaggio`, `Allegato`, `Provenienza`, `Stato`, `Note`.

- [ ] **Step 2: Creare lo scenario Make**

Make → nuovo scenario → modulo trigger **Webflow → Watch Form Submissions** (connetti l'account Webflow, seleziona sito + form). Aggiungi modulo **Google Sheets → Add a Row** (connetti account, seleziona il foglio).

- [ ] **Step 3: Mappare i campi**

Mappa ogni campo della submission sulla colonna corrispondente; in particolare `Provenienza` → colonna `Provenienza`. Per `Allegato` mappa l'URL del file fornito da Webflow.

- [ ] **Step 4: Attivare e verificare**

Attiva lo scenario (ON). Submission di prova → compare una nuova riga nel foglio con `Provenienza` corretta.

---

### Task 10: Verifica end-to-end

**Files:** nessuno.

- [ ] **Step 1: Test dalle 3 tipologie di pagina**

Sul sito pubblicato invia un brief da: (a) Home, (b) una pagina Servizi, (c) una pagina progetto.

- [ ] **Step 2: Verifica output doppio**

Per ciascun invio controlla che SIA l'email SIA la riga del foglio riportino l'etichetta giusta:
- Home → `Home`
- Servizi → etichetta servizio
- Progetto → `Progetto — {nome reale dal CMS}`

- [ ] **Step 3: Verifica fallback**

Apri il modal su una pagina senza embed `RD_SOURCE` e senza `#rd-page-source` → la submission arriva con `document.title` (campo non vuoto), e il form funziona.

- [ ] **Step 4: Verifica UX modal**

Apertura da tutti i trigger, blocco scroll, chiusura Esc/overlay/✕, success state "GRAZIE" visibile dopo l'invio.
