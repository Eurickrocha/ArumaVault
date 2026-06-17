# 🌿 Arumã Vault - Edição Avançada

Biblioteca olfativa privada com **sistema de ligações bidirecional, grafo visual e backlinks** (estilo Obsidian).

## ✨ Recursos Principais

### 📚 Gerenciamento de Notas
- **10 seções** para organizar dados olfativos
- Matérias-primas, Tinturas, Acordes, Assinaturas, Fragrâncias, Produtos, Ensaios, Fornecedores, Químicos, Links e Biblioteca
- Criptografia AES-256-GCM com PBKDF2
- Auto-bloqueio após 15 minutos de inatividade
- Exportação/Importação de cofres criptografados

### 🔗 Sistema de Ligações (Wiki Links)
Use `[[Nome da nota]]` em qualquer campo de texto para criar ligações entre notas:
```
Esta tintura usa [[Bergamota]] e [[Lavanda]] como matérias-primas.
O acorde pode ser usado em [[Meu Perfume Especial]].
Alias também funciona: [[Bergamota Premium|bergamota de saída]].
```

#### Funcionalidades:
- ✅ **Links clicáveis** - Navegue entre notas clicando nas ligações
- ✅ **Links faltantes** - Links vermelhos indicam notas que não existem ainda
- ✅ **Backlinks automáticos** - Veja quais notas apontam para a atual
- ✅ **Menções detectadas** - Títulos e códigos citados sem `[[ ]]` aparecem como associações possíveis
- ✅ **Normalização inteligente** - Busca por ligação ignora maiúsculas/minúsculas e acentos
- ✅ **Painel de Relacionamentos** - Visualize todas as conexões de uma nota

### 📊 Grafo Visual
Visualize suas anotações como um grafo interativo (tipo Obsidian):
- Clique em "📊 Grafo" na barra lateral
- Cada círculo é uma nota
- Linhas mostram conexões entre notas
- **Cores por seção**: Acordes (roxo), Fragrâncias (cobre), Produtos (azul), etc.
- **Controles**: Zoom, alternar física, navegar

#### Como usar o Grafo:
1. Clique em um nó para abrir a nota correspondente
2. Use o botão "Ajustar zoom" para encaixar tudo na tela
3. Use "Alternar física" para ativar/desativar animações de força

### 🔀 Painel Direito (Sidebar)
Novo painel mostrando:
- **🔗 Ligações**: Notas que apontam para a atual (backlinks)
- **👁 Prévia**: Pré-visualização do conteúdo
- **🔀 Relacionamentos**: Todas as notas referenciadas nesta

Clique em qualquer ligação para abrir a nota correspondente.

### ⚡ Atalhos de Teclado
- `Ctrl+N` (ou `Cmd+N`): Criar novo registro na seção atual
- `Ctrl+F`: Buscar no cofre

### 🔐 Segurança
- **Criptografia AES-256-GCM** - Padrão militar
- **PBKDF2 com SHA-256** - 310.000 iterações
- **Armazenamento local** - Nenhum servidor envolvido
- **Auto-bloqueio** - 15 minutos sem atividade
- **Troca de senha** - Recriptografa todo o vault com nova chave
- **Export/Import** - Backup criptografado

## 🎯 Como Usar

### 1. Primeira Execução
1. Abra `index.html` no navegador
2. Crie uma **senha mestre forte**
3. Seu vault será criado e armazenado localmente

### 2. Criar Notas
1. Clique no botão **"Novo"** ou use `Ctrl+N`
2. Preencha os campos específicos da seção
3. Use `[[Nome da nota]]` para criar ligações
4. Clique **"Salvar"**

### 3. Navegar com Ligações
```
Exemplo de nota com ligações:

[Tintura] Maria Flor
- Usa [[Bergamota cítrica]] como matéria-prima
- Misturada com [[Óleo essencial de rose]]
- Variação proposta em [[Acorde Floral V2]]

Quando salvar, os nomes em [[colchetes]] ficarão clicáveis!
```

### 4. Visualizar Grafo
1. Clique em **"📊 Grafo"** na barra lateral esquerda
2. Interaja com o grafo:
   - **Arraste nós** para reorganizar
   - **Clique em um nó** para abrir a nota
   - **Zoom com scroll** ou use "Ajustar zoom"
   - **Alternar física** para ativar/desativar movimento

### 5. Exportar Backup
1. Clique em **"Exportar"** na barra lateral
2. Um arquivo `.json` criptografado será baixado
3. Guarde em local seguro

### 6. Importar Backup
1. Clique em **"Importar"**
2. Selecione arquivo `.json` exportado anteriormente
3. Digite sua senha (mesma do backup)

### 7. Mudar Senha
1. Clique em **"Senha"** na barra lateral
2. Digite senha atual e nova senha
3. Todo o vault será recriptografado com a nova chave

### 8. Bloquear Vault
- Clique em **"Bloquear"** para trancar o vault
- Será necessário digitar a senha para acessar novamente

## 📋 Seções Disponíveis

| Seção | Descrição | Código |
|-------|-----------|--------|
| **Matérias-primas** | Ingredientes olfativos | Custom |
| **Tinturas** | Macerações de ingredientes | VC, FL, ESP, MR, CFP, GRB, PTCHB |
| **Acordes** | Combinações harmônicas | ACFUN01+ |
| **Assinaturas** | Fragrâncias assinadas | ASSF01+ |
| **Fragrâncias** | Produtos finais | FRG01+ |
| **Produtos** | Itens de mercado | Custom |
| **Ensaios** | Notas e testes | Custom |
| **Fornecedores** | Contatos e informações | Custom |
| **Químicos** | Componentes sintéticos | QUIMA01+ |
| **Links** | Referências externas | Custom |
| **Biblioteca** | Livros e referências | Custom |

