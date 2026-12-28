// カタログの入り口

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'piyoron-ui/tokens.css';
import 'piyoron-ui/piyoron.css';
import './catalog.css';
import { App } from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
