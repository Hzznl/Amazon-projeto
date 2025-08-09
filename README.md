# Amazon Product Scraper

Este projeto é um web scraper que extrai informações de produtos da Amazon com base em uma palavra-chave de pesquisa. O sistema consiste em um backend Node.js com Bun e um frontend simples em HTML, CSS e JavaScript.

## Funcionalidades

- Busca produtos na Amazon com base em uma palavra-chave
- Extrai título, classificação (estrelas), número de avaliações, URL da imagem e preço
- Exibe os resultados em uma interface amigável
- API RESTful para integração com outros sistemas

## Requisitos

- [Bun](https://bun.sh/) (runtime JavaScript)
- Navegador web moderno

## Estrutura do Projeto

```
.
├── frontend/               # Arquivos do frontend
│   ├── index.html         # Página HTML principal
│   ├── style.css          # Estilos CSS
│   └── main.js            # Lógica JavaScript do frontend
├── src/                   # Código-fonte do backend
│   ├── server.js          # Servidor Express
│   └── scraper.js         # Lógica de raspagem de dados
├── package.json           # Dependências e scripts
└── README.md              # Este arquivo
```

## Instalação

1. Certifique-se de ter o Bun instalado em seu sistema. Se não tiver, siga as instruções em [bun.sh](https://bun.sh/).

2. Clone este repositório ou extraia os arquivos para uma pasta de sua preferência.

3. Navegue até a pasta do projeto e instale as dependências:

```bash
cd "caminho/para/o/projeto"
bun install
```

## Executando o Projeto

1. Inicie o servidor backend:

```bash
bun start
```

Ou, para desenvolvimento com recarga automática:

```bash
bun dev
```

2. Acesse a aplicação em seu navegador:

```
http://localhost:3000
```

## Uso da API

Você pode usar o endpoint da API diretamente:

```
GET /api/scrape?keyword=sua-palavra-chave
```

Exemplo de resposta:

```json
{
  "success": true,
  "products": [
    {
      "title": "Nome do Produto",
      "rating": 4.5,
      "reviewCount": 1234,
      "imageUrl": "https://exemplo.com/imagem.jpg",
      "price": "R$ 99,90",
      "productUrl": "https://www.amazon.com.br/produto"
    },
    // mais produtos...
  ]
}
```

## Considerações Importantes

- Este projeto foi desenvolvido apenas para fins educacionais.
- O web scraping pode violar os Termos de Serviço da Amazon. Use com responsabilidade.
- A estrutura do site da Amazon pode mudar, o que pode quebrar o funcionamento do scraper.

## Solução de Problemas

- Se o scraper não retornar resultados, pode ser que a Amazon esteja bloqueando as requisições. Tente ajustar o User-Agent no arquivo `scraper.js`.
- Certifique-se de que todas as dependências foram instaladas corretamente.
- Verifique se as portas necessárias (3000 por padrão) estão disponíveis em seu sistema.

## Licença

Este projeto está licenciado sob a licença MIT.