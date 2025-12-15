import express from "express";
import axios from "axios";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import { createClient } from "redis";
import { RedisStore } from "rate-limit-redis";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// ======================================================
// 🔗 1️⃣ Connect to Redis
// ======================================================
const redisClient = createClient();
redisClient.on("error", (err) => console.error("❌ Redis Error:", err));
await redisClient.connect();
console.log("✅ Connected to Redis");

// ======================================================
// 🚦 2️⃣ Setup Rate Limiting (30 request / menit)
// ======================================================
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 menit
  max: 30, // maksimal 30 request per IP
  message: "Too many requests, please try again later.",
  standardHeaders: true,
  legacyHeaders: false,
  store: new RedisStore({
    sendCommand: (...args) => redisClient.sendCommand(args),
  }),
});
app.use(limiter);

app.use(express.static("public"));  // Serve static files from 'public' folder

// ======================================================
// 🌤️ 3️⃣ Root route
// ======================================================
app.get("/", (req, res) => {
  res.send("🌤️ Weather API is running. Try /weather?city=jakarta");
});

// ======================================================
// 🌍 4️⃣ Main Weather Endpoint (with cache)
// ======================================================
app.get("/weather", async (req, res) => {
  const city = (req.query.city || "").toLowerCase();
  if (!city) {
    return res.status(400).json({ error: "Query ?city= wajib diisi" });
  }

  const cacheKey = `weather:${city}`;

  try {
    // 🔸 Cek apakah data ada di cache Redis
    const cached = await redisClient.get(cacheKey);
    if (cached) {
      console.log(`⚡ Cache hit for ${city}`);
      return res.json(JSON.parse(cached));
    }

    // 🔹 Kalau belum ada → ambil dari API
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&key=${apiKey}&contentType=json`;
    const response = await axios.get(url);
    const data = response.data;

    const result = {
      city: data.address,
      current: {
        temperature: data.currentConditions.temp,
        conditions: data.currentConditions.conditions,
        humidity: data.currentConditions.humidity,
      },
    };

    // 💾 Simpan ke Redis cache selama 12 jam (43200 detik)
    await redisClient.setEx(cacheKey, 43200, JSON.stringify(result));
    console.log(`💾 Cache stored for ${city}`);

    res.json(result);
  } catch (error) {
    console.error("❌ Error:", error.message);
    res.status(500).json({ error: "Gagal mengambil data cuaca" });
  }
});

// ======================================================
// 🚀 5️⃣ Jalankan server
// ======================================================
app.listen(port, () => {
  console.log(`☁️ Server running at http://localhost:${port}`);
});
