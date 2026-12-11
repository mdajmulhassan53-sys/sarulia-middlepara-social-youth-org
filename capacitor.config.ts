import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.sarulia.midpara',
  appName: 'সারুলিয়া মধ্যপাড়া সামাজিক যুব সংগঠন',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    androidScheme: 'https',
  },
}

export default config
