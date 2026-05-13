const MODULE_ID = "draco-dm-dj";
const MODULE_TITLE = "Draco DM DJ";
const SOCKET = `module.${MODULE_ID}`;
const AUDIO_EXTENSIONS = [".mp3", ".ogg", ".wav", ".flac", ".m4a", ".webm", ".opus"];
const PAD_COUNT = 16;

const clone = (value) => foundry?.utils?.deepClone ? foundry.utils.deepClone(value) : JSON.parse(JSON.stringify(value));

const DEFAULT_BANKS = {
  Dungeon: {
    name: "Dungeon",
    accent: "#d63a32",
    pads: [
      { label: "Door", sub: "creak / lock", icon: "fa-door-open", kind: "keyword", query: "door creak open close lock latch", volume: 0.85, loop: false, channel: "interface", color: "red" },
      { label: "Chains", sub: "rattle", icon: "fa-link", kind: "keyword", query: "chain rattle metal clank jail", volume: 0.75, loop: false, channel: "interface", color: "red" },
      { label: "Drips", sub: "cave layer", icon: "fa-droplet", kind: "keyword", query: "drip water cave dungeon drops", volume: 0.45, loop: true, channel: "environment", color: "black" },
      { label: "Wind", sub: "cold tunnel", icon: "fa-wind", kind: "keyword", query: "wind tunnel cave howl dungeon", volume: 0.38, loop: true, channel: "environment", color: "black" },
      { label: "Rumble", sub: "deep hit", icon: "fa-mountain", kind: "keyword", query: "rumble earthquake stone collapse impact", volume: 0.8, loop: false, channel: "interface", color: "gold" },
      { label: "Creature", sub: "nearby", icon: "fa-paw", kind: "keyword", query: "monster growl creature beast snarl", volume: 0.82, loop: false, channel: "interface", color: "red" },
      { label: "Whisper", sub: "ghost", icon: "fa-ghost", kind: "keyword", query: "whisper ghost spirit eerie voice", volume: 0.65, loop: false, channel: "interface", color: "white" },
      { label: "Trap", sub: "snap", icon: "fa-burst", kind: "keyword", query: "trap snap dart blade click mechanism", volume: 0.9, loop: false, channel: "interface", color: "gold" },
      { label: "Torch", sub: "fire loop", icon: "fa-fire-flame-curved", kind: "keyword", query: "torch fire crackle flame campfire", volume: 0.35, loop: true, channel: "environment", color: "black" },
      { label: "Stairs", sub: "footsteps", icon: "fa-shoe-prints", kind: "keyword", query: "footstep stairs stone steps dungeon", volume: 0.72, loop: false, channel: "interface", color: "red" },
      { label: "Gate", sub: "heavy", icon: "fa-dungeon", kind: "keyword", query: "gate portcullis heavy metal open", volume: 0.9, loop: false, channel: "interface", color: "gold" },
      { label: "Silence", sub: "stop loops", icon: "fa-stop", kind: "command", command: "stop-loops", volume: 1, loop: false, channel: "interface", color: "white" },
      { label: "Reveal", sub: "sting", icon: "fa-eye", kind: "keyword", query: "reveal sting discovery suspense hit", volume: 0.85, loop: false, channel: "interface", color: "gold" },
      { label: "Fear", sub: "pulse", icon: "fa-heart-pulse", kind: "keyword", query: "fear pulse heartbeat tension horror", volume: 0.7, loop: true, channel: "music", color: "black" },
      { label: "Skulls", sub: "bones", icon: "fa-skull", kind: "keyword", query: "bones skull skeleton rattle", volume: 0.76, loop: false, channel: "interface", color: "red" },
      { label: "Boss", sub: "entrance", icon: "fa-crown", kind: "keyword", query: "boss entrance epic dark impact", volume: 0.92, loop: false, channel: "music", color: "gold" }
    ]
  },
  Combat: {
    name: "Combat",
    accent: "#ff2e2e",
    pads: [
      { label: "Blades", sub: "clash", icon: "fa-khanda", kind: "keyword", query: "sword blade clash steel weapon", volume: 0.8, loop: false, channel: "interface", color: "red" },
      { label: "Arrow", sub: "fly / hit", icon: "fa-bullseye", kind: "keyword", query: "arrow bow whoosh hit", volume: 0.75, loop: false, channel: "interface", color: "red" },
      { label: "Shield", sub: "block", icon: "fa-shield-halved", kind: "keyword", query: "shield block metal impact", volume: 0.82, loop: false, channel: "interface", color: "gold" },
      { label: "Crit", sub: "impact", icon: "fa-burst", kind: "keyword", query: "critical hit impact slam boom", volume: 0.95, loop: false, channel: "interface", color: "gold" },
      { label: "Battle", sub: "music", icon: "fa-drum", kind: "keyword", query: "battle combat fight war drums", volume: 0.55, loop: true, channel: "music", color: "black" },
      { label: "War Horn", sub: "call", icon: "fa-bullhorn", kind: "keyword", query: "horn war trumpet signal", volume: 0.85, loop: false, channel: "interface", color: "gold" },
      { label: "Crowd", sub: "arena", icon: "fa-users", kind: "keyword", query: "crowd arena cheer battle", volume: 0.45, loop: true, channel: "environment", color: "black" },
      { label: "Explosion", sub: "blast", icon: "fa-bomb", kind: "keyword", query: "explosion blast fireball boom", volume: 0.95, loop: false, channel: "interface", color: "red" },
      { label: "Monster", sub: "roar", icon: "fa-dragon", kind: "keyword", query: "dragon roar monster roar beast", volume: 0.9, loop: false, channel: "interface", color: "red" },
      { label: "Blood", sub: "gore", icon: "fa-droplet", kind: "keyword", query: "blood gore slash flesh", volume: 0.65, loop: false, channel: "interface", color: "red" },
      { label: "Charge", sub: "horses", icon: "fa-horse", kind: "keyword", query: "horse charge gallop cavalry", volume: 0.8, loop: false, channel: "interface", color: "gold" },
      { label: "Silence", sub: "stop loops", icon: "fa-stop", kind: "command", command: "stop-loops", volume: 1, loop: false, channel: "interface", color: "white" },
      { label: "Tension", sub: "low bed", icon: "fa-wave-square", kind: "keyword", query: "tension suspense combat bed low", volume: 0.42, loop: true, channel: "music", color: "black" },
      { label: "Victory", sub: "fanfare", icon: "fa-trophy", kind: "keyword", query: "victory fanfare win triumph", volume: 0.78, loop: false, channel: "music", color: "gold" },
      { label: "Defeat", sub: "sting", icon: "fa-skull-crossbones", kind: "keyword", query: "defeat death sad sting", volume: 0.78, loop: false, channel: "music", color: "white" },
      { label: "Next", sub: "playlist", icon: "fa-forward-step", kind: "command", command: "playlist-next", volume: 1, loop: false, channel: "interface", color: "gold" }
    ]
  },
  Wilderness: {
    name: "Wilderness",
    accent: "#55d68b",
    pads: [
      { label: "Forest", sub: "ambience", icon: "fa-tree", kind: "keyword", query: "forest woodland trees birds ambience", volume: 0.45, loop: true, channel: "environment", color: "black" },
      { label: "Birds", sub: "day", icon: "fa-dove", kind: "keyword", query: "birds bird forest day", volume: 0.38, loop: true, channel: "environment", color: "black" },
      { label: "Night", sub: "crickets", icon: "fa-moon", kind: "keyword", query: "night crickets insects forest", volume: 0.4, loop: true, channel: "environment", color: "black" },
      { label: "Rain", sub: "weather", icon: "fa-cloud-rain", kind: "keyword", query: "rain storm weather thunder", volume: 0.48, loop: true, channel: "environment", color: "black" },
      { label: "Thunder", sub: "strike", icon: "fa-cloud-bolt", kind: "keyword", query: "thunder lightning storm", volume: 0.92, loop: false, channel: "interface", color: "gold" },
      { label: "Wolf", sub: "howl", icon: "fa-paw", kind: "keyword", query: "wolf howl wolves", volume: 0.72, loop: false, channel: "interface", color: "red" },
      { label: "River", sub: "water", icon: "fa-water", kind: "keyword", query: "river stream creek water", volume: 0.45, loop: true, channel: "environment", color: "black" },
      { label: "Campfire", sub: "warm", icon: "fa-fire", kind: "keyword", query: "campfire fire crackle", volume: 0.38, loop: true, channel: "environment", color: "black" },
      { label: "Travel", sub: "music", icon: "fa-route", kind: "keyword", query: "travel journey road adventure music", volume: 0.55, loop: true, channel: "music", color: "black" },
      { label: "Horse", sub: "single", icon: "fa-horse", kind: "keyword", query: "horse neigh trot gallop", volume: 0.7, loop: false, channel: "interface", color: "red" },
      { label: "Branches", sub: "snap", icon: "fa-leaf", kind: "keyword", query: "branch snap twig forest", volume: 0.62, loop: false, channel: "interface", color: "red" },
      { label: "Silence", sub: "stop loops", icon: "fa-stop", kind: "command", command: "stop-loops", volume: 1, loop: false, channel: "interface", color: "white" },
      { label: "Swamp", sub: "bog", icon: "fa-frog", kind: "keyword", query: "swamp bog frogs marsh", volume: 0.44, loop: true, channel: "environment", color: "black" },
      { label: "Desert", sub: "wind", icon: "fa-sun", kind: "keyword", query: "desert wind sand", volume: 0.42, loop: true, channel: "environment", color: "black" },
      { label: "Snow", sub: "blizzard", icon: "fa-snowflake", kind: "keyword", query: "snow blizzard ice wind", volume: 0.42, loop: true, channel: "environment", color: "black" },
      { label: "Omen", sub: "wild magic", icon: "fa-wand-sparkles", kind: "keyword", query: "omen magic nature mystic", volume: 0.72, loop: false, channel: "music", color: "gold" }
    ]
  },
  Town: {
    name: "Town",
    accent: "#ffb84a",
    pads: [
      { label: "Tavern", sub: "room", icon: "fa-beer-mug-empty", kind: "keyword", query: "tavern inn pub crowd", volume: 0.5, loop: true, channel: "environment", color: "black" },
      { label: "Market", sub: "busy", icon: "fa-store", kind: "keyword", query: "market town crowd street", volume: 0.48, loop: true, channel: "environment", color: "black" },
      { label: "Crowd", sub: "murmur", icon: "fa-users", kind: "keyword", query: "crowd murmur people voices", volume: 0.42, loop: true, channel: "environment", color: "black" },
      { label: "Bell", sub: "town", icon: "fa-bell", kind: "keyword", query: "bell church town toll", volume: 0.75, loop: false, channel: "interface", color: "gold" },
      { label: "Coins", sub: "pay", icon: "fa-coins", kind: "keyword", query: "coins coin money gold", volume: 0.62, loop: false, channel: "interface", color: "gold" },
      { label: "Door", sub: "shop", icon: "fa-door-open", kind: "keyword", query: "door bell shop open close", volume: 0.62, loop: false, channel: "interface", color: "red" },
      { label: "Laugh", sub: "npc", icon: "fa-face-laugh", kind: "keyword", query: "laugh laughter tavern", volume: 0.62, loop: false, channel: "interface", color: "white" },
      { label: "Brawl", sub: "chairs", icon: "fa-chair", kind: "keyword", query: "brawl fight tavern chair break", volume: 0.82, loop: false, channel: "interface", color: "red" },
      { label: "Music", sub: "bard", icon: "fa-music", kind: "keyword", query: "bard tavern music lute", volume: 0.52, loop: true, channel: "music", color: "black" },
      { label: "Blacksmith", sub: "hammer", icon: "fa-hammer", kind: "keyword", query: "blacksmith hammer forge anvil", volume: 0.48, loop: true, channel: "environment", color: "black" },
      { label: "Carriage", sub: "street", icon: "fa-carriage", kind: "keyword", query: "carriage cart wagon street", volume: 0.66, loop: false, channel: "interface", color: "red" },
      { label: "Silence", sub: "stop loops", icon: "fa-stop", kind: "command", command: "stop-loops", volume: 1, loop: false, channel: "interface", color: "white" },
      { label: "Temple", sub: "choir", icon: "fa-church", kind: "keyword", query: "temple church choir holy", volume: 0.48, loop: true, channel: "music", color: "black" },
      { label: "Danger", sub: "sting", icon: "fa-triangle-exclamation", kind: "keyword", query: "danger sting suspense town", volume: 0.76, loop: false, channel: "music", color: "gold" },
      { label: "Riot", sub: "mob", icon: "fa-people-group", kind: "keyword", query: "riot mob angry crowd", volume: 0.52, loop: true, channel: "environment", color: "black" },
      { label: "Noble", sub: "court", icon: "fa-crown", kind: "keyword", query: "court noble palace ballroom", volume: 0.48, loop: true, channel: "music", color: "gold" }
    ]
  },
  Magic: {
    name: "Magic",
    accent: "#8d6bff",
    pads: [
      { label: "Spell", sub: "cast", icon: "fa-wand-magic-sparkles", kind: "keyword", query: "spell cast magic arcane", volume: 0.78, loop: false, channel: "interface", color: "red" },
      { label: "Portal", sub: "open", icon: "fa-circle-notch", kind: "keyword", query: "portal gate magic open", volume: 0.82, loop: false, channel: "interface", color: "gold" },
      { label: "Aura", sub: "loop", icon: "fa-ring", kind: "keyword", query: "aura magic hum loop", volume: 0.42, loop: true, channel: "environment", color: "black" },
      { label: "Teleport", sub: "blink", icon: "fa-location-arrow", kind: "keyword", query: "teleport blink whoosh", volume: 0.75, loop: false, channel: "interface", color: "red" },
      { label: "Healing", sub: "divine", icon: "fa-hand-holding-heart", kind: "keyword", query: "heal healing divine holy", volume: 0.65, loop: false, channel: "interface", color: "white" },
      { label: "Necro", sub: "dark", icon: "fa-skull", kind: "keyword", query: "necromancy dark magic undead", volume: 0.72, loop: false, channel: "interface", color: "red" },
      { label: "Fire", sub: "spell", icon: "fa-fire-flame-simple", kind: "keyword", query: "fire spell fireball flame", volume: 0.86, loop: false, channel: "interface", color: "red" },
      { label: "Ice", sub: "spell", icon: "fa-icicles", kind: "keyword", query: "ice frost freeze spell", volume: 0.74, loop: false, channel: "interface", color: "white" },
      { label: "Crystal", sub: "chime", icon: "fa-gem", kind: "keyword", query: "crystal chime sparkle magic", volume: 0.65, loop: false, channel: "interface", color: "gold" },
      { label: "Ritual", sub: "chant", icon: "fa-book-skull", kind: "keyword", query: "ritual chant cult magic", volume: 0.42, loop: true, channel: "music", color: "black" },
      { label: "Curse", sub: "sting", icon: "fa-hand-sparkles", kind: "keyword", query: "curse hex dark sting", volume: 0.72, loop: false, channel: "interface", color: "red" },
      { label: "Silence", sub: "stop loops", icon: "fa-stop", kind: "command", command: "stop-loops", volume: 1, loop: false, channel: "interface", color: "white" },
      { label: "Dream", sub: "ethereal", icon: "fa-cloud", kind: "keyword", query: "dream ethereal magical ambience", volume: 0.42, loop: true, channel: "music", color: "black" },
      { label: "Thunder", sub: "spell", icon: "fa-bolt", kind: "keyword", query: "lightning thunder shock spell", volume: 0.82, loop: false, channel: "interface", color: "gold" },
      { label: "Summon", sub: "arrival", icon: "fa-dragon", kind: "keyword", query: "summon creature arrival magic", volume: 0.85, loop: false, channel: "interface", color: "red" },
      { label: "Mystery", sub: "bed", icon: "fa-question", kind: "keyword", query: "mystery magical suspense bed", volume: 0.42, loop: true, channel: "music", color: "black" }
    ]
  }
};

