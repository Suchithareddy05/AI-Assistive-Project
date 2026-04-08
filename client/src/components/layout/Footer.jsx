export const Footer = () => (
  <footer className="mt-20 border-t border-white/60 bg-white/70">
    <div className="page-shell grid gap-6 py-10 md:grid-cols-3">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">VoltFix</h3>
        <p className="mt-3 text-sm text-slate-600">
          Startup-style electrician marketplace with assignment, tracking, QR payment, and service support.
        </p>
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">Popular Services</h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>Fan installation</li>
          <li>Switch board repair</li>
          <li>Emergency electrical service</li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">Support</h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-600">
          <li>support@voltfix.local</li>
          <li>+91-9876543210</li>
          <li>Mon-Sun, 24x7 booking support</li>
        </ul>
      </div>
    </div>
  </footer>
);
