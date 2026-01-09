# 🛡️ ShieldAuth

A beautiful, simple TOTP (Time-based One-Time Password) authenticator for macOS. Works just like Google Authenticator, but as a native desktop app with no login required.

![ShieldAuth App](assets/screenshot.png)

## ✨ Features

- **🔒 Secure TOTP Generation** - RFC 6238 compliant time-based one-time passwords
- **💾 Local Storage** - All data stored locally and encrypted
- **🎨 Beautiful UI** - Native macOS-style design with light/dark theme support
- **⚡ Quick Copy** - Click any code to copy it to clipboard
- **🖥️ No Login Required** - No account needed, no cloud sync
- **🔄 Auto-refresh** - Codes update automatically every 30 seconds

## 📦 Installation

### Download Pre-built App

Download the latest release from [Releases](https://github.com/yourusername/macos-authenticator/releases).

### Build from Source

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/shieldauth.git
   cd shieldauth
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run in development mode**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   # For macOS
   npm run build
   
   # For Windows
   npm run build:win
   
   # For Linux
   npm run build:linux
   ```

## 🚀 Usage

1. **Add an Account**
   - Click the + button
   - Enter the account name (e.g., "GitHub")
   - Enter the secret key provided by the service
   - Click "Add Account"

2. **Copy a Code**
   - Simply click on any account card to copy the code to clipboard

3. **Edit/Delete Accounts**
   - Hover over an account to see edit and delete buttons

4. **Change Theme**
   - Click the sun icon in the top right to toggle between light, dark, and system themes

## 🔑 How to Get Secret Keys

When setting up 2FA on a service:
1. Look for "Can't scan the QR code?" or "Enter manually" option
2. Copy the secret key (usually a long string of letters and numbers)
3. Paste it into ShieldAuth

## 🛡️ Security

- All secrets are stored locally on your device
- Data is encrypted using electron-store
- No network requests are made
- No analytics or telemetry

## 🛠️ Tech Stack

- [Electron](https://electronjs.org/) - Cross-platform desktop apps
- [electron-store](https://github.com/sindresorhus/electron-store) - Secure local storage
- Pure JavaScript TOTP implementation (RFC 6238)

## 📁 Project Structure

```
shieldauth/
├── src/
│   ├── main.js        # Main Electron process
│   ├── preload.js     # Preload script for IPC
│   ├── index.html     # UI and renderer logic
│   └── totp.js        # TOTP generation algorithm
├── assets/
│   ├── icon.png       # App icon
│   ├── icon.icns      # macOS icon
│   └── icon.ico       # Windows icon
├── package.json
└── README.md
```

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 💡 Roadmap

- [ ] QR code scanning support
- [ ] Import/Export accounts
- [ ] Touch Bar support for MacBook Pro
- [ ] Keyboard shortcuts for quick copy
- [ ] Multiple account organization (folders/tags)

---

Made with ❤️ by ShieldAuth Team

