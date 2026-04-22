import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// import fs from "fs";  // Comenta o elimina esta línea

// const localIP = "172.20.10.2";

// const keyPath = `C:/mkcert/${localIP}-key.pem`;
// const certPath = `C:/mkcert/${localIP}.pem`;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,  // Cambia localIP por true
    port: 5173,
    // https: {
    //   key: fs.readFileSync(keyPath),
    //   cert: fs.readFileSync(certPath),
    // },
  },
});