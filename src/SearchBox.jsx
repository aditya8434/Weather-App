import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import SearchIcon from '@mui/icons-material/Search';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import "./SearchBox.css"
import { useState } from "react";

export default function SearchBox({ updateWeatherInfo, onLoading }) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    let [isSearching, setIsSearching] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather"
    const API_KEY = "c75648314987d684b0882a383c3ea194";

    let getWeatherInfo = async () => {
        try{
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            city: city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            pressure: jsonResponse.main.pressure,
            weather: jsonResponse.weather[0].description,
        };
        console.log(result);
        return result;
        }catch(err){
            throw err;
        }
    }


    let handleChange = (event) => {
        setCity(event.target.value);
        setError(false);
    }

    let handleSubmit = async (event) => {
        try{
            event.preventDefault();
            setIsSearching(true);
            onLoading(true);
            
            let newInfo = await getWeatherInfo();
            updateWeatherInfo(newInfo);
            setCity("");
            setError(false);
        } catch(err){
            setError(true);
        } finally {
            setIsSearching(false);
            onLoading(false);
        }
    }
  return (
    <div className="SearchBox glass-strong">
      <div className="search-header">
        <LocationOnIcon sx={{ fontSize: 28, color: 'blue' }} />
        <h3 className="search-title">Search Weather</h3>
      </div>
      
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="input-container">
          <TextField 
            id="city" 
            label="ENTER&nbsp;CITY&nbsp;NAME" 
            variant="outlined" 
            value={city} 
            onChange={handleChange} 
            required
            className="search-input"
            InputProps={{
              startAdornment: <SearchIcon sx={{ color: 'rgba(255, 255, 255, 0.6)', mr: 1 }} />
            }}
          />
        </div>
        
        <Button 
          variant="contained" 
          type="submit" 
          className="search-button"
          disabled={isSearching}
          startIcon={isSearching ? null : <SearchIcon />}
        >
          {isSearching ? 'Searching...' : 'Get Weather'}
        </Button>
      </form>
      
      {error && (
        <div className="error-message">
          <p>❌ Location not found. Please try again.</p>
        </div>
      )}
    </div>
  );
}
