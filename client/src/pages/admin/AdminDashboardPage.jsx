import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { StatCard } from "../../components/common/StatCard";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    try {
      const adminResponse = await api.get("/admin/bookings");
      const adminBookings = adminResponse.data?.data || [];

      if (adminBookings.length > 0) {
        setBookings(adminBookings);
        return;
      }

      const fallbackResponse = await api.get("/bookings");
      setBookings(fallbackResponse.data?.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load admin bookings");
      setBookings([]);
    }
  };

  useEffect(() => {
    Promise.all([api.get("/bookings/stats/overview"), api.get("/admin/bookings")])
      .then(([statsResponse, bookingsResponse]) => {
        setStats(statsResponse.data.data);
        const adminBookings = bookingsResponse.data?.data || [];
        setBookings(adminBookings);
      })
      .catch(async () => {
        try {
          const fallback = await api.get("/bookings");
          setBookings(fallback.data?.data || []);
        } catch {
          setBookings([]);
        }
      });
  }, []);

  if (!stats) return <Loader text="Loading admin dashboard" />;

  return (
    <div className="page-shell py-14">
      <h1 className="text-4xl font-bold text-slate-900">Admin dashboard</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview", end: true },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <StatCard label="Total users" value={stats.totalUsers} />
        <StatCard label="Total electricians" value={stats.totalElectricians} />
        <StatCard label="Total bookings" value={stats.totalBookings} />
        <StatCard label="Revenue" value={`Rs. ${stats.totalRevenue}`} />
        <StatCard label="Pending payments" value={stats.pendingPayments} />
        <StatCard label="Active jobs" value={stats.activeJobs} />
      </div>

      <div className="glass-card mt-10 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Recent bookings</h2>
            <p className="mt-2 text-sm text-slate-500">
              Latest bookings are visible directly from the admin home page. Total fetched: {bookings.length}
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" className="btn-secondary" onClick={loadBookings}>
              Refresh
            </button>
            <Link to="/admin/bookings" className="btn-secondary">
              Open full bookings page
            </Link>
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {bookings.length > 0 ? (
            bookings.slice(0, 5).map((booking) => (
              <div key={booking._id} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{booking.service.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {booking.bookingId} • {booking.user.name} • {booking.scheduledDate} • {booking.timeSlot}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <StatusBadge value={booking.status} />
                    <StatusBadge value={booking.paymentStatus} />
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-500">
              No bookings were returned for the admin account yet. Use Refresh after a new customer booking is created.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
