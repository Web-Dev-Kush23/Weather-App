# 🌦️ Weather App

A modern and responsive Weather Application built using **ReactJS** and the **Visual Crossing Weather API**.  
The app allows users to search weather conditions for any city worldwide with real-time weather information, 5-day forecast, dark mode, geolocation support, and search history.

# 🚀 Features

## ✅ Core Features
- Search weather by city name
- Real-time temperature display
- Humidity information
- Wind speed details
- Weather condition icons
- Current date & time
- Dynamic weather backgrounds
  
## 🌍 Advanced Features
- Current location weather using Geolocation API
- 5-Day weather forecast
- Dark / Light mode toggle
- Loading state while fetching API
- Error handling for invalid cities
- Recent search history using Local Storage
- Search city using Enter key
- Responsive UI design

# 🛠️ Technologies Used

- ReactJS
- JavaScript (ES6)
- CSS3
- Visual Crossing Weather API
- HTML5
- Local Storage API
- Geolocation API

# 📂 Project Structure

```bash
src/
│
├── Assets/
│   ├── clear.png
│   ├── cloud.png
│   ├── drizzle.png
│   ├── humidity.png
│   ├── rain.png
│   ├── search.png
│   ├── snow.png
│   └── wind.png
│
├── Components/
│   ├── WeatherApp.jsx
│   └── WeatherApp.css
│
├── App.js
└── index.js
```

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/weather-app.git
```

## 2️⃣ Navigate to Project Folder

```bash
cd weather-app
```

## 3️⃣ Install Dependencies

```bash
npm install
```

## 4️⃣ Start Development Server

```bash
npm start
```

The app will run at:

```bash
http://localhost:3000
```

# 🔑 API Configuration

This project uses the Visual Crossing Weather API.

## Get Free API Key
Visit:

https://www.visualcrossing.com/weather-api

## Replace API Key

Inside `WeatherApp.jsx`

```js
let api_key = "YOUR_API_KEY";
```

Replace with your actual API key.

# 🌐 API Endpoint Used

```bash
https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{CITY_NAME}?unitGroup=metric&key=YOUR_API_KEY&contentType=json
```

# 📸 Application Features Preview

## 🔍 Search Weather
Search weather conditions for any city worldwide.

## 🌡️ Real-Time Data
- Temperature
- Humidity
- Wind Speed
- Feels Like
- UV Index
- Pressure
- Sunrise & Sunset

## 📅 Forecast
5-day weather forecast cards.

## 🌙 Dark Mode
Switch between Light & Dark themes.

## 📍 Geolocation
Automatically fetch weather based on user location.

# 📦 Available Scripts

## Start Development Server

```bash
npm start
```

## Create Production Build

```bash
npm run build
```

## Run Tests

```bash
npm test
```

# 🎨 Future Improvements

- Hourly Weather Forecast
- Air Quality Index (AQI)
- Weather Maps
- Voice Search
- Animated Weather Icons
- Multi-language Support
- PWA Support
- Weather Alerts & Notifications

# 📱 Responsive Design

The application is fully responsive and works on:
- Desktop
- Tablet
- Mobile Devices

# 🚀 Deployment

You can deploy this app on:

- Vercel
- Netlify
- GitHub Pages

# 📚 Learning Outcomes

This project demonstrates:
- React Hooks (`useState`, `useEffect`)
- API Fetching
- State Management
- Conditional Rendering
- Local Storage Usage
- Geolocation API
- Dynamic UI Rendering
- Responsive Design

# 👨‍💻 Author

Developed by Himanshu Kushwaha

# 📄 License

This project is open-source and available under the MIT License.
