import express from "express";
import cors from "cors";
import { properties } from "./data/properties.js";

// Prevent Node process from crashing due to unhandled promise rejections or uncaught exceptions
process.on("unhandledRejection", (reason, promise) => {
  console.error("⚠️ Unhandled Promise Rejection:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("⚠️ Uncaught Exception:", err.message || err);
});

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// GET all properties with optional filters (null-safe & robust)
app.get("/api/properties", (req, res, next) => {
  try {
    let results = Array.isArray(properties) ? [...properties] : [];

    const { type, status, city, minPrice, maxPrice, bedrooms, search } = req.query || {};

    // Filter by property type
    if (type && typeof type === "string" && type !== "All") {
      const targetType = type.trim().toLowerCase();
      results = results.filter((p) => p?.type?.toLowerCase() === targetType);
    }

    // Filter by status (For Sale / For Rent)
    if (status && typeof status === "string" && status !== "All") {
      const targetStatus = status.trim().toLowerCase();
      results = results.filter((p) => p?.status?.toLowerCase() === targetStatus);
    }

    // Filter by city
    if (city && typeof city === "string" && city !== "All") {
      const targetCity = city.trim().toLowerCase();
      results = results.filter((p) => p?.location?.city?.toLowerCase() === targetCity);
    }

    // Filter by minimum price
    if (minPrice && !isNaN(Number(minPrice))) {
      const min = Number(minPrice);
      results = results.filter((p) => (Number(p?.price) || 0) >= min);
    }

    // Filter by maximum price
    if (maxPrice && !isNaN(Number(maxPrice))) {
      const max = Number(maxPrice);
      results = results.filter((p) => (Number(p?.price) || 0) <= max);
    }

    // Filter by minimum bedrooms
    if (bedrooms && bedrooms !== "Any" && !isNaN(Number(bedrooms))) {
      const minBeds = Number(bedrooms);
      results = results.filter((p) => (Number(p?.specs?.bedrooms) || 0) >= minBeds);
    }

    // Keyword search across title, city, area, type, and description
    if (search && typeof search === "string" && search.trim() !== "") {
      const q = search.trim().toLowerCase();
      results = results.filter((p) => {
        const titleMatch = p?.title?.toLowerCase().includes(q) || false;
        const cityMatch = p?.location?.city?.toLowerCase().includes(q) || false;
        const areaMatch = p?.location?.area?.toLowerCase().includes(q) || false;
        const typeMatch = p?.type?.toLowerCase().includes(q) || false;
        const descMatch = p?.description?.toLowerCase().includes(q) || false;
        return titleMatch || cityMatch || areaMatch || typeMatch || descMatch;
      });
    }

    res.json({ count: results.length, properties: results });
  } catch (err) {
    next(err);
  }
});

// GET featured properties (null-safe)
app.get("/api/properties/featured", (req, res, next) => {
  try {
    const list = Array.isArray(properties) ? properties : [];
    const featured = list.filter((p) => Boolean(p?.featured));
    res.json({ count: featured.length, properties: featured });
  } catch (err) {
    next(err);
  }
});

// GET single property by ID (case-insensitive & whitespace trimmed)
app.get("/api/properties/:id", (req, res, next) => {
  try {
    const targetId = String(req.params.id || "").trim().toLowerCase();
    const list = Array.isArray(properties) ? properties : [];
    const property = list.find((p) => String(p?.id || "").trim().toLowerCase() === targetId);

    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }
    res.json(property);
  } catch (err) {
    next(err);
  }
});

// GET platform statistics (dynamically computed from current listings)
app.get("/api/stats", (req, res, next) => {
  try {
    const list = Array.isArray(properties) ? properties : [];
    const cities = new Set(list.map((p) => p?.location?.city).filter(Boolean));
    const forSale = list.filter((p) => p?.status?.toLowerCase() === "for sale").length;
    const forRent = list.filter((p) => p?.status?.toLowerCase() === "for rent").length;
    const uniqueAgents = new Set(list.map((p) => p?.agent?.name).filter(Boolean));

    res.json({
      totalListings: list.length,
      forSale,
      forRent,
      cities: cities.size,
      agents: uniqueAgents.size || 8
    });
  } catch (err) {
    next(err);
  }
});

// POST contact agent (safe destructuring & validation)
app.post("/api/contact", (req, res, next) => {
  try {
    const body = req.body || {};
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();
    const propertyId = String(body.propertyId || "General Inquiry").trim();

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email and message are required" });
    }

    // In production, integrate email sending service here
    console.log(`📩 Contact Request from ${name} (${email}) | Phone: ${phone || "N/A"} | Property: ${propertyId} | Message: ${message}`);
    
    res.json({ success: true, message: "Your inquiry has been sent. Our agent will contact you shortly." });
  } catch (err) {
    next(err);
  }
});

// Fallback 404 handler for undefined API endpoints
app.use("/api/*", (req, res) => {
  res.status(404).json({ error: "API endpoint not found" });
});

// Global Error Handler to prevent Express from crashing
app.use((err, req, res, next) => {
  console.error("❌ Unexpected Backend Error:", err.stack || err.message || err);
  if (res.headersSent) {
    return next(err);
  }
  res.status(err.status || 500).json({
    error: "Internal Server Error",
    message: err.message || "An unexpected error occurred on the server"
  });
});

app.listen(PORT, () => {
  console.log(`\n🏠 Manjay Reality API running at http://localhost:${PORT}`);
  console.log(`   ✓ GET  /api/properties`);
  console.log(`   ✓ GET  /api/properties/featured`);
  console.log(`   ✓ GET  /api/properties/:id`);
  console.log(`   ✓ GET  /api/stats`);
  console.log(`   ✓ POST /api/contact\n`);
});
