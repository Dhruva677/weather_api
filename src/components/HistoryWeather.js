import React, { useEffect, useState } from "react";

const API_KEY = "34508dd26b7b49da9e4170444261702";

function HistoryWeather({ city }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const date = "2024-02-01"; // example past date
    fetch(
      `https://api.weatherapi.com/v1/history.json?key=${API_KEY}&q=${city}&dt=${date}`
    )
      .then((res) => res.json())
      .then((d) => setData(d));
  }, [city]);

  if (!data || !data.forecast) return null;

  const day = data.forecast.forecastday[0].day;

  return (
    <div className="card glass">
      <h2>Historical</h2>
      <p>{city} (Past Data)</p>
      <h1>{day.avgtemp_c}°C</h1>
      <p>{day.condition.text}</p>
    </div>
  );
}

export default HistoryWeather;
