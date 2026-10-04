# 🌤️ WeatherFlow

**WeatherFlow** is a modern, responsive, and performant weather application built with **React 19**, **Vite**, and **Firebase**. It delivers real-time weather conditions, 24-hour hourly projections, and a 7-day forecast powered by Open-Meteo, wrapped in a frosted glassmorphism interface with cross-device per-user preference persistence.

## 🚀 Live Repository
[swapneelmukherjee2004-bit/WeatherApp](https://github.com/swapneelmukherjee2004-bit/WeatherApp)

## ✨ Features

- **🔐 Firebase Authentication**: Secure user registration, sign-in, profile management, and logout using Firebase Auth.
- **☁️ Cloud Firestore Persistence**: Per-user preferences (saved favorite locations and measurement unit selections) stored in Cloud Firestore under `users/{uid}` and synchronized across all user devices.
- **🛡️ Firestore Security Rules**: Granular security rules restricting each user document strictly to its authenticated owner.
- **🛰️ Open-Meteo Integration**: Real-time conditions, 24-hour hourly outlook, and 7-day weather forecast with precipitation and temperature ranges without requiring external API keys.
- **⚡ Debounced City Search**: Autocomplete city search powered by a custom `useDebounce` hook (300ms default) paired with `AbortController` to cancel in-flight requests and prevent race conditions.
- **💾 Client-side Forecast Caching**: Fast localStorage cache keyed by rounded coordinates and unit settings with a 10-minute expiry window, LRU-style eviction capped at 10 items, and safe error handling for restricted storage modes.
- **🌐 React Context State Management**: Centralized `WeatherContext` and `AuthContext` managing locations, weather data, units, saved locations, loading states, and theme mode.
- **🔄 Unit Toggles**: Switch between Celsius/Fahrenheit and km/h/mph instantly with automatic forecast re-fetching.
- **📱 Responsive Glassmorphic UI**: Custom vanilla CSS glassmorphism design optimized for 360px mobile viewports, 768px tablets, and 1280px desktops, featuring light and dark theme modes.

## 🛠️ Tech Stack

- **Framework**: React 19, Vite
- **State Management**: React Context (`useContext`, `useState`, `useEffect`)
- **Backend & DB**: Firebase Auth, Cloud Firestore
- **Weather APIs**: Open-Meteo Forecast & Geocoding API
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Dates**: date-fns
- **Styling**: Vanilla CSS (Custom Glassmorphism design tokens)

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
   Create a `.env.local` file in the root directory and configure your Firebase project credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Firestore Security Rules**:
   Deploy rules using the Firebase CLI or copy `firestore.rules` into your Firebase Console:
   ```bash
   firebase deploy --only firestore:rules
   ```

5. **Run development server**:
   ```bash
   npm run dev
   ```

### Building for Production & Linting

```bash
# Verify ESLint rules
npm run lint

# Build production bundle
npm run build
```

## 📄 License
Distributed under the MIT License.
