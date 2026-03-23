module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ['babel-preset-expo', { jsxImportSource: 'nativewind' }],
    ],
    // react-native-reanimated v4+ usa a Nova Arquitetura (JSI) — plugin Babel não é mais necessário
  };
};
