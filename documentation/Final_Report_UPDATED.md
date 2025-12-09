# Integrated Data Dashboard: Real-Time Aggregation from Multiple Public APIs

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/yourusername/integrated-data-dashboard/actions)
[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)

Integrated Data Dashboard aggregates real-time COVID-19, weather, and news data into a unified dashboard. Built with Node.js/Express, MongoDB and a lightweight React front end; secured with OAuth2 and API-key authentication. Includes Postman tests and full academic documentation.

---

## Cover Page

**Project Title:** Integrated Data Dashboard: Real-Time Aggregation from Multiple Public APIs  
**Student Name:** [Your Name]  
**Student ID:** [Your Student ID]  
**Module Name:** Service-Oriented Computing  
**Institution:** [Your Institution]  
**Lecturer Name:** [Lecturer Name]  
**Date:** December 9, 2025

---

## Table of Contents
1. Introduction
    - 1.1 Background of the Project
    - 1.2 Purpose of the System
    - 1.3 Overview of the Client–Server Architecture
2. Objectives
    - 2.1 General Objective
    - 2.2 Specific Objectives
3. System Architecture
    - 3.1 High-Level Architecture Diagram
    - 3.2 System Components
    - 3.3 Data Flow Explanation
4. Public APIs Used
    - 4.1 COVID-19 API (disease.sh)
    - 4.2 OpenWeatherMap API
    - 4.3 NewsAPI
5. Client-Side Implementation
    - 5.1 Technologies Used
    - 5.2 User Interface Overview
    - 5.3 Key Code Snippets
    - 5.4 Screenshots of Client UI
6. Backend (Web Service) Implementation
    - 6.1 Technologies and Frameworks Used
    - 6.2 Endpoint Descriptions
    - 6.3 MongoDB Database Structure
    - 6.4 Sample Stored Documents
7. Security Implementation
    - 7.1 API Security Measures
    - 7.2 Code Snippets of Security Implementations
8. Testing and Evaluation
    - 8.1 Postman Testing (Screenshots)
9. Results
    - 9.1 Final Aggregated Output
    - 9.2 Stored MongoDB Records
    - 9.3 Sample Screenshots of Outputs in client UI
10. Challenges and Limitations
    - 10.1 Technical Challenges Faced
    - 10.2 Limitations of the Current System
    - 10.3 Possible Improvements
11. Conclusion
    - 11.1 Summary of Work Completed
    - 11.2 Key Learnings
    - 11.3 Future Enhancements
12. Project Files and Video Demonstration
    - 12.1 GitHub Setup Guide
    - 12.2 Video Demonstration Link
13. References

---

## 1. Introduction
### 1.1 Background of the Project
Service-Oriented Computing (SOC) enables the integration of distributed services to create scalable, interoperable systems. The COVID-19 pandemic, climate change, and global news trends highlight the need for real-time, multi-source data aggregation. This project demonstrates SOC principles by integrating public APIs for health, weather, and news into a unified dashboard.

### 1.2 Purpose of the System
The system aims to provide users with a single platform to view aggregated data from multiple public APIs, supporting informed decision-making and situational awareness.

### 1.3 Overview of the Client–Server Architecture
The architecture follows a client-server model. The frontend (React/HTML+JS) interacts with the backend (Node.js/Express) via secure RESTful endpoints. The backend aggregates data from external APIs, applies security controls, and stores results in MongoDB.

---

## 2. Objectives
### 2.1 General Objective
To design and implement a secure, scalable dashboard that aggregates and displays real-time data from multiple public APIs using service-oriented principles.

### 2.2 Specific Objectives
- Integrate COVID-19, weather, and news APIs.
- Aggregate and normalize data into a unified JSON structure.
- Implement secure endpoints using OAuth 2.0 and API key authentication.
- Store aggregated data in MongoDB.
- Provide a responsive frontend for data visualization.
- Ensure robust error handling and logging.

---

## 3. System Architecture
### 3.1 High-Level Architecture Diagram
```
[User] <-> [Frontend (React/HTML+JS)] <-> [Express Backend] <-> [MongoDB]
                                              |-> [COVID-19 API]
                                              |-> [OpenWeatherMap API]
                                              |-> [NewsAPI]
```

### 3.2 System Components
- **Frontend:** React/HTML+JS for UI and AJAX requests.
- **Backend:** Node.js/Express for API integration, security, and data aggregation.
- **Database:** MongoDB for persistent storage.
- **Security:** OAuth 2.0 (Google) and API Key middleware.
- **External APIs:** COVID-19, OpenWeatherMap, NewsAPI.

### 3.3 Data Flow Explanation
1. User authenticates via OAuth 2.0 or API key.
2. Frontend sends AJAX request to backend `/api/submit`.
3. Backend fetches data from all public APIs.
4. Aggregated data is normalized and stored in MongoDB.
5. Frontend retrieves records via `/api/records`.

---

## 4. Public APIs Used
### 4.1 COVID-19 API (disease.sh)
- **Description:** Provides global and country-specific COVID-19 statistics.
- **Documentation:** https://disease.sh/docs/
- **Sample Response:**
```json
{
  "cases": 123456789,
  "deaths": 2345678,
  "recovered": 120000000,
  "todayCases": 10000,
  "todayDeaths": 500,
  "affectedCountries": 220
}
```
- **Extracted Fields:** cases, deaths, recovered, todayCases, todayDeaths, affectedCountries

### 4.2 OpenWeatherMap API
- **Description:** Provides current weather and forecast data for cities worldwide.
- **Documentation:** https://openweathermap.org/api
- **Sample Response:**
```json
{
  "name": "London",
  "main": { "temp": 15, "humidity": 80 },
  "weather": [{ "main": "Clouds", "description": "overcast clouds" }],
  "wind": { "speed": 5 }
}
```
- **Extracted Fields:** city, temperature, humidity, weather, wind speed

