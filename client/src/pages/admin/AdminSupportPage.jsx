import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminSupportPage = () => {
  const [tickets, setTickets] = useState(null);

  const load = () => api.get("/support").then((response) => setTickets(response.data.data));

  useEffect(() => {
    load();
  }, []);

  if (!tickets) return <Loader text="Loading support tickets" />;

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Support tickets</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support", end: true },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <DataTable
        columns={[
          { key: "booking", label: "Booking", render: (row) => row.booking.bookingId },
          { key: "message", label: "Issue" },
          { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
          {
            key: "actions",
            label: "Action",
            render: (row) => (
              <button className="btn-primary px-3 py-2" onClick={async () => { await api.patch(`/support/${row._id}`, { status: "Resolved" }); toast.success("Ticket resolved"); load(); }}>
                Resolve
              </button>
            )
          }
        ]}
        rows={tickets}
      />
    </div>
  );
};
