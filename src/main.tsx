import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';

// Reliably detect iOS Home Screen / standalone PWA mode so safe-area header clearance always applies
const isStandalone =
  (window.navigator as Navigator & { standalone?: boolean }).standalone === true ||
  window.matchMedia?.('(display-mode: standalone)').matches === true;

if (isStandalone) {
  document.documentElement.classList.add('is-standalone');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
