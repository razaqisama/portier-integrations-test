import SyncConflictResolutionView from "@/features/integrations/components/sync-conflict-resolution-view";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SyncConflictResolutionPage(props: PageProps) {
  const params = await props.params;
  const searchParams = await props.searchParams;

  const context =
    typeof searchParams.context === "string" ? searchParams.context : undefined;

  return (
    <SyncConflictResolutionView integrationId={params.id} context={context} />
  );
}
