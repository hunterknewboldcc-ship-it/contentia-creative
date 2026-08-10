import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://contentiacreative.com",
  output: "server",
  adapter: cloudflare(),
  integrations: [tailwind(), react()],
});
