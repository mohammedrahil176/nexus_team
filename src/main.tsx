import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Suppress known benign Firebase Auth persistence error during HMR/page hiding
window.addEventListener('unhandledrejection', (event) => {
  if (event.reason && event.reason.message === 'Database is closing/hidden') {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
