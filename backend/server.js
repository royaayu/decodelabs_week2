const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data (replace with DB later)
let destinations = [
  { id: 1, name: "Goa", description: "Beaches & nightlife", basePrice: 5000 },
  {
    id: 2,
    name: "Himachal Pradesh",
    description: "Mountains & adventure",
    basePrice: 8000,
  },
  {
    id: 3,
    name: "Kerala",
    description: "Backwaters & culture",
    basePrice: 7000,
  },
];

let bookings = [];

// GET - Health check / Welcome
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Wanderlust Travels Backend API - DecodeLabs Project 2",
    status: "Healthy",
    version: "1.0.0",
  });
});

// GET - All destinations
app.get("/api/destinations", (req, res) => {
  res.json(destinations);
});

// GET - Single destination
app.get("/api/destinations/:id", (req, res) => {
  const dest = destinations.find((d) => d.id === parseInt(req.params.id));
  if (!dest) return res.status(404).json({ error: "Destination not found" });
  res.json(dest);
});

// POST - Calculate Fare (matches frontend estimator)
app.post("/api/calculate-fare", (req, res) => {
  const { from, to, tripType, vehicle = "car" } = req.body;

  if (!from || !to) {
    return res.status(400).json({ error: "From and To cities are required" });
  }

  // Simple distance simulation
  const baseDistance = Math.floor(Math.random() * 500) + 200;
  const baseFare = baseDistance * 12; // ₹12/km approx
  const multiplier = tripType === "round" ? 1.8 : 1;
  const finalFare = Math.round(baseFare * multiplier);

  res.json({
    from,
    to,
    tripType: tripType || "oneway",
    estimatedDistance: baseDistance,
    baseFare,
    finalFare,
    vehicle,
    message: "Fare calculated successfully",
  });
});

// POST - Create Booking
app.post("/api/bookings", (req, res) => {
  const { name, email, from, to, date, passengers = 1 } = req.body;

  if (!name || !email || !from || !to || !date) {
    return res
      .status(400)
      .json({ error: "Name, email, from, to, and date are required" });
  }

  if (!email.includes("@")) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  const newBooking = {
    id: bookings.length + 1,
    name,
    email,
    from,
    to,
    date,
    passengers,
    status: "Confirmed",
    bookingDate: new Date().toISOString(),
  };

  bookings.push(newBooking);
  res.status(201).json({
    message: "Booking confirmed successfully!",
    booking: newBooking,
  });
});

// GET - All bookings (admin/demo)
app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

app.listen(PORT, () => {
  console.log(`🚀 Wanderlust Backend running on http://localhost:${PORT}`);
  console.log("✅ Ready for DecodeLabs verification");
});
