import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";

export const QRPaymentPage = () => {
  const { bookingId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(state?.payment || null);
  const [booking, setBooking] = useState(state?.booking || null);

  useEffect(() => {
    if (!booking) {
      api.get(`/bookings/${bookingId}`).then((response) => setBooking(response.data.data));
    }
  }, [booking, bookingId]);

  useEffect(() => {
    if (booking && !payment) {
      api.post("/payments/qr", { bookingId: booking._id }).then((response) => setPayment(response.data.data));
    } else if (state?.payment) {
      api.post("/payments/qr", { bookingId: state.booking._id }).then((response) => setPayment(response.data.data));
    }
  }, [booking, payment, state]);

  if (!booking || !payment) return <Loader text="Generating QR payment" />;

  const handleVerification = async (status) => {
    try {
      await api.patch(`/payments/${payment._id}/verify`, { status });
      toast.success(status === "Paid" ? "Payment verified" : "Payment cancelled");
      navigate(`/booking-success/${booking._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Payment update failed");
    }
  };

  return (
    <div className="page-shell py-14">
      <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass-card p-8">
          <h1 className="text-3xl font-bold text-slate-900">QR Payment</h1>
          <div className="mt-5 space-y-3 text-sm text-slate-600">
            <p><span className="font-semibold text-slate-900">Booking ID:</span> {booking.bookingId}</p>
            <p><span className="font-semibold text-slate-900">Service:</span> {booking.service?.name}</p>
            <p><span className="font-semibold text-slate-900">Customer:</span> {booking.user?.name || "You"}</p>
            <p><span className="font-semibold text-slate-900">Amount:</span> Rs. {booking.pricing.total}</p>
            <p><span className="font-semibold text-slate-900">UPI ID:</span> {payment.upiId}</p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm text-slate-500">Status</span>
            <StatusBadge value={payment.status} />
          </div>
          <div className="mt-8 flex gap-4">
            <button className="btn-primary" onClick={() => handleVerification("Paid")}>
              I Have Paid
            </button>
            <button className="btn-secondary" onClick={() => handleVerification("Cancelled")}>
              Cancel Payment
            </button>
          </div>
        </div>
        <div className="glass-card flex flex-col items-center justify-center p-8">
          <img src={payment.qrCodeDataUrl} alt="QR Payment" className="h-72 w-72 rounded-3xl border border-slate-200 bg-white p-4" />
          <p className="mt-5 text-center text-sm text-slate-500">
            Scan using any UPI app. This is a mock verification flow for local development.
          </p>
        </div>
      </div>
    </div>
  );
};
