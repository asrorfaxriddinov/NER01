export default {
  expo: {
    name: "YourApp",
    slug: "your-app",
    ios: {
      bundleIdentifier: "com.yourcompany.yourapp", // ✅ shu qator
    },
    android: {
      package: "com.yourcompany.yourapp",
      usesCleartextTraffic: true,
    },
    extra: {
      apiBaseUrl:         'http://192.168.0.44:3030',
      apiContractBaseUrl: 'http://192.168.0.44:4030',
    },
  },
};