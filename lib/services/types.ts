export type ChangeType = "UPDATE" | "DELETE";

interface BaseChange {
  id: string;
  field_name: string;
  change_type: ChangeType;
}

export interface UpdateChange extends BaseChange {
  change_type: "UPDATE";
  current_value: string;
  new_value: string;
}

export interface DeleteChange extends BaseChange {
  change_type: "DELETE";
  current_value: string;
  new_value?: never;
}

export type SyncChange = UpdateChange | DeleteChange;

export interface SyncApproval {
  application_name: string;
  changes: SyncChange[];
}

export interface SyncApiResponse {
  code: string;
  message: string;
  data: {
    sync_approval: SyncApproval;
    metadata: Record<string, unknown>;
  };
}
