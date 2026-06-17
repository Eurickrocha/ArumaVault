const BRAND_STYLE_PRESETS = {
  botanico: {
    label: "Botânico",
    description: "Natural, acolhedor e artesanal.",
    settings: {
      colorPrimary: "#2f6f5e",
      colorSecondary: "#9b5e34",
      colorAccent1: "#326d8c",
      colorAccent2: "#8c5a3c",
      colorAccent3: "#d4a76a",
      colorPaper: "#fdf9f3",
      colorSurface: "#ffffff",
      colorPaperDark: "#1c2128",
      colorSurfaceDark: "#22272e",
      fontUiPreset: "Padrão Arumã",
      fontDisplayPreset: "Padrão Arumã",
      brandDensity: "Confortável",
      brandTone: "Natural",
      surfaceStyle: "Suave",
      sidebarStyle: "Imersiva",
      backgroundStyle: "Bruma Botânica",
      radiusStyle: "Arredondado",
      shadowStyle: "Suave"
    }
  },
  editorial: {
    label: "Editorial",
    description: "Mais sofisticado, limpo e autoral.",
    settings: {
      colorPrimary: "#6c513c",
      colorSecondary: "#b18457",
      colorAccent1: "#415a77",
      colorAccent2: "#874c3c",
      colorAccent3: "#dcc3a5",
      colorPaper: "#fbf5ee",
      colorSurface: "#fffdf9",
      colorPaperDark: "#17181d",
      colorSurfaceDark: "#1e2026",
      fontUiPreset: "Clássico literário",
      fontDisplayPreset: "Editorial serifado",
      brandDensity: "Ampla",
      brandTone: "Editorial",
      surfaceStyle: "Vidro",
      sidebarStyle: "Minimalista",
      backgroundStyle: "Grão Editorial",
      radiusStyle: "Orgânico",
      shadowStyle: "Alta"
    }
  },
  laboratorio: {
    label: "Laboratório",
    description: "Preciso, técnico e estruturado.",
    settings: {
      colorPrimary: "#2d6a7a",
      colorSecondary: "#7b8c9a",
      colorAccent1: "#3f88c5",
      colorAccent2: "#6f7f95",
      colorAccent3: "#9fd3c7",
      colorPaper: "#f4f8fb",
      colorSurface: "#fcfeff",
      colorPaperDark: "#121922",
      colorSurfaceDark: "#18212c",
      fontUiPreset: "Sistema limpo",
      fontDisplayPreset: "Técnico mono",
      brandDensity: "Compacta",
      brandTone: "Laboratório",
      surfaceStyle: "Marcado",
      sidebarStyle: "Sólida",
      backgroundStyle: "Grade Técnica",
      radiusStyle: "Reto",
      shadowStyle: "Nítida"
    }
  },
  noturno: {
    label: "Noturno",
    description: "Profundo, dramático e atmosférico.",
    settings: {
      colorPrimary: "#3d8f86",
      colorSecondary: "#c27c52",
      colorAccent1: "#5f8fcb",
      colorAccent2: "#8e5d80",
      colorAccent3: "#e0c27a",
      colorPaper: "#edf2f4",
      colorSurface: "#ffffff",
      colorPaperDark: "#101318",
      colorSurfaceDark: "#171d24",
      fontUiPreset: "Sistema limpo",
      fontDisplayPreset: "Editorial serifado",
      brandDensity: "Confortável",
      brandTone: "Noturno",
      surfaceStyle: "Vidro",
      sidebarStyle: "Imersiva",
      backgroundStyle: "Aura Noturna",
      radiusStyle: "Arredondado",
      shadowStyle: "Alta"
    }
  }
};

// ============================================================================
// ARUMÃ VAULT - ADVANCED EDITION
// Versão 2.2 - Edição de Funcionalidade (Segurança Removida Temporariamente)
// Com suporte a ligações bidirecionais, grafo visual e backlinks
// ============================================================================

const STORAGE_KEY = "aruma-vault-unencrypted";
const THEME_STORAGE_KEY = 'arumaVault.theme';
const UI_PREFS_STORAGE_KEY = 'arumaVault.uiPrefs';
const GRAPH_PREFS_STORAGE_KEY = 'arumaVault.graphPrefs';

const encoder = new TextEncoder();
const decoder = new TextDecoder();
const UTILITY_SECTIONS = new Set(["dashboard", "grafo", "calendario", "configuracoes", "lixeira", "laboratorio", "degustacao", "marca"]);
const MAX_IMAGE_WIDTH = 1200;
const MAX_IMAGE_HEIGHT = 1200;
const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024;
const MAX_BRAND_FONT_SIZE_BYTES = 1.5 * 1024 * 1024;
const MAX_IMPORT_SIZE_BYTES = 50 * 1024 * 1024;
const AUTOSAVE_DELAY_MS = 1200;
const STATUS_MESSAGE_TIMEOUT_MS = 3200;
const VAULT_SCHEMA_VERSION = 3;
const DEFAULT_VIEW_SETTINGS = Object.freeze({
  sortBy: "modifiedAt_desc",
  filter: "",
  tag: "",
  family: "",
  collection: ""
});
const DEFAULT_BRAND_SETTINGS = {
  vaultName: "Arumã",
  vaultSlogan: "Vault",
  colorPrimary: "#2f6f5e",
  colorSecondary: "#9b5e34",
  colorAccent1: "#326d8c",
  colorAccent2: "#8c5a3c",
  colorAccent3: "#d4a76a",
  colorPaper: "#fdf9f3",
  colorSurface: "#ffffff",
  colorPaperDark: "#1c2128",
  colorSurfaceDark: "#22272e",
  fontUiPreset: "Padrão Arumã",
  fontDisplayPreset: "Padrão Arumã",
  brandDensity: "Confortável",
  brandTone: "Natural",
  surfaceStyle: "Suave",
  sidebarStyle: "Imersiva",
  backgroundStyle: "Bruma Botânica",
  radiusStyle: "Arredondado",
  shadowStyle: "Suave"
};
const BRAND_FONT_STACKS = {
  "Padrão Arumã": {
    ui: '"Melfira", Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif',
    display: '"Montserrat", Didot, "Bodoni MT", Garamond, "Times New Roman", serif'
  },
  "Sistema limpo": {
    ui: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  },
  "Editorial serifado": {
    ui: 'Georgia, "Times New Roman", serif',
    display: 'Didot, "Bodoni MT", Georgia, "Times New Roman", serif'
  },
  "Clássico literário": {
    ui: 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, serif',
    display: 'Garamond, Georgia, "Times New Roman", serif'
  },
  "Técnico mono": {
    ui: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace',
    display: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace'
  }
};

// ============================================================================
// ESTADO GLOBAL
// ============================================================================
let debouncedAutoSave = null;
let labTimerInterval = null;
let labTimerElapsedMs = 0;
let labTimerStartedAt = null;
let vault = {
  data: {},
  brandSettings: {},
  currentSection: "dashboard",
  currentRecordId: null,
  isLocked: false, // Aplicação começa desbloqueada
  isEditorDirty: false,
  networkInstance: null,
  graphPhysicsEnabled: true,
  graphData: null,
  selectedNode: null,
  linkPreviewTimeout: null,
  linkPreviewElement: null,
  linkSuggestionMenu: null,
  viewSettings: {} // Para salvar ordenação e filtros por seção
};

// ============================================================================
// UTILITÁRIOS DE CRIPTOGRAFIA
// (Removida temporariamente)
// ============================================================================

function debounce(func, delay) {
  let timeout;
  const debounced = function(...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), delay);
  };
  debounced.cancel = () => clearTimeout(timeout);
  return debounced;
}

function readStoredJSON(key, fallback = {}) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch (err) {
    console.warn(`Não foi possível ler preferências em ${key}:`, err);
    return fallback;
  }
}

function writeStoredJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Não foi possível salvar preferências em ${key}:`, err);
  }
}

const OLFACTORY_FAMILY_COLORS = {
  "Especiarias": "#9b5e34", // Copper
  "Amadeiradas": "#7564a6", // Violet
  "Balsâmicas e Resinosas": "#326d8c", // Blue
  "Aromáticas e Herbais": "#2f6f5e", // Sage
  "Florais": "#b34b3d", // Clay
  "Coníferas": "#4a7c59", // Darker green
  "Couro e Tabaco": "#6b4a2e", // Darker brown
  "Verdes": "#5e8c6a", // Medium green
  "Âmbar e Orientais": "#a67c5b", // Amber-like
  "Gourmand": "#d4a76a", // Lighter brown/gold
  "Incensados": "#8c8c8c" // Grey
};

/**
 * Determina a cor do texto (preto ou branco) para um dado fundo hexadecimal.
 */
function getContrastYIQ(hexcolor){
    hexcolor = hexcolor.replace("#", "");
    var r = parseInt(hexcolor.substr(0,2),16);
    var g = parseInt(hexcolor.substr(2,2),16);
    var b = parseInt(hexcolor.substr(4,2),16);
    var yiq = ((r*299)+(g*587)+(b*114))/1000;
    return (yiq >= 128) ? 'var(--ink)' : 'white'; // Usa --ink para cores claras, branco para escuras
}

function sanitizeHTML(str) {
  if (str === null || str === undefined) return "";
  str = repairMojibakeText(str);
  const temp = document.createElement("div");
  temp.textContent = String(str);
  return temp.innerHTML
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function repairMojibakeText(value) {
  let text = String(value ?? "");
  if (!/[ÃÂð�]/.test(text)) return text;

  for (let index = 0; index < 2; index += 1) {
    try {
      const decoded = decodeURIComponent(escape(text));
      if (!decoded || decoded === text) break;
      text = decoded;
    } catch (err) {
      break;
    }
  }

  return text
    .replace(/Â(?=\S)/g, "")
    .replace(/â€”/g, "—")
    .replace(/â€“/g, "–")
    .replace(/â€˜/g, "‘")
    .replace(/â€™/g, "’")
    .replace(/â€œ/g, "“")
    .replace(/â€/g, "”");
}

function sanitizeURL(url) {
  const value = String(url || "").trim();
  try {
    const parsed = new URL(value, window.location.href);
    if (!["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) return "#";
    return parsed.href;
  } catch (err) {
    return "#";
  }
}

function stripDiacritics(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function normalizeText(value) {
  return stripDiacritics(value).toLocaleLowerCase("pt-BR");
}

function toDataToken(value) {
  return normalizeText(value).replace(/\s+/g, "-");
}

const ICONS = {
  atom: '<circle cx="12" cy="12" r="1.8"></circle><ellipse cx="12" cy="12" rx="8" ry="3.2"></ellipse><ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(60 12 12)"></ellipse><ellipse cx="12" cy="12" rx="8" ry="3.2" transform="rotate(120 12 12)"></ellipse>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 1 4 16.5z"></path><path d="M4 16.5A2.5 2.5 0 0 0 6.5 19H20"></path>',
  bottle: '<path d="M10 2h4v4l2 2v11a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3V8l2-2z"></path><path d="M9 13h6"></path>',
  box: '<path d="M21 8.5 12 3 3 8.5 12 14z"></path><path d="M3 8.5V16l9 5 9-5V8.5"></path><path d="M12 14v7"></path>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M16 3v4M8 3v4M3 10h18"></path>',
  chart: '<path d="M4 19V5"></path><path d="M4 19h16"></path><path d="M8 16v-5M12 16V8M16 16v-8"></path>',
  "chevron-left": '<path d="m15 18-6-6 6-6"></path>',
  "chevron-right": '<path d="m9 18 6-6-6-6"></path>',
  download: '<path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path>',
  edit: '<path d="M12 20h9"></path><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"></path>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path>',
  flask: '<path d="M9 3h6"></path><path d="M10 3v5l-5.5 9.5A3 3 0 0 0 7 22h10a3 3 0 0 0 2.5-4.5L14 8V3"></path><path d="M7 16h10"></path>',
  grid: '<rect x="4" y="4" width="6" height="6"></rect><rect x="14" y="4" width="6" height="6"></rect><rect x="4" y="14" width="6" height="6"></rect><rect x="14" y="14" width="6" height="6"></rect>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 4v6h6"></path><path d="M12 7v5l3 2"></path>',
  layers: '<path d="m12 2 9 5-9 5-9-5z"></path><path d="m3 12 9 5 9-5"></path><path d="m3 17 9 5 9-5"></path>',
  leaf: '<path d="M5 21c8-2 14-8 16-18C11 5 5 11 3 19"></path><path d="M9 15c2-2 4-4 8-6"></path>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"></path><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"></path>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"></path><path d="M3 6h.01M3 12h.01M3 18h.01"></path>',
  network: '<circle cx="6" cy="6" r="3"></circle><circle cx="18" cy="6" r="3"></circle><circle cx="12" cy="18" r="3"></circle><path d="M8.5 7.5 11 15M15.5 7.5 13 15M9 6h6"></path>',
  package: '<path d="m16.5 9.4-9-5.2"></path><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><path d="M3.3 7 12 12l8.7-5"></path><path d="M12 22V12"></path>',
  play: '<path d="m8 5 11 7-11 7z"></path>',
  plus: '<path d="M12 5v14M5 12h14"></path>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><path d="M17 21v-8H7v8M7 3v5h8"></path>',
  search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>',
  settings: '<circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9A1.7 1.7 0 0 0 21 10h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"></path>',
  signature: '<path d="M3 17c3-9 5-9 6-1 1 7 4 2 5-1 2-6 4-5 5 1"></path><path d="M3 21h18"></path>',
  sparkle: '<path d="M12 2 14.6 9.4 22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6z"></path>',
  "star-fill": '<polygon points="12 2 15 8.5 22 9.2 16.7 14 18.2 21 12 17.4 5.8 21 7.3 14 2 9.2 9 8.5 12 2" fill="currentColor"></polygon>',
  timer: '<circle cx="12" cy="13" r="8"></circle><path d="M12 9v5l3 2"></path><path d="M9 2h6"></path>',
  trash: '<path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M19 6l-1 15H6L5 6"></path><path d="M10 11v6M14 11v6"></path>',
  upload: '<path d="M12 21V9"></path><path d="m7 14 5-5 5 5"></path><path d="M5 3h14"></path>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.9"></path><path d="M16 3.1a4 4 0 0 1 0 7.8"></path>',
  x: '<path d="M18 6 6 18M6 6l12 12"></path>',
  zoom: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5M11 8v6M8 11h6"></path>'
};

function renderIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach(el => {
    const name = el.dataset.icon;
    const icon = ICONS[name];
    if (!icon) return;
    if (el.dataset.iconRendered === name) return;

    el.classList.add("icon");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
    el.dataset.iconRendered = name;
  });
}

function getColorForSection(section) {
  const colors = {
    materias: '#2f6f5e', // Sage
    tinturas: '#2f6f5e', // Sage
    acordes: '#7564a6', // Violet
    perfumes: '#9b5e34', // Copper
    produtos: '#326d8c', // Blue
    embalagens: '#8c5a3c', // Spice
    assinaturas: '#b34b3d', // Clay
    estoque: '#d4a76a', // Amber
    ensaios: '#68726d', // Muted
    fornecedores: '#68726d', // Muted
    quimicos: '#68726d', // Muted
    links: '#68726d', // Muted
    biblioteca: '#68726d', // Muted,
  };
  return colors[section] || '#ccc';
}

async function resizeImage(file, maxWidth = MAX_IMAGE_WIDTH, maxHeight = MAX_IMAGE_HEIGHT) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type?.startsWith("image/")) {
      reject(new Error("Selecione um arquivo de imagem válido."));
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      reject(new Error("Imagem muito grande. Use uma imagem com até 8 MB."));
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, width, height);

        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.onerror = () => reject(new Error("Não foi possível ler a imagem."));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error("Não foi possível abrir o arquivo."));
    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes) {
  const size = Number(bytes) || 0;
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

function readFontFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("Selecione um arquivo de fonte."));
      return;
    }

    const allowedExtensions = /\.(woff2?|ttf|otf)$/i;
    const allowedTypes = [
      "font/woff",
      "font/woff2",
      "font/ttf",
      "font/otf",
      "application/font-woff",
      "application/x-font-ttf",
      "application/x-font-otf",
      "application/octet-stream"
    ];

    if (!allowedExtensions.test(file.name) && !allowedTypes.includes(file.type)) {
      reject(new Error("Use uma fonte .woff, .woff2, .ttf ou .otf."));
      return;
    }

    if (file.size > MAX_BRAND_FONT_SIZE_BYTES) {
      reject(new Error(`Fonte muito grande. Limite: ${formatBytes(MAX_BRAND_FONT_SIZE_BYTES)}.`));
      return;
    }

    const reader = new FileReader();
    reader.onload = event => resolve({
      dataUrl: event.target.result,
      name: file.name,
      size: file.size
    });
    reader.onerror = () => reject(new Error("Não foi possível abrir a fonte."));
    reader.readAsDataURL(file);
  });
}

function showConfirmDialog({ title, message, confirmText = 'Confirmar', cancelText = 'Cancelar' }) {
  return new Promise((resolve) => {
    const dialog = document.getElementById('confirm-dialog');
    if (!dialog) return resolve(false);

    dialog.querySelector('#confirm-title').textContent = title;
    dialog.querySelector('#confirm-message').textContent = message;
    dialog.querySelector('#confirm-ok').textContent = confirmText;
    dialog.querySelector('#confirm-cancel').textContent = cancelText;

    const handleClose = () => {
      dialog.removeEventListener('close', handleClose);
      resolve(dialog.returnValue === 'confirm');
    };

    dialog.addEventListener('close', handleClose);
    dialog.showModal();
  });
}

function showPromptDialog({ title, message, placeholder, confirmText = 'Confirmar', requiredPattern, defaultValue = '' }) {
  return new Promise((resolve) => {
    const dialog = document.getElementById('prompt-dialog');
    if (!dialog) return resolve(null);

    dialog.querySelector('#prompt-title').textContent = title;
    dialog.querySelector('#prompt-message').textContent = message;
    const input = dialog.querySelector('#prompt-input');
    input.placeholder = placeholder;
    input.value = defaultValue;
    input.pattern = requiredPattern;
    dialog.querySelector('#prompt-ok').textContent = confirmText;

    const handleClose = () => {
      dialog.removeEventListener('close', handleClose);
      if (dialog.returnValue === 'confirm' && input.checkValidity()) {
        resolve(input.value);
      } else {
        resolve(null);
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.showModal();
  });
}

function showSelectSectionDialog({ title, message, noteTitle }) {
  return new Promise((resolve) => {
    const dialog = document.getElementById('select-section-dialog');
    if (!dialog) return resolve(null);

    dialog.querySelector('#select-section-title').textContent = title;
    dialog.querySelector('#select-section-message').textContent = `${message} "${noteTitle}"`;
    const select = dialog.querySelector('#select-section-input');

    // Populate select with creatable sections
    select.innerHTML = SECTION_DEFS
      .filter(s => s.fields && s.fields.length > 0 && !UTILITY_SECTIONS.has(s.key))
      .map(s => `<option value="${s.key}">${s.title}</option>`)
      .join('');

    const handleClose = () => {
      dialog.removeEventListener('close', handleClose);
      if (dialog.returnValue === 'confirm') {
        resolve(select.value);
      } else {
        resolve(null);
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.showModal();
  });
}

function showExportDialog() {
  return new Promise((resolve) => {
    const dialog = document.getElementById('export-dialog');
    if (!dialog) return resolve(null);

    const select = dialog.querySelector('#export-type-select');
    const formatSelect = dialog.querySelector('#export-format-select');
    const description = dialog.querySelector('#export-description');

    if (!select || !description) return resolve(null);

    select.innerHTML = EXPORT_PRESETS.map(preset =>
      `<option value="${sanitizeHTML(preset.id)}">${sanitizeHTML(preset.title)}</option>`
    ).join('');

    const updateDescription = () => {
      const preset = EXPORT_PRESET_MAP.get(select.value) || EXPORT_PRESETS[0];
      description.innerHTML = `
        <strong>${sanitizeHTML(preset.title)}</strong>
        <span>${sanitizeHTML(preset.description)}</span>
      `;
    };

    select.value = EXPORT_PRESETS[0]?.id || '';
    updateDescription();
    select.onchange = updateDescription;

    const handleClose = () => {
      dialog.removeEventListener('close', handleClose);
      resolve(dialog.returnValue === 'confirm' ? { presetId: select.value, format: formatSelect ? formatSelect.value : 'json' } : null);
    };

    dialog.addEventListener('close', handleClose);
    dialog.showModal();
  });
}

// ============================================================================
// ANÁLISE DE LIGAÇÕES
// ============================================================================

/**
 * Extrai todas as ligações [[nota]] do texto
 */
const WIKI_LINK_REGEX = /\[\[([^\[\]]+)\]\]/g;
const SKIP_CONNECTION_FIELDS = new Set(["history", "imagem", "fotoTinturaPronta"]);
const IDENTITY_FIELDS = new Set(["title", "codigo"]);
const MENTION_SKIP_FIELDS = new Set(["tags", "favorito", "arquivado", ...IDENTITY_FIELDS]);
const recordMentionAliasCache = new WeakMap();

function parseWikiLinkValue(value) {
  const [targetPart, ...labelParts] = String(value || "").split("|");
  const target = targetPart.trim().replace(/\s+/g, " ");
  const label = (labelParts.join("|").trim() || target).replace(/\s+/g, " ");

  return { target, label };
}

function parseWikiLinks(text) {
  if (!text) return [];

  const regex = new RegExp(WIKI_LINK_REGEX);
  const links = [];
  let match;

  while ((match = regex.exec(String(text))) !== null) {
    const parsed = parseWikiLinkValue(match[1]);
    if (!parsed.target) continue;

    links.push({
      ...parsed,
      raw: match[0],
      index: match.index
    });
  }

  return links;
}

function extractLinks(text) {
  return parseWikiLinks(text).map(link => link.target);
}

function extractExternalLinks(text) {
  if (!text) return [];
  const regex = /\bhttps?:\/\/[^\s<>"')\]]+/gi;
  const links = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    links.push(match[0].replace(/[.,;:!?]+$/, ""));
  }
  return Array.from(new Set(links));
}

function normalizeTitle(value) {
  return normalizeText(String(value || "")
    .replace(/^\[\[|\]\]$/g, "")
    .split("|")[0]
    .trim()
    .replace(/\s+/g, " "));
}

function getRecordLookupValues(record) {
  return [
    record?.title,
    record?.codigo,
    record?.codigoTeste,
    record?.nomePopular,
    record?.nomeCientifico,
    record?.cas,
    record?.lote
  ]
    .map(value => String(value || "").trim())
    .filter(Boolean);
}

function getSectionDef(section) {
  return SECTION_DEFS.find(item => item.key === section);
}

function isContentSection(section) {
  const sectionDef = getSectionDef(section);
  return Boolean(sectionDef?.fields?.length) && !UTILITY_SECTIONS.has(section);
}

function getAllVaultRecords({ includeTrash = false } = {}) {
  const records = [];
  for (const [section, items] of Object.entries(vault.data)) {
    if (!Array.isArray(items)) continue;
    if (section === "lixeira" && !includeTrash) continue;
    if (!isContentSection(section) && section !== "lixeira") continue;

    items.forEach(record => {
      if (record && typeof record === "object" && record.id) {
        records.push({ ...record, section });
      }
    });
  }
  return records;
}

function getRecordKey(record) {
  return `${record.section}:${record.id}`;
}

function getRecordSectionLabel(section) {
  return getSectionDef(section)?.singular || section;
}

function getRecordWikiLinkValue(recordOrTitle) {
  if (!recordOrTitle) return "";

  if (typeof recordOrTitle === "string") return recordOrTitle.trim();

  const target = String(recordOrTitle.codigo || recordOrTitle.codigoTeste || recordOrTitle.title || "").trim();
  const label = String(recordOrTitle.title || target).trim();

  if (!target || normalizeTitle(target) === normalizeTitle(label)) return label;
  return `${target}|${label}`;
}

function getRecordPrimaryText(record) {
  return record.descricao || record.conteudo || record.intencao || record.resumo || record.conceito || record.notas || "";
}

function collectTextValues(value, parts = []) {
  if (typeof value === "string") {
    if (!value.startsWith("data:image/")) parts.push(value);
    return parts;
  }

  if (Array.isArray(value)) {
    value.forEach(item => collectTextValues(item, parts));
    return parts;
  }

  if (value && typeof value === "object") {
    Object.values(value).forEach(item => collectTextValues(item, parts));
  }

  return parts;
}

function getRecordTextValues(record, { includeIdentity = true, includeTags = true } = {}) {
  const parts = [];

  for (const [key, value] of Object.entries(record || {})) {
    if (SKIP_CONNECTION_FIELDS.has(key)) continue;
    if (!includeIdentity && IDENTITY_FIELDS.has(key)) continue;
    if (!includeTags && key === "tags") continue;
    collectTextValues(value, parts);
  }

  return parts;
}

function getRecordSearchText(record) {
  return normalizeText(getRecordTextValues(record).join(" "));
}

/**
 * Encontra todos os links em um registro
 */
function addLinkEntry(map, title, meta = {}) {
  const normalized = normalizeTitle(title);
  if (!normalized || map.has(normalized)) return;

  map.set(normalized, {
    title: String(title || "").trim(),
    label: meta.label || String(title || "").trim(),
    raw: meta.raw || "",
    field: meta.field || ""
  });
}

function getLinkRelationGroup(linkEntry) {
  const field = String(linkEntry?.field || "").trim();
  if (field === "solvente") return "solvent";
  if (field === "formula") return "formula";
  return "general";
}

function getRecordLinkEntries(record) {
  const links = new Map();

  for (const [key, value] of Object.entries(record || {})) {
    if (SKIP_CONNECTION_FIELDS.has(key)) continue;

    collectTextValues(value).forEach(textValue => {
      parseWikiLinks(textValue).forEach(link => {
        addLinkEntry(links, link.target, { label: link.label, raw: link.raw, field: key });
      });
    });
  }

  if (Array.isArray(record?.formula)) {
    record.formula.forEach(item => {
      const material = String(item?.material || "").trim();
      if (!material || parseWikiLinks(material).length > 0) return;

      const directMatch = findRecordByTitle(material);
      if (directMatch) addLinkEntry(links, directMatch.title, { label: material, field: "formula" });
    });
  }

  if (record?.section === "estoque") {
    const stockTitle = String(record.title || "").trim();
    if (stockTitle && parseWikiLinks(stockTitle).length === 0) {
      const stockMaterial = findFormulaMaterialRecord(stockTitle);
      if (stockMaterial && stockMaterial.section !== "estoque") {
        addLinkEntry(links, getRecordWikiLinkValue(stockMaterial), {
          label: stockMaterial.title,
          field: "title"
        });
      }
    }
  }

  return Array.from(links.values());
}

function getRecordLinks(record) {
  return getRecordLinkEntries(record).map(link => link.title);
}
function getRecordExternalLinks(record) {
  const links = new Set();
  getRecordTextValues(record).forEach(value => {
    extractExternalLinks(value).forEach(link => links.add(link));
  });
  return Array.from(links);
}

function stripWikiLinks(text) {
  return String(text || "").replace(WIKI_LINK_REGEX, " ");
}

function isUsefulMentionTerm(term) {
  const normalized = normalizeTitle(term);
  if (!normalized) return false;
  if (normalized.length >= 5) return true;
  if (normalized.length >= 4 && /[\s-]/.test(String(term))) return true;
  return normalized.length >= 3 && /\d/.test(normalized);
}

function isMentionBoundary(char) {
  return !char || !/[a-z0-9]/i.test(char);
}

function findTermInText(haystack, term) {
  const normalizedHaystack = normalizeText(haystack);
  const normalizedTerm = normalizeTitle(term);

  if (!isUsefulMentionTerm(normalizedTerm)) return false;

  let index = normalizedHaystack.indexOf(normalizedTerm);
  while (index !== -1) {
    const before = normalizedHaystack[index - 1] || "";
    const after = normalizedHaystack[index + normalizedTerm.length] || "";

    if (isMentionBoundary(before) && isMentionBoundary(after)) {
      return true;
    }

    index = normalizedHaystack.indexOf(normalizedTerm, index + normalizedTerm.length);
  }

  return false;
}

function getRecordMentionAliases(record) {
  if (recordMentionAliasCache.has(record)) {
    return recordMentionAliasCache.get(record);
  }

  const aliases = [
    record.title,
    record.codigo,
    record.codigoTeste,
    record.nomePopular,
    record.nomeCientifico,
    record.cas,
    record.lote
  ];

  const unique = new Map();

  aliases.forEach(alias => {
    const value = String(alias || "").trim();
    const normalized = normalizeTitle(value);
    if (value && isUsefulMentionTerm(value) && !unique.has(normalized)) {
      unique.set(normalized, value);
    }
  });

  const result = Array.from(unique.values()).sort((a, b) => b.length - a.length);
  recordMentionAliasCache.set(record, result);
  return result;
}

function getRecordMentionText(record) {
  const parts = [];

  for (const [key, value] of Object.entries(record || {})) {
    if (SKIP_CONNECTION_FIELDS.has(key) || MENTION_SKIP_FIELDS.has(key)) continue;
    collectTextValues(value, parts);
  }

  return stripWikiLinks(parts.join(" ")).replace(/\bhttps?:\/\/[^\s<>"')\]]+/gi, " ");
}

function findRecordMentions(sourceRecord, candidates, existingKeys = new Set()) {
  const sourceKey = getRecordKey(sourceRecord);
  const text = getRecordMentionText(sourceRecord);

  if (!text.trim()) return [];

  const mentions = [];

  candidates.forEach(candidate => {
    const candidateKey = getRecordKey(candidate);
    if (candidateKey === sourceKey || existingKeys.has(candidateKey)) return;

    const match = getRecordMentionAliases(candidate).find(alias => findTermInText(text, alias));
    if (!match) return;

    mentions.push({
      title: candidate.title,
      record: candidate,
      key: candidateKey,
      match
    });
  });

  return mentions;
}

/**
 * Encontra backlinks (notas que apontam para a atual)
 */
function findBacklinks(targetTitle, section) {
  const backlinks = [];
  const targetKey = normalizeTitle(targetTitle);
  for (const [sec, records] of Object.entries(vault.data)) {
    if (!Array.isArray(records)) continue;
    for (const record of records) {
      if (!record || typeof record !== "object") continue;
      const links = getRecordLinks(record);
      if (links.some(link => normalizeTitle(link) === targetKey)) {
        backlinks.push({ title: record.title, section: sec, id: record.id });
      }
    }
  }
  return backlinks;
}

/**
 * Encontra o ID de um registro pelo título
 */
function findRecordByTitle(title) {
  const normalizedTitle = normalizeTitle(title);
  if (!normalizedTitle) return null;
  let normalizedMatch = null;

  for (const [section, records] of Object.entries(vault.data)) {
    if (!Array.isArray(records)) continue;

    const found = records.find(r => {
      if (!r || typeof r !== "object") return false;
      return getRecordLookupValues(r).some(value => value === title);
    });

    if (found) return { ...found, section };

    if (!normalizedMatch) {
      const candidate = records.find(r => {
        if (!r || typeof r !== "object") return false;
        return getRecordLookupValues(r).some(value => normalizeTitle(value) === normalizedTitle);
      });

      if (candidate) normalizedMatch = { ...candidate, section };
    }
  }

  return normalizedMatch;
}

/**
 * Renderiza links em HTML com tratamento de ligações faltantes
 */
function renderLinksInHTML(text) {
  if (!text) return '';

  const linkRegex = /(\[\[[^\[\]]+\]\]|\bhttps?:\/\/[^\s<>"')\]]+)/gi;
  const parts = String(text).split(linkRegex);

  return parts.map(part => {
    if (!part) return '';

    if (part.startsWith('[[') && part.endsWith(']]')) {
      const wikiLink = parseWikiLinkValue(part.substring(2, part.length - 2));
      const wikiTitle = wikiLink.target;
      const displayTitle = wikiLink.label || wikiTitle;
      const record = findRecordByTitle(wikiTitle);

      return record
        ? `<span class="link-wrapper"><a href="#" data-link-section="${sanitizeHTML(record.section)}" data-link-id="${sanitizeHTML(record.id)}" class="link-marker" title="${sanitizeHTML(wikiTitle)}">${sanitizeHTML(displayTitle)}</a></span>`
        : `<span class="link-wrapper"><a href="#" class="missing-link" data-create-note-title="${sanitizeHTML(wikiTitle)}" title="Criar nota: ${sanitizeHTML(wikiTitle)}">${sanitizeHTML(displayTitle)}</a></span>`;
    }

    if (part.toLowerCase().startsWith('http')) {
      const cleanUrl = part.replace(/[.,;:!?]+$/, "");
      const safeUrl = sanitizeURL(cleanUrl);
      const displayUrl = cleanUrl.length > 50 ? cleanUrl.substring(0, 47) + '...' : cleanUrl;

      return `<a href="${sanitizeHTML(safeUrl)}" target="_blank" rel="noopener noreferrer" class="link-marker" title="${sanitizeHTML(cleanUrl)}">${sanitizeHTML(displayUrl)}</a>`;
    }

    return sanitizeHTML(part);
  }).join('');
}

function buildConnectionIndex() {
  const records = getAllVaultRecords();
  const recordMap = new Map();
  const incoming = new Map();
  const outgoing = new Map();
  const mentions = new Map();
  const mentionedBy = new Map();
  const broken = new Map();
  const external = new Map();
  const edges = [];
  const linkEdges = [];
  const mentionEdges = [];
  const edgeKeys = new Set();
  const sectionCounts = new Map();

  records.forEach(record => {
    const key = getRecordKey(record);
    recordMap.set(key, record);
    incoming.set(key, []);
    outgoing.set(key, []);
    mentions.set(key, []);
    mentionedBy.set(key, []);
    broken.set(key, []);
    external.set(key, getRecordExternalLinks(record));

    const currentSection = sectionCounts.get(record.section) || { records: 0, links: 0, mentions: 0 };
    currentSection.records += 1;
    sectionCounts.set(record.section, currentSection);
  });

  records.forEach(record => {
    const sourceKey = getRecordKey(record);
    const currentSection = sectionCounts.get(record.section) || { records: 0, links: 0, mentions: 0 };
    const linkEntries = getRecordLinkEntries(record);
    currentSection.links += linkEntries.length;
    sectionCounts.set(record.section, currentSection);

    linkEntries.forEach(linkEntry => {
      const target = findRecordByTitle(linkEntry.title);

      if (!target) {
        broken.get(sourceKey).push({ ...linkEntry, source: record });
        return;
      }

      const targetKey = getRecordKey(target);

      if (!recordMap.has(targetKey)) {
        broken.get(sourceKey).push({ ...linkEntry, source: record });
        return;
      }

      const edgeKey = `${sourceKey}->${targetKey}`;
      if (edgeKeys.has(edgeKey)) return;

      edgeKeys.add(edgeKey);
      const edge = {
        from: sourceKey,
        to: targetKey,
        title: linkEntry.label && normalizeTitle(linkEntry.label) !== normalizeTitle(target.title)
          ? `${linkEntry.label} -> ${target.title}`
          : target.title,
        type: "link",
        field: linkEntry.field,
        relationGroup: getLinkRelationGroup(linkEntry)
      };

      edges.push(edge);
      linkEdges.push(edge);
      outgoing.get(sourceKey).push({ ...linkEntry, record: target, key: targetKey, type: "link", relationGroup: edge.relationGroup });
      incoming.get(targetKey).push({ title: record.title, record, key: sourceKey, label: linkEntry.label, field: linkEntry.field, type: "link", relationGroup: edge.relationGroup });
    });
  });

  records.forEach(record => {
    const sourceKey = getRecordKey(record);
    const explicitTargetKeys = new Set((outgoing.get(sourceKey) || []).map(item => item.key));
    const detectedMentions = findRecordMentions(record, records, explicitTargetKeys);

    detectedMentions.forEach(mention => {
      const edgeKey = `${sourceKey}~>${mention.key}`;
      if (edgeKeys.has(edgeKey)) return;

      edgeKeys.add(edgeKey);

      const edge = {
        from: sourceKey,
        to: mention.key,
        title: `Menção: ${mention.match}`,
        type: "mention",
        dashes: true,
        color: { color: "#b58b2d", highlight: "#9b5e34" }
      };

      edges.push(edge);
      mentionEdges.push(edge);
      mentions.get(sourceKey).push({ ...mention, type: "mention" });
      mentionedBy.get(mention.key).push({ title: record.title, record, key: sourceKey, match: mention.match, type: "mention" });

      const currentSection = sectionCounts.get(record.section) || { records: 0, links: 0, mentions: 0 };
      currentSection.mentions += 1;
      sectionCounts.set(record.section, currentSection);
    });
  });

  const enrichedRecords = records.map(record => {
    const key = getRecordKey(record);
    const incomingLinks = incoming.get(key) || [];
    const outgoingLinks = outgoing.get(key) || [];
    const mentionLinks = mentions.get(key) || [];
    const mentionedByLinks = mentionedBy.get(key) || [];
    const brokenLinks = broken.get(key) || [];
    const externalLinks = external.get(key) || [];
    const relationKeys = new Set([
      ...incomingLinks.map(item => item.key),
      ...outgoingLinks.map(item => item.key),
      ...mentionLinks.map(item => item.key),
      ...mentionedByLinks.map(item => item.key)
    ]);

    return {
      ...record,
      key,
      incoming: incomingLinks,
      outgoing: outgoingLinks,
      mentions: mentionLinks,
      mentionedBy: mentionedByLinks,
      broken: brokenLinks,
      external: externalLinks,
      explicitConnections: incomingLinks.length + outgoingLinks.length,
      mentionConnections: mentionLinks.length + mentionedByLinks.length,
      connections: relationKeys.size
    };
  });

  const brokenLinks = enrichedRecords.flatMap(record =>
    record.broken.map(link => ({ ...link, source: record }))
  );

  const externalLinks = enrichedRecords.flatMap(record =>
    record.external.map(url => ({ url, source: record }))
  );

  const connectedRecords = enrichedRecords.filter(record => record.connections > 0);
  const totalRecords = enrichedRecords.length;
  const density = totalRecords > 1 ? edges.length / (totalRecords * (totalRecords - 1)) : 0;

  return {
    records: enrichedRecords,
    recordMap,
    incoming,
    outgoing,
    mentions,
    mentionedBy,
    broken,
    external,
    edges,
    linkEdges,
    mentionEdges,
    brokenLinks,
    externalLinks,
    sectionCounts,
    connectedRecords,
    totalRecords,
    density,
    linkedRatio: totalRecords ? connectedRecords.length / totalRecords : 0,
    topRecords: enrichedRecords.slice().sort((a, b) => b.connections - a.connections),
    orphans: enrichedRecords.filter(record => record.connections === 0),
    byKey(key) {
      return enrichedRecords.find(record => record.key === key) || null;
    }
  };
}

function getRecordConnectionDetails(section, recordId) {
  const index = buildConnectionIndex();
  const key = `${section}:${recordId}`;
  const record = index.byKey(key);

  if (!record) return null;

  return {
    record,
    backlinks: record.incoming.map(item => ({
      title: item.record.title,
      section: item.record.section,
      id: item.record.id
    })),
    outgoing: record.outgoing,
    incoming: record.incoming,
    mentions: record.mentions,
    mentionedBy: record.mentionedBy,
    broken: record.broken,
    external: record.external,
    suggestions: getAssociationSuggestions(record, 6, index)
  };
}

function getRecordTags(record) {
  return String(record.tags || "")
    .split(",")
    .map(tag => normalizeTitle(tag))
    .filter(Boolean);
}

function getAssociationSuggestions(record, limit = 6, index = buildConnectionIndex()) {
  const sourceKey = getRecordKey(record);
  const sourceText = getRecordSearchText(record);
  const sourceTags = new Set(getRecordTags(record));

  const sourceFamilies = new Set([
    record.familiaPrincipal,
    ...(Array.isArray(record.familiasSecundarias) ? record.familiasSecundarias : [])
  ].map(normalizeTitle).filter(Boolean));

  const existingKeys = new Set([
    sourceKey,
    ...(record.incoming || []).map(item => item.key),
    ...(record.outgoing || []).map(item => item.key),
    ...(record.mentions || []).map(item => item.key),
    ...(record.mentionedBy || []).map(item => item.key)
  ]);

  const suggestions = [];

  index.records.forEach(candidate => {
    const candidateKey = getRecordKey(candidate);
    if (existingKeys.has(candidateKey)) return;

    const candidateTitle = normalizeTitle(candidate.title);
    const candidateText = getRecordSearchText(candidate);
    const candidateTags = getRecordTags(candidate);

    const candidateFamilies = [
      candidate.familiaPrincipal,
      ...(Array.isArray(candidate.familiasSecundarias) ? candidate.familiasSecundarias : [])
    ].map(normalizeTitle).filter(Boolean);

    let score = 0;
    const reasons = [];

    if (candidateTitle.length > 3 && sourceText.includes(candidateTitle)) {
      score += 18;
      reasons.push("mencionado no texto");
    }

    const sourceTitle = normalizeTitle(record.title);
    if (sourceTitle.length > 3 && candidateText.includes(sourceTitle)) {
      score += 12;
      reasons.push("cita esta ficha");
    }

    const sharedTags = candidateTags.filter(tag => sourceTags.has(tag));
    if (sharedTags.length) {
      score += sharedTags.length * 5;
      reasons.push(`${sharedTags.length} tag(s) em comum`);
    }

    const sharedFamilies = candidateFamilies.filter(family => sourceFamilies.has(family));
    if (sharedFamilies.length) {
      score += sharedFamilies.length * 4;
      reasons.push("família olfativa próxima");
    }

    if (record.fornecedor && candidate.fornecedor && normalizeTitle(record.fornecedor) === normalizeTitle(candidate.fornecedor)) {
      score += 3;
      reasons.push("mesmo fornecedor");
    }

    if (record.colecao && candidate.colecao && normalizeTitle(record.colecao) === normalizeTitle(candidate.colecao)) {
      score += 4;
      reasons.push("mesma coleção");
    }

    if (score > 0) {
      suggestions.push({ ...candidate, score, reasons: reasons.slice(0, 3) });
    }
  });

  return suggestions
    .sort((a, b) => b.score - a.score || String(a.title).localeCompare(String(b.title), "pt-BR"))
    .slice(0, limit);
}

function getAssociationTargetCandidates(section, targetSection) {
  const bySection = {
    materias: targetSection === "fornecedores"
      ? ["fornecedor", "compatibilidades", "uso", "notas", "descricao"]
      : ["compatibilidades", "uso", "perfil", "notas", "descricao"],
    tinturas: targetSection === "materias"
      ? ["materiaPrima", "notas", "avaliacaoOlfativa"]
      : targetSection === "fornecedores"
        ? ["fornecedorOrigem", "notas"]
        : ["notas", "avaliacaoOlfativa", "proximoAjuste"],
    acordes: ["notas", "intencao", "resultado", "ajustes"],
    assinaturas: targetSection === "fornecedores"
      ? ["fundador", "notas"]
      : ["materiais", "notas", "intencao", "resultado"],
    perfumes: ["notas", "briefing", "conceito", "saida", "corpo", "fundo"],
    produtos: ["descricao", "notas"],
    estoque: targetSection === "fornecedores"
      ? ["fornecedor", "observacao"]
      : ["observacao", "link"],
    ensaios: ["conteudo", "conclusoes", "notas"],
    fornecedores: ["informacoes", "notas"],
    quimicos: ["uso", "propriedades", "notas", "descricao"],
    links: ["associadoA", "descricao", "notas"],
    biblioteca: ["notas", "resumo", "autor"]
  };

  return [
    ...(bySection[section] || []),
    "associadoA",
    "materiaPrima",
    "materiais",
    "fornecedor",
    "fornecedorOrigem",
    "notas",
    "descricao",
    "conteudo",
    "informacoes",
    "resumo",
    "observacao"
  ];
}

function findAssociationTargetInput(form, section, targetSection) {
  const candidates = getAssociationTargetCandidates(section, targetSection);

  for (const name of candidates) {
    const field = form.querySelector(`textarea[name="${name}"], input[name="${name}"]`);
    if (field && field.type !== "hidden" && field.type !== "file") return field;
  }

  return form.querySelector("textarea");
}

function appendLinkToCurrentEditor(title, { targetSection = "" } = {}) {
  const form = document.getElementById("editor-form");
  const dialog = document.getElementById("editor-dialog");

  if (!form || !dialog?.open) return;

  const section = form.dataset.section;
  const target = findAssociationTargetInput(form, section, targetSection);

  if (!target) {
    showMessage("Não há campo de texto para inserir a ligação.", "error");
    return;
  }

  const link = `[[${title}]]`;

  if (!target.value.includes(link)) {
    const separator = target.tagName === "TEXTAREA" ? "\n" : ", ";
    target.value = target.value.trim() ? `${target.value.trim()}${separator}${link}` : link;
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }

  const fieldLabel = document.querySelector(`label[for="${target.id}"]`)?.textContent || target.name;
  showMessage(`Ligação adicionada em ${fieldLabel}: ${title}`);
}

async function copyRecordWikiLink(recordOrTitle) {
  if (!recordOrTitle) return;

  const link = `[[${getRecordWikiLinkValue(recordOrTitle)}]]`;

  try {
    await navigator.clipboard.writeText(link);
    showMessage(`Ligação copiada: ${link}`);
  } catch (err) {
    const promptValue = await showPromptDialog({
      title: 'Copiar Ligação',
      message: 'Copie a ligação abaixo.',
      placeholder: link,
      confirmText: 'Fechar',
      defaultValue: link
    });
    void promptValue;
  }
}

function ensureDefaultSettings(data) {
  if (!data.olfactoryFamilies || !Array.isArray(data.olfactoryFamilies)) {
    data.olfactoryFamilies = Object.keys(MATERIA_FAMILIES).sort();
  }

  if (!data.lixeira || !Array.isArray(data.lixeira)) {
    data.lixeira = [];
  }
}

// ============================================================================
// INICIALIZAÇÃO
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  renderIcons();
  applySavedTheme();
  loadVaultFromStorage();
  window.matchMedia?.('(prefers-color-scheme: dark)')?.addEventListener?.('change', () => {
    if (getStoredThemePreference() === 'system') {
      applySavedTheme();
      applyBrandSettings();
      refreshThemeSwitcherState(document);
    }
  });

  // Add keyboard shortcut for new record
  document.addEventListener("keydown", e => {
    const target = e.target;
    const isTyping = target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "n" && !vault.isLocked) {
      e.preventDefault();
      openEditor();
    }

    // Add keyboard shortcut for saving
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      const editorDialog = document.getElementById('editor-dialog');
      if (editorDialog && editorDialog.open) {
        e.preventDefault();
        editorDialog.querySelector('form')?.requestSubmit();
      }
    }

    // Add keyboard shortcut for search
    if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'k' || (e.key.toLowerCase() === 'f' && !isTyping))) {
      e.preventDefault();
      document.getElementById('search-input')?.focus();
    }

    if (e.key === "Escape") {
      hideLinkPreview();
    }
  });

  document.body.addEventListener('click', async (e) => {
    const missingLink = e.target.closest('a.missing-link');

    if (missingLink) {
      e.preventDefault();
      e.stopPropagation();

      const title = missingLink.dataset.createNoteTitle;

      if (title) {
        const selectedSection = await showSelectSectionDialog({
          title: 'Criar Nova Nota',
          message: 'Em qual seção você gostaria de criar a nota',
          noteTitle: title
        });

        if (selectedSection) {
          openEditor(selectedSection, null, { title: title });
        }
      }
    }
  });
});

function setupEventListeners() {
  document.querySelectorAll(".nav-button").forEach(btn => {
    btn.addEventListener("click", handleNavigation);
  });

  // Vault tools
  document.getElementById("export-button")?.addEventListener("click", handleExport);
  document.getElementById("import-file")?.addEventListener("change", handleImport);
  window.addEventListener('beforeunload', (e) => {
    if (!vault.isEditorDirty) return;
    e.preventDefault();
    e.returnValue = '';
  });

  // Editor
  document.getElementById("add-button")?.addEventListener("click", () => openEditor());
  document.getElementById("editor-form")?.addEventListener("submit", handleEditorSubmit);
  document.getElementById("editor-cancel")?.addEventListener("click", () => closeEditor());
  document.getElementById("dialog-close")?.addEventListener("click", () => closeEditor());
  document.getElementById("editor-duplicate")?.addEventListener("click", () => handleEditorDuplicate());
  document.getElementById("editor-delete")?.addEventListener("click", handleEditorDelete);
  document.getElementById("editor-export-recipe-btn")?.addEventListener("click", handleEditorRecipeExport);

  // Custom dialogs
  document.getElementById('confirm-cancel')?.addEventListener('click', (e) => e.target.closest('dialog').close('cancel'));
  document.getElementById('prompt-cancel')?.addEventListener('click', (e) => e.target.closest('dialog').close('cancel'));
  document.getElementById('export-cancel')?.addEventListener('click', (e) => e.target.closest('dialog').close('cancel'));
  document.getElementById('prompt-dialog')?.querySelector('form')?.addEventListener('submit', (e) => e.target.closest('dialog').close('confirm'));
  document.getElementById('select-section-dialog')?.querySelector('form')?.addEventListener('submit', (e) => e.target.closest('dialog').close('confirm'));
  document.getElementById('export-dialog')?.querySelector('form')?.addEventListener('submit', (e) => e.target.closest('dialog').close('confirm'));

  // Search
  document.getElementById("search-input")?.addEventListener("input", debounce(handleSearch, 300));
  document.getElementById("search-input")?.addEventListener("keydown", handleSearchKeydown);

  // Right sidebar
  document.getElementById("toggle-right-sidebar")?.addEventListener("click", () => toggleRightSidebar());

  // Graph dialog
  document.getElementById("graph-close")?.addEventListener("click", () => closeGraphDialog());
  document.getElementById("graph-zoom-fit")?.addEventListener("click", () => graphZoomFit());
  document.getElementById("graph-physics-toggle")?.addEventListener("click", () => graphPhysicsToggle());
  document.getElementById("graph-reset-filters")?.addEventListener("click", () => resetGraphFilters());
  document.getElementById("graph-preset-save")?.addEventListener("click", () => handleGraphPresetSave());
  document.getElementById("graph-preset-delete")?.addEventListener("click", () => handleGraphPresetDelete());
  document.getElementById("graph-preset-select")?.addEventListener("change", () => handleGraphPresetChange());
  document.getElementById("graph-export-image")?.addEventListener("click", () => exportGraphAsImage());
  document.getElementById("graph-export-svg")?.addEventListener("click", () => exportGraphAsSvg());
  document.getElementById("graph-export-json")?.addEventListener("click", () => exportGraphAsJson());

  ["graph-filter-section", "graph-filter-collection", "graph-filter-family", "graph-show-broken", "graph-show-orphans", "graph-show-mentions", "graph-show-solvents", "graph-show-formulas"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", initializeGraphNetwork);
  });

  document.getElementById("graph-search")?.addEventListener("input", debounce(initializeGraphNetwork, 250));

  document.getElementById("graph-min-connections")?.addEventListener("input", e => {
    document.getElementById("graph-min-connections-value").textContent = e.target.value;
    initializeGraphNetwork();
  });

  // Link Previews
  document.body.addEventListener('mouseover', (e) => {
    if (e.target.matches('a.link-marker')) {
      showLinkPreview(e);
    }
  });

  document.body.addEventListener('mouseout', (e) => {
    if (e.target.matches('a.link-marker')) {
      hideLinkPreview();
    }
  });

  document.body.addEventListener('click', handleDelegatedInteractiveClick);
  document.addEventListener('click', (event) => {
    const results = document.getElementById('search-results');
    const searchField = document.getElementById('search-input');
    if (!results?.classList.contains('visible')) return;
    if (results.contains(event.target) || searchField?.contains(event.target)) return;
    results.innerHTML = '';
    results.classList.remove('visible');
  });
}

// ============================================================================
// RENDERIZAÇÃO
// ============================================================================

function showVault() {
  const splash = document.getElementById('splash-screen');
  const app = document.getElementById('app');
  const preferredSection = readStoredJSON(UI_PREFS_STORAGE_KEY, {}).lastSection;
  const initialSection = getSectionDef(preferredSection) ? preferredSection : "dashboard";

  setTimeout(() => {
    if (splash) splash.classList.add('hidden');
    if (app) app.classList.add('visible');
  }, 800);

  showSection(initialSection);
}

async function showSection(section) {
  vault.currentSection = section;
  writeStoredJSON(UI_PREFS_STORAGE_KEY, {
    ...readStoredJSON(UI_PREFS_STORAGE_KEY, {}),
    lastSection: section
  });
  updateNavigation();
  setRightSidebarVisible(false);
  hideLinkPreview();

  const searchResults = document.getElementById('search-results');
  if (searchResults) {
    searchResults.innerHTML = '';
    searchResults.classList.remove('visible');
  }

  const contentArea = document.getElementById("content");
  if (!contentArea) return;

  contentArea.innerHTML = "";

  const records = vault.data[section] || [];

  if (section === "dashboard") {
    renderDashboard(contentArea);
  } else if (section === "grafo") {
    openGraphDialog();
  } else if (section === "calendario") {
    renderCalendarView(contentArea);
  } else if (section === "laboratorio") {
    renderLaboratoryMode(contentArea);
  } else if (section === "marca") {
    renderBrandView(contentArea);
  } else if (section === "degustacao") {
    renderTastingMode(contentArea);
  } else if (section === "lixeira") {
    renderTrashView(contentArea);
  } else if (section === "configuracoes") {
    renderSettings(contentArea);
  } else {
    renderRecordsView(section, contentArea);
  }

  updateSectionTitle(section);
  updateAddButtonVisibility(section);
  renderIcons();
  requestAnimationFrame(() => contentArea.focus());
}
function updateAddButtonVisibility(section) {
  const addButton = document.getElementById("add-button");
  if (!addButton) return;
  addButton.classList.toggle("hidden", UTILITY_SECTIONS.has(section));
}

function renderCalendarView(container, date = new Date()) {
  const month = date.getMonth();
  const year = date.getFullYear();

  const monthNames = [
    "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
  ];

  const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const events = getCalendarEvents(year, month);

  let html = `
    <div class="calendar-header">
      <button id="prev-month-btn" class="icon-button" type="button"><span data-icon="chevron-left"></span></button>
      <h2>${monthNames[month]} ${year}</h2>
      <button id="next-month-btn" class="icon-button" type="button"><span data-icon="chevron-right"></span></button>
    </div>
    <div class="calendar-grid">
  `;

  daysOfWeek.forEach(day => {
    html += `<div class="calendar-weekday">${day}</div>`;
  });

  for (let i = 0; i < firstDay; i++) {
    html += '<div class="calendar-day empty"></div>';
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const today = new Date();
    const isToday = year === today.getFullYear() && month === today.getMonth() && day === today.getDate();
    const dayKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayEvents = events[dayKey] || [];

    html += `
      <div class="calendar-day ${isToday ? 'today' : ''} ${dayEvents.length > 0 ? 'has-events' : ''}">
        <div class="day-number">${day}</div>
        <div class="day-events">
          ${dayEvents.map(event => `
            <div class="day-event ${sanitizeHTML(event.type)}" title="${sanitizeHTML(event.title)}: ${sanitizeHTML(event.label)}" data-section="${sanitizeHTML(event.section)}" data-id="${sanitizeHTML(event.id)}">
              ${sanitizeHTML(event.title)}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  html += '</div>';
  container.innerHTML = html;

  document.getElementById('prev-month-btn')?.addEventListener('click', () => {
    renderCalendarView(container, new Date(year, month - 1, 1));
  });

  document.getElementById('next-month-btn')?.addEventListener('click', () => {
    renderCalendarView(container, new Date(year, month + 1, 1));
  });

  container.querySelectorAll('.day-event').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditor(el.dataset.section, el.dataset.id);
    });
  });

  renderIcons(container);
}

function getCalendarEvents(year, month) {
  const events = {};
  const tinctures = vault.data.tinturas || [];
  const estoque = vault.data.estoque || [];
  const ensaios = vault.data.ensaios || [];

  const addEvent = (dateStr, event) => {
    if (!dateStr) return;

    const date = new Date(`${dateStr}T00:00:00`);

    if (Number.isNaN(date.getTime())) return;

    if (date.getFullYear() === year && date.getMonth() === month) {
      const dayKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

      if (!events[dayKey]) {
        events[dayKey] = [];
      }

      events[dayKey].push(event);
    }
  };

  tinctures.forEach(tincture => {
    addEvent(tincture.dataInicio, {
      id: tincture.id,
      section: 'tinturas',
      title: tincture.title,
      label: 'Início da maceração',
      type: 'start'
    });

    addEvent(tincture.dataFiltro, {
      id: tincture.id,
      section: 'tinturas',
      title: tincture.title,
      label: 'Data de filtragem',
      type: 'end'
    });
  });

  estoque.forEach(item => {
    addEvent(item.validade, {
      id: item.id,
      section: 'estoque',
      title: item.title,
      label: 'Validade do estoque',
      type: 'end'
    });
  });

  ensaios.forEach(ensaio => {
    addEvent(ensaio.data, {
      id: ensaio.id,
      section: 'ensaios',
      title: ensaio.title,
      label: 'Data do ensaio',
      type: 'start'
    });
  });

  return events;
}

function getFormulaRecords() {
  const formulaSections = ["acordes", "assinaturas", "perfumes", "produtos"];

  return formulaSections.flatMap(section => {
    const sectionDef = SECTION_DEFS.find(s => s.key === section);

    return (vault.data[section] || [])
      .filter(record =>
        (Array.isArray(record.formula) && record.formula.length > 0) ||
        (typeof record.formula === "string" && record.formula.trim())
      )
      .map(record => ({
        ...record,
        section,
        sectionLabel: sectionDef?.singular || section
      }));
  });
}

function getFormulaRecordByValue(value) {
  const [section, id] = String(value || "").split(":");
  if (!section || !id) return null;

  const record = (vault.data[section] || []).find(item => item.id === id);
  return record ? { ...record, section } : null;
}

function getFormulaRows(record) {
  if (!record || !Array.isArray(record.formula)) return [];
  return getFormulaMetrics(record.formula).rows.filter(item => item && item.material);
}

function renderLaboratoryMode(container) {
  const formulas = getFormulaRecords();
  const firstValue = formulas[0] ? `${formulas[0].section}:${formulas[0].id}` : "";

  container.innerHTML = `
    <div class="mode-surface laboratory-mode">
      <div class="mode-toolbar">
        <label>
          Fórmula
          <select id="lab-formula-select">
            ${formulas.length === 0 ? '<option value="">Nenhuma fórmula estruturada</option>' : formulas.map(record => `
              <option value="${sanitizeHTML(record.section)}:${sanitizeHTML(record.id)}">
                ${sanitizeHTML(record.codigo ? `${record.codigo} · ${record.title}` : record.title)} (${sanitizeHTML(record.sectionLabel)})
              </option>
            `).join('')}
          </select>
        </label>
        <label>
          Lote alvo (g)
          <input id="lab-batch-size" type="number" value="10" min="0.1" step="0.1">
        </label>
      </div>

      <div class="lab-workbench">
        <section id="lab-formula-output" class="lab-panel"></section>
        <section class="lab-panel lab-timer-panel">
          <div id="lab-timer-display" class="lab-timer-display">00:00:00</div>
          <div class="segmented-actions">
            <button id="lab-timer-start" class="primary-button" type="button"><span data-icon="play"></span>Iniciar</button>
            <button id="lab-timer-pause" class="secondary-button" type="button">Pausar</button>
            <button id="lab-timer-reset" class="secondary-button" type="button">Zerar</button>
          </div>
          <textarea id="lab-notes" placeholder="Notas da bancada"></textarea>
        </section>
      </div>
    </div>
  `;

  const select = document.getElementById("lab-formula-select");
  const batchInput = document.getElementById("lab-batch-size");

  if (select && firstValue) select.value = firstValue;

  select?.addEventListener("change", renderSelectedLabFormula);
  batchInput?.addEventListener("input", renderSelectedLabFormula);
  document.getElementById("lab-timer-start")?.addEventListener("click", startLabTimer);
  document.getElementById("lab-timer-pause")?.addEventListener("click", pauseLabTimer);
  document.getElementById("lab-timer-reset")?.addEventListener("click", resetLabTimer);

  renderSelectedLabFormula();
  updateLabTimerDisplay();
  setupInlineAutocompletes(container, '#lab-notes');
  renderIcons(container);
}

function renderSelectedLabFormula() {
  const output = document.getElementById("lab-formula-output");
  const selectedValue = document.getElementById("lab-formula-select")?.value;
  const batchGrams = parseFloat(document.getElementById("lab-batch-size")?.value) || 0;

  if (!output) return;

  const record = getFormulaRecordByValue(selectedValue);

  if (!record) {
    output.innerHTML = '<div class="empty-state"><p>Nenhuma fórmula disponível.</p></div>';
    return;
  }

  const rows = getFormulaRows(record);
  const batchMg = batchGrams * 1000;

  if (rows.length === 0 && typeof record.formula === "string") {
    output.innerHTML = `
      <div class="lab-heading">
        <span class="lot-label">${sanitizeHTML(record.codigo || record.section)}</span>
        <h3>${sanitizeHTML(record.title)}</h3>
      </div>
      <pre class="formula-text">${sanitizeHTML(record.formula)}</pre>
    `;
    return;
  }

  output.innerHTML = `
    <div class="lab-heading">
      <span class="lot-label">${sanitizeHTML(record.codigo || record.section)}</span>
      <h3>${sanitizeHTML(record.title)}</h3>
      <p>${sanitizeHTML(getRecipeFormulaSummary(record.formula))}</p>
    </div>
    <table class="record-table lab-formula-table">
      <thead>
        <tr>
          <th>Material</th>
          <th>Diluição</th>
          <th>Partes</th>
          <th>%</th>
          <th>${sanitizeHTML(batchGrams)} g</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(item => {
          const qty = parseFormulaNumber(item.quantidade);
          const percent = (item.effectivePercent || 0) / 100;
          const batchAmount = percent * batchMg;

          return `
            <tr>
              <td>${renderFormulaMaterialCell(item.material)}</td>
              <td>${sanitizeHTML(item.diluicao || "—")}</td>
              <td>${sanitizeHTML(qty || item.effectiveParts || "—")}</td>
              <td>${(item.effectivePercent || 0).toFixed(2)}%</td>
              <td>${batchAmount.toFixed(2)} mg</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function formatTimer(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

function updateLabTimerDisplay() {
  const display = document.getElementById("lab-timer-display");
  if (!display) return;

  const current = labTimerStartedAt
    ? labTimerElapsedMs + (Date.now() - labTimerStartedAt)
    : labTimerElapsedMs;

  display.textContent = formatTimer(current);
}

function startLabTimer() {
  if (labTimerStartedAt) return;

  labTimerStartedAt = Date.now();
  labTimerInterval = setInterval(updateLabTimerDisplay, 250);
  updateLabTimerDisplay();
}

function pauseLabTimer() {
  if (labTimerStartedAt) {
    labTimerElapsedMs += Date.now() - labTimerStartedAt;
    labTimerStartedAt = null;
  }

  clearInterval(labTimerInterval);
  labTimerInterval = null;
  updateLabTimerDisplay();
}

function resetLabTimer() {
  clearInterval(labTimerInterval);
  labTimerInterval = null;
  labTimerElapsedMs = 0;
  labTimerStartedAt = null;
  updateLabTimerDisplay();
}

function getTastingSamples() {
  return SECTION_DEFS
    .filter(sectionDef => sectionDef.fields && !UTILITY_SECTIONS.has(sectionDef.key))
    .flatMap(sectionDef => (vault.data[sectionDef.key] || []).map(record => ({
      ...record,
      section: sectionDef.key,
      sectionLabel: sectionDef.singular
    })));
}

function renderTastingMode(container) {
  const samples = getTastingSamples();

  container.innerHTML = `
    <form id="tasting-form" class="mode-surface tasting-mode">
      <div class="mode-toolbar">
        <label>
          Amostra
          <select name="sample">
            <option value="">Sem amostra vinculada</option>
            ${samples.map(sample => `
              <option value="${sanitizeHTML(sample.section)}:${sanitizeHTML(sample.id)}">
                ${sanitizeHTML(sample.codigo ? `${sample.codigo} · ${sample.title}` : sample.title)} (${sanitizeHTML(sample.sectionLabel)})
              </option>
            `).join('')}
          </select>
        </label>
        <label>
          Suporte
          <select name="suporte">
            <option>Fita olfativa</option>
            <option>Pele</option>
            <option>Tecido</option>
            <option>Blotter duplo</option>
          </select>
        </label>
        <label>
          Intensidade
          <select name="intensidade">
            <option>Baixa</option>
            <option>Média</option>
            <option>Alta</option>
            <option>Muito alta</option>
          </select>
        </label>
      </div>

      <div class="tasting-grid">
        <label>Abertura<textarea name="abertura"></textarea></label>
        <label>Coração<textarea name="coracao"></textarea></label>
        <label>Fundo<textarea name="fundo"></textarea></label>
        <label>Textura / cor<textarea name="textura"></textarea></label>
        <label>Fixação<textarea name="fixacao"></textarea></label>
        <label>Projeção / rastro<textarea name="projecao"></textarea></label>
        <label>Problema percebido<textarea name="problema"></textarea></label>
        <label>Próximo ajuste<textarea name="proximoAjuste"></textarea></label>
        <label class="wide">Conclusão<textarea name="conclusao"></textarea></label>
      </div>

      <div class="dialog-actions tasting-actions">
        <span id="tasting-save-status" class="form-message"></span>
        <button class="primary-button" type="submit"><span data-icon="save"></span>Salvar ensaio</button>
      </div>
    </form>
  `;

  document.getElementById("tasting-form")?.addEventListener("submit", handleTastingSubmit);
  setupInlineAutocompletes(container, '.tasting-grid textarea');
  renderIcons(container);
}

async function handleTastingSubmit(e) {
  e.preventDefault();

  const form = e.currentTarget;
  const data = new FormData(form);
  const sampleValue = data.get("sample");
  const sample = getFormulaRecordByValue(sampleValue) || getRecordByCompositeValue(sampleValue);
  const sampleTitle = sample?.title || "Amostra sem vínculo";
  const now = new Date();

  const sections = [
    ["Suporte", data.get("suporte")],
    ["Intensidade", data.get("intensidade")],
    ["Abertura", data.get("abertura")],
    ["Coração", data.get("coracao")],
    ["Fundo", data.get("fundo")],
    ["Textura / cor", data.get("textura")],
    ["Fixação", data.get("fixacao")],
    ["Projeção / rastro", data.get("projecao")],
    ["Problema percebido", data.get("problema")],
    ["Próximo ajuste", data.get("proximoAjuste")]
  ];

  const conteudo = sections
    .filter(([, value]) => value)
    .map(([label, value]) => `## ${label}\n${value}`)
    .join("\n\n");

  const record = {
    id: generateId(),
    title: `Degustação - ${sampleTitle}`,
    data: now.toISOString().slice(0, 10),
    conteudo,
    conclusoes: data.get("conclusao") || "",
    tags: "degustação, avaliação olfativa",
    createdAt: now.toISOString(),
    modifiedAt: now.toISOString()
  };

  if (sample) {
    record.conteudo = `Amostra: [[${getRecordWikiLinkValue(sample)}]]\n\n${record.conteudo}`.trim();
  }

  if (!vault.data.ensaios) vault.data.ensaios = [];
  vault.data.ensaios.push(record);
  await saveVault();

  document.getElementById("tasting-save-status").textContent = "Ensaio salvo.";
  showMessage("Avaliação salva em Ensaios.");
}

function getRecordByCompositeValue(value) {
  const [section, id] = String(value || "").split(":");
  if (!section || !id) return null;

  const record = (vault.data[section] || []).find(item => item.id === id);
  return record ? { ...record, section } : null;
}

function getDefaultViewSettings() {
  return {
    sortBy: 'modifiedAt_desc',
    viewMode: 'grid',
    filters: {
      tags: '',
      favorito: false,
      status: 'active',
      connection: 'all'
    }
  };
}

function getNormalizedViewSettings(section) {
  const defaults = getDefaultViewSettings();
  const stored = vault.viewSettings[section] || {};

  return {
    ...defaults,
    ...stored,
    filters: {
      ...defaults.filters,
      ...(stored.filters || {})
    }
  };
}

function getActiveViewFilterCount(filters = {}) {
  let activeFilters = 0;

  if (String(filters.tags || "").trim()) activeFilters += 1;
  if (filters.favorito) activeFilters += 1;
  if ((filters.status || 'active') !== 'active') activeFilters += 1;
  if ((filters.connection || 'all') !== 'all') activeFilters += 1;

  return activeFilters;
}

function getLatestRecordTimestamp(records) {
  const timestamps = records
    .map(record => record.modifiedAt || record.createdAt || "")
    .map(value => new Date(value))
    .filter(date => !Number.isNaN(date.getTime()))
    .sort((a, b) => b - a);

  return timestamps[0] || null;
}

function getSectionOverviewStats(section, records, connectionIndex = buildConnectionIndex()) {
  return records.reduce((stats, record) => {
    const recordStats = connectionIndex.byKey(`${section}:${record.id}`) || {
      connections: 0,
      broken: [],
      external: []
    };

    stats.total += 1;
    if (record.favorito === true) stats.favorites += 1;
    if (record.arquivado === true) stats.archived += 1;
    if (recordStats.connections > 0) stats.connected += 1;
    if (recordStats.broken.length > 0) stats.broken += 1;
    if (recordStats.external.length > 0) stats.external += 1;

    return stats;
  }, {
    total: 0,
    favorites: 0,
    archived: 0,
    connected: 0,
    broken: 0,
    external: 0
  });
}

async function openMissingLinkCreator(title) {
  if (!title) return;

  const selectedSection = await showSelectSectionDialog({
    title: 'Criar Nova Nota',
    message: 'Em qual seção você gostaria de criar a nota',
    noteTitle: title
  });

  if (selectedSection) {
    openEditor(selectedSection, null, { title });
  }
}

async function handleDelegatedInteractiveClick(e) {
  if (e.defaultPrevented) return;

  const appendButton = e.target.closest('[data-append-link-title]');
  if (appendButton) {
    e.preventDefault();
    appendLinkToCurrentEditor(appendButton.dataset.appendLinkTitle, {
      targetSection: appendButton.dataset.appendLinkSection || ""
    });
    return;
  }

  const openRecordButton = e.target.closest('[data-open-record-section][data-open-record-id]');
  if (openRecordButton) {
    e.preventDefault();
    openEditor(openRecordButton.dataset.openRecordSection, openRecordButton.dataset.openRecordId);
    return;
  }

  const graphCreateButton = e.target.closest('[data-graph-create-title]');
  if (graphCreateButton) {
    e.preventDefault();
    await openMissingLinkCreator(graphCreateButton.dataset.graphCreateTitle);
    return;
  }

  const graphFocusButton = e.target.closest('[data-graph-focus-node]');
  if (graphFocusButton) {
    e.preventDefault();
    focusGraphNode(graphFocusButton.dataset.graphFocusNode);
    return;
  }

  const graphExternalButton = e.target.closest('[data-open-external-url]');
  if (graphExternalButton) {
    e.preventDefault();
    const safeUrl = sanitizeURL(graphExternalButton.dataset.openExternalUrl);
    if (safeUrl !== '#') window.open(safeUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  const link = e.target.closest('a.link-marker');
  if (link) {
    if (link.target === '_blank') return;
    e.preventDefault();
    if (link.dataset.linkSection && link.dataset.linkId) {
      openEditor(link.dataset.linkSection, link.dataset.linkId);
    }
    return;
  }
}

function renderSectionOverview(sectionDef, records, overviewStats) {
  const accent = getColorForSection(sectionDef.key);
  const lastUpdated = getLatestRecordTimestamp(records);
  const lastUpdatedLabel = lastUpdated ? lastUpdated.toLocaleDateString('pt-BR') : 'sem edições ainda';

  return `
    <section class="section-overview" style="--section-accent: ${accent};">
      <div class="section-overview-copy">
        <p class="eyebrow">Mapa da seção</p>
        <div class="section-overview-heading">
          <strong>${sanitizeHTML(sectionDef.title)}</strong>
          <p>
            ${sanitizeHTML(overviewStats.total)} ficha(s) nesta seção,
            ${sanitizeHTML(overviewStats.connected)} conectada(s) ao resto do cofre
            e ${sanitizeHTML(overviewStats.broken)} com pendências de ligação.
          </p>
          <span>Última atividade: ${sanitizeHTML(lastUpdatedLabel)}</span>
        </div>
      </div>

      <div class="section-overview-stats" aria-label="Resumo da seção">
        <div class="section-overview-stat">
          <span>Favoritos</span>
          <strong>${sanitizeHTML(overviewStats.favorites)}</strong>
        </div>
        <div class="section-overview-stat">
          <span>Arquivados</span>
          <strong>${sanitizeHTML(overviewStats.archived)}</strong>
        </div>
        <div class="section-overview-stat">
          <span>Externos</span>
          <strong>${sanitizeHTML(overviewStats.external)}</strong>
        </div>
        <div class="section-overview-stat">
          <span>Conectividade</span>
          <strong>${sanitizeHTML(overviewStats.total ? Math.round((overviewStats.connected / overviewStats.total) * 100) : 0)}%</strong>
        </div>
      </div>
    </section>
  `;
}

function renderRecordsEmptyState(section, totalSectionRecords, hasActiveFilters) {
  const sectionDef = getSectionDef(section);

  if (totalSectionRecords > 0 && hasActiveFilters) {
    return `
      <div class="empty-state">
        <p>Nenhuma ficha corresponde aos filtros atuais em ${sanitizeHTML(sectionDef?.title || section)}.</p>
        <div class="empty-state-actions">
          <button class="secondary-button" type="button" data-empty-action="clear-filters">Limpar filtros</button>
        </div>
      </div>
    `;
  }

  return `
    <div class="empty-state">
      <p>Esta seção ainda está vazia. Crie a primeira ficha para começar a organizar ${sanitizeHTML(sectionDef?.title?.toLocaleLowerCase('pt-BR') || section)}.</p>
      <div class="empty-state-actions">
        <button class="primary-button" type="button" data-empty-action="create-record">Criar primeira ficha</button>
      </div>
    </div>
  `;
}

function wireRecordsEmptyState(section, container) {
  container.querySelector('[data-empty-action="clear-filters"]')?.addEventListener('click', () => resetViewControls(section));
  container.querySelector('[data-empty-action="create-record"]')?.addEventListener('click', () => openEditor(section));
}

function updateRecordsMeta(visibleCount, totalCount, activeFilterCount) {
  const meta = document.getElementById('records-meta');
  const clearButton = document.getElementById('clear-filters-btn');
  if (!meta) return;

  const filtersLabel = activeFilterCount > 0
    ? `${activeFilterCount} filtro(s) ativo(s)`
    : 'sem filtros extras';

  meta.textContent = `${visibleCount} de ${totalCount} ficha(s) visiveis | ${filtersLabel}`;

  if (clearButton) {
    clearButton.classList.toggle('hidden', activeFilterCount === 0);
  }
}

function resetViewControls(section) {
  const defaults = getDefaultViewSettings();

  if (!vault.viewSettings[section]) vault.viewSettings[section] = { filters: {} };

  vault.viewSettings[section].sortBy = defaults.sortBy;
  vault.viewSettings[section].filters = { ...defaults.filters };

  const tagInput = document.getElementById('filter-tag-input');
  const sortSelect = document.getElementById('sort-select');
  const statusSelect = document.getElementById('filter-status-select');
  const connectionSelect = document.getElementById('filter-connection-select');
  const favoritesToggle = document.getElementById('filter-favorites-toggle');

  if (tagInput) tagInput.value = defaults.filters.tags;
  if (sortSelect) sortSelect.value = defaults.sortBy;
  if (statusSelect) statusSelect.value = defaults.filters.status;
  if (connectionSelect) connectionSelect.value = defaults.filters.connection;
  if (favoritesToggle) favoritesToggle.checked = defaults.filters.favorito;

  applyViewControls(section);
}

function renderRecordsView(section, container) {
  const sectionDef = SECTION_DEFS.find(s => s.key === section);
  const records = vault.data[section] || [];

  const settings = getNormalizedViewSettings(section);
  const connectionIndex = buildConnectionIndex();
  const overviewStats = getSectionOverviewStats(section, records, connectionIndex);

  const html = `
    ${section === 'acordes' ? renderAccordComparatorShell(records) : ''}
    ${renderSectionOverview(sectionDef, records, overviewStats)}
    <div class="records-controls">
      <div class="control-group">
        <label>Visualização</label>
        <div class="view-switcher">
          <button id="view-grid-btn" type="button" title="Visualização em Grade"><span data-icon="grid"></span></button>
          <button id="view-table-btn" type="button" title="Visualização em Tabela"><span data-icon="list"></span></button>
        </div>
      </div>

      <div class="control-group">
        <label for="filter-tag-input">Filtrar por Tag</label>
        <input type="text" id="filter-tag-input" placeholder="Ex: resinoso, lote-2024" value="${sanitizeHTML(settings.filters.tags || '')}">
      </div>

      <div class="control-group">
        <label for="sort-select">Ordenar por</label>
        <select id="sort-select">
          <option value="modifiedAt_desc">Modificados (recentes)</option>
          <option value="modifiedAt_asc">Modificados (antigos)</option>
          <option value="createdAt_desc">Criados (recentes)</option>
          <option value="createdAt_asc">Criados (antigos)</option>
          <option value="title_asc">Nome (A-Z)</option>
          <option value="title_desc">Nome (Z-A)</option>
          <option value="favorito_desc">Favoritos primeiro</option>
        </select>
      </div>

      <div class="control-group">
        <label for="filter-connection-select">Conexões</label>
        <select id="filter-connection-select">
          <option value="all">Todas</option>
          <option value="connected">Com ligações</option>
          <option value="orphan">Órfãs</option>
          <option value="broken">Com links quebrados</option>
          <option value="external">Com links externos</option>
          <option value="backlinks">Com backlinks</option>
          <option value="mentions">Com menções</option>
        </select>
      </div>

      <div class="control-group checkbox-control">
        <input type="checkbox" id="filter-favorites-toggle" ${settings.filters.favorito ? 'checked' : ''}>
        <label for="filter-favorites-toggle">Apenas favoritos</label>
      </div>
    </div>

    <div class="records-controls">
      <div class="control-group">
        <label for="filter-status-select">Status</label>
        <select id="filter-status-select">
          <option value="active">Ativos</option>
          <option value="archived">Arquivados</option>
        </select>
      </div>
    </div>

    <div class="records-meta-row">
      <p id="records-meta" class="records-meta"></p>
      <button id="clear-filters-btn" class="secondary-button" type="button">Limpar filtros</button>
    </div>

    <div id="records-container"></div>
  `;

  container.innerHTML = html;

  document.getElementById('sort-select').value = settings.sortBy || 'modifiedAt_desc';
  document.getElementById('filter-connection-select').value = settings.filters.connection || 'all';
  document.getElementById('filter-status-select').value = settings.filters.status || 'active';

  if (section === 'acordes') setupAccordComparator();

  document.getElementById('view-grid-btn')?.addEventListener('click', () => setViewMode(section, 'grid'));
  document.getElementById('view-table-btn')?.addEventListener('click', () => setViewMode(section, 'table'));

  document.getElementById('view-grid-btn')?.classList.toggle('active', settings.viewMode === 'grid');
  document.getElementById('view-table-btn')?.classList.toggle('active', settings.viewMode === 'table');

  const debouncedApply = debounce(() => applyViewControls(section), 300);

  document.getElementById('filter-tag-input')?.addEventListener('input', debouncedApply);
  document.getElementById('sort-select')?.addEventListener('change', () => applyViewControls(section));
  document.getElementById('filter-connection-select')?.addEventListener('change', () => applyViewControls(section));
  document.getElementById('filter-favorites-toggle')?.addEventListener('change', () => applyViewControls(section));
  document.getElementById('filter-status-select')?.addEventListener('change', () => applyViewControls(section));
  document.getElementById('clear-filters-btn')?.addEventListener('click', () => resetViewControls(section));

  applyViewControls(section);
  renderIcons(container);
}
function renderAccordComparatorShell(records) {
  const options = records
    .slice()
    .sort((a, b) => String(a.codigo || a.title || "").localeCompare(String(b.codigo || b.title || ""), "pt-BR"))
    .map(record => `<option value="${sanitizeHTML(record.id)}">${sanitizeHTML(record.codigo ? `${record.codigo} · ${record.title}` : record.title)}</option>`)
    .join('');

  return `
    <section class="compare-panel">
      <div class="compare-controls">
        <label>
          Versão A
          <select id="compare-a">
            <option value="">Selecione</option>
            ${options}
          </select>
        </label>
        <label>
          Versão B
          <select id="compare-b">
            <option value="">Selecione</option>
            ${options}
          </select>
        </label>
      </div>
      <div id="accord-comparison-result" class="comparison-result"></div>
    </section>
  `;
}

function setupAccordComparator() {
  const selectA = document.getElementById("compare-a");
  const selectB = document.getElementById("compare-b");
  if (!selectA || !selectB) return;

  const records = vault.data.acordes || [];

  if (records.length >= 2) {
    selectA.value = records[0].id;
    selectB.value = records[1].id;
  }

  selectA.addEventListener("change", renderAccordComparison);
  selectB.addEventListener("change", renderAccordComparison);
  renderAccordComparison();
}

function formulaToMap(formula) {
  const map = new Map();

  getFormulaMetrics(formula).rows.forEach(item => {
    if (!item.material) return;

    const record = findFormulaMaterialRecord(item.material);
    const key = record ? getRecordKey(record) : normalizeTitle(getFormulaMaterialDisplayName(item.material));

    map.set(key, {
      material: item.material,
      quantidade: parseFormulaNumber(item.quantidade) || item.effectiveParts || 0,
      percentual: item.effectivePercent || 0,
      diluicao: item.diluicao || "",
      funcao: item.funcao || ""
    });
  });

  return map;
}

function renderAccordComparison() {
  const result = document.getElementById("accord-comparison-result");
  const idA = document.getElementById("compare-a")?.value;
  const idB = document.getElementById("compare-b")?.value;

  if (!result) return;

  const recordA = (vault.data.acordes || []).find(record => record.id === idA);
  const recordB = (vault.data.acordes || []).find(record => record.id === idB);

  if (!recordA || !recordB || recordA.id === recordB.id) {
    result.innerHTML = '<p class="muted">Escolha duas versões diferentes.</p>';
    return;
  }

  const formulaA = formulaToMap(recordA.formula);
  const formulaB = formulaToMap(recordB.formula);
  const materials = Array.from(new Set([...formulaA.keys(), ...formulaB.keys()]))
    .sort((a, b) => a.localeCompare(b, "pt-BR"));

  result.innerHTML = `
    <div class="comparison-meta">
      <div>
        <span>${sanitizeHTML(recordA.codigo || "A")}</span>
        <strong>${sanitizeHTML(recordA.status || "Sem status")}</strong>
      </div>
      <div>
        <span>${sanitizeHTML(recordB.codigo || "B")}</span>
        <strong>${sanitizeHTML(recordB.status || "Sem status")}</strong>
      </div>
    </div>

    <table class="record-table comparison-table">
      <thead>
        <tr>
          <th>Material</th>
          <th>A</th>
          <th>B</th>
          <th>Diferença</th>
        </tr>
      </thead>
      <tbody>
        ${materials.map(material => {
          const a = formulaA.get(material);
          const b = formulaB.get(material);
          const materialValue = a?.material || b?.material || material;
          const percentA = a?.percentual || 0;
          const percentB = b?.percentual || 0;
          const diff = percentB - percentA;

          return `
            <tr>
              <td>${renderFormulaMaterialCell(materialValue)}</td>
              <td>${a ? `${a.quantidade} · ${percentA.toFixed(2)}%` : "—"}</td>
              <td>${b ? `${b.quantidade} · ${percentB.toFixed(2)}%` : "—"}</td>
              <td class="${diff === 0 ? '' : diff > 0 ? 'diff-up' : 'diff-down'}">${diff > 0 ? '+' : ''}${diff.toFixed(2)}%</td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function setViewMode(section, mode) {
  if (!vault.viewSettings[section]) vault.viewSettings[section] = { filters: {} };
  vault.viewSettings[section].viewMode = mode;
  applyViewControls(section);
}

function applyViewControls(section) {
  const records = vault.data[section] || [];
  const container = document.getElementById("records-container");

  if (!container) return;

  const sortValue = document.getElementById('sort-select')?.value || 'modifiedAt_desc';
  const tagFilter = normalizeText(document.getElementById('filter-tag-input')?.value).trim();
  const favoriteFilter = document.getElementById('filter-favorites-toggle')?.checked || false;
  const statusFilter = document.getElementById('filter-status-select')?.value || 'active';
  const connectionFilter = document.getElementById('filter-connection-select')?.value || 'all';
  const connectionIndex = buildConnectionIndex();

  if (!vault.viewSettings[section]) vault.viewSettings[section] = { filters: {} };
  if (!vault.viewSettings[section].filters) vault.viewSettings[section].filters = {};

  vault.viewSettings[section].sortBy = sortValue;
  vault.viewSettings[section].filters.tags = tagFilter;
  vault.viewSettings[section].filters.favorito = favoriteFilter;
  vault.viewSettings[section].filters.status = statusFilter;
  vault.viewSettings[section].filters.connection = connectionFilter;

  const viewMode = vault.viewSettings[section].viewMode || 'grid';
  const activeFilterCount = getActiveViewFilterCount(vault.viewSettings[section].filters);

  let processedRecords = records.filter(r => {
    const isArchived = r.arquivado === true;
    const recordStats = connectionIndex.byKey(`${section}:${r.id}`) || {
      connections: 0,
      incoming: [],
      mentions: [],
      mentionedBy: [],
      broken: [],
      external: []
    };

    const statusMatch =
      (statusFilter === 'active' && !isArchived) ||
      (statusFilter === 'archived' && isArchived);

    const tagText = normalizeText(r.tags || "");
    const tagMatch = !tagFilter || tagText.includes(tagFilter);

    const favoriteMatch = !favoriteFilter || r.favorito === true;

    const connectionMatch =
      connectionFilter === 'all' ||
      (connectionFilter === 'connected' && recordStats.connections > 0) ||
      (connectionFilter === 'orphan' && recordStats.connections === 0) ||
      (connectionFilter === 'broken' && recordStats.broken.length > 0) ||
      (connectionFilter === 'external' && recordStats.external.length > 0) ||
      (connectionFilter === 'backlinks' && recordStats.incoming.length > 0) ||
      (connectionFilter === 'mentions' && (recordStats.mentions.length > 0 || recordStats.mentionedBy.length > 0));

    return statusMatch && tagMatch && favoriteMatch && connectionMatch;
  });

  processedRecords = sortRecords(processedRecords, sortValue);
  updateRecordsMeta(processedRecords.length, records.length, activeFilterCount);

  if (viewMode === 'table') {
    renderRecordTable(section, processedRecords, container, {
      totalSectionRecords: records.length,
      hasActiveFilters: activeFilterCount > 0
    });
  } else {
    renderRecordGrid(section, processedRecords, container, connectionIndex, {
      totalSectionRecords: records.length,
      hasActiveFilters: activeFilterCount > 0
    });
  }

  saveVault();
}

function renderRecordGrid(section, records, container, connectionIndex = buildConnectionIndex(), options = {}) {
  if (records.length === 0) {
    container.className = '';
    container.innerHTML = renderRecordsEmptyState(section, options.totalSectionRecords || 0, options.hasActiveFilters);
    wireRecordsEmptyState(section, container);
    return;
  }

  container.className = 'record-grid';

  container.innerHTML = records.map(record => {
    const sectionColor = getColorForSection(section);
    const isFavorite = record.favorito === true;
    const modifiedDate = record.modifiedAt ? new Date(record.modifiedAt).toLocaleDateString('pt-BR') : null;
    const recordStats = connectionIndex.byKey(`${section}:${record.id}`) || {
      incoming: [],
      outgoing: [],
      mentions: [],
      mentionedBy: [],
      broken: [],
      external: [],
      connections: 0
    };

    const excerpt = getRecordPrimaryText(record);
    const formulaSummary = sectionSupportsFormula(section) ? getRecipeFormulaSummary(record.formula) : "";

    let familiasPills = '';

    if (section === 'materias' && (record.familiaPrincipal || record.familiasSecundarias?.length > 0)) {
      const principalColor = OLFACTORY_FAMILY_COLORS[record.familiaPrincipal] || '#ccc';
      const principalTextColor = getContrastYIQ(principalColor);

      const principal = record.familiaPrincipal
        ? [`<span class="meta-pill primary" style="background-color: ${principalColor}; color: ${principalTextColor};">${sanitizeHTML(record.familiaPrincipal)}</span>`]
        : [];

      const secundarias = Array.isArray(record.familiasSecundarias)
        ? record.familiasSecundarias.map(f => `<span class="meta-pill">${sanitizeHTML(f)}</span>`)
        : [];

      const allPills = [...principal, ...secundarias];

      familiasPills = `
        <div class="meta-row">
          ${allPills.slice(0, 4).join('')}
          ${allPills.length > 4 ? `<span class="meta-pill alt">+${allPills.length - 4}</span>` : ''}
        </div>
      `;
    }

    let tagsPills = '';

    if (record.tags && typeof record.tags === 'string' && record.tags.trim() !== '') {
      const tags = record.tags.split(',').map(t => t.trim()).filter(Boolean);

      if (tags.length > 0) {
        tagsPills = `
          <div class="meta-row">
            ${tags.slice(0, 3).map(tag => `<span class="meta-pill alt">${sanitizeHTML(tag)}</span>`).join('')}
            ${tags.length > 3 ? `<span class="meta-pill alt">+${tags.length - 3}</span>` : ''}
          </div>
        `;
      }
    }

    const linkPills = `
      <div class="meta-row network-meta-row">
        <span class="meta-pill">${recordStats.outgoing.length} saídas</span>
        <span class="meta-pill">${recordStats.incoming.length} backlinks</span>
        ${recordStats.mentions.length ? `<span class="meta-pill alt">${recordStats.mentions.length} menção(ões)</span>` : ''}
        ${recordStats.mentionedBy.length ? `<span class="meta-pill alt">${recordStats.mentionedBy.length} citado(s)</span>` : ''}
        ${recordStats.broken.length ? `<span class="meta-pill warn">${recordStats.broken.length} quebrado(s)</span>` : ''}
        ${recordStats.external.length ? `<span class="meta-pill alt">${recordStats.external.length} externo(s)</span>` : ''}
      </div>
    `;

    const formulaPills = formulaSummary && formulaSummary !== "Sem receita estruturada"
      ? `<div class="meta-row"><span class="meta-pill primary">${sanitizeHTML(formulaSummary)}</span></div>`
      : '';

    return `
      <div class="record-card" data-id="${sanitizeHTML(record.id)}" style="border-top-color: ${sectionColor};">
        ${record.imagem ? `<img src="${sanitizeHTML(record.imagem)}" class="record-card-image" alt="Imagem de ${sanitizeHTML(record.title)}">` : ''}
        <div class="record-card-content">
          <div class="record-top">
            <div>
              <h3>${sanitizeHTML(record.title)}</h3>
              ${record.codigo ? `<p class="record-section-label">${sanitizeHTML(record.codigo)}</p>` : ''}
            </div>

            <div class="card-actions">
              ${isFavorite ? '<span data-icon="star-fill" class="favorite-indicator" title="Favorito"></span>' : ''}
              <button class="icon-button record-edit" type="button" title="Editar">
                <span data-icon="edit"></span>
              </button>
            </div>
          </div>

          ${familiasPills}
          ${tagsPills}
          ${formulaPills}
          ${linkPills}
          ${(excerpt || formulaSummary) ? `<p class="record-excerpt">${renderLinksInHTML(String(excerpt || formulaSummary).substring(0, 180))}${String(excerpt || formulaSummary).length > 180 ? '...' : ''}</p>` : ''}
          ${modifiedDate ? `<div class="record-footer">Modificado em: ${modifiedDate}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');

  container.querySelectorAll(".record-card").forEach(card => {
    const id = card.dataset.id;

    card.addEventListener("click", e => {
      const link = e.target.closest('a.link-marker');

      if (link) {
        e.preventDefault();
        e.stopPropagation();

        const linkSection = link.dataset.linkSection;
        const linkId = link.dataset.linkId;

        if (linkSection && linkId) {
          openEditor(linkSection, linkId);
        }

        return;
      }

      if (!e.target.closest(".record-edit")) {
        openEditor(section, id);
      }
    });

    card.querySelector(".record-edit")?.addEventListener("click", e => {
      e.stopPropagation();
      openEditor(section, id);
    });
  });

  renderIcons(container);
}

function renderRecordTable(section, records, container, options = {}) {
  const sectionDef = SECTION_DEFS.find(s => s.key === section);
  const columns = sectionDef.tableColumns || ['title', 'modifiedAt'];

  if (records.length === 0) {
    container.innerHTML = renderRecordsEmptyState(section, options.totalSectionRecords || 0, options.hasActiveFilters);
    container.className = '';
    wireRecordsEmptyState(section, container);
    return;
  }

  const getColumnHeader = (key) => {
    const field = sectionDef.fields.find(f => f.key === key);
    if (field) return field.label;
    if (key === 'modifiedAt') return 'Modificado em';
    if (key === 'createdAt') return 'Criado em';
    return key;
  };

  const formatValue = (record, key) => {
    let value = record[key];

    if (key === 'formula') {
      return sectionSupportsFormula(section)
        ? sanitizeHTML(getRecipeFormulaSummary(value))
        : '—';
    }

    if (key.endsWith('At') || key.toLowerCase().includes('data')) {
      const date = value ? new Date(value) : null;
      return date && !Number.isNaN(date.getTime()) ? date.toLocaleDateString('pt-BR') : '—';
    }

    if (typeof value === 'boolean') return value ? 'Sim' : 'Não';
    if (typeof value === 'string') return value ? renderLinksInHTML(value) : '—';

    if (Array.isArray(value)) {
      return value.length
        ? renderLinksInHTML(value.map(item => typeof item === "string" ? item : Object.values(item).join(" ")).join(", "))
        : '—';
    }

    return sanitizeHTML(value || '—');
  };

  container.className = '';

  container.innerHTML = `
    <table class="record-table">
      <thead>
        <tr>
          ${columns.map(key => `<th>${sanitizeHTML(getColumnHeader(key))}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${records.map(record => `
          <tr data-id="${sanitizeHTML(record.id)}">
            ${columns.map(key => `<td>${formatValue(record, key)}</td>`).join('')}
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  container.querySelectorAll('tbody tr').forEach(row => {
    row.addEventListener('click', async e => {
      const link = e.target.closest('a.link-marker, a.missing-link');

      if (link) {
        e.preventDefault();
        e.stopPropagation();

        const linkSection = link.dataset.linkSection;
        const linkId = link.dataset.linkId;

        if (linkSection && linkId) openEditor(linkSection, linkId);

        if (link.classList.contains('missing-link')) {
          const title = link.dataset.createNoteTitle;

          const selectedSection = await showSelectSectionDialog({
            title: 'Criar Nova Nota',
            message: 'Em qual seção você gostaria de criar a nota',
            noteTitle: title
          });

          if (selectedSection) openEditor(selectedSection, null, { title });
        }

        return;
      }

      openEditor(section, row.dataset.id);
    });
  });
}

function openGraphDialog() {
  const dialog = document.getElementById("graph-dialog");
  if (!dialog) return;

  populateGraphFilters();
  populateGraphPresetSelect();
  const graphState = getGraphPreferenceState();
  applyGraphFiltersToUI(graphState.currentPreset && graphState.presets[graphState.currentPreset]
    ? graphState.presets[graphState.currentPreset]
    : graphState.filters);
  dialog.showModal();
  renderIcons(dialog);
  setTimeout(() => initializeGraphNetwork(), 50);
}

function populateGraphFilters() {
  const sectionSelect = document.getElementById('graph-filter-section');
  const collectionSelect = document.getElementById('graph-filter-collection');
  const familySelect = document.getElementById('graph-filter-family');

  if (!sectionSelect || !collectionSelect || !familySelect) return;

  const selectedSection = sectionSelect.value;
  const selectedCollection = collectionSelect.value;
  const selectedFamily = familySelect.value;

  sectionSelect.innerHTML = '<option value="">Todas</option>' + SECTION_DEFS
    .filter(section => isContentSection(section.key))
    .map(section => `<option value="${sanitizeHTML(section.key)}">${sanitizeHTML(section.title)}</option>`)
    .join('');

  if ([...sectionSelect.options].some(option => option.value === selectedSection)) {
    sectionSelect.value = selectedSection;
  }

  const collections = new Set();

  (vault.data.perfumes || []).forEach(perfume => {
    if (perfume.colecao) collections.add(perfume.colecao);
  });

  collectionSelect.innerHTML = '<option value="">Todas</option>' + Array.from(collections)
    .sort((a, b) => String(a).localeCompare(String(b), "pt-BR"))
    .map(c => `<option value="${sanitizeHTML(c)}">${sanitizeHTML(c)}</option>`)
    .join('');

  if ([...collectionSelect.options].some(option => option.value === selectedCollection)) {
    collectionSelect.value = selectedCollection;
  }

  const families = new Set();

  (vault.data.materias || []).forEach(materia => {
    if (materia.familiaPrincipal) families.add(materia.familiaPrincipal);
  });

  familySelect.innerHTML = '<option value="">Todas</option>' + Array.from(families)
    .sort((a, b) => String(a).localeCompare(String(b), "pt-BR"))
    .map(f => `<option value="${sanitizeHTML(f)}">${sanitizeHTML(f)}</option>`)
    .join('');

  if ([...familySelect.options].some(option => option.value === selectedFamily)) {
    familySelect.value = selectedFamily;
  }
}

function getGraphAnalysis() {
  const index = buildConnectionIndex();

  return {
    orphans: index.orphans.slice(0, 10),
    highlyConnected: index.topRecords.filter(record => record.connections >= 5).slice(0, 10),
    brokenLinks: index.brokenLinks.slice(0, 10),
    externalLinks: index.externalLinks.slice(0, 10),
    totalBrokenLinks: index.brokenLinks.length,
    totalExternalLinks: index.externalLinks.length,
    totalRecords: index.totalRecords,
    totalLinks: index.linkEdges.length,
    totalMentions: index.mentionEdges.length,
    linkedRatio: index.linkedRatio,
    density: index.density,
    sectionCounts: Array.from(index.sectionCounts.entries()).map(([section, stats]) => ({ section, ...stats }))
  };
}

function getRecentActivity(limit = 5) {
  return getAllVaultRecords()
    .filter(record => record.modifiedAt)
    .sort((a, b) => {
      const dateA = new Date(a.modifiedAt);
      const dateB = new Date(b.modifiedAt);
      return dateB - dateA;
    })
    .slice(0, limit);
}

function getVaultHealth() {
  const size = formatBytes(getVaultStorageSize());

  const allRecords = getAllVaultRecords();
  const latestRecord = allRecords
    .filter(r => r.modifiedAt)
    .sort((a, b) => new Date(b.modifiedAt) - new Date(a.modifiedAt))[0];

  const lastUpdate = latestRecord
    ? new Date(latestRecord.modifiedAt).toLocaleDateString('pt-BR')
    : "—";

  const stored = readStoredJSON(STORAGE_KEY, {});
  const lastExport = stored.exportedAt
    ? new Date(stored.exportedAt).toLocaleDateString('pt-BR')
    : "—";

  return { size, lastUpdate, lastExport };
}

// ============================================================================
// FORMULA EDITOR HELPERS
// ============================================================================

const FORMULA_SOURCE_SECTIONS_BY_CONTEXT = {
  acordes: ["tinturas", "materias", "quimicos"],
  assinaturas: ["tinturas", "materias", "quimicos"],
  perfumes: ["acordes", "assinaturas", "tinturas", "materias", "quimicos", "perfumes", "produtos"],
  produtos: ["perfumes", "acordes", "assinaturas", "tinturas", "materias", "quimicos", "produtos"],
  estoque: ["materias", "tinturas", "quimicos"]
};

const STOCK_REFERENCE_SECTIONS = ["materias", "tinturas", "quimicos", "acordes", "assinaturas", "perfumes", "produtos", "embalagens"];
const DEFAULT_FORMULA_SOURCE_SECTIONS = ["materias", "tinturas", "quimicos", "acordes", "assinaturas", "perfumes", "produtos"];

function getFormulaSourceSections() {
  const section = document.getElementById("editor-form")?.dataset.section;
  return FORMULA_SOURCE_SECTIONS_BY_CONTEXT[section] || DEFAULT_FORMULA_SOURCE_SECTIONS;
}

function getStockReferenceSections() {
  return STOCK_REFERENCE_SECTIONS.filter(section => Boolean(getSectionDef(section)));
}

function getFormulaMaterialLinkValue(record) {
  if (!record) return "";
  const target = String(record.codigo || record.codigoTeste || record.title || "").trim();
  const label = String(record.title || target).trim();

  if (!target || normalizeTitle(target) === normalizeTitle(label)) return label;
  return `${target}|${label}`;
}

function getFormulaMaterialParts(value) {
  const raw = String(value || "").trim();
  const wikiLink = parseWikiLinks(raw)[0];

  if (wikiLink) {
    return {
      raw,
      target: wikiLink.target,
      label: wikiLink.label || wikiLink.target
    };
  }

  const parsed = parseWikiLinkValue(raw.replace(/^\[\[|\]\]$/g, ""));
  return {
    raw,
    target: parsed.target,
    label: parsed.label || parsed.target
  };
}

function findFormulaMaterialRecord(value) {
  const parts = getFormulaMaterialParts(value);
  if (!parts.target) return null;

  return findRecordByTitle(parts.target) || findRecordByTitle(parts.label);
}

function getFormulaMaterialDisplayName(value) {
  const parts = getFormulaMaterialParts(value);
  const record = findFormulaMaterialRecord(value);
  return record?.title || parts.label || parts.target || String(value || "").trim();
}

function getFormulaMaterialDetail(record) {
  if (!record) return "";

  const sectionLabel = getSectionDef(record.section)?.singular || record.section;
  const common = [record.codigo || record.codigoTeste || "", sectionLabel];

  if (record.section === "tinturas") {
    return [
      ...common,
      record.solvente ? `Solvente: ${record.solvente}` : "",
      record.grauAlcoolico ? `Álcool: ${record.grauAlcoolico}%` : "",
      record.proporcao ? `Proporção: ${record.proporcao}` : ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "materias") {
    return [
      ...common,
      record.familiaPrincipal || "",
      record.volatilidade || ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "quimicos") {
    return [
      ...common,
      record.diluicaoPadrao ? `Diluição: ${record.diluicaoPadrao}` : "",
      record.origem || "",
      record.cas ? `CAS: ${record.cas}` : ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "acordes" || record.section === "assinaturas") {
    return [
      ...common,
      record.status || "",
      record.intencao || ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "perfumes") {
    return [
      ...common,
      record.colecao || "",
      record.status || "",
      record.concentracao || ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "produtos") {
    return [
      ...common,
      record.tipo || "",
      record.linha || "",
      record.preco ? `Preço: ${record.preco}` : ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "embalagens") {
    return [
      ...common,
      record.categoria || "",
      record.material || "",
      record.capacidade || ""
    ].filter(Boolean).join(" · ");
  }

  return common.filter(Boolean).join(" · ");
}

function getFormulaMaterialDefaultDilution(record) {
  if (!record) return "";

  if (record.section === "tinturas") {
    return [
      record.solvente || "",
      record.grauAlcoolico ? `${record.grauAlcoolico}%` : "",
      record.proporcao || ""
    ].filter(Boolean).join(" · ");
  }

  if (record.section === "quimicos") {
    return record.diluicaoPadrao || "";
  }

  return "";
}

function sectionSupportsFormula(section) {
  return Boolean(getSectionDef(section)?.fields?.some(field => field.type === "formula-table"));
}

function parseFormulaNumber(value) {
  if (value === null || value === undefined || value === "") return 0;
  const parsed = parseFloat(String(value).replace(",", "."));
  return Number.isFinite(parsed) ? parsed : 0;
}

function getFormulaPercentRawValue(value) {
  return String(value ?? "").trim();
}

function getNormalizedFormulaRow(item = {}) {
  const material = String(item.material || "").trim();
  const percentRaw = getFormulaPercentRawValue(item.percentual);

  return {
    material,
    diluicao: String(item.diluicao || "").trim(),
    quantidade: parseFormulaNumber(item.quantidade),
    percentual: percentRaw === "" ? 0 : parseFormulaNumber(percentRaw),
    percentualRaw: percentRaw,
    funcao: String(item.funcao || "").trim()
  };
}

function getFormulaMetrics(formula = []) {
  const rows = Array.isArray(formula)
    ? formula
      .map(item => getNormalizedFormulaRow(item))
      .filter(item => item.material || item.quantidade > 0 || item.percentualRaw !== "")
    : [];

  const usePercentMode = rows.some(item => item.percentualRaw !== "");
  const totalQuantidade = rows.reduce((sum, item) => sum + item.quantidade, 0);
  const totalPercentual = usePercentMode
    ? rows.reduce((sum, item) => sum + item.percentual, 0)
    : rows.reduce((sum, item) => sum + (totalQuantidade > 0 ? (item.quantidade / totalQuantidade) * 100 : 0), 0);

  return {
    rows: rows.map(item => {
      const effectivePercent = usePercentMode
        ? item.percentual
        : (totalQuantidade > 0 ? (item.quantidade / totalQuantidade) * 100 : 0);

      return {
        ...item,
        effectivePercent,
        effectiveParts: item.quantidade > 0 ? item.quantidade : effectivePercent
      };
    }),
    usePercentMode,
    totalQuantidade,
    totalPercentual,
    isPercentBalanced: !usePercentMode || rows.length === 0 || Math.abs(totalPercentual - 100) < 0.05
  };
}

function renderFormulaMaterialCell(value) {
  const record = findFormulaMaterialRecord(value);
  const displayName = getFormulaMaterialDisplayName(value);
  const detail = record ? getFormulaMaterialDetail(record) : "";
  const main = record
    ? renderLinksInHTML(`[[${getFormulaMaterialLinkValue(record)}]]`)
    : sanitizeHTML(displayName || "Material s/ nome");

  return `
    <div class="formula-material-cell">
      <strong>${main}</strong>
      ${detail ? `<small>${sanitizeHTML(detail)}</small>` : ''}
    </div>
  `;
}

function updateFormulaMaterialMeta(row) {
  const input = row?.querySelector('.formula-material');
  const meta = row?.querySelector('.formula-material-meta');
  if (!input || !meta) return;

  const value = input.value.trim();
  if (!value) {
    meta.textContent = "";
    meta.classList.add("hidden");
    return;
  }

  const record = findFormulaMaterialRecord(value);
  if (record) {
    meta.textContent = getFormulaMaterialDetail(record);
    meta.classList.remove("hidden", "warn");
    return;
  }

  meta.textContent = "Material ainda não encontrado no cofre";
  meta.classList.remove("hidden");
  meta.classList.add("warn");
}

function applyFormulaMaterialSelection(inputElement, insertValue) {
  const row = inputElement.closest('tr');
  inputElement.value = `[[${insertValue}]]`;

  const record = findFormulaMaterialRecord(inputElement.value);
  const dilutionInput = row?.querySelector('.formula-diluicao');
  const defaultDilution = getFormulaMaterialDefaultDilution(record);

  if (dilutionInput && defaultDilution && !dilutionInput.value.trim()) {
    dilutionInput.value = defaultDilution;
  }

  updateFormulaMaterialMeta(row);
  hideLinkSuggestionMenu();
  calculateFormula();
  handleEditorInput();
}

function applyStockMaterialSelection(inputElement, insertValue) {
  inputElement.value = `[[${insertValue}]]`;
  hideLinkSuggestionMenu();
  handleEditorInput();
}

function getFormulaMaterialQuery(inputElement) {
  const value = String(inputElement?.value || "").trim();
  const activeState = getActiveWikiQueryState(inputElement);
  if (activeState) return activeState.query;

  const parsed = parseWikiLinks(value)[0] || parseWikiLinkValue(value.replace(/^\[\[|\]\]$/g, ""));
  return String(parsed.label || parsed.target || value).replace(/\[\[|\]\]/g, "").trim();
}

function addFormulaRow(tbody, item = {}) {
  const tr = document.createElement('tr');
  const materialId = `formula-material-${generateId()}`;
  const datalistId = `datalist-material-${generateId()}`;
  const normalizedItem = getNormalizedFormulaRow(item);

  tr.innerHTML = `
    <td>
      <input type="text" class="formula-material" id="${materialId}" value="${sanitizeHTML(normalizedItem.material || '')}" placeholder="Tintura, matéria-prima, acorde, fragrância..." list="${datalistId}" autocomplete="off">
      <datalist id="${datalistId}"></datalist>
      <small class="formula-material-meta hidden"></small>
    </td>
    <td><input type="text" class="formula-diluicao" value="${sanitizeHTML(normalizedItem.diluicao || '')}" placeholder="10%"></td>
    <td><input type="number" class="formula-quantidade" value="${sanitizeHTML(item.quantidade || '')}" min="0" step="any" placeholder="partes"></td>
    <td class="formula-percent"><input type="number" class="formula-percent-input" value="${sanitizeHTML(item.percentual || '')}" min="0" max="100" step="any" placeholder="%"></td>
    <td><input type="text" class="formula-funcao" value="${sanitizeHTML(normalizedItem.funcao || '')}" placeholder="Topo, Coração..."></td>
    <td><button type="button" class="icon-button danger remove-formula-row"><span data-icon="trash"></span></button></td>
  `;

  tbody.appendChild(tr);
  renderIcons(tr);

  setupAutocomplete(tr.querySelector(`#${materialId}`), tr.querySelector(`#${datalistId}`));
  updateFormulaMaterialMeta(tr);

  tr.querySelector('.remove-formula-row')?.addEventListener('click', (e) => {
    e.target.closest('tr')?.remove();
    calculateFormula();
    handleEditorInput();
  });

  tr.querySelector('.formula-quantidade')?.addEventListener('input', () => {
    calculateFormula();
    handleEditorInput();
  });

  tr.querySelector('.formula-percent-input')?.addEventListener('input', () => {
    calculateFormula();
    handleEditorInput();
  });

  tr.querySelector('.formula-material')?.addEventListener('input', () => {
    updateFormulaMaterialMeta(tr);
    calculateFormula();
    handleEditorInput();
  });

  tr.querySelector('.formula-diluicao')?.addEventListener('input', handleEditorInput);
  tr.querySelector('.formula-funcao')?.addEventListener('input', handleEditorInput);
}

function getActiveWikiQueryState(inputElement, sourceState = null) {
  const value = sourceState?.value ?? inputElement.value ?? "";
  const cursorPos = sourceState?.cursorPos ?? inputElement.selectionStart ?? value.length;
  const textBeforeCursor = value.substring(0, cursorPos);
  const lastOpen = textBeforeCursor.lastIndexOf('[[');
  const lastClose = textBeforeCursor.lastIndexOf(']]');

  if (lastOpen === -1 || lastOpen <= lastClose) return null;

  return {
    value,
    cursorPos,
    lastOpen,
    query: value.substring(lastOpen + 2, cursorPos)
  };
}

function replaceActiveWikiLink(inputElement, selectedValue, sourceState = null) {
  const state = getActiveWikiQueryState(inputElement, sourceState);
  if (!state || !selectedValue) return false;

  const textBeforeBrackets = state.value.substring(0, state.lastOpen);
  const textAfterCursor = state.value.substring(state.cursorPos);
  const replacement = inputElement.tagName === 'TEXTAREA' ? `[[${selectedValue}]] ` : `[[${selectedValue}]]`;

  inputElement.value = textBeforeBrackets + replacement + textAfterCursor;

  const newCursorPos = (textBeforeBrackets + replacement).length;
  inputElement.focus();
  inputElement.setSelectionRange(newCursorPos, newCursorPos);
  hideLinkSuggestionMenu();
  handleEditorInput();

  return true;
}

function hideLinkSuggestionMenu() {
  if (vault.linkSuggestionMenu) {
    vault.linkSuggestionMenu.remove();
    vault.linkSuggestionMenu = null;
  }
}

function getSuggestionMenuButtons() {
  return vault.linkSuggestionMenu
    ? Array.from(vault.linkSuggestionMenu.querySelectorAll('button[data-suggestion-value]'))
    : [];
}

function setActiveSuggestionMenuItem(index) {
  const buttons = getSuggestionMenuButtons();
  if (buttons.length === 0 || !vault.linkSuggestionMenu) return;

  const nextIndex = (index + buttons.length) % buttons.length;
  vault.linkSuggestionMenu.dataset.activeIndex = String(nextIndex);

  buttons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === nextIndex;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });

  buttons[nextIndex].scrollIntoView({ block: 'nearest' });
}

function selectSuggestionValue(inputElement, value) {
  if (!value) return;

  if (inputElement.classList.contains('formula-material')) {
    applyFormulaMaterialSelection(inputElement, value);
    return;
  }

  if (inputElement.classList.contains('stock-material')) {
    applyStockMaterialSelection(inputElement, value);
    return;
  }

  replaceActiveWikiLink(inputElement, value);
}

function selectActiveSuggestion(inputElement) {
  const buttons = getSuggestionMenuButtons();
  if (buttons.length === 0) return false;

  const activeIndex = Number(vault.linkSuggestionMenu?.dataset.activeIndex || 0);
  const button = buttons[Number.isFinite(activeIndex) ? activeIndex : 0] || buttons[0];
  selectSuggestionValue(inputElement, button.dataset.suggestionValue);
  return true;
}

function showLinkSuggestionMenu(inputElement, suggestions) {
  hideLinkSuggestionMenu();

  const menu = document.createElement('div');
  menu.className = 'link-suggestion-menu';
  menu.innerHTML = suggestions && suggestions.length
    ? suggestions.slice(0, 8).map(item => `
      <button type="button" data-suggestion-value="${sanitizeHTML(item.insertValue || item.title)}">
        <strong>${sanitizeHTML(item.title)}</strong>
        <span>${sanitizeHTML(item.detail)}</span>
      </button>
    `).join('')
    : '<div class="link-suggestion-empty">Nenhum item encontrado</div>';

  const host = inputElement.closest('dialog') || document.body;
  host.appendChild(menu);
  vault.linkSuggestionMenu = menu;

  const rect = inputElement.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  let top = rect.bottom + 6;
  let left = rect.left;

  if (top + menuRect.height > window.innerHeight - 12) {
    top = Math.max(12, rect.top - menuRect.height - 6);
  }

  if (left + menuRect.width > window.innerWidth) {
    left = Math.max(12, window.innerWidth - menuRect.width - 12);
  }

  menu.style.top = `${top}px`;
  menu.style.left = `${left}px`;
  menu.setAttribute('role', 'listbox');

  menu.querySelectorAll('button').forEach(button => {
    button.setAttribute('role', 'option');
    button.addEventListener('mousedown', (e) => {
      e.preventDefault();
      selectSuggestionValue(inputElement, button.dataset.suggestionValue);
    });
  });

  setActiveSuggestionMenuItem(0);
}

function setupAutocomplete(inputElement, datalist) {
  if (!inputElement || !datalist) return;

  const isTextarea = inputElement.tagName === 'TEXTAREA';
  let preSelectionState = null;

  // Captura o estado da entrada antes que ela seja potencialmente alterada por uma seleção de datalist.
  const captureState = () => {
    preSelectionState = {
      value: inputElement.value,
      cursorPos: inputElement.selectionStart,
    };
  };

  // Esta função lida com a reconstrução do valor da entrada após uma seleção.
  const handleSelection = (selectedValue) => {
    if (replaceActiveWikiLink(inputElement, selectedValue, preSelectionState)) {
      datalist.innerHTML = '';
      return;
    }

    if (!preSelectionState) return;

    const { value: originalValue, cursorPos: originalCursorPos } = preSelectionState;
    const textBeforeCursor = originalValue.substring(0, originalCursorPos);
    const lastOpen = textBeforeCursor.lastIndexOf('[[');
    const lastClose = textBeforeCursor.lastIndexOf(']]');

    // Garante que estamos dentro de um contexto [[...]]
    if (lastOpen > -1 && lastOpen > lastClose) {
      const textBeforeBrackets = originalValue.substring(0, lastOpen);
      
      // Pega o texto que estava DEPOIS do cursor na string ORIGINAL
      const textAfterCursor = originalValue.substring(originalCursorPos);

      const replacement = isTextarea ? `[[${selectedValue}]] ` : `[[${selectedValue}]]`;
      
      // Reconstrói a string final.
      inputElement.value = textBeforeBrackets + replacement + textAfterCursor;

      const newCursorPos = (textBeforeBrackets + replacement).length;
      inputElement.focus();
      inputElement.setSelectionRange(newCursorPos, newCursorPos);

      datalist.innerHTML = '';
      handleEditorInput();
    }
  };

  // O principal manipulador de eventos de entrada.
  const handleAutocompleteInput = () => {
    const currentVal = inputElement.value;
    const options = Array.from(datalist.options).map(o => o.value);

    // Uma seleção de datalist substitui todo o valor de entrada. Detectamos isso
    // verificando se o novo valor é uma das opções e é diferente
    // do valor que capturamos antes do evento.
    if (preSelectionState && options.includes(currentVal) && currentVal !== preSelectionState.value) {
      handleSelection(currentVal);
    } else {
      // Se não for uma seleção, é apenas digitação regular.
      updateLinkSuggestions(inputElement, datalist);
    }
  };

  // Precisamos capturar o estado em múltiplos eventos para segurança.
  inputElement.addEventListener('focus', captureState);
  inputElement.addEventListener('focus', () => {
    if (inputElement.classList.contains('formula-material')) {
      updateFormulaMaterialMeta(inputElement.closest('tr'));
      updateLinkSuggestions(inputElement, datalist);
      return;
    }

    if (inputElement.classList.contains('stock-material')) {
      updateLinkSuggestions(inputElement, datalist);
    }
  });
  inputElement.addEventListener('keydown', captureState, true); // `true` para a fase de captura
  inputElement.addEventListener('keydown', e => {
    if (vault.linkSuggestionMenu && getSuggestionMenuButtons().length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        const activeIndex = Number(vault.linkSuggestionMenu.dataset.activeIndex || 0);
        setActiveSuggestionMenuItem(activeIndex + 1);
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        const activeIndex = Number(vault.linkSuggestionMenu.dataset.activeIndex || 0);
        setActiveSuggestionMenuItem(activeIndex - 1);
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        selectActiveSuggestion(inputElement);
        return;
      }
    }

    if (e.key === "Escape") hideLinkSuggestionMenu();
  });
  
  inputElement.addEventListener("input", handleAutocompleteInput);
  
  // Limpa ao perder o foco.
  inputElement.addEventListener("blur", () => {
    setTimeout(() => { if (datalist) datalist.innerHTML = ''; }, 200);
    setTimeout(hideLinkSuggestionMenu, 200);
    preSelectionState = null;
  });
}

function setupInlineAutocomplete(inputElement) {
  if (!inputElement || inputElement.dataset.inlineAutocompleteReady === "true") return;

  const datalist = document.createElement('datalist');
  datalist.id = `inline-datalist-${generateId()}`;
  inputElement.setAttribute('list', datalist.id);
  inputElement.classList.add('with-autocomplete');
  inputElement.insertAdjacentElement('afterend', datalist);
  inputElement.dataset.inlineAutocompleteReady = "true";
  setupAutocomplete(inputElement, datalist);
}

function setupInlineAutocompletes(root, selector = 'textarea') {
  root?.querySelectorAll(selector).forEach(input => setupInlineAutocomplete(input));
}
function getMaterialCost(materialName) {
  const record = findFormulaMaterialRecord(materialName);
  const parts = getFormulaMaterialParts(materialName);
  const possibleNames = [
    record?.title,
    record?.codigo,
    record?.codigoTeste,
    parts.label,
    parts.target,
    String(materialName || "").replace(/^\[\[|\]\]$/g, "").trim()
  ].filter(Boolean);

  const stockItem = (vault.data.estoque || []).find(item =>
    possibleNames.some(name => normalizeTitle(item.title) === normalizeTitle(name))
  );

  if (!stockItem || !stockItem.preco || !stockItem.unidade) {
    return { costPerMg: 0, currency: 'BRL', found: Boolean(stockItem), valid: false };
  }

  let priceStr = String(stockItem.preco).replace("R$", "").trim();

  if (priceStr.includes(',') && priceStr.lastIndexOf(',') > priceStr.lastIndexOf('.')) {
    priceStr = priceStr.replace(/\./g, '').replace(',', '.');
  } else {
    priceStr = priceStr.replace(/,/g, '');
  }

  const price = parseFloat(priceStr);

  if (Number.isNaN(price)) {
    return { costPerMg: 0, currency: 'BRL', found: true, valid: false };
  }

  if (stockItem.unidade === 'g' || stockItem.unidade === 'ml') {
    return { costPerMg: price / 1000, currency: 'BRL', stock: stockItem, found: true, valid: true };
  }

  return { costPerMg: 0, currency: 'BRL', stock: stockItem, found: true, valid: true };
}

function formatCurrency(value, currency = 'BRL') {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency,
  }).format(value || 0);
}

function calculateTinctureCost(tintura) {
  if (!tintura) return { custoMateriaPrima: 0, custoSolvente: 0, custoTotal: 0 };

  let custoMateriaPrima = 0;
  let custoSolvente = 0;

  // Calculate cost of raw material
  if (tintura.materiaPrima && tintura.massaMateriaPrima) {
    const materiaCost = getMaterialCost(tintura.materiaPrima);
    const massa = parseFloat(tintura.massaMateriaPrima) || 0;
    
    if (materiaCost.costPerMg > 0) {
      // Convert g to mg (1g = 1000mg)
      const massaMg = massa * 1000;
      custoMateriaPrima = massaMg * materiaCost.costPerMg;
    }
  }

  // Calculate cost of solvent
  if (tintura.solvente && tintura.volumeSolvente) {
    const solventeCost = getMaterialCost(tintura.solvente);
    const volume = parseFloat(tintura.volumeSolvente) || 0;
    
    if (solventeCost.costPerMg > 0) {
      // Convert ml to mg (assuming 1ml ≈ 1g for most solvents)
      const volumeMg = volume * 1000;
      custoSolvente = volumeMg * solventeCost.costPerMg;
    }
  }

  const custoTotal = custoMateriaPrima + custoSolvente;

  return {
    custoMateriaPrima: custoMateriaPrima || 0,
    custoSolvente: custoSolvente || 0,
    custoTotal: custoTotal || 0
  };
}

function updateStockForTinctura(tintura, previousTintura = null) {
  if (!tintura) return;

  const estoque = vault.data.estoque || [];
  const updates = [];

  // Helper function to update stock item
  const updateStockItem = (materialName, quantidadeUsada, unidade) => {
    if (!materialName || !quantidadeUsada || quantidadeUsada <= 0) return;

    const parts = getFormulaMaterialParts(materialName);
    const possibleNames = [
      parts.label,
      parts.target,
      String(materialName || "").replace(/^\[\[|\]\]$/g, "").trim()
    ].filter(Boolean);

    const stockItem = estoque.find(item =>
      possibleNames.some(name => normalizeTitle(item.title) === normalizeTitle(name))
    );

    if (stockItem) {
      const quantidadeAtual = parseFloat(stockItem.quantidadeAtual) || 0;
      const quantidadeMinima = parseFloat(stockItem.quantidadeMinima) || 0;
      
      // Convert quantity to same unit as stock
      let quantidadeUsadaNormalizada = quantidadeUsada;
      if (stockItem.unidade === 'g' && unidade === 'mg') {
        quantidadeUsadaNormalizada = quantidadeUsada / 1000;
      } else if (stockItem.unidade === 'mg' && unidade === 'g') {
        quantidadeUsadaNormalizada = quantidadeUsada * 1000;
      } else if (stockItem.unidade === 'ml' && unidade === 'L') {
        quantidadeUsadaNormalizada = quantidadeUsada * 1000;
      } else if (stockItem.unidade === 'L' && unidade === 'ml') {
        quantidadeUsadaNormalizada = quantidadeUsada / 1000;
      }

      const novaQuantidade = Math.max(0, quantidadeAtual - quantidadeUsadaNormalizada);
      stockItem.quantidadeAtual = novaQuantidade;
      
      // Update status based on new quantity
      if (novaQuantidade <= 0) {
        stockItem.status = 'Acabando';
      } else if (novaQuantidade <= quantidadeMinima) {
        stockItem.status = 'Em uso';
      } else {
        stockItem.status = 'OK';
      }

      stockItem.modifiedAt = new Date().toISOString();
      updates.push({
        title: stockItem.title,
        quantidadeAnterior: quantidadeAtual,
        quantidadeNova: novaQuantidade,
        unidade: stockItem.unidade
      });
    }
  };

  // Deduct raw material from stock
  if (tintura.materiaPrima && tintura.massaMateriaPrima) {
    updateStockItem(tintura.materiaPrima, parseFloat(tintura.massaMateriaPrima) || 0, 'g');
  }

  // Deduct solvent from stock
  if (tintura.solvente && tintura.volumeSolvente) {
    updateStockItem(tintura.solvente, parseFloat(tintura.volumeSolvente) || 0, 'ml');
  }

  // If this is an update and quantities changed, we might need to restore previous stock
  // This is a simplified version - a more complex system would track stock movements
  if (previousTintura) {
    // Restore previous quantities if they were different
    if (previousTintura.materiaPrima && previousTintura.massaMateriaPrima) {
      const massaAnterior = parseFloat(previousTintura.massaMateriaPrima) || 0;
      const massaNova = parseFloat(tintura.massaMateriaPrima) || 0;
      if (massaNova > massaAnterior) {
        // Additional material used - already deducted above
      } else if (massaNova < massaAnterior) {
        // Less material used - restore the difference
        const diferenca = massaAnterior - massaNova;
        const restoreStockItem = (materialName, quantidade) => {
          const parts = getFormulaMaterialParts(materialName);
          const possibleNames = [
            parts.label,
            parts.target,
            String(materialName || "").replace(/^\[\[|\]\]$/g, "").trim()
          ].filter(Boolean);

          const stockItem = estoque.find(item =>
            possibleNames.some(name => normalizeTitle(item.title) === normalizeTitle(name))
          );

          if (stockItem) {
            const quantidadeAtual = parseFloat(stockItem.quantidadeAtual) || 0;
            stockItem.quantidadeAtual = quantidadeAtual + quantidade;
            stockItem.modifiedAt = new Date().toISOString();
          }
        };
        restoreStockItem(previousTintura.materiaPrima, diferenca);
      }
    }

    if (previousTintura.solvente && previousTintura.volumeSolvente) {
      const volumeAnterior = parseFloat(previousTintura.volumeSolvente) || 0;
      const volumeNovo = parseFloat(tintura.volumeSolvente) || 0;
      if (volumeNovo > volumeAnterior) {
        // Additional solvent used - already deducted above
      } else if (volumeNovo < volumeAnterior) {
        // Less solvent used - restore the difference
        const diferenca = volumeAnterior - volumeNovo;
        const restoreStockItem = (materialName, quantidade) => {
          const parts = getFormulaMaterialParts(materialName);
          const possibleNames = [
            parts.label,
            parts.target,
            String(materialName || "").replace(/^\[\[|\]\]$/g, "").trim()
          ].filter(Boolean);

          const stockItem = estoque.find(item =>
            possibleNames.some(name => normalizeTitle(item.title) === normalizeTitle(name))
          );

          if (stockItem) {
            const quantidadeAtual = parseFloat(stockItem.quantidadeAtual) || 0;
            stockItem.quantidadeAtual = quantidadeAtual + quantidade;
            stockItem.modifiedAt = new Date().toISOString();
          }
        };
        restoreStockItem(previousTintura.solvente, diferenca);
      }
    }
  }

  return updates;
}

function calculateFormula() {
  const tbody = document.getElementById('formula-table-body');
  if (!tbody) return;

  const rows = tbody.querySelectorAll('tr');
  const formulaRows = Array.from(rows).map(row => ({
    material: row.querySelector('.formula-material')?.value || '',
    diluicao: row.querySelector('.formula-diluicao')?.value || '',
    quantidade: row.querySelector('.formula-quantidade')?.value || '',
    percentual: row.querySelector('.formula-percent-input')?.value || '',
    funcao: row.querySelector('.formula-funcao')?.value || ''
  }));
  const metrics = getFormulaMetrics(formulaRows);

  rows.forEach((row, index) => {
    const percentInput = row.querySelector('.formula-percent-input');
    const current = metrics.rows[index];
    if (!percentInput || !current) return;

    const isActive = document.activeElement === percentInput;
    if (metrics.usePercentMode) {
      if (!isActive) {
        percentInput.value = current.effectivePercent > 0 ? current.effectivePercent.toFixed(2) : '';
      }
      percentInput.placeholder = '%';
    } else {
      percentInput.value = '';
      percentInput.placeholder = current.effectivePercent > 0 ? current.effectivePercent.toFixed(2) : '%';
    }

    percentInput.classList.toggle('warn', metrics.usePercentMode && !metrics.isPercentBalanced);
    percentInput.title = metrics.usePercentMode && !metrics.isPercentBalanced
      ? `Total atual: ${metrics.totalPercentual.toFixed(2)}%`
      : current.effectivePercent > 0
        ? `Percentual calculado: ${current.effectivePercent.toFixed(2)}%`
        : 'Percentual do material na receita';
  });

  const batchContainer = document.getElementById('formula-batch-calculations');

  if (batchContainer) {
    const batches = [
      { label: '1g', total: 1000 },
      { label: '5g', total: 5000 },
      { label: '10g', total: 10000 },
      { label: '30g', total: 30000 }
    ];

    let batchHTML = '<div class="batch-grid">';

    batches.forEach(batch => {
      let totalCost = 0;
      let batchContentHTML = '';

      rows.forEach((row, index) => {
        const materialInput = row.querySelector('.formula-material');
        const materialName = materialInput?.value || 'Material s/ nome';
        const displayName = getFormulaMaterialDisplayName(materialName) || materialName;
        const current = metrics.rows[index];
        const percentage = (current?.effectivePercent || 0) / 100;
        const batchAmount = percentage * batch.total;

        const costInfo = getMaterialCost(materialName);
        let warnings = '';

        if (costInfo.costPerMg > 0) {
          totalCost += batchAmount * costInfo.costPerMg;
        } else if (!costInfo.found && materialName !== 'Material s/ nome') {
          warnings += ', <span class="alert-warn" title="Nao encontrado no estoque ou sem preco" style="color:var(--poente);"><b>[?]</b></span>';
        } else if (!costInfo.valid && materialName !== 'Material s/ nome') {
          warnings += ', <span class="alert-danger" title="Preco invalido ou zero" style="color:var(--clay);"><b>[!]</b></span>';
        }

        if (costInfo.stock) {
          const qty = parseFloat(costInfo.stock.quantidadeAtual) || 0;
          let qtyMg = 0;
          const unidade = costInfo.stock.unidade;
          if (unidade === 'g' || unidade === 'ml') qtyMg = qty * 1000;
          else if (unidade === 'kg' || unidade === 'L') qtyMg = qty * 1000000;
          else if (unidade === 'mg') qtyMg = qty;

          if (qtyMg > 0 && batchAmount > qtyMg) {
            warnings += `, <span class="alert-danger" title="Estoque insuficiente (${qty} ${unidade})" style="color:var(--clay);"><b>[-]</b></span>`;
          }
        }

        const descriptor = current?.effectivePercent
          ? `${current.effectivePercent.toFixed(2)}%`
          : `${current?.effectiveParts || 0} partes`;
        batchContentHTML += `<div><small>${sanitizeHTML(displayName)}: ${descriptor} · ${batchAmount.toFixed(2)}mg${warnings}</small></div>`;
      });

       batchHTML += `\n        <div class="batch-column">
          <strong>Lote ${batch.label}</strong>
          ${batchContentHTML}
          <div class="batch-total-cost">${formatCurrency(totalCost)}</div>
        </div>
      `;
    });

    if (metrics.usePercentMode) {
      batchHTML += `<div class="formula-summary-note ${metrics.isPercentBalanced ? '' : 'warn'}">${
        metrics.isPercentBalanced
          ? `Receita fechada em ${metrics.totalPercentual.toFixed(2)}%.`
          : `Receita com ${metrics.totalPercentual.toFixed(2)}%. Ajuste para chegar em 100%.`
      }</div>`;
    }

    batchHTML += '</div>';
    batchContainer.innerHTML = batchHTML;
  }
}

// ============================================================================
// EDITOR
// ============================================================================

function openEditor(section = vault.currentSection, recordId = null, prefill = {}) {
  if (UTILITY_SECTIONS.has(section) && section !== "marca") {
    section = "materias";
  }

  const dialog = document.getElementById("editor-dialog");
  const form = document.getElementById("editor-form");
  const fieldsContainer = document.getElementById("editor-fields");
  const titleEl = document.getElementById("dialog-title");
  const duplicateButton = document.getElementById("editor-duplicate");
  const kickerEl = document.getElementById("dialog-kicker");
  const saveStatusEl = document.getElementById('editor-save-status');
  const historyButton = document.getElementById('editor-history-btn');
  const copyLinkButton = document.getElementById('editor-copy-link-btn');
  const compareButton = document.getElementById('editor-compare-btn');
  const exportRecipeButton = document.getElementById('editor-export-recipe-btn');

  if (!dialog || !form || !fieldsContainer) return;

  fieldsContainer.innerHTML = "";

  const sectionDef = SECTION_DEFS.find(s => s.key === section);
  if (!sectionDef) return;

  let record = null;
  let isExistingRecord = section === 'marca';

  if (section === 'marca') {
      record = getEffectiveBrandSettings(vault.brandSettings);
      recordId = 'singleton'; // Use a fixed ID
  } else if (recordId) {
      const records = vault.data[section] || [];
      record = records.find(r => r.id === recordId);
      isExistingRecord = Boolean(record);
  }

  if (!record && section !== 'marca') {
    record = {};
  }

  if (section === 'materias' && record && record.familias && !record.familiaPrincipal) {
    delete record.familias;
  }

  kickerEl.textContent = sectionDef.singular;  
  titleEl.textContent = section === 'marca' ? 'Editar Identidade da Marca' : (isExistingRecord ? "Editar: " + record.title : "Novo " + sectionDef.singular);
  duplicateButton?.classList.toggle("hidden", !isExistingRecord || section === 'marca');

  form.dataset.section = section;
  if (recordId && recordId !== 'singleton') {
    form.dataset.recordId = recordId;
  } else {
    delete form.dataset.recordId;
  }

  sectionDef.fields.forEach(field => {
    const value = record?.[field.key] ?? prefill[field.key] ?? (field.type === 'checkbox-group' ? [] : "");

    if (field.type === "formula-table") {
      const fieldDiv = document.createElement("div");
      fieldDiv.className = "field " + (field.wide ? "wide" : "");
      fieldDiv.innerHTML = `
        <label>${sanitizeHTML(field.label)}</label>
        <div class="formula-editor">
          <div id="formula-content">
            <table class="formula-table">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Diluição</th>
                  <th>Qtde (partes)</th>
                  <th>% na receita</th>
                  <th>Função</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody id="formula-table-body"></tbody>
            </table>
            <button type="button" id="add-formula-row" class="secondary-button">
              <span data-icon="plus"></span> Adicionar Material
            </button>
          </div>
          <div class="formula-summary">
            <h4>Cálculo de Lote</h4>
            <div id="formula-batch-calculations"></div>
          </div>
        </div>
      `;

      fieldsContainer.appendChild(fieldDiv);

      const formulaData = Array.isArray(value) ? value : [];
      const tbody = fieldDiv.querySelector('#formula-table-body');

      formulaData.forEach(item => addFormulaRow(tbody, item));

      fieldDiv.querySelector('#add-formula-row')?.addEventListener('click', () => {
        addFormulaRow(tbody);
        calculateFormula();
        handleEditorInput();
      });

      calculateFormula();

    } else if (field.type === "image") {
      const fieldDiv = document.createElement("div");
      fieldDiv.className = "field " + (field.wide ? "wide" : "");
      const fieldId = `field-${field.key}-${generateId()}`;

      fieldDiv.innerHTML = `
        <label>${sanitizeHTML(field.label)}</label>
        <div class="image-upload-wrapper">
          <img id="preview-${fieldId}" src="${sanitizeHTML(value || '')}" class="image-preview ${value ? '' : 'hidden'}" alt="">
          <input type="hidden" name="${sanitizeHTML(field.key)}" id="data-${fieldId}" value="${sanitizeHTML(value || '')}">
          <div class="image-upload-actions">
            <label for="input-${fieldId}" class="secondary-button">Escolher Imagem</label>
            <input type="file" id="input-${fieldId}" class="sr-only" accept="image/*">
            <button type="button" id="remove-${fieldId}" class="danger-button icon-button ${value ? '' : 'hidden'}">
              <span data-icon="trash"></span>
            </button>
          </div>
        </div>
      `;

      fieldsContainer.appendChild(fieldDiv);

      const fileInput = fieldDiv.querySelector(`#input-${fieldId}`);
      const dataInput = fieldDiv.querySelector(`#data-${fieldId}`);
      const previewImg = fieldDiv.querySelector(`#preview-${fieldId}`);
      const removeBtn = fieldDiv.querySelector(`#remove-${fieldId}`);

      fileInput?.addEventListener('change', async (e) => {
        const file = e.target.files[0];

        if (!file) return;

        try {
          const resizedDataUrl = await resizeImage(file);
          dataInput.value = resizedDataUrl;
          previewImg.src = resizedDataUrl;
          previewImg.classList.remove('hidden');
          removeBtn.classList.remove('hidden');
          handleEditorInput();
        } catch (err) {
          showMessage(err.message || "Não foi possível carregar a imagem.", "error");
          fileInput.value = "";
        }
      });

      removeBtn?.addEventListener('click', () => {
        dataInput.value = '';
        previewImg.src = '';
        previewImg.classList.add('hidden');
        removeBtn.classList.add('hidden');
        fileInput.value = '';
        handleEditorInput();
      });

    } else if (field.type === "font") {
      const fieldDiv = document.createElement("div");
      fieldDiv.className = "field " + (field.wide ? "wide" : "");
      const fieldId = `field-${field.key}-${generateId()}`;
      const fontName = record?.[`${field.key}Name`] || "";

      fieldDiv.innerHTML = `
        <label>${sanitizeHTML(field.label)}</label>
        <div class="font-upload-wrapper">
          <input type="hidden" name="${sanitizeHTML(field.key)}" id="data-${fieldId}" value="${sanitizeHTML(value || '')}">
          <input type="hidden" name="${sanitizeHTML(field.key)}Name" id="name-${fieldId}" value="${sanitizeHTML(fontName)}">
          <div class="font-upload-main">
            <div>
              <strong id="label-${fieldId}">${sanitizeHTML(fontName || "Nenhuma fonte enviada")}</strong>
              <span>woff, woff2, ttf ou otf · até ${formatBytes(MAX_BRAND_FONT_SIZE_BYTES)}</span>
            </div>
            <div class="image-upload-actions">
              <label for="input-${fieldId}" class="secondary-button">Escolher Fonte</label>
              <input type="file" id="input-${fieldId}" class="sr-only" accept=".woff,.woff2,.ttf,.otf,font/woff,font/woff2,font/ttf,font/otf">
              <button type="button" id="remove-${fieldId}" class="danger-button icon-button ${value ? '' : 'hidden'}">
                <span data-icon="trash"></span>
              </button>
            </div>
          </div>
        </div>
      `;

      fieldsContainer.appendChild(fieldDiv);

      const fileInput = fieldDiv.querySelector(`#input-${fieldId}`);
      const dataInput = fieldDiv.querySelector(`#data-${fieldId}`);
      const nameInput = fieldDiv.querySelector(`#name-${fieldId}`);
      const labelEl = fieldDiv.querySelector(`#label-${fieldId}`);
      const removeBtn = fieldDiv.querySelector(`#remove-${fieldId}`);
      const presetSelect = field.presetKey ? form.querySelector(`[name="${field.presetKey}"]`) : null;

      fileInput?.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        try {
          const font = await readFontFile(file);
          dataInput.value = font.dataUrl;
          nameInput.value = font.name;
          labelEl.textContent = `${font.name} (${formatBytes(font.size)})`;
          removeBtn.classList.remove('hidden');
          if (presetSelect) presetSelect.value = "Fonte enviada";
          handleEditorInput();
        } catch (err) {
          showMessage(err.message || "Não foi possível carregar a fonte.", "error");
          fileInput.value = "";
        }
      });

      removeBtn?.addEventListener('click', () => {
        dataInput.value = '';
        nameInput.value = '';
        labelEl.textContent = "Nenhuma fonte enviada";
        removeBtn.classList.add('hidden');
        fileInput.value = '';
        handleEditorInput();
      });

    } else {
      let inputHTML = "";
      const fieldId = `field-${field.key}-${generateId()}`;
      const dataListId = `datalist-${field.key}-${generateId()}`;

      let currentValue = value;

      if (!record) {
        currentValue = prefill[field.key] || value;
      }

      if (!record && field.key === "codigo") {
        if (section === "materias") {
          currentValue = generateMateriaCode();
        } else if (SECTION_CODE_PREFIXES[section]) {
          currentValue = generateSectionCode(section);
        }
      }

      if (field.type === "textarea") {
        const hasAutocomplete = field.autocomplete;

        inputHTML = `
          <textarea
            id="${fieldId}"
            name="${sanitizeHTML(field.key)}"
            ${field.required ? "required" : ""}
            ${field.placeholder ? `placeholder="${sanitizeHTML(field.placeholder)}"` : ""}
            ${hasAutocomplete ? `list="${dataListId}" class="with-autocomplete"` : ""}
          >${sanitizeHTML(currentValue)}</textarea>
          ${hasAutocomplete ? `<datalist id="${dataListId}"></datalist>` : ""}
        `;

      } else if (field.type === "select") {
        let options = field.options || [];

        if (section === 'materias' && field.key === 'familiaPrincipal') {
          options = (vault.data.olfactoryFamilies || Object.keys(MATERIA_FAMILIES)).sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
        }

        inputHTML = `
          <select id="${fieldId}" name="${sanitizeHTML(field.key)}" ${field.required ? "required" : ""}>
            <option value="">Selecione...</option>
            ${options.map(opt => `<option value="${sanitizeHTML(opt)}" ${currentValue === opt ? "selected" : ""}>${sanitizeHTML(opt)}</option>`).join('')}
          </select>
        `;

      } else if (field.type === "checkbox-group") {
        let options = field.options || [];

        if (section === 'materias' && field.key === 'familiasSecundarias') {
          options = (vault.data.olfactoryFamilies || Object.keys(MATERIA_FAMILIES)).sort((a, b) => String(a).localeCompare(String(b), "pt-BR"));
        }

        const savedValues = Array.isArray(currentValue) ? currentValue : [];

        inputHTML = `<div class="checkbox-group-wrapper"><div class="checkbox-group">`;

        options.forEach(opt => {
          const isChecked = savedValues.includes(opt);

          inputHTML += `
            <label class="checkbox-label">
              <input type="checkbox" name="${sanitizeHTML(field.key)}" value="${sanitizeHTML(opt)}" ${isChecked ? 'checked' : ''}>
              <span>${sanitizeHTML(opt)}</span>
            </label>
          `;
        });

        inputHTML += `</div></div>`;

      } else if (field.type === "checkbox") {
        const isChecked = currentValue === true;

        inputHTML = `
          <div class="checkbox-group" style="grid-template-columns: 1fr;">
            <label class="checkbox-label">
              <input type="checkbox" name="${sanitizeHTML(field.key)}" value="true" ${isChecked ? 'checked' : ''}>
              <span>${sanitizeHTML(field.label)}</span>
            </label>
          </div>
        `;

      } else {
        const hasAutocomplete = field.autocomplete;
        const inputClasses = [
          hasAutocomplete ? "with-autocomplete" : "",
          section === "estoque" && field.key === "title" ? "stock-material" : ""
        ].filter(Boolean).join(" ");

        inputHTML = `
          <input
            type="${sanitizeHTML(field.type)}"
            id="${fieldId}"
            name="${sanitizeHTML(field.key)}"
            value="${sanitizeHTML(currentValue)}"
            ${inputClasses ? `class="${sanitizeHTML(inputClasses)}"` : ""}
            ${field.required ? "required" : ""}
            ${field.placeholder ? `placeholder="${sanitizeHTML(field.placeholder)}"` : ""}
            ${field.readonly ? "readonly" : ""}
            ${hasAutocomplete ? `list="${dataListId}"` : ""}
          >
        `;

        if (hasAutocomplete) {
          inputHTML += `<datalist id="${dataListId}"></datalist>`;
        }
      }

      const fieldDiv = document.createElement("div");
      fieldDiv.className = "field " + (field.wide ? "wide" : "");

      if (field.type === 'checkbox') {
        fieldDiv.innerHTML = inputHTML;
        fieldDiv.style.marginTop = '24px';
      } else {
        fieldDiv.innerHTML = `
          <label for="${fieldId}">${sanitizeHTML(field.label)}</label>
          ${inputHTML}
        `;
      }

      fieldsContainer.appendChild(fieldDiv);

      if (field.autocomplete) {
        const inputElement = fieldDiv.querySelector(`textarea#${fieldId}, input#${fieldId}`);
        const datalist = fieldDiv.querySelector(`datalist#${dataListId}`);
        setupAutocomplete(inputElement, datalist);
      }
    }
  });

  if (section === 'materias') {
    const principalSelect = form.querySelector('select[name="familiaPrincipal"]');
    const secondaryCheckboxes = form.querySelectorAll('input[name="familiasSecundarias"]');

    const updateSecondaryOptions = () => {
      const principalValue = principalSelect?.value;

      secondaryCheckboxes.forEach(checkbox => {
        if (checkbox.value === principalValue) {
          checkbox.disabled = true;
          checkbox.checked = false;
          checkbox.parentElement.style.opacity = '0.5';
          checkbox.parentElement.style.cursor = 'not-allowed';
        } else {
          checkbox.disabled = false;
          checkbox.parentElement.style.opacity = '1';
          checkbox.parentElement.style.cursor = 'pointer';
        }
      });
    };

    principalSelect?.addEventListener('change', updateSecondaryOptions);
    updateSecondaryOptions();
  }

  if (section === 'marca') {
    setupBrandEditorPreview(fieldsContainer, form);
  }

  if (saveStatusEl) {
    saveStatusEl.textContent = '';
    saveStatusEl.style.opacity = 0;
  }

  document.getElementById('history-view')?.classList.add('hidden');
  document.getElementById('editor-fields')?.classList.remove('hidden');

  historyButton?.classList.toggle('hidden', !isExistingRecord || !record.history || record.history.length === 0);
  if (historyButton) historyButton.onclick = () => toggleHistoryView(section, recordId);

  compareButton?.classList.toggle('hidden', !isExistingRecord || !record.history || record.history.length === 0);
  if (compareButton) compareButton.onclick = () => compareWithPreviousVersion(section, recordId);

  copyLinkButton?.classList.toggle('hidden', !isExistingRecord || section === 'marca');
  if (copyLinkButton) copyLinkButton.onclick = () => copyRecordWikiLink(record);
  exportRecipeButton?.classList.toggle('hidden', !isExistingRecord || !sectionSupportsFormula(section));

  document.getElementById("editor-delete")?.classList.toggle("hidden", !isExistingRecord || section === 'marca');

  if (isExistingRecord && section !== 'marca') {
    updateRightSidebar(section, recordId);
  } else {
    setRightSidebarVisible(false);
  }

  if (debouncedAutoSave?.trigger?.cancel) {
    debouncedAutoSave.trigger.cancel();
  }

  debouncedAutoSave = {
    trigger: debounce(() => autoSaveRecord(form), AUTOSAVE_DELAY_MS),
    timer: null
  };

  form.removeEventListener('input', handleEditorInput);
  form.addEventListener('input', handleEditorInput);

  vault.isEditorDirty = false;
  renderIcons(dialog);
  dialog.showModal();
}

function handleEditorInput() {
  vault.isEditorDirty = true;

  const saveStatusEl = document.getElementById('editor-save-status');

  if (saveStatusEl) {
    saveStatusEl.textContent = 'Alterações não salvas';
    saveStatusEl.style.opacity = 1;
  }

  if (debouncedAutoSave) {
    debouncedAutoSave.trigger();
  }
}

async function handleEditorSubmit(e) {
  e.preventDefault();

  const section = e.target.dataset.section;
  const form = e.target;

  if (debouncedAutoSave?.trigger?.cancel) debouncedAutoSave.trigger.cancel();

  const statusEl = document.getElementById('editor-save-status');

  if (statusEl) {
    statusEl.textContent = 'Salvando...';
    statusEl.style.opacity = 1;
  }

  try {
    await saveRecordFromForm(form);
  } catch (err) {
    console.error('Erro ao salvar registro:', err);
    if (statusEl) statusEl.textContent = 'Erro ao salvar';
    return;
  }

  if (section === 'marca') {
    applyBrandSettings();
  }

  vault.isEditorDirty = false;  
  closeEditor(true);
  showSection(section);
  showMessage("Registro salvo com sucesso");
}

function collectEditorFormData(sectionDef, formData) {
  const dataToSave = {};

  sectionDef.fields.forEach(field => {
    if (field.type === 'checkbox-group') {
      dataToSave[field.key] = formData.getAll(field.key);
    } else if (field.type === 'checkbox') {
      dataToSave[field.key] = formData.get(field.key) === 'true';
    } else if (field.type === 'font') {
      dataToSave[field.key] = formData.get(field.key) || "";
      dataToSave[`${field.key}Name`] = formData.get(`${field.key}Name`) || "";
    } else if (field.type !== 'formula-table') {
      dataToSave[field.key] = formData.get(field.key) || "";
    }
  });

  return dataToSave;
}

async function saveRecordFromForm(form) {
  const section = form.dataset.section;
  const recordId = form.dataset.recordId;
  const sectionDef = SECTION_DEFS.find(s => s.key === section);
  const formData = new FormData(form);

  if (!sectionDef) return null;

  const dataToSave = collectEditorFormData(sectionDef, formData);

  if (section === 'marca') {
    Object.assign(vault.brandSettings, dataToSave);
    await saveVault();
    return vault.brandSettings;
  }

  if (recordId) {
    const records = vault.data[section] || [];
    const currentRecord = records.find(r => r.id === recordId);

    if (currentRecord) {
      if (!currentRecord.history) {
        currentRecord.history = [];
      }

      const snapshot = { ...currentRecord };
      delete snapshot.history;

      const lastHistory = currentRecord.history[0];

      if (!lastHistory || JSON.stringify(snapshot) !== JSON.stringify(lastHistory)) {
        currentRecord.history.unshift(snapshot);
      }

      if (currentRecord.history.length > 20) {
        currentRecord.history.splice(20);
      }
    }
  }

  const formulaTable = form.querySelector('.formula-table');

  if (formulaTable) {
    const formulaRows = [];

    let hasValidationErrors = false;
    let validationMessages = [];
    formulaTable.querySelectorAll('#formula-table-body tr').forEach((row, index) => {
      let materialInput = row.querySelector('.formula-material')?.value?.trim();
      let diluicaoInput = row.querySelector('.formula-diluicao')?.value?.trim();
      let quantidadeInput = row.querySelector('.formula-quantidade')?.value;
      let percentualInput = row.querySelector('.formula-percent-input')?.value?.trim();

      if (!materialInput && !quantidadeInput && !percentualInput) return;

      if (!materialInput) {
        validationMessages.push(`Linha ${index + 1}: Material nao pode estar vazio.`);
        hasValidationErrors = true;
      }

      if (materialInput) {
        const rawMaterial = materialInput.replace(/^\[\[|\]\]$/g, '').split('|')[0].trim();
        const matchedRecord = findFormulaMaterialRecord(rawMaterial);
        if (!matchedRecord) {
           validationMessages.push(`Linha ${index + 1}: Material "${rawMaterial}" nao existe no cofre.`);
           hasValidationErrors = true;
        } else {
           materialInput = `[[${getFormulaMaterialLinkValue(matchedRecord)}]]`;
        }
      }

      const qtd = parseFormulaNumber(quantidadeInput);
      const percentualRaw = getFormulaPercentRawValue(percentualInput);
      const percentual = percentualRaw === "" ? null : parseFormulaNumber(percentualRaw);

      if (percentualRaw !== "" && (percentual === null || percentual < 0 || percentual > 100)) {
        validationMessages.push(`Linha ${index + 1}: Percentual deve ficar entre 0 e 100.`);
        hasValidationErrors = true;
      }

      if (qtd <= 0 && (percentual === null || percentual <= 0)) {
        validationMessages.push(`Linha ${index + 1}: Informe partes ou percentual maior que zero.`);
        hasValidationErrors = true;
      }

      formulaRows.push({
        material: materialInput,
        diluicao: diluicaoInput || "",
        quantidade: qtd || "",
        percentual: percentualRaw === "" ? "" : percentual,
        funcao: row.querySelector('.formula-funcao')?.value || "",
      });
    });

    if (hasValidationErrors) {
        showMessage(`Erro na formula:\n${validationMessages.join('\n')}`, 'error');
        throw new Error('Validacao de formula falhou.');
    }
    
    if (section === 'tinturas' && !formData.get('solvente')) {
        showMessage('Erro: O campo "Solvente" é obrigatório para tinturas.', 'error');
        throw new Error('Solvente faltando.');
    }

    dataToSave.formula = formulaRows;
  }
  let record;
  let previousTinturaSnapshot = null;

  if (recordId) {
    const records = vault.data[section] || [];
    record = records.find(r => r.id === recordId);

    if (!record) return null;

    if (section === 'tinturas') {
      previousTinturaSnapshot = { ...record };
    }

    if (Object.prototype.hasOwnProperty.call(record, 'familias')) {
      delete record.familias;
    }

    Object.assign(record, dataToSave);

  } else {
    record = {
      id: generateId(),
      ...dataToSave,
      createdAt: new Date().toISOString()
    };

    if (!vault.data[section]) vault.data[section] = [];
    vault.data[section].push(record);
  }

  record.modifiedAt = new Date().toISOString();

  if (section === 'tinturas') {
    const costs = calculateTinctureCost(record);
    record.custoMateriaPrima = costs.custoMateriaPrima;
    record.custoSolvente = costs.custoSolvente;
    record.custoTotal = costs.custoTotal;

    const stockUpdates = updateStockForTinctura(record, previousTinturaSnapshot);
    if (stockUpdates.length > 0) {
      console.log('Stock updated for tinctura:', stockUpdates);
    }
  }

  await saveVault();

  return record;
}

async function autoSaveRecord(form) {
  if (!vault.isEditorDirty) return;

  const statusEl = document.getElementById('editor-save-status');

  if (statusEl) {
    statusEl.textContent = 'Salvando...';
  }

  let record;

  try {
    record = await saveRecordFromForm(form);
  } catch (err) {
    console.error('Erro no autosave:', err);
    if (statusEl) {
      statusEl.textContent = 'Erro ao salvar';
      statusEl.style.opacity = 1;
    }
    return;
  }

  if (!record) {
    if (statusEl) statusEl.textContent = 'Erro ao salvar';
    return;
  }

  vault.isEditorDirty = false;

  if (statusEl) {
    statusEl.textContent = 'Salvo!';
    setTimeout(() => {
      if (statusEl.textContent === 'Salvo!') {
        statusEl.style.opacity = 0;
      }
    }, 1800);
  }

  if (form.dataset.section === 'marca') {
    applyBrandSettings();
    updateBrandEditorPreview(form);
    return;
  }

  if (!form.dataset.recordId) {
    form.dataset.recordId = record.id;
    document.getElementById('dialog-title').textContent = `Editar: ${record.title}`;
    document.getElementById('editor-duplicate')?.classList.remove('hidden');
    document.getElementById('editor-delete')?.classList.remove('hidden');
    document.getElementById('editor-copy-link-btn')?.classList.remove('hidden');
    if (sectionSupportsFormula(form.dataset.section)) {
      document.getElementById('editor-export-recipe-btn')?.classList.remove('hidden');
    }
  }

  updateRightSidebar(form.dataset.section, record.id);
}

async function handleEditorDelete(e) {
  e.preventDefault();
  const confirmed = await showConfirmDialog({
    title: 'Mover para a Lixeira',
    message: 'Deseja realmente mover este registro para a lixeira?',
    confirmText: 'Mover'
  });
  if (!confirmed) return;

  const form = document.getElementById("editor-form");
  const section = form.dataset.section;
  const recordId = form.dataset.recordId;

  if (!section || !recordId) return;

  const records = vault.data[section] || [];
  const index = records.findIndex(r => r.id === recordId);
  if (index >= 0) {
    const [recordToDelete] = records.splice(index, 1);

    if (!vault.data.lixeira) {
      vault.data.lixeira = [];
    }

    recordToDelete.originalSection = section;
    recordToDelete.deletedAt = new Date().toISOString();
    vault.data.lixeira.push(recordToDelete);

    await saveVault();
    closeEditor(true); // Force close without prompt
    showSection(section);
    showMessage("Registro movido para a lixeira");
  }
}

async function closeEditor(force = false) {
  const dialog = document.getElementById("editor-dialog");
  if (!dialog) return;

  if (!force && vault.isEditorDirty) {
    const confirmed = await showConfirmDialog({
      title: 'Descartar Alterações?',
      message: 'Você tem alterações não salvas. Deseja descartá-las?'
    });
    if (!confirmed) return;
  }
  dialog.close();
  hideLinkSuggestionMenu();
  hideLinkPreview();
  const form = document.getElementById("editor-form");
  form.removeEventListener('input', handleEditorInput);
  vault.isEditorDirty = false;
  setRightSidebarVisible(false);
}

async function handleEditorDuplicate() {
  const form = document.getElementById("editor-form");
  const section = form.dataset.section;
  const recordId = form.dataset.recordId;

  if (!recordId) {
    showMessage("Salve o registro antes de duplicar.", "error");
    return;
  }

  const originalRecord = (vault.data[section] || []).find(r => r.id === recordId);
  if (!originalRecord) return;

  const newRecord = JSON.parse(JSON.stringify(originalRecord));

  newRecord.id = generateId();
  newRecord.title = `${originalRecord.title} (Cópia)`;

  if (newRecord.codigo) {
    if (section === 'materias') {
      newRecord.codigo = generateMateriaCode();
    } else if (SECTION_CODE_PREFIXES[section]) {
      newRecord.codigo = generateSectionCode(section);
    }
  }

  newRecord.createdAt = new Date().toISOString();
  newRecord.modifiedAt = new Date().toISOString();
  delete newRecord.history;

  if (!vault.data[section]) vault.data[section] = [];
  vault.data[section].push(newRecord);
  await saveVault();

  closeEditor(true); // Force close without prompt
  openEditor(section, newRecord.id);
  showMessage("Registro duplicado. Editando a cópia.");
}

function toggleHistoryView(section, recordId) {
  const editorFields = document.getElementById('editor-fields');
  const historyView = document.getElementById('history-view');
  if (!editorFields || !historyView) return;

  const isHistoryVisible = !historyView.classList.contains('hidden');

  if (isHistoryVisible) {
    editorFields.classList.remove('hidden');
    historyView.classList.add('hidden');
  } else {
    editorFields.classList.add('hidden');
    historyView.classList.remove('hidden');
    renderHistoryView(section, recordId);
  }
}

function renderHistoryView(section, recordId) {
  const record = (vault.data[section] || []).find(r => r.id === recordId);
  if (!record || !record.history) return;

  const historyView = document.getElementById('history-view');
  historyView.innerHTML = `
    <div id="history-list-container"></div>
    <div id="history-preview-container"></div>
  `;

  const listContainer = document.getElementById('history-list-container');
  const versions = [record, ...record.history]; // Current version + history

  listContainer.innerHTML = versions.map((version, index) => `
    <div class="history-item" data-version-index="${index}">
      <strong>${index === 0 ? 'Versão Atual' : `Versão de ${new Date(version.modifiedAt).toLocaleDateString('pt-BR')}`}</strong>
      <span>${new Date(version.modifiedAt).toLocaleTimeString('pt-BR')}</span>
    </div>
  `).join('');

  listContainer.querySelectorAll('.history-item').forEach(item => {
    item.addEventListener('click', () => {
      listContainer.querySelector('.active')?.classList.remove('active');
      item.classList.add('active');
      const versionIndex = parseInt(item.dataset.versionIndex, 10);
      renderHistoryPreview(section, versions[versionIndex], versionIndex === 0);
    });
  });

  if (listContainer.firstChild) {
    listContainer.firstChild.click();
  }
}

function renderHistoryPreview(section, versionData, isCurrent) {
  const previewContainer = document.getElementById('history-preview-container');
  const sectionDef = SECTION_DEFS.find(s => s.key === section);
  if (!previewContainer || !sectionDef) return;

  let contentHTML = sectionDef.fields.map(field => {
    const value = versionData[field.key];
    if (value === undefined || value === null || value === '' || (Array.isArray(value) && value.length === 0)) return '';

    let displayValue = (Array.isArray(value) && field.type !== 'formula-table') ? value.join(', ') : renderLinksInHTML(String(value));
    if (field.type === 'formula-table' && Array.isArray(value)) {
      const formulaMetrics = getFormulaMetrics(value);
      displayValue = `<ul style="padding-left: 1.2em; margin:0;">${formulaMetrics.rows.map(item => `<li>${item.effectiveParts || 0} partes · ${(item.effectivePercent || 0).toFixed(2)}% · ${renderFormulaMaterialCell(item.material)}</li>`).join('')}</ul>`;
    }

    return `<div class="field-preview"><strong>${field.label}</strong><div>${displayValue}</div></div>`;
  }).join('');

  previewContainer.innerHTML = `
    <div class="history-preview-actions"><button id="restore-version-btn" class="secondary-button" ${isCurrent ? 'disabled' : ''}>Restaurar esta versão</button></div>
    <div class="history-preview-content">${contentHTML}</div>
  `;

  if (!isCurrent) {
    document.getElementById('restore-version-btn')?.addEventListener('click', () => handleRestoreVersion(section, versionData));
  }
}

async function handleRestoreVersion(section, versionData) {
  const currentRecordId = document.getElementById('editor-form').dataset.recordId;
  const prefillData = { ...versionData };
  delete prefillData.history;
  delete prefillData.id;
  delete prefillData.createdAt;
  delete prefillData.modifiedAt;

  openEditor(section, currentRecordId, prefillData);

  document.getElementById('editor-fields').classList.remove('hidden');
  document.getElementById('history-view').classList.add('hidden');

  handleEditorInput();
  showMessage("Dados da versão restaurados. Salve para confirmar.");
}

function renderTrashView(container) {
  const trashedItems = vault.data.lixeira || [];

  container.innerHTML = `
    <div class="records-header">
      <p>${trashedItems.length} item(ns) na lixeira.</p>
      ${trashedItems.length > 0 ? '<button id="empty-trash-btn" class="danger-button">Esvaziar Lixeira</button>' : ''}
    </div>
    <div id="trash-list" class="trash-list"></div>
  `;

  const trashList = document.getElementById('trash-list');
  if (trashedItems.length === 0) {
    trashList.innerHTML = '<div class="empty-state"><p>A lixeira está vazia.</p></div>';
    return;
  }

  trashList.innerHTML = trashedItems
    .sort((a, b) => new Date(b.deletedAt) - new Date(a.deletedAt))
    .map(item => `
    <div class="trash-item">
      <div class="trash-item-info">
        <strong>${sanitizeHTML(item.title)}</strong>
        <small>Excluído de ${sanitizeHTML(item.originalSection)} em ${new Date(item.deletedAt).toLocaleString('pt-BR')}</small>
      </div>
      <div class="trash-item-actions">
        <button class="secondary-button restore-item-btn" data-id="${item.id}">Restaurar</button>
        <button class="danger-button delete-permanently-btn" data-id="${item.id}">Excluir Permanentemente</button>
      </div>
    </div>
  `).join('');

  document.getElementById('empty-trash-btn')?.addEventListener('click', handleEmptyTrash);
  trashList.querySelectorAll('.restore-item-btn').forEach(btn => btn.addEventListener('click', (e) => handleRestoreFromTrash(e.target.dataset.id)));
  trashList.querySelectorAll('.delete-permanently-btn').forEach(btn => btn.addEventListener('click', (e) => handleDeletePermanently(e.target.dataset.id)));
}

async function handleRestoreFromTrash(recordId) {
  const trashIndex = (vault.data.lixeira || []).findIndex(item => item.id === recordId);
  if (trashIndex === -1) return;

  const [recordToRestore] = vault.data.lixeira.splice(trashIndex, 1);
  const originalSection = recordToRestore.originalSection;

  delete recordToRestore.originalSection;
  delete recordToRestore.deletedAt;

  if (!vault.data[originalSection]) {
    vault.data[originalSection] = [];
  }
  vault.data[originalSection].push(recordToRestore);

  await saveVault();
  showSection('lixeira');
  showMessage('Registro restaurado.');
}

async function handleDeletePermanently(recordId) {
  const confirmed = await showConfirmDialog({
    title: 'Excluir Permanentemente?',
    message: 'Esta ação não pode ser desfeita. O registro será apagado para sempre.',
    confirmText: 'Excluir'
  });
  if (!confirmed) return;

  const trashIndex = (vault.data.lixeira || []).findIndex(item => item.id === recordId);
  if (trashIndex > -1) {
    vault.data.lixeira.splice(trashIndex, 1);
    await saveVault();
    showSection('lixeira');
    showMessage('Registro excluído permanentemente.');
  }
}

async function handleEmptyTrash() {
  const confirmed = await showConfirmDialog({
    title: 'Esvaziar a Lixeira?',
    message: 'Todos os itens na lixeira serão excluídos permanentemente. Esta ação não pode ser desfeita.',
    confirmText: 'Esvaziar'
  });
  if (!confirmed) return;

  vault.data.lixeira = [];
  await saveVault();
  showSection('lixeira');
  showMessage('Lixeira esvaziada.');
}

function getStoredThemePreference() {
  return localStorage.getItem(THEME_STORAGE_KEY) || 'light';
}

function resolveThemePreference(preference = getStoredThemePreference()) {
  if (preference === 'system') {
    return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light';
  }

  return preference;
}

function findMatchingBrandPresetKey(settings = getEffectiveBrandSettings()) {
  return Object.entries(BRAND_STYLE_PRESETS).find(([, preset]) =>
    Object.entries(preset.settings).every(([key, value]) => settings[key] === value)
  )?.[0] || "";
}

function renderBrandPresetButtons(activeKey = "") {
  return Object.entries(BRAND_STYLE_PRESETS).map(([key, preset]) => `
    <button class="brand-preset-button ${key === activeKey ? 'active' : ''}" type="button" data-brand-preset="${sanitizeHTML(key)}">
      <span class="brand-preset-swatch" style="--preset-a:${sanitizeHTML(preset.settings.colorPrimary)}; --preset-b:${sanitizeHTML(preset.settings.colorAccent1)}; --preset-c:${sanitizeHTML(preset.settings.colorAccent3)};"></span>
      <strong>${sanitizeHTML(preset.label)}</strong>
      <small>${sanitizeHTML(preset.description)}</small>
    </button>
  `).join('');
}

function renderSelectOptions(currentValue, options) {
  return options.map(option => `
    <option value="${sanitizeHTML(option)}" ${option === currentValue ? 'selected' : ''}>${sanitizeHTML(option)}</option>
  `).join('');
}

function renderQuickBrandControls(settings) {
  const controls = [
    ["brandDensity", "Densidade", ["Confortável", "Compacta", "Ampla"]],
    ["brandTone", "Tom visual", ["Natural", "Editorial", "Técnico", "Laboratório", "Noturno"]],
    ["surfaceStyle", "Superfícies", ["Suave", "Vidro", "Marcado"]],
    ["sidebarStyle", "Sidebar", ["Imersiva", "Sólida", "Minimalista"]],
    ["backgroundStyle", "Fundo", ["Bruma Botânica", "Grão Editorial", "Grade Técnica", "Aura Noturna", "Limpo"]],
    ["radiusStyle", "Cantos", ["Arredondado", "Reto", "Orgânico"]],
    ["shadowStyle", "Profundidade", ["Suave", "Alta", "Nítida"]]
  ];

  return controls.map(([key, label, options]) => `
    <label class="quick-brand-field">
      <span>${sanitizeHTML(label)}</span>
      <select data-setting-key="${sanitizeHTML(key)}">
        ${renderSelectOptions(settings[key], options)}
      </select>
    </label>
  `).join('');
}

function getThemeModeNote(preference = getStoredThemePreference()) {
  if (preference === 'system') {
    const resolved = resolveThemePreference(preference) === 'dark' ? 'escuro' : 'claro';
    return `Seguindo o sistema operacional no modo ${resolved}.`;
  }

  return preference === 'dark'
    ? 'Tema escuro sempre ativo.'
    : 'Tema claro sempre ativo.';
}

function refreshThemeSwitcherState(root = document) {
  const preference = getStoredThemePreference();
  root.querySelector('.theme-switcher button.active')?.classList.remove('active');
  root.querySelector(`.theme-switcher button[data-theme="${preference}"]`)?.classList.add('active');
  root.querySelectorAll('.theme-switcher button').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.theme === preference));
  });

  const note = root.querySelector('#theme-mode-note');
  if (note) note.textContent = getThemeModeNote(preference);
}

