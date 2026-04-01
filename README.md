# Zenith - Cinematic Weather Observatory

Premium weather intelligence platform featuring deep-sky optics and real-time atmospheric telemetry.

## 🌌 Atmospheric Features

1.  **Quantum GPS Lock**: Seamless satellite-based location detection on initialization.
2.  **Live Telemetry**: High-precision current weather and hourly projections.
3.  **Celestial Cycle**: Advanced sun transit tracking with glowing astronomical visualizations.
4.  **Historical Archive**: Explore up to 730 days of atmospheric data with detailed analytics.
5.  **Observatory UI**: Cinematic glassmorphism, editorial typography, and high-contrast telemetry charts.

## 🛠 Tech Stack

1.  **Core**: React 19 + Vite 8
2.  **Routing**: React Router 7
3.  **Data Source**: Open-Meteo Planetary APIs
4.  **Telemetry Charts**: Recharts with custom gradient optics
5.  **Motion**: Framer Motion 12 (smooth cinematic transitions)
6.  **Temporal Logic**: Day.js
7.  **Optics**: TailwindCSS 4 + Custom Zenith Design System

## 🗺 Project Architecture

```txt
src/
  api/          # Data stream interfaces
  components/
    ChartPanel  # Celestial telemetry visualization
    Layout      # Observatory frame & navigation
    MetricCard  # Glassmorphic data tiles
    SunCycle    # Solar transit tracker
  hooks/        # Atmospheric state managers
  pages/
    CurrentWeatherPage  # Live Dashboard
    HistoricalPage      # Archive Exploration
  utils/        # Formatting & Calibration
```

## 🚀 Deployment & Operations

Zenith is optimized for high-performance static rendering and can be deployed on Vercel, Netlify, or AWS Amplify.

### Local Initialization

```bash
npm install
npm run dev
```

### Production Calibration

```bash
npm run build
```

---
*Zenith utilizes Open-Meteo for planetary atmospheric data.*
