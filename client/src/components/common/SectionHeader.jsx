export const SectionHeader = ({ eyebrow, title, description, action }) => (
  <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
    <div>
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">{eyebrow}</p>}
      <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
      {description && <p className="mt-3 max-w-2xl text-slate-600">{description}</p>}
    </div>
    {action}
  </div>
);
