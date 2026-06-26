"""
REACTIVEDOTS — Company Profile generator.
Produces a 16:9 .pptx following BRAND_IDENTITY.md.
"""
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN

# ---------- BRAND TOKENS ----------
BLACK    = RGBColor(0x08, 0x08, 0x09)
VOID     = RGBColor(0x11, 0x11, 0x13)
SPACE    = RGBColor(0x1A, 0x1A, 0x1D)
GRAPHITE = RGBColor(0x26, 0x26, 0x2A)
STEEL    = RGBColor(0x3A, 0x3A, 0x3E)
SILVER   = RGBColor(0x8C, 0x8C, 0x92)
PEARL    = RGBColor(0xC8, 0xC8, 0xCC)
FOG      = RGBColor(0xE8, 0xE8, 0xED)
WHITE    = RGBColor(0xF5, 0xF5, 0xF7)
YELLOW   = RGBColor(0xFF, 0xD6, 0x0A)

FONT_DISPLAY = "Big Shoulders Display"
FONT_TEXT    = "Big Shoulders Text"
FONT_BODY    = "Barlow"
FONT_LABEL   = "Barlow Condensed"

# ---------- PRES SETUP (16:9, 1920x1080 px) ----------
prs = Presentation()
prs.slide_width  = Inches(13.333)
prs.slide_height = Inches(7.5)
SW, SH = prs.slide_width, prs.slide_height
BLANK = prs.slide_layouts[6]

# ---------- HELPERS ----------
def add_bg(slide, color=BLACK):
    bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, SW, SH)
    bg.line.fill.background()
    bg.fill.solid()
    bg.fill.fore_color.rgb = color
    bg.shadow.inherit = False
    return bg

def add_text(slide, left, top, width, height, text,
             font=FONT_BODY, size=16, bold=False, color=WHITE,
             align=PP_ALIGN.LEFT, tracking=0, upper=False, italic=False,
             line_spacing=1.2):
    tb = slide.shapes.add_textbox(left, top, width, height)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = 0
    tf.margin_top = tf.margin_bottom = 0
    p = tf.paragraphs[0]
    p.alignment = align
    p.line_spacing = line_spacing
    r = p.add_run()
    r.text = text.upper() if upper else text
    f = r.font
    f.name = font
    f.size = Pt(size)
    f.bold = bold
    f.italic = italic
    f.color.rgb = color
    # Letter spacing via XML (spc is in 1/100 pt)
    if tracking:
        rPr = r._r.get_or_add_rPr()
        rPr.set('spc', str(int(tracking * 100)))
    return tb

def add_rect(slide, left, top, width, height, color, line=False):
    s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    s.fill.solid()
    s.fill.fore_color.rgb = color
    if line:
        s.line.color.rgb = STEEL
        s.line.width = Pt(0.75)
    else:
        s.line.fill.background()
    return s

def add_dot(slide, left, top, size=Inches(0.18), color=YELLOW):
    d = slide.shapes.add_shape(MSO_SHAPE.OVAL, left, top, size, size)
    d.fill.solid()
    d.fill.fore_color.rgb = color
    d.line.fill.background()
    return d

def add_line(slide, x1, y1, x2, y2, color=STEEL, weight=0.75):
    l = slide.shapes.add_connector(1, x1, y1, x2, y2)
    l.line.color.rgb = color
    l.line.width = Pt(weight)
    return l

