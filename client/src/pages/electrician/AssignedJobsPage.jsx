import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { EmptyState } from "../../components/common/EmptyState";
import { Loader } from "../../components/common/Loader";
import { StatusBadge } from "../../components/common/StatusBadge";
import { DashboardTabs } from "../../components/layout/DashboardTabs";

export const AssignedJobsPage = () => {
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

  if (!jobs) return <Loader text="Loading assigned jobs" />;

  return (
    <div className="page-shell py-14">
      <h1 className="mb-8 text-4xl font-bold text-slate-900">Assigned jobs</h1>
      <DashboardTabs
        links={[
          { to: "/electrician", label: "Overview" },
          { to: "/electrician/jobs", label: "Assigned Jobs", end: true }
        ]}
      />
      <div className="mb-6 flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4 text-sm text-slate-600">
        <span>Total assigned jobs fetched: {jobs.length}</span>
        <button type="button" className="btn-secondary px-4 py-2" onClick={loadJobs}>
          Refresh jobs
        </button>
      </div>
      {jobs.length === 0 ? (
        <EmptyState
          title="No assigned jobs found"
          description="No jobs were returned for this electrician account. Create a booking that matches this electrician and tap refresh."
        />
      ) : (
        <div className="space-y-5">
          {jobs.map((job) => (
            <div key={job._id} className="glass-card flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">{job.service.name}</h2>
                <p className="mt-2 text-sm text-slate-500">{job.address}</p>
                <p className="mt-1 text-sm text-slate-500">Distance: {job.distanceKm} km • ETA: {job.etaMinutes} mins</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge value={job.status} />
                <Link className="btn-primary" to={`/electrician/jobs/${job._id}`}>Open Job</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
