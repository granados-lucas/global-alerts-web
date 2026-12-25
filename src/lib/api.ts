import "server-only";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import type { HealthSummary } from "./api-shapes";

export type * from "./api-shapes";

const API_URL = process.env.API_URL ?? "http://localhost:8080";
const IDENTITY_HEADER = (process.env.AUTH_USER_HEADER ?? "x-forwarded-email").toLowerCase();

/**
 * GET na API com a identidade do SSO repassada (a API grava o ator na auditoria). Sempre sem cache: a tela mostra o estado
 * de agora. 404 vira a página 404; qualquer outra falha lança e cai no error.tsx.
 */
export async function api<T>(path: string): Promise<T> {
  const incoming = await headers();
  const identity = incoming.get(IDENTITY_HEADER);
  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    headers: identity ? { [IDENTITY_HEADER]: identity } : {},
    signal: AbortSignal.timeout(10_000),
  });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error(`API ${path}: HTTP ${response.status}`);
  return (await response.json()) as T;
}

export async function applicationNames() {
  const { applications } = await api<{ applications: HealthSummary[] }>("/api/applications");
  return applications.map((a) => a.name).sort((a, b) => a.localeCompare(b));
}
