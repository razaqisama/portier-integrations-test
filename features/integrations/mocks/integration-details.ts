import type { SyncChange } from "../types";

export interface SyncHistoryLog {
  id: string;
  timestamp: string;
  source: string;
  version: string;
  summary: string;
  changes: SyncChange[];
}

export interface IntegrationDetail {
  total_records: number;
  last_sync_duration: string;
  sync_history: SyncHistoryLog[];
}

export const MOCK_INTEGRATION_DETAILS: Record<string, IntegrationDetail> = {
  salesforce: {
    total_records: 15420,
    last_sync_duration: "45s",
    sync_history: [
      {
        id: "hist_sf_002",
        timestamp: "2026-03-23T10:00:00Z",
        source: "Salesforce CRM",
        version: "v2.4.0",
        summary: "Resolved 2 data conflicts manually",
        changes: [
          {
            id: "change_past_01",
            field_name: "account.industry",
            change_type: "UPDATE",
            current_value: "Tech",
            new_value: "Technology & Software",
          },
          {
            id: "change_past_02",
            field_name: "contact.phone",
            change_type: "UPDATE",
            current_value: "+62812345678",
            new_value: "+6281234567890",
          },
        ],
      },
      {
        id: "hist_sf_001",
        timestamp: "2026-03-20T08:15:00Z",
        source: "Salesforce CRM",
        version: "v2.3.9",
        summary: "Initial full sync completed",
        changes: [],
      },
    ],
  },
  hubspot: {
    total_records: 8930,
    last_sync_duration: "12s",
    sync_history: [
      {
        id: "hist_hs_001",
        timestamp: "2026-03-25T08:15:00Z",
        source: "HubSpot Marketing Hub",
        version: "v3.1.0",
        summary: "Auto-synced successfully. No conflicts detected.",
        changes: [],
      },
    ],
  },
  stripe: {
    total_records: 45210,
    last_sync_duration: "1m 12s",
    sync_history: [
      {
        id: "hist_st_001",
        timestamp: "2026-03-23T09:00:00Z",
        source: "Stripe Billing",
        version: "v1.12.5",
        summary: "Resolved 1 deletion conflict",
        changes: [
          {
            id: "change_past_03",
            field_name: "subscription.status",
            change_type: "DELETE",
            current_value: "active",
          },
        ],
      },
    ],
  },
  slack: {
    total_records: 240,
    last_sync_duration: "3s",
    sync_history: [
      {
        id: "hist_sl_001",
        timestamp: "2026-03-25T10:05:00Z",
        source: "Slack Workspace",
        version: "v4.0.2",
        summary: "Routine sync completed.",
        changes: [],
      },
    ],
  },
  zendesk: {
    total_records: 1205,
    last_sync_duration: "18s",
    sync_history: [
      {
        id: "hist_zd_001",
        timestamp: "2026-03-24T11:59:00Z",
        source: "Zendesk Support",
        version: "v2.7.9",
        summary: "Auto-synced successfully.",
        changes: [],
      },
    ],
  },
  intercom: {
    total_records: 3450,
    last_sync_duration: "22s",
    sync_history: [
      {
        id: "hist_ic_001",
        timestamp: "2026-03-23T16:45:00Z",
        source: "Intercom Messenger",
        version: "v1.9.3",
        summary: "Initial sync completed.",
        changes: [],
      },
    ],
  },
};