function refreshSettingsBrandUI(container, settings = getEffectiveBrandSettings()) {
  const preview = container.querySelector('#settings-brand-preview');
  const traits = container.querySelector('#settings-brand-traits');
  const activePresetKey = findMatchingBrandPresetKey(settings);

  if (preview) {
    preview.innerHTML = renderBrandPreviewMarkup(settings, { compact: true });
  }

  if (traits) {
    traits.innerHTML = renderBrandTraits(settings);
  }

  container.querySelectorAll('[data-setting-key]').forEach(select => {
    const key = select.dataset.settingKey;
    if (key && key in settings) {
      select.value = settings[key];
    }
  });

  container.querySelectorAll('[data-brand-preset]').forEach(button => {
    button.classList.toggle('active', button.dataset.brandPreset === activePresetKey);
  });
}

function renderSettings(container) {
  const families = (vault.data.olfactoryFamilies || Object.keys(MATERIA_FAMILIES)).sort();
  const settings = getEffectiveBrandSettings();
  const currentThemePreference = getStoredThemePreference();
  const activePresetKey = findMatchingBrandPresetKey(settings);

  container.innerHTML = `
    <div class="settings-page">
      <section class="settings-card hero">
        <div>
          <p class="eyebrow">Direção visual</p>
          <h2>Personalização do Sistema</h2>
          <p>Combine tema, preset e famílias olfativas para deixar o cofre com mais identidade.</p>
        </div>
        <div class="brand-preset-grid">
          ${renderBrandPresetButtons(activePresetKey)}
        </div>
      </section>
      <section class="settings-card">
        <h2>Tema</h2>
        <p>Escolha um modo fixo ou siga o sistema operacional.</p>
        <div class="theme-switcher">
          <button data-theme="light" class="secondary-button" type="button" aria-pressed="false">Claro</button>
          <button data-theme="dark" class="secondary-button" type="button" aria-pressed="false">Escuro</button>
          <button data-theme="system" class="secondary-button" type="button" aria-pressed="false">Sistema</button>
        </div>
        <p id="theme-mode-note" class="theme-mode-note">${sanitizeHTML(getThemeModeNote(currentThemePreference))}</p>
      </section>
      <section class="settings-card">
        <h2>Controles Rápidos</h2>
        <p>Ajuste o comportamento visual do sistema sem abrir o editor completo.</p>
        <div class="settings-brand-layout">
          <div id="settings-brand-preview" class="settings-brand-preview">
            ${renderBrandPreviewMarkup(settings, { compact: true })}
          </div>
          <div class="settings-brand-controls">
            <div class="quick-brand-grid">
              ${renderQuickBrandControls(settings)}
            </div>
            <div id="settings-brand-traits" class="brand-trait-grid">
              ${renderBrandTraits(settings)}
            </div>
            <div class="settings-actions">
              <button id="reset-brand-style-btn" class="secondary-button" type="button">Restaurar estilo base</button>
              <button id="open-brand-editor-btn" class="primary-button" type="button">
                <span data-icon="edit"></span>
                Abrir editor da marca
              </button>
            </div>
          </div>
        </div>
      </section>
      <section class="settings-card">
        <h2>Armazenamento</h2>
        <div class="storage-overview">
          <div><strong>${getAllVaultRecords().length}</strong><span>fichas</span></div>
          <div><strong>${formatBytes(getVaultStorageSize())}</strong><span>local</span></div>
          <div><strong>${Object.keys(vault.data || {}).filter(key => Array.isArray(vault.data[key]) && vault.data[key].length).length}</strong><span>seções com dados</span></div>
        </div>
        <button id="settings-export-button" class="secondary-button" type="button">
          <span data-icon="download"></span>
          Exportar backup completo
        </button>
      </section>
      <section class="settings-card">
        <h2>Famílias Olfativas</h2>
        <p>Gerencie as famílias olfativas usadas nas seções de Matérias-primas e Tinturas.</p>
        <form id="olfactory-family-form">
          <div id="family-list">
            ${families.map(family => `
              <div class="family-item">
                <input type="text" name="family" value="${sanitizeHTML(family)}" required>
                <button type="button" class="icon-button danger delete-family-btn"><span data-icon="trash"></span></button>
              </div>
            `).join('')}
          </div>
          <div class="settings-actions">
            <button type="button" id="add-family-btn" class="secondary-button"><span data-icon="plus"></span> Adicionar Família</button>
            <button type="submit" class="primary-button">Salvar Famílias</button>
          </div>
        </form>
      </section>
    </div>
  `;

  renderIcons(container);

  // Theme switcher
  container.querySelectorAll('.theme-switcher button').forEach(btn => {
    btn.addEventListener('click', () => handleThemeChange(btn.dataset.theme, container));
  });
  refreshThemeSwitcherState(container);
  container.querySelectorAll('[data-brand-preset]').forEach(btn => {
    btn.addEventListener('click', () => applyBrandPreset(btn.dataset.brandPreset, container));
  });
  container.querySelectorAll('[data-setting-key]').forEach(select => {
    select.addEventListener('change', () => updateQuickBrandSetting(select.dataset.settingKey, select.value, container));
  });
  document.getElementById('reset-brand-style-btn')?.addEventListener('click', () => resetQuickBrandStyle(container));
  document.getElementById('open-brand-editor-btn')?.addEventListener('click', () => openEditor("marca", "singleton"));
  document.getElementById('settings-export-button')?.addEventListener('click', handleExport);

  // Family settings
  document.getElementById('olfactory-family-form').addEventListener('submit', handleFamilySettingsSubmit);
  document.getElementById('add-family-btn').addEventListener('click', handleAddFamily);
  container.querySelectorAll('.delete-family-btn').forEach(btn => {
    btn.addEventListener('click', (e) => handleDeleteFamily(e.currentTarget));
  });
}

