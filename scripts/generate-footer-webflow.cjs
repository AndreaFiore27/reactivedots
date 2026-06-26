/*
 * Genera webflow-paste/footer.html — sezione Footer REACTIVEDOTS in formato @webflow/XscpData.
 * Fedele a src/components/Footer.jsx + src/styles/Footer.module.css.
 * Run: node scripts/generate-footer-webflow.cjs
 */
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const uid = () => crypto.randomUUID();

/* ── COLORI (hsla, mai hex/var) ── */
const C = {
  void: 'hsla(240, 7.89%, 7.06%, 1)',
  giallo: 'hsla(48, 100%, 52.16%, 1)',
  white: 'hsla(240, 14.29%, 96.47%, 1)',
  nero: 'hsla(240, 5.88%, 3.33%, 1)',
  w02: 'hsla(0, 0%, 100%, 0.02)',
  w04: 'hsla(0, 0%, 100%, 0.04)',
  w06: 'hsla(0, 0%, 100%, 0.06)',
  w08: 'hsla(0, 0%, 100%, 0.08)',
  w10: 'hsla(0, 0%, 100%, 0.1)',
  w12: 'hsla(0, 0%, 100%, 0.12)',
  w20: 'hsla(0, 0%, 100%, 0.2)',
  w35: 'hsla(0, 0%, 100%, 0.35)',
  w40: 'hsla(0, 0%, 100%, 0.4)',
  w45: 'hsla(0, 0%, 100%, 0.45)',
  w55: 'hsla(0, 0%, 100%, 0.55)',
  w65: 'hsla(0, 0%, 100%, 0.65)',
  w70: 'hsla(0, 0%, 100%, 0.7)',
  w75: 'hsla(0, 0%, 100%, 0.75)',
  y04: 'hsla(48, 100%, 52.16%, 0.04)',
  y40: 'hsla(48, 100%, 52.16%, 0.4)',
};

const F = {
  display: 'Big Shoulders Display, sans-serif',
  text: 'Big Shoulders Text, sans-serif',
  body: 'Barlow, sans-serif',
  label: 'Barlow Condensed, sans-serif',
};

/* ── STYLES ── */
const styles = [];
function style(name, styleLess, variants = {}, comb = '') {
  const _id = uid();
  styles.push({ _id, fake: false, type: 'class', name, namespace: '', comb, styleLess, variants, children: [], selector: null });
  return _id;
}

const S = {};
S.footer = style('rd-footer',
  `position: relative; background-color: ${C.void}; border-top-width: 1px; border-top-style: solid; border-top-color: ${C.w06}; padding-top: 0px; padding-right: 0px; padding-bottom: 32px; padding-left: 0px; overflow: hidden;`);

S.glow = style('rd-footer-glow',
  `position: absolute; top: 0px; right: 0px; bottom: 0px; left: 0px; background-image: radial-gradient(ellipse 80% 60% at 50% 100%, ${C.y04} 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 20% 0%, ${C.w02} 0%, transparent 60%); pointer-events: none; z-index: -1;`);

S.markerLine = style('rd-footer-marker',
  `display: flex; align-items: center; justify-content: center; grid-column-gap: 16px; grid-row-gap: 16px; padding-top: 16px; padding-right: 24px; padding-bottom: 16px; padding-left: 24px; border-bottom-width: 1px; border-bottom-style: solid; border-bottom-color: ${C.w06}; font-family: ${F.label}; font-size: 10px; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; color: ${C.w40};`,
  { small: { styleLess: `grid-column-gap: 10px; grid-row-gap: 10px; padding-top: 14px; padding-right: 18px; padding-bottom: 14px; padding-left: 18px; font-size: 9px;` } });

S.markerDot = style('rd-footer-marker-dot',
  `width: 6px; height: 6px; border-top-left-radius: 50%; border-top-right-radius: 50%; border-bottom-left-radius: 50%; border-bottom-right-radius: 50%; background-color: ${C.giallo}; box-shadow: 0 0 10px 0 ${C.giallo};`);

