import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";
import { DataTable } from "../../components/common/DataTable";
import { Loader } from "../../components/common/Loader";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AdminServicesPage = () => {
  const [services, setServices] = useState(null);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    category: "Installation",
    price: 0,
    duration: "60 mins",
    image: "",
    included: "Standard fitting,Safety inspection",
    excluded: "Materials"
  });

  const load = () => api.get("/services").then((response) => setServices(response.data.data));

  useEffect(() => {
    load();
  }, []);

  if (!services) return <Loader text="Loading services" />;

  const createService = async () => {
    await api.post("/services", {
      ...form,
      included: form.included.split(",").map((item) => item.trim()),
      excluded: form.excluded.split(",").map((item) => item.trim())
    });
    toast.success("Service created");
    load();
  };

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Services management</h1>
      <DashboardTabs
        links={[
          { to: "/admin", label: "Overview" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin/electricians", label: "Electricians" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/services", label: "Services", end: true },
          { to: "/admin/payments", label: "Payments" },
          { to: "/admin/support", label: "Support" },
          { to: "/admin/invoices", label: "Invoices" }
        ]}
      />
      <div className="glass-card mb-8 grid gap-4 p-5 md:grid-cols-2">
        <input className="input" placeholder="Service name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
        <input className="input" placeholder="Slug" value={form.slug} onChange={(e) => setForm((prev) => ({ ...prev, slug: e.target.value }))} />
        <textarea className="input md:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))} />
        <input className="input" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm((prev) => ({ ...prev, price: Number(e.target.value) }))} />
        <input className="input" placeholder="Image URL" value={form.image} onChange={(e) => setForm((prev) => ({ ...prev, image: e.target.value }))} />
        <button className="btn-primary md:col-span-2" onClick={createService}>Add service</button>
      </div>
      <DataTable columns={[{ key: "name", label: "Name" }, { key: "category", label: "Category" }, { key: "price", label: "Price" }, { key: "duration", label: "Duration" }]} rows={services} />
    </div>
  );
};
