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
import { SearchIcon, ArrowLeftIcon } from '../../components/admin/AdminIcons';
import shared from './adminShared.module.css';

const STATUS_OPTIONS = [
  'Active market',
  'Core market',
  'Core hub',
  'Priority market',
  'Regional connector',
  'Growth market',
  'Emerging priority',
  'Selective market',
  'Established market',
  'Boutique market'
];

export function AdminMarketsPage() {
  const { marketId } = useParams();
  const navigate = useNavigate();
  const { markets, upsertMarket, deleteMarket, setHasUnsavedChanges, notify } = useAdmin();

  const [search, setSearch] = useState('');
  const [mobileShowDetail, setMobileShowDetail] = useState(Boolean(marketId));
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const selectedMarket = markets.find((m) => m.id === marketId) || markets[0];
  const [draft, setDraft] = useState(selectedMarket || {});

  const [newForm, setNewForm] = useState({
    name: '',
    status: 'Active market',
    keyCities: '',
    description: '',
    opportunities: '',
    featuredBrands: 'Maison Viure · Lishishi Cashmere',
    ctaLabel: 'Discuss this market',
    mediaKey: 'contactShowroom'
  });

  useEffect(() => {
    if (selectedMarket) {
      setDraft({ ...selectedMarket });
    }
  }, [selectedMarket]);

  useEffect(() => {
    if (marketId) setMobileShowDetail(true);
  }, [marketId]);

  const filteredMarkets = markets.filter(
    (m) => !search.trim() || m.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  const handleFieldChange = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    setHasUnsavedChanges(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!draft.name?.trim()) {
      notify('Country name is required', 'info');
      return;
    }
    upsertMarket(draft);
  };

  const handleDiscard = () => {
    if (selectedMarket) {
      setDraft({ ...selectedMarket });
      setHasUnsavedChanges(false);
      notify('Reverted unsaved market edits', 'info');
    }
  };

  const handleCreateMarket = (e) => {
    e.preventDefault();
    if (!newForm.name.trim()) return;
    upsertMarket(newForm);
    const createdSlug = newForm.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    setAddModalOpen(false);
    setNewForm({
      name: '',
      status: 'Active market',
      keyCities: '',
      description: '',
      opportunities: '',
      featuredBrands: 'Maison Viure · Lishishi Cashmere',
      ctaLabel: 'Discuss this market',
      mediaKey: 'contactShowroom'
    });
    navigate(`/admin/markets/${createdSlug}`);
  };

  const mediaInfo = resolveAdminMedia(draft?.mediaKey, draft?.customSrc, draft?.customMeta);

  return (
    <AdminShell
      breadcrumbs={[
        { label: 'Markets', to: '/admin/markets' },
        ...(marketId && selectedMarket ? [{ label: selectedMarket.name }] : [])
      ]}
    >
      <SeoHead title="Markets | Admin | Lishishi Showroom" noindex />

      <AdminPageHeader
        pill="APAC NETWORK"
        title="Market coverage"
        subtitle="Manage active markets and the public interactive map."
        actions={
          <button type="button" className={shared.primaryBtn} onClick={() => setAddModalOpen(true)}>
            + Add Location
          </button>
        }
      />

      <div className={shared.splitWorkspace}>
        {/* Left Market Directory */}
        <div className={`${shared.listPanel} ${mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={shared.searchBoxWrap}>
            <SearchIcon size={14} className={shared.searchBoxIcon} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Find market..."
              aria-label="Find market"
              className={shared.searchInput}
            />
          </div>

          <div className={shared.marketList} role="listbox" aria-label="APAC markets">
            {filteredMarkets.map((market) => {
              const active = selectedMarket?.id === market.id;
              return (
                <button
                  key={market.id}
                  type="button"
                  role="option"
                  aria-selected={active}
                  className={`${shared.marketListItem} ${active ? shared.marketListItemActive : ''}`}
                  onClick={() => {
                    setMobileShowDetail(true);
                    navigate(`/admin/markets/${market.id}`);
                  }}
                >
                  {market.name}
                </button>
              );
            })}
            {filteredMarkets.length === 0 && <p className={shared.emptyState}>No matching markets</p>}
          </div>
        </div>

        {/* Right Detail Editor */}
        <div className={`${shared.editorCard} ${!mobileShowDetail ? shared.mobileHide : ''}`}>
          <div className={shared.mobileBackRow}>
            <button
              type="button"
              className={shared.mobileBackBtn}
              onClick={() => setMobileShowDetail(false)}
            >
              <ArrowLeftIcon size={14} />
              <span>All markets</span>
            </button>
          </div>

          {selectedMarket ? (
            <form onSubmit={handleSave} className={shared.formStack}>
              <div className={shared.editorTopRow}>
                <div>
                  <p className={shared.editorEyebrow}>MARKET</p>
                  <h2 className={shared.editorHeading}>{draft.name || selectedMarket.name}</h2>
                </div>

                <AdminActionMenu
                  label={`Actions for ${selectedMarket.name}`}
                  items={[
                    {
                      label: 'View public APAC map',
                      onClick: () => navigate('/apac-network')
                    },
                    {
                      label: 'Duplicate market',
                      onClick: () =>
                        upsertMarket({
                          ...draft,
                          id: `${draft.id}-copy-${Date.now().toString().slice(-3)}`,
                          name: `${draft.name} Copy`
                        })
                    },
                    {
                      label: 'Delete location',
                      danger: true,
                      disabled: markets.length <= 1,
                      onClick: () => setConfirmDeleteOpen(true)
                    }
                  ]}
                />
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="m-country" className={shared.fieldLabel}>
                    Country Name
                  </label>
                  <input
                    id="m-country"
                    type="text"
                    value={draft.name || ''}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className={shared.input}
                  />
                </div>

                <div className={shared.fieldGroup}>
                  <label htmlFor="m-status" className={shared.fieldLabel}>
                    Market Status
                  </label>
                  <select
                    id="m-status"
                    value={draft.status || 'Active market'}
                    onChange={(e) => handleFieldChange('status', e.target.value)}
                    className={shared.select}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="m-desc" className={shared.fieldLabel}>
                  Market Description
                </label>
                <textarea
                  id="m-desc"
                  value={draft.description || ''}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  className={shared.textarea}
                />
              </div>

              <div className={shared.fieldGroup}>
                <label htmlFor="m-opps" className={shared.fieldLabel}>
                  Retail Opportunities
                </label>
                <textarea
                  id="m-opps"
                  value={draft.opportunities || ''}
                  onChange={(e) => handleFieldChange('opportunities', e.target.value)}
                  className={shared.textarea}
                />
              </div>

              <div className={shared.formGrid2}>
                <div className={shared.fieldGroup}>
                  <label htmlFor="m-brands" className={shared.fieldLabel}>
                    Featured Brands
                  </label>
                  <input
                    id="m-brands"
                    type="text"
                    value={draft.featuredBrands || ''}
                    onChange={(e) => handleFieldChange('featuredBrands', e.target.value)}
                    className={shared.input}
                  />
                </div>

                <div className={shared.fieldGroup}>
                  <label htmlFor="m-cta" className={shared.fieldLabel}>
                    CTA Label
                  </label>
                  <input
                    id="m-cta"
                    type="text"
                    value={draft.ctaLabel || ''}
                    onChange={(e) => handleFieldChange('ctaLabel', e.target.value)}
                    className={shared.input}
                  />
                </div>
              </div>

              <div className={shared.fieldGroup}>
                <span className={shared.fieldLabel}>Market Image</span>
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
                  Save market
                </button>
              </div>
            </form>
          ) : (
            <p className={shared.emptyState}>Select a market from the list to view or edit details.</p>
          )}
        </div>
      </div>

      {/* Add Location Modal Overlay */}
      <AdminModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        eyebrow="APAC NETWORK"
        title="Add market location"
        maxWidth="36rem"
      >
        <form onSubmit={handleCreateMarket} className={shared.formStack}>
          <div className={shared.formGrid2}>
            <div className={shared.fieldGroup}>
              <label htmlFor="nm-country" className={shared.fieldLabel}>
                Country / Territory *
              </label>
              <input
                id="nm-country"
                required
                value={newForm.name}
                onChange={(e) => setNewForm((p) => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Thailand"
                className={shared.input}
              />
            </div>

            <div className={shared.fieldGroup}>
              <label htmlFor="nm-status" className={shared.fieldLabel}>
                Status
              </label>
              <select
                id="nm-status"
                value={newForm.status}
                onChange={(e) => setNewForm((p) => ({ ...p, status: e.target.value }))}
                className={shared.select}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="nm-desc" className={shared.fieldLabel}>
              Market Description
            </label>
            <textarea
              id="nm-desc"
              value={newForm.description}
              onChange={(e) => setNewForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Strategic position within APAC network..."
              className={shared.textarea}
            />
          </div>

          <div className={shared.fieldGroup}>
            <label htmlFor="nm-opps" className={shared.fieldLabel}>
              Retail Opportunities
            </label>
            <input
              id="nm-opps"
              value={newForm.opportunities}
              onChange={(e) => setNewForm((p) => ({ ...p, opportunities: e.target.value }))}
              placeholder="Department stores · luxury concept doors"
              className={shared.input}
            />
          </div>

          <div className={shared.editorFooter}>
            <button type="button" className={shared.secondaryBtn} onClick={() => setAddModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={shared.primaryBtn}>
              Create location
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
          deleteMarket(selectedMarket.id);
          navigate('/admin/markets');
        }}
        title={`Remove ${selectedMarket?.name}?`}
        message="Removing this territory hides it from active market listings in the workspace."
        confirmLabel="Delete location"
      />
    </AdminShell>
  );
}
