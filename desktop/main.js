const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const config = require("./config.json");

function khidkiBanao() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    title: config.name,
    icon: path.join(__dirname, "icon.png"),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.loadURL(config.url);

  win.on("page-title-updated", (e) => {
    e.preventDefault();
    win.setTitle(config.name);
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith("https://cjr62061-tech.github.io")) {
      shell.openExternal(url);
      return { action: "deny" };
    }
    return { action: "allow" };
  });
}

app.whenReady().then(khidkiBanao);

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) khidkiBanao();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});