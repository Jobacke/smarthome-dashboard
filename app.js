const APP_VERSION_NUM = '1.0.5';
const APP_VERSION = `v${APP_VERSION_NUM}`;
const STORAGE_KEY = 'smarthome_dashboard_data_v1';
const THEME_KEY = 'smarthome_dashboard_theme';

const HUB_OPTIONS = [
  'Direkt Alexa',
  'SwitchBot Hub 2',
  'SwitchBot Hub Mini',
  'Sonstiges'
];

const ROOMS = [
  { id: 'unassigned', name: 'Noch zuordnen', icon: '📥', defaultHub: 'Direkt Alexa', isInbox: true },
  { id: 'wohnung', name: 'Wohnung insgesamt', icon: '🏠', defaultHub: 'Direkt Alexa' },
  { id: 'wohnzimmer', name: 'Wohnzimmer', icon: '🛋️', defaultHub: 'SwitchBot Hub 2' },
  { id: 'wohlfuehlzimmer', name: 'Wohlfühlzimmer', icon: '✨', defaultHub: 'SwitchBot Hub Mini' },
  { id: 'kueche', name: 'Küche', icon: '🍳', defaultHub: 'Direkt Alexa' },
  { id: 'bad', name: 'Bad', icon: '🛁', defaultHub: 'Direkt Alexa' },
  { id: 'schlafzimmer', name: 'Schlafzimmer', icon: '🛏️', defaultHub: 'Direkt Alexa' },
  { id: 'balkon', name: 'Balkon', icon: '🌿', defaultHub: 'Direkt Alexa' }
];

