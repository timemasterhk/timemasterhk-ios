import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'hk.timemasterhk.app',
  appName: 'TimeMasterhk',
  webDir: 'www',
  ios: {
    contentInset: 'automatic',
    allowsLinkPreview: false
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 800,
      backgroundColor: '#e9f0f3',
      showSpinner: false
    },
    CapacitorHttp: { enabled: true },
    StatusBar: {
      style: 'DEFAULT'
    }
  }
};

export default config;
