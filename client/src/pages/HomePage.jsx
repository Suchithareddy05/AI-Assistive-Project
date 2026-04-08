import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, TimerReset, WalletCards } from "lucide-react";
import api from "../api/client";
import { SectionHeader } from "../components/common/SectionHeader";
import { ServiceCard } from "../components/common/ServiceCard";
import { Loader } from "../components/common/Loader";

export const HomePage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/services").then((response) => {
      setServices(response.data.data.slice(0, 6));
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <section className="page-shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
              24x7 electrician booking with smart dispatch
            </div>
            <h1 className="mt-6 text-5xl font-black leading-tight text-slate-950">
              Book trusted electricians with live order-style tracking.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-600">
              VoltFix combines quick booking, QR payments, nearest-electrician auto assignment, downloadable invoices, and clean dashboards for customers, admins, and technicians.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary">
                Book an Electrician
              </Link>
              <Link to="/history" className="btn-secondary">
                Track Existing Booking
              </Link>
            </div>
          </motion.div>

          <div className="glass-card overflow-hidden p-3">
            <img
              src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1200&q=80"
              alt="Electrician at work"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="page-shell py-8">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "Verified pros", copy: "Background-checked electricians with real ratings and matching skills." },
            { icon: TimerReset, title: "Flipkart-style tracking", copy: "Track each booking stage from confirmation to completion." },
            { icon: WalletCards, title: "Flexible payments", copy: "Cash, card, wallet, UPI, and QR with mock verification flow." }
          ].map((item) => (
            <div key={item.title} className="glass-card p-6">
              <item.icon className="text-brand-500" />
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell py-14">
        <SectionHeader
          eyebrow="Services"
          title="Featured electrician services"
          description="Search, compare, and book the most common residential electrical tasks in a few clicks."
          action={<Link to="/services" className="btn-secondary">View all services</Link>}
        />
        {loading ? <Loader text="Loading services" /> : <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{services.map((service) => <ServiceCard key={service._id} service={service} />)}</div>}
      </section>

      <section className="page-shell py-8">
        <SectionHeader
          eyebrow="Why choose us"
          title="Built like a modern service marketplace"
          description="Designed for reliability, not just pretty screens."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="glass-card p-8">
            <h3 className="text-2xl font-semibold text-slate-900">How VoltFix works</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-600">
              <li>1. Choose a service and schedule a slot.</li>
              <li>2. System calculates pricing, coupons, and taxes instantly.</li>
              <li>3. Nearest available electrician is auto-assigned using Haversine distance.</li>
              <li>4. Pay via QR or other supported methods and track progress live.</li>
              <li>5. Download your invoice, raise support, or leave a review after completion.</li>
            </ul>
          </div>
          <div className="glass-card p-8">
            <h3 className="text-2xl font-semibold text-slate-900">Customer reviews</h3>
            <div className="mt-5 space-y-4">
              {[
                "Quick response and transparent pricing.",
                "The tracking page felt like an ecommerce order status page.",
                "Invoice download and QR payment made the process smooth."
              ].map((review) => (
                <div key={review} className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  "{review}"
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
