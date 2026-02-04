import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelsLike: 26,
    humidity: 83,
    temp: 25.25,
    tempMax: 25.25,
    tempMin: 25.25,
    weather: "overcast clouds",
  });

  let updateInfo = (newInfo)=>{
    setWeatherInfo(newInfo);
  };

  return (
    <div style={{
      textAlign:"center",
      backgroundImage:"url('/wal2.jpg')",
      backgroundSize:"cover",
      backgroundRepeat:"no-repeat",
      minHeight:"80vh",
      padding:"10px"}}>
      <h2>Weather App</h2>
      <SearchBox updateInfo={updateInfo} />
      <InfoBox info={weatherInfo} />
    </div>
  );
}