const sampleWeather = {
  current: { city: "Marrakech", temperature: 24, code: 0, wind: 12, humidity: 35, high: 27, low: 14 },
  daily: [
    { date: "2026-11-25", code: 0, max: 26, min: 14 },
    { date: "2026-11-26", code: 3, max: 25, min: 13 },
    { date: "2026-11-27", code: 61, max: 21, min: 12 },
    { date: "2026-11-28", code: 0, max: 27, min: 15 },
    { date: "2026-11-29", code: 2, max: 24, min: 13 },
    { date: "2026-11-30", code: 0, max: 28, min: 16 },
    { date: "2026-12-01", code: 1, max: 27, min: 15 },
  ],
};

const STORAGE_KEY = "weathernow.savedCities";
const UNIT_KEY = "weathernow.unit";
const LAST_PLACE_KEY = "weathernow.lastPlace";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

function loadSavedCities() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];

    return data.filter(
      (city) =>
        city &&
        typeof city.name === "string" &&
        typeof city.latitude === "number" &&
        typeof city.longitude === "number"
    );
  } catch (error) {
    console.error(error);
    return [];
  }
}

function persistSavedCities() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedCities));
  } catch (error) {
    console.error(error);
  }
}

function loadUnit() {
  try {
    return localStorage.getItem(UNIT_KEY) === "F" ? "F" : "C";
  } catch (error) {
    console.error(error);
    return "C";
  }
}

function saveUnit() {
  try {
    localStorage.setItem(UNIT_KEY, unit);
  } catch (error) {
    console.error(error);
  }
}

function loadLastPlace() {
  try {
    const raw = localStorage.getItem(LAST_PLACE_KEY);
    if (!raw) return null;

    const place = JSON.parse(raw);
    const isValid =
      place &&
      typeof place.name === "string" &&
      typeof place.latitude === "number" &&
      typeof place.longitude === "number";

    return isValid ? place : null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

function saveLastPlace(place) {
  try {
    localStorage.setItem(
      LAST_PLACE_KEY,
      JSON.stringify({
        name: place.name,
        latitude: place.latitude,
        longitude: place.longitude,
      })
    );
  } catch (error) {
    console.error(error);
  }
}

let currentWeather = sampleWeather;
let currentPlace = null;
let savedCities = loadSavedCities();
let unit = loadUnit();

async function getCoordinates(city) {
  const response = await fetch(
    `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1`
  );

  if (!response.ok) {
    throw new Error("Geocoding request failed");
  }

  const data = await response.json();

  if (!data.results || data.results.length === 0) {
    return null;
  }

  const { name, latitude, longitude, country } = data.results[0];
  return { name, latitude, longitude, country };
}

async function getWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
  });

  const response = await fetch(`${FORECAST_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Weather request failed");
  }

  return response.json();
}

function getWeatherInfo(code) {
  if (code === 0) return { label: "Clear sky", emoji: "☀️" };
  if (code === 1) return { label: "Mainly clear", emoji: "🌤️" };
  if (code === 2) return { label: "Partly cloudy", emoji: "⛅" };
  if (code === 3) return { label: "Overcast", emoji: "☁️" };
  if (code === 45 || code === 48) return { label: "Fog", emoji: "🌫️" };
  if (code >= 51 && code <= 57) return { label: "Drizzle", emoji: "🌦️" };
  if (code >= 61 && code <= 67) return { label: "Rain", emoji: "🌧️" };
  if (code >= 71 && code <= 77) return { label: "Snow", emoji: "❄️" };
  if (code >= 80 && code <= 82) return { label: "Rain showers", emoji: "🌧️" };
  if (code >= 85 && code <= 86) return { label: "Snow showers", emoji: "🌨️" };
  if (code >= 95) return { label: "Thunderstorm", emoji: "⛈️" };
  return { label: "Unknown", emoji: "🌡️" };
}

function convertWeather(place, weather) {
  return {
    current: {
      city: place.name,
      temperature: weather.current.temperature_2m,
      code: weather.current.weather_code,
      wind: weather.current.wind_speed_10m,
      humidity: weather.current.relative_humidity_2m,
      high: weather.daily.temperature_2m_max[0],
      low: weather.daily.temperature_2m_min[0],
    },
    daily: weather.daily.time.map((date, i) => ({
      date,
      code: weather.daily.weather_code[i],
      max: weather.daily.temperature_2m_max[i],
      min: weather.daily.temperature_2m_min[i],
    })),
  };
}

function toFahrenheit(c) {
  return (c * 9) / 5 + 32;
}

function formatTemp(celsius) {
  const value = unit === "C" ? celsius : toFahrenheit(celsius);
  return `${Math.round(value)}°${unit}`;
}

function renderCurrent(data) {
  const info = getWeatherInfo(data.code);

  document.querySelector("#current-city").textContent = data.city;
  document.querySelector("#current-temp").textContent = formatTemp(data.temperature);

  const emoji = document.querySelector("#current-emoji");
  emoji.textContent = info.emoji;
  emoji.setAttribute("aria-label", info.label);

  document.querySelector("#current-condition").textContent = info.label;
  document.querySelector("#current-wind").textContent = `${data.wind} km/h`;
  document.querySelector("#current-humidity").textContent = `${data.humidity}%`;
  document.querySelector("#current-high").textContent = formatTemp(data.high);
  document.querySelector("#current-low").textContent = formatTemp(data.low);
}

function renderForecast(days) {
  const list = document.querySelector("#forecast-list");

  list.innerHTML = days
    .map((day) => {
      const info = getWeatherInfo(day.code);
      const dayName = new Date(day.date).toLocaleDateString("en-IN", {
        weekday: "short",
        timeZone: "UTC",
      });
      return `
        <li class="forecast-card">
          <span class="forecast-day">${dayName}</span>
          <span class="forecast-icon" role="img" aria-label="${info.label}">${info.emoji}</span>
          <span class="forecast-max">${formatTemp(day.max)}</span>
          <span class="forecast-min">${formatTemp(day.min)}</span>
        </li>
      `;
    })
    .join("");
}

function render() {
  renderCurrent(currentWeather.current);
  renderForecast(currentWeather.daily);
}

function renderSaved() {
  const list = document.querySelector("#saved-list");
  list.replaceChildren();

  savedCities.forEach((city, index) => {
    const item = document.createElement("li");
    item.className = "chip";

    const loadButton = document.createElement("button");
    loadButton.type = "button";
    loadButton.className = "chip-city";
    loadButton.textContent = city.name;
    loadButton.addEventListener("click", () => loadSavedCity(city));

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "chip-remove";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Remove ${city.name}`);
    removeButton.addEventListener("click", () => removeCity(index));

    item.append(loadButton, removeButton);
    list.append(item);
  });
}

