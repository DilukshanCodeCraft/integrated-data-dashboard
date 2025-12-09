# Integrated Data Dashboard — Real-Time Aggregation from Multiple Public APIs

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/yourusername/integrated-data-dashboard/actions)
[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/yourusername/integrated-data-dashboard)](https://github.com/yourusername/integrated-data-dashboard/commits)

Integrated Data Dashboard aggregates real-time COVID-19, weather, and news data into a unified dashboard. Built with Node.js/Express, MongoDB and a lightweight React front end; secured with OAuth2 and API-key authentication. Includes Postman tests and full academic documentation.

## Quick Features
- Aggregates data from disease.sh (COVID-19), OpenWeatherMap, and NewsAPI
- Secure endpoints with OAuth2 (Google) and API-key (header or query)
- Persistent snapshots stored in MongoDB
- Responsive front end (React/vanilla JS) for visualization and history
- Postman collection included for testing

## Quickstart (PowerShell)
```powershell
# Clone repository (replace with your repo URL)
git clone https://github.com/<your-username>/integrated-data-dashboard.git
cd integrated-data-dashboard

# Install dependencies
npm install

# Copy environment template and edit
copy .env.example .env
# Edit .env and set WEATHER_API_KEY, NEWS_API_KEY, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, JWT_SECRET

# Start MongoDB (ensure mongod is running), then start the server
npm start

# Open the client
Start-Process "http://localhost:3000"
```

## Configuration
- Copy `.env.example` to `.env` and provide:
  - `WEATHER_API_KEY` (OpenWeatherMap)
  - `NEWS_API_KEY` (NewsAPI)
  - `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (Google OAuth)
  - `MONGODB_URI` (default: `mongodb://localhost:27017/integrated_data_dashboard`)
  - `API_KEY` (default API key for header/query auth)

## Project Structure
```
integrated-data-dashboard/
├── config/                 # passport config
├── documentation/          # Final_Report.md
├── middleware/             # auth and logging middleware
├── models/                 # Mongoose schemas
├── public/                 # Frontend assets (index.html)
├── routes/                 # Express route handlers
├── services/               # External API integration & aggregation
├── Postman_Collection.json # Postman tests
├── server.js               # Express app entry
├── package.json
└── README_UPDATED.md       # This file (preview)
```

## Postman
Import `Postman_Collection.json` to test authentication flows and aggregation endpoints.

## License
This project uses the ISC license. See `LICENSE` for details.

## Suggested GitHub Topics
`nodejs`, `express`, `mongodb`, `oauth2`, `api`, `dashboard`, `data-aggregation`, `newsapi`, `openweathermap`, `diseasesh`, `passportjs`

---

If you want these changes written directly into `README.md` and `documentation/Final_Report.md` (replace originals), tell me and I will update those files in-place. Otherwise keep `README_UPDATED.md` as a preview.