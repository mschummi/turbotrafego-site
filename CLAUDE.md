# Regras deste repositório

Site em produção: https://agencia.turbotrafego.pt (GitHub Pages, ramo `main`). O visual mudou a 24/12/2026.

## Criar um artigo do blogue
1. Copiar o artigo mais recente de `blog/` e trocar só o conteúdo, o `<title>`, a descrição, o canonical, o Open Graph e o JSON-LD.
2. Manter tal como estão o cabeçalho (`header#siteHeader`), o rodapé (`footer.rodape`), `/css/site.css`, `/css/interior.css` e `/js/site.js`.
3. Nunca colar o código do Google Tag Manager ou do Google Ads numa página. `js/site.js` carrega-os depois do consentimento de cookies.
4. Não usar Google Fonts. As fontes estão em `/fontes/`.
5. Acrescentar o artigo no topo de `blog/index.html`, em `sitemap.xml` e em `llms.txt`. A página inicial atualiza os três mais recentes sozinha, mas convém trocar também os que estão no HTML de `index.html`.

## Dados da empresa
Titular: Miguel Conceição, em nome individual (ainda não há empresa constituída). Nome comercial: TurboTráfego Agência de Marketing Digital. Localização: Loures, Lisboa. Telefone: +351 928 406 024. Email: comercial@turbotrafego.pt.

## Escrita
Português de Portugal, sem travessões.
