const couponMap = {
  VOLT10: { type: "percent", value: 10 },
  FIRST50: { type: "flat", value: 50 },
  SAVE20: { type: "percent", value: 20 }
};

export const calculatePricing = ({ basePrice, urgency = "normal", couponCode = "" }) => {
  const urgencyCharge =
    urgency === "emergency" ? 250 : urgency === "urgent" ? 100 : 0;
  const serviceCharge = basePrice + urgencyCharge;
  const visitingCharge = 99;
  const subtotal = serviceCharge + visitingCharge;
  const tax = Number((subtotal * 0.18).toFixed(2));
  const coupon = couponMap[couponCode?.toUpperCase()] || null;
  let discount = 0;

  if (coupon) {
    discount =
      coupon.type === "percent"
        ? Number(((subtotal + tax) * (coupon.value / 100)).toFixed(2))
        : coupon.value;
  }

  return {
    serviceCharge,
    visitingCharge,
    tax,
    discount,
    total: Math.max(0, Number((subtotal + tax - discount).toFixed(2)))
  };
};
