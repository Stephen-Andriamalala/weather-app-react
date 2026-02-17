import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "66b2c427d9e881531114781377bd0fcc";

  const fetchWeather = async (e) => {
    e.preventDefault();
    setError("");
    setWeather(null);

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );
      setWeather(response.data);
    } catch (err) {
      setError("City not found. Please try again.");
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-card">
        <h1>Weather Check 🌤️</h1>
        <form onSubmit={fetchWeather}>
          <input
            type="text"
            placeholder="Enter city (e.g., Bucharest)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {weather && (
          <div className="weather-info">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>
            <div className="temp-display">
              {Math.round(weather.main.temp)}°C
            </div>
            <p className="description">{weather.weather[0].description}</p>
            <div className="details">
              <p>Humidity: {weather.main.humidity}%</p>
              <p>Wind: {weather.wind.speed} m/s</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
