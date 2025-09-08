/**
 * FPME Fingerprint Spoofing Module
 * Giả lập dấu vân tay trình duyệt để chống tracking
 * Author: Trinh Minh Hieu
 */

class FingerprintSpoofer {
    constructor() {
        this.isEnabled = true;
        this.profiles = this.generateProfiles();
        this.currentProfile = this.profiles[Math.floor(Math.random() * this.profiles.length)];
        this.init();
    }

    // Tạo các profile fingerprint khác nhau
    generateProfiles() {
        return [
            {
                name: "Windows Chrome",
                userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                platform: "Win32",
                hardwareConcurrency: 8,
                deviceMemory: 8,
                screen: { width: 1920, height: 1080, colorDepth: 24 },
                timezone: -420, // PST
                language: "en-US",
                webgl: "NVIDIA GeForce RTX 3070"
            },
            {
                name: "Mac Safari",
                userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15",
                platform: "MacIntel",
                hardwareConcurrency: 10,
                deviceMemory: 16,
                screen: { width: 2560, height: 1440, colorDepth: 30 },
                timezone: -480, // PST
                language: "en-US",
                webgl: "AMD Radeon Pro 5500M"
            },
            {
                name: "Linux Firefox",
                userAgent: "Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/119.0",
                platform: "Linux x86_64",
                hardwareConcurrency: 12,
                deviceMemory: 32,
                screen: { width: 1920, height: 1200, colorDepth: 24 },
                timezone: 0, // UTC
                language: "en-GB",
                webgl: "Mesa DRI Intel UHD Graphics"
            }
        ];
    }

    init() {
        if (!this.isEnabled) return;
        
        console.log(`[FPME Spoof] Activating profile: ${this.currentProfile.name}`);
        
        // Spoof tất cả các fingerprinting vectors
        this.spoofNavigator();
        this.spoofScreen();
        this.spoofCanvas();
        this.spoofWebGL();
        this.spoofAudio();
        this.spoofTimezone();
        this.spoofPlugins();
        this.spoofWebRTC();
        this.spoofBattery();
        this.spoofMedia();
    }

    // 1. Giả lập Navigator properties
    spoofNavigator() {
        const profile = this.currentProfile;
        
        // User Agent
        Object.defineProperty(navigator, 'userAgent', {
            get: () => profile.userAgent,
            configurable: true
        });

        // Platform
        Object.defineProperty(navigator, 'platform', {
            get: () => profile.platform,
            configurable: true
        });

        // Hardware Concurrency
        Object.defineProperty(navigator, 'hardwareConcurrency', {
            get: () => profile.hardwareConcurrency,
            configurable: true
        });

        // Device Memory
        Object.defineProperty(navigator, 'deviceMemory', {
            get: () => profile.deviceMemory,
            configurable: true
        });

        // Languages
        Object.defineProperty(navigator, 'languages', {
            get: () => [profile.language, 'en'],
            configurable: true
        });

        Object.defineProperty(navigator, 'language', {
            get: () => profile.language,
            configurable: true
        });

        // WebDriver - Always hide
        Object.defineProperty(navigator, 'webdriver', {
            get: () => undefined,
            configurable: true
        });

        // App Version
        Object.defineProperty(navigator, 'appVersion', {
            get: () => profile.userAgent.split('Mozilla/')[1],
            configurable: true
        });

        // Vendor
        if (profile.userAgent.includes('Chrome')) {
            Object.defineProperty(navigator, 'vendor', {
                get: () => 'Google Inc.',
                configurable: true
            });
        } else if (profile.userAgent.includes('Safari') && !profile.userAgent.includes('Chrome')) {
            Object.defineProperty(navigator, 'vendor', {
                get: () => 'Apple Computer, Inc.',
                configurable: true
            });
        }
    }

    // 2. Giả lập Screen properties
    spoofScreen() {
        const profile = this.currentProfile;
        
        Object.defineProperty(screen, 'width', {
            get: () => profile.screen.width,
            configurable: true
        });

        Object.defineProperty(screen, 'height', {
            get: () => profile.screen.height,
            configurable: true
        });

        Object.defineProperty(screen, 'availWidth', {
            get: () => profile.screen.width,
            configurable: true
        });

        Object.defineProperty(screen, 'availHeight', {
            get: () => profile.screen.height - 40, // Subtract taskbar
            configurable: true
        });

        Object.defineProperty(screen, 'colorDepth', {
            get: () => profile.screen.colorDepth,
            configurable: true
        });

        Object.defineProperty(screen, 'pixelDepth', {
            get: () => profile.screen.colorDepth,
            configurable: true
        });
    }

