/**
 * Script de Seed: Cria o usuário ADMIN inicial no Firebase.
 *
 * COMO USAR:
 * 1. Instale o firebase-admin: npm install firebase-admin --save-dev
 * 2. Baixe a chave de serviço do Firebase Console:
 *    Firebase Console > Configurações > Contas de serviço > Gerar nova chave privada
 * 3. Salve como scripts/serviceAccountKey.json (NUNCA commitar!)
 * 4. Execute: node scripts/seed-admin.js
 *
 * IMPORTANTE: Execute apenas UMA VEZ. Verifique o Firestore após executar.
 */

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const auth      = admin.auth();
const firestore = admin.firestore();

// ─── Configuração do Admin ────────────────────────────────────────────────────
const ADMIN_CONFIG = {
  email:       'admin@moises.app',     // Troque pelo e-mail real
  password:    'Admin@123456',          // Troque por uma senha segura
  displayName: 'Administrador',
};
// ─────────────────────────────────────────────────────────────────────────────

async function createAdmin() {
  console.log('🚀 Iniciando criação do usuário ADMIN...\n');

  try {
    // 1. Cria o usuário no Firebase Auth
    const userRecord = await auth.createUser({
      email:        ADMIN_CONFIG.email,
      password:     ADMIN_CONFIG.password,
      displayName:  ADMIN_CONFIG.displayName,
      emailVerified: true,
    });

    console.log(`✅ Usuário Auth criado: ${userRecord.uid}`);

    // 2. Cria o documento no Firestore
    const now = admin.firestore.FieldValue.serverTimestamp();
    await firestore.collection('users').doc(userRecord.uid).set({
      uid:         userRecord.uid,
      email:       ADMIN_CONFIG.email,
      displayName: ADMIN_CONFIG.displayName,
      role:        'ADMIN',
      isActive:    true,
      createdAt:   now,
      updatedAt:   now,
    });

    console.log(`✅ Documento Firestore criado em users/${userRecord.uid}`);
    console.log('\n─────────────────────────────────────────');
    console.log('🎉 Admin criado com sucesso!');
    console.log(`   Email:  ${ADMIN_CONFIG.email}`);
    console.log(`   UID:    ${userRecord.uid}`);
    console.log('─────────────────────────────────────────');
    console.log('\n⚠️  IMPORTANTE: Troque a senha imediatamente após o primeiro login!');

  } catch (error) {
    if (error.code === 'auth/email-already-exists') {
      console.log('⚠️  Usuário já existe no Auth. Verificando Firestore...');

      const existingUser = await auth.getUserByEmail(ADMIN_CONFIG.email);
      const docRef = firestore.collection('users').doc(existingUser.uid);
      const doc = await docRef.get();

      if (!doc.exists) {
        const now = admin.firestore.FieldValue.serverTimestamp();
        await docRef.set({
          uid:         existingUser.uid,
          email:       ADMIN_CONFIG.email,
          displayName: ADMIN_CONFIG.displayName,
          role:        'ADMIN',
          isActive:    true,
          createdAt:   now,
          updatedAt:   now,
        });
        console.log('✅ Documento Firestore criado para usuário existente.');
      } else {
        console.log('✅ Documento Firestore já existe. Nenhuma ação necessária.');
      }
    } else {
      console.error('❌ Erro:', error.message);
      process.exit(1);
    }
  }

  process.exit(0);
}

createAdmin();
