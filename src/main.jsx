import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './index.css';
import ShoesStore from './components/ShoesStore.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShoesStore />
  </StrictMode>,
);
