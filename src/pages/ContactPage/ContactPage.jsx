import { useState, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { usePublicContent } from '../../context/PublicContentContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { SOCIAL_URLS } from '../../seo/schemaBuilders';
import { getLocalizedFaqs } from '../../data/faqs';
import { FaqAccordion } from '../../components/common/FaqAccordion';
import { RelatedPages } from '../../components/common/RelatedPages';
import {
  sanitizeSingleLine,
  sanitizeText,
  isValidEmail,
  createSubmissionGuard
} from '../../utils/security';
import { useCountries } from '../../hooks/useCountries';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { ArrowUpRight } from '../../components/common/ArrowIcon';
import styles from './ContactPage.module.css';
import axios from 'axios';
import { API_URL } from '../../../config';

export function ContactPage() {
  const { t, locale, toLocalizedPath } = useI18n();
  const publicContent = usePublicContent();
  const contactFormCfg = publicContent?.getFormConfig('contact-form');
  const contactFaqs = getLocalizedFaqs('contact', locale);
  const [searchParams] = useSearchParams();
  const guardRef = useRef(createSubmissionGuard(15000, 1200));

  const marketParam = sanitizeSingleLine(searchParams.get('market') || '', 60);
  const inquiryOptions = t('contact.formSection.inquiryOptions');

  const [form, setForm] = useState({
    name: '',
    company: '',
    country: marketParam,
    email: '',
    nature: Array.isArray(inquiryOptions) ? inquiryOptions[0] : 'Brand Representation',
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

    const name = sanitizeSingleLine(form.name, 120);
    const email = sanitizeSingleLine(form.email, 254);

    if (!name || !isValidEmail(email)) {
      setStatus({
        type: 'error',
        text: t('partner.formSection.errorValidation'),
        mailto: ''
      });
      return;
    }

    if (contactFormCfg?.status === 'Paused') {
      setStatus({
        type: 'error',
        text: 'This form is temporarily paused. Please reach us directly by email.',
        mailto: ''
      });
      return;
    }

    try {
      const response = await axios.post(
        `${API_URL}/api/v1/admin/form-submit`,
        {
          formId: 'contact-form',
          name,
          email,
          country: sanitizeSingleLine(form.country, 80),
          company: sanitizeSingleLine(form.company, 120),
          message: sanitizeText(form.message, 800) || `Inquiry regarding ${form.nature}`,
          category: sanitizeSingleLine(form.nature, 100) || 'General Inquiry'
        },
        { withCredentials: true }
      );
      setStatus({
        type: 'success',
        text:
          response.data?.data?.message ||
          contactFormCfg?.successMessage ||
          t('contact.formSection.successBody'),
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
    { name: t('nav.links.contact'), url: toLocalizedPath('/contact') }
  ];

  const sections = [
    { id: 'contact-hero', name: t('contact.hero.title') },
    { id: 'contact-form', name: t('contact.formSection.heading') },
    { id: 'contact-faq', name: t('faq.heading') },
    { id: 'contact-related', name: t('nav.exploreHeading') }
  ];

  return (
    <>
      <SeoHead
        title={t('contact.seoTitle')}
        description={t('contact.seoDescription')}
        pageType="ContactPage"
        sections={sections}
        breadcrumbs={breadcrumbs}
        faqs={contactFaqs}
        imageKey="contactShowroom"
        relatedPaths={['/partner-with-us', '/services', '/apac-network']}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Split Hero: Left Title & Email + Right Seoul Showroom Photo */}
      <SectionIndex id="contact-hero" name={t('contact.hero.title')} labelledBy="contact-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroLeft} data-gsap="hero">
              <p className="eyebrow">{t('contact.hero.eyebrow')}</p>
              <h1 id="contact-hero-title" className={`serifHeading ${styles.heroTitle}`}>
                {t('contact.hero.title')}
              </h1>
              <p className={styles.heroCaption} data-speakable="true">
                {t('contact.hero.caption')}
              </p>
              <a href={`mailto:${t('brand.email')}`} className={styles.emailLink}>
                {t('brand.email')}
              </a>
            </div>

            <div className={styles.heroRight} data-gsap="hero">
              <EditorialImage mediaKey="contactShowroom" aspectRatio="1212 / 960" tone="stone" priority parallax />
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Stone Grey Contact Form Band */}
      <SectionIndex id="contact-form" name={t('contact.formSection.heading')} labelledBy="contact-form-title" className={styles.formSection}>
        <div className="container">
          <div className={styles.formGrid}>
            <div className={styles.formLeft} data-gsap="reveal">
              <p className="eyebrow">{t('contact.formSection.eyebrow')}</p>
              <h2 id="contact-form-title" className={`serifHeading ${styles.formHeading}`}>
                {t('contact.formSection.heading')}
              </h2>
              <p className={styles.metaDetails}>{t('contact.formSection.detailsLine1')}</p>
              <p className={styles.metaDetails}>{t('contact.formSection.detailsLine2')}</p>
              <div className={styles.socialLinksRow}>
                <a
                  href={SOCIAL_URLS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {t('nav.links.instagram')}
                </a>
                <a
                  href={SOCIAL_URLS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                >
                  {t('nav.links.linkedin')}
                </a>
              </div>
            </div>

            <form className={styles.formRight} onSubmit={handleSubmit} noValidate data-gsap="reveal">
              <div className={styles.hpField} aria-hidden="true">
                <label htmlFor="c-hp-field">Leave blank</label>
                <input
                  id="c-hp-field"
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
                  <label htmlFor="c-name" className={styles.label}>
                    {t('contact.formSection.fields.name')} *
                  </label>
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    value={form.name}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
                <div className={styles.fieldGroup}>
                  <label htmlFor="c-company" className={styles.label}>
                    {t('contact.formSection.fields.company')}
                  </label>
                  <input
                    id="c-company"
                    name="company"
                    type="text"
                    maxLength={120}
                    value={form.company}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.fieldsPair}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="c-country" className={styles.label}>
                    {t('contact.formSection.fields.country')}
                  </label>
                  <select
  id="c-country"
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
                  <label htmlFor="c-email" className={styles.label}>
                    {t('contact.formSection.fields.email')} *
                  </label>
                  <input
                    id="c-email"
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

              <div className={styles.fieldGroup}>
                <label htmlFor="c-nature" className={styles.label}>
                  {t('contact.formSection.fields.nature')}
                </label>
                <select
                  id="c-nature"
                  name="nature"
                  value={form.nature}
                  onChange={handleChange}
                  className={styles.input}
                >
                  {Array.isArray(inquiryOptions) &&
                    inquiryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                </select>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="c-message" className={styles.label}>
                  {t('contact.formSection.fields.message')}
                </label>
                <textarea
                  id="c-message"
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
                    <p className={styles.feedbackTitle}>{t('contact.formSection.successTitle')}</p>
                  )}
                  <p className={styles.feedbackText}>{status.text}</p>
                  {status.mailto && (
                    <a href={status.mailto} className="editorialLink">
                      <span>{t('brand.email')}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              )}

              <div className={styles.submitRow}>
                <button type="submit" className="editorialButton">
                  <span>{t('cta.sendInquiry')}</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </SectionIndex>

      <FaqAccordion id="contact-faq" faqs={contactFaqs} />

      <RelatedPages
        id="contact-related"
        links={[
          { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' },
          { label: t('nav.links.services'), to: '/services' },
          { label: t('nav.links.apacNetwork'), to: '/apac-network' }
        ]}
      />
    </>
  );
}
