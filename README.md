# Weather App

A simple weather application built with **HTML, CSS, JavaScript, Node.js, Express.js, and the OpenWeather API**.
It allows users to check the current weather by entering a city name.

---

## Features
- Search weather by city name
- Shows temprature, humidity, and weather conditions
- Backend built with Node.js + Express
- API integration with OpenWeather
- Secure API key management with `.env`
- CORS enabled for frontend-backend communication

---

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **API**: [OpenWeather API](https://openweathermap.org/api)
- **Environment Variables**: dotenv
- **Version Control**: Git & GitHub

---

## Project Structure

weather-app/
│
├── backend/
│ ├── server.js # Express backend
│ ├── .env # Environment variables (not committed)
│ ├── .gitignore # Ignore node_modules & .env
│ └── package.json
│
├── frontend/
│ ├── index.html # Main UI
│ ├── style.css # Styles
│ └── script.js # Fetch data from backend
│
└── README.md

---

## Setup & Installation

### 1. Clone the repo
```bash
git clone https://github.com/Sarasu-cod/weather-app.git
cd weather-app
```

### 2. Backend Setup
cd backend
npm install

Create a .env file in backend/:
OPENWEATHER_KEY=your_api_key_here
PORT=3000

Run the backend:
node server.js

### 3. Frontend Setup
Just open frontend/index.html in your browser.
(Or serve it with a simple live server extension in VS Code.)

## API Key
You'll need an OpenWeather API key. Get it from:
https://home.openweathermap.org/api_keys
Add it to you .env file:
OPENWEATHER_KEY=your_api_key_here

## Screenshots
<img width="1851" height="870" alt="Screenshot 2025-09-20 143558" src="https://github.com/user-attachments/assets/9fe40742-7a05-4755-8ccb-5a04713f46c0" />
<img width="1850" height="858" alt="Screenshot 2025-09-20 143648" src="https://github.com/user-attachments/assets/7e50007e-b927-4f4d-a13d-d3e42d89e686" />

## Contributing
Pull requests are welcome. For major changes, open an issue first to discuss.

## License
This project is licensed under the MIT License.
