import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

(window as unknown as {__STARTME_BOOTED__?: boolean}).__STARTME_BOOTED__ = true;

createRoot(document.getElementById('root')!).render(<App />);