### 4.3 NewsAPI
- **Description:** Provides top headlines and news articles by country and category.
- **Documentation:** https://newsapi.org/docs
- **Sample Response:**
```json
{
  "totalResults": 100,
  "articles": [
    { "source": { "name": "BBC" }, "title": "Headline", "description": "..." }
  ]
}
```
- **Extracted Fields:** source, title, description, url, publishedAt

---

## 5. Client-Side Implementation
### 5.1 Technologies Used
- HTML5, CSS3
- React 18 (CDN)
- JavaScript (AJAX/fetch)

### 5.2 User Interface Overview
- Authentication via Google OAuth or API Key
- Data aggregation form (city, country, category)
- Dashboard cards for COVID-19, weather, and news
- Table of recent aggregation records

### 5.3 Key Code Snippets
```javascript
// AJAX request to submit data
fetch('/api/submit', { method: 'POST', headers, body: JSON.stringify({ city, country, category }) })
  .then(res => res.json())
  .then(data => setData(data));
```

### 5.4 Screenshots of Client UI
*(Insert screenshots with captions: Login, Dashboard, Aggregation Results)*

---

## 6. Backend (Web Service) Implementation
### 6.1 Technologies and Frameworks Used
- Node.js, Express.js
- Mongoose (MongoDB ODM)
- Passport.js (OAuth 2.0)
- Axios (API calls)
- dotenv, cors

### 6.2 Endpoint Descriptions
- `POST /api/submit`: Aggregate data from all APIs and store in MongoDB
- `GET /api/records`: Retrieve user's aggregated records
- `GET /api/records/:id`: Retrieve specific record
- `DELETE /api/records/:id`: Delete record
- `GET /api/statistics`: Get aggregation statistics
- `GET /health`: Health check

### 6.3 MongoDB Database Structure
- **AggregatedData**
```json
{
  "userId": "abc123",
  "timestamp": "2025-12-09T12:00:00Z",
  "covidData": { ... },
  "weatherData": { ... },
  "newsData": { ... },
  "status": "success",
  "errors": [],
  "processingTime": 120
}
```
- **UserAuth**
```json
{
  "googleId": "...",
  "email": "...",
  "displayName": "...",
  "apiKeys": [ { "key": "..." } ]
}
```

### 6.4 Sample Stored Documents
*(Insert sample JSON documents from MongoDB collections)*

---

## 7. Security Implementation
### 7.1 API Security Measures
- OAuth 2.0 authentication (Google)
- API key authentication (header/query)
- JWT token validation
- Rate limiting
- Error logging

### 7.2 Code Snippets of Security Implementations
```javascript
// API Key Middleware
const apiKey = req.headers['x-api-key'] || req.query.apiKey;
if (apiKey !== process.env.API_KEY) return res.status(401).json({ error: 'Invalid API key' });

// OAuth 2.0 JWT Middleware
const token = req.headers.authorization?.split(' ')[1];
const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

---

## 8. Testing and Evaluation
### 8.1 Postman Testing (Screenshots)
*(Insert screenshots of Postman requests: login, submit, records, security tests)*

---

## 9. Results
### 9.1 Final Aggregated Output
*(Show sample JSON response from /api/submit)*

### 9.2 Stored MongoDB Records
*(Show sample documents from AggregatedData collection)*

### 9.3 Sample Screenshots of Outputs in client UI
*(Insert screenshots with captions)*

---

## 10. Challenges and Limitations
### 10.1 Technical Challenges Faced
- API rate limits and authentication
- Data normalization across APIs
- Error handling for failed API calls

### 10.2 Limitations of the Current System
- Dependent on third-party API uptime
- Limited to selected APIs and data fields
- Basic rate limiting and error logging

### 10.3 Possible Improvements
- Add more APIs (finance, traffic, etc.)
- Implement advanced analytics and visualization
- Enhance security with RBAC and audit logs

---

## 11. Conclusion
### 11.1 Summary of Work Completed
Developed a secure, service-oriented dashboard aggregating real-time data from multiple public APIs, with robust authentication and persistent storage.

### 11.2 Key Learnings
- Service integration and data normalization
- Secure API design (OAuth 2.0, API key)
- Scalable client-server architecture

### 11.3 Future Enhancements
- Persistent user profiles
- Advanced analytics
- Mobile app integration

---

## 12. Project Files and Video Demonstration
### 12.1 GitHub Setup Guide
1. Clone repository:
   ```powershell
   git clone https://github.com/yourusername/integrated-data-dashboard.git
   cd integrated-data-dashboard
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Configure `.env` with your API keys and secrets.
4. Start MongoDB server.
5. Run the server:
   ```powershell
   npm start
   ```
6. Open `http://localhost:3000` in your browser.

### 12.2 Video Demonstration Link
- [Google Drive/YouTube link here]

---

## 13. References
- [1] disease.sh COVID-19 API Documentation. https://disease.sh/docs/
- [2] OpenWeatherMap API Documentation. https://openweathermap.org/api
- [3] NewsAPI Documentation. https://newsapi.org/docs
- [4] Node.js Documentation. https://nodejs.org/en/docs/
- [5] Express.js Documentation. https://expressjs.com/
- [6] MongoDB Documentation. https://docs.mongodb.com/
- [7] Passport.js Documentation. http://www.passportjs.org/docs/
- [8] IEEE Citation Style Guide. https://ieeeauthorcenter.ieee.org/create-your-ieee-article/use-authoring-tools-and-ieee-article-templates/ieee-reference-guide/

---

*End of Report*
