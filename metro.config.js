const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

// ─── Mock mode: redireciona @react-native-firebase para mocks locais ──────────
// Ativa com: EXPO_PUBLIC_MOCK_MODE=true npx expo start
const isMockMode = process.env.EXPO_PUBLIC_MOCK_MODE === 'true';

if (isMockMode) {
  const FIREBASE_MOCKS = {
    '@react-native-firebase/app':       path.resolve(__dirname, 'src/mocks/firebase/app.js'),
    '@react-native-firebase/auth':      path.resolve(__dirname, 'src/mocks/firebase/auth.js'),
    '@react-native-firebase/firestore': path.resolve(__dirname, 'src/mocks/firebase/firestore.js'),
    '@react-native-firebase/storage':   path.resolve(__dirname, 'src/mocks/firebase/storage.js'),
  };

  config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (FIREBASE_MOCKS[moduleName]) {
      return { filePath: FIREBASE_MOCKS[moduleName], type: 'sourceFile' };
    }
    return context.resolveRequest(context, moduleName, platform);
  };

  console.log('\n🟡 MOCK MODE ATIVO — Firebase substituído por mocks locais\n');
}
// ──────────────────────────────────────────────────────────────────────────────

module.exports = withNativeWind(config, { input: './global.css' });
