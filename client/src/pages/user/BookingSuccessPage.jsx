import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { InvoiceButton } from "../../components/common/InvoiceButton";

export const BookingSuccessPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    api.get(`/bookings/${bookingId}`).then((response) => setBooking(response.data.data));
  }, [bookingId]);

  if (!booking) return <Loader text="Loading booking details" />;

  return (
    <div className="page-shell py-14">
      <div className="glass-card p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Booking successful</p>
            <h1 className="mt-3 text-4xl font-bold text-slate-900">{booking.service.name}</h1>
            <p className="mt-3 text-slate-600">Your booking has been created with a Flipkart-style tracking flow and invoice support.</p>
          </div>
          <StatusBadge value={booking.status} />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Booking ID</p><p className="mt-2 font-semibold text-slate-900">{booking.bookingId}</p></div>
          <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Scheduled</p><p className="mt-2 font-semibold text-slate-900">{booking.scheduledDate} • {booking.timeSlot}</p></div>
          <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Payment</p><p className="mt-2 font-semibold text-slate-900">{booking.paymentMethod} • {booking.paymentStatus}</p></div>
          <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">ETA</p><p className="mt-2 font-semibold text-slate-900">{booking.etaMinutes || "--"} mins</p></div>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to={`/tracking/${booking._id}`} className="btn-primary">Track booking</Link>
          <InvoiceButton bookingId={booking._id} />
        </div>
      </div>
    </div>
  );
};
