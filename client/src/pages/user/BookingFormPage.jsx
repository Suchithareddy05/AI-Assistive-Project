import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { LocationPicker } from "../../components/common/LocationPicker";

const slots = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "12:00 PM - 02:00 PM",
  "03:00 PM - 05:00 PM",
  "06:00 PM - 08:00 PM"
];

export const BookingFormPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [form, setForm] = useState({
    scheduledDate: "",
    timeSlot: slots[0],
    address: "",
    issueDescription: "",
    urgency: "normal",
    paymentMethod: "QR Payment",
    couponCode: "",
    notes: "",
    coordinates: { latitude: 12.9784, longitude: 77.6408 }
  });

  useEffect(() => {
    api.get(`/services/${serviceId}`).then((response) => setService(response.data.data));
  }, [serviceId]);

  if (!service) return <Loader text="Preparing booking form" />;

  const handleContinue = () => {
    if (!form.scheduledDate || !form.address || !form.issueDescription) {
      toast.error("Please fill all required fields");
      return;
    }

    navigate("/booking-summary", {
      state: {
        service,
        form
      }
    });
  };

  return (
    <div className="page-shell py-14">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-8">
          <p className="text-sm font-semibold text-brand-500">Selected service</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">{service.name}</h1>
          <p className="mt-3 text-slate-600">{service.description}</p>
          <img src={service.image} alt={service.name} className="mt-6 h-60 w-full rounded-3xl object-cover" />
        </div>

        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-slate-900">Book your electrician</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input className="input" type="date" value={form.scheduledDate} onChange={(e) => setForm((prev) => ({ ...prev, scheduledDate: e.target.value }))} />
            <select className="input" value={form.timeSlot} onChange={(e) => setForm((prev) => ({ ...prev, timeSlot: e.target.value }))}>
              {slots.map((slot) => <option key={slot}>{slot}</option>)}
            </select>
            <select className="input" value={form.urgency} onChange={(e) => setForm((prev) => ({ ...prev, urgency: e.target.value }))}>
              <option value="normal">Normal</option>
              <option value="urgent">Urgent</option>
              <option value="emergency">Emergency</option>
            </select>
            <select className="input" value={form.paymentMethod} onChange={(e) => setForm((prev) => ({ ...prev, paymentMethod: e.target.value }))}>
              <option>QR Payment</option>
              <option>UPI</option>
              <option>Card</option>
              <option>Wallet</option>
              <option>Cash</option>
            </select>
            <input className="input md:col-span-2" placeholder="Service address" value={form.address} onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))} />
            <textarea className="input md:col-span-2" rows="4" placeholder="Describe the issue" value={form.issueDescription} onChange={(e) => setForm((prev) => ({ ...prev, issueDescription: e.target.value }))} />
            <input className="input" placeholder="Coupon code" value={form.couponCode} onChange={(e) => setForm((prev) => ({ ...prev, couponCode: e.target.value.toUpperCase() }))} />
            <input className="input" placeholder="Additional notes" value={form.notes} onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))} />
            <div className="md:col-span-2">
              <LocationPicker
                coordinates={form.coordinates}
                onChange={(coordinates) => setForm((prev) => ({ ...prev, coordinates }))}
              />
            </div>
          </div>
          <button className="btn-primary mt-6" onClick={handleContinue}>
            Review booking summary
          </button>
        </div>
      </div>
    </div>
  );
};
