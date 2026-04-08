import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { TrackingTimeline } from "../../components/tracking/TrackingTimeline";
import { InvoiceButton } from "../../components/common/InvoiceButton";

export const BookingDetailsPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    api.get(`/bookings/${bookingId}`).then((response) => setBooking(response.data.data));
  }, [bookingId]);

  if (!booking) return <Loader text="Loading booking details" />;

  return (
    <div className="page-shell py-14">
      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold text-slate-900">Booking details</h1>
              <StatusBadge value={booking.status} />
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Booking ID</p><p className="mt-2 font-semibold text-slate-900">{booking.bookingId}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Payment</p><p className="mt-2 font-semibold text-slate-900">{booking.paymentMethod} • {booking.paymentStatus}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Address</p><p className="mt-2 font-semibold text-slate-900">{booking.address}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Issue</p><p className="mt-2 font-semibold text-slate-900">{booking.issueDescription}</p></div>
            </div>
          </div>
          <TrackingTimeline timeline={booking.timeline} />
        </div>
        <div className="space-y-8">
          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Technician details</h2>
            <p className="mt-4 text-sm text-slate-600">{booking.electrician?.name || "Assigning soon"}</p>
            <p className="mt-2 text-sm text-slate-600">{booking.electrician?.phone || "--"}</p>
            <p className="mt-2 text-sm text-slate-600">Distance: {booking.distanceKm || "--"} km</p>
          </div>
          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Invoice summary</h2>
            <div className="mt-4 space-y-2 text-sm text-slate-600">
              <div className="flex justify-between"><span>Service charge</span><span>Rs. {booking.pricing.serviceCharge}</span></div>
              <div className="flex justify-between"><span>Visiting charge</span><span>Rs. {booking.pricing.visitingCharge}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>Rs. {booking.pricing.tax}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>Rs. {booking.pricing.discount}</span></div>
              <div className="flex justify-between font-semibold text-slate-900"><span>Total</span><span>Rs. {booking.pricing.total}</span></div>
            </div>
            <div className="mt-6">
              <InvoiceButton bookingId={booking._id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
