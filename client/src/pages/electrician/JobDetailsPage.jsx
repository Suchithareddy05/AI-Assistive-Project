import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/client";
import { Loader } from "../../components/common/Loader";

export const JobDetailsPage = () => {
  const { bookingId } = useParams();
  const [job, setJob] = useState(null);

  const load = () => api.get(`/bookings/${bookingId}`).then((response) => setJob(response.data.data));

  useEffect(() => {
    load();
  }, [bookingId]);

  if (!job) return <Loader text="Loading job details" />;

  const updateStatus = async (status) => {
    await api.patch(`/bookings/${job._id}/status`, { status });
    toast.success(`Updated to ${status}`);
    load();
  };

  return (
    <div className="page-shell py-14">
      <div className="glass-card p-8">
        <h1 className="text-3xl font-bold text-slate-900">{job.service.name}</h1>
        <p className="mt-3 text-slate-600">{job.address}</p>
        <p className="mt-2 text-sm text-slate-500">{job.issueDescription}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="btn-secondary" onClick={() => updateStatus("Technician Assigned")}>Assigned</button>
          <button className="btn-secondary" onClick={() => updateStatus("Technician On The Way")}>On The Way</button>
          <button className="btn-secondary" onClick={() => updateStatus("Work In Progress")}>Work Started</button>
          <button className="btn-primary" onClick={() => updateStatus("Service Completed")}>Completed</button>
        </div>
      </div>
    </div>
  );
};
