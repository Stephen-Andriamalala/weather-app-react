# React Weather App

A responsive weather dashboard built with React and Vite. It fetches real-time data from the OpenWeatherMap API to display current conditions (temperature, humidity, wind speed) for any city worldwide.

## Project Overview

This project demonstrates modern frontend development skills, including:

- **React Hooks:** Using `useState` for state management.
- **API Integration:** Asynchronous data fetching with Axios.
- **Error Handling:** Managing API response errors (e.g., invalid city names).
- **CSS Styling:** Custom responsive design without external frameworks.

## Features

- **Real-time Search:** Enter a city name to get instant weather data.
- **Data Visualization:** Displays temperature, weather description, humidity, and wind speed.
- **Responsive UI:** Optimized for both desktop and mobile screens.

## Screenshot

![Application Interface](./preview.png)

## Tech Stack

- **Frontend:** React.js, Vite
- **HTTP Client:** Axios
- **API:** OpenWeatherMap

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone [https://github.com/YOUR_USERNAME/weather-app-react.git](https://github.com/YOUR_USERNAME/weather-app-react.git)
   cd weather-app-react
   ```

2. **Install dependencies**

   ```bash
   npm install

   ```

3. **Configure API Key**
   > **Security Note:** This project uses environment variables to secure sensitive data.
   1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/).
   2. Create a file named `.env` in the root directory (same level as `package.json`).
   3. Add the following line to the file:
      ```env
      VITE_API_KEY=your_api_key_here
      ```
   4. Save the file. variable with your own key.

4. **Run the application**
   ```bash
   npm run dev
   ```

## Future Improvements

- Add a 5-day forecast.
- Add geolocation to detect the user's current city.
- Toggle between Celsius and Fahrenheit.
