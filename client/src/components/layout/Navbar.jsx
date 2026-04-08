import { Link, NavLink } from "react-router-dom";
import { Bolt, Menu } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../app/AuthContext";

const publicLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" }
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  const dashboardPath =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "electrician"
        ? "/electrician"
        : "/profile";

  const roleLinks = user
    ? user.role === "admin"
      ? [
          { to: "/", label: "Home" },
          { to: "/services", label: "Services" },
          { to: "/admin/bookings", label: "Bookings" },
          { to: "/admin", label: "Dashboard" }
        ]
      : user.role === "electrician"
        ? [
            { to: "/", label: "Home" },
            { to: "/services", label: "Services" },
            { to: "/electrician/jobs", label: "Bookings" },
            { to: "/electrician", label: "Dashboard" }
          ]
        : [
            { to: "/", label: "Home" },
            { to: "/services", label: "Services" },
            { to: "/history", label: "Bookings" },
            { to: "/profile", label: "Dashboard" }
          ]
    : publicLinks;

  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/80 backdrop-blur">
      <div className="page-shell flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3 font-bold text-slate-900">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-white">
            <Bolt size={20} />
          </span>
          <span>
            VoltFix
            <span className="block text-xs font-medium text-slate-500">Trusted home electrician network</span>
          </span>
        </Link>

        <button className="rounded-xl p-2 md:hidden" onClick={() => setOpen((v) => !v)}>
          <Menu />
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          {roleLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? "text-brand-600" : "text-slate-600"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {user ? (
            <>
              <Link to={dashboardPath} className="btn-secondary">
                Dashboard
              </Link>
              <button onClick={logout} className="btn-primary">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
