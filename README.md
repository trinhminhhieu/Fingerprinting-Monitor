# FPME - Fingerprinting Monitor Extension

![FPME Logo](icons/icon_grey_128.png)

**FPME** is a Chrome/Edge extension that monitors and analyzes browser fingerprinting activities on websites. It provides real-time insights into how websites track users through various fingerprinting techniques. **NEW**: FPME now includes advanced fingerprint spoofing capabilities to protect your privacy by rotating browser identities.

## 🚀 Features

### 📊 Monitoring & Detection

- **Real-time Fingerprinting Detection**: Monitor Canvas, WebGL, Audio, and other fingerprinting methods
- **Comprehensive Analysis**: Track 115 JavaScript attributes and 40+ fingerprinting categories
- **Aggressive Feature Detection**: Identify high-risk tracking techniques (18 categories)
- **Script Analysis**: Show which scripts are performing fingerprinting
- **Bilingual Interface**: English labels

### 🎭 NEW: Advanced Fingerprint Spoofing

- **Identity Rotation**: Switch between multiple browser profiles automatically
- **Canvas Protection**: Add noise to canvas fingerprints to prevent tracking
- **WebGL Spoofing**: Fake GPU renderer information
- **Navigator Spoofing**: Modify userAgent, platform, hardware specs
- **Timezone Shifting**: Change reported timezone and language
- **Audio Fingerprint Protection**: Alter audio context signatures
- **Plugin Masking**: Generate realistic but fake plugin lists
- **Auto-Rotation**: Profiles change every 30 minutes automatically
- **Manual Controls**: Toggle spoofing on/off and switch profiles instantly

## 📊 What FPME Tracks

### JavaScript Attributes (115 total)

- Navigator properties (userAgent, platform, plugins, etc.)
- Screen properties (width, height, colorDepth, etc.)
- Window properties (devicePixelRatio, localStorage, etc.)
- Hardware information (hardwareConcurrency, deviceMemory)

### Fingerprinting Categories (40 total)

- **Sensitive**: Basic tracking (timezone, language, cookies)
- **Aggressive**: Advanced tracking (Canvas, WebGL, Audio fingerprinting)

### Aggressive Features (18 total)

High-risk fingerprinting techniques including:

- Canvas fingerprinting
- WebGL renderer information
- Audio context fingerprinting
- Device battery status
- Geolocation access

## 🛠 Installation

### Method 1: Load Unpacked Extension

1. Download or clone this repository
2. Open Chrome/Edge and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the FPME folder
5. The extension icon will appear in your browser toolbar

### Method 2: Manual Installation

1. Download the source files
2. Ensure all files are in the same directory:
   - `manifest.json`
   - `popup.html`
   - `popup.js`
   - `content.js`
   - `background.js`
   - `inject.js`
   - `icons/` folder
3. Follow Method 1 steps

## 📖 How to Use

1. **Navigate to any website** - FPME automatically starts monitoring
2. **Click the FPME icon** in the toolbar to view results
3. **Analyze the popup data**:
   - **Domain**: Current website being analyzed
   - **JS Attributes Tracked**: Percentage of JavaScript properties accessed
   - **Fingerprinting Features**: Detected fingerprinting categories
   - **Aggressive Features**: High-risk tracking techniques
   - **Script Analysis**: Top scripts performing fingerprinting

### Understanding the Results

#### Color Indicators

- **Green**: Low fingerprinting activity (safe)
- **Yellow**: Moderate fingerprinting activity (caution)
- **Red**: High fingerprinting activity (privacy risk)

#### Risk Levels

- **0-11 features**: Low risk
- **12-16 features**: Moderate risk
- **17+ features**: High risk

## 🔒 Privacy & Security

FPME is designed to **protect your privacy**:

- ✅ **No data collection**: All analysis is done locally
- ✅ **No external connections**: No data sent to external servers
- ✅ **Open source**: Code is transparent and auditable
- ✅ **Minimal permissions**: Only requires access to webpage content

## 🛡 Protecting Yourself from Fingerprinting

Based on FPME's findings, here are ways to reduce fingerprinting:

### Browser Settings

- Use **Incognito/Private mode**
- Enable **Do Not Track**
- Disable **JavaScript** on sensitive sites
- Use **strict privacy settings**

### Extensions & Tools

- **uBlock Origin**: Blocks fingerprinting scripts
- **Privacy Badger**: Prevents tracking
- **Firefox**: Better privacy controls than Chrome
- **Tor Browser**: Maximum anonymity

### Best Practices

- **Regularly clear cookies** and browsing data
- **Use VPN** to change IP address
- **Rotate user agents** if possible
- **Disable unnecessary plugins**

## 🔧 Technical Details

### Supported Browsers

- ✅ Google Chrome (Manifest V3)
- ✅ Microsoft Edge (Chromium)
- ✅ Other Chromium-based browsers

### Architecture

- **Content Script**: Monitors webpage fingerprinting activity
- **Injected Script**: Hooks into JavaScript APIs to detect access
- **Background Script**: Manages extension state and icon updates
- **Popup**: Displays analysis results to user

### Detection Methods

FPME detects fingerprinting by monitoring access to:

- `navigator.*` properties
- `screen.*` properties
- Canvas 2D/WebGL contexts
- Audio/Video APIs
- Storage APIs
- Geolocation APIs
- And 100+ other fingerprinting vectors

## 🧪 Testing FPME

### Test Websites

Try FPME on these fingerprinting-heavy sites:

- **Redbubble.com** - E-commerce tracking
- **AmIUnique.org** - Fingerprinting test site
- **BrowserLeaks.com** - Browser fingerprint analysis
- **PanoptiClick.eff.org** - EFF's fingerprinting test

### Expected Results

- **Social media sites**: 40-70% fingerprinting activity
- **E-commerce sites**: 50-80% fingerprinting activity
- **News websites**: 30-60% fingerprinting activity
- **Banking sites**: 60-90% fingerprinting activity (security)

## 🐛 Troubleshooting

### Common Issues

**"No page loaded" message**:

- Refresh the webpage
- Make sure the site allows extensions
- Check if the site has strict CSP policies

**Extension not detecting fingerprinting**:

- Open browser console (F12) and look for `[FPME]` messages
- Ensure the website is actively fingerprinting
- Some sites delay fingerprinting until user interaction

**High CPU usage**:

- FPME monitors many APIs, which can impact performance
- Disable the extension on sites where you don't need monitoring

### Debug Mode

To see detailed logs:

1. Open Developer Console (F12)
2. Look for messages starting with `[FPME]`
3. Monitor the Extension tab for errors

## 📈 Contributing

We welcome contributions! Here's how you can help:

### Bug Reports

- Use the issue tracker
- Include browser version and FPME version
- Provide steps to reproduce the issue
- Include console logs if possible

### Feature Requests

- Describe the fingerprinting technique you'd like monitored
- Explain why it's important for privacy
- Provide example websites that use this technique

### Code Contributions

- Fork the repository
- Create a feature branch
- Follow the existing code style
- Test thoroughly before submitting PR

## 📄 License

MIT License - see LICENSE file for details.

## 👨‍💻 Author

**Trinh Minh Hieu**

- Cybersecurity Researcher
- Privacy Advocate
- Browser Extension Developer

_FPME was created to help users understand and protect against browser fingerprinting techniques used by websites for tracking purposes._

## Support

If you have questions or need help:

- Check the troubleshooting section above
- Open an issue in the repository
- Review the code - it's open source!

---

**⚠️ Disclaimer**: FPME is for educational and privacy protection purposes only. Use responsibly and respect website terms of service.
