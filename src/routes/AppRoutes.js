import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import PrivateRoute from '../components/PrivateRoute';

const Home = lazy(() => import('../pages/Home'));
const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'));
const JobsList = lazy(() => import('../pages/jobs/JobsList'));
const JobDetails = lazy(() => import('../pages/jobs/JobDetails'));
const CreateJob = lazy(() => import('../pages/jobs/CreateJob'));
const MaidProfile = lazy(() => import('../pages/profile/MaidProfile'));
const EmployerProfile = lazy(() => import('../pages/profile/EmployerProfile'));
const SalarySettings = lazy(() => import('../pages/profile/SalarySettings'));
const EditProfile = lazy(() => import('../pages/profile/EditProfile'));
const Messages = lazy(() => import('../pages/messages/Messages'));
const Chat = lazy(() => import('../pages/messages/Chat'));
const Contracts = lazy(() => import('../pages/contracts/Contracts'));
const Templates = lazy(() => import('../pages/contracts/Templates'));
const ContractWizard = lazy(() => import('../pages/contracts/ContractWizard'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const Search = lazy(() => import('../pages/search/Search'));
const Payments = lazy(() => import('../pages/payments/Payments'));
const Analytics = lazy(() => import('../pages/analytics/Analytics'));
const Notifications = lazy(() => import('../pages/notifications/Notifications'));
const MaidDashboard = lazy(() => import('../pages/dashboard/MaidDashboard'));
const EmployerDashboard = lazy(() => import('../pages/dashboard/EmployerDashboard'));
const FindJob = lazy(() => import('../pages/jobs/FindJob'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />

          <Route path="jobs" element={<JobsList />} />
          <Route path="jobs/find" element={<FindJob />} />
          <Route path="jobs/:id" element={<JobDetails />} />
          <Route path="jobs/create" element={<PrivateRoute><CreateJob /></PrivateRoute>} />

          <Route path="profile" element={<PrivateRoute><MaidProfile /></PrivateRoute>} />
          <Route path="profile/edit" element={<PrivateRoute><EditProfile /></PrivateRoute>} />
          <Route path="profile/salary" element={<PrivateRoute><SalarySettings /></PrivateRoute>} />
          <Route path="employer" element={<PrivateRoute><EmployerProfile /></PrivateRoute>} />

          <Route path="messages" element={<PrivateRoute><Messages /></PrivateRoute>}>
            <Route path=":id" element={<PrivateRoute><Chat /></PrivateRoute>} />
          </Route>

          <Route path="dashboard" element={<PrivateRoute><MaidDashboard /></PrivateRoute>} />
          <Route path="employer/dashboard" element={<PrivateRoute><EmployerDashboard /></PrivateRoute>} />

          <Route path="admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />

          <Route path="search" element={<Search />} />
          <Route path="contracts" element={<PrivateRoute><Contracts /></PrivateRoute>} />
          <Route path="contracts/templates" element={<PrivateRoute><Templates /></PrivateRoute>} />
          <Route path="contracts/create/:templateId" element={<PrivateRoute><ContractWizard /></PrivateRoute>} />
          <Route path="payments" element={<PrivateRoute><Payments /></PrivateRoute>} />
          <Route path="analytics" element={<PrivateRoute><Analytics /></PrivateRoute>} />
          <Route path="notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />
        </Route>
      </Routes>
    </Suspense>
  );
}
