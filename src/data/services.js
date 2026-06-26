// REACTIVEDOTS — Services data (CMS-ready structure)
// Schema identico per ogni servizio → mappabile 1:1 su Webflow Collection
import imgVergnano from '../assets/project-vergnano.jpg';

const SERVICES = [
  {
    slug: 'commercials-campaign-films',
    number: '01',
    name: 'Commercials & Campaign Films',
    tagline: 'Cinematic storytelling, end-to-end.',
    shortDescription:
      'Spot, brand film e campagne integrate. Dalla regia al delivery, qualità cinematografica con un solo interlocutore.',
    coverImage: imgVergnano,
    showreelUrl: 'https://www.youtube.com/embed/phufmGhYjWY',
    relatedCategory: 'Video Production',

    // Conversion assets
    stats: [
      { value: '200+', label: 'Progetti consegnati' },
      { value: '50+', label: 'Brand serviti' },
      { value: '8', label: 'Anni sul campo' },
    ],

    overview: [
      'Produciamo spot pubblicitari, brand film e campagne integrate per brand e agenzie. Il nostro reparto video è il cuore pulsante di REACTIVEDOTS: un team che gestisce ogni fase, dalla scrittura del concept alla consegna del master.',
      'Lavoriamo con qualità cinematografica, regia autoriale e un workflow snello che mantiene il controllo creativo dall\'inizio alla fine. Un solo interlocutore, nessuna sorpresa, nessun compromesso sul risultato.',
    ],

    whatWeOffer: [
      'Spot pubblicitari TV & Digital',
      'Brand Film & Manifesto Video',
      'Video Corporate & Istituzionali',
      'Documentari & Docu-series',
      'Campagne integrate multi-formato',
      'Regia, DOP e produzione esecutiva',
    ],

    idealFor: [
      'Brand che lanciano un nuovo prodotto o campagna',
      'Agenzie che cercano un partner produttivo affidabile',
      'Aziende che vogliono raccontare la propria storia con qualità cinematografica',
      'Team marketing con deadline strette e standard alti',
    ],

    process: [
      { title: 'Brief & Concept', desc: 'Ascoltiamo il problema, definiamo l\'obiettivo, scriviamo il concept.' },
      { title: 'Pre-produzione', desc: 'Storyboard, casting, location scouting, planning operativo.' },
      { title: 'Shooting', desc: 'Sul set con team selezionato. Controllo totale dalla luce all\'ultimo frame.' },
      { title: 'Post & Delivery', desc: 'Montaggio, color, sound, master pronti per ogni piattaforma.' },
    ],

    faq: [
      {
        q: 'Quanto dura mediamente un progetto?',
        a: 'Da 4 a 12 settimane in base alla complessità. Una campagna integrata richiede 8-10 settimane, un brand film più semplice 4-6.',
      },
      {
        q: 'Lavorate anche con agenzie?',
        a: 'Sì. Collaboriamo regolarmente con agenzie creative come partner produttivo, mantenendo riservatezza e flessibilità sul brief.',
      },
      {
        q: 'Gestite anche la distribuzione?',
        a: 'Consegniamo i master in tutti i formati richiesti (TV, OLV, social, DOOH). La pianificazione media non è il nostro core, ma collaboriamo con i vostri partner.',
      },
      {
        q: 'Posso vedere alcuni vostri lavori?',
        a: 'Sì, nella sezione Selected Work trovi una selezione dei progetti più recenti. Su richiesta possiamo inviarti uno showreel mirato al tuo settore.',
      },
    ],

    ctaTitle: 'Hai un progetto in mente?',
    ctaText: 'Raccontaci il brief. Ti rispondiamo entro 24 ore con una prima call gratuita.',
    ctaButton: 'Start a project',

    displayOrder: 1,
    isActive: true,
  },
];

export default SERVICES;
