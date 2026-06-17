// ============================================================================
// ARUMÃ VAULT — SECTIONS.JS
// Configurações centrais de seções, campos, códigos e famílias olfativas.
// ============================================================================

const TINTURA_CATEGORY_PREFIXES = {
  "Verdes e cítricos": "VC",
  "Florais": "FL",
  "Especiarias": "ESP",
  "Madeiras e resinas": "MR",
  "Couros, fumos e peles": "CFP",
  "Gourmand brasileiro": "GRB",
  "Patchouli brasileiro": "PTCHB",
  "Assinaturas fundadores": "ASSF"
};

const SECTION_CODE_PREFIXES = {
  materias: "MP",
  tinturas: "TIN",
  embalagens: "EMB",
  fornecedores: "FOR",
  quimicos: "QUIMA",
  links: "LNK",
  biblioteca: "BIB",
  marca: "BRAND"
};

const SECTION_ORDER = [
  "marca",
  "dashboard",
  "calendario",
  "laboratorio",
  "degustacao",
  "materias",
  "tinturas",
  "acordes",
  "assinaturas",
  "perfumes",
  "produtos",
  "embalagens",
  "grafo",
  "estoque",
  "ensaios",
  "fornecedores",
  "quimicos",
  "links",
  "biblioteca",
  "configuracoes",
  "lixeira"
];

const UTILITY_SECTION_KEYS = new Set([
  "dashboard",
  "grafo",
  "calendario",
  "configuracoes",
  "lixeira",
  "laboratorio",
  "degustacao",
  "marca"
]);

const FIELD_TYPES = {
  TEXT: "text",
  NUMBER: "number",
  DATE: "date",
  TEXTAREA: "textarea",
  SELECT: "select",
  CHECKBOX: "checkbox",
  CHECKBOX_GROUP: "checkbox-group",
  COLOR: "color",
  IMAGE: "image",
  FONT: "font",
  FORMULA_TABLE: "formula-table"
};

const COMMON_SELECT_OPTIONS = {
  volatilidade: ["Saída", "Coração", "Fundo"],
  intensidade: ["Fraca", "Média", "Forte", "Muito Forte"],
  persistencia: ["Baixa", "Média", "Alta"],
  simNaoTalvez: ["Sim", "Não", "Talvez"],
  statusCriativo: ["Rascunho", "Em teste", "Aprovada", "Arquivada"],
  statusProduto: ["Rascunho", "Em teste", "Finalizada", "Lançada", "Descontinuada"],
  unidades: ["g", "mg", "kg", "ml", "L", "gotas", "unidades", "frascos"],
  partesMateria: ["Flor", "Folha", "Casca", "Raiz", "Semente", "Fruto", "Resina", "Madeira", "Seiva", "Rizoma", "Outro"],
  estadoMateria: ["Fresca", "Seca", "Triturada", "Em pó", "Inteira", "Ralada", "Resinosa", "Oleosa"],
  metodoExtracao: ["Maceração a frio", "Infusão a quente", "Enfleurage", "Óleo", "Álcool", "Tintura", "Absoluto", "Destilação", "Expressão a frio", "Outro"],
  limpeza: ["Límpida", "Levemente turva", "Turva", "Com sedimento", "Resinosa", "Oleosa"],
  concentracao: ["Splash", "Colônia", "EDT", "EDP", "Parfum", "Extrait", "Sólido", "Óleo", "Creme"],
  base: ["Álcool", "Óleo", "Balm", "Creme", "Gel", "Cera", "Outro"],
  projecao: ["Íntima", "Moderada", "Forte", "Muito forte"],
  sillage: ["Leve", "Moderado", "Marcante", "Muito marcante"]
};

const BRAND_FONT_OPTIONS = [
  "Padrão Arumã",
  "Sistema limpo",
  "Editorial serifado",
  "Clássico literário",
  "Técnico mono",
  "Fonte enviada"
];

// ============================================================================
// FAMÍLIAS OLFATIVAS
// ============================================================================

