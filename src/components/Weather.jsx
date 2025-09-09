import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleCity(event) {
    setCity(event.target.value);
  }

  function getWeather() {
    if (!city.trim()) {
      setError("Please enter a city name!");
      return;
    }

    setLoading(true);
    setError("");
    setWeather("");
    setTemp("");
    setDesc("");

    axios(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9961ebee019d1dee1911b70a25b814b8`
    )
      .then((response) => {
        console.log(response.data);
        setWeather(response.data.weather[0].main);
        setDesc(response.data.weather[0].description);

        // Convert Kelvin to Celsius
        const celsius = (response.data.main.temp - 273.15).toFixed(2);
        setTemp(celsius);

        setError("");
      })
      .catch(() => {
        setError("City not found. Please try again!");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  // 🎨 Spinner color based on weather condition
  function getSpinnerColor() {
    switch (weather.toLowerCase()) {
      case "clear":
        return "border-yellow-400"; // ☀️ Sunny
      case "clouds":
        return "border-gray-400"; // ☁️ Cloudy
      case "rain":
        return "border-blue-500"; // 🌧️ Rainy
      case "snow":
        return "border-blue-200"; // ❄️ Snow
      case "thunderstorm":
        return "border-purple-600"; // ⛈️ Thunder
      case "drizzle":
        return "border-cyan-400"; // 🌦️ Drizzle
      default:
        return "border-green-500"; // 🌍 Default
    }
  }

  // 🎨 Card background based on weather condition
  function getCardBg() {
    switch (weather.toLowerCase()) {
      case "clear":
        return "bg-yellow-200"; // ☀️ Sunny
      case "clouds":
        return "bg-gray-300"; // ☁️ Cloudy
      case "rain":
        return "bg-blue-200"; // 🌧️ Rainy
      case "snow":
        return "bg-blue-100"; // ❄️ Snow
      case "thunderstorm":
        return "bg-purple-200"; // ⛈️ Thunder
      case "drizzle":
        return "bg-cyan-200"; // 🌦️ Drizzle
      default:
        return ""; // 🌍 Default
    }
  }

  return (
    <div className="min-h-screen flex justify-center  relative">
      <img src="https://wallpapers.com/images/hd/bad-weather-meadow-landscape-mah0cuqoos27pbyl.jpg" alt="Weather image"/>
      <div
        className={`absolute top-72 p-10 border border-gray-700 rounded-lg shadow-xl w-full max-w-md transition-colors duration-500 ${getCardBg()}`}
      >
        <h1 className="text-3xl font-bold text-purple-800 text-center">Weather Report🌦️</h1>
        <p className="mt-1 font-semibold ">
          I can give you a weather report about your city!
        </p>

        <input
          type="text"
          placeholder="Enter city name"
          className="mt-3 p-2 rounded-md w-full border"
          value={city}
          onChange={handleCity}
        />
        <button
          className={`mt-3 p-2 text-white rounded-md w-full transition flex justify-center items-center ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
          onClick={getWeather}
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center space-x-2">
              <div
                className={`w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin`}
              ></div>
              <span>Fetching...</span>
            </div>
          ) : (
            "Get Report"
          )}
        </button>

        {error && <p className="mt-3 text-red-700 font-semibold">{error}</p>}

        {loading && (
          <div className="mt-3 flex justify-center">
            <div
              className={`w-10 h-10 border-4 ${getSpinnerColor()} border-t-transparent rounded-full animate-spin`}
            ></div>
          </div>
        )}

        <div className="font-bold mt-4 space-y-2">
          {weather && <h1>Weather: {weather}</h1>}
          {temp && <p>Temperature: {temp}°C</p>}
          {desc && <p>Description: {desc}</p>}
        </div>
      </div>
    </div>
  );
};

export default Weather;