# Brand frame: REC dot top-left + small wordmark + slide number bottom-right
def brand_frame(slide, slide_num, total, section_tag=None):
    # REC dot
    add_dot(slide, Inches(0.5), Inches(0.5))
    add_text(slide, Inches(0.78), Inches(0.42), Inches(5), Inches(0.3),
             "REACTIVEDOTS", font=FONT_DISPLAY, size=11, bold=True,
             color=WHITE, tracking=0.15, upper=True)
    # Optional section tag top-right
    if section_tag:
        add_text(slide, Inches(8.5), Inches(0.45), Inches(4.5), Inches(0.3),
                 f"[ {section_tag} ]", font=FONT_LABEL, size=9,
                 color=SILVER, tracking=0.28, upper=True, align=PP_ALIGN.RIGHT)
    # Slide number bottom-right
    add_text(slide, Inches(11.5), Inches(7.05), Inches(1.5), Inches(0.3),
             f"{slide_num:02d} / {total:02d}", font=FONT_LABEL, size=9,
             color=SILVER, tracking=0.24, upper=True, align=PP_ALIGN.RIGHT)
    # Footer left
    add_text(slide, Inches(0.5), Inches(7.05), Inches(6), Inches(0.3),
             "COMPANY PROFILE / 2026", font=FONT_LABEL, size=9,
             color=SILVER, tracking=0.24, upper=True)
    # Thin top divider
    add_line(slide, Inches(0.5), Inches(0.95), Inches(12.83), Inches(0.95), STEEL, 0.5)
    # Thin bottom divider
    add_line(slide, Inches(0.5), Inches(7.0), Inches(12.83), Inches(7.0), STEEL, 0.5)

TOTAL = 13  # will update below if needed

# ============================================================
# SLIDE 1 — COVER
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)

# Oversized faded backdrop number
add_text(s, Inches(7.5), Inches(0.6), Inches(6), Inches(7),
         "01", font=FONT_DISPLAY, size=520, bold=True,
         color=RGBColor(0x16, 0x16, 0x19), align=PP_ALIGN.RIGHT, line_spacing=0.85)

# Tag
add_text(s, Inches(0.8), Inches(1.2), Inches(8), Inches(0.4),
         "[ COMPANY PROFILE / 2026 ]", font=FONT_LABEL, size=11,
         color=YELLOW, tracking=0.28, upper=True)

# REC dot + wordmark
add_dot(s, Inches(0.8), Inches(1.85), size=Inches(0.22))
add_text(s, Inches(1.15), Inches(1.76), Inches(6), Inches(0.4),
         "REACTIVEDOTS", font=FONT_DISPLAY, size=14, bold=True,
         color=WHITE, tracking=0.18, upper=True)

# Massive H1
add_text(s, Inches(0.8), Inches(2.6), Inches(12), Inches(1.6),
         "THE MAKING", font=FONT_DISPLAY, size=150, bold=True,
         color=WHITE, upper=True, line_spacing=0.85)
add_text(s, Inches(0.8), Inches(3.9), Inches(12), Inches(1.6),
         "STUDIO.", font=FONT_DISPLAY, size=150, bold=True,
         color=YELLOW, upper=True, line_spacing=0.85)

# Subline
add_text(s, Inches(0.8), Inches(5.7), Inches(10), Inches(0.5),
         "Casa di produzione creativa. Trasformiamo idee in contenuti in movimento.",
         font=FONT_BODY, size=16, color=PEARL, italic=False)

# Footer
add_text(s, Inches(0.5), Inches(7.05), Inches(6), Inches(0.3),
         "REACTIVEDOTS / PART OF THE SIMPOL. UNIVERSE",
         font=FONT_LABEL, size=9, color=SILVER, tracking=0.24, upper=True)
add_text(s, Inches(11.5), Inches(7.05), Inches(1.5), Inches(0.3),
         "01 / 13", font=FONT_LABEL, size=9, color=SILVER,
         tracking=0.24, upper=True, align=PP_ALIGN.RIGHT)
add_line(s, Inches(0.5), Inches(7.0), Inches(12.83), Inches(7.0), STEEL, 0.5)

# ============================================================
# SLIDE 2 — INDEX
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 2, 13, "INDEX")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "01 / INDEX", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)

add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "WHAT'S INSIDE.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

