import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { FLIGHTS, HOTELS, PACKAGES, DESTINATIONS } from "./src/data/mockData.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Simple logging middleware
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
    });
    next();
  });

  // Health check route
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development'
    });
  });

  // API Routes
  app.get("/api/flights", (req, res) => {
    const { from, to, date } = req.query;
    let filtered = [...FLIGHTS];
    
    if (from) filtered = filtered.filter(f => f.from.toLowerCase().includes(String(from).toLowerCase()) || f.fromCode.toLowerCase() === String(from).toLowerCase());
    if (to) filtered = filtered.filter(f => f.to.toLowerCase().includes(String(to).toLowerCase()) || f.toCode.toLowerCase() === String(to).toLowerCase());
    
    // Ensure 5-10 flights as requested previously
    if (filtered.length < 5) {
      const needed = 8 - filtered.length;
      const extraFlights = Array.from({ length: needed }).map((_, i) => ({
        ...FLIGHTS[i % FLIGHTS.length],
        id: `f-gen-${i}-${Date.now()}`,
        from: from ? String(from) : FLIGHTS[i % FLIGHTS.length].from,
        to: to ? String(to) : FLIGHTS[i % FLIGHTS.length].to,
        price: 5000 + Math.floor(Math.random() * 20000)
      }));
      filtered = [...filtered, ...extraFlights];
    }
    
    res.json(filtered);
  });

  app.get("/api/hotels", (req, res) => {
    const { city, rating, maxPrice } = req.query;
    let filtered = [...HOTELS];

    if (city) {
      filtered = filtered.filter(h => 
        h.city.toLowerCase().includes(String(city).toLowerCase()) || 
        h.location.toLowerCase().includes(String(city).toLowerCase())
      );
      
      // Ensure 10-15 hotels per city as requested
      if (filtered.length < 10) {
        const needed = 15 - filtered.length;
        const prefixes = ['Grand', 'Royal', 'The', 'Majestic', 'Elite', 'Luxury', 'Heritage', 'Golden', 'Silver', 'Emerald'];
        const suffixes = ['Resort & Spa', 'Palace', 'Suites', 'Inn', 'Lodge', 'Boutique Hotel'];
        const images = [
          'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80'
        ];

        const extraHotels = Array.from({ length: needed }).map((_, i) => {
          const name = `${prefixes[Math.floor(Math.random() * prefixes.length)]} ${city} ${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
          return {
            ...HOTELS[i % HOTELS.length],
            id: `h-gen-${i}-${Date.now()}`,
            name,
            city: String(city),
            location: `Luxury Way, ${city}`,
            pricePerNight: 5000 + Math.floor(Math.random() * 30000),
            images: [images[i % images.length]]
          };
        });
        filtered = [...filtered, ...extraHotels];
      }
    }

    if (rating) {
      const ratings = String(rating).split(',').map(Number);
      filtered = filtered.filter(h => ratings.includes(h.rating));
    }

    if (maxPrice) {
      filtered = filtered.filter(h => h.pricePerNight <= Number(maxPrice));
    }

    res.json(filtered);
  });

  app.get("/api/packages", (req, res) => {
    const { query } = req.query;
    let filtered = [...PACKAGES];
    if (query) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(String(query).toLowerCase()) || 
        p.destination.toLowerCase().includes(String(query).toLowerCase())
      );
      
      if (filtered.length === 0) {
        const city = String(query).charAt(0).toUpperCase() + String(query).slice(1);
        const newPkg = {
          ...PACKAGES[0],
          id: `p-gen-${Date.now()}`,
          name: `Exclusive ${city} Luxury Tour`,
          destination: city,
          price: 45000 + Math.floor(Math.random() * 40000)
        };
        filtered = [newPkg, ...PACKAGES];
      }
    }
    res.json(filtered);
  });

  app.get("/api/destinations", (req, res) => {
    res.json(DESTINATIONS);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
