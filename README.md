# 🌦️ Weather API

A simple Node.js + Express API to fetch and cache real-time weather data using Redis.

---

## 🚀 Features

- Fetch weather data by city name
- Cache responses in Redis for faster repeat requests
- Automatically load environment variables from `.env`
- Built and tested inside **Ubuntu WSL** environment

---

## 🧱 Tech Stack

| Tool / Library | Function |
|----------------|-----------|
| **Node.js (v18)** | Backend runtime |
| **Express.js** | API framework |
| **Redis** | In-memory cache |
| **Axios** | Fetch external weather API |
| **Dotenv** | Load `.env` config |

---

## ⚙️ Installation

### 1. Clone repository
```bash
git clone <your-repo-url>
cd weather-api

2. Install dependencies
npm install

3. Create .env file
PORT=3000
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
WEATHER_API_KEY=your_api_key_here

🧩 Run Locally

Start Redis (if not running):

sudo service redis-server start


Then run the API:

node server.js


or with auto-reload:

npx nodemon server.js


You’ll see:

✅ Connected to Redis
☁️ Server running at http://localhost:3000

🧠 Endpoints
Method	Endpoint	Description
GET	/	Health check (shows API status)
GET	/weather?city=jakarta	Fetch weather data for a city

Response example:

{
  "city": "Jakarta",
  "temperature": 31,
  "condition": "Partly Cloudy",
  "fromCache": false
}

🗃️ Cache Behavior

The first request fetches fresh data from API and stores it in Redis.

The next request within 10 minutes returns cached data instantly.

🧑‍💻 Development Notes

This project was tested under:

Ubuntu 22.04 (WSL)

Node v18.19.1

npm v9.2.0

Redis 7.0+

📜 License

MIT License © 2025 Antyo
https://roadmap.sh/projects/weather-api-wrapper-service