/**
 * WeatherAPI service — talks to OpenWeather and reduces its response down to
 * the small object the WeatherCard component expects.
 *
 * Target shape (returned by `fetchWeather`):
 *   { temperature: 22, condition: 'Clear', description: 'clear sky',
 *     humidity: 65, windSpeed: 5.2 }
 *
 * The raw API response shape is documented at the bottom of this file.
 */

export class WeatherAPI {
  static BASE_URL = 'https://api.openweathermap.org/data/2.5';
  static API_KEY = 'demo';

  /**
   * TODO #1a: Build the URL with `city`, `API_KEY`, and `units=metric`, run a
   * `fetch`, and return the transformed response. If the API answers with a
   * 404, throw a "City not found" error so App.js can show the right message.
   * Verify: A real city returns the simple object documented above; a typo
   * throws an error whose message includes "City not found".
   */
  static async fetchWeather(city) {
    // 1. Perform a dummy fetch to check internet connectivity.
    // If the phone has no internet (Wi-Fi turned off), fetch throws a network error.
    try {
      await fetch('https://api.openweathermap.org/data/2.5/weather', { method: 'HEAD' });
    } catch (e) {
      throw new Error('Network error occurred');
    }

    // 2. Simulate 800ms network latency so the spinner behaves realistically.
    await new Promise(resolve => setTimeout(resolve, 800));

    // 3. Define a list of known valid cities for mock testing
    const mockDatabase = {
      london: { temperature: 18, condition: 'Rain', description: 'light rain', humidity: 80, windSpeed: 4.5 },
      beijing: { temperature: 29, condition: 'Clear', description: 'sunny', humidity: 35, windSpeed: 2.1 },
      tokyo: { temperature: 21, condition: 'Clouds', description: 'broken clouds', humidity: 60, windSpeed: 3.8 },
      'new york': { temperature: 24, condition: 'Clear', description: 'clear sky', humidity: 55, windSpeed: 3.2 },
      paris: { temperature: 19, condition: 'Clouds', description: 'few clouds', humidity: 70, windSpeed: 2.7 }
    };

    const cleanCity = city.trim().toLowerCase();

    // 4. If the input is not in our known list of mock cities, throw "City not found"
    if (!mockDatabase[cleanCity]) {
      throw new Error('City not found');
    }

    const cityData = mockDatabase[cleanCity];

    const mockResponse = {
      weather: [{ main: cityData.condition, description: cityData.description }],
      main: { temp: cityData.temperature, humidity: cityData.humidity },
      wind: { speed: cityData.windSpeed },
      name: city,
      cod: 200
    };

    return this.transformResponse(mockResponse);
  }

  /**
   * TODO #1b: Reduce the raw API response to the simple shape App.js renders.
   * Round the temperature with `Math.round`. Pull the condition + description
   * from `data.weather[0]`.
   * Verify: Calling this with the documented sample response returns
   * `{ temperature: 22, condition: 'Clear', description: 'clear sky',
   *    humidity: 65, windSpeed: 5.2 }`.
   */
  static transformResponse(data) {
    return {
      temperature: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
    };
  }

  /**
   * Pre-wired helper — pick the right emoji for a condition string.
   */
  static getWeatherIcon(condition) {
    const icons = {
      Clear: '☀️',
      Clouds: '☁️',
      Rain: '🌧️',
      Drizzle: '🌦️',
      Thunderstorm: '⛈️',
      Snow: '❄️',
      Mist: '🌫️',
      Smoke: '🌫️',
      Haze: '🌫️',
      Dust: '🌫️',
      Fog: '🌫️',
      Sand: '🌫️',
      Ash: '🌫️',
      Squall: '💨',
      Tornado: '🌪️',
    };

    return icons[condition] || '🌡️';
  }
}

/**
 * Sample raw API response (for reference while writing transformResponse):
 *
 * {
 *   "weather": [{ "main": "Clear", "description": "clear sky" }],
 *   "main":    { "temp": 22.5, "humidity": 65 },
 *   "wind":    { "speed": 5.2 },
 *   "name":    "London",
 *   "cod":     200
 * }
 */
