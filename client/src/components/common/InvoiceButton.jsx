import toast from "react-hot-toast";
import api from "../../api/client";

export const InvoiceButton = ({ bookingId, label = "Download Invoice", className = "btn-secondary" }) => {
  const downloadInvoice = async () => {
    try {
      const response = await api.get(`/invoices/${bookingId}/download`, {
        responseType: "blob"
      });
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `voltfix-${bookingId}.pdf`;
      anchor.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      toast.error(error.response?.data?.message || "Invoice download failed");
    }
  };

  return (
    <button className={className} onClick={downloadInvoice}>
      {label}
    </button>
  );
};