const DEFAULT_DATA = {
  commands: [
    {
      id: 'cmd-wz-atv-on',
      phrase: 'Alexa, Apple TV an',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      scene: 'Apple TV an',
      steps: 'Apple TV an → LG an → Quelle → Quelle → 3–4 Sek. warten (HDMI 3 aktiv)',
      remotes: ['Apple TV', 'LG Apple', 'Samsung HW 5500'],
      note: 'Samsung HW 5500 Soundbar schaltet sich über den LG automatisch mit ein.'
    },
    {
      id: 'cmd-wz-atv-off',
      phrase: 'Alexa, Apple TV aus',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      scene: 'Apple TV aus',
      steps: 'Apple TV Menü (stoppt Wiedergabe) → LG Apple Ein/Aus',
      remotes: ['Apple TV', 'LG Apple', 'Samsung HW 5500'],
      note: 'Soundbar geht mit dem LG aus; Apple TV geht nach 15 Min. automatisch in den Ruhezustand.'
    },
    {
      id: 'cmd-wf-mac-toggle',
      phrase: 'Alexa, Bildschirm an / aus',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      scene: 'Bildschirm an',
      steps: 'PEAQ TV Ein/Aus',
      remotes: ['PEAQ TV'],
      note: 'Zweiter Bildschirm für den Mac – parkt nach Apple TV immer automatisch auf dem Mac-Eingang.'
    },
    {
      id: 'cmd-wf-atv-on',
      phrase: 'Alexa, Apple TV Wohlfühlzimmer an',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      scene: 'Apple TV Wohlfühlzimmer an',
      steps: 'Remote Apple TV Wohlfühlzimmer → Menü (HDMI-CEC schaltet PEAQ ein & wählt HDMI)',
      remotes: ['Remote Apple TV Wohlfühlzimmer', 'PEAQ TV'],
      note: 'Apple TV 4. Gen weckt den PEAQ per HDMI-CEC automatisch mit auf.'
    },
    {
      id: 'cmd-wf-atv-off',
      phrase: 'Alexa, Apple TV Wohlfühlzimmer aus',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      scene: 'Apple TV Wohlfühlzimmer aus',
      steps: 'Apple TV Menü → PEAQ Quelle (zurück auf Mac) → Pause → PEAQ Ein/Aus',
      remotes: ['Remote Apple TV Wohlfühlzimmer', 'PEAQ TV'],
      note: 'Park-Trick: PEAQ wird vor dem Ausschalten wieder auf den Mac-Eingang geschaltet.'
    },
    {
      id: 'cmd-wf-light-100',
      phrase: 'Alexa, Deckenlicht an (100 %)',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      scene: 'Deckenlicht 100 %',
      steps: 'Fernbedienung Deckenleuchte → 100 %',
      remotes: ['Fernbedienung Deckenleuchte'],
      note: 'Eindeutiger Ein-Befehl (schaltet auch aus dem Aus-Zustand direkt auf 100 %).'
    },
    {
      id: 'cmd-wf-light-50',
      phrase: 'Alexa, Deckenlicht 50 Prozent',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      scene: 'Deckenlicht 50 %',
      steps: 'Fernbedienung Deckenleuchte → 50 %',
      remotes: ['Fernbedienung Deckenleuchte'],
      note: 'Eindeutiger Befehl – schaltet direkt auf 50 % Helligkeit.'
    },
    {
      id: 'cmd-wf-light-off',
      phrase: 'Alexa, Deckenlicht aus',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      scene: 'Deckenlicht aus',
      steps: 'Fernbedienung Deckenleuchte → 50 % → Ein/Aus',
      remotes: ['Fernbedienung Deckenleuchte'],
      note: 'Garantiert immer aus – egal ob das Licht vorher an oder aus war.'
    }
  ],
  remotes: [
    {
      id: 'rem-lg',
      name: 'LG',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      type: 'Infrarot (TV-Vorlage)',
      buttons: ['Ein/Aus', 'Lautstärke', 'Grundfunktionen'],
      note: 'Basis-Fernbedienung für den LG-Fernseher im Wohnzimmer.'
    },
    {
      id: 'rem-lg-apple',
      name: 'LG Apple',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      type: 'Infrarot (LG OLED55C1-Vorlage)',
      buttons: ['Ein/Aus', 'Quelle / Input', 'Pfeile', 'OK'],
      note: 'Erweiterte LG-Vorlage mit funktionierender Quelle/Input-Taste für HDMI 3.'
    },
    {
      id: 'rem-apple-tv',
      name: 'Apple TV',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      type: 'Infrarot (DVD-Dummy, am Apple TV angelernt)',
      buttons: ['Hoch', 'Runter', 'Links', 'Rechts', 'OK', 'Menü'],
      note: 'Älteres Apple TV ohne HDMI-CEC – Ruhezustand nach 15 Min. aktiv.'
    },
    {
      id: 'rem-samsung-5500',
      name: 'Samsung HW 5500',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      type: 'Soundbar (IR / automatisch über LG)',
      buttons: ['Ein/Aus', 'Lautstärke', 'Quelle'],
      note: 'Schaltet sich automatisch mit dem LG-Fernseher ein und aus.'
    },
    {
      id: 'rem-sky-q',
      name: 'Sky Q',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      type: 'Infrarot (Receiver)',
      buttons: ['Ein/Aus', 'Navigation', 'OK'],
      note: 'Sky Q Receiver im Wohnzimmer.'
    },
    {
      id: 'rem-sky-sender',
      name: 'Sky Sender',
      room: 'wohnzimmer',
      hub: 'SwitchBot Hub 2',
      type: 'Infrarot (Sender / Favoriten)',
      buttons: ['Senderwahl', 'Ziffern'],
      note: 'Sendersteuerung für Sky.'
    },
    {
      id: 'rem-peaq-tv',
      name: 'PEAQ TV',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      type: 'Infrarot (manuell angelernt)',
      buttons: ['Ein/Aus', 'Quelle'],
      note: 'Zweiter Bildschirm für den Mac + Anzeige für Apple TV 4. Gen.'
    },
    {
      id: 'rem-atv-wf',
      name: 'Remote Apple TV Wohlfühlzimmer',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      type: 'Infrarot (DVD-Dummy) + HDMI-CEC',
      buttons: ['Hoch', 'Runter', 'Links', 'Rechts', 'OK', 'Menü'],
      note: 'Apple TV 4. Gen – weckt den PEAQ per HDMI-CEC automatisch mit auf.'
    },
    {
      id: 'rem-deckenleuchte',
      name: 'Fernbedienung Deckenleuchte',
      room: 'wohlfuehlzimmer',
      hub: 'SwitchBot Hub Mini',
      type: 'Infrarot (manuell angelernt)',
      buttons: ['Ein/Aus', '50 %', '100 %'],
      note: '50 % und 100 % schalten die Leuchte auch aus dem Aus-Zustand direkt ein.'
    }
  ]
};

// State
let state = loadData();
let activeRoom = 'all';
let activeView = 'all';
let activeHub = 'all';
let searchQuery = '';

