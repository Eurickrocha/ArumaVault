# ❓ Perguntas Frequentes (FAQ) - Arumã Vault

## 🚀 Início Rápido

### P: Como faço para começar?
**R:** 
1. Abra `index.html` no navegador
2. Crie uma senha forte (mínimo 12 caracteres)
3. Confirme a senha
4. Pronto! Seu vault está pronto para usar

### P: Posso usar em múltiplos navegadores?
**R:** Não. Cada navegador tem seu próprio `localStorage`. Para sincronizar:
1. Use a função **Exportar** em um navegador
2. Use **Importar** no outro navegador
3. Use a mesma senha para acessar

### P: E em múltiplos computadores?
**R:** Sim! Através de backups:
1. **Computador A**: Clique em "Exportar" → arquivo `.json`
2. **Computador B**: Clique em "Importar" → selecione arquivo
3. Digite a mesma senha para acessar

## 🔗 Sistema de Ligações

### P: Como crio uma ligação?
**R:** Use `[[Nome da Nota]]` em qualquer campo de texto.
```
Exemplo: Esta tintura usa [[Bergamota Premium]] como base
```

### P: O que significa um link vermelho?
**R:** A nota não existe ainda. Você pode:
1. Clicar no link vermelho para ignorar por enquanto
2. Criar a nota depois manualmente
3. Mudar o nome para uma nota existente

### P: Links são case-sensitive?
**R:** **SIM!** 
```
✅ [[Bergamota]] - vai funcionar
❌ [[bergamota]] - é um link diferente
❌ [[BERGAMOTA]] - é um link diferente
```

### P: Posso ter espaços extras?
**R:** **NÃO!** Os espaços fazem diferença.
```
✅ [[Bergamota Italiana]]
❌ [[Bergamota Italiana ]]  (espaço extra no final)
```

### P: Quantas ligações posso ter?
**R:** Tecnicamente ilimitado, mas:
- 1-50 ligações = Muito rápido
- 50-200 ligações = Rápido
- 200-500 ligações = Moderado
- 500+ ligações = Começa a ficar lento no grafo

## 📊 Grafo Visual

### P: O grafo está vazio
**R:** Possíveis razões:
1. Você não criou ligações ainda (use `[[...]]`)
2. Está em uma seção sem ligações (Grafo mostra: Acordes, Fragrâncias, Produtos, Tinturas, Assinaturas)
3. Recargue a página (F5)

### P: O grafo está muito lento
**R:** Se tiver muitas ligações:
1. Use "Alternar física" para desligar animações
2. Reduza zoom com a roda do mouse
3. Considere exportar dados para outro vault

### P: Como faço zoom no grafo?
**R:**
1. **Roda do mouse**: Zoom in/out
2. **Botão "Ajustar zoom"**: Encaixa tudo
3. **Arrastar**: Move a visualização

### P: Como abro uma nota do grafo?
**R:** Clique no círculo/nó. A nota abrirá automaticamente e o grafo fechará.

## 🔒 Segurança e Senhas

### P: Esqueci minha senha!
**R:** 😢 Não há recuperação. Seu vault está protegido com criptografia AES-256.
- **Se tem backup**: Importe um backup anterior
- **Se não tem**: Inicie novo vault

### P: Como troco minha senha?
**R:**
1. Clique em **"Senha"** na barra lateral
2. Digitar senha atual
3. Digite nova senha (2x)
4. Clique "Atualizar"
5. Seu vault será recriptografado

### P: Quanto tempo até auto-bloqueio?
**R:** 15 minutos sem atividade (mouse ou teclado)

### P: Qual é a força da criptografia?
**R:** Militar-grade:
- **Algoritmo**: AES-256-GCM
- **Derivação**: PBKDF2-SHA256 com 310.000 iterações
- **IV**: 12 bytes aleatórios
- **Salt**: 16 bytes aleatórios

### P: Meus dados estão seguros?
**R:** Sim, mas lembre-se:
- Apenas no seu computador/navegador
- Nenhum servidor
- Nenhum acesso remoto
- Você é o único com a senha

## 💾 Backup e Exportação

### P: Como faço backup?
**R:**
1. Clique em **"Exportar"** na barra lateral
2. Um arquivo `.json` será baixado
3. Guarde em local seguro (HD externo, nuvem, etc.)

