import { useState } from "react";
import "./App.css";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [weather, setWeather] = useState(null);

  const API_KEY = "17d63ce73e131699b58dbb4bfe8a95b4"; // Replace with your OpenWeather API key

  const getWeather = async (city) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        alert("City not found!");
      }
    } catch (error) {
      console.error(error);
      alert("Error fetching weather");
    }
  };

  return (
    <div className="container">
      <h1 className="title">🌤 Weather App</h1>
      <SearchBox onSearch={getWeather} />
      {weather && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;