// DOM Refs
const roomBarEl = document.getElementById('room-bar');
const contentEl = document.getElementById('dashboard-content');
const searchInput = document.getElementById('search-input');
const toastEl = document.getElementById('toast');

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.commands) || !Array.isArray(parsed.remotes)) {
      return structuredClone(DEFAULT_DATA);
    }
    return parsed;
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toastEl.classList.add('hidden'), 2400);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getHubBadgeClass(hub) {
  if (hub === 'SwitchBot Hub 2') return 'badge-hub2';
  if (hub === 'SwitchBot Hub Mini') return 'badge-mini';
  if (hub === 'Direkt Alexa') return 'badge-alexa';
  return 'badge-neutral';
}

function matchesSearch(item, isRemote) {
  if (!searchQuery) return true;
  const q = searchQuery.toLowerCase();
  const roomObj = ROOMS.find((r) => r.id === item.room);
  const haystack = isRemote
    ? [item.name, item.hub, item.type, (item.buttons || []).join(' '), item.note, roomObj?.name]
    : [item.phrase, item.hub, item.scene, item.steps, (item.remotes || []).join(' '), item.note, roomObj?.name];
  return haystack.join(' ').toLowerCase().includes(q);
}

function matchesHub(item) {
  if (activeHub === 'all') return true;
  return item.hub === activeHub;
}

function renderRoomBar() {
  const totalCount =
    (activeView !== 'remotes' ? state.commands.filter((c) => matchesHub(c) && matchesSearch(c, false)).length : 0) +
    (activeView !== 'commands' ? state.remotes.filter((r) => matchesHub(r) && matchesSearch(r, true)).length : 0);

  let html = `
    <button class="room-pill ${activeRoom === 'all' ? 'active' : ''}" data-room="all">
      <span>📋 Alle Räume</span>
      <span class="room-count">${totalCount}</span>
    </button>
  `;

  for (const room of ROOMS) {
    const cmdCount = activeView !== 'remotes'
      ? state.commands.filter((c) => c.room === room.id && matchesHub(c) && matchesSearch(c, false)).length
      : 0;
    const remCount = activeView !== 'commands'
      ? state.remotes.filter((r) => r.room === room.id && matchesHub(r) && matchesSearch(r, true)).length
      : 0;
    const count = cmdCount + remCount;

    if (room.isInbox && count === 0 && activeRoom !== 'unassigned') continue;

    html += `
      <button class="room-pill ${room.isInbox ? 'inbox-pill' : ''} ${activeRoom === room.id ? 'active' : ''}" data-room="${room.id}">
        <span>${room.icon} ${escapeHtml(room.name)}</span>
        <span class="room-count">${count}</span>
      </button>
    `;
  }

  roomBarEl.innerHTML = html;
}

function renderCommandCard(cmd) {
  const remoteTags = (cmd.remotes || [])
    .filter(Boolean)
    .map((r) => `<span class="mini-tag">📱 ${escapeHtml(r)}</span>`)
    .join('');

  const roomOptions = ROOMS.map(
    (r) => `<option value="${r.id}" ${cmd.room === r.id ? 'selected' : ''}>${r.icon} ${escapeHtml(r.name)}</option>`
  ).join('');

  const hubOptions = HUB_OPTIONS.map(
    (h) => `<option value="${escapeHtml(h)}" ${cmd.hub === h ? 'selected' : ''}>${escapeHtml(h)}</option>`
  ).join('');

  return `
    <article class="card">
      <div class="card-top">
        <div class="voice-phrase" data-copy="${escapeHtml(cmd.phrase)}" title="Antippen zum Kopieren">
          „${escapeHtml(cmd.phrase)}“
        </div>
        <button class="card-edit-btn" data-edit-cmd="${cmd.id}">Bearbeiten</button>
      </div>
      <div class="badges">
        <span class="badge ${getHubBadgeClass(cmd.hub)}">${escapeHtml(cmd.hub)}</span>
        ${cmd.scene ? `<span class="badge badge-scene">⚡ Szene: ${escapeHtml(cmd.scene)}</span>` : ''}
      </div>
      ${cmd.steps ? `<div class="card-steps">${escapeHtml(cmd.steps)}</div>` : ''}
      ${remoteTags ? `<div class="tag-list">${remoteTags}</div>` : ''}
      ${cmd.note ? `<p class="card-note">${escapeHtml(cmd.note)}</p>` : ''}
      <div class="card-assign-bar">
        <label class="assign-select-wrap">
          <span class="assign-label">Raum zuordnen</span>
          <select class="assign-select" data-assign-room="${cmd.id}">${roomOptions}</select>
        </label>
        <label class="assign-select-wrap">
          <span class="assign-label">Quelle / Hub</span>
          <select class="assign-select" data-assign-hub="${cmd.id}">${hubOptions}</select>
        </label>
      </div>
    </article>
  `;
}

