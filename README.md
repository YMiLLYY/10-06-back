# Calculadora - Backend

API REST para processar operacoes da calculadora e manter o historico no PostgreSQL.

## Visao geral

- Processa operacoes (+, -, *, /)
- Salva cada operacao no banco
- Retorna os ultimos 10 calculos

## Stack

| Tecnologia | Versao |
| --- | --- |
| Node.js | 20 (node:20-alpine) |
| Express | 5.2.1 |
| pg | 8.21.0 |
| Sequelize | 6.37.8 |
| dotenv | 17.4.2 |
| cors | 2.8.6 |

## Endpoints

| Metodo | Rota | Descricao |
| --- | --- | --- |
| POST | /api/calculate | Calcula e persiste a operacao |
| GET | /api/history | Lista os ultimos 10 calculos |
| DELETE | /api/history | Limpa o historico |

### Exemplos

POST /api/calculate

Body:
{
  "num1": 10,
  "num2": 2,
  "operation": "+"
}

Response:
{
  "id": 1,
  "num1": 10,
  "num2": 2,
  "operation": "+",
  "result": 12,
  "createdAt": "..."
}

GET /api/history

Response:
[
  { "id": 1, "num1": 10, "num2": 2, "operation": "+", "result": 12, "createdAt": "..." }
]

## Configuracao

Crie/ajuste o arquivo .env:

PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/calculadora
DATABASE_SSL=false

### Supabase (importante)

Use a string do Connection Pooler (IPv4) para evitar erro IPv6 (ENETUNREACH).
Caminho: Project Settings -> Database -> Connection string -> Connection pooling.

Exemplo:

DATABASE_URL=postgresql://postgres:<senha>@aws-0-<regiao>.pooler.supabase.com:6543/postgres
DATABASE_SSL=true

## Como rodar

### Docker (recomendado)

No diretorio raiz do repositorio:

docker compose up --build

Backend: http://localhost:3000

### Local

cd backend
npm install
npm run dev

## Scripts

- npm run dev: modo desenvolvimento com nodemon
- npm start: modo producao
- npm test: placeholder

## Notas

- A tabela calculations e criada automaticamente no start via Sequelize.
- O CORS esta liberado por padrao.
