# 🔗 Guia Rápido: Sistema de Ligações

## O que são ligações?

Ligações são referências entre notas usando a sintaxe `[[Nome da Nota]]`. 
É como ter um "wiki" pessoal conectado!

## Criando Ligações

### Sintaxe Básica
```
Texto normal [[Nota Relacionada]] mais texto normal.
```

### Exemplos Reais

**Em uma Tintura:**
```
Matéria-prima: [[Bergamota Italiana Orgânica]]
Álcool usado: [[Álcool de Cereais 96%]]
Variação: [[Tintura de Bergamota - Versão 2]]
```

**Em um Acorde:**
```
Composição:
- [[Tintura de Bergamota]] 40%
- [[Tintura de Lavanda]] 35%
- [[Tintura de Cedro]] 25%

Usado em:
[[Meu Perfume Favorito]]
[[Colônia Fresh Air]]
```

**Em uma Fragrância:**
```
Acordes:
- Topo: [[Acorde Cítrico Fresco]] 30%
- Coração: [[Acorde Floral Branco]] 40%
- Fundo: [[Acorde Amadeirado]] 30%

Origem: [[Conceito de Fragrância - Verão 2024]]
Inspiração: [[Notas de Viagem a Grécia]]
Testado em: [[Ensaio - Reações de Amigos]]
```

## Como Funciona

### Links Válidos (Azuis)
```
[[Nome da Nota Existente]]
                    ↓
Quer dizer: Esta nota existe no seu vault
Clique para abrir!
```

### Links Inválidos (Vermelhos)
```
[[Nome de Nota que Não Existe]]
                    ↓
Quer dizer: Você ainda não criou esta nota
Clique com bot. direito para criar depois
```

## Navegando com Ligações

### Método 1: Clicar no Link
1. Abra uma nota
2. Veja os links em azul nos campos de texto
3. Clique em um link azul
4. A nota correspondente abre automaticamente

### Método 2: Painel Direito
1. Abra uma nota
2. Olhe para o painel direito
3. Seção "🔀 Relacionamentos" mostra todas as ligações
4. Clique em qualquer ligação para abrir

### Método 3: Backlinks
1. Abra uma nota
2. Seção "🔗 Ligações" mostra quem aponta para esta nota
3. Clique em um backlink para ver quem a referencia

## Visualizar como Grafo

O Grafo mostra todas as suas notas como círculos conectados!

1. Clique em **"📊 Grafo"** na barra lateral esquerda
2. Cada ponto é uma nota
3. As linhas conectam notas relacionadas
4. Clique em um círculo para abrir aquela nota
5. Use os botões de controle:
   - 🔍 Ajustar zoom
   - ▶️ Alternar física (movimento)

### Cores do Grafo
- 🟣 Roxo = Acordes
- 🟠 Cobre = Fragrâncias
- 🔵 Azul = Produtos
- 🟢 Verde = Tinturas
- 🔴 Vermelho = Assinaturas

## Casos de Uso

### Use 1: Rastrear Origem
```
[Fragrância Final]
├─ [[Acorde Principal]]
│  ├─ [[Tintura X]]
│  │  └─ [[Matéria-prima X]]
│  └─ [[Tintura Y]]
│     └─ [[Matéria-prima Y]]
└─ [[Acorde Complementar]]
   └─ [[Tintura Z]]
      └─ [[Matéria-prima Z]]
```

### Use 2: Versões de Produtos
```
[[Fragrância V3]]
  └─ Evoluiu de: [[Fragrância V2]]
                 └─ Evoluiu de: [[Fragrância V1]]
```

### Use 3: Experimentos Relacionados
```
[[Ensaio - Mistura X]]
├─ Usa tinturas: [[Tintura A]], [[Tintura B]]
├─ Resultado: [[Notas Pessoais - Resultado]]
└─ Próximo passo: [[Ideia de Ensaio Futuro]]
```

### Use 4: Referências
```
[[Fornecedor Principal]]
├─ Vende: [[Bergamota Premium]]
├─ Vende: [[Álcool 96%]]
└─ Contato: email@fornecedor.com
```

## Dicas e Truques

### ✅ Boas Práticas

