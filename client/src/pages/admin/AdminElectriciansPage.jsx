import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { Loader } from "../../components/common/Loader";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminElectriciansPage = () => {
  const [electricians, setElectricians] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "electric123",
    skills: "Fan installation,Light installation",
    coordinates: { latitude: 12.9716, longitude: 77.5946 },
    availability: true,
    active: true
  });

  const load = () => api.get("/admin/electricians").then((response) => setElectricians(response.data.data));

  useEffect(() => {
    load();
  }, []);

  if (!electricians) return <Loader text="Loading electricians" />;

  const createElectrician = async () => {
    await api.post("/admin/electricians", {
      ...form,
      skills: form.skills.split(",").map((item) => item.trim()),
      role: "electrician"
    });
    toast.success("Electrician created");
    load();
  };

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Electricians management</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians", end: true },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services" },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <div className="glass-card mb-8 grid gap-4 p-5 md:grid-cols-2">
        <input className="input" placeholder="Name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
        <input className="input" placeholder="Email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
        <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
        <input className="input" placeholder="Skills comma separated" value={form.skills} onChange={(e) => setForm((prev) => ({ ...prev, skills: e.target.value }))} />
        <button className="btn-primary md:col-span-2" onClick={createElectrician}>Add electrician</button>
      </div>
      <DataTable
        columns={[
          { key: "name", label: "Name" },
          { key: "skills", label: "Skills", render: (row) => row.skills.join(", ") },
          { key: "rating", label: "Rating" },
          { key: "availability", label: "Availability", render: (row) => (row.availability ? "Available" : "Busy") }
        ]}
        rows={electricians}
      />
    </div>
  );
};
