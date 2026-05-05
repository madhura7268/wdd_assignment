import { useState } from "react";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const getWeather = () => {

    if (city === "") return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8845a3d2a78702502dd0d3ba68be6f77&units=metric`)
      .then(res => res.json())
      .then(data => {

        if (data.cod !== 200) {
          alert(data.message);
          return;
        }

        setWeather(data);
      });
  };

  return (
    <div className="app">

      <div className="container">

        <h1>Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") getWeather();
            }}
          />

          <button onClick={getWeather}>Search</button>
        </div>

        {weather && (
          <div className="weather">

            <h2>{weather.name}</h2>

            <p>🌡 Temperature: {weather.main.temp} °C</p>

            <p>🌤 Condition: {weather.weather[0].main}</p>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;