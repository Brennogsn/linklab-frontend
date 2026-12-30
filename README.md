# LinkLab — Frontend

**No ar:** https://linklab-frontend.vercel.app

Frontend do **LinkLab**, um encurtador de links com dashboard, QR Code e
estatísticas de cliques. Construído com Next.js (App Router) e Tailwind CSS.

## O que este projeto faz

- Landing page com um link de teste grátis, sem criar conta (vai para a conta depois)
- Dashboard com lista de links e contagem de cliques
- Edição do destino de um link sem mudar o código curto
- Criação de links em um modal, com QR Code gerado no navegador
- Estatísticas por dia, semana e mês
- Lista de espera para usar domínio próprio (recurso planejado)
- Configurações de conta (senha, tema, exclusão)
- Tema claro/escuro

Consome a API do repositório [`encurtador-api`](https://github.com/Brennogsn/encurtador-api), que precisa
estar rodando à parte.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS 4**
- **recharts** — gráficos do dashboard
- **lucide-react** — ícones
- **next-themes** — tema claro/escuro

## Rodando localmente

### Pré-requisitos

- Node.js 20+
- A API (`encurtador-api`) rodando localmente — veja o README dela

### 1. Instalar as dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env.local
```

Ajuste `NEXT_PUBLIC_API_URL` se a API estiver rodando em outro endereço.

### 3. Rodar o servidor de desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts disponíveis

| Comando         | O que faz                          |
|-----------------|-------------------------------------|
| `npm run dev`   | Sobe o servidor de desenvolvimento   |
| `npm run build` | Gera o build de produção            |
| `npm run start` | Roda o build de produção            |
| `npm run lint`  | Roda o linter (ESLint)              |

## Publicando na Vercel (grátis)

1. Publique primeiro o backend (veja o README do `encurtador-api`).
2. Importe este repositório em [vercel.com/new](https://vercel.com/new).
3. Em **Settings → Environment Variables**, defina `NEXT_PUBLIC_API_URL` com a URL
   do backend. Sem ela, o build falha de propósito.
   Se o backend tiver um domínio mais curto, defina também `NEXT_PUBLIC_SHORT_URL`.
4. Faça um **Redeploy**: variáveis `NEXT_PUBLIC_*` só entram em um build novo.

O backend já libera domínios `linklab-frontend*.vercel.app`. Para outro domínio,
configure `CORS_ORIGINS` nele.

## Estrutura do projeto

```
app/
  page.tsx            # Landing page
  entrar/             # Login e cadastro
  dashboard/          # Resumo, QR Codes, estatísticas e configurações
components/           # Componentes de interface e gráficos
contexts/             # Sessão do usuário e modal de novo link
lib/                  # Cliente da API e tipos
```
