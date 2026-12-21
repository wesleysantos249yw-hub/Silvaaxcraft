# SallCraft — layout inspirado na referência

Template front-end responsivo em HTML, CSS e JavaScript puro.

## Como executar
Abra `index.html` no navegador ou publique a pasta na Vercel.

## Publicar na Vercel
1. Extraia o ZIP.
2. Crie um repositório no GitHub e envie os arquivos da pasta.
3. Entre em https://vercel.com/new e importe o repositório.
4. Framework Preset: **Other**. Build Command e Output Directory podem ficar vazios (ou Output Directory `.`).
5. Clique em Deploy.

## O que funciona nesta versão
- Layout responsivo com menu lateral.
- Pesquisa por título, tipo, edição e descrição.
- Filtros por Bedrock, Java e categorias.
- Favoritos salvos no navegador.
- Modal com detalhes e link de download.
- Cadastro e exclusão local de publicações.

## Importante
Esta é uma primeira versão front-end. Os conteúdos adicionados e favoritos ficam no `localStorage` do navegador, portanto não são compartilhados entre visitantes ou dispositivos. Para um site público completo, com login administrativo, uploads de arquivos/imagens, banco de dados e publicações visíveis para todos, é necessário conectar um backend (por exemplo, Supabase) e configurar autenticação e armazenamento.
