import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";
import { Loader } from "../components/common/Loader";
import { StatusBadge } from "../components/common/StatusBadge";

export const ServiceDetailsPage = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    api.get(`/services/${slug}`).then((response) => setService(response.data.data));
  }, [slug]);

  if (!service) return <Loader text="Loading service details" />;

  return (
    <div className="page-shell py-14">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <img src={service.image} alt={service.name} className="glass-card h-full min-h-[420px] w-full object-cover p-2" />
        <div className="glass-card p-8">
          <StatusBadge value={service.category} />
          <h1 className="mt-4 text-4xl font-bold text-slate-900">{service.name}</h1>
          <p className="mt-4 text-slate-600">{service.description}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Base price</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">Rs. {service.price}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Expected duration</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">{service.duration}</p>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="font-semibold text-slate-900">Included</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {service.included.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">Excluded</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {service.excluded.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </div>
          </div>
          <Link to={`/book/${service._id}`} className="btn-primary mt-8">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};
