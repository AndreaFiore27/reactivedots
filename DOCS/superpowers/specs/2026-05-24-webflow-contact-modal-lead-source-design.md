# Webflow — Contact Modal + Lead Source Tracking

**Date:** 2026-05-24
**Status:** Approved (design)

## Goal

Portare il modal "Start a project" del sito React su Webflow e, a ogni submission,
registrare **da quale pagina** è stato compilato il form (etichetta leggibile), in modo
da sapere se il lead arriva dopo la Home, da una pagina Servizi specifica o da un progetto
specifico. Le submission devono arrivare via **email** e finire in un **Google Sheet**
(mini-CRM).

## Non-goals (YAGNI)

- **Prefill del campo "Tipo progetto"** quando il modal si apre da un servizio specifico
  (presente nel React). Escluso dallo scope iniziale; estensione opzionale futura
  (data-attribute sul bottone trigger + micro-script che imposta il `<select>` all'apertura).
- Storage/CRM diverso da Google Sheets.
- Tracciamento del **path/URL tecnico** come colonna separata: l'utente vuole solo
  l'etichetta leggibile (il path resta solo come fallback interno, non come colonna).

## Architettura

```
Bottoni "Start a project" (navbar / hero / footer / servizi)
        │  click → Interaction Webflow
        ▼
Modal globale (Component) con form nativo Webflow
   • campo nascosto "Provenienza" = etichetta pagina corrente
        │  submit
        ├──▶ (a) Email di notifica  ← nativo Webflow, automatico
        └──▶ (b) Make → riga su Google Sheets (colonna "Provenienza")
```

## Componenti

### 1. Modal (Component globale Webflow)
Riusato su tutte le pagine, mantenuto in un punto solo. Struttura:
- Overlay `position: fixed`, full-screen, sfondo scuro.
- Pannello centrale + bottone chiudi.
- **Form nativo Webflow** con i campi che ricalcano il React:
  `Nome`, `Email`, `Azienda`, `Tipo progetto` (select), `Messaggio` (textarea),
  `Allegato` (file, opzionale), checkbox `Privacy`, **+ campo nascosto `Provenienza`**.
- **Success state nativo** del form per il messaggio "GRAZIE" (nessun JS custom).

### 2. Apertura / chiusura
- Apertura: i bottoni trigger aprono il modal via **Interaction** (click → show + animazione).
- Chiusura: click overlay, bottone chiudi, **tasto Esc** (micro-script).
- **Blocco scroll** del body all'apertura (classe `is-modal-open` con `overflow: hidden`).

### 3. Campo nascosto "Provenienza"
- Input `hidden` dentro il form, **Name = `Provenienza`** (così compare nell'email e viene
  passato a Make) + attributo custom `data-rd-source` per essere trovato dallo script.

## Data flow: assegnazione etichetta (Approccio A)

Il modal è un Component condiviso → il campo nascosto NON può avere un valore diverso
"scritto a mano" per pagina. Il valore viene assegnato via JS in base alla pagina corrente.

### Sorgenti dell'etichetta (in ordine di priorità)
1. **Pagina template progetti (CMS):** elemento nascosto con campo dinamico legato come testo:
   ```html
   <div id="rd-page-source" hidden>Progetto — {{ Nome progetto }}</div>
   ```
   Legare il nome come **testo** (non dentro una stringa JS) evita rotture con apici/virgolette.
2. **Pagine statiche** (Home, Servizi, Chi siamo, Lavori…): mini-embed in testa alla pagina:
   ```html
   <script>window.RD_SOURCE = "Home";</script>
   ```
   (etichetta decisa per ogni pagina).
3. **Fallback:** `document.title`.

### Script site-wide (custom code nel footer del progetto Webflow)
```html
<script>
(function () {
  function resolveSource() {
    var el = document.getElementById('rd-page-source');
    if (el && el.textContent.trim()) return el.textContent.trim();
    if (window.RD_SOURCE) return window.RD_SOURCE;
    return document.title;
  }
  function writeSource() {
    var label = resolveSource();
    document.querySelectorAll('[data-rd-source]').forEach(function (f) { f.value = label; });
  }
  writeSource();                                   // al load
  document.addEventListener('submit', writeSource, true); // di nuovo prima dell'invio
})();
</script>
```

## Data flow in uscita

- **Email:** Form settings Webflow → email di notifica all'indirizzo studio. `Provenienza`
  compare tra i campi inviati. Nativo, nessuna integrazione.
- **Google Sheets (Make):**
  - Trigger: *Webflow → Watch Form Submissions* (instant/webhook; richiede sito pubblicato
    e form collegato).
  - Azione: *Google Sheets → Add a Row*.
  - Mappatura: tutti i campi del form + `Provenienza` su una colonna dedicata + timestamp.
  - Il foglio funge da mini-CRM (colonne extra: stato lead, note, owner…).

## Edge cases / robustezza

- Script fallisce o etichetta mancante → fallback `document.title`; **il form invia comunque**.
- **Allegato:** il file upload nativo Webflow richiede piano a pagamento (presente); Make
  passa a Sheets il **link** al file caricato.
- Modal/form renderizzati tardi → lo script riscrive il campo anche in fase di `submit`
  (listener in capture), quindi il valore è sempre aggiornato.
- Collisione classi/ID al paste in Webflow: usare ID/attributi dedicati (`rd-page-source`,
  `data-rd-source`) per non confliggere con elementi esistenti.

## Testing / verifica

1. Submission di prova dalla **Home** → email + riga Sheet con `Provenienza = "Home"`.
2. Submission da una **pagina Servizi** → etichetta servizio corretta.
3. Submission da una **pagina progetto** → `Provenienza = "Progetto — {nome}"` col nome reale dal CMS.
4. Verificare il fallback: pagina senza embed → arriva `document.title` (non vuoto).
5. Verificare blocco scroll, chiusura Esc/overlay, success state.

## Mapping etichette pagine statiche (da definire in implementazione)

| Pagina | URL (indicativo) | Etichetta `RD_SOURCE` |
|---|---|---|
| Home | `/` | `Home` |
| Servizi | `/servizi` | `Servizi` |
| Chi siamo | `/chi-siamo` | `Chi siamo` |
| Lavori | `/lavori` (`/progetti`) | `Lavori` |
| Contatti | `/contatti` | `Contatti` |
| Progetto (CMS) | `/progetti/{slug}` | `Progetto — {Nome}` (auto) |

(Elenco da allineare alle pagine reali del progetto Webflow in fase di implementazione.)
