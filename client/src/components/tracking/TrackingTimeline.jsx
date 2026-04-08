import dayjs from "dayjs";
import { CheckCircle2, Clock3 } from "lucide-react";

const canonicalSteps = [
  "Booking Confirmed",
  "Technician Assigned",
  "Technician On The Way",
  "Work In Progress",
  "Service Completed"
];

export const TrackingTimeline = ({ timeline = [] }) => {
  const completedStatuses = new Set(timeline.map((item) => item.status));

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-slate-900">Track your service</h3>
      <div className="mt-8 grid gap-6 md:grid-cols-5">
        {canonicalSteps.map((step, index) => {
          const matched = timeline
            .filter((item) => item.status === step)
            .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))[0];
          const active = completedStatuses.has(step);

          return (
            <div key={step} className="relative">
              {index < canonicalSteps.length - 1 && (
                <div className={`absolute left-6 top-6 hidden h-1 w-full md:block ${active ? "bg-brand-300" : "bg-slate-200"}`} />
              )}
              <div className="relative z-10">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    active ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {active ? <CheckCircle2 size={22} /> : <Clock3 size={22} />}
                </div>
                <p className="mt-4 font-semibold text-slate-900">{step}</p>
                <p className="mt-2 text-sm text-slate-500">
                  {matched ? dayjs(matched.timestamp).format("DD MMM, hh:mm A") : "Waiting"}
                </p>
                <p className="mt-1 text-xs text-slate-500">{matched?.label || "Upcoming stage"}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
