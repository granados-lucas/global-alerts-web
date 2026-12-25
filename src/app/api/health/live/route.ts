// Liveness do próprio frontend (o ALB e o Kubernetes), sem depender da API.
export const dynamic = "force-dynamic";
export const GET = () => Response.json({ status: "ok" });
