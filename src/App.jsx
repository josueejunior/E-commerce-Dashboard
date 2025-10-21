import { useState, useEffect } from 'react'
import WeatherStats from './components/WeatherStats'
import TemperatureChart from './components/TemperatureChart'
import ForecastChart from './components/ForecastChart'
import WeatherMap from './components/WeatherMap'
import { getWeatherData, getForecastData } from './services/weatherService'
import './App.css'

function App() {
    const [weatherData, setWeatherData] = useState(null)
    const [forecastData, setForecastData] = useState(null)
    const [city, setCity] = useState('São Paulo')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadWeatherData(city)
    }, [])

    const loadWeatherData = async (cityName) => {
        setLoading(true)
        try {
            const weather = await getWeatherData(cityName)
            const forecast = await getForecastData(cityName)
            setWeatherData(weather)
            setForecastData(forecast)
        } catch (error) {
            console.error('Error loading weather data:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        const searchCity = e.target.city.value
        if (searchCity.trim()) {
            setCity(searchCity)
            loadWeatherData(searchCity)
        }
    }

    return (
        <div className="app">
            <header className="header">
                <div className="header-content">
                    <h1 className="title">Weather Dashboard</h1>
                    <form className="search-form" onSubmit={handleSearch}>
                        <input
                            type="text"
                            name="city"
                            placeholder="Buscar cidade..."
                            className="search-input"
                            defaultValue={city}
                        />
                        <button type="submit" className="search-button">
                            Buscar
                        </button>
                    </form>
                </div>
            </header>

            <main className="main-content">
                {loading ? (
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Carregando dados meteorológicos...</p>
                    </div>
                ) : (
                    <>
                        <div className="grid-container">
                            <div className="grid-item stats-card">
                                <WeatherStats data={weatherData} />
                            </div>

                            <div className="grid-item map-card">
                                <WeatherMap data={weatherData} />
                            </div>

                            <div className="grid-item chart-card">
                                <h3 className="card-title">Temperatura - 7 Dias</h3>
                                <TemperatureChart data={forecastData} />
                            </div>

                            <div className="grid-item chart-card">
                                <h3 className="card-title">Previsão Semanal</h3>
                                <ForecastChart data={forecastData} />
                            </div>
                        </div>
                    </>
                )}
            </main>

            <footer className="footer">
                <p>Weather Dashboard © 2025 | Dados meteorológicos simulados</p>
            </footer>
        </div>
    )
}

export default App

