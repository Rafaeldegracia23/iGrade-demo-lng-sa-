import './style.css';

// The existing portal uses inline event handlers. Load its extracted JavaScript
// as a classic script so those handlers remain functional while Vite manages CSS
// and the application entry point.
const portalScript = document.createElement('script');
portalScript.src = '/app.js';
portalScript.defer = true;
document.body.appendChild(portalScript);
