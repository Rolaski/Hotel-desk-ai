import { existsSync } from "node:fs";
import { join } from "node:path";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, type Plugin } from "vite";

/** `vite preview` answers /recepcja with the home page. Real static hosts serve recepcja/index.html. */
const servePrerenderedPages: Plugin = {
  name: "serve-prerendered-pages",
  configurePreviewServer(server) {
    server.middlewares.use((request, _response, next) => {
      const url = new URL(request.url ?? "/", "http://localhost");
      const page = join(url.pathname, "index.html").replaceAll("\\", "/");
      if (existsSync(join("build/client", page))) request.url = page + url.search;
      next();
    });
  },
};

export default defineConfig({
  plugins: [reactRouter(), servePrerenderedPages],
  resolve: { tsconfigPaths: true },
});
