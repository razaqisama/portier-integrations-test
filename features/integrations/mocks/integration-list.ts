import { EIntegrationStatus, IntegrationOverview } from "../types";

export const MOCK_INTEGRATIONS: IntegrationOverview[] = [
  {
    id: "int_01",
    application_id: "salesforce",
    name: "Salesforce",
    status: EIntegrationStatus.CONFLICT,
    last_synced_at: "2026-03-24T14:30:00Z",
    version: "v2.4.1",
  },
  {
    id: "int_02",
    application_id: "hubspot",
    name: "HubSpot",
    status: EIntegrationStatus.SYNCED,
    last_synced_at: "2026-03-23T08:15:00Z",
    version: "v3.1.0",
  },
  {
    id: "int_03",
    application_id: "stripe",
    name: "Stripe",
    status: EIntegrationStatus.ERROR,
    last_synced_at: "2026-03-23T09:00:00Z",
    version: "v1.12.5",
  },
  {
    id: "int_04",
    application_id: "slack",
    name: "Slack",
    status: EIntegrationStatus.SYNCED,
    last_synced_at: "2026-03-23T10:05:00Z",
    version: "v4.0.2",
  },
  {
    id: "int_05",
    application_id: "zendesk",
    name: "Zendesk",
    status: EIntegrationStatus.SYNCED,
    last_synced_at: "2026-03-23T11:59:00Z",
    version: "v2.8.0",
  },
  {
    id: "int_06",
    application_id: "intercom",
    name: "Intercom",
    status: EIntegrationStatus.SYNCED,
    last_synced_at: "2026-03-23T16:45:00Z",
    version: "v1.9.3",
  },
];
