// Mock weather service - simulates API calls with realistic data
// In production, replace with real API calls to OpenWeatherMap or similar

const cities = {
    'São Paulo': { lat: -23.5505, lon: -46.6333, temp: 24 },
    'Rio de Janeiro': { lat: -22.9068, lon: -43.1729, temp: 28 },
    'Brasília': { lat: -15.7939, lon: -47.8828, temp: 26 },
    'Salvador': { lat: -12.9714, lon: -38.5014, temp: 29 },
    'Fortaleza': { lat: -3.7172, lon: -38.5433, temp: 30 },
    'Belo Horizonte': { lat: -19.9167, lon: -43.9345, temp: 25 },
    'Manaus': { lat: -3.1190, lon: -60.0217, temp: 31 },
    'Curitiba': { lat: -25.4284, lon: -49.2733, temp: 20 },
    'Recife': { lat: -8.0476, lon: -34.8770, temp: 28 },
    'Porto Alegre': { lat: -30.0346, lon: -51.2177, temp: 22 },
};

const weatherConditions = [
    { id: 1, name: 'Ensolarado', icon: '☀️', description: 'Céu limpo' },
    { id: 2, name: 'Parcialmente Nublado', icon: '⛅', description: 'Algumas nuvens' },
    { id: 3, name: 'Nublado', icon: '☁️', description: 'Céu nublado' },
    { id: 4, name: 'Chuvoso', icon: '🌧️', description: 'Chuva leve' },
    { id: 5, name: 'Tempestade', icon: '⛈️', description: 'Tempestade' },
];

const getRandomCondition = () => {
    return weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
};

const getCityData = (cityName) => {
    const normalizedCity = Object.keys(cities).find(
        city => city.toLowerCase() === cityName.toLowerCase()
    );

    if (normalizedCity) {
        return { name: normalizedCity, ...cities[normalizedCity] };
    }

    // Default city if not found
    return { name: cityName, lat: -23.5505, lon: -46.6333, temp: 24 };
};

export const getWeatherData = async (city) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const cityData = getCityData(city);
    const condition = getRandomCondition();

    return {
        city: cityData.name,
        country: 'BR',
        temperature: cityData.temp + Math.floor(Math.random() * 5 - 2),
        feelsLike: cityData.temp + Math.floor(Math.random() * 3 - 1),
        condition: condition.name,
        conditionIcon: condition.icon,
        description: condition.description,
        humidity: 50 + Math.floor(Math.random() * 40),
        windSpeed: 5 + Math.floor(Math.random() * 15),
        pressure: 1010 + Math.floor(Math.random() * 20),
        visibility: 8 + Math.floor(Math.random() * 2),
        uvIndex: Math.floor(Math.random() * 11),
        sunrise: '06:15',
        sunset: '18:45',
        coordinates: {
            lat: cityData.lat,
            lon: cityData.lon
        }
    };
};

export const getForecastData = async (city) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const cityData = getCityData(city);
    const baseTemp = cityData.temp;

    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const today = new Date();

    const forecast = [];

    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        const dayTemp = baseTemp + Math.floor(Math.random() * 8 - 4);
        const condition = getRandomCondition();

        forecast.push({
            date: date.toISOString().split('T')[0],
            day: days[date.getDay()],
            tempMax: dayTemp + Math.floor(Math.random() * 5 + 2),
            tempMin: dayTemp - Math.floor(Math.random() * 5 + 2),
            temp: dayTemp,
            condition: condition.name,
            conditionIcon: condition.icon,
            description: condition.description,
            humidity: 40 + Math.floor(Math.random() * 50),
            windSpeed: 3 + Math.floor(Math.random() * 20),
            precipitation: Math.floor(Math.random() * 100),
            uvIndex: Math.floor(Math.random() * 11)
        });
    }

    return forecast;
};

export const getHourlyData = async (city) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    const cityData = getCityData(city);
    const baseTemp = cityData.temp;

    const hourly = [];

    for (let i = 0; i < 24; i++) {
        const hour = i.toString().padStart(2, '0') + ':00';
        const temp = baseTemp + Math.sin(i / 24 * Math.PI * 2) * 5 + Math.random() * 3 - 1.5;

        hourly.push({
            hour,
            temp: Math.round(temp),
            humidity: 40 + Math.floor(Math.random() * 40),
            windSpeed: 5 + Math.floor(Math.random() * 10)
        });
    }

    return hourly;
};

