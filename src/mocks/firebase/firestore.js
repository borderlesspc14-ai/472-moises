/**
 * Mock do @react-native-firebase/firestore
 * Replica a API do Firestore com um store em memória.
 */
const { MOCK_FIRESTORE } = require('./store');

const _store = JSON.parse(JSON.stringify(
  MOCK_FIRESTORE,
  (key, val) => val instanceof Date ? val.toISOString() : val,
));

// Reconstrói datas
Object.keys(_store.users).forEach((uid) => {
  _store.users[uid].createdAt = new Date();
  _store.users[uid].updatedAt = new Date();
});

const _snapshotListeners = {}; // path → [callbacks]

function _makeSnapshot(collection, docId) {
  const data = (_store[collection] || {})[docId];
  return {
    exists: !!data,
    id: docId,
    data: () => (data ? { ...data } : undefined),
  };
}

function _notifyDocListeners(path, snapshot) {
  (_snapshotListeners[path] || []).forEach((cb) => cb(snapshot));
}

function _docRef(collectionName, docId) {
  const path = `${collectionName}/${docId}`;
  return {
    get: async () => _makeSnapshot(collectionName, docId),

    onSnapshot: (onNext, onError) => {
      if (!_snapshotListeners[path]) _snapshotListeners[path] = [];
      _snapshotListeners[path].push(onNext);
      // Dispara imediatamente
      setTimeout(() => onNext(_makeSnapshot(collectionName, docId)), 0);
      return () => {
        _snapshotListeners[path] = (_snapshotListeners[path] || []).filter(
          (cb) => cb !== onNext,
        );
      };
    },

    set: async (data, options) => {
      if (!_store[collectionName]) _store[collectionName] = {};
      if (options && options.merge) {
        _store[collectionName][docId] = {
          ...(_store[collectionName][docId] || {}),
          ...data,
        };
      } else {
        _store[collectionName][docId] = { ...data };
      }
      _notifyDocListeners(path, _makeSnapshot(collectionName, docId));
    },

    update: async (data) => {
      if (!_store[collectionName]) _store[collectionName] = {};
      _store[collectionName][docId] = {
        ...(_store[collectionName][docId] || {}),
        ...data,
      };
      _notifyDocListeners(path, _makeSnapshot(collectionName, docId));
    },

    delete: async () => {
      if (_store[collectionName]) {
        delete _store[collectionName][docId];
      }
      _notifyDocListeners(path, { exists: false, id: docId, data: () => undefined });
    },
  };
}

function _collectionRef(collectionName) {
  return {
    doc: (docId) => _docRef(collectionName, docId),

    where: () => _collectionRef(collectionName),
    orderBy: () => _collectionRef(collectionName),
    limit: () => _collectionRef(collectionName),

    get: async () => {
      const docs = Object.entries(_store[collectionName] || {}).map(
        ([id, data]) => ({
          id,
          exists: true,
          data: () => ({ ...data }),
        }),
      );
      return { docs, empty: docs.length === 0, size: docs.length };
    },
  };
}

const firestoreInstance = {
  collection: (name) => _collectionRef(name),
  settings: () => {},
};

const FieldValue = {
  serverTimestamp: () => new Date(),
  increment: (n) => ({ _increment: n }),
  arrayUnion: (...items) => ({ _arrayUnion: items }),
  arrayRemove: (...items) => ({ _arrayRemove: items }),
  delete: () => ({ _delete: true }),
};

const FieldPath = {
  documentId: () => '__name__',
};

function firestoreModule() {
  return firestoreInstance;
}

firestoreModule.FieldValue  = FieldValue;
firestoreModule.FieldPath   = FieldPath;
firestoreModule.default     = firestoreModule;

module.exports = firestoreModule;
module.exports.default = firestoreModule;
module.exports.FieldValue = FieldValue;
module.exports.FieldPath  = FieldPath;
module.exports.FirebaseFirestoreTypes = {};
