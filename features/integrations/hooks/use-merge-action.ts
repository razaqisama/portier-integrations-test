import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SyncChange } from "../types";

export function useMergeAction({
  integrationId,
  isFreshSync,
}: {
  integrationId: string;
  isFreshSync: boolean;
}) {
  const router = useRouter();
  const [changes, setChanges] = useState<SyncChange[] | null>(null);
  const [isMerging, setIsMerging] = useState(false);

  useEffect(() => {
    const payloadKey = `sync_payload_${integrationId}`;
    const storedPayload = sessionStorage.getItem(payloadKey);

    if (!storedPayload) {
      router.replace("/");
      return;
    }

    try {
      const parsedChanges: SyncChange[] = JSON.parse(storedPayload);
      if (parsedChanges.length === 0) {
        router.replace("/");
        return;
      }
      setChanges(parsedChanges);
    } catch {
      router.replace("/");
    }
  }, [integrationId, router]);

  const handleMerge = () => {
    setIsMerging(true);

    setTimeout(() => {
      sessionStorage.removeItem(`sync_payload_${integrationId}`);
      const toastMessage = isFreshSync
        ? "Changes approved successfully. Sync complete."
        : "Conflicts resolved successfully. Sync complete.";

      toast.success(toastMessage);
      router.push(`/`);
    }, 1500);
  };

  return {
    changes,
    isMerging,
    handleMerge,
  };
}
