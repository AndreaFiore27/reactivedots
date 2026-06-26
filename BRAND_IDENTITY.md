# REACTIVEDOTS — Brand Identity & Style Guide

Documento di riferimento per presentazioni, company profile, brand identity deck e proposte commerciali.
Basato sul sistema di design del sito reactivedots.com.

---

## 1. BRAND ESSENCE

**Nome:** REACTIVEDOTS
**Tagline interna:** *The Making Studio*
**Categoria:** Casa di produzione creativa (parte dell'universo Simpol.)
**Posizionamento:** Premium creative production house — non "studio creativo".
**Missione:** Trasformare idee in contenuti in movimento. Ogni progetto converge verso un obiettivo: far succedere le cose.

### Brand Voice
- **Direct.** Mai brutale.
- **Bold with purpose.** Audace, ma con intenzione.
- **Always in motion.** Il brand non sta mai fermo — nei visual, nel tono, nei progetti.
- **Lingua:** copy in **italiano**, titoli e headline di sezione in **inglese**.

### Brand Signature
- Il **REC dot**: pallino giallo pulsante (#FFD60A) — firma visiva del marchio. Presente nel logo, nelle headline di sezione, nelle animazioni. Richiama il pulsante REC di una videocamera: "stiamo girando".
- Atmosfera **dark-cinematic**: nero come default, giallo come unico accento.

---

## 2. PALETTE COLORI

### Colori primari (backgrounds)
| Token        | HEX       | Uso                                    |
|--------------|-----------|----------------------------------------|
| `--black`    | `#080809` | Background primario, dominante         |
| `--void`     | `#111113` | Background alternato di sezione        |
| `--space`    | `#1A1A1D` | Card, superfici sollevate              |
| `--graphite` | `#26262A` | Elementi UI, contenitori               |

### Bordi & UI
| Token      | HEX       | Uso                                    |
|------------|-----------|----------------------------------------|
| `--steel`  | `#3A3A3E` | Bordi, divisori, linee sottili         |

### Gerarchia testo
| Token      | HEX       | Uso                                    |
|------------|-----------|----------------------------------------|
| `--silver` | `#8C8C92` | Testo secondario, label, metadata      |
| `--pearl`  | `#C8C8CC` | Sottotitoli, testo ridotto             |
| `--fog`    | `#E8E8ED` | Testo su background chiari             |
| `--white`  | `#F5F5F7` | Testo primario — **mai puro `#FFFFFF`** |

### Accento — uno solo
| Token         | HEX / RGBA                  | Uso                                |
|---------------|-----------------------------|------------------------------------|
| `--yellow`    | `#FFD60A`                   | REC dot, CTA, highlight, accenti   |
| `--yellow-lo` | `rgba(255, 214, 10, 0.08)`  | Glow soft, wash di sfondo          |
| `--yellow-mid`| `rgba(255, 214, 10, 0.25)`  | Glow medio, shadow pulsante        |

### Gradienti
- **Gradient Primary:** `linear-gradient(135deg, #FFD60A 0%, #FFB800 100%)` — per CTA speciali, highlight.
- **Gradient Dark:** `linear-gradient(180deg, #111113 0%, #080809 100%)` — transizioni di sezione.

### Regole d'uso del colore
- Il **nero domina**: ~80% della superficie visiva.
- Il **giallo è raro e prezioso**: usarlo solo per accenti, CTA, REC dot. **Mai** come background pieno (eccezione: CTA banner finale).
- I background **non sono mai piatti**: sempre arricchiti con gradienti radiali, grana (noise), vignette morbide.
- **Bianco puro `#FFFFFF` vietato**: usare sempre `--white` (#F5F5F7) per evitare stridore.

---

## 3. TIPOGRAFIA

Sistema a 4 font, tutti da **Google Fonts**. Vietati Inter, Roboto, Arial, system fonts.

### Famiglie
| Famiglia                | Pesi     | Uso                                                    |
|-------------------------|----------|--------------------------------------------------------|
| **Big Shoulders Display** | 700–900 | Logo, H1, headline campagne, numeri giganti           |
| **Big Shoulders Text**    | 400–600 | Sottotitoli, CTA, UI text, label di bottoni           |
| **Barlow**                | 300–500 | Body copy, descrizioni, paragrafi                     |
| **Barlow Condensed**      | 300–700 | Label, metadata, credits, tag di sezione              |

### Regole di impostazione
- **Big Shoulders Display** → `text-transform: uppercase`, `letter-spacing: 0.01em`, `line-height: 0.84–0.88` (compressed, cinematic).
- **Big Shoulders Text** → uppercase per CTA, mixed-case per subheading; `letter-spacing: 0.08–0.12em` sui bottoni.
- **Barlow** → sentence-case, `line-height: 1.5–1.7`, peso 300 di default per corpo testo.
- **Barlow Condensed** → **sempre uppercase**, `letter-spacing: 0.20–0.28em`, dimensione **9–11px**. Usato per tag tipo `[ PORTFOLIO ]`, `[ 01 / SERVICES ]`.

### Scala tipografica (dal sito)
| Livello   | Dimensione                          |
|-----------|-------------------------------------|
| H1        | `clamp(64px, 12vw, 160px)`          |
| H2        | `clamp(48px, 7vw, 96px)`            |
| Body      | `15px`                              |
| Tag/Label | `10px` (con tracking esteso)        |

### Sistema H1 cinematografico
Le H1 sono compresse, uppercase, line-height quasi chiusa (0.84). Possono spezzarsi su più righe con parole chiave evidenziate in giallo. Usare **Big Shoulders Display 900** per il massimo impatto.

---

## 4. LOGO

- **Logo principale:** `REACTIVEDOTS` in Big Shoulders Display 900, uppercase, con REC dot giallo pulsante accanto.
- **Dot position:** in linea con la baseline del testo, diametro ≈ 0.6× altezza della x-height.
- **Clear space:** almeno 1× altezza del logo su ogni lato.
- **Versioni:**
  - Full color: testo `#F5F5F7` + dot `#FFD60A` su nero.
  - Mono light: tutto `#F5F5F7`.
  - Mono dark: tutto `#080809`.
- **Vietato:** ruotare, distorcere, cambiare font, usare il dot in un colore diverso dal giallo.

---

## 5. ICONOGRAFIA

- **Libreria:** Lucide React (stile outline, stroke 1.5–2px).
- **Stile:** lineare, geometrico, mai pieno. Peso coerente con il testo accanto.
- **Colore:** stesso colore del testo che accompagnano, oppure giallo per icone enfatizzate.
- **Dimensioni standard:** 16px (inline), 20px (UI), 24px (feature), 32–48px (hero).

---

## 6. LAYOUT & GRIGLIA

- **Container max-width:** `1300px`, centrato.
- **Container padding:** `56px` desktop · `40px` tablet · `24px` mobile.
- **Section padding verticale:** `100px` desktop · `80px` tablet · `72px` mobile.
- **Border-radius globale:** `0px`. **Tutto è squadrato.** Niente angoli arrotondati — è una scelta stilistica forte (cinematic, editorial, brutalista).
- **Nav height:** 88px full → 64px compact on scroll.

### Principi di composizione
- Griglie asimmetriche, spazi negativi ampi.
- Allineamenti forti a sinistra o giustificati full-width.
- Tag di sezione (`[ SERVICES ]`) sempre sopra la H2 come "etichetta editoriale".
- Numeri grandi (01, 02, 03) come ancore visive nei processi e negli elenchi.

---

## 7. STILE FOTOGRAFICO & MOODBOARD

- **Atmosfera:** cinematic, dark, ad alto contrasto. Luci dure, ombre profonde.
- **Trattamento immagini:** leggero desaturazione + grana. Preferire toni freddi su dominante nera.
- **Soggetti:** dietro le quinte, set, monitor, attrezzatura, mani al lavoro — il "making of" è il brand.
- **Overlay:** sempre ammesso un velo scuro (`rgba(8,8,9,0.5)`) per leggibilità del testo sopra foto.
- **Placeholder:** mai `<img>` rotti — usare div con gradient CSS + label testuale.

---

## 8. MOTION & INTERAZIONE

- **REC dot pulse:** animazione infinita 2s, scala + glow gialla che si espande e svanisce.
- **Scroll reveal:** opacity 0→1 + `translateY(32px)→0`, easing `cubic-bezier(0.16, 1, 0.3, 1)`, durata 0.8–0.9s.
- **Hover bottoni:** `translateY(-2px) scale(1.02)` + glow giallo soft.
- **Glass nav:** trasparente all'inizio → `backdrop-filter: blur(20px)` dopo scroll.
- **Custom cursor:** pallino giallo con lerp, solo desktop ≥768px.
- **Transizioni standard:**
  - Fast: `0.2s ease`
  - Base: `0.3s cubic-bezier(0.16, 1, 0.3, 1)`
  - Slow: `0.8s cubic-bezier(0.16, 1, 0.3, 1)`

### Easing signature
`cubic-bezier(0.16, 1, 0.3, 1)` — è l'easing "firma" del brand. Usarlo ovunque per coerenza percettiva.

---

## 9. GLASS & EFFETTI PREMIUM

- **Glass background:** `rgba(255,255,255,0.03)` + `backdrop-filter: blur(20px)`.
- **Glass border:** `rgba(255,255,255,0.06)` · bright variant `rgba(255,255,255,0.12)`.
- **Glow giallo:** `box-shadow: 0 0 24px rgba(255,214,10,0.3)` per hover CTA.
- **Vignette di sezione:** radiali scuri agli angoli per focalizzare il centro.

---

## 10. COMPONENTI CHIAVE

### Bottoni
- **Primary:** background `#FFD60A`, testo `#080809`, uppercase, Big Shoulders Display 900, tracking 0.12em, padding `14px 28px`, border-radius 0.
- **Secondary:** transparent, border `1px solid #3A3A3E`, testo `#F5F5F7` → hover border giallo.
- **Dark:** background nero, testo giallo (per CTA inversi su background chiari).

### Tag di sezione
`[ SERVICES ]` · Barlow Condensed 500, uppercase, 10px, tracking 0.24em, colore `--silver` o `--yellow`, preceduto e seguito da una piccola linea o parentesi quadra.

### Card
- Background `--space` (#1A1A1D), border `1px solid --steel`, border-radius 0.
- Hover: border diventa `--yellow`, leggero translateY(-4px), glow soft.

---

## 11. APPLICAZIONE A PRESENTAZIONI

Per slide, company profile e proposte commerciali, applicare queste regole:

### Layout slide
- **Formato:** 16:9 preferito · 1920×1080px.
- **Background dominante:** `#080809` (nero brand).
- **Margini interni:** 80–120px.
- **Griglia:** 12 colonne, gutter 24px.

### Gerarchia slide
1. **Tag sezione** (Barlow Condensed 10px, silver, uppercase, tracking 0.24em).
2. **Titolo slide** (Big Shoulders Display 700–900, uppercase, 80–120px, line-height 0.88).
3. **Sottotitolo** (Big Shoulders Text 500, 24–32px, mixed-case).
4. **Body** (Barlow 300, 16–18px, line-height 1.6, max 60ch).
5. **Footer** (Barlow Condensed 9px, silver, numero slide + nome progetto).

### Regole presentazione
- **Una sola idea per slide.**
- **Un solo accento giallo per slide** (massimo 2 se parola chiave).
- **Spazi bianchi (neri) ampi** — non riempire.
- **Numerazione slide:** `01 / 24` in Barlow Condensed in basso a destra.
- **REC dot giallo** in alto a sinistra come firma su ogni slide.
- **Immagini full-bleed** ammesse con overlay scuro 40–60% per leggibilità.
- **Niente drop shadow**, niente gradient sui testi, niente bordi arrotondati.

### Slide tipo
- **Cover:** titolo H1 gigante, REC dot pulsante, tag `[ COMPANY PROFILE / 2026 ]` sopra.
- **Divider di sezione:** numero gigante (01, 02…) in giallo + titolo sezione.
- **Content:** griglia 2 colonne, testo a sinistra, visual/numero a destra.
- **Stat:** un numero enorme in Big Shoulders Display 900 (es. "120+") + caption sotto.
- **Quote:** testo in Barlow Italic 300, 32–40px, virgolette gialle sovradimensionate.
- **Closing:** CTA "Let's make it." in giallo, contatti in Barlow Condensed.

---

## 12. DO & DON'T

### DO
- Usare **solo** i token di colore definiti.
- Mantenere il **giallo raro**.
- **Uppercase compresso** per headline.
- **Border-radius 0** ovunque.
- **Spazi negativi** generosi.
- **Italiano** nel body, **inglese** nei titoli.

### DON'T
- Niente `#FFFFFF` puro.
- Niente Tailwind, niente CSS framework esterni.
- Niente font diversi dai 4 ufficiali.
- Niente angoli arrotondati.
- Niente drop shadow pesanti (solo glow sottili).
- Niente giallo come background pieno (tranne CTA finale).
- Niente emoji nei materiali ufficiali.
- Mai chiamarci "studio creativo" — siamo **casa di produzione**.

---

## 13. RIFERIMENTI RAPIDI

```
PRIMARY BG    #080809
ACCENT        #FFD60A
TEXT          #F5F5F7
MUTED         #8C8C92

DISPLAY       Big Shoulders Display 900 UPPERCASE
BODY          Barlow 300
LABEL         Barlow Condensed 500 UPPERCASE 10px

EASING        cubic-bezier(0.16, 1, 0.3, 1)
RADIUS        0
```

---

*Documento vivente. Ogni nuovo materiale deve rispettare questa identità — è ciò che rende REACTIVEDOTS riconoscibile al primo sguardo.*