function handleThemeChange(theme, container = document) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  applySavedTheme();
  applyBrandSettings();
  refreshThemeSwitcherState(document);
  if (container && container !== document) refreshThemeSwitcherState(container);
}

async function applyBrandPreset(presetKey, container = null) {
  const preset = BRAND_STYLE_PRESETS[presetKey];
  if (!preset) return;

  vault.brandSettings = {
    ...vault.brandSettings,
    ...preset.settings
  };

  await saveVault();
  applyBrandSettings();
  if (container) {
    refreshSettingsBrandUI(container, getEffectiveBrandSettings());
  }
  showMessage(`Preset visual "${preset.label}" aplicado.`);

  if (vault.currentSection === 'marca') {
    showSection('marca');
  }
}

async function updateQuickBrandSetting(key, value, container) {
  if (!key) return;

  vault.brandSettings = {
    ...vault.brandSettings,
    [key]: value
  };

  await saveVault();
  applyBrandSettings();
  if (container) refreshSettingsBrandUI(container, getEffectiveBrandSettings());
}

async function resetQuickBrandStyle(container) {
  const styleDefaults = {
    colorPrimary: DEFAULT_BRAND_SETTINGS.colorPrimary,
    colorSecondary: DEFAULT_BRAND_SETTINGS.colorSecondary,
    colorAccent1: DEFAULT_BRAND_SETTINGS.colorAccent1,
    colorAccent2: DEFAULT_BRAND_SETTINGS.colorAccent2,
    colorAccent3: DEFAULT_BRAND_SETTINGS.colorAccent3,
    colorPaper: DEFAULT_BRAND_SETTINGS.colorPaper,
    colorSurface: DEFAULT_BRAND_SETTINGS.colorSurface,
    colorPaperDark: DEFAULT_BRAND_SETTINGS.colorPaperDark,
    colorSurfaceDark: DEFAULT_BRAND_SETTINGS.colorSurfaceDark,
    fontUiPreset: DEFAULT_BRAND_SETTINGS.fontUiPreset,
    fontDisplayPreset: DEFAULT_BRAND_SETTINGS.fontDisplayPreset,
    brandDensity: DEFAULT_BRAND_SETTINGS.brandDensity,
    brandTone: DEFAULT_BRAND_SETTINGS.brandTone,
    surfaceStyle: DEFAULT_BRAND_SETTINGS.surfaceStyle,
    sidebarStyle: DEFAULT_BRAND_SETTINGS.sidebarStyle,
    backgroundStyle: DEFAULT_BRAND_SETTINGS.backgroundStyle,
    radiusStyle: DEFAULT_BRAND_SETTINGS.radiusStyle,
    shadowStyle: DEFAULT_BRAND_SETTINGS.shadowStyle
  };

  vault.brandSettings = {
    ...vault.brandSettings,
    ...styleDefaults
  };

  await saveVault();
  applyBrandSettings();
  if (container) refreshSettingsBrandUI(container, getEffectiveBrandSettings());
  showMessage('Estilo base restaurado.');
}

