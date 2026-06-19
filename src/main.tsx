// Safe global fetch getter/setter to prevent browser/iframe sandbox exceptions
// when other tools or developer proxies try to reassign window.fetch.
try {
  const originalFetch = window.fetch;
  let currentFetch = originalFetch;

  Object.defineProperty(window, 'fetch', {
    configurable: true,
    enumerable: true,
    get() {
      return currentFetch;
    },
    set(newFetch) {
      currentFetch = newFetch;
    }
  });
} catch (e) {
  console.warn('Could not define custom fetch getter/setter:', e);
}

import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
