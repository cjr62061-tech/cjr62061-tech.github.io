const { app, BrowserWindow } = require("electron");
const config = require("./config.json");

function khidkiBanao() {
  const win = new BrowserWindow({
    width: 1100, height: 750,
    title: config.name,
    autoHideMenuBar: true
  });
  win.loadURL(config.url);
}
app.whenReady().then(khidkiBanao);
app.on("window-all-closed", () => app.quit());