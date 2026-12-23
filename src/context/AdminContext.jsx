import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API_URL } from '../../config';
import {
  INITIAL_BRANDS,
  INITIAL_SERVICES,
  INITIAL_MARKETS,
  INITIAL_NEWSLETTERS,
  INITIAL_FORMS,
  INITIAL_INQUIRIES,
  INITIAL_ACTIVITY,
  OVERVIEW_BASELINES
} from '../data/adminSeed';

const STORAGE_KEY = 'lishishi_admin_workspace_v1';
const TOKEN_KEY = 'lishishi_admin_token_v1';
const USER_KEY = 'lishishi_admin_userid_v1';

const AdminContext = createContext(null);

function getStoredToken() {
  if (typeof window === 'undefined') return '';
  try {
    return (
      window.localStorage.getItem(TOKEN_KEY) ||
      window.sessionStorage.getItem(TOKEN_KEY) ||
      ''
    );
  } catch {
    return '';
  }
}

function getStoredUser() {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(USER_KEY) || '';
  } catch {
    return '';
  }
}

function saveToken(token, userid, remember) {
  if (typeof window === 'undefined') return;
  try {
    if (remember) {
      window.localStorage.setItem(TOKEN_KEY, token);
      window.localStorage.setItem(USER_KEY, userid);
      window.sessionStorage.removeItem(TOKEN_KEY);
    } else {
      window.sessionStorage.setItem(TOKEN_KEY, token);
      window.localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage restriction
  }
}

function clearToken() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // Ignore
  }
}

function readStoredWorkspace() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function formatShortDate(dateInput = new Date()) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(date.getTime())) return 'Recent';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getDate()).padStart(2, '0');
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDayMonth(dateInput) {
  const date = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(date.getTime())) return 'Recent';
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getDate()).padStart(2, '0');
  return `${day} ${months[date.getMonth()]}`;
}

