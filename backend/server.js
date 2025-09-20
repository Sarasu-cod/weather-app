// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OPENWEATHER_KEY = process.env.OPENWEATHER_KEY;

if (!OPENWEATHER_KEY) {
  console.warn("Warning: OPENWEATHER_KEY not set in .env — requests to OpenWeather will fail.");
}

// GET /weather?city=London
app.get("/weather", async (req, res) => {
  try {
    const city = req.query.city;
    if (!city) return res.status(400).json({ error: "Missing city parameter" });

    // OpenWeather Current Weather endpoint (units=metric gives Celsius). See OpenWeather docs. 
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${OPENWEATHER_KEY}&units=metric`;

    const apiResp = await fetch(apiUrl);
    if (!apiResp.ok) {
      const txt = await apiResp.text();
      return res.status(apiResp.status).json({ error: "Weather API error", details: txt });
    }
    const data = await apiResp.json();

    // Return a small, friendly shape to frontend
    const result = {
      name: data.name,
      country: data.sys?.country,
      temp: data.main?.temp,
      feels_like: data.main?.feels_like,
      humidity: data.main?.humidity,
      weather_main: data.weather?.[0]?.main,
      weather_desc: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon,
      wind_speed: data.wind?.speed,
    };

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// Optional: Open-Meteo no-key fallback for lat/lon -> current weather
// Example: GET /meteoweather?lat=12.97&lon=77.59
app.get("/meteoweather", async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: "Missing lat or lon" });

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current_weather=true`;
    const apiResp = await fetch(url);
    if (!apiResp.ok) return res.status(apiResp.status).json({ error: "Open-Meteo error" });

    const data = await apiResp.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
