import { NavLink } from "react-router-dom";

export const DashboardTabs = ({ links }) => (
  <div className="mb-8 flex flex-wrap gap-3">
    {links.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        end={link.end}
        className={({ isActive }) =>
          `rounded-2xl px-4 py-2 text-sm font-semibold transition ${
            isActive
              ? "bg-brand-500 text-white"
              : "border border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:text-brand-600"
          }`
        }
      >
        {link.label}
      </NavLink>
    ))}
  </div>
);
