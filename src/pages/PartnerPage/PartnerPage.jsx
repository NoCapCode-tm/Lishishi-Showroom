import { useState, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedFaqs } from '../../data/faqs';
import {
  sanitizeSingleLine,
  sanitizeText,
  sanitizeWebsiteUrl,
  isValidEmail,
  createSubmissionGuard
} from '../../utils/security';
import { useCountries } from '../../hooks/useCountries';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import { ArrowRight } from '../../components/common/ArrowIcon';
import styles from './PartnerPage.module.css';
import axios from 'axios';
import { API_URL } from '../../../config';

export function PartnerPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const partnerFaqs = getLocalizedFaqs('partner', locale);
  const [searchParams] = useSearchParams();
  const guardRef = useRef(createSubmissionGuard(15000, 1200));
  const initialBrandRef = sanitizeSingleLine(searchParams.get('brand') || searchParams.get('service') || '', 80);
  const marketParam = sanitizeSingleLine(searchParams.get('market') || '', 60);

  const [form, setForm] = useState({
    brandName: '',
    website: '',
    country: marketParam,
    category: '',
    contactPerson: '',
    email: '',
    currentMarkets: '',
    expansionGoals: initialBrandRef,
    message: '',
    hpTrap: ''
  });
  const [status, setStatus] = useState({ type: 'idle', text: '', mailto: '' });

  const handleMatchedCountry = useCallback(
    (countryName) => {
      setForm((prev) =>
        !prev.country || prev.country === marketParam
          ? { ...prev, country: countryName }
          : prev
      );
    },
    [marketParam]
  );

  const countries = useCountries(marketParam, handleMatchedCountry);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const check = guardRef.current.check({ honeypotValue: form.hpTrap });
    if (!check.allowed) {
      setStatus({
        type: 'error',
        text: t('partner.formSection.errorRateLimit'),
        mailto: ''
      });
      return;
    }

    const brandName = sanitizeSingleLine(form.brandName, 120);
    const email = sanitizeSingleLine(form.email, 254);
    const contactPerson = sanitizeSingleLine(form.contactPerson, 120);
    const website = sanitizeWebsiteUrl(form.website);

    if (!brandName || !contactPerson || !isValidEmail(email)) {
      setStatus({
        type: 'error',
        text: t('partner.formSection.errorValidation'),
        mailto: ''
      });
      return;
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/v1/admin/service-request`,
        {
          brand: brandName,
          email,
          country: sanitizeSingleLine(form.country, 80),
          website,
          contact_person: contactPerson,
          expansion_goals: sanitizeSingleLine(form.expansionGoals, 160),
          current_market: sanitizeSingleLine(form.currentMarkets, 140),
          message: sanitizeText(form.message, 800),
          category: sanitizeSingleLine(form.category, 80)
        },
        { withCredentials: true }
      );
      setStatus({
        type: 'success',
        text: response.data?.data || t('partner.formSection.successBody'),
        mailto: ''
      });
    } catch (error) {
      setStatus({
        type: 'error',
        text: error.response?.data?.message || error.message,
        mailto: ''
      });
    }
  };

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: t('nav.links.partnerWithUs'), url: toLocalizedPath('/partner-with-us') }
  ];

  const sections = [
    { id: 'partner-hero', name: t('partner.hero.title') },
    { id: 'partner-form', name: t('partner.formSection.heading') },
    { id: 'partner-faq', name: t('faq.heading') }
  ];

  return (
    <>
      <SeoHead
        title={t('partner.seoTitle')}
        description={t('partner.seoDescription')}
        pageType="WebPage"
        sections={[
          ...sections,
          { id: 'partner-related', name: t('nav.exploreHeading') }
        ]}
        breadcrumbs={breadcrumbs}
        faqs={partnerFaqs}
        imageKey="partnerHero"
        relatedPaths={['/services', '/apac-network', '/contact']}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Studio Banner Hero */}
      <SectionIndex id="partner-hero" name={t('partner.hero.title')} labelledBy="partner-hero-title" className={styles.heroSection}>
        <div className={styles.heroBg}>
          <EditorialImage
            mediaKey="partnerHero"
            aspectRatio="3068 / 1262"
            objectPosition="center center"
            tone="stone"
            priority
            parallax
          />
        </div>
        <div className={styles.heroMobileVeil} aria-hidden="true" />
        <div className={`container ${styles.heroOverlay}`}>
          <h1 id="partner-hero-title" className={`serifHeading ${styles.heroTitle}`} data-gsap="hero">
            {t('partner.hero.title')}
          </h1>

          <div className={styles.heroMeta} data-gsap="hero">
            <p className="eyebrow">{t('partner.hero.eyebrow')}</p>
            <p className={styles.heroCaption} data-speakable="true">
              {t('partner.hero.caption')}
            </p>
          </div>
        </div>
      </SectionIndex>

      {/* Partner Inquiry Form Section */}
      <SectionIndex id="partner-form" name={t('partner.formSection.heading')} labelledBy="partner-form-title" className={styles.formSection}>
        <div className="container">
          <div className={styles.formGrid}>
            <div className={styles.formLeft} data-gsap="reveal">
              <p className="eyebrow">{t('partner.formSection.eyebrow')}</p>
              <h2 id="partner-form-title" className={`serifHeading ${styles.formHeading}`}>
                {t('partner.formSection.heading')}
              </h2>
              <p className={styles.formNote}>{t('partner.formSection.note')}</p>
            </div>

            <form className={styles.formRight} onSubmit={handleSubmit} noValidate data-gsap="reveal">
              {/* Honeypot anti-automation trap */}
              <div className={styles.hpField} aria-hidden="true">
                <label htmlFor="partner-hp-field">Leave blank</label>
                <input
                  id="partner-hp-field"
                  type="text"
                  name="hpTrap"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.hpTrap}
                  onChange={handleChange}
                />
              </div>

              <div className={styles.fieldsPair}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-brand" className={styles.label}>
                    {t('partner.formSection.fields.brandName')} *
                  </label>
                  <input
                    id="p-brand"
                    name="brandName"
                    type="text"
                    required
                    maxLength={120}
                    value={form.brandName}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-website" className={styles.label}>
                    {t('partner.formSection.fields.website')}
                  </label>
                  <input
                    id="p-website"
                    name="website"
                    type="url"
                    maxLength={240}
                    value={form.website}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.fieldsPair}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-country" className={styles.label}>
                    {t('partner.formSection.fields.country')}
                  </label>
                  <select
                    id="p-country"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    className={styles.input}
                  >
                    <option value="">Select Country</option>
                  
                    {countries.map((country) => (
                      <option key={country.alpha2Code} value={country.name}>
                        {country.flag} {country.name}
                      </option>
                    ))}
                                    </select>
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-category" className={styles.label}>
                    {t('partner.formSection.fields.category')}
                  </label>
                  <input
                    id="p-category"
                    name="category"
                    type="text"
                    maxLength={80}
                    value={form.category}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.fieldsPair}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-contact" className={styles.label}>
                    {t('partner.formSection.fields.contactPerson')} *
                  </label>
                  <input
                    id="p-contact"
                    name="contactPerson"
                    type="text"
                    required
                    maxLength={120}
                    value={form.contactPerson}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-email" className={styles.label}>
                    {t('partner.formSection.fields.email')} *
                  </label>
                  <input
                    id="p-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.fieldsPair}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-current" className={styles.label}>
                    {t('partner.formSection.fields.currentMarkets')}
                  </label>
                  <input
                    id="p-current"
                    name="currentMarkets"
                    type="text"
                    maxLength={140}
                    value={form.currentMarkets}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="p-goals" className={styles.label}>
                    {t('partner.formSection.fields.expansionGoals')}
                  </label>
                  <input
                    id="p-goals"
                    name="expansionGoals"
                    type="text"
                    maxLength={160}
                    value={form.expansionGoals}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="p-message" className={styles.label}>
                  {t('partner.formSection.fields.message')}
                </label>
                <textarea
                  id="p-message"
                  name="message"
                  rows={3}
                  maxLength={800}
                  value={form.message}
                  onChange={handleChange}
                  className={styles.textarea}
                />
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`${styles.feedbackBox} ${
                    status.type === 'error' ? styles.feedbackError : styles.feedbackSuccess
                  }`}
                  role="status"
                >
                  {status.type === 'success' && (
                    <p className={styles.feedbackTitle}>{t('partner.formSection.successTitle')}</p>
                  )}
                  <p className={styles.feedbackText}>{status.text}</p>
                  {status.mailto && (
                    <a href={status.mailto} className="editorialLink">
                      <span>{t('brand.email')}</span>
                      <ArrowRight size={12} />
                    </a>
                  )}
                </div>
              )}

              <div className={styles.submitRow}>
                <button type="submit" className="editorialButton">
                  <span>{t('cta.submitApplication')}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </SectionIndex>

      <FaqAccordion id="partner-faq" faqs={partnerFaqs} />

      <RelatedPages
        id="partner-related"
        links={[
          { label: t('nav.links.services'), to: '/services' },
          { label: t('nav.links.apacNetwork'), to: '/apac-network' },
          { label: t('nav.links.contact'), to: '/contact' }
        ]}
      />
    </>
  );
}
