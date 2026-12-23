import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminProvider, useAdmin } from '../../context/AdminContext';
import { AdminLoginPage } from './AdminLoginPage';
import { AdminOverviewPage } from './AdminOverviewPage';
import { AdminMarketsPage } from './AdminMarketsPage';
import { AdminServicesPage } from './AdminServicesPage';
import { AdminBrandsPage } from './AdminBrandsPage';
import { AdminBrandDetailPage } from './AdminBrandDetailPage';
import { AdminNewslettersPage } from './AdminNewslettersPage';
import { AdminNewsletterDetailPage } from './AdminNewsletterDetailPage';
import { AdminFormsPage } from './AdminFormsPage';
import { AdminInquiriesPage } from './AdminInquiriesPage';

function RequireAdminAuth({ children }) {
  const { isAuthenticated, hydrated } = useAdmin();
  if (typeof window === 'undefined' && !isAuthenticated) {
    return <AdminLoginPage />;
  }
  if (!hydrated) {
    return null;
  }
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

function AdminEntryRedirect() {
  const { isAuthenticated } = useAdmin();
  return isAuthenticated ? <AdminOverviewPage /> : <AdminLoginPage />;
}

export function AdminRouter() {
  return (
    <AdminProvider>
      <Routes>
        <Route path="/admin" element={<AdminEntryRedirect />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />

        <Route
          path="/admin/overview"
          element={
            <RequireAdminAuth>
              <AdminOverviewPage />
            </RequireAdminAuth>
          }
        />

        <Route
          path="/admin/markets"
          element={
            <RequireAdminAuth>
              <AdminMarketsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/markets/:marketId"
          element={
            <RequireAdminAuth>
              <AdminMarketsPage />
            </RequireAdminAuth>
          }
        />

        <Route
          path="/admin/services"
          element={
            <RequireAdminAuth>
              <AdminServicesPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/services/:serviceId"
          element={
            <RequireAdminAuth>
              <AdminServicesPage />
            </RequireAdminAuth>
          }
        />

        <Route
          path="/admin/brands"
          element={
            <RequireAdminAuth>
              <AdminBrandsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/brands/:slug"
          element={
            <RequireAdminAuth>
              <AdminBrandDetailPage />
            </RequireAdminAuth>
          }
        />

        <Route
          path="/admin/newsletters"
          element={
            <RequireAdminAuth>
              <AdminNewslettersPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/newsletters/:issueId"
          element={
            <RequireAdminAuth>
              <AdminNewsletterDetailPage />
            </RequireAdminAuth>
          }
        />

        <Route
          path="/admin/forms"
          element={
            <RequireAdminAuth>
              <AdminFormsPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/forms/:formId"
          element={
            <RequireAdminAuth>
              <AdminFormsPage />
            </RequireAdminAuth>
          }
        />

        <Route
          path="/admin/inquiries"
          element={
            <RequireAdminAuth>
              <AdminInquiriesPage />
            </RequireAdminAuth>
          }
        />
        <Route
          path="/admin/inquiries/:inquiryId"
          element={
            <RequireAdminAuth>
              <AdminInquiriesPage />
            </RequireAdminAuth>
          }
        />

        <Route path="/admin/*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminProvider>
  );
}
