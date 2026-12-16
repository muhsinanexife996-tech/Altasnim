import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path of the site:
//  - localhost (npm run dev)         -> "/"
//  - Render (it sets RENDER=true)    -> "/"
//  - your own server folder build    -> "/demo/altasnim/dist/"
// You can always override it with the BASE_PATH environment variable.
export default defineConfig(({ command }) => ({
  base:
    process.env.BASE_PATH ||
    (process.env.RENDER ? "/" : command === "build" ? "/demo/altasnim/dist/" : "/"),
  plugins: [react()],
  // keep 5173 free for the CMS (Al-Tasnim-Backend); the website runs on 5174
  server: { port: 5174, strictPort: true },
}));
