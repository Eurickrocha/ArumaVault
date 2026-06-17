// ============================================================================
// ARUMÃ VAULT — DASHBOARD.JS
// Painel geral, alertas, lista de compras e saúde do cofre.
// ============================================================================

function renderDashboard(container) {
  if (!container) return;

  container.innerHTML = `
    <div class="dashboard-lanes">
      <div class="timeline-block knowledge-overview-block">
        <h3>Atlas do Cofre</h3>
        <div id="knowledge-overview" class="knowledge-overview"></div>
      </div>

      <div class="timeline-block">
        <h3>Links Quebrados</h3>
        <ul id="broken-links-list" class="timeline-list"></ul>
      </div>

      <div class="timeline-block">
        <h3>Conexões por Seção</h3>
        <div id="section-network-panel" class="section-network-panel"></div>
      </div>

      <div class="timeline-block">
        <h3>Alertas</h3>
        <ul id="alerts-list" class="timeline-list"></ul>
      </div>

      <div class="timeline-block">
        <h3>Lista de Compras</h3>
        <ul id="shopping-list" class="timeline-list"></ul>
      </div>

      <div class="timeline-block">
        <h3>Notas Órfãs</h3>
        <p class="muted" style="font-size: 0.85rem; margin-top: -10px; margin-bottom: 10px;">Registros sem nenhuma conexão.</p>
        <ul id="orphan-notes-list" class="timeline-list"></ul>
      </div>

      <div class="timeline-block">
        <h3>Notas Centrais</h3>
        <p class="muted" style="font-size: 0.85rem; margin-top: -10px; margin-bottom: 10px;">Registros com 5+ conexões.</p>
        <ul id="central-notes-list" class="timeline-list"></ul>
      </div>

      <div class="timeline-block">
        <h3>Movimentos Recentes</h3>
        <ul id="recent-activity-list" class="timeline-list"></ul>
      </div>

      <div class="timeline-block">
        <h3>Pulso do Cofre</h3>
        <div id="health-panel" class="health-grid"></div>
      </div>

      <div class="timeline-block">
        <h3>Memórias Guardadas</h3>
        <div id="stats-panel" class="health-grid"></div>
      </div>
    </div>
  `;

  const graphStats = safeGraphAnalysis();

  renderKnowledgeOverview(graphStats);
  renderSectionNetwork(graphStats);
  renderBrokenLinks(graphStats.brokenLinks || []);
  renderAlertsPanel();
  renderShoppingListPanel();
  renderRecentActivityPanel();
  renderGraphNotesPanel(graphStats);
  renderHealthPanel();
  renderStatsPanel();

  if (typeof renderIcons === "function") {
    renderIcons(container);
  }
}

function safeGraphAnalysis() {
  try {
    if (typeof getGraphAnalysis === "function") {
      return getGraphAnalysis();
    }
  } catch (err) {
    console.warn("Não foi possível gerar análise do grafo:", err);
  }

  return {
    orphans: [],
    highlyConnected: [],
    brokenLinks: [],
    externalLinks: [],
    totalBrokenLinks: 0,
    totalExternalLinks: 0,
    totalRecords: getTotalRecordsCount(),
    totalLinks: 0,
    totalMentions: 0,
    linkedRatio: 0,
    density: 0,
    sectionCounts: []
  };
}

function renderKnowledgeOverview(graphStats) {
  const overview = document.getElementById("knowledge-overview");
  if (!overview) return;

  const linkedPercent = clampNumber(Math.round((graphStats.linkedRatio || 0) * 100), 0, 100);

  overview.innerHTML = `
    <div class="knowledge-score">
      <strong>${linkedPercent}%</strong>
      <span>do cofre conectado</span>
    </div>

    <div class="relation-score-grid">
      <div><span>Fichas</span><strong>${sanitizeHTML(graphStats.totalRecords || 0)}</strong></div>
      <div><span>Ligações</span><strong>${sanitizeHTML(graphStats.totalLinks || 0)}</strong></div>
      <div><span>Menções</span><strong>${sanitizeHTML(graphStats.totalMentions || 0)}</strong></div>
      <div><span>Quebrados</span><strong>${sanitizeHTML(graphStats.totalBrokenLinks || 0)}</strong></div>
      <div><span>Densidade</span><strong>${sanitizeHTML(((graphStats.density || 0) * 100).toFixed(1))}%</strong></div>
    </div>

    <div class="quality-meter" aria-label="Percentual de fichas conectadas">
      <span style="width: ${linkedPercent}%"></span>
    </div>
  `;
}

