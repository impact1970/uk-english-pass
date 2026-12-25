import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.nelnel.ukenglishpass',
  appName: 'UK English Pass',
  webDir: 'dist',
  ios: {
    backgroundColor: '#133c55',
    contentInset: 'automatic',
    preferredContentMode: 'mobile',
    scheme: 'App',
  },
}

export default config
