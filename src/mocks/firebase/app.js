/**
 * Mock do @react-native-firebase/app
 */
const app = {
  name: '[DEFAULT]',
  options: {},
};

function appModule() {
  return app;
}

appModule.default = appModule;
module.exports = appModule;
module.exports.default = appModule;