function renderRemoteCard(rem) {
  const btnTags = (rem.buttons || [])
    .filter(Boolean)
    .map((b) => `<span class="mini-tag">${escapeHtml(b)}</span>`)
    .join('');

  return `
    <article class="card">
      <div class="card-top">
        <div class="remote-name">📱 ${escapeHtml(rem.name)}</div>
        <button class="card-edit-btn" data-edit-rem="${rem.id}">Bearbeiten</button>
      </div>
      <div class="badges">
        <span class="badge ${getHubBadgeClass(rem.hub)}">${escapeHtml(rem.hub)}</span>
        ${rem.type ? `<span class="badge badge-neutral">${escapeHtml(rem.type)}</span>` : ''}
      </div>
      ${btnTags ? `<div class="tag-list">${btnTags}</div>` : ''}
      ${rem.note ? `<p class="card-note">${escapeHtml(rem.note)}</p>` : ''}
    </article>
  `;
}

function renderDashboard() {
  renderRoomBar();

  const roomsToShow = activeRoom === 'all' ? ROOMS : ROOMS.filter((r) => r.id === activeRoom);
  let html = '';

  for (const room of roomsToShow) {
    const cmds = activeView !== 'remotes'
      ? state.commands.filter((c) => c.room === room.id && matchesHub(c) && matchesSearch(c, false))
      : [];
    const rems = activeView !== 'commands'
      ? state.remotes.filter((r) => r.room === room.id && matchesHub(r) && matchesSearch(r, true))
      : [];

    // Hide empty inbox always, and hide empty rooms when actively searching or filtering by hub
    if (room.isInbox && cmds.length === 0 && rems.length === 0 && activeRoom !== 'unassigned') {
      continue;
    }
    if ((searchQuery || activeHub !== 'all') && cmds.length === 0 && rems.length === 0 && activeRoom === 'all') {
      continue;
    }

    html += `
      <section class="room-section">
        <div class="room-section-header">
          <div class="room-section-title">
            <span>${room.icon} ${escapeHtml(room.name)}</span>
            ${room.defaultHub !== 'Direkt Alexa' ? `<span class="room-hub-tag">${escapeHtml(room.defaultHub)}</span>` : ''}
          </div>
          <button class="quick-add-link" data-quick-room="${room.id}">+ Befehl in ${escapeHtml(room.name)}</button>
        </div>
    `;

    if (cmds.length === 0 && rems.length === 0) {
      html += `
        <div class="empty-room">
          <span>Noch keine Einträge für <strong>${escapeHtml(room.name)}</strong> hinterlegt.</span>
          <button class="secondary-btn" data-quick-room="${room.id}">+ Sprachbefehl anlegen</button>
        </div>
      `;
    } else {
      if (cmds.length > 0) {
        html += `<div class="subsection-label">🗣️ Alexa-Sprachbefehle (${cmds.length})</div>`;
        html += `<div class="cards-grid">${cmds.map(renderCommandCard).join('')}</div>`;
      }
      if (rems.length > 0) {
        html += `<div class="subsection-label">📱 Hinterlegte Fernbedienungen (${rems.length})</div>`;
        html += `<div class="cards-grid">${rems.map(renderRemoteCard).join('')}</div>`;
      }
    }

    html += `</section>`;
  }

  if (!html) {
    html = `
      <div class="empty-room">
        <span>Keine Treffer für deine aktuelle Suche oder Filterauswahl.</span>
      </div>
    `;
  }

  contentEl.innerHTML = html;
}

// Populate Room Select Dropdowns
function populateRoomSelects() {
  const options = ROOMS.map((r) => `<option value="${r.id}">${r.icon} ${escapeHtml(r.name)}</option>`).join('');
  document.getElementById('cmd-room').innerHTML = options;
  document.getElementById('rem-room').innerHTML = ROOMS.filter((r) => !r.isInbox)
    .map((r) => `<option value="${r.id}">${r.icon} ${escapeHtml(r.name)}</option>`)
    .join('');
  document.getElementById('bulk-room').innerHTML = options;
}

