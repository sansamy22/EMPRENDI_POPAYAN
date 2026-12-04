import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const python = process.env.PYTHON || (process.platform === "win32" ? "python" : "python3");
const backend = spawn(python, ["rama_danierQC/server.py"], {
    cwd: projectRoot,
    stdio: "inherit"
});

let stopping = false;
let startupError;
backend.once("error", (error) => {
    startupError = error;
});

async function waitForBackend() {
    const deadline = Date.now() + 10000;
    while (Date.now() < deadline) {
        if (startupError) {
            throw new Error(`No se pudo iniciar Python (${python}): ${startupError.message}`);
        }
        if (backend.exitCode !== null) {
            throw new Error(`El servidor Python terminó con código ${backend.exitCode}.`);
        }

        try {
            await fetch("http://127.0.0.1:8000/api/session");
            return;
        } catch {
            await new Promise((resolve) => setTimeout(resolve, 150));
        }
    }
    throw new Error("El servidor Python no respondió en http://127.0.0.1:8000.");
}

let vite;
async function stop(exitCode = 0) {
    if (stopping) {
        return;
    }
    stopping = true;
    if (vite) {
        await vite.close();
    }
    if (backend.exitCode === null) {
        backend.kill();
    }
    process.exitCode = exitCode;
}

try {
    await waitForBackend();
    vite = await createServer({ root: projectRoot });
    await vite.listen();
    vite.printUrls();
} catch (error) {
    console.error(error.message);
    await stop(1);
}

process.once("SIGINT", () => {
    void stop();
});
process.once("SIGTERM", () => {
    void stop();
});
backend.once("exit", (code) => {
    if (!stopping) {
        console.error(`El servidor Python se detuvo${code === null ? "" : ` (código ${code})`}.`);
        void stop(code || 1);
    }
});

if (!stopping) {
    await new Promise((resolve) => backend.once("exit", resolve));
}
