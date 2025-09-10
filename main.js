const { app, BrowserWindow } = require("electron");
const path = require("path");

let widget;

function createWidget() {
  widget = new BrowserWindow({
    width: 215,
    height: 215,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    fullscreenable: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  widget.loadFile(path.join(__dirname, "index.html"));
  widget.setMenuBarVisibility(false);

  widget.setAlwaysOnTop(true, "screen-saver");
  widget.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
}

app.whenReady().then(createWidget);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
