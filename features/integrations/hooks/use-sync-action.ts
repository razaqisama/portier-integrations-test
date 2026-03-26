import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { handleApiResponse } from "@/lib/services/api";
import { EIntegrationStatus, SyncApiResponse } from "../types";

interface UseSyncActionProps {
  applicationId: string;
  initialStatus: EIntegrationStatus;
  integrationName: string;
  onSyncStart?: () => void;
  onSyncEnd?: () => void;
}

export function useSyncAction({
  applicationId,
  initialStatus,
  integrationName,
  onSyncStart,
  onSyncEnd,
}: UseSyncActionProps) {
  const [status, setStatus] = useState<EIntegrationStatus>(initialStatus);
  const router = useRouter();

  const handleSync = async (options?: { isResolveConflict?: boolean }) => {
    const isResolveConflict = options?.isResolveConflict === true;
    setStatus(EIntegrationStatus.SYNCING);
    onSyncStart?.();

    const cleanup = () => {
      onSyncEnd?.();
    };

    try {
      const response = await fetch(
        `https://portier-takehometest.onrender.com/api/v1/data/sync?application_id=${applicationId}`
      );

      const result: SyncApiResponse = await handleApiResponse(response);
      const changes = result.data.sync_approval.changes;

      if (changes.length > 0) {
        sessionStorage.setItem(
          `sync_payload_${applicationId}`,
          JSON.stringify(changes)
        );
        setStatus(EIntegrationStatus.CONFLICT);
        if (isResolveConflict) {
          router.push(`/integrations/${applicationId}/sync`);
        } else {
          router.push(`/integrations/${applicationId}/sync?context=fresh_sync`);
        }
        cleanup();
      } else {
        setStatus(EIntegrationStatus.SYNCED);
        toast.success(`${integrationName} is already up to date.`);
        cleanup();
      }
    } catch (error) {
      setStatus(EIntegrationStatus.ERROR);
      const message =
        error instanceof Error ? error.message : "An unexpected error occurred";
      toast.error(message);
      cleanup();
    }
  };

  return {
    status,
    handleSync,
    isSyncing: status === EIntegrationStatus.SYNCING,
  };
}