const MATERIA_FAMILIES = {
  "Especiarias": [
    { nome: "Pimenta Preta", perfil: "Picante, seca, amadeirada" },
    { nome: "Pimenta Rosa", perfil: "Especiada, frutada, floral" },
    { nome: "Noz-Moscada", perfil: "Quente, âmbar, especiada" },
    { nome: "Pichuri", perfil: "Canela, cumaru, tabaco doce" },
    { nome: "Anis Estrelado", perfil: "Anisado, licoroso" },
    { nome: "Sementes de Imburana", perfil: "Baunilhada, especiada, gourmand" },
    { nome: "Canela", perfil: "Quente, doce, especiada" },
    { nome: "Cravo-da-Índia", perfil: "Eugenolado, quente, medicinal" }
  ],
  "Amadeiradas": [
    { nome: "Cedro", perfil: "Madeira seca e elegante" },
    { nome: "Jatobá", perfil: "Madeira melada, couro suave" },
    { nome: "Mulungu", perfil: "Amadeirado-terroso" },
    { nome: "Palo Santo", perfil: "Madeira doce, incensada" },
    { nome: "Angico", perfil: "Madeira resinosa, quente" },
    { nome: "Aroeira", perfil: "Madeira seca, levemente apimentada" }
  ],
  "Balsâmicas e Resinosas": [
    { nome: "Breu-branco", perfil: "Incenso amazônico, cítrico" },
    { nome: "Benjoim", perfil: "Baunilha, âmbar, doce" },
    { nome: "Mirra", perfil: "Balsâmica, medicinal" },
    { nome: "Casca de Angico", perfil: "Resinosa, melada" },
    { nome: "Casca de Aroeira", perfil: "Balsâmica e apimentada" },
    { nome: "Copaíba", perfil: "Balsâmica, resinosa, medicinal" }
  ],
  "Aromáticas e Herbais": [
    { nome: "Alfazema", perfil: "Aromática, floral" },
    { nome: "Artemísia", perfil: "Verde, amarga" },
    { nome: "Alecrim do Campo", perfil: "Aromático, herbal" },
    { nome: "Quebra-pedra", perfil: "Verde, mineral" },
    { nome: "Zimbro", perfil: "Aromático, conífero" },
    { nome: "Capim-limão", perfil: "Cítrico, herbal, fresco" }
  ],
  "Florais": [
    { nome: "Hibisco", perfil: "Floral ácido, chá vermelho" },
    { nome: "Alfazema Floral", perfil: "Floral aromático" },
    { nome: "Pimenta Rosa Floral", perfil: "Floral rosada" },
    { nome: "Flor de Laranjeira", perfil: "Floral branco, melado, luminoso" },
    { nome: "Dama-da-noite", perfil: "Floral branco, narcótico" },
    { nome: "Jasmim-manga", perfil: "Floral solar, cremoso" }
  ],
  "Coníferas": [
    { nome: "Zimbro", perfil: "Pinho, gin" },
    { nome: "Cedro", perfil: "Madeira seca" },
    { nome: "Breu-branco", perfil: "Resina fresca e cítrica" }
  ],
  "Couro e Tabaco": [
    { nome: "Barbatimão", perfil: "Couro, chá preto" },
    { nome: "Angico", perfil: "Couro, mel" },
    { nome: "Jatobá", perfil: "Couro suave" },
    { nome: "Pichuri", perfil: "Tabaco doce" },
    { nome: "Imburana", perfil: "Fava tonka, tabaco, baunilha" }
  ],
  "Verdes": [
    { nome: "Artemísia", perfil: "Verde amarga" },
    { nome: "Quebra-pedra", perfil: "Verde mineral" },
    { nome: "Alecrim do Campo", perfil: "Verde aromático" },
    { nome: "Folhas de Mangabeira", perfil: "Verde, folha fresca, seco" },
    { nome: "Umbu Verde", perfil: "Verde ácido, frutado" }
  ],
  "Cítricas": [
    { nome: "Limão-cravo", perfil: "Cítrico, casca, especiado" },
    { nome: "Tangerina-cravo", perfil: "Cítrico doce, fresco, luminoso" },
    { nome: "Capim-limão", perfil: "Cítrico herbal" },
    { nome: "Breu-branco", perfil: "Resinoso cítrico" }
  ],
  "Frutadas": [
    { nome: "Cajá", perfil: "Frutado ácido, tropical" },
    { nome: "Umbu", perfil: "Frutado verde, ácido" },
    { nome: "Maracujá-do-mato", perfil: "Frutado ácido, tropical" },
    { nome: "Romã", perfil: "Frutado vermelho, ácido, seco" }
  ],
  "Âmbar e Orientais": [
    { nome: "Benjoim", perfil: "Âmbar doce" },
    { nome: "Mirra", perfil: "Âmbar seco" },
    { nome: "Noz-Moscada", perfil: "Especiada oriental" },
    { nome: "Imburana", perfil: "Âmbar gourmand" },
    { nome: "Pichuri", perfil: "Âmbar tabacado" },
    { nome: "Palo Santo", perfil: "Âmbar amadeirado" }
  ],
  "Gourmand": [
    { nome: "Imburana", perfil: "Baunilha, cumaru" },
    { nome: "Pichuri", perfil: "Canela e tabaco doce" },
    { nome: "Benjoim", perfil: "Baunilha resinosa" },
    { nome: "Noz-Moscada", perfil: "Especiada doce" },
    { nome: "Fava Tonka", perfil: "Amendoado, baunilhado, cumarínico" }
  ],
  "Incensados": [
    { nome: "Breu-branco", perfil: "Incenso amazônico" },
    { nome: "Mirra", perfil: "Igreja antiga" },
    { nome: "Palo Santo", perfil: "Incenso doce" },
    { nome: "Benjoim", perfil: "Balsâmico" },
    { nome: "Angico", perfil: "Resinoso-incensado" }
  ],
  "Animálicas e Almíscaradas": [
    { nome: "Couro", perfil: "Animalizado, seco, pele" },
    { nome: "Cera de abelha", perfil: "Mel, animalizado suave, quente" },
    { nome: "Ambroxan", perfil: "Âmbar cinza, mineral, pele limpa" },
    { nome: "Musk", perfil: "Limpo, macio, pele" }
  ]
};

