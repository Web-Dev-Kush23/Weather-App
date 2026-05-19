import React, { useEffect, useState } from "react";
import "./WeatherApp.css";

import search_icon from "../Assets/search.png";
import clear_icon from "../Assets/clear.png";
import cloud_icon from "../Assets/cloud.png";
import drizzle_icon from "../Assets/drizzle.png";
import rain_icon from "../Assets/rain.png";
import snow_icon from "../Assets/snow.png";
import wind_icon from "../Assets/wind.png";
import humidity_icon from "../Assets/humidity.png";

const WeatherApp = () => {
  let api_key = "BK7TTAYGT83563984U66CN4TK";

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [wicon, setWicon] = useState(cloud_icon);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);

  const search = async (cityName = city) => {
    if (!cityName) return;

    try {
      setLoading(true);
      setError("");

      let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${cityName}?unitGroup=metric&key=${api_key}&contentType=json`;

      let response = await fetch(url);

      if (!response.ok) {
        throw new Error("City not found");
      }

      let data = await response.json();

      setWeatherData(data);

      // Save history
      const updatedHistory = [...new Set([cityName, ...history])];
      setHistory(updatedHistory);
      localStorage.setItem("weatherHistory", JSON.stringify(updatedHistory));

      // Weather icons
      if (data.days[0].icon === "clear-day") {
        setWicon(clear_icon);
        document.body.style.background =
          "linear-gradient(to right, #f7971e, #ffd200)";
      } else if (data.days[0].icon === "cloudy") {
        setWicon(cloud_icon);
        document.body.style.background =
          "linear-gradient(to right, #757f9a, #d7dde8)";
      } else if (data.days[0].icon === "rain") {
        setWicon(rain_icon);
        document.body.style.background =
          "linear-gradient(to right, #4b79a1, #283e51)";
      } else if (data.days[0].icon === "snow") {
        setWicon(snow_icon);
        document.body.style.background =
          "linear-gradient(to right, #e6dada, #274046)";
      } else {
        setWicon(drizzle_icon);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  const getCurrentLocationWeather = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      let url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${latitude},${longitude}?unitGroup=metric&key=${api_key}&contentType=json`;

      const response = await fetch(url);
      const data = await response.json();

      setWeatherData(data);
    });
  };
  useEffect(() => {
    const savedHistory =
      JSON.parse(localStorage.getItem("weatherHistory")) || [];

    setHistory(savedHistory);

    getCurrentLocationWeather();
  }, []);
  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      {/* Search Bar */}
      <div className="top-bar">
        <input
          type="text"
          className="city-input"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              search();
            }
          }}
        />

        <div className="search-icon" onClick={() => search()}>
          <img src={search_icon} alt="" />
        </div>
      </div>

      {/* Dark Mode Button */}
      <button className="dark-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      {/* Loading */}
      {loading && <h2 className="status-text">Loading...</h2>}

      {/* Error */}
      {error && <h2 className="status-text">{error}</h2>}

      {/* Weather Data */}
      {weatherData && !loading && !error && (
        <>
          {/* Weather Icon */}
          <div className="weather-image">
            <img src={wicon} alt="" />
          </div>

          {/* Temperature */}
          <div className="weather-temp">{weatherData.days[0].temp}°C</div>

          {/* Location */}
          <div className="weather-location">{weatherData.address}</div>

          {/* Date & Time */}
          <div className="weather-date">{new Date().toLocaleString()}</div>

          {/* Weather Details */}
          <div className="data-container">
            <div className="element">
              <img src={humidity_icon} alt="" className="icon" />

              <div className="data">
                <div className="humidity-percent">
                  {weatherData.days[0].humidity}%
                </div>

                <div className="text">Humidity</div>
              </div>
            </div>

            <div className="element">
              <img src={wind_icon} alt="" className="icon" />

              <div className="data">
                <div className="wind-rate">
                  {weatherData.days[0].windspeed} km/h
                </div>

                <div className="text">Wind Speed</div>
              </div>
            </div>
          </div>

          {/* Extra Details */}
          <div className="extra-details">
            <p>Feels Like: {weatherData.days[0].feelslike}°C</p>

            <p>Pressure: {weatherData.days[0].pressure}</p>

            <p>UV Index: {weatherData.days[0].uvindex}</p>

            <p>Sunrise: {weatherData.days[0].sunrise}</p>

            <p>Sunset: {weatherData.days[0].sunset}</p>
          </div>

          {/* 5 Day Forecast */}
          <div className="forecast-container">
            {weatherData.days.slice(0, 5).map((day, index) => (
              <div key={index} className="forecast-card">
                <h4>
                  {new Date(day.datetime).toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
                </h4>

                <p>{day.temp}°C</p>

                <p>{day.conditions}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Search History */}
      <div className="history">
        <h3>Recent Searches</h3>

        {history.map((item, index) => (
          <button key={index} onClick={() => search(item)}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default WeatherApp;
