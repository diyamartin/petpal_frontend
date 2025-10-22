// src/main.tsx (or index.tsx)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root'); // Must match the ID in index.html

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
} else {
    // If you see this error in the console, the ID does not match!
    console.error("Root element #root not found in document."); 
}