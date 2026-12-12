(function () {
        const VIEWS = {"floors": [385, 80, 1445, 730, 0.72], "first": [385, 80, 990, 730, 0.78], "second": [1121, 80, 990, 730, 0.78]};
        const svg = document.getElementById('svg-inn');
        const wrap = document.getElementById('map-inn-wrapper');
        const scroll = document.getElementById('inn-scroll');
        const tabs = Array.from(document.querySelectorAll('#inn-view-tabs .inn-tab'));
        if (!svg || !wrap) return;
        let current = null;

        // Shared hook used by the multiplayer marker renderer whenever it
        // rebuilds SVG spawn nodes after a remote/local assignment update.
        window.__applyInnFloorSpawnVisibility = function () {
            const view = window.__innCurrentView || current || 'first';
            const showFirst = view === 'first' || view === 'floors';
            const showSecond = view === 'second' || view === 'floors';
            svg.querySelectorAll('[data-spot-id^="inn-f1-"]').forEach((node) => {
                node.style.display = showFirst ? '' : 'none';
            });
            svg.querySelectorAll('[data-spot-id^="inn-f2-"]').forEach((node) => {
                node.style.display = showSecond ? '' : 'none';
            });
        };

        function canShowBoth() {
            const w = wrap.clientWidth || window.innerWidth;
            return w >= VIEWS.floors[2] * VIEWS.floors[4];
        }

        function setView(name, resetScroll) {
            if (name === 'floors' && !canShowBoth()) name = 'first';
            const v = VIEWS[name];
            if (!v) return;
            current = name;
            window.__innCurrentView = name;
            svg.setAttribute('viewBox', v[0] + ' ' + v[1] + ' ' + v[2] + ' ' + v[3]);
            svg.style.minWidth = Math.round(v[2] * v[4]) + 'px';

            // Show only the selected floor's geometry, heading and spawn markers.
            const firstGeometry = document.getElementById('inn-first-floor-geometry');
            const secondGeometry = document.getElementById('inn-second-floor-geometry');
            const firstHeading = document.getElementById('inn-heading-first');
            const secondHeading = document.getElementById('inn-heading-second');
            const showFirst = name === 'first' || name === 'floors';
            const showSecond = name === 'second' || name === 'floors';
            if (firstGeometry) firstGeometry.style.display = showFirst ? '' : 'none';
            if (secondGeometry) secondGeometry.style.display = showSecond ? '' : 'none';
            if (firstHeading) firstHeading.style.display = showFirst ? '' : 'none';
            if (secondHeading) secondHeading.style.display = showSecond ? '' : 'none';
            svg.querySelectorAll('[data-spot-id^="inn-f1-"]').forEach((node) => {
                node.style.display = showFirst ? '' : 'none';
            });
            svg.querySelectorAll('[data-spot-id^="inn-f2-"]').forEach((node) => {
                node.style.display = showSecond ? '' : 'none';
            });
            window.__applyInnFloorSpawnVisibility();

            tabs.forEach((t) => {
                const on = t.dataset.innView === name;
                t.classList.toggle('active', on);
                t.setAttribute('aria-selected', on ? 'true' : 'false');
            });
            if (resetScroll) scroll.scrollLeft = 0;
        }

        function refreshTabs() {
            const both = tabs.find((t) => t.dataset.innView === 'floors');
            if (both) both.style.display = canShowBoth() ? '' : 'none';
            if (current === 'floors' && !canShowBoth()) setView('first', true);
        }

        tabs.forEach((t) => t.addEventListener('click', () => setView(t.dataset.innView, true)));
        window.addEventListener('resize', refreshTabs);
        refreshTabs();
        setView(canShowBoth() ? 'floors' : 'first', true);
    })();
