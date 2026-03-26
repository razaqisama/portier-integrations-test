"use server";

import {
  IntegrationDetail,
  MOCK_INTEGRATION_DETAILS,
} from "./mocks/integration-details";

export async function getIntegrationDetailAction(
  integrationName: string
): Promise<IntegrationDetail | null> {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const id = integrationName.toLowerCase();

  if (id in MOCK_INTEGRATION_DETAILS) {
    return MOCK_INTEGRATION_DETAILS[id];
  }

  return null;
}
