import { app, BrowserWindow, Menu } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isDev = !app.isPackaged;

const createWindow = () => {
    console.log("Creating Electron window...");

    const win = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 700,

        icon: path.join(__dirname, "../public/logo.ico"),
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    // Remove File, Edit, View, Window menu
    Menu.setApplicationMenu(null);
    

    if (isDev) {
        // Load React/Vite development server
        win.loadURL("http://localhost:5173");

        // Open DevTools after React has loaded
        win.webContents.once("did-finish-load", () => {
            console.log("React application loaded");

            win.webContents.openDevTools({
                mode: "detach"
            });
        });

        // Detect renderer errors
        win.webContents.on(
            "console-message",
            (event, level, message, line, sourceId) => {
                console.log(
                    `[Renderer] ${message} (${sourceId}:${line})`
                );
            }
        );

        win.webContents.on("did-fail-load", (event, errorCode, errorDescription) => {
            console.error(
                `Failed to load React application: ${errorCode} - ${errorDescription}`
            );
        });
    } else {
        // Load React production build
        win.loadFile(
            path.join(__dirname, "../dist/index.html")
        );
    }
};

app.whenReady().then(() => {
    console.log("Electron application started");

    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});