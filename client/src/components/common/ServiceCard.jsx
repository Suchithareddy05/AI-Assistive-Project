import { Link } from "react-router-dom";
import { Clock3, IndianRupee } from "lucide-react";

export const ServiceCard = ({ service }) => (
  <div className="glass-card overflow-hidden">
    <img src={service.image} alt={service.name} className="h-52 w-full object-cover" />
    <div className="p-6">
      <p className="text-sm font-semibold text-brand-500">{service.category}</p>
      <h3 className="mt-2 text-xl font-semibold text-slate-900">{service.name}</h3>
      <p className="mt-3 text-sm text-slate-600">{service.description}</p>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span className="flex items-center gap-2">
          <Clock3 size={16} />
          {service.duration}
        </span>
        <span className="flex items-center gap-1 font-semibold text-slate-900">
          <IndianRupee size={16} />
          {service.price}
        </span>
      </div>
      <Link to={`/services/${service.slug}`} className="btn-primary mt-6 w-full">
        Book Now
      </Link>
    </div>
  </div>
);
