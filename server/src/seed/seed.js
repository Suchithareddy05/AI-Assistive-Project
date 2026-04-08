import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import { User } from "../models/User.js";
import { Electrician } from "../models/Electrician.js";
import { Service } from "../models/Service.js";
import { Booking } from "../models/Booking.js";
import { Payment } from "../models/Payment.js";
import { Review } from "../models/Review.js";
import { SupportTicket } from "../models/SupportTicket.js";
import { Invoice } from "../models/Invoice.js";
import { calculatePricing } from "../services/pricingService.js";

dotenv.config();

const services = [
  {
    name: "Fan installation",
    slug: "fan-installation",
    description: "Ceiling, wall, and exhaust fan installation handled by certified electricians.",
    category: "Installation",
    price: 499,
    duration: "60 mins",
    icon: "Fan",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80",
    included: ["Standard fitting", "Safety inspection", "Mounting support"],
    excluded: ["New fan unit", "Civil work"],
    featured: true
  },
  {
    name: "Switch board repair",
    slug: "switch-board-repair",
    description: "Repair faulty switches, sockets, loose plates, and sparking boards.",
    category: "Repair",
    price: 349,
    duration: "45 mins",
    icon: "PlugZap",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
    included: ["Diagnosis", "Minor wiring fix", "Safety testing"],
    excluded: ["Premium parts", "Wall repainting"],
    featured: true
  },
  {
    name: "Wiring repair",
    slug: "wiring-repair",
    description: "Troubleshoot and repair damaged or overloaded electrical wiring.",
    category: "Repair",
    price: 799,
    duration: "90 mins",
    icon: "Cable",
    image: "https://images.unsplash.com/photo-1565608087341-404b25492fee?auto=format&fit=crop&w=900&q=80",
    included: ["Fault detection", "Wire replacement upto minor scope", "Load testing"],
    excluded: ["Full rewiring", "Premium materials"],
    featured: true
  },
  {
    name: "Inverter setup",
    slug: "inverter-setup",
    description: "Complete inverter installation and backup line connection for your home.",
    category: "Installation",
    price: 999,
    duration: "120 mins",
    icon: "BatteryCharging",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    included: ["Mounting and setup", "Testing", "Usage guidance"],
    excluded: ["Battery purchase", "Extra wiring"],
    featured: false
  },
  {
    name: "Light installation",
    slug: "light-installation",
    description: "Tube light, chandelier, LED, and smart light fitting service.",
    category: "Installation",
    price: 299,
    duration: "30 mins",
    icon: "Lightbulb",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    included: ["Fitting support", "Basic testing", "Minor connector adjustment"],
    excluded: ["Smart home integration"],
    featured: true
  },
  {
    name: "AC power point fitting",
    slug: "ac-power-point-fitting",
    description: "Dedicated heavy-load power point fitting for air conditioners.",
    category: "Installation",
    price: 899,
    duration: "90 mins",
    icon: "Snowflake",
    image: "https://images.unsplash.com/photo-1581091215367-59ab6dcef10f?auto=format&fit=crop&w=900&q=80",
    included: ["Power point fitting", "Circuit safety check"],
    excluded: ["AC installation"],
    featured: false
  },
  {
    name: "MCB / fuse repair",
    slug: "mcb-fuse-repair",
    description: "Resolve tripping MCBs and blown fuses with safe replacement support.",
    category: "Repair",
    price: 449,
    duration: "40 mins",
    icon: "ShieldAlert",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=80",
    included: ["Inspection", "Reset and testing", "Minor replacement"],
    excluded: ["DB box redesign"],
    featured: false
  },
  {
    name: "Doorbell installation",
    slug: "doorbell-installation",
    description: "Install wired and wireless doorbells with neat routing.",
    category: "Installation",
    price: 249,
    duration: "30 mins",
    icon: "Bell",
    image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=80",
    included: ["Mounting", "Wiring", "Testing"],
    excluded: ["Smart camera setup"],
    featured: false
  },
  {
    name: "Emergency electrical service",
    slug: "emergency-electrical-service",
    description: "Rapid emergency diagnosis for outages, burning smell, or sparking issues.",
    category: "Emergency",
    price: 1299,
    duration: "120 mins",
    icon: "Siren",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80",
    included: ["Priority dispatch", "Emergency fault isolation", "Immediate stabilization"],
    excluded: ["Major material replacement"],
    featured: true
  }
];

