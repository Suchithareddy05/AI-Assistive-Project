import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";
import { StatCard } from "../../components/common/StatCard";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const ElectricianDashboardPage = () => {
  const [jobs, setJobs] = useState(null);

  const loadJobs = async () => {
    try {
      const response = await api.get("/admin/electrician/jobs");
      setJobs(response.data?.data || []);
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load assigned jobs");
      setJobs([]);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  if (!jobs) return <Loader text="Loading technician dashboard" />;

  return (
    <div className="page-shell py-14">
      <h1 className="text-4xl font-bold text-slate-900">Electrician dashboard</h1>
      <DashboardTabs
        links={[
          { to: "/electrician", label: "Overview", end: true },
          { to: "/electrician/jobs", label: "Assigned Jobs" }
        ]}
      />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <StatCard label="Assigned jobs" value={jobs.length} />
        <StatCard label="On the way" value={jobs.filter((job) => job.status === "Technician On The Way").length} />
        <StatCard label="Completed jobs" value={jobs.filter((job) => job.status === "Service Completed").length} />
      </div>

      <div className="glass-card mt-10 p-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Current assigned bookings</h2>
            <p className="mt-2 text-sm text-slate-500">
              Your assigned jobs are visible here and inside the dedicated jobs page. Total fetched: {jobs.length}
            </p>
          </div>
          <div className="flex gap-3">
            <button type="button" className="btn-secondary" onClick={loadJobs}>
              Refresh
            </button>
            <Link to="/electrician/jobs" className="btn-secondary">
              Open assigned jobs
            </Link>
          </div>
        </div>
        <div className="mt-6 space-y-4">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <div key={job._id} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{job.service.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {job.bookingId} • {job.address} • {job.distanceKm} km
                    </p>
                  </div>
                  <StatusBadge value={job.status} />
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-2xl bg-slate-50 p-6 text-sm text-slate-500">
              No jobs were returned for this electrician account yet. Use Refresh after a customer booking is assigned.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
