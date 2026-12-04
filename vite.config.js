import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
    server: {
        proxy: {
            "/api": {
                target: "http://127.0.0.1:8000",
                changeOrigin: true,
                headers: {
                    Origin: "http://127.0.0.1:8000"
                }
            }
        }
    },
    build: {
        rollupOptions: {
            input: {
                main: resolve(projectRoot, "index.html"),
                login: resolve(projectRoot, "rama_danierQC", "emprendi_inicio_sesión", "inicio_sesión.html"),
                register: resolve(projectRoot, "rama_danierQC", "emprendi_registro", "visual.html")
            }
        }
    }
});
