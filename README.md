# Portfólio (React + TypeScript + Tailwind + Framer Motion + Lucide)

Porte do portfólio em página única para um projeto Vite. Todo o conteúdo está em **`src/content.ts`**.
Texto entre `[colchetes]` é placeholder e aparece destacado até você trocar.

## Rodar

Requer Node 20 ou superior.

```bash
npm install
npm run dev          # http://localhost:5173
```

## Idiomas

O site tem três idiomas: português, inglês e espanhol. As bandeiras no topo trocam o idioma na hora e o escolhido fica salvo no navegador. Na primeira visita, o site usa o idioma do navegador.
- Textos do conteúdo: `src/content.ts` (um bloco por idioma: `pt`, `en`, `es`).
- Textos de botões, rótulos e mensagens: `src/ui.ts`.
- Ao mudar um texto, edite os três idiomas.

## O que editar

| O que | Onde |
| --- | --- |
| Nome, e-mail e links (bloco `shared`) | `src/content.ts` |
| Frase, textos, projetos, stack e notas, por idioma | `src/content.ts` (`pt`, `en`, `es`) |
| Botões, rótulos e mensagens | `src/ui.ts` |
| Capturas de tela dos projetos | coloque em `public/img/` e preencha `images: ["/img/arquivo.png"]` |
| Cores e fontes | variáveis no topo de `src/index.css` e `tailwind.config.ts` |
| Título da aba e descrição | `index.html` |

Links vazios (`""`) aparecem como "link não definido". Preencha `demo`, `repo` e `contact.links[].url` quando tiver as URLs.

## Formulário de contato com envio real

Sem configuração, o formulário valida, copia a mensagem e abre o app de e-mail do visitante.
Para receber as mensagens direto no seu e-mail, use o servidor incluído (`server/index.ts`, Express + Nodemailer):

```bash
cp .env.example .env     # preencha CONTACT_TO, SMTP_USER e SMTP_PASS
npm run server           # em um segundo terminal, porta 8787
```

O Vite encaminha `/api/*` para esse servidor em desenvolvimento. Ele valida os dados, tem campo isca contra robôs e limite de 5 mensagens por IP a cada 10 minutos.
Com Gmail, use uma senha de app. Em produção, hospede o servidor (Render, Railway, Fly.io, VPS) e defina `VITE_FORM_ENDPOINT` com a URL completa antes do `npm run build`; se o front ficar em outro domínio, defina `CORS_ORIGIN`.
Se preferir não manter servidor, aponte `VITE_FORM_ENDPOINT` para um serviço como Formspree: o formato JSON é `{ name, email, message, _gotcha }`.

## Build

```bash
npm run build        # gera dist/, pronto para Vercel, Netlify, Cloudflare Pages ou GitHub Pages
npm run preview
```

## Estrutura

```
src/
  content.ts            conteúdo editável (pt, en, es)
  ui.ts                 textos da interface (pt, en, es)
  i18n.tsx              idioma atual e troca de idioma
  types.ts              tipos do conteúdo
  components/           Rail, Hero, NameType, About, Projects, ProjectDialog, Stack, Notes, Contact...
  hooks/                useTheme, useActiveSection, useClock, useDebugMode
  lib/icons.ts          mapa de ícones Lucide
server/index.ts         API opcional do formulário
```

## Decisões de design

- O nome do hero usa fonte variável (Bricolage Grotesque): peso e largura reagem ao ponteiro via Framer Motion. É a única animação de entrada.
- Navegação: trilho lateral no desktop com progresso de rolagem; barra no topo no celular.
- Sem cursor personalizado, sem barras de progresso de habilidades, animações desligadas com `prefers-reduced-motion`.
- Tema claro e escuro (sistema ou botão).
- Easter egg: digite `debug`, use o código Konami ou clique 5 vezes na marca para ver a estrutura da página.

## Publicar (GitHub e Vercel)

1. Suba o projeto para o GitHub pelo terminal: `git init`, `git add .`, `git commit`, `git remote add origin ...`, `git push`.
2. Na Vercel, importe o repositório (ela detecta o Vite sozinha) e cadastre a variável `VITE_FORM_ENDPOINT` com a URL do Formspree.
3. A cada `git push`, a Vercel publica a nova versão automaticamente.
Antes de subir, rode `npm run build` para conferir se não há erros.
