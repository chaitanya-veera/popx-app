// index.js
// The entry point of the React app.
// React finds the <div id="root"> in public/index.html and renders our App inside it.

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// createRoot is the modern React 18 way to render
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // StrictMode helps catch bugs in development (renders twice in dev only)
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
