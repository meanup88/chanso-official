import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/space-grotesk/wght.css';
import App from './App';
import './styles.css';

const root = document.getElementById('root')!;
const app = <App pathname={window.location.pathname} base={import.meta.env.BASE_URL} />;

if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
