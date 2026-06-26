# Webflow Paste — Genera sezione copia-incolla per Webflow Designer

Genera un file HTML interattivo in `webflow-paste/` che permette di copiare una sezione e incollarla direttamente nel canvas di Webflow Designer (Cmd+V), usando il formato `@webflow/XscpData`.

## Input

L'utente descrive la sezione da creare: struttura HTML, stili, testi, responsive. Oppure indica un componente React esistente nel progetto da convertire.

## Formato @webflow/XscpData

Il JSON deve rispettare ESATTAMENTE questa struttura:

```json
{
  "type": "@webflow/XscpData",
  "payload": {
    "nodes": [],
    "styles": [],
    "assets": [],
    "ix1": [],
    "ix2": { "interactions": [], "events": [], "actionLists": [] }
  },
  "meta": {
    "unlinkedSymbolCount": 0,
    "droppedLinks": 0,
    "dynBindRemovedCount": 0,
    "dynListBindRemovedCount": 0,
    "paginationRemovedCount": 0
  }
}
```

### Nodi (nodes)

Array piatto — la gerarchia è definita tramite `children` (array di ID). Il primo nodo è il root.

**Nodo standard (non-testo):**
```json
{
  "_id": "uuid-v4-format",
  "tag": "div",
  "classes": ["style-uuid-ref"],
  "children": ["child-uuid-1", "child-uuid-2"],
  "type": "Block",
  "data": { "tag": "div", "text": false }
}
```

**Nodo testo (foglia):**
Il testo NON va nel parent. È un nodo figlio separato:
```json
{
  "_id": "uuid-for-text",
  "text": true,
  "v": "Il testo qui"
}
```
Il parent che contiene testo deve avere `"data": {"tag": "h2", "text": true}` (nota: `text: true` nel data del parent).

### Tipi di nodo (`type`)

| type | tag | Uso |
|---|---|---|
| `Block` | div, section, header, footer, nav, span | Container generico. `data.tag` specifica il tag HTML |
| `Heading` | h1-h6 | Titolo. `data.tag` = "h2" etc. |
| `Paragraph` | p | Paragrafo |
| `Link` | a | Link. `data.link.url`, `data.link.target` |
| `Image` | img | Immagine. `data.attr.src`, `data.attr.alt`, `data.attr.loading` |
| `Section` | section | Section-level element |
| `HtmlEmbed` | div | Embed HTML custom |
| `FormWrapper` | div | Form container |
| `FormForm` | form | Form element |
| `FormTextInput` | input | Input text |
| `FormTextarea` | textarea | Textarea |
| `FormSelect` | select | Select dropdown |
| `FormButton` | input | Submit button |
| `FormBlockLabel` | label | Label |
| `FormCheckboxInput` | input | Checkbox |

### Stili (styles)

```json
{
  "_id": "uuid-style",
  "fake": false,
  "type": "class",
  "name": "nome-classe-webflow",
  "namespace": "",
  "comb": "",
  "styleLess": "display: flex; padding-top: 100px;",
  "variants": {},
  "children": [],
  "selector": null
}
```

**Regole `styleLess`:**
- Proprietà CSS come stringa, separate da punto e virgola
- Colori SEMPRE in `hsla()`: es. `hsla(48, 100%, 52.16%, 1)` per giallo #FFD60A
- MAI usare `var()`, shorthand, o hex
- Padding/margin/border-radius: SEMPRE le 4 proprietà separate (`padding-top`, `padding-right`, `padding-bottom`, `padding-left`)
- Border: proprietà individuali (`border-top-width`, `border-top-style`, `border-top-color`, etc.)
- `gap` NON supportato — usare `grid-column-gap`/`grid-row-gap` per grid, o `margin` per flex

**Combo classes:** `"comb": "&"` per classi combo. Il parent le lista in `"children": ["combo-id"]`.

**Responsive variants:**
```json
"variants": {
  "medium": { "styleLess": "padding-top: 4rem;" },
  "small": { "styleLess": "flex-direction: column;" },
  "tiny": { "styleLess": "padding-top: 1rem;" }
}
```

Breakpoints: `medium` (tablet 768-991px), `small` (mobile landscape 480-767px), `tiny` (mobile portrait <479px).

