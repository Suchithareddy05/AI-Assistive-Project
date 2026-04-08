import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../app/AuthContext";
import { LocationPicker } from "../components/common/LocationPicker";

export const RegisterPage = () => {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    address: "",
    coordinates: { latitude: 12.9784, longitude: 77.6408 }
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      toast.success("Account created");
      navigate("/services");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="page-shell flex min-h-[70vh] items-center justify-center py-14">
      <form className="glass-card w-full max-w-2xl p-8" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-slate-900">Create your VoltFix account</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input className="input" placeholder="Full name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
          <input className="input" placeholder="Phone number" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
          <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
          <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
          <textarea className="input md:col-span-2" placeholder="Address" rows="4" value={form.address} onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))} />
          <div className="md:col-span-2">
            <LocationPicker
              coordinates={form.coordinates}
              onChange={(coordinates) => setForm((prev) => ({ ...prev, coordinates }))}
            />
          </div>
        </div>
        <button className="btn-primary mt-6 w-full" disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>
      </form>
    </div>
  );
};
