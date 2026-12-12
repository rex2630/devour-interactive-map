(function () {
    const svg = document.getElementById('svg-manor');
    const wrap = document.getElementById('map-manor-wrapper');
    const tabs = Array.from(document.querySelectorAll('#manor-view-tabs .inn-tab'));
    if (!svg || !wrap || !tabs.length) return;
    const views = {
        all: { box: '0 0 2048 1152', groups: ['manor-ground-floor', 'manor-second-floor', 'manor-underground'], fit: 'all' },
        // Tighter, complete bounds: include the headings and all outer walls with breathing room.
        ground: { box: '85 75 900 1035', groups: ['manor-ground-floor'], fit: 'single' },
        second: { box: '995 85 690 390', groups: ['manor-second-floor'], fit: 'single' },
        underground: { box: '1070 640 850 390', groups: ['manor-underground'], fit: 'single' }
    };
    function setView(name) {
        const view = views[name] || views.all;
        svg.setAttribute('viewBox', view.box);
        // In single-floor mode constrain the SVG by viewport height as well as width.
        // This prevents tall ground-floor artwork from being zoomed/cropped on screen.
        if (name === 'all') {
            svg.style.width = '100%';
            svg.style.height = 'auto';
            svg.style.maxHeight = 'none';
            svg.style.maxWidth = '100%';
        } else {
            svg.style.width = '100%';
            svg.style.height = 'auto';
            svg.style.maxHeight = '78vh';
            svg.style.maxWidth = '100%';
        }
        svg.style.minWidth = '0';
        Object.keys(views).filter(key => key !== 'all').forEach(key => {
            const group = document.getElementById(views[key].groups[0]);
            if (group) group.style.display = (name === 'all' || key === name) ? '' : 'none';
        });
        const graveLayer = document.getElementById('manor-spawn-layer');
        if (graveLayer) graveLayer.style.display = (name === 'all' || name === 'ground') ? '' : 'none';
        tabs.forEach(tab => {
            const active = tab.dataset.manorView === name;
            tab.classList.toggle('active', active);
            tab.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        try { sessionStorage.setItem('manor-map-view', name); } catch (_) {}
    }
    tabs.forEach(tab => tab.addEventListener('click', () => setView(tab.dataset.manorView)));
    // The manor opens in the full overview, matching the Inn's default 'Both floors' view.
    setView('all');
})();
