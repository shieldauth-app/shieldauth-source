const { app, BrowserWindow, ipcMain, nativeTheme } = require('electron');
const path = require('path');
const Store = require('electron-store');

// Initialize store for persistent data
const store = new Store({
  name: 'shieldauth-data',
  encryptionKey: 'shieldauth-secure-key-2024'
});

let mainWindow;

function createWindow() {
  // Get saved window bounds or use defaults
  const bounds = store.get('windowBounds', { width: 400, height: 600 });
  
  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    minWidth: 350,
    minHeight: 500,
    maxWidth: 500,
    maxHeight: 800,
    frame: false,
    transparent: true,
    vibrancy: 'sidebar',
    visualEffectState: 'active',
    titleBarStyle: 'hiddenInset',
    trafficLightPosition: { x: 15, y: 15 },
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    },
    icon: path.join(__dirname, '../assets/icon.png'),
    show: false,
    backgroundColor: '#00000000'
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Save window bounds on resize
  mainWindow.on('resize', () => {
    store.set('windowBounds', mainWindow.getBounds());
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// IPC Handlers for account management
ipcMain.handle('get-accounts', () => {
  return store.get('accounts', []);
});

ipcMain.handle('add-account', (event, account) => {
  const accounts = store.get('accounts', []);
  const newAccount = {
    id: Date.now().toString(),
    name: account.name,
    issuer: account.issuer || '',
    secret: account.secret.replace(/\s/g, '').toUpperCase(),
    createdAt: new Date().toISOString()
  };
  accounts.push(newAccount);
  store.set('accounts', accounts);
  return newAccount;
});

ipcMain.handle('delete-account', (event, accountId) => {
  const accounts = store.get('accounts', []);
  const filtered = accounts.filter(acc => acc.id !== accountId);
  store.set('accounts', filtered);
  return true;
});

ipcMain.handle('update-account', (event, { id, name, issuer }) => {
  const accounts = store.get('accounts', []);
  const index = accounts.findIndex(acc => acc.id === id);
  if (index !== -1) {
    accounts[index].name = name;
    accounts[index].issuer = issuer || '';
    store.set('accounts', accounts);
    return accounts[index];
  }
  return null;
});

ipcMain.handle('get-theme', () => {
  return store.get('theme', 'system');
});

ipcMain.handle('set-theme', (event, theme) => {
  store.set('theme', theme);
  if (theme === 'system') {
    nativeTheme.themeSource = 'system';
  } else {
    nativeTheme.themeSource = theme;
  }
  return theme;
});

ipcMain.handle('is-dark-mode', () => {
  return nativeTheme.shouldUseDarkColors;
});

// App lifecycle
app.whenReady().then(() => {
  // Apply saved theme
  const savedTheme = store.get('theme', 'system');
  if (savedTheme !== 'system') {
    nativeTheme.themeSource = savedTheme;
  }
  
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Security: Disable navigation
app.on('web-contents-created', (event, contents) => {
  contents.on('will-navigate', (event) => {
    event.preventDefault();
  });
});

