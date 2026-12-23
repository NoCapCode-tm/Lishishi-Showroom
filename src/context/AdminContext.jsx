import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { API_URL } from '../../config';
import { INSIGHTS } from '../data/insights';
import {
  INITIAL_BRANDS,
  INITIAL_SERVICES,
  INITIAL_MARKETS,
  INITIAL_NEWSLETTERS,
  INITIAL_FORMS
} from '../data/adminSeed';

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
    // Ignore storage limits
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
  const sourceLabel = doc.form_name || 'Contact Form';
  return {
    id: `contact-${doc._id}`,
    dbKind: 'contact',
    dbId: doc._id,
    company: companyName,
    initials: makeInitials(companyName),
    contactName: doc.name || 'Inquiry Contact',
    country: doc.country || 'Not specified',
    marketInterest: doc.country ? `${doc.country} · APAC` : 'APAC Showroom',
    source: sourceLabel,
    sourceUpper: sourceLabel.toUpperCase(),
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
        : [{ id: `init-${doc._id}`, text: `Inquiry received via ${sourceLabel}`, timestamp: dateLabel }]
  };
}

function mapServiceDoc(doc) {
  const companyName = doc.brand?.trim() || doc.contact_person || 'Partner Application';
  const dateLabel = formatDayMonth(doc.createdAt);
  const sourceLabel = doc.form_name || 'Partner Form';
  return {
    id: `service-${doc._id}`,
    dbKind: 'service',
    dbId: doc._id,
    company: companyName,
    initials: makeInitials(companyName),
    contactName: doc.contact_person || 'Brand Representative',
    country: doc.country || 'Not specified',
    marketInterest: doc.expansion_goals || (doc.country ? `${doc.country} · APAC` : 'APAC Entry'),
    source: sourceLabel,
    sourceUpper: sourceLabel.toUpperCase(),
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
        : [{ id: `init-${doc._id}`, text: `Application submitted via ${sourceLabel}`, timestamp: dateLabel }]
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
  const [userEmail, setUserEmail] = useState(() => getStoredUser() || '');

  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [markets, setMarkets] = useState(INITIAL_MARKETS);
  const [newsletters, setNewsletters] = useState(INITIAL_NEWSLETTERS);
  const [forms, setForms] = useState(INITIAL_FORMS);
  const [inquiries, setInquiries] = useState([]);
  const [activity, setActivity] = useState([]);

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

  const pushActivity = useCallback((title, detail, to = '/admin/overview') => {
    const entry = {
      id: `ra-${Date.now()}`,
      title,
      detail,
      time: 'Just now',
      to
    };
    setActivity((prev) => [entry, ...prev.slice(0, 29)]);
    return entry;
  }, []);

  const syncFromBackend = useCallback(async (tokenOverride = '') => {
    const cfg = authConfig(tokenOverride);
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
    }

    if (locationsRes.status === 'fulfilled' && Array.isArray(locationsRes.value.data?.data)) {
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
  }, []);

  useEffect(() => {
    let cancelled = false;
    const token = getStoredToken();
    if (!token) {
      setHydrated(true);
      return undefined;
    }

    axios
      .get(`${API_URL}/api/v1/admin/me`, authConfig(token))
      .then((res) => {
        if (cancelled) return;
        const verifiedUser = res.data?.data?.userid || getStoredUser() || 'admin';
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
    setInquiries([]);
    setActivity([]);
    notify('Signed out of workspace', 'info');
  }, [notify]);

  const pushWorkspaceToBackend = useCallback(
    async (payload) => {
      const res = await axios.put(`${API_URL}/api/v1/admin/workspace`, payload, authConfig());
      const ws = res.data?.data;
      if (ws?.forms) setForms(ws.forms);
      if (ws?.activity) setActivity(ws.activity);
    },
    []
  );

  const saveAllChanges = useCallback(async () => {
    try {
      await pushWorkspaceToBackend({ brands, services, newsletters, forms, activity });
      setHasUnsavedChanges(false);
      pushActivity('Workspace saved', 'Published live updates to backend database', '/admin/overview');
      notify('Workspace changes saved to server');
    } catch {
      notify('Failed to sync changes with backend server', 'info');
    }
  }, [brands, services, newsletters, forms, activity, pushWorkspaceToBackend, pushActivity, notify]);

  const refreshWorkspace = useCallback(async () => {
    try {
      await syncFromBackend();
      setHasUnsavedChanges(false);
      notify('Workspace synced with live database');
    } catch {
      notify('Failed to refresh data from backend', 'info');
    }
  }, [syncFromBackend, notify]);

  // --- Markets CRUD (MongoDB location collection) ---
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
          if (res.data?.data) {
            savedItem = mapLocationDoc(res.data.data, 0);
          }
        } else {
          const res = await axios.post(
            `${API_URL}/api/v1/admin/addlocation`,
            bodyPayload,
            authConfig()
          );
          if (res.data?.data) {
            savedItem = mapLocationDoc(res.data.data, 0);
          }
        }
      } catch (err) {
        notify(err?.response?.data?.message || 'Failed to save market to backend', 'info');
        return;
      }

      if (exists) {
        setMarkets((prev) => prev.map((m) => (m.id === exists.id ? { ...m, ...savedItem } : m)));
        pushActivity(`${savedItem.name} market updated`, 'Coverage & opportunities saved', `/admin/markets/${savedItem.id}`);
        notify(`${savedItem.name} market saved`);
      } else {
        setMarkets((prev) => [savedItem, ...prev]);
        pushActivity(`${savedItem.name} location added`, 'APAC network map updated', `/admin/markets/${savedItem.id}`);
        notify(`${savedItem.name} added to market coverage`);
      }

      setHasUnsavedChanges(false);
    },
    [markets, pushActivity, notify]
  );

  const deleteMarket = useCallback(
    async (marketId) => {
      const target = markets.find((m) => m.id === marketId);
      if (target?.dbId) {
        try {
          await axios.post(`${API_URL}/api/v1/admin/deletelocation/${target.dbId}`, {}, authConfig());
        } catch (err) {
          notify(err?.response?.data?.message || 'Failed to delete location', 'info');
          return;
        }
      }
      setMarkets((prev) => prev.filter((m) => m.id !== marketId));
      if (target) {
        pushActivity(`${target.name} removed`, 'Removed from active APAC markets', '/admin/markets');
        notify(`${target.name} removed`, 'info');
      }
    },
    [markets, pushActivity, notify]
  );

  // --- Services CRUD ---
  const upsertService = useCallback(
    async (serviceData) => {
      const exists = services.some((s) => s.id === serviceData.id);
      let nextList;
      if (exists) {
        nextList = services.map((s) => (s.id === serviceData.id ? { ...s, ...serviceData } : s));
      } else {
        const nextNum = String(services.length + 1).padStart(2, '0');
        const slug = (serviceData.serviceName || 'service')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        const created = { ...serviceData, id: `${slug}-${services.length + 1}`, num: nextNum };
        nextList = [...services, created];
      }

      try {
        await pushWorkspaceToBackend({ services: nextList });
        setServices(nextList);
        setHasUnsavedChanges(false);
        pushActivity(`${serviceData.serviceName} saved`, 'Service catalog synced', `/admin/services/${serviceData.id}`);
        notify(`${serviceData.serviceName} saved`);
      } catch {
        notify('Failed to save service to backend', 'info');
      }
    },
    [services, pushWorkspaceToBackend, pushActivity, notify]
  );

  const deleteService = useCallback(
    async (serviceId) => {
      const target = services.find((s) => s.id === serviceId);
      const renumbered = services
        .filter((s) => s.id !== serviceId)
        .map((s, idx) => ({ ...s, num: String(idx + 1).padStart(2, '0') }));
      try {
        await pushWorkspaceToBackend({ services: renumbered });
        setServices(renumbered);
        if (target) {
          pushActivity(`${target.serviceName} deleted`, 'Service catalog updated', '/admin/services');
          notify(`${target.serviceName} deleted`, 'info');
        }
      } catch {
        notify('Failed to delete service on backend', 'info');
      }
    },
    [services, pushWorkspaceToBackend, pushActivity, notify]
  );

  // --- Brands CRUD ---
  const createBrand = useCallback(
    async (payload) => {
      const slugBase = (payload.name || 'brand')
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
        cardSummary: payload.cardSummary || '',
        heroSubtitle: payload.heroSubtitle || payload.cardSummary || '',
        storyLead: payload.storyLead || '',
        storyParagraphs: payload.storyParagraphs || [''],
        collectionHeading: payload.collectionHeading || '',
        collectionBody: payload.collectionBody || '',
        positioning: payload.positioning || payload.categoryLabel || '',
        materials: payload.materials || '',
        apacPresence: payload.apacPresence || 'Seoul · Tokyo · Singapore',
        heritage: payload.heritage || '',
        lookbookNotes: payload.lookbookNotes || '',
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
      try {
        await pushWorkspaceToBackend({ brands: next });
        pushActivity(`${newBrand.name} created`, `Status: ${newBrand.status}`, `/admin/brands/${newBrand.slug}`);
        notify(`${newBrand.name} created`);
      } catch {
        notify('Saved locally; backend sync failed', 'info');
      }
      return newBrand;
    },
    [brands, pushWorkspaceToBackend, pushActivity, notify]
  );

  const updateBrand = useCallback(
    async (slug, updates) => {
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
      try {
        await pushWorkspaceToBackend({ brands: next });
        const target = next.find((b) => b.slug === slug);
        if (target) {
          pushActivity(`${target.name} updated`, 'Portfolio data synced', `/admin/brands/${slug}`);
          notify(`${target.name} saved`);
        }
      } catch {
        notify('Failed to sync brand with backend', 'info');
      }
    },
    [brands, pushWorkspaceToBackend, pushActivity, notify]
  );

  const deleteBrands = useCallback(
    async (slugs) => {
      const set = new Set(slugs);
      const next = brands.filter((b) => !set.has(b.slug));
      setBrands(next);
      try {
        await pushWorkspaceToBackend({ brands: next });
        pushActivity('Brands removed', `${slugs.length} portfolio item(s) removed`, '/admin/brands');
        notify(`Deleted ${slugs.length} brand(s)`, 'info');
      } catch {
        notify('Failed to remove brands on backend', 'info');
      }
    },
    [brands, pushWorkspaceToBackend, pushActivity, notify]
  );

  // --- Newsletters CRUD ---
  const createNewsletter = useCallback(
    async (payload) => {
      const nextIssueNum = String(newsletters.length + 1).padStart(2, '0');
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
        subjectLine: payload.subjectLine || '',
        preheader: payload.preheader || '',
        leadEssay: payload.leadEssay || '',
        bodyParagraphs: payload.bodyParagraphs || [''],
        featuredHighlight: payload.featuredHighlight || '',
        mediaKey: payload.mediaKey || 'contactShowroom',
        customSrc: payload.customSrc || ''
      };
      const next = [created, ...newsletters];
      setNewsletters(next);
      try {
        await pushWorkspaceToBackend({ newsletters: next });
        pushActivity(`${created.edition} created`, `${created.category} · ${created.status}`, `/admin/newsletters/${created.id}`);
        notify(`${created.edition} created`);
      } catch {
        notify('Failed to sync edition with backend', 'info');
      }
      return created;
    },
    [newsletters, pushWorkspaceToBackend, pushActivity, notify]
  );

  const updateNewsletter = useCallback(
    async (id, updates) => {
      const next = newsletters.map((n) => (n.id === id ? { ...n, ...updates } : n));
      setNewsletters(next);
      setHasUnsavedChanges(false);
      try {
        await pushWorkspaceToBackend({ newsletters: next });
        const target = next.find((n) => n.id === id);
        if (target) {
          pushActivity(`${target.edition} updated`, `${target.status} edition saved`, `/admin/newsletters/${id}`);
          notify(`${target.edition} saved`);
        }
      } catch {
        notify('Failed to sync edition with backend', 'info');
      }
    },
    [newsletters, pushWorkspaceToBackend, pushActivity, notify]
  );

  const deleteNewsletters = useCallback(
    async (ids) => {
      const set = new Set(ids);
      const next = newsletters.filter((n) => !set.has(n.id));
      setNewsletters(next);
      try {
        await pushWorkspaceToBackend({ newsletters: next });
        notify(`Removed ${ids.length} edition(s)`, 'info');
      } catch {
        notify('Failed to delete edition on backend', 'info');
      }
    },
    [newsletters, pushWorkspaceToBackend, notify]
  );

  // --- Forms Builder ---
  const updateForm = useCallback(
    async (formId, updates) => {
      const next = forms.map((f) => (f.id === formId ? { ...f, ...updates } : f));
      setForms(next);
      setHasUnsavedChanges(false);
      try {
        await pushWorkspaceToBackend({ forms: next });
      } catch {
        setHasUnsavedChanges(true);
      }
    },
    [forms, pushWorkspaceToBackend]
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
          pushActivity(`${target.company} status updated`, `Moved to ${nextStatus}`, `/admin/inquiries/${inquiryId}`);
          notify(`Status changed to ${nextStatus}`);
        } catch {
          notify('Failed to update status on server', 'info');
        }
      }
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
          notes: [...(inq.notes || []), { id: `note-${Date.now()}`, author: userEmail || 'Admin', text: clean, time: 'Just now' }],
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
          notify('Internal note saved');
        } catch {
          notify('Failed to save internal note on server', 'info');
        }
      }
    },
    [inquiries, userEmail, notify]
  );

  const sendInquiryReply = useCallback(
    async (inquiryId, { subject, message, markResponded = true }) => {
      const target = inquiries.find((i) => i.id === inquiryId);
      if (!target) return;

      try {
        const res = await axios.post(
          `${API_URL}/api/v1/admin/inquiry/${target.dbKind}/${target.dbId}/reply`,
          { subject, message, markResponded },
          authConfig()
        );
        const updatedDoc = res.data?.data?.inquiry;
        const emailSent = res.data?.data?.emailSent;

        setInquiries((prev) =>
          prev.map((inq) => {
            if (inq.id !== inquiryId) return inq;
            if (!updatedDoc) return inq;
            return target.dbKind === 'service' ? mapServiceDoc(updatedDoc) : mapContactDoc(updatedDoc);
          })
        );

        pushActivity(`Reply to ${target.company}`, `${target.email}`, `/admin/inquiries/${inquiryId}`);
        notify(
          emailSent
            ? `Email reply dispatched to ${target.email}`
            : 'Reply logged to activity (check Resend key for delivery)',
          emailSent ? 'success' : 'info'
        );
      } catch {
        notify('Failed to send reply via backend', 'info');
      }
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
          notify('Failed to archive inquiry on server', 'info');
          return;
        }
      }
      notify('Inquiry archived', 'info');
    },
    [inquiries, notify]
  );

  const publishedBrandCount = brands.filter((b) => b.status === 'Published').length;
  const draftNewsletterCount = newsletters.filter((n) => n.status === 'Draft').length;
  const publishedInsightsCount = INSIGHTS.length + newsletters.filter((n) => n.status === 'Published').length;

  const value = {
    hydrated,
    isAuthenticated,
    userEmail,
    login,
    logout,
    hasUnsavedChanges,
    setHasUnsavedChanges,
    saveAllChanges,
    refreshWorkspace,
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
      activeBrands: publishedBrandCount,
      totalBrands: brands.length,
      activeMarkets: markets.length,
      publishedInsights: publishedInsightsCount,
      newsletterArticles: newsletters.length,
      draftNewsletters: draftNewsletterCount,
      newInquiries: inquiries.filter((i) => i.status === 'New').length,
      underReview: inquiries.filter((i) => i.status === 'Under Review').length,
      responded: inquiries.filter((i) => i.status === 'Responded').length,
      activeDiscussions: inquiries.filter((i) => i.status === 'Active Discussion').length,
      converted: inquiries.filter((i) => i.status === 'Converted').length,
      totalSubmissions: inquiries.length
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