const DEFAULT_STATE = {
  activeBank: "Dungeon",
  selectedFolderId: "",
  selectedPlaylistId: "",
  selectedSoundId: "",
  focusedPad: 0,
  padMaster: 0.85,
  loopFade: 0.6,
  libraryIndex: { generatedAt: null, files: [] },
  banks: DEFAULT_BANKS
};

class DracoDMDJ {
  static panel = null;
  static launcher = null;
  static meterTimer = null;
  static activeLoops = new Map();
  static activeLoopPads = new Set();
  static renderQueued = false;
  static scanning = false;
  static scanMessage = "";

  static init() {
    game.settings.register(MODULE_ID, "state", {
      scope: "world",
      config: false,
      type: Object,
      default: DEFAULT_STATE
    });

    game.settings.register(MODULE_ID, "panelPosition", {
      scope: "client",
      config: false,
      type: Object,
      default: { top: 80, left: null, right: 20, width: 720 }
    });

    game.settings.register(MODULE_ID, "libraryPaths", {
      scope: "world",
      config: true,
      type: String,
      name: "DRACODJ.settings.libraryPaths.name",
      hint: "DRACODJ.settings.libraryPaths.hint",
      default: "audio\nsounds\nmoulinette/sounds"
    });

    game.settings.register(MODULE_ID, "playToPlayers", {
      scope: "world",
      config: true,
      type: Boolean,
      name: "DRACODJ.settings.playToPlayers.name",
      hint: "DRACODJ.settings.playToPlayers.hint",
      default: true
    });

    game.settings.register(MODULE_ID, "scanDepth", {
      scope: "world",
      config: true,
      type: Number,
      name: "DRACODJ.settings.scanDepth.name",
      hint: "DRACODJ.settings.scanDepth.hint",
      default: 5,
      range: { min: 1, max: 10, step: 1 }
    });

    if (game.keybindings) {
      game.keybindings.register(MODULE_ID, "toggle-panel", {
        name: "Open Draco DM DJ",
        hint: "Toggle the Draco DM DJ sampler panel.",
        restricted: true,
        editable: [{ key: "KeyJ", modifiers: ["Alt"] }],
        onDown: () => {
          DracoDMDJ.toggle();
          return true;
        }
      });
    }
  }