index_items = [
    ("02", "WHO WE ARE",       "Identità, visione, universo Simpol."),
    ("03", "WHAT WE DO",       "Servizi e aree di intervento."),
    ("04", "OUR APPROACH",     "Metodo e processo produttivo."),
    ("05", "SELECTED WORK",    "Portfolio e case study."),
    ("06", "NUMBERS",          "Cifre, risultati, trust."),
    ("07", "LET'S MAKE IT.",   "Contatti e next steps."),
]
top = Inches(3.6)
for i, (num, title, desc) in enumerate(index_items):
    y = top + Inches(i * 0.52)
    add_text(s, Inches(0.8), y, Inches(0.8), Inches(0.5), num,
             font=FONT_LABEL, size=11, color=SILVER, tracking=0.24, upper=True)
    add_text(s, Inches(1.6), y, Inches(4.5), Inches(0.5), title,
             font=FONT_TEXT, size=18, bold=True, color=WHITE, upper=True, tracking=0.04)
    add_text(s, Inches(6.2), y, Inches(6.5), Inches(0.5), desc,
             font=FONT_BODY, size=13, color=SILVER)
    add_line(s, Inches(0.8), y + Inches(0.48), Inches(12.5), y + Inches(0.48), STEEL, 0.5)

# ============================================================
# SLIDE 3 — WHO WE ARE
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 3, 13, "WHO WE ARE")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "02 / WHO WE ARE", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)

add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(2.6),
         "WE MAKE THINGS", font=FONT_DISPLAY, size=96, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)
add_text(s, Inches(0.8), Inches(3.15), Inches(12), Inches(2.6),
         "HAPPEN.", font=FONT_DISPLAY, size=96, bold=True,
         color=YELLOW, upper=True, line_spacing=0.88)

add_text(s, Inches(0.8), Inches(5.0), Inches(6), Inches(1.6),
         "REACTIVEDOTS è la casa di produzione creativa dell'universo Simpol. "
         "Costruiamo contenuti video, campagne e progetti branded che si muovono — "
         "dal concept alla consegna, senza passaggi di mano.",
         font=FONT_BODY, size=14, color=PEARL, line_spacing=1.55)

# Right column: pillars
pillars = [
    ("DIRECT.",       "Mai brutale."),
    ("BOLD.",         "Sempre con intenzione."),
    ("IN MOTION.",    "Mai fermi."),
]
for i, (t, d) in enumerate(pillars):
    y = Inches(5.0 + i * 0.55)
    add_dot(s, Inches(8.3), y + Inches(0.12), size=Inches(0.1))
    add_text(s, Inches(8.55), y, Inches(2), Inches(0.4), t,
             font=FONT_TEXT, size=14, bold=True, color=WHITE, upper=True, tracking=0.08)
    add_text(s, Inches(10.3), y, Inches(3), Inches(0.4), d,
             font=FONT_BODY, size=12, color=SILVER)

# ============================================================
# SLIDE 4 — WHAT WE DO
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 4, 13, "SERVICES")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "03 / WHAT WE DO", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)

add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "SERVICES.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

services = [
    ("01", "VIDEO PRODUCTION",  "Spot, branded content, film istituzionali. End-to-end."),
    ("02", "CREATIVE DIRECTION","Concept, storytelling, art direction. Idee che reggono il mercato."),
    ("03", "CONTENT SYSTEMS",   "Formati scalabili per social, adv, owned media."),
    ("04", "POST & MOTION",     "Editing, color, VFX, motion design in-house."),
]
cols = 2
card_w = Inches(5.9)
card_h = Inches(1.85)
gap_x = Inches(0.25)
gap_y = Inches(0.25)
start_x = Inches(0.8)
start_y = Inches(3.5)
for i, (n, t, d) in enumerate(services):
    r, c = divmod(i, cols)
    x = start_x + c * (card_w + gap_x)
    y = start_y + r * (card_h + gap_y)
    add_rect(s, x, y, card_w, card_h, SPACE, line=True)
    add_text(s, x + Inches(0.3), y + Inches(0.2), Inches(1), Inches(0.3), n,
             font=FONT_LABEL, size=10, color=YELLOW, tracking=0.24, upper=True)
    add_text(s, x + Inches(0.3), y + Inches(0.5), Inches(5.5), Inches(0.5), t,
             font=FONT_TEXT, size=18, bold=True, color=WHITE, upper=True, tracking=0.04)
    add_text(s, x + Inches(0.3), y + Inches(1.05), Inches(5.5), Inches(0.8), d,
             font=FONT_BODY, size=12, color=SILVER, line_spacing=1.5)

