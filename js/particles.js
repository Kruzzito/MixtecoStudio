/**
 * Módulo JavaScript: particles.js
 * Inicialización base del componente o aplicación.
 */

'use strict';

function initApp() {
    const appState = {
        module: 'particles',
        initialized: true,
        timestamp: new Date().toISOString()
    };
    return appState;
}

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});
