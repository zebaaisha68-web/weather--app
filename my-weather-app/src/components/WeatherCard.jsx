function WeatherCard({ weather }) {
  return (
    <div className="card">
      <h2 className="city">{weather.name}</h2>
      <p className="description">{weather.weather[0].description}</p>
      <p className="temp">{weather.main.temp}°C</p>
      <div className="details">
        <p>💧 Humidity: {weather.main.humidity}%</p>
        <p>🌬 Wind: {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
}

export default WeatherCard;
