import { Routes, Route } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import AdminLayout from '../components/layout/AdminLayout';
import ProtectedRoute from '../components/common/ProtectedRoute';
import DashboardPage from '../pages/admin/DashboardPage';
import CategoryAdminPage from '../pages/admin/CategoryAdminPage';
import TagAdminPage from '../pages/admin/TagAdminPage';
import BlogListAdmin from '../pages/admin/BlogListAdmin';
import CreateBlogPage from '../pages/admin/CreateBlogPage';
import EditBlogPage from '../pages/admin/EditBlogPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';
import VerifyEmailPage from '../pages/auth/VerifyEmailPage';
import HomePage from '../pages/public/HomePage';
import BlogListPage from '../pages/public/BlogListPage';
import SingleBlogPage from '../pages/public/SingleBlogPage';
import CategoryPage from '../pages/public/CategoryPage';
import TagPage from '../pages/public/TagPage';
import NotFoundPage from '../pages/public/NotFoundPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="blogs" element={<BlogListPage />} />
        <Route path="blogs/:slug" element={<SingleBlogPage />} />
        <Route path="category/:slug" element={<CategoryPage />} />
        <Route path="tag/:slug" element={<TagPage />} />
      </Route>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="blogs" element={<BlogListAdmin />} />
        <Route path="blogs/create" element={<CreateBlogPage />} />
        <Route path="blogs/edit/:id" element={<EditBlogPage />} />
        <Route path="categories" element={<CategoryAdminPage />} />
        <Route path="tags" element={<TagAdminPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
