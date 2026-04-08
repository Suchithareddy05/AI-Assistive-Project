import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../app/AuthContext";

export const LoginPage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "user" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const user = await login(form);
      toast.success("Logged in successfully");
      navigate(user.role === "admin" ? "/admin" : user.role === "electrician" ? "/electrician" : "/services");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page-shell flex min-h-[70vh] items-center justify-center py-14">
      <form className="glass-card w-full max-w-xl p-8" onSubmit={handleSubmit}>
        <h1 className="text-3xl font-bold text-slate-900">Login to VoltFix</h1>
        <p className="mt-2 text-sm text-slate-500">Use seeded demo accounts or create a new user account.</p>
        <div className="mt-6 space-y-4">
          <select className="input" value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}>
            <option value="user">Customer</option>
            <option value="admin">Admin</option>
            <option value="electrician">Electrician</option>
          </select>
          <input className="input" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
          <input className="input" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
          <button className="btn-primary w-full" disabled={loading}>
            {loading ? "Signing in..." : "Login"}
          </button>
        </div>
        <div className="mt-5 flex items-center justify-between text-sm">
          <Link to="/register" className="text-brand-600">Create account</Link>
          <button type="button" className="text-slate-500">Forgot password?</button>
        </div>
      </form>
    </div>
  );
};
