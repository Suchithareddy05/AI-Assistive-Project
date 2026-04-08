import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { EmptyState } from "../../components/common/EmptyState";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminBookingsPage = () => {
  const [bookings, setBookings] = useState(null);

  const load = async () => {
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
      toast.error(error.response?.data?.message || "Unable to load bookings");
      setBookings([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (!bookings) return <Loader text="Loading bookings" />;

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Bookings management</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings", end: true },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4 text-sm text-slate-600">
        <span>Total bookings fetched: {bookings.length}</span>
        <button type="button" className="btn-secondary px-4 py-2" onClick={load}>
          Refresh bookings
        </button>
      </div>
      {bookings.length === 0 ? (
        <EmptyState
          title="No admin bookings found"
          description="No bookings were returned for the admin account. Create a booking as a customer and tap refresh."
        />
      ) : (
      <DataTable
        columns={[
          { key: "bookingId", label: "Booking ID" },
          { key: "service", label: "Service", render: (row) => row.service.name },
          { key: "user", label: "User", render: (row) => row.user.name },
          { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
          {
            key: "actions",
            label: "Actions",
            render: (row) => (
              <div className="flex gap-2">
                <button className="btn-secondary px-3 py-2" onClick={async () => { await api.patch(`/bookings/${row._id}/status`, { status: "Service Completed" }); toast.success("Marked completed"); load(); }}>
                  Complete
                </button>
                <button className="btn-primary px-3 py-2" onClick={async () => { await api.patch(`/bookings/${row._id}/reassign`, {}); toast.success("Reassigned"); load(); }}>
                  Reassign
                </button>
              </div>
            )
          }
        ]}
        rows={bookings}
      />
      )}
    </div>
  );
};
