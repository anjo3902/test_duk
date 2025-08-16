// Polyfill for process to fix 'process is not defined' error in browser
(window as any).process = { env: {} };
import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import './styles/darkmode.css';

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);