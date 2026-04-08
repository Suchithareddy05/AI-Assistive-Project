import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/client";
import { useAuth } from "../../app/AuthContext";
import { Loader } from "../../components/common/Loader";

export const ProfilePage = () => {
  const { user, refreshProfile } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState(user || null);

  useEffect(() => {
    setForm(user);
    api.get("/bookings").then((response) => setBookings(response.data.data));
  }, [user]);

  if (!form) return <Loader text="Loading profile" />;

  const handleSave = async () => {
    await api.put("/auth/profile", form);
    await refreshProfile();
    toast.success("Profile updated");
  };

  return (
    <div className="page-shell py-14">
      <div className="grid gap-8 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-8">
          <h1 className="text-3xl font-bold text-slate-900">My profile</h1>
          <div className="mt-6 space-y-4">
            <input className="input" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
            <input className="input" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
            <input className="input" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
            <textarea className="input" rows="4" value={form.address || ""} onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))} />
          </div>
          <button className="btn-primary mt-6" onClick={handleSave}>Save profile</button>
        </div>
        <div className="glass-card p-8">
          <h2 className="text-2xl font-semibold text-slate-900">Booking summary</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Total bookings</p><p className="mt-2 text-3xl font-bold text-slate-900">{bookings.length}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Completed</p><p className="mt-2 text-3xl font-bold text-slate-900">{bookings.filter((item) => item.status === "Service Completed").length}</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Invoices</p><p className="mt-2 text-3xl font-bold text-slate-900">{bookings.filter((item) => item.invoice).length}</p></div>
          </div>
        </div>
      </div>
    </div>
  );
};
