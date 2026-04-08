import { useState } from "react";
import toast from "react-hot-toast";
import { LocateFixed } from "lucide-react";

export const LocationPicker = ({ coordinates, onChange }) => {
  const [loading, setLoading] = useState(false);

  const fetchLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported in this browser");
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        onChange({
          latitude: Number(position.coords.latitude.toFixed(6)),
          longitude: Number(position.coords.longitude.toFixed(6))
        });
        toast.success("Live location captured");
        setLoading(false);
      },
      (error) => {
        const message =
          error.code === 1
            ? "Location access was denied"
            : "Unable to fetch your location";
        toast.error(message);
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">Live location access</p>
          <p className="mt-1 text-sm text-slate-500">
            Use your current location to help VoltFix assign the nearest electrician.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={fetchLocation}
          disabled={loading}
        >
          <LocateFixed size={16} className="mr-2" />
          {loading ? "Fetching..." : "Use Current Location"}
        </button>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Latitude</p>
          <p className="mt-2 text-sm font-medium text-slate-700">
            {coordinates?.latitude ?? "Not captured yet"}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Longitude</p>
          <p className="mt-2 text-sm font-medium text-slate-700">
            {coordinates?.longitude ?? "Not captured yet"}
          </p>
        </div>
      </div>
    </div>
  );
};
