import { useEffect, useState } from "react";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { Loader } from "../../components/common/Loader";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminUsersPage = () => {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    api.get("/admin/users").then((response) => setUsers(response.data.data));
  }, []);

  if (!users) return <Loader text="Loading users" />;

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Users management</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users", end: true },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <DataTable columns={[{ key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "phone", label: "Phone" }, { key: "address", label: "Address" }]} rows={users} />
    </div>
  );
};
