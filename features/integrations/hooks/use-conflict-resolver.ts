import { useMemo, useState } from "react";
import { SyncChange } from "../types";

export type ResolutionDecision = "LOCAL" | "EXTERNAL";

export function useConflictResolver(changes: SyncChange[]) {
  const [decisions, setDecisions] = useState<
    Record<string, ResolutionDecision>
  >({});

  const handleDecision = (id: string, decision: ResolutionDecision) => {
    setDecisions((prev) => ({
      ...prev,
      [id]: decision,
    }));
  };

  const handleAllDecisions = (decision: ResolutionDecision) => {
    setDecisions((prev) => {
      const next = { ...prev };
      for (const c of changes) {
        next[c.id] = decision;
      }
      return next;
    });
  };

  const isAllResolved = useMemo(() => {
    return (
      changes.length > 0 && Object.keys(decisions).length === changes.length
    );
  }, [changes, decisions]);

  return {
    decisions,
    handleDecision,
    handleAllDecisions,
    isAllResolved,
  };
}
