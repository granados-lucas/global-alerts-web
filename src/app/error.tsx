"use client";

import { btnSecondary, Card } from "@/components/ui/ui";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-5 py-10 lg:px-8">
      <Card className="flex flex-col gap-3">
        <h1 className="text-xl font-semibold">Não foi possível carregar a página</h1>
        <p className="text-sm text-muted">A API não respondeu como esperado. Veja o status da aplicação ou tente de novo.</p>
        <button type="button" onClick={reset} className={`${btnSecondary} w-fit`}>Tentar de novo</button>
      </Card>
    </main>
  );
}
