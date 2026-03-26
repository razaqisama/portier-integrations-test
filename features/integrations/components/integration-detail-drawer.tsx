"use client";

import { RefreshCcw } from "lucide-react";
import { useState } from "react";

import { Badge, BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { getIntegrationDetailAction } from "../actions";
import { IntegrationDetail } from "../mocks/integration-details";
import { EIntegrationStatus, IntegrationOverview } from "../types";

export function IntegrationDetailDrawer({
  integration,
  onResolveConflict,
  isSyncing,
  children,
}: {
  integration: IntegrationOverview;
  onResolveConflict?: () => void;
  isSyncing?: boolean;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState<IntegrationDetail | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleOpenChange = async (open: boolean) => {
    setIsOpen(open);
    if (open && !data) {
      setIsLoading(true);
      try {
        const result = await getIntegrationDetailAction(integration.name);
        setData(result);
      } catch (_error) {
      } finally {
        setIsLoading(false);
      }
    }
  };

  const badgeVariant = {
    [EIntegrationStatus.SYNCED]: "green",
    [EIntegrationStatus.CONFLICT]: "yellow",
    [EIntegrationStatus.ERROR]: "destructive",
    [EIntegrationStatus.SYNCING]: "blue",
  };

  const statusBadgeStyle = badgeVariant[integration.status] as BadgeVariant;

  return (
    <Drawer open={isOpen} onOpenChange={handleOpenChange} direction="right">
      <DrawerTrigger asChild>{children}</DrawerTrigger>
      <DrawerContent className="bg-popover before:rounded-none before:border-0 p-4">
        <DrawerHeader className="px-0">
          <DrawerTitle className="flex items-center gap-2">
            {integration.name} Details
            <Badge variant={statusBadgeStyle}>{integration.status}</Badge>
          </DrawerTitle>
          <DrawerDescription>
            App ID: {integration.application_id} &bull; Version:{" "}
            {integration.version}
          </DrawerDescription>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto w-full">
          {isLoading ? (
            <div className="flex h-40 items-center justify-center">
              <RefreshCcw className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : data ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-muted/50 p-4">
                  <p className="mb-1 text-xs text-muted-foreground">
                    Total Records
                  </p>
                  <p className="text-xl font-bold">
                    {data.total_records.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-xl bg-muted/50 p-4">
                  <p className="mb-1 text-xs text-muted-foreground">
                    Avg Sync Time
                  </p>
                  <p className="text-xl font-bold">{data.last_sync_duration}</p>
                </div>
              </div>

              <div className="rounded-xl border border-border/50 bg-muted/30 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">
                    Last Successful Sync
                  </p>
                  <p className="text-xs font-semibold text-foreground">
                    {integration.last_synced_at
                      ? new Date(integration.last_synced_at).toLocaleString(
                          "en-US",
                          {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }
                        )
                      : "Never"}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-4 text-sm font-semibold">Sync History</h4>
                <div className="space-y-3">
                  {data.sync_history.length > 0 ? (
                    data.sync_history.map((hist) => (
                      <div
                        key={hist.id}
                        className="space-y-2 rounded-lg border p-4"
                      >
                        <div className="flex items-start justify-between">
                          <span className="text-xs font-medium">
                            {new Date(hist.timestamp).toLocaleDateString()}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {hist.version}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {hist.summary}
                        </p>
                        {hist.changes.length > 0 && (
                          <div className="mt-3 border-t pt-3">
                            <p className="mb-2 text-xs font-medium">Changes:</p>
                            <div className="space-y-1">
                              {hist.changes.map((change) => (
                                <div
                                  key={change.id}
                                  className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground"
                                >
                                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono">
                                    {change.field_name}
                                  </span>
                                  <span className="text-foreground">
                                    {change.change_type}
                                  </span>
                                  {change.change_type === "UPDATE" && (
                                    <>
                                      <span>to</span>
                                      <span className="rounded bg-muted px-1.5 py-0.5 font-mono">
                                        {change.new_value}
                                      </span>
                                    </>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                      No sync history available
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No detail data found.
            </div>
          )}
        </div>

        <DrawerFooter className="flex-col gap-2 border-t px-0 pb-0">
          {integration.status === EIntegrationStatus.CONFLICT && (
            <Button
              type="button"
              className="w-full"
              variant="default"
              onClick={onResolveConflict}
              disabled={isSyncing}
            >
              {isSyncing && (
                <RefreshCcw className="mr-2 h-4 w-4 animate-spin" />
              )}
              {isSyncing ? "Loading..." : "Resolve Conflict"}
            </Button>
          )}
          <DrawerClose asChild>
            <Button type="button" variant="outline" className="w-full">
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