function renderSectionNetwork(graphStats) {
  const sectionPanel = document.getElementById("section-network-panel");
  if (!sectionPanel) return;

  const sectionCounts = Array.isArray(graphStats.sectionCounts) ? graphStats.sectionCounts : [];

  if (sectionCounts.length === 0) {
    sectionPanel.innerHTML = '<p class="muted">Sem fichas para analisar.</p>';
    return;
  }

  const maxLinks = Math.max(...sectionCounts.map(item => (Number(item.links) || 0) + (Number(item.mentions) || 0)), 1);

  sectionPanel.innerHTML = sectionCounts
    .slice()
    .sort((a, b) => (Number(b.links) || 0) - (Number(a.links) || 0))
    .map(item => {
      const sectionDef = getDashboardSectionDef(item.section);
      const totalRelations = (Number(item.links) || 0) + (Number(item.mentions) || 0);
      const width = Math.max(4, Math.round((totalRelations / maxLinks) * 100));

      return `
        <div class="section-network-row">
          <div>
            <strong>${sanitizeHTML(sectionDef?.title || item.section)}</strong>
            <span>${sanitizeHTML(item.records || 0)} ficha(s) · ${sanitizeHTML(item.links || 0)} ligação(ões) · ${sanitizeHTML(item.mentions || 0)} menção(ões)</span>
          </div>
          <div class="mini-bar"><span style="width: ${width}%"></span></div>
        </div>
      `;
    })
    .join("");
}

function renderBrokenLinks(brokenLinks) {
  const brokenList = document.getElementById("broken-links-list");
  if (!brokenList) return;

  const items = Array.isArray(brokenLinks) ? brokenLinks.slice(0, 8) : [];

  if (items.length === 0) {
    brokenList.innerHTML = '<li class="timeline-item"><span>Nenhum link quebrado.</span></li>';
    return;
  }

  brokenList.innerHTML = items.map(link => `
    <li class="timeline-item">
      <button class="timeline-button" type="button" data-section="${sanitizeHTML(link.source?.section)}" data-id="${sanitizeHTML(link.source?.id)}">
        <strong>${sanitizeHTML(link.title)}</strong>
        <span>faltando em ${sanitizeHTML(link.source?.title || "registro")}</span>
      </button>
    </li>
  `).join("");

  wireTimelineButtons(brokenList);
}

function renderAlertsPanel() {
  const alerts = getDashboardAlerts();
  const alertsList = document.getElementById("alerts-list");
  if (!alertsList) return;

  if (alerts.length === 0) {
    alertsList.innerHTML = '<li class="timeline-item"><span>Nenhum alerta no momento.</span></li>';
    return;
  }

  alertsList.innerHTML = alerts.slice(0, 10).map(alert => `
    <li class="timeline-item">
      <button class="timeline-button" type="button" data-section="${sanitizeHTML(alert.section)}" data-id="${sanitizeHTML(alert.id)}">
        <strong>${sanitizeHTML(alert.title)}</strong>
        <span class="alert-${sanitizeHTML(alert.type)}">${sanitizeHTML(alert.message)}</span>
      </button>
    </li>
  `).join("");

  wireTimelineButtons(alertsList);
}

function renderShoppingListPanel() {
  const shoppingListItems = getShoppingList();
  const shoppingListEl = document.getElementById("shopping-list");
  if (!shoppingListEl) return;

  if (shoppingListItems.length === 0) {
    shoppingListEl.innerHTML = '<li class="timeline-item"><span>Nenhum item na lista de compras.</span></li>';
    return;
  }

  shoppingListEl.innerHTML = shoppingListItems.slice(0, 10).map(item => `
    <li class="timeline-item">
      <button class="timeline-button" type="button" data-section="${sanitizeHTML(item.section)}" data-id="${sanitizeHTML(item.id)}">
        <strong>${sanitizeHTML(item.title)}</strong>
        <span class="alert-warn">${sanitizeHTML(item.reason)}</span>
      </button>
    </li>
  `).join("");

  wireTimelineButtons(shoppingListEl);
}

