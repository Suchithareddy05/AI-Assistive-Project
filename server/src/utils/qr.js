import QRCode from "qrcode";

export const buildQrPayload = ({ bookingId, amount, upiId }) =>
  `upi://pay?pa=${upiId}&pn=VoltFix&am=${amount}&cu=INR&tn=${bookingId}`;

export const generateQrCodeDataUrl = async (payload) => QRCode.toDataURL(payload);