    // 3. Giả lập Canvas Fingerprint
    spoofCanvas() {
        const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;
        CanvasRenderingContext2D.prototype.getImageData = function(x, y, width, height) {
            const imageData = originalGetImageData.call(this, x, y, width, height);
            
            // Thêm noise nhẹ vào canvas data
            for (let i = 0; i < imageData.data.length; i += 4) {
                if (Math.random() < 0.01) { // 1% pixels
                    imageData.data[i] = Math.floor(Math.random() * 256);     // R
                    imageData.data[i + 1] = Math.floor(Math.random() * 256); // G  
                    imageData.data[i + 2] = Math.floor(Math.random() * 256); // B
                }
            }
            
            return imageData;
        };

        // Spoof canvas toDataURL
        const originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
        HTMLCanvasElement.prototype.toDataURL = function(...args) {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = this.width;
            canvas.height = this.height;
            
            // Copy original canvas with slight modifications
            ctx.drawImage(this, 0, 0);
            
            // Add random pixel noise
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < imageData.data.length; i += 4) {
                if (Math.random() < 0.001) {
                    imageData.data[i] += Math.floor(Math.random() * 3) - 1;
                    imageData.data[i + 1] += Math.floor(Math.random() * 3) - 1;
                    imageData.data[i + 2] += Math.floor(Math.random() * 3) - 1;
                }
            }
            ctx.putImageData(imageData, 0, 0);
            
            return originalToDataURL.call(canvas, ...args);
        };
    }

    // 4. Giả lập WebGL Fingerprint
    spoofWebGL() {
        const profile = this.currentProfile;
        
        const originalGetParameter = WebGLRenderingContext.prototype.getParameter;
        WebGLRenderingContext.prototype.getParameter = function(parameter) {
            // Spoof renderer info
            if (parameter === this.RENDERER) {
                return profile.webgl;
            }
            if (parameter === this.VENDOR) {
                return profile.webgl.split(' ')[0];
            }
            
            return originalGetParameter.call(this, parameter);
        };

        // Spoof WebGL2 if available
        if (window.WebGL2RenderingContext) {
            const originalGetParameter2 = WebGL2RenderingContext.prototype.getParameter;
            WebGL2RenderingContext.prototype.getParameter = function(parameter) {
                if (parameter === this.RENDERER) {
                    return profile.webgl;
                }
                if (parameter === this.VENDOR) {
                    return profile.webgl.split(' ')[0];
                }
                
                return originalGetParameter2.call(this, parameter);
            };
        }
    }

    // 5. Giả lập Audio Context
    spoofAudio() {
        if (window.AudioContext || window.webkitAudioContext) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            const originalGetFloatFrequencyData = AnalyserNode.prototype.getFloatFrequencyData;
            
            AnalyserNode.prototype.getFloatFrequencyData = function(array) {
                originalGetFloatFrequencyData.call(this, array);
                
                // Add noise to audio fingerprint
                for (let i = 0; i < array.length; i++) {
                    array[i] += (Math.random() - 0.5) * 0.0001;
                }
            };
        }
    }

    // 6. Giả lập Timezone
    spoofTimezone() {
        const profile = this.currentProfile;
        
        const originalGetTimezoneOffset = Date.prototype.getTimezoneOffset;
        Date.prototype.getTimezoneOffset = function() {
            return profile.timezone;
        };

        // Spoof Intl.DateTimeFormat timezone
        if (window.Intl && Intl.DateTimeFormat) {
            const originalResolvedOptions = Intl.DateTimeFormat.prototype.resolvedOptions;
            Intl.DateTimeFormat.prototype.resolvedOptions = function() {
                const options = originalResolvedOptions.call(this);
                const timezones = {
                    '-420': 'America/Los_Angeles',
                    '-480': 'America/Los_Angeles', 
                    '0': 'Europe/London'
                };
                options.timeZone = timezones[profile.timezone] || 'UTC';
                return options;
            };
        }
    }

    // 7. Giả lập Plugins
    spoofPlugins() {
        const fakePlugins = this.generateFakePlugins();
        
        Object.defineProperty(navigator, 'plugins', {
            get: () => fakePlugins,
            configurable: true
        });

        Object.defineProperty(navigator, 'mimeTypes', {
            get: () => this.generateFakeMimeTypes(),
            configurable: true
        });
    }

    generateFakePlugins() {
        const profile = this.currentProfile;
        const plugins = [];
        
        if (profile.name.includes('Chrome')) {
            plugins.push({
                name: 'Chrome PDF Plugin',
                description: 'Portable Document Format',
                filename: 'internal-pdf-viewer',
                length: 2
            });
        } else if (profile.name.includes('Safari')) {
            plugins.push({
                name: 'WebKit built-in PDF',
                description: 'Portable Document Format',
                filename: 'internal-pdf-viewer',
                length: 2
            });
        } else if (profile.name.includes('Firefox')) {
            plugins.push({
                name: 'PDF.js',
                description: 'Portable Document Format',
                filename: 'internal-pdf-viewer',
                length: 2
            });
        }
        
        return plugins;
    }

    generateFakeMimeTypes() {
        return [
            {
                type: 'application/pdf',
                description: 'Portable Document Format',
                suffixes: 'pdf'
            }
        ];
    }

    // 8. Spoof WebRTC IP leak
    spoofWebRTC() {
        if (window.RTCPeerConnection) {
            const originalCreateDataChannel = RTCPeerConnection.prototype.createDataChannel;
            RTCPeerConnection.prototype.createDataChannel = function(...args) {
                // Block WebRTC to prevent IP leaks
                throw new Error('WebRTC blocked for privacy');
            };
        }
    }

    // 9. Spoof Battery API
    spoofBattery() {
        if (navigator.getBattery) {
            Object.defineProperty(navigator, 'getBattery', {
                get: () => () => Promise.resolve({
                    charging: true,
                    chargingTime: Infinity,
                    dischargingTime: Infinity,
                    level: 1.0
                }),
                configurable: true
            });
        }
    }

    // 10. Spoof Media Devices
    spoofMedia() {
        if (navigator.mediaDevices && navigator.mediaDevices.enumerateDevices) {
            const originalEnumerateDevices = navigator.mediaDevices.enumerateDevices;
            navigator.mediaDevices.enumerateDevices = function() {
                return Promise.resolve([
                    {
                        deviceId: 'default',
                        kind: 'audioinput',
                        label: 'Default - Microphone',
                        groupId: 'default'
                    },
                    {
                        deviceId: 'default',
                        kind: 'audiooutput', 
                        label: 'Default - Speaker',
                        groupId: 'default'
                    }
                ]);
            };
        }
    }

    // Switch profile
    switchProfile(profileIndex) {
        if (profileIndex < this.profiles.length) {
            this.currentProfile = this.profiles[profileIndex];
            console.log(`[FPME Spoof] Switched to profile: ${this.currentProfile.name}`);
            // Re-initialize with new profile
            this.init();
        }
    }

    // Random profile switch
    randomSwitchProfile() {
        const randomIndex = Math.floor(Math.random() * this.profiles.length);
        this.switchProfile(randomIndex);
    }

    // Enable/disable spoofing
    toggle() {
        this.isEnabled = !this.isEnabled;
        if (this.isEnabled) {
            this.init();
            console.log('[FPME Spoof] Spoofing enabled');
        } else {
            console.log('[FPME Spoof] Spoofing disabled');
        }
    }

    // Get current fingerprint info
    getFingerprint() {
        return {
            userAgent: navigator.userAgent,
            platform: navigator.platform,
            hardwareConcurrency: navigator.hardwareConcurrency,
            deviceMemory: navigator.deviceMemory,
            screen: {
                width: screen.width,
                height: screen.height,
                colorDepth: screen.colorDepth
            },
            timezone: new Date().getTimezoneOffset(),
            language: navigator.language,
            plugins: Array.from(navigator.plugins).map(p => p.name)
        };
    }
}