const unitToggle = document.querySelector("#unit-toggle");
const searchForm = document.querySelector(".search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector(".search-button");
const searchMessage = document.querySelector("#search-message");

async function showWeatherFor(place) {
  const weather = await getWeather(place.latitude, place.longitude);
  currentPlace = place;
  currentWeather = convertWeather(place, weather);
  render();
  saveLastPlace(place);
  searchMessage.textContent = "";
}

async function searchCity(city) {
  searchMessage.textContent = "Loading...";
  searchButton.disabled = true;

  try {
    const place = await getCoordinates(city);

    if (!place) {
      searchMessage.textContent = "City not found. Check the spelling and try again.";
      return;
    }

    await showWeatherFor(place);
    cityInput.value = "";
  } catch (error) {
    console.error(error);
    searchMessage.textContent = "Network error. Please check your connection and try again.";
  } finally {
    searchButton.disabled = false;
  }
}

async function loadSavedCity(place) {
  searchMessage.textContent = "Loading...";
  searchButton.disabled = true;

  try {
    await showWeatherFor(place);
  } catch (error) {
    console.error(error);
    searchMessage.textContent = "Network error. Please check your connection and try again.";
  } finally {
    searchButton.disabled = false;
  }
}

function isSameCity(a, b) {
  return a.latitude === b.latitude && a.longitude === b.longitude;
}

function saveCurrentCity() {
  if (!currentPlace) {
    searchMessage.textContent = "Search for a city first, then save it.";
    return;
  }

  if (savedCities.some((city) => isSameCity(city, currentPlace))) {
    searchMessage.textContent = `${currentPlace.name} is already saved.`;
    return;
  }

  savedCities.push({
    name: currentPlace.name,
    latitude: currentPlace.latitude,
    longitude: currentPlace.longitude,
  });
  searchMessage.textContent = "";
  persistSavedCities();
  renderSaved();
}

function removeCity(index) {
  savedCities.splice(index, 1);
  persistSavedCities();
  renderSaved();
}

unitToggle.addEventListener("click", () => {
  unit = unit === "C" ? "F" : "C";
  unitToggle.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
  saveUnit();
  render();
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (city === "") {
    searchMessage.textContent = "Please enter a city name.";
    cityInput.focus();
    return;
  }

  searchCity(city);
});

document.querySelector("#save-city").addEventListener("click", saveCurrentCity);

unitToggle.textContent = unit === "C" ? "Switch to °F" : "Switch to °C";
renderSaved();
render();

const lastPlace = loadLastPlace();
if (lastPlace) {
  loadSavedCity(lastPlace);
}