S.markerText = style('rd-footer-marker-text', `white-space: nowrap;`);

S.inner = style('rd-footer-inner',
  `position: relative; max-width: 1300px; margin-top: 0px; margin-right: auto; margin-bottom: 0px; margin-left: auto; padding-top: 0px; padding-right: 56px; padding-bottom: 0px; padding-left: 56px;`,
  {
    medium: { styleLess: `padding-right: 40px; padding-left: 40px;` },
    small: { styleLess: `padding-right: 24px; padding-left: 24px;` },
    tiny: { styleLess: `padding-right: 20px; padding-left: 20px;` },
  });

S.columns = style('rd-footer-columns',
  `display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; grid-template-rows: auto; grid-column-gap: 56px; grid-row-gap: 56px; padding-top: 72px; padding-right: 0px; padding-bottom: 72px; padding-left: 0px; border-bottom-width: 1px; border-bottom-style: solid; border-bottom-color: ${C.w06};`,
  {
    medium: { styleLess: `grid-template-columns: 1fr 1fr; grid-column-gap: 32px; grid-row-gap: 40px;` },
    small: { styleLess: `grid-template-columns: 1fr; grid-column-gap: 36px; grid-row-gap: 36px; padding-top: 56px; padding-bottom: 40px;` },
    tiny: { styleLess: `grid-template-columns: 1fr; grid-column-gap: 32px; grid-row-gap: 32px;` },
  });

S.column = style('rd-footer-col',
  `position: relative; display: flex; flex-direction: column; align-items: flex-start;`);

S.colServices = style('rd-col-services',
  `grid-column-start: span 2; grid-column-end: span 2; align-self: stretch;`,
  { small: { styleLess: `grid-column-start: span 1; grid-column-end: span 1;` } },
  '&');

S.servicesGrid = style('rd-services-grid',
  `display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: auto; grid-column-gap: 32px; grid-row-gap: 0px; width: 100%;`,
  { tiny: { styleLess: `grid-template-columns: 1fr; grid-column-gap: 0px;` } });

S.divider = style('rd-col-divider',
  `position: absolute; left: -28px; top: 0px; bottom: 0px; width: 1px; background-color: ${C.w08};`,
  { medium: { styleLess: `display: none;` } });

S.columnTitle = style('rd-col-title',
  `margin-top: 0px; margin-right: 0px; margin-bottom: 22px; margin-left: 0px; font-family: ${F.label}; font-weight: 600; font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase; color: ${C.white};`);

S.columnLink = style('rd-col-link',
  `position: relative; display: block; padding-top: 6px; padding-right: 0px; padding-bottom: 6px; padding-left: 0px; font-family: ${F.body}; font-weight: 400; font-size: 14px; line-height: 1.4; color: ${C.w55}; text-decoration: none; transition: color 0.25s ease;`,
  { main_hover: { styleLess: `color: ${C.giallo};` } });

S.contactList = style('rd-contact-list',
  `display: flex; flex-direction: column; grid-column-gap: 18px; grid-row-gap: 18px;`);

S.contactItem = style('rd-contact-item',
  `display: flex; flex-direction: column; grid-column-gap: 5px; grid-row-gap: 5px; text-decoration: none;`);

S.contactLabel = style('rd-contact-label',
  `font-family: ${F.label}; font-weight: 600; font-size: 10px; letter-spacing: 0.24em; text-transform: uppercase; color: ${C.w35}; transition: color 0.25s ease;`);

S.contactValue = style('rd-contact-value',
  `display: flex; flex-direction: column; font-family: ${F.body}; font-weight: 400; font-size: 14.5px; line-height: 1.5; color: ${C.w70}; transition: color 0.25s ease;`);

S.contactLink = style('rd-contact-cta',
  `display: inline-flex; align-items: center; grid-column-gap: 8px; grid-row-gap: 8px; margin-top: 28px; font-family: ${F.text}; font-weight: 600; font-size: 16px; letter-spacing: 0.01em; color: ${C.white}; text-decoration: none; transition: color 0.25s ease;`,
  { main_hover: { styleLess: `color: ${C.giallo}; grid-column-gap: 12px; grid-row-gap: 12px;` } });

