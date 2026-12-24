# agencia.turbotrafego.pt

Site estático da TurboTráfego, publicado com GitHub Pages.

- `index.html`: página inicial. `css/inicio.css` e `js/inicio.js` são só dela.
- `css/site.css` e `js/site.js`: cabeçalho, rodapé, cookies e carregamento do Google Tag Manager, comuns a todas as páginas.
- `css/interior.css`: serviços, blogue e páginas legais.
- `blog/`: um ficheiro por artigo. Para criar um artigo, copiar o mais recente em `blog/`, trocar o conteúdo e manter cabeçalho, rodapé, folhas de estilo e scripts.
- O Google Tag Manager nunca é colocado diretamente numa página: `js/site.js` carrega-o depois do consentimento.
- Ao criar uma página nova, atualizar `sitemap.xml`, `llms.txt` e, no blogue, `blog/index.html`.
