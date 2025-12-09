const axios = require('axios');

class WeatherService {
  constructor() {
    this.baseUrl = process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5';
    this.apiKey = process.env.WEATHER_API_KEY;
    this.timeout = 10000;
  }

  async getCurrentWeather(city = 'London', units = 'metric') {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'Weather API key not configured'
      };
    }

    try {
      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          q: city,
          units: units,
          appid: this.apiKey
        },
        timeout: this.timeout
      });

      const data = response.data;
      return {
        success: true,
        data: {
          location: {
            city: data.name,
            country: data.sys.country,
            coordinates: {
              latitude: data.coord.lat,
              longitude: data.coord.lon
            }
          },
          current: {
            temperature: data.main.temp,
            feelsLike: data.main.feels_like,
            tempMin: data.main.temp_min,
            tempMax: data.main.temp_max,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            seaLevel: data.main.sea_level,
            groundLevel: data.main.grnd_level
          },
          wind: {
            speed: data.wind.speed,
            degree: data.wind.deg,
            gust: data.wind.gust || 0
          },
          clouds: {
            percentage: data.clouds.all
          },
          weather: {
            main: data.weather[0].main,
            description: data.weather[0].description,
            icon: data.weather[0].icon
          },
          visibility: data.visibility,
            sunrise: new Date(data.sys.sunrise * 1000),
            sunset: new Date(data.sys.sunset * 1000),
            lastUpdate: new Date(data.dt * 1000)
          }
        };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        details: error.response?.data || null
      };
    }
  }

  async getWeatherForecast(city = 'London', units = 'metric') {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'Weather API key not configured'
      };
    }

    try {
      const response = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          q: city,
          units: units,
          appid: this.apiKey,
          cnt: 40 // 5 day forecast
        },
        timeout: this.timeout
      });

      return {
        success: true,
        data: {
          city: response.data.city.name,
          country: response.data.city.country,
          forecasts: response.data.list.slice(0, 8).map(forecast => ({
            dateTime: new Date(forecast.dt * 1000),
            temperature: forecast.main.temp,
            humidity: forecast.main.humidity,
            description: forecast.weather[0].description,
            windSpeed: forecast.wind.speed
          }))
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  async getMultipleCitiesWeather(cities = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney']) {
    if (!this.apiKey) {
      return {
        success: false,
        error: 'Weather API key not configured'
      };
    }

    try {
      const requests = cities.map(city =>
        this.getCurrentWeather(city)
      );
      
      const results = await Promise.allSettled(requests);
      
      const weatherData = results
        .filter(r => r.status === 'fulfilled' && r.value.success)
        .map(r => r.value.data);

      return {
        success: true,
        data: weatherData,
        successCount: weatherData.length,
        totalCount: cities.length
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}

module.exports = new WeatherService();