S.contactLinkText = style('rd-contact-cta-text',
  `position: relative; border-bottom-width: 1px; border-bottom-style: solid; border-bottom-color: transparent; transition: border-color 0.3s cubic-bezier(0.16, 1, 0.3, 1);`);

S.icon = style('rd-icon',
  `display: inline-flex; align-items: center; justify-content: center; line-height: 0;`);

S.socials = style('rd-socials',
  `display: flex; align-items: center; flex-wrap: wrap; grid-column-gap: 8px; grid-row-gap: 8px; margin-top: 24px; padding-top: 18px; border-top-width: 1px; border-top-style: dashed; border-top-color: ${C.w06};`);

S.socialBtn = style('rd-social-btn',
  `width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; border-top-width: 1px; border-right-width: 1px; border-bottom-width: 1px; border-left-width: 1px; border-top-style: solid; border-right-style: solid; border-bottom-style: solid; border-left-style: solid; border-top-color: ${C.w10}; border-right-color: ${C.w10}; border-bottom-color: ${C.w10}; border-left-color: ${C.w10}; background-color: transparent; color: ${C.w75}; border-top-left-radius: 50%; border-top-right-radius: 50%; border-bottom-left-radius: 50%; border-bottom-right-radius: 50%; text-decoration: none; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);`,
  {
    main_hover: { styleLess: `border-top-color: ${C.giallo}; border-right-color: ${C.giallo}; border-bottom-color: ${C.giallo}; border-left-color: ${C.giallo}; background-color: ${C.giallo}; color: ${C.nero}; transform: translate(0px, -2px);` },
    tiny: { styleLess: `width: 40px; height: 40px;` },
  });

S.bottom = style('rd-footer-bottom',
  `display: flex; flex-direction: column; grid-column-gap: 18px; grid-row-gap: 18px; padding-top: 32px; border-top-width: 1px; border-top-style: solid; border-top-color: ${C.w06};`);

S.bottomLegal = style('rd-footer-legal',
  `display: flex; flex-wrap: wrap; align-items: center; grid-column-gap: 12px; grid-row-gap: 8px; font-family: ${F.body}; font-weight: 300; font-size: 12px; line-height: 1.5; color: ${C.w40};`,
  {
    tiny: { styleLess: `flex-direction: column; align-items: flex-start; grid-column-gap: 4px; grid-row-gap: 4px; font-size: 11px;` },
  });

S.legalCo = style('rd-legal-co', `color: ${C.w65}; font-weight: 500;`);
S.legalSep = style('rd-legal-sep', `color: ${C.y40}; font-weight: 300;`,
  { tiny: { styleLess: `display: none;` } });
S.legalLine = style('rd-legal-line', `color: ${C.w40};`);
S.legalLink = style('rd-legal-link',
  `color: ${C.w55}; text-decoration: none; transition: color 0.25s ease;`,
  { main_hover: { styleLess: `color: ${C.giallo};` } });

S.bottomBar = style('rd-footer-bar',
  `display: flex; justify-content: space-between; align-items: center; grid-column-gap: 24px; grid-row-gap: 24px; padding-top: 14px; border-top-width: 1px; border-top-style: dashed; border-top-color: ${C.w04};`,
  { small: { styleLess: `flex-direction: column; align-items: flex-start; grid-column-gap: 14px; grid-row-gap: 14px;` } });

S.bottomLinks = style('rd-footer-bar-links',
  `display: flex; align-items: center; flex-wrap: wrap; grid-column-gap: 8px; grid-row-gap: 8px; font-family: ${F.label}; font-size: 11px; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase;`);

S.bottomLink = style('rd-footer-bar-link',
  `color: ${C.w45}; text-decoration: none; transition: color 0.25s ease;`,
  { main_hover: { styleLess: `color: ${C.giallo};` } });