**Pseudo-stati:** `main_hover`, `main_focus`, `main_placeholder`, `medium_hover`, etc.

### ID

Usare formato UUID v4: `"xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"`. Generare ID unici per ogni nodo e stile. Pattern consigliato per leggibilità: `"rd-{sezione}-n{numero}"` per nodi, `"rd-{sezione}-s{numero}"` per stili — MA in formato UUID-like (almeno 8-4-4-4-12 caratteri con trattini).

### Assets

Per immagini, usare placeholder URL. L'utente sostituirà nel Designer:
```json
{
  "cdnUrl": "https://uploads-ssl.webflow.com/placeholder.jpg",
  "_id": "asset-uuid",
  "fileName": "placeholder.jpg",
  "fileSize": 0,
  "mimeType": "image/jpeg",
  "width": 800,
  "height": 600
}
```

## File HTML Output

Creare un file HTML in `webflow-paste/` con:

1. **Pagina dark** (#111 bg, testo bianco)
2. **Sezioni** con titolo, descrizione e bottone "Copia" giallo
3. **Il JSON** come variabile JavaScript
4. **Funzione copia** che scrive il JSON nella clipboard come `application/json`:

```javascript
function copyJSON(varName, btn) {
  var data = JSON.stringify(window[varName]);
  var originalText = btn.textContent;
  var trigger = document.createElement('div');
  trigger.contentEditable = true;
  trigger.style.position = 'fixed';
  trigger.style.left = '-9999px';
  document.body.appendChild(trigger);
  trigger.focus();
  trigger.addEventListener('copy', function(e) {
    e.clipboardData.setData('application/json', data);
    e.clipboardData.setData('text/plain', data);
    e.preventDefault();
  });
  document.execCommand('copy');
  document.body.removeChild(trigger);
  btn.textContent = 'Copiato!';
  btn.classList.add('copied');
  setTimeout(function() { btn.textContent = originalText; btn.classList.remove('copied'); }, 2000);
}
```

5. **Sezione embed** (opzionale) con textarea per CSS/JS animazioni da incollare in un blocco Embed di Webflow

## Design Tokens REACTIVEDOTS

```
Nero #080809 → hsla(240, 5.88%, 3.33%, 1)
Void #111113 → hsla(240, 7.89%, 7.06%, 1)
Space #1A1A1D → hsla(240, 5.41%, 10.59%, 1)
Graphite #26262A → hsla(240, 4.00%, 15.69%, 1)
Steel #3A3A3E → hsla(240, 2.56%, 23.53%, 1)
Silver #8C8C92 → hsla(240, 1.95%, 56.08%, 1)
White #F5F5F7 → hsla(240, 14.29%, 96.47%, 1)
Yellow #FFD60A → hsla(48, 100.00%, 52.16%, 1)

Font display: Big Shoulders Display, sans-serif
Font text: Big Shoulders Text, sans-serif
Font body: Barlow, sans-serif
Font label: Barlow Condensed, sans-serif
```

## Procedura

1. Leggi il componente React + CSS Module sorgente (se indicato)
2. Converti la struttura JSX in nodi @webflow/XscpData
3. Converti gli stili CSS Module in `styleLess` format
4. Genera UUID unici per ogni nodo e stile
5. Dividi in parti gestibili se la sezione è complessa (header, body, embed)
6. Crea il file HTML con i bottoni copia
7. Verifica che il JSON sia valido (NESSUN commento JS dentro gli oggetti JSON!)
8. Testa mentalmente: ogni `children` ID deve esistere nei nodes, ogni `classes` ID deve esistere negli styles

## Checklist Validazione

- [ ] Nessun commento `/* */` dentro gli oggetti JSON
- [ ] Tutti i children ID referenziati esistono nel nodes array
- [ ] Tutti i classes ID referenziati esistono nello styles array
- [ ] Il testo è in nodi separati con `"text": true, "v": "..."`
- [ ] Colori in hsla(), nessun hex o var()
- [ ] Nessun shorthand CSS (padding, margin, border-radius splittati)
- [ ] `data.tag` presente su ogni nodo non-testo
- [ ] Primo nodo dell'array è il root element
- [ ] `"comb": ""` per classi base, `"comb": "&"` per combo
