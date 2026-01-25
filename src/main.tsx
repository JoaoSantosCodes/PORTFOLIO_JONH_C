import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./contexts/ThemeContext";
import App from "./App.tsx";
import "./index.css";
import { injectStructuredData } from "./lib/structured-data.ts";
import { reportWebVitals } from "./lib/web-vitals.ts";
import { initErrorTracking } from "./lib/error-tracking.ts";
import { initAnalytics } from "./lib/analytics.ts";
import { initSentry } from "./lib/sentry-config.ts";
import { serviceWorkerLogger } from "./lib/logger.ts";

// Initialize Sentry first (before error tracking)
initSentry();

// Initialize error tracking
initErrorTracking();

// Initialize analytics
initAnalytics();

// Inject structured data for SEO
injectStructuredData();

// Report Web Vitals
reportWebVitals();

// Register service worker for PWA
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        serviceWorkerLogger.info('Service Worker registered:', registration.scope);
      })
      .catch((error) => {
        serviceWorkerLogger.error('Service Worker registration failed:', error);
      });
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
);
