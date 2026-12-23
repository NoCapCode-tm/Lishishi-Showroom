import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader } from '../../components/admin/AdminShell';
import {
  AdminActionMenu,
  AdminConfirmModal,
  AdminMediaPickerModal,
  AdminModal
} from '../../components/admin/AdminOverlays';
import { resolveAdminMedia } from '../../components/admin/AdminMedia';
import { ArrowLeftIcon } from '../../components/admin/AdminIcons';
import shared from './adminShared.module.css';

export function AdminServicesPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { services, upsertService, deleteService, setHasUnsavedChanges, notify } = useAdmin();

  const [mobileShowDetail, setMobileShowDetail] = useState(Boolean(serviceId));
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const selectedService = services.find((s) => s.id === serviceId) || services[0];
  const [draft, setDraft] = useState(selectedService || {});

  const [newForm, setNewForm] = useState({
    serviceName: '',
    title: '',
    description: '',
    q1: 'What it is',
    a1: '',
    q2: 'How it works',
    a2: '',
    q3: 'The benefit',
    a3: '',
    ctaButton: 'Discuss your brand',
    ctaLink: '/partner-with-us',
    mediaKey: 'servicesHero'
  });

  useEffect(() => {
    if (selectedService) {
      setDraft({ ...selectedService });
    }
  }, [selectedService]);

  useEffect(() => {
    if (serviceId) setMobileShowDetail(true);
  }, [serviceId]);

  const handleFieldChange = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!draft.serviceName?.trim()) {
      notify('Service name is required', 'info');
      return;
    }
    upsertService(draft);
  };

  const handleDiscard = () => {
    if (selectedService) {
      setDraft({ ...selectedService });
      setHasUnsavedChanges(false);
      notify('Reverted unsaved service edits', 'info');
    }
  };

  const handleCreateService = (e) => {
    e.preventDefault();
    if (!newForm.serviceName.trim()) return;
    upsertService({ ...newForm, title: newForm.title || newForm.serviceName });
    setAddModalOpen(false);
    setNewForm({
      serviceName: '',
      title: '',
      description: '',
      q1: 'What it is',
      a1: '',
      q2: 'How it works',
      a2: '',
      q3: 'The benefit',
      a3: '',
      ctaButton: 'Discuss your brand',
      ctaLink: '/partner-with-us',
      mediaKey: 'servicesHero'
    });
  };

  const mediaInfo = resolveAdminMedia(draft?.mediaKey, draft?.customSrc, draft?.customMeta);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Services', to: '/admin/services' },
        ...(serviceId && selectedService ? [{ label: selectedService.serviceName }] : [])
      ]}
    >
      <SeoHead title="Services | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="WEBSITE CONTENT"
        title="Services"
        subtitle="Edit service offers, positioning and calls to action."
        actions={
          <button type="button" className={shared.primaryBtn} onClick={() => setAddModalOpen(true)}>
            + Add service
          </button>
        }
      />

      <div className={shared.splitWorkspace}>
        {/* Left Numbered Services List */}
        <div className={`${shared.listPanel} ${mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={shared.serviceList} role="listbox" aria-label="Showroom services">
            {services.map((service) => {
              const active = selectedService?.id === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`${shared.serviceListItem} ${active ? shared.serviceListItemActive : ''}`}
                  onClick={() => {
                    setMobileShowDetail(true);
                    navigate(`/admin/services/${service.id}`);
                  }}
                >
                  <span className={shared.serviceNum}>{service.num}</span>
                  <span>{service.serviceName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Service Editor Card */}
        <div className={`${shared.editorCard} ${!mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={shared.mobileBackRow}>
            <button
              type="button"
              className={shared.mobileBackBtn}
              onClick={() => setMobileShowDetail(false)}
            >
              <ArrowLeftIcon size={14} />
              <span>All services</span>
            </button>
          </div>

          {selectedService ? (
            <form onSubmit={handleSave} className={shared.formStack}>
              <div className={shared.editorTopRow}>
                <div>
                  <p className={shared.editorEyebrow}>SERVICE {draft.num}</p>
                  <h2 className={shared.editorHeading}>{draft.serviceName || selectedService.serviceName}</h2>
                </div>

                <AdminActionMenu
                  label={`Actions for ${selectedService.serviceName}`}
                  items={[
                    { label: 'Preview live Services page', onClick: () => navigate('/services') },
                    {
                      label: 'Delete service',
                      danger: true,
                      disabled: services.length <= 1,
                      onClick: () => setConfirmDeleteOpen(true)
                    }
                  ]}
                />
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-name" className={shared.fieldLabel}>
                    Service Name
                  </label>
                  <input
                    id="s-name"
                    type="text"
                    value={draft.serviceName || ''}
                    onChange={(e) => handleFieldChange('serviceName', e.target.value)}
                    className={shared.input}
                  />
                </div>

                <div className={shared.fieldGroup}>
                  <label htmlFor="s-title" className={shared.fieldLabel}>
                    Title
                  </label>
                  <input
                    id="s-title"
                    type="text"
                    value={draft.title || ''}
                    onChange={(e) => handleFieldChange('title', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="s-desc" className={shared.fieldLabel}>
                  Description
                </label>
                <textarea
                  id="s-desc"
                  value={draft.description || ''}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  className={shared.textarea}
                />
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-q1" className={shared.fieldLabel}>
                    Question 01
                  </label>
                  <input
                    id="s-q1"
                    type="text"
                    value={draft.q1 || ''}
                    onChange={(e) => handleFieldChange('q1', e.target.value)}
                    className={shared.input}
                  />
                </div>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-a1" className={shared.fieldLabel}>
                    Answer 01
                  </label>
                  <input
                    id="s-a1"
                    type="text"
                    value={draft.a1 || ''}
                    onChange={(e) => handleFieldChange('a1', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-q2" className={shared.fieldLabel}>
                    Question 02
                  </label>
                  <input
                    id="s-q2"
                    type="text"
                    value={draft.q2 || ''}
                    onChange={(e) => handleFieldChange('q2', e.target.value)}
                    className={shared.input}
                  />
                </div>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-a2" className={shared.fieldLabel}>
                    Answer 02
                  </label>
                  <input
                    id="s-a2"
                    type="text"
                    value={draft.a2 || ''}
                    onChange={(e) => handleFieldChange('a2', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-q3" className={shared.fieldLabel}>
                    Question 03
                  </label>
                  <input
                    id="s-q3"
                    type="text"
                    value={draft.q3 || ''}
                    onChange={(e) => handleFieldChange('q3', e.target.value)}
                    className={shared.input}
                  />
                </div>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-a3" className={shared.fieldLabel}>
                    Answer 03
                  </label>
                  <input
                    id="s-a3"
                    type="text"
                    value={draft.a3 || ''}
                    onChange={(e) => handleFieldChange('a3', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-cta-btn" className={shared.fieldLabel}>
                    CTA Button
                  </label>
                  <input
                    id="s-cta-btn"
                    type="text"
                    value={draft.ctaButton || ''}
                    onChange={(e) => handleFieldChange('ctaButton', e.target.value)}
                    className={shared.input}
                  />
                </div>
                <div className={shared.fieldGroup}>
                  <label htmlFor="s-cta-link" className={shared.fieldLabel}>
                    CTA Link
                  </label>
                  <input
                    id="s-cta-link"
                    type="text"
                    value={draft.ctaLink || ''}
                    onChange={(e) => handleFieldChange('ctaLink', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <span className={shared.fieldLabel}>Service Image</span>
                <div className={shared.mediaPreviewCard}>
                  <div className={shared.mediaPreviewLeft}>
                    <img
                      src={mediaInfo.src}
                      alt={mediaInfo.alt}
                      className={shared.mediaPreviewThumb}
                    />
                    <div className={shared.mediaPreviewMeta}>
                      <p className={shared.mediaFilename}>{mediaInfo.filename}</p>
                      <p className={shared.mediaDims}>
                        {mediaInfo.dimensions} · {mediaInfo.format}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={shared.replaceBtn}
                    onClick={() => setMediaModalOpen(true)}
                  >
                    Replace
                  </button>
                </div>
              </div>

              <div className={shared.editorFooter}>
                <button type="button" className={shared.secondaryBtn} onClick={handleDiscard}>
                  Discard
                </button>
                <button type="submit" className={shared.primaryBtn}>
                  Save service
                </button>
              </div>
            </form>
          ) : (
            <p className={shared.emptyState}>Select a service offer from the list.</p>
          )}
        </div>
      </div>

      {/* Add Service Modal Overlay */}
      <AdminModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        eyebrow="WEBSITE CONTENT"
        title="Add service offering"
        maxWidth="36rem"
      >
        <form onSubmit={handleCreateService} className={shared.formStack}>
          <div className={shared.fieldGroup}>
            <label htmlFor="ns-name" className={shared.fieldLabel}>
              Service Name *
            </label>
            <input
              id="ns-name"
              required
              value={newForm.serviceName}
              onChange={(e) => setNewForm((p) => ({ ...p, serviceName: e.target.value }))}
              placeholder="e.g. Private Client Trunk Shows"
              className={shared.input}
            />
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="ns-desc" className={shared.fieldLabel}>
              Description
            </label>
            <textarea
              id="ns-desc"
              value={newForm.description}
              onChange={(e) => setNewForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Brief positioning summary..."
              className={shared.textarea}
            />
          </div>

          <div className={shared.formGrid2}>
            <div className={shared.fieldGroup}>
              <label htmlFor="ns-a1" className={shared.fieldLabel}>
                What it is
              </label>
              <input
                id="ns-a1"
                value={newForm.a1}
                onChange={(e) => setNewForm((p) => ({ ...p, a1: e.target.value }))}
                className={shared.input}
              />
            </div>
            <div className={shared.fieldGroup}>
              <label htmlFor="ns-a3" className={shared.fieldLabel}>
                The benefit
              </label>
              <input
                id="ns-a3"
                value={newForm.a3}
                onChange={(e) => setNewForm((p) => ({ ...p, a3: e.target.value }))}
                className={shared.input}
              />
            </div>
          </div>

          <div className={shared.editorFooter}>
            <button type="button" className={shared.secondaryBtn} onClick={() => setAddModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={shared.primaryBtn}>
              Add service
            </button>
          </div>
        </form>
      </AdminModal>

      <AdminMediaPickerModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        currentMediaKey={draft?.mediaKey}
        onSelectMedia={({ mediaKey, customSrc, customMeta }) => {
          setDraft((prev) => ({ ...prev, mediaKey, customSrc, customMeta }));
          setHasUnsavedChanges(true);
        }}
      />

      <AdminConfirmModal
        isOpen={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        onConfirm={() => {
          deleteService(selectedService.id);
          navigate('/admin/services');
        }}
        title={`Delete ${selectedService?.serviceName}?`}
        message="This service will be removed from the Services catalog and remaining items renumbered."
        confirmLabel="Delete service"
      />
    </AdminShell>
  );
}
