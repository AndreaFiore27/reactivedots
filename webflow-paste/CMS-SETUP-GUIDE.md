# REACTIVEDOTS — Setup CMS Webflow

Guida step-by-step per creare le 2 nuove collection (`Clients`, `Services`) e
collegare home + service detail page al CMS.

---

## 📋 Ordine di lavoro

1. ✅ **Crea Collection `Clients`** (pochi campi, fast)
2. ✅ **Importa CSV `clients-import.csv`** (25 clienti già pronti)
3. ✅ **Carica i 25 logo** uno per uno nei rispettivi item
4. ✅ **Crea Collection `Services`** (~60 campi, prendi il caffè)
5. ✅ **Importa CSV `services-import.csv`** (8 servizi pronti)
6. ✅ **Per ogni servizio**: collega 6 referenze a Clients + 4 referenze a Projects + cover image + showreel URL
7. ✅ **Crea Template Page** `/servizi/[slug]` con i bindings
8. ✅ **Aggiorna home Services Grid** sostituendo l'array statico con Collection List Services
9. ✅ **Aggiorna home TrustBar** sostituendo array statico con Collection List Clients

---

## 🗂️ Collection 1 — `Clients`

Vai in **CMS → New Collection** → Nome: `Clients`

### Campi da creare

| Campo | Slug | Tipo | Required | Note |
|---|---|---|---|---|
| Name | `name` | Plain text | ✓ | (auto-creato) |
| Slug | `slug` | Slug | ✓ | (auto-creato) |
| Logo | `logo` | Image | ✓ | PNG/SVG con sfondo trasparente |
| Display Order | `display-order` | Number | ✓ | per ordinare nel marquee |
| Is Featured On Home | `is-featured-on-home` | Switch | – | mostra in TrustBar marquee home |
| Industry | `industry` | Option (Food & Beverage, Sport, Automotive, Fashion & Sport, Music & Cultural, Lifestyle, Tech, Education, Public Sector, Garden, Cultural, Real Estate, Furniture, Industrial) | – | per filtri futuri |
| Website URL | `website-url` | Link | – | opzionale |

### Import

Vai in **Settings collection → Import** e carica `clients-import.csv`.

### Carica i loghi

Per ogni client item caricato, apri e:
1. Trascina il logo (PNG/SVG/WEBP) nel campo `logo`
2. Salva
3. Tutti i loghi sono in `src/assets/clients/` del repo React

⚠️ **IMPORTANTE**: usa loghi con sfondo trasparente. Webflow li renderizzerà sul background del sito. Il filtro CSS `grayscale + brightness` li uniforma a runtime.

---

## 🗂️ Collection 2 — `Services`

Vai in **CMS → New Collection** → Nome: `Services`

⚠️ **Crea TUTTI i campi sotto in ordine. Sono ~60 campi. Prenditi 30 minuti.**

### Sezione 1 — Identificativi & Hero (8 campi)

| Campo | Slug | Tipo | Required | Note |
|---|---|---|---|---|
| Name | `name` | Plain text | ✓ | "Commercials & Campaign Films" |
| Slug | `slug` | Slug | ✓ | auto |
| Tagline | `tagline` | Plain text (max 100) | ✓ | "Cinematic storytelling, end-to-end." |
| Short Description | `short-description` | Plain text (max 200) | ✓ | per la card home |
| Cover Image | `cover-image` | Image | ✓ | hero bg full-width 16:9 |
| Card Image | `card-image` | Image | ✓ | thumbnail home grid 16:9 |
| Showreel URL | `showreel-url` | Plain text | – | URL embed YouTube/Vimeo |
| Display Order | `display-order` | Number | ✓ | 1-8 ordina home grid |

### Sezione 2 — Approccio (1 campo)

| Campo | Slug | Tipo | Required |
|---|---|---|---|
| Approach Text | `approach-text` | Rich text | ✓ |

### Sezione 3 — What We Offer (6 campi fissi)

| Campo | Slug | Tipo | Required |
|---|---|---|---|
| Offer 1 | `offer-1` | Plain text | ✓ |
| Offer 2 | `offer-2` | Plain text | ✓ |
| Offer 3 | `offer-3` | Plain text | ✓ |
| Offer 4 | `offer-4` | Plain text | ✓ |
| Offer 5 | `offer-5` | Plain text | ✓ |
| Offer 6 | `offer-6` | Plain text | ✓ |

### Sezione 4 — Ideal For (4 campi fissi)

| Campo | Slug | Tipo | Required |
|---|---|---|---|
| Ideal 1 | `ideal-1` | Plain text | ✓ |
| Ideal 2 | `ideal-2` | Plain text | ✓ |
| Ideal 3 | `ideal-3` | Plain text | ✓ |
| Ideal 4 | `ideal-4` | Plain text | ✓ |

### Sezione 5 — Process (8 campi: 4 step × 2)

| Campo | Slug | Tipo | Required |
|---|---|---|---|
| Process 1 Title | `process-1-title` | Plain text | ✓ |
| Process 1 Desc | `process-1-desc` | Plain text (max 160) | ✓ |
| Process 2 Title | `process-2-title` | Plain text | ✓ |
| Process 2 Desc | `process-2-desc` | Plain text | ✓ |
| Process 3 Title | `process-3-title` | Plain text | ✓ |
| Process 3 Desc | `process-3-desc` | Plain text | ✓ |
| Process 4 Title | `process-4-title` | Plain text | ✓ |
| Process 4 Desc | `process-4-desc` | Plain text | ✓ |

