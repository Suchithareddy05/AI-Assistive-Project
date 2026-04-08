import { useEffect, useState } from "react";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { Loader } from "../../components/common/Loader";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminInvoicesPage = () => {
  const [invoices, setInvoices] = useState(null);

  useEffect(() => {
    api.get("/admin/invoices").then((response) => setInvoices(response.data.data));
  }, []);

  if (!invoices) return <Loader text="Loading invoices" />;

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Invoice records</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices", end: true }
        ]}
      />
      <DataTable
        columns={[
          { key: "invoiceNumber", label: "Invoice Number" },
          { key: "booking", label: "Booking", render: (row) => row.booking?.bookingId || "--" },
          { key: "generatedAt", label: "Generated At", render: (row) => new Date(row.generatedAt).toLocaleString() }
        ]}
        rows={invoices}
      />
    </div>
  );
};
