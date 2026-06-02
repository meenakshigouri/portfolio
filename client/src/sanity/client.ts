import { createClient } from "@sanity/client";

export const client = createClient({
  projectId: "sgnafhps",
  dataset: "production",
  apiVersion: "2025-05-27",
  useCdn: true,
});
