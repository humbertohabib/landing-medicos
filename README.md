# Clínica+ MVP

MVP completo em React + Vite + Express para uma startup healthtech brasileira, com:

- Landing page oficial premium com múltiplas seções
- Página de waitlist de pré-lançamento
- Página de agradecimento após cadastro
- Formulário de contato funcional
- Contador de inscritos via backend em memória
- Integração opcional com email marketing por webhook
- SEO básico
- Deploy preparado para Render

## Stack

- React 18
- Vite 5
- Express 4
- React Router
- CSS customizado com animações, parallax e mockups animados

## Rodando localmente

```bash
npm install
npm run build
npm start
```

Desenvolvimento:

```bash
npm run dev
```

## Rotas

- `/` landing page oficial
- `/waitlist` página de waitlist
- `/obrigado` página de agradecimento
- `/api/stats` contador atual de inscritos
- `/api/waitlist` cadastro da waitlist
- `/api/contact` envio do formulário de contato

## Personalização recomendada para o MVP

A forma mais rápida de trocar conteúdo sem refatorar layout é centralizar tudo em poucos pontos:

- Marca, textos, métricas, FAQ e planos em `src/content.ts`
- Metadados SEO em `index.html`
- Logo e imagem social em `public/favicon.svg` e `public/og-card.svg`
- Paleta, tipografia e efeitos em `src/styles.css`

Quando a identidade final estiver pronta, basta substituir esses arquivos e ajustar os textos em `src/content.ts`.

## Integração com email marketing

Se quiser enviar leads para outra ferramenta, defina a variável abaixo no Render:

```bash
EMAIL_MARKETING_WEBHOOK_URL=https://seu-endpoint.com/webhook
```

Cada cadastro será enviado como JSON para esse endpoint.

## Deploy no Render

O projeto já inclui `render.yaml` com:

- `buildCommand`: `npm install && npm run build`
- `startCommand`: `npm start`

## Observações

- O banco está em memória, adequado para MVP e demonstração.
- Os dados reiniciam quando o processo sobe novamente.
- Para produção persistente, o próximo passo natural é conectar Postgres ou Supabase.