Arumã Vault
============

Como abrir
----------
Abra index.html no navegador. O cofre roda localmente, sem servidor e sem conta.

Como funciona
-------------
- A senha mestre deriva uma chave AES-GCM de 256 bits com PBKDF2/SHA-256.
- O cofre salvo no navegador fica criptografado em localStorage.
- O botão "Exportar cofre" baixa um arquivo .json criptografado.
- O botão "Importar cofre" lê esse .json e substitui a cópia local.
- O arquivo exportado inclui salt, IV, iterações e metadados de criptografia.
- A opção "Trocar senha" recriptografa a cópia local com novo salt e nova chave.

Categorias
----------
- Matérias-primas
- Tinturas
- Acordes
- Assinaturas
- Fragrâncias
- Ensaios
- Fornecedores
- Químicos aromáticos
- Links úteis
- Biblioteca olfativa

Codificação automática
----------------------
Tinturas recebem uma categoria e o código é sugerido automaticamente:
- Verdes e cítricos: VC01, VC02...
- Florais: FL01, FL02...
- Especiarias: ESP01, ESP02...
- Madeiras e resinas: MR01, MR02...
- Couros, fumos e peles: CFP01, CFP02...
- Gourmand brasileiro: GRB01, GRB02...
- Patchouli brasileiro: PTCHB01, PTCHB02...
- Assinaturas fundadores: ASSF01, ASSF02...

Outras seções com código automático:
- Acordes: ACFUN01, ACFUN02...
- Assinaturas: ASSF01, ASSF02...
- Fragrâncias: FRG01, FRG02...
- Químicos aromáticos: QUIMA01, QUIMA02...

Tinturas, Acordes, Assinaturas e Fragrâncias também têm código de teste.
O código de teste complementa o código principal com letras:
- ESP01-A
- ESP01-B
- ACFUN01-A
- ASSF01-A
- FRG01-A

Recursos úteis
--------------
- Busca global em todas as categorias.
- Duplicação de registros para criar versões ou variações.
- Links clicáveis nos cartões quando URLs aparecem nos campos.
- Painel de saúde com tamanho local, última atualização e última exportação.
- Aviso antes de descartar alterações não salvas no editor.
- Bloqueio automático após 15 minutos sem atividade, se nenhum diálogo estiver aberto.

Cuidados
--------
- A senha deve ter no mínimo 8 caracteres.
- Não existe recuperação de senha. Guarde a senha mestre em local seguro.
- Faça exportações frequentes do arquivo .json para backup.
- O cofre fica descriptografado na memória enquanto a tela está aberta.
- Fotos podem ser registradas como links ou referências textuais; evitar anexar arquivos grandes no localStorage.
