import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    let updateWeatherInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    let handleLoading = (loading) => {
        setIsLoading(loading);
    }

    return (
        <div className="weather-app">
            {/* Professional Header */}
            <header className="app-header glass-strong">
                <div className="header-content">
                    <div className="logo-container">
                        <div className="logo-icon">
                            <CloudQueueIcon sx={{ fontSize: 40, color: 'blue' }} />
                        </div>
                        <div className="logo-text">
                            <h1 className="app-title">WeatherCast</h1>
                            <p className="app-subtitle">Professional Weather Dashboard</p>
                        </div>
                    </div>
                    <div className="header-decoration">
                        <WbSunnyIcon sx={{ fontSize: 24, color: 'rgba(255, 255, 255, 0.3)' }} />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="app-main">
                <SearchBox updateWeatherInfo={updateWeatherInfo} onLoading={handleLoading} />
                {isLoading && (
                    <div className="loading-container">
                        <div className="loading-spinner"></div>
                        <p className="loading-text">Fetching weather data...</p>
                    </div>
                )}
                <InfoBox info={weatherInfo} />
            </main>
        </div>
    )
}