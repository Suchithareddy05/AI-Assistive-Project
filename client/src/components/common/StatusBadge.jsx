const toneMap = {
  Paid: "bg-emerald-100 text-emerald-700",
  Pending: "bg-amber-100 text-amber-700",
  Failed: "bg-rose-100 text-rose-700",
  Cancelled: "bg-slate-200 text-slate-600",
  "Pending Payment": "bg-amber-100 text-amber-700",
  "Booking Confirmed": "bg-blue-100 text-blue-700",
  "Technician Assigned": "bg-indigo-100 text-indigo-700",
  "Technician On The Way": "bg-purple-100 text-purple-700",
  "Work In Progress": "bg-orange-100 text-orange-700",
  "Service Completed": "bg-emerald-100 text-emerald-700"
};

export const StatusBadge = ({ value }) => (
  <span className={`badge ${toneMap[value] || "bg-slate-100 text-slate-600"}`}>{value}</span>
);
