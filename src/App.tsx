import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Layouts
import DashboardLayout from '@/components/layout/DashboardLayout';
import AdminLayout from '@/components/layout/AdminLayout';
import LandingLayout from '@/components/layout/LandingLayout';

// Auth Pages
import AuthPage from '@/pages/AuthPage';

// Admin Pages
import AdminDashboardPage from '@/pages/AdminDashboardPage';
import UsersPage from '@/pages/UsersPage';
import AdminSettingsPage from '@/pages/AdminSettingsPage';
import AdminSupportPage from '@/pages/AdminSupportPage';
import ProfilePage from '@/pages/ProfilePage';

// Dashboard Pages
import DashboardPage from '@/pages/DashboardPage';
import ProductsPage from '@/pages/ProductsPage';
import OrdersPage from '@/pages/OrdersPage';
import CustomersPage from '@/pages/CustomersPage';
import CategoriesPage from '@/pages/CategoriesPage';

// New Internal Pages
import MultiStoresPage from '@/pages/MultiStoresPage';
import CouponsPage from '@/pages/CouponsPage';
import SubscriptionsPage from '@/pages/SubscriptionsPage';

// Store Customization Pages
import StoreCustomizationPage from '@/pages/StoreCustomizationPage';
import StoreVisualEditor from '@/pages/StoreVisualEditor';
import MerchantSubscriptionsPage from '@/pages/MerchantSubscriptionsPage';

// Other Pages
import ReportsPage from '@/pages/ReportsPage';
import NotificationsPage from '@/pages/NotificationsPage';
import SettingsPage from '@/pages/SettingsPage';
import SupportPage from '@/pages/SupportPage';

// Landing Pages (Footer Pages)
import LandingPage from '@/pages/LandingPage';
// ... other landing pages

// Store Pages
import StoreLayout from '@/components/layout/StoreLayout';
import StoreLandingPage from '@/pages/store/StoreLandingPage';
import StoreProductsPage from '@/pages/store/StoreProductsPage';
import StoreProductDetailPage from '@/pages/store/StoreProductDetailPage';
import StoreAuthPage from '@/pages/store/StoreAuthPage';
import StoreCartPage from '@/pages/store/StoreCartPage';
import StoreCheckoutPage from '@/pages/store/StoreCheckoutPage';
import StoreOrdersPage from '@/pages/store/StoreOrdersPage';
import StoreProfilePage from '@/pages/store/StoreProfilePage';
import StoreAboutPage from '@/pages/store/StoreAboutPage';
import StoreContactPage from '@/pages/store/StoreContactPage';
import AboutPage from '@/pages/landing/AboutPage';
import FeaturesPage from '@/pages/landing/FeaturesPage';
import PricingPage from '@/pages/landing/PricingPage';
import BlogPage from '@/pages/landing/BlogPage';
import JobsPage from '@/pages/landing/JobsPage';
import HelpCenterPage from '@/pages/landing/HelpCenterPage';
import DocumentationPage from '@/pages/landing/DocumentationPage';
import ApiPage from '@/pages/landing/ApiPage';
import PartnersPage from '@/pages/landing/PartnersPage';
import MarketersPage from '@/pages/landing/MarketersPage';
import TermsPage from '@/pages/landing/TermsPage';
import PrivacyPage from '@/pages/landing/PrivacyPage';
import FaqPage from '@/pages/landing/FaqPage';
import RefundPage from '@/pages/landing/RefundPage';
import CommercialTermsPage from '@/pages/landing/CommercialTermsPage';
import VideoPage from '@/pages/landing/VideoPage';

// Context
import { AuthProvider, useAuth } from '@/contexts/AuthContext';
import { ThemeEditorProvider } from '@/contexts/ThemeEditorContext';
import { Loader2 } from 'lucide-react';
import { Toaster } from 'sonner';

function AppRoutes() {
  const { 
    isAdminAuthenticated, 
    adminUser, 
    isCustomerAuthenticated,
    customerUser,
    isLoading 
  } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader2 className="w-12 h-12 animate-spin text-[#0d9488]" />
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/auth"
          element={
            isAdminAuthenticated ? (
              adminUser?.role === 'admin' ? <Navigate to="/admin/dashboard" /> : <Navigate to="/dashboard" />
            ) : <AuthPage />
          }
        />

        <Route
          path="/"
          element={
            isAdminAuthenticated ? (
              adminUser?.role === 'admin' ? <Navigate to="/admin/dashboard" /> : <Navigate to="/dashboard" />
            ) : isCustomerAuthenticated ? (
               <Navigate to="/landing" /> // Keep customers on landing for now
            ) : <Navigate to="/landing" />
          }
        />

        {/* Admin Routes (Protected) */}
        <Route element={isAdminAuthenticated && adminUser?.role === 'admin' ? <AdminLayout /> : <Navigate to="/auth" />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/stores" element={<MultiStoresPage />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/admin/support" element={<AdminSupportPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />
          <Route path="/admin/notifications" element={<NotificationsPage />} />
          <Route path="/admin/profile" element={<ProfilePage />} />
        </Route>

        {/* Merchant Dashboard Routes (Protected) */}
        <Route element={isAdminAuthenticated && adminUser?.role === 'merchant' ? <DashboardLayout /> : <Navigate to="/auth" />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/coupons" element={<CouponsPage />} />
          <Route path="/store-customization" element={<StoreCustomizationPage />} />
          <Route path="/store-editor" element={<StoreVisualEditor />} />
          <Route path="/subscriptions" element={<MerchantSubscriptionsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Landing/Public Routes */}
        <Route element={<LandingLayout />}>
          <Route path="/landing" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
          <Route path="/docs" element={<DocumentationPage />} />
          <Route path="/api" element={<ApiPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/marketers" element={<MarketersPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/refund" element={<RefundPage />} />
          <Route path="/commercial-terms" element={<CommercialTermsPage />} />
          <Route path="/videos" element={<VideoPage />} />
        </Route>

        {/* Public Storefront Routes */}
        <Route path="/store/:slug" element={<StoreLayout />}>
          <Route index element={<StoreLandingPage />} />
          <Route path="products" element={<StoreProductsPage />} />
          <Route path="product/:productId" element={<StoreProductDetailPage />} />
          <Route path="auth" element={<StoreAuthPage />} />
          <Route path="cart" element={<StoreCartPage />} />
          <Route path="checkout" element={<StoreCheckoutPage />} />
          <Route path="orders" element={<StoreOrdersPage />} />
          <Route path="profile" element={<StoreProfilePage />} />
          <Route path="about" element={<StoreAboutPage />} />
          <Route path="contact" element={<StoreContactPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <ThemeEditorProvider>
        <AppRoutes />
        <Toaster position="bottom-center" richColors />
      </ThemeEditorProvider>
    </AuthProvider>
  );
}

export default App;
