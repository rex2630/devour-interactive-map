/* Loads SVG map markup first, then starts the original app modules in order. */
(function () {
    'use strict';
    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var script = document.createElement('script');
            script.src = src;
            script.async = false;
            script.onload = resolve;
            script.onerror = function () { reject(new Error('Could not load ' + src)); };
            document.body.appendChild(script);
        });
    }
    async function start() {
        var mount = document.getElementById('map-layouts-slot');
        if (!mount) throw new Error('Missing #map-layouts-slot in index.html');
        var response = await fetch('./partials/maps.html');
        if (!response.ok) throw new Error('Could not load map markup: ' + response.status);
        mount.innerHTML = await response.text();
        await loadScript('./js/app.js');
        await loadScript('./js/inn-view.js');
        await loadScript('./js/manor-view.js');
        document.documentElement.dataset.appReady = 'true';
    }
    start().catch(function (error) {
        console.error('[Devour Map] Startup failed:', error);
        var notice = document.createElement('p');
        notice.style.cssText = 'margin:2rem auto;padding:1rem;max-width:48rem;color:#fff;background:#7f1d1d;border-radius:.5rem;font:14px/1.5 sans-serif';
        notice.textContent = 'The map could not start. Run this project through a local web server and check the browser console.';
        document.body.appendChild(notice);
    });
})();
