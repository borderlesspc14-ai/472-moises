/**
 * Mock do @react-native-firebase/auth
 * Replica a API exata do módulo real para funcionar no Expo Go.
 */
const { MOCK_USERS_AUTH } = require('./store');

let _currentUser = null;
let _authListeners = [];

function _notifyListeners(user) {
  _authListeners.forEach((cb) => cb(user));
}

function _translateError(code) {
  const map = {
    'auth/user-not-found':    'Usuário não encontrado.',
    'auth/wrong-password':    'Senha incorreta.',
    'auth/invalid-credential': 'Credenciais inválidas. Verifique seu e-mail e senha.',
  };
  const err = new Error(map[code] || 'Erro de autenticação.');
  err.code = code;
  throw err;
}

const authInstance = {
  onAuthStateChanged: (callback) => {
    _authListeners.push(callback);
    // Dispara imediatamente com o estado atual
    setTimeout(() => callback(_currentUser), 0);
    return () => {
      _authListeners = _authListeners.filter((cb) => cb !== callback);
    };
  },

  signInWithEmailAndPassword: async (email, password) => {
    const user = MOCK_USERS_AUTH.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim(),
    );
    if (!user) _translateError('auth/user-not-found');
    if (user.password !== password) _translateError('auth/wrong-password');

    _currentUser = {
      uid:         user.uid,
      email:       user.email,
      displayName: user.displayName,
      photoURL:    null,
    };
    _notifyListeners(_currentUser);
    return { user: _currentUser };
  },

  createUserWithEmailAndPassword: async (email, password) => {
    const uid = 'uid-new-' + Date.now();
    _currentUser = { uid, email, displayName: null, photoURL: null };
    _notifyListeners(_currentUser);
    return { user: _currentUser };
  },

  signOut: async () => {
    _currentUser = null;
    _notifyListeners(null);
  },

  sendPasswordResetEmail: async (email) => {
    const user = MOCK_USERS_AUTH.find(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim(),
    );
    if (!user) _translateError('auth/user-not-found');
    console.log('[MOCK] Password reset sent to:', email);
  },

  currentUser: null,
};

// Expõe getter para currentUser
Object.defineProperty(authInstance, 'currentUser', {
  get: () => _currentUser,
});

// A API do @react-native-firebase/auth exporta uma função que retorna a instância
function authModule() {
  return authInstance;
}

authModule.default = authModule;
module.exports = authModule;
module.exports.default = authModule;
