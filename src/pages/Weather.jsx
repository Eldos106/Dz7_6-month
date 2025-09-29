import { useEffect, useState } from "react";
import { Card, Spin } from "antd";

export default function Weather() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=42.87&longitude=74.59&current_weather=true"
    )
      .then((res) => res.json())
      .then((data) => setWeather(data.current_weather))
      .catch(() => setWeather({ temperature: "-", windspeed: "-" }));
  }, []);

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 50 }}>
      {weather ? (
        <Card title="Weather in Bishkek" style={{ width: 400 }}>
          <p><b>Temperature:</b> {weather.temperature} °C</p>
          <p><b>Windspeed:</b> {weather.windspeed} km/h</p>
        </Card>
      ) : (
        <Spin size="large" />
      )}
    </div>
  );
}
