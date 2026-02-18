import React, { useEffect, useState } from "react";

const API_KEY = "34508dd26b7b49da9e4170444261702";

function CurrentWeather({ city }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`
    )
      .then((res) => res.json())
      .then((d) => setData(d));
  }, [city]);

  if (!data || !data.current) return null;

  return (
    <div className="card glass">
      <h2>Current</h2>
      <h3>{data.location.name}</h3>
      <img src={data.current.condition.icon} alt="" />
      <h1>{data.current.temp_c}°C</h1>
      <p>{data.current.condition.text}</p>
    </div>
  );
}

export default CurrentWeather;
