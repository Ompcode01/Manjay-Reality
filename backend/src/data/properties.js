export const properties = [
  {
    id: "MR001",
    title: "The Skyline Penthouse",
    type: "Penthouse",
    status: "For Sale",
    price: 45000000,
    currency: "INR",
    location: {
      address: "14th Floor, Prestige Tower",
      area: "Bandra West",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400050",
      lat: 19.0596,
      lng: 72.8295
    },
    specs: {
      bedrooms: 4,
      bathrooms: 5,
      area: 4200,
      areaUnit: "sq ft",
      floors: 1,
      parking: 3,
      facing: "Sea"
    },
    features: ["Private Terrace", "Sea View", "Smart Home", "Private Pool", "Modular Kitchen", "Home Theatre", "Gym", "Concierge"],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=1200&q=80"
    ],
    agent: { name: "Priya Sharma", phone: "+91 98765 43210", image: "https://i.pravatar.cc/150?img=47" },
    description: "An extraordinary penthouse offering unobstructed Arabian Sea views, ultra-luxury finishes, and cutting-edge smart home technology. Experience life at its finest.",
    featured: true,
    listedAt: "2024-11-01",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR002",
    title: "Emerald Garden Villa",
    type: "Villa",
    status: "For Sale",
    price: 32000000,
    currency: "INR",
    location: {
      address: "Plot 7, Green Valley Estate",
      area: "Koregaon Park",
      city: "Pune",
      state: "Maharashtra",
      pincode: "411001",
      lat: 18.5362,
      lng: 73.8971
    },
    specs: {
      bedrooms: 5,
      bathrooms: 6,
      area: 6800,
      areaUnit: "sq ft",
      floors: 3,
      parking: 4,
      facing: "North"
    },
    features: ["Private Garden", "Infinity Pool", "Home Automation", "Solar Power", "Rain Water Harvesting", "Servant Quarters", "Jacuzzi", "Meditation Room"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80"
    ],
    agent: { name: "Arjun Mehta", phone: "+91 87654 32109", image: "https://i.pravatar.cc/150?img=68" },
    description: "A magnificent villa nestled in lush greenery with private pool, sprawling garden, and serene living spaces designed for the discerning homeowner.",
    featured: true,
    listedAt: "2024-10-15",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR003",
    title: "The Metropolitan Residency",
    type: "Apartment",
    status: "For Sale",
    price: 18500000,
    currency: "INR",
    location: {
      address: "Block C, Metropolis Heights",
      area: "Whitefield",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560066",
      lat: 12.9698,
      lng: 77.7500
    },
    specs: {
      bedrooms: 3,
      bathrooms: 3,
      area: 2100,
      areaUnit: "sq ft",
      floors: 1,
      parking: 2,
      facing: "East"
    },
    features: ["Clubhouse", "Swimming Pool", "Gymnasium", "24/7 Security", "Power Backup", "EV Charging", "Kids Play Area", "Landscaped Garden"],
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=1200&q=80"
    ],
    agent: { name: "Sneha Rao", phone: "+91 76543 21098", image: "https://i.pravatar.cc/150?img=32" },
    description: "Luxury living in the heart of Whitefield's tech corridor. This residence offers premium amenities and impeccable design for the modern professional.",
    featured: true,
    listedAt: "2024-11-20",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR004",
    title: "Heritage Haveli",
    type: "Villa",
    status: "For Sale",
    price: 85000000,
    currency: "INR",
    location: {
      address: "Civil Lines Heritage Zone",
      area: "Civil Lines",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302006",
      lat: 26.9124,
      lng: 75.7873
    },
    specs: {
      bedrooms: 8,
      bathrooms: 10,
      area: 12000,
      areaUnit: "sq ft",
      floors: 2,
      parking: 6,
      facing: "South"
    },
    features: ["Heritage Architecture", "Courtyard", "Rooftop Terrace", "Swimming Pool", "Staff Quarters", "Wine Cellar", "Art Gallery", "Conference Room"],
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=1200&q=80",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80"
    ],
    agent: { name: "Vikram Singh", phone: "+91 65432 10987", image: "https://i.pravatar.cc/150?img=12" },
    description: "A rare opportunity to own a restored heritage haveli combining Rajput grandeur with modern luxury — a true collector's masterpiece.",
    featured: false,
    listedAt: "2024-09-10",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR005",
    title: "Coastal Retreat",
    type: "Villa",
    status: "For Rent",
    price: 250000,
    currency: "INR",
    location: {
      address: "Dona Paula Heights",
      area: "Dona Paula",
      city: "Goa",
      state: "Goa",
      pincode: "403004",
      lat: 15.4589,
      lng: 73.8023
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      area: 3500,
      areaUnit: "sq ft",
      floors: 2,
      parking: 2,
      facing: "Sea"
    },
    features: ["Private Beach Access", "Infinity Pool", "Sea View", "Fully Furnished", "Generator Backup", "Outdoor BBQ", "Hammocks", "Kayaks"],
    images: [
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&q=80",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=1200&q=80"
    ],
    agent: { name: "Maria D'Souza", phone: "+91 54321 09876", image: "https://i.pravatar.cc/150?img=44" },
    description: "Escape to your private coastal sanctuary. Stunning sea views, private beach access, and every luxury you desire — your Goa dream made real.",
    featured: true,
    listedAt: "2024-12-01",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR006",
    title: "Urban Studio Loft",
    type: "Studio",
    status: "For Rent",
    price: 45000,
    currency: "INR",
    location: {
      address: "Level 8, The Urban Collective",
      area: "Connaught Place",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110001",
      lat: 28.6315,
      lng: 77.2167
    },
    specs: {
      bedrooms: 1,
      bathrooms: 1,
      area: 750,
      areaUnit: "sq ft",
      floors: 1,
      parking: 1,
      facing: "West"
    },
    features: ["Fully Furnished", "Rooftop Access", "Co-working Space", "24/7 Security", "High-speed WiFi", "Laundry", "Cafe On-site", "Bike Storage"],
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80"
    ],
    agent: { name: "Rahul Kapoor", phone: "+91 43210 98765", image: "https://i.pravatar.cc/150?img=59" },
    description: "A sleek, fully-furnished studio in the heart of New Delhi. Perfect for professionals seeking premium urban living with unmatched connectivity.",
    featured: false,
    listedAt: "2024-11-28",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR007",
    title: "Golf Course Residency",
    type: "Apartment",
    status: "For Sale",
    price: 28000000,
    currency: "INR",
    location: {
      address: "Prestige Golf Shire",
      area: "Whitefield",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560067",
      lat: 12.9816,
      lng: 77.7480
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      area: 3200,
      areaUnit: "sq ft",
      floors: 1,
      parking: 2,
      facing: "Golf Course"
    },
    features: ["Golf Course View", "Club Membership", "Concierge", "Spa", "Tennis Court", "Business Center", "Banquet Hall", "Sky Lounge"],
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
      "https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1200&q=80"
    ],
    agent: { name: "Deepa Nair", phone: "+91 32109 87654", image: "https://i.pravatar.cc/150?img=21" },
    description: "Wake up to sweeping golf course views in this impeccably designed residence. Where leisure meets luxury in the most coveted address in Bangalore.",
    featured: false,
    listedAt: "2024-10-30",
    postedBy: "Manjay Reality"
  },
  {
    id: "MR008",
    title: "Hilltop Bungalow",
    type: "Bungalow",
    status: "For Sale",
    price: 22000000,
    currency: "INR",
    location: {
      address: "Hill Crest Road, Lavasa",
      area: "Lavasa",
      city: "Pune",
      state: "Maharashtra",
      pincode: "412112",
      lat: 18.4066,
      lng: 73.5089
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      area: 4500,
      areaUnit: "sq ft",
      floors: 2,
      parking: 2,
      facing: "Hilltop"
    },
    features: ["Hilltop Views", "Private Garden", "Fireplace", "Outdoor Deck", "Modular Kitchen", "Study Room", "Backup Power", "Security"],
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1200&q=80"
    ],
    agent: { name: "Amit Joshi", phone: "+91 21098 76543", image: "https://i.pravatar.cc/150?img=33" },
    description: "A stunning hillside bungalow offering panoramic valley views, crisp mountain air, and luxurious interiors — your perfect weekend retreat.",
    featured: false,
    listedAt: "2024-11-10",
    postedBy: "Manjay Reality"
  }
];
