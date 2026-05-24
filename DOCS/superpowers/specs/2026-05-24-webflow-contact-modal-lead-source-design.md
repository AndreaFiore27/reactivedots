# Webflow — Contact Modal + Lead Source Tracking

**Date:** 2026-05-24
**Status:** Approved (design) — rivisto dopo ispezione dei file Webflow esistenti

## Goal

A ogni invio del modal "Start a project", registrare **da quale pagina** è stato compilato
(etichetta leggibile: Home, una pagina Servizi, un progetto specifico) e recapitare il lead
via **email** allo studio + una **riga su Google Sheet** (mini-CRM).

## Stato di partenza (cosa esiste già)

Il sito Webflow non usa Components/IX2 ma elementi con classi `rd-*` + **embed di custom code**
(un Global Footer Code + embed per-pagina). Il modal contatti **esiste già**:

- `webflow-paste/contact-modal.html`: blocco HTML+CSS+JS (base64) da incollare in
  **Page Settings → Custom Code → Before `</body>`** sulle pagine con CTA.
- Markup: `.rd-cm` overlay, `.rd-cm__box`, form `.rd-cm__f` con campi
  `name`, `email`, `company`, `projectType` (select), `message`, checkbox `privacy`.
  **Nessun campo file.** Success state `.rd-cm__ok` ("GRAZIE").
- Funziona già: apertura da `a[href*="#contatti"]` / `[data-rd-modal]`, **prefill servizio**
  via `data-rd-service` sul bottone, scroll lock, Esc, click-overlay per chiudere.
- ⚠️ **Submit in demo mode**: `e.preventDefault()` → `cm.classList.add('is-success')`.
  **Non invia da nessuna parte.**

### Conseguenza architetturale
Il form è **custom, NON nativo Webflow** → l'email nativa Webflow e il trigger Make
"Watch Form Submissions" **non si applicano**. Si invia via `fetch` a un webhook Make.

## Non-goals (YAGNI)

- Prefill "Tipo progetto": **già implementato** (`data-rd-service`), non va rifatto.
- Campo allegato/file: non presente nel modal attuale, fuori scope.
- Campo nascosto in un form nativo / script site-wide `lead-source.js`: **non necessari**
  (la provenienza si cattura nel JS del modal). File rimosso.

## Architettura

```
Modal custom esistente — submit handler (JS)
   • raccoglie i campi del form
   • risolve "provenienza" = #rd-page-source → window.RD_SOURCE → document.title
   • fetch POST a un Webhook Make
        │
        ▼
   Scenario Make (trigger: Custom Webhook)
        ├──▶ Google Sheets → Add a Row (colonna "Provenienza")
        └──▶ Email → notifica allo studio (con Provenienza nel corpo)
   • on success → cm.classList.add('is-success')  ("GRAZIE")
   • on error   → messaggio d'errore inline, il modal resta aperto
```

## Componenti

### 1. Modal (modifica del JS esistente)
Sostituire SOLO l'handler di submit demo con una vera POST:
- `e.preventDefault()` + `checkValidity()` (invariato).
- Raccogliere i valori (`name`, `email`, `company`, `projectType`, `message`, `privacy`)
  + `provenienza` risolta + `pageUrl` (location.href, utile per debug).
- `fetch(MAKE_WEBHOOK_URL, { method:'POST', body: ... })`.
- `.then` → success state; `.catch` → mostra errore, riabilita il bottone.
- Stato "sending" sul bottone per evitare doppio invio.

### 2. Risoluzione etichetta provenienza (nel JS del modal)
Funzione `resolveSource()` con priorità:
1. `#rd-page-source` (elemento nascosto con campo CMS sulle pagine progetto).
2. `window.RD_SOURCE` (variabile impostata per pagina statica).
3. `document.title` (fallback).

### 3. Sorgenti per pagina
- **Pagine statiche:** mini-script nel custom code di pagina: `window.RD_SOURCE = "Home";`
  (etichetta per pagina, da tabella sotto).
- **Pagina template progetti (CMS):** elemento on-canvas nascosto con il campo dinamico:
  `<div id="rd-page-source" hidden>Progetto — {{ Nome progetto }}</div>` (legato come testo,
  niente injection JS).

### 4. Scenario Make
- Trigger: **Custom Webhook** (genera l'URL → va in `MAKE_WEBHOOK_URL` nel modal).
- Azione 1: **Google Sheets → Add a Row** (mappa i campi + `Provenienza` + timestamp).
- Azione 2: **Email** (Gmail/Email module) → notifica allo studio con i dati + `Provenienza`.
- Risposta webhook 200 → il modal mostra success.

## Edge cases / robustezza

- **CORS:** i webhook Make rispondono a fetch dal browser. Inviare come
  `application/json`; se emergono problemi di preflight, fallback a `text/plain`
  o a invio "fire-and-forget" con success ottimistico.
- **Errore di rete / 4xx-5xx:** mostrare messaggio inline, NON il success; permettere ritento.
- **Doppio submit:** disabilitare il bottone durante l'invio.
- **Provenienza mancante:** fallback `document.title` (mai vuota), invio comunque riuscito.
- **Privacy/validità:** invariata la validazione nativa HTML (`checkValidity`).

## Testing / verifica

1. Invio da **Home** → email + riga Sheet con `Provenienza = "Home"`.
2. Invio da una **pagina Servizi** → etichetta servizio corretta.
3. Invio da una **pagina progetto** → `Provenienza = "Progetto — {nome reale dal CMS}"`.
4. **Fallback:** pagina senza `RD_SOURCE`/`#rd-page-source` → arriva `document.title`.
5. **Errore:** webhook spento → il modal mostra errore, non success.
6. Prefill servizio ancora funzionante (apertura da CTA con `data-rd-service`).

## Mapping etichette pagine statiche (da finalizzare in implementazione)

| Pagina | URL (indicativo) | `RD_SOURCE` |
|---|---|---|
| Home | `/` | `Home` |
| Servizi | `/servizi` | `Servizi` |
| Chi siamo | `/chi-siamo` | `Chi siamo` |
| Lavori | `/lavori` | `Lavori` |
| Contatti | `/contatti` | `Contatti` |
| Progetto (CMS) | `/progetti/{slug}` | `Progetto — {Nome}` (auto via `#rd-page-source`) |
