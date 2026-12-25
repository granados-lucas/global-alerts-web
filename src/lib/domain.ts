// Constantes e funções puras que a interface precisa. As regras de verdade (máquina de estados, saúde, silêncio)
// vivem na API; aqui só o que a tela usa para rotular, ordenar e validar formulários.
export const ALERT_STATES = ["ok", "warn", "alert", "no_data"] as const;
export type AlertState = (typeof ALERT_STATES)[number];

export const ALERT_EVENTS = ["recovered", "warned", "triggered", "data_missing"] as const;
export type AlertEvent = (typeof ALERT_EVENTS)[number];

export const COMBINATION_RULES = ["and", "or", "at_least"] as const;
export type CombinationRule = (typeof COMBINATION_RULES)[number];

export const COMBINATION_STATES = ["ok", "pending", "alert"] as const;
export type CombinationState = (typeof COMBINATION_STATES)[number];

/** Sem sinal do avaliador periódico por mais que isto, a tela avisa (a API informa o último sinal). */
export const EVALUATOR_STALE_MS = 120_000;

/** Limites do silêncio (a API valida de novo). */
export const MUTE_MIN_MINUTES = 1;
export const MUTE_MAX_MINUTES = 7 * 24 * 60;

/** Um silêncio vale até `mutedUntil`. */
export function isMuted(mutedUntil: Date | string | null | undefined, now: Date = new Date()): boolean {
  return mutedUntil != null && new Date(mutedUntil).getTime() > now.getTime();
}

// Peso e rebaixamento por prioridade (a mesma regra da API; usada só para rotular um alerta na tela de detalhe).
const PRIORITY_WEIGHTS: Record<number, number> = { 1: 16, 2: 8, 3: 4, 4: 2, 5: 1 };
const DEFAULT_PRIORITY = 3;
const normalize = (priority: number | null | undefined) => (priority != null && priority in PRIORITY_WEIGHTS ? priority : DEFAULT_PRIORITY);
export const weightOf = (priority: number | null | undefined) => PRIORITY_WEIGHTS[normalize(priority)];
/** Estado que conta para a cor: "alert" de prioridade P4/P5 vira "warn". */
export const effectiveState = (state: AlertState, priority: number | null | undefined): AlertState =>
  state === "alert" && normalize(priority) > 3 ? "warn" : state;