const OLFACTORY_FAMILY_OPTIONS = Object.keys(MATERIA_FAMILIES).sort((a, b) =>
  a.localeCompare(b, "pt-BR")
);

// ============================================================================
// CAMPOS COMUNS
// ============================================================================

const commonFields = [
  {
    key: "tags",
    label: "Tags (separadas por vírgula)",
    type: FIELD_TYPES.TEXT,
    wide: true,
    placeholder: "ex: resinoso, teste, lote-2024"
  },
  {
    key: "favorito",
    label: "Marcar como favorito",
    type: FIELD_TYPES.CHECKBOX
  },
  {
    key: "arquivado",
    label: "Arquivar este registro",
    type: FIELD_TYPES.CHECKBOX
  }
];

const ASSOCIATIVE_FIELD_KEYS = new Set([
  "fornecedor",
  "fornecedorOrigem",
  "descricao",
  "perfil",
  "compatibilidades",
  "incompatibilidades",
  "riscoAlergia",
  "uso",
  "perfilAruma",
  "materiaPrima",
  "solvente",
  "compativelCom",
  "frascoUsado",
  "avaliacaoOlfativa",
  "testeEmFita",
  "testeEmPele",
  "evolucao7",
  "evolucao30",
  "evolucao60",
  "evolucao90",
  "risco",
  "proximoAjuste",
  "intencao",
  "formula",
  "materiais",
  "resultado",
  "ajustes",
  "fundador",
  "briefing",
  "conceito",
  "saida",
  "corpo",
  "fundo",
  "base",
  "estabilidade",
  "embalagem",
  "ritual",
  "textoComercial",
  "textoPoetico",
  "notas",
  "observacao",
  "conteudo",
  "conclusoes",
  "informacoes",
  "origem",
  "propriedades",
  "associadoA",
  "resumo",
  "autor",
  "materiaisRelacionados",
  "referencias",
  "link"
]);

function textField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.TEXT, ...extra };
}

function numberField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.NUMBER, ...extra };
}

function dateField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.DATE, ...extra };
}

function textareaField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.TEXTAREA, wide: true, ...extra };
}

function selectField(key, label, options, extra = {}) {
  return { key, label, type: FIELD_TYPES.SELECT, options, ...extra };
}

function checkboxGroupField(key, label, options, extra = {}) {
  return { key, label, type: FIELD_TYPES.CHECKBOX_GROUP, options, wide: true, ...extra };
}

function colorField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.COLOR, ...extra };
}

function imageField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.IMAGE, wide: true, ...extra };
}

function fontField(key, label, extra = {}) {
  return { key, label, type: FIELD_TYPES.FONT, wide: true, ...extra };
}

function formulaTableField(key = "formula", label = "Fórmula", extra = {}) {
  return { key, label, type: FIELD_TYPES.FORMULA_TABLE, wide: true, ...extra };
}

// ============================================================================
// DEFINIÇÕES DE SEÇÕES
// ============================================================================