function renderRecentActivityPanel() {
  const recentActivity = typeof getRecentActivity === "function" ? getRecentActivity(5) : [];
  const recentList = document.getElementById("recent-activity-list");
  if (!recentList) return;

  if (!recentActivity || recentActivity.length === 0) {
    recentList.innerHTML = '<li class="timeline-item"><span>Nenhuma atividade recente.</span></li>';
    return;
  }

  recentList.innerHTML = recentActivity.map(record => {
    const sectionDef = getDashboardSectionDef(record.section);
    const date = formatDashboardDate(record.modifiedAt);

    return `
      <li class="timeline-item">
        <button class="timeline-button" type="button" data-section="${sanitizeHTML(record.section)}" data-id="${sanitizeHTML(record.id)}">
          <strong>${sanitizeHTML(record.title)}</strong>
          <span>${sanitizeHTML(sectionDef?.singular || record.section)} • ${sanitizeHTML(date)}</span>
        </button>
      </li>
    `;
  }).join("");

  wireTimelineButtons(recentList);
}

function renderGraphNotesPanel(graphStats) {
  const orphanList = document.getElementById("orphan-notes-list");
  const centralList = document.getElementById("central-notes-list");

  const orphans = Array.isArray(graphStats.orphans) ? graphStats.orphans.slice(0, 8) : [];
  const highlyConnected = Array.isArray(graphStats.highlyConnected) ? graphStats.highlyConnected.slice(0, 8) : [];

  if (orphanList) {
    if (orphans.length === 0) {
      orphanList.innerHTML = '<li class="timeline-item"><span>Nenhuma nota órfã.</span></li>';
    } else {
      orphanList.innerHTML = orphans.map(record => {
        const sectionDef = getDashboardSectionDef(record.section);

        return `
          <li class="timeline-item">
            <button class="timeline-button" type="button" data-section="${sanitizeHTML(record.section)}" data-id="${sanitizeHTML(record.id)}">
              <strong>${sanitizeHTML(record.title)}</strong>
              <span>${sanitizeHTML(sectionDef?.singular || record.section)}</span>
            </button>
          </li>
        `;
      }).join("");

      wireTimelineButtons(orphanList);
    }
  }

  if (centralList) {
    if (highlyConnected.length === 0) {
      centralList.innerHTML = '<li class="timeline-item"><span>Nenhuma nota central.</span></li>';
    } else {
      centralList.innerHTML = highlyConnected.map(record => `
        <li class="timeline-item">
          <button class="timeline-button" type="button" data-section="${sanitizeHTML(record.section)}" data-id="${sanitizeHTML(record.id)}">
            <strong>${sanitizeHTML(record.title)}</strong>
            <span>${sanitizeHTML(record.connections || 0)} conexão(ões)</span>
          </button>
        </li>
      `).join("");

      wireTimelineButtons(centralList);
    }
  }
}

function renderHealthPanel() {
  const healthPanel = document.getElementById("health-panel");
  if (!healthPanel) return;

  const healthStats = typeof getVaultHealth === "function"
    ? getVaultHealth()
    : { size: "—", lastUpdate: "—", lastExport: "—" };

  healthPanel.innerHTML = `
    <div class="health-item">
      <span>Espaço usado</span>
      <strong>${sanitizeHTML(healthStats.size)}</strong>
    </div>
    <div class="health-item">
      <span>Último sussurro</span>
      <strong>${sanitizeHTML(healthStats.lastUpdate)}</strong>
    </div>
    <div class="health-item">
      <span>Último backup</span>
      <strong>${sanitizeHTML(healthStats.lastExport)}</strong>
    </div>
  `;
}

function renderStatsPanel() {
  const statsPanel = document.getElementById("stats-panel");
  if (!statsPanel) return;

  const stats = [
    ["Matérias-primas", vault.data.materias?.length || 0],
    ["Tinturas", vault.data.tinturas?.length || 0],
    ["Acordes", vault.data.acordes?.length || 0],
    ["Fragrâncias", vault.data.perfumes?.length || 0],
    ["Estoque", vault.data.estoque?.length || 0],
    ["Ensaios", vault.data.ensaios?.length || 0]
  ];

  statsPanel.innerHTML = stats.map(([label, count]) => `
    <div class="health-item">
      <span>${sanitizeHTML(label)}</span>
      <strong>${sanitizeHTML(count)}</strong>
    </div>
  `).join("");
}

