import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CorporateLandingPage from './CorporateLandingPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CorporateLandingPage />
  </StrictMode>
);
