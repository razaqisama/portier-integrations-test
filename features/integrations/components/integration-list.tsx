"use client";

import { useState } from "react";
import type { IntegrationOverview } from "../types";
import IntegrationCard from "./integration-card";

export default function IntegrationList({
  integrations,
}: {
  integrations: IntegrationOverview[];
}) {
  const [isAnySyncing, setIsAnySyncing] = useState(false);

  const handleSyncStart = () => setIsAnySyncing(true);
  const handleSyncEnd = () => setIsAnySyncing(false);

  return (
    <ul className="flex flex-row flex-wrap gap-2 mt-4">
      {integrations.map((integration) => (
        <li key={integration.id} className="flex-1 lg:max-w-[266px]">
          <IntegrationCard
            integration={integration}
            isAnySyncing={isAnySyncing}
            onSyncStart={handleSyncStart}
            onSyncEnd={handleSyncEnd}
          />
        </li>
      ))}
    </ul>
  );
}