function makeInitials(label = '') {
  const clean = label.trim();
  if (!clean) return 'LS';
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

function mapContactDoc(doc) {
  const companyName = doc.company?.trim() || doc.name || 'Contact Submission';
  const dateLabel = formatDayMonth(doc.createdAt);
  return {
    id: `contact-${doc._id}`,
    dbKind: 'contact',
    dbId: doc._id,
    company: companyName,
    initials: makeInitials(companyName),
    contactName: doc.name || 'Inquiry Contact',
    country: doc.country || 'Not specified',
    marketInterest: doc.country ? `${doc.country} · APAC` : 'APAC Showroom',
    source: 'Contact Form',
    sourceUpper: 'CONTACT FORM',
    category: doc.category || '',
    status: doc.status || 'New',
    dateLabel,
    createdAtMs: doc.createdAt ? new Date(doc.createdAt).getTime() : 0,
    email: doc.email || '',
    message: doc.message || '',
    notes: Array.isArray(doc.notes) ? doc.notes : [],
    activity:
      Array.isArray(doc.activity) && doc.activity.length > 0
        ? doc.activity
        : [{ id: `init-${doc._id}`, text: 'Inquiry received via Contact Form', timestamp: dateLabel }]
  };
}

function mapServiceDoc(doc) {
  const companyName = doc.brand?.trim() || doc.contact_person || 'Partner Application';
  const dateLabel = formatDayMonth(doc.createdAt);
  return {
    id: `service-${doc._id}`,
    dbKind: 'service',
    dbId: doc._id,
    company: companyName,
    initials: makeInitials(companyName),
    contactName: doc.contact_person || 'Brand Representative',
    country: doc.country || 'Not specified',
    marketInterest: doc.expansion_goals || (doc.country ? `${doc.country} · APAC` : 'APAC Entry'),
    source: 'Partner Form',
    sourceUpper: 'PARTNER FORM',
    website: doc.website || '',
    category: doc.category || '',
    currentMarkets: Array.isArray(doc.current_market) ? doc.current_market.join(', ') : doc.current_market || '',
    status: doc.status || 'New',
    dateLabel,
    createdAtMs: doc.createdAt ? new Date(doc.createdAt).getTime() : 0,
    email: doc.email || '',
    message: doc.message || '',
    notes: Array.isArray(doc.notes) ? doc.notes : [],
    activity:
      Array.isArray(doc.activity) && doc.activity.length > 0
        ? doc.activity
        : [{ id: `init-${doc._id}`, text: 'Application submitted via Partner Form', timestamp: dateLabel }]
  };
}

function mapLocationDoc(doc, idx) {
  const slug = (doc.country || `market-${idx + 1}`)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return {
    id: slug || String(doc._id),
    dbId: doc._id,
    name: doc.country,
    status: doc.market_status || 'Active market',
    keyCities: doc.key_cities || (Array.isArray(doc.state) ? doc.state.join(' · ') : ''),
    description:
      doc.description ||
      doc.partner_network ||
      `${doc.country} is an active strategic territory within the Lishishi Asia-Pacific network.`,
    opportunities: doc.retail_opportunities || '',
    featuredBrands: doc.featured_brands || doc.portfolio_access || 'Maison Viure · Lishishi Cashmere',
    ctaLabel: doc.cta_label || 'Discuss this market',
    mediaKey: 'contactShowroom',
    customSrc: doc.thumbnail || ''
  };
}

function authConfig(tokenOverride = '') {
  const token = tokenOverride || getStoredToken();
  return {
    withCredentials: true,
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  };
}

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [backendConnected, setBackendConnected] = useState(false);
  const [userEmail, setUserEmail] = useState(() => getStoredUser() || 'studio@lishishi.com');

  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [markets, setMarkets] = useState(INITIAL_MARKETS);
  const [newsletters, setNewsletters] = useState(INITIAL_NEWSLETTERS);
  const [forms, setForms] = useState(INITIAL_FORMS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [activity, setActivity] = useState(INITIAL_ACTIVITY);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [toasts, setToasts] = useState([]);

  const notify = useCallback((message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    if (typeof window !== 'undefined') {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3200);
    }
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const persistLocal = useCallback(
    (nextSnapshot = {}) => {
      if (typeof window === 'undefined') return;
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            brands: nextSnapshot.brands ?? brands,
            services: nextSnapshot.services ?? services,
            markets: nextSnapshot.markets ?? markets,
            newsletters: nextSnapshot.newsletters ?? newsletters,
            forms: nextSnapshot.forms ?? forms,
            activity: nextSnapshot.activity ?? activity
          })
        );
      } catch {
        // Ignore storage quota errors
      }
    },
    [brands, services, markets, newsletters, forms, activity]
  );

  const pushActivity = useCallback((title, detail, to = '/admin/overview') => {
    const entry = {
      id: `ra-${Date.now()}`,
      title,
      detail,
      time: 'Just now',
      to
    };
    setActivity((prev) => [entry, ...prev.slice(0, 19)]);
    return entry;
  }, []);

  const syncFromBackend = useCallback(async (tokenOverride = '') => {
    const cfg = authConfig(tokenOverride);
    try {
      const [contactsRes, servicesRes, locationsRes, workspaceRes] = await Promise.allSettled([
        axios.get(`${API_URL}/api/v1/admin/getcontact`, cfg),
        axios.get(`${API_URL}/api/v1/admin/getservice`, cfg),
        axios.get(`${API_URL}/api/v1/admin/getlocation`, cfg),
        axios.get(`${API_URL}/api/v1/admin/workspace`, cfg)
      ]);

      const contactsList =
        contactsRes.status === 'fulfilled' && Array.isArray(contactsRes.value.data?.data)
          ? contactsRes.value.data.data.map(mapContactDoc)
          : [];

      const servicesList =
        servicesRes.status === 'fulfilled' && Array.isArray(servicesRes.value.data?.data)
          ? servicesRes.value.data.data.map(mapServiceDoc)
          : [];

      if (contactsRes.status === 'fulfilled' || servicesRes.status === 'fulfilled') {
        const mergedInquiries = [...contactsList, ...servicesList].sort(
          (a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0)
        );
        setInquiries(mergedInquiries);
        setBackendConnected(true);
      }

      if (
        locationsRes.status === 'fulfilled' &&
        Array.isArray(locationsRes.value.data?.data) &&
        locationsRes.value.data.data.length > 0
      ) {
        setMarkets(locationsRes.value.data.data.map(mapLocationDoc));
      }

      if (workspaceRes.status === 'fulfilled' && workspaceRes.value.data?.data) {
        const ws = workspaceRes.value.data.data;
        if (Array.isArray(ws.brands)) setBrands(ws.brands);
        if (Array.isArray(ws.services)) setServices(ws.services);
        if (Array.isArray(ws.newsletters)) setNewsletters(ws.newsletters);
        if (Array.isArray(ws.forms)) setForms(ws.forms);
        if (Array.isArray(ws.activity)) setActivity(ws.activity);
      }
    } catch {
      // Non-fatal; individual requests already settled
    }
  }, []);

  // Verify existing backend session cleanly on client mount
  useEffect(() => {
    let cancelled = false;
    const storedWs = readStoredWorkspace();
    if (storedWs) {
      if (Array.isArray(storedWs.brands)) setBrands(storedWs.brands);
      if (Array.isArray(storedWs.services)) setServices(storedWs.services);
      if (Array.isArray(storedWs.newsletters)) setNewsletters(storedWs.newsletters);
      if (Array.isArray(storedWs.forms)) setForms(storedWs.forms);
      if (Array.isArray(storedWs.activity)) setActivity(storedWs.activity);
    }

    const token = getStoredToken();
    if (!token) {
      setHydrated(true);
      return undefined;
    }

    axios
      .get(`${API_URL}/api/v1/admin/me`, authConfig(token))
      .then((res) => {
        if (cancelled) return;
        const verifiedUser = res.data?.data?.userid || getStoredUser() || 'studio@lishishi.com';
        setUserEmail(verifiedUser);
        setIsAuthenticated(true);
        setHydrated(true);
        syncFromBackend(token);
      })
      .catch(() => {
        if (cancelled) return;
        clearToken();
        setIsAuthenticated(false);
        setHydrated(true);
      });

    return () => {
      cancelled = true;
    };
  }, [syncFromBackend]);

  const login = useCallback(
    async (userid, password, remember = true) => {
      const cleanId = String(userid || '').trim();
      try {
        const res = await axios.post(
          `${API_URL}/api/v1/admin/login`,
          { userid: cleanId, password, remember },
          { withCredentials: true }
        );
        const token =
          res.data?.data?.token ||
          res.data?.message?.token ||
          res.data?.token ||
          '';
        const authenticatedUser = res.data?.data?.userid || cleanId;

        if (!token) {
          return { ok: false, error: 'Authentication token missing from server response.' };
        }

        saveToken(token, authenticatedUser, remember);
        setUserEmail(authenticatedUser);
        setIsAuthenticated(true);
        await syncFromBackend(token);
        notify('Signed in to Lishishi Studio Workspace');
        return { ok: true };
      } catch (err) {
        const status = err?.response?.status;
        const serverMsg = err?.response?.data?.message;
        const errorMsg =
          status === 401
            ? serverMsg || 'Invalid admin user ID or password.'
            : serverMsg || 'Unable to authenticate with backend server.';
        return { ok: false, error: errorMsg };
      }
    },
    [notify, syncFromBackend]
  );

  const logout = useCallback(async () => {
    try {
      await axios.post(`${API_URL}/api/v1/admin/logout`, {}, authConfig());
    } catch {
      // Clear local session regardless
    }
    clearToken();
    setIsAuthenticated(false);
    setBackendConnected(false);
    notify('Signed out of workspace', 'info');
  }, [notify]);

  const pushWorkspaceToBackend = useCallback(
    async (payload) => {
      try {
        await axios.put(`${API_URL}/api/v1/admin/workspace`, payload, authConfig());
      } catch {
        // Silent background fallback if server unreachable
      }
    },
    []
  );

  const saveAllChanges = useCallback(async () => {
    const snapshot = { brands, services, newsletters, forms, activity };
    persistLocal(snapshot);
    await pushWorkspaceToBackend(snapshot);
    setHasUnsavedChanges(false);
    pushActivity('Workspace synced', 'Published changes saved to backend workspace', '/admin/overview');
    notify('All workspace changes saved');
  }, [brands, services, newsletters, forms, activity, persistLocal, pushWorkspaceToBackend, pushActivity, notify]);

  const resetDemoWorkspace = useCallback(async () => {
    setBrands(INITIAL_BRANDS);
    setServices(INITIAL_SERVICES);
    setMarkets(INITIAL_MARKETS);
    setNewsletters(INITIAL_NEWSLETTERS);
    setForms(INITIAL_FORMS);
    setActivity(INITIAL_ACTIVITY);
    setHasUnsavedChanges(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    await pushWorkspaceToBackend({
      brands: INITIAL_BRANDS,
      services: INITIAL_SERVICES,
      newsletters: INITIAL_NEWSLETTERS,
      forms: INITIAL_FORMS,
      activity: INITIAL_ACTIVITY
    });
    notify('CMS workspace content restored to defaults', 'info');
  }, [pushWorkspaceToBackend, notify]);

  // --- Markets CRUD (synced to MongoDB location collection when authenticated) ---
  const upsertMarket = useCallback(
    async (marketData) => {
      const exists = markets.find((m) => m.id === marketData.id);
      const bodyPayload = {
        country: marketData.name,
        state: marketData.keyCities
          ? marketData.keyCities.split('·').map((s) => s.trim()).filter(Boolean)
          : [],
        market_status: marketData.status,
        partner_network: marketData.description,
        portfolio_access: marketData.featuredBrands,
        retail_opportunities: marketData.opportunities,
        description: marketData.description,
        featured_brands: marketData.featuredBrands,
        cta_label: marketData.ctaLabel,
        key_cities: marketData.keyCities,
        thumbnail: marketData.customSrc || ''
      };

      let savedItem = { ...marketData };

      try {
        if (exists?.dbId) {
          const res = await axios.post(
            `${API_URL}/api/v1/admin/updatelocation/${exists.dbId}`,
            bodyPayload,
            authConfig()
          );
          savedItem.dbId = res.data?.data?._id || exists.dbId;
        } else {
          const res = await axios.post(
            `${API_URL}/api/v1/admin/addlocation`,
            bodyPayload,
            authConfig()
          );
          if (res.data?.data?._id) {
            savedItem.dbId = res.data.data._id;
          }
        }
      } catch {
        // Keep optimistic local update if backend write fails
      }

      let nextList;
      if (exists) {
        nextList = markets.map((m) => (m.id === savedItem.id ? { ...m, ...savedItem } : m));
        pushActivity(`${savedItem.name} market edited`, 'Coverage & opportunities updated', `/admin/markets/${savedItem.id}`);
        notify(`${savedItem.name} market saved`);
      } else {
        savedItem.id =
          savedItem.id ||
          savedItem.name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
        nextList = [savedItem, ...markets];
        pushActivity(`${savedItem.name} location added`, 'APAC network map expanded', `/admin/markets/${savedItem.id}`);
        notify(`${savedItem.name} added to market coverage`);
      }

      setMarkets(nextList);
      setHasUnsavedChanges(false);
      persistLocal({ markets: nextList });
    },
    [markets, pushActivity, notify, persistLocal]
  );

  const deleteMarket = useCallback(
    async (marketId) => {
      const target = markets.find((m) => m.id === marketId);
      if (target?.dbId) {
        try {
          await axios.post(`${API_URL}/api/v1/admin/deletelocation/${target.dbId}`, {}, authConfig());
        } catch {
          // Proceed cleanly
        }
      }
      const nextList = markets.filter((m) => m.id !== marketId);
      setMarkets(nextList);
      persistLocal({ markets: nextList });
      if (target) {
        pushActivity(`${target.name} removed`, 'Removed from active APAC markets', '/admin/markets');
        notify(`${target.name} removed`, 'info');
      }
    },
    [markets, persistLocal, pushActivity, notify]
  );

  // --- Services CRUD ---
  const upsertService = useCallback(
    (serviceData) => {
      const exists = services.some((s) => s.id === serviceData.id);
      let nextList;
      if (exists) {
        nextList = services.map((s) => (s.id === serviceData.id ? { ...s, ...serviceData } : s));
        pushActivity(`${serviceData.serviceName} updated`, 'Service positioning & Q&A saved', `/admin/services/${serviceData.id}`);
        notify(`${serviceData.serviceName} saved`);
      } else {
        const nextNum = String(services.length + 1).padStart(2, '0');
        const slug = (serviceData.serviceName || 'new-service')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        const created = { ...serviceData, id: `${slug}-${services.length + 1}`, num: nextNum };
        nextList = [...services, created];
        pushActivity(`${created.serviceName} added`, `Added as service ${nextNum}`, `/admin/services/${created.id}`);
        notify(`${created.serviceName} added to services`);
      }
      setServices(nextList);
      setHasUnsavedChanges(false);
      persistLocal({ services: nextList });
      pushWorkspaceToBackend({ services: nextList });
    },
    [services, pushActivity, notify, persistLocal, pushWorkspaceToBackend]
  );

  const deleteService = useCallback(
    (serviceId) => {
      const target = services.find((s) => s.id === serviceId);
      const renumbered = services
        .filter((s) => s.id !== serviceId)
        .map((s, idx) => ({ ...s, num: String(idx + 1).padStart(2, '0') }));
      setServices(renumbered);
      persistLocal({ services: renumbered });
      pushWorkspaceToBackend({ services: renumbered });
      if (target) {
        pushActivity(`${target.serviceName} deleted`, 'Service catalog updated', '/admin/services');
        notify(`${target.serviceName} deleted`, 'info');
      }
    },
    [services, persistLocal, pushWorkspaceToBackend, pushActivity, notify]
  );

  // --- Brands CRUD ---
  const createBrand = useCallback(
    (payload) => {
      const slugBase = (payload.name || 'new-brand')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const uniqueSlug = brands.some((b) => b.slug === slugBase)
        ? `${slugBase}-${Date.now().toString().slice(-3)}`
        : slugBase;
      const newBrand = {
        slug: uniqueSlug,
        index: String(brands.length + 1).padStart(2, '0'),
        name: payload.name,
        originCategory: payload.originCategory || `GLOBAL · ${(payload.categoryLabel || 'LUXURY').toUpperCase()}`,
        categoryLabel: payload.categoryLabel || 'Contemporary Tailoring',
        status: payload.status || 'Draft',
        cardSummary: payload.cardSummary || 'New partner house prepared for APAC seasonal representation.',
        heroSubtitle: payload.heroSubtitle || payload.cardSummary || 'Crafted collection narrative.',
        storyLead: payload.storyLead || 'Designed with discipline and refined material integrity.',
        storyParagraphs: payload.storyParagraphs || [
          'Detailed seasonal positioning and Asia-Pacific showroom placement narrative.'
        ],
        collectionHeading: payload.collectionHeading || 'Proportion. Craft. Presence.',
        collectionBody:
          payload.collectionBody ||
          'Curated seasonal edits positioned for premier luxury boutiques and department doors.',
        positioning: payload.positioning || payload.categoryLabel || 'Contemporary luxury',
        materials: payload.materials || 'Fine wool, silk organza & Mongolian cashmere',
        apacPresence: payload.apacPresence || 'Seoul · Tokyo · Singapore',
        heritage: payload.heritage || 'Independent design house.',
        lookbookNotes: payload.lookbookNotes || 'Seasonal showroom preview pieces.',
        cardMediaKey: payload.cardMediaKey || 'brandAtelierNomaCard',
        heroMediaKey: payload.heroMediaKey || 'aboutHero',
        customCardSrc: payload.customCardSrc || '',
        customHeroSrc: payload.customHeroSrc || '',
        updatedAt: formatShortDate(),
        updatedIso: new Date().toISOString().slice(0, 10),
        relatedSlugs: ['maison-viure', 'lishishi-cashmere'],
        ctaVariant: 'seated'
      };
      const next = [newBrand, ...brands];
      setBrands(next);
      persistLocal({ brands: next });
      pushWorkspaceToBackend({ brands: next });
      pushActivity(`${newBrand.name} created`, `Added to portfolio as ${newBrand.status}`, `/admin/brands/${newBrand.slug}`);
      notify(`${newBrand.name} created`);
      return newBrand;
    },
    [brands, persistLocal, pushWorkspaceToBackend, pushActivity, notify]
  );

  const updateBrand = useCallback(
    (slug, updates) => {
      const next = brands.map((b) =>
        b.slug === slug
          ? {
              ...b,
              ...updates,
              updatedAt: formatShortDate(),
              updatedIso: new Date().toISOString().slice(0, 10)
            }
          : b
      );
      setBrands(next);
      setHasUnsavedChanges(false);
      persistLocal({ brands: next });
      pushWorkspaceToBackend({ brands: next });
      const target = next.find((b) => b.slug === slug);
      if (target) {
        pushActivity(`${target.name} updated`, 'Brand details and portfolio assets saved', `/admin/brands/${slug}`);
        notify(`${target.name} saved`);
      }
    },
    [brands, persistLocal, pushWorkspaceToBackend, pushActivity, notify]
  );

  const deleteBrands = useCallback(
    (slugs) => {
      const set = new Set(slugs);
      const next = brands.filter((b) => !set.has(b.slug));
      setBrands(next);
      persistLocal({ brands: next });
      pushWorkspaceToBackend({ brands: next });
      pushActivity('Brands removed', `${slugs.length} portfolio item(s) archived`, '/admin/brands');
      notify(`Deleted ${slugs.length} brand(s)`, 'info');
    },
    [brands, persistLocal, pushWorkspaceToBackend, pushActivity, notify]
  );

  // --- Newsletters CRUD ---
  const createNewsletter = useCallback(
    (payload) => {
      const nextIssueNum = String(newsletters.length + 7).padStart(2, '0');
      const idBase = (payload.edition || `issue-${nextIssueNum}`)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const created = {
        id: `${idBase}-${Date.now().toString().slice(-3)}`,
        edition: payload.edition || `APAC Luxury Brief · Issue ${nextIssueNum}`,
        issueNumber: nextIssueNum,
        category: payload.category || 'Monthly Brief',
        status: payload.status || 'Draft',
        publishDate: payload.publishDate || formatShortDate(),
        publishIso: new Date().toISOString().slice(0, 10),
        subjectLine: payload.subjectLine || 'APAC Showroom Dispatch & Seasonal Edit',
        preheader: payload.preheader || 'Key buyer shifts and new house highlights across Seoul and Tokyo.',
        leadEssay: payload.leadEssay || 'Editorial overview for partner houses and luxury stockists.',
        bodyParagraphs: payload.bodyParagraphs || [
          'Curated dispatches from our Seoul showroom covering wholesale sell-in timing and retail activations.'
        ],
        featuredHighlight: payload.featuredHighlight || 'Selective doors continue to outperform rapid scale.',
        mediaKey: payload.mediaKey || 'contactShowroom',
        customSrc: payload.customSrc || ''
      };
      const next = [created, ...newsletters];
      setNewsletters(next);
      persistLocal({ newsletters: next });
      pushWorkspaceToBackend({ newsletters: next });
      pushActivity(`${created.edition} created`, `${created.category} · ${created.status}`, `/admin/newsletters/${created.id}`);
      notify(`${created.edition} created`);
      return created;
    },
    [newsletters, persistLocal, pushWorkspaceToBackend, pushActivity, notify]
  );

  const updateNewsletter = useCallback(
    (id, updates) => {
      const next = newsletters.map((n) => (n.id === id ? { ...n, ...updates } : n));
      setNewsletters(next);
      setHasUnsavedChanges(false);
      persistLocal({ newsletters: next });
      pushWorkspaceToBackend({ newsletters: next });
      const target = next.find((n) => n.id === id);
      if (target) {
        pushActivity(`${target.edition} updated`, `${target.status} edition saved`, `/admin/newsletters/${id}`);
        notify(`${target.edition} saved`);
      }
    },
    [newsletters, persistLocal, pushWorkspaceToBackend, pushActivity, notify]
  );

  const deleteNewsletters = useCallback(
    (ids) => {
      const set = new Set(ids);
      const next = newsletters.filter((n) => !set.has(n.id));
      setNewsletters(next);
      persistLocal({ newsletters: next });
      pushWorkspaceToBackend({ newsletters: next });
      notify(`Removed ${ids.length} edition(s)`, 'info');
    },
    [newsletters, persistLocal, pushWorkspaceToBackend, notify]
  );

  // --- Forms Builder ---
  const updateForm = useCallback(
    (formId, updates) => {
      const next = forms.map((f) => (f.id === formId ? { ...f, ...updates } : f));
      setForms(next);
      setHasUnsavedChanges(true);
      persistLocal({ forms: next });
      pushWorkspaceToBackend({ forms: next });
    },
    [forms, persistLocal, pushWorkspaceToBackend]
  );

  // --- Inquiries Management (live MongoDB contact & service collections) ---
  const updateInquiryStatus = useCallback(
    async (inquiryId, nextStatus) => {
      const target = inquiries.find((i) => i.id === inquiryId);
      if (!target) return;

      const next = inquiries.map((inq) => {
        if (inq.id !== inquiryId) return inq;
        return {
          ...inq,
          status: nextStatus,
          activity: [
            ...inq.activity,
            { id: `act-${Date.now()}`, text: `Status updated to ${nextStatus}`, timestamp: 'Just now' }
          ]
        };
      });
      setInquiries(next);

      if (target.dbId && target.dbKind) {
        try {
          await axios.patch(
            `${API_URL}/api/v1/admin/inquiry/${target.dbKind}/${target.dbId}`,
            { status: nextStatus },
            authConfig()
          );
        } catch {
          notify('Status saved locally (backend update failed)', 'info');
          return;
        }
      }

      pushActivity(`${target.company} status updated`, `Moved to ${nextStatus}`, `/admin/inquiries/${inquiryId}`);
      notify(`Status changed to ${nextStatus}`);
    },
    [inquiries, pushActivity, notify]
  );

  const addInquiryNote = useCallback(
    async (inquiryId, text) => {
      if (!text || !text.trim()) return;
      const clean = text.trim();
      const target = inquiries.find((i) => i.id === inquiryId);
      if (!target) return;

      const next = inquiries.map((inq) => {
        if (inq.id !== inquiryId) return inq;
        return {
          ...inq,
          notes: [...(inq.notes || []), { id: `note-${Date.now()}`, author: userEmail || 'Lishishi Studio', text: clean, time: 'Just now' }],
          activity: [
            ...inq.activity,
            { id: `act-${Date.now()}`, text: `Internal note added: "${clean.slice(0, 64)}${clean.length > 64 ? '…' : ''}"`, timestamp: 'Just now' }
          ]
        };
      });
      setInquiries(next);

      if (target.dbId && target.dbKind) {
        try {
          await axios.post(
            `${API_URL}/api/v1/admin/inquiry/${target.dbKind}/${target.dbId}/note`,
            { text: clean, author: userEmail },
            authConfig()
          );
        } catch {
          notify('Note kept locally (backend sync failed)', 'info');
          return;
        }
      }

      notify('Internal note added');
    },
    [inquiries, userEmail, notify]
  );

  const sendInquiryReply = useCallback(
    async (inquiryId, { subject, message, markResponded = true }) => {
      const target = inquiries.find((i) => i.id === inquiryId);
      if (!target) return;

      const next = inquiries.map((inq) => {
        if (inq.id !== inquiryId) return inq;
        return {
          ...inq,
          status: markResponded && (inq.status === 'New' || inq.status === 'Under Review') ? 'Responded' : inq.status,
          activity: [
            ...inq.activity,
            {
              id: `act-${Date.now()}`,
              text: `Reply dispatched to ${inq.email} (${subject})`,
              timestamp: 'Just now'
            }
          ]
        };
      });
      setInquiries(next);

      if (target.dbId && target.dbKind) {
        try {
          await axios.post(
            `${API_URL}/api/v1/admin/inquiry/${target.dbKind}/${target.dbId}/reply`,
            { subject, message, markResponded },
            authConfig()
          );
        } catch {
          notify('Reply logged locally (backend sync failed)', 'info');
          return;
        }
      }

      pushActivity(`Reply sent to ${target.company}`, `${target.contactName} (${target.email})`, `/admin/inquiries/${inquiryId}`);
      notify('Reply recorded & logged to activity');
    },
    [inquiries, pushActivity, notify]
  );

  const deleteInquiry = useCallback(
    async (inquiryId) => {
      const target = inquiries.find((i) => i.id === inquiryId);
      setInquiries((prev) => prev.filter((i) => i.id !== inquiryId));
      if (target?.dbId && target?.dbKind) {
        try {
          await axios.delete(
            `${API_URL}/api/v1/admin/inquiry/${target.dbKind}/${target.dbId}`,
            authConfig()
          );
        } catch {
          // Non-fatal
        }
      }
      notify('Inquiry archived', 'info');
    },
    [inquiries, notify]
  );

  const liveNew = inquiries.filter((i) => i.status === 'New').length;
  const liveUnderReview = inquiries.filter((i) => i.status === 'Under Review').length;
  const liveResponded = inquiries.filter((i) => i.status === 'Responded').length;
  const liveActiveDiscussion = inquiries.filter((i) => i.status === 'Active Discussion').length;
  const liveConverted = inquiries.filter((i) => i.status === 'Converted').length;

  const newCount = backendConnected ? liveNew : liveNew + OVERVIEW_BASELINES.newInquiriesBaselineOffset;
  const underReviewCount = backendConnected ? liveUnderReview : liveUnderReview + OVERVIEW_BASELINES.underReviewOffset;
  const respondedCount = backendConnected ? liveResponded : liveResponded + OVERVIEW_BASELINES.respondedOffset;
  const activeDiscussionCount = backendConnected
    ? liveActiveDiscussion
    : liveActiveDiscussion + OVERVIEW_BASELINES.activeDiscussionOffset;
  const convertedCount = backendConnected ? liveConverted : liveConverted + OVERVIEW_BASELINES.convertedOffset;
  const totalSubmissionsCount = backendConnected
    ? inquiries.length
    : inquiries.length + OVERVIEW_BASELINES.totalSubmissionsOffset;

  const value = {
    hydrated,
    isAuthenticated,
    backendConnected,
    userEmail,
    login,
    logout,
    hasUnsavedChanges,
    setHasUnsavedChanges,
    saveAllChanges,
    resetDemoWorkspace,
    brands,
    createBrand,
    updateBrand,
    deleteBrands,
    services,
    upsertService,
    deleteService,
    markets,
    upsertMarket,
    deleteMarket,
    newsletters,
    createNewsletter,
    updateNewsletter,
    deleteNewsletters,
    forms,
    updateForm,
    inquiries,
    updateInquiryStatus,
    addInquiryNote,
    sendInquiryReply,
    deleteInquiry,
    activity,
    toasts,
    notify,
    dismissToast,
    kpis: {
      activeBrands: brands.length,
      activeMarkets: markets.length,
      publishedInsights: OVERVIEW_BASELINES.publishedInsights,
      scheduledInsights: OVERVIEW_BASELINES.scheduledInsights,
      newsletterArticles: newsletters.length,
      newInquiries: newCount,
      underReview: underReviewCount,
      responded: respondedCount,
      activeDiscussions: activeDiscussionCount,
      converted: convertedCount,
      totalSubmissions: totalSubmissionsCount
    }
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return ctx;
}
