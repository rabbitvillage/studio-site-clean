import vinext from "vinext";
import { defineConfig } from "vite";
// A static public portfolio: no account, database or remote connector is needed.
export default defineConfig({
  server: { host: "127.0.0.1", strictPort: true },
  // This static site has no deployment ID. Define these explicitly because the
  // current dev client reads them in browser-side navigation and hot updates.
  define: {
    "process.env.__VINEXT_DEPLOYMENT_ID": JSON.stringify(""),
    "process.env.NEXT_DEPLOYMENT_ID": JSON.stringify(""),
  },
  plugins: [vinext()],
});