const SECTION_DEFS = [
  {
    key: "marca",
    title: "Marca e Identidade",
    singular: "identidade",
    icon: "sparkle",
    fields: [
      { key: "vaultName", label: "Nome do Cofre", type: FIELD_TYPES.TEXT, placeholder: "Ex: Codex Arumã", wide: true },
      { key: "vaultSlogan", label: "Slogan ou Subtítulo", type: FIELD_TYPES.TEXT, placeholder: "Ex: Macerando memórias", wide: true },
      imageField("brandLogo", "Logo (substitui o quadrado colorido)"),
      textareaField("brandMission", "Missão ou Posicionamento", { placeholder: "Descreva a essência da sua marca." }),
      textareaField("brandVoice", "Tom de Voz", { placeholder: "Como a sua marca se comunica? Ex: poética, técnica, acolhedora." }),
      selectField("fontUiPreset", "Fonte da interface", BRAND_FONT_OPTIONS),
      selectField("fontDisplayPreset", "Fonte de títulos", BRAND_FONT_OPTIONS),
      fontField("fontUiFile", "Arquivo de fonte da interface", { presetKey: "fontUiPreset" }),
      fontField("fontDisplayFile", "Arquivo de fonte dos títulos", { presetKey: "fontDisplayPreset" }),
      { key: "colorPrimary", label: "Cor Primária (Sálvia)", type: FIELD_TYPES.COLOR },
      { key: "colorSecondary", label: "Cor Secundária (Cobre)", type: FIELD_TYPES.COLOR },
      { key: "colorAccent1", label: "Cor de Destaque 1 (Azul)", type: FIELD_TYPES.COLOR },
      { key: "colorAccent2", label: "Cor de Destaque 2 (Poente)", type: FIELD_TYPES.COLOR },
      { key: "colorAccent3", label: "Cor de Destaque 3 (Âmbar)", type: FIELD_TYPES.COLOR },
      { key: "colorPaper", label: "Cor de Fundo (Tema Claro)", type: FIELD_TYPES.COLOR },
      { key: "colorSurface", label: "Cor de Superfície (Tema Claro)", type: FIELD_TYPES.COLOR },
      { key: "colorPaperDark", label: "Cor de Fundo (Tema Escuro)", type: FIELD_TYPES.COLOR },
      { key: "colorSurfaceDark", label: "Cor de Superfície (Tema Escuro)", type: FIELD_TYPES.COLOR },
      selectField("brandDensity", "Densidade da interface", ["Confortável", "Compacta", "Ampla"]),
      selectField("brandTone", "Tom visual", ["Natural", "Editorial", "Técnico", "Laboratório", "Noturno"]),
      selectField("surfaceStyle", "Acabamento das superfícies", ["Suave", "Vidro", "Marcado"]),
      selectField("sidebarStyle", "Estilo da navegação lateral", ["Imersiva", "Sólida", "Minimalista"]),
      selectField("backgroundStyle", "Atmosfera do fundo", ["Bruma Botânica", "Grão Editorial", "Grade Técnica", "Aura Noturna", "Limpo"]),
      selectField("radiusStyle", "Perfil dos cantos", ["Arredondado", "Reto", "Orgânico"]),
      selectField("shadowStyle", "Profundidade visual", ["Suave", "Alta", "Nítida"]),
    ],
    tableColumns: []
  },
  {
    key: "dashboard",
    title: "Visão geral",
    singular: "painel",
    icon: "chart",
    fields: [],
    tableColumns: []
  },
  {
    key: "calendario",
    title: "Calendário de Processos",
    singular: "evento",
    icon: "calendar",
    fields: [],
    tableColumns: []
  },
  {
    key: "laboratorio",
    title: "Laboratório",
    singular: "laboratório",
    icon: "timer",
    fields: [],
    tableColumns: []
  },
  {
    key: "degustacao",
    title: "Degustação",
    singular: "degustação",
    icon: "sparkle",
    fields: [],
    tableColumns: []
  },
  {
    key: "materias",
    title: "Matérias-primas",
    singular: "matéria-prima",
    icon: "leaf",
    tableColumns: ["title", "codigo", "familiaPrincipal", "volatilidade", "modifiedAt"],
    fields: [
      imageField("imagem", "Imagem"),
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código"),
      textField("nomeCientifico", "Nome científico"),
      textField("nomePopular", "Nome popular"),
      selectField("parteUsada", "Parte usada", COMMON_SELECT_OPTIONS.partesMateria),
      textField("origemGeografica", "Origem geográfica"),
      selectField("familiaPrincipal", "Família olfativa principal", OLFACTORY_FAMILY_OPTIONS),
      checkboxGroupField("familiasSecundarias", "Famílias olfativas secundárias", OLFACTORY_FAMILY_OPTIONS),
      selectField("volatilidade", "Volatilidade", COMMON_SELECT_OPTIONS.volatilidade),
      selectField("intensidade", "Intensidade", COMMON_SELECT_OPTIONS.intensidade),
      selectField("persistencia", "Persistência", COMMON_SELECT_OPTIONS.persistencia),
      textField("origem", "Origem"),
      textField("fornecedor", "Fornecedor", { placeholder: "[[Nome do fornecedor]]" }),
      textareaField("descricao", "Descrição"),
      textareaField("perfil", "Perfil olfativo"),
      textareaField("compatibilidades", "Compatibilidades"),
      textareaField("incompatibilidades", "Incompatibilidades"),
      textareaField("riscoAlergia", "Risco de alergia / sensibilização"),
      textField("limiteUsoInterno", "Limite de uso interno (%)"),
      textareaField("uso", "Uso recomendado"),
      textareaField("perfilAruma", "Perfil Arumã"),
      imageField("fotoTinturaPronta", "Foto da tintura pronta"),
      textareaField("notas", "Notas pessoais")
    ]
  },
  {
    key: "tinturas",
    title: "Tinturas",
    singular: "tintura",
    icon: "flask",
    tableColumns: ["title", "codigo", "status", "materiaPrima", "custoTotal", "dataInicio", "dataFiltro"],
    fields: [
      imageField("imagem", "Imagem"),
      textField("title", "Nome", { required: true }),
      selectField("categoria", "Categoria", Object.keys(TINTURA_CATEGORY_PREFIXES)),
      textField("codigo", "Código principal"),
      textField("codigoTeste", "Código de teste"),
      textField("lote", "Lote"),
      selectField("status", "Status", ["Em maceração", "Filtrada", "Em avaliação", "Aprovada", "Arquivada"]),
      textareaField("materiaPrima", "Matéria(s)-prima(s) principal(is)", {
        placeholder: "Use [[Nome do Material]] para associar"
      }),
      selectField("tipoMateria", "Tipo de matéria", COMMON_SELECT_OPTIONS.partesMateria),
      selectField("estadoMateria", "Estado da matéria", COMMON_SELECT_OPTIONS.estadoMateria),
      numberField("massaMateriaPrima", "Massa da matéria (g)", { step: "any" }),
      textField("fornecedorOrigem", "Fornecedor / origem", { placeholder: "[[Fornecedor]] ou texto" }),
      numberField("massaMateriaPrima", "Massa da matéria (g)", { step: "any" }),
      selectField("metodo", "Método", COMMON_SELECT_OPTIONS.metodoExtracao),
      textField("solvente", "Solvente", { placeholder: "Ex: Álcool de cereais, óleo de coco" }),
      textField("grauAlcoolico", "Grau alcoólico (%)"),
      numberField("volumeSolvente", "Volume de solvente (ml)", { step: "any" }),
      textField("proporcao", "Proporção (matéria:solvente)", { placeholder: "Ex: 1:5, 1:10" }),
      textField("frascoUsado", "Frasco utilizado"),
      dateField("dataInicio", "Data de início"),
      dateField("dataFiltro", "Data de filtragem"),
      numberField("volumeFinal", "Volume final obtido (ml)", { step: "any" }),
      textField("perdaFiltragem", "Perda por filtragem (%)"),
      textField("cor", "Cor"),
      selectField("limpeza", "Aspecto / limpeza", COMMON_SELECT_OPTIONS.limpeza),
      selectField("forca", "Força olfativa", COMMON_SELECT_OPTIONS.intensidade),
      textareaField("avaliacaoOlfativa", "Avaliação olfativa geral"),
      textareaField("testeEmFita", "Teste em fita olfativa"),
      textareaField("testeEmPele", "Teste em pele"),
      textareaField("evolucao7", "Evolução aos 7 dias"),
      textareaField("evolucao30", "Evolução aos 30 dias"),
      textareaField("evolucao60", "Evolução aos 60 dias"),
      textareaField("evolucao90", "Evolução aos 90 dias"),
      textField("risco", "Riscos e segurança", { placeholder: "Ex: fototóxico, alergênico" }),
      textField("limiteUsoIFRA", "Limite de uso IFRA (%)"),
      selectField("valeRepetir", "Vale a pena repetir?", ["Sim", "Não", "Talvez, com ajustes"]),
      textareaField("proximoAjuste", "Sugestão para próximo ajuste"),
      numberField("custoMateriaPrima", "Custo da matéria-prima (R$)", { step: "any", placeholder: "Calculado automaticamente", readonly: true }),
      numberField("custoSolvente", "Custo do solvente (R$)", { step: "any", placeholder: "Calculado automaticamente", readonly: true }),
      numberField("custoTotal", "Custo total da tintura (R$)", { step: "any", placeholder: "Calculado automaticamente", readonly: true }),
      textareaField("notas", "Notas adicionais")
    ]
  },
  {
    key: "acordes",
    title: "Acordes",
    singular: "acorde",
    icon: "layers",
    tableColumns: ["title", "codigo", "status", "intencao", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código principal"),
      textField("codigoTeste", "Código de teste"),
      selectField("status", "Status", COMMON_SELECT_OPTIONS.statusCriativo),
      textareaField("intencao", "Intenção olfativa"),
      formulaTableField("formula", "Fórmula"),
      textareaField("resultado", "Resultado"),
      textareaField("ajustes", "Ajustes futuros"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "assinaturas",
    title: "Assinaturas",
    singular: "assinatura",
    icon: "signature",
    tableColumns: ["title", "codigo", "fundador", "status", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código principal"),
      textField("codigoTeste", "Código de teste"),
      textField("fundador", "Fundador / autor"),
      selectField("status", "Status", COMMON_SELECT_OPTIONS.statusCriativo),
      textareaField("intencao", "Intenção olfativa"),
      formulaTableField("formula", "Fórmula estruturada"),
      textareaField("materiais", "Materiais usados"),
      textareaField("resultado", "Resultado"),
      textareaField("ajustes", "Ajustes futuros"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "perfumes",
    title: "Fragrâncias",
    singular: "fragrância",
    icon: "bottle",
    tableColumns: ["title", "codigo", "status", "versao", "colecao", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código principal"),
      textField("versao", "Versão"),
      textField("lote", "Lote"),
      selectField("status", "Status", COMMON_SELECT_OPTIONS.statusProduto),
      selectField("colecao", "Coleção", ["Sereno", "Solaris", "Poente", "Outra"]),
      textareaField("briefing", "Briefing"),
      textareaField("conceito", "História / conceito"),
      textareaField("saida", "Notas de saída"),
      textareaField("corpo", "Notas de corpo"),
      textareaField("fundo", "Notas de fundo"),
      formulaTableField("formula", "Fórmula"),
      selectField("concentracao", "Concentração", COMMON_SELECT_OPTIONS.concentracao),
      selectField("base", "Base", COMMON_SELECT_OPTIONS.base),
      textField("corFragrancia", "Cor da fragrância"),
      textField("estabilidade", "Estabilidade"),
      textField("maturacao", "Tempo de maturação", { placeholder: "Ex: 30 dias" }),
      textField("fixacao", "Fixação (em horas)"),
      selectField("projecao", "Projeção", COMMON_SELECT_OPTIONS.projecao),
      selectField("sillage", "Rastro (sillage)", COMMON_SELECT_OPTIONS.sillage),
      textField("publico", "Público / ocasião"),
      textField("custo", "Custo por frasco"),
      textField("preco", "Preço sugerido"),
      textField("embalagem", "Embalagem"),
      textareaField("ritual", "Ritual de uso"),
      textareaField("textoComercial", "Texto comercial"),
      textareaField("textoPoetico", "Texto poético"),
      checkboxGroupField("prontoParaLancamento", "Checklist de lançamento", [
        "Fórmula finalizada e testada",
        "Custo calculado",
        "Testes de estabilidade OK",
        "Embalagem definida",
        "Textos poético/comercial prontos",
        "Fotos do produto tiradas",
        "Ficha de segurança revisada",
        "Lote registrado"
      ]),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "produtos",
    title: "Produtos",
    singular: "produto",
    icon: "package",
    tableColumns: ["title", "codigo", "tipo", "preco", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código"),
      textField("tipo", "Tipo"),
      textField("linha", "Linha / coleção"),
      textField("preco", "Preço sugerido"),
      textField("custo", "Custo estimado"),
      formulaTableField("formula", "Fórmula"),
      selectField("base", "Base", COMMON_SELECT_OPTIONS.base),
      selectField("concentracao", "Concentração", COMMON_SELECT_OPTIONS.concentracao),
      textField("embalagem", "Embalagem"),
      textField("lotePiloto", "Lote piloto"),
      checkboxGroupField("checklistTestes", "Checklist de testes", [
        "Estabilidade",
        "Compatibilidade de embalagem",
        "Sensorial/Olfativo",
        "Cor/Aparência"
      ]),
      textareaField("descricao", "Descrição"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "embalagens",
    title: "Embalagens e Insumos",
    singular: "embalagem",
    icon: "package",
    tableColumns: ["title", "codigo", "categoria", "material", "fornecedor", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código"),
      selectField("categoria", "Categoria", ["Frasco", "Tampa", "Válvula", "Rótulo", "Caixa", "Refil", "Batoque", "Pump", "Acessório", "Insumo", "Outro"]),
      textField("tipo", "Tipo / modelo"),
      textField("material", "Material", { placeholder: "Ex: vidro, alumínio, PET, papel" }),
      textField("capacidade", "Capacidade / volume", { placeholder: "Ex: 10 ml, 30 ml, 250 g" }),
      textField("corAcabamento", "Cor / acabamento"),
      textField("fornecedor", "Fornecedor", { placeholder: "[[Nome do fornecedor]]" }),
      textareaField("compativelCom", "Compatível com", {
        placeholder: "Use [[Fragrância]], [[Produto]] ou outra ficha para relacionar"
      }),
      textField("custoUnitario", "Custo unitário"),
      textField("pedidoMinimo", "Pedido mínimo"),
      textField("linkCompra", "Link de compra"),
      textareaField("descricao", "Descrição / especificações"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "estoque",
    title: "Estoque",
    singular: "item (matéria-prima, tintura, acorde, insumo, etc.)",
    icon: "box",
    tableColumns: ["title", "quantidadeAtual", "unidade", "status", "validade"],
    fields: [
      textField("title", "Nome (matéria-prima, tintura, acorde, insumo, etc.)", {
        required: true,
        autocomplete: true,
        placeholder: "[[Nome da matéria-prima, tintura, acorde, insumo...]]"
      }),
      textareaField("referencias", "Referências relacionadas", {
        placeholder: "Use [[Matéria-prima]], [[Tintura]], [[Químico]], [[Fragrância]], [[Produto]], [[Embalagem]] ou outras fichas"
      }),
      numberField("quantidadeAtual", "Quantidade atual", { step: "any" }),
      selectField("unidade", "Unidade", COMMON_SELECT_OPTIONS.unidades),
      numberField("quantidadeMinima", "Quantidade mínima para alerta", { step: "any" }),
      selectField("status", "Status", ["OK", "Em uso", "Acabando", "Vencido", "Reservado"]),
      dateField("validade", "Data de validade"),
      dateField("dataCompra", "Data da compra"),
      textField("preco", "Preço pago"),
      textField("fornecedor", "Fornecedor", { placeholder: "[[Nome do fornecedor]]" }),
      textField("link", "Link de compra"),
      textareaField("observacao", "Observação de qualidade")
    ]
  },
  {
    key: "ensaios",
    title: "Ensaios",
    singular: "ensaio",
    icon: "file",
    tableColumns: ["title", "data", "modifiedAt"],
    fields: [
      textField("title", "Título", { required: true }),
      dateField("data", "Data"),
      textareaField("conteudo", "Conteúdo"),
      textareaField("conclusoes", "Conclusões"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "fornecedores",
    title: "Fornecedores",
    singular: "fornecedor",
    icon: "users",
    tableColumns: ["title", "categoria", "contato", "website", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("categoria", "Categoria"),
      textField("contato", "Contato"),
      textField("website", "Website"),
      textField("cidade", "Cidade / estado"),
      textField("prazoEntrega", "Prazo médio de entrega"),
      textareaField("informacoes", "Informações"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "quimicos",
    title: "Químicos Aromáticos",
    singular: "químico",
    icon: "atom",
    tableColumns: ["title", "codigo", "origem", "modifiedAt"],
    fields: [
      textField("title", "Nome", { required: true }),
      textField("codigo", "Código"),
      textField("formula", "Fórmula química"),
      textField("cas", "CAS"),
      textField("origem", "Origem"),
      textField("diluicaoPadrao", "Diluição padrão"),
      textareaField("descricao", "Descrição"),
      textareaField("propriedades", "Propriedades"),
      textareaField("uso", "Uso recomendado"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "links",
    title: "Links Úteis",
    singular: "link",
    icon: "link",
    tableColumns: ["title", "url", "categoria", "status", "modifiedAt"],
    fields: [
      textField("title", "Título", { required: true }),
      textField("url", "URL"),
      selectField("categoria", "Categoria", ["Fornecedor", "Artigo", "Pesquisa", "IFRA / Segurança", "Inspiração", "Compra", "Livro", "Vídeo", "Outro"]),
      selectField("tipo", "Tipo de fonte", ["Referência", "Compra", "Fornecedor", "Regulatório", "Inspiração", "Técnico", "Outro"]),
      selectField("status", "Status", ["A revisar", "Confiável", "Favorita", "Arquivada"]),
      textareaField("associadoA", "Associado a", {
        placeholder: "Use [[Nome da ficha]] para conectar este link ao cofre"
      }),
      dateField("ultimaConsulta", "Última consulta"),
      textareaField("descricao", "Descrição"),
      textareaField("notas", "Notas")
    ]
  },
  {
    key: "biblioteca",
    title: "Biblioteca Olfativa",
    singular: "referência",
    icon: "book",
    tableColumns: ["title", "autor", "tipo", "modifiedAt"],
    fields: [
      textField("title", "Título", { required: true }),
      textField("autor", "Autor"),
      textField("tipo", "Tipo"),
      textField("ano", "Ano"),
      textareaField("resumo", "Resumo"),
      textareaField("notas", "Notas pessoais")
    ]
  },
  {
    key: "grafo",
    title: "Grafo de Ligações",
    singular: "grafo",
    icon: "network",
    fields: [],
    tableColumns: []
  },
  {
    key: "configuracoes",
    title: "Configurações",
    singular: "configuração",
    icon: "settings",
    fields: [],
    tableColumns: []
  },
  {
    key: "lixeira",
    title: "Lixeira",
    singular: "item excluído",
    icon: "trash",
    fields: [],
    tableColumns: []
  }
];

// ============================================================================
// PÓS-PROCESSAMENTO
// ============================================================================

function cloneField(field) {
  return {
    ...field,
    options: Array.isArray(field.options) ? [...field.options] : field.options
  };
}

function hasField(sectionDef, key) {
  return sectionDef.fields.some(field => field.key === key);
}

function applyAutocomplete(sectionDef) {
  sectionDef.fields.forEach(field => {
    const canAutocomplete = [FIELD_TYPES.TEXT, FIELD_TYPES.TEXTAREA].includes(field.type);

    if (canAutocomplete && ASSOCIATIVE_FIELD_KEYS.has(field.key)) {
      field.autocomplete = true;

      if (!field.placeholder && field.type === FIELD_TYPES.TEXTAREA) {
        field.placeholder = "Use [[Nome da ficha]] para associar";
      }
    }
  });
}

function injectCommonFields(sectionDef) {
  if (UTILITY_SECTION_KEYS.has(sectionDef.key)) return;
  if (!Array.isArray(sectionDef.fields) || sectionDef.fields.length === 0) return;

  const fieldsToInsert = commonFields
    .filter(field => !hasField(sectionDef, field.key))
    .map(cloneField);

  if (fieldsToInsert.length === 0) return;

  const lastNotasIndex = sectionDef.fields.reduce((lastIdx, field, idx) => {
    return field.key && field.key.toLowerCase().includes("notas") ? idx : lastIdx;
  }, -1);

  if (lastNotasIndex !== -1) {
    sectionDef.fields.splice(lastNotasIndex, 0, ...fieldsToInsert);
  } else {
    sectionDef.fields.push(...fieldsToInsert);
  }
}

function normalizeSectionDefinitions() {
  const orderMap = new Map(SECTION_ORDER.map((key, index) => [key, index]));

  SECTION_DEFS.sort((a, b) => {
    const orderA = orderMap.has(a.key) ? orderMap.get(a.key) : 999;
    const orderB = orderMap.has(b.key) ? orderMap.get(b.key) : 999;
    return orderA - orderB;
  });

  SECTION_DEFS.forEach(def => {
    if (!Array.isArray(def.fields)) def.fields = [];
    if (!Array.isArray(def.tableColumns)) def.tableColumns = [];

    applyAutocomplete(def);
    injectCommonFields(def);
  });
}

normalizeSectionDefinitions();
