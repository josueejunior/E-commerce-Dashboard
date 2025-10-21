import './WeatherStats.css'

const WeatherStats = ({ data }) => {
    if (!data) return <div>Carregando...</div>;

    const getUVLevel = (index) => {
        if (index <= 2) return { level: 'Baixo', color: '#48bb78' };
        if (index <= 5) return { level: 'Moderado', color: '#ed8936' };
        if (index <= 7) return { level: 'Alto', color: '#f56565' };
        return { level: 'Muito Alto', color: '#c53030' };
    };

    const uvInfo = getUVLevel(data.uvIndex);

    return (
        <div className="weather-stats">
            <div className="current-weather">
                <div className="weather-icon">{data.conditionIcon}</div>
                <div className="weather-main">
                    <div className="temperature-display">
                        <span className="temp-value">{Math.round(data.temperature)}</span>
                        <span className="temp-unit">°C</span>
                    </div>
                    <div className="weather-condition">{data.condition}</div>
                    <div className="weather-description">{data.description}</div>
                </div>
            </div>

            <div className="location-info">
                <div className="location-icon">📍</div>
                <div className="location-text">
                    <div className="city-name">{data.city}</div>
                    <div className="country-name">{data.country}</div>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-item">
                    <div className="stat-icon">🌡️</div>
                    <div className="stat-content">
                        <div className="stat-label">Sensação</div>
                        <div className="stat-value">{Math.round(data.feelsLike)}°C</div>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon">💧</div>
                    <div className="stat-content">
                        <div className="stat-label">Umidade</div>
                        <div className="stat-value">{data.humidity}%</div>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon">💨</div>
                    <div className="stat-content">
                        <div className="stat-label">Vento</div>
                        <div className="stat-value">{data.windSpeed} km/h</div>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon">🔽</div>
                    <div className="stat-content">
                        <div className="stat-label">Pressão</div>
                        <div className="stat-value">{data.pressure} hPa</div>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon">👁️</div>
                    <div className="stat-content">
                        <div className="stat-label">Visibilidade</div>
                        <div className="stat-value">{data.visibility} km</div>
                    </div>
                </div>

                <div className="stat-item">
                    <div className="stat-icon">☀️</div>
                    <div className="stat-content">
                        <div className="stat-label">Índice UV</div>
                        <div className="stat-value" style={{ color: uvInfo.color }}>
                            {data.uvIndex} - {uvInfo.level}
                        </div>
                    </div>
                </div>
            </div>

            <div className="sun-times">
                <div className="sun-time">
                    <div className="sun-icon">🌅</div>
                    <div className="sun-content">
                        <div className="sun-label">Nascer do Sol</div>
                        <div className="sun-value">{data.sunrise}</div>
                    </div>
                </div>
                <div className="sun-time">
                    <div className="sun-icon">🌇</div>
                    <div className="sun-content">
                        <div className="sun-label">Pôr do Sol</div>
                        <div className="sun-value">{data.sunset}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeatherStats;

