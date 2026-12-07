import { createRoot } from 'react-dom/client';
import './index.css';
import './Fonts/NEOESPORT.ttf';
import App from './App';
import './responsive.css';
import { HashRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const container = document.getElementById('root')!;
const root = createRoot(container);

root.render(
  <HashRouter>
    <App />
    <ToastContainer theme="colored" limit={3} />
  </HashRouter>
);