S.bottomDot = style('rd-footer-bar-dot',
  `margin-left: 4px; margin-right: 4px; color: ${C.w20};`);

S.toTop = style('rd-footer-totop',
  `display: inline-flex; align-items: center; grid-column-gap: 10px; grid-row-gap: 10px; padding-top: 10px; padding-right: 18px; padding-bottom: 10px; padding-left: 18px; font-family: ${F.label}; font-weight: 600; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase; color: ${C.white}; text-decoration: none; border-top-width: 1px; border-right-width: 1px; border-bottom-width: 1px; border-left-width: 1px; border-top-style: solid; border-right-style: solid; border-bottom-style: solid; border-left-style: solid; border-top-color: ${C.w12}; border-right-color: ${C.w12}; border-bottom-color: ${C.w12}; border-left-color: ${C.w12}; transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);`,
  { main_hover: { styleLess: `border-top-color: ${C.giallo}; border-right-color: ${C.giallo}; border-bottom-color: ${C.giallo}; border-left-color: ${C.giallo}; color: ${C.giallo}; background-color: ${C.y04};` } });

S.toTopArrow = style('rd-footer-totop-arrow', `display: inline-block;`);

/* ── NODES ── */
const nodes = [];
function text(v) { const _id = uid(); nodes.push({ _id, text: true, v }); return _id; }
function el({ tag = 'div', type = 'Block', classes = [], children = [], data = {} }) {
  const _id = uid();
  nodes.push({ _id, type, tag, classes, children, data: { tag, ...data } });
  return _id;
}
function txtEl({ tag, type, classes = [], v }) {
  const t = text(v);
  return el({ tag, type, classes, children: [t], data: { text: true } });
}
function linkEl({ classes = [], children = [], url = '#', target, data = {} }) {
  const link = { mode: 'external', url };
  if (target) link.target = target;
  return el({ tag: 'a', type: 'Link', classes, children, data: { link, ...data } });
}
function linkText({ classes = [], v, url = '#', target }) {
  const t = text(v);
  const link = { mode: 'external', url };
  if (target) link.target = target;
  return el({ tag: 'a', type: 'Link', classes, children: [t], data: { text: true, link } });
}
function embed(html, classes = []) {
  const _id = uid();
  nodes.push({
    _id, type: 'HtmlEmbed', tag: 'div', classes, children: [], v: html,
    data: { embed: { meta: { html, iframe: false, script: false, compilable: false }, type: 'html' }, tag: 'div', text: false },
  });
  return _id;
}
// riga di testo nativa (span) — sostituisce <br>, non supportato come Block in Webflow
function line(v) { return txtEl({ tag: 'span', type: 'Block', v }); }

