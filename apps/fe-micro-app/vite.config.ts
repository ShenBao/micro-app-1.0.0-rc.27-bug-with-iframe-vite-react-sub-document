import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const isBuild = command === "build";
  return {
    base: "fe-micro-app",
    define: isBuild
      ? {
          "process.env.NODE_ENV": JSON.stringify(
            process.env.NODE_ENV || "production"
          ),
        }
      : {},
    build: isBuild ? {
      lib: {
        entry: resolve(__dirname, "src/main.tsx"),
        name: "MyApp",
        formats: ["iife"],
        fileName: () => "app.js",
      },
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
        },
      },
    } : {},
    plugins: [react()],
    server: {
      port: 9001,
    },
  };
});
