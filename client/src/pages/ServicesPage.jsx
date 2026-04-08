import { useEffect, useState } from "react";
import api from "../api/client";
import { SectionHeader } from "../components/common/SectionHeader";
import { ServiceCard } from "../components/common/ServiceCard";
import { Loader } from "../components/common/Loader";

export const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [filters, setFilters] = useState({ search: "", category: "", sort: "featured" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get("/services", { params: filters }).then((response) => {
      setServices(response.data.data);
      setLoading(false);
    });
  }, [filters]);

  return (
    <div className="page-shell py-14">
      <SectionHeader eyebrow="Marketplace" title="Electrician services" description="Search, filter, sort, and compare service cards before you book." />
      <div className="glass-card mb-8 grid gap-4 p-5 md:grid-cols-4">
        <input className="input" placeholder="Search services" value={filters.search} onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))} />
        <select className="input" value={filters.category} onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}>
          <option value="">All categories</option>
          <option value="Installation">Installation</option>
          <option value="Repair">Repair</option>
          <option value="Emergency">Emergency</option>
        </select>
        <select className="input" value={filters.sort} onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price low to high</option>
          <option value="price-desc">Price high to low</option>
          <option value="name">Name</option>
        </select>
        <button className="btn-secondary" onClick={() => setFilters({ search: "", category: "", sort: "featured" })}>
          Reset
        </button>
      </div>
      {loading ? <Loader text="Loading services" /> : <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{services.map((service) => <ServiceCard key={service._id} service={service} />)}</div>}
    </div>
  );
};
