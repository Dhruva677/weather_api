import React, { useEffect, useState } from "react";

const API_KEY = "34508dd26b7b49da9e4170444261702";

function MarineWeather({ city }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.weatherapi.com/v1/marine.json?key=${API_KEY}&q=${city}&days=1`
    )
      .then((res) => res.json())
      .then((d) => setData(d));
  }, [city]);

  if (!data || !data.forecast) return null;

  const hour = data.forecast.forecastday[0].hour[0];

  return (
    <div className="card glass">
      <h2>Marine</h2>
      <p>Wave: {hour.sig_ht_mt} m</p>
      <p>Water Temp: {hour.water_temp_c}°C</p>
      <p>Wind: {hour.wind_kph} km/h</p>
    </div>
  );
}

export default MarineWeather;
