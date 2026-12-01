# WeatherNow – City Weather Dashboard

A responsive weather dashboard built with plain HTML, CSS and JavaScript,
using the free Open-Meteo API.

**Live demo:** https://houda-z.github.io/weathernow-weather-dashboard/

## Screenshots

### Week 1: static layout

![Week 1 - top of the page](assets/screenshot-week-01-01.png)
![Week 1 - forecast](assets/screenshot-week-01-02.png)

### Week 2: rendered with JavaScript

![Week 2 - top of the page](assets/screenshot-week-02-01.png)
![Week 2 - forecast](assets/screenshot-week-02-02.png)

## Demo videos

- [Week 3: live weather from Open-Meteo](assets/video-demo-week-03.mp4)
- [Week 4: saved cities, responsive layout and deployment](assets/video-demo-week-04.mp4)

## Features

- Search any city and see its current weather and a 7-day forecast
- Live data from the Open-Meteo Geocoding and Forecast APIs (no API key)
- Loading, "city not found" and network error messages
- Celsius / Fahrenheit toggle
- Save favourite cities as chips, load them in one click, remove them,
  and no duplicates
- Saved cities, last searched city and chosen unit are remembered
  with localStorage
- Responsive layout (tested at 375px) with visible keyboard focus styles
- Colours and spacing managed with CSS variables

## Technologies

- HTML5 (semantic elements)
- CSS3 (Flexbox, custom properties, media queries)
- Vanilla JavaScript (fetch, async/await, DOM, localStorage)
- Open-Meteo API
- GitHub Pages

## How it works

1. `getCoordinates(city)` turns a city name into coordinates.
2. `getWeather(lat, lon)` fetches the forecast.
3. `convertWeather()` maps the API response to the app's data shape.
4. `renderCurrent()`, `renderForecast()` and `renderSaved()` build the page.

Temperatures are stored in Celsius and converted only for display.

## Known limitation

The geocoding API does not recognise every spelling.
For example, "Marrakesh" works but "Marrakech" returns "City not found".

## Run locally

1. Clone the repository:
   `git clone https://github.com/houda-z/weathernow-weather-dashboard.git`
2. Open `index.html` in your browser.

No installation or build step is needed. An internet connection is
required for live weather.

## Project history

- Week 1: static layout with HTML and CSS
- Week 2: rendering from JavaScript data and unit toggle
- Week 3: live weather from Open-Meteo
- Week 4: saved cities, responsive polish and deployment