function getDashboardAlerts() {
  const alerts = [];
  const now = startOfToday();
  const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  (vault.data.estoque || []).forEach(item => {
    const qty = parseFlexibleNumber(item.quantidadeAtual);
    const minQty = parseFlexibleNumber(item.quantidadeMinima);

    if (Number.isFinite(qty) && Number.isFinite(minQty) && qty <= minQty) {
      alerts.push({
        id: item.id,
        section: "estoque",
        title: item.title || "Item sem nome",
        message: `Estoque baixo: ${item.quantidadeAtual || 0} ${item.unidade || ""}`.trim(),
        type: "warn",
        priority: 2
      });
    }
  });

  (vault.data.estoque || []).forEach(item => {
    const validadeDate = parseDashboardDate(item.validade);
    if (!validadeDate) return;

    if (validadeDate < now) {
      alerts.push({
        id: item.id,
        section: "estoque",
        title: item.title || "Item sem nome",
        message: `Vencido em ${formatDashboardDate(validadeDate)}`,
        type: "danger",
        priority: 1
      });
    } else if (validadeDate <= thirtyDaysFromNow) {
      alerts.push({
        id: item.id,
        section: "estoque",
        title: item.title || "Item sem nome",
        message: `Vence em ${formatDashboardDate(validadeDate)}`,
        type: "warn",
        priority: 2
      });
    }
  });

  (vault.data.tinturas || []).forEach(tintura => {
    const filtroDate = parseDashboardDate(tintura.dataFiltro);
    if (tintura.status === "Em maceração" && filtroDate && filtroDate < now) {
      alerts.push({
        id: tintura.id,
        section: "tinturas",
        title: tintura.title || "Tintura sem nome",
        message: `Filtragem atrasada desde ${formatDashboardDate(filtroDate)}`,
        type: "danger",
        priority: 1
      });
    }
  });

  return alerts.sort((a, b) => {
    if (a.priority !== b.priority) return a.priority - b.priority;
    return String(a.title).localeCompare(String(b.title), "pt-BR");
  });
}

function getShoppingList() {
  const shoppingList = [];
  const now = startOfToday();

  (vault.data.estoque || []).forEach(item => {
    const qty = parseFlexibleNumber(item.quantidadeAtual);
    const minQty = parseFlexibleNumber(item.quantidadeMinima);
    const reasons = [];

    if (Number.isFinite(qty) && Number.isFinite(minQty) && qty <= minQty) {
      reasons.push(`Estoque baixo (${item.quantidadeAtual || 0} ${item.unidade || ""})`.trim());
    }

    const validadeDate = parseDashboardDate(item.validade);
    if (validadeDate && validadeDate < now) {
      reasons.push(`Vencido em ${formatDashboardDate(validadeDate)}`);
    }

    if (reasons.length > 0) {
      shoppingList.push({
        id: item.id,
        section: "estoque",
        title: item.title || "Item sem nome",
        reason: reasons.join(" · "),
        link: item.link || "",
        fornecedor: item.fornecedor || ""
      });
    }
  });

  return shoppingList.sort((a, b) => String(a.title).localeCompare(String(b.title), "pt-BR"));
}

function wireTimelineButtons(root) {
  root.querySelectorAll(".timeline-button").forEach(button => {
    button.addEventListener("click", () => {
      const section = button.dataset.section;
      const id = button.dataset.id;

      if (section && id && typeof openEditor === "function") {
        openEditor(section, id);
      }
    });
  });
}

function getDashboardSectionDef(sectionKey) {
  return SECTION_DEFS.find(section => section.key === sectionKey);
}

function getTotalRecordsCount() {
  return Object.entries(vault.data || {}).reduce((total, [section, records]) => {
    if (!Array.isArray(records)) return total;
    if (section === "lixeira") return total;
    return total + records.length;
  }, 0);
}

function parseFlexibleNumber(value) {
  if (value === null || value === undefined || value === "") return NaN;

  const normalized = String(value)
    .replace(/[^\d,.-]/g, "")
    .replace(/\.(?=\d{3}(?:\D|$))/g, "")
    .replace(",", ".");

  return parseFloat(normalized);
}

function parseDashboardDate(value) {
  if (!value) return null;

  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  }

  const text = String(value).trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) {
    const [year, month, day] = text.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  const parsed = new Date(text);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

function formatDashboardDate(value) {
  const date = parseDashboardDate(value);
  if (!date) return "—";

  return date.toLocaleDateString("pt-BR");
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function clampNumber(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
