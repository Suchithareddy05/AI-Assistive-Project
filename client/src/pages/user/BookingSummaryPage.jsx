import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";

const calculatePreview = ({ service, form }) => {
  const urgencyCharge =
    form.urgency === "emergency" ? 250 : form.urgency === "urgent" ? 100 : 0;
  const serviceCharge = service.price + urgencyCharge;
  const visitingCharge = 99;
  const tax = Number(((serviceCharge + visitingCharge) * 0.18).toFixed(2));
  const coupon = form.couponCode;
  let discount = 0;
  if (coupon === "VOLT10") discount = Number(((serviceCharge + visitingCharge + tax) * 0.1).toFixed(2));
  if (coupon === "FIRST50") discount = 50;
  if (coupon === "SAVE20") discount = Number(((serviceCharge + visitingCharge + tax) * 0.2).toFixed(2));
  return { serviceCharge, visitingCharge, tax, discount, total: Number((serviceCharge + visitingCharge + tax - discount).toFixed(2)) };
};

export const BookingSummaryPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  if (!state?.service) return <Loader text="Booking summary missing, please start again." />;

  const { service, form } = state;
  const pricing = calculatePreview({ service, form });

  const handleConfirm = async () => {
    try {
      const { data } = await api.post("/bookings", {
        service: service._id,
        ...form
      });
      toast.success("Booking created");
      const { booking, payment } = data.data;
      if (["UPI", "Card", "Wallet", "QR Payment"].includes(form.paymentMethod)) {
        navigate(`/payments/${booking._id}`, { state: { booking, payment } });
      } else {
        navigate(`/booking-success/${booking._id}`);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed");
    }
  };

  return (
    <div className="page-shell py-14">
      <div className="glass-card p-8">
        <h1 className="text-3xl font-bold text-slate-900">Review your booking</h1>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="space-y-4 text-sm text-slate-600">
            <p><span className="font-semibold text-slate-900">Service:</span> {service.name}</p>
            <p><span className="font-semibold text-slate-900">Date:</span> {form.scheduledDate}</p>
            <p><span className="font-semibold text-slate-900">Time:</span> {form.timeSlot}</p>
            <p><span className="font-semibold text-slate-900">Address:</span> {form.address}</p>
            <p><span className="font-semibold text-slate-900">Issue:</span> {form.issueDescription}</p>
            <p><span className="font-semibold text-slate-900">Urgency:</span> {form.urgency}</p>
            <p><span className="font-semibold text-slate-900">Assignment:</span> Nearest electrician will be assigned automatically</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <h2 className="text-xl font-semibold text-slate-900">Price breakdown</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex justify-between"><span>Service charge</span><span>Rs. {pricing.serviceCharge}</span></div>
              <div className="flex justify-between"><span>Visiting charge</span><span>Rs. {pricing.visitingCharge}</span></div>
              <div className="flex justify-between"><span>GST / tax</span><span>Rs. {pricing.tax}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>- Rs. {pricing.discount}</span></div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-semibold text-slate-900"><span>Total</span><span>Rs. {pricing.total}</span></div>
            </div>
            <button className="btn-primary mt-6 w-full" onClick={handleConfirm}>
              Confirm booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
