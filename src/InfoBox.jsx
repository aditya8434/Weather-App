import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import CloudIcon from '@mui/icons-material/Cloud';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import CompressIcon from '@mui/icons-material/Compress';
import AirIcon from '@mui/icons-material/Air';

export default function InfoBox({ info }) {
  if (!info.city) {
    return null;
  }

  const getWeatherIcon = () => {
    if (info.humidity > 90) return <ThunderstormIcon className="weather-icon rain" />;
    if (info.temp > 25) return <WbSunnyIcon className="weather-icon sunny" />;
    if (info.temp < 10) return <AcUnitIcon className="weather-icon cold" />;
    return <CloudIcon className="weather-icon cloudy" />;
  };

  const getWeatherDescription = () => {
    if (info.humidity > 90) return "Rainy";
    if (info.temp > 25) return "Sunny";
    if (info.temp < 10) return "Cold";
    return "Cloudy";
  };

  const getTemperatureColor = () => {
    if (info.temp > 30) return "#ff0000";        // Greater than 30
    if (info.temp >= 25 && info.temp <= 30) return "#ff6b6b"; // Between 25 and 30
    if (info.temp < 10) return "#4facfe";        // Less than 10
    return "#fecdc4";                            // Everything else
  };

  return (
    <div className="InfoBox">
      <div className="weather-card glass-strong">
        {/* Weather Header */}
        <div className="weather-header">
          <div className="location-info">
            <Typography variant="h4" className="city-name">
              {info.city}
            </Typography>
            <Typography variant="body1" className="weather-desc">
              {getWeatherDescription()}
            </Typography>
          </div>
          <div className="weather-icon-container">
            {getWeatherIcon()}
          </div>
        </div>

        {/* Main Temperature */}
        <div className="main-temp">
          <Typography variant="h2" className="temperature" style={{ color: getTemperatureColor() }}>
            {Math.round(info.temp)}°C
          </Typography>
          <Typography variant="body1" className="feels-like">
            Feels like {Math.round(info.feelsLike)}°C
          </Typography>
        </div>

        {/* Weather Details Grid */}
        <div className="weather-details">
          <div className="detail-item">
            <div className="detail-icon">
              <ThermostatIcon />
            </div>
            <div className="detail-content">
              <Typography variant="body2" className="detail-label">Min/Max</Typography>
              <Typography variant="h6" className="detail-value">
                {Math.round(info.tempMin)}° / {Math.round(info.tempMax)}°
              </Typography>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <WaterDropIcon />
            </div>
            <div className="detail-content">
              <Typography variant="body2" className="detail-label">Humidity</Typography>
              <Typography variant="h6" className="detail-value">
                {info.humidity}%
              </Typography>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <CompressIcon />
            </div>
            <div className="detail-content">
              <Typography variant="body2" className="detail-label">Pressure</Typography>
              <Typography variant="h6" className="detail-value">
                {info.pressure} hPa
              </Typography>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <AirIcon />
            </div>
            <div className="detail-content">
              <Typography variant="body2" className="detail-label">Condition</Typography>
              <Typography variant="h6" className="detail-value">
                {info.weather}
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