  static ready() {
    this.activateSocket();

    const module = game.modules.get(MODULE_ID);
    if (module) module.api = this;
    globalThis.DracoDMDJ = this;

    if (!game.user?.isGM) return;
    this.normalizeState(true);
    this.renderLauncher();
    this.installHooks();
  }

  static get PlaylistClass() {
    return foundry?.documents?.Playlist ?? CONFIG?.Playlist?.documentClass ?? globalThis.Playlist;
  }

  static get FolderClass() {
    return foundry?.documents?.Folder ?? CONFIG?.Folder?.documentClass ?? globalThis.Folder;
  }

  static get FilePickerClass() {
    return foundry?.applications?.apps?.FilePicker ?? globalThis.FilePicker;
  }

  static get AudioHelperClass() {
    return foundry?.audio?.AudioHelper ?? game?.audio?.constructor ?? globalThis.AudioHelper;
  }

  static installHooks() {
    const hooks = [
      "createPlaylist", "updatePlaylist", "deletePlaylist",
      "createPlaylistSound", "updatePlaylistSound", "deletePlaylistSound",
      "createFolder", "updateFolder", "deleteFolder"
    ];
    for (const hook of hooks) Hooks.on(hook, () => this.scheduleRender());
  }

  static activateSocket() {
    game.socket?.on(SOCKET, async (message) => {
      if (!message || message.world !== game.world?.id) return;
      if (message.sender === game.user?.id && message.skipSender) return;
      try {
        if (message.action === "play-file") await this.playFileLocal(message);
        if (message.action === "stop-file") await this.stopFileLocal(message.id, message.fade ?? 0);
        if (message.action === "stop-all-files") await this.stopAllFileLoopsLocal(message.fade ?? 0);
        if (message.action === "preload-file") await this.preloadFileLocal(message.src);
      } catch (err) {
        console.error(`${MODULE_TITLE} socket error`, err);
      }
    });
  }

  static renderLauncher() {
    if (document.getElementById("draco-dm-dj-launcher")) return;
    const button = document.createElement("button");
    button.id = "draco-dm-dj-launcher";
    button.type = "button";
    button.title = "Open Draco DM DJ";
    button.innerHTML = `<i class="fas fa-record-vinyl"></i><span>DM DJ</span>`;
    button.addEventListener("click", () => this.toggle());
    document.body.appendChild(button);
    this.launcher = button;
  }

  static toggle() {
    if (!game.user?.isGM) {
      ui.notifications?.warn("Draco DM DJ is GM-facing.");
      return;
    }
    if (this.panel) this.closePanel();
    else this.renderPanel();
  }

  static closePanel() {
    this.stopMeter();
    this.panel?.remove();
    this.panel = null;
  }

  static scheduleRender() {
    if (!this.panel || this.renderQueued) return;
    this.renderQueued = true;
    window.setTimeout(() => {
      this.renderQueued = false;
      if (this.panel) this.renderPanel(false);
    }, 120);
  }

  static async normalizeState(save = false) {
    const current = game.settings.get(MODULE_ID, "state") || {};
    const merged = foundry?.utils?.mergeObject
      ? foundry.utils.mergeObject(clone(DEFAULT_STATE), clone(current), { inplace: false })
      : { ...clone(DEFAULT_STATE), ...clone(current), banks: { ...clone(DEFAULT_BANKS), ...(current.banks || {}) } };

    merged.banks = merged.banks || clone(DEFAULT_BANKS);
    for (const [bankName, bank] of Object.entries(merged.banks)) {
      bank.name = bank.name || bankName;
      bank.accent = bank.accent || "#d6a64a";
      bank.pads = Array.isArray(bank.pads) ? bank.pads : [];
      for (let i = 0; i < PAD_COUNT; i++) {
        bank.pads[i] = this.normalizePad(bank.pads[i], i);
      }
      bank.pads = bank.pads.slice(0, PAD_COUNT);
    }
    if (!merged.banks[merged.activeBank]) merged.activeBank = Object.keys(merged.banks)[0] || "Dungeon";
    merged.libraryIndex = merged.libraryIndex || { generatedAt: null, files: [] };
    merged.libraryIndex.files = Array.isArray(merged.libraryIndex.files) ? merged.libraryIndex.files : [];
    merged.padMaster = this.clampNumber(merged.padMaster, 0, 1, 0.85);
    merged.loopFade = this.clampNumber(merged.loopFade, 0, 5, 0.6);

    if (save) await game.settings.set(MODULE_ID, "state", merged);
    return merged;
  }

  static normalizePad(pad, index) {
    const fallback = {
      label: `Pad ${index + 1}`,
      sub: "empty",
      icon: "fa-circle",
      kind: "empty",
      query: "",
      volume: 0.8,
      loop: false,
      channel: "interface",
      color: "red"
    };
    const p = { ...fallback, ...(pad || {}) };
    p.label = String(p.label || fallback.label).slice(0, 32);
    p.sub = String(p.sub || "").slice(0, 48);
    p.icon = String(p.icon || fallback.icon).replace(/^fas\s+/, "");
    p.kind = ["empty", "keyword", "file", "track", "command"].includes(p.kind) ? p.kind : "keyword";
    p.volume = this.clampNumber(p.volume, 0, 1, 0.8);
    p.loop = Boolean(p.loop);
    p.channel = ["interface", "music", "environment"].includes(p.channel) ? p.channel : "interface";
    p.color = ["red", "gold", "black", "white", "green", "purple"].includes(p.color) ? p.color : "red";
    return p;
  }

  static async getState() {
    return this.normalizeState(false);
  }

  static async saveState(state, rerender = true) {
    await game.settings.set(MODULE_ID, "state", state);
    if (rerender && this.panel) this.renderPanel(false);
  }

  static async patchState(mutator, rerender = true) {
    const state = await this.getState();
    await mutator(state);
    await this.saveState(state, rerender);
  }

  static renderPanel(fresh = true) {
    this.stopMeter();
    const state = game.settings.get(MODULE_ID, "state") || clone(DEFAULT_STATE);
    const panel = this.panel || document.createElement("section");
    panel.id = "draco-dm-dj";
    panel.className = "draco-dm-dj";
    panel.innerHTML = this.buildPanelHTML(state);

    if (!this.panel) {
      document.body.appendChild(panel);
      this.panel = panel;
      this.applySavedPosition(panel);
    }

    this.bindPanelEvents(panel);
    this.startMeter();
    if (fresh) this.flashPanel();
  }

