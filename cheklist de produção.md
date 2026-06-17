Analisei os 3 arquivos: `app.js`, `index.html` e `style.css`. O projeto já está bem acima de um “HTML simples”: tem cofre criptografado, categorias, backlinks, grafo, importação/exportação e identidade visual da Arumã. Mas tem pontos críticos para corrigir antes de usar como sistema principal.   

## Checklist completo de melhorias
### 1. Correções e Melhorias de Funcionalidade
* [x] Validar melhor arquivos importados: checar versão, estrutura, tamanho e tipo antes de substituir o cofre atual.
* [x] Adicionar confirmação forte antes de importar: “digite IMPORTAR” para evitar perda acidental.
* [x] Criar backup automático antes de qualquer importação destrutiva.
* [x] Adicionar tratamento visual para erro de salvamento no `localStorage`, principalmente se o armazenamento estiver cheio.

### 4. Melhorias para tinturas

* [x] Campo “solvente”: álcool de cereais, óleo de coco, cachaça, glicerina etc.
* [x] Campo “grau alcoólico”.
* [x] Campo “proporção”: exemplo 1:5, 10%, 20%.
* [x] Campo “massa da matéria-prima”.
* [x] Campo “volume final obtido”.
* [x] Campo “perda por filtragem”.
* [x] Campo “tipo de matéria”: casca, semente, flor, resina, folha, raiz.
* [x] Campo “estado”: fresco, seco, triturado, inteiro.
* [x] Campo “método”: maceração fria, infusão quente, enfleurage, óleo, álcool.
* [x] Campo “frasco usado”.
* [x] Campo “lote”.
* [x] Campo “fornecedor/origem”.
* [x] Campo “risco”: fototóxico, alergênico, irritante, desconhecido.
* [x] Campo “IFRA/limite de uso” para matérias compradas.
* [x] Campo “avaliação olfativa”: saída, coração, fundo.
* [x] Campo “força”: fraca, média, intensa.
* [x] Campo “limpeza”: limpa, turva, resinosa, com sedimento.
* [x] Campo “cor”.
* [x] Campo “teste em fita”.
* [x] Campo “teste em pele”.
* [x] Campo “vale repetir?”.
* [x] Campo “próximo ajuste”.
* [x] Alerta automático para filtragem: 7, 30, 60, 90 dias.
* [x] Dashboard com tinturas vencidas/pendentes de avaliação.

### 5. Melhorias para acordes

* [x] Transformar fórmula em tabela estruturada, não só textarea.
* [x] Campos por linha: material, diluição, quantidade, porcentagem, função.
* [x] Cálculo automático de porcentagem.
* [x] Cálculo automático para lote de 1 g, 5 g, 10 g, 30 g.
* [x] Campo “família do acorde”.
* [x] Campo “intenção”: couro, fumo, chuva, mandacaru, sereno etc.
* [x] Campo “status”: rascunho, teste 1, teste 2, aprovado, arquivado.
* [x] Campo “problema percebido”: doce demais, seco demais, fraco, sujo etc.
* [x] Campo “ajuste sugerido”.
* [x] Botão “duplicar como nova versão”.
* [x] Comparador entre versões: ACFUN01-T01 vs ACFUN01-T02.
* [x] Campo “usado em quais perfumes”.
* [x] Campo “materiais-chave”.
* [x] Campo “assinatura Arumã?” sim/não.

### 6. Melhorias para perfumes/fragrâncias

* [x] Separar perfume de fórmula.
* [x] Campo “briefing”.
* [x] Campo “história/conceito”.
* [x] Campo “pirâmide”: saída, corpo, fundo.
* [x] Campo “concentração”: splash, colônia, EDT, EDP, sólido, óleo.
* [x] Campo “base”: álcool, óleo, balm, creme.
* [x] Campo “versão”.
* [x] Campo “lote”.
* [x] Campo “estabilidade”.
* [x] Campo “maturação”.
* [x] Campo “fixação”.
* [x] Campo “projeção”.
* [x] Campo “sillage”.
* [x] Campo “custo por frasco”.
* [x] Campo “preço sugerido”.
* [x] Campo “público/ocasião”.
* [x] Campo “coleção”: Sereno, Solaris, Poente etc.
* [x] Campo “cor da fragrância”.
* [x] Campo “embalagem”.
* [x] Campo “ritual de uso”.
* [x] Campo “texto comercial”.
* [x] Campo “texto poético”.
* [x] Campo “pronto para lançamento?” com checklist próprio.

### 7. Matérias-primas

