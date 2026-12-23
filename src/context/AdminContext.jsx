import { createContext, useContext, useState, useEffect, useCallback } from 'react';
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
const AUTH_KEY = 'lishishi_admin_auth_v1';

const AdminContext = createContext(null);

function readStoredWorkspace() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function readStoredAuth() {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUTH_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

function formatShortDate(date = new Date()) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getDate()).padStart(2, '0');
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [userEmail, setUserEmail] = useState('studio@lishishi.com');

  const [brands, setBrands] = useState(INITIAL_BRANDS);
  const [services, setServices] = useState(INITIAL_SERVICES);
  const [markets, setMarkets] = useState(INITIAL_MARKETS);
  const [newsletters, setNewsletters] = useState(INITIAL_NEWSLETTERS);
  const [forms, setForms] = useState(INITIAL_FORMS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);
  const [activity, setActivity] = useState(INITIAL_ACTIVITY);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [toasts, setToasts] = useState([]);

  // Hydrate persisted state safely on client mount (avoids SSR mismatch)
  useEffect(() => {
    setIsAuthenticated(readStoredAuth());
    const stored = readStoredWorkspace();
    if (stored) {
      if (Array.isArray(stored.brands)) setBrands(stored.brands);
      if (Array.isArray(stored.services)) setServices(stored.services);
      if (Array.isArray(stored.markets)) setMarkets(stored.markets);
      if (Array.isArray(stored.newsletters)) setNewsletters(stored.newsletters);
      if (Array.isArray(stored.forms)) setForms(stored.forms);
      if (Array.isArray(stored.inquiries)) setInquiries(stored.inquiries);
      if (Array.isArray(stored.activity)) setActivity(stored.activity);
      if (stored.userEmail) setUserEmail(stored.userEmail);
    }
    setHydrated(true);
  }, []);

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

  const persistWorkspace = useCallback(
    (nextSnapshot) => {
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
            inquiries: nextSnapshot.inquiries ?? inquiries,
            activity: nextSnapshot.activity ?? activity,
            userEmail: nextSnapshot.userEmail ?? userEmail
          })
        );
      } catch {
        // Ignore quota exceeded if large custom data URL uploaded
      }
    },
    [brands, services, markets, newsletters, forms, inquiries, activity, userEmail]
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

  const login = useCallback((email, remember = true) => {
    const cleanEmail = (email || 'studio@lishishi.com').trim();
    setUserEmail(cleanEmail);
    setIsAuthenticated(true);
    if (typeof window !== 'undefined' && remember) {
      window.localStorage.setItem(AUTH_KEY, 'authenticated');
    }
    notify('Signed in to Lishishi Studio Workspace');
  }, [notify]);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_KEY);
    }
    notify('Signed out of workspace', 'info');
  }, [notify]);

  const saveAllChanges = useCallback(() => {
    persistWorkspace({});
    setHasUnsavedChanges(false);
    pushActivity('Workspace synced', 'All pending changes published to local store', '/admin/overview');
    notify('All workspace changes saved');
  }, [persistWorkspace, pushActivity, notify]);

  const resetDemoWorkspace = useCallback(() => {
    setBrands(INITIAL_BRANDS);
    setServices(INITIAL_SERVICES);
    setMarkets(INITIAL_MARKETS);
    setNewsletters(INITIAL_NEWSLETTERS);
    setForms(INITIAL_FORMS);
    setInquiries(INITIAL_INQUIRIES);
    setActivity(INITIAL_ACTIVITY);
    setHasUnsavedChanges(false);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    notify('Demo workspace restored to baseline', 'info');
  }, [notify]);

  // --- Markets CRUD ---
  const upsertMarket = useCallback(
    (marketData) => {
      let nextList;
      const exists = markets.some((m) => m.id === marketData.id);
      if (exists) {
        nextList = markets.map((m) => (m.id === marketData.id ? { ...m, ...marketData } : m));
        pushActivity(`${marketData.name} market edited`, 'Coverage & opportunities updated', `/admin/markets/${marketData.id}`);
        notify(`${marketData.name} market saved`);
      } else {
        const newItem = {
          ...marketData,
          id:
            marketData.id ||
            marketData.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '')
        };
        nextList = [newItem, ...markets];
        pushActivity(`${newItem.name} location added`, 'APAC network map expanded', `/admin/markets/${newItem.id}`);
        notify(`${newItem.name} added to market coverage`);
      }
      setMarkets(nextList);
      setHasUnsavedChanges(false);
      persistWorkspace({ markets: nextList });
    },
    [markets, pushActivity, notify, persistWorkspace]
  );

  const deleteMarket = useCallback(
    (marketId) => {
      const target = markets.find((m) => m.id === marketId);
      const nextList = markets.filter((m) => m.id !== marketId);
      setMarkets(nextList);
      persistWorkspace({ markets: nextList });
      if (target) {
        pushActivity(`${target.name} removed`, 'Removed from active APAC markets', '/admin/markets');
        notify(`${target.name} removed`, 'info');
      }
    },
    [markets, persistWorkspace, pushActivity, notify]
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
      persistWorkspace({ services: nextList });
    },
    [services, pushActivity, notify, persistWorkspace]
  );

  const deleteService = useCallback(
    (serviceId) => {
      const target = services.find((s) => s.id === serviceId);
      const renumbered = services
        .filter((s) => s.id !== serviceId)
        .map((s, idx) => ({ ...s, num: String(idx + 1).padStart(2, '0') }));
      setServices(renumbered);
      persistWorkspace({ services: renumbered });
      if (target) {
        pushActivity(`${target.serviceName} deleted`, 'Service catalog updated', '/admin/services');
        notify(`${target.serviceName} deleted`, 'info');
      }
    },
    [services, persistWorkspace, pushActivity, notify]
  );

  // --- Brands CRUD ---
  const createBrand = useCallback(
    (payload) => {
      const slugBase = (payload.name || 'new-brand')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      const uniqueSlug = brands.some((b) => b.slug === slugBase) ? `${slugBase}-${Date.now().toString().slice(-3)}` : slugBase;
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
      persistWorkspace({ brands: next });
      pushActivity(`${newBrand.name} created`, `Added to portfolio as ${newBrand.status}`, `/admin/brands/${newBrand.slug}`);
      notify(`${newBrand.name} created`);
      return newBrand;
    },
    [brands, persistWorkspace, pushActivity, notify]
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
      persistWorkspace({ brands: next });
      const target = next.find((b) => b.slug === slug);
      if (target) {
        pushActivity(`${target.name} updated`, 'Brand details and portfolio assets saved', `/admin/brands/${slug}`);
        notify(`${target.name} saved`);
      }
    },
    [brands, persistWorkspace, pushActivity, notify]
  );

  const deleteBrands = useCallback(
    (slugs) => {
      const set = new Set(slugs);
      const next = brands.filter((b) => !set.has(b.slug));
      setBrands(next);
      persistWorkspace({ brands: next });
      pushActivity('Brands removed', `${slugs.length} portfolio item(s) archived`, '/admin/brands');
      notify(`Deleted ${slugs.length} brand(s)`, 'info');
    },
    [brands, persistWorkspace, pushActivity, notify]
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
      persistWorkspace({ newsletters: next });
      pushActivity(`${created.edition} created`, `${created.category} · ${created.status}`, `/admin/newsletters/${created.id}`);
      notify(`${created.edition} created`);
      return created;
    },
    [newsletters, persistWorkspace, pushActivity, notify]
  );

  const updateNewsletter = useCallback(
    (id, updates) => {
      const next = newsletters.map((n) => (n.id === id ? { ...n, ...updates } : n));
      setNewsletters(next);
      setHasUnsavedChanges(false);
      persistWorkspace({ newsletters: next });
      const target = next.find((n) => n.id === id);
      if (target) {
        pushActivity(`${target.edition} updated`, `${target.status} edition saved`, `/admin/newsletters/${id}`);
        notify(`${target.edition} saved`);
      }
    },
    [newsletters, persistWorkspace, pushActivity, notify]
  );

  const deleteNewsletters = useCallback(
    (ids) => {
      const set = new Set(ids);
      const next = newsletters.filter((n) => !set.has(n.id));
      setNewsletters(next);
      persistWorkspace({ newsletters: next });
      notify(`Removed ${ids.length} edition(s)`, 'info');
    },
    [newsletters, persistWorkspace, notify]
  );

  // --- Forms Builder ---
  const updateForm = useCallback(
    (formId, updates) => {
      const next = forms.map((f) => (f.id === formId ? { ...f, ...updates } : f));
      setForms(next);
      setHasUnsavedChanges(true);
      persistWorkspace({ forms: next });
    },
    [forms, persistWorkspace]
  );

  // --- Inquiries Management ---
  const updateInquiryStatus = useCallback(
    (inquiryId, nextStatus) => {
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
      persistWorkspace({ inquiries: next });
      const target = next.find((i) => i.id === inquiryId);
      if (target) {
        pushActivity(`${target.company} status updated`, `Moved to ${nextStatus}`, `/admin/inquiries/${inquiryId}`);
        notify(`Status changed to ${nextStatus}`);
      }
    },
    [inquiries, persistWorkspace, pushActivity, notify]
  );

  const addInquiryNote = useCallback(
    (inquiryId, text) => {
      if (!text || !text.trim()) return;
      const clean = text.trim();
      const next = inquiries.map((inq) => {
        if (inq.id !== inquiryId) return inq;
        return {
          ...inq,
          notes: [...(inq.notes || []), { id: `note-${Date.now()}`, author: 'Lishishi Studio', text: clean, time: 'Just now' }],
          activity: [
            ...inq.activity,
            { id: `act-${Date.now()}`, text: `Internal note added: "${clean.slice(0, 64)}${clean.length > 64 ? '…' : ''}"`, timestamp: 'Just now' }
          ]
        };
      });
      setInquiries(next);
      persistWorkspace({ inquiries: next });
      notify('Internal note added');
    },
    [inquiries, persistWorkspace, notify]
  );

  const sendInquiryReply = useCallback(
    (inquiryId, { subject, message, markResponded = true }) => {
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
      persistWorkspace({ inquiries: next });
      const target = next.find((i) => i.id === inquiryId);
      if (target) {
        pushActivity(`Reply sent to ${target.company}`, `${target.contactName} (${target.email})`, `/admin/inquiries/${inquiryId}`);
      }
      notify('Reply recorded & logged to activity');
    },
    [inquiries, persistWorkspace, pushActivity, notify]
  );

  const deleteInquiry = useCallback(
    (inquiryId) => {
      const next = inquiries.filter((i) => i.id !== inquiryId);
      setInquiries(next);
      persistWorkspace({ inquiries: next });
      notify('Inquiry archived', 'info');
    },
    [inquiries, persistWorkspace, notify]
  );

  // Derived KPI counts matching executive numbers + live mutations
  const newCount = inquiries.filter((i) => i.status === 'New').length + OVERVIEW_BASELINES.newInquiriesBaselineOffset;
  const underReviewCount = inquiries.filter((i) => i.status === 'Under Review').length + OVERVIEW_BASELINES.underReviewOffset;
  const respondedCount = inquiries.filter((i) => i.status === 'Responded').length + OVERVIEW_BASELINES.respondedOffset;
  const activeDiscussionCount = inquiries.filter((i) => i.status === 'Active Discussion').length + OVERVIEW_BASELINES.activeDiscussionOffset;
  const convertedCount = inquiries.filter((i) => i.status === 'Converted').length + OVERVIEW_BASELINES.convertedOffset;
  const totalSubmissionsCount = inquiries.length + OVERVIEW_BASELINES.totalSubmissionsOffset;

  const value = {
    hydrated,
    isAuthenticated,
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
      newsletterArticles: newsletters.length + (OVERVIEW_BASELINES.newsletterCountBaseline - INITIAL_NEWSLETTERS.length),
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
