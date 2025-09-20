const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("result");
const errorBox = document.getElementById("error");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (!city) return showError("Please enter a city name.");
  fetchWeatherByCity(city);
});

geoBtn.addEventListener("click", () => {
  if (!navigator.geolocation) return showError("Geolocation not supported in this browser.");
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;
    // call the backend meteoweather endpoint (no API key)
    try {
      hideError();
      const resp = await fetch(`http://localhost:3000/meteoweather?lat=${lat}&lon=${lon}`);
      if (!resp.ok) return showError("Open-Meteo error: " + resp.status);
      const data = await resp.json();
      // Open-Meteo returns current_weather with temperature and windspeed fields.
      const cw = data.current_weather || {};
      showResult({
        name: "Your location",
        country: "",
        temp: cw.temperature ?? "-",
        feels_like: "-",
        humidity: "-",
        weather_main: cw.weathercode ?? "",
        weather_desc: "",
        icon: ""
      });
    } catch (err) {
      showError("Network error: " + err.message);
    }
  }, (err) => {
    showError("Geolocation error: " + err.message);
  });
});

async function fetchWeatherByCity(city) {
  hideError();
  try {
    const resp = await fetch(`http://localhost:3000/weather?city=${encodeURIComponent(city)}`);
    if (!resp.ok) {
      const body = await resp.json().catch(()=>null);
      return showError(body?.error || `HTTP error: ${resp.status}`);
    }
    const data = await resp.json();
    showResult(data);
  } catch (err) {
    showError("Network error: " + err.message);
  }
}

function showResult(d) {
  document.getElementById("location").textContent = `${d.name || ""}${d.country ? ", " + d.country : ""}`;
  document.getElementById("desc").textContent = `${d.weather_main || ""}${d.weather_desc ? " — " + d.weather_desc : ""}`;
  document.getElementById("temp").textContent = d.temp ?? "-";
  document.getElementById("feels").textContent = d.feels_like ?? "-";
  document.getElementById("humidity").textContent = d.humidity ?? "-";
  document.getElementById("wind").textContent = d.wind_speed ?? "-";
  if (d.icon) {
    document.getElementById("icon").src = `https://openweathermap.org/img/wn/${d.icon}@2x.png`;
    document.getElementById("icon").style.display = "block";
  } else {
    document.getElementById("icon").style.display = "none";
  }
  result.classList.remove("hidden");
}

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("hidden");
}

function hideError() {
  errorBox.classList.add("hidden");
}
