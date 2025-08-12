import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Weather = () => {
  const [city, setCity] = useState('London');
  const [weatherData, setWeatherData] = useState(null);
  const [weatherType, setWeatherType] = useState('Clear');

  const search = (cityName) => {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${import.meta.env.VITE_APP_ID}&units=metric`;

    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        if (data.cod === 200) {
          setWeatherData({
            name: data.name,
            temperature: Math.round(data.main.temp),
            humidity: data.main.humidity,
            windSpeed: data.wind.speed,
            icon: data.weather[0].icon,
            description: data.weather[0].main,
          });
          setWeatherType(data.weather[0].main);
        } else {
          setWeatherData(null);
          setWeatherType('Clear');
        }
      })
      .catch((error) => {
        console.error('Weather fetch error:', error);
      });
  };

  useEffect(() => {
    search(city);
  }, []);

  const handleSearch = () => {
    if (city.trim() !== '') {
      search(city);
    }
  };

  const getBackgroundStyle = (type) => {
    switch (type) {
      case 'Clear':
        return { background: 'linear-gradient(135deg, #FFD700, #FFA500)', color: '#fff' };
      case 'Clouds':
        return { background: 'linear-gradient(135deg, #90A4AE, #607D8B)', color: '#fff' };
      case 'Rain':
        return { background: 'linear-gradient(135deg, #4A90E2, #357ABD)', color: '#fff' };
      case 'Thunderstorm':
        return { background: 'linear-gradient(135deg, #3E3E3E, #000)', color: '#fff' };
      case 'Snow':
        return { background: 'linear-gradient(135deg, #E0F7FA, #B2EBF2)', color: '#000' };
      case 'Mist':
      case 'Fog':
        return { background: 'linear-gradient(135deg, #cfd8dc, #b0bec5)', color: '#000' };
      default:
        return { background: 'linear-gradient(135deg, #2196F3, #1976D2)', color: '#fff' };
    }
  };

  return (
    <div
      className="min-vh-100 w-100 d-flex align-items-center justify-content-center px-3"
      style={getBackgroundStyle(weatherType)}
    >
      <div
        className="card w-50 text-center shadow-lg rounded-4 p-4"
        style={{
          background: 'rgba(0, 0, 0, 0.4)',
          color: 'inherit',
          maxWidth: '1000px',
          width: '100%',
          margin: '0 auto',
        }}
      >
        <div className="input-group mb-4">
          <input
            type="text"
            className="form-control rounded-start-pill"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button className="btn btn-light rounded-end-pill" onClick={handleSearch}>
            🔍
          </button>
        </div>

        {weatherData ? (
          <>
            <div className="d-flex justify-content-center mb-3">
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.icon}@4x.png`}
                alt="weather icon"
                style={{ width: '120px', height: '120px' }}
              />
            </div>
            <h1 className="display-3">{weatherData.temperature}°C</h1>
            <h4 className="mb-4">{weatherData.name}</h4>
            <div className="row text-center">
              <div className="col-6 d-flex align-items-center justify-content-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 0C8 0 3 5.5 3 9.5A5 5 0 0 0 13 9.5C13 5.5 8 0 8 0zM8 15A6.5 6.5 0 0 1 1.5 8C1.5 5.42 3.91 2 8 2s6.5 3.42 6.5 6A6.5 6.5 0 0 1 8 15z" />
                </svg>
                <div>
                  <p className="mb-1 fw-bold">Humidity</p>
                  <p>{weatherData.humidity}%</p>
                </div>
              </div>

              <div className="col-6 d-flex align-items-center justify-content-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M4 8a.5.5 0 0 1 .5.5v.5a.5.5 0 0 1-1 0v-.5A.5.5 0 0 1 4 8zm2-1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 6 7zm3-2a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3A.5.5 0 0 1 9 5zM12 8a.5.5 0 0 1 .5.5v.5a.5.5 0 0 1-1 0v-.5a.5.5 0 0 1 .5-.5z" />
                </svg>
                <div>
                  <p className="mb-1 fw-bold">Wind Speed</p>
                  <p>{weatherData.windSpeed} km/h</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="text-warning mt-3">City not found.</p>
        )}
      </div>
    </div>
  );
};

export default Weather;