// Initialize spoofer
console.log('[FPME] Initializing Fingerprint Spoofer...');
const fpmeSpoofer = new FingerprintSpoofer();

// Switch profile every 30 minutes
setInterval(() => {
    fpmeSpoofer.randomSwitchProfile();
}, 30 * 60 * 1000);

// Export for use in other scripts
window.fpmeSpoofer = fpmeSpoofer;
window.fpmeCurrentProfile = fpmeSpoofer.currentProfile.name;

// Listen for control messages from extension
window.addEventListener('message', (event) => {
    if (event.source !== window) return;
    
    if (event.data.type === 'fpme_spoof_toggle') {
        if (event.data.enabled) {
            fpmeSpoofer.isEnabled = true;
            fpmeSpoofer.init();
            console.log('[FPME Spoof] Enabled via popup');
        } else {
            fpmeSpoofer.isEnabled = false;
            console.log('[FPME Spoof] Disabled via popup');
        }
    }
    
    if (event.data.type === 'fpme_spoof_switch') {
        fpmeSpoofer.randomSwitchProfile();
        window.fpmeCurrentProfile = fpmeSpoofer.currentProfile.name;
        console.log('[FPME Spoof] Profile switched via popup:', window.fpmeCurrentProfile);
    }
    
    if (event.data.type === 'fpme_spoof_get_profile') {
        window.fpmeCurrentProfile = fpmeSpoofer.currentProfile.name;
    }
});