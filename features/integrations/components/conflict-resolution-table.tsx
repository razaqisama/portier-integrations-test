"use client";

import { ArrowRight, Check, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { ResolutionDecision } from "../hooks/use-conflict-resolver";
import { SyncChange } from "../types";

/**
 * Formats a raw database field name into a human-readable label.
 * e.g., "device_id" -> "Device ID", "created_at" -> "Created At"
 */
function formatFieldName(fieldName: string): string {
  if (fieldName.toLowerCase() === "id") return "ID";

  return fieldName
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .replace(/\bId\b/g, "ID");
}

interface ConflictResolutionTableProps {
  changes: SyncChange[];
  decisions: Record<string, ResolutionDecision>;
  onDecisionChange: (id: string, decision: ResolutionDecision) => void;
  isFreshSync?: boolean;
}

function ConflictCard({
  change,
  decision,
  onDecisionChange,
}: {
  change: SyncChange;
  decision: ResolutionDecision | undefined;
  onDecisionChange: (id: string, decision: ResolutionDecision) => void;
}) {
  const isDelete = change.change_type === "DELETE";
  const isLocalSelected = decision === "LOCAL";
  const isExternalSelected = decision === "EXTERNAL";

  return (
    <div className="rounded-xl border bg-card overflow-hidden shadow-sm mb-4">
      <div className="border-b bg-muted/20 px-4 py-3 sm:px-6 flex items-center justify-between">
        <h3 className="text-sm sm:text-base font-semibold tracking-tight text-foreground">
          {formatFieldName(change.field_name)}
        </h3>
        {!decision && (
          <span className="text-xs font-semibold text-destructive">
            Selection required
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x border-border">
        <div className="p-4 sm:p-6 flex flex-col space-y-3 bg-card relative">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Current (Local)
            </span>
            <Button
              type="button"
              variant={isLocalSelected ? "default" : "secondary"}
              size="sm"
              className={cn(
                "h-7 px-2.5 text-[11px] font-medium rounded-md tracking-tight transition-all",
                isLocalSelected
                  ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => onDecisionChange(change.id, "LOCAL")}
            >
              {isLocalSelected ? (
                <>
                  <Check className="mr-1 h-3 w-3" />
                  Selected
                </>
              ) : (
                "Use This"
              )}
            </Button>
          </div>
          <div
            className={cn(
              "flex-1 p-3 sm:p-4 rounded-lg border text-sm font-mono transition-all duration-200",
              isLocalSelected
                ? "border-blue-500/50 bg-blue-50 text-blue-900 dark:bg-blue-950/30 dark:border-blue-500/30 dark:text-blue-200 shadow-[0_0_0_1px_rgba(59,130,246,0.2)]"
                : "bg-muted/30 border-border text-muted-foreground hover:bg-muted/50"
            )}
          >
            {change.current_value}
          </div>
        </div>

        <div className="p-4 sm:p-6 flex flex-col space-y-3 bg-card relative">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              New (External)
            </span>
            <Button
              type="button"
              variant={isExternalSelected ? "default" : "secondary"}
              size="sm"
              className={cn(
                "h-7 px-2.5 text-[11px] font-medium rounded-md tracking-tight transition-all",
                isExternalSelected
                  ? "bg-purple-600 hover:bg-purple-700 text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
              onClick={() => onDecisionChange(change.id, "EXTERNAL")}
            >
              {isExternalSelected ? (
                <>
                  <Check className="mr-1 h-3 w-3" />
                  Selected
                </>
              ) : (
                "Use This"
              )}
            </Button>
          </div>
          <div
            className={cn(
              "flex-1 p-3 sm:p-4 rounded-lg border text-sm font-mono transition-all duration-200",
              isExternalSelected
                ? "border-purple-500/50 bg-purple-50 text-purple-900 dark:bg-purple-950/30 dark:border-purple-500/30 dark:text-purple-200 shadow-[0_0_0_1px_rgba(168,85,247,0.2)]"
                : "bg-muted/30 border-border text-muted-foreground hover:bg-muted/50"
            )}
          >
            {isDelete ? (
              <span className="text-destructive font-medium flex items-center gap-2 text-xs sm:text-sm">
                <Trash2 className="h-4 w-4" />
                Record deletion proposed
              </span>
            ) : (
              change.new_value
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FreshSyncRow({
  change,
  decision,
  onDecisionChange,
}: {
  change: SyncChange;
  decision: ResolutionDecision | undefined;
  onDecisionChange: (id: string, decision: ResolutionDecision) => void;
}) {
  const isDelete = change.change_type === "DELETE";
  const isApproved = decision === "EXTERNAL";

  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl border p-4 sm:p-5 transition-all duration-200",
        isApproved
          ? "bg-blue-50/50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/50"
          : "bg-card hover:bg-accent/50"
      )}
    >
      <div className="flex items-center gap-3 sm:w-1/3">
        <Checkbox
          id={`approve-${change.id}`}
          checked={isApproved}
          onCheckedChange={(checked) =>
            onDecisionChange(change.id, checked ? "EXTERNAL" : "LOCAL")
          }
          className="h-5 w-5 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
        />
        <Label
          htmlFor={`approve-${change.id}`}
          className="font-semibold text-sm cursor-pointer select-none"
        >
          {formatFieldName(change.field_name)}
        </Label>
        {isDelete && (
          <Badge
            variant="destructive"
            className="ml-auto sm:ml-2 text-[10px] px-1.5 py-0"
          >
            Deletion
          </Badge>
        )}
      </div>

      <div className="flex-1 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 pl-8 sm:pl-0">
        <div className="flex-1 min-w-0 w-full">
          <p className="text-[10px] uppercase text-muted-foreground font-medium mb-1">
            Current
          </p>
          <div className="text-sm font-mono truncate bg-muted/50 px-2 py-1.5 rounded border">
            {change.current_value}
          </div>
        </div>
        {!isDelete && (
          <ArrowRight className="hidden sm:block h-4 w-4 text-muted-foreground shrink-0 mt-4" />
        )}
        <div className="flex-1 min-w-0 w-full">
          <p className="text-[10px] uppercase text-muted-foreground font-medium mb-1">
            New External
          </p>
          {isDelete ? (
            <div className="text-sm font-medium text-destructive bg-destructive/10 px-2 py-1.5 rounded border border-destructive/20 flex items-center gap-1.5">
              <Trash2 className="h-3.5 w-3.5" /> Delete Target
            </div>
          ) : (
            <div
              className={cn(
                "text-sm font-mono truncate px-2 py-1.5 rounded border transition-colors",
                isApproved
                  ? "bg-blue-100 text-blue-900 border-blue-200 dark:bg-blue-900/40 dark:text-blue-100 dark:border-blue-800"
                  : "bg-muted/50 border-border"
              )}
            >
              {change.new_value}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ConflictResolutionTable({
  changes,
  decisions,
  onDecisionChange,
  isFreshSync,
}: ConflictResolutionTableProps) {
  if (!changes || changes.length === 0) return null;

  return (
    <div className="space-y-4">
      {changes.map((change) => {
        if (isFreshSync) {
          return (
            <FreshSyncRow
              key={change.id}
              change={change}
              decision={decisions[change.id]}
              onDecisionChange={onDecisionChange}
            />
          );
        }
        return (
          <ConflictCard
            key={change.id}
            change={change}
            decision={decisions[change.id]}
            onDecisionChange={onDecisionChange}
          />
        );
      })}
    </div>
  );
}
