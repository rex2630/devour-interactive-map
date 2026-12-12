(function () {
            'use strict';

            // =========================================================================
            // 1. REDESIGNED RITUAL SYMBOLS (Sharp dark-horror / grunge aesthetic)
            // =========================================================================
            // Inner coordinates are centered around (0, 0) within a [-13, 13] badge radius.
            const RITUAL_SYMBOLS = [
                {
                    id: 'ouroboros',
                    label: 'Ouroboros',
                    svgInner: `
                        <path d="M 1.5 -9.5 C -4.8 -9.5 -9.5 -4.8 -9.5 1.5 C -9.5 6.8 -5.4 10 0 10 C 5.6 10 9.5 6.1 9.5 0.5 C 9.5 -2.2 8.4 -4.5 6.6 -6.2 L 8.2 -8.4 L 3.8 -8.1 L 5.2 -4.1 L 6.3 -5.6 C 7.5 -4.1 8.1 -2.1 8.1 0.5 C 8.1 5.2 4.7 8.5 0 8.5 C -4.6 8.5 -8 5.6 -8 1.5 C -8 -3.8 -4.1 -7.9 1.5 -7.9 C 3.4 -7.9 5.1 -7.4 6.5 -6.5 L 7.2 -7.7 C 5.6 -8.8 3.6 -9.5 1.5 -9.5 Z" fill="#ffffff"/>
                        <path d="M -8.8 -2.5 L -10.3 -1.2 L -8.6 0.2 Z M 8.8 3.2 L 10.2 4.6 L 8.3 5.7 Z M -2.2 9.4 L -1.1 10.8 L 0.4 9.5 Z" fill="#ffffff"/>
                    `
                },
                {
                    id: 'skull',
                    label: 'Skull',
                    svgInner: `
                        <path d="M 0 -9.8 C -5.4 -9.8 -8.6 -6.2 -8.6 -1.6 C -8.6 1.2 -7.3 3.2 -5.4 4.5 L -4.8 9.2 L -2.3 9.2 L -2.1 6.9 L -0.9 6.9 L -0.7 9.4 L 0.7 9.4 L 0.9 6.9 L 2.1 6.9 L 2.3 9.2 L 4.8 9.2 L 5.4 4.5 C 7.3 3.2 8.6 1.2 8.6 -1.6 C 8.6 -6.2 5.4 -9.8 0 -9.8 Z" fill="#ffffff"/>
                        <polygon points="-5.3,-2.5 -1.8,-1.3 -2.6,1.8 -5.8,1.1" fill="#c81414"/>
                        <polygon points="5.3,-2.5 1.8,-1.3 2.6,1.8 5.8,1.1" fill="#c81414"/>
                        <polygon points="0,1.2 -1.4,4.2 1.4,4.2" fill="#c81414"/>
                    `
                },
                {
                    id: 'pyramid',
                    label: 'Pyramid',
                    svgInner: `
                        <polygon points="0,-10.2 -10.5,8.6 10.5,8.6" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="miter"/>
                        <polygon points="0,-10.2 -3.6,8.6 3.6,8.6" fill="#ffffff" opacity="0.28"/>
                        <line x1="-6.8" y1="2.2" x2="6.8" y2="2.2" stroke="#ffffff" stroke-width="1.5"/>
                        <line x1="-8.7" y1="5.5" x2="8.7" y2="5.5" stroke="#ffffff" stroke-width="1.5"/>
                        <line x1="0" y1="-10.2" x2="0" y2="8.6" stroke="#ffffff" stroke-width="1.2"/>
                    `
                },
                {
                    id: 'pentagram',
                    label: 'Pentagram',
                    svgInner: `
                        <circle cx="0" cy="0" r="9.6" fill="none" stroke="#ffffff" stroke-width="1.5"/>
                        <polygon points="0,9.4 -5.7,-7.7 9.2,2.9 -9.2,2.9 5.7,-7.7" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="miter"/>
                        <polygon points="0,9.4 -2.2,2.9 2.2,2.9" fill="#ffffff"/>
                    `
                },
                {
                    id: 'hourglass',
                    label: 'Hourglass',
                    svgInner: `
                        <rect x="-7.5" y="-9.5" width="15" height="2" fill="#ffffff"/>
                        <rect x="-7.5" y="7.5" width="15" height="2" fill="#ffffff"/>
                        <path d="M -6 -7.5 L 6 -7.5 L 1.4 -0.4 L 1.4 0.4 L 6 7.5 L -6 7.5 L -1.4 0.4 L -1.4 -0.4 Z" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="miter"/>
                        <polygon points="-3.8,-4.2 3.8,-4.2 0.6,-0.5 -0.6,-0.5" fill="#ffffff"/>
                        <polygon points="-2.5,7.2 2.5,7.2 0,3.2" fill="#ffffff"/>
                    `
                },
                {
                    id: 'horns',
                    label: 'Horns (Ram)',
                    svgInner: `
                        <path d="M -2.6 -3.8 C -5.8 -9.8 -11.4 -8.8 -11.2 -4.2 C -11 -1.1 -7.8 -0.4 -6.2 -2.2 C -5.2 -3.3 -6.5 -5.1 -8 -4.4 C -8.8 -4 -8.6 -2.6 -7.5 -2.6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="square"/>
                        <path d="M 2.6 -3.8 C 5.8 -9.8 11.4 -8.8 11.2 -4.2 C 11 -1.1 7.8 -0.4 6.2 -2.2 C 5.2 -3.3 6.5 -5.1 8 -4.4 C 8.8 -4 8.6 -2.6 7.5 -2.6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="square"/>
                        <polygon points="-4.6,-4.2 4.6,-4.2 2.6,3.6 0,9.8 -2.6,3.6" fill="#ffffff"/>
                        <polygon points="-2.4,-2.4 -0.8,-1.5 -1.6,-0.2" fill="#c81414"/>
                        <polygon points="2.4,-2.4 0.8,-1.5 1.6,-0.2" fill="#c81414"/>
                    `
                },
                {
                    id: 'eye',
                    label: 'Eye',
                    svgInner: `
                        <path d="M -10.5 0 C -6.2 -6.2 6.2 -6.2 10.5 0 C 6.2 6.2 -6.2 6.2 -10.5 0 Z" fill="none" stroke="#ffffff" stroke-width="1.7"/>
                        <circle cx="0" cy="0" r="3.4" fill="#ffffff"/>
                        <rect x="-0.8" y="-3.4" width="1.6" height="6.8" fill="#c81414"/>
                        <path d="M -7 -4.5 L -9 -7.2 M 0 -5.6 L 0 -8.8 M 7 -4.5 L 9 -7.2 M -5.5 4.8 L -7.2 7.5 M 5.5 4.8 L 7.2 7.5" stroke="#ffffff" stroke-width="1.4" stroke-linecap="square"/>
                    `
                },
                {
                    id: 'dagger',
                    label: 'Dagger',
                    svgInner: `
                        <polygon points="0,-10.6 -2.5,-4.2 -2.1,3.2 2.1,3.2 2.5,-4.2" fill="#ffffff"/>
                        <line x1="0" y1="-8.8" x2="0" y2="2.6" stroke="#c81414" stroke-width="1.1"/>
                        <polygon points="-7.2,3.4 0,2.2 7.2,3.4 5.4,5.4 0,4.5 -5.4,5.4" fill="#ffffff"/>
                        <rect x="-1.4" y="4.8" width="2.8" height="4.4" fill="#ffffff"/>
                        <polygon points="-2.8,9.2 2.8,9.2 1.8,10.8 -1.8,10.8" fill="#ffffff"/>
                    `
                },
                {
                    id: 'cross',
                    label: 'Inverted Cross',
                    svgInner: `
                        <rect x="-1.7" y="-9.8" width="3.4" height="19.6" fill="#ffffff"/>
                        <rect x="-7.6" y="2.2" width="15.2" height="3.3" fill="#ffffff"/>
                        <polygon points="-1.7,-9.8 1.7,-9.8 0,-11.6" fill="#ffffff"/>
                        <polygon points="-7.6,2.2 -7.6,5.5 -9.5,3.85" fill="#ffffff"/>
                        <polygon points="7.6,2.2 7.6,5.5 9.5,3.85" fill="#ffffff"/>
                    `
                },
                {
                    id: 'fire',
                    label: 'Fire',
                    svgInner: `
                        <path d="M 0.8 -10.5 C 3.8 -6.6 7.8 -4.1 7.8 1.4 C 7.8 6.2 4.3 9.8 0 9.8 C -4.6 9.8 -8 6.4 -8 1.8 C -8 -1.6 -5.8 -4.3 -3.5 -6.2 C -3.8 -3.8 -2.6 -2.3 -1.2 -2.3 C -2.8 -5.4 -1.6 -8.5 0.8 -10.5 Z" fill="#ffffff"/>
                        <path d="M 0 1.4 C 1.9 3.4 2.8 5.2 2.2 7.2 C 1.5 8.8 -1.2 9.1 -2.4 7.6 C -3.5 6.2 -2.6 3.6 0 1.4 Z" fill="#c81414"/>
                    `
                }
            ];

            const TOWN_SYMBOLS = [
                {
                    id: 'town-icon-01',
                    label: 'Western revolver',
                    svgInner: '<image href="./assets/town-icons/town-icon-01.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-02',
                    label: 'Western cowboy hat',
                    svgInner: '<image href="./assets/town-icons/town-icon-02.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-03',
                    label: 'Pickaxe',
                    svgInner: '<image href="./assets/town-icons/town-icon-03.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-04',
                    label: 'Wooden crate with Z',
                    svgInner: '<image href="./assets/town-icons/town-icon-04.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-05',
                    label: 'Dollar',
                    svgInner: '<image href="./assets/town-icons/town-icon-05.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-06',
                    label: 'Horseshoe',
                    svgInner: '<image href="./assets/town-icons/town-icon-06.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-07',
                    label: 'Bottle',
                    svgInner: '<image href="./assets/town-icons/town-icon-07.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-08',
                    label: 'Western sheriff badge',
                    svgInner: '<image href="./assets/town-icons/town-icon-08.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-09',
                    label: 'Bed',
                    svgInner: '<image href="./assets/town-icons/town-icon-09.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                },
                {
                    id: 'town-icon-10',
                    label: 'Plain black sack',
                    svgInner: '<image href="./assets/town-icons/town-icon-10.png" x="-20" y="-20" width="40" height="40" preserveAspectRatio="xMidYMid meet"/>'
                }
            ];

                        const SYMBOL_MAP = Object.fromEntries([...RITUAL_SYMBOLS, ...TOWN_SYMBOLS].map((s) => [s.id, s]));

            // =========================================================================
            // 2. RED SPAWN DOTS ON FLOOR PLANS (Exact room coordinates, zero overlap)
            // =========================================================================
            const SPAWN_POINTS = {
                inn: [
                    { id: 'inn-f1-ritual', floor: 'First Floor', room: 'Ritual Location', x: 433.30, y: 229.50 },
                    { id: 'inn-f1-garden-left', floor: 'First Floor', room: 'Garden', x: 767.00, y: 243.92 },
                    { id: 'inn-f1-hotel-top1', floor: 'First Floor', room: 'Hotel Room', x: 1011.25, y: 235.86 },
                    { id: 'inn-f1-hotel-top2', floor: 'First Floor', room: 'Hotel Room', x: 1025.96, y: 308.32 },
                    { id: 'inn-f1-rec-left', floor: 'First Floor', room: 'Recreation Room', x: 887.00, y: 372.20 },
                    { id: 'inn-f1-hall-bathing-top', floor: 'First Floor', room: 'Hallway', x: 961.47, y: 443.50 },
                    { id: 'inn-f1-hotel-bot-right', floor: 'First Floor', room: 'Hotel Room', x: 1165.99, y: 672.22 },
                    { id: 'inn-f2-hotel-tl1', floor: 'Second Floor', room: 'Hotel Room', x: 1592.54, y: 187.53 },
                    { id: 'inn-f2-hotel-tl2', floor: 'Second Floor', room: 'Hotel Room', x: 1592.35, y: 267.86 },
                    { id: 'inn-f2-hotel-tr1', floor: 'Second Floor', room: 'Hotel Room', x: 1745.45, y: 325.55 },
                    { id: 'inn-f2-hotel-tr2', floor: 'Second Floor', room: 'Hotel Room', x: 1745.45, y: 423.77 },
                    { id: 'inn-f2-storage', floor: 'Second Floor', room: 'Storage', x: 1585.94, y: 677.89 },
                    { id: 'inn-f2-hotel-bl', floor: 'Second Floor', room: 'Hotel Room', x: 1665.17, y: 666.84 },
                    { id: 'inn-f2-hotel-br', floor: 'Second Floor', room: 'Hotel Room', x: 1762.04, y: 666.84 }
                ],
                manor: [],
                town: [
                    { id: 'town-bank', floor: 'Town', room: 'Bank', x: 550, y: 610, hasFloor: true, symbolId: 'town-icon-05' },
                    { id: 'town-hotel', floor: 'Town', room: 'Hotel', x: 480, y: 310, hasFloor: true, symbolId: 'town-icon-09' },
                    { id: 'town-general-store', floor: 'Town', room: 'General Store', x: 310, y: 400, hasFloor: true, symbolId: 'town-icon-10' },
                    { id: 'town-saloon', floor: 'Town', room: 'Saloon', x: 775, y: 490, hasFloor: true, symbolId: 'town-icon-07' },
                    { id: 'town-sheriffs-office', floor: 'Town', room: "Sheriff's Office", x: 675, y: 280, hasFloor: true, symbolId: 'town-icon-08' },
                    { id: 'town-mine', floor: 'Town', room: 'Mine', x: 620, y: 120, hasFloor: false, symbolId: 'town-icon-03' },
                    { id: 'town-storage', floor: 'Town', room: 'Storage / Warehouse', x: 625, y: 570, hasFloor: false, symbolId: 'town-icon-04' },
                    { id: 'town-stables', floor: 'Town', room: 'Stables', x: 170, y: 580, hasFloor: false, symbolId: 'town-icon-06' },
                    { id: 'town-clothing-store', floor: 'Town', room: 'Clothing Store', x: 850, y: 220, hasFloor: true, symbolId: 'town-icon-02' },
                    { id: 'town-gun-store', floor: 'Town', room: 'Gun Store', x: 970, y: 415, hasFloor: true, symbolId: 'town-icon-01' }
                ]
            };

            const MANOR_GRAVES = [
                // Positions aligned to the user's annotated ground-floor screenshot.
                { id: 'manor-grave-statue', floor: 'Ground Floor', room: 'Statue', x: 315, y: 430 },
                { id: 'manor-grave-front-east', floor: 'Ground Floor', room: 'Front Garden', x: 790, y: 540 },
                { id: 'manor-grave-house-west', floor: 'Ground Floor', room: 'House Entrance', x: 435, y: 600 },
                { id: 'manor-grave-house-center', floor: 'Ground Floor', room: 'House Entrance', x: 550, y: 600 },
                { id: 'manor-grave-house-east', floor: 'Ground Floor', room: 'House Entrance', x: 645, y: 570 },
                { id: 'manor-grave-back-north', floor: 'Ground Floor', room: 'Back Garden', x: 450, y: 860 },
                { id: 'manor-grave-east-path', floor: 'Ground Floor', room: 'Garden Path', x: 865, y: 855 },
                { id: 'manor-grave-back-south', floor: 'Ground Floor', room: 'Back Garden', x: 450, y: 995 },
                { id: 'manor-grave-gazebo', floor: 'Ground Floor', room: 'Gazebo', x: 750, y: 965 },
                { id: 'manor-grave-back-east', floor: 'Ground Floor', room: 'Back Garden', x: 560, y: 1000 }
            ];
            const MANOR_HEADS = Array.from({ length: 10 }, (_, i) => ({
                id: `head-${String(i + 1).padStart(2, '0')}`,
                label: `Head ${i + 1}`,
                src: `./assets/manor-head-${String(i + 1).padStart(2, '0')}.jpg`
            }));
            const ALL_GRAVE_IDS = new Set(MANOR_GRAVES.map((p) => p.id));
            const TOWN_FLOOR_IDS = new Set(SPAWN_POINTS.town.filter((p) => p.hasFloor).map((p) => p.id));

            const ALL_SPAWN_IDS = new Set([
                ...SPAWN_POINTS.inn.map((p) => p.id),
                ...SPAWN_POINTS.manor.map((p) => p.id),
                ...SPAWN_POINTS.town.map((p) => p.id)
            ]);

            // =========================================================================
            // 3. APPLICATION STATE & DOM REFERENCES
            // =========================================================================
            const DEFAULT_ROOM = 'BMU394';

            function getInitialRoomCode() {
                try {
                    const params = new URLSearchParams(window.location.search);
                    const code = (params.get('room') || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
                    return code || DEFAULT_ROOM;
                } catch (_) {
                    return DEFAULT_ROOM;
                }
            }

            function getInitialMap() {
                try {
                    const value = new URLSearchParams(location.search).get('map');
                    return ['inn', 'town', 'manor'].includes((value || '').toLowerCase()) ? value.toLowerCase() : 'inn';
                } catch (_) { return 'inn'; }
            }

            function generateRoomCode() {
                const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
                let code = '';
                for (let i = 0; i < 6; i++) {
                    code += chars.charAt(Math.floor(Math.random() * chars.length));
                }
                return code;
            }

            function createDefaultAssignments() {
                const obj = {};
                ALL_SPAWN_IDS.forEach((id) => {
                    obj[id] = null;
                });
                return obj;
            }

            const state = {
                roomCode: getInitialRoomCode(),
                activeMap: getInitialMap(),
                streamerMode: false,
                assignments: createDefaultAssignments(),
                townFloors: Object.fromEntries(SPAWN_POINTS.town.map((p) => [p.id, 0])),
                graveAssignments: Object.fromEntries(MANOR_GRAVES.map((p) => [p.id, null])),
                selectedSpotId: null,
                selectedSpotType: 'ritual',
                peerId: null,
                isHost: false,
                hostConn: null,
                clientConns: new Map()
            };

            let peerInstance = null;
            let reconnectTimer = null;

            const dom = {
                statusDot: document.getElementById('status-dot'),
                connectionStatus: document.getElementById('connection-status'),
                peerCountBadge: document.getElementById('peer-count-badge'),
                clearAllBtn: document.getElementById('clear-all-btn'),
                toastBanner: document.getElementById('toast-banner'),
                mapInnWrapper: document.getElementById('map-inn-wrapper'),
                mapManorWrapper: document.getElementById('map-manor-wrapper'),
                mapTownWrapper: document.getElementById('map-town-wrapper'),
                mapSoonWrapper: document.getElementById('map-soon-wrapper'),
                innSpawnLayer: document.getElementById('inn-spawn-layer'),
                townSpawnLayer: document.getElementById('town-spawn-layer'),
                manorSpawnLayer: document.getElementById('manor-spawn-layer'),
                btnMapManor: document.getElementById('btn-map-manor'),
                btnMapTown: document.getElementById('btn-map-town'),
                btnMapInn: document.getElementById('btn-map-inn'),
                btnShareRoom: document.getElementById('btn-share-room'),
                btnStreamerMode: document.getElementById('btn-streamer-mode'),
                streamerModeLabel: document.getElementById('streamer-mode-label'),
                streamerEyeIcon: document.getElementById('streamer-eye-icon'),
                roomCodeInput: document.getElementById('room-code-input'),
                btnCopyCode: document.getElementById('btn-copy-code'),
                btnJoinRoom: document.getElementById('btn-join-room'),
                btnCreateRoom: document.getElementById('btn-create-room'),
                popover: document.getElementById('symbol-popover'),
                popoverSpotTitle: document.getElementById('popover-spot-title'),
                popoverSymbolsGrid: document.getElementById('popover-symbols-grid'),
                graveHeadsGrid: document.getElementById('grave-heads-grid'),
                popoverCloseBtn: document.getElementById('popover-close-btn'),
                popoverClearBtn: document.getElementById('popover-clear-btn')
            };

            // =========================================================================
            // 4. UI HELPERS & CLIPBOARD / URL SYNC
            // =========================================================================
            let toastTimeout = null;
            function showToast(message) {
                if (!dom.toastBanner) return;
                dom.toastBanner.textContent = message;
                dom.toastBanner.classList.remove('opacity-0');
                dom.toastBanner.classList.add('opacity-100');
                clearTimeout(toastTimeout);
                toastTimeout = setTimeout(() => {
                    dom.toastBanner.classList.remove('opacity-100');
                    dom.toastBanner.classList.add('opacity-0');
                }, 2200);
            }

            function copyToClipboard(text, successMsg) {
                try {
                    const tempInput = document.createElement('textarea');
                    tempInput.value = text;
                    tempInput.setAttribute('readonly', '');
                    tempInput.style.position = 'fixed';
                    tempInput.style.left = '-9999px';
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    document.execCommand('copy');
                    document.body.removeChild(tempInput);
                    showToast(successMsg || 'Copied!');
                } catch (_) {
                    showToast('Copy failed');
                }
            }

            function updateUrlRoomParam(code) {
                try {
                    const url = new URL(window.location.href);
                    url.searchParams.set('room', code);
                    url.searchParams.set('map', state.activeMap);
                    window.history.replaceState({}, '', url.toString());
                } catch (_) {
                    // Ignore history API restrictions in sandboxed iframes
                }
            }

            function getShareUrl() {
                try {
                    const url = new URL(window.location.href);
                    url.searchParams.set('room', state.roomCode);
                    url.searchParams.set('map', state.activeMap);
                    return url.toString();
                } catch (_) {
                    return `?room=${encodeURIComponent(state.roomCode)}`;
                }
            }

            function localizeConnectionStatus(text) {
                if (language !== 'cs') return text;
                return text
                    .replace(/^Connecting to room\.\.\.$/, 'Připojování k místnosti...')
                    .replace(/^Connecting to room (.+)\.\.\.$/, 'Připojování k místnosti $1...')
                    .replace(/^Reconnecting to room (.+)\.\.\.$/, 'Opětovné připojování k místnosti $1...')
                    .replace(/^Online in the room (.+) \(Host\)$/, 'Online v místnosti $1 (hostitel)')
                    .replace(/^Online in the room (.+)$/, 'Online v místnosti $1')
                    .replace(/^Local mode in room (.+) \(PeerJS offline\)$/, 'Místní režim v místnosti $1 (PeerJS offline)')
                    .replace(/^Connection issue in room (.+)$/, 'Problém s připojením k místnosti $1')
                    .replace(/^Offline \/ Retry room (.+)$/, 'Offline / Zkusit znovu místnost $1');
            }

            let rawConnectionStatusText = 'Connecting to room...';
            let rawConnectionStatusMode = 'connecting';
            function updateConnectionStatusUI(text, mode) {
                rawConnectionStatusText = text;
                rawConnectionStatusMode = mode;
                dom.connectionStatus.textContent = localizeConnectionStatus(text);
                dom.statusDot.className = 'inline-block w-2.5 h-2.5 rounded-full';

                if (mode === 'online') {
                    dom.connectionStatus.className = 'text-sm sm:text-base font-normal tracking-wide text-[#2ecc71]';
                    dom.statusDot.classList.add('bg-[#2ecc71]');
                } else if (mode === 'connecting') {
                    dom.connectionStatus.className = 'text-sm sm:text-base font-normal tracking-wide text-amber-400';
                    dom.statusDot.classList.add('bg-amber-400', 'animate-pulse');
                } else {
                    dom.connectionStatus.className = 'text-sm sm:text-base font-normal tracking-wide text-rose-400';
                    dom.statusDot.classList.add('bg-rose-500');
                }
            }

            function updatePeerCountBadge() {
                let totalPlayers = 1;
                if (state.isHost) {
                    totalPlayers = 1 + state.clientConns.size;
                } else if (state.hostConn && state.hostConn.open) {
                    totalPlayers = 2;
                }
                dom.peerCountBadge.textContent = language === 'cs'
                    ? (totalPlayers === 1 ? '1 hráč připojen' : `${totalPlayers} hráči připojeni`)
                    : (totalPlayers === 1 ? '1 player connected' : `${totalPlayers} players connected`);
            }

            function updateStreamerModeUI() {
                if (state.streamerMode) {
                    dom.streamerModeLabel.dataset.mode = 'on';
                    dom.streamerModeLabel.textContent = language === 'cs' ? 'Streamovací režim: ZAPNUTO' : 'Streamer Mode: ON';
                    dom.roomCodeInput.classList.add('streamer-blur');
                    dom.streamerEyeIcon.innerHTML = `
                        <path d="M12 6.5c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.44-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 6.63 11.35 6.5 12 6.5zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                    `;
                } else {
                    dom.streamerModeLabel.dataset.mode = 'off';
                    dom.streamerModeLabel.textContent = language === 'cs' ? 'Streamovací režim: VYPNUTO' : 'Streamer Mode: OFF';
                    dom.roomCodeInput.classList.remove('streamer-blur');
                    dom.streamerEyeIcon.innerHTML = `
                        <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                    `;
                }
            }

            const TEXT = {
                en: {
                    'GROUND FLOOR':'GROUND FLOOR','SECOND FLOOR':'SECOND FLOOR','UNDERGROUND':'UNDERGROUND','START LOCATION':'START LOCATION','BATHROOM':'BATHROOM','DOWNSTAIRS BATHROOM':'DOWNSTAIRS BATHROOM','STATUE':'STATUE','FRONT GARDEN':'FRONT GARDEN','SITTING ROOM':'SITTING ROOM','LOBBY':'LOBBY','CLOSET':'CLOSET','SHED':'SHED','BACK GARDEN':'BACK GARDEN','GAZEBO':'GAZEBO','CRYPT ENTRANCE':'CRYPT ENTRANCE','CRYPT':'CRYPT','PAINTING ROOM':'PAINTING ROOM','LEFT WING HALLWAY':'LEFT WING HALLWAY','UPSTAIRS LOBBY':'UPSTAIRS LOBBY','RIGHT WING HALLWAY':'RIGHT WING HALLWAY','MASTER BEDROOM':'MASTER BEDROOM','CHILDRENS BEDROOM':"CHILDREN'S BEDROOM",'UPSTAIRS BATHROOM':'UPSTAIRS BATHROOM','TUNNEL':'TUNNEL','hint-click-spawn':'Click any red spawn dot on the map to assign or change a ritual symbol','Language':'Language','Share room':'Share room','Inn':'Inn','Town':'Town','Manor':'Manor','Map List':'Map List',
                    'ALTAR':'ALTAR','ATTIC GALLERY':'ATTIC GALLERY','Assign Symbol':'Assign Symbol','BALCONY':'BALCONY','BATHING':'BATHING','BATHROOM':'BATHROOM',
                    'Both floors':'Both floors','CAVES':'CAVES','CELLAR':'CELLAR','CHANGING':'CHANGING','CHANGING AREA':'CHANGING AREA','CORRIDORS':'CORRIDORS',
                    'COURTYARD':'COURTYARD','Clear All Symbols':'Clear All Symbols','Clear Spot (Red Dot)':'Clear Spot (Red Dot)','Copied to clipboard!':'Copied to clipboard!',
                    'Create':'Create','DINING ROOM':'DINING ROOM','ENTRANCE':'ENTRANCE','FIRST FLOOR':'FIRST FLOOR','FOYER':'FOYER','First floor':'First floor',
                    'GARDEN':'GARDEN','GRAND STAIR':'GRAND STAIR','GUEST ROOM':'GUEST ROOM','Game room':'Game room','HOTEL':'HOTEL','INDOOR':'INDOOR',
                    'Join':'Join','KITCHEN':'KITCHEN','LAUNDRY':'LAUNDRY','LIBRARY':'LIBRARY','LOCATION':'LOCATION','LONG GALLERY':'LONG GALLERY',
                    'MAIN HALL':'MAIN HALL','MASTER ROOM':'MASTER ROOM','Name':'Name','ONSEN':'ONSEN','RECEPTION':'RECEPTION','RECREATION':'RECREATION',
                    'RITUAL':'RITUAL','RITUAL ATTIC':'RITUAL ATTIC','ROOM':'ROOM','SECOND FLOOR':'SECOND FLOOR','SECOND FLOOR & ATTIC':'SECOND FLOOR & ATTIC',
                    'SIDE ROOM':'SIDE ROOM','SOON...':'SOON...','MINE':'MINE','HOTEL':'HOTEL','GENERAL STORE':'GENERAL STORE','GUN STORE':'GUN STORE','STORAGE':'STORAGE','SHERIFF OFFICE':'SHERIFF OFFICE','OFFICE':'OFFICE','CLOTHING STORE':'CLOTHING STORE','STORE':'STORE','HEALTH STORE':'HEALTH STORE','MAIN STRIP':'MAIN STRIP','STABLES':'STABLES','BANK':'BANK','SALOON':'SALOON','WEAPON STORE':'WEAPON STORE','WINDMILL':'WINDMILL','HOLE FROM ROOF INTO BANK':'HOLE FROM ROOF INTO BANK','CHURCH':'CHURCH','RITUAL AREA':'RITUAL AREA','GRAVEYARD':'GRAVEYARD','START LOCATION':'START LOCATION','LOCATION':'LOCATION','STORAGE':'STORAGE','STUDY':'STUDY','Second floor':'Second floor',
                    'Streamer Mode: OFF':'Streamer Mode: OFF','red spawn dot':'red spawn dot','UPPER HALL':'UPPER HALL','VERANDA':'VERANDA'
                },
                cs: {
                    'GROUND FLOOR':'PŘÍZEMÍ','SECOND FLOOR':'DRUHÉ PODLAŽÍ','UNDERGROUND':'PODZEMÍ','START LOCATION':'STARTOVNÍ MÍSTO','BATHROOM':'KOUPELNA','DOWNSTAIRS BATHROOM':'KOUPELNA V PŘÍZEMÍ','STATUE':'SOCHA','FRONT GARDEN':'PŘEDNÍ ZAHRADA','SITTING ROOM':'OBÝVACÍ POKOJ','LOBBY':'HALA','CLOSET':'ŠATNA','SHED':'KŮLNA','BACK GARDEN':'ZADNÍ ZAHRADA','GAZEBO':'ALTÁN','CRYPT ENTRANCE':'VSTUP DO KRYPTY','CRYPT':'KRYPTA','PAINTING ROOM':'MALÍŘSKÝ POKOJ','LEFT WING HALLWAY':'CHODBA LEVÉHO KŘÍDLA','UPSTAIRS LOBBY':'HORNÍ HALA','RIGHT WING HALLWAY':'CHODBA PRAVÉHO KŘÍDLA','MASTER BEDROOM':'HLAVNÍ LOŽNICE','CHILDRENS BEDROOM':'DĚTSKÝ POKOJ','UPSTAIRS BATHROOM':'HORNÍ KOUPELNA','TUNNEL':'TUNEL','hint-click-spawn':'Klikni na libovolný červený bod spawnu na mapě a přiřaď nebo změň rituální symbol','Language':'Jazyk','Share room':'Sdílet místnost','Inn':'Hostinec','Town':'Město','Manor':'Sídlo','Map List':'Seznam map',
                    'ALTAR':'OLTÁŘ','ATTIC GALLERY':'PODKROVNÍ GALERIE','Assign Symbol':'Přiřadit symbol','BALCONY':'BALKON','BATHING':'KOUPÁNÍ','BATHROOM':'KOUPELNA',
                    'Both floors':'Obě podlaží','CAVES':'JESKYNĚ','CELLAR':'SKLEP','CHANGING':'ŠATNA','CHANGING AREA':'ŠATNA','CORRIDORS':'CHODBY',
                    'COURTYARD':'NÁDVOŘÍ','Clear All Symbols':'Smazat všechny symboly','Clear Spot (Red Dot)':'Vymazat místo (červený bod)','Copied to clipboard!':'Zkopírováno do schránky!',
                    'Create':'Vytvořit','DINING ROOM':'JÍDELNA','ENTRANCE':'VSTUP','FIRST FLOOR':'PRVNÍ PODLAŽÍ','FOYER':'PŘEDSÍŇ','First floor':'První podlaží',
                    'GARDEN':'ZAHRADA','GRAND STAIR':'HLAVNÍ SCHODIŠTĚ','GUEST ROOM':'POKOJ PRO HOSTY','Game room':'Herní místnost','HOTEL':'HOTEL','INDOOR':'VNITŘNÍ',
                    'Join':'Připojit se','KITCHEN':'KUCHYNĚ','LAUNDRY':'PRÁDELNA','LIBRARY':'KNIHOVNA','LOCATION':'UMÍSTĚNÍ','LONG GALLERY':'DLOUHÁ GALERIE',
                    'MAIN HALL':'HLAVNÍ SÁL','MASTER ROOM':'HLAVNÍ POKOJ','Name':'Jméno','ONSEN':'ONSEN','RECEPTION':'RECEPCE','RECREATION':'ODPOČINKOVÁ ZÓNA',
                    'RITUAL':'RITUÁL','RITUAL ATTIC':'RITUÁLNÍ PODKROVÍ','ROOM':'POKOJ','SECOND FLOOR':'DRUHÉ PODLAŽÍ','SECOND FLOOR & ATTIC':'DRUHÉ PODLAŽÍ A PODKROVÍ',
                    'SIDE ROOM':'POSTRANNÍ MÍSTNOST','SOON...':'JIŽ BRZY...','MINE':'DŮL','HOTEL':'HOTEL','GENERAL STORE':'OBCHOD SE SMÍŠENÝM ZBOŽÍM','GUN STORE':'PRODEJNA ZBRANÍ','STORAGE':'SKLAD','SHERIFF OFFICE':'ŠERIFOVA KANCELÁŘ','OFFICE':'KANCELÁŘ','CLOTHING STORE':'OBCHOD S ODĚVY','STORE':'OBCHOD','HEALTH STORE':'LÉKÁRNA','MAIN STRIP':'HLAVNÍ ULICE','STABLES':'STÁJE','BANK':'BANKA','SALOON':'SALÓN','WEAPON STORE':'ZBROJNICe','WINDMILL':'VĚTRNÝ MLÝN','HOLE FROM ROOF INTO BANK':'OTVOR ZE STŘECHY DO BANKY','CHURCH':'KOSTEL','RITUAL AREA':'RITUÁLNÍ MÍSTO','GRAVEYARD':'HŘBITOV','START LOCATION':'START','LOCATION':'MÍSTO','STORAGE':'SKLAD','STUDY':'PRACOVNA','Second floor':'Druhé podlaží',
                    'Streamer Mode: OFF':'Streamovací režim: VYPNUTO','red spawn dot':'červený bod spawnu','UPPER HALL':'HORNÍ CHODBA','VERANDA':'VERANDA'
                }
            };
            let language = (() => {
                try {
                    const saved = localStorage.getItem('inn-map-language');
                    if (saved === 'cs' || saved === 'en') return saved;
                } catch (_) {}
                return (navigator.language || navigator.userLanguage || 'en').toLowerCase().startsWith('cs') ? 'cs' : 'en';
            })();
            function applyLanguage(lang) {
                language = TEXT[lang] ? lang : 'en';
                document.documentElement.lang = language;
                const mapTitleNames = language === 'cs' ? { inn: 'Hostinec', town: 'Město', manor: 'Sídlo' } : { inn: 'Inn', town: 'Town', manor: 'Manor' };
                document.title = 'Devour Map | ' + (mapTitleNames[state.activeMap] || mapTitleNames.inn);
                document.querySelectorAll('[data-i18n]').forEach(el => {
                    const key = el.dataset.i18n;
                    const translated = TEXT[language][key];
                    if (translated !== undefined) {
                        const multi = el.dataset.manorMultiline;
                        if (multi) {
                            const lines = multi === 'start'
                                ? (language === 'cs' ? ['STARTOVNÍ', 'LOKACE'] : ['START', 'LOCATION'])
                                : multi === 'bath'
                                    ? (language === 'cs' ? ['KOUPELNA', 'V PŘÍZEMÍ'] : ['DOWNSTAIRS', 'BATHROOM'])
                                    : multi === 'bankhole'
                                        ? (language === 'cs' ? ['OTVOR ZE STŘECHY', 'DO BANKY'] : ['HOLE FROM ROOF', 'INTO BANK'])
                                        : (language === 'cs' ? ['VSTUP DO', 'KRYPTY'] : ['CRYPT', 'ENTRANCE']);
                            el.replaceChildren(...lines.map((line, i) => {
                                const span = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
                                span.setAttribute('x', el.getAttribute('x'));
                                span.setAttribute('dy', multi === 'bath' ? (i === 0 ? '-6' : '13') : (i === 0 ? '0' : '11'));
                                if (multi === 'bath') {
                                    span.setAttribute('textLength', '48');
                                    span.setAttribute('lengthAdjust', 'spacingAndGlyphs');
                                }
                                span.textContent = line;
                                return span;
                            }));
                        } else {
                            el.textContent = translated;
                        }
                    }
                });
                const streamer = document.getElementById('streamer-mode-label');
                if (streamer) {
                    const isOn = streamer.dataset.mode === 'on' || streamer.textContent.includes('ON');
                    streamer.textContent = language === 'cs'
                        ? (isOn ? 'Streamovací režim: ZAPNUTO' : 'Streamovací režim: VYPNUTO')
                        : (isOn ? 'Streamer Mode: ON' : 'Streamer Mode: OFF');
                }
                updatePeerCountBadge();
                // Re-render the live connection message in the newly selected language.
                if (dom.connectionStatus) {
                    dom.connectionStatus.textContent = localizeConnectionStatus(rawConnectionStatusText);
                }
                ['en','cs'].forEach(code => {
                    const b = document.getElementById('btn-lang-' + code);
                    if (!b) return;
                    b.classList.toggle('bg-[#dc2626]', code === language);
                    b.classList.toggle('border-[#dc2626]', code === language);
                    b.classList.toggle('bg-transparent', code !== language);
                });
                try { localStorage.setItem('inn-map-language', language); } catch (_) {}
            }

            function setActiveMap(mapName, shouldBroadcast = true) {
                if (!['inn', 'town', 'manor'].includes(mapName)) return;
                state.activeMap = mapName;
                const mapTitleNames = language === 'cs' ? { inn: 'Hostinec', town: 'Město', manor: 'Sídlo' } : { inn: 'Inn', town: 'Town', manor: 'Manor' };
                document.title = 'Devour Map | ' + mapTitleNames[mapName];
                closeSymbolPopover();

                if (dom.mapInnWrapper) dom.mapInnWrapper.classList.toggle('hidden', mapName !== 'inn');
                if (dom.mapManorWrapper) dom.mapManorWrapper.classList.toggle('hidden', mapName !== 'manor');
                if (dom.mapTownWrapper) dom.mapTownWrapper.classList.toggle('hidden', mapName !== 'town');
                if (dom.mapSoonWrapper) dom.mapSoonWrapper.classList.add('hidden');

                [[dom.btnMapInn, 'inn'], [dom.btnMapTown, 'town'], [dom.btnMapManor, 'manor']].forEach(([button, key]) => {
                    if (!button) return;
                    const selected = mapName === key;
                    button.classList.toggle('bg-[#dc2626]', selected);
                    button.classList.toggle('border-[#dc2626]', selected);
                    button.classList.toggle('bg-transparent', !selected);
                    button.classList.toggle('border-white/80', !selected);
                    button.classList.toggle('hover:bg-[#b91c1c]', selected);
                    button.classList.toggle('hover:bg-white/10', !selected);
                    button.setAttribute('aria-pressed', selected ? 'true' : 'false');
                    button.dataset.selected = selected ? 'true' : 'false';
                });

                renderSpawnLayers();
                updateUrlRoomParam(state.roomCode);

                if (shouldBroadcast) {
                    broadcastStateUpdate({ activeMap: state.activeMap });
                }
            }

            function createSvgElement(tag, attrs = {}) {
                const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
                for (const [k, v] of Object.entries(attrs)) {
                    el.setAttribute(k, String(v));
                }
                return el;
            }

            function renderManorGraves(containerEl) {
                containerEl.innerHTML = '';
                MANOR_GRAVES.forEach((spot) => {
                    const assigned = state.graveAssignments[spot.id] || null;
                    const head = MANOR_HEADS.find((item) => item.id === assigned);
                    const g = createSvgElement('g', {
                        class: `manor-grave-node${state.selectedSpotId === spot.id ? ' active-selected' : ''}`,
                        transform: `translate(${spot.x}, ${spot.y})`,
                        'data-spot-id': spot.id,
                        role: 'button',
                        tabindex: '0',
                        'aria-label': `${spot.room} grave${head ? `, ${head.label}` : ', unassigned'}`
                    });
                    // Large invisible hit target keeps the grave easy to select.
                    g.appendChild(createSvgElement('rect', {
                        x: -24, y: -34, width: 48, height: 68,
                        fill: 'transparent', stroke: 'transparent'
                    }));
                    if (head) {
                        g.appendChild(createSvgElement('rect', {
                            x: -21, y: -31, width: 42, height: 62,
                            fill: '#080808', stroke: '#e02020', 'stroke-width': 3
                        }));
                        const image = createSvgElement('image', {
                            href: head.src, x: -18, y: -28, width: 36, height: 56,
                            preserveAspectRatio: 'xMidYMid slice',
                            'pointer-events': 'none'
                        });
                        g.appendChild(image);
                    } else {
                        g.appendChild(createSvgElement('rect', {
                            x: -21, y: -31, width: 42, height: 62,
                            fill: 'none', stroke: '#ed1717', 'stroke-width': 3
                        }));
                        g.appendChild(createSvgElement('path', {
                            d: 'M 0,-21 V 21 M -12,0 H 12',
                            fill: 'none', stroke: '#ed1717', 'stroke-width': 2.8,
                            'pointer-events': 'none'
                        }));
                    }
                    g.addEventListener('click', (e) => {
                        e.stopPropagation();
                        openGravePicker(spot);
                    });
                    g.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault(); e.stopPropagation(); openGravePicker(spot);
                        }
                    });
                    containerEl.appendChild(g);
                });
            }

            function openGravePicker(spot) {
                state.selectedSpotId = spot.id;
                state.selectedSpotType = 'grave';
                renderSpawnLayers();
                dom.popoverSpotTitle.textContent = `${spot.room} • Choose a head`;
                dom.popoverClearBtn.textContent = 'Clear Grave';
                dom.popoverSymbolsGrid.classList.add('hidden');
                dom.graveHeadsGrid.classList.remove('hidden');
                highlightSelectedHeadInPicker(state.graveAssignments[spot.id] || null);
                dom.popover.classList.remove('hidden');
                requestAnimationFrame(positionSymbolPopoverForSelectedSpot);
            }

            function buildGraveHeadButtons() {
                dom.graveHeadsGrid.innerHTML = '';
                MANOR_HEADS.forEach((head) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'grave-head-choice';
                    btn.dataset.headId = head.id;
                    btn.title = head.label;
                    btn.setAttribute('aria-label', head.label);
                    const img = document.createElement('img');
                    img.src = head.src; img.alt = head.label;
                    btn.appendChild(img);
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (!state.selectedSpotId || state.selectedSpotType !== 'grave') return;
                        assignHeadToGrave(state.selectedSpotId, head.id);
                        closeSymbolPopover();
                    });
                    dom.graveHeadsGrid.appendChild(btn);
                });
            }

            function highlightSelectedHeadInPicker(headId) {
                dom.graveHeadsGrid.querySelectorAll('.grave-head-choice').forEach((btn) => {
                    btn.classList.toggle('selected-choice', btn.dataset.headId === headId);
                });
            }

            function assignHeadToGrave(spotId, headId, shouldBroadcast = true) {
                if (!ALL_GRAVE_IDS.has(spotId)) return;
                const valid = headId && MANOR_HEADS.some((h) => h.id === headId) ? headId : null;
                state.graveAssignments[spotId] = valid;
                renderSpawnLayers();
                if (shouldBroadcast) broadcastStateUpdate({ graveSpotUpdate: { spotId, headId: valid } });
            }

            function renderSpawnLayerForMap(mapKey, containerEl) {
                containerEl.innerHTML = '';
                if (mapKey === 'manor') {
                    renderManorGraves(containerEl);
                    return;
                }
                const spots = SPAWN_POINTS[mapKey] || [];
                const k = mapKey === 'inn' ? 1.08 : 1;

                spots.forEach((spot) => {
                    const assignedSymbolId = state.assignments[spot.id] || null;
                    const isSelected = state.selectedSpotId === spot.id;

                    const group = createSvgElement('g', {
                        class: `spawn-node${isSelected ? ' active-selected' : ''}`,
                        transform: `translate(${spot.x}, ${spot.y})`,
                        'data-spot-id': spot.id,
                        role: 'button',
                        tabindex: '0',
                        'aria-label': `${spot.floor} - ${spot.room}${mapKey === 'town' ? (assignedSymbolId ? ' - active' : ' - inactive') : ''}`
                    });

                    if (mapKey === 'town') {
                        // A transparent hit target is required because the fixed icon
                        // artwork itself has pointer-events disabled. Keep the whole
                        // building clickable in both inactive and active states.
                        group.setAttribute('pointer-events', 'all');
                        group.appendChild(createSvgElement('circle', {
                            class: 'town-building-hit-area', cx: 0, cy: 0, r: 27,
                            fill: 'transparent', 'pointer-events': 'all'
                        }));

                        // Each town building has a fixed icon. Inactive icons stay grey;
                        // activating a building adds the red circular badge behind it.
                        const fixedSymbol = SYMBOL_MAP[spot.symbolId];
                        const isActive = Boolean(assignedSymbolId);

                        if (isActive) {
                            group.appendChild(createSvgElement('circle', {
                                class: 'assigned-badge-bg', cx: 0, cy: 0, r: 24,
                                'pointer-events': 'none'
                            }));
                        }

                        if (fixedSymbol) {
                            const symbolIcon = createSvgElement('g', {
                                class: `town-building-symbol${isActive ? ' is-active' : ' is-inactive'}`,
                                transform: spot.hasFloor ? 'translate(0 -7) scale(.68)' : 'scale(.9)',
                                'pointer-events': 'none'
                            });
                            symbolIcon.innerHTML = fixedSymbol.svgInner;
                            group.appendChild(symbolIcon);
                        }

                        if (spot.hasFloor) {
                            const selectedFloor = state.townFloors[spot.id] ?? 0;
                            const floorText = createSvgElement('text', {
                                x: -5, y: 19, 'text-anchor': 'middle',
                                'font-size': 10, 'font-weight': 800,
                                fill: isActive ? '#ffffff' : '#a6a6a6', 'pointer-events': 'none'
                            });
                            floorText.textContent = String(selectedFloor);
                            group.appendChild(floorText);

                            const stairs = createSvgElement('g', {
                                transform: 'translate(1 7) scale(.29)',
                                fill: 'none', stroke: isActive ? '#ffffff' : '#999999', 'stroke-width': 4,
                                'stroke-linecap': 'round', 'stroke-linejoin': 'round',
                                'pointer-events': 'none'
                            });
                            stairs.innerHTML = '<path d="M2 28h10V18h10V8h10V-2h10"/>';
                            group.appendChild(stairs);
                        }
                    } else {
                    // Hover / selection highlight ring
                    group.appendChild(createSvgElement('circle', {
                        class: 'spawn-dot-ring',
                        cx: 0,
                        cy: 0,
                        r: (assignedSymbolId ? 15 : 9) * k
                    }));

                    if (assignedSymbolId && SYMBOL_MAP[assignedSymbolId]) {
                        const sym = SYMBOL_MAP[assignedSymbolId];

                        // Red circular badge with crisp white outline
                        group.appendChild(createSvgElement('circle', {
                            class: 'assigned-badge-bg',
                            cx: 0,
                            cy: 0,
                            r: 12.5 * k
                        }));

                        const iconGroup = createSvgElement('g', {
                            'pointer-events': 'none'
                        });
                        iconGroup.innerHTML = sym.svgInner;
                        if (k !== 1) iconGroup.setAttribute('transform', `scale(${k})`);
                        group.appendChild(iconGroup);
                    } else {
                        // Clean red spawn dot
                        group.appendChild(createSvgElement('circle', {
                            class: 'spawn-dot-core',
                            cx: 0,
                            cy: 0,
                            r: 5.5 * k
                        }));
                    }

                    }
                    group.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (mapKey === 'town') {
                            assignSymbolToSpot(spot.id, state.assignments[spot.id] ? null : spot.symbolId);
                            if (spot.hasFloor) openSymbolPopoverForSpot(spot, group);
                            else closeSymbolPopover();
                            return;
                        }
                        openSymbolPopoverForSpot(spot, group);
                    });

                    group.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            if (mapKey === 'town') {
                                assignSymbolToSpot(spot.id, state.assignments[spot.id] ? null : spot.symbolId);
                                if (spot.hasFloor) openSymbolPopoverForSpot(spot, group);
                                else closeSymbolPopover();
                            } else {
                                openSymbolPopoverForSpot(spot, group);
                            }
                        }
                    });

                    containerEl.appendChild(group);
                });
            }

            function renderSpawnLayers() {
                renderSpawnLayerForMap('inn', dom.innSpawnLayer);
                renderSpawnLayerForMap('manor', dom.manorSpawnLayer);
                renderSpawnLayerForMap('town', dom.townSpawnLayer);

                // Re-rendering markers after a multiplayer update must preserve
                // the currently selected floor instead of revealing both floors.
                if (typeof window.__applyInnFloorSpawnVisibility === 'function') {
                    window.__applyInnFloorSpawnVisibility();
                }
            }

            function buildPopoverSymbolButtons() {
                dom.popoverSymbolsGrid.innerHTML = '';
                const isTownSpot = Boolean(state.selectedSpotId && state.selectedSpotId.startsWith('town-'));
                dom.popoverSymbolsGrid.classList.toggle('hidden', isTownSpot);
                dom.graveHeadsGrid.classList.add('hidden');

                const availableSymbols = isTownSpot ? [] : RITUAL_SYMBOLS;
                availableSymbols.forEach((sym) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'symbol-choice-btn';
                    btn.title = sym.label;
                    btn.setAttribute('aria-label', sym.label);
                    btn.setAttribute('data-symbol-id', sym.id);

                    btn.innerHTML = `
                        <svg viewBox="-21 -21 42 42" class="w-9 h-9 overflow-visible" aria-hidden="true">
                            ${sym.svgInner}
                        </svg>
                    `;

                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (!state.selectedSpotId) return;
                        assignSymbolToSpot(state.selectedSpotId, sym.id);
                        closeSymbolPopover();
                    });

                    dom.popoverSymbolsGrid.appendChild(btn);
                });
            }

            function highlightSelectedSymbolInPopover(symbolId) {
                const buttons = dom.popoverSymbolsGrid.querySelectorAll('.symbol-choice-btn');
                buttons.forEach((btn) => {
                    if (btn.getAttribute('data-symbol-id') === symbolId) {
                        btn.classList.add('selected-choice');
                    } else {
                        btn.classList.remove('selected-choice');
                    }
                });
            }

            function positionSymbolPopoverForSelectedSpot() {
                if (!state.selectedSpotId || dom.popover.classList.contains('hidden')) return;

                // renderSpawnLayers() replaces the SVG nodes, so always locate
                // the fresh marker instead of using the detached click target.
                const marker = dom.innSpawnLayer.querySelector(
                    `[data-spot-id="${state.selectedSpotId}"]`
                ) || dom.manorSpawnLayer.querySelector(
                    `[data-spot-id="${state.selectedSpotId}"]`
                ) || dom.townSpawnLayer.querySelector(
                    `[data-spot-id="${state.selectedSpotId}"]`
                );
                if (!marker) return;

                const rect = marker.getBoundingClientRect();
                const margin = 12;
                const gap = 10;
                const popRect = dom.popover.getBoundingClientRect();
                const popWidth = popRect.width || 256;
                const popHeight = popRect.height || 166;

                const roomRight = window.innerWidth - rect.right - margin;
                const roomLeft = rect.left - margin;
                let left;

                if (roomRight >= popWidth + gap) {
                    left = rect.right + gap;
                } else if (roomLeft >= popWidth + gap) {
                    left = rect.left - popWidth - gap;
                } else {
                    // If neither side fits, keep it horizontally centered
                    // around the selected marker and clamp to the viewport.
                    left = rect.left + rect.width / 2 - popWidth / 2;
                    left = Math.max(margin, Math.min(window.innerWidth - popWidth - margin, left));
                }

                let top = rect.top + rect.height / 2 - popHeight / 2;
                top = Math.max(margin, Math.min(window.innerHeight - popHeight - margin, top));

                dom.popover.style.left = `${Math.round(left)}px`;
                dom.popover.style.top = `${Math.round(top)}px`;
            }

            function openSymbolPopoverForSpot(spot, svgGroupEl) {
                state.selectedSpotType = 'ritual';
                dom.popoverSymbolsGrid.classList.remove('hidden');
                dom.graveHeadsGrid.classList.add('hidden');
                state.selectedSpotId = spot.id;
                buildPopoverSymbolButtons();
                renderSpawnLayers();

                const currentSym = state.assignments[spot.id] || null;
                highlightSelectedSymbolInPopover(currentSym);

                dom.popoverSpotTitle.textContent = `${spot.floor} • ${spot.room}`;
                let townFloorControls = document.getElementById('town-floor-controls');
                if (townFloorControls) townFloorControls.remove();
                if (spot.id.startsWith('town-') && spot.hasFloor) {
                    townFloorControls = document.createElement('div');
                    townFloorControls.id = 'town-floor-controls';
                    townFloorControls.className = 'flex items-center justify-center gap-2 my-2';
                    [-1, 0, 1].forEach((floorValue) => {
                        const floorButton = document.createElement('button');
                        floorButton.type = 'button';
                        floorButton.textContent = floorValue > 0 ? `+${floorValue}` : String(floorValue);
                        floorButton.className = 'px-3 py-1 rounded border border-white/20 text-sm font-bold hover:bg-red-700';
                        if ((state.townFloors[spot.id] ?? 0) === floorValue) floorButton.classList.add('bg-red-700');
                        floorButton.addEventListener('click', (event) => {
                            event.stopPropagation();
                            state.townFloors[spot.id] = floorValue;
                            broadcastStateUpdate({ townFloorUpdate: { spotId: spot.id, floor: floorValue } });
                            renderSpawnLayers();
                            openSymbolPopoverForSpot(spot);
                        });
                        townFloorControls.appendChild(floorButton);
                    });
                    dom.popover.insertBefore(townFloorControls, dom.popoverSymbolsGrid);
                }
                const isTownSpot = spot.id.startsWith('town-');
                dom.popoverClearBtn.classList.toggle('hidden', isTownSpot);
                dom.popoverSpotTitle.textContent = isTownSpot
                    ? `${spot.floor} • ${spot.room} — ${language === 'cs' ? 'patro' : 'floor'}`
                    : `${spot.floor} • ${spot.room}`;
                dom.popover.classList.remove('hidden');

                // Wait until the replacement marker and visible popover have
                // layout boxes, then anchor the popover to that live marker.
                requestAnimationFrame(positionSymbolPopoverForSelectedSpot);
            }

            window.addEventListener('resize', positionSymbolPopoverForSelectedSpot);
            window.addEventListener('scroll', positionSymbolPopoverForSelectedSpot, true);

            function closeSymbolPopover() {
                if (!state.selectedSpotId && dom.popover.classList.contains('hidden')) return;
                state.selectedSpotId = null;
                state.selectedSpotType = 'ritual';
                dom.popover.classList.add('hidden');
                renderSpawnLayers();
            }

            function assignSymbolToSpot(spotId, symbolId, shouldBroadcast = true) {
                if (!ALL_SPAWN_IDS.has(spotId)) return;
                const validSymbol = symbolId && SYMBOL_MAP[symbolId] ? symbolId : null;
                state.assignments[spotId] = validSymbol;
                renderSpawnLayers();

                if (shouldBroadcast) {
                    broadcastStateUpdate({
                        spotUpdate: { spotId, symbolId: validSymbol }
                    });
                }
            }

            function clearAllAssignments(shouldBroadcast = true) {
                state.assignments = createDefaultAssignments();
                state.townFloors = Object.fromEntries(SPAWN_POINTS.town.map((p) => [p.id, 0]));
                state.graveAssignments = Object.fromEntries(MANOR_GRAVES.map((p) => [p.id, null]));
                closeSymbolPopover();
                renderSpawnLayers();

                if (shouldBroadcast) {
                    broadcastStateUpdate({
                        assignments: state.assignments,
                        townFloors: state.townFloors,
                        graveAssignments: state.graveAssignments
                    });
                }
            }

            // =========================================================================
            // 6. CROSS-DEVICE REAL-TIME SYNCHRONIZATION (PeerJS / WebRTC)
            // =========================================================================
            function getHostPeerId(roomCode) {
                return `devour-tactical-room-${roomCode.toLowerCase()}`;
            }

            function applyRemotePayload(payload) {
                if (!payload || typeof payload !== 'object') return;

                if (payload.type === 'FULL_STATE' && payload.state) {
                    if (payload.state.activeMap && payload.state.activeMap !== state.activeMap) {
                        setActiveMap(payload.state.activeMap, false);
                    }
                    if (payload.state.assignments && typeof payload.state.assignments === 'object') {
                        const next = createDefaultAssignments();
                        for (const [k, v] of Object.entries(payload.state.assignments)) {
                            if (ALL_SPAWN_IDS.has(k)) {
                                next[k] = v && SYMBOL_MAP[v] ? v : null;
                            }
                        }
                        state.assignments = next;
                    }
                    if (payload.state.townFloors && typeof payload.state.townFloors === 'object') {
                        for (const [k, v] of Object.entries(payload.state.townFloors)) {
                            if (TOWN_FLOOR_IDS.has(k) && [-1, 0, 1].includes(v)) state.townFloors[k] = v;
                        }
                    }
                    if (payload.state.graveAssignments && typeof payload.state.graveAssignments === 'object') {
                        const graves = Object.fromEntries(MANOR_GRAVES.map((p) => [p.id, null]));
                        for (const [k, v] of Object.entries(payload.state.graveAssignments)) {
                            if (ALL_GRAVE_IDS.has(k) && MANOR_HEADS.some((h) => h.id === v)) graves[k] = v;
                        }
                        state.graveAssignments = graves;
                    }
                    renderSpawnLayers();
                } else if (payload.type === 'STATE_DELTA') {
                    if (payload.activeMap && payload.activeMap !== state.activeMap) {
                        setActiveMap(payload.activeMap, false);
                    }
                    if (payload.spotUpdate && ALL_SPAWN_IDS.has(payload.spotUpdate.spotId)) {
                        const { spotId, symbolId } = payload.spotUpdate;
                        state.assignments[spotId] = symbolId && SYMBOL_MAP[symbolId] ? symbolId : null;
                        renderSpawnLayers();
                    }
                    if (payload.townFloorUpdate && TOWN_FLOOR_IDS.has(payload.townFloorUpdate.spotId) && [-1, 0, 1].includes(payload.townFloorUpdate.floor)) {
                        state.townFloors[payload.townFloorUpdate.spotId] = payload.townFloorUpdate.floor;
                        renderSpawnLayers();
                    }
                    if (payload.graveSpotUpdate && ALL_GRAVE_IDS.has(payload.graveSpotUpdate.spotId)) {
                        const { spotId, headId } = payload.graveSpotUpdate;
                        state.graveAssignments[spotId] = MANOR_HEADS.some((h) => h.id === headId) ? headId : null;
                        renderSpawnLayers();
                    }
                    if (payload.graveAssignments && typeof payload.graveAssignments === 'object') {
                        const graves = Object.fromEntries(MANOR_GRAVES.map((p) => [p.id, null]));
                        for (const [k, v] of Object.entries(payload.graveAssignments)) {
                            if (ALL_GRAVE_IDS.has(k) && MANOR_HEADS.some((h) => h.id === v)) graves[k] = v;
                        }
                        state.graveAssignments = graves;
                        renderSpawnLayers();
                    }
                    if (payload.townFloors && typeof payload.townFloors === 'object') {
                        for (const [k, v] of Object.entries(payload.townFloors)) {
                            if (TOWN_FLOOR_IDS.has(k) && [-1, 0, 1].includes(v)) state.townFloors[k] = v;
                        }
                        renderSpawnLayers();
                    }
                    if (payload.assignments && typeof payload.assignments === 'object') {
                        const next = createDefaultAssignments();
                        for (const [k, v] of Object.entries(payload.assignments)) {
                            if (ALL_SPAWN_IDS.has(k)) {
                                next[k] = v && SYMBOL_MAP[v] ? v : null;
                            }
                        }
                        state.assignments = next;
                        renderSpawnLayers();
                    }
                }
            }

            function broadcastStateUpdate(deltaFields, sourceConn = null) {
                const message = {
                    type: 'STATE_DELTA',
                    ...deltaFields
                };

                if (state.isHost) {
                    state.clientConns.forEach((conn, peerKey) => {
                        if (conn !== sourceConn && conn.open) {
                            try {
                                conn.send(message);
                            } catch (_) {
                                // Ignore closed channel error
                            }
                        }
                    });
                } else if (state.hostConn && state.hostConn.open) {
                    try {
                        state.hostConn.send(message);
                    } catch (_) {
                        // Ignore closed channel error
                    }
                }
            }

            function cleanupPeerConnections() {
                clearTimeout(reconnectTimer);
                state.isHost = false;
                state.hostConn = null;
                state.clientConns.forEach((conn) => {
                    try {
                        conn.close();
                    } catch (_) {}
                });
                state.clientConns.clear();

                if (peerInstance) {
                    try {
                        peerInstance.destroy();
                    } catch (_) {}
                    peerInstance = null;
                }
                updatePeerCountBadge();
            }

            function setupHostHandlers(peer, roomCode) {
                state.isHost = true;
                updateConnectionStatusUI(`Online in the room ${roomCode} (Host)`, 'online');
                updatePeerCountBadge();

                peer.on('connection', (conn) => {
                    conn.on('open', () => {
                        state.clientConns.set(conn.peer, conn);
                        updatePeerCountBadge();

                        // Send current room state to newly connected player
                        conn.send({
                            type: 'FULL_STATE',
                            state: {
                                activeMap: state.activeMap,
                                assignments: state.assignments,
                                townFloors: state.townFloors,
                                graveAssignments: state.graveAssignments
                            }
                        });
                    });

                    conn.on('data', (data) => {
                        applyRemotePayload(data);
                        // Relay client changes to all other connected clients
                        if (data && data.type === 'STATE_DELTA') {
                            broadcastStateUpdate(data, conn);
                        }
                    });

                    conn.on('close', () => {
                        state.clientConns.delete(conn.peer);
                        updatePeerCountBadge();
                    });

                    conn.on('error', () => {
                        state.clientConns.delete(conn.peer);
                        updatePeerCountBadge();
                    });
                });
            }

            function connectToRoom(rawCode) {
                const cleanCode = (rawCode || DEFAULT_ROOM).trim().toUpperCase().replace(/[^A-Z0-9]/g, '') || DEFAULT_ROOM;
                state.roomCode = cleanCode;
                dom.roomCodeInput.value = cleanCode;
                updateUrlRoomParam(cleanCode);

                cleanupPeerConnections();

                if (typeof window.Peer === 'undefined') {
                    updateConnectionStatusUI(`Local mode in room ${cleanCode} (PeerJS offline)`, 'offline');
                    return;
                }

                updateConnectionStatusUI(`Connecting to room ${cleanCode}...`, 'connecting');

                const desiredHostId = getHostPeerId(cleanCode);
                const hostPeer = new window.Peer(desiredHostId, { debug: 0 });
                peerInstance = hostPeer;

                hostPeer.on('open', () => {
                    if (state.roomCode !== cleanCode) return;
                    setupHostHandlers(hostPeer, cleanCode);
                });

                hostPeer.on('error', (err) => {
                    if (state.roomCode !== cleanCode) return;

                    // If host ID is already taken, join existing room as a client peer
                    if (err && (err.type === 'unavailable-id' || err.type === 'id-taken')) {
                        try {
                            hostPeer.destroy();
                        } catch (_) {}

                        const clientPeer = new window.Peer(undefined, { debug: 0 });
                        peerInstance = clientPeer;

                        clientPeer.on('open', () => {
                            if (state.roomCode !== cleanCode) return;
                            const conn = clientPeer.connect(desiredHostId, { reliable: true });
                            state.hostConn = conn;

                            conn.on('open', () => {
                                state.isHost = false;
                                updateConnectionStatusUI(`Online in the room ${cleanCode}`, 'online');
                                updatePeerCountBadge();
                            });

                            conn.on('data', (data) => {
                                applyRemotePayload(data);
                            });

                            conn.on('close', () => {
                                updatePeerCountBadge();
                                if (state.roomCode === cleanCode) {
                                    updateConnectionStatusUI(`Reconnecting to room ${cleanCode}...`, 'connecting');
                                    reconnectTimer = setTimeout(() => connectToRoom(cleanCode), 1800);
                                }
                            });

                            conn.on('error', () => {
                                updatePeerCountBadge();
                            });
                        });

                        clientPeer.on('error', () => {
                            if (state.roomCode === cleanCode) {
                                updateConnectionStatusUI(`Connection issue in room ${cleanCode}`, 'offline');
                            }
                        });
                    } else {
                        updateConnectionStatusUI(`Offline / Retry room ${cleanCode}`, 'offline');
                        reconnectTimer = setTimeout(() => {
                            if (state.roomCode === cleanCode && !state.isHost && (!state.hostConn || !state.hostConn.open)) {
                                connectToRoom(cleanCode);
                            }
                        }, 3000);
                    }
                });
            }

            // =========================================================================
            // 7. EVENT LISTENERS & INITIALIZATION
            // =========================================================================
            function bindEvents() {
                document.getElementById('btn-lang-en').addEventListener('click', () => applyLanguage('en'));
                document.getElementById('btn-lang-cs').addEventListener('click', () => applyLanguage('cs'));
                dom.btnMapInn.addEventListener('click', () => setActiveMap('inn', true));
                dom.btnMapTown.addEventListener('click', () => setActiveMap('town', true));
                dom.btnMapManor.addEventListener('click', () => setActiveMap('manor', true));

                dom.btnShareRoom.addEventListener('click', () => {
                    const shareUrl = getShareUrl();
                    copyToClipboard(shareUrl, `Room link copied (${state.roomCode})!`);
                });

                dom.btnCopyCode.addEventListener('click', () => {
                    const code = (dom.roomCodeInput.value || state.roomCode).trim().toUpperCase();
                    copyToClipboard(code, `Room code ${code} copied!`);
                });

                dom.btnStreamerMode.addEventListener('click', () => {
                    state.streamerMode = !state.streamerMode;
                    updateStreamerModeUI();
                });

                dom.btnJoinRoom.addEventListener('click', () => {
                    const entered = (dom.roomCodeInput.value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
                    if (!entered) {
                        showToast('Enter a valid room name');
                        return;
                    }
                    state.assignments = createDefaultAssignments();
                    closeSymbolPopover();
                    renderSpawnLayers();
                    connectToRoom(entered);
                });

                dom.btnCreateRoom.addEventListener('click', () => {
                    const newCode = generateRoomCode();
                    state.assignments = createDefaultAssignments();
                    closeSymbolPopover();
                    renderSpawnLayers();
                    connectToRoom(newCode);
                    showToast(`Created room ${newCode}`);
                });

                dom.clearAllBtn.addEventListener('click', () => {
                    clearAllAssignments(true);
                    showToast('Cleared all symbols');
                });

                dom.popoverCloseBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    closeSymbolPopover();
                });

                dom.popoverClearBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (!state.selectedSpotId) return;
                    if (state.selectedSpotType === 'grave') {
                        assignHeadToGrave(state.selectedSpotId, null, true);
                    } else {
                        assignSymbolToSpot(state.selectedSpotId, null, true);
                    }
                    closeSymbolPopover();
                });

                dom.popover.addEventListener('click', (e) => {
                    e.stopPropagation();
                });

                document.addEventListener('click', () => {
                    closeSymbolPopover();
                });

                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        closeSymbolPopover();
                    }
                });

                window.addEventListener('resize', () => {
                    if (!dom.popover.classList.contains('hidden')) {
                        closeSymbolPopover();
                    }
                });

                window.addEventListener('beforeunload', () => {
                    cleanupPeerConnections();
                });
            }

            function init() {
                buildPopoverSymbolButtons();
            buildGraveHeadButtons();
                updateStreamerModeUI();
                renderSpawnLayers();
                applyLanguage(language);
                bindEvents();
                setActiveMap(state.activeMap, false);
                connectToRoom(state.roomCode);
            }

            init();
        })();