  static buildPanelHTML(state) {
    const folders = this.getPlaylistFolders();
    const playlists = this.getVisiblePlaylists(state.selectedFolderId);
    const selectedPlaylist = this.getSelectedPlaylist(state, playlists);
    const sounds = this.collectionToArray(selectedPlaylist?.sounds);
    const activeBankName = state.activeBank;
    const activeBank = state.banks?.[activeBankName] || Object.values(state.banks || {})[0] || DEFAULT_BANKS.Dungeon;
    const libraryCount = state.libraryIndex?.files?.length || 0;
    const generated = state.libraryIndex?.generatedAt ? new Date(state.libraryIndex.generatedAt).toLocaleString() : "not scanned";
    const modeLabel = selectedPlaylist ? this.playlistModeLabel(selectedPlaylist) : "-";
    const playingCount = this.countPlayingSounds();
    const accent = activeBank?.accent || "#d6a64a";

    return `
      <div class="ddj-shell" style="--ddj-accent:${this.escapeAttr(accent)}">
        <header class="ddj-header" data-drag-handle>
          <div class="ddj-brand">
            <span class="ddj-brand-mark"><i class="fas fa-dragon"></i></span>
            <div>
              <div class="ddj-title">DRACO DM DJ</div>
              <div class="ddj-subtitle">Foundry Playlist MPC / Soundscape Sampler</div>
            </div>
          </div>
          <div class="ddj-header-actions">
            <button type="button" class="ddj-mini" data-action="refresh" title="Refresh playlists"><i class="fas fa-rotate"></i></button>
            <button type="button" class="ddj-mini ddj-close" data-action="close" title="Close"><i class="fas fa-xmark"></i></button>
          </div>
        </header>

        <div class="ddj-body">
          <section class="ddj-section ddj-deck-section">
            <div class="ddj-section-title"><span>Deck Controls</span><em>${this.escape(modeLabel)} mode</em></div>
            <div class="ddj-deck-grid">
              <label class="ddj-field">
                <span>Playlist Folder</span>
                <select data-change="select-folder">
                  <option value="" ${!state.selectedFolderId ? "selected" : ""}>All playlist folders</option>
                  ${folders.map((f) => `<option value="${this.escapeAttr(f.id)}" ${state.selectedFolderId === f.id ? "selected" : ""}>${this.escape(f.name)}</option>`).join("")}
                </select>
              </label>
              <div class="ddj-button-row ddj-folder-buttons">
                <button type="button" class="ddj-btn" data-action="new-folder"><i class="fas fa-folder-plus"></i> Folder</button>
                <button type="button" class="ddj-btn" data-action="new-playlist"><i class="fas fa-plus"></i> Playlist</button>
              </div>
              <label class="ddj-field ddj-wide">
                <span>Playlist</span>
                <select data-change="select-playlist">
                  ${playlists.length ? playlists.map((p) => `<option value="${this.escapeAttr(p.id)}" ${selectedPlaylist?.id === p.id ? "selected" : ""}>${this.escape(p.name)}</option>`).join("") : `<option value="">No playlists found</option>`}
                </select>
              </label>
              <label class="ddj-field ddj-wide">
                <span>Track / Sound</span>
                <select data-change="select-sound">
                  ${sounds.length ? sounds.map((s) => `<option value="${this.escapeAttr(s.id)}" ${state.selectedSoundId === s.id ? "selected" : ""}>${this.escape(s.name || this.defaultSoundName(s.path))}</option>`).join("") : `<option value="">No sounds in selected playlist</option>`}
                </select>
              </label>
            </div>

            <div class="ddj-transport">
              <button type="button" class="ddj-transport-btn play" data-action="play-track"><i class="fas fa-play"></i><span>Track</span></button>
              <button type="button" class="ddj-transport-btn" data-action="play-playlist"><i class="fas fa-layer-group"></i><span>Playlist</span></button>
              <button type="button" class="ddj-transport-btn" data-action="playlist-next"><i class="fas fa-forward-step"></i><span>Next</span></button>
              <button type="button" class="ddj-transport-btn" data-action="stop-track"><i class="fas fa-stop"></i><span>Stop Track</span></button>
              <button type="button" class="ddj-transport-btn danger" data-action="stop-playlist"><i class="fas fa-square"></i><span>Stop List</span></button>
              <button type="button" class="ddj-transport-btn danger" data-action="stop-everything"><i class="fas fa-power-off"></i><span>All Audio</span></button>
              <button type="button" class="ddj-transport-btn gold" data-action="cycle-mode"><i class="fas fa-repeat"></i><span>Mode</span></button>
              <button type="button" class="ddj-transport-btn" data-action="open-playlist-sheet"><i class="fas fa-gear"></i><span>Config</span></button>
            </div>

            <div class="ddj-meter-wrap">
              <div class="ddj-led ${playingCount ? "on" : ""}"></div>
              <span>${playingCount} playlist sound${playingCount === 1 ? "" : "s"} active</span>
              <div class="ddj-meter"><div class="ddj-meter-fill"></div></div>
            </div>
          </section>

          <section class="ddj-section ddj-mixer-section">
            <div class="ddj-section-title"><span>Mixer / Library</span><em>${libraryCount} indexed files</em></div>
            <div class="ddj-knob-strip">
              ${this.knobHTML("padMaster", "Pad Master", state.padMaster ?? 0.85, "pad-master")}
              ${this.knobHTML("loopFade", "Loop Fade", (state.loopFade ?? 0.6) / 5, "loop-fade")}
              <div class="ddj-library-card">
                <div class="ddj-library-count">${libraryCount}</div>
                <div class="ddj-library-label">indexed files</div>
                <div class="ddj-library-date">${this.escape(generated)}</div>
              </div>
              <div class="ddj-button-stack">
                <button type="button" class="ddj-btn gold" data-action="scan-library" ${this.scanning ? "disabled" : ""}><i class="fas fa-magnifying-glass"></i> ${this.scanning ? "Scanning..." : "Scan Library"}</button>
                <button type="button" class="ddj-btn" data-action="build-presets"><i class="fas fa-wand-magic-sparkles"></i> Build Preset Playlists</button>
              </div>
            </div>
            <div class="ddj-help-line">${this.escape(this.scanMessage || "Right-click a pad to assign a file, playlist track, keyword search, or command.")}</div>
          </section>

          <section class="ddj-section ddj-pad-section">
            <div class="ddj-section-title">
              <span>Sample Pads</span>
              <em>${this.escape(activeBank?.name || activeBankName)}</em>
            </div>
            <div class="ddj-bank-row">
              <label class="ddj-field">
                <span>Bank</span>
                <select data-change="select-bank">
                  ${Object.keys(state.banks || {}).map((name) => `<option value="${this.escapeAttr(name)}" ${name === activeBankName ? "selected" : ""}>${this.escape(state.banks[name].name || name)}</option>`).join("")}
                </select>
              </label>
              <button type="button" class="ddj-btn" data-action="new-bank"><i class="fas fa-clone"></i> New Bank</button>
              <button type="button" class="ddj-btn" data-action="duplicate-bank"><i class="fas fa-copy"></i> Duplicate</button>
              <button type="button" class="ddj-btn" data-action="preload-bank"><i class="fas fa-download"></i> Preload</button>
              <button type="button" class="ddj-btn danger" data-action="stop-pad-loops"><i class="fas fa-stop-circle"></i> Stop Pads</button>
            </div>
            <div class="ddj-pad-grid">
              ${(activeBank.pads || []).map((pad, index) => this.padHTML(pad, index, activeBankName)).join("")}
            </div>
          </section>
        </div>
      </div>`;
  }

  static knobHTML(name, label, value, action) {
    const v = this.clampNumber(value, 0, 1, 0);
    const degrees = -135 + (v * 270);
    const display = name === "loopFade" ? `${Math.round(v * 5 * 10) / 10}s` : `${Math.round(v * 100)}%`;
    return `
      <label class="ddj-knob-wrap">
        <span class="ddj-knob" style="--knob-rot:${degrees}deg"><input type="range" min="0" max="1" step="0.01" value="${v}" data-input="${this.escapeAttr(action)}" aria-label="${this.escapeAttr(label)}"></span>
        <strong>${this.escape(label)}</strong>
        <em>${this.escape(display)}</em>
      </label>`;
  }

  static padHTML(pad, index, bankName) {
    const loopKey = this.loopKey(bankName, index);
    const active = this.activeLoopPads.has(loopKey);
    const kind = pad.kind || "empty";
    const title = this.padTooltip(pad);
    const icon = pad.icon || "fa-circle";
    return `
      <button type="button" class="ddj-pad ${this.escapeAttr(pad.color || "red")} ${active ? "active" : ""} ${kind === "empty" ? "empty" : ""}" data-pad-index="${index}" title="${this.escapeAttr(title)}">
        <span class="ddj-pad-num">${String(index + 1).padStart(2, "0")}</span>
        <i class="fas ${this.escapeAttr(icon)}"></i>
        <strong>${this.escape(pad.label)}</strong>
        <em>${this.escape(pad.sub || kind)}</em>
        <span class="ddj-pad-mode">${pad.loop ? "LOOP" : kind.toUpperCase()}</span>
      </button>`;
  }

  static padTooltip(pad) {
    if (pad.kind === "keyword") return `${pad.label}: keyword search for ${pad.query || pad.label}`;
    if (pad.kind === "file") return `${pad.label}: ${pad.path || "no file assigned"}`;
    if (pad.kind === "track") return `${pad.label}: playlist track`;
    if (pad.kind === "command") return `${pad.label}: command ${pad.command || ""}`;
    return "Empty pad. Right-click to assign.";
  }

  static bindPanelEvents(panel) {
    if (!panel.dataset.eventsBound) {
      panel.dataset.eventsBound = "true";

      panel.addEventListener("click", async (event) => {
        const pad = event.target.closest(".ddj-pad");
        if (pad) {
          await this.triggerPad(Number(pad.dataset.padIndex), event);
          return;
        }
        const button = event.target.closest("[data-action]");
        if (!button || button.disabled) return;
        await this.handleAction(button.dataset.action, button, event);
      });

      panel.addEventListener("contextmenu", async (event) => {
        const pad = event.target.closest(".ddj-pad");
        if (!pad) return;
        event.preventDefault();
        await this.openPadEditor(Number(pad.dataset.padIndex));
      });

      panel.addEventListener("change", async (event) => {
        const control = event.target.closest("[data-change]");
        if (!control) return;
        await this.handleChange(control.dataset.change, control.value);
      });

      panel.addEventListener("input", async (event) => {
        const input = event.target.closest("[data-input]");
        if (!input) return;
        await this.handleInput(input.dataset.input, input.value, input);
      });
    }

    this.makeDraggable(panel);
  }

