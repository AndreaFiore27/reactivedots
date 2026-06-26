import { useRef } from 'react';
import styles from '../styles/ServicesNetflix.module.css';

import img1 from '../assets/project-vergnano.jpg';
import img2 from '../assets/project-torino-fc.jpg';
import img3 from '../assets/project-kff.jpg';
import img4 from '../assets/project-ligier-campaign.jpg';
import img5 from '../assets/project-ligier-lovemi.jpg';

const IMAGES = [img1, img2, img3, img4, img5];

const SERVICES = [
  { num: '01', title: 'VIDEO PRODUCTION', desc: 'Spot TV, brand film, documentari, social video. Dalla regia alla color grading, ogni frame con intenzione.' },
  { num: '02', title: 'BRAND PHOTOGRAPHY', desc: "Campaign, editorial, product, portrait, lifestyle. Immagini ad alta risoluzione che catturano l'essenza del tuo brand." },
  { num: '03', title: 'CREATIVE DIRECTION', desc: "Art direction, concept, storyboard, styling. Ogni scelta creativa ha un perch\u00e9." },
  { num: '04', title: 'POST PRODUCTION', desc: "Color grading, editing, motion graphics, VFX. La magia prende forma in post." },
  { num: '05', title: 'CONTENT STRATEGY', desc: 'Social media, campagne, copy, piano editoriale. Strategia e contenuti che lavorano insieme.' },
];

const PROJECT_NAMES = [
  'Brand Film Vergnano',
  'Torino FC Campaign',
  'Kappa FuturFestival',
  'Ligier Campaign',
  'Ligier LoveMe',
];

export default function ServicesNetflix({ openService }) {
  return (
    <div className={styles.wrapper}>
      {SERVICES.map((service, sIdx) => (
        <ServiceRow
          key={service.num}
          service={service}
          openService={openService}
          rowIndex={sIdx}
        />
      ))}
    </div>
  );
}

function ServiceRow({ service, openService, rowIndex }) {
  const scrollRef = useRef(null);

  // Each row shows all 5 images in a shuffled-ish order based on row index
  const cardOrder = IMAGES.map((img, i) => ({
    img,
    name: PROJECT_NAMES[i],
    idx: (i + rowIndex) % IMAGES.length,
  }));

  const handleClick = () => {
    if (openService) openService(service);
  };

  return (
    <div className={styles.row}>
      <div className={styles.rowLeft} onClick={handleClick}>
        <span className={styles.rowNum}>{service.num}</span>
        <h3 className={styles.rowTitle}>{service.title}</h3>
        <p className={styles.rowDesc}>{service.desc}</p>
        <span className={styles.rowLink}>SCOPRI DI PIU &rarr;</span>
      </div>
      <div className={styles.sliderWrap}>
        <div className={styles.slider} ref={scrollRef}>
          {cardOrder.map((card, i) => (
            <div key={i} className={styles.card} onClick={handleClick}>
              <div className={styles.cardImgWrap}>
                <img src={card.img} alt={card.name} className={styles.cardImg} />
                <div className={styles.cardOverlay}>
                  <span className={styles.cardName}>{card.name}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.divider} />
    </div>
  );
}
