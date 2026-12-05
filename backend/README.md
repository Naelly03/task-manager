# Task Manager — Backend

API do aplicativo **Task Manager** (gerenciamento de tarefas), feita com **Next.js**, **Prisma** e **PostgreSQL**.
Tem cadastro e login de usuários (token JWT), categorias e tarefas.

## Tecnologias

- Node.js + Next.js (rotas de API)
- Prisma (acesso ao banco)
- PostgreSQL
- jose (token JWT) e bcryptjs (senha criptografada)

## Banco de dados

| Tabela | Campos | Relação |
|---|---|---|
| `usuarios` | id, nome, email, senha, criado_em | — |
| `categorias` | id, nome, usuario_id | usuario_id → usuarios.id |
| `tarefas` | id, titulo, descricao, prazo, concluida, prioridade, categoria_id, usuario_id | categoria_id → categorias.id, usuario_id → usuarios.id |

## Como rodar

1. Instalar as dependências:

```bash
npm install
```

2. Copiar o `.env.example` para `.env` e colocar os dados do seu banco:

```env
DATABASE_URL="postgresql://USUARIO:SENHA@localhost:5432/taskmanager"
JWT_SECRET="coloque-aqui-um-texto-secreto-com-32-caracteres-ou-mais"
```

3. Criar as tabelas:

```bash
npx prisma migrate deploy
```

4. Rodar:

```bash
npm run dev
```

A API fica em **http://localhost:3000/api**.

Para produção: `npm run build` e depois `npm start`.

## Endpoints

Todas as rotas, menos as de `/auth`, precisam do cabeçalho `Authorization: Bearer <token>`.

| Método | Endereço | O que faz |
|---|---|---|
| POST | `/api/auth/register` | Cria a conta (`nome`, `email`, `senha`) e devolve o token |
| POST | `/api/auth/login` | Faz login (`email`, `senha`) e devolve o token |
| GET | `/api/categories` | Lista as categorias do usuário |
| POST | `/api/categories` | Cria categoria (`nome`) |
| GET | `/api/categories/:id` | Mostra uma categoria |
| PUT | `/api/categories/:id` | Edita categoria (`nome`) |
| DELETE | `/api/categories/:id` | Exclui categoria (só se não tiver tarefas) |
| GET | `/api/tasks` | Lista as tarefas do usuário |
| POST | `/api/tasks` | Cria tarefa (`titulo`, `descricao`, `prazo`, `categoria_id`, `prioridade`) |
| GET | `/api/tasks/:id` | Mostra uma tarefa |
| PUT | `/api/tasks/:id` | Edita tarefa (mesmos campos + `concluida`) |
| DELETE | `/api/tasks/:id` | Exclui tarefa |

O `prazo` é enviado e devolvido no formato `AAAA-MM-DD`. A `prioridade` pode ser `baixa`, `media` ou `alta`.

Quando algo dá errado, a API responde com `{ "erro": "mensagem" }` e o status: 400 (dado inválido), 401 (não logado), 404 (não encontrado) ou 409 (conflito).
