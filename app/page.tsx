import { Inbox } from "lucide-react";
import { Suspense } from "react";
import { IntegrationFilters } from "@/features/integrations/components/integration-filters";
import IntegrationList from "@/features/integrations/components/integration-list";
import { MOCK_INTEGRATIONS } from "@/features/integrations/mocks/integration-list";
import type { IntegrationOverview } from "@/features/integrations/types";

async function getIntegrations(): Promise<IntegrationOverview[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_INTEGRATIONS);
    }, 1000);
  });
}

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export default async function Page(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === "string" ? searchParams.q : "";
  const statusFilter =
    typeof searchParams.status === "string" ? searchParams.status : "ALL";

  const allIntegrations = await getIntegrations();
  const integrations = allIntegrations.filter((integration) => {
    const matchesSearch = integration.name
      .toLowerCase()
      .includes(q.toLowerCase());
    const matchesStatus =
      statusFilter === "ALL" || integration.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex flex-col">
      <h1 className="font-medium text-lg">Integrations</h1>
      <Suspense fallback={<div className="h-10 mt-4" />}>
        <IntegrationFilters />
      </Suspense>
      {integrations.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed py-12 px-4 text-center animate-in fade-in-50">
          <div className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Inbox className="size-6 text-muted-foreground" />
          </div>
          <h2 className="mt-6 text-xl font-semibold">No integrations found</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-sm">
            We couldn't find any integrations matching your query. Try adjusting
            your filters or search terms.
          </p>
        </div>
      ) : (
        <IntegrationList integrations={integrations} />
      )}
    </div>
  );
}
