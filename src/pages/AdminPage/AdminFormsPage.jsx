import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader } from '../../components/admin/AdminShell';
import { AdminActionMenu, AdminModal } from '../../components/admin/AdminOverlays';
import { GripDotsIcon, ChevronRightIcon, ArrowLeftIcon } from '../../components/admin/AdminIcons';
import shared from './adminShared.module.css';
import styles from './AdminFormsPage.module.css';

const FIELD_TYPES = ['Short text', 'Long text', 'Dropdown', 'Email', 'URL'];

export function AdminFormsPage() {
  const { formId } = useParams();
  const navigate = useNavigate();
  const { forms, updateForm, notify } = useAdmin();

  const selectedForm = forms.find((f) => f.id === formId) || forms[0];
  const [mobileShowDetail, setMobileShowDetail] = useState(Boolean(formId));
  const [dragIndex, setDragIndex] = useState(null);

  const [fieldModal, setFieldModal] = useState({ open: false, mode: 'add', field: null });
  const [fieldDraft, setFieldDraft] = useState({
    label: '',
    type: 'Short text',
    required: true,
    placeholder: '',
    optionsText: ''
  });
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (formId) setMobileShowDetail(true);
  }, [formId]);

  const openAddField = () => {
    setFieldDraft({
      label: '',
      type: 'Short text',
      required: false,
      placeholder: '',
      optionsText: ''
    });
    setFieldModal({ open: true, mode: 'add', field: null });
  };

  const openEditField = (field) => {
    setFieldDraft({
      label: field.label,
      type: field.type,
      required: field.required,
      placeholder: field.placeholder || '',
      optionsText: (field.options || []).join(', ')
    });
    setFieldModal({ open: true, mode: 'edit', field });
  };

  const handleSaveField = (e) => {
    e.preventDefault();
    if (!fieldDraft.label.trim() || !selectedForm) return;
    const options =
      fieldDraft.type === 'Dropdown'
        ? fieldDraft.optionsText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : [];

    if (fieldModal.mode === 'add') {
      const created = {
        id: `fld-${Date.now()}`,
        label: fieldDraft.label.trim(),
        type: fieldDraft.type,
        required: fieldDraft.required,
        placeholder: fieldDraft.placeholder.trim(),
        options
      };
      updateForm(selectedForm.id, { fields: [...selectedForm.fields, created] });
      notify(`Field "${created.label}" added`);
    } else if (fieldModal.field) {
      const nextFields = selectedForm.fields.map((f) =>
        f.id === fieldModal.field.id
          ? {
              ...f,
              label: fieldDraft.label.trim(),
              type: fieldDraft.type,
              required: fieldDraft.required,
              placeholder: fieldDraft.placeholder.trim(),
              options
            }
          : f
      );
      updateForm(selectedForm.id, { fields: nextFields });
      notify(`Field "${fieldDraft.label.trim()}" updated`);
    }

    setFieldModal({ open: false, mode: 'add', field: null });
  };

  const moveField = (fromIdx, toIdx) => {
    if (!selectedForm || toIdx < 0 || toIdx >= selectedForm.fields.length) return;
    const copy = [...selectedForm.fields];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    updateForm(selectedForm.id, { fields: copy });
  };

  const handleDropOnRow = (targetIdx) => {
    if (dragIndex === null || dragIndex === targetIdx) {
      setDragIndex(null);
      return;
    }
    moveField(dragIndex, targetIdx);
    setDragIndex(null);
  };

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Forms', to: '/admin/forms' },
        ...(formId && selectedForm ? [{ label: selectedForm.name }] : [])
      ]}
    >
      <SeoHead title="Forms | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="LEAD CAPTURE"
        title="Forms"
        subtitle="Manage labels, options and submission messages."
        actions={
          selectedForm && (
            <button type="button" className={shared.secondaryBtn} onClick={() => setPreviewOpen(true)}>
              Preview live form
            </button>
          )
        }
      />

      <div className={shared.splitWorkspace}>
        {/* Left Forms Switcher */}
        <div className={`${shared.listPanel} ${mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={styles.formsNavList} role="listbox" aria-label="Lead capture forms">
            {forms.map((form) => {
              const active = selectedForm?.id === form.id;
              return (
                <button
                  key={form.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`${styles.formNavCard} ${active ? styles.formNavCardActive : ''}`}
                  onClick={() => {
                    setMobileShowDetail(true);
                    navigate(`/admin/forms/${form.id}`);
                  }}
                >
                  <div className={styles.formNavCopy}>
                    <p className={styles.formNavTitle}>{form.name}</p>
                    <p className={styles.formNavMeta}>
                      {form.fields.length} fields ·{' '}
                      {form.id === 'partner-with-us' ? `${form.submissionsCount} submissions` : form.status}
                    </p>
                  </div>
                  <ChevronRightIcon size={13} className={styles.formNavChevron} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Form Builder Card */}
        <div className={`${shared.editorCard} ${!mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={shared.mobileBackRow}>
            <button
              type="button"
              className={shared.mobileBackBtn}
              onClick={() => setMobileShowDetail(false)}
            >
              <ArrowLeftIcon size={14} />
              <span>All forms</span>
            </button>
          </div>

          {selectedForm && (
            <>
              <div className={styles.builderHeader}>
                <div>
                  <p className={shared.editorEyebrow}>EDITING FORM</p>
                  <h2 className={shared.editorHeading}>{selectedForm.name}</h2>
                </div>

                <button
                  type="button"
                  className={`${styles.activeBadgeBtn} ${
                    selectedForm.status === 'Active' ? styles.badgeActive : styles.badgePaused
                  }`}
                  onClick={() => {
                    const nextStatus = selectedForm.status === 'Active' ? 'Paused' : 'Active';
                    updateForm(selectedForm.id, { status: nextStatus });
                    notify(`${selectedForm.name} marked ${nextStatus}`, 'info');
                  }}
                  title="Click to toggle active status"
                >
                  <span className={styles.badgeDot} aria-hidden="true" />
                  <span>{selectedForm.status.toUpperCase()}</span>
                </button>
              </div>

              {/* Ordered Draggable Fields List */}
              <div className={styles.fieldsList}>
                {selectedForm.fields.map((field, index) => (
                  <div
                    key={field.id}
                    draggable
                    onDragStart={() => setDragIndex(index)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropOnRow(index)}
                    className={`${styles.fieldRow} ${dragIndex === index ? styles.fieldRowDragging : ''}`}
                  >
                    <span className={styles.dragHandle} aria-hidden="true" title="Drag to reorder">
                      <GripDotsIcon size={14} />
                    </span>

                    <span className={styles.fieldIndex}>{index + 1}</span>

                    <div className={styles.fieldCopy}>
                      <p className={styles.fieldName}>{field.label}</p>
                      <p className={styles.fieldTypeMeta}>
                        {field.type} · {field.required ? 'Required' : 'Optional'}
                      </p>
                    </div>

                    <AdminActionMenu
                      label={`Options for ${field.label}`}
                      items={[
                        { label: 'Edit field', onClick: () => openEditField(field) },
                        {
                          label: field.required ? 'Mark Optional' : 'Mark Required',
                          onClick: () =>
                            updateForm(selectedForm.id, {
                              fields: selectedForm.fields.map((f) =>
                                f.id === field.id ? { ...f, required: !f.required } : f
                              )
                            })
                        },
                        { label: 'Move up', disabled: index === 0, onClick: () => moveField(index, index - 1) },
                        {
                          label: 'Move down',
                          disabled: index === selectedForm.fields.length - 1,
                          onClick: () => moveField(index, index + 1)
                        },
                        {
                          label: 'Duplicate',
                          onClick: () =>
                            updateForm(selectedForm.id, {
                              fields: [
                                ...selectedForm.fields,
                                { ...field, id: `fld-${Date.now()}`, label: `${field.label} Copy` }
                              ]
                            })
                        },
                        {
                          label: 'Delete field',
                          danger: true,
                          disabled: selectedForm.fields.length <= 1,
                          onClick: () =>
                            updateForm(selectedForm.id, {
                              fields: selectedForm.fields.filter((f) => f.id !== field.id)
                            })
                        }
                      ]}
                    />
                  </div>
                ))}
              </div>

              <button type="button" className={styles.addFieldDashedBtn} onClick={openAddField}>
                + Add field
              </button>

              <div className={styles.successBoxWrap}>
                <label htmlFor="form-success-msg" className={shared.fieldLabel}>
                  Success Message
                </label>
                <textarea
                  id="form-success-msg"
                  value={selectedForm.successMessage}
                  onChange={(e) => updateForm(selectedForm.id, { successMessage: e.target.value })}
                  className={`${shared.textarea} ${styles.successTextarea}`}
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add / Edit Field Overlay Modal */}
      <AdminModal
        isOpen={fieldModal.open}
        onClose={() => setFieldModal({ open: false, mode: 'add', field: null })}
        eyebrow={selectedForm?.name || 'FORM FIELD'}
        title={fieldModal.mode === 'add' ? 'Add form field' : 'Edit form field'}
        maxWidth="32rem"
      >
        <form onSubmit={handleSaveField} className={shared.formStack}>
          <div className={shared.fieldGroup}>
            <label htmlFor="ff-label" className={shared.fieldLabel}>
              Field Label *
            </label>
            <input
              id="ff-label"
              required
              value={fieldDraft.label}
              onChange={(e) => setFieldDraft((p) => ({ ...p, label: e.target.value }))}
              placeholder="e.g. Wholesale Price Point"
              className={shared.input}
            />
          </div>

          <div className={shared.formGrid2}>
            <div className={shared.fieldGroup}>
              <label htmlFor="ff-type" className={shared.fieldLabel}>
                Input Type
              </label>
              <select
                id="ff-type"
                value={fieldDraft.type}
                onChange={(e) => setFieldDraft((p) => ({ ...p, type: e.target.value }))}
                className={shared.select}
              >
                {FIELD_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className={shared.fieldGroup}>
              <span className={shared.fieldLabel}>Validation</span>
              <label className={styles.checkboxBox}>
                <input
                  type="checkbox"
                  checked={fieldDraft.required}
                  onChange={(e) => setFieldDraft((p) => ({ ...p, required: e.target.checked }))}
                  className={shared.rowCheckbox}
                />
                <span>Required field</span>
              </label>
            </div>
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="ff-placeholder" className={shared.fieldLabel}>
              Placeholder Helper
            </label>
            <input
              id="ff-placeholder"
              value={fieldDraft.placeholder}
              onChange={(e) => setFieldDraft((p) => ({ ...p, placeholder: e.target.value }))}
              placeholder="Optional input hint..."
              className={shared.input}
            />
          </div>

          {fieldDraft.type === 'Dropdown' && (
            <div className={shared.fieldGroup}>
              <label htmlFor="ff-options" className={shared.fieldLabel}>
                Dropdown Options (comma separated)
              </label>
              <textarea
                id="ff-options"
                value={fieldDraft.optionsText}
                onChange={(e) => setFieldDraft((p) => ({ ...p, optionsText: e.target.value }))}
                placeholder="Option 1, Option 2, Option 3"
                className={shared.textarea}
              />
            </div>
          )}

          <div className={shared.editorFooter}>
            <button
              type="button"
              className={shared.secondaryBtn}
              onClick={() => setFieldModal({ open: false, mode: 'add', field: null })}
            >
              Cancel
            </button>
            <button type="submit" className={shared.primaryBtn}>
              {fieldModal.mode === 'add' ? 'Add field' : 'Save field'}
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Live Form Schema Preview Modal */}
      <AdminModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        eyebrow="LIVE FORM PREVIEW"
        title={selectedForm?.name || 'Form Preview'}
        maxWidth="36rem"
      >
        {selectedForm && (
          <div className={shared.formStack}>
            {selectedForm.fields.map((field) => (
              <div key={field.id} className={shared.fieldGroup}>
                <label className={shared.fieldLabel}>
                  {field.label} {field.required && '*'}
                </label>
                {field.type === 'Long text' ? (
                  <textarea disabled placeholder={field.placeholder} className={shared.textarea} />
                ) : field.type === 'Dropdown' ? (
                  <select disabled className={shared.select}>
                    <option>{field.placeholder || `Select ${field.label}`}</option>
                    {(field.options || []).map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input disabled placeholder={field.placeholder} className={shared.input} />
                )}
              </div>
            ))}
          </div>
        )}
      </AdminModal>
    </AdminShell>
  );
}