function renderRemotePicker(selectedRemotes = []) {
  const pickerEl = document.getElementById('cmd-remotes-picker');
  const selectedSet = new Set(selectedRemotes);
  const allRemoteNames = state.remotes.map((r) => r.name);
  pickerEl.innerHTML = allRemoteNames
    .map(
      (name) =>
        `<button type="button" class="picker-chip ${selectedSet.has(name) ? 'selected' : ''}" data-pick-remote="${escapeHtml(name)}">📱 ${escapeHtml(name)}</button>`
    )
    .join('');
  const extraRemotes = selectedRemotes.filter((n) => !allRemoteNames.includes(n));
  document.getElementById('cmd-remotes').value = extraRemotes.join(', ');
}

// Modals
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function openCommandModal(cmd = null, presetRoom = null) {
  const titleEl = document.getElementById('modal-command-title');
  const delBtn = document.getElementById('btn-delete-command');

  if (cmd) {
    titleEl.textContent = 'Sprachbefehl bearbeiten';
    document.getElementById('cmd-id').value = cmd.id;
    document.getElementById('cmd-phrase').value = cmd.phrase || '';
    document.getElementById('cmd-room').value = cmd.room || 'wohnzimmer';
    document.getElementById('cmd-hub').value = cmd.hub || 'SwitchBot Hub 2';
    document.getElementById('cmd-scene').value = cmd.scene || '';
    document.getElementById('cmd-steps').value = cmd.steps || '';
    renderRemotePicker(cmd.remotes || []);
    document.getElementById('cmd-note').value = cmd.note || '';
    delBtn.classList.remove('hidden');
  } else {
    titleEl.textContent = 'Sprachbefehl hinzufügen';
    document.getElementById('form-command').reset();
    document.getElementById('cmd-id').value = '';
    const roomId = presetRoom || (activeRoom !== 'all' ? activeRoom : 'wohnzimmer');
    document.getElementById('cmd-room').value = roomId;
    const roomObj = ROOMS.find((r) => r.id === roomId);
    document.getElementById('cmd-hub').value = roomObj?.defaultHub || 'Direkt Alexa';
    renderRemotePicker([]);
    delBtn.classList.add('hidden');
  }
  openModal('modal-command');
  setTimeout(() => document.getElementById('cmd-phrase').focus(), 50);
}

function openRemoteModal(rem = null) {
  const titleEl = document.getElementById('modal-remote-title');
  const delBtn = document.getElementById('btn-delete-remote');

  if (rem) {
    titleEl.textContent = 'Fernbedienung bearbeiten';
    document.getElementById('rem-id').value = rem.id;
    document.getElementById('rem-name').value = rem.name || '';
    document.getElementById('rem-room').value = rem.room || 'wohnzimmer';
    document.getElementById('rem-hub').value = rem.hub || 'SwitchBot Hub 2';
    document.getElementById('rem-type').value = rem.type || '';
    document.getElementById('rem-buttons').value = (rem.buttons || []).join(', ');
    document.getElementById('rem-note').value = rem.note || '';
    delBtn.classList.remove('hidden');
  } else {
    titleEl.textContent = 'Fernbedienung hinzufügen';
    document.getElementById('form-remote').reset();
    document.getElementById('rem-id').value = '';
    const roomId = activeRoom !== 'all' ? activeRoom : 'wohnzimmer';
    document.getElementById('rem-room').value = roomId;
    const roomObj = ROOMS.find((r) => r.id === roomId);
    document.getElementById('rem-hub').value = roomObj?.defaultHub === 'Direkt Alexa' ? 'SwitchBot Hub 2' : (roomObj?.defaultHub || 'SwitchBot Hub 2');
    delBtn.classList.add('hidden');
  }
  openModal('modal-remote');
  setTimeout(() => document.getElementById('rem-name').focus(), 50);
}

// Theme
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  const theme = saved || (prefersLight ? 'light' : 'dark');
  applyTheme(theme);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-icon').textContent = theme === 'light' ? '🌙' : '☀️';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f6fb' : '#07090f');
}