  static async handleAction(action, button, event) {
    switch (action) {
      case "close": return this.closePanel();
      case "refresh": return this.renderPanel(false);
      case "new-folder": return this.createPlaylistFolder();
      case "new-playlist": return this.createPlaylist();
      case "play-track": return this.playSelectedTrack();
      case "play-playlist": return this.playSelectedPlaylist();
      case "playlist-next": return this.playNext();
      case "stop-track": return this.stopSelectedTrack();
      case "stop-playlist": return this.stopSelectedPlaylist();
      case "stop-everything": return this.stopEverything();
      case "cycle-mode": return this.cycleSelectedPlaylistMode();
      case "open-playlist-sheet": return this.openSelectedPlaylistSheet();
      case "scan-library": return this.scanLibrary();
      case "build-presets": return this.buildPresetPlaylists();
      case "new-bank": return this.createBank();
      case "duplicate-bank": return this.duplicateBank();
      case "preload-bank": return this.preloadActiveBank();
      case "stop-pad-loops": return this.stopAllPadLoops();
      default: console.warn(`${MODULE_TITLE}: unknown action`, action, button, event);
    }
  }

  static async handleChange(change, value) {
    if (change === "select-folder") {
      await this.patchState((state) => {
        state.selectedFolderId = value;
        const visible = this.getVisiblePlaylists(value);
        state.selectedPlaylistId = visible[0]?.id || "";
        state.selectedSoundId = "";
      });
    }
    if (change === "select-playlist") {
      await this.patchState((state) => {
        state.selectedPlaylistId = value;
        const p = game.playlists?.get(value);
        state.selectedSoundId = this.collectionToArray(p?.sounds)[0]?.id || "";
      });
    }
    if (change === "select-sound") {
      await this.patchState((state) => { state.selectedSoundId = value; });
    }
    if (change === "select-bank") {
      await this.patchState((state) => { state.activeBank = value; });
    }
  }

  static async handleInput(input, value, element = null) {
    const numeric = this.clampNumber(Number(value), 0, 1, 0);
    const knob = element?.closest(".ddj-knob");
    const wrap = element?.closest(".ddj-knob-wrap");
    if (knob) knob.style.setProperty("--knob-rot", `${-135 + numeric * 270}deg`);

    if (input === "pad-master") {
      wrap?.querySelector("em") && (wrap.querySelector("em").textContent = `${Math.round(numeric * 100)}%`);
      await this.patchState((state) => { state.padMaster = this.clampNumber(numeric, 0, 1, 0.85); }, false);
    }
    if (input === "loop-fade") {
      const seconds = this.clampNumber(numeric * 5, 0, 5, 0.6);
      wrap?.querySelector("em") && (wrap.querySelector("em").textContent = `${Math.round(seconds * 10) / 10}s`);
      await this.patchState((state) => { state.loopFade = seconds; }, false);
    }
  }

  static async triggerPad(index, event = {}) {
    const state = await this.getState();
    const bankName = state.activeBank;
    const bank = state.banks?.[bankName];
    const pad = bank?.pads?.[index];
    if (!pad) return;

    if (event.shiftKey) return this.openPadEditor(index);
    if (event.altKey) return this.stopPadLoop(bankName, index, state.loopFade);

    if (pad.kind === "empty") return this.openPadEditor(index);
    if (pad.kind === "command") return this.executePadCommand(pad.command, state);

    const resolution = this.resolvePad(pad, { random: true });
    if (!resolution) {
      ui.notifications?.warn(`No audio match for ${pad.label}. Scan your library or right-click the pad to assign a file.`);
      this.pulsePad(index, false);
      return;
    }

    const loopKey = this.loopKey(bankName, index);
    const volume = this.clampNumber((pad.volume ?? 0.8) * (state.padMaster ?? 0.85), 0, 1, 0.8);

    if (pad.kind === "track" && pad.playAsPlaylist && resolution.playlist && resolution.sound) {
      await resolution.playlist.playSound(resolution.sound);
      this.pulsePad(index, true);
      return;
    }

    if (pad.loop) {
      if (this.activeLoopPads.has(loopKey)) await this.stopPadLoop(bankName, index, state.loopFade);
      else await this.playFileBroadcast({ id: loopKey, src: resolution.path, volume, loop: true, channel: pad.channel || "environment", label: pad.label });
    } else {
      await this.playFileBroadcast({ id: `${loopKey}-${Date.now()}`, src: resolution.path, volume, loop: false, channel: pad.channel || "interface", label: pad.label });
    }

    this.pulsePad(index, true);
  }

  static async executePadCommand(command, state) {
    switch (command) {
      case "stop-loops": return this.stopAllPadLoops();
      case "playlist-next": return this.playNext();
      case "stop-everything": return this.stopEverything();
      default: ui.notifications?.warn(`Unknown Draco DM DJ command: ${command || "none"}`);
    }
  }

  static pulsePad(index, success = true) {
    const pad = this.panel?.querySelector(`.ddj-pad[data-pad-index="${index}"]`);
    if (!pad) return;
    pad.classList.remove("hit", "miss");
    void pad.offsetWidth;
    pad.classList.add(success ? "hit" : "miss");
    window.setTimeout(() => pad.classList.remove("hit", "miss"), 320);
  }

  static async playFileBroadcast({ id, src, volume = 0.8, loop = false, channel = "interface", label = "" }) {
    if (!src) return;
    const message = {
      action: "play-file",
      world: game.world?.id,
      sender: game.user?.id,
      id,
      src,
      volume,
      loop,
      channel,
      label
    };
    await this.playFileLocal(message);
    if (game.settings.get(MODULE_ID, "playToPlayers")) {
      game.socket?.emit(SOCKET, { ...message, skipSender: true });
    }
    if (loop) this.activeLoopPads.add(id);
    this.scheduleRender();
  }

  static async playFileLocal(message) {
    const AudioHelper = this.AudioHelperClass;
    if (!AudioHelper?.play) throw new Error("AudioHelper.play is unavailable.");
    const data = {
      src: message.src,
      volume: this.clampNumber(message.volume, 0, 1, 0.8),
      loop: Boolean(message.loop),
      autoplay: true,
      channel: message.channel || "interface"
    };
    const sound = await Promise.resolve(AudioHelper.play(data, false));
    if (message.loop && sound) this.activeLoops.set(message.id, sound);
    return sound;
  }

  static async stopPadLoop(bankName, index, fade = 0) {
    const key = this.loopKey(bankName, index);
    await this.stopFileBroadcast(key, fade);
  }

  static async stopFileBroadcast(id, fade = 0) {
    await this.stopFileLocal(id, fade);
    this.activeLoopPads.delete(id);
    if (game.settings.get(MODULE_ID, "playToPlayers")) {
      game.socket?.emit(SOCKET, { action: "stop-file", world: game.world?.id, sender: game.user?.id, id, fade, skipSender: true });
    }
    this.scheduleRender();
  }

  static async stopFileLocal(id, fade = 0) {
    const sound = this.activeLoops.get(id);
    if (!sound) return;
    try {
      if (fade > 0 && typeof sound.fade === "function") {
        await sound.fade(0, { duration: fade * 1000 });
      }
      if (typeof sound.stop === "function") sound.stop();
      else if (typeof sound.pause === "function") sound.pause();
    } catch (err) {
      console.warn(`${MODULE_TITLE}: could not stop loop`, err);
    }
    this.activeLoops.delete(id);
  }

  static async stopAllPadLoops() {
    const state = await this.getState();
    for (const id of Array.from(this.activeLoopPads)) await this.stopFileLocal(id, state.loopFade ?? 0);
    this.activeLoopPads.clear();
    if (game.settings.get(MODULE_ID, "playToPlayers")) {
      game.socket?.emit(SOCKET, { action: "stop-all-files", world: game.world?.id, sender: game.user?.id, fade: state.loopFade ?? 0, skipSender: true });
    }
    this.scheduleRender();
  }

  static async stopAllFileLoopsLocal(fade = 0) {
    for (const id of Array.from(this.activeLoops.keys())) await this.stopFileLocal(id, fade);
  }

  static async preloadFileLocal(src) {
    const AudioHelper = this.AudioHelperClass;
    if (!src) return;
    if (AudioHelper?.preloadSound) await AudioHelper.preloadSound(src);
    else if (game.audio?.preload) await game.audio.preload(src);
  }

