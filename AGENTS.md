<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Global Alerts: frontend

- Interface em português do Brasil. Código, documentação e commits em linguagem normal; commits no padrão Conventional Commits.
- **Sem acesso a banco.** Tudo passa pela API (`global-alerts-api`). Páginas (Server Components) usam `api()` de `src/lib/api.ts`;
  formulários chamam `/api/...` do próprio endereço. Os tipos vêm de `src/lib/api-types.ts`, gerado de `openapi/openapi.yaml`
  (cópia do contrato da API: mude o contrato lá primeiro, copie e rode `pnpm api:types`).
- Regras de negócio (máquina de estados, saúde, silêncio) ficam na API. Aqui só rótulos, ordenação e validação de formulário.
- Sem login: o SSO fica na frente e a identidade vem do cabeçalho `AUTH_USER_HEADER`; a página repassa à API.
- Arquivos até 350 linhas, sem `console.*`, TypeScript estrito, Tailwind 4. Design e acessibilidade: tokens em `src/app/globals.css`;
  estado nunca só por cor (ponto + texto); sem rolagem horizontal a 390 px.
- Checks: `pnpm check` (lint, tipos, testes, build). Testar contra a API real: suba a API e use `API_URL=... pnpm dev`.
