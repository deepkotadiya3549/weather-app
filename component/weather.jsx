import React, { useEffect, useState } from "react";
import "./Weather.css";

import searchIcon from "../assets/search-interface-symbol.png";
import sunIcon from "../assets/sun.png";
import cloudIcon from "../assets/cloudy.png";
import drizzleIcon from "../assets/weather.png";
import rainIcon from "../assets/weather (2).png";
import snowIcon from "../assets/snow.png";
import windIcon from "../assets/windy (1).png";
import humidityIcon from "../assets/weather (1).png";

const Weather = () => {
  const [city, setCity] = useState("lathi");
  const [data, setData] = useState(null);
  const [weatherIcon, setWeatherIcon] = useState(sunIcon);

  const fetchWeather = () => {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=109619a285fc9f00b77e008df9c8af44`
    )
      .then((res) => res.json())
      .then((result) => {
        if (result.cod !== 200) {
          alert("City not found");
          return;
        }

        const condition = result.weather[0].main;

        if (condition === "Clear") setWeatherIcon(sunIcon);
        else if (condition === "Clouds") setWeatherIcon(cloudIcon);
        else if (condition === "Rain") setWeatherIcon(rainIcon);
        else if (condition === "Drizzle") setWeatherIcon(drizzleIcon);
        else if (condition === "Snow") setWeatherIcon(snowIcon);
        else setWeatherIcon(sunIcon);

        setData(result);
      });
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="app">
      <div className="card">

        <div className="search">
          <input
            type="text"
            placeholder="Search"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
          />
          <div className="search-btn" onClick={fetchWeather}>
            <img src={searchIcon} alt="search" />
          </div>
        </div>

        {data && (
          <>
            <div className="icon-wrap">
              <img src={weatherIcon} className="weather-icon" alt="weather" />
            </div>

            <div className="temp">{Math.floor(data.main.temp)}°C</div>
            <div className="city">{data.name}</div>

            <div className="bottom">
              <div className="box">
                <img src={humidityIcon} alt="" />
                <div>
                  <div className="value">{data.main.humidity}%</div>
                  <div className="label">Humidity</div>
                </div>
              </div>

              <div className="box">
                <img src={windIcon} alt="" />
                <div>
                  <div className="value">{data.wind.speed} km/h</div>
                  <div className="label">Wind Speed</div>
                </div>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Weather;
