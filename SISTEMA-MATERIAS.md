# 📋 Sistema de Matérias-Primas - GUIA COMPLETO

## ✨ Novas Funcionalidades

### 1️⃣ **Código Automático para Matérias (MP01, MP02, ...)**

Ao criar uma **nova matéria-prima**, o campo **Código** é pré-preenchido automaticamente:

```
Matéria 1: Bergamota Italiana  → Código: MP01 (automático)
Matéria 2: Lavanda Francesa    → Código: MP02 (automático)
Matéria 3: Cedro Virginiano    → Código: MP03 (automático)
```

**Como funciona:**
- Clique "Novo" na seção **Matérias-primas**
- Campo **Código** vem com `MP01`, `MP02`, etc.
- Você pode editar se quiser
- Ao editar uma existente, mantém seu código original

---

### 2️⃣ **Categorias de Famílias Olfativas** 

Campo **"Família olfativa"** agora é um dropdown com 10 categorias profissionais:

```
📌 Especiarias
📌 Amadeiradas
📌 Balsâmicas e Resinosas
📌 Aromáticas e Herbais
📌 Florais
📌 Coníferas
📌 Couro e Tabaco
📌 Verdes
📌 Âmbar e Orientais
📌 Gourmand
📌 Incensados
```

**Exemplo:**
```
Matéria: Pimenta Preta
Família: Especiarias ← Selecione da lista
Perfil: Picante, seca, amadeirada
```

---

### 3️⃣ **Autocomplete em Ligações [[Nota]]**

Agora ao digitar em campos de **Perfil olfativo**, **Uso recomendado** e **Notas**, aparece autocomplete:

#### Como usar:

1. Abra uma matéria-prima
2. Clique no campo **Perfil olfativo**
3. Digite `[[` para iniciar ligação
4. Digite o nome da nota que quer linkar
5. Sugestões aparecem automaticamente!

**Exemplo:**
```
No campo "Perfil olfativo", digitar:

  Esta Pimenta é usada em [[Acorde
  
→ Aparecem sugestões:
  • Acorde Fresh Citrus
  • Acorde Floral V2
  • etc.

Escolha uma e complete com ]]
```

#### Campos com autocomplete:
- ✅ **Perfil olfativo** - descrever usando ligações
- ✅ **Uso recomendado** - citar onde usar
- ✅ **Notas pessoais** - adicionar contexto

---

### 4️⃣ **Dados de Materiais Pré-carregados**

Cada categoria tem materiais e perfis sugeridos:

#### 🌶️ Especiarias
| Material | Perfil |
|----------|--------|
| Pimenta Preta | Picante, seca, amadeirada |
| Pimenta Rosa | Especiada, frutada, floral |
| Noz-Moscada | Quente, âmbar, especiada |
| Pichuri | Canela, cumaru, tabaco doce |
| Anis Estrelado | Anisado, licoroso |
| Sementes de Imburana | Baunilhada, especiada, gourmand |

#### 🪵 Amadeiradas
| Material | Perfil |
|----------|--------|
| Cedro | Madeira seca e elegante |
| Jatobá | Madeira melada, couro suave |
| Mulungu | Amadeirado-terroso |
| Palo Santo | Madeira doce, incensada |

#### 🏵️ Balsâmicas e Resinosas
| Material | Perfil |
|----------|--------|
| Breu-branco | Incenso amazônico, cítrico |
| Benjoim | Baunilha, âmbar, doce |
| Mirra | Balsâmica, medicinal |
| Casca de Angico | Resinosa, melada |
| Casca de Aroeira | Balsâmica e apimentada |

#### 🌿 Aromáticas e Herbais
| Material | Perfil |
|----------|--------|
| Alfazema | Aromática, floral |
| Artemísia | Verde, amarga |
| Alecrim do Campo | Aromático, herbal |
| Quebra-pedra | Verde, mineral |
| Zimbro | Aromático, conífero |

#### 🌸 Florais
| Material | Perfil |
|----------|--------|
| Hibisco | Floral ácido, chá vermelho |
| Alfazema Floral | Floral aromático |
| Pimenta Rosa Floral | Floral rosada |

#### 🌲 Coníferas
| Material | Perfil |
|----------|--------|
| Zimbro | Pinho, gin |
| Cedro | Madeira seca |
| Breu-branco | Resina fresca e cítrica |

#### 👜 Couro e Tabaco
| Material | Perfil |
|----------|--------|
| Barbatimão | Couro, chá preto |
| Angico | Couro, mel |
| Jatobá | Couro suave |
| Pichuri | Tabaco doce |
| Imburana | Fava tonka, tabaco, baunilha |

#### 💚 Verdes
| Material | Perfil |
|----------|--------|
| Artemísia | Verde amarga |
| Quebra-pedra | Verde mineral |
| Alecrim do Campo | Verde aromático |

#### 🟧 Âmbar e Orientais
| Material | Perfil |
|----------|--------|
| Benjoim | Âmbar doce |
| Mirra | Âmbar seco |
| Noz-Moscada | Especiada oriental |
| Imburana | Âmbar gourmand |
| Pichuri | Âmbar tabacado |
| Palo Santo | Âmbar amadeirado |

#### 🍫 Gourmand
| Material | Perfil |
|----------|--------|
| Imburana | Baunilha, cumaru |
| Pichuri | Canela e tabaco doce |
| Benjoim | Baunilha resinosa |
| Noz-Moscada | Especiada doce |