# ============================================================
# SLIDE 5 — APPROACH / PROCESS
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 5, 13, "APPROACH")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "04 / OUR APPROACH", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "PROCESS.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

steps = [
    ("01", "DISCOVERY",  "Ascoltiamo, mappiamo, poniamo le domande giuste."),
    ("02", "CONCEPT",    "Idea forte, direzione chiara, storytelling."),
    ("03", "PRODUCTION", "Set, troupe, regia. Zero terzi su lavori critici."),
    ("04", "DELIVERY",   "Post, master, formati. Pronto al go-live."),
]
col_w = Inches(3.0)
gx = Inches(0.2)
sx = Inches(0.8)
sy = Inches(3.8)
for i, (n, t, d) in enumerate(steps):
    x = sx + i * (col_w + gx)
    add_text(s, x, sy, col_w, Inches(1.2), n,
             font=FONT_DISPLAY, size=84, bold=True, color=YELLOW,
             upper=True, line_spacing=0.88)
    add_line(s, x, sy + Inches(1.4), x + col_w - Inches(0.3),
             sy + Inches(1.4), STEEL, 0.75)
    add_text(s, x, sy + Inches(1.55), col_w, Inches(0.4), t,
             font=FONT_TEXT, size=16, bold=True, color=WHITE, upper=True, tracking=0.06)
    add_text(s, x, sy + Inches(2.0), col_w, Inches(1), d,
             font=FONT_BODY, size=12, color=SILVER, line_spacing=1.5)

# ============================================================
# SLIDE 6 — SECTION DIVIDER (SELECTED WORK)
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 6, 13, "DIVIDER")

add_text(s, Inches(0.8), Inches(1.9), Inches(13), Inches(5.5),
         "05", font=FONT_DISPLAY, size=520, bold=True,
         color=RGBColor(0x16, 0x16, 0x19), upper=True, line_spacing=0.85)

add_text(s, Inches(0.8), Inches(2.6), Inches(12), Inches(0.5),
         "[ SECTION ]", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(3.1), Inches(12), Inches(2),
         "SELECTED", font=FONT_DISPLAY, size=140, bold=True,
         color=WHITE, upper=True, line_spacing=0.85)
add_text(s, Inches(0.8), Inches(4.4), Inches(12), Inches(2),
         "WORK.", font=FONT_DISPLAY, size=140, bold=True,
         color=YELLOW, upper=True, line_spacing=0.85)

# ============================================================
# SLIDE 7 — PORTFOLIO GRID
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 7, 13, "PORTFOLIO")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "05 / SELECTED WORK", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "PORTFOLIO.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

# 3x2 grid of case placeholders
cases = [
    ("CASE 01", "BRANDED FILM",     "2025"),
    ("CASE 02", "CAMPAIGN",         "2025"),
    ("CASE 03", "DOCUMENTARY",      "2024"),
    ("CASE 04", "SOCIAL SYSTEM",    "2024"),
    ("CASE 05", "MUSIC VIDEO",      "2024"),
    ("CASE 06", "PRODUCT LAUNCH",   "2024"),
]
cw = Inches(3.95)
ch = Inches(1.55)
gx = Inches(0.15)
gy = Inches(0.15)
sx = Inches(0.8)
sy = Inches(3.6)
for i, (tag, title, year) in enumerate(cases):
    r, c = divmod(i, 3)
    x = sx + c * (cw + gx)
    y = sy + r * (ch + gy)
    add_rect(s, x, y, cw, ch, SPACE, line=True)
    add_text(s, x + Inches(0.25), y + Inches(0.15), Inches(2), Inches(0.3), tag,
             font=FONT_LABEL, size=9, color=YELLOW, tracking=0.24, upper=True)
    add_text(s, x + Inches(0.25), y + Inches(0.45), Inches(3.5), Inches(0.5), title,
             font=FONT_TEXT, size=16, bold=True, color=WHITE, upper=True, tracking=0.05)
    add_text(s, x + Inches(0.25), y + Inches(1.05), Inches(3), Inches(0.3), year,
             font=FONT_LABEL, size=9, color=SILVER, tracking=0.24, upper=True)

