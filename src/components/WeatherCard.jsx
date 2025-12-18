import React from "react";

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="weather-card">
      <h2>{weather.city}</h2>
      <p>{weather.condition}</p>
      <p><strong>Temperature:</strong> {weather.temp}°C</p>
      <p><strong>Humidity:</strong> {weather.humidity}%</p>
    </div>
  );
};

export default WeatherCard;