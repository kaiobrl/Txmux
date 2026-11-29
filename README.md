# Kaio — Portfólio

Site pessoal/portfólio do Kaio, desenvolvedor de software. Landing page estática com apresentação, serviços, projetos em destaque e formulário de contato.

## Demo

- Site publicado: _adicione aqui o link do GitHub Pages/Netlify_

## Seções

- **Início** — apresentação, CTA e métricas
- **Sobre** — resumo profissional e principais habilidades
- **Serviços** — desenvolvimento web, aplicações full-stack e consultoria/performance
- **Projetos** — cards com projetos em destaque
- **Contato** — informações e formulário que abre o cliente de e-mail via `mailto`

## Tecnologias

- HTML5
- CSS3
- JavaScript (vanilla)

## Como executar

Por ser um site estático, não há dependências para instalar.

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   ```
2. Abra o arquivo `index.html` no navegador, ou sirva a pasta com um servidor local:
   ```bash
   python3 -m http.server 8000
   ```
3. Acesse `http://localhost:8000`.

## Estrutura

```text
.
├── index.html        # Estrutura da página
├── styles.css        # Estilos e responsividade
├── script.js         # Menu, animações, validação e envio do formulário
├── favicon.svg       # Ícone do site
├── og-image.png      # Imagem de preview social (1200x630)
├── site.webmanifest  # Manifesto web/PWA básico
├── robots.txt        # Regras para crawlers
├── sitemap.xml       # Sitemap para SEO
├── LICENSE           # Licença MIT
└── README.md         # Documentação do projeto
```

## Checklist antes de publicar

- Substituir `https://SEU-DOMINIO.exemplo/` em `index.html`, `robots.txt` e `sitemap.xml` pela URL real.
- Personalizar `og-image.png` (1200x630) com sua identidade visual e, se desejar, adicionar `apple-touch-icon.png`.
- Conferir textos, projetos e links reais antes do deploy.

## Licença

Este projeto está sob a licença [MIT](LICENSE).

## Contato

- E-mail: [kaiogustavobrl@gmail.com](mailto:kaiogustavobrl@gmail.com)
- Local: Remoto · Brasil