const main = async () => {
  await connectDB();
  await Promise.all([
    User.deleteMany(),
    Electrician.deleteMany(),
    Service.deleteMany(),
    Booking.deleteMany(),
    Payment.deleteMany(),
    Review.deleteMany(),
    SupportTicket.deleteMany(),
    Invoice.deleteMany()
  ]);

  const [admin, user] = await User.create([
    {
      name: "VoltFix Admin",
      email: "admin@voltfix.com",
      phone: "9999999999",
      password: "admin123",
      role: "admin",
      address: "MG Road, Bengaluru",
      coordinates: { latitude: 12.9756, longitude: 77.6056 }
    },
    {
      name: "Ananya Rao",
      email: "user@voltfix.com",
      phone: "9876543210",
      password: "user123",
      role: "user",
      address: "Indiranagar, Bengaluru",
      coordinates: { latitude: 12.9784, longitude: 77.6408 }
    }
  ]);

  const electricians = await Electrician.create([
    {
      name: "Rakesh Kumar",
      email: "rakesh@voltfix.com",
      phone: "9880011100",
      password: "electric123",
      skills: ["Fan installation", "Light installation", "Doorbell installation"],
      availability: true,
      active: true,
      rating: 4.8,
      coordinates: { latitude: 12.9719, longitude: 77.6412 },
      avatar: "https://i.pravatar.cc/150?img=12"
    },
    {
      name: "Suresh Patil",
      email: "suresh@voltfix.com",
      phone: "9880011101",
      password: "electric123",
      skills: ["Switch board repair", "Wiring repair", "MCB / fuse repair"],
      availability: true,
      active: true,
      rating: 4.7,
      coordinates: { latitude: 12.9641, longitude: 77.6387 },
      avatar: "https://i.pravatar.cc/150?img=18"
    },
    {
      name: "Megha Nair",
      email: "megha@voltfix.com",
      phone: "9880011102",
      password: "electric123",
      skills: ["Inverter setup", "AC power point fitting", "Emergency electrical service"],
      availability: true,
      active: true,
      rating: 4.9,
      coordinates: { latitude: 12.9831, longitude: 77.6050 },
      avatar: "https://i.pravatar.cc/150?img=24"
    }
  ]);

  const createdServices = await Service.insertMany(services);
  const selectedService = createdServices[0];
  const pricing = calculatePricing({ basePrice: selectedService.price, couponCode: "VOLT10" });

  const booking = await Booking.create({
    bookingId: "VOLT-DEMO100",
    user: user._id,
    service: selectedService._id,
    electrician: electricians[0]._id,
    scheduledDate: "2026-04-08",
    timeSlot: "10:00 AM - 12:00 PM",
    address: "100 Feet Road, Indiranagar, Bengaluru",
    coordinates: { latitude: 12.9784, longitude: 77.6408 },
    issueDescription: "Need a new ceiling fan installed in living room.",
    urgency: "normal",
    couponCode: "VOLT10",
    notes: "Please bring standard mounting tools.",
    status: "Technician Assigned",
    distanceKm: 0.72,
    etaMinutes: 18,
    pricing,
    paymentStatus: "Paid",
    paymentMethod: "QR Payment",
    timeline: [
      { status: "Pending Payment", label: "Booking created", timestamp: new Date() },
      { status: "Booking Confirmed", label: "Payment received", timestamp: new Date() },
      { status: "Technician Assigned", label: "Rakesh Kumar assigned", timestamp: new Date() }
    ]
  });

  await Payment.create({
    booking: booking._id,
    user: user._id,
    amount: pricing.total,
    method: "QR Payment",
    status: "Paid",
    upiId: "voltfix@upi",
    transactionReference: "TXN-DEMO-1001"
  });

  await Review.create({
    booking: booking._id,
    electrician: electricians[0]._id,
    user: user._id,
    rating: 5,
    comment: "Very professional and right on time."
  });

  await SupportTicket.create({
    booking: booking._id,
    user: user._id,
    message: "Need help rescheduling if technician is delayed.",
    status: "Open"
  });

  console.log("Seed completed");
  console.log(`Admin: ${admin.email} / admin123`);
  console.log(`User: ${user.email} / user123`);
  console.log("Electrician: rakesh@voltfix.com / electric123");
  process.exit(0);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
