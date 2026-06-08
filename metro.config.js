const { getDefaultConfig } = require('expo/metro-config');

/**
 * Metro bundler yapılandırması.
 * Uygulama giriş noktası package.json içindeki index.js'tir (Expo Router değil).
 */
const config = getDefaultConfig(__dirname);

module.exports = config;
