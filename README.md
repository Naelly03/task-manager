# Task Manager

Aplicativo de gerenciamento de tarefas, com app mobile e API própria.
O usuário cria uma conta, organiza suas tarefas por categoria, define prazo e prioridade e marca o que já foi concluído.

## Funcionalidades

- Cadastro e login de usuários
- Criar, editar, excluir e concluir tarefas
- Prazo e prioridade em cada tarefa
- Criar, editar e excluir categorias
- Cada usuário vê apenas as suas tarefas e categorias

## Estrutura do projeto

| Pasta | O que tem |
|---|---|
| `front/` | App mobile feito com Expo (React Native) |
| `backend/` | API feita com Next.js, Prisma e PostgreSQL |

## Tecnologias

**App:** Expo, React Native, Expo Router, Axios, AsyncStorage

**API:** Next.js, Prisma, PostgreSQL, JWT (jose) e bcryptjs

## Como rodar

Você precisa ter o Node.js e o PostgreSQL instalados.

### 1. Backend

```bash
cd backend
npm install
```

Copie o arquivo `.env.example` para `.env` e preencha com os dados do seu banco:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/taskmanager"
JWT_SECRET="coloque-aqui-um-texto-secreto-com-32-caracteres-ou-mais"
```

Crie as tabelas e inicie a API:

```bash
npx prisma migrate deploy
npm run dev
```

A API fica disponível em `http://localhost:3000/api`.

### 2. App

No arquivo `front/constants/api.ts`, troque o endereço pelo IP do computador onde o backend está rodando:

```ts
export const API_URL = 'http://SEU_IP:3000/api';
```

Depois:

```bash
cd front
npm install
npx expo start -c
```

Abra o app pelo Expo Go no celular (na mesma rede Wi-Fi do computador) ou em um emulador.

## Rotas da API

| Método | Rota | O que faz |
|---|---|---|
| POST | `/api/auth/register` | Cria uma conta |
| POST | `/api/auth/login` | Faz login e devolve o token |
| GET / POST | `/api/categories` | Lista ou cria categorias |
| GET / PUT / DELETE | `/api/categories/:id` | Busca, edita ou exclui uma categoria |
| GET / POST | `/api/tasks` | Lista ou cria tarefas |
| GET / PUT / DELETE | `/api/tasks/:id` | Busca, edita ou exclui uma tarefa |

Mais detalhes da API estão em [`backend/README.md`](backend/README.md).

## Autores

- Naelly
- Mayara gregório
