import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base path of the site:
//  - localhost (npm run dev)            -> "/"
//  - Render / any site at the domain root -> set BASE_PATH="/" in the host's environment settings
//  - your own server folder (default build) -> "/demo/altasnim/dist/"
export default defineConfig(({ command }) => ({
  base: process.env.BASE_PATH || (command === "build" ? "/demo/altasnim/dist/" : "/"),
  plugins: [react()],
}));