### P: Preciso fazer backup regularmente?
**R:** **SIM!** Recomendações:
- Semanalmente se usar regularmente
- Mensalmente se usar ocasionalmente
- Sempre após mudanças importantes
- Mantenha pelo menos 3 backups recentes

### P: Como restauro de um backup?
**R:**
1. Clique em **"Importar"**
2. Selecione arquivo `.json`
3. Digite a senha
4. Seu vault será restaurado

### P: E se eu importar por engano?
**R:** Você pode:
1. Exportar novamente (para fazer backup)
2. Fechar o navegador sem salvar mais nada
3. Abrir o vault novamente (local ainda tem original se não atualizou)

## ❌ Troubleshooting

### P: Vault não abre
**R:** Tente:
1. Recarregar a página (F5)
2. Limpar cache (Ctrl+Shift+Delete)
3. Tentar em modo anônimo
4. Tentar em navegador diferente

### P: Recebi mensagem "Arquivo inválido"
**R:** O arquivo `.json` pode estar:
1. Corrompido
2. De outra aplicação
3. Editado manualmente
4. Baixado incompletamente

### P: Meu vault desapareceu!
**R:** Possíveis causas:
1. **Cache foi limpo**: Dados no `localStorage` foram apagados
2. **Trocar navegador**: Cada navegador tem seu próprio vault
3. **Trocar computador**: Dados não sincronizam automaticamente
4. **Extensão bloqueando localStorage**: Desative e tente novamente

**Solução:** Use backup se tiver

### P: Ligações não funcionam
**R:** Verifique:
1. Sintaxe exata: `[[Nome exato]]`
2. Sem caracteres especiais extras
3. A nota existe com este nome exato
4. Recarregue a página

### P: Grafo conecta notas incorretamente
**R:** Possível causa:
1. Nomes semelhantes (ex: "Tintura" vs "Tintura 1")
2. Referências em comentários também são contadas
3. Recargue a página

## 💡 Dicas e Truques

### P: Como organizo melhor meu vault?
**R:** Sugestões:
1. Use nomes descritivos e consistentes
2. Crie ligações bidirecionais
3. Use códigos sistemáticos
4. Adicione contexto nas ligações
5. Mantenha grafo atualizado

### P: Posso excluir uma nota?
**R:** Sim:
1. Abra a nota
2. Clique em **"Editar"**
3. Clique em **"Excluir"** no diálogo
4. Confirme

**Aviso**: Isso remove a nota, mas não remove as referências para ela!

### P: Devo deletar links quebrados?
**R:** Você pode deixar como estão. Mas recomendo:
1. Criar a nota que faltava, OU
2. Atualizar o nome para uma nota existente

### P: Como vejo o histórico de mudanças?
**R:** Atualmente não tem histórico. Solução:
1. Exporte seu vault periodicamente
2. Nomeie os backups com datas
3. Você terá histórico de versões

## 🎯 Casos Avançados

### P: Como crio um "índice"?
**R:** Crie uma nota especial:
```
[Índice - Matérias-Primas]
- [[Bergamota Italiana]]
- [[Lavanda Francesa]]
- [[Rosa de Damasco]]
- [[Jasmim Sambac]]

[Índice - Acordes]
- [[Acorde Floral]]
- [[Acorde Cítrico]]
- [[Acorde Amadeirado]]
```

### P: Como rastreio testes?
**R:** Use a seção "Ensaios":
```
[Ensaio - Teste de Mistura 001]

Data: 2024-01-15

Materiais testados:
- [[Tintura de Bergamota]]
- [[Tintura de Lavanda]]

Proporção: 50/50

Resultado:
Muito bom! Aroma equilibrado.

Próxima tentativa:
[[Ensaio - Teste de Mistura 002]]
```

### P: Posso usar em mobile?
**R:** Parcialmente. Funciona mas:
1. Interface pode ser apertada
2. Grafo é difícil de usar com toque
3. Recomendo usar em desktop para criar

## 📞 Preciso de Mais Ajuda?

Se ainda tiver dúvidas:
1. Leia o arquivo `README.md`
2. Leia o `GUIA-LIGACOES.md`
3. Tente em modo anônimo
4. Verifique se tem a versão mais recente

## 🔄 Versão Atual

- **Versão**: 2.0
- **Atualização**: 2024
- **Recursos**: Ligações, Grafo, Backlinks, Criptografia AES-256

---

**Última atualização**: 2024
**Dúvida não respondida?** Consulte os guias e docs disponíveis no vault.
