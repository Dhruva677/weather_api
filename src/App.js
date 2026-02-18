import React, { useState } from "react";
import "./App.css";
import CurrentWeather from "./components/CurrentWeather";
import HistoryWeather from "./components/HistoryWeather";
import MarineWeather from "./components/MarineWeather";

function App() {
  const [city, setCity] = useState("Bangalore");

  return (
    <div className="app">
      <h1 className="title">Weather Dashboard</h1>

      <div className="search glass">
        <input
          type="text"
          placeholder="Enter city"
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <div className="grid">
        <CurrentWeather city={city} />
        <HistoryWeather city={city} />
        <MarineWeather city={city} />
      </div>
    </div>
  );
}

export default App;
