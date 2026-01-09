const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods to renderer
contextBridge.exposeInMainWorld('electronAPI', {
  // Account management
  getAccounts: () => ipcRenderer.invoke('get-accounts'),
  addAccount: (account) => ipcRenderer.invoke('add-account', account),
  deleteAccount: (accountId) => ipcRenderer.invoke('delete-account', accountId),
  updateAccount: (data) => ipcRenderer.invoke('update-account', data),
  
  // Theme
  getTheme: () => ipcRenderer.invoke('get-theme'),
  setTheme: (theme) => ipcRenderer.invoke('set-theme', theme),
  isDarkMode: () => ipcRenderer.invoke('is-dark-mode'),
  
  // Platform info
  platform: process.platform
});

