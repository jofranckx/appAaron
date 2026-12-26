import { createRoot } from 'react-dom/client';
import App from './ui/App';
import './ui/index.css';

createRoot(document.getElementById('root')!).render(<App />);

// Offline werking: alleen op een echte website, niet in het losse voorbeeldbestand.
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('/sw.js').catch(() => {});
