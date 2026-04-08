import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./styles/index.css";
import { AuthProvider } from "./app/AuthContext";
import { AppLayout } from "./components/layout/AppLayout";
import { ProtectedRoute } from "./components/common/ProtectedRoute";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { ServiceDetailsPage } from "./pages/ServiceDetailsPage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { BookingFormPage } from "./pages/user/BookingFormPage";
import { BookingSummaryPage } from "./pages/user/BookingSummaryPage";
import { QRPaymentPage } from "./pages/user/QRPaymentPage";
import { BookingSuccessPage } from "./pages/user/BookingSuccessPage";
import { BookingTrackingPage } from "./pages/user/BookingTrackingPage";
import { BookingHistoryPage } from "./pages/user/BookingHistoryPage";
import { BookingDetailsPage } from "./pages/user/BookingDetailsPage";
import { ProfilePage } from "./pages/user/ProfilePage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminBookingsPage } from "./pages/admin/AdminBookingsPage";
import { AdminElectriciansPage } from "./pages/admin/AdminElectriciansPage";
import { AdminUsersPage } from "./pages/admin/AdminUsersPage";
import { AdminServicesPage } from "./pages/admin/AdminServicesPage";
import { AdminPaymentsPage } from "./pages/admin/AdminPaymentsPage";
import { AdminSupportPage } from "./pages/admin/AdminSupportPage";
import { AdminInvoicesPage } from "./pages/admin/AdminInvoicesPage";
import { ElectricianDashboardPage } from "./pages/electrician/ElectricianDashboardPage";
import { AssignedJobsPage } from "./pages/electrician/AssignedJobsPage";
import { JobDetailsPage } from "./pages/electrician/JobDetailsPage";
import { RoleRedirect } from "./components/common/RoleRedirect";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/bookings" element={<RoleRedirect />} />

            <Route element={<ProtectedRoute roles={["user"]} />}>
              <Route path="/book/:serviceId" element={<BookingFormPage />} />
              <Route path="/booking-summary" element={<BookingSummaryPage />} />
              <Route path="/payments/:bookingId" element={<QRPaymentPage />} />
              <Route path="/booking-success/:bookingId" element={<BookingSuccessPage />} />
              <Route path="/tracking/:bookingId" element={<BookingTrackingPage />} />
              <Route path="/history" element={<BookingHistoryPage />} />
              <Route path="/details/:bookingId" element={<BookingDetailsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            <Route element={<ProtectedRoute roles={["admin"]} />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="/admin/bookings" element={<AdminBookingsPage />} />
              <Route path="/admin/electricians" element={<AdminElectriciansPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/services" element={<AdminServicesPage />} />
              <Route path="/admin/payments" element={<AdminPaymentsPage />} />
              <Route path="/admin/support" element={<AdminSupportPage />} />
              <Route path="/admin/invoices" element={<AdminInvoicesPage />} />
            </Route>

            <Route element={<ProtectedRoute roles={["electrician"]} />}>
              <Route path="/electrician" element={<ElectricianDashboardPage />} />
              <Route path="/electrician/jobs" element={<AssignedJobsPage />} />
              <Route path="/electrician/jobs/:bookingId" element={<JobDetailsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