function getVaultStorageSize() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return new Blob([stored]).size;
  return new Blob([JSON.stringify(createVaultPayload())]).size;
}

function applyBrandSettings() {
  const rawSettings = vault.brandSettings || {};
  const settings = getEffectiveBrandSettings(rawSettings);
  const root = document.documentElement;
  const currentTheme = resolveThemePreference();

  document.querySelector('.sidebar-brand strong').textContent = settings.vaultName;
  document.querySelector('.sidebar-brand p').textContent = settings.vaultSlogan;
  document.title = `${settings.vaultName} - Biblioteca Olfativa`;

  const splashText = document.querySelector('.splash-content p');
  if (splashText) splashText.textContent = `Abrindo o ${settings.vaultName}...`;

  const colorMap = {
    '--sage': settings.colorPrimary,
    '--copper': settings.colorSecondary,
    '--blue': settings.colorAccent1,
    '--poente': settings.colorAccent2,
    '--amber': settings.colorAccent3
  };

  Object.entries(colorMap).forEach(([prop, value]) => {
    if (value) root.style.setProperty(prop, value);
    else root.style.removeProperty(prop);
  });

  if (currentTheme === 'dark') {
    root.style.setProperty('--paper', settings.colorPaperDark);
    root.style.setProperty('--surface', settings.colorSurfaceDark);
  } else {
    root.style.setProperty('--paper', settings.colorPaper);
    root.style.setProperty('--surface', settings.colorSurface);
  }

  installBrandFontFaces(settings);
  root.style.setProperty('--font-ui', resolveBrandFontStack(settings, "fontUiPreset", "ui"));
  root.style.setProperty('--font-display', resolveBrandFontStack(settings, "fontDisplayPreset", "display"));
  root.setAttribute('data-density', getBrandDensityKey(settings));
  root.setAttribute('data-brand-tone', toDataToken(settings.brandTone || DEFAULT_BRAND_SETTINGS.brandTone));
  root.setAttribute('data-surface-style', toDataToken(settings.surfaceStyle || DEFAULT_BRAND_SETTINGS.surfaceStyle));
  root.setAttribute('data-sidebar-style', toDataToken(settings.sidebarStyle || DEFAULT_BRAND_SETTINGS.sidebarStyle));
  root.setAttribute('data-background-style', toDataToken(settings.backgroundStyle || DEFAULT_BRAND_SETTINGS.backgroundStyle));
  root.setAttribute('data-radius-style', toDataToken(settings.radiusStyle || DEFAULT_BRAND_SETTINGS.radiusStyle));
  root.setAttribute('data-shadow-style', toDataToken(settings.shadowStyle || DEFAULT_BRAND_SETTINGS.shadowStyle));

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute('content', settings.colorPrimary);

  document.querySelectorAll('.brand-mark').forEach(brandMark => {
    if (settings.brandLogo) {
      brandMark.innerHTML = `<img src="${sanitizeHTML(settings.brandLogo)}" alt="Logo da marca">`;
      brandMark.classList.add('has-logo');
    } else {
      brandMark.innerHTML = `<span></span><span></span><span></span><span></span>`;
      brandMark.classList.remove('has-logo');
    }
  });
}

