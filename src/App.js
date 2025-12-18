import React, { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";
import { WEATHER_API_KEY } from "./config";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favCities")) || []
  );

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${WEATHER_API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod !== 200) {
        alert("City not found!");
        return;
      }
      setWeather({
        city: data.name,
        condition: data.weather[0].description,
        temp: data.main.temp,
        humidity: data.main.humidity,
      });
    } catch (err) {
      console.error("Error:", err);
    }
  };

  const addFavourite = () => {
    if (!weather) return;
    if (!favourites.includes(weather.city)) {
      const updated = [...favourites, weather.city];
      setFavourites(updated);
      localStorage.setItem("favCities", JSON.stringify(updated));
    } else {
      alert("Already in favourites!");
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (weather?.city) fetchWeather(weather.city);
    }, 600000);
    return () => clearInterval(interval);
  }, [weather]);

  return (
    <div className="container">
      <h1>Realtime Weather Dashboard</h1>

      <div className="search-section">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={() => fetchWeather(city)}>Search</button>

        <select onChange={(e) => fetchWeather(e.target.value)}>
          <option value="">Favourite Cities</option>
          {favourites.map((c, i) => (
            <option key={i} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <WeatherCard weather={weather} />

      {weather && (
        <button className="fav-btn" onClick={addFavourite}>
          Add to Favourites
        </button>
      )}
    </div>
  );
};

export default App;