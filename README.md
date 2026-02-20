# Corretora Luxury

Landing page em Next.js para imobiliária de alto padrão, com foco em apresentação de imóveis, filtros e experiência visual premium.

## Requisitos

- Node.js 18.17+ (recomendado: Node 20 LTS)
- npm 9+

## Como executar

```bash
npm install
npm run dev
```

Acesse: `http://localhost:3000`

## Scripts

- `npm run dev`: ambiente de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: inicia build de produção
- `npm run lint`: validação de lint

## Funcionalidades

- Filtro por localização, tipo e comodidades
- Favoritos com persistência em `localStorage`
- Modal com detalhes do imóvel
- Calculadora de investimento
- Layout responsivo com animações (`framer-motion`)

## Estrutura

- `app/`: rotas e layout (App Router)
- `components/`: componentes da UI e domínio
- `lib/`: hooks e utilitários

