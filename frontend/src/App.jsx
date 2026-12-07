import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [city, setCity] = useState("")
  const [input, setInput] = useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)

  const getWeatherIcon = (code) => {
  if (code === 0) return "fa-sun"
  if (code <= 2) return "fa-cloud-sun"
  if (code === 3) return "fa-cloud"
  if (code <= 48) return "fa-smog"
  if (code <= 57) return "fa-cloud-rain"
  if (code <= 67) return "fa-cloud-showers-heavy"
  if (code <= 77) return "fa-snowflake"
  if (code <= 82) return "fa-cloud-sun-rain"
  if (code <= 86) return "fa-snowflake"
  if (code <= 99) return "fa-cloud-bolt"

  return "fa-cloud"
  }

  const getWeatherCondition = (code) => {
  if (code === 0) return "Clear sky"
  if (code === 1) return "Mainly clear"
  if (code === 2) return "Partly cloudy"
  if (code === 3) return "Overcast"
  if (code <= 48) return "Fog"
  if (code <= 57) return "Drizzle"
  if (code <= 67) return "Rain"
  if (code <= 77) return "Snow"
  if (code <= 82) return "Rain showers"
  if (code <= 86) return "Snow showers"
  if (code <= 99) return "Thunderstorm"

  return "Unknown"
  }

  useEffect(() => {
   
    const fetchWeather = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/weather?city=${city}`)
      const data = await response.json()
      setWeather(data)
      
    } catch (error) {
      console.error("Error fetching weather data:", error)
    }
    finally {
      setLoading(false)
    }
  }

  if (city) {
    fetchWeather()
    setLoading(true)
  }
}, [city]);

return (
  <>
    <div className="city">
      <h1>WeatherNow</h1>

      <input
        type="text"
        placeholder="Enter city..."
        spellCheck="false"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={() => setCity(input)}>
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
    </div>

    {loading ? (
      <p className="loading">Loading...</p>
    ) : weather ? (
      <div className="weather-row">
      <div className="weather-card">
        <div className="card-header">
          <div>
            <h2>{city}</h2>
            <i className={`fa-solid ${getWeatherIcon(weather.current.weather_code)}`}></i>
          </div>
        </div>

        <div className="temperature">
          <div className="weather-sub">
            <h1>{weather.current.temperature_2m}°C</h1>
          </div>
        </div>

        <hr />

        <div className="weather-details">
          <div className="detail">
            <i className="fa-solid fa-droplet"></i>
            <div>
              <p>Humidity</p>
              <p>{weather.current.relative_humidity_2m}%</p>
            </div>
          </div>

          <div className="detail">
            <i className="fa-solid fa-wind"></i>
            <div>
              <p>Wind speed</p>
              <p>{weather.current.wind_speed_10m} km/h</p>
            </div>
          </div>

          <div className="detail">
            <i className="fa-solid fa-temperature-half"></i>
            <div>
              <p>Feels like</p>
              <p>{weather.current.apparent_temperature}°C</p>
            </div>
          </div>

          <div className="detail">
            <i className="fa-solid fa-sun"></i>
            <div>
              <p>UV index</p>
              <p>{weather.daily.uv_index_max[0]}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="forecast">
        {weather && weather.daily.time.map((day,index) => (
          <div className="weather-card" key={day}>
            <h3>{day}</h3>
            <h2>{new Date(day).toLocaleDateString("en-US", { weekday: "short" })}</h2>
            <i className={`fa-solid ${getWeatherIcon(weather.daily.weather_code[index])}`}></i>
            <p>{getWeatherCondition(weather.daily.weather_code[index])}</p>
            <p>Max: {weather.daily.temperature_2m_max[index]}°C</p>
            <p>Min: {weather.daily.temperature_2m_min[index]}°C</p>
            <p>Chance of Rain: {weather.daily.precipitation_probability_max[index]}%</p>
          </div>
        ))}
      </div>
    </div>
    ) : (
      <p className="start">Select a city</p>
    )}
  </>
)
}
export default App