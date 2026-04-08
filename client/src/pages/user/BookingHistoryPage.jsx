import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { EmptyState } from "../../components/common/EmptyState";
import { StatusBadge } from "../../components/common/StatusBadge";
import { InvoiceButton } from "../../components/common/InvoiceButton";

export const BookingHistoryPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", status: "", sort: "latest" });

  useEffect(() => {
    api.get("/bookings").then((response) => {
      setBookings(response.data.data);
      setLoading(false);
    });
  }, []);

  const filtered = useMemo(() => {
    const result = bookings.filter((booking) => {
      const matchesSearch = booking.bookingId.toLowerCase().includes(filters.search.toLowerCase());
      const matchesStatus = filters.status ? booking.status === filters.status : true;
      return matchesSearch && matchesStatus;
    });
    return result.sort((a, b) =>
      filters.sort === "latest"
        ? new Date(b.createdAt) - new Date(a.createdAt)
        : new Date(a.createdAt) - new Date(b.createdAt)
    );
  }, [bookings, filters]);

  if (loading) return <Loader text="Loading booking history" />;
  if (!filtered.length) return <div className="page-shell py-14"><EmptyState title="No bookings yet" description="Book a service to start your order history." /></div>;

  return (
    <div className="page-shell py-14">
      <div className="glass-card mb-8 grid gap-4 p-5 md:grid-cols-3">
        <input className="input" placeholder="Search by booking ID" value={filters.search} onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))} />
        <select className="input" value={filters.status} onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}>
          <option value="">All statuses</option>
          <option>Pending Payment</option>
          <option>Booking Confirmed</option>
          <option>Technician Assigned</option>
          <option>Technician On The Way</option>
          <option>Work In Progress</option>
          <option>Service Completed</option>
          <option>Cancelled</option>
        </select>
        <select className="input" value={filters.sort} onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}>
          <option value="latest">Latest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="space-y-5">
        {filtered.map((booking) => (
          <div key={booking._id} className="glass-card grid gap-4 p-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-xl font-semibold text-slate-900">{booking.service.name}</h3>
                <StatusBadge value={booking.status} />
                <StatusBadge value={booking.paymentStatus} />
              </div>
              <p className="mt-3 text-sm text-slate-500">Booking ID: {booking.bookingId}</p>
              <p className="mt-1 text-sm text-slate-500">{booking.scheduledDate} • {booking.timeSlot}</p>
              <p className="mt-1 text-sm text-slate-500">Amount paid: Rs. {booking.pricing.total} • {booking.paymentMethod}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={`/details/${booking._id}`} className="btn-secondary">View Details</Link>
              <Link to={`/tracking/${booking._id}`} className="btn-primary">Track</Link>
              <InvoiceButton bookingId={booking._id} className="btn-secondary" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