* [x] Adicionar nome científico.
* [x] Adicionar nome popular.
* [x] Adicionar parte usada.
* [x] Adicionar origem geográfica.
* [x] Adicionar família olfativa principal.
* [x] Adicionar 2 ou 3 subfamílias.
* [x] Adicionar volatilidade: saída, coração, fundo.
* [x] Adicionar intensidade.
* [x] Adicionar persistência.
* [x] Adicionar compatibilidades.
* [x] Adicionar incompatibilidades.
* [x] Adicionar risco de alergia.
* [x] Adicionar limite de uso interno.
* [x] Adicionar estoque.
* [x] Adicionar preço pago.
* [x] Adicionar fornecedor.
* [x] Adicionar link de compra.
* [x] Adicionar foto da matéria-prima.
* [x] Adicionar foto da tintura pronta.
* [x] Criar “perfil Arumã”: como essa matéria entra na linguagem da marca.

### 8. Estoque e compras

* [x] Criar seção “Estoque”.
* [x] Quantidade atual.
* [x] Unidade: g, ml, gotas, frascos.
* [x] Quantidade mínima.
* [x] Alerta de reposição.
* [x] Validade.
* [x] Data de compra.
* [x] Preço.
* [x] Fornecedor.
* [x] Link.
* [x] Observação de qualidade.
* [x] Status: em uso, acabando, vencido, reservado.
* [x] Cálculo de custo por fórmula.
* [x] Lista de compras automática.

### 9. Experiência de uso

* [x] Busca global em todas as seções, não apenas na seção atual.
* [x] Filtros por família, status, data, tags e coleção.
* [x] Ordenação por nome, data, modificação, código.
* [x] Visualização em tabela.
* [x] Visualização em cards.
* [x] Visualização de calendário para tinturas.
* [x] Favoritos no topo.
* [x] Atalhos de teclado: novo, salvar, buscar.
* [x] Autosave com indicador “salvo”.
* [x] Aviso de alterações não salvas mais bonito que `confirm()`.
* [x] Modal próprio para excluir, importar e descartar.
* [x] Melhorar uso no celular.
* [x] Criar modo escuro.
* [x] Criar modo “laboratório”: tela limpa só com fórmula e cronômetro.
* [x] Criar modo “degustação”: avaliação olfativa guiada.

### 10. Grafo e backlinks

* [x] Mostrar cores por seção.
* [x] Mostrar tamanho do nó por número de conexões.
* [x] Filtrar grafo por coleção.
* [x] Filtrar grafo por família olfativa.
* [x] Clicar no nó e abrir prévia lateral.
* [x] Mostrar links quebrados.
* [x] Criar lista de notas órfãs.
* [x] Criar lista de notas muito conectadas.
* [x] Permitir criar nota a partir de link inexistente.
* [x] Mostrar backlinks em todas as seções.
* [x] Diferenciar relação manual de relação automática.

### 11. Visual/identidade Arumã

* [x] Refinar tipografia com fonte de título mais editorial.
* [x] Usar textura sutil de papel, fibra, barro ou palha.
* [x] Criar paleta Arumã: verde sereno, bege solar, marrom poente, cobre, âmbar.
* [x] Trocar ícones genéricos por símbolos próprios.
* [x] Criar marca no topo com estrela de 4 pontas.
* [x] Criar cards com sensação de ficha de laboratório artesanal.
* [x] Criar etiquetas visuais para lotes.
* [x] Criar selo “macerando memórias”.
* [x] Criar dashboard com linguagem mais poética.
* [x] Melhorar microcopy: “Novo registro” pode virar “Nova ficha”.
* [x] Criar tela inicial mais ritualística, menos genérica.

### 12. Performance e manutenção

* [x] Dividir `app.js` em módulos.
* [x] Separar: crypto, storage, render, editor, graph, search, schema.
* [ ] Evitar recriar HTML inteiro a cada alteração.
* [x] Criar funções utilitárias para escapar HTML.
* [ ] Criar testes básicos.
* [ ] Usar ESLint/Prettier.
* [x] Criar `README.md`.
* [x] Criar changelog.
* [ ] Criar pasta `/data` para exemplos.
* [x] Criar pasta `/docs` com manual de uso.
* [ ] Criar arquivo de configuração da biblioteca olfativa.
* [x] Criar rotina de backup semanal manual.

## Prioridade máxima

1. Corrigir o bug do `showMessage`.
2. [ ] Corrigir o IV da criptografia. (adiado para o final)
3. [x] Sanitizar `innerHTML`.
4. [x] Melhorar importação/exportação.
5. [x] Transformar fórmulas em tabelas calculáveis.
6. [x] Criar estoque, custos e lotes.
7. [x] Melhorar tinturas com ficha técnica real.
8. [x] Criar busca global e filtros.
9. [x] Adicionar histórico de versões.
10. [x] Polir visualmente para ficar com cara de “Codex Arumã”, não só app genérico.

O sistema está com uma base muito boa. Ele só precisa sair de “vault funcional” para “laboratório olfativo completo”.
