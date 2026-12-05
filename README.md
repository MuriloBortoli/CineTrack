# CineTrack

Aplicação para acompanhar filmes: cadastre, avalie, filtre e busque o que você já assistiu, está assistindo ou quer assistir.

**Autor(es):** [Murilo de Bortoli Agudo] · RA [142085]

## Versões

- **v1.0 (Parte 1):** frontend em HTML, CSS e JavaScript puro, em `parte1/`.
- **v2.0 (Parte 2):** aplicação full stack: interface React (Vite) em `frontend/` e API REST em Node.js/Express em `backend/`, com os dados em um arquivo JSON.

## Estrutura

```
cinetrack/
├── README.md
├── .gitignore
├── docs/
├── parte1/
├── backend/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── .env.example
│   └── data/
│       └── filmes.json
└── frontend/
    ├── index.html
    ├── package.json
    └── src/
```

## API

| Método | Rota | O que faz |
|--------|------|-----------|
| GET | `/filmes` | Lista os filmes (aceita `?status=`) |
| GET | `/filmes/:id` | Retorna um filme (404 se não existir) |
| POST | `/filmes` | Cria um filme (400 sem título ou ano; 201 se criado) |
| PUT | `/filmes/:id` | Atualiza um filme (404 se não existir) |
| DELETE | `/filmes/:id` | Remove um filme (204; 404 se não existir) |

## Como rodar o backend

Requer Node.js 20.6 ou superior.

```bash
cd backend
npm install
cp .env.example .env     # no Windows: copie o arquivo e renomeie para .env
npm run seed             # grava data/filmes.json com os 6 filmes iniciais
npm run dev              # servidor com recarga automática em http://localhost:3000
```

O `.env` não é versionado; o `.env.example` mostra as variáveis necessárias (`PORT`).

## Como rodar o frontend

Com o backend no ar, em outro terminal:

```bash
cd frontend
npm install
npm run dev              # abre em http://localhost:5173
```

Para gerar o build de produção: `npm run build`.

## Funcionalidades

- Lista de filmes em cards
- Busca por título e filtro por status, combinados
- Ordenação por título, ano ou nota
- Adicionar e editar filmes em um modal
- Remover filme com confirmação
- Persistência da Parte 1 no `localStorage`
- Estados de carregando, erro e lista vazia
- Mensagem visível quando uma operação falha

## Como executar a Parte 1

Abra `parte1/index.html` pelo Live Server ou sirva a pasta `parte1/` com um servidor estático.

Os formulários, filtros e cards são implementados em HTML, CSS e JavaScript puro. Os dados da Parte 1 são armazenados no navegador pela chave `cinetrack:filmes`.