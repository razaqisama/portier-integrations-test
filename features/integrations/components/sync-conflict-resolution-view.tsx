"use client";

import {
  CheckSquare,
  GitCompareArrows,
  Loader2,
  Merge,
  Shield,
} from "lucide-react";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ConflictResolutionTable } from "@/features/integrations/components/conflict-resolution-table";
import { useConflictResolver } from "@/features/integrations/hooks/use-conflict-resolver";
import { useMergeAction } from "@/features/integrations/hooks/use-merge-action";

export default function SyncConflictResolutionView({
  integrationId,
  context,
}: {
  integrationId: string;
  context?: string;
}) {
  const isFreshSync = context === "fresh_sync";

  const { changes, isMerging, handleMerge } = useMergeAction({
    integrationId,
    isFreshSync,
  });

  const { decisions, handleDecision, handleAllDecisions, isAllResolved } =
    useConflictResolver(changes || []);

  const headerTitle = isFreshSync
    ? "Review & Approve Changes"
    : "Resolve Data Conflict";
  const headerDescription = isFreshSync
    ? "New changes have been detected from the external system. Review each field and decide which value to keep."
    : "A data conflict was detected during sync. Resolve each discrepancy before the merge can proceed.";
  const HeaderIcon = isFreshSync ? GitCompareArrows : Shield;

  const headerGradient = isFreshSync
    ? "from-blue-50 via-blue-50/50 to-transparent border-blue-200/60 dark:from-blue-950/30 dark:via-blue-950/10 dark:to-transparent dark:border-blue-800/40"
    : "from-amber-50 via-amber-50/50 to-transparent border-amber-200/60 dark:from-amber-950/30 dark:via-amber-950/10 dark:to-transparent dark:border-amber-800/40";
  const headerTextColor = isFreshSync
    ? "text-blue-900 dark:text-blue-100"
    : "text-amber-900 dark:text-amber-100";
  const headerIconBg = isFreshSync
    ? "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300"
    : "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-300";
  const headerBadgeVariant: BadgeVariant = isFreshSync ? "blue" : "yellow";

  if (!changes) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground animate-pulse">
          Loading sync data…
        </p>
      </div>
    );
  }

  const approvedCount = Object.values(decisions).filter(
    (d) => d === "EXTERNAL"
  ).length;
  const resolvedCount = isFreshSync
    ? approvedCount
    : Object.keys(decisions).length;
  const totalCount = changes.length;
  const progressPercent =
    totalCount > 0 ? (resolvedCount / totalCount) * 100 : 0;

  return (
    <div className="flex justify-center items-center">
      <div className="w-full max-w-5xl">
        <div
          className={`-translate-y-10 overflow-hidden rounded-2xl border bg-linear-to-br ${headerGradient} p-6 sm:p-8`}
        >
          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
            <div
              className={`shrink-0 flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl ${headerIconBg}`}
            >
              <HeaderIcon className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <h1
                  className={`text-2xl sm:text-3xl font-bold tracking-tight ${headerTextColor}`}
                >
                  {headerTitle}
                </h1>
                <Badge
                  variant={headerBadgeVariant}
                  className="w-fit text-[11px]"
                >
                  {totalCount} {totalCount === 1 ? "change" : "changes"}
                </Badge>
              </div>
              <p
                className={`text-sm leading-relaxed opacity-75 ${headerTextColor} max-w-2xl`}
              >
                {headerDescription}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className={`font-medium ${headerTextColor}`}>
                {isFreshSync ? "Approval Status" : "Resolution Progress"}
              </span>
              <span className={`font-mono tabular-nums ${headerTextColor}`}>
                {resolvedCount}/{totalCount}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-black/5 dark:bg-white/10 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  isFreshSync
                    ? "bg-blue-500 dark:bg-blue-400"
                    : "bg-amber-500 dark:bg-amber-400"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {isFreshSync && totalCount > 0 && (
          <div className="flex justify-end mb-4 px-2 sm:px-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const isAllSelected = approvedCount === totalCount;
                handleAllDecisions(isAllSelected ? "LOCAL" : "EXTERNAL");
              }}
              className="text-xs"
            >
              <CheckSquare className="mr-2 h-3.5 w-3.5" />
              {approvedCount === totalCount ? "Deselect All" : "Select All"}
            </Button>
          </div>
        )}
        <ConflictResolutionTable
          changes={changes}
          decisions={decisions}
          onDecisionChange={handleDecision}
          isFreshSync={isFreshSync}
        />

        <div className="sticky bottom-0 z-10 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 transform translate-y-[20px]">
          <div className="rounded-t-2xl border bg-background/80 backdrop-blur-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-[0_-4px_24px_-4px_rgba(0,0,0,0.08)]">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              {isFreshSync ? (
                <span className="text-foreground font-medium">
                  {approvedCount === 0
                    ? "No changes approved. Ready to merge as is."
                    : `${approvedCount} change${
                        approvedCount === 1 ? "" : "s"
                      } approved. Ready to merge.`}
                </span>
              ) : isAllResolved ? (
                <span className="text-foreground font-medium">
                  ✓ All changes resolved. Ready to merge.
                </span>
              ) : (
                <span>
                  {totalCount - resolvedCount} remaining{" "}
                  {totalCount - resolvedCount === 1 ? "decision" : "decisions"}
                </span>
              )}
            </p>
            <Button
              type="button"
              size="lg"
              onClick={() => handleMerge()}
              disabled={!isAllResolved || isMerging}
              className="w-full sm:w-auto min-w-[200px] transition-all"
            >
              {isMerging ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Merging…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Merge className="h-4 w-4" />
                  {isFreshSync ? "Approve Changes" : "Merge Changes"}
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
