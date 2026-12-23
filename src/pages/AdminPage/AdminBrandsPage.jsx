import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { SeoHead } from '../../seo/SeoHead';
import { useAdmin } from '../../context/AdminContext';
import { AdminShell, AdminPageHeader, AdminStatusPill } from '../../components/admin/AdminShell';
import { AdminThumb } from '../../components/admin/AdminMedia';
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

const PAGE_SIZE = 8;

export function AdminBrandsPage() {
  const navigate = useNavigate();
  const { brands, createBrand, updateBrand, deleteBrands } = useAdmin();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortMode, setSortMode] = useState('date'); // date | name | category
  const [page, setPage] = useState(1);
  const [selectedSlugs, setSelectedSlugs] = useState([]);

  const [createOpen, setCreateOpen] = useState(false);
  const [newBrand, setNewBrand] = useState({
    name: '',
    categoryLabel: 'Luxury Resortwear',
    originCategory: 'FRANCE · LUXURY RESORTWEAR',
    status: 'Draft',
    cardSummary: ''
  });
  const [deleteTargetSlugs, setDeleteTargetSlugs] = useState(null);

  const categories = useMemo(
    () => [...new Set(brands.map((b) => b.categoryLabel).filter(Boolean))],
    [brands]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = brands.filter((b) => {
      const matchSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.categoryLabel?.toLowerCase().includes(q) ||
        b.apacPresence?.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'All' || b.status === statusFilter;
      const matchCat = categoryFilter === 'All' || b.categoryLabel === categoryFilter;
      return matchSearch && matchStatus && matchCat;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'name') return a.name.localeCompare(b.name);
      if (sortMode === 'category') return (a.categoryLabel || '').localeCompare(b.categoryLabel || '');
      return (b.updatedIso || '').localeCompare(a.updatedIso || '');
    });
  }, [brands, search, statusFilter, categoryFilter, sortMode]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const allOnPageSelected =
    paged.length > 0 && paged.every((item) => selectedSlugs.includes(item.slug));

  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      setSelectedSlugs((prev) => prev.filter((s) => !paged.some((p) => p.slug === s)));
    } else {
      setSelectedSlugs((prev) => [...new Set([...prev, ...paged.map((p) => p.slug)])]);
    }
  };

  const toggleRow = (slug) => {
    setSelectedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const cycleSort = () => {
    setSortMode((prev) => (prev === 'date' ? 'name' : prev === 'name' ? 'category' : 'date'));
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newBrand.name.trim()) return;
    const created = createBrand(newBrand);
    setCreateOpen(false);
    setNewBrand({
      name: '',
      categoryLabel: 'Luxury Resortwear',
      originCategory: 'FRANCE · LUXURY RESORTWEAR',
      status: 'Draft',
      cardSummary: ''
    });
    navigate(`/admin/brands/${created.slug}`);
  };

  return (
    <AdminShell breadcrumbs={[{ label: 'Brands', to: '/admin/brands' }]}>
      <SeoHead title="Brands | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="PORTFOLIO"
        title="Brands"
        subtitle="Manage represented brands and collection pages."
        actions={
          <button type="button" className={shared.primaryBtn} onClick={() => setCreateOpen(true)}>
            + Create brand
          </button>
        }
      />

      {/* Search & Filter Toolbar */}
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
            aria-label="Search brands"
            className={shared.searchInput}
          />
        </div>

        <div className={shared.filterSelectWrap}>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className={shared.filterSelect}
          >
            <option value="All">All status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
            <option value="Review">Review</option>
          </select>
          <ChevronDownIcon size={12} className={shared.filterSelectIcon} />
        </div>

        <div className={shared.filterSelectWrap}>
          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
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

        <button type="button" className={shared.sortBtn} onClick={cycleSort}>
          <SortIcon size={14} />
          <span>
            Sort{sortMode === 'name' ? ': A–Z' : sortMode === 'category' ? ': Category' : ''}
          </span>
        </button>
      </div>

      {/* Bulk Action Overlay Bar */}
      {selectedSlugs.length > 0 && (
        <div className={shared.bulkBar}>
          <span>{selectedSlugs.length} brand(s) selected</span>
          <div className={shared.bulkActions}>
            <button
              type="button"
              className={shared.bulkBtn}
              onClick={() => {
                selectedSlugs.forEach((s) => updateBrand(s, { status: 'Published' }));
                setSelectedSlugs([]);
              }}
            >
              Publish
            </button>
            <button
              type="button"
              className={shared.bulkBtn}
              onClick={() => {
                selectedSlugs.forEach((s) => updateBrand(s, { status: 'Draft' }));
                setSelectedSlugs([]);
              }}
            >
              Set Draft
            </button>
            <button
              type="button"
              className={`${shared.bulkBtn} ${shared.bulkBtnDanger}`}
              onClick={() => setDeleteTargetSlugs(selectedSlugs)}
            >
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Brands Table */}
      <div className={shared.tableCard}>
        <div className={shared.tableScroll}>
          <table className={shared.table}>
            <thead>
              <tr>
                <th>
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all brands on page"
                    className={shared.rowCheckbox}
                  />
                </th>
                <th>Brand</th>
                <th>Category</th>
                <th>Status</th>
                <th>Last updated</th>
                <th aria-label="Row actions" />
              </tr>
            </thead>
            <tbody>
              {paged.map((brand) => (
                <tr
                  key={brand.slug}
                  className={shared.tableRow}
                  onClick={() => navigate(`/admin/brands/${brand.slug}`)}
                >
                  <td onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedSlugs.includes(brand.slug)}
                      onChange={() => toggleRow(brand.slug)}
                      aria-label={`Select ${brand.name}`}
                      className={shared.rowCheckbox}
                    />
                  </td>
                  <td>
                    <div className={shared.itemIdentityCell}>
                      <AdminThumb
                        mediaKey={brand.cardMediaKey}
                        customSrc={brand.customCardSrc}
                        alt={brand.name}
                        className={shared.tableThumb}
                      />
                      <span className={shared.itemPrimaryName}>{brand.name}</span>
                    </div>
                  </td>
                  <td>{brand.categoryLabel}</td>
                  <td>
                    <AdminStatusPill status={brand.status} />
                  </td>
                  <td>{brand.updatedAt}</td>
                  <td onClick={(e) => e.stopPropagation()}>
                    <AdminActionMenu
                      label={`Actions for ${brand.name}`}
                      items={[
                        {
                          label: 'Edit brand page',
                          onClick: () => navigate(`/admin/brands/${brand.slug}`)
                        },
                        {
                          label: 'View live brand',
                          onClick: () => navigate(`/brands/${brand.slug}`)
                        },
                        {
                          label: brand.status === 'Published' ? 'Move to Draft' : 'Publish',
                          onClick: () =>
                            updateBrand(brand.slug, {
                              status: brand.status === 'Published' ? 'Draft' : 'Published'
                            })
                        },
                        {
                          label: 'Duplicate',
                          onClick: () =>
                            createBrand({
                              ...brand,
                              name: `${brand.name} Copy`,
                              status: 'Draft'
                            })
                        },
                        {
                          label: 'Delete',
                          danger: true,
                          disabled: brands.length <= 1,
                          onClick: () => setDeleteTargetSlugs([brand.slug])
                        }
                      ]}
                    />
                  </td>
                </tr>
              ))}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={6} className={shared.emptyState}>
                    No brands match your active search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Count & Pagination */}
      <div className={shared.tableFooter}>
        <span className={shared.tableCount}>
          {filtered.length} {filtered.length === 1 ? 'brand' : 'brands'}
        </span>

        <div className={shared.pagination} aria-label="Pagination">
          <button
            type="button"
            className={shared.pageBtn}
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <ArrowLeftIcon size={12} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              className={`${shared.pageBtn} ${num === safePage ? shared.pageBtnActive : ''}`}
              onClick={() => setPage(num)}
            >
              {num}
            </button>
          ))}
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

      {/* Create Brand Overlay Modal */}
      <AdminModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        eyebrow="PORTFOLIO"
        title="Create represented brand"
        maxWidth="36rem"
      >
        <form onSubmit={handleCreateSubmit} className={shared.formStack}>
          <div className={shared.formGrid2}>
            <div className={shared.fieldGroup}>
              <label htmlFor="nb-name" className={shared.fieldLabel}>
                Brand Name *
              </label>
              <input
                id="nb-name"
                required
                value={newBrand.name}
                onChange={(e) => setNewBrand((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Maison Lumière"
                className={shared.input}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nb-cat" className={shared.fieldLabel}>
                Category
              </label>
              <input
                id="nb-cat"
                value={newBrand.categoryLabel}
                onChange={(e) => setNewBrand((p) => ({ ...p, categoryLabel: e.target.value }))}
                className={shared.input}
              />
            </div>
          </div>

          <div className={shared.formGrid2}>
            <div className={shared.fieldGroup}>
              <label htmlFor="nb-origin" className={shared.fieldLabel}>
                Origin Line
              </label>
              <input
                id="nb-origin"
                value={newBrand.originCategory}
                onChange={(e) => setNewBrand((p) => ({ ...p, originCategory: e.target.value }))}
                className={shared.input}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nb-status" className={shared.fieldLabel}>
                Initial Status
              </label>
              <select
                id="nb-status"
                value={newBrand.status}
                onChange={(e) => setNewBrand((p) => ({ ...p, status: e.target.value }))}
                className={shared.select}
              >
                <option value="Draft">Draft</option>
                <option value="Review">Review</option>
                <option value="Published">Published</option>
              </select>
            </div>
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="nb-summary" className={shared.fieldLabel}>
              Editorial Summary
            </label>
            <textarea
              id="nb-summary"
              value={newBrand.cardSummary}
              onChange={(e) => setNewBrand((p) => ({ ...p, cardSummary: e.target.value }))}
              placeholder="One-sentence positioning statement for the portfolio card..."
              className={shared.textarea}
            />
          </div>

          <div className={shared.editorFooter}>
            <button type="button" className={shared.secondaryBtn} onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={shared.primaryBtn}>
              Create & open editor
            </button>
          </div>
        </form>
      </AdminModal>

      <AdminConfirmModal
        isOpen={Boolean(deleteTargetSlugs)}
        onClose={() => setDeleteTargetSlugs(null)}
        onConfirm={() => {
          deleteBrands(deleteTargetSlugs || []);
          setSelectedSlugs([]);
        }}
        title="Delete selected brand(s)?"
        message="This removes the selected brand page(s) from the studio portfolio workspace."
        confirmLabel="Delete brand"
      />
    </AdminShell>
  );
}
