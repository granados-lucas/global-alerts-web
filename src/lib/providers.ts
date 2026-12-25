import { ALERT_STATES, type AlertState } from "./domain";

/**
 * Catálogo das fontes de alertas para a tela e os formulários: como o estado de cada fonte vira um estado daqui.
 * Espelha as tabelas dos adaptadores da API (`internal/providers/*`), que são a fonte de verdade das regras.
 * Pendência: a API ainda não expõe este catálogo; ao expor, trocar esta cópia por uma chamada.
 */
export const PROVIDER_IDS = ["datadog", "cloudwatch", "appdynamics", "generic"] as const;
export type ProviderId = (typeof PROVIDER_IDS)[number];

export type EquivalenceRow = { raw: string; state: AlertState | null; reason: string };
export type ProviderInfo = { id: ProviderId; label: string; sourceField: string; rows: EquivalenceRow[]; notes: string[] };

const row = (raw: string, state: AlertState | null, reason: string): EquivalenceRow => ({ raw, state, reason });

export const PROVIDERS: Record<ProviderId, ProviderInfo> = {
  datadog: {
    id: "datadog",
    label: "Datadog",
    sourceField: "overall_state (API)",
    rows: [
      row("OK", "ok", "O monitor está saudável."),
      row("Warn", "warn", "Limiar de aviso ultrapassado."),
      row("Alert", "alert", "Limiar crítico ultrapassado."),
      row("No Data", "no_data", "O monitor não recebe dados (condição própria do Datadog)."),
      row("Unknown", "no_data", "Sem avaliação ainda: a saúde é desconhecida, o mesmo significado de \"sem dados\" aqui."),
      row("Skipped", null, "Avaliação pulada: não informa saúde. O estado atual é mantido."),
      row("Ignored", null, "Ignorado pelo Datadog: não informa saúde. O estado atual é mantido."),
    ],
    notes: [
      "Webhook: o texto da transição ($ALERT_TRANSITION) é reconhecido por \"recover\" → recovered, \"no data\"/\"no_data\" → data_missing, \"warn\" → warned, \"trigger\" → triggered; sem transição reconhecida vale o tipo ($ALERT_TYPE): success → recovered, warning → warned, error → triggered.",
    ],
  },
  cloudwatch: {
    id: "cloudwatch",
    label: "Amazon CloudWatch",
    sourceField: "NewStateValue (alarme)",
    rows: [
      row("OK", "ok", "O alarme está dentro do limite."),
      row("ALARM", "alert", "O limite foi ultrapassado."),
      row("INSUFFICIENT_DATA", "no_data", "Dados insuficientes para avaliar (falta de métrica ou alarme recém-criado)."),
    ],
    notes: ["O corpo do SNS não é personalizável, então não leva o campo source: o envelope é reconhecido. O CloudWatch não tem estado de aviso: nunca produz Aviso. A aplicação vem do texto service:nome na descrição do alarme e a prioridade de priority:N."],
  },
  appdynamics: {
    id: "appdynamics",
    label: "AppDynamics",
    sourceField: "eventType (política)",
    rows: [
      row("POLICY_OPEN_WARNING", "warn", "Violação de aviso aberta."),
      row("POLICY_CONTINUES_WARNING", "warn", "A violação de aviso continua."),
      row("POLICY_OPEN_CRITICAL", "alert", "Violação crítica aberta."),
      row("POLICY_CONTINUES_CRITICAL", "alert", "A violação crítica continua."),
      row("POLICY_UPGRADED", "alert", "A violação subiu de aviso para crítica."),
      row("POLICY_DOWNGRADED", "warn", "A violação desceu de crítica para aviso."),
      row("POLICY_CLOSE_WARNING", "ok", "A violação de aviso terminou."),
      row("POLICY_CLOSE_CRITICAL", "ok", "A violação crítica terminou (nome não listado na documentação)."),
      row("POLICY_CANCELED_WARNING", "ok", "A violação de aviso foi cancelada (nome não listado na documentação)."),
      row("POLICY_CANCELED_CRITICAL", "ok", "A violação crítica foi cancelada (nome não listado na documentação)."),
    ],
    notes: ["Tipo de evento desconhecido mantém o estado atual. O AppDynamics não tem estado \"sem dados\" nas políticas; a prioridade é fixa no modelo da ação (um modelo por prioridade)."],
  },
  generic: {
    id: "generic",
    label: "Genérico (JSON canônico)",
    sourceField: "state",
    rows: ALERT_STATES.map((state) => row(state, state, "O estado informado é aplicado como está.")),
    notes: ["Para qualquer fonte sem adaptador: o remetente já informa o estado equivalente."],
  },
};

export const listProviderInfo = () => PROVIDER_IDS.map((id) => PROVIDERS[id]);
export const providerLabel = (id: string) => (id in PROVIDERS ? PROVIDERS[id as ProviderId].label : id);

/** Equivalência de um `overall_state` do Datadog (state null = não altera o estado). */
export function resolveDatadogState(raw: string) {
  const hit = PROVIDERS.datadog.rows.find((r) => r.raw === raw);
  return hit ? { raw, state: hit.state, reason: hit.reason } : { raw, state: null, reason: `Estado "${raw}" desconhecido: mantido.` };
}