/* ── SVG ICONS (identici a Footer.jsx) ── */
const svgBase = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  Instagram: `<svg width="16" height="16" viewBox="0 0 24 24" stroke-width="1.8" ${svgBase}><rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"></circle></svg>`,
  Linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" stroke-width="1.8" ${svgBase}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
  Vimeo: `<svg width="16" height="16" viewBox="0 0 24 24" stroke-width="1.8" ${svgBase}><path d="M22 7.5c-.1 2-1.5 4.7-4.2 8.1-2.8 3.6-5.2 5.4-7.2 5.4-1.2 0-2.2-1.1-3-3.4-.6-2-1.1-4-1.7-6-.6-2.3-1.3-3.4-2-3.4-.2 0-.7.3-1.6.8L2 7.2c1-.9 2-1.8 3-2.7 1.4-1.2 2.4-1.8 3.1-1.9 1.6-.2 2.6.9 3 3.4.4 2.7.7 4.3.9 5 .6 2 1.2 3 1.8 3 .5 0 1.3-.8 2.4-2.4 1.1-1.5 1.6-2.7 1.7-3.5.1-1.1-.4-1.7-1.4-1.7-.5 0-1 .1-1.5.3 1-3.4 3-5 5.9-5 2.1.1 3.1 1.6 3.1 4.3z"></path></svg>`,
  Youtube: `<svg width="16" height="16" viewBox="0 0 24 24" stroke-width="1.8" ${svgBase}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`,
  ArrowUpRight: `<svg width="16" height="16" viewBox="0 0 24 24" stroke-width="2" ${svgBase}><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,
};

/* ── DATA ── */
const SERVICES = [
  'Commercials & Campaign Films', 'Branded Content & Corporate', 'Photography & Photo Editing',
  'AI-Augmented Production', 'Social Prod. & Content Systems', 'Graphic & Motion Graphic',
  'Events & Live Production', 'Documentary & Long Form', 'Podcast & Audio Production',
];
const STUDIO_LINKS = [
  ['Studio', '#chi-siamo'], ['Servizi', '#servizi'], ['Lavori', '/progetti'],
  ['Processo', '#processo'], ['Contatti', '#contatti'],
];
const SOCIALS = [
  ['Instagram', 'https://instagram.com/reactivedots'], ['LinkedIn', 'https://linkedin.com/company/reactivedots'],
  ['Vimeo', 'https://vimeo.com/reactivedots'], ['YouTube', 'https://youtube.com/@reactivedots'],
];
const SOCIAL_ICON = { Instagram: ICONS.Instagram, LinkedIn: ICONS.Linkedin, Vimeo: ICONS.Vimeo, YouTube: ICONS.Youtube };
const LEGAL_LINKS = [['Privacy Policy', '#'], ['Cookie Policy', '#'], ['Termini & Condizioni', '#']];

/* ── BUILD TREE ── */
// Marker strip
const markerLine = el({
  classes: [S.markerLine], children: [
    el({ tag: 'span', classes: [S.markerDot] }),
    txtEl({ tag: 'span', type: 'Block', classes: [S.markerText], v: 'EST. 2025 — TORINO, ITALIA' }),
    el({ tag: 'span', classes: [S.markerDot] }),
  ],
});

// Servizi column
const colServices = el({
  classes: [S.column, S.colServices], children: [
    txtEl({ tag: 'h4', type: 'Heading', classes: [S.columnTitle], v: 'Servizi' }),
    el({
      classes: [S.servicesGrid],
      children: SERVICES.map((label) => linkText({ classes: [S.columnLink], v: label, url: '#servizi' })),
    }),
  ],
});

// Studio column
const colStudio = el({
  classes: [S.column], children: [
    el({ classes: [S.divider] }),
    txtEl({ tag: 'h4', type: 'Heading', classes: [S.columnTitle], v: 'Studio' }),
    ...STUDIO_LINKS.map(([label, url]) => linkText({ classes: [S.columnLink], v: label, url })),
  ],
});

// Contatti column
function contactItem(label, lines, url, target) {
  return linkEl({
    classes: [S.contactItem], url, target, children: [
      txtEl({ tag: 'span', type: 'Block', classes: [S.contactLabel], v: label }),
      el({ tag: 'span', classes: [S.contactValue], children: lines.map(line), data: { text: false } }),
    ],
  });
}
const colContacts = el({
  classes: [S.column], children: [
    el({ classes: [S.divider] }),
    txtEl({ tag: 'h4', type: 'Heading', classes: [S.columnTitle], v: 'Contatti' }),
    el({
      classes: [S.contactList], children: [
        contactItem('Tel', ['+39 011 0240725'], 'tel:+390110240725'),
        contactItem('Email', ['hello@reactivedots.com'], 'mailto:hello@reactivedots.com'),
        contactItem('Studio', ['Via Tetti Valfrè 1', '10043 Orbassano, Torino'],
          'https://www.google.com/maps?q=Via+Tetti+Valfrè+1,+Orbassano,+Torino', '_blank'),
      ],
    }),
    linkEl({
      classes: [S.contactLink], url: '#contatti', children: [
        txtEl({ tag: 'span', type: 'Block', classes: [S.contactLinkText], v: 'Start a project' }),
        embed(ICONS.ArrowUpRight, [S.icon]),
      ],
    }),
    el({
      classes: [S.socials], children: SOCIALS.map(([label, url]) =>
        linkEl({ classes: [S.socialBtn], url, target: '_blank', children: [embed(SOCIAL_ICON[label], [S.icon])] })),
    }),
  ],
});

const columns = el({ classes: [S.columns], children: [colServices, colStudio, colContacts] });

// Bottom legal
const sep = () => txtEl({ tag: 'span', type: 'Block', classes: [S.legalSep], v: '|' });
const bottomLegal = el({
  classes: [S.bottomLegal], children: [
    txtEl({ tag: 'span', type: 'Block', classes: [S.legalCo], v: '© 2024 Simpol S.r.l.' }),
    sep(),
    txtEl({ tag: 'span', type: 'Block', classes: [S.legalLine], v: 'Agenzia di Comunicazione · Torino, Italia' }),
    sep(),
    linkText({ classes: [S.legalLink], v: 'info@simpolagency.com', url: 'mailto:info@simpolagency.com' }),
    sep(),
    linkText({ classes: [S.legalLink], v: '+39 011 0240725', url: 'tel:+390110240725' }),
    sep(),
    txtEl({ tag: 'span', type: 'Block', classes: [S.legalLine], v: 'P. IVA 12217550016' }),
    sep(),
    txtEl({ tag: 'span', type: 'Block', classes: [S.legalLine], v: 'CS € 10.000' }),
  ],
});

const bottomLinksChildren = [];
LEGAL_LINKS.forEach(([label, url], i) => {
  bottomLinksChildren.push(linkText({ classes: [S.bottomLink], v: label, url }));
  if (i < LEGAL_LINKS.length - 1) bottomLinksChildren.push(txtEl({ tag: 'span', type: 'Block', classes: [S.bottomDot], v: '·' }));
});
const bottomBar = el({
  classes: [S.bottomBar], children: [
    el({ classes: [S.bottomLinks], children: bottomLinksChildren }),
    linkEl({
      classes: [S.toTop], url: '#top', children: [
        text('Torna su'),
        txtEl({ tag: 'span', type: 'Block', classes: [S.toTopArrow], v: '↑' }),
      ], data: { text: true },
    }),
  ],
});

const bottom = el({ classes: [S.bottom], children: [bottomLegal, bottomBar] });
const inner = el({ classes: [S.inner], children: [columns, bottom] });
const footer = el({
  tag: 'footer', classes: [S.footer],
  children: [el({ classes: [S.glow] }), markerLine, inner],
});

// Root must be first node — reorder footer to index 0
const footerIdx = nodes.findIndex((n) => n._id === footer);
const [footerNode] = nodes.splice(footerIdx, 1);
nodes.unshift(footerNode);

/* ── PAYLOAD ── */
const payload = {
  type: '@webflow/XscpData',
  payload: { nodes, styles, assets: [], ix1: [], ix2: { interactions: [], events: [], actionLists: [] } },
  meta: { unlinkedSymbolCount: 0, droppedLinks: 0, dynBindRemovedCount: 0, dynListBindRemovedCount: 0, paginationRemovedCount: 0 },
};

/* ── VALIDAZIONE ── */
const ids = new Set(nodes.map((n) => n._id));
const styleIds = new Set(styles.map((s) => s._id));
let errors = 0;
// Tag void/non-supportati come elementi Webflow rompono la pubblicazione (es. <br>)
const FORBIDDEN_TAGS = new Set(['br', 'hr', 'img', 'input', 'wbr', 'col', 'area', 'source', 'track']);
for (const n of nodes) {
  for (const c of n.children || []) if (!ids.has(c)) { console.error('child orfano:', c, 'in', n._id); errors++; }
  for (const c of n.classes || []) if (!styleIds.has(c)) { console.error('class orfana:', c, 'in', n._id); errors++; }
  if (!n.text && n.type === 'Block' && FORBIDDEN_TAGS.has(n.tag)) {
    console.error('tag non-nativo come Block (rompe il publish Webflow):', n.tag, n._id); errors++;
  }
}
JSON.parse(JSON.stringify(payload));
if (errors) { console.error(`\n${errors} errori di referenza.`); process.exit(1); }

/* ── HTML ── */
const json = JSON.stringify(payload);
const html = `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>REACTIVEDOTS — Footer · Webflow Paste</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #111113; color: #F5F5F7; font-family: 'Barlow', system-ui, sans-serif; padding: 48px 24px; line-height: 1.5; }
  .wrap { max-width: 760px; margin: 0 auto; }
  h1 { font-family: 'Big Shoulders Display', sans-serif; font-weight: 800; text-transform: uppercase; letter-spacing: 0.02em; font-size: 34px; margin-bottom: 6px; }
  h1 .dot { color: #FFD60A; }
  .sub { color: #8C8C92; font-size: 14px; margin-bottom: 32px; }
  .card { background: #1A1A1D; border: 1px solid #26262A; border-radius: 10px; padding: 22px 24px; margin-bottom: 18px; }
  .card h2 { font-family: 'Big Shoulders Text', sans-serif; font-size: 19px; font-weight: 600; margin-bottom: 6px; }
  .card p { color: #8C8C92; font-size: 13.5px; margin-bottom: 16px; }
  button.copy { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; font-size: 13px; background: #FFD60A; color: #080809; border: none; border-radius: 6px; padding: 11px 22px; cursor: pointer; transition: transform .2s ease, box-shadow .2s ease; }
  button.copy:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(255,214,10,.25); }
  button.copy.copied { background: #2ecc71; color: #fff; }
  ol { margin: 14px 0 0 18px; color: #C8C8CC; font-size: 13.5px; }
  ol li { margin-bottom: 6px; }
  .note { border-left: 2px solid #FFD60A; padding: 14px 16px; background: rgba(255,214,10,.05); border-radius: 0 8px 8px 0; margin-bottom: 18px; }
  .note strong { color: #FFD60A; }
  .note ul { margin: 8px 0 0 18px; font-size: 13px; color: #C8C8CC; }
  .note ul li { margin-bottom: 5px; }
  code { background: #26262A; padding: 1px 6px; border-radius: 4px; font-size: 12.5px; color: #FFD60A; }
</style>
</head>
<body>
<div class="wrap">
  <h1>Footer REACTIVEDOTS <span class="dot">●</span></h1>
  <p class="sub">Incolla la sezione direttamente nel canvas di Webflow Designer con <code>Cmd/Ctrl + V</code>.</p>

  <div class="note">
    <strong>Prima di incollare</strong>
    <ul>
      <li>Aggiungi i font Google al progetto: <code>Big Shoulders Display</code>, <code>Big Shoulders Text</code>, <code>Barlow</code>, <code>Barlow Condensed</code>.</li>
      <li>Breakpoint mappati: React 1024 → Webflow <em>Tablet</em>, 768 → <em>Mobile L</em>, 480/600 → <em>Mobile P</em>.</li>
      <li>Due micro-effetti hover (sottolineato "Start a project" che cresce, ricolorazione di label/valore al passaggio sul contatto) usano il <em>parent-hover</em>: in Webflow vanno rifiniti con una piccola Interaction. Tutto il resto (layout, colori, font, spaziature, divider, hover di link/social/bottoni) è 1:1.</li>
    </ul>
  </div>

  <div class="card">
    <h2>Footer completo</h2>
    <p>Marker strip + 4 colonne (Servizi 2-col, Studio, Contatti con divider verticali) + barra legale Simpol. ${nodes.length} nodi, ${styles.length} classi.</p>
    <button class="copy" onclick="copyJSON('footerData', this)">Copia footer</button>
  </div>
</div>

<script>
window.footerData = ${json};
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
</script>
</body>
</html>`;

const outDir = path.join(__dirname, '..', 'webflow-paste');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'footer.html'), html);
console.log(`OK — webflow-paste/footer.html (${nodes.length} nodi, ${styles.length} classi, JSON valido)`);
