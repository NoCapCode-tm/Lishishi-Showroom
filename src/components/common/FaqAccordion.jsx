import { useState } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { SectionIndex } from '../../seo/SectionIndex';
import styles from './FaqAccordion.module.css';

export function FaqAccordion({ id = 'section-faq', faqs = [] }) {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs.length) return null;

  return (
    <SectionIndex id={id} name={t('faq.heading')} labelledBy={`${id}-title`} className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left} data-gsap="reveal">
            <p className="eyebrow">{t('faq.eyebrow')}</p>
            <h2 id={`${id}-title`} className={`serifHeading ${styles.heading}`}>
              {t('faq.heading')}
            </h2>
          </div>

          <div className={styles.list} data-gsap="stagger">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className={styles.row} data-gsap-item>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className={styles.trigger}
                  >
                    <span className={styles.question}>{item.q}</span>
                    <span className={styles.symbol} aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className={styles.answer} data-speakable="true">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionIndex>
  );
}
