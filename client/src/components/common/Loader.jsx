export const Loader = ({ text = "Loading..." }) => (
  <div className="flex items-center justify-center py-20">
    <div className="glass-card flex items-center gap-3 px-6 py-4">
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      <span className="text-sm font-medium text-slate-600">{text}</span>
    </div>
  </div>
);
