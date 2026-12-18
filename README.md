# fernangcortes.github.io

Página inicial do GitHub Pages de Fernando G. Côrtes: os projetos que ele quer mostrar, organizados por frente, em português e inglês.

Site estático, sem build e sem dependências.

| Caminho | O que é |
|---|---|
| `index.html` | página inicial |
| `p/<projeto>/index.html` | página curta de cada projeto (só a casca; o conteúdo vem do JSON) |
| `dados/projetos.json` | **a lista de projetos**: frente, nível (`site`, `pagina`, `card`), cor e textos em `pt` e `en` |
| `assets/estilo.css` | o visual, único para tudo |
| `assets/vitrine.js` | monta as páginas a partir do JSON e lê a data do último envio de cada repositório público na API do GitHub |

## Mudar a vitrine

- **Tirar ou pôr um projeto:** edite `dados/projetos.json`.
- **Página nova de projeto:** ponha `"nivel": "pagina"` no JSON e crie `p/<slug>/index.html` copiando um dos que existem e trocando `data-projeto`, `<title>` e a descrição.
- **Cor de um projeto:** campo `cor` no JSON. Ela aparece só no card, na página e no clipe da timeline daquele projeto.

## Ver no computador

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Depois abra <http://127.0.0.1:8080/>. Abrir o `index.html` direto pelo arquivo não funciona, porque o navegador bloqueia a leitura do JSON.