### Sezione 6 — FAQ (8 campi: 4 Q&A)

| Campo | Slug | Tipo | Required |
|---|---|---|---|
| FAQ 1 Question | `faq-1-question` | Plain text | ✓ |
| FAQ 1 Answer | `faq-1-answer` | Plain text (max 320) | ✓ |
| FAQ 2 Question | `faq-2-question` | Plain text | ✓ |
| FAQ 2 Answer | `faq-2-answer` | Plain text | ✓ |
| FAQ 3 Question | `faq-3-question` | Plain text | ✓ |
| FAQ 3 Answer | `faq-3-answer` | Plain text | ✓ |
| FAQ 4 Question | `faq-4-question` | Plain text | ✓ |
| FAQ 4 Answer | `faq-4-answer` | Plain text | ✓ |

### Sezione 7 — CTA Finale (3 campi)

| Campo | Slug | Tipo | Required |
|---|---|---|---|
| CTA Title | `cta-title` | Plain text | ✓ |
| CTA Text | `cta-text` | Plain text (max 200) | ✓ |
| CTA Button Label | `cta-button-label` | Plain text | ✓ |

### Sezione 8 — Reference (2 campi multi-ref)

| Campo | Slug | Tipo | Note |
|---|---|---|---|
| Featured Clients | `featured-clients` | **Multi-Reference → Clients** | **MAX 6** ⚠️ |
| Related Projects | `related-projects` | **Multi-Reference → Projects** | **MAX 4** ⚠️ |

### Sezione 9 — Display & SEO (3 campi)

| Campo | Slug | Tipo |
|---|---|---|
| Is Active | `is-active` | Switch (default true) |
| Meta Title | `meta-title` | Plain text |
| Meta Description | `meta-description` | Plain text (max 160) |

---

## 🗂️ Note sulle Stats

Le stats `200+ Progetti / 50+ Brand / 8 Anni` sono **uguali per tutti gli 8 servizi**, quindi NON serve metterle in CMS. Le hardcoderemo direttamente nel template Webflow (3 div statici).

Se in futuro vorrai stats diverse per servizio, basterà aggiungere 6 campi:
`stat-1-value`, `stat-1-label`, `stat-2-value`, `stat-2-label`, `stat-3-value`, `stat-3-label`.

---

## 🎬 Step finali dopo aver creato la Collection Services

1. **Importa il CSV** `services-import.csv` → 8 entry create con tutti i campi popolati
2. **Per ogni servizio** apri l'item e:
   - Carica `cover-image` (preferibilmente cover hi-res 1920×1080)
   - Carica `card-image` (può essere uguale al cover, o thumbnail dedicata)
   - Seleziona **6 Featured Clients** dal dropdown Multi-Reference
   - Seleziona **4 Related Projects** dal dropdown Multi-Reference (manualmente curati)
3. **Salva e pubblica**

---

## 📄 Template Page Webflow

Crea una **CMS Page** collegata alla collection Services con URL pattern `/servizi/[slug]`.

Per ogni elemento del design, binda al campo CMS corrispondente. Lo schema sopra mappa 1:1 ogni elemento del componente React `ServiceDetailPage.jsx`.

Per la sezione **Featured Clients** (la grid trust) usa un **Collection List nidificato** legato a `featured-clients` (multi-ref dell'item corrente).

Per la sezione **Related Projects** usa un **Collection List nidificato** legato a `related-projects` (multi-ref dell'item corrente), e binda ogni card ai campi standard di Projects.

---

## 🏠 Aggiornamento Home

### Services Grid (le card "What We Do")

Sostituisci l'array statico (6-8 card hardcoded) con un **Collection List** legato a Services:
- Filter: `is-active = true`
- Sort: `display-order` ascending
- Limit: 8

Bind ogni card:
- Image → `card-image`
- Title → `name`
- Description → `short-description`
- Link → current item (Webflow lo gestisce automaticamente con il template `/servizi/[slug]`)

### TrustBar Marquee

Sostituisci l'array `LOGOS` con un **Collection List** legato a Clients:
- Filter: `is-featured-on-home = true`
- Sort: `display-order` ascending
- Limit: 25

Bind logo image al campo `logo`. Il marquee CSS continua a funzionare come prima.

---

## ✅ Checklist finale

- [ ] Collection `Clients` creata
- [ ] CSV `clients-import.csv` importato
- [ ] 25 loghi caricati
- [ ] Collection `Services` creata con tutti i campi
- [ ] CSV `services-import.csv` importato
- [ ] Cover/card images caricate per gli 8 servizi
- [ ] Multi-Reference Clients e Projects collegate per ogni servizio
- [ ] Template Page `/servizi/[slug]` creata con tutti i bindings
- [ ] Home Services Grid bindata a Collection List Services
- [ ] Home TrustBar bindata a Collection List Clients
- [ ] Test su tutti gli 8 servizi: animazioni, related, clients, responsive
- [ ] Pubblicazione
