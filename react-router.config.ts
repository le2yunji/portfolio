import type { Config } from "@react-router/dev/config";

export default {
  ssr: false,
  prerender: [
    "/",
    "/projects/sopum-map",
    "/projects/deagamdiary",
    "/projects/global-nomad",
  ],
} satisfies Config;
