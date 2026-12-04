import { createServerFn } from "@tanstack/react-start";

// Returns the browser-safe Google Maps key used in the public map embed URL.
// The key ends up in the iframe URL anyway, so it must be restricted to the site's domains in Google Cloud.
export const getMapsEmbedKey = createServerFn({ method: "GET" }).handler(async () => {
  return { key: process.env["GOOGLE_API_KEY"] ?? "" };
});
