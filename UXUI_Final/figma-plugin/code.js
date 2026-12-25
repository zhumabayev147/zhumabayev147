"use strict";
// UniLayer builder for Figma. Source data: tokens, icons, components, screens, wireframes, diagrams, documentation.
const TK = (() => {
    const COL = {
        'bg/page': ['#FFFFFF', '#0C0D10'], 'bg/surface': ['#F3F4F6', '#1B1D23'], 'bg/raised': ['#FFFFFF', '#2A2D35'], 'bg/primary': ['#0A63F5', '#1F69F2'], 'bg/primary-pressed': ['#084FC4', '#1557CC'],
        'bg/ink': ['#0C0D10', '#1B1D23'], 'bg/chip': ['#0C0D10', '#F4F5F7'], 'bg/call': ['#0C0D10', '#0C0D10'], 'bg/call-tile': ['#23262D', '#23262D'], 'bg/disabled': ['#ECEEF1', '#1B1D23'], 'bg/danger': ['#D92D20', '#D92D20'],
        'tint/blue': ['#E8F0FF', '#152B55'], 'tint/green': ['#E2F6E9', '#12351F'], 'tint/orange': ['#FFF0E0', '#452908'], 'tint/violet': ['#F0EBFF', '#2E2259'], 'tint/red': ['#FDE9E7', '#4A1A17'],
        'text/primary': ['#0C0D10', '#F4F5F7'], 'text/secondary': ['#5C636F', '#A9AFBA'], 'text/on-primary': ['#FFFFFF', '#FFFFFF'], 'text/on-ink': ['#FFFFFF', '#FFFFFF'], 'text/on-ink-muted': ['#B4B9C3', '#B4B9C3'], 'text/on-chip': ['#FFFFFF', '#0C0D10'],
        'text/link': ['#0A58DB', '#8DB6FF'], 'text/green': ['#0B6638', '#8CE0AC'], 'text/orange': ['#8F4600', '#FFC27D'], 'text/violet': ['#5630C2', '#C6B4FF'], 'text/red': ['#B3201B', '#FFB1AA'], 'text/disabled': ['#5C636F', '#8D939E'],
        'border/default': ['#E3E5E9', '#31343C'], 'border/control': ['#7B828E', '#7F8693'], 'border/selected': ['#0A63F5', '#6BA0FF'], 'border/ink': ['#4A4E58', '#4A4E58'],
        'cover/ink': ['#0C0D10', '#23262D'], 'cover/blue': ['#0A63F5', '#0A63F5'], 'cover/violet': ['#5B3FD6', '#5B3FD6'], 'cover/green': ['#0E7A4B', '#0E7A4B'], 'cover/orange': ['#F2701D', '#F2701D'], 'cover/white': ['#FFFFFF', '#FFFFFF'], 'cover/soft': ['#9CC0FF', '#9CC0FF']
    };
    const SPACE = [2, 4, 6, 8, 12, 16, 20, 24, 32, 40], RAD = [8, 12, 16, 24, 999];
    const TYPE = { big: [40, 44, 'Bold', 'Manrope'], display: [28, 36, 'Bold', 'Manrope'], title: [22, 28, 'Bold', 'Manrope'], heading: [18, 24, 'Bold', 'Manrope'], strong: [16, 24, 'Bold', 'Manrope'], body: [16, 24, 'Medium', 'Manrope'], label: [14, 20, 'Bold', 'Manrope'], caption: [14, 20, 'Medium', 'Manrope'], small: [12, 16, 'Bold', 'Manrope'] };
    return { COL, SPACE, RAD, TYPE };
})();
const ICONS = (() => {
    const ICONS = { "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "circle-play": "<path d=\"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z\" /><circle cx=\"12\" cy=\"12\" r=\"10\" />", "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "search": "<path d=\"m21 21-4.34-4.34\" /><circle cx=\"11\" cy=\"11\" r=\"8\" />", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />", "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /><path d=\"M21 21v.01\" /><path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /><path d=\"M3 12h.01\" /><path d=\"M12 3h.01\" /><path d=\"M12 16v.01\" /><path d=\"M16 12h1\" /><path d=\"M21 12v.01\" /><path d=\"M12 21v-1\" />", "door-open": "<path d=\"M10 21H2\" /><path d=\"M10 3H7a2 2 0 0 0-2 2v16\" /><path d=\"M14 12h.01\" /><path d=\"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z\" /><path d=\"M22 21h-3\" />", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />", "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />", "loader": "<path d=\"M12 2v4\" /><path d=\"m16.2 7.8 2.9-2.9\" /><path d=\"M18 12h4\" /><path d=\"m16.2 16.2 2.9 2.9\" /><path d=\"M12 18v4\" /><path d=\"m4.9 19.1 2.9-2.9\" /><path d=\"M2 12h4\" /><path d=\"m4.9 4.9 2.9 2.9\" />", "wifi-off": "<path d=\"M12 20h.01\" /><path d=\"M8.5 16.429a5 5 0 0 1 7 0\" /><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\" /><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\" /><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\" /><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\" /><path d=\"m2 2 20 20\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />", "calendar-days": "<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M8 13h.01\" /><path d=\"M12 13h.01\" /><path d=\"M16 13h.01\" /><path d=\"M8 17h.01\" /><path d=\"M12 17h.01\" /><path d=\"M16 17h.01\" />", "mic": "<path d=\"M12 19v3\" /><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /><rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />", "mic-off": "<path d=\"M12 19v3\" /><path d=\"M15 9.34V5a3 3 0 0 0-5.68-1.33\" /><path d=\"M16.95 16.95A7 7 0 0 1 5 12v-2\" /><path d=\"M18.89 13.23A7 7 0 0 0 19 12v-2\" /><path d=\"m2 2 20 20\" /><path d=\"M9 9v3a3 3 0 0 0 5.12 2.12\" />", "video-off": "<path d=\"M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196\" /><path d=\"M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2\" /><path d=\"m2 2 20 20\" />", "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /><path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /><path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "phone-off": "<path d=\"M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272\" /><path d=\"M22 2 2 22\" /><path d=\"M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473\" />", "screen-share": "<path d=\"M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3\" /><path d=\"M8 21h8\" /><path d=\"M12 17v4\" /><path d=\"m17 8 5-5\" /><path d=\"M17 3h5v5\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />", "plug": "<path d=\"M12 22v-5\" /><path d=\"M15 8V2\" /><path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" /><path d=\"M9 8V2\" />", "accessibility": "<path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\" /><path d=\"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13\" /><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\" /><path d=\"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5\" /><circle cx=\"16\" cy=\"4\" r=\"1\" fill=\"currentColor\" />", "volume-x": "<path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\" /><path d=\"m16.5 14.5 5-5\" /><path d=\"m16.5 9.5 5 5\" />", "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />", "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /><path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "paperclip": "<path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\" />", "send": "<path d=\"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z\" /><path d=\"M20.7 3.3 9.34 14.66\" />", "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />", "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /><path d=\"m2 2 20 20\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />", "sliders-horizontal": "<path d=\"M10 5H3\" /><path d=\"M12 19H3\" /><path d=\"M14 3v4\" /><path d=\"M16 17v4\" /><path d=\"M21 12h-9\" /><path d=\"M21 19h-5\" /><path d=\"M21 5h-7\" /><path d=\"M8 10v4\" /><path d=\"M8 12H3\" />", "download": "<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />", "log-out": "<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /><path d=\"M2 12h20\" />", "signal": "<path d=\"M2 20h.01\" /><path d=\"M7 20v-4\" /><path d=\"M12 20v-8\" /><path d=\"M17 20V8\" /><path d=\"M22 4v16\" />", "wifi": "<path d=\"M12 20h.01\" /><path d=\"M2 8.82a15 15 0 0 1 20 0\" /><path d=\"M5 12.859a10 10 0 0 1 14 0\" /><path d=\"M8.5 16.429a5 5 0 0 1 7 0\" />", "battery-full": "<path d=\"M10 10v4\" /><path d=\"M14 10v4\" /><path d=\"M22 14v-4\" /><path d=\"M6 10v4\" /><rect x=\"2\" y=\"6\" width=\"16\" height=\"12\" rx=\"2\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /><path d=\"M22 10v6\" /><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />", "banknote": "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\" /><circle cx=\"12\" cy=\"12\" r=\"2\" /><path d=\"M6 12h.01M18 12h.01\" />", "scale": "<path d=\"M12 3v18\" /><path d=\"m19 8 3 8a5 5 0 0 1-6 0zV7\" /><path d=\"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1\" /><path d=\"m5 8 3 8a5 5 0 0 1-6 0zV7\" /><path d=\"M7 21h10\" />", "user-x": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><circle cx=\"9\" cy=\"7\" r=\"4\" /><line x1=\"17\" x2=\"22\" y1=\"8\" y2=\"13\" /><line x1=\"22\" x2=\"17\" y1=\"8\" y2=\"13\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />", "ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\" /><circle cx=\"19\" cy=\"12\" r=\"1\" /><circle cx=\"5\" cy=\"12\" r=\"1\" />", "circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" />", "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />", "list-checks": "<path d=\"M13 5h8\" /><path d=\"M13 12h8\" /><path d=\"M13 19h8\" /><path d=\"m3 17 2 2 4-4\" /><path d=\"m3 7 2 2 4-4\" />", "chart-line": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /><path d=\"m19 9-5 5-4-4-3 3\" />", "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /><circle cx=\"12\" cy=\"8\" r=\"6\" />", "upload": "<path d=\"M12 3v12\" /><path d=\"m17 8-5-5-5 5\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />", "file-check": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"m9 15 2 2 4-4\" />", "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />", "arrow-left": "<path d=\"m12 19-7-7 7-7\" /><path d=\"M19 12H5\" />", "circle-dot": "<circle cx=\"12\" cy=\"12\" r=\"5\" /><circle cx=\"12\" cy=\"12\" r=\"10\" />" };
    return ICONS;
})();
const V = (o, ...c) => (Object.assign(Object.assign({ f: 'V' }, o), { c })), H = (o, ...c) => (Object.assign(Object.assign({ f: 'H' }, o), { c })), T = (t, st, col, o) => (Object.assign({ t, st: st || 'body', col: col || 'text/primary' }, o)), I = (i, col, z, o) => (Object.assign({ i, col: col || 'text/primary', z: z || 24 }, o)), U = (u, v, p, o) => (Object.assign({ u, v, p: p || {} }, o));
const FO = { s: 'border/selected', sw: 3, sa: 'OUTSIDE' }, FW = { w: 'F' }, FI = { w: 'F', h: 'F' };
const NAV = [['Home', 'house'], ['Learn', 'circle-play'], ['Classes', 'video'], ['Chats', 'message-circle'], ['Profile', 'user']];
const sg = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const K = 'stroke-linecap="round" stroke-linejoin="round" fill="none"';
const COV = {
    Algorithms: `<path d="M0 0H160V100H0Z" fill="{cover/blue}"/><path d="M80 24L46 52M80 24L114 52M46 52L28 80M46 52L64 80M114 52L132 80" stroke="{cover/soft}" stroke-width="3" ${K}/><circle cx="80" cy="24" r="10" fill="{cover/white}"/><circle cx="46" cy="52" r="9" fill="{cover/white}"/><circle cx="114" cy="52" r="9" fill="{cover/orange}"/><circle cx="28" cy="80" r="8" fill="{cover/white}"/><circle cx="64" cy="80" r="8" fill="{cover/white}"/><circle cx="132" cy="80" r="8" fill="{cover/orange}"/>`,
    Calculus: `<path d="M0 0H160V100H0Z" fill="{cover/ink}"/><path d="M26 14V82H142" stroke="{border/ink}" stroke-width="2.5" ${K}/><path d="M34 74C56 72 62 24 88 24C108 24 112 54 138 56" stroke="{cover/soft}" stroke-width="4" ${K}/><path d="M58 24H120" stroke="{cover/orange}" stroke-width="2.5" ${K}/><circle cx="88" cy="24" r="6" fill="{cover/orange}"/>`,
    Databases: `<path d="M0 0H160V100H0Z" fill="{cover/violet}"/><path d="M64 38H84V66H98" stroke="{cover/soft}" stroke-width="3" ${K}/><rect x="20" y="20" width="46" height="42" rx="5" fill="{cover/white}"/><path d="M20 25a5 5 0 0 1 5-5H61a5 5 0 0 1 5 5V32H20Z" fill="{cover/ink}"/><path d="M27 41H55M27 51H47" stroke="{cover/violet}" stroke-width="3" ${K}/><rect x="96" y="42" width="46" height="42" rx="5" fill="{cover/white}"/><path d="M96 47a5 5 0 0 1 5-5H137a5 5 0 0 1 5 5V54H96Z" fill="{cover/orange}"/><path d="M103 63H131M103 73H121" stroke="{cover/violet}" stroke-width="3" ${K}/>`,
    Web: `<path d="M0 0H160V100H0Z" fill="{cover/orange}"/><rect x="26" y="18" width="108" height="82" rx="7" fill="{cover/white}"/><path d="M26 25a7 7 0 0 1 7-7H127a7 7 0 0 1 7 7V33H26Z" fill="{cover/ink}"/><rect x="36" y="43" width="42" height="34" rx="3" fill="{cover/blue}"/><path d="M88 47H122M88 58H114M88 69H122M36 87H104" stroke="{cover/ink}" stroke-width="4" ${K}/>`,
    Code: `<path d="M0 0H160V100H0Z" fill="{cover/blue}"/><path d="M52 30L30 50L52 70M108 30L130 50L108 70" stroke="{cover/white}" stroke-width="8" ${K}/><path d="M90 24L70 76" stroke="{cover/orange}" stroke-width="8" ${K}/>`,
    Learning: `<path d="M0 0H160V100H0Z" fill="{cover/violet}"/><path d="M24 84L136 18" stroke="{cover/white}" stroke-width="3" ${K}/><circle cx="44" cy="40" r="7" fill="{cover/orange}"/><circle cx="66" cy="26" r="7" fill="{cover/orange}"/><circle cx="82" cy="36" r="7" fill="{cover/orange}"/><circle cx="32" cy="58" r="7" fill="{cover/orange}"/><circle cx="96" cy="66" r="7" fill="{cover/white}"/><circle cx="118" cy="54" r="7" fill="{cover/white}"/><circle cx="78" cy="78" r="7" fill="{cover/white}"/><circle cx="130" cy="76" r="7" fill="{cover/white}"/>`,
    Mobile: `<path d="M0 0H160V100H0Z" fill="{cover/green}"/><rect x="54" y="12" width="52" height="88" rx="9" fill="{cover/ink}"/><rect x="60" y="22" width="40" height="78" rx="3" fill="{cover/white}"/><rect x="66" y="30" width="28" height="22" rx="3" fill="{cover/orange}"/><path d="M68 62H92M68 72H84" stroke="{cover/ink}" stroke-width="4" ${K}/><rect x="66" y="82" width="28" height="12" rx="3" fill="{cover/blue}"/>`,
    Networks: `<path d="M0 0H160V100H0Z" fill="{cover/green}"/><path d="M80 50L34 26M80 50L126 24M80 50L36 78M80 50L124 78M34 26L36 78" stroke="{cover/white}" stroke-width="2.5" ${K}/><circle cx="80" cy="50" r="15" fill="{cover/ink}"/><circle cx="34" cy="26" r="9" fill="{cover/white}"/><circle cx="126" cy="24" r="9" fill="{cover/white}"/><circle cx="36" cy="78" r="9" fill="{cover/white}"/><circle cx="124" cy="78" r="9" fill="{cover/orange}"/>`
};
const cov = (k, w, h) => { const z = Math.max(w / 160, h / 100); return sg(w, h, `<g transform="translate(${((w - 160 * z) / 2).toFixed(2)} ${((h - 100 * z) / 2).toFixed(2)}) scale(${z.toFixed(4)})">${COV[k]}</g>`); };
const thumb = (k, w, h, r) => V({ w, h, r: r || 12, scr: 1, n: 'Cover/' + k }, { svg: cov(k, w, h) });
const ring = (v, z) => { const a = v == null ? 0 : Math.min(v, 99.9) / 100 * 2 * Math.PI, r = 22, X = (26 + r * Math.sin(a)).toFixed(2), Y = (26 - r * Math.cos(a)).toFixed(2), col = v >= 90 ? 'text/green' : v >= 70 ? 'border/selected' : 'text/orange'; return V({ w: z, h: z, al: 'C', ju: 'C', n: 'Ring', bgsvg: `<svg xmlns="http://www.w3.org/2000/svg" width="${z}" height="${z}" viewBox="0 0 ${z} ${z}"><g transform="scale(${z / 52})"><circle cx="26" cy="26" r="22" fill="none" stroke="{border/default}" stroke-width="4"/>${v == null ? '' : `<path d="M26 4A22 22 0 ${a > Math.PI ? 1 : 0} 1 ${X} ${Y}" fill="none" stroke="{${col}}" stroke-width="4" stroke-linecap="round"/>`}</g></svg>` }, T(v == null ? '–' : String(v), z > 60 ? 'title' : 'strong')); };
const LOGO = (z, a, b, c) => sg(z, z, `<g transform="scale(${z / 48})"><path d="M24 26L42 35L24 44L6 35Z" fill="{${c}}"/><path d="M24 16L42 25L24 34L6 25Z" fill="{${b}}"/><path d="M24 4L42 13L24 22L6 13Z" fill="{${a}}"/></g>`);
const TG = { Blue: ['tint/blue', 'text/link'], Green: ['tint/green', 'text/green'], Orange: ['tint/orange', 'text/orange'], Violet: ['tint/violet', 'text/violet'], Red: ['tint/red', 'text/red'], Grey: ['bg/surface', 'text/primary'] };
const tile = (i, t, z) => H({ w: z || 44, h: z || 44, r: 12, al: 'C', ju: 'C', bg: t ? TG[t][0] : 'bg/surface' }, I(i, t ? TG[t][1] : 'text/primary', 22, { pr: 'Icon' }));
const ava = (t, z, dark) => H({ w: z || 44, h: z || 44, r: 999, al: 'C', ju: 'C', bg: dark ? 'border/ink' : 'tint/blue' }, T('AB', 'label', dark ? 'text/on-ink' : 'text/link', { pr: 'Initials' }));
const CD = {
    Button: [{ Type: ['Primary', 'Dark', 'Outline', 'Text'], State: ['Default', 'Pressed', 'Focus', 'Disabled', 'Loading'] }, (t, s) => { const D = s == 'Disabled', c = D ? 'text/disabled' : t == 'Primary' ? 'text/on-primary' : t == 'Dark' ? 'text/on-chip' : t == 'Text' ? 'text/link' : 'text/primary'; const lab = T('Continue', 'strong', c, { pr: 'Label' }); if (s == 'Focus')
            return H({ w: 328, h: t == 'Text' ? 44 : 52, p: 6, r: 16, s: 'border/selected', sw: 3 }, H(Object.assign({ n: 'Fill', w: 'F', h: 'F', r: 8, al: 'C', ju: 'C', bg: t == 'Primary' ? 'bg/primary' : t == 'Dark' ? 'bg/chip' : null }, (t == 'Outline' ? { s: 'border/control', sw: 1 } : {})), lab)); return H(Object.assign({ w: 328, h: t == 'Text' ? 44 : 52, p: [0, 16], g: 8, r: 12, al: 'C', ju: 'C', bg: t == 'Text' || t == 'Outline' ? (s == 'Pressed' ? 'bg/surface' : null) : D ? 'bg/disabled' : t == 'Dark' ? 'bg/chip' : s == 'Pressed' ? 'bg/primary-pressed' : 'bg/primary' }, (t == 'Outline' ? { s: 'border/control', sw: 1 } : {})), ...(s == 'Loading' ? [I('loader', c, 20)] : []), T(s == 'Loading' ? 'Wait' : 'Continue', 'strong', c, { pr: 'Label' })); }],
    Input: [{ State: ['Default', 'Focus', 'Filled', 'Error'] }, s => V({ w: 328, g: 8 }, T('Label', 'label', 'text/primary', Object.assign({ pr: 'Label' }, FW)), H(Object.assign(Object.assign(Object.assign({}, FW), { h: 52, p: [0, 16], g: 8, al: 'C', r: 12, bg: 'bg/surface' }), (s == 'Error' ? { s: 'text/red', sw: 2 } : s == 'Focus' ? FO : {})), T('Value', 'body', s == 'Default' ? 'text/secondary' : 'text/primary', Object.assign({ pr: 'Value' }, FW))), ...(s == 'Error' ? [H(Object.assign(Object.assign({}, FW), { g: 6, al: 'C' }), I('circle-alert', 'text/red', 16), T('Error', 'caption', 'text/red', Object.assign({ pr: 'Help' }, FW)))] : []))],
    Search: [{ State: ['Default', 'Focus'] }, s => H(Object.assign({ w: 328, h: 48, p: [0, 16], g: 8, al: 'C', r: 12, bg: 'bg/surface' }, (s == 'Focus' ? FO : {})), I('search', 'text/secondary', 20), T('Search', 'body', 'text/secondary', Object.assign({ pr: 'Label' }, FW)))],
    Chip: [{ State: ['Off', 'On', 'Focus'] }, s => H(Object.assign({ h: 44, p: [0, 16], al: 'C', ju: 'C', r: 999, bg: s == 'On' ? 'bg/chip' : 'bg/surface' }, (s == 'Focus' ? FO : {})), T('Chip', 'label', s == 'On' ? 'text/on-chip' : 'text/primary', { pr: 'Label' }))],
    Tag: [{ Tone: Object.keys(TG) }, s => H({ p: [4, 8], al: 'C', r: 8, bg: TG[s][0] }, T('Tag', 'small', TG[s][1], { pr: 'Label' }))],
    TopBar: [{ Type: ['Back', 'Sheet'] }, t => H({ w: 360, h: 56, p: [0, 16], g: 12, al: 'C' }, H({ w: 44, h: 44, r: 999, al: 'C', ju: 'C', bg: 'bg/surface', n: 'Back' }, I(t == 'Back' ? 'chevron-left' : 'x', 'text/primary', 22)), T('Title', 'heading', 'text/primary', Object.assign({ pr: 'Title', ct: 1 }, FW)), H({ w: 44, h: 44 }))],
    NavItem: [{ Type: ['Rail', 'Side'], State: ['Off', 'On'] }, (t, s) => { const o = s == 'On', k = o ? 'text/link' : 'text/secondary'; return t == 'Rail' ? V(Object.assign({ w: 72, h: 60, al: 'C', ju: 'C', g: 4, r: 12 }, (o ? { bg: 'tint/blue' } : {})), I('info', k, 24, { pr: 'Icon' }), T('Home', 'small', k, { pr: 'Label' })) : H(Object.assign({ w: 200, h: 48, p: [0, 16], g: 12, al: 'C', r: 12 }, (o ? { bg: 'tint/blue' } : {})), I('info', k, 22, { pr: 'Icon' }), T('Home', 'label', k, Object.assign({ pr: 'Label' }, FW))); }],
    TabBar: [{ Tab: NAV.map(x => x[0]) }, s => H({ w: 360, h: 72, p: [8, 8], s: 'border/default', sw: 1, top: 1, bg: 'bg/page' }, ...NAV.map(([n, i]) => V(Object.assign(Object.assign({}, FI), { al: 'C', ju: 'C', g: 4, n: 'Tab/' + n }), I(i, n == s ? 'text/link' : 'text/secondary', 24), T(n, 'small', n == s ? 'text/link' : 'text/secondary'))))],
    Row: [{ Tone: ['Plain', 'Blue', 'Green', 'Orange', 'Violet', 'Red'], State: ['Default', 'Focus'] }, (t, s) => H(Object.assign({ w: 328, p: [12, 0], g: 12, al: 'C' }, (s == 'Focus' ? Object.assign(Object.assign({}, FO), { r: 12 }) : {})), tile('info', t == 'Plain' ? null : t), V(FW, T('Title', 'strong', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Meta', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW))), I('chevron-right', 'text/secondary', 20, { pr: 'Next' }))],
    Tile: [{ State: ['Default', 'Focus'] }, s => V(Object.assign({ w: 158, h: 104, p: 16, ju: 'B', r: 16, bg: 'bg/surface' }, (s == 'Focus' ? FO : {})), H({ w: 36, h: 36, r: 999, al: 'C', ju: 'C', bg: 'bg/raised' }, I('info', 'text/primary', 20, { pr: 'Icon' })), T('Title', 'label', 'text/primary', Object.assign({ pr: 'Title' }, FW)))],
    Lesson: [{ State: ['Done', 'Now', 'Next'] }, s => H(Object.assign({ w: 328, p: 12, g: 12, al: 'C', r: 16 }, (s == 'Now' ? { s: 'border/selected', sw: 2, bg: 'bg/page' } : { bg: 'bg/surface' })), H({ w: 44, h: 44, r: 999, al: 'C', ju: 'C', bg: s == 'Now' ? 'bg/primary' : 'bg/raised' }, I(s == 'Done' ? 'check' : 'play', s == 'Now' ? 'text/on-primary' : s == 'Done' ? 'text/green' : 'text/primary', 20)), V(FW, T('Title', 'strong', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Meta', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW))))],
    Rank: [{ Who: ['Other', 'You'] }, s => H(Object.assign({ w: 328, h: 60, p: [0, 12], g: 12, al: 'C', r: 12 }, (s == 'You' ? { bg: 'tint/blue' } : {})), T('4', 'strong', 'text/secondary', { pr: 'Place', w: 24 }), ava('AB', 36), V(FW, T('Name', 'strong', 'text/primary', Object.assign({ pr: 'Name' }, FW)), T('Group', 'caption', s == 'You' ? 'text/primary' : 'text/secondary', Object.assign({ pr: 'Group' }, FW))), T('90.0', 'strong', 'text/primary', { pr: 'Score' }))],
    Room: [{ State: ['Free', 'Selected', 'Busy'] }, s => V({ w: 72, h: 64, al: 'C', ju: 'C', r: 8, bg: s == 'Busy' ? 'bg/surface' : s == 'Free' ? 'tint/blue' : 'bg/primary' }, T('402', 'strong', s == 'Busy' ? 'text/secondary' : s == 'Free' ? 'text/link' : 'text/on-primary', { pr: 'Room' }), T(s == 'Busy' ? 'busy' : 'to 13:20', 'small', s == 'Busy' ? 'text/secondary' : s == 'Free' ? 'text/link' : 'text/on-primary', { pr: 'Until' }))],
    Class: [{ State: ['Live', 'Later', 'Past'] }, s => { const L = s == 'Live'; return H({ w: 328, p: 16, g: 16, r: 16, bg: L ? 'bg/ink' : 'bg/surface' }, V({ w: 48 }, T('10:00', 'strong', L ? 'text/on-ink' : 'text/primary', { pr: 'Start' }), T('11:20', 'caption', L ? 'text/on-ink-muted' : 'text/secondary', { pr: 'End' })), V(Object.assign(Object.assign({}, FW), { g: 4 }), T('Title', 'strong', L ? 'text/on-ink' : 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Meta', 'caption', L ? 'text/on-ink-muted' : 'text/secondary', Object.assign({ pr: 'Meta' }, FW)))); }],
    Person: [{ Status: ['Present', 'Late', 'Absent'] }, s => H({ w: 328, h: 64, g: 12, al: 'C' }, ava('AB', 44), V(FW, T('Name', 'strong', 'text/primary', Object.assign({ pr: 'Name' }, FW)), T('Meta', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW))), H({ p: [4, 8], g: 4, al: 'C', r: 8, bg: TG[{ Present: 'Green', Late: 'Orange', Absent: 'Red' }[s]][0] }, I({ Present: 'check', Late: 'clock', Absent: 'x' }[s], TG[{ Present: 'Green', Late: 'Orange', Absent: 'Red' }[s]][1], 16), T(s, 'small', TG[{ Present: 'Green', Late: 'Orange', Absent: 'Red' }[s]][1])))],
    Speaker: [{ Mic: ['On', 'Off'] }, s => V({ w: 158, h: 128, p: 12, ju: 'B', r: 16, bg: 'bg/call-tile' }, V(Object.assign(Object.assign({}, FI), { al: 'C', ju: 'C' }), H({ w: 56, h: 56, r: 999, al: 'C', ju: 'C', bg: 'border/ink' }, T('AB', 'strong', 'text/on-ink', { pr: 'Initials' }))), H(Object.assign(Object.assign({}, FW), { g: 4, al: 'C' }), T('Name', 'small', 'text/on-ink', Object.assign({ pr: 'Name' }, FW)), I(s == 'On' ? 'mic' : 'mic-off', 'text/on-ink-muted', 16)))],
    CallButton: [{ Type: ['Default', 'Off', 'Leave'] }, s => H({ w: 52, h: 52, r: 999, al: 'C', ju: 'C', bg: s == 'Leave' ? 'bg/danger' : s == 'Off' ? 'cover/white' : 'bg/call-tile' }, I('mic', s == 'Off' ? 'cover/ink' : 'text/on-ink', 22, { pr: 'Icon' }))],
    Bubble: [{ From: ['Me', 'Teacher'] }, s => V({ w: 272, p: [12, 16], g: 4, r: 16, bg: s == 'Me' ? 'bg/primary' : 'bg/surface' }, T('Message', 'body', s == 'Me' ? 'text/on-primary' : 'text/primary', Object.assign({ pr: 'Text' }, FW)), T('12:04', 'small', s == 'Me' ? 'text/on-primary' : 'text/secondary', { pr: 'Time' }))],
    Chat: [{ State: ['Online', 'Quiet'] }, s => H({ w: 328, p: [8, 0], g: 12, al: 'C' }, ava('AB', 48), V(FW, H(Object.assign(Object.assign({}, FW), { g: 8 }), T('Name', 'strong', 'text/primary', Object.assign({ pr: 'Name' }, FW)), T('12:04', 'caption', 'text/secondary', { pr: 'Time' })), T('Last message', 'caption', 'text/secondary', Object.assign({ pr: 'Last' }, FW)), H({ g: 4, al: 'C' }, I(s == 'Online' ? 'circle-check' : 'moon', s == 'Online' ? 'text/green' : 'text/orange', 16), T('Hours', 'small', s == 'Online' ? 'text/green' : 'text/orange', { pr: 'Hours' }))))],
    Switch: [{ State: ['Off', 'On'] }, s => H({ w: 328, p: [12, 0], g: 12, al: 'C' }, tile('bell'), V(FW, T('Setting', 'strong', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Hint', 'caption', 'text/secondary', Object.assign({ pr: 'Hint' }, FW))), H({ n: 'Track', w: 48, h: 28, p: 4, r: 999, al: 'C', ju: s == 'On' ? 'E' : 'S', bg: s == 'On' ? 'bg/primary' : 'border/control' }, V({ n: 'Knob', w: 20, h: 20, r: 999, bg: 'text/on-primary' })))],
    Option: [{ State: ['Off', 'On'] }, s => H(Object.assign({ w: 328, h: 56, p: [0, 16], g: 12, al: 'C', r: 12, bg: s == 'On' ? 'tint/blue' : 'bg/surface' }, (s == 'On' ? { s: 'border/selected', sw: 2 } : {})), I('info', s == 'On' ? 'text/link' : 'text/primary', 22, { pr: 'Icon' }), T('Option', 'strong', 'text/primary', Object.assign({ pr: 'Label' }, FW)), I(s == 'On' ? 'circle-check' : 'circle', s == 'On' ? 'text/link' : 'border/control', 22))],
    Banner: [{ Tone: ['Blue', 'Green', 'Orange', 'Red'] }, s => H({ w: 328, p: [12, 16], g: 12, r: 12, bg: TG[s][0] }, I('info', TG[s][1], 20, { pr: 'Icon' }), T('Message', 'caption', 'text/primary', Object.assign({ pr: 'Text' }, FW)))],
    Step: [{ State: ['Done', 'Now', 'Next'] }, s => H({ w: 328, g: 12, p: [8, 0] }, H({ w: 32, h: 32, r: 999, al: 'C', ju: 'C', bg: s == 'Done' ? 'tint/green' : s == 'Now' ? 'bg/primary' : 'bg/surface' }, I(s == 'Done' ? 'check' : s == 'Now' ? 'clock' : 'circle', s == 'Done' ? 'text/green' : s == 'Now' ? 'text/on-primary' : 'text/secondary', 18)), V(FW, T('Step', 'strong', s == 'Next' ? 'text/secondary' : 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Meta', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW))))]
};
const DESC = { Button: 'Main actions. One Primary per screen. Min target 44, focus ring has a gap.', Input: 'Text field with a visible label. Error shows an icon and an example.', Search: 'Opens the search screen. Name: Search plus the subject.', Chip: 'One choice in a group: year, floor, semester. aria-pressed.', Tag: 'Short status in words. Not clickable. Color is never the only sign.', TopBar: 'Back or close plus the screen title, heading level 1.', NavItem: 'Navigation at 768 (Rail) and 1280 (Side). aria-current on the active item.', TabBar: 'Five sections at 360. aria-current on the active tab.', Row: 'Opens another screen. Icon is decorative, title and meta are the name.', Tile: 'Shortcut on Home. Icon is decorative.', Lesson: 'Video lesson in a subject: watched, current, next.', Rank: 'Place in the ranking. You = the current student.', Room: 'Room on the floor plan. The word busy or the time until it is free.', Class: 'Class in the timetable. Live opens the call.', Person: 'Student in the attendance list. Status has an icon and a word.', Speaker: 'Person in the call. The microphone icon shows on or off.', CallButton: 'Round control in the call, 52 px. Name includes the state.', Bubble: 'Message in a chat. Time is inside.', Chat: 'Conversation in the list. Shows when the teacher answers.', Switch: 'Setting on or off. role switch, the hint is the description.', Option: 'One choice from a list. role radio.', Banner: 'Information inside the page. Not a pop-up.', Step: 'Step of a process: done, now, next.' };
for (const k in DESC)
    CD[k][2] = DESC[k];
const CON = (() => {
    const COL = TK.COL;
    const LU = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }, RT = (a, b) => { const [x, y] = [LU(a), LU(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
    const out = [['text/primary', 'bg/page bg/surface tint/blue tint/green tint/orange', 4.5], ['text/secondary', 'bg/page bg/surface', 4.5], ['text/on-primary', 'bg/primary bg/primary-pressed bg/danger', 4.5], ['text/on-ink', 'bg/ink bg/call-tile', 4.5], ['text/on-ink-muted', 'bg/ink bg/call-tile', 4.5], ['text/on-chip', 'bg/chip', 4.5], ['text/link', 'bg/page tint/blue', 4.5], ['text/green', 'bg/page tint/green', 4.5], ['text/orange', 'tint/orange', 4.5], ['text/violet', 'tint/violet', 4.5], ['text/red', 'bg/page tint/red', 4.5], ['text/disabled', 'bg/disabled', 0], ['border/control', 'bg/page', 3], ['border/selected', 'bg/page bg/surface tint/blue', 3]].flatMap(([a, bs, m]) => bs.split(' ').map(b => ({ a, b, m, l: RT(COL[a][0], COL[b][0]), d: RT(COL[a][1], COL[b][1]) })));
    return out;
})();
const CT = (() => {
    const CT = {
        problem: 'A study day of a second-year student is split between several apps. The online class is in Teams, grades are in Platonus, recordings and questions to teachers are in chats. A student moves between them and still misses a class link, a deadline or a grade.',
        users: 'Second-year IITU students. They already have a timetable, grades and a GPA, and choose where to spend study time. The group includes students who are hard of hearing.',
        out: 'Out of scope: applicants, dormitory, payments, library. Teachers have only the screens that students depend on.',
        tasks: ['Join the online class and get attendance.', 'Check RK1, RK2 and rating, see the exam goal, open a lesson.', 'Find a free room and take a seat.'],
        comp: [['Product', 'What it has', 'Gap for our problem', 'What we took'],
            ['Platonus App (Kazakhstan)', 'Journal: current averages, RK1, RK2, rating, exam, final grade. Chats, journal calculator', 'A calculator exists, but no lesson next to the grade. No video lessons described', 'Structure of the journal'],
            ['Microsoft Teams', 'Video classes, chat, recordings', 'Separate from grades and timetable of the university', 'Simple call controls'],
            ['HSE App X (Russia)', 'Timetable, grades, rankings, digital library, search of classrooms', 'Study videos are not described in the listing', 'Search of rooms, ranking'],
            ['uNivUS (NUS, Singapore)', 'Digital card, study spots, exams, bus routes on a map', 'Many separate services, one icon each', 'Seat in one tap'],
            ['Uni-Q (KBTU, Kazakhstan)', 'Learning materials, attendance, events, map, anonymous feedback on teachers', 'A goal for the exam is not described', 'Attendance in the app']],
        compNote: 'Platonus: our own screens of the app. Teams: used in our classes. The others: public store listings, read in December 2026, not installed. Every function already exists somewhere. We found no listing that connects a grade with the lesson that improves it.',
        hyp: [['H1', 'Students open three or more apps on a normal study day'], ['H2', 'They see RK1 and RK2 but do not know the exam score they need'], ['H3', 'They search for recordings in chats and give up'], ['H4', 'They do not write to a teacher in the evening'], ['H5', 'They would report unfair treatment only without a name']],
        iq: [['1', 'What year are you in?', 'Who answered'], ['2', 'Which apps did you open for your studies on your last study day?', 'H1'], ['3', 'Where did you find the link to your last online class?', 'Flow 1'], ['4', 'After RK1 and RK2, do you know what exam score you need?', 'H2, flow 2'], ['5', 'What happened the last time you needed a recording of a class?', 'H3'], ['6', 'What do you do when you need a room between classes?', 'Flow 3'], ['7', 'What did you do the last time you had a question for a teacher in the evening?', 'H4'], ['8', 'If you were treated unfairly, would you report it?', 'H5'], ['9', 'Which functions would you use most often? Up to 3', 'Priority of functions'], ['10', 'What was the most difficult thing last week? Open answer', 'Quotes']],
        pers: [['Aruzhan, 18', 'Software Engineering, year 2. Average 93.9, place 6. Android phone, laptop at home.', 'Keep the grades high and know what to score on the exam.', 'Opens Platonus, Teams and three chats a day. Finds out about a class from a friend.', 'None declared. Reads Kazakh and Russian faster than English.', 'Live class on the first screen, exam goal under the grade, lesson next to it.'],
            ['Dias, 19', 'Computer Science, year 2. Hard of hearing, wears one hearing aid.', 'Follow an online class without asking others what was said.', 'No captions in recordings. Sound signals are missed. Voice messages from classmates.', 'Captions, text instead of sound, status visible as a word.', 'Live captions in class, captions in lessons, class chat, “Present” as a label and not a sound.']],
        ux: [['T1', 'Your class started four minutes ago. Join it and check that you are marked present.'], ['T2', 'Find your RK1 and RK2 in Algorithms. What do you need on the exam for 90?'], ['T3', 'You have an hour before the next class. Take a seat in a free room.'], ['T4', 'Send lab 4 before the deadline.']],
        just: [['Evidence', 'Decision', 'Screen'],
            ['H1; Teams and Platonus are separate', 'Live class, tasks, grades and rooms start from one screen', 'Home'],
            ['Platonus journal: averages, RK1, RK2, rating, exam', 'Same names and order, so nothing has to be learned again', 'Grades, Algorithms'],
            ['H2; IITU rule: rating 60%, exam 40%', 'Goal for 70, 90 and 95 is counted under the rating', 'Algorithms'],
            ['H3', 'Lessons by program and year, short, with chapters and captions', 'Lessons'],
            ['H4', 'Teacher sets working hours. Later messages wait until morning', 'Chat, quiet hours'],
            ['H5', 'No name, no device. A secret code opens the answer', 'Anonymous report'],
            ['Dias', 'Captions, words next to every color, no sound-only signals', 'Call, player'],
            ['Free coworking spaces at IITU [1]', 'Floor plan with the time until a room is needed', 'Free rooms']],
        audit: [['Text fields in 38 screens', 'No accessible name, a screen reader says only “edit text”', 'Label is connected to the field', '1.3.1, 4.1.2'],
            ['Icon buttons in 42 screens', 'Bell, send, close and play had no name', '“Notifications”, “Send”, “Close”, “Play the lesson”', '4.1.2, 2.4.4'],
            ['Online class', 'No captions, only the sound', 'Live captions under the shared screen', '1.2.4'],
            ['Chat list', 'Fixed height 76 px, the third line was cut', 'Row grows with the text', '1.4.4, 1.4.12'],
            ['Focus on the blue button', 'Blue ring on a blue button, not visible', 'A gap between the button and the ring: 5.10 : 1 on white, 3.81 : 1 on black', '2.4.7, 1.4.11']],
        motion: [['Interaction', 'Standard', 'Reduced motion'], ['Next screen: subject, lesson, task', 'Slides in from the right, 300 ms', 'Instant'], ['Class or report opens over the page', 'Slides up, 300 ms', 'Instant'], ['Microphone, hand, room, filter', 'Dissolve, 200 ms', 'Instant, the icon and word change'], ['Switch in Profile', 'Knob moves, 150 ms', 'Instant']]
    };
    return CT;
})();
const SCREENS = (() => {
    const F = { w: 'F' }, G = (go, k) => ({ go, k }), TABGO = { Home: 'home', Learn: 'learn-se-2', Classes: 'day-3', Chats: 'chats-t', Profile: 'profile' };
    const sb = (c, t) => H({ n: 'Status bar', w: 'F', h: 40, p: [8, 20, 0, 24], al: 'C', ju: 'B' }, T(t || '12:04', 'label', c || 'text/primary'), H({ g: 6, al: 'C' }, I('signal', c || 'text/primary', 16), I('wifi', c || 'text/primary', 16), I('battery-full', c || 'text/primary', 20)));
    const SC = [];
    // o: title, back, sheet, tab, foot, scroll, core, time, on, bg, p, g
    const S = (id, name, o, ...body) => {
        const N = String(SC.length + 1).padStart(3, '0') + ' ' + name;
        const gos = {};
        if (o.tab)
            for (const t in TABGO)
                if (t !== o.tab || o.sub)
                    gos['Tab/' + t] = [TABGO[t], 'D'];
        SC.push({ id, n: N, name, core: !!o.core, node: V({ n: N, w: 360, h: 800, bg: o.bg || 'bg/page', scr: 1 }, o.noSb ? null : sb(o.on, o.time), o.title ? U('TopBar', o.sheet ? 'Sheet' : 'Back', { Title: o.title }, { n: 'TopBar', gos: { Back: [o.back || '<', 'B'] } }) : null, V(Object.assign(Object.assign({ n: 'Content', w: 'F', h: 'F', p: o.p == null ? [8, 16, 16, 16] : o.p, g: o.g == null ? 16 : o.g }, (o.ju ? { ju: o.ju } : {})), (o.scroll ? { scr: 1, scroll: 1 } : {})), ...body), o.foot || null, o.tab ? U('TabBar', o.tab, {}, { n: 'TabBar', gos }) : null) });
    };
    const btn = (l, go, kind, k, st) => U('Button', (kind || 'Primary') + '/' + (st || 'Default'), { Label: l }, { n: 'Button/' + l, w: 'F', go, k });
    const row = (t, i, a, b, go, k) => U('Row', t + '/Default', { Icon: i, Title: a, Meta: b }, { n: 'Row/' + a, w: 'F', go, k });
    const chips = (a, on) => H({ n: 'Chips', g: 8 }, ...a.map(([l, go]) => U('Chip', l == on ? 'On' : 'Off', { Label: l }, { n: 'Chip/' + l, go: l == on ? null : go, k: 'D' })));
    const tag = (t, l) => U('Tag', t, { Label: l });
    const sec = (t, link, go) => H({ w: 'F', al: 'C', h: 28 }, T(t, 'heading', 'text/primary', F), link ? H({ n: 'Link/' + link, w: 48, h: 44, al: 'C', ju: 'E', go }, T(link, 'label', 'text/link')) : null);
    const footB = (...b) => V({ n: 'Bottom bar', w: 'F', p: [12, 16, 20, 16], g: 4, s: 'border/default', sw: 1, top: 1, bg: 'bg/page' }, ...b);
    const foot = (a, b, button) => H({ n: 'Bottom bar', w: 'F', p: [12, 16, 20, 16], g: 12, al: 'C', s: 'border/default', sw: 1, top: 1, bg: 'bg/page' }, V(F, T(a, 'caption', 'text/secondary', F), T(b, 'heading', 'text/primary', F)), Object.assign(Object.assign({}, button), { w: 160 }));
    const line = () => V({ w: 'F', h: 1, bg: 'border/default' }), lines = a => V({ w: 'F', g: 0 }, ...a.flatMap((x, i) => i ? [line(), x] : [x]));
    const bar = (w, pc, a, b) => H({ w, h: 6, r: 999, bg: b || 'border/default' }, V({ w: Math.max(6, Math.round(w * pc)), h: 6, r: 999, bg: a || 'bg/primary' }));
    const round = (i, n, go, k) => H({ w: 44, h: 44, r: 999, al: 'C', ju: 'C', bg: 'bg/surface', n, go, k }, I(i, 'text/primary', 22));
    const stat = (a, b, go) => V({ w: 'F', h: 76, r: 16, al: 'C', ju: 'C', bg: 'bg/surface', n: 'Stat/' + b, go }, T(a, 'title'), T(b, 'small', 'text/secondary'));
    const head = (t, s) => V({ w: 'F', g: 2 }, T(t, 'display', 'text/primary', F), T(s, 'caption', 'text/secondary', F));
    const okIcon = () => H({ w: 64, h: 64, r: 999, al: 'C', ju: 'C', bg: 'tint/green' }, I('check', 'text/green', 32));
    const done = (id, name, t, s, l, go, o) => S(id, name, Object.assign({ g: 12, p: [24, 16, 16, 16], foot: footB(btn(l, go, null, 'B')) }, o), okIcon(), T(t, 'display', 'text/primary', F), T(s, 'body', 'text/secondary', F));
    const dark = (l, n, go, k) => H({ n, w: 'F', h: 52, r: 12, al: 'C', ju: 'C', s: 'border/ink', sw: 1, go, k }, T(l, 'strong', 'text/on-ink'));
    const field = (v, ph) => H(Object.assign(Object.assign({ n: 'Message field', w: 'F' }, ((v || '').length > 28 ? { h: 72 } : { h: 52 })), { p: [0, 16], al: 'C', r: 12, bg: 'bg/surface' }), T(v || ph, 'body', v ? 'text/primary' : 'text/secondary', F));
    // ---------- data (sample)
    const SUB = { algo: ['Algorithms', 'SFT6201-14-L', 'D. Omarov', 'DO', 5, [95, 97, 94, 98]], db: ['Databases', 'SFT6204-09-L', 'S. Akhmetova', 'SA', 5, [91, 93, 90, 94]], math: ['Discrete math', 'MAT6102-22-L', 'B. Tulegen', 'BT', 5, [97, 93, 96, 94]], web: ['Web development', 'SFT6207-31-L', 'G. Iskakova', 'GI', 5, [90, 96, 92, 96]], net: ['Computer networks', 'NET6203-05-L', 'A. Zhunis', 'AZ', 5, [88, 92, 89, 93]], eng: ['English B2', 'LAN6005-40-P', 'M. Saparova', 'MS', 3, [94, 96, 95, 95]], sport: ['Sport', 'PHE6001-12-P', 'E. Kim', 'EK', 2, [95, 93, 94, 94]] };
    const avg2 = (a, b) => Math.round((a + b) / 2), letter = v => v >= 95 ? 'A' : v >= 90 ? 'A−' : v >= 85 ? 'B+' : v >= 80 ? 'B' : v >= 75 ? 'B−' : 'C+';
    const PAST = { spring: ['Year 1, spring', '3.56', [['Calculus 2', 'MAT6101-08-L', 'R. Nurlan', [92, 96, 94, 98, 95]], ['Programming 2', 'SFT6102-17-L', 'D. Omarov', [88, 93, 90, 92, 93]], ['Physics', 'PHY6001-03-L', 'K. Aman', [86, 90, 89, 91, 92]], ['Linear algebra', 'MAT6103-11-L', 'B. Tulegen', [80, 84, 85, 87, 86]], ['English B1', 'LAN6004-28-P', 'M. Saparova', [87, 85, 88, 86, 85]], ['Sociology', 'SPS6005-90-L', 'N. Abay', [82, 88, 84, 90, 84]]]],
        autumn: ['Year 1, autumn', '3.43', [['Programming 1', 'SFT6101-17-L', 'D. Omarov', [90, 92, 91, 93, 92]], ['Calculus 1', 'MAT6100-08-L', 'R. Nurlan', [84, 86, 85, 87, 88]], ['History', 'HIS6001-51-L', 'T. Beket', [86, 88, 87, 89, 86]], ['Philosophy', 'SPS6002-33-L', 'N. Abay', [78, 82, 80, 84, 82]], ['Computer basics', 'SFT6100-02-L', 'A. Zhunis', [91, 93, 90, 94, 91]], ['English A2', 'LAN6003-28-P', 'M. Saparova', [84, 88, 86, 88, 86]], ['Sport', 'PHE6001-12-P', 'E. Kim', [96, 98, 96, 98, 97]]]] };
    const COURSES = { algo: ['Algorithms', 'Algorithms', 'D. Omarov', 2, '14 lessons, 3 h 10 min', ['Blue', '5 of 14 watched'], [['5. Recursion', '12 min', 'A function calls itself', 'The base case', 'Recursion and memory'], ['6. Binary trees', '14 min', 'What a tree is', 'Left and right child', 'Search in a tree'], ['7. Graphs', '16 min', 'Nodes and edges', 'Breadth first', 'Shortest path']]],
        db: ['Databases', 'Databases', 'S. Akhmetova', 2, '11 lessons, 2 h 25 min', ['Violet', '8 of 11 watched'], [['8. Tables', '11 min', 'Rows and columns', 'Data types', 'Empty values'], ['9. Keys and relations', '16 min', 'Primary key', 'Foreign key', 'One to many'], ['10. Joins', '15 min', 'Inner join', 'Left join', 'Common mistakes']]],
        web: ['Web development', 'Web', 'G. Iskakova', 2, '18 lessons, 4 h', ['Orange', 'New'], [['1. How a page loads', '9 min', 'Browser and server', 'A request', 'The answer'], ['2. HTML structure', '12 min', 'Tags', 'Headings', 'Forms'], ['3. CSS layout', '17 min', 'Boxes', 'Flexbox', 'Small screens']]],
        net: ['Computer networks', 'Networks', 'A. Zhunis', 2, '9 lessons, 1 h 50 min', ['Green', 'Finished'], [['7. IP address', '10 min', 'Why it is needed', 'Parts of the address', 'Subnets'], ['8. TCP and UDP', '13 min', 'Two ways to send', 'Handshake', 'When to use UDP'], ['9. DNS', '11 min', 'Names and numbers', 'The path of a query', 'Cache']]],
        calc: ['Calculus 1', 'Calculus', 'R. Nurlan', 1, '16 lessons, 3 h 40 min', ['Green', 'Finished'], [['1. Limits', '14 min', 'Getting closer', 'One-sided limits', 'Infinity'], ['2. Derivatives', '15 min', 'Slope of a line', 'Rules', 'Practice'], ['3. Maximum and minimum', '12 min', 'Where slope is zero', 'Check the sign', 'A real task']]],
        prog: ['Programming 1', 'Code', 'D. Omarov', 1, '20 lessons, 4 h 30 min', ['Green', 'Finished'], [['1. Variables', '8 min', 'A name for a value', 'Types', 'Input'], ['2. Conditions', '10 min', 'If and else', 'And, or', 'Nested checks'], ['3. Loops', '13 min', 'For', 'While', 'When to stop']]],
        ml: ['Machine learning', 'Learning', 'K. Aman', 3, '15 lessons, 3 h 50 min', ['Orange', 'New'], [['1. What a model is', '11 min', 'Data and answers', 'Training', 'Mistakes'], ['2. Linear regression', '16 min', 'A line through points', 'Error', 'Prediction'], ['3. Classification', '14 min', 'Two groups', 'The border', 'Accuracy']]],
        mob: ['Mobile development', 'Mobile', 'G. Iskakova', 3, '12 lessons, 3 h', ['Orange', 'New'], [['1. First screen', '13 min', 'Project', 'Layout', 'Run on a phone'], ['2. Lists', '12 min', 'A row', 'Scrolling', 'Images'], ['3. Navigation', '15 min', 'Two screens', 'Tabs', 'Back button']]] };
    const WEEK = [['Mon', '7', [['10:00', '11:20', 'web', '301'], ['12:00', '13:20', 'net', '404'], ['15:00', '16:20', 'sport', 'gym']]], ['Tue', '8', [['12:00', '13:20', 'algo', '402'], ['13:30', '14:50', 'math', '215']]], ['Wed', '9', [['10:00', '11:20', 'math', '215'], ['12:00', '13:20', 'algo', 'online'], ['13:30', '14:50', 'db', 'online'], ['15:00', '16:20', 'eng', '118']]], ['Thu', '10', [['10:00', '11:20', 'net', '404'], ['13:30', '14:50', 'algo', '402'], ['15:00', '16:20', 'eng', '118']]], ['Fri', '11', [['12:00', '13:20', 'web', '301'], ['13:30', '14:50', 'db', 'lab 5']]]];
    const DN = { Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday' };
    // ---------- start
    S('welcome', 'Welcome', { core: 1, bg: 'bg/call', on: 'text/on-ink', p: [24, 16, 24, 16], g: 12 }, V({ w: 'F', h: 'F', al: 'C', ju: 'C', g: 16 }, { svg: LOGO(104, 'cover/blue', 'cover/soft', 'cover/white') }, T('UniLayer', 'big', 'text/on-ink'), T('Lessons, grades, rooms and teachers of your university in one place', 'body', 'text/on-ink-muted', { w: 280, ct: 1 })), btn('Log in', 'login'), dark('I am a teacher', 'Button/Teacher', 'login-t'));
    for (const [id, nm, to, lab, val] of [['login', 'Log in', 'home', 'Student ID', '34127'], ['login-t', 'Log in, teacher', 't-home', 'Work email', 'd.omarov']])
        S(id, nm, { core: id == 'login', title: ' ', back: 'welcome', p: [8, 16, 24, 16], g: 16 }, { svg: LOGO(48, 'bg/primary', 'cover/soft', 'text/primary') }, V({ w: 'F', g: 4 }, T(id == 'login' ? 'Welcome back' : 'Hello, teacher', 'display', 'text/primary', F), T('Use your university account', 'body', 'text/secondary', F)), U('Input', 'Filled', { Label: lab, Value: val }, { n: 'Input/ID', w: 'F' }), U('Input', 'Filled', { Label: 'Password', Value: '••••••••' }, { n: 'Input/Password', w: 'F' }), btn('Log in', to), btn('Forgot password?', 'forgot', 'Text'));
    S('forgot', 'Forgot password', { title: 'New password', g: 16 }, T('We send a link to your university mail.', 'body', 'text/secondary', F), U('Input', 'Filled', { Label: 'University mail', Value: '34127@university.kz' }, { n: 'Input/Mail', w: 'F' }), btn('Send the link', 'forgot-ok'));
    done('forgot-ok', 'Link sent', 'Check your mail', 'The link works for 30 minutes. No letter? Look in Spam.', 'Back to log in', 'login');
    // ---------- home
    const ti = (i, t, go) => U('Tile', 'Default', { Icon: i, Title: t }, { n: 'Tile/' + t, w: 'F', h: 92, go });
    const live = (go) => V({ n: 'Live class', w: 'F', p: 16, g: 12, r: 16, bg: 'bg/ink' }, H({ w: 'F', g: 8, al: 'C' }, H({ p: [4, 8], r: 8, bg: 'bg/danger' }, T('Live', 'small', 'text/on-ink')), T('started 4 min ago', 'caption', 'text/on-ink-muted', F)), V({ w: 'F', g: 2 }, T('Algorithms', 'title', 'text/on-ink', F), T('D. Omarov, 21 of 27 joined', 'caption', 'text/on-ink-muted', F)), btn('Join class', go, null, 'P'));
    const tiles = () => V({ w: 'F', g: 8 }, H({ w: 'F', g: 8 }, ti('chart-line', 'Grades', 'grades'), ti('list-checks', 'Tasks', 'tasks-todo'), ti('award', 'GPA', 'gpa')), H({ w: 'F', g: 8 }, ti('door-open', 'Rooms', 'r-4-now-402'), ti('trophy', 'Ranking', 'rank-2'), ti('shield', 'Report', 'report')));
    const due = () => H({ n: 'Due today', w: 'F', p: 12, g: 12, al: 'C', r: 12, bg: 'tint/orange', go: 't-lab4' }, I('clock', 'text/orange', 22), V(F, T('Lab 4 is due today', 'strong', 'text/primary', F), T('Algorithms, until 23:59', 'caption', 'text/primary', F)), I('chevron-right', 'text/orange', 20));
    const cont = () => H({ n: 'Continue lesson', w: 'F', g: 12, al: 'C', go: 'l-db-1' }, thumb('Databases', 104, 66), V({ w: 'F', g: 4 }, T('Keys and relations', 'strong', 'text/primary', F), T('Databases, 6 min left', 'caption', 'text/secondary', F), bar(140, .62)));
    const exm = () => H({ n: 'Exams soon', w: 'F', p: 12, g: 12, al: 'C', r: 12, bg: 'tint/blue', go: 'exams' }, I('calendar-days', 'text/link', 22), V(F, T('Exams start in 6 days', 'strong', 'text/primary', F), T('15–31 December', 'caption', 'text/primary', F)), I('chevron-right', 'text/link', 20));
    const NB = { algo: [1, 28], db: [2, 28], math: [0, 28], web: [3, 30], net: [2, 26], eng: [2, 32], sport: [1, 14] };
    S('home', 'Home', { core: 1, tab: 'Home', scroll: 1, g: 16 }, H({ w: 'F', g: 8, al: 'C' }, V(F, T('Software Engineering, year 2', 'caption', 'text/secondary', F), T('Hi, Magzhan', 'title', 'text/primary', F)), round('bell', 'Notifications', 'notes-all')), live('call-000'), tiles(), due(), exm(), sec('Continue watching', 'All', 'loading'), cont());
    // ---------- lessons
    const PROG = { se: 'Software Engineering', cs: 'Cybersecurity', im: 'IT Management' };
    const LIST = { se: { 1: ['prog', 'calc'], 2: ['algo', 'db', 'web', 'net'], 3: ['ml', 'mob'] }, cs: { 1: ['prog', 'calc'], 2: ['net', 'algo', 'db'], 3: ['ml'] }, im: { 1: ['calc', 'prog'], 2: ['db', 'web'], 3: ['mob'] } };
    const courseRow = c => { const x = COURSES[c]; return H({ n: 'Course/' + x[0], w: 'F', g: 12, al: 'C', go: 's-' + c }, thumb(x[1], 104, 72), V({ w: 'F', g: 4 }, T(x[0], 'strong', 'text/primary', F), T(x[4], 'caption', 'text/secondary', F), tag(...x[5]))); };
    for (const p in LIST)
        for (const y of [1, 2, 3])
            S(`learn-${p}-${y}`, `Lessons, ${PROG[p]}, year ${y == 3 ? '3–4' : y}`, { core: p == 'se' && y == 2, tab: 'Learn', sub: !(p == 'se' && y == 2), g: 16 }, T('Lessons', 'display', 'text/primary', F), H({ n: 'Program', w: 'F', h: 52, p: [0, 16], g: 12, al: 'C', r: 12, bg: 'bg/surface', go: 'prog-' + p }, I('graduation-cap', 'text/primary', 22), T(PROG[p], 'strong', 'text/primary', F), T('Change', 'label', 'text/link')), U('Search', 'Default', { Label: 'Subject or topic' }, { w: 'F', n: 'Search', go: 'find-l', k: 'D' }), chips([['Year 1', `learn-${p}-1`], ['Year 2', `learn-${p}-2`], ['Year 3–4', `learn-${p}-3`]], y == 3 ? 'Year 3–4' : 'Year ' + y), V({ w: 'F', g: 16 }, ...LIST[p][y].map(courseRow)));
    for (const p in PROG)
        S('prog-' + p, 'Program, ' + PROG[p], { core: p == 'se', title: 'Your program', back: `learn-${p}-2`, g: 8, foot: footB(btn('Show lessons', `learn-${p}-2`, null, 'B')) }, T('Lessons of the first two years are the base for the rest.', 'caption', 'text/secondary', F), ...Object.entries(PROG).map(([k, l]) => U('Option', k == p ? 'On' : 'Off', { Icon: { se: 'chart-line', cs: 'shield', im: 'users' }[k], Label: l }, { n: 'Option/' + l, w: 'F', go: k == p ? null : 'prog-' + k, k: 'D' })));
    S('find-l', 'Search lessons', { core: 1, title: 'Search', g: 16 }, H({ n: 'Search field', w: 'F', h: 48, p: [0, 16], g: 8, al: 'C', r: 12, bg: 'bg/surface', s: 'border/selected', sw: 2 }, I('search', 'text/secondary', 20), T('tree', 'body', 'text/primary', F)), T('3 results', 'caption', 'text/secondary'), lines([row('Blue', 'circle-play', '6. Binary trees', 'Algorithms, 14 min', 'l-algo-1'), row('Blue', 'circle-play', '7. Graphs', 'Algorithms, 16 min', 'l-algo-2'), row('Violet', 'circle-play', '2. HTML structure', 'Web development, 12 min', 'l-web-1')]));
    for (const c in COURSES) {
        const [n, cv, t, y, m, tg, ls] = COURSES[c], A = c == 'algo';
        S('s-' + c, 'Subject, ' + n, { core: A, noSb: 1, p: 0, g: 0, foot: foot('Next lesson', ls[1][0].replace(/^\d+\. /, '').slice(0, 17), btn('Watch', `l-${c}-1`)) }, V({ w: 'F', h: 232, bgsvg: cov(cv, 360, 232) }, sb('text/on-ink'), H({ w: 'F', p: [8, 16] }, round('chevron-left', 'Back', '<', 'B'))), V({ w: 'F', p: [20, 16], g: 16 }, H({ g: 8 }, tag('Blue', y == 3 ? 'Year 3–4' : 'Year ' + y), tag('Grey', m.split(',')[0])), V({ w: 'F', g: 4 }, T(n, 'display', 'text/primary', F), T(t + '. Short lessons for the exam', 'caption', 'text/secondary', F)), V({ w: 'F', g: 8 }, ...ls.map((l, i) => U('Lesson', ['Done', 'Now', 'Next'][i], { Title: l[0], Meta: l[1] + (i ? '' : ', watched') }, { n: 'Lesson/' + l[0], w: 'F', go: `l-${c}-${i}` })))));
        ls.forEach((l, i) => { const nx = ls[i + 1], time = ['00:00', '04:10', '09:30']; S(`l-${c}-${i}`, 'Lesson, ' + l[0], { core: A && i == 1, title: l[0].replace(/^\d+\. /, ''), g: 16 }, V({ w: 328, h: 205, r: 16, scr: 1, al: 'C', ju: 'C', bgsvg: cov(cv, 328, 205), n: 'Video', go: 'p-' + c, k: 'D' }, H({ w: 64, h: 64, r: 999, al: 'C', ju: 'C', bg: 'cover/ink' }, I('play', 'text/on-ink', 28))), V({ w: 'F', g: 2 }, T(l[0].replace(/^\d+\. /, ''), 'title', 'text/primary', F), T(`${n}, ${l[1]}`, 'caption', 'text/secondary', F)), V({ w: 'F', g: 0 }, ...l.slice(2).map((x, j) => H(Object.assign({ n: 'Chapter/' + x, w: 'F', h: 48, p: [0, 12], g: 16, al: 'C', r: 12, go: 'p-' + c, k: 'D' }, (j == 1 ? { bg: 'tint/blue' } : {})), T(time[j], 'label', j == 1 ? 'text/link' : 'text/secondary'), T(x, j == 1 ? 'strong' : 'body', 'text/primary', F)))), btn('Ask the teacher', { algo: 'c-algo', db: 'c-db', web: 'c-web', net: 'c-net', calc: 'c-math', prog: 'c-algo', ml: 'c-net', mob: 'c-web' }[c], 'Dark'), nx ? btn('Next: ' + nx[0].replace(/^\d+\. /, ''), `l-${c}-${i + 1}`, 'Outline') : btn('All lessons', 's-' + c, 'Outline', 'B')); });
        S('p-' + c, 'Player, ' + n, { core: A, bg: 'bg/call', on: 'text/on-ink', p: [8, 0, 24, 0], g: 16 }, H({ w: 'F', p: [0, 16], g: 12, al: 'C' }, H({ w: 44, h: 44, r: 999, al: 'C', ju: 'C', bg: 'bg/call-tile', n: 'Close', go: '<', k: 'B' }, I('x', 'text/on-ink', 22)), T(n, 'heading', 'text/on-ink', F)), V({ w: 'F', h: 'F', ju: 'C', g: 16 }, { svg: cov(cv, 360, 225) }, V({ w: 'F', p: [0, 16], g: 8 }, bar(328, .29, 'bg/primary', 'border/ink'), H({ w: 'F', ju: 'B' }, T('04:12', 'small', 'text/on-ink'), T('14:30', 'small', 'text/on-ink-muted'))), T('Captions: English', 'caption', 'text/on-ink-muted', { w: 360, ct: 1 })), H({ w: 'F', ju: 'C' }, H({ n: 'Pause', w: 72, h: 72, r: 999, al: 'C', ju: 'C', bg: 'bg/primary', go: '<', k: 'D' }, I('pause', 'text/on-primary', 30))));
    }
    // ---------- classes
    const view = on => H({ w: 'F', p: 4, g: 4, r: 12, bg: 'bg/surface' }, ...[['Day', 'day-3'], ['Week', 'week'], ['Exams', 'exams']].map(([x, go]) => H(Object.assign({ n: 'View/' + x, w: 'F', h: 44, r: 8, al: 'C', ju: 'C' }, (x == on ? { bg: 'bg/chip' } : { go, k: 'D' })), T(x, 'label', x == on ? 'text/on-chip' : 'text/primary'))));
    const place = p => p == 'online' ? 'Online' : p == 'gym' ? 'Gym' : p == 'lab 5' ? 'Lab 5' : 'Room ' + p;
    WEEK.forEach(([d, num, cl], i) => S('day-' + (i + 1), 'Classes, ' + DN[d], { core: i == 2, tab: 'Classes', sub: i != 2, g: 16 }, head('Classes', `${DN[d]}, ${num} December`), view('Day'), H({ w: 'F', g: 8 }, ...WEEK.map(([a, b], j) => V(Object.assign({ n: 'Day/' + a, w: 'F', h: 60, r: 12, al: 'C', ju: 'C', bg: i == j ? 'bg/primary' : 'bg/surface' }, (i == j ? {} : { go: 'day-' + (j + 1), k: 'D' })), T(a, 'small', i == j ? 'text/on-primary' : 'text/secondary'), T(b, 'strong', i == j ? 'text/on-primary' : 'text/primary')))), V({ w: 'F', g: 8 }, ...cl.map(([a, b, s, p]) => { const past = i < 2 || (i == 2 && a == '10:00'), lv = i == 2 && a == '12:00'; return U('Class', lv ? 'Live' : past ? 'Past' : 'Later', { Start: a, End: b, Title: SUB[s][0], Meta: lv ? 'Online now, 21 of 27 joined' : place(p) + (past ? '. You were present' : ', ' + SUB[s][2]) }, { n: 'Class/' + SUB[s][0], w: 'F', go: lv ? 'call-000' : 'k-' + s, k: lv ? 'P' : 'F' }); }))));
    const AB = { algo: 'Algo', db: 'Data', math: 'Math', web: 'Web', net: 'Net', eng: 'Eng', sport: 'Sport' };
    const EX = [['algo', '15 December, Tuesday', '15 December', '10:00', '12:00', 'Room 402'], ['db', '18 December, Friday', '18 December', '12:00', '14:00', 'Lab 5'], ['math', '21 December, Monday', '21 December', '10:00', '12:00', 'Room 215'], ['net', '23 December, Wednesday', '23 December', '10:00', '12:00', 'Room 404'], ['web', '25 December, Friday', '25 December', '12:00', '14:00', 'Room 301'], ['eng', '28 December, Monday', '28 December', '10:00', '11:30', 'Room 118']];
    S('exams', 'Classes, exams', { core: 1, tab: 'Classes', sub: 1, scroll: 1, g: 16 }, head('Classes', 'Exam session, 6 exams'), view('Exams'), V({ n: 'Session', w: 'F', p: 16, g: 2, r: 16, bg: 'bg/ink' }, T('First exam in 6 days', 'heading', 'text/on-ink', F), T('Session: 15–31 December', 'caption', 'text/on-ink-muted', F)), row('Blue', 'calendar-days', 'Semester calendar', 'Classes, exams and breaks', 'semester'), ...EX.map(([k, d, , a, b, p]) => V({ n: 'Exam/' + SUB[k][0], w: 'F', g: 8 }, T(d, 'label', 'text/secondary', F), U('Class', 'Later', { Start: a, End: b, Title: SUB[k][0], Meta: p + ', ' + SUB[k][2] }, F))));
    const per = (a, b, tg) => H({ n: 'Period/' + a, w: 'F', p: [12, 0], g: 12, al: 'C' }, V(F, T(a, 'strong', 'text/primary', F), T(b, 'caption', 'text/secondary', F)), tg ? tag(...tg) : null);
    S('semester', 'Semester calendar', { core: 1, title: 'Semester calendar', back: 'exams', g: 16 }, T('Year 2, autumn semester', 'caption', 'text/secondary', F), lines([per('Classes', '1 September – 12 December', ['Green', 'Now']), per('Midterm 1 (RK1)', '19–24 October', ['Grey', 'Finished']), per('Midterm 2 (RK2)', '7–14 December', ['Orange', 'This week']), per('Exam session', '15–31 December', ['Orange', 'In 6 days']), per('Winter break', '1–16 January', ['Blue', 'Days off']), per('Spring semester', 'From 18 January')]));
    S('week', 'Classes, week', { core: 1, tab: 'Classes', sub: 1, g: 16 }, head('Classes', '7–11 December, week 15'), view('Week'), H({ w: 'F', g: 4, al: 'C' }, V({ w: 36, h: 20 }), ...WEEK.map(([d, n]) => H({ w: 'F', ju: 'C' }, T(d + ' ' + n, 'small', d == 'Wed' ? 'text/link' : 'text/secondary')))), V({ w: 'F', g: 4 }, ...['10:00', '12:00', '13:30', '15:00'].map(t => H({ w: 'F', g: 4, al: 'C' }, T(t, 'small', 'text/secondary', { w: 36 }), ...WEEK.map(([d, n, cl]) => { const x = cl.find(z => z[0] == t); if (!x)
        return V({ w: 'F', h: 64 }); const now = d == 'Wed' && t == '12:00', on = x[3] == 'online', c = now ? 'text/on-primary' : on ? 'text/link' : 'text/primary'; return V({ n: `Slot/${d} ${AB[x[2]]}`, w: 'F', h: 64, r: 8, al: 'C', ju: 'C', g: 2, bg: now ? 'bg/primary' : on ? 'tint/blue' : 'bg/surface', go: now ? 'call-000' : 'k-' + x[2], k: now ? 'P' : 'F' }, T(AB[x[2]], 'small', c), T(x[3], 'small', now || on ? c : 'text/secondary')); })))), H({ w: 'F', g: 8, al: 'C' }, V({ w: 16, h: 16, r: 8, bg: 'tint/blue' }), T('Online, opens in the app', 'caption', 'text/secondary', F)));
    const ATT = { algo: 96, db: 93, math: 100, web: 90, net: 92, eng: 94, sport: 93 };
    for (const s in SUB) {
        const [n, code, t] = SUB[s];
        const ts = WEEK.flatMap(([d, , cl]) => cl.filter(c => c[2] == s).map(c => [DN[d], c]));
        S('k-' + s, 'Class, ' + n, { core: s == 'db', title: n, g: 16 }, V({ w: 'F', p: 16, g: 4, r: 16, bg: 'bg/ink' }, T(code, 'caption', 'text/on-ink-muted', F), T(t, 'title', 'text/on-ink', F), T(`Your attendance is ${ATT[s]}%`, 'caption', 'text/on-ink-muted', F)), sec('This week'), V({ w: 'F', g: 8 }, ...ts.map(([d, c]) => H({ w: 'F', p: 16, g: 16, al: 'C', r: 12, bg: 'bg/surface' }, T(d, 'strong', 'text/primary', F), T(c[0] + ', ' + place(c[3]).toLowerCase(), 'caption', 'text/secondary')))), lines([row('Blue', 'chart-line', 'Grades', `Rating ${avg2(SUB[s][5][2], SUB[s][5][3])}`, 'g-' + s), row('Green', 'message-circle', 'Write to the teacher', t, 'c-' + s)]));
    }
    const cb = (i, off, n, go, k, leave) => U('CallButton', leave ? 'Leave' : off ? 'Off' : 'Default', { Icon: i }, { n, go, k });
    const slide = sg(328, 184, `<path d="M0 0H328V184H0Z" fill="{cover/white}"/><path d="M164 50L92 98M164 50L236 98M92 98L56 146M92 98L128 146M236 98L272 146" stroke="{cover/ink}" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="164" cy="50" r="17" fill="{cover/blue}"/><circle cx="92" cy="98" r="15" fill="{cover/blue}"/><circle cx="236" cy="98" r="15" fill="{cover/orange}"/><circle cx="56" cy="146" r="13" fill="{cover/ink}"/><circle cx="128" cy="146" r="13" fill="{cover/ink}"/><circle cx="272" cy="146" r="13" fill="{cover/orange}"/>`);
    const callBody = (chip, l1, sp, ctl) => [H({ w: 'F', al: 'C', g: 8 }, V(F, T('Algorithms', 'heading', 'text/on-ink', F), T('24 of 27 joined, 38:20', 'caption', 'text/on-ink-muted', F)), chip), V({ w: 'F', r: 16, scr: 1, n: 'Shared screen' }, { svg: slide }), H({ w: 'F', g: 8, al: 'C' }, I('screen-share', 'text/on-ink-muted', 16), T(l1, 'caption', 'text/on-ink-muted', F)), ...[0, 2].map(i => H({ w: 'F', g: 12 }, ...sp.slice(i, i + 2).map(([a, b, m]) => U('Speaker', m ? 'On' : 'Off', { Initials: a, Name: b }, F)))), H({ n: 'Live captions', w: 'F', p: [8, 12], r: 12, bg: 'bg/call-tile' }, T('The smaller number always goes to the left, the bigger one to the right.', 'caption', 'text/on-ink', F)), V({ h: 'F', w: 'F' }), H({ w: 'F', ju: 'B' }, ...ctl)];
    const pres = t => H({ p: [6, 12], g: 4, al: 'C', r: 999, bg: 'tint/green' }, I('check', 'text/green', 16), T(t, 'small', 'text/green'));
    for (const m of [0, 1])
        for (const c of [0, 1])
            for (const h of [0, 1]) {
                const id = (a, b, d) => `call-${a}${b}${d}`;
                S(id(m, c, h), `Call${m ? ', microphone on' : ''}${c ? ', camera on' : ''}${h ? ', hand up' : ''}`, { core: !m && !c && !h, bg: 'bg/call', on: 'text/on-ink', time: '12:38', p: [8, 16, 20, 16], g: 12 }, ...callBody(pres('Present'), h ? 'Your hand is up. The teacher sees it' : 'D. Omarov is sharing the screen', [['DO', 'D. Omarov', 1], ['ZM', c ? 'You, camera on' : 'You', m], ['MK', 'Madi K.', 0], ['DS', 'Dana S.', 1]], [cb(m ? 'mic' : 'mic-off', !m, 'Call/Microphone', id(1 - m, c, h), 'D'), cb(c ? 'video' : 'video-off', !c, 'Call/Camera', id(m, 1 - c, h), 'D'), cb('hand', h, 'Call/Hand', id(m, c, 1 - h), 'D'), cb('message-circle', 0, 'Call/Chat', 'call-chat', 'P'), cb('phone-off', 0, 'Call/Leave', 'call-leave', 'D', 1)]));
            }
    S('call-chat', 'Class chat', { core: 1, title: 'Class chat', sheet: 1, time: '12:39', g: 12, p: [8, 16, 12, 16], foot: null }, U('Bubble', 'Teacher', { Text: 'D. Omarov: write your questions here', Time: '12:20' }), U('Bubble', 'Teacher', { Text: 'Madi: is it the same as in lesson 6?', Time: '12:31' }), H({ w: 'F', ju: 'E' }, U('Bubble', 'Me', { Text: 'What if two numbers are equal?', Time: '12:38' })), V({ w: 'F', h: 'F' }), btn('Back to class', '<', null, 'B'));
    S('call-leave', 'Leave the class', { core: 1, bg: 'bg/call', on: 'text/on-ink', time: '13:20', p: [8, 16, 20, 16], g: 16, ju: 'C' }, V({ w: 'F', al: 'C', g: 16 }, H({ w: 72, h: 72, r: 999, al: 'C', ju: 'C', bg: 'bg/call-tile' }, I('phone-off', 'text/on-ink', 32)), T('Leave the class?', 'title', 'text/on-ink'), T('You were here 76 of 80 minutes. Attendance needs 60.', 'body', 'text/on-ink-muted', { w: 280, ct: 1 }), btn('Stay in class', '<', null, 'B'), dark('Leave', 'Button/Leave', 'ended', 'D')));
    S('call-lost', 'Connection lost', { core: 1, bg: 'bg/call', on: 'text/on-ink', time: '12:38', p: [8, 16, 20, 16], g: 16, ju: 'C' }, V({ w: 'F', al: 'C', g: 16 }, H({ w: 72, h: 72, r: 999, al: 'C', ju: 'C', bg: 'bg/call-tile' }, I('wifi-off', 'text/on-ink', 32)), T('Connection lost', 'title', 'text/on-ink'), T('We are trying again. Your attendance is kept for 5 minutes.', 'body', 'text/on-ink-muted', { w: 280, ct: 1 }), btn('Try now', 'call-000', null, 'D'), dark('Join with audio only', 'Button/Audio', 'call-100', 'D')));
    S('ended', 'Class ended', { core: 1, time: '13:20', g: 20, p: [24, 16, 16, 16], foot: footB(btn('Back to home', 'home', null, 'B')) }, V({ w: 'F', g: 12 }, okIcon(), T('You are marked present', 'display', 'text/primary', F), T('Algorithms, 9 December', 'body', 'text/secondary', F)), H({ w: 'F', g: 8 }, stat('76', 'of 80 minutes'), stat('12:04', 'joined')), lines([row('Blue', 'circle-play', 'Watch the recording', '78 min', 'p-algo'), row('Plain', 'triangle-alert', 'Attendance is wrong?', 'Write to the teacher until 18:00', 'c-algo')]));
    // ---------- grades
    const need = (r, goal) => { const x = Math.ceil((goal - .6 * r) / .4 - 1e-9); return x > 100 ? 'not possible' : x <= 0 ? 'any' : String(x); };
    const jr = (v, n, code, t, go) => H({ n: 'Subject/' + n, w: 'F', p: [8, 0], g: 16, al: 'C', go }, ring(v, 60), V({ w: 'F', g: 2 }, T(n, 'strong', 'text/primary', F), H({ g: 6, al: 'C' }, I('users', 'text/secondary', 16), T(code, 'caption', 'text/secondary')), H({ g: 6, al: 'C' }, I('graduation-cap', 'text/secondary', 16), T(t, 'caption', 'text/secondary'))), I('chevron-right', 'text/secondary', 20));
    const kv = (a, b, strong) => H({ w: 'F', h: 44, al: 'C' }, T(a, strong ? 'strong' : 'body', 'text/primary', F), T(b, 'strong', b == '–' ? 'text/secondary' : 'text/primary'));
    const terms = on => chips([['This semester', 'grades'], ['Spring', 'grades-spring'], ['Autumn', 'grades-autumn']], on);
    const nbRow = () => row('Orange', 'calendar-days', 'Absences (NB)', '11 this semester, by subject', 'my-att');
    S('grades', 'Grades', { core: 1, title: 'Grades', back: 'home', scroll: 1, g: 8 }, terms('This semester'), T('Average rating 93.9. Exams start on 15 December', 'caption', 'text/secondary', F), nbRow(), lines(Object.entries(SUB).map(([k, s]) => jr(avg2(s[5][2], s[5][3]), s[0], s[1], s[2], 'g-' + k))));
    for (const k in PAST) {
        const [nm, gpa, ls] = PAST[k];
        S('grades-' + k, 'Grades, ' + nm, { core: k == 'spring', title: 'Grades', back: 'home', scroll: 1, g: 8 }, terms(k == 'spring' ? 'Spring' : 'Autumn'), T(`${nm}. GPA ${gpa}`, 'caption', 'text/secondary', F), lines(ls.map((s, i) => jr(Math.round(.6 * avg2(s[3][2], s[3][3]) + .4 * s[3][4]), s[0], s[1], s[2], `g-${k}-${i}`))));
        ls.forEach((s, i) => { const [a, b, c, d, e] = s[3], r = avg2(c, d), f = Math.round(.6 * r + .4 * e); S(`g-${k}-${i}`, `Final grade, ${s[0]}`, { core: k == 'spring' && !i, title: s[0], g: 16 }, V({ n: 'Final grade', w: 'F', p: 16, g: 0, r: 16, bg: 'bg/surface' }, H({ w: 'F', g: 12, al: 'C', p: [0, 0, 8, 0] }, V({ w: 'F', g: 2 }, T('Final grade', 'heading', 'text/primary', F), T(s[1], 'caption', 'text/secondary', F), T(`${letter(f)}, passed`, 'label', 'text/green')), ring(f, 80)), kv('Current average 1', String(a)), line(), kv('Current average 2', String(b)), line(), kv('Midterm 1 (RK1)', String(c)), line(), kv('Midterm 2 (RK2)', String(d)), line(), kv('Rating', String(r)), line(), kv('Exam', String(e))), T('Final = 60% rating + 40% exam', 'caption', 'text/secondary', F), H({ w: 'F', g: 8, al: 'C' }, I('graduation-cap', 'text/secondary', 20), T('Teacher: ' + s[2], 'body', 'text/primary', F))); });
    }
    for (const s in SUB) {
        const [n, code, t, , cr, [a, b, c, d]] = SUB[s], r = avg2(c, d);
        S('g-' + s, 'Grade, ' + n, { core: s == 'algo', title: n, scroll: 1, g: 16 }, V({ n: 'Rating', w: 'F', p: 16, g: 0, r: 16, bg: 'bg/surface' }, H({ w: 'F', g: 12, al: 'C', p: [0, 0, 8, 0] }, V({ w: 'F', g: 2 }, T('Rating', 'heading', 'text/primary', F), T(code, 'caption', 'text/secondary', F), T((x => x ? 'Exam on ' + x[2] : 'No exam')(EX.find(x => x[0] == s)), 'caption', 'text/secondary', F)), ring(r, 80)), kv('Current average 1', String(a)), line(), kv('Current average 2', String(b)), line(), kv('Midterm 1 (RK1)', String(c)), line(), kv('Midterm 2 (RK2)', String(d)), line(), kv('Exam', '–'), line(), kv('Absences (NB)', NB[s][0] + ' of ' + NB[s][1])), V({ n: 'Exam forecast', w: 'F', p: 16, g: 12, r: 16, bg: 'bg/ink' }, T('What you need on the exam', 'heading', 'text/on-ink', F), H({ w: 'F', g: 8 }, ...[70, 90, 95].map(g => V({ w: 'F', p: 12, g: 2, r: 12, bg: 'bg/call-tile' }, T('Final ' + g, 'small', 'text/on-ink-muted', F), T(need(r, g) == 'not possible' ? '–' : need(r, g), 'title', 'text/on-ink', F)))), T(need(r, 95) == 'not possible' ? '95 is not possible with this rating' : 'Final = 60% rating + 40% exam', 'caption', 'text/on-ink-muted', F)), sec('Last marks'), lines([['9 December', 'Lab', Math.min(100, b + 2)], ['2 December', 'Quiz', b - 2], ['25 November', 'Lab', b]].map(([x, y, z]) => H({ w: 'F', h: 48, al: 'C', g: 12 }, T(x, 'body', 'text/primary', F), tag('Grey', y), T(String(z), 'strong')))), btn('Write to ' + t, 'c-' + s, 'Outline'));
    }
    const col = (n, v, h, on) => V({ w: 'F', g: 8, al: 'C' }, T(v, 'label', on ? 'text/link' : 'text/primary'), V({ w: 'F', h, r: 12, bg: on ? 'bg/primary' : 'bg/surface' }), T(n, 'small', 'text/secondary'));
    S('gpa', 'GPA', { core: 1, title: 'GPA', back: 'home', g: 20 }, V({ w: 'F', g: 0 }, T('3.49', 'big'), T('60 credits, two semesters', 'caption', 'text/secondary', F)), H({ w: 'F', g: 12, al: 'E' }, col('Year 1 autumn', '3.43', 120), col('Year 1 spring', '3.56', 133), col('Now, forecast', '3.81', 159, 1)), U('Banner', 'Blue', { Icon: 'info', Text: 'If the exams match your rating, GPA will be 3.60 after this semester.' }, F), lines([row('Plain', 'file-text', 'Year 1, spring', 'GPA 3.56, 30 credits', 'grades-spring'), row('Plain', 'file-text', 'Year 1, autumn', 'GPA 3.43, 30 credits', 'grades-autumn')]), btn('Download transcript', 'gpa-ok', 'Outline'));
    done('gpa-ok', 'Transcript ready', 'Transcript is ready', 'transcript_34127.pdf is saved on your phone.', 'Back to GPA', 'gpa');
    // ---------- tasks
    const tasks = (on) => chips([['To do', 'tasks-todo'], ['Sent', 'tasks-sent'], ['Graded', 'tasks-graded']], on);
    const TK = { lab4: ['Lab 4', 'Binary trees', 'Algorithms', 'algo', 'Write insert and search for a binary tree. Test it with ten numbers.', 'today, 23:59', 'lab4_tree.py', 'l-algo-1', 'Lesson 6, binary trees', 'clock', 'Orange'], er: ['ER diagram', 'ER diagram', 'Databases', 'db', 'Draw tables for a small library. Show the keys and relations.', 'Friday, 18:00', 'library_er.png', 'l-db-1', 'Lesson 9, keys and relations', 'file-text', 'Violet'], essay: ['Essay', 'My city', 'English B2', 'eng', 'Write 200 words about your city. Use the past tense.', '11 December', 'my_city.docx', 'c-eng', 'Ask M. Saparova', 'file-text', 'Plain'] };
    S('tasks-todo', 'Tasks', { core: 1, title: 'Tasks', back: 'home', g: 16 }, tasks('To do'), ...[['Today', 'lab4'], ['This week', 'er'], ['Later', 'essay']].map(([h, k]) => V({ w: 'F', g: 4 }, T(h, 'heading'), row(TK[k][10], TK[k][9], TK[k][0] + (k == 'lab4' ? ', binary trees' : k == 'essay' ? ', my city' : ''), TK[k][2] + ', ' + TK[k][5], 't-' + k))));
    S('tasks-sent', 'Tasks, sent', { title: 'Tasks', back: 'home', g: 16 }, tasks('Sent'), lines([row('Blue', 'file-check', 'Lab 3, network map', 'Computer networks, sent on Monday', 't-lab3'), row('Blue', 'file-check', 'Page layout', 'Web development, sent on Sunday', 't-page')]));
    S('tasks-graded', 'Tasks, graded', { title: 'Tasks', back: 'home', g: 16 }, tasks('Graded'), lines([row('Green', 'file-check', 'Quiz, 95 of 100', 'Algorithms, 2 December', 'g-algo'), row('Green', 'file-check', 'SQL queries, 93 of 100', 'Databases, 25 November', 'g-db'), row('Green', 'file-check', 'Sets, 91 of 100', 'Discrete math, 2 December', 'g-math')]));
    const sent = (id, t, m, f) => S(id, 'Work sent, ' + t, { core: id == 't-lab4-ok', time: '12:06', g: 20, p: [24, 16, 16, 16], foot: footB(btn('Back to tasks', 'tasks-sent', null, 'B')) }, V({ w: 'F', g: 12 }, okIcon(), T(t + ' is sent', 'display', 'text/primary', F), T(m, 'body', 'text/secondary', F)), V({ w: 'F', g: 4 }, U('Step', 'Done', { Title: 'Sent', Meta: f }, F), U('Step', 'Now', { Title: 'The teacher checks', Meta: 'Usually 3 days' }, F), U('Step', 'Next', { Title: 'Grade', Meta: 'You get a notification' }, F)), row('Plain', 'upload', 'Wrong file?', 'Replace it before the deadline', id.replace(/-ok$/, ''), 'D'));
    for (const k in TK) {
        const [t, h, s, , d, dl, f, go, l] = TK[k];
        for (const has of [0, 1])
            S('t-' + k + (has ? '-file' : ''), 'Task, ' + t + (has ? ', file added' : ''), { core: k == 'lab4', title: t, back: 'tasks-todo', g: 16, foot: foot('Until ' + dl, has ? '1 file added' : 'No file yet', has ? btn('Send work', 't-' + k + '-ok') : btn('Send work', null, null, null, 'Disabled')) }, V({ w: 'F', g: 8 }, H({ g: 8 }, tag(k == 'lab4' ? 'Orange' : 'Grey', k == 'lab4' ? 'Due today' : dl), tag('Grey', s)), T(h, 'display', 'text/primary', F), T(d, 'body', 'text/primary', F)), sec('Your work'), has ? H({ n: 'File', w: 'F', p: [8, 8, 8, 16], g: 12, al: 'C', r: 12, bg: 'bg/surface' }, I('file-text', 'text/link', 24), V(F, T(f, 'strong', 'text/primary', F), T('Added at 12:05', 'caption', 'text/secondary', F)), H({ n: 'Remove file', w: 44, h: 44, al: 'C', ju: 'C', go: 't-' + k, k: 'D' }, I('x', 'text/primary', 20))) : H({ n: 'Add a file', w: 'F', h: 96, g: 8, al: 'C', ju: 'C', r: 12, s: 'border/control', sw: 1, go: 't-' + k + '-file', k: 'D' }, I('upload', 'text/primary', 22), T('Add a file', 'strong')), row('Blue', k == 'essay' ? 'message-circle' : 'circle-play', 'Need help?', l, go));
        sent('t-' + k + '-ok', t, 'Today at 12:06, before the deadline', f);
    }
    sent('t-lab3', 'Lab 3', 'Computer networks, Monday 18:20', 'map.pdf');
    sent('t-page', 'Page layout', 'Web development, Sunday 20:15', 'layout.zip');
    // ---------- ranking
    const pod = (pl, ini, name, sc, h, top) => V({ w: 'F', al: 'C', g: 8, n: 'Place ' + pl }, H({ w: top ? 64 : 52, h: top ? 64 : 52, r: 999, al: 'C', ju: 'C', bg: top ? 'bg/primary' : 'tint/blue' }, T(ini, 'strong', top ? 'text/on-primary' : 'text/link')), T(name, 'label'), V({ w: 'F', h, r: 12, p: [12, 0], al: 'C', bg: top ? 'bg/ink' : 'bg/surface' }, T(pl, 'title', top ? 'text/on-ink' : 'text/primary'), T(sc, 'label', top ? 'text/on-ink' : 'text/primary')));
    const RK = { 1: [[['AK', 'Alua', '98.0'], ['ER', 'Erlan', '97.2'], ['SM', 'Sabina', '96.5']], [['IT', 'Ilyas T.', 'SE-2501', '96.1'], ['MB', 'Malika B.', 'CS-2502', '95.6'], ['RO', 'Ruslan O.', 'SE-2504', '95.0'], ['AZ', 'Aigerim Z.', 'IM-2501', '94.8']]], 2: [[['MK', 'Madi', '97.4'], ['DS', 'Dana', '96.1'], ['AN', 'Anel', '95.8']], [['TN', 'Timur N.', 'SE-2401', '95.2'], ['ZB', 'Zhanel B.', 'SE-2405', '94.7'], ['ZM', 'You', '1.9 points to place 3', '93.9'], ['–', 'Hidden name', 'SE-2402', '93.1']]], 3: [[['NS', 'Nurlan', '98.3'], ['KA', 'Kamila', '97.9'], ['DB', 'Daniyar', '96.8']], [['AT', 'Asem T.', 'SE-2302', '96.0'], ['BK', 'Bekzat K.', 'CS-2201', '95.9'], ['LM', 'Laura M.', 'SE-2203', '95.1'], ['OA', 'Olzhas A.', 'IM-2301', '94.6']]] };
    for (const y of [1, 2, 3]) {
        const [p, l] = RK[y];
        S('rank-' + y, 'Ranking, year ' + (y == 3 ? '3–4' : y), { core: y == 2, title: 'Ranking', back: 'home', g: 16 }, chips([['Year 1', 'rank-1'], ['Year 2', 'rank-2'], ['Year 3–4', 'rank-3']], y == 3 ? 'Year 3–4' : 'Year ' + y), H({ w: 'F', g: 8, al: 'E' }, pod('2', ...p[1], 88), pod('1', ...p[0], 112, 1), pod('3', ...p[2], 76)), H({ n: 'Top 3 rule', w: 'F', p: [12, 16], g: 12, al: 'C', r: 12, bg: 'tint/blue', go: 'top3' }, I('graduation-cap', 'text/link', 22), T('Top 3 pass the session automatically', 'label', 'text/primary', F), I('chevron-right', 'text/link', 20)), V({ w: 'F', g: 0 }, ...l.map(([a, b, c, d], i) => U('Rank', b == 'You' ? 'You' : 'Other', { Place: String(4 + i), Initials: a, Name: b, Group: c, Score: d }, F))));
    }
    S('top3', 'Automatic pass', { core: 1, title: 'Automatic pass', g: 20 }, V({ w: 'F', p: 20, g: 16, r: 16, bg: 'bg/ink' }, H({ w: 'F', al: 'C' }, T('Year 2, autumn', 'caption', 'text/on-ink-muted', F), I('graduation-cap', 'text/on-ink', 24)), V({ w: 'F', g: 2 }, T('Place 6', 'big', 'text/on-ink'), T('1.9 points to place 3', 'body', 'text/on-ink-muted', F)), bar(288, .8, 'bg/primary', 'border/ink')), sec('How it works'), V({ w: 'F', g: 4 }, U('Step', 'Done', { Title: 'Average rating of all subjects', Meta: 'Midterm 1 and midterm 2' }, F), U('Step', 'Now', { Title: 'List closes on 14 December', Meta: 'Attendance must be 80% or more' }, F), U('Step', 'Next', { Title: 'Dean’s office confirms', Meta: 'Three students in each year' }, F), U('Step', 'Next', { Title: 'No exams in this session', Meta: 'The rating becomes the final grade' }, F)), btn('Lessons that raise your score', 'learn-se-2'));
    // ---------- rooms
    const FREE = { '4-now': { 402: '13:20', 405: '14:10', 411: '15:00' }, '4-next': { 404: '14:50', 408: '16:20' }, '3-now': {}, '3-next': { 304: '14:50', 310: '16:20' }, '2-now': { 203: '13:00', 208: '14:10' }, '2-next': { 201: '14:50' } };
    const first = (f, s) => { const k = Object.keys(FREE[f + '-' + s]); return `r-${f}-${s}-${k[0] || 'none'}`; };
    const slots = (f, on) => H({ w: 'F', g: 8 }, ...[['now', 'Now', '12:04'], ['next', 'Next', '13:30']].map(([k, a, b]) => V(Object.assign({ w: 'F', h: 56, r: 12, al: 'C', ju: 'C', bg: k == on ? 'bg/primary' : 'bg/surface', n: 'Time/' + a }, (k == on ? {} : { go: first(f, k), k: 'D' })), T(a, 'label', k == on ? 'text/on-primary' : 'text/primary'), T(b, 'small', k == on ? 'text/on-primary' : 'text/secondary'))));
    const plan = (f, s, sel) => { const fr = FREE[f + '-' + s], r = (i, w) => { const n = f + String(i).padStart(2, '0'), t = fr[n]; return U('Room', !t ? 'Busy' : n == sel ? 'Selected' : 'Free', { Room: n, Until: t ? 'to ' + t : 'busy' }, Object.assign({ n: 'Room/' + n, w: w || 'F' }, (t && n != sel ? { go: `r-${f}-${s}-${n}`, k: 'D' } : {}))); }; return V({ n: 'Floor plan', w: 'F', p: 12, g: 8, r: 16, s: 'border/default', sw: 1, bg: 'bg/page' }, H({ w: 'F', g: 8 }, r(1), r(2, 96), r(3), r(4)), H({ w: 'F', h: 32, al: 'C', ju: 'B', p: [0, 8] }, T('Stairs', 'small', 'text/secondary'), T('Corridor', 'small', 'text/secondary'), T('Elevator', 'small', 'text/secondary')), H({ w: 'F', g: 8 }, r(5, 96), r(6), r(7), r(8)), H({ w: 'F', g: 8 }, r(9), r(10, 96), r(11), r(12))); };
    const floors = (f, s) => chips(['2', '3', '4'].map(x => ['Floor ' + x, first(x, s)]), 'Floor ' + f);
    const facts = () => H({ w: 'F', g: 8 }, ...[['volume-x', 'Quiet'], ['plug', 'Sockets'], ['accessibility', 'Step-free']].map(([i, t]) => H({ w: 'F', g: 6, al: 'C' }, I(i, 'text/secondary', 18), T(t, 'caption'))));
    for (const f of ['4', '3', '2'])
        for (const s of ['now', 'next']) {
            const fr = FREE[f + '-' + s], ks = Object.keys(fr);
            if (!ks.length)
                S(`r-${f}-${s}-none`, 'No free rooms', { core: 1, title: 'Free rooms', back: 'home', g: 16, foot: footB(btn('Tell me when a room is free', 'r-wait')) }, slots(f, s), floors(f, s), V({ w: 'F', p: [24, 20], g: 8, al: 'C', r: 16, bg: 'bg/surface' }, I('door-open', 'text/secondary', 32), T(`Floor ${f} is full`, 'heading'), T('The first room opens at 13:20', 'caption', 'text/secondary')), sec('Where to go now'), lines([row('Blue', 'door-open', 'Floor 4, three rooms', 'One floor up', 'r-4-now-402', 'D'), row('Green', 'clock', 'Free at 13:30', 'Two rooms on this floor', 'r-3-next-304', 'D')]));
            for (const r of ks) {
                S(`r-${f}-${s}-${r}`, `Free rooms, ${r}, ${s}`, { core: f == '4' && s == 'now' && r == '402', title: 'Free rooms', back: 'home', g: 16, foot: foot(`Floor ${f}, 30 seats`, `${r} until ${fr[r]}`, btn(s == 'now' ? 'Take a seat' : 'Book a seat', `in-${r}`)) }, slots(f, s), floors(f, s), plan(f, s, r), facts());
                S('in-' + r, 'Seat in ' + r, { core: r == '402', g: 20, p: [24, 16, 16, 16], foot: V({ w: 'F', p: [12, 16, 20, 16], g: 8 }, btn('Go to home', 'home', null, 'B'), btn('Free my seat', `r-${f}-${s}-${r}`, 'Outline', 'B')) }, V({ w: 'F', g: 8 }, T(s == 'now' ? 'You are in' : 'Your seat from 13:30', 'body', 'text/secondary'), T('Room ' + r, 'big')), V({ w: 'F', p: 20, g: 16, r: 16, bg: 'bg/ink' }, H({ w: 'F', al: 'C' }, V(F, T('Free until', 'caption', 'text/on-ink-muted'), T(fr[r], 'title', 'text/on-ink')), V({ al: 'E' }, T('Floor', 'caption', 'text/on-ink-muted'), T(f, 'title', 'text/on-ink'))), T('We remind you 10 minutes before', 'caption', 'text/on-ink-muted', F)), H({ w: 'F', g: 8 }, stat('12', 'of 30 seats taken'), stat('2 min', 'walk')), row('Orange', 'triangle-alert', 'Room is locked or busy?', 'Mark it for other students', 'r-lock'));
            }
        }
    done('r-wait', 'Room alert', 'We will tell you', 'You get a notification when a room on floor 3 is free. It works until 18:00.', 'Back to home', 'home');
    done('r-lock', 'Room reported', 'Thank you', 'The room is hidden from the list. The guard checks it.', 'Find another room', 'r-4-now-405');
    // ---------- report
    const TOP = { grade: ['Unfair grade', 'scale', 'Two students gave the same work in the lab on 2 December. One got 90, the other 60. The teacher did not explain why.'], money: ['Asked for money or a gift', 'banknote', 'Before the exam on 4 December the group was asked to collect money for a gift.'], insult: ['Insult or pressure', 'user-x', 'On 2 December a student was insulted in front of the whole group in room 215.'], conflict: ['Conflict between students', 'users', 'Two students push others out of the group chat and hide the lab tasks from them.'], other: ['Something else', 'ellipsis', 'The elevator has not worked since 30 November. A student in a wheelchair misses classes on floor 4.'] };
    S('report', 'Anonymous report', { core: 1, title: 'Anonymous report', back: 'home', g: 16 }, U('Banner', 'Green', { Icon: 'eye-off', Text: 'We do not save your name, ID or device. Nobody at the university can see who wrote it.' }, F), sec('What happened?'), lines(Object.entries(TOP).map(([k, [l, i]]) => H({ n: 'Topic/' + l, w: 'F', h: 56, g: 12, al: 'C', go: 'd-' + k }, I(i, 'text/primary', 22), T(l, 'strong', 'text/primary', F), I('chevron-right', 'text/secondary', 20)))), btn('I have a secret code', 'code', 'Outline'));
    for (const k in TOP)
        for (const has of [0, 1])
            S('d-' + k + (has ? '-file' : ''), `Report, ${TOP[k][0]}${has ? ', file added' : ''}`, { core: k == 'grade' && !has, title: 'Anonymous report', back: 'report', g: 16, foot: footB(btn('Send', 'sent', null, 'P')) }, V({ w: 'F', g: 8 }, T(TOP[k][0], 'title', 'text/primary', F), T('Write what, where and when. Leave out details that point to you.', 'caption', 'text/secondary', F)), V({ n: 'Text field', w: 'F', h: 168, p: 16, r: 12, bg: 'bg/surface', s: 'border/selected', sw: 2 }, T(TOP[k][2], 'body', 'text/primary', F)), has ? H({ n: 'File', w: 'F', h: 60, p: [0, 8, 0, 16], g: 12, al: 'C', r: 12, bg: 'bg/surface' }, I('file-text', 'text/link', 22), T('photo_1.jpg', 'strong', 'text/primary', F), H({ n: 'Remove file', w: 44, h: 44, al: 'C', ju: 'C', go: 'd-' + k, k: 'D' }, I('x', 'text/primary', 20))) : H({ n: 'Attach', w: 'F', h: 60, p: [0, 16], g: 8, al: 'C', r: 12, s: 'border/control', sw: 1, go: 'd-' + k + '-file', k: 'D' }, I('paperclip', 'text/primary', 20), T('Add a photo or file', 'strong', 'text/primary', F)), U('Banner', 'Blue', { Icon: 'info', Text: 'We remove the author, place and phone model from files.' }, F), T('It goes to the ethics commission, not to the department.', 'caption', 'text/secondary', F));
    S('d-error', 'Report, too short', { core: 1, title: 'Anonymous report', back: 'report', g: 16, foot: footB(btn('Fix the text', 'd-grade', null, 'D')) }, V({ w: 'F', g: 8 }, T('Unfair grade', 'title', 'text/primary', F), T('Write what, where and when. Leave out details that point to you.', 'caption', 'text/secondary', F)), V({ w: 'F', g: 8 }, V({ n: 'Text field', w: 'F', h: 168, p: 16, r: 12, bg: 'bg/surface', s: 'text/red', sw: 2, go: 'd-grade', k: 'D' }, T('It is unfair', 'body', 'text/primary', F)), H({ w: 'F', g: 8 }, I('circle-alert', 'text/red', 20), T('Too short to check. Add the subject and the date, for example: “Lab 3, 2 December”.', 'caption', 'text/red', F))));
    const secret = (...x) => V({ n: 'Secret code', w: 'F', p: 20, g: 8, r: 16, bg: 'bg/ink' }, T('Your secret code', 'caption', 'text/on-ink-muted', F), T('KX7-402-M', 'display', 'text/on-ink', F), ...x);
    S('sent', 'Report sent', { core: 1, title: 'Report sent', back: 'home', sheet: 1, time: '12:09', g: 20, foot: footB(btn('Back to home', 'home', null, 'B')) }, secret(T('Write it down. Only this code opens the answer, we cannot restore it.', 'caption', 'text/on-ink-muted', F)), sec('What happens next'), V({ w: 'F', g: 4 }, U('Step', 'Done', { Title: 'Received', Meta: 'Today, 12:09' }, F), U('Step', 'Now', { Title: 'The commission reads it', Meta: 'Up to 3 working days' }, F), U('Step', 'Next', { Title: 'Check', Meta: 'They may ask you a question here' }, F), U('Step', 'Next', { Title: 'Answer', Meta: 'With the decision and the reason' }, F)));
    S('code', 'Enter the code', { title: 'Your report', back: 'report', g: 16 }, T('The code opens the answer without your name.', 'body', 'text/secondary', F), U('Input', 'Filled', { Label: 'Secret code', Value: 'KX7-402-M' }, { n: 'Input/Code', w: 'F' }), btn('Open', 'answer'));
    S('answer', 'Report answer', { core: 1, title: 'Your report', back: 'code', time: '10:15', g: 20, foot: footB(btn('Back to home', 'home', null, 'B')) }, secret(T('Unfair grade, sent on 9 December', 'caption', 'text/on-ink-muted', F)), V({ w: 'F', g: 8 }, H({ g: 8 }, tag('Green', 'Answered'), tag('Grey', '11 December')), T('The work will be checked again', 'title', 'text/primary', F), T('Another teacher will grade both works by the same list. The new grade appears in Grades before 14 December.', 'body', 'text/primary', F)), U('Banner', 'Green', { Icon: 'eye-off', Text: 'The teacher does not know that there was a report.' }, F));
    // ---------- chats
    const CH = { algo: ['Lesson 6, 04:12. Why does the smaller number go to the left?', 'So the search can skip half of the tree at every step. Try it with 7, 3, 9.', 'Got it, thank you!', '11:42', 'Answers until 18:00'], db: ['Is the lab on Friday or Monday?', 'The lab is moved to Friday, lab 5.', 'Thank you, I will be there', 'Mon', 'Answers until 16:00'], math: [null, null, 'Can I retake the quiz? I was ill, I have a medical note.', 'Sun', 'Back tomorrow at 09:00'], web: ['I sent the page layout. Is the size right?', 'Good work. Check it at 360 px too.', 'I will check it today', '4 Dec', 'Back tomorrow at 10:00'], net: ['Which chapter is on the exam?', 'Lessons 7, 8 and 9.', 'Thank you!', '3 Dec', 'Answers until 17:00'], eng: ['How many words for the essay?', '200, two paragraphs.', 'Can I write about Shymkent?', '2 Dec', 'Answers until 15:00'], sport: ['I have a medical note for this week', 'Bring it on Monday.', 'OK, thank you', '30 Nov', 'Answers until 14:00'] };
    const quiet = ['math', 'web'];
    const inp = (draft, go, wait) => H({ w: 'F', g: 8, al: 'C' }, field(draft, 'Message'), H({ n: 'Send', w: 52, h: 52, r: 12, al: 'C', ju: 'C', bg: draft ? 'bg/primary' : 'bg/disabled', go, k: 'D' }, I(wait ? 'clock' : 'send', draft ? 'text/on-primary' : 'text/disabled', 22)));
    const chat = (id, name, q, a, d, top, o = {}) => { for (const s of [0, 1])
        S(id + (s ? '-ok' : ''), 'Chat, ' + name + (s ? ', sent' : ''), { core: !!o.core, title: name, back: s ? (o.list || 'chats-t') : '<', time: o.time, g: 12, p: [8, 16, 12, 16] }, top, q ? H({ w: 'F', ju: 'E' }, U('Bubble', 'Me', { Text: q, Time: o.t1 || '11:20' })) : null, a ? U('Bubble', 'Teacher', { Text: a, Time: o.t2 || '11:42' }) : null, s && !o.wait ? H({ w: 'F', ju: 'E' }, U('Bubble', 'Me', { Text: d, Time: '12:05' })) : null, V({ w: 'F', h: 'F' }), ...(s && o.wait ? [H({ w: 'F', ju: 'E' }, V({ al: 'E', g: 4 }, U('Bubble', 'Me', { Text: d, Time: o.time || '22:40' }), H({ g: 4, al: 'C' }, I('clock', 'text/secondary', 16), T('Waits until morning', 'small', 'text/secondary')))), H({ w: 'F', g: 8 }, H({ n: 'Edit', w: 'F', h: 48, r: 12, al: 'C', ju: 'C', bg: 'bg/surface', go: id, k: 'D' }, T('Edit', 'label')), H({ n: 'Urgent', w: 'F', h: 48, r: 12, al: 'C', ju: 'C', bg: 'bg/surface', go: 'c-dean' }, T('Urgent? Dean’s office', 'label')))] : []), inp(s ? '' : d, s ? null : id + '-ok', o.wait)); };
    for (const s in CH) {
        const [q, a, d, , h] = CH[s], n = SUB[s][2], qt = quiet.includes(s);
        chat('c-' + s, n, q, a, d, qt ? V({ w: 'F', p: 16, g: 4, r: 16, bg: 'tint/orange' }, H({ w: 'F', g: 8, al: 'C' }, I('moon', 'text/orange', 20), T('Quiet hours now', 'strong', 'text/primary', F)), T(`Works Mon–Fri until 17:00. Your message arrives ${h.replace('Back ', '')}.`, 'caption', 'text/primary', F)) : H({ w: 'F', ju: 'C' }, tag('Green', h)), { core: s == 'algo' || s == 'math', wait: qt, time: qt ? '22:40' : null, t1: qt ? 'Mon 7:10' : null, t2: qt ? 'Mon 15:30' : null });
    }
    chat('c-group', 'SE-2403', 'Who has notes from Monday?', 'Madi: I will send a photo in the evening', 'Thanks, Madi!', H({ w: 'F', ju: 'C' }, tag('Blue', '27 students')), { list: 'chats-g' });
    chat('c-dean', 'Dean’s office', null, 'Hello! Write your question. We answer in one working day.', 'How can I get a certificate that I study here?', H({ w: 'F', ju: 'C' }, tag('Green', 'Open until 18:00')), { list: 'chats-d' });
    const crow = (ini, n, t, l, h, q, go) => U('Chat', q ? 'Quiet' : 'Online', { Initials: ini, Name: n, Time: t, Last: l, Hours: h }, { n: 'Chat/' + n, w: 'F', go });
    const cf = on => chips([['Teachers', 'chats-t'], ['Groups', 'chats-g'], ['Dean’s office', 'chats-d']], on);
    const chatsTop = on => [T('Chats', 'display', 'text/primary', F), U('Search', 'Default', { Label: 'Teacher or subject' }, { w: 'F', n: 'Search', go: 'find-c', k: 'D' }), cf(on)];
    S('chats-t', 'Chats', { core: 1, tab: 'Chats', scroll: 1, g: 12 }, ...chatsTop('Teachers'), lines(Object.keys(CH).map(s => crow(SUB[s][3], SUB[s][2], CH[s][3], CH[s][1] || 'You: ' + CH[s][2], CH[s][4], quiet.includes(s), 'c-' + s))));
    S('chats-g', 'Chats, groups', { tab: 'Chats', sub: 1, g: 12 }, ...chatsTop('Groups'), lines([crow('SE', 'SE-2403', '10:58', 'Madi: I will send a photo', '27 students', 0, 'c-group')]));
    S('chats-d', 'Chats, dean’s office', { tab: 'Chats', sub: 1, g: 12 }, ...chatsTop('Dean’s office'), lines([crow('DN', 'Dean’s office', '09:00', 'Hello! Write your question', 'Open until 18:00', 0, 'c-dean')]));
    S('find-c', 'Search chats', { title: 'Search', g: 16 }, H({ n: 'Search field', w: 'F', h: 48, p: [0, 16], g: 8, al: 'C', r: 12, bg: 'bg/surface', s: 'border/selected', sw: 2 }, I('search', 'text/secondary', 20), T('data', 'body', 'text/primary', F)), T('1 result', 'caption', 'text/secondary'), crow('SA', 'S. Akhmetova', 'Mon', 'Databases', 'Answers until 16:00', 0, 'c-db'));
    // ---------- notifications, profile
    const NT = { cls: [row('Blue', 'video', 'Algorithms has started', '21 students are in class', 'call-000', 'P'), row('Orange', 'clock', 'Databases starts at 13:30', 'Online', 'k-db')], gr: [row('Green', 'trophy', 'You moved up to place 6', 'Average 93.9', 'rank-2'), row('Green', 'chart-line', 'New grade: 99', 'Algorithms, lab', 'g-algo')], o: [row('Violet', 'circle-play', 'New lesson: Graphs', 'Algorithms, 16 min', 'l-algo-2'), row('Plain', 'message-circle', 'D. Omarov answered', 'Lesson 6, 04:12', 'c-algo')] };
    for (const [id, l] of [['notes-all', 'All'], ['notes-cls', 'Classes'], ['notes-gr', 'Grades']])
        S(id, 'Notifications, ' + l.toLowerCase(), { core: l == 'All', title: 'Notifications', back: 'home', g: 12 }, chips([['All', 'notes-all'], ['Classes', 'notes-cls'], ['Grades', 'notes-gr']], l), T('Today', 'heading'), lines(l == 'All' ? [...NT.cls, ...NT.gr] : l == 'Classes' ? NT.cls : NT.gr), ...(l == 'All' ? [T('Yesterday', 'heading'), lines(NT.o)] : []));
    const sw = (i, t, h, n, on) => U('Switch', on ? 'On' : 'Off', { Icon: i, Title: t, Hint: h }, { n: 'Switch/' + n, w: 'F' });
    S('profile', 'Profile', { core: 1, tab: 'Profile', scroll: 1, g: 16 }, T('Profile', 'display', 'text/primary', F), H({ w: 'F', g: 12, al: 'C' }, H({ w: 56, h: 56, r: 999, al: 'C', ju: 'C', bg: 'tint/blue' }, T('ZM', 'heading', 'text/link')), V(F, T('Zhumabay Magzhan', 'heading', 'text/primary', F), T('SE-2403, year 2', 'caption', 'text/secondary', F))), H({ w: 'F', g: 8 }, stat('93.9', 'average', 'grades'), stat('94%', 'attendance', 'my-att'), stat('38', 'lessons', 'learn-se-2')), lines([sw('moon', 'Dark theme', 'Easier on the eyes at night', 'Dark'), sw('eye-off', 'Hide my name', 'In the ranking', 'Hide'), sw('rotate-ccw', 'Reduce motion', 'Screens change at once', 'Motion'), row('Plain', 'globe', 'Language', 'English', 'lang-en'), row('Plain', 'log-out', 'Log out', 'SE-2403', 'welcome', 'B')]));
    S('my-att', 'Absences', { core: 1, title: 'Absences (NB)', scroll: 1, g: 16 }, V({ n: 'Total', w: 'F', p: 16, g: 2, r: 16, bg: 'bg/ink' }, T('11 absences', 'title', 'text/on-ink', F), T('NB means you were not in class. Autumn semester', 'caption', 'text/on-ink-muted', F)), lines(Object.keys(NB).sort((a, b) => NB[b][0] - NB[a][0]).map(s => H({ n: 'Absence/' + SUB[s][0], w: 'F', p: [12, 0], g: 12, al: 'C' }, V(F, T(SUB[s][0], 'strong', 'text/primary', F), T(`Missed ${NB[s][0]} of ${NB[s][1]} classes`, 'caption', 'text/secondary', F)), tag(NB[s][0] > 2 ? 'Orange' : NB[s][0] ? 'Grey' : 'Green', NB[s][0] + ' NB')))), row('Plain', 'triangle-alert', 'A mistake in the list?', 'Write to the teacher', 'chats-t'));
    for (const [k, l] of [['kk', 'Қазақша'], ['ru', 'Русский'], ['en', 'English']])
        S('lang-' + k, 'Language, ' + l, { core: k == 'en', title: 'Language', back: 'profile', g: 8, foot: footB(btn('Save', 'profile', null, 'B')) }, ...[['kk', 'Қазақша'], ['ru', 'Русский'], ['en', 'English']].map(([a, b]) => U('Option', a == k ? 'On' : 'Off', { Icon: 'globe', Label: b }, { n: 'Option/' + b, w: 'F', go: a == k ? null : 'lang-' + a, k: 'D' })));
    const sk = (w, h, r) => V({ w, h, r: r || 8, bg: 'bg/surface' });
    S('loading', 'Loading', { core: 1, tab: 'Learn', sub: 1, g: 16 }, V({ w: 'F', g: 2 }, T('Lessons', 'display', 'text/primary', F), T('Loading your subjects', 'caption', 'text/secondary', F)), sk('F', 52, 12), sk('F', 48, 12), H({ g: 8 }, sk(80, 44, 999), sk(80, 44, 999), sk(104, 44, 999)), ...[0, 1, 2].map(() => H({ w: 'F', g: 12, al: 'C' }, sk(104, 72, 12), V({ w: 'F', g: 8 }, sk(150, 18), sk(190, 14), sk(90, 20)))));
    // ---------- teacher
    S('t-home', 'Teacher home', { core: 1, time: '11:56', g: 16 }, H({ w: 'F', g: 8, al: 'C' }, V(F, T('Teacher', 'caption', 'text/secondary', F), T('D. Omarov', 'title', 'text/primary', F)), round('log-out', 'Log out', 'welcome', 'B')), V({ w: 'F', p: 16, g: 12, r: 16, bg: 'bg/ink' }, V({ w: 'F', g: 2 }, T('12:00, SE-2403', 'caption', 'text/on-ink-muted', F), T('Algorithms', 'title', 'text/on-ink', F), T('27 students get the link in the app', 'caption', 'text/on-ink-muted', F)), btn('Start class', 't-call', null, 'P')), lines([row('Green', 'users', 'Attendance', 'Last class, 24 of 27', 't-att'), row('Violet', 'circle-play', 'Upload a lesson', 'Algorithms, 14 videos', 't-up'), row('Blue', 'message-circle', 'Questions', '2 new', 't-q')]), sec('Working hours', 'Edit', 't-hours'), H({ w: 'F', g: 8 }, stat('09:00', 'from', 't-hours'), stat('18:00', 'until', 't-hours')), sw('moon', 'Quiet hours', 'Messages wait until morning', 'Quiet', 1));
    S('t-call', 'Teacher call', { core: 1, bg: 'bg/call', on: 'text/on-ink', time: '12:38', p: [8, 16, 20, 16], g: 12 }, ...callBody(H({ n: 'Who is here', h: 44, p: [0, 12], g: 4, al: 'C', r: 999, bg: 'tint/green', go: 't-att' }, I('users', 'text/green', 16), T('24 of 27', 'small', 'text/green')), 'You are sharing the screen', [['DO', 'You', 1], ['ZM', 'Magzhan Z.', 0], ['MK', 'Madi K.', 0], ['DS', 'Dana S.', 1]], [cb('mic', 0, 'Call/Microphone', 't-call-m', 'D'), cb('users', 0, 'Call/People', 't-att'), cb('message-circle', 0, 'Call/Chat', 'call-chat', 'P'), cb('phone-off', 0, 'Call/End', 't-att', 'D', 1)]));
    S('t-call-m', 'Teacher call, muted', { bg: 'bg/call', on: 'text/on-ink', time: '12:38', p: [8, 16, 20, 16], g: 12 }, ...callBody(H({ n: 'Who is here', h: 44, p: [0, 12], g: 4, al: 'C', r: 999, bg: 'tint/green', go: 't-att' }, I('users', 'text/green', 16), T('24 of 27', 'small', 'text/green')), 'Your microphone is off', [['DO', 'You', 0], ['ZM', 'Magzhan Z.', 0], ['MK', 'Madi K.', 0], ['DS', 'Dana S.', 1]], [cb('mic-off', 1, 'Call/Microphone', 't-call', 'D'), cb('users', 0, 'Call/People', 't-att'), cb('message-circle', 0, 'Call/Chat', 'call-chat', 'P'), cb('phone-off', 0, 'Call/End', 't-att', 'D', 1)]));
    const PP = [['ZM', 'Zhumabay Magzhan', 'Joined 12:04, 76 min', 'Present'], ['MK', 'Madi Kairat', 'Joined 12:21, 59 min', 'Late'], ['DS', 'Dana Sadyk', 'Joined 11:58, 80 min', 'Present'], ['AT', 'Arman Tolegen', 'Did not join', 'Absent']];
    S('t-att', 'Attendance', { core: 1, title: 'Attendance', back: 't-home', time: '13:24', g: 16, foot: foot('Algorithms, SE-2403', '24 of 27', btn('Export', 't-exp')) }, H({ w: 'F', g: 8 }, stat('22', 'present'), stat('2', 'late'), stat('3', 'absent')), lines(PP.map(([a, b, c, d]) => U('Person', d, { Initials: a, Name: b, Meta: c }, { n: 'Person/' + b, w: 'F', go: 't-p-' + a }))), U('Banner', 'Blue', { Icon: 'info', Text: 'Tap a student to correct the status. The student sees the change.' }, F));
    for (const [a, b, c, d] of PP) {
        const st = ['Present', 'Late', 'Absent'];
        for (const x of st)
            S('t-p-' + a + (x == d ? '' : '-' + x), `Status, ${b}, ${x.toLowerCase()}`, { core: a == 'AT' && x == d, title: b, back: 't-att', g: 8, foot: footB(btn('Save', 't-att', null, 'B')) }, T(c, 'body', 'text/secondary', F), ...st.map(y => U('Option', y == x ? 'On' : 'Off', { Icon: { Present: 'check', Late: 'clock', Absent: 'x' }[y], Label: y }, { n: 'Option/' + y, w: 'F', go: y == x ? null : 't-p-' + a + (y == d ? '' : '-' + y), k: 'D' })));
    }
    done('t-exp', 'Attendance exported', 'The list is ready', 'attendance_SE-2403.xlsx is saved. The dean’s office gets a copy.', 'Back to attendance', 't-att', { time: '13:25' });
    S('t-up', 'Upload a lesson', { core: 1, title: 'New lesson', back: 't-home', g: 16, foot: footB(btn('Publish', 't-up-ok')) }, U('Input', 'Filled', { Label: 'Title', Value: '8. Shortest path' }, { n: 'Input/Title', w: 'F' }), U('Input', 'Filled', { Label: 'Subject and year', Value: 'Algorithms, year 2' }, { n: 'Input/Subject', w: 'F' }), H({ w: 'F', p: [8, 16], g: 12, al: 'C', r: 12, bg: 'bg/surface' }, I('circle-play', 'text/link', 24), V(F, T('shortest_path.mp4', 'strong', 'text/primary', F), T('15 min, 210 MB', 'caption', 'text/secondary', F))), U('Banner', 'Blue', { Icon: 'info', Text: 'Captions are made in Kazakh, Russian and English. Check them before the exam.' }, F));
    done('t-up-ok', 'Lesson published', 'The lesson is ready', '81 students of year 2 get a notification.', 'Back to home', 't-home');
    S('t-hours', 'Working hours', { core: 1, title: 'Working hours', back: 't-home', g: 16, foot: footB(btn('Save', 't-home', null, 'B')) }, T('Students can write at any time. You get messages only in these hours.', 'body', 'text/secondary', F), U('Input', 'Filled', { Label: 'From', Value: '09:00' }, { n: 'Input/From', w: 'F' }), U('Input', 'Filled', { Label: 'Until', Value: '18:00' }, { n: 'Input/Until', w: 'F' }), lines([sw('calendar-days', 'Weekend off', 'Saturday and Sunday', 'Weekend', 1), sw('triangle-alert', 'Urgent messages', 'Only from the dean’s office', 'Urgent', 1)]));
    S('t-q', 'Questions', { core: 1, title: 'Questions', back: 't-home', g: 12 }, lines([crow('ZM', 'Zhumabay Magzhan', '11:20', 'Why does the smaller number…', 'New', 0, 't-c1'), crow('MK', 'Madi Kairat', '10:05', 'Is lab 4 due today?', 'New', 0, 't-c2')]));
    for (const [id, n, q, d] of [['t-c1', 'Zhumabay Magzhan', 'Lesson 6, 04:12. Why does the smaller number go to the left?', 'So the search can skip half of the tree at every step.'], ['t-c2', 'Madi Kairat', 'Is lab 4 due today?', 'Yes, until 23:59.']])
        chat(id, n, null, q, d, H({ w: 'F', ju: 'C' }, tag('Blue', 'SE-2403')), { list: 't-q', t2: '11:20' });
    const nav = (t, on) => V({ n: 'Navigation', w: t == 'Rail' ? 88 : 232, h: 'F', p: t == 'Rail' ? [24, 8] : [24, 16], g: 8, al: t == 'Rail' ? 'C' : null, bg: 'bg/page', s: 'border/default', sw: 1 }, H({ p: t == 'Rail' ? [0, 0, 16, 0] : [0, 8, 16, 8], g: 12, al: 'C' }, { svg: LOGO(40, 'bg/primary', 'cover/soft', 'text/primary') }, t == 'Rail' ? null : T('UniLayer', 'title')), ...NAV.map(([n, i]) => U('NavItem', t + '/' + (n == on ? 'On' : 'Off'), { Icon: i, Label: n }, { n: 'Nav/' + n })));
    const WEB = [], wb = (n, w, on, ...c) => { const t = w < 1000 ? 'Rail' : 'Side'; WEB.push({ n: n + ' ' + w, w, node: H({ n: n + ' ' + w, w, h: w < 1000 ? 920 : 800, bg: 'bg/page', scr: 1 }, nav(t, on), V({ n: 'Content', w: 'F', h: 'F', p: w < 1000 ? 24 : 32, g: 24 }, ...c)) }); };
    const hi = () => H({ w: 'F', g: 16, al: 'C' }, V(F, T('Software Engineering, year 2', 'caption', 'text/secondary', F), T('Hi, Magzhan', 'display', 'text/primary', F)), V({ w: 240 }, U('Search', 'Default', { Label: 'Search' }, F)), round('bell', 'Notifications'));
    const strip = a => a.map(x => (Object.assign(Object.assign({}, x), { go: null })));
    const today = () => V({ w: 'F', g: 8 }, sec('Today'), ...WEEK[2][2].map(([a, b, x, p]) => U('Class', a == '12:00' ? 'Live' : a == '10:00' ? 'Past' : 'Later', { Start: a, End: b, Title: SUB[x][0], Meta: place(p) }, F)));
    wb('Home', 768, 'Home', hi(), H({ w: 'F', g: 16 }, V({ w: 'F', g: 16 }, live(), due(), exm(), sec('Continue watching'), cont()), V({ w: 'F', g: 16 }, today())), tiles());
    wb('Home', 1280, 'Home', hi(), H({ w: 'F', g: 24 }, V({ w: 'F', g: 16 }, live(), due(), exm(), tiles()), V({ w: 'F', g: 16 }, today()), V({ w: 240, g: 16 }, sec('Ranking'), ...RK[2][1].slice(0, 3).map(([a, b, c, d], i) => U('Rank', b == 'You' ? 'You' : 'Other', { Place: String(4 + i), Initials: a, Name: b, Group: b == 'You' ? 'SE-2403' : c, Score: d }, F)), sec('Continue'), V({ w: 'F', g: 8 }, thumb('Databases', 240, 120), T('Keys and relations', 'strong', 'text/primary', F), T('6 min left', 'caption', 'text/secondary', F)))));
    const gl = () => lines(Object.entries(SUB).map(([k, x]) => jr(avg2(x[5][2], x[5][3]), x[0], x[1], x[2])));
    const gd = () => { const [n, code, t, , , [a, b, c, d]] = SUB.algo; return V({ w: 'F', g: 16 }, V({ w: 'F', p: 16, r: 16, bg: 'bg/surface' }, H({ w: 'F', g: 12, al: 'C' }, V({ w: 'F', g: 2 }, T(n, 'title', 'text/primary', F), T(code + ', ' + t, 'caption', 'text/secondary', F)), ring(96, 80)), kv('Current average 1', String(a)), line(), kv('Current average 2', String(b)), line(), kv('Midterm 1 (RK1)', String(c)), line(), kv('Midterm 2 (RK2)', String(d)), line(), kv('Exam, 15 December', '–'), line(), kv('Absences (NB)', '1 of 28')), V({ w: 'F', p: 16, g: 12, r: 16, bg: 'bg/ink' }, T('What you need on the exam', 'heading', 'text/on-ink', F), H({ w: 'F', g: 8 }, ...[[70, 31], [90, 81], [95, 94]].map(([g, x]) => V({ w: 'F', p: 12, g: 2, r: 12, bg: 'bg/call-tile' }, T('Final ' + g, 'small', 'text/on-ink-muted', F), T(String(x), 'title', 'text/on-ink', F)))))); };
    const months = () => V({ w: 240, g: 8 }, sec('Last marks'), lines([['9 December', '99'], ['2 December', '95'], ['25 November', '97']].map(([x, z]) => kv(x, z))), btn('Write to D. Omarov', null, 'Outline'));
    wb('Grades', 768, 'Home', T('Grades', 'display', 'text/primary', F), terms('This semester'), H({ w: 'F', g: 24 }, V({ w: 'F' }, gl()), gd()));
    wb('Grades', 1280, 'Home', T('Grades', 'display', 'text/primary', F), terms('This semester'), H({ w: 'F', g: 24 }, V({ w: 'F' }, gl()), gd(), months()));
    const seat = () => V({ n: 'Room 402', w: 'F', p: 20, g: 16, r: 16, bg: 'bg/ink' }, H({ w: 'F', al: 'C' }, V(F, T('Free until 13:20', 'caption', 'text/on-ink-muted'), T('Room 402', 'title', 'text/on-ink')), V({ al: 'E' }, T('Floor', 'caption', 'text/on-ink-muted'), T('4', 'title', 'text/on-ink'))), T('12 of 30 seats taken, 2 min walk', 'caption', 'text/on-ink-muted', F), btn('Take a seat', null));
    const also = () => V({ w: 'F', g: 8 }, sec('Also free on this floor'), lines([row('Blue', 'door-open', 'Room 405', 'Until 14:10, 30 seats'), row('Blue', 'door-open', 'Room 411', 'Until 15:00, 24 seats')]));
    const pick = () => H({ w: 'F', g: 16, al: 'C' }, V({ w: 280 }, slots('4', 'now')), floors('4', 'now'));
    wb('Free rooms', 768, 'Home', T('Free rooms', 'display', 'text/primary', F), pick(), plan('4', 'now', '402'), facts(), H({ w: 'F', g: 24 }, V({ w: 'F' }, seat()), V({ w: 'F' }, also())));
    wb('Free rooms', 1280, 'Home', T('Free rooms', 'display', 'text/primary', F), pick(), H({ w: 'F', g: 24 }, V({ w: 'F', g: 16 }, plan('4', 'now', '402'), facts()), V({ w: 320, g: 24 }, seat(), also())));
    const wide = (w, h) => ({ svg: slide.replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`) });
    const wsp = () => [['DO', 'D. Omarov', 1], ['ZM', 'You', 0], ['MK', 'Madi K.', 0], ['DS', 'Dana S.', 1]].map(([a, b, m]) => U('Speaker', m ? 'On' : 'Off', { Initials: a, Name: b }, F));
    const wh = () => H({ w: 'F', al: 'C', g: 8 }, V(F, T('Algorithms', 'title', 'text/on-ink', F), T('24 of 27 joined, 38:20', 'caption', 'text/on-ink-muted', F)), pres('Present'));
    const wcap = () => H({ n: 'Live captions', w: 'F', p: [12, 16], r: 12, bg: 'bg/call-tile' }, T('The smaller number always goes to the left, the bigger one to the right.', 'body', 'text/on-ink', F));
    const wctl = () => H({ w: 'F', ju: 'C', g: 16 }, cb('mic-off', 1, 'Call/Microphone'), cb('video-off', 1, 'Call/Camera'), cb('hand', 0, 'Call/Hand'), cb('message-circle', 0, 'Call/Chat'), cb('phone-off', 0, 'Call/Leave', null, null, 1));
    const shr = () => H({ w: 'F', g: 8, al: 'C' }, I('screen-share', 'text/on-ink-muted', 16), T('D. Omarov is sharing the screen', 'caption', 'text/on-ink-muted', F));
    WEB.push({ n: 'Class 768', w: 768, node: V({ n: 'Class 768', w: 768, h: 920, bg: 'bg/call', scr: 1, p: 24, g: 16 }, wh(), V({ w: 'F', al: 'C', r: 16, bg: 'cover/white', scr: 1, n: 'Shared screen' }, wide(720, 404)), shr(), H({ w: 'F', g: 12 }, ...wsp()), wcap(), V({ w: 'F', h: 'F' }), wctl()) });
    WEB.push({ n: 'Class 1280', w: 1280, node: H({ n: 'Class 1280', w: 1280, h: 800, bg: 'bg/call', scr: 1, p: 24, g: 24 }, V({ w: 'F', h: 'F', g: 16 }, wh(), V({ w: 'F', al: 'C', r: 16, bg: 'cover/white', scr: 1, n: 'Shared screen' }, wide(856, 480)), wcap(), V({ w: 'F', h: 'F' }), wctl()), V({ n: 'Side', w: 352, h: 'F', g: 16 }, shr(), ...[0, 2].map(i => H({ w: 'F', g: 12 }, ...wsp().slice(i, i + 2))), V({ n: 'Class chat', w: 'F', h: 'F', p: 16, g: 12, r: 16, bg: 'bg/page' }, T('Class chat', 'heading', 'text/primary', F), U('Bubble', 'Teacher', { Text: 'D. Omarov: write your questions here', Time: '12:20' }), H({ w: 'F', ju: 'E' }, U('Bubble', 'Me', { Text: 'What if two numbers are equal?', Time: '12:38' })), V({ w: 'F', h: 'F' }), H({ w: 'F', h: 52, p: [0, 16], al: 'C', r: 12, bg: 'bg/surface' }, T('Message', 'body', 'text/secondary', F))))) });
    return { SC, WEB };
})();
const WIRES = (() => {
    const g = 'border/control', m = 'text/secondary', box = (o, ...c) => H(Object.assign({ w: 'F', p: 12, g: 8, al: 'C', r: 8, s: g, sw: 1 }, o), ...c);
    const wb = { h: t => T(t, 'heading', 'text/primary', { w: 'F' }), t: t => T(t, 'caption', m, { w: 'F' }), b: t => H({ w: 'F', h: 48, al: 'C', ju: 'C', r: 8, bg: 'text/primary' }, T(t, 'strong', 'bg/page')), s: t => H({ w: 'F', h: 48, al: 'C', ju: 'C', r: 8, s: g, sw: 1 }, T(t, 'strong')),
        f: t => V({ w: 'F', g: 4 }, T(t, 'label'), H({ w: 'F', h: 48, s: g, sw: 1, r: 8 })), c: t => { const [a, b] = t.split('|'); return V({ w: 'F', p: 12, g: 4, r: 8, s: g, sw: 1 }, T(a, 'strong', 'text/primary', { w: 'F' }), T(b || '', 'caption', m, { w: 'F' })); }, n: t => { const [a, b] = t.split('|'); return V({ w: 'F', p: 12, g: 4, r: 8, s: 'text/primary', sw: 3 }, T(a, 'strong', 'text/primary', { w: 'F' }), T(b || '', 'caption', m, { w: 'F' })); },
        k: t => H({ g: 8 }, ...t.split('|').map(x => H({ h: 44, p: [0, 12], al: 'C', r: 999, s: g, sw: 1 }, T(x, 'label')))), i: t => H({ w: 'F', h: 160, al: 'C', ju: 'C', bg: 'bg/surface', r: 8 }, T(t, 'caption', m)), o: t => box({ h: 48 }, H({ w: 20, h: 20, r: 999, s: g, sw: 2 }), T(t, 'body', 'text/primary', { w: 'F' })), l: n => V({ w: 'F', g: 8 }, ...Array.from({ length: +n }, (_, i) => H({ w: i % 2 ? 200 : 300, h: 12, bg: 'bg/disabled', r: 8 }))), x: t => box({ s: 'text/primary', sw: 2, bg: 'bg/surface' }, T('!', 'heading'), T(t, 'label', 'text/primary', { w: 'F' })) };
    const TABS = ['Home', 'Learn', 'Classes', 'Chats', 'Profile'];
    wb.g = t => V({ w: 'F', g: 4 }, ...t.split('/').map(r => H({ w: 'F', g: 4 }, ...r.split(',').map(x => H({ w: 'F', h: 44, al: 'C', ju: 'C', r: 8, bg: x[0] == '*' ? 'text/primary' : null, s: g, sw: 1 }, T(x.replace('*', ''), 'label', x[0] == '*' ? 'bg/page' : m))))));
    wb.q = t => H({ w: 'F', h: 190, al: 'C', ju: 'C', bg: 'bg/surface', r: 8 }, H({ w: 130, h: 130, al: 'C', ju: 'C', s: 'text/primary', sw: 3 }, T(t, 'label')));
    const W = (n, ti, tab, ...a) => ({ n, node: V({ n, w: 360, h: 720, bg: 'bg/page', scr: 1 }, H({ w: 'F', h: 56, p: [0, 16], al: 'C', s: g, sw: 1 }, T((tab == null ? '‹  ' : '') + ti, 'heading')), V({ w: 'F', h: 'F', p: 16, g: 12 }, ...a.map(s => wb[s[0]](s.slice(2)))), tab != null ? H({ w: 'F', h: 56, al: 'C', s: g, sw: 1 }, ...TABS.map((t, i) => V({ w: 'F', al: 'C' }, T(t, i == tab ? 'label' : 'caption', i == tab ? 'text/primary' : m)))) : null) });
    wb.p = t => V({ w: 'F', g: 4 }, ...t.split('|').map(x => { const [a, b] = x.split('='); return H({ w: 'F', h: 32, p: [0, 12], al: 'C', s: g, sw: 1 }, T(a, 'caption', m, { w: 'F' }), T(b, 'label')); }));
    const WF = [W('W1 Home', 'UniLayer', 0, 'n:LIVE: Algorithms|21 of 27 joined', 'b:Join class', 'g:Grades,Tasks,GPA/Rooms,Ranking,Report', 'c:Lab 4 is due today|until 23:59', 'c:Continue a lesson|6 min left'),
        W('W2 Lessons', 'Lessons', 1, 'c:Software Engineering|Change program', 'k:Year 1|Year 2|Year 3–4', 'c:Algorithms|14 lessons', 'c:Databases|11 lessons', 'c:Web|18 lessons'),
        W('W3 Lesson', 'Binary trees', null, 'i:Video', 'c:00:00 What a tree is|', 'n:04:10 Left and right child|', 'c:09:30 Search|', 'b:Ask the teacher'),
        W('W4 Week', 'Classes', 2, 'k:Day|Week', 'g:Mon,Tue,Wed,Thu,Fri', 'g:Web,-,Math,Net,-/Net,Algo,*Algo,-,Web/-,Math,Data,Algo,Data/Sport,-,Eng,Eng,-', 't:Dark = live now'),
        W('W5 Class', 'Algorithms', null, 't:24 of 27 joined. You are present', 'i:Shared screen', 'g:DO,AS/MK,DS', 'c:Live captions|one or two lines', 'g:Mic,Cam,Hand,Chat,*Leave'),
        W('W6 Grades', 'Grades', null, 'k:Now|Spring|Autumn', 'c:(96) Algorithms|code, teacher', 'c:(92) Databases|code, teacher', 'c:(95) Discrete math|code, teacher', 'c:(–) New subject|no grades yet'),
        W('W7 Subject', 'Algorithms', null, 'n:RATING 96|exam on 15 December', 'p:Current average 1=95|Current average 2=97|Midterm 1 (RK1)=94|Midterm 2 (RK2)=98|Exam=–', 'g:70: 31,90: 81,95: 94', 't:Marks by month'),
        W('W8 Free rooms', 'Free rooms', null, 'k:Now|Next', 'k:Floor 2|Floor 3|Floor 4', 'g:401,*402,403,404/405,406,407,408/409,410,411,412', 'c:402|until 13:20', 'b:Take a seat'),
        W('W9 Report', 'Report', null, 'x:We do not save your name', 'o:Unfair grade', 'o:Asked for money', 'o:Insult', 'f:What, where, when', 'b:Send'),
        W('W10 Chat', 'D. Omarov', null, 't:Answers until 18:00', 'c:My question|11:20', 'c:Answer|11:42', 'f:Message', 'b:Send'),
        W('W11 State: empty', 'Free rooms', null, 'k:Now|Next', 'k:Floor 2|Floor 3|Floor 4', 'h:Floor 3 is full', 't:First room opens at 13:20', 'c:Floor 4, three rooms|one floor up', 'b:Tell me when free'),
        W('W12 State: error', 'Report', null, 'f:It is unfair', 'x:Too short. Add the subject and the date', 'b:Fix the text'),
        W('W13 State: loading', 'Lessons', 1, 't:Loading your subjects', 'l:3', 'l:4', 'l:4'),
        W('W14 State: no connection', 'Class', null, 'h:Connection lost', 't:Attendance is kept for 5 minutes', 'b:Try now', 's:Audio only')];
    return WF;
})();
const DG = (() => {
    const K = { ink: '#0C0D10', mut: '#5C636F', line: '#7B828E', pri: '#0C0D10', soft: '#E8F0FF', sub: '#E3E5E9', wh: '#FFFFFF', mk: '#FFF0E0', er: '#B3201B', erb: '#FDE9E7', ok: '#0B6638', pg: '#F3F4F6', lk: '#0A58DB' };
    const es = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    function wrap(t, w, f) { const m = Math.floor(w / (f * .535)), o = []; for (const p of t.split('|')) {
        let l = '';
        for (const x of p.split(' ')) {
            if ((l + ' ' + x).trim().length > m && l) {
                o.push(l);
                l = x;
            }
            else
                l = (l + ' ' + x).trim();
        }
        o.push(l);
    } return o; }
    const tx = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Manrope" font-size="${o.f || 13}" font-weight="${o.b || 400}" fill="${o.c || K.ink}" text-anchor="${o.a || 'start'}">${es(t)}</text>`;
    const par = (x, y, w, t, o = {}) => { const f = o.f || 13, h = f * 1.35; return wrap(t, w, f).map((l, i) => tx(x, y + f + i * h, l, o)).join(''); };
    const mid = (cx, cy, w, t, o = {}) => { const f = o.f || 13, h = f * 1.3, L = wrap(t, w, f); return L.map((l, i) => tx(cx, cy - (L.length - 1) * h / 2 + i * h + f * .35, l, Object.assign(Object.assign({}, o), { a: 'middle' }))).join(''); };
    const rc = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r == null ? 8 : o.r}" fill="${o.fill || K.wh}" stroke="${o.s || K.line}" stroke-width="${o.sw == null ? 1.5 : o.sw}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
    const svg = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${K.wh}"/>${b}</svg>`;
    const head = (x, y, dx, dy, c, open) => { const s = 8, p = [[x - dx * s - dy * 4.5, y - dy * s - dx * 4.5], [x, y], [x - dx * s + dy * 4.5, y - dy * s + dx * 4.5]].map(q => q.map(v => +v.toFixed(1)).join(' ')); return open ? `<path d="M${p.join('L')}" fill="none" stroke="${c}" stroke-width="1.5"/>` : `<path d="M${p.join('L')}Z" fill="${c}"/>`; };
    const line = (P, o = {}) => { const c = o.c || K.ink, n = P.length, [a, b] = [P[n - 2], P[n - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return `<path d="M${P.map(p => p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width="1.5"${o.d ? ' stroke-dasharray="6 4"' : ''}/>` + (o.no ? '' : head(b[0], b[1], (b[0] - a[0]) / L, (b[1] - a[1]) / L, c, o.open)) + (o.t ? ((q) => `<rect x="${q[0] - q[2] / 2}" y="${q[1] - 9}" width="${q[2]}" height="18" fill="${o.bg || K.wh}"/>` + tx(q[0], q[1] + 5, o.t, { a: 'middle', f: 14, b: 500, c: o.tc || c }))([...(o.at || [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - (a[1] == b[1] && L < 70 && !o.d ? 12 : 0)]), o.t.length * 8 + 6]) : ''); };
    // generic graph
    const SZ = { start: [36, 36], end: [36, 36], gate: [48, 48], task: [132, 70], screen: [144, 60], err: [144, 60], dec: [124, 84], term: [128, 46] };
    function graph(N, E, W) {
        let b = '';
        const P = {};
        for (const [id, ty, x, y, t] of N) {
            const [w, h] = SZ[ty];
            P[id] = { l: [x - w / 2, y], r: [x + w / 2, y], t: [x, y - h / 2], b: [x, y + h / 2] };
        }
        for (const [a, b2, o = {}] of E) {
            const [i, p] = a.split('.'), [j, q] = b2.split('.'), A = P[i][p], B = P[j][q];
            let pts;
            if (o.v)
                pts = [A, ...o.v, B];
            else if (A[0] == B[0] || A[1] == B[1])
                pts = [A, B];
            else {
                const vA = 'tb'.includes(p), vB = 'tb'.includes(q);
                if (vA && !vB)
                    pts = [A, [A[0], B[1]], B];
                else if (!vA && vB)
                    pts = [A, [B[0], A[1]], B];
                else if (!vA) {
                    const m = (A[0] + B[0]) / 2;
                    pts = [A, [m, A[1]], [m, B[1]], B];
                }
                else {
                    const m = (A[1] + B[1]) / 2;
                    pts = [A, [A[0], m], [B[0], m], B];
                }
            }
            b += line(pts, o);
        }
        for (const [id, ty, x, y, t] of N) {
            const [w, h] = SZ[ty];
            if (ty == 'start' || ty == 'end')
                b += `<circle cx="${x}" cy="${y}" r="17" fill="${K.wh}" stroke="${ty == 'end' ? K.er : K.ok}" stroke-width="${ty == 'end' ? 4 : 1.5}"/>` + mid(x, y + 42, 110, t, { f: 14 });
            else if (ty == 'gate')
                b += `<path d="M${x} ${y - 24}L${x + 24} ${y}L${x} ${y + 24}L${x - 24} ${y}Z" fill="${K.mk}" stroke="${K.ink}" stroke-width="1.5"/><path d="M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}" stroke="${K.ink}" stroke-width="2.5" fill="none"/>` + mid(x, y + -38, 140, t, { f: 14, b: 500 });
            else if (ty == 'dec')
                b += `<path d="M${x} ${y - 42}L${x + 62} ${y}L${x} ${y + 42}L${x - 62} ${y}Z" fill="${K.mk}" stroke="${K.ink}" stroke-width="1.5"/>` + mid(x, y, 92, t, { f: 14, b: 500 });
            else
                b += rc(x - w / 2, y - h / 2, w, h, { r: ty == 'term' ? 22 : 8, fill: ty == 'err' ? K.erb : ty == 'term' ? K.pri : ty == 'task' ? K.soft : K.wh, s: ty == 'err' ? K.er : ty == 'task' ? K.pri : K.ink }) + mid(x, y, w - 6, t, { f: 15, b: ty == 'term' ? 600 : 400, c: ty == 'term' ? K.wh : K.ink });
        }
        return b;
    }
    const ttl = (t, s) => tx(40, 48, t, { f: 22, b: 700 }) + (s ? tx(40, 74, s, { f: 15, c: K.mut }) : '');
    const D = {};
    D.usecase = (() => {
        const w = 1420, h = 870;
        let b = ttl('UML Use Case – UniLayer', '17 use cases. Include points to the included case, extend points to the base case. Log in is a precondition of the others.');
        b += rc(250, 96, 900, 750, { r: 0, fill: K.pg, s: K.ink }) + tx(1130, 122, 'UniLayer', { a: 'end', b: 700, f: 18 });
        const U = { a1: [370, 150, 'Log in'], a2: [370, 235, 'Join an online class'], b2: [700, 235, 'Mark attendance'], c2: [1030, 235, 'Correct attendance'], a3: [370, 320, 'Check grades'], b3: [700, 320, 'Load grades and timetable'], a4: [370, 405, 'Watch a video lesson'], b4: [700, 405, 'Ask about a moment'], c4: [1030, 405, 'Publish a lesson'], a5: [370, 490, 'Send a task'], a6: [370, 575, 'Write to a teacher'], b6: [700, 575, 'Hold until working hours'], c6: [1030, 575, 'Set working hours'], a7: [370, 660, 'Find a free room'], b7: [700, 660, 'Get an alert'], a8: [370, 765, 'Send an anonymous report'], c8: [1030, 765, 'Answer a report'] };
        const X = 104, actor = (x, y, n) => `<circle cx="${x}" cy="${y - 34}" r="11" fill="${K.wh}" stroke="${K.ink}" stroke-width="2"/><path d="M${x} ${y - 23}V${y + 8}M${x - 20} ${y - 10}H${x + 20}M${x} ${y + 8}L${x - 16} ${y + 32}M${x} ${y + 8}L${x + 16} ${y + 32}" stroke="${K.ink}" stroke-width="2" fill="none"/>` + mid(x, y + 58, 190, n, { b: 600, f: 15 });
        for (const u of ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'])
            b += line([[130, 450], [U[u][0] - X, U[u][1]]], { no: 1, c: K.line });
        b += line([[1260, 320], [700 + X, 320]], { no: 1, c: K.line });
        for (const u of ['c2', 'c4', 'c6'])
            b += line([[1262, 500], [U[u][0] + X - (u == 'c2' ? 20 : u == 'c4' ? 8 : 6), U[u][1] + (u == 'c2' ? 19 : u == 'c4' ? 12 : -12)]], { no: 1, c: K.line });
        b += line([[1260, 765], [1030 + X, 765]], { no: 1, c: K.line });
        for (const [a, c, t] of [['a2', 'b2', 'include'], ['a3', 'b3', 'include'], ['b4', 'a4', 'extend'], ['b6', 'a6', 'extend'], ['b7', 'a7', 'extend'], ['c2', 'b2', 'extend']]) {
            const A = U[a], C = U[c], k = C[0] > A[0] ? 1 : -1;
            b += line([[A[0] + k * X, A[1]], [C[0] - k * X, C[1]]], { d: 1, open: 1, t: '«' + t + '»', c: K.lk, bg: K.pg });
        }
        for (const k in U) {
            const [x, y, t] = U[k];
            b += `<ellipse cx="${x}" cy="${y}" rx="${X}" ry="34" fill="${K.wh}" stroke="${K.ink}" stroke-width="1.5"/>` + mid(x, y, 166, t, { f: 14 });
        }
        return svg(w, h, b + actor(100, 450, 'Second-year|student') + actor(1290, 300, 'Platonus|(external system)') + actor(1290, 500, 'Teacher') + actor(1290, 765, 'Ethics|commission'));
    })();
    D.bpmn = (() => {
        const w = 1720, h = 720;
        let b = ttl('BPMN – Online class with attendance', 'One pool, three lanes, three exclusive gateways, two end events.');
        b += rc(40, 96, 1640, 600, { r: 0, s: K.ink }) + rc(40, 96, 36, 600, { r: 0, s: K.ink, fill: K.sub }) + `<g transform="translate(63 396) rotate(-90)">${tx(0, 0, 'Online class', { a: 'middle', b: 600 })}</g>`;
        [['Student', 96, 200], ['UniLayer (system)', 296, 200], ['Teacher', 496, 200]].forEach(([t, y, hh]) => { b += rc(76, y, 1604, hh, { r: 0, fill: 'none', s: K.ink }) + rc(76, y, 32, hh, { r: 0, s: K.ink, fill: K.pg }) + `<g transform="translate(97 ${y + hh / 2}) rotate(-90)">${tx(0, 0, t, { a: 'middle', b: 500 })}</g>`; });
        const S = 196, Y = 396, R = 596;
        b += graph([['s', 'start', 150, R, 'Class time'], ['a', 'task', 270, R, 'Start the class'], ['b', 'task', 270, Y, 'Send a notification'], ['c', 'task', 270, S, 'Tap Join'], ['d', 'task', 440, Y, 'Save the join time'], ['g1', 'gate', 590, Y, 'Joined in 10 min?'], ['p', 'task', 760, 346, 'Mark Present'], ['l', 'task', 760, 446, 'Mark Late'], ['e', 'task', 760, S, 'Watch, ask in the chat'], ['g2', 'gate', 930, S, 'Connection lost?'], ['r', 'task', 1090, S, 'Join again within 5 min'], ['f', 'task', 930, R, 'End the class'], ['q', 'task', 1090, Y, 'Count the minutes'], ['g3', 'gate', 1240, Y, '75% of the time?'], ['m', 'task', 1400, Y, 'Save attendance'], ['n', 'task', 1240, R, 'Check and correct'], ['k', 'task', 1560, Y, 'Show the recording'], ['z', 'end', 1560, S, 'Student sees|the result'], ['z2', 'end', 1420, R, 'List is|closed']], [['s.r', 'a.l'], ['a.t', 'b.b'], ['b.t', 'c.b'], ['c.r', 'd.t'], ['d.r', 'g1.l'], ['g1.r', 'p.l', { t: 'Yes', at: [668, 332] }], ['g1.b', 'l.l', { t: 'No', at: [640, 446] }], ['l.r', 'e.b', { v: [[846, 446], [846, 268], [760, 268]] }], ['p.t', 'e.b'], ['e.r', 'g2.l'], ['g2.r', 'r.l', { t: 'Yes', at: [984, 184] }], ['r.t', 'e.t', { v: [[1090, 130], [760, 130]] }], ['g2.b', 'f.t', { t: 'No', at: [930, 330] }], ['f.r', 'q.b', { v: [[1090, 596]] }], ['q.r', 'g3.l'], ['g3.r', 'm.l', { t: 'Yes', at: [1296, 384] }], ['g3.b', 'n.t', { t: 'No', at: [1240, 500] }], ['n.r', 'z2.l'], ['m.r', 'k.l'], ['k.r', 'z.r', { v: [[1655, 396], [1655, 196]] }]]);
        return svg(w, h, b);
    })();
    D.sitemap = (() => {
        const w = 1500, h = 560;
        let b = ttl('Sitemap', 'Five sections in the tab bar, three levels at most. Teacher has a separate start screen.');
        const bx = (x, y, t, o) => rc(x - 100, y - 22, 200, 44, o) + mid(x, y, 190, t, { f: 16, b: o && o.b, c: o && o.c });
        b += line([[750, 130], [750, 164]], { no: 1 });
        b += bx(750, 120, 'Log in', { fill: K.wh }) + line([[850, 120], [1008, 120]], { no: 1, c: K.line, d: 1 }) + bx(1110, 120, 'Teacher home', { fill: K.soft, b: 600 });
        b += line([[170, 164], [1330, 164]], { no: 1 });
        const C = [['Home', ['Grades → subject', 'Tasks → send work', 'GPA → transcript', 'Free rooms → seat', 'Ranking → top 3 rule', 'Report → secret code']], ['Learn', ['Program and year', 'Subject', 'Lesson, chapters', 'Player, captions', 'Search']], ['Classes', ['Day, week', 'Exams, semester', 'Subject of the class', 'Call → chat', 'Class ended']], ['Chats', ['Teachers', 'Groups', 'Dean’s office', 'Quiet hours']], ['Profile', ['Dark theme, motion', 'Hide my name', 'Attendance', 'Language: KZ, RU, EN']]];
        C.forEach(([t, L], i) => { const x = 170 + i * 290; b += line([[x, 164], [x, 190]], { no: 1 }) + bx(x, 212, t, { fill: K.pri, s: K.pri, c: K.wh, b: 600 }); L.forEach((l, j) => { const y = 270 + j * 48; b += line([[x - 80, j ? y - 48 : 234], [x - 80, y], [x - 66, y]], { no: 1, c: K.line }) + rc(x - 66, y - 19, 186, 38, { s: K.line }) + mid(x + 27, y, 182, l, { f: 15 }); }); });
        return svg(w, h, b);
    })();
    D.flows = (() => {
        const w = 1500, h = 960;
        let b = ttl('User flows – 3 key tasks', 'White = screen, orange = decision, red = error or alternative path.');
        const lab = (y, t) => tx(40, y, t, { b: 600, f: 16 });
        b += lab(112, 'Flow 1. Join the online class and get attendance');
        b += graph([['a', 'term', 98, 170, 'Home'], ['b', 'screen', 260, 170, 'Live class card'], ['d1', 'dec', 420, 170, 'Class started?'], ['h', 'err', 420, 290, 'Day: next class and room'], ['c', 'screen', 590, 170, 'Call, “Present”'], ['d2', 'dec', 750, 170, 'Internet works?'], ['x', 'err', 750, 290, 'Connection lost, audio only'], ['r', 'screen', 920, 170, 'Hand, chat, captions'], ['d3', 'dec', 1080, 170, 'Status right?'], ['y', 'err', 1080, 290, 'Write to the teacher'], ['s', 'screen', 1250, 170, 'Class ended'], ['z', 'term', 1420, 170, 'Recording']], [['a.r', 'b.l'], ['b.r', 'd1.l'], ['d1.r', 'c.l', { t: 'Yes' }], ['d1.b', 'h.t', { t: 'No' }], ['c.r', 'd2.l'], ['d2.r', 'r.l', { t: 'Yes' }], ['d2.b', 'x.t', { t: 'No' }], ['x.l', 'c.b'], ['r.r', 'd3.l'], ['d3.r', 's.l', { t: 'Yes' }], ['d3.b', 'y.t', { t: 'No' }], ['y.r', 's.b'], ['s.r', 'z.l']]);
        b += lab(412, 'Flow 2. Check the grades and prepare for the exam');
        b += graph([['a', 'term', 98, 470, 'Home'], ['b', 'screen', 260, 470, 'Grades'], ['c', 'screen', 430, 470, 'Subject: RK1, RK2, rating'], ['d', 'dec', 600, 470, 'Goal possible?'], ['x', 'err', 600, 590, '“–” and the reason'], ['e', 'dec', 780, 470, 'Grade right?'], ['y', 'err', 780, 590, 'Write to the teacher'], ['s', 'screen', 950, 470, 'Lessons of the subject'], ['v', 'screen', 1120, 470, 'Lesson, chapters'], ['z', 'term', 1290, 470, 'Player']], [['a.r', 'b.l'], ['b.r', 'c.l'], ['c.r', 'd.l'], ['d.r', 'e.l', { t: 'Yes' }], ['d.b', 'x.t', { t: 'No' }], ['x.b', 's.b', { v: [[600, 645], [950, 645]] }], ['e.r', 's.l', { t: 'Yes' }], ['e.b', 'y.t', { t: 'No' }], ['y.r', 's.b'], ['s.r', 'v.l'], ['v.r', 'z.l']]);
        b += lab(712, 'Flow 3. Find a free room');
        b += graph([['a', 'term', 98, 770, 'Home'], ['b', 'screen', 260, 770, 'Free rooms: time, floor'], ['c', 'dec', 430, 770, 'Any free room?'], ['x', 'err', 430, 890, 'Full: next time or alert'], ['s', 'screen', 610, 770, 'Room 402 until 13:20'], ['d', 'screen', 780, 770, 'Take a seat'], ['e', 'dec', 950, 770, 'Room is open?'], ['k', 'err', 950, 890, 'Locked: report, another room'], ['m', 'screen', 1120, 770, 'Reminder, 10 min before'], ['z', 'term', 1290, 770, 'Home']], [['a.r', 'b.l'], ['b.r', 'c.l'], ['c.r', 's.l', { t: 'Yes' }], ['c.b', 'x.t', { t: 'No' }], ['x.l', 'b.b'], ['s.r', 'd.l'], ['d.r', 'e.l'], ['e.r', 'm.l', { t: 'Yes' }], ['e.b', 'k.t', { t: 'No' }], ['k.l', 's.b'], ['m.r', 'z.l']]);
        return svg(w, h, b);
    })();
    D.cjm = (() => {
        const w = 1500, X = 170, cw = 258, L = 150;
        let b = ttl('Customer Journey Map – today, without UniLayer', 'Persona: Aruzhan. Scenario: Wednesday, one online class and the RK2 grade. Items marked H are hypotheses. Survey: 3 of 5 do not know the exact exam score.');
        const st = ['1 Before class', '2 Join the class', '3 In class', '4 See the grade', '5 Prepare'];
        const rows = [['Actions', 72, ['Looks for the time and the room', 'Searches for the link, opens Teams', 'Listens, asks in the chat', 'Opens Platonus, finds RK2', 'Asks the group for a recording']], ['Touchpoints', 72, ['Platonus, group chat', 'Group chat, Teams', 'Teams', 'Platonus', 'Messenger, cloud drive']], ['Thoughts (H)', 72, ['“Is it online today?”', '“Where is the link?”', '“Did they mark me?”', '“Is 91 enough for a 90 in the end?”', '“Who has the video?”']], ['Emotion (H)', 120, null], ['Pain points', 72, ['Timetable and link are in two places', 'Joins late because of the link (H)', 'Attendance is not visible at once (H)', 'A number without the next step', 'Recordings get lost in chats (H)']], ['Opportunities', 72, ['Live class on the first screen', 'One button: Join class', '“Present” label during the call', 'Exam goal for 70, 90 and 95', 'Lessons next to the subject']]];
        st.forEach((s, i) => { b += rc(X + i * (cw + 4), 92, cw, 40, { fill: K.pri, s: K.pri, r: 4 }) + mid(X + i * (cw + 4) + cw / 2, 112, cw, s, { b: 600, c: K.wh, f: 16 }); });
        let y = 138;
        for (const [t, hh, c] of rows) {
            b += par(40, y + 10, L - 20, t, { b: 600, f: 15 });
            const op = t == 'Opportunities', pp = t == 'Pain points';
            if (c)
                c.forEach((s, i) => { b += rc(X + i * (cw + 4), y, cw, hh, { r: 4, fill: op ? K.soft : pp ? K.erb : K.pg, s: K.sub, sw: 1 }) + par(X + i * (cw + 4) + 12, y + 10, cw - 20, s, { f: 15 }); });
            else {
                b += rc(X, y, 5 * cw + 16, hh, { r: 4, fill: K.wh, s: K.sub, sw: 1 }) + line([[X, y + 60], [X + 5 * cw + 16, y + 60]], { no: 1, c: K.sub, d: 1 });
                const v = [62, 102, 66, 80, 98], n = ['Unsure', 'Stressed', 'Unsure', 'Puzzled', 'Annoyed'];
                const p = v.map((q, i) => [X + i * (cw + 4) + cw / 2, y + q]);
                b += line(p, { no: 1, c: K.lk });
                p.forEach((q, i) => { b += `<circle cx="${q[0]}" cy="${q[1]}" r="6" fill="${K.mk}" stroke="${K.ink}" stroke-width="1.5"/>` + tx(q[0], q[1] - 14, n[i], { a: 'middle', b: 500, f: 15 }); });
            }
            y += hh + 6;
        }
        return svg(w, y + 16, b);
    })();
    return D;
})();
const SCREENS_ = SCREENS;
const DOCS = (() => {
    const F = { w: 'F' }, P = (t, c) => T(t, 'body', c || 'text/primary', F), HD = t => T(t, 'heading', 'text/primary', F);
    const cd = (w, ...c) => V({ n: 'Card', w, p: 24, g: 12, r: 16, bg: 'bg/surface' }, ...c);
    const fill = t => H({ n: 'Fill in', p: [4, 8], r: 8, bg: 'tint/orange' }, T(t, 'label', 'text/orange'));
    const table = (ws, rows, mh) => V({ n: 'Table', r: 8, bg: 'bg/page', s: 'border/default', sw: 1 }, ...rows.map((r, i) => H({ n: i ? 'Row' : 'Header', bg: i ? (i % 2 ? 'bg/page' : 'bg/surface') : 'bg/disabled' }, ...r.map((c, j) => V(Object.assign({ w: ws[j], p: 12 }, (i && mh ? { h: mh } : {})), T(c || ' ', i && j ? 'label' : 'strong', 'text/primary', F))))));
    const block = (t, ...c) => V({ n: t, g: 16 }, T(t, 'title'), ...c);
    const D = {};
    const SCN = id => SCREENS_.SC.find(s => s.id === id).node;
    D.Cover = [H({ n: 'Cover', w: 1600, h: 900, p: 40, g: 40, al: 'C', bg: 'bg/call', scr: 1 }, V({ n: 'Text', w: 'F', g: 24 }, { svg: LOGO(96, 'cover/blue', 'cover/soft', 'cover/white') }, T('SFT6309 UX/UI Development, final project', 'heading', 'text/on-ink-muted'), T('UniLayer', 'big', 'text/on-ink'), T('Class, grades, lessons and rooms of one study day in one app. For second-year IITU students.', 'title', 'text/on-ink', F), V({ n: 'Team', g: 4 }, T('Student 1: [name]    Student 2: [name]', 'strong', 'text/on-ink'), T('6B06110 Software Engineering, year 3, semester 5. IITU, Almaty 2026', 'body', 'text/on-ink-muted')), T('Font: Manrope (OFL). Icons: Lucide (ISC). Lesson covers: own shapes, drawn with Claude. AI use: report, section 11.', 'caption', 'text/on-ink-muted', F)), V({ n: 'Home', r: 24, scr: 1 }, SCN('home')), V({ n: 'Grade', r: 24, scr: 1 }, SCN('g-algo')))];
    const per = p => cd(738, HD(p[0]), fill('Proto-persona: update after the survey'), ...['Who', 'Goal', 'Pain (H)', 'Access need', 'What this changes in the UI'].flatMap((k, i) => [T(k, 'strong'), P(p[i + 1])]));
    D.Research = [
        block('U1 Problem framing', H({ g: 24 }, cd(484, HD('Problem'), P(CT.problem)), cd(484, HD('Audience'), P(CT.users), P(CT.out, 'text/secondary')), cd(484, HD('Three key tasks'), ...CT.tasks.map((t, i) => P((i + 1) + '. ' + t)), P('Tasks, GPA, ranking, report and chat are side functions.', 'text/secondary')))),
        block('U1 Competitors', table([260, 430, 430, 380], CT.comp), T(CT.compNote, 'body', 'text/secondary', { w: 1500 })),
        block('U2 Personas', H({ g: 24 }, ...CT.pers.map(per))),
        block('Survey: 10 questions, English and Kazakh', table([60, 760, 300], [['', 'Question', 'What it checks'], ...CT.iq]), T('Google Forms, anonymous, about 3 minutes. Answers of students from other universities are counted separately.', 'body', 'text/secondary', { w: 1100 })),
        block('Survey results', fill('Fill in: real answers only'), table([80, 560, 200, 240, 420], [['', 'Hypothesis', 'Question', 'Result', 'Insight'], ...CT.hyp.map((h, i) => [...h, ['2', '4', '5', '7', '8'][i], '', ''])], 64)),
        block('Usability kit: 3+ students', H({ g: 24 }, cd(738, HD('Tasks'), ...CT.ux.map(t => P(t[0] + '. ' + t[1]))), cd(738, HD('How'), P('Phone or a call with a shared screen, prototype link, think-aloud. No help in the first 60 seconds.'), P('Success: 1 alone, 0.5 with a hint, 0 not done. Severity: 1 cosmetic, 2 minor, 3 major, 4 blocks the task.')))),
        block('Usability results', fill('Fill in: real participants only'), table([160, 160, 160, 160, 160, 700], [['Participant', 'T1', 'T2', 'T3', 'T4', 'What happened'], ...['U1', 'U2', 'U3'].map(u => [u, '', '', '', '', ''])], 56), table([80, 520, 160, 120, 620], [['', 'Finding', 'Seen by', 'Severity', 'Change: before → after'], ...['F1', 'F2', 'F3'].map(u => [u, '', '', '', ''])], 72))
    ];
    const sw = ([k, [l, d]]) => H({ n: k, g: 12, al: 'C', w: 360 }, H({ n: 'Light', w: 48, h: 48, r: 8, bg: k, s: 'border/control', sw: 1 }), V(F, T(k, 'strong'), T('Light ' + l + ' · Dark ' + d, 'caption', 'text/secondary')));
    const E = Object.entries(TK.COL), g = a => V({ g: 12 }, ...a.map(sw));
    const need = (t, ...r) => cd(738, HD(t), ...r.map(x => P(x)));
    D.Foundations = () => [
        block('Color tokens', H({ g: 24 }, g(E.slice(0, 11)), g(E.slice(11, 22)), g(E.slice(22, 33)), g(E.slice(33))), T('Blue is for actions and free rooms. Black is for the main fact of the screen. Green, orange and red always come with a word or an icon.', 'body', 'text/secondary')),
        block('Contrast, WCAG 2.2 AA', table([480, 200, 200, 200], [['Pair', 'Light', 'Dark', 'Need'], ...CON.map(o => [o.a + ' on ' + o.b, o.l.toFixed(2), o.d.toFixed(2), o.m ? o.m.toFixed(1) : 'exempt'])])),
        block('Type: Manrope', table([180, 220, 240, 220, 560], [['Style', 'Size / line', 'Font', 'Weight', 'Use'], ...Object.entries(TK.TYPE).map(([k, t], i) => [k, t[0] + ' / ' + t[1], t[3], t[2], ['One number per screen: GPA, room', 'Screen title without a bar', 'Subject, result', 'Bar title, block title', 'Names, buttons', 'Default text', 'Labels, chips', 'Second line. Never the only place for key information', 'Tags, tab bar, time'][i]])]), H({ g: 24, al: 'C' }, T('3.49', 'big'), T('Lessons', 'display'), T('Algorithms', 'title'), T('Бос аудитория: әғқңөұүһі', 'heading'), T('Қазақша, Русский, English', 'body'))),
        block('Space, radius, grid', H({ g: 24 }, cd(484, HD('Space'), H({ g: 12, al: 'C' }, ...TK.SPACE.map(s => V({ g: 4, al: 'C' }, H({ w: s, h: s, bg: 'bg/primary', n: 'space/' + s }), T('' + s, 'caption'))))), cd(484, HD('Radius'), H({ g: 12 }, ...TK.RAD.map(s => V({ g: 4, al: 'C' }, H({ w: 48, h: 48, r: s, bg: 'bg/disabled', s: 'border/control', sw: 1, n: 'radius/' + s }), T(s == 999 ? 'full' : '' + s, 'caption'))))), cd(484, HD('Grid'), P('360: 4 columns, margin 16, gutter 12'), P('768: 8 columns, margin 24, gutter 16'), P('1280: 12 columns, margin 32, gutter 24, side navigation outside the grid')))),
        block('Developer note', H({ g: 24 }, need('Tokens', 'Variable names map to CSS: bg/primary → --bg-primary, space/16 → --space-16.', 'No hex values in components. Dark theme changes the Color collection only.', 'Sizes in rem. Text boxes use min-height, so 200% text does not cut.'), need('States and motion', 'Button: 52 high, padding 16, radius 12. Default, pressed, focus, disabled, loading.', 'Focus: 3 px border/selected with a 3 px gap, only :focus-visible.', 'Next 300 ms ease-out, back 250 ms, over the page 300 ms, filters 200 ms, switch 150 ms. prefers-reduced-motion: 0 ms.'))),
        block('Behavior rules', H({ g: 24 }, need('Grades', 'Rating = average of RK1 and RK2, rounded. Final = 60% rating + 40% exam.', 'Exam goal = (goal - 0.6 × rating) / 0.4, rounded up. Above 100 show “–” and the reason.', 'Ring: green from 90, blue from 70, orange below. The number is always inside.'), need('Attendance and reports', 'Present: joined in 10 minutes and stayed 75% of the time. After a lost connection the student has 5 minutes to return. The teacher can correct the status.', 'Report: no name, ID, device or file author is stored. The code is shown once.', 'Automatic pass for the top 3 is a proposal. The dean’s office confirms the list.')), H({ g: 24 }, need('Chat', 'The teacher sets working hours. A message sent later waits, the student sees it and can edit it.'), need('Ranking', 'Average rating of all subjects in one year of study. “Hide my name” replaces the name for other students.'))),
        block('Accessible names and reading order', table([320, 560, 620], [['Element', 'Accessible name, role', 'Note'], ['Grade row', '“Algorithms, rating 96, D. Omarov”, button', 'The ring is decorative, the number is in the name'], ['Join class', '“Join class Algorithms, started 4 minutes ago”, button', 'First item after the greeting'], ['Call controls', '“Microphone, off”, toggle button', 'State is a word, not only a color'], ['Live captions', 'aria-live “off”, region “Captions”', 'The user turns reading on, so it does not talk over the teacher'], ['Room 402', '“Room 402, free until 13:20”, button', 'Busy rooms are text, not buttons'], ['Bell, send, close', '“Notifications”, “Send”, “Close”', 'Icons are hidden from the screen reader'], ['Lesson cover', 'Decorative, aria-hidden', 'The title is next to it'], ['Text field', 'Label connected to the field', 'Error is in aria-describedby'], ['Switch', 'role switch, name from the title', 'The hint is the description'], ['Tab bar', 'nav “Main”, aria-current on the active tab', 'Order: Home, Learn, Classes, Chats, Profile']]))
    ];
    D.Archive = [block('U11 Top 5 accessibility issues: before and after', T('Found by an automatic check with axe-core 4 and by looking through the screens. Not a test with users.', 'body', 'text/secondary'), table([260, 460, 460, 200], [['Where', 'Before', 'After', 'WCAG'], ...CT.audit])),
        block('Micro-interactions', table([560, 400, 400], CT.motion)),
        block('Rejected concepts', T('Bagyt, certificates and requests: the task happens a few times a year. Arada, free time between classes: another pair had a close idea. Free rooms moved to UniLayer as one of the three tasks.', 'body', 'text/primary', { w: 1100 }))];
    D.Responsive = [block('U12 What stays, what changes', table([220, 420, 420, 420], [['Part', '360', '768', '1280'], ['Navigation', 'Tab bar, 5 items', 'Side rail with labels', 'Side navigation'], ['Grid', '4 columns', '8 columns', '12 columns'], ['Home', 'One column, classes on another screen', 'Live class and classes of the day side by side', 'Three columns: class, day, ranking'], ['Free rooms', 'Plan, then the seat', 'Plan, room and other free rooms under it', 'Room card next to the plan'], ['Online class', 'Two speakers in a row, chat on another screen', 'Four speakers in a row', 'Speakers and chat next to the shared screen'], ['Grades', 'List, then the subject', 'List and subject side by side', 'List, subject and marks of the month'], ['Stays the same', 'Words, order, colors', 'Names of the grades as in Platonus', 'Components, targets of 44 px and more']]))];
    return D;
})();
// UniLayer builder. Finishes the open file: skips every section that already exists.
const HEX = h => ({ r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 });
const { COL, SPACE, RAD, TYPE } = TK;
const VR = {}, ST = {}, ICN = {}, SETS = {}, KEY = {};
let CC = null, DARK = null;
const LOG = [];
const NAMES = ['Cover', 'Research', 'Diagrams', 'Wireframes', 'Foundations', 'Components', 'Screens', 'Prototype', 'Archive'];
const COMBO = ['Cover · Research · Diagrams', 'Foundations · Components', 'Wireframes · Screens · Prototype · Archive'], IDX = [0, 0, 0, 2, 1, 1, 2, 2, 2];
const PG = {};
const paint = k => { if (!VR[k])
    throw Error('No variable ' + k); return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: .5, g: .5, b: .5 } }, 'color', VR[k]); };
const say = t => { figma.notify(t, { timeout: 1500 }); };
async function fonts() { for (const style of ['Medium', 'SemiBold', 'Bold', 'Regular'])
    await figma.loadFontAsync({ family: 'Manrope', style }); }
async function pages() {
    for (const p of figma.root.children)
        await p.loadAsync();
    const have = n => figma.root.children.find(p => p.name === n);
    const first = figma.root.children[0];
    if (figma.root.children.length === 1 && !first.children.length)
        first.name = 'Cover';
    const made = [];
    let full = true;
    try {
        for (const n of NAMES)
            if (!have(n)) {
                const p = figma.createPage();
                p.name = n;
                made.push(p);
            }
    }
    catch (e) {
        full = false;
    }
    if (full) {
        for (const n of NAMES)
            PG[n] = have(n);
        for (const p of figma.root.children)
            if (COMBO.includes(p.name))
                for (const s of p.children.slice()) {
                    const k = NAMES.find(n => s.name.startsWith(n));
                    if (k) {
                        const y = bottom(PG[k]);
                        PG[k].appendChild(s);
                        s.x = 0;
                        s.y = y;
                    }
                }
        await figma.setCurrentPageAsync(PG.Cover);
        for (const p of figma.root.children.slice())
            if (COMBO.includes(p.name) && !p.children.length)
                p.remove();
    }
    else {
        const r = figma.root.children.slice();
        r.slice(0, 3).forEach((p, i) => { if (p.name !== COMBO[i])
            p.name = COMBO[i]; });
        NAMES.forEach((n, i) => { PG[n] = r[Math.min(IDX[i], r.length - 1)]; });
    }
    LOG.push(full ? '9 pages' : '3 pages (Starter plan)');
}
const bottom = p => p.children.reduce((m, c) => Math.max(m, c.y + c.height + 200), 0);
async function tokens() {
    const cs = await figma.variables.getLocalVariableCollectionsAsync();
    for (const v of await figma.variables.getLocalVariablesAsync())
        VR[v.name] = v;
    const col = n => { let c = cs.find(x => x.name === n); if (!c)
        c = figma.variables.createVariableCollection(n); return c; };
    CC = col('Color');
    CC.renameMode(CC.modes[0].modeId, 'Light');
    const light = CC.modes[0].modeId;
    const d = CC.modes.find(m => m.name === 'Dark');
    if (d)
        DARK = d.modeId;
    else {
        try {
            DARK = CC.addMode('Dark');
        }
        catch (e) {
            DARK = null;
        }
    }
    for (const k in COL) {
        let v = VR[k];
        if (!v) {
            v = VR[k] = figma.variables.createVariable(k, CC, 'COLOR');
            v.setValueForMode(light, HEX(COL[k][0]));
            v.scopes = ['ALL_FILLS', 'STROKE_COLOR'];
            v.setVariableCodeSyntax('WEB', 'var(--' + k.replace('/', '-') + ')');
        }
        if (DARK)
            try {
                v.setValueForMode(DARK, HEX(COL[k][1]));
            }
            catch (e) {
                DARK = null;
            }
        if (!DARK)
            v.description = 'Dark: ' + COL[k][1];
    }
    const num = (cn, items) => { for (const [n, x, sc] of items) {
        if (VR[n])
            continue;
        const c = col(cn);
        if (!cs.includes(c)) {
            cs.push(c);
            c.renameMode(c.modes[0].modeId, 'Value');
        }
        const v = VR[n] = figma.variables.createVariable(n, c, 'FLOAT');
        v.setValueForMode(c.modes[0].modeId, x);
        v.scopes = [sc];
        v.setVariableCodeSyntax('WEB', 'var(--' + n.replace('/', '-') + ')');
    } };
    num('Space', SPACE.map(x => ['space/' + x, x, 'GAP']));
    num('Radius', RAD.map(x => ['radius/' + (x === 999 ? 'full' : x), x, 'CORNER_RADIUS']));
    num('Type', Object.entries(TYPE).flatMap(([k, [f, l]]) => [['size/' + k, f, 'FONT_SIZE'], ['line/' + k, l, 'LINE_HEIGHT']]));
    const ss = await figma.getLocalTextStylesAsync();
    for (const k in TYPE) {
        const [f, l, w, fam] = TYPE[k];
        let s = ss.find(x => x.name === k);
        const isNew = !s;
        if (isNew) {
            s = figma.createTextStyle();
            s.name = k;
        }
        if (isNew || s.fontName.family !== fam)
            s.fontName = { family: fam, style: w };
        if (isNew) {
            s.fontSize = f;
            s.lineHeight = { unit: 'PIXELS', value: l };
            const LS = { big: -1.2, display: -.6, title: -.4 }[k];
            if (LS)
                s.letterSpacing = { unit: 'PIXELS', value: LS };
            s.setBoundVariable('fontSize', VR['size/' + k]);
            s.setBoundVariable('lineHeight', VR['line/' + k]);
        }
        ST[k] = s.id;
    }
    LOG.push(DARK ? 'Light and Dark modes' : 'Light mode only (Dark needs the Education plan)');
}
const pad = p => p == null ? [0, 0, 0, 0] : typeof p == 'number' ? [p, p, p, p] : p.length == 2 ? [p[0], p[1], p[0], p[1]] : p;
const fin = (x, n) => { if (n.w == 'F') {
    if (n.t != null)
        x.textAutoResize = 'HEIGHT';
    x.layoutSizingHorizontal = 'FILL';
} if (n.h == 'F')
    x.layoutSizingVertical = 'FILL'; };
function SVG(s, name) {
    const m = [];
    const x = figma.createNodeFromSvg(s.replace(/\{([a-z]+\/[a-z-]+)\}/g, (_, k) => { let i = m.indexOf(k); if (i < 0) {
        m.push(k);
        i = m.length - 1;
    } return '#00' + (i + 1).toString(16).padStart(2, '0') + '00'; }));
    x.name = name || 'Art';
    x.fills = [];
    x.clipsContent = true;
    const map = (q, p) => { if (p in q && Array.isArray(q[p]) && q[p].length && q[p][0].type == 'SOLID') {
        const c = q[p][0].color, i = Math.round(c.g * 255) - 1;
        if (c.r === 0 && c.b === 0 && m[i])
            q[p] = [paint(m[i])];
    } };
    for (const q of x.findAll(() => true)) {
        map(q, 'fills');
        map(q, 'strokes');
    }
    return x;
}
const LINKS = [];
let REC = null;
async function B(n, par, root) {
    let x;
    if (n.u) {
        const set = SETS[n.u];
        const main = set.children.find(c => c.name.split(', ').map(z => z.split('=')[1]).join('/') == n.v);
        if (!main)
            throw Error(n.u + ' ' + n.v);
        x = main.createInstance();
        par.appendChild(x);
        const pr = {};
        for (const k in n.p) {
            const key = KEY[n.u].find(z => z.startsWith(k + '#'));
            if (!key)
                throw Error(n.u + ' ' + k);
            pr[key] = k == 'Icon' ? ICN[n.p[k]].id : n.p[k];
        }
        if (Object.keys(pr).length)
            x.setProperties(pr);
        if (typeof n.h == 'number' || typeof n.w == 'number')
            x.resize(typeof n.w == 'number' ? n.w : x.width, typeof n.h == 'number' ? n.h : x.height);
        if (n.n)
            x.name = n.n;
        fin(x, n);
        if (REC) {
            if (n.go)
                REC.push([x, n.go, n.k]);
            for (const k in n.gos || {}) {
                const q = x.findOne(z => z.name === k);
                if (!q)
                    throw Error('No ' + k + ' in ' + n.u);
                REC.push([q, n.gos[k][0], n.gos[k][1]]);
            }
        }
        return x;
    }
    if (n.svg) {
        x = SVG(n.svg, n.n);
        par.appendChild(x);
        if (root === null) {
            x.layoutSizingHorizontal = 'FILL';
            for (const q of x.findAll(z => 'constraints' in z))
                q.constraints = { horizontal: 'SCALE', vertical: 'MIN' };
        }
        return x;
    }
    if (n.i) {
        x = ICN[n.i].createInstance();
        par.appendChild(x);
        if (n.z != 24)
            x.rescale(n.z / 24);
        x.children[0].strokes = [paint(n.col)];
        x.name = n.pr || ('Icon/' + n.i);
        return x;
    }
    if (n.t != null) {
        x = figma.createText();
        await x.setTextStyleIdAsync(ST[n.st]);
        x.characters = n.t;
        x.fills = [paint(n.col)];
        x.name = n.pr || n.t.slice(0, 40) || 'Text';
        par.appendChild(x);
        if (n.ct)
            x.textAlignHorizontal = 'CENTER';
        if (typeof n.w == 'number') {
            x.textAutoResize = 'HEIGHT';
            x.resize(n.w, x.height);
        }
        fin(x, n);
        return x;
    }
    x = root || figma.createFrame();
    x.layoutMode = n.f == 'H' ? 'HORIZONTAL' : 'VERTICAL';
    x.fills = n.bg ? [paint(n.bg)] : [];
    x.clipsContent = !!n.scr;
    if (!root)
        par.appendChild(x);
    x.name = root ? x.name : (n.n || 'Group');
    if (REC && n.go)
        REC.push([x, n.go, n.k]);
    const nw = typeof n.w == 'number', nh = typeof n.h == 'number';
    if (nw || nh)
        x.resize(nw ? n.w : x.width, nh ? n.h : x.height);
    x.layoutSizingHorizontal = nw ? 'FIXED' : 'HUG';
    x.layoutSizingVertical = nh ? 'FIXED' : 'HUG';
    const [a, b, c, d] = pad(n.p);
    [['paddingTop', a], ['paddingRight', b], ['paddingBottom', c], ['paddingLeft', d], ['itemSpacing', n.g || 0]].forEach(([k, v]) => { if (v) {
        if (!VR['space/' + v])
            throw Error('space ' + v);
        x.setBoundVariable(k, VR['space/' + v]);
    } });
    x.counterAxisAlignItems = n.al == 'C' ? 'CENTER' : n.al == 'E' ? 'MAX' : 'MIN';
    x.primaryAxisAlignItems = n.ju == 'C' ? 'CENTER' : n.ju == 'E' ? 'MAX' : n.ju == 'B' ? 'SPACE_BETWEEN' : 'MIN';
    if (n.r)
        for (const k of ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'])
            x.setBoundVariable(k, VR['radius/' + (n.r == 999 ? 'full' : n.r)]);
    if (n.s) {
        x.strokes = [paint(n.s)];
        x.strokeAlign = n.sa || 'INSIDE';
        x.strokeWeight = n.sw || 1;
        if (n.top) {
            x.strokeTopWeight = n.sw || 1;
            x.strokeBottomWeight = x.strokeLeftWeight = x.strokeRightWeight = 0;
        }
    }
    if (n.scroll) {
        x.clipsContent = true;
        x.overflowDirection = 'VERTICAL';
    }
    if (n.bgsvg) {
        const g = SVG(n.bgsvg, 'Background');
        x.appendChild(g);
        g.layoutPositioning = 'ABSOLUTE';
        g.x = 0;
        g.y = 0;
    }
    for (const k of n.c || [])
        if (k)
            await B(k, x, root === undefined ? undefined : null);
    if (!root)
        fin(x, n);
    return x;
}
async function section(name, page, fn, opt) {
    opt = opt || {};
    const p = PG[page];
    const old = p.children.find(c => c.name === name);
    if (old)
        return old;
    say('UniLayer: ' + name);
    await figma.setCurrentPageAsync(p);
    const y0 = opt.y != null && !p.children.some(c => c.y < opt.y + opt.h && c.y + c.height > opt.y) ? opt.y : bottom(p);
    const s = figma.createSection();
    s.name = name;
    p.appendChild(s);
    try {
        await fn(s);
    }
    catch (e) {
        s.remove();
        throw Error(name + ': ' + (e && e.message || e));
    }
    let w = 0, h = 0;
    for (const c of s.children) {
        w = Math.max(w, c.x + c.width);
        h = Math.max(h, c.y + c.height);
    }
    s.resizeWithoutConstraints(w + 60, h + 60);
    s.x = 0;
    s.y = y0;
    if (opt.bg)
        s.fills = [paint('bg/page')];
    LOG.push('+ ' + name);
    return s;
}
const USED = Object.keys(ICONS);
async function components() {
    await section('Components / Icons', 'Components', async (sec) => {
        let i = 0;
        for (const k of USED) {
            const f = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0C0D10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k].replace(/ fill="currentColor"/g, '') + '</svg>');
            const kids = f.children.slice();
            const v = kids.length > 1 ? figma.flatten(kids, f) : kids[0];
            v.name = 'Vector';
            v.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
            v.strokes = [paint('text/primary')];
            const c = figma.createComponentFromNode(f);
            c.name = 'Icon/' + k;
            c.fills = [];
            sec.appendChild(c);
            c.x = 40 + (i % 8) * 56;
            c.y = 40 + Math.floor(i / 8) * 56;
            c.description = 'Lucide, ISC license. Decorative by default.';
            i++;
        }
    });
    for (const c of PG.Components.findAllWithCriteria({ types: ['COMPONENT'] }))
        if (c.name.startsWith('Icon/'))
            ICN[c.name.slice(5)] = c;
    await section('Components', 'Components', async (sec) => {
        let y = 40;
        for (const k in CD) {
            const ax = Object.entries(CD[k][0]);
            const combos = ax.map(e => e[1]).reduce((a, o) => a.flatMap(x => o.map(z => x.concat([z]))), [[]]);
            const vs = [];
            for (const c of combos) {
                const comp = figma.createComponent();
                comp.name = c.map((v, i) => ax[i][0] + '=' + v).join(', ');
                sec.appendChild(comp);
                await B(CD[k][1](...c), null, comp);
                vs.push(comp);
            }
            const set = figma.combineAsVariants(vs, sec);
            set.name = k;
            set.description = CD[k][2];
            SETS[k] = set;
            set.layoutMode = 'HORIZONTAL';
            set.layoutWrap = 'WRAP';
            set.itemSpacing = 24;
            set.counterAxisSpacing = 24;
            set.paddingTop = set.paddingBottom = set.paddingLeft = set.paddingRight = 24;
            const w = ['Tag', 'Chip', 'Room', 'NavItem', 'CallButton'].includes(k) ? 760 : 1104;
            set.resize(w, 100);
            set.primaryAxisSizingMode = 'FIXED';
            set.counterAxisSizingMode = 'AUTO';
            set.fills = [paint(k == 'Speaker' || k == 'CallButton' ? 'bg/call' : 'bg/page')];
            set.cornerRadius = 16;
            const P = {};
            const walk = n => { if (n.pr && !(n.pr in P))
                P[n.pr] = n; (n.c || []).forEach(z => z && walk(z)); };
            combos.forEach(c => walk(CD[k][1](...c)));
            for (const p in P) {
                const isI = !!P[p].i;
                const key = set.addComponentProperty(p, isI ? 'INSTANCE_SWAP' : 'TEXT', isI ? ICN[P[p].i].id : P[p].t);
                for (const v of set.children) {
                    const n = v.findOne(z => z.name == p && (isI ? z.type == 'INSTANCE' : z.type == 'TEXT'));
                    if (n)
                        n.componentPropertyReferences = isI ? { mainComponent: key } : { characters: key };
                }
            }
            KEY[k] = Object.keys(set.componentPropertyDefinitions);
            if (k === 'Switch') {
                const [a, b] = ['Off', 'On'].map(z => set.children.find(c => c.name === 'State=' + z));
                for (const [p, q] of [[a, b], [b, a]])
                    await p.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: q.id, navigation: 'CHANGE_TO', transition: { type: 'SMART_ANIMATE', easing: { type: 'EASE_OUT' }, duration: .15 }, preserveScrollPosition: false }] }]);
            }
            const h = figma.createText();
            await h.setTextStyleIdAsync(ST.heading);
            h.characters = k + ' – ' + CD[k][2];
            sec.appendChild(h);
            h.x = 40;
            h.y = y;
            h.fills = [paint('text/primary')];
            y += 36;
            set.x = 40;
            set.y = y;
            y += set.height + 48;
        }
    });
    for (const s of PG.Components.findAllWithCriteria({ types: ['COMPONENT_SET'] })) {
        SETS[s.name] = s;
        KEY[s.name] = Object.keys(s.componentPropertyDefinitions);
    }
    for (const k in CD)
        if (!SETS[k])
            throw Error('Component ' + k + ' was not found on the Components page');
}
const two = i => String(i + 1).padStart(2, '0');
async function grid(sec, list, cols, dx, dy, num) { let i = 0; for (const s of list) {
    const f = await B(s.node, sec);
    f.name = (num ? two(i) + ' ' : '') + s.n;
    f.x = 60 + (i % cols) * dx;
    f.y = 60 + Math.floor(i / cols) * dy;
    i++;
} }
async function stack(sec, blocks) { let y = 60; for (const b of blocks) {
    const f = await B(b, sec);
    f.x = 60;
    f.y = y;
    y += f.height + 64;
} }
const MAP = { '#0C0D10': 'text/primary', '#5C636F': 'text/secondary', '#7B828E': 'border/control', '#E8F0FF': 'tint/blue', '#E3E5E9': 'border/default', '#FFFFFF': 'bg/page', '#FFF0E0': 'tint/orange', '#B3201B': 'text/red', '#FDE9E7': 'tint/red', '#0B6638': 'text/green', '#F3F4F6': 'bg/surface', '#0A58DB': 'text/link' };
const toHex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
async function diagrams(sec) {
    let y = 60;
    const T2 = { cjm: 'U2 Customer Journey Map', usecase: 'U3 Use Case', sitemap: 'U4 Sitemap', flows: 'U4 User flows', bpmn: 'U5 BPMN' };
    for (const k in T2) {
        const src = DG[k], texts = [];
        const at = (s, a) => { const m = s.match(new RegExp(' ' + a + '="([^"]*)"')); return m ? m[1] : ''; };
        const un = s => s.replace(/&lt;/g, '<').replace(/&amp;/g, '&');
        let s = src.replace(/<g transform="translate\(([\d.-]+) ([\d.-]+)\) rotate\(-90\)">(<text[^>]*>[^<]*<\/text>)<\/g>/g, (_, x, yy, t) => { texts.push({ x: +x, y: +yy, rot: 1, t }); return ''; }).replace(/<text[^>]*>[^<]*<\/text>/g, t => { texts.push({ x: +at(t, 'x'), y: +at(t, 'y'), t }); return ''; });
        const f = figma.createNodeFromSvg(s);
        sec.appendChild(f);
        f.name = T2[k];
        f.x = 60;
        f.y = y;
        for (const q of f.findAll(() => true))
            for (const p of ['fills', 'strokes'])
                if (p in q && Array.isArray(q[p]) && q[p].length && q[p][0].type == 'SOLID') {
                    const v = MAP[toHex(q[p][0].color)];
                    if (v)
                        q[p] = [paint(v)];
                }
        for (const o of texts) {
            const size = +at(o.t, 'font-size'), wt = at(o.t, 'font-weight'), n = figma.createText();
            n.fontName = { family: 'Manrope', style: { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }[wt] };
            n.fontSize = size;
            n.characters = un(o.t.replace(/<[^>]*>/g, ''));
            n.fills = [paint(MAP[at(o.t, 'fill')] || 'text/primary')];
            n.name = n.characters.slice(0, 40);
            f.appendChild(n);
            if (o.rot) {
                n.rotation = 90;
                n.x = o.x - size;
                n.y = o.y + n.width / 2;
            }
            else {
                const a = at(o.t, 'text-anchor');
                n.x = a === 'middle' ? o.x - n.width / 2 : a === 'end' ? o.x - n.width : o.x;
                n.y = o.y - size * .95 - (n.height - size * 1.2) / 2;
            }
        }
        y += f.height + 60;
    }
}
async function prototype() {
    const ALL = SCREENS.SC, RM = ALL.filter(s => s.core), E = { type: 'EASE_OUT' };
    const tr = (k, rm) => rm ? null : k === 'B' ? { type: 'PUSH', direction: 'RIGHT', matchLayers: false, easing: E, duration: .25 } : k === 'P' ? { type: 'MOVE_IN', direction: 'TOP', matchLayers: false, easing: E, duration: .3 } : k === 'D' ? { type: 'DISSOLVE', easing: E, duration: .2 } : { type: 'PUSH', direction: 'LEFT', matchLayers: false, easing: E, duration: .3 };
    const act = (to, k, rm) => to === '<' ? { type: 'BACK' } : { type: 'NODE', destinationId: to, navigation: 'NAVIGATE', transition: tr(k, rm), preserveScrollPosition: false };
    const lines = ['1. Join the class: Home, Join class, Leave', '2. Grades and exam: Home, Grades, Algorithms', '3. Free room: Home, Rooms, Take a seat'];
    let main = {};
    const mainName = 'Prototype / Standard motion', rmName = 'Prototype / Reduced motion';
    const byId = (sec, list) => { const o = {}; for (const s of list) {
        const f = sec.children.find(c => c.name === s.n);
        if (f)
            o[s.id] = f;
    } return o; };
    const build = async (sec, list, rm) => {
        const F = {}, recs = [];
        const at = rm ? ' (reduced motion)' : '';
        const start = await B(V({ n: '000 Start' + at, w: 360, h: 800, bg: 'bg/page', scr: 1 }, V({ n: 'Content', w: 'F', h: 'F', p: [40, 16, 16, 16], g: 16 }, { svg: LOGO(64, 'bg/primary', 'cover/soft', 'text/primary') }, T('UniLayer', 'display', 'text/primary', { w: 'F' }), T('Three flows start here', 'body', 'text/secondary', { w: 'F' }), ...lines.map((l, i) => U('Row', ['Blue', 'Green', 'Violet'][i] + '/Default', { Icon: ['video', 'chart-line', 'door-open'][i], Title: l.split(': ')[0], Meta: l.split(': ')[1] }, { n: 'Flow ' + (i + 1), w: 'F' })), U('Button', 'Primary/Default', { Label: 'Open from log in' }, { n: 'Button/Start', w: 'F' }))), sec);
        start.x = 60;
        start.y = 60;
        let i = 1;
        for (const s of list) {
            REC = [];
            const f = await B(s.node, sec);
            recs.push(...REC);
            REC = null;
            f.name = s.n;
            F[s.id] = f;
            f.x = 60 + (i % 12) * 416;
            f.y = 60 + Math.floor(i / 12) * 900;
            i++;
            if (i % 20 === 0)
                say('UniLayer: ' + (rm ? 'reduced motion ' : 'prototype ') + i + ' / ' + (list.length + 1));
        }
        const dest = id => { const d = F[id] || main[id]; if (!d)
            throw Error('No screen ' + id); return d.id; };
        let n = 0;
        const put = async (x, to, k) => { await x.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [act(to === '<' ? '<' : dest(to), k, rm)] }]); n++; };
        for (const [x, to, k] of recs)
            await put(x, to, k);
        for (const [k, to] of [['Flow 1', 'home'], ['Flow 2', 'home'], ['Flow 3', 'home'], ['Button/Start', 'welcome']])
            await put(start.findOne(z => z.name === k), to, 'F');
        if (F.loading) {
            await F.loading.setReactionsAsync([{ trigger: { type: 'AFTER_TIMEOUT', timeout: .9 }, actions: [act(dest('learn-se-2'), 'D', rm)] }]);
            n++;
        }
        F.start = start;
        LOG.push((rm ? 'Reduced motion: ' : 'Standard: ') + (list.length + 1) + ' screens, ' + n + ' links');
        return F;
    };
    const A = await section(mainName, 'Prototype', async (sec) => { main = await build(sec, ALL, false); });
    if (!main.home) {
        main = byId(A, ALL);
        main.start = A.children.find(c => c.name === '000 Start');
    }
    let rmF = {};
    const Bm = await section(rmName, 'Prototype', async (sec) => {
        rmF = await build(sec, RM, true);
        const sw = rmF.profile.findOne(z => z.name === 'Switch/Motion'), on = SETS.Switch.children.find(c => c.name === 'State=On'), keep = {};
        for (const k in sw.componentProperties)
            if (sw.componentProperties[k].type !== 'VARIANT')
                keep[k] = sw.componentProperties[k].value;
        sw.swapComponent(on);
        sw.setProperties(keep);
        await sw.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [act(main.profile.id, 'D', true)] }]);
        await main.profile.findOne(z => z.name === 'Switch/Motion').setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [act(rmF.profile.id, 'D', true)] }]);
    });
    const st = Bm.children.find(c => c.name.startsWith('000'));
    PG.Prototype.flowStartingPoints = [{ nodeId: main.start.id, name: 'Start: 3 flows' }, { nodeId: main.home.id, name: 'Home' }, { nodeId: main['t-home'].id, name: 'Teacher' }, { nodeId: st.id, name: 'Start: reduced motion' }];
}
async function audit(secs) {
    let tx = 0, ns = 0, un = 0;
    for (const s of secs)
        for (const n of s.findAll(() => true)) {
            if (n.type === 'TEXT') {
                tx++;
                if (!n.textStyleId)
                    ns++;
            }
            for (const k of ['fills', 'strokes'])
                if (k in n && Array.isArray(n[k]))
                    for (const p of n[k])
                        if (p.type === 'SOLID' && p.visible !== false && !(p.boundVariables && p.boundVariables.color))
                            un++;
        }
    LOG.push(tx + ' texts, without style ' + ns + ', colors without variable ' + un);
}
async function run() {
    await fonts();
    await pages();
    await tokens();
    await components();
    const CORE = SCREENS.SC.filter(s => s.core);
    const wf = await section('Wireframes', 'Wireframes', s => grid(s, WIRES, 7, 416, 780), { y: 0, h: 1700 });
    const mobile = await section('Screens / Mobile 360', 'Screens', s => grid(s, CORE, 10, 416, 900));
    const web = await section('Screens / Web 768 and 1280', 'Screens', async (s) => { let i = 0; for (const w of SCREENS.WEB) {
        const f = await B(w.node, s);
        f.name = w.n;
        f.x = i % 2 ? 900 : 60;
        f.y = 60 + Math.floor(i / 2) * 980;
        i++;
    } const b = await B(DOCS.Responsive[0], s); b.x = 60; b.y = 2040; });
    if (DARK)
        await section('Screens / Dark', 'Screens', async (s) => { let i = 0; for (const k of ['home', 'grades', 'g-algo', 'learn-se-2', 'week', 'r-4-now-402', 'chats-t', 'profile']) {
            const q = CORE.find(z => z.id === k), f = await B(q.node, s);
            f.setExplicitVariableModeForCollection(CC, DARK);
            f.name = q.n + ' – Dark';
            f.x = 60 + i * 416;
            f.y = 60;
            i++;
        } });
    await prototype();
    const cover = await section('Cover', 'Cover', s => stack(s, DOCS.Cover));
    await section('Research', 'Research', s => stack(s, DOCS.Research), { bg: 1 });
    await section('Diagrams', 'Diagrams', diagrams);
    await section('Foundations', 'Foundations', s => stack(s, DOCS.Foundations()), { bg: 1 });
    await section('Archive', 'Archive', s => stack(s, DOCS.Archive), { bg: 1 });
    await audit([mobile, web, wf]);
    try {
        await figma.setFileThumbnailNodeAsync(cover.children[0]);
    }
    catch (e) { }
    await figma.setCurrentPageAsync(PG.Cover);
    figma.viewport.scrollAndZoomIntoView([cover]);
    console.log(LOG.join('\n'));
    return LOG;
}
run().then(l => { figma.notify('UniLayer is ready. ' + l[l.length - 1], { timeout: 10000 }); figma.closePlugin(); }).catch(e => { console.error(e); figma.notify('UniLayer stopped: ' + (e && e.message || e), { error: true, timeout: 20000 }); figma.closePlugin(); });
