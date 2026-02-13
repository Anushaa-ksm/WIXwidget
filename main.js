const { app, BrowserWindow, Notification, ipcMain } = require("electron");
const path = require("path");
const fs = require("fs");

let win;

const waterFile = path.join(__dirname, "data/water.json");

function createWindow() {
  win = new BrowserWindow({
    width: 420,
    height: 460,
    frame: false,
    resizable: false,
    alwaysOnTop: true,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(() => {
  createWindow();
  startWaterReminder();
});

/* ---------- WATER LOGIC ---------- */

function getToday() {
  return new Date().toISOString().split("T")[0];
}

function readWater() {
  const data = JSON.parse(fs.readFileSync(waterFile));
  if (data.date !== getToday()) {
    data.date = getToday();
    data.count = 0;
    fs.writeFileSync(waterFile, JSON.stringify(data, null, 2));
  }
  return data;
}

function incrementWater() {
  const data = readWater();
  data.count += 1;
  fs.writeFileSync(waterFile, JSON.stringify(data, null, 2));
  return data.count;
}

/* hourly reminder */
function startWaterReminder() {
  setInterval(() => {
    const notification = new Notification({
      title: "💧 Water Reminder",
      body: "Time to drink water bestie 💙",
      actions: [{ type: "button", text: "I drank water 🥤" }],
      closeButtonText: "Later"
    });

    notification.on("action", () => {
      const total = incrementWater();
      win.webContents.send("water-updated", total);
    });

    notification.show();
  }, 2 * 60 * 1000); // 1 hour
}

/* renderer request */
ipcMain.handle("get-water", () => {
  return readWater();
});
