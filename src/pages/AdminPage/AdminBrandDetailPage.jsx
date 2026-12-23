import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader, AdminStatusPill } from '../../components/admin/AdminShell';
import { AdminMediaPickerModal } from '../../components/admin/AdminOverlays';
import { resolveAdminMedia } from '../../components/admin/AdminMedia';
import { ArrowLeftIcon } from '../../components/admin/AdminIcons';
import { ArrowUpRight } from '../../components/common/ArrowIcon';
import shared from './adminShared.module.css';
import subStyles from './AdminSubPages.module.css';

export function AdminBrandDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { brands, updateBrand, setHasUnsavedChanges, notify } = useAdmin();

  const brand = brands.find((b) => b.slug === slug);
  const [draft, setDraft] = useState(brand || null);
  const [pickerTarget, setPickerTarget] = useState(null); // 'card' | 'hero' | null

  useEffect(() => {
    setDraft(brand ? { ...brand } : null);
  }, [brand]);

  if (!brand || !draft) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Brands', to: '/admin/brands' }, { label: 'Not found' }]}>
        <SeoHead title="Brand Not Found | Admin" noindex />
        <div className={shared.card}>
          <p className={shared.emptyState}>The requested brand edition does not exist.</p>
          <div className={shared.editorFooter}>
            <Link to="/admin/brands" className={shared.primaryBtn}>
              Return to Brands
            </Link>
          </div>
        </div>
      </AdminShell>
    );
  }

  const updateField = (key, value) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    setHasUnsavedChanges(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateBrand(brand.slug, draft);
  };

  const handleDiscard = () => {
    setDraft({ ...brand });
    setHasUnsavedChanges(false);
    notify('Reverted unsaved brand changes', 'info');
  };

  const cardMedia = resolveAdminMedia(draft.cardMediaKey, draft.customCardSrc, draft.customCardMeta);
  const heroMedia = resolveAdminMedia(draft.heroMediaKey, draft.customHeroSrc, draft.customHeroMeta);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Brands', to: '/admin/brands' },
        { label: draft.name || brand.name }
      ]}
    >
      <SeoHead title={`${brand.name} | Brands Admin | Lishishi Showroom`} noindex />

      <div className={subStyles.backBar}>
        <Link to="/admin/brands" className={subStyles.backLink}>
          <ArrowLeftIcon size={14} />
          <span>Back to Brands</span>
        </Link>
        <AdminStatusPill status={draft.status} />
      </div>

      <AdminPageHeader
        pill={draft.originCategory || 'PORTFOLIO'}
        title={draft.name}
        subtitle={`Last updated ${brand.updatedAt} · ${draft.categoryLabel}`}
        actions={
          <>
            <Link to={`/brands/${brand.slug}`} className={shared.secondaryBtn}>
              <span>Preview live page</span>
              <ArrowUpRight size={13} />
            </Link>
            <button type="button" className={shared.secondaryBtn} onClick={handleDiscard}>
              Discard
            </button>
            <button type="submit" form="brand-detail-form" className={shared.primaryBtn}>
              Save brand
            </button>
          </>
        }
      />

      <form id="brand-detail-form" onSubmit={handleSave} className={subStyles.detailGrid}>
        {/* Primary Content Column */}
        <div className={subStyles.detailMain}>
          <div className={shared.card}>
            <h2 className={subStyles.sectionHeading}>Collection Narrative</h2>
            <div className={shared.formStack}>
              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="bd-name" className={shared.fieldLabel}>
                    Brand Name
                  </label>
                  <input
                    id="bd-name"
                    value={draft.name || ''}
                    onChange={(e) => updateField('name', e.target.value)}
                    className={shared.input}
                  />
                </div>
                <div className={shared.fieldGroup}>
                  <label htmlFor="bd-cat" className={shared.fieldLabel}>
                    Category Label
                  </label>
                  <input
                    id="bd-cat"
                    value={draft.categoryLabel || ''}
                    onChange={(e) => updateField('categoryLabel', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-origin" className={shared.fieldLabel}>
                  Origin & Discipline Eyebrow
                </label>
                <input
                  id="bd-origin"
                  value={draft.originCategory || ''}
                  onChange={(e) => updateField('originCategory', e.target.value)}
                  className={shared.input}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-hero-sub" className={shared.fieldLabel}>
                  Hero Subtitle
                </label>
                <input
                  id="bd-hero-sub"
                  value={draft.heroSubtitle || ''}
                  onChange={(e) => updateField('heroSubtitle', e.target.value)}
                  className={shared.input}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-summary" className={shared.fieldLabel}>
                  Portfolio Card Summary
                </label>
                <textarea
                  id="bd-summary"
                  value={draft.cardSummary || ''}
                  onChange={(e) => updateField('cardSummary', e.target.value)}
                  className={shared.textarea}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-story-lead" className={shared.fieldLabel}>
                  Editorial Story Lead
                </label>
                <textarea
                  id="bd-story-lead"
                  value={draft.storyLead || ''}
                  onChange={(e) => updateField('storyLead', e.target.value)}
                  className={shared.textarea}
                />
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="bd-col-h" className={shared.fieldLabel}>
                    Collection Heading
                  </label>
                  <input
                    id="bd-col-h"
                    value={draft.collectionHeading || ''}
                    onChange={(e) => updateField('collectionHeading', e.target.value)}
                    className={shared.input}
                  />
                </div>
                <div className={shared.fieldGroup}>
                  <label htmlFor="bd-apac" className={shared.fieldLabel}>
                    APAC Presence
                  </label>
                  <input
                    id="bd-apac"
                    value={draft.apacPresence || ''}
                    onChange={(e) => updateField('apacPresence', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-col-body" className={shared.fieldLabel}>
                  Collection Statement
                </label>
                <textarea
                  id="bd-col-body"
                  value={draft.collectionBody || ''}
                  onChange={(e) => updateField('collectionBody', e.target.value)}
                  className={shared.textarea}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-lookbook" className={shared.fieldLabel}>
                  Lookbook Notes
                </label>
                <textarea
                  id="bd-lookbook"
                  value={draft.lookbookNotes || ''}
                  onChange={(e) => updateField('lookbookNotes', e.target.value)}
                  className={shared.textarea}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Metadata & Media Column */}
        <div className={subStyles.detailSide}>
          <div className={shared.card}>
            <h2 className={subStyles.sectionHeading}>Publishing & Specifications</h2>
            <div className={shared.formStack}>
              <div className={shared.fieldGroup}>
                <label htmlFor="bd-status" className={shared.fieldLabel}>
                  Visibility Status
                </label>
                <select
                  id="bd-status"
                  value={draft.status}
                  onChange={(e) => updateField('status', e.target.value)}
                  className={shared.select}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Review">Review</option>
                </select>
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-pos" className={shared.fieldLabel}>
                  Market Positioning
                </label>
                <input
                  id="bd-pos"
                  value={draft.positioning || ''}
                  onChange={(e) => updateField('positioning', e.target.value)}
                  className={shared.input}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-mat" className={shared.fieldLabel}>
                  Key Materials
                </label>
                <input
                  id="bd-mat"
                  value={draft.materials || ''}
                  onChange={(e) => updateField('materials', e.target.value)}
                  className={shared.input}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="bd-heritage" className={shared.fieldLabel}>
                  House Heritage
                </label>
                <textarea
                  id="bd-heritage"
                  value={draft.heritage || ''}
                  onChange={(e) => updateField('heritage', e.target.value)}
                  className={shared.textarea}
                />
              </div>
            </div>
          </div>

          <div className={shared.card}>
            <h2 className={subStyles.sectionHeading}>Brand Imagery</h2>
            <div className={shared.formStack}>
              <div className={shared.fieldGroup}>
                <span className={shared.fieldLabel}>Directory Thumbnail</span>
                <div className={shared.mediaPreviewCard}>
                  <div className={shared.mediaPreviewLeft}>
                    <img src={cardMedia.src} alt={cardMedia.alt} className={shared.mediaPreviewThumb} />
                    <div className={shared.mediaPreviewMeta}>
                      <p className={shared.mediaFilename}>{cardMedia.filename}</p>
                      <p className={shared.mediaDims}>{cardMedia.dimensions}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={shared.replaceBtn}
                    onClick={() => setPickerTarget('card')}
                  >
                    Replace
                  </button>
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <span className={shared.fieldLabel}>Hero Banner Image</span>
                <div className={shared.mediaPreviewCard}>
                  <div className={shared.mediaPreviewLeft}>
                    <img src={heroMedia.src} alt={heroMedia.alt} className={shared.mediaPreviewThumb} />
                    <div className={shared.mediaPreviewMeta}>
                      <p className={shared.mediaFilename}>{heroMedia.filename}</p>
                      <p className={shared.mediaDims}>{heroMedia.dimensions}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={shared.replaceBtn}
                    onClick={() => setPickerTarget('hero')}
                  >
                    Replace
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      <AdminMediaPickerModal
        isOpen={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        currentMediaKey={pickerTarget === 'hero' ? draft.heroMediaKey : draft.cardMediaKey}
        onSelectMedia={({ mediaKey, customSrc, customMeta }) => {
          if (pickerTarget === 'hero') {
            setDraft((p) => ({ ...p, heroMediaKey: mediaKey, customHeroSrc: customSrc, customHeroMeta: customMeta }));
          } else {
            setDraft((p) => ({ ...p, cardMediaKey: mediaKey, customCardSrc: customSrc, customCardMeta: customMeta }));
          }
          setHasUnsavedChanges(true);
        }}
      />
    </AdminShell>
  );
}