## 🎨 Recursos Visuais

### Codificação Automática
Certos tipos recebem códigos automáticos:
- **Tinturas**: Código por categoria (VC01, FL01, etc.)
- **Acordes**: ACFUN01, ACFUN02, ...
- **Fragrâncias**: FRG01, FRG02, ...
- **Químicos**: QUIMA01, QUIMA02, ...

### Design
- **Interface limpa** inspirada em Obsidian
- **Temas claros** com paleta de cores naturais
- **Responsivo** - Funciona em desktop e mobile
- **Acessível** - Suporte a teclado completo

## 💾 Armazenamento

### Local Storage
- Vault salvo em `localStorage` do navegador
- Cada navegador/máquina tem seu próprio vault
- Limpar dados do navegador = perder o vault
- **Sempre faça backups!**

### Estrutura de Dados
```json
{
  "salt": [byte array],
  "iv": [byte array],
  "iterations": 310000,
  "encrypted": [criptografado],
  "exportDate": "ISO date"
}
```

## ⚙️ Configuração Técnica

### Criptografia
- **Algoritmo**: AES-256-GCM
- **Derivação**: PBKDF2-SHA256 (310.000 iterações)
- **IV**: 12 bytes aleatórios
- **Salt**: 16 bytes aleatórios

### Dependências
- `vis.js` (v4.21.0) - Para grafo interativo
- Web Crypto API (nativo no navegador)

### Compatibilidade
- Chrome/Edge 91+
- Firefox 88+
- Safari 15+
- Opera 77+

## 🔒 Boas Práticas de Segurança

1. **Use uma senha forte**: Mínimo 12 caracteres, mix de tipos
2. **Faça backups regulares**: Use a função de exportação
3. **Guarde backups em local seguro**: HD externo, nuvem criptografada
4. **Não compartilhe a senha**: É a chave para tudo
5. **Use em máquina confiável**: Não use em públicos/compartilhados
6. **Limpe cache regularmente**: Especialmente em navegadores compartilhados

## 🐛 Troubleshooting

### Esqueci minha senha
- **Solução**: Não há recuperação. Use backup mais recente se disponível.

### Grafo não aparece
- Verifique se há ligações no seu vault
- Certifique-se que `vis.js` foi carregado (abra console)
- Experimente recarregar a página

### Vault corrompido
- Tente importar um backup anterior
- Se não houver backup, inicie novo vault

### Performance lenta com muitos registros
- Normal com 1000+ registros
- Grafo com 500+ nós pode ficar lento
- Use filtros para reduzir escopo

## 📝 Exemplos de Uso

### Exemplo 1: Rastreando uma Tintura
```
[Tintura] Tintura de Bergamota - VC01

Matéria-prima: [[Bergamota Italiana]]
Concentração: 30%
Status: Filtrada aos 45 dias

Evolução aos 7 dias:
- Cor verde-claro
- Aroma bem definido

Acordes usando esta tintura:
- [[Acorde Fresh Citrus]]
- [[Acorde Mediterranean]]
```

### Exemplo 2: Rastreando um Acorde
```
[Acorde] Mediterranean Fresh

Tinturas:
- [[Tintura de Bergamota - VC01]] 40%
- [[Tintura de Limão Verde - VC03]] 30%
- [[Tintura de Lavanda - FL02]] 20%
- [[Tintura de Pimenta Rosa - ESP01]] 10%

Fragrâncias usando este acorde:
- [[Meu Perfume Summer 2024]]
- [[Colônia Fresh Air]]

Conceitual:
Este é um acorde fresco e cítrico com notas de especiaria.
```

### Exemplo 3: Rastreando uma Fragrância
```
[Fragrância] Meu Perfume Summer 2024

Conceito: 
Fragrância fresca e sofisticada para dias de calor

Acordes:
- Topo: [[Acorde Mediterranean Fresh]] 30%
- Coração: [[Acorde Floral Branco]] 40%
- Fundo: [[Acorde Amadeirado Suave]] 30%

Matérias-primas principais:
- [[Bergamota Italiana]]
- [[Jasmim Sambac]]
- [[Cedro Virgiiniano]]

Versão anterior: [[Meu Perfume Summer 2023]]
Próxima versão planejada: Meu Perfume Summer 2025
```

## 🚀 Dicas Avançadas

### Navegação Rápida
- Use busca (Ctrl+F) para encontrar notas rapidamente
- Clique em ligações no painel direito
- Use o grafo para exploração visual

### Organização
- Use códigos consistentes em matérias-primas
- Nomeie acordes de forma descritiva
- Crie ligações bidirecionais (A → B e B → A)

### Backup
- Exporte semanalmente
- Mantenha pelo menos 3 backups recentes
- Teste importação regularmente

### Performance
- Limite campo "Notas" a ~5000 caracteres
- Evite muito texto em descrições rápidas
- Crie registros separados para diferentes conceitos

## 📞 Suporte

Este é um projeto local sem servidor. Para problemas:
1. Verifique se usa navegador moderno
2. Limpe cache e cookies
3. Tente em modo anônimo
4. Verifique console para erros (F12)

## 📄 Licença

Criado para gerenciar fragrâncias e notas olfativas de forma privada e segura.

---

**Última atualização**: 2024
**Versão**: 2.0 (Com sistema de ligações e grafo visual)
