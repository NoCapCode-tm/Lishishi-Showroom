import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useI18n } from './i18n/I18nContext';
import { PublicContentProvider } from './context/PublicContentContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage/HomePage';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { FounderStoryPage } from './pages/FounderStoryPage/FounderStoryPage';
import { ServicesPage } from './pages/ServicesPage/ServicesPage';
import { BrandsPage } from './pages/BrandsPage/BrandsPage';
import { BrandDetailPage } from './pages/BrandDetailPage/BrandDetailPage';
import { ApacNetworkPage } from './pages/ApacNetworkPage/ApacNetworkPage';
import { InsightsPage } from './pages/InsightsPage/InsightsPage';
import { InsightDetailPage } from './pages/InsightDetailPage/InsightDetailPage';
import { DirectoryPage } from './pages/DirectoryPage/DirectoryPage';
import { DirectoryDetailPage } from './pages/DirectoryDetailPage/DirectoryDetailPage';
// Fashion Weeks temporarily hidden — uncomment to re-enable /fashion-weeks
// import { FashionWeeksPage } from './pages/FashionWeeksPage/FashionWeeksPage';
import { PartnerPage } from './pages/PartnerPage/PartnerPage';
import { ContactPage } from './pages/ContactPage/ContactPage';
import { SecondaryPage } from './pages/SecondaryPage/SecondaryPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';

const AdminRouter = lazy(() =>
  import('./pages/AdminPage/AdminRouter').then((mod) => ({ default: mod.AdminRouter }))
);

export default function App() {
  const location = useLocation();
  const { basePath } = useI18n();

  const normalizedLocation = {
    ...location,
    pathname: basePath
  };

  if (basePath === '/admin' || basePath.startsWith('/admin/')) {
    return (
      <Suspense fallback={null}>
        <AdminRouter />
      </Suspense>
    );
  }

  return (
    <PublicContentProvider>
      <Layout>
        <Routes location={normalizedLocation}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/founder" element={<FounderStoryPage />} />
          <Route path="/about/founder-story" element={<Navigate to="/about/founder" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/brands/:slug" element={<BrandDetailPage />} />
          <Route path="/apac-network" element={<ApacNetworkPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<InsightDetailPage />} />
          <Route path="/directory" element={<DirectoryPage />} />
          <Route path="/directory/:slug" element={<DirectoryDetailPage />} />
          {/* Fashion Weeks temporarily hidden — uncomment to re-enable /fashion-weeks */}
          {/* <Route path="/fashion-weeks" element={<FashionWeeksPage />} /> */}
          <Route path="/partner-with-us" element={<PartnerPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/retail-partners" element={<SecondaryPage variant="retailPartners" />} />
          <Route path="/collaborate" element={<SecondaryPage variant="collaborate" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </PublicContentProvider>
  );
}