1. **Use o nome canônico para manter clareza**
   ```
   ✅ [[Bergamota Italiana Premium]]
   ✅ [[Bergamota Italiana Premium|bergamota cítrica]]
   ```

2. **Use títulos descritivos**
   ```
   ❌ [[Tintura 1]], [[Acorde ABC]]
   ✅ [[Tintura de Bergamota - Versão 3]], [[Acorde Floral Branco]]
   ```

3. **Crie ligações bidirecionais**
   ```
   Em [[Matéria-prima]]:
   "Usada em: [[Tintura X]], [[Tintura Y]]"
   
   Em [[Tintura X]]:
   "Contém: [[Matéria-prima]]"
   ```

4. **Organize com contexto**
   ```
   Melhor:
   [[Acorde Fresh - Versão 2]]
   [[Acorde Fresh - Versão 1]]
   
   Em vez de:
   [[Acorde V2]]
   [[Acorde V1]]
   ```

### 🎯 Estratégias Avançadas

**Estratégia 1: Sistema de Tags Simulado**
```
Em uma nota chamada "Ingredientes - Cítricos":
"Contém: [[Bergamota]], [[Limão]], [[Laranja]], [[Grapefruit]]"

Depois em cada ingrediente:
"Categoria: [[Ingredientes - Cítricos]]"
```

**Estratégia 2: Timeline**
```
[[Experimento - Ano 1]] → [[Experimento - Ano 2]] → [[Experimento - Ano 3]]
```

**Estratégia 3: Mapa de Conceito**
```
[Fragrância Principal]
├─ Inspiração: [[Viagem a Paris]]
├─ Épocas: [[Fragrância para Verão]], [[Fragrância para Inverno]]
├─ Relacionadas: [[Fragrância Alternativa]], [[Fragrância Derivada]]
└─ Status: [[Fragrâncias Finalizadas]]
```

## Limitações e Observações

⚠️ **Importante saber:**

1. Nomes são normalizados
   ```
   [[Bergamota]], [[bergamota]] e [[BERGAMOTA]] podem apontar para a mesma ficha
   ```

2. Espaços extras são limpos
   ```
   [[Bergamota]] e [[Bergamota ]] são tratados como o mesmo alvo
   ```

3. Alias é suportado
   ```
   [[Bergamota Italiana Premium|bergamota cítrica]]
   ```

4. Menções sem colchetes também são detectadas
   - Se uma ficha cita o título ou código de outra, o painel mostra como menção e permite transformar em ligação.

5. Muitas ligações = grafo lento
   - Acima de 500 nós fica mais pesado

6. Ligações apenas em campos de texto
   - Campos como Código, Data não processam ligações

5. Links circulares são permitidos
   - A → B → A (sem problema!)

## Restaurando a Partir de Ligações

Se você deletar uma nota acidentalmente:

1. **Faça rollback de backup** (se tiver)
2. **Recrie manualmente** olhando os backlinks:
   - Abra notas que apontavam para ela
   - Veja qual informação faltou
   - Recrie a nota com essas informações

## Sugestões de Workflow

### Dia a Dia

```
1. Trabalhar em nova tintura
   ↓
2. Cria nota: [[Tintura Nova XYZ]]
   ↓
3. Referencia: [[Matéria Prima ABC]] e [[Álcool Premium]]
   ↓
4. Cria acordes usando: [[Tintura Nova XYZ]]
   ↓
5. Usa em fragrância: [[Meu Novo Perfume]]
   ↓
6. Volta para tintura, vê backlinks → [[Meu Novo Perfume]]
```

### Análise

```
1. Abrir grafo
   ↓
2. Procurar padrões visuais
   ↓
3. Clicar em nós interessantes
   ↓
4. Descobrir conexões inesperadas
```

## Próximas Ideias

Você pode estender com:
- 📊 Criar notas de "Dashboard" listando ligações
- 📈 Rastrear testes e resultados
- 🗂️ Criar índices por categoria
- 🔍 Procurar por padrões

---

**Dica Final**: O poder do sistema vem de criar e manter ligações consistentes. 
Quanto melhor conectado seu vault, mais valor você extrai dele!
