import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader, AdminStatusPill } from '../../components/admin/AdminShell';
import { AdminThumb, resolveAdminMedia } from '../../components/admin/AdminMedia';
import {
  AdminActionMenu,
  AdminConfirmModal,
  AdminModal
} from '../../components/admin/AdminOverlays';
import {
  SearchIcon,
  SortIcon,
  ChevronDownIcon,
  ArrowLeftIcon
} from '../../components/admin/AdminIcons';
import { ArrowRight } from '../../components/common/ArrowIcon';
import shared from './adminShared.module.css';
import subStyles from './AdminSubPages.module.css';

const PAGE_SIZE = 8;

export function AdminNewslettersPage() {
  const navigate = useNavigate();
  const { newsletters, createNewsletter, updateNewsletter, deleteNewsletters } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortMode, setSortMode] = useState('date');
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState([]);

  const [createOpen, setCreateOpen] = useState(false);
  const [previewIssue, setPreviewIssue] = useState(null);
  const [deleteTargetIds, setDeleteTargetIds] = useState(null);

  const [newIssue, setNewIssue] = useState({
    edition: '',
    category: 'Monthly Brief',
    status: 'Draft',
    subjectLine: ''
  });

  const categories = useMemo(
    () => [...new Set(newsletters.map((n) => n.category).filter(Boolean))],
    [newsletters]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = newsletters.filter((n) => {
      const matchSearch =
        !q ||
        n.edition.toLowerCase().includes(q) ||
        n.category?.toLowerCase().includes(q) ||
        n.subjectLine?.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || n.status === statusFilter;
      const matchCat = categoryFilter === 'All' || n.category === categoryFilter;
      return matchSearch && matchStatus && matchCat;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'title') return a.edition.localeCompare(b.edition);
      return (b.publishIso || '').localeCompare(a.publishIso || '');
    });
  }, [newsletters, search, statusFilter, categoryFilter, sortMode]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newIssue.edition.trim()) return;
    const created = createNewsletter(newIssue);
    setCreateOpen(false);
    setNewIssue({ edition: '', category: 'Monthly Brief', status: 'Draft', subjectLine: '' });
    navigate(`/admin/newsletters/${created.id}`);
  };

  const previewMedia = previewIssue
    ? resolveAdminMedia(previewIssue.mediaKey, previewIssue.customSrc, previewIssue.customMeta)
    : null;

  return (
    <AdminShell breadcrumbs={[{ label: 'Newsletters', to: '/admin/newsletters' }]}>
      <SeoHead title="Newsletters | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="APAC LUXURY BRIEF"
        title="Newsletters"
        subtitle="Create and preview editorial email editions."
        actions={
          <button type="button" className={shared.primaryBtn} onClick={() => setCreateOpen(true)}>
            + Create newsletter
          </button>
        }
      />

      <div className={shared.toolbar}>
        <div className={shared.toolbarSearch}>
          <SearchIcon size={14} className={shared.searchBoxIcon} />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search content..."
            aria-label="Search newsletters"
            className={shared.searchInput}
          />
        </div>

        <div className={shared.filterSelectWrap}>
          <select
            aria-label="Filter editions by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={shared.filterSelect}
          >
            <option value="All">All status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>
          <ChevronDownIcon size={12} className={shared.filterSelectIcon} />
        </div>

        <div className={shared.filterSelectWrap}>
          <select
            aria-label="Filter editions by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={shared.filterSelect}
          >
            <option value="All">All categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <ChevronDownIcon size={12} className={shared.filterSelectIcon} />
        </div>

        <button
          type="button"
          className={shared.sortBtn}
          onClick={() => setSortMode((prev) => (prev === 'date' ? 'title' : 'date'))}
        >
          <SortIcon size={14} />
          <span>Sort{sortMode === 'title' ? ': Title' : ''}</span>
        </button>
      </div>

      {selectedIds.length > 0 && (
        <div className={shared.bulkBar}>
          <span>{selectedIds.length} edition(s) selected</span>
          <div className={shared.bulkActions}>
            <button
              type="button"
              className={shared.bulkBtn}
              onClick={() => {
                selectedIds.forEach((id) => updateNewsletter(id, { status: 'Published' }));
                setSelectedIds([]);
              }}
            >
              Publish
            </button>
            <button
              type="button"
              className={`${shared.bulkBtn} ${shared.bulkBtnDanger}`}
              onClick={() => setDeleteTargetIds(selectedIds)}
            >
              Delete
            </button>
          </div>
        </div>
      )}

      <div className={shared.tableCard}>
        <div className={shared.tableScroll}>
          <table className={shared.table}>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    aria-label="Select all editions"
                    checked={paged.length > 0 && paged.every((p) => selectedIds.includes(p.id))}
                    onChange={(e) =>
                      setSelectedIds(e.target.checked ? paged.map((p) => p.id) : [])
                    }
                    className={shared.rowCheckbox}
                  />
                </th>
                <th>Edition</th>
                <th>Category</th>
                <th>Status</th>
                <th>Publish date</th>
                <th aria-label="Edition actions" />
              </tr>
            </thead>
            <tbody>
              {paged.map((issue) => (
                <tr
                  key={issue.id}
                  className={shared.tableRow}
                  onClick={() => navigate(`/admin/newsletters/${issue.id}`)}
                >
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(issue.id)}
                      onChange={() =>
                        setSelectedIds((prev) =>
                          prev.includes(issue.id)
                            ? prev.filter((item) => item !== issue.id)
                            : [...prev, issue.id]
                        )
                      }
                      aria-label={`Select ${issue.edition}`}
                      className={shared.rowCheckbox}
                    />
                  </td>
                  <td>
                    <div className={shared.itemIdentityCell}>
                      <AdminThumb
                        mediaKey={issue.mediaKey}
                        customSrc={issue.customSrc}
                        alt={issue.edition}
                        className={shared.tableThumb}
                      />
                      <span className={shared.itemPrimaryName}>{issue.edition}</span>
                    </div>
                  </td>
                  <td>{issue.category}</td>
                  <td>
                    <AdminStatusPill status={issue.status} />
                  </td>
                  <td>{issue.publishDate}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <AdminActionMenu
                      label={`Actions for ${issue.edition}`}
                      items={[
                        {
                          label: 'Edit edition',
                          onClick: () => navigate(`/admin/newsletters/${issue.id}`)
                        },
                        {
                          label: 'Preview email',
                          onClick: () => setPreviewIssue(issue)
                        },
                        {
                          label: issue.status === 'Published' ? 'Revert to Draft' : 'Publish',
                          onClick: () =>
                            updateNewsletter(issue.id, {
                              status: issue.status === 'Published' ? 'Draft' : 'Published'
                            })
                        },
                        {
                          label: 'Duplicate',
                          onClick: () =>
                            createNewsletter({
                              ...issue,
                              edition: `${issue.edition} Copy`,
                              status: 'Draft'
                            })
                        },
                        {
                          label: 'Delete',
                          danger: true,
                          disabled: newsletters.length <= 1,
                          onClick: () => setDeleteTargetIds([issue.id])
                        }
                      ]}
                    />
                  </td>
                </tr>
              ))}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={6} className={shared.emptyState}>
                    No newsletter editions match your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className={shared.tableFooter}>
        <span className={shared.tableCount}>
          {filtered.length} {filtered.length === 1 ? 'edition' : 'editions'}
        </span>
        <div className={shared.pagination}>
          <button
            type="button"
            className={shared.pageBtn}
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <ArrowLeftIcon size={12} />
          </button>
          <button type="button" className={`${shared.pageBtn} ${shared.pageBtnActive}`}>
            {safePage}
          </button>
          <button
            type="button"
            className={shared.pageBtn}
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
          >
            <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Create Newsletter Overlay */}
      <AdminModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        eyebrow="APAC LUXURY BRIEF"
        title="Create newsletter edition"
        maxWidth="34rem"
      >
        <form onSubmit={handleCreateSubmit} className={shared.formStack}>
          <div className={shared.fieldGroup}>
            <label htmlFor="nn-edition" className={shared.fieldLabel}>
              Edition Name *
            </label>
            <input
              id="nn-edition"
              required
              value={newIssue.edition}
              onChange={(e) => setNewIssue((p) => ({ ...p, edition: e.target.value }))}
              placeholder="e.g. APAC Luxury Brief · Issue 09"
              className={shared.input}
            />
          </div>

          <div className={shared.formGrid2}>
            <div className={shared.fieldGroup}>
              <label htmlFor="nn-cat" className={shared.fieldLabel}>
                Category
              </label>
              <input
                id="nn-cat"
                value={newIssue.category}
                onChange={(e) => setNewIssue((p) => ({ ...p, category: e.target.value }))}
                className={shared.input}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nn-status" className={shared.fieldLabel}>
                Status
              </label>
              <select
                id="nn-status"
                value={newIssue.status}
                onChange={(e) => setNewIssue((p) => ({ ...p, status: e.target.value }))}
                className={shared.select}
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
              </select>
            </div>
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="nn-subj" className={shared.fieldLabel}>
              Email Subject Line
            </label>
            <input
              id="nn-subj"
              value={newIssue.subjectLine}
              onChange={(e) => setNewIssue((p) => ({ ...p, subjectLine: e.target.value }))}
              placeholder="Headline shown in recipient inbox..."
              className={shared.input}
            />
          </div>

          <div className={shared.editorFooter}>
            <button type="button" className={shared.secondaryBtn} onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={shared.primaryBtn}>
              Create & compose
            </button>
          </div>
        </form>
      </AdminModal>

      {/* Email Preview Overlay */}
      <AdminModal
        isOpen={Boolean(previewIssue)}
        onClose={() => setPreviewIssue(null)}
        eyebrow="EDITORIAL EMAIL PREVIEW"
        title={previewIssue?.edition || 'Preview'}
        maxWidth="42rem"
      >
        {previewIssue && previewMedia && (
          <div className={subStyles.emailPreviewShell}>
            <div className={subStyles.emailPreviewHeader}>
              <p className={subStyles.emailSubject}>Subject: {previewIssue.subjectLine}</p>
              <p className={subStyles.emailPreheader}>{previewIssue.preheader}</p>
            </div>
            <article className={subStyles.emailPaper}>
              <p className={subStyles.emailLogoHeader}>LISHISHI SHOWROOM · SEOUL</p>
              <h3 className={subStyles.emailHeadline}>{previewIssue.edition}</h3>
              <img src={previewMedia.src} alt={previewIssue.edition} className={subStyles.emailHeroImg} />
              <p className={subStyles.emailLead}>{previewIssue.leadEssay}</p>
              {(previewIssue.bodyParagraphs || []).map((para, idx) => (
                <p key={idx} className={subStyles.emailPara}>
                  {para}
                </p>
              ))}
              {previewIssue.featuredHighlight && (
                <blockquote className={subStyles.emailQuote}>{previewIssue.featuredHighlight}</blockquote>
              )}
            </article>
          </div>
        )}
      </AdminModal>

      <AdminConfirmModal
        isOpen={Boolean(deleteTargetIds)}
        onClose={() => setDeleteTargetIds(null)}
        onConfirm={() => {
          deleteNewsletters(deleteTargetIds || []);
          setSelectedIds([]);
        }}
        title="Delete newsletter edition(s)?"
        message="This permanently removes the selected newsletter draft or issue from this workspace."
        confirmLabel="Delete edition"
      />
    </AdminShell>
  );
}
