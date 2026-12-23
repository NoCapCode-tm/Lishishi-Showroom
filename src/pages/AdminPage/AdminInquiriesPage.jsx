import { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader, AdminStatusPill } from '../../components/admin/AdminShell';
import { AdminActionMenu, AdminConfirmModal, AdminModal } from '../../components/admin/AdminOverlays';
import { ExportDownIcon, SearchIcon, ArrowLeftIcon } from '../../components/admin/AdminIcons';
import shared from './adminShared.module.css';
import styles from './AdminInquiriesPage.module.css';

const FILTER_TABS = ['All', 'New', 'Under Review', 'Responded', 'Active Discussion', 'Converted'];
const STATUS_CHOICES = ['New', 'Under Review', 'Responded', 'Active Discussion', 'Converted'];

export function AdminInquiriesPage() {
  const { inquiryId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    inquiries,
    kpis,
    updateInquiryStatus,
    addInquiryNote,
    sendInquiryReply,
    deleteInquiry,
    notify
  } = useAdmin();

  const initialStatusParam = searchParams.get('status');
  const [activeTab, setActiveTab] = useState(
    FILTER_TABS.includes(initialStatusParam) ? initialStatusParam : 'All'
  );
  const [search, setSearch] = useState('');
  const [mobileShowDetail, setMobileShowDetail] = useState(Boolean(inquiryId));
  const [noteText, setNoteText] = useState('');

  const [replyOpen, setReplyOpen] = useState(false);
  const [replyDraft, setReplyDraft] = useState({ subject: '', body: '', markResponded: true });
  const [exportOpen, setExportOpen] = useState(false);
  const [exportScope, setExportScope] = useState('filtered');
  const [archiveConfirmOpen, setArchiveConfirmOpen] = useState(false);

  const noteInputRef = useRef(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((inq) => {
      const matchStatus = activeTab === 'All' || inq.status === activeTab;
      const matchQuery =
        !q ||
        inq.company.toLowerCase().includes(q) ||
        inq.contactName.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.marketInterest.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [inquiries, activeTab, search]);

  const selectedInquiry =
    inquiries.find((i) => i.id === inquiryId) || filtered[0] || inquiries[0];

  useEffect(() => {
    if (inquiryId) setMobileShowDetail(true);
  }, [inquiryId]);

  const kpiCards = [
    { label: 'New Requests', count: kpis.newInquiries, filter: 'New' },
    { label: 'Under Review', count: kpis.underReview, filter: 'Under Review' },
    { label: 'Responded', count: kpis.responded, filter: 'Responded' },
    { label: 'Active Discussions', count: kpis.activeDiscussions, filter: 'Active Discussion' },
    { label: 'Converted Partners', count: kpis.converted, filter: 'Converted' }
  ];

  const handleSelectTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'All') {
      searchParams.delete('status');
    } else {
      searchParams.set('status', tab);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const openReplyComposer = () => {
    if (!selectedInquiry) return;
    setReplyDraft({
      subject: `Re: Lishishi Showroom — ${selectedInquiry.company}`,
      body: `Dear ${selectedInquiry.contactName.split(' ')[0]},\n\nThank you for reaching out to Lishishi Showroom in Seoul regarding ${selectedInquiry.marketInterest}.\n\nWe would welcome an introductory conversation next week.\n\nWarm regards,\nLishishi Showroom`,
      markResponded: true
    });
    setReplyOpen(true);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!selectedInquiry || !replyDraft.body.trim()) return;
    sendInquiryReply(selectedInquiry.id, {
      subject: replyDraft.subject,
      message: replyDraft.body,
      markResponded: replyDraft.markResponded
    });
    setReplyOpen(false);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!selectedInquiry || !noteText.trim()) return;
    addInquiryNote(selectedInquiry.id, noteText);
    setNoteText('');
  };

  const handleExportCsv = () => {
    const rows = exportScope === 'all' ? inquiries : filtered;
    const header = ['Company', 'Contact', 'Email', 'Country', 'Market Interest', 'Source', 'Status', 'Date', 'Message'];
    const escapeCell = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
    const csv = [
      header.join(','),
      ...rows.map((r) =>
        [r.company, r.contactName, r.email, r.country, r.marketInterest, r.source, r.status, r.dateLabel, r.message]
          .map(escapeCell)
          .join(',')
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lishishi-inquiries-${exportScope}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportOpen(false);
    notify(`Exported ${rows.length} inquiries to CSV`);
  };

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Inquiries', to: '/admin/inquiries' },
        ...(inquiryId && selectedInquiry ? [{ label: selectedInquiry.company }] : [])
      ]}
    >
      <SeoHead title="Inquiries | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="MANAGEMENT"
        title="Inquiries"
        subtitle="Review and track incoming brand, retail and collaboration requests."
        actions={
          <button type="button" className={shared.secondaryBtn} onClick={() => setExportOpen(true)}>
            <ExportDownIcon size={14} />
            <span>Export</span>
          </button>
        }
      />

      {/* 5 Status KPI Summary Cards */}
      <section aria-label="Inquiry pipeline summary" className={styles.kpiRow}>
        {kpiCards.map((card) => {
          const isFiltered = activeTab === card.filter;
          return (
            <button
              key={card.label}
              type="button"
              className={`${styles.kpiSummaryCard} ${isFiltered ? styles.kpiSummaryActive : ''}`}
              onClick={() => handleSelectTab(isFiltered ? 'All' : card.filter)}
            >
              <span className={styles.kpiNumber}>{String(card.count).padStart(2, '0')}</span>
              <span className={styles.kpiCaption}>{card.label}</span>
            </button>
          );
        })}
      </section>

      {/* Filter Pills & Search Bar */}
      <div className={styles.filterToolbar}>
        <div className={styles.tabsRow} role="tablist" aria-label="Filter inquiries by stage">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                className={`${styles.tabBtn} ${active ? styles.tabBtnActive : ''}`}
                onClick={() => handleSelectTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className={styles.searchWrap}>
          <SearchIcon size={14} className={shared.searchBoxIcon} />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search inquiries..."
            aria-label="Search inquiries"
            className={shared.searchInput}
          />
        </div>
      </div>

      {/* Master-Detail CRM Workspace */}
      <div className={styles.crmGrid}>
        {/* Left Inquiries Queue */}
        <div className={`${styles.queueCol} ${mobileShowDetail ? shared.mobileHide : ''}`}>
          {filtered.map((inq) => {
            const active = selectedInquiry?.id === inq.id;
            return (
              <button
                key={inq.id}
                type="button"
                className={`${styles.inquiryItemCard} ${active ? styles.inquiryItemActive : ''}`}
                onClick={() => {
                  setMobileShowDetail(true);
                  navigate(`/admin/inquiries/${inq.id}`);
                }}
              >
                <div className={styles.inquiryItemMain}>
                  <span className={`${styles.avatarCircle} ${active ? styles.avatarLight : styles.avatarDark}`}>
                    {inq.initials}
                  </span>
                  <div className={styles.inquiryItemCopy}>
                    <p className={styles.inquiryCompany}>{inq.company}</p>
                    <p className={styles.inquirySubtitle}>
                      {inq.contactName} · {inq.source}
                    </p>
                  </div>
                </div>
                <div className={styles.inquiryItemRight}>
                  <AdminStatusPill status={inq.status} onDark={active} />
                  <span className={styles.inquiryDate}>{inq.dateLabel}</span>
                </div>
              </button>
            );
          })}

          {filtered.length === 0 && (
            <div className={shared.card}>
              <p className={shared.emptyState}>No inquiries match this stage filter.</p>
            </div>
          )}
        </div>

        {/* Right Detail Panel */}
        <div className={`${shared.editorCard} ${!mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={shared.mobileBackRow}>
            <button
              type="button"
              className={shared.mobileBackBtn}
              onClick={() => setMobileShowDetail(false)}
            >
              <ArrowLeftIcon size={14} />
              <span>All inquiries</span>
            </button>
          </div>

          {selectedInquiry ? (
            <>
              <div className={styles.detailHeader}>
                <div className={styles.detailIdentity}>
                  <span className={styles.detailAvatar}>{selectedInquiry.initials}</span>
                  <div>
                    <p className={shared.editorEyebrow}>{selectedInquiry.sourceUpper || selectedInquiry.source}</p>
                    <h2 className={styles.detailCompany}>{selectedInquiry.company}</h2>
                    <p className={styles.detailPerson}>
                      {selectedInquiry.contactName} · {selectedInquiry.country}
                    </p>
                  </div>
                </div>

                <AdminActionMenu
                  label={`Actions for ${selectedInquiry.company}`}
                  items={[
                    {
                      label: 'Copy email address',
                      onClick: () => {
                        if (typeof navigator !== 'undefined' && navigator.clipboard) {
                          navigator.clipboard.writeText(selectedInquiry.email);
                        }
                        notify(`Copied ${selectedInquiry.email}`);
                      }
                    },
                    { label: 'Send reply', onClick: openReplyComposer },
                    {
                      label: 'Archive inquiry',
                      danger: true,
                      disabled: inquiries.length <= 1,
                      onClick: () => setArchiveConfirmOpen(true)
                    }
                  ]}
                />
              </div>

              {/* Action Controls Bar */}
              <div className={styles.actionBar}>
                <div className={styles.actionButtons}>
                  <button type="button" className={shared.primaryBtn} onClick={openReplyComposer}>
                    Reply
                  </button>
                  <button
                    type="button"
                    className={shared.secondaryBtn}
                    onClick={() => noteInputRef.current?.focus()}
                  >
                    Add note
                  </button>
                </div>

                <select
                  aria-label="Update inquiry status"
                  value={selectedInquiry.status}
                  onChange={(e) => updateInquiryStatus(selectedInquiry.id, e.target.value)}
                  className={styles.statusSelect}
                >
                  {STATUS_CHOICES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message Quote */}
              <div className={styles.messageBlock}>
                <p className={styles.originalMeta}>Original inquiry · {selectedInquiry.dateLabel}</p>
                <p className={styles.messageCopy}>{selectedInquiry.message}</p>
              </div>

              {/* 3+ Metadata Boxes */}
              <div className={styles.metaBoxesGrid}>
                <div className={styles.metaBox}>
                  <p className={styles.metaLabel}>EMAIL</p>
                  <p className={styles.metaValue}>{selectedInquiry.email}</p>
                </div>
                <div className={styles.metaBox}>
                  <p className={styles.metaLabel}>MARKET INTEREST</p>
                  <p className={styles.metaValue}>{selectedInquiry.marketInterest}</p>
                </div>
                <div className={styles.metaBox}>
                  <p className={styles.metaLabel}>SOURCE</p>
                  <p className={styles.metaValue}>{selectedInquiry.source}</p>
                </div>
                {selectedInquiry.category && (
                  <div className={styles.metaBox}>
                    <p className={styles.metaLabel}>CATEGORY</p>
                    <p className={styles.metaValue}>{selectedInquiry.category}</p>
                  </div>
                )}
                {selectedInquiry.website && (
                  <div className={styles.metaBox}>
                    <p className={styles.metaLabel}>WEBSITE</p>
                    <p className={styles.metaValue}>{selectedInquiry.website}</p>
                  </div>
                )}
                {selectedInquiry.currentMarkets && (
                  <div className={styles.metaBox}>
                    <p className={styles.metaLabel}>CURRENT MARKETS</p>
                    <p className={styles.metaValue}>{selectedInquiry.currentMarkets}</p>
                  </div>
                )}
              </div>

              {/* Internal Notes if present */}
              {selectedInquiry.notes && selectedInquiry.notes.length > 0 && (
                <div className={styles.notesSection}>
                  <h3 className={styles.sectionSubhead}>Internal notes</h3>
                  <div className={styles.notesList}>
                    {selectedInquiry.notes.map((n) => (
                      <div key={n.id} className={styles.noteBubble}>
                        <div className={styles.noteMetaRow}>
                          <span>{n.author}</span>
                          <span>{n.time}</span>
                        </div>
                        <p className={styles.noteBody}>{n.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Activity Timeline */}
              <div className={styles.activitySection}>
                <h3 className={styles.sectionSubhead}>Activity</h3>
                <ul className={styles.activityTimeline}>
                  {selectedInquiry.activity.map((item) => (
                    <li key={item.id} className={styles.activityLine}>
                      <div className={styles.activityLeft}>
                        <span className={styles.activityBullet} aria-hidden="true" />
                        <span className={styles.activityText}>{item.text}</span>
                      </div>
                      <span className={styles.activityTimestamp}>{item.timestamp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Internal Note Form */}
              <form onSubmit={handleAddNote} className={styles.noteComposerForm}>
                <textarea
                  ref={noteInputRef}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Write an internal note..."
                  aria-label="Write an internal note"
                  className={styles.noteTextarea}
                />
                <div className={styles.noteSubmitWrap}>
                  <button type="submit" className={shared.primaryBtn}>
                    Add note
                  </button>
                </div>
              </form>
            </>
          ) : (
            <p className={shared.emptyState}>Select an inquiry to inspect details.</p>
          )}
        </div>
      </div>

      {/* Reply Composer Modal Overlay */}
      <AdminModal
        isOpen={replyOpen}
        onClose={() => setReplyOpen(false)}
        eyebrow={`REPLY TO ${selectedInquiry?.company?.toUpperCase() || ''}`}
        title={`Compose reply to ${selectedInquiry?.contactName || ''}`}
        maxWidth="38rem"
      >
        <form onSubmit={handleSendReply} className={shared.formStack}>
          <div className={shared.fieldGroup}>
            <label htmlFor="rep-to" className={shared.fieldLabel}>
              Recipient
            </label>
            <input id="rep-to" disabled value={selectedInquiry?.email || ''} className={shared.input} />
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="rep-subj" className={shared.fieldLabel}>
              Subject
            </label>
            <input
              id="rep-subj"
              required
              value={replyDraft.subject}
              onChange={(e) => setReplyDraft((p) => ({ ...p, subject: e.target.value }))}
              className={shared.input}
            />
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="rep-body" className={shared.fieldLabel}>
              Message
            </label>
            <textarea
              id="rep-body"
              required
              value={replyDraft.body}
              onChange={(e) => setReplyDraft((p) => ({ ...p, body: e.target.value }))}
              className={shared.textarea}
              style={{ minHeight: '9.5rem' }}
            />
          </div>

          <label className={styles.replyCheckboxRow}>
            <input
              type="checkbox"
              checked={replyDraft.markResponded}
              onChange={(e) => setReplyDraft((p) => ({ ...p, markResponded: e.target.checked }))}
              className={shared.rowCheckbox}
            />
            <span>Automatically mark inquiry status as Responded</span>
          </label>

          <div className={shared.editorFooter}>
            <button type="button" className={shared.secondaryBtn} onClick={() => setReplyOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={shared.primaryBtn}>
              Record & send reply
            </button>
          </div>
        </form>
      </AdminModal>

      {/* CSV Export Overlay Modal */}
      <AdminModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        eyebrow="EXPORT WORKSPACE DATA"
        title="Export inquiries to CSV"
        maxWidth="29rem"
      >
        <div className={shared.formStack}>
          <div className={shared.fieldGroup}>
            <label htmlFor="exp-scope" className={shared.fieldLabel}>
              Dataset Scope
            </label>
            <select
              id="exp-scope"
              value={exportScope}
              onChange={(e) => setExportScope(e.target.value)}
              className={shared.select}
            >
              <option value="filtered">Current view ({filtered.length} inquiries)</option>
              <option value="all">All workspace inquiries ({inquiries.length} inquiries)</option>
            </select>
          </div>
          <div className={shared.editorFooter}>
            <button type="button" className={shared.secondaryBtn} onClick={() => setExportOpen(false)}>
              Cancel
            </button>
            <button type="button" className={shared.primaryBtn} onClick={handleExportCsv}>
              Download CSV
            </button>
          </div>
        </div>
      </AdminModal>

      <AdminConfirmModal
        isOpen={archiveConfirmOpen}
        onClose={() => setArchiveConfirmOpen(false)}
        onConfirm={() => {
          deleteInquiry(selectedInquiry.id);
          navigate('/admin/inquiries');
        }}
        title={`Archive ${selectedInquiry?.company}?`}
        message="Archiving removes this inquiry from the active queue."
        confirmLabel="Archive inquiry"
      />
    </AdminShell>
  );
}