# ============================================================
# SLIDE 8 — STATS / NUMBERS
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 8, 13, "NUMBERS")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "06 / BY THE NUMBERS", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "PROOF.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

stats = [
    ("120+", "PROGETTI CONSEGNATI"),
    ("40+",  "BRAND PARTNER"),
    ("08",   "ANNI DI ESPERIENZA"),
    ("100%", "IN-HOUSE PRODUCTION"),
]
cw = Inches(3.0)
gx = Inches(0.15)
sx = Inches(0.8)
sy = Inches(3.8)
for i, (n, l) in enumerate(stats):
    x = sx + i * (cw + gx)
    add_rect(s, x, sy, cw, Inches(2.6), VOID, line=True)
    add_text(s, x + Inches(0.3), sy + Inches(0.25), cw, Inches(1.8), n,
             font=FONT_DISPLAY, size=96, bold=True, color=YELLOW,
             upper=True, line_spacing=0.88)
    add_line(s, x + Inches(0.3), sy + Inches(1.95),
             x + cw - Inches(0.3), sy + Inches(1.95), STEEL, 0.75)
    add_text(s, x + Inches(0.3), sy + Inches(2.1), cw - Inches(0.3), Inches(0.4), l,
             font=FONT_LABEL, size=10, color=PEARL, tracking=0.24, upper=True)

# ============================================================
# SLIDE 9 — CLIENTS / TRUST
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 9, 13, "TRUST")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "07 / TRUSTED BY", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "CLIENTS.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

clients = ["CLIENT 01","CLIENT 02","CLIENT 03","CLIENT 04",
           "CLIENT 05","CLIENT 06","CLIENT 07","CLIENT 08"]
cw = Inches(2.9)
ch = Inches(1.2)
gx = Inches(0.15)
gy = Inches(0.15)
sx = Inches(0.8)
sy = Inches(3.7)
for i, name in enumerate(clients):
    r, c = divmod(i, 4)
    x = sx + c * (cw + gx)
    y = sy + r * (ch + gy)
    add_rect(s, x, y, cw, ch, SPACE, line=True)
    add_text(s, x, y + Inches(0.42), cw, Inches(0.4), name,
             font=FONT_TEXT, size=16, bold=True, color=PEARL,
             upper=True, tracking=0.1, align=PP_ALIGN.CENTER)

# ============================================================
# SLIDE 10 — QUOTE
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 10, 13, "VOICE")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "— MANIFESTO", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)

# Oversized yellow quote mark
add_text(s, Inches(0.6), Inches(1.7), Inches(3), Inches(3),
         "\u201C", font=FONT_DISPLAY, size=320, bold=True,
         color=YELLOW, line_spacing=0.85)

add_text(s, Inches(2.8), Inches(3.2), Inches(10), Inches(2.5),
         "Non facciamo video. Facciamo in modo che succedano cose.",
         font=FONT_BODY, size=34, color=WHITE, italic=True, line_spacing=1.25)

add_text(s, Inches(2.8), Inches(5.8), Inches(10), Inches(0.4),
         "— REACTIVEDOTS / THE MAKING STUDIO",
         font=FONT_LABEL, size=11, color=SILVER, tracking=0.28, upper=True)

# ============================================================
# SLIDE 11 — WHY US
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 11, 13, "WHY US")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "— WHY REACTIVEDOTS", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(2.1), Inches(12), Inches(1.2),
         "WHY US.", font=FONT_DISPLAY, size=78, bold=True,
         color=WHITE, upper=True, line_spacing=0.88)