// Event Listeners
function bindEvents() {
  document.getElementById('btn-theme').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  document.getElementById('btn-backup').addEventListener('click', () => openModal('modal-backup'));
  document.getElementById('btn-add-command').addEventListener('click', () => openCommandModal());
  document.getElementById('btn-bulk-import').addEventListener('click', () => {
    document.getElementById('form-bulk').reset();
    document.getElementById('bulk-room').value = activeRoom !== 'all' ? activeRoom : 'unassigned';
    openModal('modal-bulk');
    setTimeout(() => document.getElementById('bulk-lines').focus(), 50);
  });
  document.getElementById('btn-add-remote').addEventListener('click', () => openRemoteModal());

  document.getElementById('cmd-remotes-picker').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-pick-remote]');
    if (!chip) return;
    chip.classList.toggle('selected');
  });

  contentEl.addEventListener('change', (e) => {
    const roomSel = e.target.closest('[data-assign-room]');
    if (roomSel) {
      const cmd = state.commands.find((c) => c.id === roomSel.dataset.assignRoom);
      if (cmd) {
        cmd.room = roomSel.value;
        saveData();
        renderDashboard();
        const rObj = ROOMS.find((r) => r.id === cmd.room);
        showToast(`Zugeordnet: ${rObj?.icon || ''} ${rObj?.name || cmd.room}`);
      }
      return;
    }

    const hubSel = e.target.closest('[data-assign-hub]');
    if (hubSel) {
      const cmd = state.commands.find((c) => c.id === hubSel.dataset.assignHub);
      if (cmd) {
        cmd.hub = hubSel.value;
        saveData();
        renderDashboard();
        showToast(`Quelle geändert: ${cmd.hub}`);
      }
    }
  });

  document.getElementById('form-bulk').addEventListener('submit', (e) => {
    e.preventDefault();
    const lines = document.getElementById('bulk-lines').value
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const targetRoom = document.getElementById('bulk-room').value;
    const targetHub = document.getElementById('bulk-hub').value;
    const now = Date.now();

    lines.forEach((line, i) => {
      const phrase = /^alexa\b/i.test(line) ? line : `Alexa, ${line}`;
      state.commands.push({
        id: `cmd-bulk-${now}-${i}`,
        phrase,
        room: targetRoom,
        hub: targetHub,
        scene: '',
        steps: '',
        remotes: [],
        note: ''
      });
    });

    saveData();
    activeRoom = targetRoom;
    renderDashboard();
    closeModal('modal-bulk');
    showToast(`${lines.length} Sprachbefehl${lines.length === 1 ? '' : 'e'} importiert`);
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    renderDashboard();
  });

  document.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeView = btn.dataset.view;
      renderDashboard();
    });
  });

  document.getElementById('hub-filter').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    document.querySelectorAll('#hub-filter .chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    activeHub = chip.dataset.hub;
    renderDashboard();
  });

  roomBarEl.addEventListener('click', (e) => {
    const pill = e.target.closest('.room-pill');
    if (!pill) return;
    activeRoom = pill.dataset.room;
    renderDashboard();
  });

  contentEl.addEventListener('click', (e) => {
    const editCmd = e.target.closest('[data-edit-cmd]');
    if (editCmd) {
      const cmd = state.commands.find((c) => c.id === editCmd.dataset.editCmd);
      if (cmd) openCommandModal(cmd);
      return;
    }

    const editRem = e.target.closest('[data-edit-rem]');
    if (editRem) {
      const rem = state.remotes.find((r) => r.id === editRem.dataset.editRem);
      if (rem) openRemoteModal(rem);
      return;
    }

    const quickRoom = e.target.closest('[data-quick-room]');
    if (quickRoom) {
      openCommandModal(null, quickRoom.dataset.quickRoom);
      return;
    }

    const copyEl = e.target.closest('[data-copy]');
    if (copyEl) {
      const text = copyEl.dataset.copy;
      navigator.clipboard?.writeText(text).then(() => {
        showToast(`Kopiert: „${text}“`);
      }).catch(() => {});
    }
  });

  // Close modals
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });

  // Save Command
  document.getElementById('form-command').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('cmd-id').value;
    const item = {
      id: id || `cmd-${Date.now()}`,
      phrase: document.getElementById('cmd-phrase').value.trim(),
      room: document.getElementById('cmd-room').value,
      hub: document.getElementById('cmd-hub').value,
      scene: document.getElementById('cmd-scene').value.trim(),
      steps: document.getElementById('cmd-steps').value.trim(),
      remotes: [
        ...Array.from(document.querySelectorAll('#cmd-remotes-picker .picker-chip.selected')).map(
          (el) => el.dataset.pickRemote
        ),
        ...document.getElementById('cmd-remotes').value
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      ],
      note: document.getElementById('cmd-note').value.trim()
    };

    if (id) {
      const idx = state.commands.findIndex((c) => c.id === id);
      if (idx !== -1) state.commands[idx] = item;
    } else {
      state.commands.push(item);
    }

    saveData();
    renderDashboard();
    closeModal('modal-command');
    showToast('Sprachbefehl gespeichert');
  });

  document.getElementById('btn-delete-command').addEventListener('click', () => {
    const id = document.getElementById('cmd-id').value;
    if (!id) return;
    state.commands = state.commands.filter((c) => c.id !== id);
    saveData();
    renderDashboard();
    closeModal('modal-command');
    showToast('Sprachbefehl gelöscht');
  });

  // Save Remote
  document.getElementById('form-remote').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('rem-id').value;
    const item = {
      id: id || `rem-${Date.now()}`,
      name: document.getElementById('rem-name').value.trim(),
      room: document.getElementById('rem-room').value,
      hub: document.getElementById('rem-hub').value,
      type: document.getElementById('rem-type').value.trim(),
      buttons: document.getElementById('rem-buttons').value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      note: document.getElementById('rem-note').value.trim()
    };

    if (id) {
      const idx = state.remotes.findIndex((r) => r.id === id);
      if (idx !== -1) state.remotes[idx] = item;
    } else {
      state.remotes.push(item);
    }

    saveData();
    renderDashboard();
    closeModal('modal-remote');
    showToast('Fernbedienung gespeichert');
  });

  document.getElementById('btn-delete-remote').addEventListener('click', () => {
    const id = document.getElementById('rem-id').value;
    if (!id) return;
    state.remotes = state.remotes.filter((r) => r.id !== id);
    saveData();
    renderDashboard();
    closeModal('modal-remote');
    showToast('Fernbedienung gelöscht');
  });

  // Backup Export / Import / Reset
  document.getElementById('btn-export-json').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      version: APP_VERSION,
      ...state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smarthome-dashboard-backup.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup heruntergeladen');
  });

  document.getElementById('input-import-json').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.commands) || !Array.isArray(parsed.remotes)) {
          throw new Error('Ungültiges Format');
        }
        state = { commands: parsed.commands, remotes: parsed.remotes };
        saveData();
        renderDashboard();
        closeModal('modal-backup');
        showToast('Backup erfolgreich importiert');
      } catch {
        showToast('Fehler: Ungültige Backup-Datei');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  document.getElementById('btn-reset-defaults').addEventListener('click', () => {
    if (!confirm('Wirklich alle eigenen Änderungen verwerfen und auf Standarddaten zurücksetzen?')) return;
    state = structuredClone(DEFAULT_DATA);
    saveData();
    renderDashboard();
    closeModal('modal-backup');
    showToast('Standarddaten wiederhergestellt');
  });
}

