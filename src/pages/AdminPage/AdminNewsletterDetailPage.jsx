import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader, AdminStatusPill } from '../../components/admin/AdminShell';
import { AdminMediaPickerModal } from '../../components/admin/AdminOverlays';
import { resolveAdminMedia } from '../../components/admin/AdminMedia';
import { ArrowLeftIcon } from '../../components/admin/AdminIcons';
import shared from './adminShared.module.css';
import subStyles from './AdminSubPages.module.css';

export function AdminNewsletterDetailPage() {
  const { issueId } = useParams();
  const { newsletters, updateNewsletter, setHasUnsavedChanges, notify } = useAdmin();

  const issue = newsletters.find((n) => n.id === issueId);
  const [draft, setDraft] = useState(issue || null);
  const [mobileView, setMobileView] = useState('edit'); // edit | preview
  const [previewWidth, setPreviewWidth] = useState('desktop'); // desktop | mobile
  const [mediaOpen, setMediaOpen] = useState(false);

  useEffect(() => {
    setDraft(issue ? { ...issue } : null);
  }, [issue]);

  if (!issue || !draft) {
    return (
      <AdminShell breadcrumbs={[{ label: 'Newsletters', to: '/admin/newsletters' }, { label: 'Not found' }]}>
        <SeoHead title="Edition Not Found | Admin" noindex />
        <div className={shared.card}>
          <p className={shared.emptyState}>Newsletter edition not found.</p>
          <div className={shared.editorFooter}>
            <Link to="/admin/newsletters" className={shared.primaryBtn}>
              Return to Newsletters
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
    updateNewsletter(issue.id, draft);
  };

  const heroMedia = resolveAdminMedia(draft.mediaKey, draft.customSrc, draft.customMeta);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Newsletters', to: '/admin/newsletters' },
        { label: draft.edition }
      ]}
    >
      <SeoHead title={`${issue.edition} | Newsletters Admin`} noindex />

      <div className={subStyles.backBar}>
        <Link to="/admin/newsletters" className={subStyles.backLink}>
          <ArrowLeftIcon size={14} />
          <span>Back to Newsletters</span>
        </Link>
        <AdminStatusPill status={draft.status} />
      </div>

      <AdminPageHeader
        pill={draft.category || 'EDITORIAL DISPATCH'}
        title={draft.edition}
        subtitle={`Publish date: ${draft.publishDate}`}
        actions={
          <>
            <button
              type="button"
              className={shared.secondaryBtn}
              onClick={() => {
                updateNewsletter(issue.id, {
                  ...draft,
                  status: draft.status === 'Published' ? 'Draft' : 'Published'
                });
              }}
            >
              {draft.status === 'Published' ? 'Unpublish' : 'Publish edition'}
            </button>
            <button type="submit" form="newsletter-editor-form" className={shared.primaryBtn}>
              Save edition
            </button>
          </>
        }
      />

      <div className={subStyles.mobileTabToggle}>
        <button
          type="button"
          className={`${subStyles.tabPill} ${mobileView === 'edit' ? subStyles.tabPillActive : ''}`}
          onClick={() => setMobileView('edit')}
        >
          Compose
        </button>
        <button
          type="button"
          className={`${subStyles.tabPill} ${mobileView === 'preview' ? subStyles.tabPillActive : ''}`}
          onClick={() => setMobileView('preview')}
        >
          Live Preview
        </button>
      </div>

      <div className={subStyles.composerGrid}>
        {/* Left Composer Form */}
        <form
          id="newsletter-editor-form"
          onSubmit={handleSave}
          className={`${shared.card} ${mobileView !== 'edit' ? subStyles.hideOnMobile : ''}`}
        >
          <h2 className={subStyles.sectionHeading}>Edition Content</h2>
          <div className={shared.formStack}>
            <div className={shared.formGrid2}>
              <div className={shared.fieldGroup}>
                <label htmlFor="nl-edition" className={shared.fieldLabel}>
                  Edition Title
                </label>
                <input
                  id="nl-edition"
                  value={draft.edition || ''}
                  onChange={(e) => updateField('edition', e.target.value)}
                  className={shared.input}
                />
              </div>
              <div className={shared.fieldGroup}>
                <label htmlFor="nl-cat" className={shared.fieldLabel}>
                  Category
                </label>
                <input
                  id="nl-cat"
                  value={draft.category || ''}
                  onChange={(e) => updateField('category', e.target.value)}
                  className={shared.input}
                />
              </div>
            </div>

            <div className={shared.formGrid2}>
              <div className={shared.fieldGroup}>
                <label htmlFor="nl-status" className={shared.fieldLabel}>
                  Status
                </label>
                <select
                  id="nl-status"
                  value={draft.status}
                  onChange={(e) => updateField('status', e.target.value)}
                  className={shared.select}
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
              <div className={shared.fieldGroup}>
                <label htmlFor="nl-date" className={shared.fieldLabel}>
                  Publish Date Label
                </label>
                <input
                  id="nl-date"
                  value={draft.publishDate || ''}
                  onChange={(e) => updateField('publishDate', e.target.value)}
                  className={shared.input}
                />
              </div>
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nl-subj" className={shared.fieldLabel}>
                Subject Line
              </label>
              <input
                id="nl-subj"
                value={draft.subjectLine || ''}
                onChange={(e) => updateField('subjectLine', e.target.value)}
                className={shared.input}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nl-pre" className={shared.fieldLabel}>
                Preheader Text
              </label>
              <input
                id="nl-pre"
                value={draft.preheader || ''}
                onChange={(e) => updateField('preheader', e.target.value)}
                className={shared.input}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nl-lead" className={shared.fieldLabel}>
                Lead Essay Paragraph
              </label>
              <textarea
                id="nl-lead"
                value={draft.leadEssay || ''}
                onChange={(e) => updateField('leadEssay', e.target.value)}
                className={shared.textarea}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nl-quote" className={shared.fieldLabel}>
                Featured Pull Quote
              </label>
              <textarea
                id="nl-quote"
                value={draft.featuredHighlight || ''}
                onChange={(e) => updateField('featuredHighlight', e.target.value)}
                className={shared.textarea}
              />
            </div>

            <div className={shared.fieldGroup}>
              <span className={shared.fieldLabel}>Editorial Feature Image</span>
              <div className={shared.mediaPreviewCard}>
                <div className={shared.mediaPreviewLeft}>
                  <img src={heroMedia.src} alt={heroMedia.alt} className={shared.mediaPreviewThumb} />
                  <div className={shared.mediaPreviewMeta}>
                    <p className={shared.mediaFilename}>{heroMedia.filename}</p>
                    <p className={shared.mediaDims}>{heroMedia.dimensions}</p>
                  </div>
                </div>
                <button type="button" className={shared.replaceBtn} onClick={() => setMediaOpen(true)}>
                  Replace
                </button>
              </div>
            </div>

            <div className={shared.editorFooter}>
              <button
                type="button"
                className={shared.secondaryBtn}
                onClick={() => {
                  setDraft({ ...issue });
                  setHasUnsavedChanges(false);
                  notify('Changes discarded', 'info');
                }}
              >
                Discard
              </button>
              <button type="submit" className={shared.primaryBtn}>
                Save edition
              </button>
            </div>
          </div>
        </form>

        {/* Right Live Email Preview Pane */}
        <div className={`${shared.card} ${mobileView !== 'preview' ? subStyles.hideOnMobile : ''}`}>
          <div className={subStyles.previewToolbar}>
            <h2 className={subStyles.sectionHeading}>Live Email Preview</h2>
            <div className={subStyles.viewportSwitch}>
              <button
                type="button"
                className={`${subStyles.tabPill} ${previewWidth === 'desktop' ? subStyles.tabPillActive : ''}`}
                onClick={() => setPreviewWidth('desktop')}
              >
                Desktop
              </button>
              <button
                type="button"
                className={`${subStyles.tabPill} ${previewWidth === 'mobile' ? subStyles.tabPillActive : ''}`}
                onClick={() => setPreviewWidth('mobile')}
              >
                Mobile
              </button>
            </div>
          </div>

          <div
            className={`${subStyles.emailPreviewShell} ${
              previewWidth === 'mobile' ? subStyles.emailPreviewNarrow : ''
            }`}
          >
            <div className={subStyles.emailPreviewHeader}>
              <p className={subStyles.emailSubject}>{draft.subjectLine}</p>
              <p className={subStyles.emailPreheader}>{draft.preheader}</p>
            </div>

            <article className={subStyles.emailPaper}>
              <p className={subStyles.emailLogoHeader}>LISHISHI SHOWROOM · SEOUL</p>
              <h3 className={subStyles.emailHeadline}>{draft.edition}</h3>
              <img src={heroMedia.src} alt={draft.edition} className={subStyles.emailHeroImg} />
              <p className={subStyles.emailLead}>{draft.leadEssay}</p>
              {(draft.bodyParagraphs || []).map((para, idx) => (
                <p key={idx} className={subStyles.emailPara}>
                  {para}
                </p>
              ))}
              {draft.featuredHighlight && (
                <blockquote className={subStyles.emailQuote}>{draft.featuredHighlight}</blockquote>
              )}
            </article>
          </div>
        </div>
      </div>

      <AdminMediaPickerModal
        isOpen={mediaOpen}
        onClose={() => setMediaOpen(false)}
        currentMediaKey={draft.mediaKey}
        onSelectMedia={({ mediaKey, customSrc, customMeta }) => {
          setDraft((p) => ({ ...p, mediaKey, customSrc, customMeta }));
          setHasUnsavedChanges(true);
        }}
      />
    </AdminShell>
  );
}