reasons = [
    ("END-TO-END",       "Dal concept al master: un solo interlocutore, zero handoff."),
    ("IN-HOUSE CREW",    "Regia, DOP, post, motion. Qualità controllata, tempi certi."),
    ("BRAND FIRST",      "Non produciamo a caso: ogni frame lavora per il posizionamento."),
    ("MOTION AS DNA",    "Parte dell'universo Simpol. Il movimento è la nostra lingua madre."),
]
for i, (t, d) in enumerate(reasons):
    y = Inches(3.6 + i * 0.75)
    add_text(s, Inches(0.8), y, Inches(0.6), Inches(0.5),
             f"{i+1:02d}", font=FONT_LABEL, size=11, color=YELLOW,
             tracking=0.24, upper=True)
    add_text(s, Inches(1.4), y, Inches(4), Inches(0.5), t,
             font=FONT_TEXT, size=18, bold=True, color=WHITE, upper=True, tracking=0.05)
    add_text(s, Inches(5.8), y, Inches(7), Inches(0.5), d,
             font=FONT_BODY, size=14, color=SILVER)
    add_line(s, Inches(0.8), y + Inches(0.65), Inches(12.5), y + Inches(0.65), STEEL, 0.5)

# ============================================================
# SLIDE 12 — CTA / CONTACT
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 12, 13, "CONTACT")

add_text(s, Inches(0.8), Inches(1.6), Inches(8), Inches(0.4),
         "08 / START A PROJECT", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)

add_text(s, Inches(0.8), Inches(2.3), Inches(12), Inches(1.8),
         "LET'S MAKE", font=FONT_DISPLAY, size=140, bold=True,
         color=WHITE, upper=True, line_spacing=0.85)
add_text(s, Inches(0.8), Inches(3.85), Inches(12), Inches(1.8),
         "IT HAPPEN.", font=FONT_DISPLAY, size=140, bold=True,
         color=YELLOW, upper=True, line_spacing=0.85)

# CTA button
btn_x, btn_y, btn_w, btn_h = Inches(0.8), Inches(5.7), Inches(3.2), Inches(0.65)
add_rect(s, btn_x, btn_y, btn_w, btn_h, YELLOW)
add_text(s, btn_x, btn_y + Inches(0.17), btn_w, Inches(0.4),
         "START A PROJECT  \u2192", font=FONT_DISPLAY, size=14, bold=True,
         color=BLACK, upper=True, tracking=0.12, align=PP_ALIGN.CENTER)

# Contacts
add_text(s, Inches(5.5), Inches(5.7), Inches(7), Inches(0.4),
         "HELLO@REACTIVEDOTS.COM", font=FONT_TEXT, size=16, bold=True,
         color=WHITE, upper=True, tracking=0.1)
add_text(s, Inches(5.5), Inches(6.1), Inches(7), Inches(0.4),
         "REACTIVEDOTS.COM", font=FONT_LABEL, size=11, color=SILVER,
         tracking=0.24, upper=True)

# ============================================================
# SLIDE 13 — END / THANK YOU
# ============================================================
s = prs.slides.add_slide(BLANK)
add_bg(s, BLACK)
brand_frame(s, 13, 13, "END")

add_text(s, Inches(7.5), Inches(0.6), Inches(6), Inches(7),
         "13", font=FONT_DISPLAY, size=520, bold=True,
         color=RGBColor(0x16, 0x16, 0x19), align=PP_ALIGN.RIGHT, line_spacing=0.85)

add_text(s, Inches(0.8), Inches(2.6), Inches(12), Inches(0.4),
         "[ END / 2026 ]", font=FONT_LABEL, size=11, color=YELLOW,
         tracking=0.28, upper=True)
add_text(s, Inches(0.8), Inches(3.1), Inches(12), Inches(2),
         "THANK YOU.", font=FONT_DISPLAY, size=140, bold=True,
         color=WHITE, upper=True, line_spacing=0.85)

add_dot(s, Inches(0.8), Inches(5.6), size=Inches(0.22))
add_text(s, Inches(1.15), Inches(5.5), Inches(8), Inches(0.5),
         "REACTIVEDOTS — THE MAKING STUDIO",
         font=FONT_DISPLAY, size=16, bold=True, color=WHITE,
         tracking=0.18, upper=True)

# Save
out = "REACTIVEDOTS_Company_Profile.pptx"
prs.save(out)
print(f"Saved: {out}")