// Version Update Check (matches Projekt-Atlas)
async function applyUpdateAndReload() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.update().catch(() => {})));
    }
  } catch {}
  const u = new URL(window.location.href);
  u.searchParams.set('_r', String(Date.now()));
  window.location.replace(u.toString());
}

async function checkForUpdate(manual = false) {
  try {
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const info = await res.json();
    const remoteVer = info && typeof info.version === 'string' ? info.version.trim() : '';
    if (remoteVer && remoteVer !== APP_VERSION_NUM) {
      showToast(`Neue Version v${remoteVer} gefunden – wird geladen…`);
      setTimeout(applyUpdateAndReload, 500);
    } else if (manual) {
      showToast(`✓ SmartHome Dashboard ${APP_VERSION} ist aktuell!`);
    }
  } catch {
    if (manual) showToast(`Installiert: ${APP_VERSION} (Update-Check offline nicht möglich)`);
  }
}

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Init
const headerVerEl = document.getElementById('header-version');
const footerVerEl = document.getElementById('footer-version');
[headerVerEl, footerVerEl].forEach((node) => {
  if (!node) return;
  node.textContent = APP_VERSION;
  node.style.cursor = 'pointer';
  node.addEventListener('click', () => checkForUpdate(true));
  node.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      checkForUpdate(true);
    }
  });
});
initTheme();
populateRoomSelects();
bindEvents();
renderDashboard();
setTimeout(() => checkForUpdate(false), 2500);
