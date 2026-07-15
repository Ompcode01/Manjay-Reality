# ✦ Manjay Reality
**India's Premier Luxury Real Estate & Architectural Curation Platform**

[![React Version](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.js.org/)
[![Node.js Version](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express Version](https://img.shields.io/badge/Express-4.18.2-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-gold?style=for-the-badge)](#-license)

> **Manjay Reality** is a state-of-the-art, full-stack web application designed to showcase luxury residences, penthouses, villas, and exclusive commercial properties across prime Indian metropolises. Built with modern **React 18** and **Node.js/Express**, the platform features a bespoke dark-gold glassmorphic design system, multi-dimensional search & filtering, real-time platform statistics, and seamless agent inquiry workflows.

---

## 📋 Table of Contents

- [✨ Key Features](#-key-features)
- [🏗 Architecture & Tech Stack](#-architecture--tech-stack)
- [🗂 Detailed Project Structure](#-detailed-project-structure)
- [🚀 Getting Started & Installation](#-getting-started--installation)
  - [Prerequisites](#1-prerequisites)
  - [Installation](#2-installation)
  - [Running Locally (Cross-Platform & Windows Guide)](#3-running-locally-cross-platform--windows-guide)
- [🔌 REST API Reference](#-rest-api-reference)
  - [Endpoints Overview](#endpoints-overview)
  - [Query Parameters (`/api/properties`)](#query-parameters-for-apiproperties)
  - [Request & Response Schemas](#request--response-schemas)
- [🎨 Design System & CSS Tokens](#-design-system--css-tokens)
- [🏘 Developer Guide: Adding New Properties](#-developer-guide-adding-new-properties)
- [🛠 Troubleshooting & Common Gotchas](#-troubleshooting--common-gotchas)
- [🚢 Production Build & Deployment](#-production-build--deployment)
- [📄 License & Acknowledgments](#-license--acknowledgments)

---

## ✨ Key Features

| Category | Feature | Description |
| :--- | :--- | :--- |
| **🎨 Aesthetics** | **Luxury Dark Theme** | Curated high-contrast aesthetic featuring deep charcoal/black backdrops (`#0a0a0a`), warm gold accents (`#c9a84c`), and smooth glassmorphism. |
| **🔍 Search & Filter** | **Multi-Criteria Filtering** | Instant filtering across Property Types (Villas, Penthouses, Apartments, Bungalows, Studios), Status (For Sale / For Rent), Cities, Bedroom Counts, and Price ranges. |
| **⚡ Live Query** | **Full-Text Keyword Search** | Search dynamically by keywords targeting titles, locality names, architectural descriptions, and unique amenity highlights. |
| **🏡 Catalog** | **Interactive Property Grid** | Responsive card grids displaying dynamic Indian formatting (₹ Crores/Lakhs), key specs (Bedrooms, Baths, Sq. Ft.), and instant bookmarking/like states. |
| **🏛 Detail View** | **Comprehensive Property Showcase** | Full high-resolution photo gallery with thumbnail switching, architectural specification matrices, amenity badges, and exact geographical indicators. |
| **👔 Agent Workflow** | **Direct Agent Inquiry System** | Every listing includes assigned real estate advisor profiles (name, phone, avatar) and an integrated contact form submitting inquiries to the backend API. |
| **📊 Analytics** | **Live Platform Statistics** | Real-time calculation of platform inventory, active listings, sale/rent ratios, and geographical coverage served via `/api/stats`. |
| **📍 Coverage** | **Pan-India Prime Hubs** | Curated catalog spanning Mumbai, Pune (Lavasa), Bangalore, Delhi NCR, Goa, and Jaipur. |

---

## 🏗 Architecture & Tech Stack

The application follows a decoupled **Client-Server Architecture**, communicating over RESTful HTTP endpoints with automatic development proxying.

```
┌────────────────────────────────────────────────────────┐
│                   CLIENT (Frontend)                    │
│   React 18 • React Router DOM v6 • Axios • Vanilla CSS │
│               Runs on http://localhost:3000            │
└───────────────────────────┬────────────────────────────┘
                            │
                            │ HTTP REST API (Proxied via package.json)
                            │ GET /api/properties, /api/stats, etc.
                            ▼
┌────────────────────────────────────────────────────────┐
│                   SERVER (Backend)                     │
│        Node.js • Express 4 (ES Modules) • CORS         │
│               Runs on http://localhost:5000            │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│                      DATA LAYER                        │
│   Structured In-Memory Store (src/data/properties.js)  │
│          8 Pre-configured Seed Luxury Listings         │
└────────────────────────────────────────────────────────┘
```

### Technology Breakdown

| Layer | Technologies Used | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | `react` (v18.2.0), `react-dom` | Component-based UI rendering, state management, and lifecycle handling. |
| **Routing** | `react-router-dom` (v6.22.0) | Single-Page Application (SPA) client-side routing and URL parameter extraction. |
| **HTTP Client** | `axios` (v1.6.5) | Promise-based HTTP requests to the Node.js backend API. |
| **Styling & UI** | Pure CSS3 (`index.css`), CSS Custom Properties | Zero-dependency, highly tailored responsive layouts, CSS Grid/Flexbox, and micro-animations. |
| **Icons & Typography** | `react-icons` (v5.0.1), Google Fonts | Feather & modern icon sets; *Playfair Display* (Serif) & *Outfit* (Sans-Serif) fonts. |
| **Backend Runtime** | `Node.js` (ES Modules `type: "module"`) | Asynchronous JavaScript server environment. |
| **Web Framework** | `express` (v4.18.2) | Lightweight REST API routing, request parsing, and response handling. |
| **Security & CORS** | `cors` (v2.8.5) | Cross-Origin Resource Sharing middleware enabling safe frontend-backend communication. |

---

## 🗂 Detailed Project Structure

```text
manjay-reality/
├── package.json                      # Root package.json with workspace helper scripts
├── README.md                         # Project documentation (this file)
├── .gitignore                        # Git exclusion rules for node_modules & build artifacts
│
├── backend/                          # Node.js + Express API Server
│   ├── package.json                  # Backend dependencies (express, cors) & ES Module config
│   └── src/
│       ├── index.js                  # Express server entry point, CORS setup & API route handlers
│       └── data/
│           └── properties.js         # Seed database containing 8 comprehensive luxury property objects
│
└── frontend/                         # React 18 Single Page Application
    ├── package.json                  # Frontend dependencies, build scripts & API proxy configuration
    ├── public/
    │   └── index.html                # HTML template & Google Fonts injection
    └── src/
        ├── App.js                    # Router setup combining Navbar, Footer, and Page Routes
        ├── index.js                  # React DOM root render entry point
        ├── index.css                 # Global design system, CSS variables, resets & scrollbar styling
        │
        ├── components/               # Reusable UI Components
        │   ├── Navbar.js / .css      # Sticky top navigation bar with responsive mobile menu drawer
        │   ├── Footer.js / .css      # Multi-column footer with brand brief, links, and contact details
        │   ├── PropertyCard.js / .css# Reusable luxury card with image hover zoom, specs, & like button
        │   └── SearchBar.js / .css   # Interactive home search widget with tabbed status & filters
        │
        └── pages/                    # Route Page Components
            ├── Home.js / .css        # Hero banner, SearchBar, Why Choose Us grid, & Featured Listings
            ├── Listings.js / .css    # Catalog explorer with collapsible sidebar filtering system
            ├── PropertyDetail.js/.css# Comprehensive single listing page with gallery & inquiry form
            ├── About.js / .css       # Brand heritage, executive team profiles, and company metrics
            └── Contact.js / .css     # Full contact form, regional office addresses, and interactive info
```

---

## 🚀 Getting Started & Installation

### 1. Prerequisites
Ensure you have the following installed on your local machine before proceeding:
- **Node.js**: Version **18.0.0 or higher** ([Download Node.js](https://nodejs.org/))
- **npm**: Version **8.0.0 or higher** (comes bundled with Node.js)

Verify your installation by running in your terminal:
```bash
node -v
npm -v
```

### 2. Installation
Clone the repository or open the project folder in your terminal:

```bash
cd manjay-reality
```

Install the dependencies for both the `backend` and `frontend` in one automated command from the root folder:
```bash
npm run install:all
```
*(Alternatively, you can manually run `npm install` inside both the `backend/` and `frontend/` directories).*

---

### 3. Running Locally (Cross-Platform & Windows Guide)

> [!IMPORTANT]
> **Windows Users Note**: The root script `"dev": "npm run dev:backend & npm run dev:frontend"` uses the `&` operator, which can behave differently in Windows PowerShell (`&` is the call operator) or Windows Command Prompt. 
> 
> **We strongly recommend running the Backend and Frontend in two separate terminal windows/tabs** for the cleanest, most reliable development experience.

#### Option A: Running in Two Separate Terminals (Recommended ⭐)

**Terminal 1 — Start the Backend API Server:**
```bash
cd manjay-reality/backend
npm run dev
```
*You will see:*
```text
🏠 Manjay Reality API running at http://localhost:5000
   ✓ GET /api/properties
   ✓ GET /api/properties/featured
   ✓ GET /api/properties/:id
   ✓ GET /api/stats
   ✓ POST /api/contact
```

**Terminal 2 — Start the React Frontend Application:**
Open a new terminal window/tab and run:
```bash
cd manjay-reality/frontend
npm start
```
*Your browser will automatically open to:* `http://localhost:3000`

---

#### Option B: Running via `concurrently` (Alternative Single-Terminal Command)
If you prefer running both servers in a single terminal on Windows, install `concurrently` globally or run it via `npx`:
```bash
npx concurrently -k -n "API,REACT" -c "yellow,cyan" "npm run dev:backend" "npm run dev:frontend"
```

---

#### How API Proxying Works during Development
In `frontend/package.json`, the following configuration is included:
```json
"proxy": "http://localhost:5000"
```
When the React frontend makes a request to `/api/properties`, the React development server (`webpack-dev-server`) automatically intercepts it and proxies the request to `http://localhost:5000/api/properties`. This eliminates CORS issues and ensures zero hardcoded URLs in your frontend code.

---

## 🔌 REST API Reference

The backend Express server exposes clean JSON endpoints under the `/api` prefix on `http://localhost:5000`.

### Endpoints Overview

| HTTP Method | Endpoint Path | Description | Response Status |
| :---: | :--- | :--- | :---: |
| `GET` | `/api/properties` | Retrieve all property listings with optional multi-criteria filtering. | `200 OK` |
| `GET` | `/api/properties/featured`| Retrieve only properties marked as `featured: true`. | `200 OK` |
| `GET` | `/api/properties/:id` | Retrieve detailed information for a single property by its ID (e.g. `MR001`). | `200 OK` / `404 Not Found` |
| `GET` | `/api/stats` | Retrieve aggregated platform metrics (total listings, sale/rent count, cities served). | `200 OK` |
| `POST` | `/api/contact` | Submit a user inquiry/contact form for a specific property or general inquiry. | `200 OK` / `400 Bad Request` |

---

### Query Parameters for `/api/properties`

You can chain multiple query parameters to filter listings directly on the server:

| Parameter | Type | Example | Description |
| :--- | :--- | :--- | :--- |
| `type` | String | `Villa` | Filter by property type (`Villa`, `Penthouse`, `Apartment`, `Bungalow`, `Studio`, or `All`). |
| `status` | String | `For Sale` | Filter by listing status (`For Sale`, `For Rent`, or `All`). |
| `city` | String | `Mumbai` | Filter by city name (`Mumbai`, `Pune`, `Bangalore`, `Delhi`, `Goa`, `Jaipur`, or `All`). |
| `minPrice`| Number | `10000000` | Return properties with `price >= minPrice` (in INR ₹). |
| `maxPrice`| Number | `50000000` | Return properties with `price <= maxPrice` (in INR ₹). |
| `bedrooms`| Number | `3` | Return properties with `specs.bedrooms >= bedrooms`. |
| `search` | String | `sea view` | Case-insensitive full-text search across title, description, city, area, and type. |

#### Example Request:
```bash
curl "http://localhost:5000/api/properties?city=Mumbai&status=For%20Sale&bedrooms=3"
```

---

### Request & Response Schemas

#### 1. `GET /api/properties` Response Schema
```json
{
  "count": 8,
  "properties": [
    {
      "id": "MR001",
      "title": "The Skyline Penthouse",
      "type": "Penthouse",
      "status": "For Sale",
      "price": 45000000,
      "currency": "INR",
      "location": {
        "address": "14th Floor, Prestige Tower",
        "area": "Bandra West",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400050",
        "lat": 19.0596,
        "lng": 72.8295
      },
      "specs": {
        "bedrooms": 4,
        "bathrooms": 5,
        "area": 4200,
        "areaUnit": "sq ft",
        "floors": 1,
        "parking": 3,
        "facing": "Sea"
      },
      "features": ["Private Terrace", "Sea View", "Smart Home", "Private Pool"],
      "images": ["https://images.unsplash.com/..."],
      "agent": {
        "name": "Priya Sharma",
        "phone": "+91 98765 43210",
        "image": "https://i.pravatar.cc/150?img=47"
      },
      "description": "An extraordinary penthouse offering unobstructed Arabian Sea views...",
      "featured": true,
      "listedAt": "2024-11-01",
      "postedBy": "Manjay Reality"
    }
  ]
}
```

#### 2. `GET /api/stats` Response Schema
```json
{
  "totalListings": 8,
  "forSale": 6,
  "forRent": 2,
  "cities": 6,
  "agents": 8
}
```

#### 3. `POST /api/contact` Request Body
```json
{
  "name": "Vikram Malhotra",
  "email": "vikram@example.com",
  "phone": "+91 98111 22334",
  "message": "I would like to schedule a private walkthrough of The Skyline Penthouse this Sunday.",
  "propertyId": "MR001"
}
```
*Successful Response (`200 OK`):*
```json
{
  "success": true,
  "message": "Your inquiry has been sent. Our agent will contact you shortly."
}
```

---

## 🎨 Design System & CSS Tokens

All visual tokens are modularized inside `frontend/src/index.css` via CSS variables (`:root`). This ensures instant theming consistency, effortless adjustments, and high-performance rendering without utility clutter.

### Color Palette & Variables

| CSS Variable | Color Preview / Hex | Usage Guide |
| :--- | :--- | :--- |
| `--black` | `#0a0a0a` | Primary full-bleed background canvas |
| `--off-black`| `#141414` | Secondary dark background & scrollbar tracks |
| `--surface` | `#1c1c1e` | Component card backgrounds, modals, & navigation header |
| `--surface2` | `#252527` | Elevated surfaces, hover states, & active inputs |
| `--gold` | `#c9a84c` | **Primary Brand Accent:** Prices, highlights, CTA buttons, and icons |
| `--gold-light`| `#e4c97e` | Hover highlights for primary gold elements |
| `--gold-dark`| `#a07c30` | Active/pressed states and secondary borders |
| `--white` | `#ffffff` | Primary headings and high-contrast text |
| `--light` | `#f2f2f7` | Secondary body copy |
| `--muted` | `#8e8e93` | Metadata, placeholders, and supporting subtitles |
| `--border` | `rgba(255,255,255,0.08)` | Standard subtle dividers and card borders |
| `--border-hover` | `rgba(201,168,76,0.4)`| Gold-tinted glow on interactive element hover |

### Typography & Elevations
- **Headings & Numerical Pricing (`--font-display`)**: `'Playfair Display', Georgia, serif` — Imparts regal architectural sophistication.
- **Body & Interface (`--font-body`)**: `'Outfit', system-ui, sans-serif` — Clean, highly legible modern geometry.
- **Shadow Tokens**:
  - `--shadow`: `0 4px 30px rgba(0, 0, 0, 0.4)` (Standard card depth)
  - `--shadow-lg`: `0 20px 60px rgba(0, 0, 0, 0.6)` (Elevated popups & hero cards)

---

## 🏘 Developer Guide: Adding New Properties

Adding new listings to the platform requires no database migrations. Simply open `backend/src/data/properties.js` and append a new property object following this strict schema:

```javascript
{
  id: "MR009",                     // Must be unique across all properties
  title: "Vasant Vihar Royal Villa",
  type: "Villa",                   // Allowed: "Villa" | "Penthouse" | "Apartment" | "Bungalow" | "Studio"
  status: "For Sale",              // Allowed: "For Sale" | "For Rent"
  price: 65000000,                 // Numeric value in INR (e.g., 6.5 Crore = 65000000)
  currency: "INR",
  location: {
    address: "Plot 42, Vasant Vihar",
    area: "South Delhi",
    city: "Delhi",                 // Used for City filtering tabs
    state: "Delhi NCR",
    pincode: "110057",
    lat: 28.5584,                  // Optional coordinates for mapping
    lng: 77.1580
  },
  specs: {
    bedrooms: 5,
    bathrooms: 6,
    area: 6000,
    areaUnit: "sq ft",
    floors: 3,
    parking: 4,
    facing: "East"
  },
  features: [
    "Private Elevator", "Heated Pool", "Smart Lighting", 
    "Servant Quarters", "Lush Lawn", "3-Car Garage"
  ],
  images: [
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
  ],
  agent: {
    name: "Rajesh Sharma",
    phone: "+91 98111 00000",
    image: "https://i.pravatar.cc/150?img=12"
  },
  description: "An aristocratic independent villa situated in one of South Delhi's most prestigious avenues...",
  featured: true,                  // Set true to showcase on Home page carousel
  listedAt: "2025-01-15",
  postedBy: "Manjay Reality"
}
```
*Once saved, the Express server (running `--watch`) will automatically reload, and the listing will immediately appear in the frontend listings!*

---

## 🛠 Troubleshooting & Common Gotchas

### 1. Port 3000 or 5000 is already in use
If another application or previous terminal session is occupying the ports:

**On Windows (PowerShell / CMD):**
```powershell
# Check which process is using port 5000 or 3000
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Kill the process using its PID (replace <PID> with the number from above)
taskkill /PID <PID> /F
```

**On macOS / Linux / Git Bash:**
```bash
# Easily kill processes using npx
npx kill-port 5000
npx kill-port 3000
```

### 2. Frontend shows API connection errors / blank data
- **Check Backend Status:** Verify that your terminal running `npm run dev` in `backend/` is active and displays `http://localhost:5000`.
- **CORS / Proxy Check:** Ensure `frontend/package.json` contains `"proxy": "http://localhost:5000"`. If you modified the backend port, update the proxy field to match.

### 3. ES Module (`SyntaxError: Cannot use import statement outside a module`)
- The backend relies on Node.js ES Modules. Ensure `backend/package.json` includes `"type": "module"`. Do not change `import` statements to `require()` inside `backend/src/index.js`.

---

## 🚢 Production Build & Deployment

To prepare the application for production deployment (e.g., on Vercel, Netlify, Render, AWS, or Railway):

### Step 1: Build the Static Frontend Bundle
```bash
cd frontend
npm run build
```
This generates an optimized, minified production build inside `frontend/build/`.

### Step 2: Serving in Production
You can either host the frontend and backend separately:
- **Frontend Hosting (Vercel / Netlify):** Connect your GitHub repo and set the root directory to `frontend/`. Configure an environment variable pointing API calls to your live backend domain.
- **Backend Hosting (Render / Railway / Heroku):** Set the root directory to `backend/` and start command to `npm start` (`node src/index.js`).

**Or serve full-stack from Node.js directly:**
Add static file middleware inside `backend/src/index.js` before `app.listen()`:
```javascript
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve static React build files in production
app.use(express.static(path.join(__dirname, "../../frontend/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../../frontend/build/index.html"));
});
```

---

## 📄 License & Acknowledgments

- **Proprietary & Portfolio Use:** Developed by **Manjay Reality** as a showcase of premier luxury real estate web architecture.
- **Photography Assets:** All architectural imagery sourced via [Unsplash](https://unsplash.com) under the Unsplash Free License.
- **Agent Avatars:** Profile graphics dynamically generated via [Pravatar.cc](https://pravatar.cc/).

---

<p align="center">
  <b>Made with ✦ by Manjay Reality Engineering</b><br>
  <i>Curating architectural masterpieces across India.</i>
</p>
