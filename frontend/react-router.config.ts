import type { Config } from "@react-router/dev/config";

// Static output: both pages are rendered at build time, no Node server needed.
export default {
  ssr: false,
  prerender: ["/", "/recepcja"],
} satisfies Config;
