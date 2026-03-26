"use client";

import { RefreshCcw } from "lucide-react";
import { Badge, BadgeVariant } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utilities/format-relative-time";
import { useSyncAction } from "../hooks/use-sync-action";
import { EIntegrationStatus, IntegrationOverview } from "../types";
import { IntegrationDetailDrawer } from "./integration-detail-drawer";

export default function IntegrationCard({
  integration,
  isAnySyncing,
  onSyncStart,
  onSyncEnd,
}: {
  integration: IntegrationOverview;
  isAnySyncing: boolean;
  onSyncStart: () => void;
  onSyncEnd: () => void;
}) {
  const { status, handleSync, isSyncing } = useSyncAction({
    applicationId: integration.application_id,
    initialStatus: integration.status,
    integrationName: integration.name,
    onSyncStart,
    onSyncEnd,
  });

  const badgeVariant = {
    [EIntegrationStatus.SYNCED]: "green",
    [EIntegrationStatus.CONFLICT]: "yellow",
    [EIntegrationStatus.ERROR]: "destructive",
    [EIntegrationStatus.SYNCING]: "blue",
  };

  const cardVariant = {
    [EIntegrationStatus.SYNCED]: "",
    [EIntegrationStatus.CONFLICT]: "bg-yellow-200/10 ring-yellow-500",
    [EIntegrationStatus.ERROR]: "bg-red-200/10 ring-red-500",
    [EIntegrationStatus.SYNCING]: "",
  };

  const statusBadgeStyle = badgeVariant[status] as BadgeVariant;
  const cardStyle = cardVariant[status];

  return (
    <Card className={cardStyle}>
      <CardHeader className="gap-1">
        <div className="flex flex-row justify-between items-center">
          <Badge variant={statusBadgeStyle}>{status}</Badge>{" "}
          <p className="text-xs text-muted-foreground">{integration.version}</p>
        </div>
        <CardTitle className="mt-4 text-xl font-bold flex justify-between items-center gap-2">
          {integration.name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-row justify-between items-end">
          <p className="text-xs text-muted-foreground">Last synced</p>
          <p className="text-xs text-muted-foreground">
            {formatRelativeTime(integration.last_synced_at)}
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex flex-row justify-between gap-2">
        <IntegrationDetailDrawer
          integration={integration}
          onResolveConflict={() => handleSync({ isResolveConflict: true })}
          isSyncing={isSyncing}
        >
          <Button type="button" variant="outline" className="flex-1">
            Detail
          </Button>
        </IntegrationDetailDrawer>
        <Button
          type="button"
          className="flex-1"
          onClick={() => handleSync()}
          disabled={isAnySyncing || isSyncing}
        >
          <RefreshCcw className={isSyncing ? "animate-spin" : ""} />
          {isSyncing ? "Syncing..." : "Sync Now"}
        </Button>
      </CardFooter>
    </Card>
  );
}
