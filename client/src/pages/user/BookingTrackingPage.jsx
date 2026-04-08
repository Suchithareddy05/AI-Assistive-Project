import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { TrackingTimeline } from "../../components/tracking/TrackingTimeline";
import { InvoiceButton } from "../../components/common/InvoiceButton";

export const BookingTrackingPage = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [ticketMessage, setTicketMessage] = useState("");
  const [review, setReview] = useState({ rating: 5, comment: "" });

  const loadBooking = () => {
    api.get(`/bookings/${bookingId}`).then((response) => setBooking(response.data.data));
  };

  useEffect(() => {
    loadBooking();
  }, [bookingId]);

  if (!booking) return <Loader text="Loading tracker" />;

  const raiseSupport = async () => {
    await api.post("/support", { booking: booking._id, message: ticketMessage });
    toast.success("Support ticket raised");
    setTicketMessage("");
  };

  const submitReview = async () => {
    await api.post("/reviews", {
      booking: booking._id,
      electrician: booking.electrician?._id,
      ...review
    });
    toast.success("Thanks for your review");
  };

  return (
    <div className="page-shell py-14">
      <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-500">Booking success section</p>
                <h1 className="mt-3 text-3xl font-bold text-slate-900">{booking.service.name}</h1>
                <p className="mt-3 text-slate-600">{booking.address}</p>
              </div>
              <div className="space-y-3">
                <StatusBadge value={booking.status} />
                <StatusBadge value={booking.paymentStatus} />
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Booking ID</p><p className="mt-2 font-semibold text-slate-900">{booking.bookingId}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Scheduled</p><p className="mt-2 font-semibold text-slate-900">{booking.scheduledDate} • {booking.timeSlot}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">Electrician</p><p className="mt-2 font-semibold text-slate-900">{booking.electrician?.name || "Assigning soon"}</p></div>
              <div className="rounded-2xl bg-slate-50 p-4"><p className="text-sm text-slate-500">ETA</p><p className="mt-2 font-semibold text-slate-900">{booking.etaMinutes || "--"} mins</p></div>
            </div>
          </div>
          <TrackingTimeline timeline={booking.timeline} />
        </div>

        <div className="space-y-8">
          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Technician info</h2>
            <div className="mt-5 flex items-center gap-4">
              <img src={booking.electrician?.avatar || "https://i.pravatar.cc/150?img=10"} alt={booking.electrician?.name} className="h-16 w-16 rounded-2xl object-cover" />
              <div>
                <p className="font-semibold text-slate-900">{booking.electrician?.name || "Assigning soon"}</p>
                <p className="text-sm text-slate-500">{booking.electrician?.phone || "Awaiting technician"}</p>
                <p className="text-sm text-slate-500">Distance: {booking.distanceKm || "--"} km</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${booking.electrician?.phone || ""}`} className="btn-primary">Call Technician</a>
              <Link to={`/details/${booking._id}`} className="btn-secondary">View Details</Link>
              <InvoiceButton bookingId={booking._id} />
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-xl font-semibold text-slate-900">Raise support ticket</h2>
            <textarea className="input mt-4" rows="4" value={ticketMessage} onChange={(e) => setTicketMessage(e.target.value)} placeholder="Tell us what you need help with" />
            <button className="btn-primary mt-4" onClick={raiseSupport}>Raise Support Ticket</button>
          </div>

          {booking.status === "Service Completed" && booking.electrician && (
            <div className="glass-card p-8">
              <h2 className="text-xl font-semibold text-slate-900">Rate your service</h2>
              <select className="input mt-4" value={review.rating} onChange={(e) => setReview((prev) => ({ ...prev, rating: Number(e.target.value) }))}>
                {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} Stars</option>)}
              </select>
              <textarea className="input mt-4" rows="3" value={review.comment} onChange={(e) => setReview((prev) => ({ ...prev, comment: e.target.value }))} placeholder="Share your experience" />
              <button className="btn-primary mt-4" onClick={submitReview}>Rate Service</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
