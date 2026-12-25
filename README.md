# Global Alerts: frontend

Interface do Global Alerts (Next.js 16, React 19, Tailwind 4, TypeScript estrito). **Não acessa banco**: lê e escreve só pela API HTTP
do repositório [`global-alerts-api`](https://github.com/granados-lucas/global-alerts-api).

## Como funciona

- As páginas são Server Components e chamam a API com `src/lib/api.ts` (sem cache, repassando o cabeçalho de identidade do SSO).
- Os formulários (componentes de cliente) chamam `/api/...` no próprio endereço da página. Em produção o balanceador envia `/api`
  direto para a API (veja `global-alerts-infra`); em desenvolvimento o `next.config.ts` faz o mesmo com um `rewrite` para `API_URL`.
- Os tipos vêm do contrato OpenAPI: `openapi/openapi.yaml` é uma cópia do arquivo do repositório da API e `src/lib/api-types.ts` é gerado
  dele. Ao mudar o contrato: copie o arquivo e rode `pnpm api:types`.

## Variáveis de ambiente

| Nome | Padrão | Uso |
|---|---|---|
| `API_URL` | `http://localhost:8080` | Endereço da API (servidor e `rewrite` de desenvolvimento) |
| `AUTH_USER_HEADER` | `x-forwarded-email` | Cabeçalho com a identidade do SSO, repassado à API (deve ser igual ao da API) |

## Comandos

```sh
pnpm install
API_URL=http://localhost:3100 pnpm dev   # http://localhost:3000
pnpm check                               # lint + tipos + testes + build
```

## Pendências

- `content/docs/` foi copiado do projeto original e ainda descreve a pilha antiga (Next.js + Drizzle) em partes; revisar na fase de corte.
- O catálogo de fontes (`src/lib/providers.ts`) é uma cópia das tabelas dos adaptadores da API; expor na API e trocar por chamada.
