const { app, BrowserWindow, shell } = require("electron");
const path = require("path");
const fs = require("fs");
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

  const localFile = path.join(__dirname, "site", "index.html");
  if (fs.existsSync(localFile)) {
    win.loadFile(localFile);
  } else {
    win.loadURL(config.url);
  }

  win.webContents.on("did-fail-load", () => {
    if (fs.existsSync(localFile)) {
      win.loadFile(localFile);
    }
  });

  win.on("page-title-updated", (e) => {
    e.preventDefault();
    win.setTitle(config.name);
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("file://") || url.startsWith("https://cjr62061-tech.github.io")) {
      return { action: "allow" };
    }
    shell.openExternal(url);
    return { action: "deny" };
  });

  win.webContents.on("will-navigate", (e, url) => {
    if (!url.startsWith("file://") && !url.startsWith("https://cjr62061-tech.github.io")) {
      e.preventDefault();
      shell.openExternal(url);
    }
  });
}

app.whenReady().then(khidkiBanao);

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) khidkiBanao();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});