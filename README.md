# WeatherNow – City Weather Dashboard

A weather dashboard built with plain HTML, CSS and JavaScript.
Week 1: static layout. Week 2: rendering from JavaScript data.
Week 3: live weather from the Open-Meteo API.

## Description

WeatherNow lets you search a city and see its current weather and a
7-day forecast. The app first shows sample data, then loads live data
from the free Open-Meteo API when you search (no API key needed).

## Technologies

- HTML5 (semantic elements)
- CSS3 (Flexbox, CSS custom properties)
- Vanilla JavaScript (DOM, template literals, events)
- Fetch API with async/await
- Open-Meteo Geocoding and Forecast APIs

## Features

- City search with empty-input validation
- Two chained API calls: city name to coordinates, then coordinates to weather
- Current weather and 7-day forecast rendered from the API response
- Weather codes mapped to emojis and readable labels
- Loading message, "City not found" message and network error message
- Search button disabled while a request is running
- Celsius / Fahrenheit toggle that works with live data
- Colours and spacing managed with CSS variables

## How it works

1. `getCoordinates(city)` calls the Open-Meteo geocoding API.
2. `getWeather(lat, lon)` calls the forecast API.
3. `convertWeather()` maps the API response to the same data shape used
   by the render functions.
4. `renderCurrent()` and `renderForecast()` build the page.

Temperatures are stored in Celsius and converted only for display.

## Known limitation

The geocoding API does not recognise every spelling of a city.
For example, "Marrakesh" works but "Marrakech" returns no result, so the
app shows "City not found".

## Run locally

1. Clone the repository:
   `git clone https://github.com/houda-z/weathernow-weather-dashboard.git`
2. Open the folder.
3. Open `index.html` in your browser.

No installation or build step is needed. An internet connection is
required for live weather.

## Screenshots

### Week 1: static layout

![Week 1 - top of the page](assets/screenshot-week-01-01.png)
![Week 1 - forecast](assets/screenshot-week-01-02.png)

### Week 2: rendered with JavaScript

![Week 2 - top of the page](assets/screenshot-week-02-01.png)
![Week 2 - forecast](assets/screenshot-week-02-02.png)

### Week 3: live weather from Open-Meteo

[Watch the Week 3 demo video](assets/video-demo-week-03.mp4)

## Next steps

- Week 4: saved cities, responsive polish and deployment