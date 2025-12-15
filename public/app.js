async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) {
    alert("Please enter a city name!");
    return;
  }

  try {
    const res = await fetch(`/weather?city=${city}`);
    const data = await res.json();

    document.getElementById("result").classList.remove("hidden");
    document.getElementById("cityName").innerText = `📍 ${data.data.city}`;
    document.getElementById("temperature").innerText = `🌡️ ${data.data.temperature}°C`;
    document.getElementById("condition").innerText = `☁️ ${data.data.condition}`;
    document.getElementById("source").innerText = data.fromCache
      ? "⚡ Data from Redis Cache"
      : "☁️ Data from Visual Crossing";
  } catch (err) {
    console.error(err);
    alert("Failed to fetch weather data!");
  }
}
