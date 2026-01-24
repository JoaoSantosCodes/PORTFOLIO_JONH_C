import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { injectStructuredData } from "./lib/structured-data.ts";

// Inject structured data for SEO
injectStructuredData();

// Register service worker for PWA
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('Service Worker registered:', registration.scope);
      })
      .catch((error) => {
        console.error('Service Worker registration failed:', error);
      });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
