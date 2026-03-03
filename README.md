# 🌤️ WeatherFlow

**WeatherFlow** is a modern, responsive, and premium weather application built with **React**, **Vite**, and **Firebase**. It provides real-time weather insights with a stunning glassmorphism UI, featuring secure user authentication and accurate meteorological data.

## 🚀 Live Demo
The project is hosted on GitHub: [swapneelmukherjee2004-bit/WeatherApp](https://github.com/swapneelmukherjee2004-bit/WeatherApp)

## ✨ Features

- **🔐 Secure Authentication**: Integrated with Google Firebase for robust Email/Password registration and login.
- **🛰️ Real-time Weather**: Powered by the **Open-Meteo API**, providing precise current conditions and forecasts without requiring an API key.
- **📍 Geolocation & Search**: 
  - Dynamic city search with autocomplete.
  - HTML5 Geolocation support for instant local weather updates.
- **📊 Comprehensive Data**:
  - **Current Conditions**: Temperature, weather state, and daily highs/lows.
  - **Hourly Forecast**: 24-hour horizontal scrolling view.
  - **7-Day Forecast**: Weekly summary with visual cues.
  - **Detailed Metrics**: Humidity, UV Index, Wind Speed, Visibility, and "Feels Like" temperature.
- **🌗 Theming**: Dynamic Light and Dark modes with seamless transitions.
- **💎 Glassmorphism UI**: High-end frosted glass aesthetic with subtle micro-animations.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Vanilla CSS (Custom Glassmorphism framework)
- **Icons**: Lucide React
- **Authentication**: Firebase Auth
- **API**: Open-Meteo (Weather & Geocoding)
- **HTTP Client**: Axios

## 📦 Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/swapneelmukherjee2004-bit/WeatherApp.git
   cd WeatherApp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env.local` file in the root directory and add your Firebase credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

### Building for Production

```bash
npm run build
```

## 📄 License
Distributed under the MIT License.

---
Built with ❤️ by [Swapneel Mukherjee](https://github.com/swapneelmukherjee2004-bit)