function applySavedTheme() {
  const preference = getStoredThemePreference();
  const theme = resolveThemePreference(preference);
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-theme-preference', preference);
}

async function handleFamilySettingsSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const inputs = form.querySelectorAll('input[name="family"]');
  const familyMap = new Map();

  Array.from(inputs)
    .map(input => input.value.trim())
    .filter(Boolean)
    .forEach(family => {
      const key = normalizeTitle(family);
      if (key && !familyMap.has(key)) familyMap.set(key, family);
    });

  const families = Array.from(familyMap.values());
  vault.data.olfactoryFamilies = (families.length ? families : Object.keys(MATERIA_FAMILIES))
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
  await saveVault();
  showMessage(`${vault.data.olfactoryFamilies.length} família(s) olfativa(s) salva(s).`);
}

function handleAddFamily() {
  const list = document.getElementById('family-list');
  const newItem = document.createElement('div');
  newItem.className = 'family-item';
  newItem.innerHTML = `
    <input type="text" name="family" placeholder="Nova família" required>
    <button type="button" class="icon-button danger delete-family-btn"><span data-icon="trash"></span></button>
  `;
  renderIcons(newItem);
  newItem.querySelector('.delete-family-btn').addEventListener('click', (e) => handleDeleteFamily(e.currentTarget));
  list.appendChild(newItem);
  newItem.querySelector('input').focus();
}

function handleDeleteFamily(button) {
  button.closest('.family-item').remove();
}

function getEffectiveBrandSettings(source = vault.brandSettings || {}) {
  return {
    ...DEFAULT_BRAND_SETTINGS,
    ...source,
    vaultName: String(source.vaultName || DEFAULT_BRAND_SETTINGS.vaultName).trim(),
    vaultSlogan: String(source.vaultSlogan || DEFAULT_BRAND_SETTINGS.vaultSlogan).trim()
  };
}

function getBrandFontStack(preset, role = "ui") {
  const family = BRAND_FONT_STACKS[preset] || BRAND_FONT_STACKS[DEFAULT_BRAND_SETTINGS.fontUiPreset];
  return family[role] || family.ui || BRAND_FONT_STACKS[DEFAULT_BRAND_SETTINGS.fontUiPreset].ui;
}

function installBrandFontFaces(settings = vault.brandSettings || {}) {
  const styleId = "brand-font-faces";
  let styleEl = document.getElementById(styleId);

  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }

  const makeFace = (family, dataUrl) => {
    if (!dataUrl) return "";
    const safeDataUrl = String(dataUrl).replace(/"/g, "%22");
    return `
      @font-face {
        font-family: "${family}";
        src: url("${safeDataUrl}");
        font-display: swap;
      }
    `;
  };

  styleEl.textContent = [
    settings.fontUiPreset === "Fonte enviada" ? makeFace("ArumaBrandUi", settings.fontUiFile) : "",
    settings.fontDisplayPreset === "Fonte enviada" ? makeFace("ArumaBrandDisplay", settings.fontDisplayFile) : ""
  ].join("\n");
}

function resolveBrandFontStack(settings, field, role) {
  const preset = settings[field] || DEFAULT_BRAND_SETTINGS[field];
  const customFamily = role === "display" ? "ArumaBrandDisplay" : "ArumaBrandUi";
  const customFile = role === "display" ? settings.fontDisplayFile : settings.fontUiFile;

  if (preset === "Fonte enviada" && customFile) {
    return `"${customFamily}", ${getBrandFontStack(DEFAULT_BRAND_SETTINGS.fontUiPreset, role)}`;
  }

  return getBrandFontStack(preset, role);
}

function getBrandToneLabel(settings) {
  return settings.brandTone || DEFAULT_BRAND_SETTINGS.brandTone;
}

function getBrandDensityKey(settings) {
  const value = normalizeTitle(settings.brandDensity || DEFAULT_BRAND_SETTINGS.brandDensity);
  if (value === "compacta") return "compact";
  if (value === "ampla") return "spacious";
  return "comfortable";
}

function renderBrandTraits(settings) {
  const traits = [
    ["Tom", settings.brandTone],
    ["Densidade", settings.brandDensity],
    ["Superfícies", settings.surfaceStyle],
    ["Navegação", settings.sidebarStyle],
    ["Fundo", settings.backgroundStyle],
    ["Cantos", settings.radiusStyle],
    ["Profundidade", settings.shadowStyle]
  ];

  return traits.map(([label, value]) => `
    <div class="brand-trait">
      <span>${sanitizeHTML(label)}</span>
      <strong>${sanitizeHTML(value || "—")}</strong>
    </div>
  `).join("");
}

function renderComponentSpecimen() {
  return `
    <div class="component-specimen">
      <h4>Ações</h4>
      <div class="component-actions">
        <button class="primary-button" type="button">Salvar Fórmula</button>
        <button class="secondary-button" type="button">Duplicar</button>
        <button class="danger-button" type="button">Arquivar</button>
      </div>
    </div>

    <div class="component-specimen">
      <h4>Leitura Rápida</h4>
      <div class="record-card" style="border-top-color: var(--sage);">
        <div class="record-card-content">
          <div class="record-top">
            <div>
              <h3>Acorde Sereno 03</h3>
              <p class="record-section-label">ACD03</p>
            </div>
          </div>
          <div class="meta-row">
            <span class="meta-pill primary">Amadeirado</span>
            <span class="meta-pill alt">Fixador</span>
          </div>
          <p class="record-excerpt">Base ambarada com respiro herbal e transição cremosa.</p>
        </div>
      </div>
    </div>

    <div class="component-specimen wide">
      <h4>Painel de Trabalho</h4>
      <div class="records-controls">
        <div class="control-group">
          <label>Buscar</label>
          <input type="text" value="resinoso" readonly>
        </div>
        <div class="control-group">
          <label>Status</label>
          <select>
            <option selected>Ativos</option>
          </select>
        </div>
        <div class="control-group">
          <label>Ordenação</label>
          <select>
            <option selected>Modificados (recentes)</option>
          </select>
        </div>
      </div>
    </div>
  `;
}

function renderBrandMarkHTML(settings, className = "") {
  if (settings.brandLogo) {
    return `
      <div class="brand-mark ${className}">
        <img src="${sanitizeHTML(settings.brandLogo)}" alt="Logo da marca">
      </div>
    `;
  }

  return `
    <div class="brand-mark ${className}" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>
  `;
}

function renderBrandSwatches(settings) {
  const colors = [
    ["Primária", settings.colorPrimary],
    ["Secundária", settings.colorSecondary],
    ["Azul", settings.colorAccent1],
    ["Poente", settings.colorAccent2],
    ["Âmbar", settings.colorAccent3],
    ["Fundo (Claro)", settings.colorPaper],
    ["Superfície (Claro)", settings.colorSurface],
    ["Fundo (Escuro)", settings.colorPaperDark],
    ["Superfície (Escuro)", settings.colorSurfaceDark]
  ];

  return colors.map(([label, value]) => `
    <div class="brand-swatch">
      <span style="background:${sanitizeHTML(value)}"></span>
      <strong>${sanitizeHTML(label)}</strong>
      <small>${sanitizeHTML(value)}</small>
    </div>
  `).join("");
}

function renderBrandPreviewMarkup(settings, { compact = false } = {}) {
  const uiFont = resolveBrandFontStack(settings, "fontUiPreset", "ui");
  const displayFont = resolveBrandFontStack(settings, "fontDisplayPreset", "display");
  const uiFontName = settings.fontUiPreset === "Fonte enviada" && settings.fontUiFileName
    ? settings.fontUiFileName
    : settings.fontUiPreset;
  const displayFontName = settings.fontDisplayPreset === "Fonte enviada" && settings.fontDisplayFileName
    ? settings.fontDisplayFileName
    : settings.fontDisplayPreset;

  return `
    <div class="brand-preview-card" style="--preview-primary:${sanitizeHTML(settings.colorPrimary)}; --preview-secondary:${sanitizeHTML(settings.colorSecondary)}; --preview-paper:${sanitizeHTML(settings.colorPaper)}; --preview-surface:${sanitizeHTML(settings.colorSurface)}; --preview-ui:${sanitizeHTML(uiFont)}; --preview-display:${sanitizeHTML(displayFont)};">
      <div class="brand-preview-head">
        ${renderBrandMarkHTML(settings, compact ? "medium" : "large")}
        <div>
          <span>${sanitizeHTML(getBrandToneLabel(settings))}</span>
          <h2>${sanitizeHTML(settings.vaultName)}</h2>
          <p>${sanitizeHTML(settings.vaultSlogan)}</p>
        </div>
      </div>
      <div class="brand-preview-body">
        <p>${sanitizeHTML(settings.brandMission || "Identidade olfativa autoral, organizada como biblioteca viva.")}</p>
        <blockquote>${sanitizeHTML(settings.brandVoice || "Voz precisa, sensorial e memorável.")}</blockquote>
      </div>
      <div class="brand-preview-meta">
        <span>${sanitizeHTML(uiFontName)}</span>
        <span>${sanitizeHTML(displayFontName)}</span>
        <span>${sanitizeHTML(settings.brandDensity)}</span>
        <span>${sanitizeHTML(settings.surfaceStyle)}</span>
        <span>${sanitizeHTML(settings.backgroundStyle)}</span>
      </div>
    </div>
  `;
}

function renderBrandView(container) {
  const settings = getEffectiveBrandSettings();
  const activePresetKey = findMatchingBrandPresetKey(settings);
  const totalRecords = getAllVaultRecords().length;
  const sectionsWithData = SECTION_DEFS
    .filter(def => isContentSection(def.key))
    .filter(def => (vault.data[def.key] || []).length > 0)
    .length;

  container.innerHTML = `
    <div class="brand-page">
      <section class="brand-hero-panel">
        ${renderBrandPreviewMarkup(settings)}
        <div class="brand-actions-panel">
          <div>
            <p class="eyebrow">Identidade ativa</p>
            <h2>${sanitizeHTML(settings.vaultName)}</h2>
            <p>${sanitizeHTML(settings.vaultSlogan)}</p>
          </div>
          <div class="brand-metrics">
            <div><strong>${totalRecords}</strong><span>fichas</span></div>
            <div><strong>${sectionsWithData}</strong><span>seções</span></div>
          </div>
          <button id="edit-brand-button" class="primary-button" type="button">
            <span data-icon="edit"></span>
            Editar Marca
          </button>
        </div>
      </section>

      <section class="brand-system-grid">
        <div class="brand-system-panel">
          <h3>Cores</h3>
          <div class="brand-swatches">${renderBrandSwatches(settings)}</div>
        </div>

        <div class="brand-system-panel">
          <h3>Tipografia</h3>
          <div class="brand-type-specimen">
            <span style="font-family:${sanitizeHTML(resolveBrandFontStack(settings, "fontUiPreset", "ui"))}">Interface · ${sanitizeHTML(settings.fontUiPreset)}</span>
            <strong style="font-family:${sanitizeHTML(resolveBrandFontStack(settings, "fontDisplayPreset", "display"))}">Títulos · ${sanitizeHTML(settings.fontDisplayPreset)}</strong>
          </div>
        </div>

        <div class="brand-system-panel">
          <h3>Voz</h3>
          <p>${sanitizeHTML(settings.brandVoice || "Sem tom de voz definido.")}</p>
        </div>

        <div class="brand-system-panel">
          <h3>Controles Visuais</h3>
          <div class="brand-trait-grid">${renderBrandTraits(settings)}</div>
        </div>
      </section>

      <section class="settings-section brand-component-gallery">
        <h4>Presets Rápidos</h4>
        <p>Troque o clima do sistema com um clique e depois refine no editor da marca.</p>
        <div class="brand-preset-grid">
          ${renderBrandPresetButtons(activePresetKey)}
        </div>
      </section>

      <section class="settings-section brand-component-gallery">
        <h4>Galeria de Componentes</h4>
        <p>Veja como suas escolhas de marca afetam a interface em tempo real.</p>
        <div class="component-gallery-grid">
          ${renderComponentSpecimen()}
        </div>
      </section>
    </div>
  `;

  document.getElementById("edit-brand-button")?.addEventListener("click", () => openEditor("marca", "singleton"));
  container.querySelectorAll('[data-brand-preset]').forEach(btn => {
    btn.addEventListener('click', () => applyBrandPreset(btn.dataset.brandPreset));
  });
  renderIcons(container);
}

function setupBrandEditorPreview(fieldsContainer, form) {
  const preview = document.createElement("section");
  preview.className = "brand-editor-preview wide";
  fieldsContainer.prepend(preview);
  updateBrandEditorPreview(form);

  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener("input", () => updateBrandEditorPreview(form));
    input.addEventListener("change", () => updateBrandEditorPreview(form));
  });
}

function updateBrandEditorPreview(form) {
  const preview = document.querySelector(".brand-editor-preview");
  if (!preview || !form?.dataset || form.dataset.section !== "marca") return;

  const sectionDef = SECTION_DEFS.find(s => s.key === "marca");
  const data = collectEditorFormData(sectionDef, new FormData(form));
  const settings = getEffectiveBrandSettings(data);

  installBrandFontFaces(settings);
  preview.innerHTML = renderBrandPreviewMarkup(settings, { compact: true });
}

function updateNavigation() {
  document.querySelectorAll(".nav-button").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === vault.currentSection);
  });
}

function updateSectionTitle(section) {
  const sectionDef = SECTION_DEFS.find(s => s.key === section);
  document.getElementById("section-title").textContent = sectionDef ? sectionDef.title : "Arumã Vault";
}

function toggleRightSidebar() {
  const app = document.getElementById('app');
  const sidebar = document.getElementById('right-sidebar');
  const shouldShow = app?.classList.contains('right-panel-hidden') || sidebar?.classList.contains('hidden');
  setRightSidebarVisible(Boolean(shouldShow));
}

function setRightSidebarVisible(visible) {
  const app = document.getElementById('app');
  const sidebar = document.getElementById('right-sidebar');
  const toggleButton = document.getElementById('toggle-right-sidebar');

  app?.classList.toggle('right-panel-hidden', !visible);
  sidebar?.classList.toggle('hidden', !visible);

  if (toggleButton) {
    toggleButton.title = visible ? 'Fechar painel' : 'Abrir painel';
    toggleButton.setAttribute('aria-label', toggleButton.title);
    const icon = toggleButton.querySelector('[data-icon]');
    if (icon) {
      icon.dataset.icon = visible ? 'chevron-right' : 'chevron-left';
      icon.removeAttribute('data-icon-rendered');
      renderIcons(toggleButton);
    }
  }
}

function getSearchResultItems() {
  return Array.from(document.querySelectorAll('#search-results .search-result-item'));
}

function setActiveSearchResult(index) {
  const items = getSearchResultItems();
  if (items.length === 0) return null;

  const normalizedIndex = (index + items.length) % items.length;
  items.forEach((item, itemIndex) => {
    const isActive = itemIndex === normalizedIndex;
    item.classList.toggle('active', isActive);
    item.setAttribute('aria-selected', String(isActive));
    if (isActive) item.focus();
  });

  return items[normalizedIndex];
}