#### 🕯️ Incensados
| Material | Perfil |
|----------|--------|
| Breu-branco | Incenso amazônico |
| Mirra | Igreja antiga |
| Palo Santo | Incenso doce |
| Benjoim | Balsâmico |
| Angico | Resinoso-incensado |

---

## 🎯 Workflow Recomendado

### Passo 1: Criar Matérias-Primas

```
1. Clique "Novo" em Matérias-primas
2. Nome: "Pimenta Preta"
3. Código: MP01 (preenchido automaticamente)
4. Família: "Especiarias" (selecione)
5. Origem: "Vietnam"
6. Fornecedor: "Fornecedor X"
7. Perfil: "Picante, seca, amadeirada - usada em [[Acorde Fresh Citrus]]"
8. Clique "Salvar"
```

### Passo 2: Criar Tinturas

```
1. Vá a Tinturas
2. Crie uma tintura com [[Pimenta Preta]] no perfil/notas
3. As ligações funcionam em qualquer campo
4. Salve e veja no Grafo
```

### Passo 3: Visualizar Conexões

```
1. Abra a Pimenta Preta
2. Painel direito mostra todas as ligações
3. Veja quem referencia esta matéria
4. Clique no Grafo para visualizar rede completa
```

---

## 💡 Dicas Profissionais

### Use a Estrutura de Categorias

✅ **BOM:**
```
Família: Especiarias
Perfil: Picante, seca, amadeirada
Material similar: [[Pimenta Rosa]]
Usado em: [[Acorde Fresh Citrus]]
```

❌ **RUIM:**
```
Família: (deixar em branco)
Perfil: especiaria quente
```

### Ligações Consistentes

✅ **Use mesmo nome:**
```
Matéria: Pimenta Preta (MP01)
Referência: [[Pimenta Preta]]  ✓
Referência: [[Pimenta preta]]  ✓ (normaliza maiúsculas/minúsculas)
Referência: [[Pimenta Preta|pimenta mais seca]]  ✓ (alias)
```

### Perfis Descritivos

✅ **Completo:**
```
Picante, seca, amadeirada
Seco ao curar por 3 meses
Combina bem com [[Lavanda]] e [[Cedro]]
Usar máximo 5% em fórmula
```

❌ **Vago:**
```
Especiaria
Pimenta
Quente
```

---

## 🔗 Exemplos Práticos de Ligações

### Exemplo 1: Matéria conectada a Acorde

**Matéria-prima: Pimenta Preta**
```
Perfil olfativo:
  Picante, seca, amadeirada
  Muito usada em [[Acorde Fresh Citrus]] (40%)
  Também em [[Meu Perfume Summer]]
  Combina com [[Lavanda Francesa]]
```

### Exemplo 2: Perfil com recomendações

**Matéria-prima: Cedro**
```
Uso recomendado:
  • Base em [[Acordes Amadeirados]]
  • Fundo em fragrâncias [[Meu Perfume Summer]]
  • Fixador ideal para [[Acorde Fresh Citrus]]
  • Não misturar com [[Anis Estrelado]]
```

### Exemplo 3: Notas pessoais conectadas

**Matéria-prima: Lavanda Francesa**
```
Notas pessoais:
  Fornecedor: [[Fornecedor Premium]]
  Lote: 2024-Q1
  Usada em ensaio [[Teste de Compatibilidade V2]]
  Crítica: Funciona bem em [[Acorde Floral Branco]]
```

---

## ⚙️ Recursos Técnicos

### Auto-preenchimento do Código

- Padrão: `MP01`, `MP02`, `MP03`, ...
- Sequência automática
- Editar após criar se necessário
- Atualiza em cada nova matéria

### Autocomplete em Tempo Real

- Ativa ao digitar `[[`
- Filtra por nome, código, tag e seção
- Ignora acentos e maiúsculas/minúsculas
- Mostra até 15 sugestões
- Clique na sugestão ou selecione pelo campo

### Validação de Ligações

- ✅ Links azuis = nota existe
- ❌ Links vermelhos = não existe ainda
- Backlinks automáticos
- Menções textuais aparecem como associações possíveis
- Grafo mostra ligações, menções e links quebrados

---

## 📊 Estatísticas

Seu vault pode rastrear:
- Matérias-primas: ILIMITADO
- Categorias/Famílias: 11 pré-definidas
- Ligações por nota: ILIMITADAS
- Auto-conexões detectadas: SIM

---

## 🆘 Troubleshooting

**P: Autocomplete não aparece?**
R: Digite `[[` em campos associativos. Em áreas longas, o app usa um menu próprio de sugestões.

**P: Código não preenche automaticamente?**
R: Apenas em NOVA matéria. Editar existente mantém código anterior.

**P: Ligação não funciona?**
R: Verifique se existe uma ficha com esse título ou código. O sistema ignora diferenças de acento e maiúsculas/minúsculas.

**P: Qual a melhor família para X material?**
R: Consulte a tabela acima ou pesquise online por "olfactory families".

---

## 🚀 Próximas Melhorias

- [ ] Importar dados de matérias pré-prontos
- [ ] Gráfico de compatibilidade entre matérias
- [ ] Sugestões inteligentes por família
- [ ] Histórico de mudanças por matéria
- [ ] Exportar fórmulas com ligações

---

**Última atualização:** v2.0.1  
**Status:** Completo e funcional ✅
