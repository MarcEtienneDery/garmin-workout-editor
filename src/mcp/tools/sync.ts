import { z } from "zod";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { syncStatus } from "../../shared/activitySync";
import { getStore } from "../../shared/store";
import { getSession, getSettings, runTool } from "../context";
import { profileArg } from "./garmin";
import { refreshActivities, startBackgroundSync } from "./activities";
import { refreshWellness, startBackgroundWellness, wellnessSyncStatus } from "./wellness";

const SCOPES = ["all", "activities", "wellness"] as const;
export type SyncScope = (typeof SCOPES)[number];

export interface SyncGarminArgs {
  profile?: string;
  scope: SyncScope;
  history: boolean;
  days?: number;
}

export async function syncGarmin(args: SyncGarminArgs) {
  if (getSettings().mock) return { mock: true, note: "Mock mode: there is nothing to sync." };
  // getSession resolves the (scoped) profile and throws when it has no Garmin login.
  const name = getSession(args.profile).profile.name;
  const out: Record<string, unknown> = { profile: name };
  if (args.scope !== "wellness") {
    const refreshed = await refreshActivities(name);
    const background = args.history ? startBackgroundSync(name) : null;
    out.activities = { ...refreshed, background, sync: syncStatus(getStore(), name) };
  }
  if (args.scope !== "activities") {
    const span = args.history ? args.days ?? 0 : 0;
    const refreshed = await refreshWellness(name, { manual: true });
    const background = args.history ? startBackgroundWellness(name, span) : null;
    out.wellness = { ...refreshed, background, sync: wellnessSyncStatus(name, span) };
  }
  out.note = args.history
    ? "Recent data is stored now; older history and details keep filling in the background. Call again later, or read with get_activities / get_wellness."
    : "Recent data is stored now. Pass history=true to also fill in older history in the background.";
  return out;
}

export function registerSyncTools(server: McpServer): void {
  server.registerTool(
    "sync_garmin",
    {
      title: "Sync Garmin data",
      description:
        "Pull the latest data from Garmin Connect into the local database: new activities (scope \"activities\") and the last days of daily health data (sleep, HRV, heart rate, Body Battery, stress, weigh-ins; scope \"wellness\"), or both (default). Reads from Garmin and writes only to the local store; it changes nothing on the Garmin account. Garmin responses are cached for a few minutes, so calling it again right away is cheap. With history=true the older history and the details of activities also fill in the background. get_activities, get_readiness and get_wellness already refresh recent data on their own; use this to force a full refresh, to fill in history, or to see the sync status.",
      inputSchema: {
        profile: profileArg,
        scope: z.enum(SCOPES).default("all").describe("What to sync."),
        history: z.boolean().default(false).describe("Also start the background fill of older history (activities, details and older health days)."),
        days: z.number().int().min(1).max(120).optional().describe("With history=true: how many days of health data to fill in (default 60, at most 120)."),
      },
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    },
    (args) => runTool(() => syncGarmin(args))
  );
}
