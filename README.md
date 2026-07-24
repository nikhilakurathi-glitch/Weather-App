# Weather Intelligence App

This application was built using **Google AI Studio App Build**, connected to **GitHub**, and deployed live on **Cloudflare Pages**.

## Features
- Search city location using Open-Meteo Geocoding API
- View current weather data and 7-day forecast using Open-Meteo Forecast API
- Simple weather-based planning recommendations
- Graceful error handling for invalid city queries

## Deployment Instructions
1. Generated React + Vite app codebase in Google AI Studio.
2. Connected Google AI Studio directly to this GitHub repository.
3. Connected repository to Cloudflare Pages:
   - **Build Command:** `npm run build`
   - **Build Output Directory:** `dist`
4. Verified deployment on Cloudflare Pages (`*.pages.dev`).