function updateRightSidebar(section, recordId) {
  const sidebar = document.getElementById('right-sidebar');
  const content = document.getElementById('right-sidebar-content');
  if (!sidebar || !content) return;

  const connectionDetails = getRecordConnectionDetails(section, recordId);
  if (!connectionDetails) {
    setRightSidebarVisible(false);
    return;
  }

  const { backlinks, outgoing, mentions, mentionedBy, broken, external, suggestions } = connectionDetails;

  const renderLinkList = (links, title, emptyMessage, isBacklink = false, canAppend = false) => {
    if (!links || links.length === 0) {
      return `<div class="sidebar-section"><h4>${title}</h4><p class="muted">${emptyMessage}</p></div>`;
    }
    return `
      <div class="sidebar-section">
        <h4>${title} (${links.length})</h4>
        <ul>
          ${links.map(link => {
            const targetRecord = isBacklink ? link : link.record;
            return `
              <li>
                <a href="#" data-link-section="${targetRecord.section}" data-link-id="${targetRecord.id}" class="link-marker">
                  ${sanitizeHTML(targetRecord.title)}
                </a>
                <small>${sanitizeHTML(link.match ? `menção: ${link.match}` : getSectionDef(targetRecord.section)?.singular || targetRecord.section)}</small>
                ${canAppend ? `
                  <button
                    type="button"
                    class="mini-link-action"
                    data-append-link-title="${sanitizeHTML(targetRecord.title)}"
                    data-append-link-section="${sanitizeHTML(targetRecord.section)}"
                  >Ligar</button>
                ` : ''}
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `;
  };

  const renderSimpleList = (items, title, emptyMessage, renderItem) => {
    if (!items || items.length === 0) {
      return `<div class="sidebar-section"><h4>${title}</h4><p class="muted">${emptyMessage}</p></div>`;
    }
    return `
      <div class="sidebar-section">
        <h4>${title} (${items.length})</h4>
        <ul>${items.map(renderItem).join('')}</ul>
      </div>
    `;
  };

  content.innerHTML = `
    ${renderLinkList(backlinks, 'Ligações para esta ficha', 'Nenhuma ficha aponta para esta.', true)}
    ${renderLinkList(outgoing, 'Ligações desta ficha', 'Esta ficha não aponta para nenhuma outra.')}
    ${renderLinkList(mentionedBy, 'Menções a esta ficha', 'Nenhuma menção textual encontrada.', false, true)}
    ${renderLinkList(mentions, 'Menções feitas aqui', 'Esta ficha não menciona outras fichas sem ligar.', false, true)}
    ${renderSimpleList(broken, 'Ligações quebradas', 'Nenhuma ligação quebrada.', item => `
      <li>
        <a href="#" class="missing-link" data-create-note-title="${sanitizeHTML(item.title)}">
          ${sanitizeHTML(item.title)}
        </a>
      </li>
    `)}
    ${renderSimpleList(external, 'Ligações externas', 'Nenhuma ligação externa.', url => `
      <li><a href="${sanitizeURL(url)}" target="_blank" rel="noopener noreferrer">${sanitizeHTML(url.length > 30 ? url.slice(0, 27) + '...' : url)}</a></li>
    `)}
    ${renderSimpleList(suggestions, 'Sugestões de associação', 'Nenhuma sugestão encontrada.', item => `
      <li>
        <a href="#" data-link-section="${item.section}" data-link-id="${item.id}" class="link-marker">
          ${sanitizeHTML(item.title)}
        </a>
        <small>${item.reasons.join(', ')}</small>
        <button
          type="button"
          class="mini-link-action"
          data-append-link-title="${sanitizeHTML(item.title)}"
          data-append-link-section="${sanitizeHTML(item.section)}"
        >Ligar</button>
      </li>
    `)}
  `;

  content.querySelectorAll('a.link-marker, a.missing-link').forEach(link => {
    link.addEventListener('click', async (e) => {
      e.preventDefault();
      const linkSection = link.dataset.linkSection;
      const linkId = link.dataset.linkId;
      const createTitle = link.dataset.createNoteTitle;

      if (linkSection && linkId) {
        openEditor(linkSection, linkId);
      } else if (createTitle) {
        const newSection = await showSelectSectionDialog({
          title: 'Criar Nova Nota',
          message: 'Em qual seção você gostaria de criar a nota',
          noteTitle: createTitle
        });
        if (newSection) {
          openEditor(newSection, null, { title: createTitle });
        }
      }
    });
  });

  content.querySelectorAll('[data-append-link-title]').forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      appendLinkToCurrentEditor(button.dataset.appendLinkTitle, {
        targetSection: button.dataset.appendLinkSection || ""
      });
    });
  });

  setRightSidebarVisible(true);
}

function showLinkPreview(event) {
  const link = event.target;
  if (vault.linkPreviewTimeout) clearTimeout(vault.linkPreviewTimeout);

  vault.linkPreviewTimeout = setTimeout(() => {
    hideLinkPreview(); // Hide any existing one

    const section = link.dataset.linkSection;
    const id = link.dataset.linkId;
    if (!section || !id) return;

    const record = (vault.data[section] || []).find(r => r.id === id);
    if (!record) return;

    vault.linkPreviewElement = document.createElement('div');
    vault.linkPreviewElement.className = 'link-preview';

    const excerpt = getRecordPrimaryText(record);

    vault.linkPreviewElement.innerHTML = `
      <h4>${sanitizeHTML(record.title)}</h4>
      <p>${renderLinksInHTML(excerpt.substring(0, 200))}${excerpt.length > 200 ? '...' : ''}</p>
    `;

    document.body.appendChild(vault.linkPreviewElement);

    const rect = link.getBoundingClientRect();
    const previewRect = vault.linkPreviewElement.getBoundingClientRect();

    let top = rect.bottom + window.scrollY + 5;
    let left = rect.left + window.scrollX;

    if (top + previewRect.height > window.innerHeight + window.scrollY) {
      top = rect.top + window.scrollY - previewRect.height - 5;
    }
    if (left + previewRect.width > window.innerWidth + window.scrollX) {
      left = window.innerWidth + window.scrollX - previewRect.width - 10;
    }

    vault.linkPreviewElement.style.top = `${top}px`;
    vault.linkPreviewElement.style.left = `${left}px`;
    vault.linkPreviewElement.style.opacity = 1;
    vault.linkPreviewElement.style.transform = 'scale(1)';

  }, 500);
}

function hideLinkPreview() {
  if (vault.linkPreviewTimeout) clearTimeout(vault.linkPreviewTimeout);
  if (vault.linkPreviewElement) {
    vault.linkPreviewElement.remove();
    vault.linkPreviewElement = null;
  }
}

function closeGraphDialog() {
  const dialog = document.getElementById("graph-dialog");
  if (dialog) dialog.close();
  if (vault.networkInstance) {
    vault.networkInstance.destroy();
    vault.networkInstance = null;
  }
}

function getGraphPreferenceState() {
  const state = readStoredJSON(GRAPH_PREFS_STORAGE_KEY, {});
  return {
    presets: state.presets && typeof state.presets === 'object' ? state.presets : {},
    currentPreset: String(state.currentPreset || ""),
    filters: state.filters && typeof state.filters === 'object' ? state.filters : {}
  };
}

function saveGraphPreferenceState(partialState = {}) {
  const current = getGraphPreferenceState();
  writeStoredJSON(GRAPH_PREFS_STORAGE_KEY, {
    ...current,
    ...partialState
  });
}

function getDefaultGraphFilters() {
  return {
    section: "",
    collection: "",
    family: "",
    search: "",
    minConnections: 1,
    showOrphans: false,
    showBroken: false,
    showMentions: false,
    showSolvents: false,
    showFormulas: false
  };
}

function applyGraphFiltersToUI(filters = {}) {
  const effective = { ...getDefaultGraphFilters(), ...(filters || {}) };
  const sectionSelect = document.getElementById('graph-filter-section');
  const collectionSelect = document.getElementById('graph-filter-collection');
  const familySelect = document.getElementById('graph-filter-family');
  const searchInput = document.getElementById('graph-search');
  const minConnections = document.getElementById('graph-min-connections');
  const minConnectionsValue = document.getElementById('graph-min-connections-value');
  const showOrphans = document.getElementById('graph-show-orphans');
  const showBroken = document.getElementById('graph-show-broken');
  const showMentions = document.getElementById('graph-show-mentions');
  const showSolvents = document.getElementById('graph-show-solvents');
  const showFormulas = document.getElementById('graph-show-formulas');

  if (sectionSelect) sectionSelect.value = effective.section;
  if (collectionSelect) collectionSelect.value = effective.collection;
  if (familySelect) familySelect.value = effective.family;
  if (searchInput) searchInput.value = effective.search;
  if (minConnections) minConnections.value = String(effective.minConnections);
  if (minConnectionsValue) minConnectionsValue.textContent = String(effective.minConnections);
  if (showOrphans) showOrphans.checked = effective.showOrphans;
  if (showBroken) showBroken.checked = effective.showBroken;
  if (showMentions) showMentions.checked = effective.showMentions;
  if (showSolvents) showSolvents.checked = effective.showSolvents;
  if (showFormulas) showFormulas.checked = effective.showFormulas;
}

function populateGraphPresetSelect() {
  const select = document.getElementById('graph-preset-select');
  if (!select) return;

  const graphState = getGraphPreferenceState();
  const entries = Object.entries(graphState.presets)
    .sort((a, b) => String(a[0]).localeCompare(String(b[0]), 'pt-BR'));

  select.innerHTML = [
    '<option value="">Sem preset</option>',
    ...entries.map(([name]) => `<option value="${sanitizeHTML(name)}">${sanitizeHTML(name)}</option>`)
  ].join('');

  if (graphState.currentPreset && graphState.presets[graphState.currentPreset]) {
    select.value = graphState.currentPreset;
  } else {
    select.value = '';
  }
}

async function handleGraphPresetSave() {
  const currentFilters = getCurrentGraphFilters();
  const suggestedName = document.getElementById('graph-preset-select')?.value || '';
  const presetName = await showPromptDialog({
    title: 'Salvar preset do grafo',
    message: 'Dê um nome para guardar os filtros atuais.',
    placeholder: 'Ex: Matérias conectadas',
    confirmText: 'Salvar',
    defaultValue: suggestedName
  });

  const normalizedName = String(presetName || '').trim();
  if (!normalizedName) return;

  const graphState = getGraphPreferenceState();
  graphState.presets[normalizedName] = currentFilters;
  graphState.currentPreset = normalizedName;
  graphState.filters = currentFilters;
  writeStoredJSON(GRAPH_PREFS_STORAGE_KEY, graphState);
  populateGraphPresetSelect();
  const select = document.getElementById('graph-preset-select');
  if (select) select.value = normalizedName;
  showMessage(`Preset "${normalizedName}" salvo.`);
}

async function handleGraphPresetDelete() {
  const select = document.getElementById('graph-preset-select');
  const presetName = String(select?.value || '').trim();
  if (!presetName) {
    showMessage('Selecione um preset para excluir.', 'error');
    return;
  }

  const confirmed = await showConfirmDialog({
    title: 'Excluir preset?',
    message: `O preset "${presetName}" será removido.`,
    confirmText: 'Excluir'
  });
  if (!confirmed) return;

  const graphState = getGraphPreferenceState();
  delete graphState.presets[presetName];
  graphState.currentPreset = '';
  writeStoredJSON(GRAPH_PREFS_STORAGE_KEY, graphState);
  populateGraphPresetSelect();
  showMessage(`Preset "${presetName}" removido.`);
}

function handleGraphPresetChange() {
  const select = document.getElementById('graph-preset-select');
  const presetName = String(select?.value || '').trim();
  const graphState = getGraphPreferenceState();
  const filters = presetName && graphState.presets[presetName]
    ? graphState.presets[presetName]
    : (graphState.filters || getDefaultGraphFilters());

  graphState.currentPreset = presetName;
  writeStoredJSON(GRAPH_PREFS_STORAGE_KEY, graphState);
  applyGraphFiltersToUI(filters);
  initializeGraphNetwork();
}

function graphZoomFit() {
  if (vault.networkInstance) {
    vault.networkInstance.fit();
  }
}

function graphPhysicsToggle() {
  vault.graphPhysicsEnabled = !vault.graphPhysicsEnabled;
  const button = document.getElementById('graph-physics-toggle');
  if (button) {
    button.classList.toggle('active', vault.graphPhysicsEnabled);
    button.title = vault.graphPhysicsEnabled ? 'Desativar física' : 'Ativar física';
  }
  if (vault.networkInstance) {
    vault.networkInstance.setOptions({ physics: { enabled: vault.graphPhysicsEnabled } });
  }
}

function resetGraphFilters() {
  applyGraphFiltersToUI(getDefaultGraphFilters());
  saveGraphPreferenceState({
    currentPreset: '',
    filters: getDefaultGraphFilters()
  });
  const presetSelect = document.getElementById('graph-preset-select');
  if (presetSelect) presetSelect.value = '';
  initializeGraphNetwork();
}

function getGraphComputedColors() {
  const styles = getComputedStyle(document.documentElement);
  const fallback = (value, alt) => String(value || "").trim() || alt;

  return {
    ink: fallback(styles.getPropertyValue('--ink'), '#1f2522'),
    muted: fallback(styles.getPropertyValue('--muted'), '#68726d'),
    line: fallback(styles.getPropertyValue('--line'), '#d9dfd8'),
    surface: fallback(styles.getPropertyValue('--surface'), '#ffffff'),
    surfaceStrong: fallback(styles.getPropertyValue('--surface-strong'), '#f5f2ed'),
    sage: fallback(styles.getPropertyValue('--sage'), '#2f6f5e'),
    copper: fallback(styles.getPropertyValue('--copper'), '#9b5e34'),
    clay: fallback(styles.getPropertyValue('--clay'), '#b34b3d'),
    blue: fallback(styles.getPropertyValue('--blue'), '#326d8c'),
    amber: fallback(styles.getPropertyValue('--amber'), '#d4a76a')
  };
}

function getCurrentGraphFilters() {
  return {
    section: document.getElementById('graph-filter-section')?.value || "",
    collection: document.getElementById('graph-filter-collection')?.value || "",
    family: document.getElementById('graph-filter-family')?.value || "",
    search: normalizeText(document.getElementById('graph-search')?.value || ""),
    minConnections: parseInt(document.getElementById('graph-min-connections')?.value, 10) || 0,
    showBroken: document.getElementById('graph-show-broken')?.checked !== false,
    showOrphans: document.getElementById('graph-show-orphans')?.checked !== false,
    showMentions: document.getElementById('graph-show-mentions')?.checked !== false,
    showSolvents: document.getElementById('graph-show-solvents')?.checked !== false,
    showFormulas: document.getElementById('graph-show-formulas')?.checked !== false
  };
}

function persistCurrentGraphFilters() {
  const presetSelect = document.getElementById('graph-preset-select');
  saveGraphPreferenceState({
    currentPreset: String(presetSelect?.value || ''),
    filters: getCurrentGraphFilters()
  });
}

function getGraphEdgePriority(edge) {
  if (edge.type === 'broken') return 5;
  if (edge.relationGroup === 'general') return 4;
  if (edge.relationGroup === 'formula') return 3;
  if (edge.relationGroup === 'solvent') return 2;
  if (edge.type === 'mention') return 1;
  return 0;
}

function shouldUseGraphOverviewMode(filters, recordCount) {
  const hasFocusedFilters = Boolean(filters.section || filters.collection || filters.family || String(filters.search || "").trim());
  return !hasFocusedFilters && recordCount >= 50;
}

function thinGraphEdgesForOverview(edgeItems, recordCount, filters) {
  if (!shouldUseGraphOverviewMode(filters, recordCount) || edgeItems.length <= 260) {
    return { edges: edgeItems, simplified: false };
  }

  const maxEdgesPerNode = recordCount > 100 ? 4 : 5;
  const maxEdgesTotal = recordCount > 100 ? 220 : 280;
  const usage = new Map();
  const selected = [];

  const sortedEdges = edgeItems
    .slice()
    .sort((a, b) => {
      const priorityDiff = getGraphEdgePriority(b) - getGraphEdgePriority(a);
      if (priorityDiff !== 0) return priorityDiff;
      return String(a.id || "").localeCompare(String(b.id || ""), 'pt-BR');
    });

  sortedEdges.forEach(edge => {
    if (selected.length >= maxEdgesTotal) return;
    const fromCount = usage.get(edge.from) || 0;
    const toCount = usage.get(edge.to) || 0;

    if (fromCount >= maxEdgesPerNode || toCount >= maxEdgesPerNode) {
      return;
    }

    selected.push(edge);
    usage.set(edge.from, fromCount + 1);
    usage.set(edge.to, toCount + 1);
  });

  return {
    edges: selected.length > 0 ? selected : edgeItems,
    simplified: selected.length > 0 && selected.length < edgeItems.length
  };
}

function renderGraphOverviewPanel() {
  const panel = document.getElementById('graph-side-panel');
  const graphData = vault.graphData;
  if (!panel || !graphData) return;

  const stats = graphData.stats || {};
  const filters = graphData.filters || {};

  panel.innerHTML = `
    <section class="graph-panel-section">
      <h3>Visão do Grafo</h3>
      <p>${sanitizeHTML(stats.nodes || 0)} nó(s), ${sanitizeHTML(stats.edges || 0)} aresta(s), ${sanitizeHTML(stats.mentions || 0)} menção(ões), ${sanitizeHTML(stats.solvents || 0)} ligação(ões) de solvente e ${sanitizeHTML(stats.formulas || 0)} de fórmula visíveis nesta visão.</p>
      ${graphData.simplified ? '<p class="muted">Modo visão geral ativo: o grafo foi simplificado para reduzir poluição visual.</p>' : ''}
    </section>

    <section class="graph-panel-section">
      <h4>Filtros ativos</h4>
      <div class="graph-stat-grid">
        <div><span>Seção</span><strong>${sanitizeHTML(filters.section || 'Todas')}</strong></div>
        <div><span>Coleção</span><strong>${sanitizeHTML(filters.collection || 'Todas')}</strong></div>
        <div><span>Família</span><strong>${sanitizeHTML(filters.family || 'Todas')}</strong></div>
        <div><span>Busca</span><strong>${sanitizeHTML((filters.search || '').trim() || 'Nenhuma')}</strong></div>
        <div><span>Solventes</span><strong>${filters.showSolvents ? 'Ativo' : 'Oculto'}</strong></div>
        <div><span>Fórmulas</span><strong>${filters.showFormulas ? 'Ativo' : 'Oculto'}</strong></div>
      </div>
    </section>

    <section class="graph-panel-section">
      <h4>Ações</h4>
      <div class="graph-panel-actions">
        <button class="secondary-button" type="button" id="graph-panel-fit-btn">Ajustar grafo</button>
        <button class="secondary-button" type="button" id="graph-panel-reset-btn">Limpar filtros</button>
      </div>
    </section>
  `;

  document.getElementById('graph-panel-fit-btn')?.addEventListener('click', graphZoomFit);
  document.getElementById('graph-panel-reset-btn')?.addEventListener('click', resetGraphFilters);
}

function renderGraphRecordButtons(items, title) {
  if (!items || items.length === 0) return "";

  return `
    <section class="graph-panel-section">
      <h4>${sanitizeHTML(title)}</h4>
      <div class="graph-panel-list">
        ${items.map(item => `
          <button class="graph-panel-link" type="button" data-open-record-section="${sanitizeHTML(item.section)}" data-open-record-id="${sanitizeHTML(item.id)}">
            <strong>${sanitizeHTML(item.title)}</strong>
            <span>${sanitizeHTML(getSectionDef(item.section)?.singular || item.section)}</span>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderGraphNodePanel(nodeId) {
  const panel = document.getElementById('graph-side-panel');
  const graphData = vault.graphData;
  if (!panel || !graphData) return;

  const record = graphData.index?.byKey(nodeId);
  const node = graphData.nodes?.get(nodeId);

  if (!record && !node) {
    renderGraphOverviewPanel();
    return;
  }

  if (String(nodeId).startsWith('missing:') && node?.missingTitle) {
    const brokenSources = (graphData.brokenByMissingId?.get(nodeId) || []).map(item => item.source);

    panel.innerHTML = `
      <section class="graph-panel-section">
        <h3>${sanitizeHTML(node.missingTitle)}</h3>
        <p>Esta nota ainda não existe no cofre. Ela aparece nas ligações quebradas da visão atual.</p>
      </section>
      <section class="graph-panel-section">
        <h4>Ações</h4>
        <div class="graph-panel-actions">
          <button class="primary-button" type="button" data-graph-create-title="${sanitizeHTML(node.missingTitle)}">Criar ficha</button>
        </div>
      </section>
      ${renderGraphRecordButtons(brokenSources, 'Referenciada por')}
    `;
    return;
  }

  if (!record) {
    renderGraphOverviewPanel();
    return;
  }

  const outgoing = record.outgoing.map(item => item.record);
  const incoming = record.incoming.map(item => item.record);
  const mentions = record.mentions.map(item => item.record);
  const mentionedBy = record.mentionedBy.map(item => item.record);
  const brokenLinks = record.broken || [];
  const externalLinks = record.external || [];
  const excerpt = getRecordPrimaryText(record) || getRecordTextValues(record, { includeIdentity: false }).join(" ");

  panel.innerHTML = `
    <section class="graph-panel-section">
      <h3>${sanitizeHTML(record.title)}</h3>
      <p>${sanitizeHTML(getSectionDef(record.section)?.singular || record.section)}${record.codigo ? ` | ${sanitizeHTML(record.codigo)}` : ''}</p>
      ${excerpt ? `<p>${sanitizeHTML(String(stripWikiLinks(excerpt)).replace(/\s+/g, ' ').trim().slice(0, 220))}${String(excerpt).length > 220 ? '...' : ''}</p>` : ''}
    </section>

    <section class="graph-panel-section">
      <h4>Resumo</h4>
      <div class="graph-stat-grid">
        <div><span>Conexões</span><strong>${sanitizeHTML(record.connections)}</strong></div>
        <div><span>Backlinks</span><strong>${sanitizeHTML(incoming.length)}</strong></div>
        <div><span>Saídas</span><strong>${sanitizeHTML(outgoing.length)}</strong></div>
        <div><span>Menções</span><strong>${sanitizeHTML(record.mentions.length + record.mentionedBy.length)}</strong></div>
      </div>
    </section>

    <section class="graph-panel-section">
      <h4>Ações</h4>
      <div class="graph-panel-actions">
        <button class="primary-button" type="button" data-open-record-section="${sanitizeHTML(record.section)}" data-open-record-id="${sanitizeHTML(record.id)}">Abrir ficha</button>
        <button class="secondary-button" type="button" data-graph-focus-node="${sanitizeHTML(nodeId)}">Focar no grafo</button>
      </div>
    </section>

    ${renderGraphRecordButtons(outgoing, 'Ligações desta ficha')}
    ${renderGraphRecordButtons(incoming, 'Backlinks')}
    ${renderGraphRecordButtons(mentions, 'Menções feitas aqui')}
    ${renderGraphRecordButtons(mentionedBy, 'Menções recebidas')}
    ${brokenLinks.length ? `
      <section class="graph-panel-section">
        <h4>Ligações quebradas</h4>
        <div class="graph-panel-list">
          ${brokenLinks.map(item => `
            <button class="graph-panel-link broken" type="button" data-graph-create-title="${sanitizeHTML(item.title)}">
              <strong>${sanitizeHTML(item.title)}</strong>
              <span>Criar ficha ausente</span>
            </button>
          `).join("")}
        </div>
      </section>
    ` : ''}
    ${externalLinks.length ? `
      <section class="graph-panel-section">
        <h4>Ligações externas</h4>
        <div class="graph-panel-list">
          ${externalLinks.map(url => `
            <button class="graph-panel-link" type="button" data-open-external-url="${sanitizeHTML(url)}">
              <strong>${sanitizeHTML(url.length > 42 ? url.slice(0, 39) + '...' : url)}</strong>
              <span>Abrir em nova aba</span>
            </button>
          `).join("")}
        </div>
      </section>
    ` : ''}
  `;

  panel.querySelector('[data-graph-focus-node]')?.addEventListener('click', () => focusGraphNode(nodeId));
}

function renderGraphEdgePanel(edgeId) {
  const panel = document.getElementById('graph-side-panel');
  const graphData = vault.graphData;
  if (!panel || !graphData) return;

  const edge = graphData.edges?.get(edgeId);
  if (!edge) {
    renderGraphOverviewPanel();
    return;
  }

  const fromNode = graphData.nodes?.get(edge.from);
  const toNode = graphData.nodes?.get(edge.to);
  const typeLabel = edge.type === 'mention'
    ? 'Menção textual'
    : edge.type === 'broken'
      ? 'Ligação quebrada'
      : edge.relationGroup === 'solvent'
        ? 'Ligação de solvente'
        : edge.relationGroup === 'formula'
          ? 'Ligação de fórmula'
          : 'Ligação';

  panel.innerHTML = `
    <section class="graph-panel-section">
      <h3>${sanitizeHTML(typeLabel)}</h3>
      <p>${sanitizeHTML(edge.title || 'Conexão sem descrição adicional.')}</p>
    </section>

    <section class="graph-panel-section">
      <h4>Origem e destino</h4>
      <div class="graph-panel-list">
        ${fromNode ? `
          <button class="graph-panel-link" type="button" data-graph-focus-node="${sanitizeHTML(String(edge.from))}">
            <strong>${sanitizeHTML(fromNode.label || edge.from)}</strong>
            <span>Origem</span>
          </button>
        ` : ''}
        ${toNode ? `
          <button class="graph-panel-link ${String(edge.to).startsWith('missing:') ? 'broken' : ''}" type="button" data-graph-focus-node="${sanitizeHTML(String(edge.to))}">
            <strong>${sanitizeHTML(toNode.label || edge.to)}</strong>
            <span>Destino</span>
          </button>
        ` : ''}
      </div>
    </section>
  `;

  panel.querySelectorAll('[data-graph-focus-node]').forEach(button => {
    button.addEventListener('click', () => focusGraphNode(button.dataset.graphFocusNode));
  });
}

function focusGraphNode(nodeId) {
  if (!vault.networkInstance || !vault.graphData?.nodes?.get(nodeId)) return;

  vault.selectedNode = nodeId;
  vault.networkInstance.selectNodes([nodeId]);
  vault.networkInstance.focus(nodeId, {
    scale: 1.1,
    animation: {
      duration: 450,
      easingFunction: 'easeInOutQuad'
    }
  });
  renderGraphNodePanel(nodeId);
}

function exportGraphAsJson() {
  if (!vault.graphData) return;

  const payload = {
    exportedAt: new Date().toISOString(),
    filters: vault.graphData.filters,
    stats: vault.graphData.stats,
    nodes: vault.graphData.nodes.get(),
    edges: vault.graphData.edges.get()
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = buildExportFilename('grafo', 'json');
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
  showMessage('Grafo exportado em JSON.');
}

function exportGraphAsSvg() {
  const container = document.getElementById('graph-network');
  if (!container) return;

  const svg = container.querySelector('svg');
  if (!svg) {
    showMessage('N?o foi poss?vel exportar o SVG do grafo.', 'error');
    return;
  }

  const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = buildExportFilename('grafo', 'svg');
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
  showMessage('Grafo exportado em SVG.');
}

function exportGraphAsImage() {
  const container = document.getElementById('graph-network');
  if (!container) return;

  const canvas = container.querySelector('canvas');
  if (!canvas) {
    showMessage('Não foi possível exportar a imagem do grafo.', 'error');
    return;
  }

  const link = document.createElement('a');
  link.href = canvas.toDataURL('image/png');
  link.download = buildExportFilename('grafo', 'png');
  link.click();
  showMessage('Grafo exportado em PNG.');
}

function initializeGraphNetwork() {
  const container = document.getElementById('graph-network');
  if (!container) return;

  const index = buildConnectionIndex();
  const filters = getCurrentGraphFilters();
  const palette = getGraphComputedColors();

  const visibleRecords = index.records.filter(record => graphRecordMatchesFilters(record, filters, index));
  const visibleRecordKeys = new Set(visibleRecords.map(record => record.key));
  const nodeItems = visibleRecords.map(record => ({
    id: record.key,
    label: record.title,
    group: record.section,
    value: Math.max(record.connections, 1),
    title: `${record.title}\nSeção: ${getSectionDef(record.section)?.singular || record.section}\nConexões: ${record.connections}`,
    section: record.section,
    recordId: record.id
  }));

  const edgeItems = index.edges
    .filter(edge => {
      if (!visibleRecordKeys.has(edge.from) || !visibleRecordKeys.has(edge.to)) return false;
      if (edge.type === 'mention' && !filters.showMentions) return false;
      if (edge.relationGroup === 'solvent' && !filters.showSolvents) return false;
      if (edge.relationGroup === 'formula' && !filters.showFormulas) return false;
      return true;
    })
    .map(edge => ({
      ...edge,
      id: `${edge.type}:${edge.from}->${edge.to}`,
      arrows: { to: { enabled: true, scaleFactor: 0.5 } },
      width: edge.type === 'mention' ? 1.2 : 1.8,
      dashes: edge.type === 'mention',
      color: edge.type === 'mention'
        ? { color: palette.amber, highlight: palette.copper, hover: palette.copper }
        : { color: palette.line, highlight: palette.sage, hover: palette.sage }
    }));

  const brokenByMissingId = new Map();
  const visibleNodeIds = new Set(nodeItems.map(node => node.id));

  if (filters.showBroken) {
    visibleRecords.forEach(record => {
      record.broken.forEach(link => {
        const missingId = `missing:${normalizeTitle(link.title)}`;

        if (!brokenByMissingId.has(missingId)) {
          brokenByMissingId.set(missingId, []);
        }
        brokenByMissingId.get(missingId).push(link);

        if (!visibleNodeIds.has(missingId)) {
          nodeItems.push({
            id: missingId,
            label: link.title,
            title: `Ligação quebrada: ${link.title}`,
            shape: 'box',
            color: {
              background: `${palette.clay}18`,
              border: palette.clay,
              highlight: { background: `${palette.clay}22`, border: palette.clay },
              hover: { background: `${palette.clay}20`, border: palette.clay }
            },
            font: { color: palette.clay },
            missingTitle: link.title,
            value: 1
          });
          visibleNodeIds.add(missingId);
        }

        edgeItems.push({
          id: `broken:${record.key}->${missingId}`,
          from: record.key,
          to: missingId,
          type: 'broken',
          title: `Falta criar: ${link.title}`,
          dashes: true,
          width: 1.4,
          color: { color: palette.clay, highlight: palette.clay, hover: palette.clay },
          arrows: { to: { enabled: true, scaleFactor: 0.45 } }
        });
      });
    });
  }

  const connectedNodeIds = new Set(edgeItems.flatMap(edge => [edge.from, edge.to]));
  const finalNodeItems = filters.showOrphans
    ? nodeItems
    : nodeItems.filter(node => String(node.id).startsWith('missing:') || connectedNodeIds.has(node.id));
  const finalNodeIds = new Set(finalNodeItems.map(node => node.id));
  const finalEdgeItems = edgeItems.filter(edge => finalNodeIds.has(edge.from) && finalNodeIds.has(edge.to));

  const nodes = new vis.DataSet(finalNodeItems);
  const edges = new vis.DataSet(finalEdgeItems);

  vault.graphData = {
    nodes,
    edges,
    index,
    filters,
    brokenByMissingId,
    stats: {
      nodes: finalNodeItems.length,
      edges: finalEdgeItems.length,
      mentions: finalEdgeItems.filter(edge => edge.type === 'mention').length,
      solvents: finalEdgeItems.filter(edge => edge.relationGroup === 'solvent').length,
      formulas: finalEdgeItems.filter(edge => edge.relationGroup === 'formula').length,
      broken: finalEdgeItems.filter(edge => edge.type === 'broken').length,
      records: finalNodeItems.filter(node => !String(node.id).startsWith('missing:')).length
    }
  };

  if (vault.networkInstance) {
    vault.networkInstance.destroy();
    vault.networkInstance = null;
  }

  if (finalNodeItems.length === 0) {
    container.innerHTML = `
      <div class="empty-state graph-empty-state">
        <p>Nenhuma ficha corresponde aos filtros atuais do grafo.</p>
      </div>
    `;
    vault.selectedNode = null;
    renderGraphOverviewPanel();
    persistCurrentGraphFilters();
    return;
  }

  container.innerHTML = '';

  const options = {
    autoResize: true,
    nodes: {
      shape: 'dot',
      size: 16,
      borderWidth: 2,
      borderWidthSelected: 3,
      scaling: {
        min: 14,
        max: 34
      },
      font: {
        size: 14,
        color: palette.ink,
        face: 'inherit'
      },
      color: {
        border: palette.sage,
        background: palette.surfaceStrong,
        highlight: {
          border: palette.sage,
          background: palette.surface
        },
        hover: {
          border: palette.sage,
          background: palette.surface
        }
      }
    },
    edges: {
      width: 1.3,
      smooth: {
        type: 'dynamic'
      },
      selectionWidth: 2.4,
      color: {
        color: palette.line,
        highlight: palette.sage,
        hover: palette.sage,
        inherit: false
      },
      arrows: {
        to: { enabled: true, scaleFactor: 0.5 }
      }
    },
    physics: {
      enabled: vault.graphPhysicsEnabled,
      solver: 'forceAtlas2Based',
      forceAtlas2Based: {
        gravitationalConstant: -52,
        centralGravity: 0.01,
        springLength: 108,
        springConstant: 0.08,
        avoidOverlap: 0.55
      },
      stabilization: {
        iterations: 180,
        fit: true
      }
    },
    interaction: {
      hover: true,
      navigationButtons: false,
      tooltipDelay: 180
    },
    groups: Object.fromEntries(
      SECTION_DEFS
        .filter(def => isContentSection(def.key))
        .map(def => {
          const color = getColorForSection(def.key);
          return [def.key, {
            color: {
              border: color,
              background: `${color}20`,
              highlight: { border: color, background: `${color}2b` },
              hover: { border: color, background: `${color}24` }
            }
          }];
        })
    )
  };

  vault.networkInstance = new vis.Network(container, vault.graphData, options);
  renderGraphOverviewPanel();

  vault.networkInstance.once('stabilizationIterationsDone', () => {
    vault.networkInstance?.fit({
      animation: {
        duration: 350,
        easingFunction: 'easeInOutQuad'
      }
    });
  });

  vault.networkInstance.on('click', params => {
    if (params.nodes.length > 0) {
      const nodeId = params.nodes[0];
      vault.selectedNode = nodeId;
      renderGraphNodePanel(nodeId);
      return;
    }

    if (params.edges.length > 0) {
      renderGraphEdgePanel(params.edges[0]);
      return;
    }

    vault.selectedNode = null;
    renderGraphOverviewPanel();
  });

  vault.networkInstance.on('doubleClick', async params => {
    if (params.nodes.length === 0) return;

    const nodeId = params.nodes[0];
    const node = nodes.get(nodeId);

    if (String(nodeId).startsWith('missing:') && node?.missingTitle) {
      await openMissingLinkCreator(node.missingTitle);
      return;
    }

    const record = index.byKey(nodeId);
    if (record) {
      closeGraphDialog();
      openEditor(record.section, record.id);
    }
  });
  persistCurrentGraphFilters();
}
function graphRecordMatchesFilters(record, filters, index) {
  if (filters.section && record.section !== filters.section) return false;
  if (filters.minConnections > 0 && record.connections < filters.minConnections) return false;

  if (filters.search) {
    const haystack = getRecordSearchText(record);
    if (!haystack.includes(filters.search)) {
      return false;
    }
  }

  if (filters.collection && record.section === 'perfumes' && record.colecao !== filters.collection) {
    return false;
  }

  if (filters.family && record.section === 'materias' && record.familiaPrincipal !== filters.family) {
    return false;
  }

  if (!filters.showOrphans && record.connections === 0) {
    return false;
  }

  return true;
}

function handleSearch(event) {
  const query = normalizeText(event.target.value);
  const resultsContainer = document.getElementById('search-results');
  if (!resultsContainer) return;

  if (query.length < 2) {
    resultsContainer.innerHTML = '';
    resultsContainer.classList.remove('visible');
    return;
  }

  const allRecords = getAllVaultRecords();
  const results = allRecords
    .map(record => {
      const searchText = getRecordSearchText(record);
      const titleIndex = normalizeText(record.title).indexOf(query);
      const textIndex = searchText.indexOf(query);
      let score = 0;
      if (titleIndex > -1) score += 10;
      if (textIndex > -1) score += 1;
      if (titleIndex === 0) score += 5;
      return { record, score };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);

  renderSearchResults(results, resultsContainer);
}

function handleSearchKeydown(event) {
  const resultsContainer = document.getElementById('search-results');
  if (!resultsContainer) return;
  const items = getSearchResultItems();
  const activeIndex = items.findIndex(item => item.classList.contains('active'));

  if (event.key === 'Enter') {
    const targetResult = items[activeIndex >= 0 ? activeIndex : 0];
    if (targetResult) {
      event.preventDefault();
      openSearchResult(targetResult.dataset.section, targetResult.dataset.id);
    }
  }

  if (event.key === 'ArrowDown') {
    if (items.length > 0) {
      event.preventDefault();
      setActiveSearchResult(activeIndex >= 0 ? activeIndex + 1 : 0);
    }
  }

  if (event.key === 'ArrowUp') {
    if (items.length > 0) {
      event.preventDefault();
      setActiveSearchResult(activeIndex >= 0 ? activeIndex - 1 : items.length - 1);
    }
  }

  if (event.key === 'Escape') {
    event.currentTarget.value = '';
    resultsContainer.innerHTML = '';
    resultsContainer.classList.remove('visible');
  }
}

function getSearchResultSnippet(record, query) {
  const primaryText = stripWikiLinks(getRecordPrimaryText(record) || getRecordTextValues(record, { includeIdentity: false }).join(' '));
  const collapsedText = primaryText.replace(/\s+/g, ' ').trim();
  if (!collapsedText) return '';

  const normalizedQuery = normalizeText(query).trim();
  if (!normalizedQuery) return collapsedText.slice(0, 140);

  const excerptSource = normalizeText(collapsedText);
  const matchIndex = excerptSource.indexOf(normalizedQuery);

  if (matchIndex === -1) {
    return collapsedText.slice(0, 140);
  }

  const start = Math.max(0, matchIndex - 52);
  const end = Math.min(collapsedText.length, matchIndex + normalizedQuery.length + 76);

  return `${start > 0 ? '...' : ''}${collapsedText.slice(start, end).trim()}${end < collapsedText.length ? '...' : ''}`;
}

function openSearchResult(section, id) {
  if (!section || !id) return;

  openEditor(section, id);

  const input = document.getElementById('search-input');
  const container = document.getElementById('search-results');

  if (input) input.value = '';
  if (container) {
    container.innerHTML = '';
    container.classList.remove('visible');
  }
}

function renderSearchResults(results, container) {
  if (results.length === 0) {
    container.innerHTML = '<p class="muted">Nenhum resultado encontrado.</p>';
    container.classList.add('visible');
    return;
  }

  const input = document.getElementById('search-input');
  const rawQuery = input?.value || '';

  container.innerHTML = `
    <div class="search-results-header">
      <strong>${results.length} resultado(s)</strong>
      <span>Enter abre o primeiro</span>
    </div>
    ${results.map(({ record }) => {
      const sectionLabel = getSectionDef(record.section)?.singular || record.section;
      const meta = [sectionLabel, record.codigo || record.codigoTeste || 'sem código']
        .filter(Boolean)
        .join(' | ');
      const snippet = getSearchResultSnippet(record, rawQuery);

      return `
        <button class="search-result-item" type="button" data-section="${record.section}" data-id="${record.id}">
          <span class="search-result-copy">
            <strong>${sanitizeHTML(record.title)}</strong>
            <small>${sanitizeHTML(meta)}</small>
            ${snippet ? `<span class="search-result-snippet">${sanitizeHTML(snippet)}</span>` : ''}
          </span>
          <span class="search-result-arrow">Abrir</span>
        </button>
      `;
    }).join('')}
  `;

  container.querySelectorAll('.search-result-item').forEach(item => {
    item.addEventListener('click', () => openSearchResult(item.dataset.section, item.dataset.id));
    item.addEventListener('mouseenter', () => {
      const items = getSearchResultItems();
      setActiveSearchResult(items.indexOf(item));
    });
    item.addEventListener('keydown', event => {
      const items = getSearchResultItems();
      const currentIndex = items.indexOf(item);

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveSearchResult(currentIndex + 1);
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveSearchResult(currentIndex - 1);
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        const input = document.getElementById('search-input');
        container.innerHTML = '';
        container.classList.remove('visible');
        input?.focus();
      }
    });
  });

  container.classList.add('visible');
  setActiveSearchResult(0);
}

function formatGraphLabel(value, fallback = "") {
  return repairMojibakeText(value || fallback);
}

function handleNavigation(event) {
  const section = event.currentTarget.dataset.section;
  showSection(section);
}

const EXPORT_PRESETS = [
  {
    id: 'full',
    title: 'Backup completo',
    description: 'Exporta todo o cofre com dados, visual e configurações.',
    filePrefix: 'aruma-vault-backup',
    sections: null
  },
  {
    id: 'recipes',
    title: 'Receitas',
    description: 'Exporta acordes, assinaturas, fragrâncias e produtos em formato de receita.',
    filePrefix: 'aruma-vault-receitas',
    sections: ['acordes', 'assinaturas', 'perfumes', 'produtos']
  },
  {
    id: 'tinctures',
    title: 'Tinturas',
    description: 'Exporta somente as tinturas e seus registros de maceração.',
    filePrefix: 'aruma-vault-tinturas',
    sections: ['tinturas']
  },
  {
    id: 'fragrances',
    title: 'Fragrâncias / Perfumes',
    description: 'Exporta a seção de fragrâncias, que concentra seus perfumes.',
    filePrefix: 'aruma-vault-fragrancias',
    sections: ['perfumes']
  },
  {
    id: 'products',
    title: 'Produtos',
    description: 'Exporta somente a seção de produtos finalizados e linhas comerciais.',
    filePrefix: 'aruma-vault-produtos',
    sections: ['produtos']
  }
];

const EXPORT_PRESET_MAP = new Map(EXPORT_PRESETS.map(preset => [preset.id, preset]));

function createVaultPayload() {
  return {
    schemaVersion: VAULT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: vault.data,
    brandSettings: vault.brandSettings,
    viewSettings: vault.viewSettings
  };
}

function createScopedExportPayload(presetId = 'full') {
  const preset = EXPORT_PRESET_MAP.get(presetId) || EXPORT_PRESETS[0];

  if (!preset || !preset.sections) {
    return createVaultPayload();
  }

  const data = {};
  preset.sections.forEach(section => {
    data[section] = Array.isArray(vault.data[section]) ? vault.data[section] : [];
  });

  return {
    schemaVersion: VAULT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    exportPreset: preset.id,
    exportLabel: preset.title,
    includedSections: preset.sections,
    recordCount: preset.sections.reduce((sum, section) => sum + ((data[section] || []).length), 0),
    data,
    brandSettings: vault.brandSettings,
    viewSettings: vault.viewSettings
  };
}

function downloadJsonFile(payload, filePrefix) {
  const dataStr = JSON.stringify(payload, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = buildExportFilename(filePrefix, 'json');
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

function createEmptyVaultData() {
  const data = {};
  SECTION_DEFS.forEach(def => {
    if (def.fields && def.fields.length > 0) {
      data[def.key] = [];
    }
  });
  ensureDefaultSettings(data);
  return data;
}

function normalizeRecordForStorage(record, section) {
  if (!record || typeof record !== "object") return null;

  const normalized = { ...record };
  normalized.id = String(normalized.id || generateId());
  normalized.title = String(normalized.title || normalized.nome || normalized.codigo || "Sem t?tulo").trim();
  normalized.createdAt = normalized.createdAt || normalized.modifiedAt || new Date().toISOString();
  normalized.modifiedAt = normalized.modifiedAt || normalized.createdAt;
  normalized.history = Array.isArray(normalized.history) ? normalized.history : [];
  if (section && !normalized.section) normalized.section = section;
  return normalized;
}

function normalizeDataCollections(data) {
  const base = createEmptyVaultData();
  if (!data || typeof data !== "object" || Array.isArray(data)) return base;

  Object.entries(data).forEach(([section, records]) => {
    if (Array.isArray(records)) {
      base[section] = records
        .map(record => normalizeRecordForStorage(record, section))
        .filter(Boolean);
    } else if (section === "olfactoryFamilies" && Array.isArray(data.olfactoryFamilies)) {
      base[section] = data.olfactoryFamilies;
    }
  });

  ensureDefaultSettings(base);
  return base;
}

function normalizeBrandSettings(settings) {
  return settings && typeof settings === "object" && !Array.isArray(settings)
    ? { ...settings }
    : {};
}

function normalizeViewSettings(viewSettings) {
  if (!viewSettings || typeof viewSettings !== "object" || Array.isArray(viewSettings)) {
    return {};
  }

  return Object.fromEntries(
    Object.entries(viewSettings).map(([section, values]) => [
      section,
      {
        ...DEFAULT_VIEW_SETTINGS,
        ...(values && typeof values === "object" && !Array.isArray(values) ? values : {})
      }
    ])
  );
}

function mergeImportedRecords(existingRecords, incomingRecords, section) {
  const merged = new Map();

  (Array.isArray(existingRecords) ? existingRecords : []).forEach(record => {
    const normalized = normalizeRecordForStorage(record, section);
    if (normalized) merged.set(normalized.id, normalized);
  });

  (Array.isArray(incomingRecords) ? incomingRecords : []).forEach(record => {
    const normalized = normalizeRecordForStorage(record, section);
    if (!normalized) return;

    const current = merged.get(normalized.id);
    merged.set(normalized.id, current ? { ...current, ...normalized } : normalized);
  });

  return Array.from(merged.values());
}

function normalizeVaultPayload(payload) {
  if (payload?.data && typeof payload.data === 'object' && !Array.isArray(payload.data)) {
    return {
      data: normalizeDataCollections(payload.data || {}),
      brandSettings: normalizeBrandSettings(payload.brandSettings),
      viewSettings: normalizeViewSettings(payload.viewSettings)
    };
  }

  if (payload && typeof payload === 'object' && !Array.isArray(payload)) {
    return {
      data: normalizeDataCollections(payload),
      brandSettings: {},
      viewSettings: {}
    };
  }

  throw new Error('Formato de dados inválido.');
}

function getRecipeMetadataFields(section) {
  const fieldsBySection = {
    acordes: ["codigo", "codigoTeste", "status", "intencao", "resultado", "ajustes"],
    assinaturas: ["codigo", "codigoTeste", "fundador", "status", "intencao", "resultado", "ajustes"],
    perfumes: ["codigo", "versao", "lote", "status", "colecao", "concentracao", "base", "maturacao", "fixacao", "projecao", "sillage"],
    produtos: ["codigo", "tipo", "linha", "base", "concentracao", "lotePiloto", "custo", "preco", "embalagem"]
  };

  return fieldsBySection[section] || ["codigo", "status"];
}

function renderRecipeFormulaTable(formula) {
  const metrics = getFormulaMetrics(formula);

  if (metrics.rows.length === 0) {
    return '<p class="recipe-empty">Sem fórmula estruturada.</p>';
  }

  return `
    <table class="recipe-table">
      <thead>
        <tr>
          <th>Material</th>
          <th>Diluição</th>
          <th>Partes</th>
          <th>%</th>
          <th>Função</th>
        </tr>
      </thead>
      <tbody>
        ${metrics.rows.map(item => `
          <tr>
            <td>${sanitizeHTML(getFormulaMaterialDisplayName(item.material) || "Material s/ nome")}</td>
            <td>${sanitizeHTML(item.diluicao || "—")}</td>
            <td>${sanitizeHTML(item.quantidade || item.effectiveParts || "—")}</td>
            <td>${(item.effectivePercent || 0).toFixed(2)}%</td>
            <td>${sanitizeHTML(item.funcao || "—")}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${metrics.usePercentMode ? `<p class="recipe-note ${metrics.isPercentBalanced ? "" : "warn"}">Total da receita: ${metrics.totalPercentual.toFixed(2)}%</p>` : ""}
  `;
}

function renderRecipeRecord(record, section) {
  const sectionDef = getSectionDef(section);
  const metadataFields = getRecipeMetadataFields(section);
  const metadataRows = metadataFields
    .map(key => {
      const field = sectionDef?.fields?.find(item => item.key === key);
      const value = record?.[key];
      if (!value) return "";
      return `<div class="recipe-meta-item"><span>${sanitizeHTML(field?.label || key)}</span><strong>${sanitizeHTML(value)}</strong></div>`;
    })
    .filter(Boolean)
    .join("");

  const textFields = ["briefing", "conceito", "descricao", "resultado", "ajustes", "notas", "textoComercial", "textoPoetico", "ritual"]
    .map(key => {
      const field = sectionDef?.fields?.find(item => item.key === key);
      const value = record?.[key];
      if (!value) return "";
      return `<section class="recipe-copy"><h4>${sanitizeHTML(field?.label || key)}</h4><p>${sanitizeHTML(value).replace(/\n/g, "<br>")}</p></section>`;
    })
    .filter(Boolean)
    .join("");

  return `
    <article class="recipe-card">
      <header class="recipe-header">
        <div>
          <span class="recipe-section">${sanitizeHTML(sectionDef?.title || section)}</span>
          <h2>${sanitizeHTML(record?.title || "Sem título")}</h2>
        </div>
        <div class="recipe-code">${sanitizeHTML(record?.codigo || record?.codigoTeste || "—")}</div>
      </header>
      ${metadataRows ? `<section class="recipe-meta-grid">${metadataRows}</section>` : ""}
      <section class="recipe-formula-block">
        <h3>Receita</h3>
        ${renderRecipeFormulaTable(record?.formula)}
      </section>
      ${textFields}
    </article>
  `;
}

function getRecipeExportBackgroundCSS(settings) {
  const primary = settings.colorPrimary || DEFAULT_BRAND_SETTINGS.colorPrimary;
  const secondary = settings.colorSecondary || DEFAULT_BRAND_SETTINGS.colorSecondary;
  const accent1 = settings.colorAccent1 || DEFAULT_BRAND_SETTINGS.colorAccent1;
  const accent2 = settings.colorAccent2 || DEFAULT_BRAND_SETTINGS.colorAccent2;
  const accent3 = settings.colorAccent3 || DEFAULT_BRAND_SETTINGS.colorAccent3;
  const backgroundStyle = toDataToken(settings.backgroundStyle || DEFAULT_BRAND_SETTINGS.backgroundStyle);

  if (backgroundStyle === "limpo") return "background-image:none;";
  if (backgroundStyle === "grao-editorial") {
    return `background-image:
      linear-gradient(180deg, ${accent3}22, transparent 26%),
      radial-gradient(circle at 20% 10%, ${accent2}18, transparent 24vw),
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23grain)' opacity='0.05'/%3E%3C/svg%3E");`;
  }
  if (backgroundStyle === "grade-tecnica") {
    return `background-image:
      linear-gradient(${accent1}18 1px, transparent 1px),
      linear-gradient(90deg, ${accent1}18 1px, transparent 1px),
      radial-gradient(circle at top right, ${primary}18, transparent 28vw);
      background-size:28px 28px,28px 28px,auto;`;
  }
  if (backgroundStyle === "aura-noturna") {
    return `background-image:
      radial-gradient(circle at 20% 10%, ${accent1}2e, transparent 22vw),
      radial-gradient(circle at 80% 0%, ${accent2}2e, transparent 20vw),
      radial-gradient(circle at 50% 100%, ${primary}24, transparent 28vw),
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140' viewBox='0 0 140 140'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='2'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23noise)' opacity='0.045'/%3E%3C/svg%3E");`;
  }

  return `background-image:
    radial-gradient(circle at top left, ${primary}24, transparent 32vw),
    radial-gradient(circle at bottom right, ${secondary}20, transparent 34vw),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.035'/%3E%3C/svg%3E");`;
}

function buildBrandFontFaceCSS(settings) {
  const makeFace = (family, dataUrl) => {
    if (!dataUrl) return "";
    const safeDataUrl = String(dataUrl).replace(/"/g, "%22");
    return `@font-face{font-family:"${family}";src:url("${safeDataUrl}");font-display:swap;}`;
  };

  return [
    settings.fontUiPreset === "Fonte enviada" ? makeFace("ArumaBrandUi", settings.fontUiFile) : "",
    settings.fontDisplayPreset === "Fonte enviada" ? makeFace("ArumaBrandDisplay", settings.fontDisplayFile) : ""
  ].join("\n");
}

function getRecipeFormulaSummary(formula) {
  const metrics = getFormulaMetrics(formula);
  if (metrics.rows.length === 0) return "Sem receita estruturada";
  const totalLabel = metrics.usePercentMode
    ? `${metrics.totalPercentual.toFixed(2)}%`
    : `${metrics.totalQuantidade.toFixed(2).replace(/\.00$/, "")} partes`;
  return `${metrics.rows.length} material(is) · ${totalLabel}`;
}

function buildExportFilename(prefix, extension = "json") {
  const settings = getEffectiveBrandSettings();
  const brandSlug = String(settings.vaultName || "aruma")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\-_]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
  const date = new Date().toISOString().slice(0, 10);
  return `${brandSlug || "aruma"}-${prefix}-${date}.${extension}`;
}

function renderRecipeExportHeader(settings, title, payload) {
  const totalRecipes = Object.values(payload.data || {})
    .reduce((sum, records) => sum + (Array.isArray(records) ? records.length : 0), 0);

  return `
    <header class="recipe-export-header">
      <div class="recipe-export-brand">
        ${renderBrandMarkHTML(settings, "export")}
        <div>
          <span class="recipe-export-tone">${sanitizeHTML(getBrandToneLabel(settings))}</span>
          <h1>${sanitizeHTML(settings.vaultName)}</h1>
          <p>${sanitizeHTML(settings.vaultSlogan)}</p>
        </div>
      </div>
      <div class="recipe-export-summary">
        <strong>${sanitizeHTML(title)}</strong>
        <span>${sanitizeHTML(totalRecipes)} receita(s)</span>
        <span>Gerado em ${sanitizeHTML(new Date().toLocaleString("pt-BR"))}</span>
      </div>
    </header>
  `;
}

function buildRecipeExportDocument(payload, title = "Receitas do Vault") {
  const settings = getEffectiveBrandSettings(payload.brandSettings || vault.brandSettings || {});
  const uiFont = resolveBrandFontStack(settings, "fontUiPreset", "ui");
  const displayFont = resolveBrandFontStack(settings, "fontDisplayPreset", "display");
  const fontFaces = buildBrandFontFaceCSS(settings);
  const backgroundCSS = getRecipeExportBackgroundCSS(settings);
  const cards = Object.entries(payload.data || {})
    .flatMap(([section, records]) => {
      if (!Array.isArray(records) || records.length === 0 || !sectionSupportsFormula(section)) return [];
      return records.map(record => renderRecipeRecord(record, section));
    })
    .join("");

  return `<!DOCTYPE html>
  <html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <title>${sanitizeHTML(title)}</title>
    <style>
      ${fontFaces}
      body{font-family:${uiFont};margin:32px;background:${settings.colorPaper || "#f7f4ef"};color:#1f2a26;${backgroundCSS}}
      h1,h2,h3,h4,p{margin:0}
      .recipe-page{display:grid;gap:20px}
      .recipe-export-header{display:flex;justify-content:space-between;gap:24px;align-items:flex-start;padding:24px;border-radius:24px;background:${settings.colorSurface || "#fff"};border:1px solid ${settings.colorPrimary || "#2f6f5e"}33;box-shadow:0 18px 36px rgba(0,0,0,.06)}
      .recipe-export-brand{display:flex;gap:16px;align-items:center}
      .recipe-export-brand .brand-mark.export{width:72px;height:72px;display:grid;place-items:center;border-radius:20px;background:linear-gradient(135deg, ${settings.colorPrimary || "#2f6f5e"}, ${settings.colorAccent1 || "#326d8c"});overflow:hidden;flex-shrink:0}
      .recipe-export-brand .brand-mark.export img{width:100%;height:100%;object-fit:cover}
      .recipe-export-brand .brand-mark.export span:nth-child(1){background:${settings.colorPrimary || "#2f6f5e"}}
      .recipe-export-brand .brand-mark.export span:nth-child(2){background:${settings.colorSecondary || "#9b5e34"}}
      .recipe-export-brand .brand-mark.export span:nth-child(3){background:${settings.colorAccent3 || "#d4a76a"}}
      .recipe-export-brand .brand-mark.export span:nth-child(4){background:${settings.colorAccent1 || "#326d8c"}}
      .recipe-export-brand .brand-mark.export span{display:block;width:18px;height:18px;border-radius:6px}
      .recipe-export-brand h1,.recipe-header h2{font-family:${displayFont}}
      .recipe-export-tone{display:inline-block;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:${settings.colorPrimary || "#2f6f5e"};margin-bottom:6px}
      .recipe-export-summary{display:grid;gap:4px;text-align:right;color:#58655f}
      .recipe-card{background:${settings.colorSurface || "#fff"};border:1px solid ${settings.colorSecondary || "#9b5e34"}29;border-radius:18px;padding:24px;box-shadow:0 10px 24px rgba(0,0,0,.05);page-break-inside:avoid}
      .recipe-header{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:18px}
      .recipe-section{display:inline-block;font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#6f7f77;margin-bottom:6px}
      .recipe-code{font-weight:700;color:${settings.colorPrimary || "#2f6f5e"}}
      .recipe-meta-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:18px}
      .recipe-meta-item{padding:12px;border-radius:12px;background:${settings.colorPaper || "#f5f1ea"}}
      .recipe-meta-item span{display:block;font-size:12px;color:#6f7f77;margin-bottom:4px}
      .recipe-table{width:100%;border-collapse:collapse;margin-top:10px}
      .recipe-table th,.recipe-table td{padding:10px;border-bottom:1px solid #e7dfd3;text-align:left;font-size:14px}
      .recipe-table th{font-size:12px;text-transform:uppercase;color:#6f7f77}
      .recipe-formula-block{margin-bottom:18px}
      .recipe-copy{margin-top:14px}
      .recipe-copy h4{margin-bottom:6px;color:${settings.colorPrimary || "#2f6f5e"}}
      .recipe-copy p{line-height:1.5}
      .recipe-note{margin-top:10px;font-size:13px;color:#496458}
      .recipe-note.warn{color:${settings.colorSecondary || "#9b5e34"};font-weight:700}
      .recipe-empty{color:#6f7f77}
      @media print{body{background:#fff;margin:0;padding:18px}.recipe-card,.recipe-export-header{box-shadow:none}}
    </style>
  </head>
  <body>
    <main class="recipe-page">
      ${renderRecipeExportHeader(settings, title, payload)}
      ${cards || "<p>Nenhuma receita estruturada encontrada.</p>"}
    </main>
    <script>window.print();</script>
  </body>
  </html>`;
}

function exportRecipeDocument(record, section) {
  if (!record || !sectionSupportsFormula(section)) {
    showMessage('Esta ficha não possui receita estruturada para exportar.', 'error');
    return;
  }

  const payload = {
    brandSettings: vault.brandSettings,
    data: {
      [section]: [record]
    }
  };

  const html = buildRecipeExportDocument(payload, `${record.title || "Receita"} · ${getSectionDef(section)?.title || section}`);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = buildExportFilename(String(record.title || 'receita').replace(/[^\p{L}\p{N}\-_]+/gu, '-').toLowerCase() || 'receita', 'html');
  link.target = '_blank';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 500);
}

function handleEditorRecipeExport() {
  const form = document.getElementById('editor-form');
  const section = form?.dataset.section;
  const recordId = form?.dataset.recordId;
  if (!section || !recordId) {
    showMessage('Salve a ficha antes de exportar a receita.', 'error');
    return;
  }

  const record = (vault.data[section] || []).find(item => item.id === recordId);
  if (!record) {
    showMessage('Registro não encontrado para exportação.', 'error');
    return;
  }

  exportRecipeDocument(record, section);
}

function generateCSV(payload) {
   let csv = '';
   for (const [section, records] of Object.entries(payload.data)) {
      if (!Array.isArray(records) || records.length === 0) continue;
      const keys = new Set();
      records.forEach(r => Object.keys(r).forEach(k => keys.add(k)));
      const cols = Array.from(keys).filter(k => k !== 'history' && k !== 'formula');
      csv += '--- SECAO: ' + section.toUpperCase() + ' ---\n';
      csv += cols.join(';') + '\n';
      records.forEach(r => {
         csv += cols.map(c => {
             let v = r[c] || '';
             if (typeof v === 'object') v = JSON.stringify(v);
             return '"' + String(v).replace(/"/g, '""') + '"';
         }).join(';') + '\n';

         if (Array.isArray(r.formula) && r.formula.length > 0) {
            csv += 'RECEITA;Material;Diluicao;Partes;Percentual;Funcao\n';
            getFormulaMetrics(r.formula).rows.forEach(item => {
              csv += [
                `"${String(r.title || '').replace(/"/g, '""')}"`,
                `"${String(getFormulaMaterialDisplayName(item.material) || '').replace(/"/g, '""')}"`,
                `"${String(item.diluicao || '').replace(/"/g, '""')}"`,
                `"${String(item.quantidade || item.effectiveParts || '').replace(/"/g, '""')}"`,
                `"${String((item.effectivePercent || 0).toFixed(2)).replace(/"/g, '""')}"`,
                `"${String(item.funcao || '').replace(/"/g, '""')}"`
              ].join(';') + '\n';
            });
          }
      });
      csv += '\n';
   }
   return csv;
}

function generatePrettyHTML(payload) {
  const populatedSections = Object.entries(payload.data || {})
    .filter(([, records]) => Array.isArray(records) && records.length > 0)
    .map(([section]) => section);
  const onlyRecipeSections = populatedSections.length > 0 && populatedSections.every(sectionSupportsFormula);

  if (payload.exportPreset === 'recipes' || onlyRecipeSections) {
    return buildRecipeExportDocument(payload, payload.exportLabel || "Receitas do Vault");
  }

  let html = '<html><head><meta charset="utf-8"><title>Exportacao Ficha Bonita</title><style>body{font-family:sans-serif;margin:20px} .card{border:1px solid #ccc;padding:15px;margin-bottom:20px} h1{color:#333}</style></head><body>';
  html += '<h1>Fichas Exportadas</h1>';
  for (const [section, records] of Object.entries(payload.data)) {
    if (!Array.isArray(records) || records.length === 0) continue;
    html += '<h2>' + section.toUpperCase() + '</h2>';
    records.forEach(r => {
      html += '<div class="card"><h3>' + (r.title || 'Sem titulo') + '</h3>';
      for (const [k, v] of Object.entries(r)) {
        if (k === 'title' || k === 'history' || !v) continue;
        if (k === 'formula' && Array.isArray(v)) {
          const metrics = getFormulaMetrics(v);
          html += '<p><strong>Formula:</strong></p><ul>';
          metrics.rows.forEach(f => { html += '<li>' + (getFormulaMaterialDisplayName(f.material) || '') + ': ' + ((f.effectivePercent || 0).toFixed(2)) + '%</li>'; });
          html += '</ul>';
          continue;
        }
        html += '<p><strong>' + k + ':</strong> ' + v + '</p>';
      }
      html += '</div>';
    });
  }
  html += '<script>window.print();</script></body></html>';
  return html;
}

async function handleExport() {
  const result = await showExportDialog();
  if (!result) return;
  const { presetId, format } = result;

  const preset = EXPORT_PRESET_MAP.get(presetId) || EXPORT_PRESETS[0];
  const payload = createScopedExportPayload(presetId);
  
  if (format === 'csv') {
      const csv = generateCSV(payload);
      const blob = new Blob(["﻿", csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = buildExportFilename(preset.filePrefix, 'csv');
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 500);
  } else if (format === 'pdf') {
      const html = generatePrettyHTML(payload);
      const blob = new Blob([html], { type: 'text/html;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = buildExportFilename(preset.filePrefix, 'html');
      link.target = '_blank';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 500);
  } else {
      downloadJsonFile(payload, preset.filePrefix);
  }
  showMessage(`Exportação criada em ${String(format).toUpperCase()}`);
}

async function showImportDialog() {
  return new Promise((resolve) => {
    const dialog = document.getElementById('import-dialog');
    if (!dialog) return resolve('replace'); // fallback

    const handleClose = () => {
      dialog.removeEventListener('close', handleClose);
      resolve(dialog.returnValue || 'cancel');
    };
    dialog.addEventListener('close', handleClose);
    
    const cancelBtn = dialog.querySelector('#import-cancel');
    if(cancelBtn) cancelBtn.onclick = () => dialog.close('cancel')    
    dialog.showModal();
  });
}

async function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (file.size > MAX_IMPORT_SIZE_BYTES) {
    showMessage(`Arquivo muito grande.`, 'error');
    return;
  }

  const importAction = await showImportDialog();

  if (importAction === 'cancel' || !importAction) {
    event.target.value = ''; 
    return;
  }

  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const parsed = JSON.parse(e.target.result);
      const importedVault = normalizeVaultPayload(parsed);
      
      if (importAction === 'merge') {
        for (const [section, records] of Object.entries(importedVault.data)) {
          if (!vault.data[section]) vault.data[section] = [];
          if (Array.isArray(records)) {
             for (const record of records) {
                const existingIndex = vault.data[section].findIndex(r => r.id === record.id);
                if (existingIndex >= 0) {
                    vault.data[section][existingIndex] = { ...vault.data[section][existingIndex], ...record };
                } else {
                    vault.data[section].push(record);
                }
             }
          }
        }
        vault.brandSettings = { ...vault.brandSettings, ...importedVault.brandSettings };
      } else {
        vault.data = importedVault.data;
        vault.brandSettings = importedVault.brandSettings;
        vault.viewSettings = importedVault.viewSettings;
      }
      
      ensureDefaultSettings(vault.data);
      await saveVault();
      showMessage('Importação concluída. Recarregando...');
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      showMessage(`Erro ao importar: ${err.message}`, 'error');
    } finally {
      event.target.value = '';
    }
  };
  reader.readAsText(file);
}

async function loadVaultFromStorage() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      const loadedVault = normalizeVaultPayload(parsed);
      vault.data = normalizeDataCollections(loadedVault.data);
      vault.brandSettings = normalizeBrandSettings(loadedVault.brandSettings);
      vault.viewSettings = normalizeViewSettings(loadedVault.viewSettings);
      ensureDefaultSettings(vault.data);
    } catch (e) {
      console.error("Erro ao carregar dados do vault:", e);
      vault.data = createEmptyVaultData();
      vault.brandSettings = {};
      vault.viewSettings = {};
      showMessage('Os dados locais estavam corrompidos e foram reinicializados.', 'error');
    }
  } else {
    vault.data = createEmptyVaultData();
    vault.brandSettings = {};
    vault.viewSettings = {};
  }

  applyBrandSettings();
  showVault();
}

async function saveVault() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(createVaultPayload()));
  } catch (e) {
    console.error("Erro ao salvar o vault:", e);
    showMessage("Erro ao salvar. O armazenamento pode estar cheio.", "error");
  }
}

