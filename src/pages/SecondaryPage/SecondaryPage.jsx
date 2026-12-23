import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../../../config';
import { useI18n } from '../../i18n/I18nContext';
import { usePublicContent } from '../../context/PublicContentContext';
import { SeoHead } from '../../seo/SeoHead';
import { SectionIndex } from '../../seo/SectionIndex';
import { getLocalizedBrands } from '../../data/brands';
import { APAC_MARKETS } from '../../data/apacMarkets';
import {
  sanitizeSingleLine,
  sanitizeText,
  isValidEmail,
  createSubmissionGuard
} from '../../utils/security';
import { Breadcrumb } from '../../components/common/Breadcrumb';
import { EditorialImage } from '../../components/common/EditorialImage';
import { RelatedPages } from '../../components/common/RelatedPages';
import { EditorialCta } from '../../components/common/EditorialCta';
import { ArrowRight } from '../../components/common/ArrowIcon';
import styles from './SecondaryPage.module.css';

export function SecondaryPage({ variant = 'retailPartners' }) {
  const { t, locale, toLocalizedPath } = useI18n();
  const publicContent = usePublicContent();
  const brands = publicContent ? publicContent.getBrands(locale) : getLocalizedBrands(locale);
  const markets = publicContent?.markets || APAC_MARKETS;

  const isRetail = variant === 'retailPartners';
  const formId = isRetail ? 'retail-partner' : 'collaboration-form';
  const formConfig = publicContent?.getFormConfig(formId);

  const basePath = isRetail ? '/retail-partners' : '/collaborate';
  const pageTitle = t(`secondary.${variant}.title`);
  const pageLead = t(`secondary.${variant}.lead`);
  const pageEyebrow = t(`secondary.${variant}.eyebrow`);

  const guardRef = useRef(createSubmissionGuard(15000, 1200));
  const [values, setValues] = useState({});
  const [hpTrap, setHpTrap] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  useEffect(() => {
    setValues({});
    setStatus({ type: 'idle', text: '' });
  }, [variant]);

  const fields = Array.isArray(formConfig?.fields) ? formConfig.fields : [];

  const handleFieldChange = (fieldKey, val) => {
    setValues((prev) => ({ ...prev, [fieldKey]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const check = guardRef.current.check({ honeypotValue: hpTrap });
    if (!check.allowed) {
      setStatus({ type: 'error', text: t('partner.formSection.errorRateLimit') });
      return;
    }

    if (formConfig?.status === 'Paused') {
      setStatus({
        type: 'error',
        text: 'This inquiry form is temporarily paused. Please reach us directly by email.'
      });
      return;
    }

    // Validate required fields configured in /admin/forms
    for (const field of fields) {
      const k = field.key || field.id;
      const val = sanitizeSingleLine(values[k] || '', 400);
      if (field.required && !val) {
        setStatus({ type: 'error', text: `Please complete "${field.label}".` });
        return;
      }
      if ((field.type === 'Email' || k === 'email') && val && !isValidEmail(val)) {
        setStatus({ type: 'error', text: 'Please enter a valid email address.' });
        return;
      }
    }

    const nameField = values.name || values.company || 'Partner Contact';
    const emailField = values.email || '';
    if (!isValidEmail(emailField)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    const extraMetadata = {};
    fields.forEach((f) => {
      const k = f.key || f.id;
      if (!['name', 'company', 'country', 'category', 'email', 'message'].includes(k)) {
        extraMetadata[f.label] = sanitizeSingleLine(values[k] || '', 240);
      }
    });

    setSubmitting(true);
    try {
      const res = await axios.post(
        `${API_URL}/api/v1/admin/form-submit`,
        {
          formId,
          formName: formConfig?.name || (isRetail ? 'Retail Partner' : 'Collaboration Form'),
          name: sanitizeSingleLine(nameField, 120),
          company: sanitizeSingleLine(values.company || '', 120),
          country: sanitizeSingleLine(values.country || '', 80),
          email: sanitizeSingleLine(emailField, 254),
          category: sanitizeSingleLine(values.category || (isRetail ? 'Retail Partner' : 'Collaboration'), 100),
          message: sanitizeText(values.message || '', 800),
          metadata: extraMetadata
        },
        { withCredentials: true }
      );
      setStatus({
        type: 'success',
        text:
          res.data?.data?.message ||
          formConfig?.successMessage ||
          'Thank you. Our team will connect within 24–48 hours (maximum SLA 7–14 working days).'
      });
      setValues({});
    } catch (error) {
      setStatus({
        type: 'error',
        text: error?.response?.data?.message || error.message || 'Unable to submit form.'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const breadcrumbs = [
    { name: t('nav.breadcrumbs.home'), url: toLocalizedPath('/') },
    { name: pageEyebrow, url: toLocalizedPath(basePath) }
  ];

  const sections = [
    { id: 'secondary-hero', name: pageTitle },
    { id: 'secondary-highlights', name: pageEyebrow },
    { id: 'secondary-form', name: formConfig?.name || pageEyebrow },
    { id: 'secondary-related', name: t('nav.exploreHeading') },
    { id: 'secondary-cta', name: t('cta.homeHeading') }
  ];

  const mediaKey = isRetail ? 'contactShowroom' : 'brandMaisonViureCard';

  const relatedLinks = isRetail
    ? [
        { label: t('nav.links.apacNetwork'), to: '/apac-network' },
        { label: t('nav.links.brands'), to: '/brands' },
        { label: t('nav.links.contact'), to: '/contact' }
      ]
    : [
        { label: t('nav.links.services'), to: '/services' },
        { label: t('nav.links.partnerWithUs'), to: '/partner-with-us' },
        { label: t('nav.links.contact'), to: '/contact' }
      ];

  return (
    <>
      <SeoHead
        title={t(`secondary.${variant}.seoTitle`)}
        description={t(`secondary.${variant}.seoDescription`)}
        pageType="WebPage"
        sections={sections}
        breadcrumbs={breadcrumbs}
        imageKey={mediaKey}
        relatedPaths={relatedLinks.map((item) => item.to)}
      />

      <div className="container">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Hero Split */}
      <SectionIndex id="secondary-hero" name={pageTitle} labelledBy="secondary-hero-title" className={styles.heroSection}>
        <div className="container">
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy} data-gsap="hero">
              <p className="eyebrow">{pageEyebrow}</p>
              <h1 id="secondary-hero-title" className={`serifHeading ${styles.heroTitle}`}>
                {pageTitle}
              </h1>
              <p className={styles.heroLead} data-speakable="true">{pageLead}</p>
              <div className={styles.linkRow}>
                <a href="#secondary-form" className="editorialLink">
                  <span>{formConfig?.name || t('cta.sendInquiry')}</span>
                  <ArrowRight size={13} />
                </a>
              </div>
            </div>

            <div className={styles.heroMedia} data-gsap="hero">
              <EditorialImage mediaKey={mediaKey} aspectRatio="4 / 3" tone="stone" priority parallax />
            </div>
          </div>
        </div>
      </SectionIndex>

      {/* Variant Highlights */}
      <SectionIndex id="secondary-highlights" name={pageEyebrow} labelledBy="secondary-highlights-label" className={styles.highlightsSection}>
        <div className="container">
          <span id="secondary-highlights-label" style={{ display: 'none' }}>{pageEyebrow}</span>

          {isRetail && (
            <div className={styles.cardsGrid} data-gsap="stagger">
              {markets.slice(0, 6).map((m) => (
                <article key={m.id} className={styles.highlightCard} data-gsap-item>
                  <p className="eyebrow">{m.status}</p>
                  <h2 className={`serifHeading ${styles.cardTitle}`}>{m.name}</h2>
                  <p className={styles.cardBody}>{m.opportunities}</p>
                  <p className={styles.cardMeta}>{m.keyCities}</p>
                </article>
              ))}
            </div>
          )}

          {!isRetail && (
            <div className={styles.cardsGrid} data-gsap="stagger">
              {brands.slice(0, 3).map((b) => (
                <Link
                  key={b.slug}
                  to={toLocalizedPath(`/brands/${b.slug}`)}
                  className={styles.highlightCard}
                  data-gsap-item
                >
                  <EditorialImage
                    mediaKey={b.cardMediaKey}
                    customSrc={b.customCardSrc}
                    aspectRatio="4 / 3"
                    objectPosition="center 20%"
                    tone="light"
                    parallax
                  />
                  <p className="eyebrow">{b.originCategory}</p>
                  <h2 className={`serifHeading ${styles.cardTitle}`}>{b.name}</h2>
                  <p className={styles.cardBody}>{b.cardSummary}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </SectionIndex>

      {/* Live Form Section connected to /admin/forms & Backend */}
      <SectionIndex id="secondary-form" name={formConfig?.name || pageEyebrow} labelledBy="secondary-form-title" className={styles.formSection}>
        <div className="container">
          <div className={styles.formGrid}>
            <div className={styles.formIntro} data-gsap="reveal">
              <p className="eyebrow">{pageEyebrow}</p>
              <h2 id="secondary-form-title" className={`serifHeading ${styles.formHeading}`}>
                {formConfig?.name || (isRetail ? 'Retail Partner Inquiry' : 'Collaboration Inquiry')}
              </h2>
              <p className={styles.formNote}>
                Our team responds within 24–48 hours with a maximum SLA of 7–14 working days.
              </p>
            </div>

            <form className={styles.formBody} onSubmit={handleSubmit} noValidate data-gsap="reveal">
              <div className={styles.hpField} aria-hidden="true">
                <label htmlFor={`hp-${formId}`}>Leave blank</label>
                <input
                  id={`hp-${formId}`}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={hpTrap}
                  onChange={(e) => setHpTrap(e.target.value)}
                />
              </div>

              <div className={styles.fieldsGrid}>
                {fields.map((field) => {
                  const fieldKey = field.key || field.id;
                  const inputId = `sec-${formId}-${field.id}`;
                  const isLong = field.type === 'Long text';
                  return (
                    <div
                      key={field.id}
                      className={`${styles.fieldGroup} ${isLong ? styles.fieldFull : ''}`}
                    >
                      <label htmlFor={inputId} className={styles.fieldLabel}>
                        {field.label} {field.required && '*'}
                      </label>
                      {field.type === 'Long text' ? (
                        <textarea
                          id={inputId}
                          rows={3}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          value={values[fieldKey] || ''}
                          onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                          className={styles.textarea}
                        />
                      ) : field.type === 'Dropdown' ? (
                        <select
                          id={inputId}
                          required={field.required}
                          value={values[fieldKey] || ''}
                          onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                          className={styles.input}
                        >
                          <option value="">{field.placeholder || `Select ${field.label}`}</option>
                          {(field.options || []).map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={inputId}
                          type={field.type === 'Email' ? 'email' : field.type === 'URL' ? 'url' : 'text'}
                          required={field.required}
                          placeholder={field.placeholder || ''}
                          value={values[fieldKey] || ''}
                          onChange={(e) => handleFieldChange(fieldKey, e.target.value)}
                          className={styles.input}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {status.type !== 'idle' && (
                <div
                  className={`${styles.feedbackBox} ${
                    status.type === 'error' ? styles.feedbackError : styles.feedbackSuccess
                  }`}
                  role="status"
                >
                  <p className={styles.feedbackText}>{status.text}</p>
                </div>
              )}

              <div className={styles.submitRow}>
                <button type="submit" disabled={submitting} className="editorialButton">
                  <span>{submitting ? 'Submitting...' : t('cta.sendInquiry')}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </SectionIndex>

      <RelatedPages id="secondary-related" links={relatedLinks} />

      <EditorialCta
        id="secondary-cta"
        heading={t('cta.homeHeading')}
        buttonLabel={t('cta.partnerWithUs')}
        to="/partner-with-us"
        variant="seated"
      />
    </>
  );
}
