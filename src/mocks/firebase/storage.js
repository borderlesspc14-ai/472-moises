/**
 * Mock do @react-native-firebase/storage
 */
const storageInstance = {
  ref: (path) => ({
    putFile: async () => ({ state: 'success' }),
    getDownloadURL: async () => 'https://via.placeholder.com/150',
    delete: async () => {},
  }),
};

function storageModule() {
  return storageInstance;
}

storageModule.default = storageModule;
module.exports = storageModule;
module.exports.default = storageModule;