function showMessage(message, type = 'success') {
  const container = document.getElementById('status-message');
  if (!container) return;

  container.textContent = repairMojibakeText(message);
  container.classList.toggle('error', type === 'error');
  container.classList.remove('hidden');

  setTimeout(() => {
    if (container.textContent === message) {
      container.classList.add('hidden');
      container.textContent = '';
      container.classList.remove('error');
    }
  }, STATUS_MESSAGE_TIMEOUT_MS);
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

function generateSectionCode(section) {
  const prefix = SECTION_CODE_PREFIXES[section] || "COD";
  const records = vault.data[section] || [];
  const lastRecord = records.slice().sort((a, b) => {
    const numA = parseInt(String(a.codigo || '0').replace(prefix, ''), 10) || 0;
    const numB = parseInt(String(b.codigo || '0').replace(prefix, ''), 10) || 0;
    return numA - numB;
  }).pop();

  const lastNumber = lastRecord ? parseInt(String(lastRecord.codigo).replace(prefix, ''), 10) : 0;
  const nextNumber = (lastNumber || 0) + 1;
  return `${prefix}${String(nextNumber).padStart(2, '0')}`;
}

function generateMateriaCode() {
  return generateSectionCode('materias');
}

function sortRecords(records, sortBy) {
  const [key, direction] = sortBy.split('_');
  const dir = direction === 'asc' ? 1 : -1;

  return records.sort((a, b) => {
    let valA = a[key];
    let valB = b[key];

    if (key === 'favorito') {
      valA = a.favorito === true ? 1 : 0;
      valB = b.favorito === true ? 1 : 0;
      return (valB - valA) * dir;
    }

    if (valA == null && valB == null) return 0;
    if (valA == null) return 1 * dir;
    if (valB == null) return -1 * dir;

    if (typeof valA === 'string' && typeof valB === 'string') {
      return valA.localeCompare(valB, 'pt-BR') * dir;
    }

    if (typeof valA === 'string' || typeof valB === 'string') {
      return String(valA).localeCompare(String(valB), 'pt-BR') * dir;
    }

    if (valA instanceof Date && valB instanceof Date) {
      if (valA < valB) return -1 * dir;
      if (valA > valB) return 1 * dir;
      return 0;
    }

    if (typeof valA === 'number' && typeof valB === 'number') {
      return (valA - valB) * dir;
    }

    return 0;
  });
}

function getLinkSuggestionItems(query, { materialOnly = false, stockReference = false } = {}) {
  const normalizedQuery = normalizeText(query).trim();
  const allowedSections = materialOnly
    ? getFormulaSourceSections()
    : stockReference
      ? getStockReferenceSections()
      : null;

  return getAllVaultRecords()
    .filter(record => !allowedSections || allowedSections.includes(record.section))
    .map(record => {
      const haystacks = [
        record.title,
        record.codigo,
        record.codigoTeste,
        record.materiaPrima,
        record.solvente,
        record.diluicaoPadrao,
        record.tags,
        getSectionDef(record.section)?.title
      ].map(normalizeText);

      const matched = !normalizedQuery || haystacks.some(value => value.includes(normalizedQuery));
      if (!matched) return null;

      const titleText = normalizeText(record.title);
      const codeText = normalizeText(record.codigo || record.codigoTeste || "");
      const contextText = normalizeText([
        record.materiaPrima,
        record.solvente,
        record.diluicaoPadrao,
        record.familiaPrincipal,
        record.origem
      ].join(" "));
      const sectionPriority = allowedSections ? Math.max(0, allowedSections.length - allowedSections.indexOf(record.section)) : 0;
      let score = 0;

      if (!normalizedQuery) score += 1;
      if (titleText.startsWith(normalizedQuery)) score += 20;
      if (codeText.startsWith(normalizedQuery)) score += 16;
      if (titleText.includes(normalizedQuery)) score += 8;
      if (codeText.includes(normalizedQuery)) score += 6;
      if (contextText.includes(normalizedQuery)) score += 10;
      score += sectionPriority;

      return {
        title: record.title,
        section: record.section,
        score,
        insertValue: materialOnly || stockReference ? getFormulaMaterialLinkValue(record) : record.title,
        detail: materialOnly || stockReference ? getFormulaMaterialDetail(record) : [
          record.codigo || record.codigoTeste || "",
          getSectionDef(record.section)?.singular || record.section
        ].filter(Boolean).join(" · ")
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || String(a.title).localeCompare(String(b.title), "pt-BR"))
    .filter((item, index, list) => list.findIndex(other => normalizeTitle(other.insertValue || other.title) === normalizeTitle(item.insertValue || item.title)) === index)
    .slice(0, 15);
}

function updateLinkSuggestions(inputElement, datalist) {
  if (!datalist) return;

  const isFormulaMaterial = inputElement.classList.contains('formula-material');
  const isStockMaterial = inputElement.classList.contains('stock-material');

  if (isFormulaMaterial || isStockMaterial) {
    const query = getFormulaMaterialQuery(inputElement);
    const suggestions = getLinkSuggestionItems(query, isStockMaterial ? { stockReference: true } : { materialOnly: true });
    datalist.innerHTML = '';
    showLinkSuggestionMenu(inputElement, suggestions);
    return;
  }

  const state = getActiveWikiQueryState(inputElement);

  if (!state) {
    datalist.innerHTML = '';
    hideLinkSuggestionMenu();
    return;
  }

  const suggestions = getLinkSuggestionItems(state.query, { materialOnly: false });
  datalist.innerHTML = '';
  showLinkSuggestionMenu(inputElement, suggestions);
}

window.compareWithPreviousVersion = function(section, recordId) {
    const records = vault.data[section] || [];
    const record = records.find(r => r.id === recordId);
    if (!record || !record.history || record.history.length === 0) {
        showMessage("Não há versões anteriores para comparar.");
        return;
    }
    const prev = record.history[0];
    const sectionDef = getSectionDef(section);
    const fieldMap = {};
    if (sectionDef && sectionDef.fields) {
        sectionDef.fields.forEach(f => { fieldMap[f.key] = f.label || f.key; });
    }

    const diffs = [];
    for (const key of Object.keys(record)) {
        if (key === 'history' || key === 'modifiedAt' || key === 'id' || key === 'createdAt') continue;
        const currentVal = JSON.stringify(record[key]);
        const prevVal = JSON.stringify(prev[key]);
        if (currentVal !== prevVal) {
            diffs.push({
                field: fieldMap[key] || key,
                current: record[key],
                previous: prev[key]
            });
        }
    }

    const dialog = document.getElementById('confirm-dialog');
    if (!dialog) return;

    const title = diffs.length > 0
        ? `Comparação: ${diffs.length} campo(s) alterado(s)`
        : 'Comparação com versão anterior';

    const message = diffs.length > 0
        ? diffs.map(d => {
            const cur = typeof d.current === 'object' ? JSON.stringify(d.current, null, 1) : String(d.current ?? '—');
            const prv = typeof d.previous === 'object' ? JSON.stringify(d.previous, null, 1) : String(d.previous ?? '—');
            return `[${d.field}]\nAtual: ${cur}\nAnterior: ${prv}`;
          }).join('\n\n')
        : 'Nenhuma mudança relevante entre a versão atual e a anterior.';

    dialog.querySelector('#confirm-title').textContent = title;
    dialog.querySelector('#confirm-message').textContent = message;
    dialog.querySelector('#confirm-message').style.whiteSpace = 'pre-wrap';
    dialog.querySelector('#confirm-ok').textContent = 'Fechar';
    dialog.querySelector('#confirm-cancel').classList.add('hidden');
    dialog.showModal();

    const handleClose = () => {
        dialog.removeEventListener('close', handleClose);
        dialog.querySelector('#confirm-cancel').classList.remove('hidden');
        dialog.querySelector('#confirm-message').style.whiteSpace = '';
    };
    dialog.addEventListener('close', handleClose);
};
