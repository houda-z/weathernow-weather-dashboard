const sampleWeather = {
  current: {
    city: "Marrakech",
    temperature: 24,
    condition: "sunny",
    wind: 12,
    humidity: 35,
    high: 27,
    low: 14,
  },
  daily: [
    { date: "2026-11-25", condition: "sunny", max: 26, min: 14 },
    { date: "2026-11-26", condition: "cloudy", max: 25, min: 13 },
    { date: "2026-11-27", condition: "rain", max: 21, min: 12 },
    { date: "2026-11-28", condition: "sunny", max: 27, min: 15 },
    { date: "2026-11-29", condition: "cloudy", max: 24, min: 13 },
    { date: "2026-11-30", condition: "sunny", max: 28, min: 16 },
    { date: "2026-12-01", condition: "sunny", max: 27, min: 15 },
  ],
};

function getWeatherEmoji(condition) {
  const emojis = {
    sunny: "☀️",
    cloudy: "☁️",
    rain: "🌧️",
  };
  return emojis[condition] || "🌡️";
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function renderCurrent(data) {
  document.querySelector("#current-city").textContent = data.city;
  document.querySelector("#current-temp").textContent = `${data.temperature}°C`;

  const emoji = document.querySelector("#current-emoji");
  emoji.textContent = getWeatherEmoji(data.condition);
  emoji.setAttribute("aria-label", data.condition);

  document.querySelector("#current-condition").textContent = capitalize(data.condition);
  document.querySelector("#current-wind").textContent = `${data.wind} km/h`;
  document.querySelector("#current-humidity").textContent = `${data.humidity}%`;
  document.querySelector("#current-high").textContent = `${data.high}°C`;
  document.querySelector("#current-low").textContent = `${data.low}°C`;
}
function renderForecast(days) {
  const list = document.querySelector("#forecast-list");

  list.innerHTML = days
    .map((day) => {
      const dayName = new Date(day.date).toLocaleDateString("en-IN", {
        weekday: "short",
        timeZone: "UTC",
      });

      return `
        <li class="forecast-card">
          <span class="forecast-day">${dayName}</span>
          <span class="forecast-icon" role="img" aria-label="${day.condition}">${getWeatherEmoji(day.condition)}</span>
          <span class="forecast-max">${day.max}°</span>
          <span class="forecast-min">${day.min}°</span>
        </li>
      `;
    })
    .join("");
}

renderForecast(sampleWeather.daily);
renderCurrent(sampleWeather.current);