  static async preloadActiveBank() {
    const state = await this.getState();
    const bank = state.banks?.[state.activeBank];
    if (!bank) return;
    let count = 0;
    for (const pad of bank.pads || []) {
      const resolution = this.resolvePad(pad, { random: false });
      if (!resolution?.path) continue;
      count += 1;
      await this.preloadFileLocal(resolution.path).catch(() => null);
      if (game.settings.get(MODULE_ID, "playToPlayers")) {
        game.socket?.emit(SOCKET, { action: "preload-file", world: game.world?.id, sender: game.user?.id, src: resolution.path, skipSender: true });
      }
    }
    ui.notifications?.info(`Preloaded ${count} Draco DM DJ pad source${count === 1 ? "" : "s"}.`);
  }

  static resolvePad(pad, { random = true } = {}) {
    if (!pad || pad.kind === "empty" || pad.kind === "command") return null;

    if (pad.kind === "file") {
      const path = String(pad.path || "").trim();
      return path ? { path, name: pad.label || this.defaultSoundName(path), type: "file" } : null;
    }

    if (pad.kind === "track") {
      const playlist = game.playlists?.get(pad.playlistId);
      const sound = this.getSoundById(playlist, pad.soundId);
      if (!sound?.path) return null;
      return { path: sound.path, name: sound.name || this.defaultSoundName(sound.path), type: "track", playlist, sound };
    }

    const query = pad.query || pad.label || "";
    const candidates = this.searchCatalog(query);
    if (!candidates.length) return null;
    const topScore = candidates[0].score;
    const top = candidates.filter((c) => c.score >= Math.max(1, topScore - 1)).slice(0, 12);
    const pick = random ? top[Math.floor(Math.random() * top.length)] : top[0];
    return pick || null;
  }

