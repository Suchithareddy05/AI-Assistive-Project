import { useEffect, useState } from "react";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminPaymentsPage = () => {
  const [payments, setPayments] = useState(null);

  useEffect(() => {
    api.get("/payments").then((response) => setPayments(response.data.data));
  }, []);

  if (!payments) return <Loader text="Loading payments" />;

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Payments management</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments", end: true },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <DataTable
        columns={[
          { key: "booking", label: "Booking", render: (row) => row.booking.bookingId },
          { key: "amount", label: "Amount", render: (row) => `Rs. ${row.amount}` },
          { key: "method", label: "Method" },
          { key: "status", label: "Status", render: (row) => <StatusBadge value={row.status} /> },
          { key: "transactionReference", label: "Transaction Ref" }
        ]}
        rows={payments}
      />
    </div>
  );
};
