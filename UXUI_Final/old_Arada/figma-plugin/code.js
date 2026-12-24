"use strict";
// Arada builder for Figma. Source data: tokens, icons, components, screens, wireframes, diagrams, documentation.
const TK = (() => {
    const COL = {
        'bg/page': ['#F2F0FA', '#0D0B26'], 'bg/surface': ['#FFFFFF', '#1C1942'], 'bg/subtle': ['#E4E0F5', '#2C2860'],
        'bg/primary': ['#17153B', '#EDE9FF'], 'bg/primary-pressed': ['#35307A', '#CFC8F7'], 'bg/marker': ['#FFC94A', '#FFC94A'],
        'bg/sky': ['#FF8A5C', '#5B2250'], 'bg/night': ['#17153B', '#17153B'], 'bg/window-off': ['#2A2660', '#2A2660'], 'bg/disabled': ['#E0DDEB', '#2F2C4D'],
        'tint/lilac': ['#E4E0F5', '#37326F'], 'tint/coral': ['#FFDDD1', '#5C2A1E'], 'tint/amber': ['#FFEDBF', '#4D3A0C'], 'tint/pink': ['#FAD9E6', '#55213D'],
        'bg/success': ['#D8F2E1', '#123D2A'], 'bg/error': ['#FCE1DE', '#551C1A'],
        'art/hill': ['#F0668A', '#8A2F66'], 'art/deep': ['#7A3488', '#2E1A5C'],
        'text/primary': ['#17153B', '#F6F4FF'], 'text/secondary': ['#544F7A', '#C3BDE6'], 'text/on-primary': ['#FFFFFF', '#17153B'], 'text/on-marker': ['#17153B', '#17153B'],
        'text/on-sky': ['#17153B', '#FFFFFF'], 'text/on-night': ['#FFFFFF', '#FFFFFF'], 'text/on-night-muted': ['#C3BDE6', '#C3BDE6'], 'text/link': ['#4A2FBD', '#CFC8F7'],
        'text/disabled': ['#6F6A92', '#918BB8'], 'text/success': ['#0E5B36', '#9BE3B9'], 'text/error': ['#A3211A', '#FFB4AC'],
        'border/default': ['#CFC9E8', '#403B7A'], 'border/control': ['#6F6A92', '#918BB8'], 'border/on-night': ['#8D86C9', '#8D86C9'], 'border/error': ['#A3211A', '#FFB4AC'], 'border/focus': ['#4A2FBD', '#FFC94A']
    };
    const SPACE = [4, 8, 12, 16, 20, 24, 32, 48], RAD = [4, 8, 12, 16, 24, 999];
    const TYPE = { hero: [56, 60, 'ExtraBold', 'Unbounded'], display: [28, 36, 'Bold', 'Unbounded'], title: [20, 28, 'Bold', 'Unbounded'], heading: [18, 24, 'Bold', 'Golos Text'], body: [16, 24, 'Regular', 'Golos Text'], strong: [16, 24, 'Bold', 'Golos Text'], label: [14, 20, 'SemiBold', 'Golos Text'], caption: [14, 20, 'Regular', 'Golos Text'] };
    return { COL, SPACE, RAD, TYPE };
})();
const ICONS = (() => {
    const ICONS = { "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 6v6l4 2\" />", "building-2": "<path d=\"M10 12h4\" /><path d=\"M10 8h4\" /><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\" /><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\" /><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\" />", "ticket": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\" /><path d=\"M13 5v2\" /><path d=\"M13 17v2\" /><path d=\"M13 11v2\" />", "message-circle": "<path d=\"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719\" />", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /><circle cx=\"12\" cy=\"7\" r=\"4\" />", "qr-code": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\" /><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\" /><path d=\"M21 21v.01\" /><path d=\"M12 7v3a2 2 0 0 1-2 2H7\" /><path d=\"M3 12h.01\" /><path d=\"M12 3h.01\" /><path d=\"M12 16v.01\" /><path d=\"M16 12h1\" /><path d=\"M21 12v.01\" /><path d=\"M12 21v-1\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "volume-x": "<path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\" /><path d=\"m16.5 14.5 5-5\" /><path d=\"m16.5 9.5 5 5\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /><path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /><circle cx=\"9\" cy=\"7\" r=\"4\" />", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />", "armchair": "<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\" /><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\" /><path d=\"M5 18v2\" /><path d=\"M19 18v2\" />", "accessibility": "<path d=\"M13.76 17.5a5 5 0 0 0-6.88-6\" /><path d=\"M18 19v-5.78a1 1 0 0 0-1.196-.98L13 13\" /><path d=\"M4.24 14.5a5 5 0 0 0 6.88 6\" /><path d=\"m5 8 2.527-2.527a1 1 0 0 1 1.091-.215l4.802 2a.5.5 0 0 1 .215.753L11.14 11.5\" /><circle cx=\"16\" cy=\"4\" r=\"1\" fill=\"currentColor\" />", "map-pin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\" /><circle cx=\"12\" cy=\"10\" r=\"3\" />", "plug": "<path d=\"M12 22v-5\" /><path d=\"M15 8V2\" /><path d=\"M17 8a1 1 0 0 1 1 1v4a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1z\" /><path d=\"M9 8V2\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />", "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />", "loader": "<path d=\"M12 2v4\" /><path d=\"m16.2 7.8 2.9-2.9\" /><path d=\"M18 12h4\" /><path d=\"m16.2 16.2 2.9 2.9\" /><path d=\"M12 18v4\" /><path d=\"m4.9 19.1 2.9-2.9\" /><path d=\"M2 12h4\" /><path d=\"m4.9 4.9 2.9 2.9\" />", "wifi-off": "<path d=\"M12 20h.01\" /><path d=\"M8.5 16.429a5 5 0 0 1 7 0\" /><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\" /><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\" /><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\" /><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\" /><path d=\"m2 2 20 20\" />", "timer": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /><circle cx=\"12\" cy=\"14\" r=\"8\" />", "trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\" /><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\" /><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\" /><path d=\"M4 22h16\" /><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\" /><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\" />", "arrow-right": "<path d=\"M5 12h14\" /><path d=\"m12 5 7 7-7 7\" />", "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0\" /><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0\" /><path d=\"M16 17h4\" /><path d=\"M4 13h4\" />", "calendar-days": "<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M8 13h.01\" /><path d=\"M12 13h.01\" /><path d=\"M16 13h.01\" /><path d=\"M8 17h.01\" /><path d=\"M12 17h.01\" /><path d=\"M16 17h.01\" />", "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /><path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /><path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />", "circle-dot": "<circle cx=\"12\" cy=\"12\" r=\"4\" /><circle cx=\"12\" cy=\"12\" r=\"10\" />", "circle": "<circle cx=\"12\" cy=\"12\" r=\"10\" />" };
    return ICONS;
})();
const V = (o, ...c) => (Object.assign(Object.assign({ f: 'V' }, o), { c })), H = (o, ...c) => (Object.assign(Object.assign({ f: 'H' }, o), { c })), T = (t, st, col, o) => (Object.assign({ t, st: st || 'body', col: col || 'text/primary' }, o)), I = (i, col, z, o) => (Object.assign({ i, col: col || 'text/primary', z: z || 24 }, o)), U = (u, v, p, o) => (Object.assign({ u, v, p: p || {} }, o));
const FO = { s: 'border/focus', sw: 3, sa: 'OUTSIDE' }, FW = { w: 'F' };
const NAV = [['Now', 'clock'], ['Rooms', 'building-2'], ['Events', 'ticket'], ['Chat', 'message-circle'], ['Me', 'user']];
const TG = { 'Free now': ['circle-check', 'bg/marker', 'text/on-marker'], 'Fits your gap': ['circle-check', 'bg/success', 'text/success'], 'Overlaps a class': ['circle-alert', 'bg/error', 'text/error'], 'Waiting': ['clock', 'tint/lilac', 'text/primary'], 'Answered': ['check', 'bg/success', 'text/success'] };
const sg = (w, h, b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`;
const ART = {
    Tech: sg(328, 104, `<path d="M0 0H328V104H0Z" fill="{bg/night}"/><path d="M28 104V34H36V104ZM36 34H104L88 52L104 70H36Z" fill="{bg/marker}"/><path d="M128 104V52H136V104ZM136 52H196L182 67L196 82H136Z" fill="{art/hill}"/><path d="M222 104V22H230V104ZM230 22H304L286 43L304 64H230Z" fill="{bg/sky}"/>`),
    Games: sg(328, 104, `<path d="M0 0H328V104H0Z" fill="{bg/marker}"/><path d="M36 28L92 16L104 72L48 84Z" fill="{bg/night}"/><circle cx="56" cy="38" r="6" fill="{bg/marker}"/><circle cx="70" cy="50" r="6" fill="{bg/marker}"/><circle cx="84" cy="62" r="6" fill="{bg/marker}"/><path d="M136 104C136 72 152 70 152 54C138 44 146 22 164 22C182 22 190 44 176 54C176 70 192 72 192 104Z" fill="{art/hill}"/><path d="M230 34L286 26L294 82L238 90Z" fill="{art/deep}"/><circle cx="262" cy="58" r="8" fill="{bg/marker}"/>`),
    Talk: sg(328, 104, `<path d="M0 0H328V104H0Z" fill="{art/hill}"/><path d="M28 18H152V70H76L52 90V70H28Z" fill="{bg/night}"/><path d="M176 34H300V84H286V100L264 84H176Z" fill="{bg/marker}"/><circle cx="66" cy="44" r="6" fill="{bg/marker}"/><circle cx="90" cy="44" r="6" fill="{bg/marker}"/><circle cx="114" cy="44" r="6" fill="{bg/marker}"/>`)
};
const CD = {
    Button: [{ Type: ['Primary', 'Secondary', 'Quiet'], State: ['Default', 'Pressed', 'Focus', 'Disabled', 'Loading'] }, (t, s) => { const P = t == 'Primary', D = s == 'Disabled', c = D ? 'text/disabled' : P ? 'text/on-primary' : 'text/primary'; return H(Object.assign({ w: 328, h: t == 'Quiet' ? 48 : 56, p: [0, 20], g: 8, r: 16, al: 'C', ju: 'C', bg: D ? (t == 'Quiet' ? null : 'bg/disabled') : P ? (s == 'Pressed' ? 'bg/primary-pressed' : 'bg/primary') : s == 'Pressed' ? 'bg/subtle' : t == 'Quiet' ? null : 'bg/surface' }, (s == 'Focus' ? FO : t == 'Secondary' && !D ? { s: 'text/primary', sw: 2 } : {})), ...(s == 'Loading' ? [I('loader', c, 20)] : []), T(s == 'Loading' ? 'Sending' : 'Continue', 'strong', c, { pr: 'Label' })); }, 'Main action. One Primary per screen. Loading keeps the width and blocks a second tap.'],
    Input: [{ State: ['Default', 'Focus', 'Filled', 'Error', 'Disabled'] }, s => { const E = s == 'Error', D = s == 'Disabled'; return V({ w: 328, g: 4 }, T('Label', 'label', 'text/primary', Object.assign({ pr: 'Label' }, FW)), H(Object.assign(Object.assign(Object.assign({}, FW), { h: 56, p: [0, 16], al: 'C', r: 12, bg: D ? 'bg/disabled' : 'bg/surface', s: E ? 'border/error' : 'border/control', sw: E ? 2 : 1 }), (s == 'Focus' ? FO : {})), T('Value', 'body', D ? 'text/disabled' : s == 'Default' ? 'text/secondary' : 'text/primary', Object.assign({ pr: 'Value' }, FW))), H(Object.assign(Object.assign({}, FW), { g: 4, al: 'C' }), ...(E ? [I('circle-alert', 'text/error', 16)] : []), T('Helper text', 'caption', E ? 'text/error' : 'text/secondary', Object.assign({ pr: 'Help' }, FW)))); }, 'Label is always visible. Error = icon + text + 2 px border.'],
    Topic: [{ State: ['Off', 'On', 'Focus'] }, s => H(Object.assign({ w: 328, p: [16, 16], g: 12, al: 'C', r: 16, bg: s == 'On' ? 'tint/lilac' : 'bg/surface', s: s == 'On' ? 'text/primary' : 'border/control', sw: s == 'On' ? 2 : 1 }, (s == 'Focus' ? FO : {})), I(s == 'On' ? 'circle-dot' : 'circle'), V(FW, T('Topic', 'strong', 'text/primary', Object.assign({ pr: 'Label' }, FW)), T('Hint', 'caption', 'text/secondary', Object.assign({ pr: 'Hint' }, FW)))), 'Radio row. The whole row is the target.'],
    Chip: [{ State: ['Off', 'On', 'Focus', 'Disabled'] }, s => H(Object.assign(Object.assign({ h: 44, p: [0, 16], g: 4, al: 'C', ju: 'C', r: 999, bg: s == 'On' ? 'bg/primary' : s == 'Disabled' ? 'bg/disabled' : 'bg/surface' }, (s == 'On' || s == 'Disabled' ? {} : { s: 'border/control', sw: 1 })), (s == 'Focus' ? FO : {})), ...(s == 'On' ? [I('check', 'text/on-primary', 16)] : []), T('Chip', 'label', s == 'On' ? 'text/on-primary' : s == 'Disabled' ? 'text/disabled' : 'text/primary', { pr: 'Label' })), 'Filter or single choice. The check mark repeats the color signal.'],
    Tag: [{ Status: Object.keys(TG) }, s => H({ p: [4, 8], g: 4, al: 'C', r: 8, bg: TG[s][1] }, I(TG[s][0], TG[s][2], 16), T(s, 'label', TG[s][2])), 'Status. Icon + word + color.'],
    Choice: [{ Tint: ['Lilac', 'Coral', 'Amber', 'Pink'], State: ['Default', 'Focus'] }, (t, s) => V(Object.assign({ w: 158, h: 120, p: 16, g: 4, r: 24, bg: 'tint/' + t.toLowerCase() }, (s == 'Focus' ? FO : {})), I('volume-x', 'text/primary', 24, { pr: 'Icon' }), T('Need', 'heading', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('What is near', 'caption', 'text/primary', Object.assign({ pr: 'Meta' }, FW))), 'What the student needs in the gap. Four at most.'],
    Window: [{ State: ['Free', 'Selected', 'Busy', 'Yours'] }, s => V(Object.assign({ w: 64, h: 56, al: 'C', ju: 'C', r: 4, bg: s == 'Busy' ? 'bg/window-off' : s == 'Yours' ? 'bg/sky' : 'bg/marker' }, (s == 'Busy' ? { s: 'border/on-night', sw: 1 } : s == 'Selected' ? { s: 'text/on-night', sw: 4 } : {})), T('402', 'strong', s == 'Busy' ? 'text/on-night-muted' : s == 'Yours' ? 'text/on-sky' : 'text/on-marker', { pr: 'Room' }), T(s == 'Busy' ? 'busy' : s == 'Yours' ? 'yours' : '13:20', 'caption', s == 'Busy' ? 'text/on-night-muted' : s == 'Yours' ? 'text/on-sky' : 'text/on-marker', { pr: 'Until' })), 'One room in the building. Lit = free now, with the time it stays free. Busy has the word.'],
    EventCard: [{ Art: ['Tech', 'Games', 'Talk'], Time: ['Fits your gap', 'Overlaps a class'] }, (a, t) => V({ w: 328, r: 24, bg: 'bg/surface', scr: 1 }, { svg: ART[a], n: 'Art' }, V(Object.assign(Object.assign({}, FW), { p: 16, g: 4 }), U('Tag', t), T('Event', 'heading', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Time and place', 'body', 'text/secondary', Object.assign({ pr: 'Meta' }, FW)))), 'Event with its place in the student’s own day.'],
    DayBlock: [{ Type: ['Class', 'Moved', 'Gap', 'Past'] }, s => { const G = s == 'Gap', P = s == 'Past'; return H(Object.assign(Object.assign(Object.assign({ w: 328 }, (G ? { h: 120 } : {})), { p: 16, g: 12, r: 16, bg: G ? 'bg/marker' : P ? null : 'bg/surface' }), (P ? { s: 'border/default', sw: 1 } : {})), V({ w: 56 }, T('10:00', 'strong', G ? 'text/on-marker' : P ? 'text/secondary' : 'text/primary', { pr: 'Start' }), T('10:50', 'caption', G ? 'text/on-marker' : 'text/secondary', { pr: 'End' })), V(Object.assign(Object.assign({}, FW), { g: 4 }), T('Title', G ? 'title' : 'strong', G ? 'text/on-marker' : P ? 'text/secondary' : 'text/primary', Object.assign({ pr: 'Title' }, FW)), ...(s == 'Moved' ? [H({ p: [4, 8], g: 4, al: 'C', r: 8, bg: 'bg/error' }, I('circle-alert', 'text/error', 16), T('Room changed', 'label', 'text/error'))] : []), T('Detail', 'caption', G ? 'text/on-marker' : 'text/secondary', Object.assign({ pr: 'Meta' }, FW)))); }, 'One part of the day. A gap is taller and lit, because it is the part you can use.'],
    ChatRow: [{ Status: ['Waiting', 'Answered', 'Open'] }, s => H({ w: 328, p: 16, g: 12, r: 16, bg: 'bg/surface' }, H({ w: 48, h: 48, al: 'C', ju: 'C', r: 16, bg: s == 'Open' ? 'tint/pink' : s == 'Waiting' ? 'tint/lilac' : 'tint/amber' }, I('message-circle')), V(Object.assign(Object.assign({}, FW), { g: 4 }), T('Teacher', 'strong', 'text/primary', Object.assign({ pr: 'Name' }, FW)), T('Subject', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW)), s == 'Open' ? T('Replies', 'label', 'text/primary', Object.assign({ pr: 'Next' }, FW)) : U('Tag', s)), I('chevron-right', 'text/secondary', 20)), 'Teacher in the list. Shows when an answer is realistic.'],
    Bubble: [{ From: ['You', 'Teacher'] }, s => H({ w: 328, ju: s == 'You' ? 'E' : null }, V({ w: 280, p: 16, g: 4, r: 16, bg: s == 'You' ? 'tint/lilac' : 'bg/surface' }, T(s, 'label', 'text/secondary', { pr: 'Who' }), T('Message', 'body', 'text/primary', Object.assign({ pr: 'Text' }, FW)))), 'Message. The sender is written, not only shown by side.'],
    RankRow: [{ State: ['Default', 'You'] }, s => H({ w: 328, p: [12, 16], g: 12, al: 'C', r: 16, bg: s == 'You' ? 'bg/marker' : 'bg/surface' }, H({ w: 32 }, T('1', 'heading', s == 'You' ? 'text/on-marker' : 'text/primary', { pr: 'Place' })), T('Nickname', 'strong', s == 'You' ? 'text/on-marker' : 'text/primary', Object.assign({ pr: 'Name' }, FW)), T('100', 'strong', s == 'You' ? 'text/on-marker' : 'text/primary', { pr: 'Points' })), 'Opt-in ranking. Nicknames only, no grades.'],
    Fact: [{ Type: ['Row'] }, s => H({ w: 296, g: 12, al: 'C' }, I('map-pin', 'text/primary', 24, { pr: 'Icon' }), V(FW, T('Value', 'strong', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Detail', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW)))), 'Icon with a fact in words.'],
    LinkRow: [{ State: ['Default', 'Focus'] }, s => H(Object.assign({ w: 328, p: [12, 16], g: 12, al: 'C', r: 16, bg: 'bg/surface' }, (s == 'Focus' ? FO : {})), I('trophy', 'text/primary', 24, { pr: 'Icon' }), V(FW, T('Title', 'strong', 'text/primary', Object.assign({ pr: 'Title' }, FW)), T('Detail', 'caption', 'text/secondary', Object.assign({ pr: 'Meta' }, FW))), I('chevron-right', 'text/secondary', 20)), 'Row that opens another screen.'],
    Switch: [{ State: ['Off', 'On', 'Focus'] }, s => H(Object.assign({ w: 328, p: [12, 16], g: 12, al: 'C', r: 16, bg: 'bg/surface' }, (s == 'Focus' ? FO : {})), V(FW, T('Setting', 'strong', 'text/primary', Object.assign({ pr: 'Label' }, FW)), T('Hint', 'caption', 'text/secondary', Object.assign({ pr: 'Hint' }, FW))), H({ w: 52, h: 32, p: 4, al: 'C', ju: s == 'On' ? 'E' : null, r: 999, bg: s == 'On' ? 'bg/primary' : 'bg/surface', s: s == 'On' ? 'bg/primary' : 'border/control', sw: 2, n: 'Track' }, H({ w: 24, h: 24, al: 'C', ju: 'C', r: 999, bg: s == 'On' ? 'bg/surface' : 'border/control', n: 'Knob' }, ...(s == 'On' ? [I('check', 'text/primary', 16)] : [])))), 'Knob position + check mark show the state.'],
    Banner: [{ Tone: ['Info', 'Success', 'Error'] }, s => { const c = s == 'Info' ? 'text/primary' : 'text/' + s.toLowerCase(); return H({ w: 328, p: 12, g: 12, r: 16, bg: s == 'Info' ? 'tint/lilac' : 'bg/' + s.toLowerCase() }, I({ Info: 'info', Success: 'circle-check', Error: 'circle-alert' }[s], c, 24), T('Message', 'label', 'text/primary', Object.assign({ pr: 'Text' }, FW))); }, 'Message inside the page. Errors say what to do next.'],
    AppBar: [{ Type: ['Root', 'Back'] }, s => H({ w: 360, h: 64, p: s == 'Root' ? [0, 8, 0, 16] : [0, 16, 0, 4], al: 'C', g: 4 }, ...(s == 'Back' ? [H({ w: 48, h: 48, al: 'C', ju: 'C', n: 'Back' }, I('chevron-left'))] : []), T('Title', 'title', 'text/primary', Object.assign({ pr: 'Title' }, FW)), ...(s == 'Root' ? [H({ w: 48, h: 48, al: 'C', ju: 'C', r: 16, bg: 'bg/primary', n: 'Pass' }, I('qr-code', 'text/on-primary'))] : [])), 'Page title. The QR pass is one tap away on every main screen.'],
    TabBar: [{ Active: NAV.map(n => n[0]) }, a => H({ w: 360, h: 72, p: [8, 4], bg: 'bg/surface' }, ...NAV.map(([n, i]) => V(Object.assign(Object.assign({}, FW), { g: 4, al: 'C', n: 'Tab/' + n }), H({ w: 56, h: 32, al: 'C', ju: 'C', r: 999, bg: a == n ? 'bg/primary' : null }, I(i, a == n ? 'text/on-primary' : 'text/secondary')), T(n, 'label', a == n ? 'text/primary' : 'text/secondary')))), 'Five sections, icon + word.'],
    SideNav: [{ Size: ['Rail', 'Wide'], Active: ['Now', 'Rooms'] }, (z, a) => V({ w: z == 'Rail' ? 96 : 240, h: 800, p: z == 'Rail' ? [24, 8] : [24, 16], g: 8, bg: 'bg/surface' }, T('Arada', z == 'Rail' ? 'heading' : 'title', 'text/primary', FW), ...NAV.map(([n, i]) => (z == 'Rail' ? V : H)(Object.assign(Object.assign({}, FW), { p: [12, z == 'Rail' ? 4 : 12], g: z == 'Rail' ? 4 : 12, al: 'C', r: 16, bg: a == n ? 'bg/primary' : null, n: 'Tab/' + n }), I(i, a == n ? 'text/on-primary' : 'text/secondary'), T(n, 'label', a == n ? 'text/on-primary' : 'text/secondary')))), 'Replaces TabBar from 768 px.'],
    Skeleton: [{ Type: ['Tile', 'Row'] }, s => V({ w: s == 'Tile' ? 158 : 328, h: s == 'Tile' ? 120 : 80, p: 16, g: 12, r: s == 'Tile' ? 24 : 16, bg: 'bg/surface' }, H({ w: s == 'Tile' ? 48 : 200, h: 20, r: 8, bg: 'bg/subtle' }), H({ w: s == 'Tile' ? 96 : 120, h: 12, r: 4, bg: 'bg/subtle' })), 'Loading placeholder with the size of the real block.'],
};
const CON = (() => {
    const COL = TK.COL;
    const L = h => { const c = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
    const R = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
    const P = [['text/primary', 'bg/page', 4.5], ['text/primary', 'bg/surface', 4.5], ['text/primary', 'bg/subtle', 4.5], ['text/primary', 'tint/lilac', 4.5], ['text/primary', 'tint/coral', 4.5], ['text/primary', 'tint/amber', 4.5], ['text/primary', 'tint/pink', 4.5], ['text/secondary', 'bg/page', 4.5], ['text/secondary', 'bg/surface', 4.5], ['text/on-primary', 'bg/primary', 4.5], ['text/on-primary', 'bg/primary-pressed', 4.5], ['text/on-marker', 'bg/marker', 4.5], ['text/on-sky', 'bg/sky', 4.5], ['text/on-night', 'bg/night', 4.5], ['text/on-night-muted', 'bg/night', 4.5], ['text/on-night-muted', 'bg/window-off', 4.5], ['text/link', 'bg/surface', 4.5], ['text/link', 'bg/page', 4.5], ['text/success', 'bg/success', 4.5], ['text/error', 'bg/error', 4.5], ['text/error', 'bg/surface', 4.5], ['border/control', 'bg/surface', 3], ['border/control', 'bg/page', 3], ['border/on-night', 'bg/night', 3], ['bg/marker', 'bg/night', 3], ['border/error', 'bg/surface', 3], ['border/focus', 'bg/page', 3], ['border/focus', 'bg/surface', 3], ['text/disabled', 'bg/disabled', 0]];
    const out = P.map(([a, b, m]) => ({ a, b, m, l: +R(COL[a][0], COL[b][0]).toFixed(2), d: +R(COL[a][1], COL[b][1]).toFixed(2) }));
    return out;
})();
const CT = (() => {
    const CT = {
        fileUrl: 'https://www.figma.com/design/0KSTFKzVoBy7tF9GxEHkMH',
        problem: 'Between two classes a first-year student often has one or two free hours. Going home makes no sense. Where to sit, what is happening on campus and when a teacher answers is not visible in one place, so the time is lost.',
        users: 'First-year IITU students, September to January. Many are new to Almaty. The group includes students with low vision and reduced mobility.',
        out: 'Out of scope: applicants, years 2–4, booking of rooms by staff, grades, dormitory.',
        tasks: ['Find a free room and check in.', 'Sign up for an event that fits the gap.', 'Ask a teacher and book a meeting.'],
        comp: [['Product', 'What the listing shows', 'Gap for our problem', 'What we took'],
            ['HSE App X (Russia)', 'Search of free auditoriums, rating, grades, library card', 'Free rooms are one function in a list, not linked to the gap in the timetable', 'Free-room search'],
            ['uNivUS (NUS, Singapore)', 'Digital card, seat booking, buses, map', 'Many separate services, one icon each', 'Card in the phone'],
            ['Platonus App (Kazakhstan)', 'Events, chats, esports, learning', 'Free rooms for students are not described', 'Events and chat in one app'],
            ['Uni-Q (KBTU, Kazakhstan)', 'Attendance, events, smart room access, map', 'No free-room search for students described', 'QR at the door'],
            ['SU Solutions (Satbayev Univ.)', 'Room booking for meetings and seminars, map, appeals', 'Booking is for meetings, not for one hour between classes', 'Rooms shown as places, not as a table']],
        compNote: 'Public store listings and articles, read in December 2026. We did not install or test these apps. Every one of our five functions already exists somewhere. We found no listing that connects them to the gap in the student’s own timetable.',
        hyp: [['H1', 'Students have at least two gaps of 60+ minutes a week'], ['H2', 'They look for a room by walking and opening doors'], ['H3', 'They learn about events after the event'], ['H4', 'They do not know when a teacher will answer, so they do not write'], ['H5', 'A public grade ranking feels unpleasant, a ranking by nickname does not']],
        iq: ['Tell me about your last gap between classes. What did you do, step by step?', 'How did you find a place to sit? What went wrong?', 'When did you last visit a university event? How did you hear about it?', 'When did you last write to a teacher? What stopped you, or what helped?', 'How do you enter the building now? What happens if the card stays at home?', 'How would you feel if your name was in a ranking? And a nickname?', 'Do you change text size, contrast or animation on your phone?'],
        pers: [['Aruzhan, 17', 'Software Engineering, year 1. Moved to Almaty in August. Android, mobile data runs out.', 'Sit in a quiet place with a socket and prepare for the next class.', 'Walks the floors, opens doors, ends up in the corridor. Misses events.', 'None declared. Reads Kazakh and Russian faster than English.', 'Building with lit windows, time to leave, pass that works offline, three languages.'],
            ['Dias, 18', 'Computer Science, year 1. Low vision: 200% text, dark theme, sometimes a screen reader.', 'Reach a room without asking strangers and get answers in writing.', 'Small grey text and color-only status say nothing. A map alone does not help.', '4.5:1 contrast, text up to 200%, names for the screen reader, step-free routes.', 'Each window has the word “busy” or a time, route in words, chat with ready topics, one switch for step-free places.']],
        ux: [['T1', 'You are free until 13:30. Find a quiet room and check in.'], ['T2', 'Find something to do in the gap and save a seat.'], ['T3', 'You are stuck on task 14 in Calculus. Ask the teacher and meet today.'], ['T4', 'You left the student card at home. Enter the university.']],
        just: [['Evidence', 'Decision', 'Screen'],
            ['H1, CJM stage 1: the gap is known, the options are not', 'The free time is the largest text on the first screen', '02'],
            ['H2, CJM stage 2: walking and opening doors', 'Building with lit windows: position on the floor is visible at once', '05'],
            ['Open coworking in room 429, Mon–Fri 09:00–18:00 [1]', 'Empty state sends the student to coworking, not to a dead end', '06'],
            ['H3; IITU has many events and clubs [2]', '“Fits your gap” compares the event with the timetable', '11, 12'],
            ['H4', 'Reply hours, ready topics, nothing is delivered at night', '15, 17'],
            ['H5; points help motivation in most of 42 reviewed studies [4]', 'Points for actions, nickname, off by choice. No grades', '22'],
            ['Ramps, elevator, help button exist [3]; Dias', 'Step-free filter and route in words', '05, 07']],
        audit: [['Kazakh letters', 'Қ, ғ missing in the first body font (Onest) in Figma', 'Golos Text has all Kazakh letters', '1.3.1, 3.1.1'],
            ['Error frame on the dark screen', 'Dark red on navy, 2.31 : 1', 'White frame, 17.40 : 1, plus icon and text', '1.4.11'],
            ['Row “Points: 140”', 'Drawn as an empty radio button, but it opens a screen', 'LinkRow with an arrow, role link', '1.3.1, 4.1.2'],
            ['Tiles at 768 px', 'Second text line was cut at the bottom', 'Taller tiles, shorter text', '1.4.4, 1.4.10'],
            ['“Scan again” after an error', 'Plain white text, looked like a caption', 'Yellow button, 56 px high', '3.2.4, 3.3.3']],
        motion: [['Interaction', 'Standard', 'Reduced motion'], ['Check in: room 402 changes from “free” to “yours”', 'Smart Animate, 250 ms', 'Instant, the word changes'], ['QR pass opens over the page', 'Slides up, 300 ms', 'Instant'], ['Sign up → seat saved', 'Push left, 300 ms', 'Instant'], ['Loading → tiles', 'Dissolve, 200 ms', 'Instant']]
    };
    return CT;
})();
const LINKS = (() => {
    const LK = {
        W: [['00', 'Go/Flow1', '02', 'F'], ['00', 'Go/Flow2', '11', 'F'], ['00', 'Go/Flow3', '15', 'F'], ['00', 'Go/App', '01', 'F'], ['00', 'Go/Full', '13', 'F'], ['00', 'Go/First', '16', 'F'],
            ['01', 'Button/Sign in', '03', 'F'],
            ['02', 'Need/Quiet', '05', 'F'], ['02', 'Need/Together', '05', 'F'], ['02', 'Need/Events', '11', 'F'], ['02', 'Need/Teacher', '15', 'F'], ['02', 'Leave time', '04', 'F'],
            ['04', 'Day/Gap', '05', 'F'],
            ['05', 'Window/402', '07', 'F'], ['05', 'Button/Room', '07', 'F'], ['05', 'Chip/Step-free', '06', 'D'], ['06', 'Chip/Step-free', '05', 'D'], ['06', 'Button/Coworking', '04', 'F'],
            ['07', 'Button/Check in', '08', 'F'], ['07', 'Button/Report', '05', 'B'], ['07', 'Back', '05', 'B'],
            ['08', 'Scan', '09', 'D'], ['08', 'Button/Number', '10', 'S'], ['08', 'Back', '07', 'B'], ['09', 'Button/Again', '10', 'S'], ['09', 'Button/Number', '10', 'S'], ['09', 'Back', '07', 'B'],
            ['10', 'Button/Leave', '22', 'F'],
            ['11', 'Event/CTF', '12', 'F'], ['12', 'Button/Join', '14', 'F'], ['12', 'Back', '11', 'B'], ['13', 'Button/Wait', '04', 'F'], ['13', 'Button/Other', '11', 'B'], ['13', 'Back', '11', 'B'],
            ['14', 'Button/Home', '04', 'B'], ['14', 'Button/Cancel', '11', 'B'],
            ['15', 'Chat/Calculus', '19', 'F'], ['15', 'Button/New', '17', 'F'], ['16', 'Button/New', '17', 'F'],
            ['17', 'Input/Question', '18', 'D'], ['17', 'Button/Send', '19', 'F'], ['17', 'Back', '15', 'B'], ['18', 'Input/Question', '17', 'D'], ['18', 'Back', '15', 'B'],
            ['19', 'Button/Book', '20', 'F'], ['19', 'Button/Reply', '17', 'F'], ['19', 'Back', '15', 'B'], ['20', 'Button/Home', '04', 'B'], ['20', 'Button/Change', '19', 'B'],
            ['21', 'Back', '02', 'B'], ['22', 'Back', '23', 'B'], ['23', 'Row/Points', '22', 'F'], ['23', 'Button/Sign out', '01', 'B']],
        DELAY: [['03', '02', 1.2, 'D']],
        TABS: { 'Tab/Now': '02', 'Tab/Rooms': '05', 'Tab/Events': '11', 'Tab/Chat': '15', 'Tab/Me': '23' },
        TABBED: ['02', '03', '04', '05', '06', '10', '11', '15', '16', '23'],
        PASS: ['02', '03', '04', '05', '06', '10', '11', '15', '16', '23'],
        HUB: [['Flow 1: find a free room', 'Now → building → room → QR check-in', 'building-2', 'Go/Flow1'], ['Flow 2: join an event', 'Events → fits my gap → seat saved', 'ticket', 'Go/Flow2'], ['Flow 3: ask a teacher', 'Question → answer → meeting', 'message-circle', 'Go/Flow3'], ['Full app from sign-in', 'All sections and the QR pass', 'user', 'Go/App'], ['State: event is full', 'Waiting list', 'circle-alert', 'Go/Full'], ['State: first question', 'Empty chat', 'info', 'Go/First']]
    };
    return LK;
})();
const SCREENS = (() => {
    const F = { w: 'F' }, tx = (t, st, c) => T(t, st, c || 'text/primary', F), sec = t => T(t, 'heading', 'text/primary', F);
    const QR = 'M0 0H7V1H0ZM10 0H13V1H10ZM14 0H21V1H14ZM0 1H1V2H0ZM6 1H7V2H6ZM8 1H11V2H8ZM12 1H13V2H12ZM14 1H15V2H14ZM20 1H21V2H20ZM0 2H1V3H0ZM2 2H5V3H2ZM6 2H7V3H6ZM10 2H13V3H10ZM14 2H15V3H14ZM16 2H19V3H16ZM20 2H21V3H20ZM0 3H1V4H0ZM2 3H5V4H2ZM6 3H7V4H6ZM8 3H10V4H8ZM12 3H13V4H12ZM14 3H15V4H14ZM16 3H19V4H16ZM20 3H21V4H20ZM0 4H1V5H0ZM2 4H5V5H2ZM6 4H7V5H6ZM9 4H10V5H9ZM12 4H13V5H12ZM14 4H15V5H14ZM16 4H19V5H16ZM20 4H21V5H20ZM0 5H1V6H0ZM6 5H7V6H6ZM8 5H9V6H8ZM11 5H12V6H11ZM14 5H15V6H14ZM20 5H21V6H20ZM0 6H7V7H0ZM8 6H9V7H8ZM10 6H11V7H10ZM12 6H13V7H12ZM14 6H21V7H14ZM9 7H10V8H9ZM0 8H5V9H0ZM6 8H9V9H6ZM11 8H12V9H11ZM13 8H14V9H13ZM15 8H16V9H15ZM17 8H18V9H17ZM19 8H20V9H19ZM0 9H1V10H0ZM4 9H5V10H4ZM7 9H8V10H7ZM9 9H16V10H9ZM18 9H20V10H18ZM2 10H3V11H2ZM5 10H8V11H5ZM9 10H10V11H9ZM12 10H14V11H12ZM16 10H18V11H16ZM19 10H21V11H19ZM0 11H1V12H0ZM2 11H6V12H2ZM7 11H13V12H7ZM14 11H17V12H14ZM19 11H20V12H19ZM2 12H3V13H2ZM4 12H11V13H4ZM12 12H13V13H12ZM14 12H15V13H14ZM17 12H21V13H17ZM8 13H9V14H8ZM12 13H14V14H12ZM16 13H18V14H16ZM19 13H20V14H19ZM0 14H7V15H0ZM8 14H9V15H8ZM10 14H12V15H10ZM13 14H15V15H13ZM16 14H17V15H16ZM20 14H21V15H20ZM0 15H1V16H0ZM6 15H7V16H6ZM9 15H11V16H9ZM13 15H14V16H13ZM16 15H21V16H16ZM0 16H1V17H0ZM2 16H5V17H2ZM6 16H7V17H6ZM8 16H9V17H8ZM10 16H12V17H10ZM13 16H18V17H13ZM19 16H20V17H19ZM0 17H1V18H0ZM2 17H5V18H2ZM6 17H7V18H6ZM8 17H9V18H8ZM12 17H13V18H12ZM14 17H15V18H14ZM16 17H17V18H16ZM0 18H1V19H0ZM2 18H5V19H2ZM6 18H7V19H6ZM8 18H9V19H8ZM12 18H14V19H12ZM15 18H19V19H15ZM0 19H1V20H0ZM6 19H7V20H6ZM8 19H10V20H8ZM12 19H17V20H12ZM20 19H21V20H20ZM0 20H7V21H0ZM8 20H9V21H8ZM10 20H11V21H10ZM12 20H13V21H12ZM15 20H16V21H15ZM17 20H19V21H17Z';
    const qr = (z, bg) => ({ n: 'QR code', svg: sg(z, z, `<g transform="scale(${z / 25})"><path d="M0 0H25V25H0Z" fill="{text/on-night}"/><path transform="translate(2 2)" d="${QR}" fill="{bg/night}"/></g>`) });
    const bar = (k, t) => U('AppBar', k, { Title: t }, { n: 'AppBar', w: 'F' });
    const S = (n, b, body, o = {}) => ({ n, node: V({ n, w: 360, h: o.h || 800, bg: o.bg || 'bg/page', scr: 1 }, o.top || null, b ? bar(b[0], b[1]) : null, V(Object.assign({ n: 'Content', w: 'F', h: 'F', p: o.p || [8, 16, 16, 16], g: o.g || 16 }, (o.ju ? { ju: o.ju } : {})), ...body), o.tab ? U('TabBar', o.tab, {}, { n: 'TabBar' }) : null) });
    const btn = (l, n, k, s) => U('Button', (k || 'Primary') + '/' + (s || 'Default'), { Label: l }, { n, w: 'F' });
    const chips = (...a) => H({ n: 'Chips', g: 8 }, ...a.map(([l, o, n]) => U('Chip', o || 'Off', { Label: l }, { n: n || 'Chip/' + l })));
    const card = (...c) => V({ w: 'F', p: 16, g: 16, r: 24, bg: 'bg/surface' }, ...c);
    const fact = (i, t, m) => U('Fact', 'Row', { Icon: i, Title: t, Meta: m }, F);
    const cho = (c, i, t, m, n) => U('Choice', c + '/Default', { Icon: i, Title: t, Meta: m }, { n });
    const win = (r, s, t, n) => U('Window', s, Object.assign({ Room: r }, (t ? { Until: t } : {})), { n: n || 'Window/' + r });
    const day = (k, a, b, t, m, n) => U('DayBlock', k, { Start: a, End: b, Title: t, Meta: m }, { n: n || 'Day/' + t, w: 'F' });
    const ev = (a, f, t, m, n) => U('EventCard', a + '/' + (f ? 'Fits your gap' : 'Overlaps a class'), { Title: t, Meta: m }, { n, w: 'F' });
    const chat = (s, t, m, n, x) => U('ChatRow', s, Object.assign({ Name: t, Meta: m }, (x ? { Next: x } : {})), { n, w: 'F' });
    const field = (k, v) => V(F, T(k, 'caption', 'text/secondary', F), T(v, 'strong', 'text/primary', F));
    // dusk sky, 360 wide
    const SKY = h => sg(360, h, `<path d="M0 0H360V${h}H0Z" fill="{bg/sky}"/><circle cx="286" cy="${h - 92}" r="72" fill="{bg/marker}"/><path d="M0 ${h - 58}C50 ${h - 92} 96 ${h - 84} 140 ${h - 60}C190 ${h - 88} 270 ${h - 92} 360 ${h - 52}V${h}H0Z" fill="{art/hill}"/><path d="M0 ${h - 22}C70 ${h - 48} 130 ${h - 36} 190 ${h - 24}C250 ${h - 40} 310 ${h - 34} 360 ${h - 18}V${h}H0Z" fill="{art/deep}"/>`);
    const skyBar = (t, w) => H({ n: 'AppBar', w: 'F', h: 64, p: [0, 8, 0, 16], al: 'C' }, T(t, 'title', 'text/on-sky', F), H({ w: 48, h: 48, al: 'C', ju: 'C', r: 16, bg: 'bg/primary', n: 'Pass' }, I('qr-code', 'text/on-primary')));
    const hero = (big, small) => V({ n: 'Hero', w: 'F', h: 304, bgsvg: SKY(304) }, skyBar('Arada'), V({ w: 'F', p: [16, 16], g: 4 }, T(small, 'strong', 'text/on-sky', F), T(big, 'hero', 'text/on-sky')));
    const need = () => [H({ w: 'F', g: 12 }, cho('Lilac', 'volume-x', 'Quiet place', '6 rooms free now', 'Need/Quiet'), cho('Coral', 'users', 'Work together', '3 rooms, coworking', 'Need/Together')), H({ w: 'F', g: 12 }, cho('Pink', 'ticket', 'Something to do', '2 events fit', 'Need/Events'), cho('Amber', 'message-circle', 'Ask a teacher', '1 answer waiting', 'Need/Teacher'))];
    const leave = () => H({ w: 'F', p: [12, 16], g: 12, al: 'C', r: 16, bg: 'bg/primary', n: 'Leave time' }, I('footprints', 'text/on-primary'), T('Leave at 13:22 for room 304', 'strong', 'text/on-primary', F));
    const roof = w => ({ n: 'Roof', svg: sg(w, 44, `<path d="M0 34H${w}V44H0Z" fill="{bg/night}"/><path d="M24 34V14H64V34ZM${w - 70} 34V22H${w - 26}V34ZM${w - 96} 34V2H${w - 93}V34Z" fill="{bg/night}"/>`) });
    const FL = [['4', [['401', 'Busy'], ['402', 'Free', '13:20'], ['403', 'Busy'], ['404', 'Free', '12:40']]], ['3', [['301', 'Busy'], ['302', 'Free', '13:30'], ['303', 'Busy'], ['304', 'Busy']]], ['2', [['201', 'Free', '14:10'], ['202', 'Busy'], ['203', 'Free', '13:00'], ['204', 'Busy']]], ['1', [['101', 'Busy'], ['102', 'Busy'], ['103', 'Free', '15:00'], ['104', 'Busy']]]];
    const building = (o = {}) => V({ n: 'Building', w: 328 }, roof(328), V({ w: 'F', p: [12, 8, 16, 8], g: 12, bg: 'bg/night' }, ...(o.floors || FL).map(([n, r]) => H({ w: 'F', g: 8, al: 'C', n: 'Floor ' + n }, V({ w: 24, al: 'C' }, T(n, 'title', 'text/on-night')), ...r.map(([a, s, t]) => win(a, o.all || (o.sel == a ? 'Selected' : o.me == a ? 'Yours' : s), o.all ? 'busy' : o.me == a ? 'yours' : s == 'Busy' ? 'busy' : t))))));
    const sheet = (...c) => V({ n: 'Sheet', w: 'F', p: [20, 16, 16, 16], g: 12, r: 24, bg: 'bg/surface' }, ...c);
    const roomsTop = (o, below) => V({ n: 'Sky', w: 'F', bg: 'bg/sky' }, H({ n: 'AppBar', w: 'F', h: 64, p: [0, 8, 0, 16], al: 'C' }, T('Free now', 'title', 'text/on-sky', F), H({ w: 48, h: 48, al: 'C', ju: 'C', r: 16, bg: 'bg/primary', n: 'Pass' }, I('qr-code', 'text/on-primary'))), V({ w: 'F', p: [0, 16], g: 12 }, chips(['Quiet', o.q ? 'On' : 'Off'], ['Group'], ['Step-free', o.f ? 'On' : 'Off']), building(o)));
    const roomScan = (n, err) => ({ n, node: V({ n, w: 360, h: 800, bg: 'bg/night', scr: 1 }, H({ n: 'AppBar', w: 'F', h: 64, p: [0, 16, 0, 4], al: 'C', g: 4 }, H({ w: 48, h: 48, al: 'C', ju: 'C', n: 'Back' }, I('chevron-left', 'text/on-night')), T('Check in to 402', 'title', 'text/on-night', F)), V({ n: 'Content', w: 'F', h: 'F', p: [24, 16, 16, 16], g: 24, al: 'C' }, H({ n: 'Scan', w: 280, h: 280, al: 'C', ju: 'C', r: 24, s: err ? 'text/on-night' : 'bg/marker', sw: 4, bg: 'bg/window-off' }, qr(168)), ...(err ? [U('Banner', 'Error', { Text: 'This code belongs to room 404. Look for the code next to the door of 402.' }, F), V({ w: 'F', g: 8 }, H({ w: 'F', h: 56, al: 'C', ju: 'C', r: 16, bg: 'bg/marker', n: 'Button/Again' }, T('Scan again', 'strong', 'text/on-marker')), H({ w: 'F', h: 48, al: 'C', ju: 'C', n: 'Button/Number' }, T('Type the room number', 'strong', 'text/on-night')))] : [T('Point at the code next to the door', 'heading', 'text/on-night', { w: 'F', ct: 1 }), T('The room turns off for others while you are inside. No location tracking.', 'body', 'text/on-night-muted', { w: 'F', ct: 1 }), H({ w: 'F', h: 48, al: 'C', ju: 'C', n: 'Button/Number' }, T('Type the room number', 'strong', 'text/on-night'))]))) });
    const ask = e => S(e ? 'New question – Error' : 'New question', ['Back', 'Question'], [T('Calculus 1 teacher', 'heading'), ...(e ? [U('Banner', 'Error', { Text: 'Write what you do not understand. One sentence is enough.' }, F)] : []), V({ w: 'F', g: 8 }, T('What is it about?', 'label'), U('Topic', 'On', { Label: 'A task I am stuck on', Hint: 'Add the number of the task' }, { w: 'F', n: 'Topic/Task' }), U('Topic', 'Off', { Label: 'I will be late or absent', Hint: 'Today, 13:30' }, { w: 'F', n: 'Topic/Late' }), U('Topic', 'Off', { Label: 'I want to meet', Hint: 'Choose a time in your gaps' }, { w: 'F', n: 'Topic/Meet' })), U('Input', e ? 'Error' : 'Filled', { Label: 'Your question', Value: e ? ' ' : 'Task 14: why is the limit 2, not 0?', Help: e ? 'Example: I do not understand step 2 in task 14' : 'The teacher sees your name and group' }, { w: 'F', n: 'Input/Question' }), U('Banner', 'Info', { Text: 'Usually answers Mon–Fri until 18:00.' }, F), btn('Send', 'Button/Send')]);
    const evd = full => S(full ? 'Event – Full' : 'Event', ['Back', 'CTF for beginners'], [...(full ? [U('Banner', 'Error', { Text: 'The last seat was just taken. Join the list: we write to you if a seat opens.' }, F)] : []), V({ w: 'F', r: 24, scr: 1, n: 'Poster' }, { svg: ART.Tech, n: 'Art' }), H({ g: 8 }, U('Tag', 'Fits your gap')), card(fact('clock', 'Today, 12:10–13:10', 'Ends 12 min before you leave'), fact('map-pin', 'Baizak building, 429', 'Coworking, 5 min walk'), fact('accessibility', 'Step-free, seats in front', 'Slides are sent before the start')), ...(full ? [btn('Join the waiting list', 'Button/Wait'), btn('Show other events', 'Button/Other', 'Secondary')] : [T('4 of 20 seats left', 'strong'), btn('Sign up', 'Button/Join')])]);
    const SC = [
        { n: 'Sign in', node: V({ n: 'Sign in', w: 360, h: 800, bg: 'bg/page', scr: 1 }, V({ n: 'Hero', w: 'F', h: 304, bgsvg: SKY(304), p: [48, 16, 16, 16], g: 8 }, T('Arada', 'title', 'text/on-sky', F), T('Use the time between classes', 'display', 'text/on-sky', F)), V({ n: 'Content', w: 'F', h: 'F', p: [20, 16, 16, 16], g: 16 }, chips(['Қазақша'], ['Русский'], ['English', 'On']), U('Input', 'Filled', { Label: 'IITU email', Value: 'aruzhan@example.edu', Help: 'The one from your admission letter' }, F), U('Input', 'Filled', { Label: 'Password', Value: '••••••••••', Help: 'You can paste it' }, F), btn('Sign in', 'Button/Sign in'))) },
        S('Now', null, [sec('What do you need now?'), V({ w: 'F', g: 12 }, ...need()), leave()], { tab: 'Now', top: hero('1 h 40', 'Free until Programming 1'), p: [16, 16, 8, 16], g: 12 }),
        S('Now – Loading', null, [sec('What do you need now?'), V({ w: 'F', g: 12 }, H({ w: 'F', g: 12 }, U('Skeleton', 'Tile'), U('Skeleton', 'Tile')), H({ w: 'F', g: 12 }, U('Skeleton', 'Tile'), U('Skeleton', 'Tile')))], { tab: 'Now', top: hero('1 h 40', 'Free until Programming 1'), p: [16, 16, 8, 16], g: 12 }),
        S('My day', ['Root', 'Monday'], [day('Past', '11:00', '11:50', 'Calculus 1', 'Room 403 · ended'), day('Gap', '11:50', '13:30', '1 h 40 free', '6 quiet rooms, 2 events', 'Day/Gap'), day('Moved', '13:30', '14:20', 'Programming 1', 'Room 304 instead of 204', 'Day/Class'), day('Class', '14:30', '15:20', 'Academic English', 'Room 202, floor 2')], { tab: 'Now', g: 8 }),
        { n: 'Free rooms', node: V({ n: 'Free rooms', w: 360, h: 800, bg: 'bg/page', scr: 1 }, roomsTop({ q: 1, sel: '402' }), V({ n: 'Content', w: 'F', h: 'F', p: 16, g: 12 }, H({ w: 'F', al: 'C', g: 12 }, V(F, T('402', 'display'), T('Free until 13:20 · 4 min', 'body', 'text/primary', F)), U('Tag', 'Free now')), btn('Open room 402', 'Button/Room')), U('TabBar', 'Rooms', {}, { n: 'TabBar' })) },
        { n: 'Free rooms – None', node: V({ n: 'Free rooms – None', w: 360, h: 800, bg: 'bg/page', scr: 1 }, roomsTop({ q: 1, f: 1, all: 'Busy' }), V({ n: 'Content', w: 'F', h: 'F', p: 16, g: 8 }, T('No lit windows right now', 'heading', 'text/primary', F), T('Coworking 429 has 12 free seats.', 'body', 'text/primary', F), btn('Go to coworking', 'Button/Coworking')), U('TabBar', 'Rooms', {}, { n: 'TabBar' })) },
        S('Room', ['Back', 'Room 402'], [V({ w: 'F', p: 20, g: 4, r: 24, bg: 'bg/marker', n: 'Free until' }, T('Free until', 'strong', 'text/on-marker'), T('13:20', 'hero', 'text/on-marker')), card(fact('volume-x', 'Quiet, 12 people inside', '30 seats, checked in by QR'), fact('accessibility', 'Step-free', 'Elevator, then 10 m to the left'), fact('plug', 'Sockets at every second seat', 'Window side')), btn('Check in at the door', 'Button/Check in'), btn('It is not free', 'Button/Report', 'Secondary')]),
        roomScan('Scan the door'), roomScan('Scan – Wrong room', 1),
        { n: 'Checked in', node: V({ n: 'Checked in', w: 360, h: 800, bg: 'bg/page', scr: 1 }, V({ n: 'Sky', w: 'F', bg: 'bg/sky' }, skyBar('You are in 402'), V({ w: 'F', p: [0, 16], g: 12 }, building({ me: '402', floors: FL.slice(0, 2) }))), V({ n: 'Content', w: 'F', h: 'F', p: [20, 16, 8, 16], g: 12 }, T('Leave in', 'strong'), T('1 h 18', 'hero'), T('We remind you at 13:17. Programming 1 is in room 304, one floor down.', 'body', 'text/primary', F), btn('Free my seat', 'Button/Leave'), T('+5 points when you check out', 'label', 'text/secondary', { w: 'F', ct: 1 })), U('TabBar', 'Rooms', {}, { n: 'TabBar' })) },
        S('Events', ['Root', 'Events'], [chips(['Fits my gap', 'On'], ['This week']), ev('Tech', 1, 'CTF for beginners', '12:10–13:10 · Coworking 429', 'Event/CTF'), ev('Games', 1, 'Board games', '12:00–13:00 · Hall, floor 1', 'Event/Games')], { tab: 'Events', g: 12 }),
        evd(0), evd(1),
        S('Signed up', null, [V({ w: 'F', g: 8 }, H({ w: 56, h: 56, al: 'C', ju: 'C', r: 999, bg: 'bg/success' }, I('check', 'text/success')), T('Your seat is saved', 'display', 'text/primary', F)), V({ w: 'F', p: 20, g: 16, r: 24, bg: 'bg/marker', al: 'C', n: 'Ticket' }, T('CTF for beginners', 'heading', 'text/on-marker'), qr(152), T('Today, 12:10 · Coworking 429', 'strong', 'text/on-marker')), T('+20 points after you scan in at the door.', 'body', 'text/primary', F), btn('Back to my day', 'Button/Home'), btn('Give the seat back', 'Button/Cancel', 'Quiet')], { p: [48, 16, 16, 16] }),
        S('Teachers', ['Root', 'Teachers'], [chat('Open', 'Calculus 1', 'Mon–Fri until 18:00', 'Chat/Calculus', 'New answer'), chat('Waiting', 'Programming 1', 'Tue, Thu until 17:00', 'Chat/Programming'), chat('Answered', 'Academic English', 'Mon–Wed until 16:00', 'Chat/English'), U('Banner', 'Info', { Text: 'Teachers do not get messages at night. Yours is sent in the morning.' }, F), btn('New question', 'Button/New')], { tab: 'Chat', g: 12 }),
        S('Teachers – Empty', ['Root', 'Teachers'], [T('Ask your first question', 'title', 'text/primary', { w: 'F', ct: 1 }), T('You see when the teacher usually answers, so you do not have to guess.', 'body', 'text/primary', { w: 'F', ct: 1 }), btn('New question', 'Button/New')], { tab: 'Chat', ju: 'C' }),
        ask(0), ask(1),
        S('Conversation', ['Back', 'Calculus 1'], [U('Bubble', 'You', { Text: 'Task 14: why is the limit 2, not 0?' }, F), U('Bubble', 'Teacher', { Text: 'Divide both parts by x first. Bring your notes, we look at step 2 together.' }, F), card(T('Meet in your gap?', 'heading'), chips(['Today 12:30', 'On'], ['Wed 11:00']), btn('Book 12:30', 'Button/Book')), btn('Write a reply', 'Button/Reply', 'Secondary')]),
        S('Meeting booked', null, [V({ w: 'F', g: 8 }, H({ w: 56, h: 56, al: 'C', ju: 'C', r: 999, bg: 'bg/success' }, I('check', 'text/success')), T('See you at 12:30', 'display', 'text/primary', F)), card(fact('message-circle', 'Calculus 1 teacher', 'Task 14'), fact('map-pin', 'Room 403, floor 4', 'Step-free from the elevator'), fact('timer', '15 minutes', 'Ends 37 min before you leave')), btn('Back to my day', 'Button/Home'), btn('Change the time', 'Button/Change', 'Quiet')], { p: [48, 16, 16, 16], g: 24 }),
        { n: 'Pass', node: V({ n: 'Pass', w: 360, h: 800, bg: 'bg/night', scr: 1 }, H({ n: 'AppBar', w: 'F', h: 64, p: [0, 16, 0, 4], al: 'C', g: 4 }, H({ w: 48, h: 48, al: 'C', ju: 'C', n: 'Back' }, I('chevron-left', 'text/on-night')), T('Entry pass', 'title', 'text/on-night', F)), V({ n: 'Content', w: 'F', h: 'F', p: [16, 16], g: 16 }, V({ w: 'F', p: 24, g: 16, r: 24, al: 'C', bg: 'bg/marker', n: 'Pass card' }, qr(232), T('Aruzhan', 'title', 'text/on-marker'), T('Student · first year', 'body', 'text/on-marker')), H({ w: 'F', g: 12, al: 'C' }, I('timer', 'text/on-night'), T('New code in 24 seconds', 'strong', 'text/on-night', F)), H({ w: 'F', g: 12, al: 'C' }, I('wifi-off', 'text/on-night'), T('Works without internet for 24 hours', 'strong', 'text/on-night', F)), H({ w: 'F', g: 12, al: 'C' }, I('hand', 'text/on-night'), T('Gate does not open? Show this screen to security.', 'strong', 'text/on-night', F)))) },
        S('Points', ['Back', 'Points'], [V({ w: 'F', p: 20, g: 4, r: 24, bg: 'tint/lilac' }, T('This semester', 'strong'), T('140', 'hero'), T('60 more: one free print of 50 pages', 'body', 'text/primary', F)), V({ w: 'F', g: 8 }, sec('Ranking, nicknames only'), U('RankRow', 'Default', { Place: '1', Name: 'night_owl', Points: '210' }, F), U('RankRow', 'Default', { Place: '2', Name: 'baursak', Points: '165' }, F), U('RankRow', 'You', { Place: '3', Name: 'You: tereze', Points: '140' }, F)), U('Switch', 'On', { Label: 'Show me in the ranking', Hint: 'Nickname only. No grades' }, { w: 'F', n: 'Switch/Rank' }), T('Points: check out of a room 5, visit an event 20, help in a study group 15.', 'caption', 'text/primary', F)], { g: 16 }),
        S('Me', ['Root', 'Aruzhan'], [U('LinkRow', 'Default', { Icon: 'trophy', Title: 'Points: 140', Meta: 'Place 3 in the ranking' }, { w: 'F', n: 'Row/Points' }), U('Switch', 'On', { Label: 'Larger text', Hint: 'Up to 200%' }, { w: 'F', n: 'Switch/Text' }), U('Switch', 'Off', { Label: 'Dark theme', Hint: 'Same contrast' }, { w: 'F', n: 'Switch/Dark' }), U('Switch', 'Off', { Label: 'Reduce motion', Hint: 'Screens change without movement' }, { w: 'F', n: 'Switch/Motion' }), U('Switch', 'On', { Label: 'Only step-free places', Hint: 'Elevator and ramps' }, { w: 'F', n: 'Switch/Route' }), chips(['Қазақша'], ['Русский'], ['English', 'On']), btn('Sign out', 'Button/Sign out', 'Quiet')], { tab: 'Me', g: 12 }),
    ];
    const web = (n, w, z, a, ti, body) => ({ n, node: H({ n, w, h: 800, bg: 'bg/page', scr: 1 }, U('SideNav', z + '/' + a, {}, { n: 'SideNav' }), V({ n: 'Content', w: 'F', h: 'F', p: z == 'Rail' ? 24 : 32, g: 20 }, ...(ti ? [T(ti, 'display', 'text/primary', F)] : []), ...body)) });
    const WH = w => V({ n: 'Hero', w: 'F', h: 240, r: 24, scr: 1, bg: 'bg/sky', p: 24, g: 4, bgsvg: sg(w, 240, `<circle cx="${w - 150}" cy="140" r="84" fill="{bg/marker}"/><path d="M0 200C${w * .2} 150 ${w * .35} 190 ${w * .5} 186C${w * .7} 150 ${w * .85} 160 ${w} 190V240H0Z" fill="{art/hill}"/><path d="M0 226C${w * .3} 196 ${w * .6} 226 ${w} 212V240H0Z" fill="{art/deep}"/>`) }, T('Free until Programming 1', 'strong', 'text/on-sky'), T('1 h 40', 'hero', 'text/on-sky'), T('Leave at 13:22 for room 304', 'strong', 'text/on-sky'));
    const wide = () => H({ w: 'F', g: 12 }, ...[['Lilac', 'volume-x', 'Quiet place', '6 rooms free'], ['Coral', 'users', 'Work together', '3 rooms'], ['Pink', 'ticket', 'Something to do', '2 events fit'], ['Amber', 'message-circle', 'Ask a teacher', '1 answer waiting']].map(a => (Object.assign(Object.assign({}, cho(...a, 'Need/' + a[2])), { w: 'F', h: 144 }))));
    const dayL = () => V({ w: 'F', g: 8 }, sec('Monday'), day('Gap', '11:50', '13:30', '1 h 40 free', '6 quiet rooms, 2 events'), day('Moved', '13:30', '14:20', 'Programming 1', 'Room 304 instead of 204'));
    const room = () => card(T('402', 'display'), fact('clock', 'Free until 13:20', '4 min away'), fact('volume-x', 'Quiet, 12 people inside', '30 seats'), fact('accessibility', 'Step-free', 'Elevator, 10 m to the left'), btn('I am going there', 'Button/Go'));
    const WEB = [
        web('Now – 768', 768, 'Rail', 'Now', null, [WH(624), sec('What do you need now?'), wide(), H({ w: 'F', g: 16 }, dayL())]),
        web('Now – 1280', 1280, 'Wide', 'Now', null, [WH(976), H({ w: 'F', g: 24 }, V({ w: 600, g: 12 }, sec('What do you need now?'), ...need().map(r => (Object.assign(Object.assign({}, r), { c: r.c.map(c => (Object.assign(Object.assign({}, c), { w: 'F' }))) })))), dayL())]),
        web('Free rooms – 768', 768, 'Rail', 'Rooms', 'Free now', [chips(['Quiet', 'On'], ['Group'], ['Step-free']), H({ w: 'F', g: 16 }, V({ p: [16, 12, 0, 12], r: 24, bg: 'bg/sky', scr: 1 }, building({ sel: '402' })), V(F, Object.assign(Object.assign({}, room()), { p: 16 })))]),
        web('Free rooms – 1280', 1280, 'Wide', 'Rooms', 'Free now', [chips(['Quiet', 'On'], ['Group'], ['Step-free']), H({ w: 'F', g: 24 }, V({ p: [16, 16, 0, 16], r: 24, bg: 'bg/sky', scr: 1 }, building({ sel: '402' })), V(F, room()), V({ w: 240, g: 8 }, sec('Also free'), ...[['302', 'Until 13:30'], ['201', 'Until 14:10'], ['203', 'Until 13:00']].map(([a, b]) => U('LinkRow', 'Default', { Icon: 'building-2', Title: a, Meta: b }, F))))])
    ];
    return { SC, WEB };
})();
const WIRES = (() => {
    const g = 'border/control', m = 'text/secondary', box = (o, ...c) => H(Object.assign({ w: 'F', p: 12, g: 8, al: 'C', r: 4, s: g, sw: 1 }, o), ...c);
    const wb = { h: t => T(t, 'heading', 'text/primary', { w: 'F' }), t: t => T(t, 'caption', m, { w: 'F' }), b: t => H({ w: 'F', h: 48, al: 'C', ju: 'C', r: 4, bg: 'border/control' }, T(t, 'strong', 'text/on-primary')), s: t => H({ w: 'F', h: 48, al: 'C', ju: 'C', r: 4, s: g, sw: 1 }, T(t, 'strong')),
        f: t => V({ w: 'F', g: 4 }, T(t, 'label'), H({ w: 'F', h: 48, s: g, sw: 1, r: 4 })), c: t => { const [a, b] = t.split('|'); return V({ w: 'F', p: 12, g: 4, r: 4, s: g, sw: 1 }, T(a, 'strong', 'text/primary', { w: 'F' }), T(b || '', 'caption', m, { w: 'F' })); }, n: t => { const [a, b] = t.split('|'); return V({ w: 'F', p: 12, g: 4, r: 4, s: 'text/primary', sw: 3 }, T(a, 'strong', 'text/primary', { w: 'F' }), T(b || '', 'caption', m, { w: 'F' })); },
        k: t => H({ g: 8 }, ...t.split('|').map(x => H({ h: 44, p: [0, 12], al: 'C', r: 999, s: g, sw: 1 }, T(x, 'label')))), i: t => H({ w: 'F', h: 160, al: 'C', ju: 'C', bg: 'bg/subtle', r: 4 }, T(t, 'caption', m)), o: t => box({ h: 48 }, H({ w: 20, h: 20, r: 999, s: g, sw: 2 }), T(t, 'body', 'text/primary', { w: 'F' })), l: n => V({ w: 'F', g: 8 }, ...Array.from({ length: +n }, (_, i) => H({ w: i % 2 ? 200 : 300, h: 12, bg: 'bg/disabled', r: 4 }))), x: t => box({ s: 'text/primary', sw: 2, bg: 'bg/subtle' }, T('!', 'heading'), T(t, 'label', 'text/primary', { w: 'F' })) };
    const TABS = ['Now', 'Rooms', 'Events', 'Chat', 'Me'];
    wb.g = t => V({ w: 'F', g: 4 }, ...t.split('/').map(r => H({ w: 'F', g: 4 }, ...r.split(',').map(x => H({ w: 'F', h: 44, al: 'C', ju: 'C', r: 4, bg: x[0] == '*' ? 'text/primary' : null, s: g, sw: 1 }, T(x.replace('*', ''), 'label', x[0] == '*' ? 'text/on-primary' : m))))));
    wb.q = t => H({ w: 'F', h: 190, al: 'C', ju: 'C', bg: 'bg/subtle', r: 4 }, H({ w: 130, h: 130, al: 'C', ju: 'C', s: 'text/primary', sw: 3 }, T(t, 'label')));
    const W = (n, ti, tab, ...a) => ({ n, node: V({ n, w: 360, h: 720, bg: 'bg/surface', scr: 1 }, H({ w: 'F', h: 56, p: [0, 16], al: 'C', s: g, sw: 1 }, T((tab == null ? '‹  ' : '') + ti, 'heading')), V({ w: 'F', h: 'F', p: 16, g: 12 }, ...a.map(s => wb[s[0]](s.slice(2)))), tab != null ? H({ w: 'F', h: 56, al: 'C', s: g, sw: 1 }, ...TABS.map((t, i) => V({ w: 'F', al: 'C' }, T(t, i == tab ? 'label' : 'caption', i == tab ? 'text/primary' : m)))) : null) });
    const WF = [W('W1 Now', 'Arada', 0, 'n:FREE FOR 1 h 40|until Programming 1', 'h:What do you need now?', 'g:Quiet,Together/Event,Teacher', 'c:Leave at 13:22|Room 304'),
        W('W2 My day', 'Monday', 0, 'c:11:00 Calculus 1|ended', 'n:11:50 GAP 1 h 40|rooms, events', 'c:13:30 Programming 1|room changed', 'c:14:30 Academic English|Room 202'),
        W('W3 Free rooms', 'Free now', 1, 'k:Quiet|Group|Step-free', 't:Dark = free, number = room, time = until', 'g:401,*402,403,*404/301,*302,303,304/*201,202,*203,204/101,102,*103,104', 'c:402|Free until 13:20, 4 min', 'b:Open room'),
        W('W4 Room', 'Room 402', null, 'n:FREE UNTIL 13:20|then a class starts', 'c:Quiet|12 of 30 seats', 'c:Step-free|Elevator, 10 m', 'b:Check in at the door', 's:It is not free'),
        W('W5 Scan', 'Check in', null, 'q:QR', 't:Point at the code next to the door', 's:Type the room number'),
        W('W6 Event', 'Event', null, 'i:Poster', 'x:Fits your gap', 'c:12:10–13:10|ends before you leave', 'c:Coworking 429|5 min walk', 'b:Sign up'),
        W('W7 New question', 'Question', null, 't:What is it about?', 'o:A task I am stuck on', 'o:I will be late', 'o:I want to meet', 'f:Your question', 't:Usually answers until 18:00', 'b:Send'),
        W('W8 Pass', 'Entry pass', null, 'q:QR', 'h:Name, first year', 't:New code every 30 seconds', 't:Works without internet'),
        W('W9 State: empty', 'Free now', 1, 'k:Quiet|Step-free', 'g:401,402,403,404/301,302,303,304/201,202,203,204', 'h:No free rooms right now', 't:Coworking has 12 seats', 'b:Go to coworking'),
        W('W10 State: error', 'Check in', null, 'q:QR', 'x:This code belongs to room 404', 'b:Scan again', 's:Type the room number'),
        W('W11 State: loading', 'Arada', 0, 'n:FREE FOR 1 h 40|until Programming 1', 'l:3', 'l:4', 't:The time is shown first, the rest loads'),
        W('W12 State: full event', 'Event', null, 'x:The last seat was just taken', 'i:Poster', 'c:12:10–13:10|Coworking 429', 'b:Join the waiting list', 's:Show other events')];
    return WF;
})();
const DG = (() => {
    const K = { ink: '#17153B', mut: '#544F7A', line: '#6F6A92', pri: '#17153B', soft: '#E4E0F5', sub: '#E4E0F5', wh: '#FFFFFF', mk: '#FFC94A', er: '#A3211A', erb: '#FCE1DE', ok: '#0E5B36', pg: '#F2F0FA', lk: '#4A2FBD' };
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
    const tx = (x, y, t, o = {}) => `<text x="${x}" y="${y}" font-family="Golos Text" font-size="${o.f || 13}" font-weight="${o.b || 400}" fill="${o.c || K.ink}" text-anchor="${o.a || 'start'}">${es(t)}</text>`;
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
                b += `<path d="M${x} ${y - 24}L${x + 24} ${y}L${x} ${y + 24}L${x - 24} ${y}Z" fill="${K.mk}" stroke="${K.ink}" stroke-width="1.5"/><path d="M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}" stroke="${K.ink}" stroke-width="2.5" fill="none"/>` + mid(x, y + (id == 'g3' ? -38 : 40), 140, t, { f: 14, b: 500 });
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
        let b = ttl('UML Use Case – Arada', '15 use cases. Include points to the included case, extend points to the base case. Sign in is a precondition of the others.');
        b += rc(250, 96, 900, 750, { r: 0, fill: K.pg, s: K.ink }) + tx(1130, 122, 'Arada', { a: 'end', b: 700, f: 18 });
        const U = { a1: [390, 150, 'Sign in'], a2: [390, 235, 'See the gap'], b2: [700, 235, 'Load the timetable'], a3: [390, 320, 'Find a free room'], b3: [700, 320, 'Show only step-free places'], a4: [390, 405, 'Check in to a room'], b4: [700, 405, 'Scan a QR code'], c4: [1010, 405, 'Report a busy room'], a5: [390, 490, 'Enter the university'], a6: [390, 575, 'Sign up for an event'], b6: [700, 575, 'Join the waiting list'], c6: [1010, 575, 'Publish an event'], a7: [390, 660, 'Ask a teacher'], b7: [700, 660, 'Book a meeting'], a8: [390, 765, 'Join the ranking'] };
        const X = 104, actor = (x, y, n) => `<circle cx="${x}" cy="${y - 34}" r="11" fill="${K.wh}" stroke="${K.ink}" stroke-width="2"/><path d="M${x} ${y - 23}V${y + 8}M${x - 20} ${y - 10}H${x + 20}M${x} ${y + 8}L${x - 16} ${y + 32}M${x} ${y + 8}L${x + 16} ${y + 32}" stroke="${K.ink}" stroke-width="2" fill="none"/>` + mid(x, y + 58, 190, n, { b: 600, f: 15 });
        for (const u of ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'])
            b += line([[130, 450], [U[u][0] - X, U[u][1]]], { no: 1, c: K.line });
        b += line([[1260, 235], [700 + X, 235]], { no: 1, c: K.line }) + line([[1260, 490], [390 + X, 490]], { no: 1, c: K.line }) + line([[1262, 635], [1010 + X - 6, 588]], { no: 1, c: K.line }) + line([[1260, 775], [700 + X - 12, 677]], { no: 1, c: K.line }) + line([[1260, 775], [390 + X - 12, 680]], { no: 1, c: K.line });
        for (const [a, c, t] of [['a2', 'b2', 'include'], ['a4', 'b4', 'include'], ['b3', 'a3', 'extend'], ['b6', 'a6', 'extend'], ['b7', 'a7', 'extend']]) {
            const A = U[a], C = U[c], k = C[0] > A[0] ? 1 : -1;
            b += line([[A[0] + k * X, A[1]], [C[0] - k * X, C[1]]], { d: 1, open: 1, t: '«' + t + '»', c: K.lk, bg: K.pg });
        }
        b += line([[1010, 371], [1010, 362], [390, 362], [390, 371]], { d: 1, open: 1, t: '«extend»', at: [850, 362], c: K.lk, bg: K.pg });
        for (const k in U) {
            const [x, y, t] = U[k];
            b += `<ellipse cx="${x}" cy="${y}" rx="${X}" ry="34" fill="${K.wh}" stroke="${K.ink}" stroke-width="1.5"/>` + mid(x, y, 164, t, { f: 15 });
        }
        return svg(w, h, b + actor(100, 450, 'First-year|student') + actor(1290, 235, 'Platonus|(external system)') + actor(1290, 495, 'Entry gate|(external system)') + actor(1290, 640, 'Event|organizer') + actor(1290, 785, 'Teacher'));
    })();
    D.bpmn = (() => {
        const w = 1720, h = 720;
        let b = ttl('BPMN – Use a free room between two classes', 'One pool, three lanes, three exclusive gateways, two end events.');
        b += rc(40, 96, 1640, 600, { r: 0, s: K.ink }) + rc(40, 96, 36, 600, { r: 0, s: K.ink, fill: K.sub }) + `<g transform="translate(63 396) rotate(-90)">${tx(0, 0, 'Free room', { a: 'middle', b: 600 })}</g>`;
        [['Student', 96, 200], ['Arada (system)', 296, 200], ['Timetable office', 496, 200]].forEach(([t, y, hh]) => { b += rc(76, y, 1604, hh, { r: 0, fill: 'none', s: K.ink }) + rc(76, y, 32, hh, { r: 0, s: K.ink, fill: K.pg }) + `<g transform="translate(97 ${y + hh / 2}) rotate(-90)">${tx(0, 0, t, { a: 'middle', b: 500 })}</g>`; });
        const S = 196, Y = 396, R = 596;
        b += graph([['s', 'start', 150, S, 'Class|ends'], ['a', 'task', 262, S, 'Open the app'], ['b', 'task', 262, Y, 'Find the gap'], ['t', 'task', 262, R, 'Publish the timetable and changes'], ['g1', 'gate', 420, Y, 'Any free room?'], ['c', 'task', 420, S, 'Go to coworking'], ['e1', 'end', 420 + 130, S, 'Seat|found'], ['d', 'task', 600, Y, 'Show free rooms'], ['f', 'task', 700, S, 'Choose a room'], ['g', 'task', 860, S, 'Scan the code at the door'], ['g2', 'gate', 860, Y, 'Right room?'], ['x', 'task', 1020, S, 'Read the hint, scan again'], ['h', 'task', 1040, Y, 'Mark one seat as taken'], ['i', 'task', 1200, S, 'Study'], ['j', 'task', 1200, Y, 'Remind when to leave'], ['g3', 'gate', 1360, S, 'Checked out?'], ['k', 'task', 1520, Y, 'Free the seat, add 5 points'], ['m', 'task', 1360, Y, 'Free the seat automatically'], ['e2', 'end', 1620, S, 'In class|on time']], [['s.r', 'a.l'], ['a.b', 'b.t'], ['t.t', 'b.b'], ['b.r', 'g1.l'], ['g1.t', 'c.b', { t: 'No', at: [420, 310] }], ['c.r', 'e1.l'], ['g1.r', 'd.l', { t: 'Yes', at: [482, 384] }], ['d.t', 'f.b', { v: [[600, 296], [700, 296]] }], ['f.r', 'g.l'], ['g.b', 'g2.t'], ['g2.r', 'h.l', { t: 'Yes', at: [924, 384] }], ['g2.l', 'x.b', { v: [[800, 396], [800, 300], [1020, 300]], t: 'No', at: [800, 340] }], ['x.t', 'g.t', { v: [[1020, 136], [860, 136]] }], ['h.r', 'i.l', { v: [[1120, 396], [1120, 196]] }], ['i.b', 'j.t'], ['j.r', 'g3.l', { v: [[1280, 396], [1280, 196]] }], ['g3.b', 'm.t', { t: 'No', at: [1360, 310] }], ['g3.r', 'k.t', { v: [[1520, 196]], t: 'Yes', at: [1420, 184] }], ['k.r', 'e2.r', { v: [[1655, 396], [1655, 196]] }], ['m.b', 'e2.l', { v: [[1360, 460], [1440, 460], [1440, 270], [1575, 270], [1575, 196]] }]]);
        return svg(w, h, b);
    })();
    D.sitemap = (() => {
        const w = 1500, h = 520;
        let b = ttl('Sitemap', 'Five sections, three levels at most. Numbers match the screen names in Figma.');
        const bx = (x, y, t, o) => rc(x - 100, y - 22, 200, 44, o) + mid(x, y, 190, t, { f: 16, b: o && o.b, c: o && o.c });
        b += line([[750, 130], [750, 164]], { no: 1 });
        b += bx(750, 120, '01 Sign in', { fill: K.wh }) + line([[850, 120], [1008, 120]], { no: 1, c: K.line, d: 1 }) + bx(1110, 120, '21 Entry pass (QR)', { fill: K.mk, b: 600 });
        b += line([[170, 164], [1330, 164]], { no: 1 });
        const C = [['02 Now', ['04 My day', '05 Free rooms', '11 Events', '15 Teachers']], ['05 Free rooms', ['07 Room', '08 Scan the door', '10 Checked in', '06 No free rooms']], ['11 Events', ['12 Event', '13 Event is full', '14 Signed up']], ['15 Teachers', ['17 New question', '19 Conversation', '20 Meeting booked', '16 First question']], ['23 Me', ['22 Points, ranking', 'Text, theme, motion', 'Step-free by default', 'Language: KZ, RU, EN']]];
        C.forEach(([t, L], i) => { const x = 170 + i * 290; b += line([[x, 164], [x, 190]], { no: 1 }) + bx(x, 212, t, { fill: K.pri, s: K.pri, c: K.wh, b: 600 }); L.forEach((l, j) => { const y = 270 + j * 50; b += line([[x - 80, j ? y - 50 : 234], [x - 80, y], [x - 66, y]], { no: 1, c: K.line }) + rc(x - 66, y - 19, 176, 38, { s: K.line }) + mid(x + 22, y, 172, l, { f: 15 }); }); });
        return svg(w, h, b);
    })();
    D.flows = (() => {
        const w = 1500, h = 960;
        let b = ttl('User flows – 3 key tasks', 'White = screen, yellow = decision, red = error or alternative path.');
        const lab = (y, t) => tx(40, y, t, { b: 600, f: 16 });
        b += lab(112, 'Flow 1. Find a free room and check in');
        b += graph([['a', 'term', 98, 170, '02 Now'], ['b', 'screen', 260, 170, '05 Free rooms'], ['d1', 'dec', 420, 170, 'Any lit window?'], ['h', 'err', 420, 290, '06 None: coworking offered'], ['c', 'screen', 590, 170, '07 Room 402'], ['d2', 'dec', 750, 170, 'Really free?'], ['x', 'err', 750, 290, 'Report, back to the building'], ['r', 'screen', 920, 170, '08 Scan the door'], ['d3', 'dec', 1080, 170, 'Right code?'], ['y', 'err', 1080, 290, '09 Wrong room, scan again'], ['s', 'screen', 1250, 170, '10 Checked in'], ['z', 'term', 1420, 170, 'Leave 13:22']], [['a.r', 'b.l'], ['b.r', 'd1.l'], ['d1.r', 'c.l', { t: 'Yes' }], ['d1.b', 'h.t', { t: 'No' }], ['c.r', 'd2.l'], ['d2.r', 'r.l', { t: 'Yes' }], ['d2.b', 'x.t', { t: 'No' }], ['x.b', 'b.b', { v: [[750, 345], [260, 345]] }], ['r.r', 'd3.l'], ['d3.r', 's.l', { t: 'Yes' }], ['d3.b', 'y.t', { t: 'No' }], ['y.l', 'r.b'], ['s.r', 'z.l']]);
        b += lab(412, 'Flow 2. Join an event that fits the gap');
        b += graph([['a', 'term', 98, 470, '02 Now'], ['b', 'screen', 260, 470, '11 Events'], ['d', 'dec', 420, 470, 'Fits the gap?'], ['x', 'err', 420, 590, 'Tag: overlaps a class'], ['c', 'screen', 590, 470, '12 Event'], ['e', 'dec', 750, 470, 'Seats left?'], ['y', 'err', 750, 590, '13 Full: waiting list'], ['s', 'screen', 920, 470, '14 Seat saved, QR ticket'], ['g', 'dec', 1090, 470, 'Still coming?'], ['k', 'screen', 1090, 590, 'Give the seat back'], ['z', 'term', 1270, 470, 'At the door']], [['a.r', 'b.l'], ['b.r', 'd.l'], ['d.r', 'c.l', { t: 'Yes' }], ['d.b', 'x.t', { t: 'No' }], ['x.r', 'c.b'], ['c.r', 'e.l'], ['e.r', 's.l', { t: 'Yes' }], ['e.b', 'y.t', { t: 'No' }], ['y.b', 'b.b', { v: [[750, 645], [260, 645]] }], ['s.r', 'g.l'], ['g.r', 'z.l', { t: 'Yes' }], ['g.b', 'k.t', { t: 'No' }]]);
        b += lab(712, 'Flow 3. Ask a teacher and meet');
        b += graph([['a', 'term', 98, 770, '02 Now'], ['b', 'screen', 260, 770, '15 Teachers'], ['c', 'screen', 430, 770, '17 New question'], ['d', 'dec', 600, 770, 'Question written?'], ['x', 'err', 600, 890, '18 Error: example shown'], ['s', 'screen', 780, 770, '19 Conversation'], ['e', 'dec', 950, 770, 'Need to meet?'], ['k', 'screen', 950, 890, 'Write a reply'], ['m', 'screen', 1120, 770, '20 Meeting booked'], ['z', 'term', 1290, 770, '04 My day']], [['a.r', 'b.l'], ['b.r', 'c.l'], ['c.r', 'd.l'], ['d.r', 's.l', { t: 'Yes' }], ['d.b', 'x.t', { t: 'No' }], ['x.l', 'c.b'], ['s.r', 'e.l'], ['e.r', 'm.l', { t: 'Yes' }], ['e.b', 'k.t', { t: 'No' }], ['k.l', 's.b'], ['m.r', 'z.l']]);
        return svg(w, h, b);
    })();
    D.cjm = (() => {
        const w = 1500, h = 850, X = 170, cw = 258, L = 150;
        let b = ttl('Customer Journey Map – today, without Arada', 'Persona: Aruzhan. Scenario: Monday, a gap from 11:50 to 13:30 between two classes. Items marked H are hypotheses to confirm in interviews.');
        const st = ['1 Class ends', '2 Look for a place', '3 Settle down', '4 Use the time', '5 Next class'];
        const rows = [['Actions', 72, ['Checks the timetable, sees 1 h 40 free', 'Walks the floors, opens doors', 'Sits in the corridor or a café', 'Scrolls the phone, opens the notes late', 'Checks the chat, runs to the room']], ['Touchpoints', 72, ['Platonus, group chat', 'Doors, corridors', 'Corridor, café, coworking', 'Phone, messenger', 'Group chat, room door']], ['Thoughts (H)', 72, ['“Going home makes no sense”', '“Is someone in there?”', '“No socket, and it is loud”', '“I will ask the teacher later”', '“Which room? It changed?”']], ['Emotion (H)', 120, null], ['Pain points', 72, ['The gap is visible, the options are not', 'No public list of free rooms was found', 'Loud place, no socket (H)', 'Learns about events afterwards (H)', 'Room change found too late (H)']], ['Opportunities', 72, ['Show the gap as time to use', 'Building with lit windows', 'Filters: quiet, group, step-free', 'Events and teachers that fit the gap', 'Reminder with the time to leave']]];
        st.forEach((s, i) => { b += rc(X + i * (cw + 4), 92, cw, 40, { fill: K.pri, s: K.pri, r: 4 }) + mid(X + i * (cw + 4) + cw / 2, 112, cw, s, { b: 600, c: K.wh, f: 16 }); });
        let y = 138;
        for (const [t, hh, c] of rows) {
            b += par(40, y + 10, L - 20, t, { b: 600, f: 15 });
            const op = t == 'Opportunities', pp = t == 'Pain points';
            if (c)
                c.forEach((s, i) => { b += rc(X + i * (cw + 4), y, cw, hh, { r: 4, fill: op ? '#FFEDBF' : pp ? K.erb : K.pg, s: K.sub, sw: 1 }) + par(X + i * (cw + 4) + 12, y + 10, cw - 20, s, { f: 15 }); });
            else {
                b += rc(X, y, 5 * cw + 16, hh, { r: 4, fill: K.wh, s: K.sub, sw: 1 }) + line([[X, y + 60], [X + 5 * cw + 16, y + 60]], { no: 1, c: '#CFC9E8', d: 1 });
                const v = [42, 98, 88, 74, 102], n = ['Relieved', 'Annoyed', 'Tired', 'Bored', 'Stressed'];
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
const DOCS = (() => {
    const F = { w: 'F' }, P = (t, c) => T(t, 'body', c || 'text/primary', F), HD = t => T(t, 'heading', 'text/primary', F);
    const cd = (w, ...c) => V({ n: 'Card', w, p: 24, g: 12, r: 16, bg: 'bg/surface' }, ...c);
    const fill = t => H({ n: 'Fill in', p: [4, 8], r: 4, bg: 'bg/marker' }, T(t, 'label', 'text/on-marker'));
    const table = (ws, rows, mh) => V({ n: 'Table', r: 8, bg: 'bg/surface', s: 'border/default', sw: 1 }, ...rows.map((r, i) => H({ n: i ? 'Row' : 'Header', bg: i ? (i % 2 ? 'bg/surface' : 'bg/page') : 'bg/subtle' }, ...r.map((c, j) => V(Object.assign({ w: ws[j], p: 12 }, (i && mh ? { h: mh } : {})), T(c || ' ', i && j ? 'label' : 'strong', 'text/primary', F))))));
    const block = (t, ...c) => V({ n: t, g: 16 }, T(t, 'title'), ...c);
    const sg2 = sg(1600, 900, `<circle cx="1240" cy="520" r="250" fill="{bg/marker}"/><path d="M0 760C260 620 480 700 760 730C1000 600 1300 610 1600 720V900H0Z" fill="{art/hill}"/><path d="M0 850C400 760 800 860 1600 800V900H0Z" fill="{art/deep}"/>`);
    const D = {};
    D.Cover = [V({ n: 'Cover', w: 1600, h: 900, p: 48, g: 24, bg: 'bg/sky', scr: 1, bgsvg: sg2 }, T('SFT6309 UX/UI Development · Final project', 'heading', 'text/on-sky'), T('Arada', 'hero', 'text/on-sky'), T('Use the time between classes', 'display', 'text/on-sky'), T('Free rooms, events, teachers, QR pass and points in one app for first-year IITU students.', 'body', 'text/on-sky'), V({ n: 'Team', g: 4 }, T('Student 1: [name] · Student 2: [name]', 'strong', 'text/on-sky'), T('6B06110 Software Engineering, year 3, semester 5 · IITU, Almaty 2026', 'body', 'text/on-sky'), T('Fonts: Unbounded, Golos Text (OFL). Icons: Lucide (ISC). Illustrations: own shapes, drawn with Claude. AI use: report, section 11.', 'body', 'text/on-sky')))];
    const per = p => cd(738, HD(p[0]), fill('Proto-persona: update after interviews'), ...['Who', 'Goal', 'Pain (H)', 'Access need', 'What this changes in the UI'].flatMap((k, i) => [T(k, 'strong'), P(p[i + 1])]));
    D.Research = [
        block('U1 Problem framing', H({ g: 24 }, cd(484, HD('Problem'), P(CT.problem)), cd(484, HD('Audience'), P(CT.users), P(CT.out, 'text/secondary')), cd(484, HD('Three key tasks'), ...CT.tasks.map((t, i) => P((i + 1) + '. ' + t)), P('The QR code connects them: entry, room, event. Points are a side function.', 'text/secondary')))),
        block('U1 Competitors', table([260, 430, 430, 380], CT.comp), T(CT.compNote, 'body', 'text/secondary', { w: 1500 })),
        block('U2 Personas', H({ g: 24 }, ...CT.pers.map(per))),
        block('Interview kit: 5 students, 15 minutes each', H({ g: 24 }, cd(738, HD('Questions'), ...CT.iq.map((q, i) => P((i + 1) + '. ' + q))), cd(738, HD('Rules'), P('Ask about the last real case, not about opinions. Do not show the design. Ask for permission to write down answers. No names in the file.'), P('Write exact words. A quote is only what the person really said.')))),
        block('Interview record', fill('Fill in: real answers only'), table([80, 560, 170, 170, 170, 170, 180], [['', 'Hypothesis', 'P1', 'P2', 'P3', 'P4', 'P5'], ...CT.hyp.map(h => [...h, '', '', '', '', ''])], 64)),
        block('Usability kit: 3+ students outside the pair', H({ g: 24 }, cd(738, HD('Tasks'), ...CT.ux.map(t => P(t[0] + '. ' + t[1]))), cd(738, HD('How'), P('Phone, prototype link, think-aloud. No help in the first 60 seconds.'), P('Success: 1 alone, 0.5 with a hint, 0 not done. Severity: 1 cosmetic, 2 minor, 3 major, 4 blocks the task.')))),
        block('Usability results', fill('Fill in: real participants only'), table([160, 160, 160, 160, 160, 700], [['Participant', 'T1', 'T2', 'T3', 'T4', 'What happened'], ...['U1', 'U2', 'U3'].map(u => [u, '', '', '', '', ''])], 56), table([80, 520, 160, 120, 620], [['', 'Finding', 'Seen by', 'Severity', 'Change: before → after'], ...['F1', 'F2', 'F3'].map(u => [u, '', '', '', ''])], 72))
    ];
    const sw = ([k, [l, d]]) => H({ n: k, g: 12, al: 'C', w: 360 }, H({ n: 'Light', w: 48, h: 48, r: 8, bg: k, s: 'border/control', sw: 1 }), V(F, T(k, 'strong'), T('Light ' + l + ' · Dark ' + d, 'caption', 'text/secondary')));
    const E = Object.entries(TK.COL), g = a => V({ g: 12 }, ...a.map(sw));
    const need = (t, ...r) => cd(738, HD(t), ...r.map(x => P(x)));
    D.Foundations = () => [
        block('Color tokens', H({ g: 24 }, g(E.slice(0, 9)), g(E.slice(9, 18)), g(E.slice(18, 26)), g(E.slice(26))), T('Yellow (bg/marker) means one thing: free now, you can use it. It always comes with a time or a word.', 'body', 'text/secondary')),
        block('Contrast, WCAG 2.2 AA', table([480, 200, 200, 200], [['Pair', 'Light', 'Dark', 'Need'], ...CON.map(o => [o.a + ' on ' + o.b, o.l.toFixed(2), o.d.toFixed(2), o.m ? o.m.toFixed(1) : 'exempt'])])),
        block('Type: Unbounded for numbers and titles, Golos Text for reading', table([180, 220, 240, 220, 560], [['Style', 'Size / line', 'Font', 'Weight', 'Use'], ...Object.entries(TK.TYPE).map(([k, t], i) => [k, t[0] + ' / ' + t[1], t[3], t[2], ['One number per screen: time or points', 'Result of a flow', 'Screen title', 'Card title', 'Default text', 'Buttons, names', 'Labels, tags', 'Second line. Never the only place for key information'][i]])]), H({ g: 24, al: 'C' }, T('1 h 40', 'hero'), T('Free now', 'display'), T('Room 402', 'title'), T('Бос аудитория: әғқңөұүһі', 'heading'), T('Қазақша, Русский, English', 'body'))),
        block('Space, radius, grid', H({ g: 24 }, cd(484, HD('Space'), H({ g: 12, al: 'C' }, ...TK.SPACE.map(s => V({ g: 4, al: 'C' }, H({ w: s, h: s, bg: 'bg/primary', n: 'space/' + s }), T('' + s, 'caption'))))), cd(484, HD('Radius'), H({ g: 12 }, ...TK.RAD.map(s => V({ g: 4, al: 'C' }, H({ w: 48, h: 48, r: s, bg: 'bg/subtle', s: 'border/control', sw: 1, n: 'radius/' + s }), T(s == 999 ? 'full' : '' + s, 'caption'))))), cd(484, HD('Grid'), P('360: 4 columns, margin 16, gutter 12'), P('768: 8 columns, margin 24, gutter 16'), P('1280: 12 columns, margin 32, gutter 24, side navigation outside the grid')))),
        block('Developer note', H({ g: 24 }, need('Tokens', 'Variable names map to CSS: bg/primary → --bg-primary, space/16 → --space-16.', 'No hex values in components. Dark theme changes the Color collection only.', 'Sizes in rem. Text boxes use min-height, so 200% text does not cut.'), need('States and motion', 'Button: 56 high, padding 20, radius 16. Default, pressed, focus, disabled, loading.', 'Focus: 3 px border/focus outside the control, only :focus-visible.', 'Push 300 ms ease-out, back 250 ms, check-in 250 ms, dissolve 200 ms. prefers-reduced-motion: 0 ms.'))),
        block('Behavior rules', H({ g: 24 }, need('Free room', 'Free = no class in the timetable and check-ins below the number of seats. A seat is released at check-out or 10 minutes before the next class in the room.', '“It is not free” sends the room to a check. After two reports the window goes off.'), need('QR pass and data', 'New code every 30 seconds. Offline: codes for 24 hours are stored after sign-in.', 'Room check-in shows only the number of people. No names, no location tracking. Ranking is off until the student turns it on.'))),
        block('Accessible names and reading order', table([320, 560, 620], [['Element', 'Accessible name, role', 'Note'], ['Window 402', '“Room 402, floor 4, free until 13:20”, button', 'List by floors for the screen reader, top to bottom'], ['Window 401', '“Room 401, busy”', 'Not a button'], ['QR pass button', '“Entry pass”, button', '48 × 48, in the top bar of every main screen'], ['Entry pass', '“Entry code, changes in 24 seconds”, image', 'The timer is not read every second'], ['1 h 40', '“1 hour 40 minutes free until Programming 1”', 'Heading level 1'], ['Poster, sky, building outline', 'Decorative, aria-hidden', 'Facts are in the text below'], ['Tag', '“Fits your gap”, text', 'Icon is decorative'], ['Input with an error', 'aria-invalid, aria-describedby → example', 'Focus moves to the field'], ['Switch', 'role switch, name from the label', 'The hint is the description'], ['Tab bar', 'nav “Main”, aria-current on the active tab', 'Order: Now, Rooms, Events, Chat, Me']]))
    ];
    D.Archive = [block('U11 Top 5 accessibility issues: before and after', T('Found in our own check of the first Arada version. Not a test with users.', 'body', 'text/secondary'), table([260, 460, 460, 200], [['Where', 'Before', 'After', 'WCAG'], ...CT.audit])),
        block('Micro-interactions', table([560, 400, 400], CT.motion)),
        block('First concept, rejected', T('Bagyt: certificates and campus services. Rejected in December 2026: all screens looked the same, and the task happens a few times a year. A gap between classes happens every week. The old file is kept separately.', 'body', 'text/primary', { w: 1100 }))];
    D.Responsive = [block('U12 What stays, what changes', table([220, 420, 420, 420], [['Part', '360', '768', '1280'], ['Navigation', 'Tab bar, 5 items', 'Side rail', 'Side navigation'], ['Grid', '4 columns', '8 columns', '12 columns'], ['Now', 'Tiles 2 × 2, day on a separate screen', '4 tiles in a row, day below', 'Tiles 2 × 2 and the day side by side'], ['Free rooms', 'Building, then the chosen room', 'Building and room side by side', 'Building, room and a list of other rooms'], ['Stays the same', 'Content, order, words', 'The free time is the largest text', 'Components, targets of 44 px and more']]))];
    return D;
})();
// Arada builder. Finishes the open file: skips every section that already exists.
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
async function fonts() { for (const [family, ss] of [['Unbounded', ['Bold', 'ExtraBold']], ['Golos Text', ['Regular', 'Medium', 'SemiBold', 'Bold']], ['Onest', ['Regular', 'SemiBold', 'Bold']]])
    for (const style of ss) {
        try {
            await figma.loadFontAsync({ family, style });
        }
        catch (e) {
            if (family !== 'Onest')
                throw Error('Font is not available: ' + family + ' ' + style);
        }
    } }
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
            v.scopes = k.startsWith('text') ? ['TEXT_FILL', 'SHAPE_FILL', 'STROKE_COLOR', 'FRAME_FILL'] : k.startsWith('border') ? ['STROKE_COLOR', 'FRAME_FILL'] : ['FRAME_FILL', 'SHAPE_FILL', 'STROKE_COLOR'];
            v.setVariableCodeSyntax('WEB', 'var(--' + k.replace('/', '-') + ')');
        }
        if (DARK)
            v.setValueForMode(DARK, HEX(COL[k][1]));
        else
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
            if (k === 'hero')
                s.letterSpacing = { unit: 'PIXELS', value: -2 };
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
    for (const q of x.findAll(z => 'fills' in z && Array.isArray(z.fills) && z.fills.length && z.fills[0].type == 'SOLID')) {
        const i = Math.round(q.fills[0].color.g * 255) - 1;
        if (m[i])
            q.fills = [paint(m[i])];
    }
    return x;
}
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
        if (typeof n.h == 'number')
            x.resize(x.width, n.h);
        if (n.n)
            x.name = n.n;
        fin(x, n);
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
    }
    if (n.bgsvg) {
        const g = SVG(n.bgsvg, 'Sky');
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
    say('Arada: ' + name);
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
const USED = ['clock', 'building-2', 'ticket', 'message-circle', 'user', 'qr-code', 'chevron-right', 'chevron-left', 'volume-x', 'users', 'accessibility', 'map-pin', 'plug', 'check', 'circle-check', 'circle-alert', 'info', 'loader', 'wifi-off', 'timer', 'trophy', 'footprints', 'hand', 'circle-dot', 'circle'];
async function components() {
    await section('Components / Icons', 'Components', async (sec) => {
        let i = 0;
        for (const k of USED) {
            const f = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#17153B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k].replace(/ fill="currentColor"/g, '') + '</svg>');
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
            const w = ['Tag', 'Chip', 'Window', 'Choice'].includes(k) ? 760 : 1104;
            set.resize(w, 100);
            set.primaryAxisSizingMode = 'FIXED';
            set.counterAxisSizingMode = 'AUTO';
            set.fills = [paint(k == 'Window' ? 'bg/night' : 'bg/page')];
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
const MAP = { '#17153B': 'text/primary', '#544F7A': 'text/secondary', '#6F6A92': 'border/control', '#E4E0F5': 'bg/subtle', '#FFFFFF': 'bg/surface', '#FFC94A': 'bg/marker', '#A3211A': 'text/error', '#FCE1DE': 'bg/error', '#0E5B36': 'text/success', '#F2F0FA': 'bg/page', '#4A2FBD': 'text/link', '#FFEDBF': 'tint/amber', '#CFC9E8': 'border/default' };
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
            n.fontName = { family: 'Golos Text', style: { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' }[wt] };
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
async function prototype(mobile) {
    const ALL = mobile.children.filter(n => n.type === 'FRAME');
    const sets = {};
    const build = (name, rm) => section(name, 'Prototype', async (sec) => {
        const F = { w: 'F' };
        const hub = await B(V({ n: '00 Start', w: 360, h: 800, bg: 'bg/page', scr: 1 }, U('AppBar', 'Root', { Title: 'Arada' }, { n: 'AppBar', w: 'F' }), V({ n: 'Content', w: 'F', h: 'F', p: [8, 16, 16, 16], g: 8 }, ...LINKS.HUB.map(([t, m, i, n]) => U('LinkRow', 'Default', { Title: t, Meta: m, Icon: i }, { n, w: 'F' })), U('Switch', rm ? 'On' : 'Off', { Label: 'Reduce motion', Hint: rm ? 'On: screens change at once' : 'Off: screens slide' }, { n: 'Switch/Motion', w: 'F' }))), sec);
        hub.x = 60;
        hub.y = 60;
        ALL.forEach((s, i) => { const c = s.clone(); sec.appendChild(c); const j = i + 1; c.x = 60 + (j % 8) * 416; c.y = 60 + Math.floor(j / 8) * 900; });
        const me = sec.children.find(c => c.name.startsWith('23'));
        if (rm) {
            const sw = me.findOne(n => n.name === 'Switch/Motion');
            const main = SETS.Switch.children.find(c => c.name === 'State=On');
            const keep = {};
            for (const k in sw.componentProperties)
                if (sw.componentProperties[k].type === 'TEXT')
                    keep[k] = sw.componentProperties[k].value;
            sw.swapComponent(main);
            sw.setProperties(keep);
        }
    });
    const A = await build('Prototype / Standard motion', false), Bm = await build('Prototype / Reduced motion', true);
    await figma.setCurrentPageAsync(PG.Prototype);
    const M = [A, Bm].map(s => { const o = {}; for (const f of s.children)
        o[f.name.slice(0, 2)] = f; return o; });
    const E = { type: 'EASE_OUT' };
    const tr = (k, rm) => rm ? null : k === 'F' ? { type: 'PUSH', direction: 'LEFT', matchLayers: false, easing: E, duration: .3 } : k === 'B' ? { type: 'PUSH', direction: 'RIGHT', matchLayers: false, easing: E, duration: .25 } : k === 'S' ? { type: 'SMART_ANIMATE', easing: { type: 'EASE_IN_AND_OUT' }, duration: .25 } : k === 'P' ? { type: 'MOVE_IN', direction: 'TOP', matchLayers: false, easing: E, duration: .3 } : { type: 'DISSOLVE', easing: E, duration: .2 };
    const go = (id, t, trigger) => [{ trigger: trigger || { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: id, navigation: 'NAVIGATE', transition: t, preserveScrollPosition: false }] }];
    const miss = [];
    let n = 0;
    const dead = [], lost = [];
    for (const si of [0, 1]) {
        const m = M[si], o = M[1 - si], rm = si === 1, g = {};
        for (const k in m)
            g[k] = [];
        const put = async (f, name, to, k, frame) => { const s = m[f].findOne(z => z.name === name); if (!s) {
            miss.push(f + ' ' + name);
            return;
        } await s.setReactionsAsync(go((frame || m[to]).id, tr(k, rm || !!frame))); g[f].push(to); n++; };
        for (const [f, name, to, k] of LINKS.W)
            await put(f, name, to, k);
        for (const f of LINKS.PASS)
            await put(f, 'Pass', '21', 'P');
        for (const f of LINKS.TABBED)
            for (const t in LINKS.TABS)
                if (LINKS.TABS[t] !== f)
                    await put(f, t, LINKS.TABS[t], 'D');
        for (const [f, to, s, k] of LINKS.DELAY) {
            await m[f].setReactionsAsync(go(m[to].id, tr(k, rm), { type: 'AFTER_TIMEOUT', timeout: s }));
            g[f].push(to);
            n++;
        }
        for (const f of ['00', '23'])
            await put(f, 'Switch/Motion', f, 'D', o[f]);
        const seen = new Set(['00']), q = ['00'];
        while (q.length)
            for (const t of g[q.shift()])
                if (!seen.has(t)) {
                    seen.add(t);
                    q.push(t);
                }
        for (const k in m) {
            if (!g[k].filter(t => t !== k).length)
                dead.push(k);
            if (!seen.has(k))
                lost.push(k);
        }
    }
    PG.Prototype.flowStartingPoints = [{ nodeId: M[0]['00'].id, name: 'Start: 3 flows' }, { nodeId: M[0]['02'].id, name: 'Flow 1: free room' }, { nodeId: M[0]['11'].id, name: 'Flow 2: event' }, { nodeId: M[0]['15'].id, name: 'Flow 3: teacher' }, { nodeId: M[1]['00'].id, name: 'Start: reduced motion' }];
    LOG.push(n + ' links, missing ' + miss.length + (miss.length ? ' (' + miss.slice(0, 6).join('; ') + ')' : '') + ', dead ends ' + dead.length + ', unreachable ' + lost.length);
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
    const wf = await section('Wireframes', 'Wireframes', s => grid(s, WIRES, 6, 416, 780), { y: 0, h: 1700 });
    const mobile = await section('Screens / Mobile 360', 'Screens', s => grid(s, SCREENS.SC, 10, 416, 900, true));
    const web = await section('Screens / Web 768 and 1280', 'Screens', async (s) => { let i = 0; for (const w of SCREENS.WEB) {
        const f = await B(w.node, s);
        f.name = w.n;
        f.x = i % 2 ? 900 : 60;
        f.y = 60 + Math.floor(i / 2) * 880;
        i++;
    } const b = await B(DOCS.Responsive[0], s); b.x = 60; b.y = 1840; });
    if (DARK)
        await section('Screens / Dark', 'Screens', async (s) => { let i = 0; for (const k of ['02', '05', '11', '15', '22', '23']) {
            const c = mobile.children.find(f => f.name.startsWith(k)).clone();
            s.appendChild(c);
            c.setExplicitVariableModeForCollection(CC, DARK);
            c.name = c.name + ' – Dark';
            c.x = 60 + i * 416;
            c.y = 60;
            i++;
        } });
    await prototype(mobile);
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
run().then(l => { figma.notify('Arada is ready. ' + l[l.length - 1], { timeout: 10000 }); figma.closePlugin(); }).catch(e => { console.error(e); figma.notify('Arada stopped: ' + (e && e.message || e), { error: true, timeout: 20000 }); figma.closePlugin(); });