  static searchCatalog(query) {
    const terms = String(query || "").toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2);
    if (!terms.length) return [];
    const catalog = this.getCatalog();
    const scored = [];
    for (const item of catalog) {
      const blob = `${item.name || ""} ${item.path || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (blob.includes(term)) score += 2;
        if ((item.name || "").toLowerCase().includes(term)) score += 2;
      }
      if (score > 0) scored.push({ ...item, score });
    }
    scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    return scored;
  }

  static getCatalog() {
    const state = game.settings.get(MODULE_ID, "state") || {};
    const items = [];
    const seen = new Set();

    for (const playlist of this.collectionToArray(game.playlists)) {
      for (const sound of this.collectionToArray(playlist.sounds)) {
        if (!sound?.path || seen.has(sound.path)) continue;
        seen.add(sound.path);
        items.push({
          path: sound.path,
          name: sound.name || this.defaultSoundName(sound.path),
          playlistId: playlist.id,
          soundId: sound.id,
          playlist,
          sound,
          sourceType: "playlist",
          tags: this.tagsFromPath(sound.path)
        });
      }
    }

    for (const file of state.libraryIndex?.files || []) {
      if (!file?.path || seen.has(file.path)) continue;
      seen.add(file.path);
      items.push({
        path: file.path,
        name: file.name || this.defaultSoundName(file.path),
        sourceType: "library",
        tags: file.tags || this.tagsFromPath(file.path)
      });
    }
    return items;
  }

  static async createPlaylistFolder() {
    const name = window.prompt("New playlist folder name", "Draco DJ");
    if (!name) return;
    const FolderClass = this.FolderClass;
    const folder = await FolderClass.create({ name, type: "Playlist" });
    await this.patchState((state) => { state.selectedFolderId = folder.id; });
    ui.notifications?.info(`Created playlist folder: ${name}`);
  }

  static async createPlaylist() {
    const state = await this.getState();
    const name = window.prompt("New playlist name", "Draco DJ Scene");
    if (!name) return;
    const PlaylistClass = this.PlaylistClass;
    const data = { name };
    if (state.selectedFolderId) data.folder = state.selectedFolderId;
    const playlist = await PlaylistClass.create(data);
    await this.patchState((s) => { s.selectedPlaylistId = playlist.id; s.selectedSoundId = ""; });
    ui.notifications?.info(`Created playlist: ${name}`);
  }

  static getSelectedPlaylist(state = null, visible = null) {
    state = state || game.settings.get(MODULE_ID, "state") || {};
    const p = state.selectedPlaylistId ? game.playlists?.get(state.selectedPlaylistId) : null;
    if (p) return p;
    const playlists = visible || this.getVisiblePlaylists(state.selectedFolderId);
    return playlists[0] || null;
  }

  static getSelectedSound(state = null) {
    state = state || game.settings.get(MODULE_ID, "state") || {};
    const playlist = this.getSelectedPlaylist(state);
    const sounds = this.collectionToArray(playlist?.sounds);
    return this.getSoundById(playlist, state.selectedSoundId) || sounds[0] || null;
  }

  static async playSelectedTrack() {
    const state = await this.getState();
    const playlist = this.getSelectedPlaylist(state);
    const sound = this.getSelectedSound(state);
    if (!playlist || !sound) return ui.notifications?.warn("Select a playlist track first.");
    await playlist.playSound(sound);
  }

  static async playSelectedPlaylist() {
    const state = await this.getState();
    const playlist = this.getSelectedPlaylist(state);
    if (!playlist) return ui.notifications?.warn("Select a playlist first.");
    await playlist.playAll();
  }

  static async playNext() {
    const state = await this.getState();
    const playlist = this.getSelectedPlaylist(state);
    if (!playlist) return ui.notifications?.warn("Select a playlist first.");
    const current = this.collectionToArray(playlist.sounds).find((s) => s.playing);
    await playlist.playNext(current?.id);
  }

  static async stopSelectedTrack() {
    const state = await this.getState();
    const playlist = this.getSelectedPlaylist(state);
    const sound = this.getSelectedSound(state);
    if (!playlist || !sound) return ui.notifications?.warn("Select a playlist track first.");
    await playlist.stopSound(sound);
  }

  static async stopSelectedPlaylist() {
    const state = await this.getState();
    const playlist = this.getSelectedPlaylist(state);
    if (!playlist) return ui.notifications?.warn("Select a playlist first.");
    await playlist.stopAll();
  }

  static async stopEverything() {
    await this.stopAllPadLoops();
    for (const playlist of this.collectionToArray(game.playlists)) {
      if (typeof playlist.stopAll === "function") await playlist.stopAll().catch(() => null);
    }
  }

  static async cycleSelectedPlaylistMode() {
    const state = await this.getState();
    const playlist = this.getSelectedPlaylist(state);
    if (!playlist) return ui.notifications?.warn("Select a playlist first.");
    if (typeof playlist.cycleMode === "function") await playlist.cycleMode();
    else ui.notifications?.warn("Playlist mode cycling is unavailable in this Foundry version.");
  }

  static openSelectedPlaylistSheet() {
    const state = game.settings.get(MODULE_ID, "state") || {};
    const playlist = this.getSelectedPlaylist(state);
    if (!playlist) return ui.notifications?.warn("Select a playlist first.");
    if (playlist.sheet?.render) playlist.sheet.render(true);
    else playlist.render?.(true);
  }

  static async scanLibrary() {
    const FilePicker = this.FilePickerClass;
    if (!FilePicker?.browse) return ui.notifications?.error("Foundry FilePicker.browse is unavailable.");
    if (this.scanning) return;

    this.scanning = true;
    this.scanMessage = "Scanning configured Data folders...";
    this.renderPanel(false);

    const paths = this.getLibraryPathSpecs();
    const depth = Number(game.settings.get(MODULE_ID, "scanDepth") ?? 5);
    const seenDirs = new Set();
    const files = [];

    try {
      for (const spec of paths) {
        this.scanMessage = `Scanning ${spec.source}:${spec.target || "/"}`;
        this.scheduleRender();
        const found = await this.scanDirectory(spec.source, spec.target, depth, seenDirs);
        files.push(...found);
      }
      const deduped = [];
      const seen = new Set();
      for (const file of files) {
        if (!file.path || seen.has(file.path)) continue;
        seen.add(file.path);
        deduped.push(file);
      }
      await this.patchState((state) => {
        state.libraryIndex = { generatedAt: new Date().toISOString(), files: deduped };
      }, false);
      this.scanMessage = `Library scan complete: ${deduped.length} audio file${deduped.length === 1 ? "" : "s"}.`;
      ui.notifications?.info(this.scanMessage);
    } catch (err) {
      console.error(`${MODULE_TITLE}: library scan failed`, err);
      this.scanMessage = `Library scan failed: ${err.message || err}`;
      ui.notifications?.error(this.scanMessage);
    } finally {
      this.scanning = false;
      this.renderPanel(false);
    }
  }

  static getLibraryPathSpecs() {
    const raw = String(game.settings.get(MODULE_ID, "libraryPaths") || "audio\nsounds");
    return raw.split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => {
        if (line.includes("|")) {
          const [source, target] = line.split("|");
          return { source: source.trim() || "data", target: (target || "").trim() };
        }
        const match = line.match(/^(data|public|s3):(.*)$/i);
        if (match) return { source: match[1].toLowerCase(), target: match[2].replace(/^\/+/, "") };
        return { source: "data", target: line.replace(/^\/+/, "") };
      });
  }

  static async scanDirectory(source, target, depth, seenDirs) {
    const FilePicker = this.FilePickerClass;
    const normalizedTarget = String(target || "").replace(/^\/+/, "");
    const key = `${source}:${normalizedTarget}`;
    if (seenDirs.has(key) || depth < 0) return [];
    seenDirs.add(key);

    let result;
    try {
      result = await FilePicker.browse(source, normalizedTarget, { extensions: AUDIO_EXTENSIONS });
      const filteredFiles = (result.files || []).filter((path) => this.isAudioPath(path));
      if (!filteredFiles.length) {
        const fallback = await FilePicker.browse(source, normalizedTarget, {});
        const fallbackAudio = (fallback.files || []).filter((path) => this.isAudioPath(path));
        if (fallbackAudio.length || (fallback.dirs || []).length) result = fallback;
      }
    } catch (err) {
      console.warn(`${MODULE_TITLE}: cannot browse ${key}`, err);
      return [];
    }

    const files = (result.files || [])
      .filter((path) => this.isAudioPath(path))
      .map((path) => ({ path, name: this.defaultSoundName(path), tags: this.tagsFromPath(path), source }));

    if (depth === 0) return files;
    for (const dir of result.dirs || []) {
      const sub = typeof dir === "string" ? dir : dir.path || dir.target || "";
      if (!sub) continue;
      const subFiles = await this.scanDirectory(source, sub, depth - 1, seenDirs);
      files.push(...subFiles);
    }
    return files;
  }

  static async buildPresetPlaylists() {
    const state = await this.getState();
    const FolderClass = this.FolderClass;
    const PlaylistClass = this.PlaylistClass;
    let folder = this.getPlaylistFolders().find((f) => f.name === "Draco DJ Presets");
    if (!folder) folder = await FolderClass.create({ name: "Draco DJ Presets", type: "Playlist" });

    let created = 0;
    let soundsCreated = 0;
    for (const [bankName, bank] of Object.entries(state.banks || {})) {
      const tracks = [];
      const seenPaths = new Set();
      for (const pad of bank.pads || []) {
        if (!["keyword", "file", "track"].includes(pad.kind)) continue;
        const resolution = this.resolvePad(pad, { random: false });
        if (!resolution?.path || seenPaths.has(resolution.path)) continue;
        seenPaths.add(resolution.path);
        tracks.push({
          name: `${pad.label} - ${resolution.name || this.defaultSoundName(resolution.path)}`,
          path: resolution.path,
          volume: this.clampNumber(pad.volume, 0, 1, 0.8),
          repeat: Boolean(pad.loop)
        });
      }
      if (!tracks.length) continue;

      const data = { name: `DDJ - ${bank.name || bankName}`, folder: folder.id };
      const mode = this.getSimultaneousMode();
      if (mode !== undefined) data.mode = mode;
      const playlist = await PlaylistClass.create(data);
      await playlist.createEmbeddedDocuments("PlaylistSound", tracks);
      created += 1;
      soundsCreated += tracks.length;
    }

    await this.patchState((s) => { s.selectedFolderId = folder.id; }, false);
    this.renderPanel(false);
    ui.notifications?.info(`Created ${created} preset playlist${created === 1 ? "" : "s"} with ${soundsCreated} sound${soundsCreated === 1 ? "" : "s"}.`);
  }

  static async createBank() {
    const name = window.prompt("New pad bank name", "Custom Scene");
    if (!name) return;
    await this.patchState((state) => {
      const key = this.uniqueBankKey(state, name);
      state.banks[key] = { name, accent: "#d6a64a", pads: Array.from({ length: PAD_COUNT }, (_, i) => this.normalizePad(null, i)) };
      state.activeBank = key;
    });
  }

  static async duplicateBank() {
    const state = await this.getState();
    const bank = state.banks?.[state.activeBank];
    if (!bank) return;
    const name = window.prompt("Duplicate bank as", `${bank.name || state.activeBank} Copy`);
    if (!name) return;
    await this.patchState((s) => {
      const key = this.uniqueBankKey(s, name);
      s.banks[key] = clone(bank);
      s.banks[key].name = name;
      s.activeBank = key;
    });
  }

  static uniqueBankKey(state, name) {
    const base = String(name || "Bank").trim().replace(/\s+/g, "-").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 40) || "Bank";
    let key = base;
    let n = 2;
    while (state.banks[key]) key = `${base}-${n++}`;
    return key;
  }

  static async openPadEditor(index) {
    const state = await this.getState();
    const bankName = state.activeBank;
    const bank = state.banks?.[bankName];
    const pad = clone(bank?.pads?.[index] || this.normalizePad(null, index));
    const overlay = document.createElement("div");
    overlay.className = "ddj-modal-backdrop";
    overlay.innerHTML = this.padEditorHTML(pad, index);
    document.body.appendChild(overlay);

    const form = overlay.querySelector("form");
    const kindSelect = form.querySelector("[name='kind']");
    const playlistSelect = form.querySelector("[name='playlistId']");
    const soundSelect = form.querySelector("[name='soundId']");
    const fileInput = form.querySelector("[name='path']");
    const volumeInput = form.querySelector("[name='volume']");
    const volumeValue = form.querySelector("[data-volume-value]");

    const refreshSoundOptions = () => {
      const playlist = game.playlists?.get(playlistSelect.value);
      const sounds = this.collectionToArray(playlist?.sounds);
      soundSelect.innerHTML = sounds.map((s) => `<option value="${this.escapeAttr(s.id)}">${this.escape(s.name || this.defaultSoundName(s.path))}</option>`).join("") || `<option value="">No sounds</option>`;
      if (pad.soundId && sounds.some((s) => s.id === pad.soundId)) soundSelect.value = pad.soundId;
    };
    refreshSoundOptions();

    const refreshVisibility = () => {
      form.dataset.kind = kindSelect.value;
    };
    refreshVisibility();

    kindSelect.addEventListener("change", refreshVisibility);
    playlistSelect.addEventListener("change", refreshSoundOptions);
    volumeInput.addEventListener("input", () => { volumeValue.textContent = `${Math.round(Number(volumeInput.value) * 100)}%`; });

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay || event.target.closest("[data-modal-close]")) overlay.remove();
    });

    form.querySelector("[data-browse-audio]")?.addEventListener("click", async (event) => {
      event.preventDefault();
      const FilePicker = this.FilePickerClass;
      if (FilePicker) {
        try {
          const picker = new FilePicker({ type: "audio", current: fileInput.value || "", callback: (path) => { fileInput.value = path; } });
          picker.render(true);
          return;
        } catch (err) {
          console.warn(`${MODULE_TITLE}: FilePicker dialog failed`, err);
        }
      }
      const path = window.prompt("Audio file path", fileInput.value || "");
      if (path) fileInput.value = path;
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const next = {
        label: String(data.get("label") || `Pad ${index + 1}`).slice(0, 32),
        sub: String(data.get("sub") || "").slice(0, 48),
        icon: String(data.get("icon") || "fa-circle").replace(/^fas\s+/, ""),
        kind: String(data.get("kind") || "empty"),
        query: String(data.get("query") || ""),
        path: String(data.get("path") || ""),
        playlistId: String(data.get("playlistId") || ""),
        soundId: String(data.get("soundId") || ""),
        command: String(data.get("command") || ""),
        volume: this.clampNumber(Number(data.get("volume")), 0, 1, 0.8),
        loop: data.get("loop") === "on",
        playAsPlaylist: data.get("playAsPlaylist") === "on",
        channel: String(data.get("channel") || "interface"),
        color: String(data.get("color") || "red")
      };
      await this.patchState((s) => { s.banks[bankName].pads[index] = this.normalizePad(next, index); });
      overlay.remove();
    });

    form.querySelector("[data-clear-pad]")?.addEventListener("click", async (event) => {
      event.preventDefault();
      await this.patchState((s) => { s.banks[bankName].pads[index] = this.normalizePad(null, index); });
      overlay.remove();
    });
  }

  static padEditorHTML(pad, index) {
    const playlists = this.collectionToArray(game.playlists);
    const selectedPlaylistId = pad.playlistId || playlists[0]?.id || "";
    return `
      <div class="ddj-modal">
        <form class="ddj-pad-editor">
          <header>
            <div>
              <h2>Edit Pad ${index + 1}</h2>
              <p>Assign this pad to a keyword preset, direct file, playlist sound, or command.</p>
            </div>
            <button type="button" class="ddj-mini ddj-close" data-modal-close><i class="fas fa-xmark"></i></button>
          </header>

          <div class="ddj-editor-grid">
            <label><span>Label</span><input name="label" maxlength="32" value="${this.escapeAttr(pad.label)}"></label>
            <label><span>Subtitle</span><input name="sub" maxlength="48" value="${this.escapeAttr(pad.sub || "")}"></label>
            <label><span>Font Awesome icon</span><input name="icon" value="${this.escapeAttr(pad.icon || "fa-circle")}" placeholder="fa-dragon"></label>
            <label><span>Pad color</span><select name="color">${["red", "gold", "black", "white", "green", "purple"].map((c) => `<option value="${c}" ${pad.color === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
            <label><span>Pad type</span><select name="kind">${["keyword", "file", "track", "command", "empty"].map((k) => `<option value="${k}" ${pad.kind === k ? "selected" : ""}>${k}</option>`).join("")}</select></label>
            <label><span>Channel</span><select name="channel">${["interface", "music", "environment"].map((c) => `<option value="${c}" ${pad.channel === c ? "selected" : ""}>${c}</option>`).join("")}</select></label>
          </div>

          <div class="ddj-kind-panel" data-kind-panel="keyword">
            <label><span>Keyword search terms</span><input name="query" value="${this.escapeAttr(pad.query || "")}" placeholder="dragon roar monster beast"></label>
            <p>Keyword pads randomly pick the best match from Foundry playlists plus the scanned audio library.</p>
          </div>

          <div class="ddj-kind-panel" data-kind-panel="file">
            <label><span>Audio file path</span><input name="path" value="${this.escapeAttr(pad.path || "")}" placeholder="audio/door-creak.ogg"></label>
            <button type="button" class="ddj-btn" data-browse-audio><i class="fas fa-folder-open"></i> Browse</button>
          </div>

          <div class="ddj-kind-panel" data-kind-panel="track">
            <label><span>Playlist</span><select name="playlistId">${playlists.map((p) => `<option value="${this.escapeAttr(p.id)}" ${selectedPlaylistId === p.id ? "selected" : ""}>${this.escape(p.name)}</option>`).join("")}</select></label>
            <label><span>Sound</span><select name="soundId"></select></label>
            <label class="ddj-check"><input type="checkbox" name="playAsPlaylist" ${pad.playAsPlaylist ? "checked" : ""}> Use playlist transport instead of one-shot file trigger</label>
          </div>

          <div class="ddj-kind-panel" data-kind-panel="command">
            <label><span>Command</span><select name="command">
              ${["stop-loops", "playlist-next", "stop-everything"].map((c) => `<option value="${c}" ${pad.command === c ? "selected" : ""}>${c}</option>`).join("")}
            </select></label>
          </div>

          <div class="ddj-editor-grid">
            <label><span>Volume <em data-volume-value>${Math.round((pad.volume ?? 0.8) * 100)}%</em></span><input type="range" min="0" max="1" step="0.01" name="volume" value="${this.escapeAttr(pad.volume ?? 0.8)}"></label>
            <label class="ddj-check"><input type="checkbox" name="loop" ${pad.loop ? "checked" : ""}> Toggle as loop</label>
          </div>

          <footer>
            <button type="button" class="ddj-btn danger" data-clear-pad><i class="fas fa-trash"></i> Clear</button>
            <span></span>
            <button type="button" class="ddj-btn" data-modal-close>Cancel</button>
            <button type="submit" class="ddj-btn gold"><i class="fas fa-floppy-disk"></i> Save Pad</button>
          </footer>
        </form>
      </div>`;
  }

  static getPlaylistFolders() {
    return this.collectionToArray(game.folders)
      .filter((f) => f?.type === "Playlist")
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  static getVisiblePlaylists(folderId = "") {
    const playlists = this.collectionToArray(game.playlists).sort((a, b) => a.name.localeCompare(b.name));
    if (!folderId) return playlists;
    return playlists.filter((p) => this.getDocumentFolderId(p) === folderId);
  }

  static getDocumentFolderId(document) {
    const folder = document?.folder;
    if (!folder) return document?.folderId || "";
    return typeof folder === "string" ? folder : folder.id;
  }

  static getSoundById(playlist, soundId) {
    if (!playlist || !soundId) return null;
    if (playlist.sounds?.get) return playlist.sounds.get(soundId) || null;
    return this.collectionToArray(playlist.sounds).find((s) => s.id === soundId) || null;
  }

  static collectionToArray(collection) {
    if (!collection) return [];
    if (Array.isArray(collection)) return collection;
    if (collection.contents) return Array.from(collection.contents);
    if (collection instanceof Map) return Array.from(collection.values());
    if (typeof collection[Symbol.iterator] === "function") return Array.from(collection);
    return [];
  }

  static countPlayingSounds() {
    let count = 0;
    for (const playlist of this.collectionToArray(game.playlists)) {
      for (const sound of this.collectionToArray(playlist.sounds)) if (sound.playing) count += 1;
    }
    return count;
  }

  static playlistModeLabel(playlist) {
    const mode = playlist?.mode;
    const modes = CONST?.PLAYLIST_MODES || {};
    for (const [key, value] of Object.entries(modes)) if (value === mode) return key.toLowerCase();
    return String(mode ?? "unknown");
  }

  static getSimultaneousMode() {
    const modes = CONST?.PLAYLIST_MODES || {};
    return modes.SIMULTANEOUS ?? modes.simultaneous;
  }

  static isAudioPath(path) {
    if (!path) return false;
    const AudioHelper = this.AudioHelperClass;
    if (AudioHelper?.hasAudioExtension) return AudioHelper.hasAudioExtension(path);
    return AUDIO_EXTENSIONS.some((ext) => String(path).toLowerCase().split("?")[0].endsWith(ext));
  }

  static defaultSoundName(path) {
    const AudioHelper = this.AudioHelperClass;
    if (AudioHelper?.getDefaultSoundName) return AudioHelper.getDefaultSoundName(path);
    const file = String(path || "").split("/").pop() || "Sound";
    return decodeURIComponent(file).replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  }

  static tagsFromPath(path) {
    return String(path || "")
      .toLowerCase()
      .replace(/\.[a-z0-9]+$/i, "")
      .split(/[^a-z0-9]+/)
      .filter((part) => part.length > 2);
  }

  static loopKey(bankName, index) {
    return `${MODULE_ID}:${bankName}:${index}`;
  }

  static makeDraggable(panel) {
    const handle = panel.querySelector("[data-drag-handle]");
    if (!handle || handle.dataset.bound) return;
    handle.dataset.bound = "true";
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;

    const move = (event) => {
      if (!dragging) return;
      const left = Math.max(0, Math.min(window.innerWidth - 80, startLeft + event.clientX - startX));
      const top = Math.max(0, Math.min(window.innerHeight - 60, startTop + event.clientY - startY));
      panel.style.left = `${left}px`;
      panel.style.top = `${top}px`;
      panel.style.right = "auto";
    };

    const up = async () => {
      if (!dragging) return;
      dragging = false;
      document.body.classList.remove("ddj-dragging");
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", up);
      const rect = panel.getBoundingClientRect();
      await game.settings.set(MODULE_ID, "panelPosition", { top: rect.top, left: rect.left, right: null, width: rect.width });
    };

    handle.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button, select, input")) return;
      dragging = true;
      const rect = panel.getBoundingClientRect();
      startX = event.clientX;
      startY = event.clientY;
      startLeft = rect.left;
      startTop = rect.top;
      document.body.classList.add("ddj-dragging");
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
    });
  }

  static applySavedPosition(panel) {
    const pos = game.settings.get(MODULE_ID, "panelPosition") || {};
    panel.style.top = `${Number(pos.top ?? 80)}px`;
    if (pos.left !== null && pos.left !== undefined) {
      panel.style.left = `${Number(pos.left)}px`;
      panel.style.right = "auto";
    } else {
      panel.style.right = `${Number(pos.right ?? 20)}px`;
      panel.style.left = "auto";
    }
    panel.style.width = `${Number(pos.width ?? 720)}px`;
  }

  static startMeter() {
    this.stopMeter();
    this.meterTimer = window.setInterval(() => {
      const fill = this.panel?.querySelector(".ddj-meter-fill");
      if (!fill) return;
      let level = 0;
      try {
        if (typeof game.audio?.getMaxBandLevel === "function") level = game.audio.getMaxBandLevel("all", { ignoreVolume: false }) || 0;
      } catch (_err) {
        level = 0;
      }
      fill.style.width = `${Math.round(this.clampNumber(level, 0, 1, 0) * 100)}%`;
    }, 120);
  }

  static stopMeter() {
    if (this.meterTimer) window.clearInterval(this.meterTimer);
    this.meterTimer = null;
  }

  static flashPanel() {
    this.panel?.classList.add("ddj-awake");
    window.setTimeout(() => this.panel?.classList.remove("ddj-awake"), 450);
  }

  static clampNumber(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  static escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  static escapeAttr(value) {
    return this.escape(value).replace(/`/g, "&#96;");
  }
}

Hooks.once("init", () => DracoDMDJ.init());
Hooks.once("ready", () => DracoDMDJ.ready());
