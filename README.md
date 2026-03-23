# Moises App

Plataforma mobile de gestão de liderança política — Android & iOS.

**Stack:** Expo SDK 54 · React Native · TypeScript · NativeWind v4 · Firebase · Expo Router v4

---

## Hierarquia de Usuários

```
ADMIN
  └── COORDENADOR (n coordenadores)
        └── LÍDER (até 20 por coordenador)
              └── ATIVISTA (até 7 por líder)
                    └── LEADS (cadastros públicos via inviteLink)
```

**Path de rastreabilidade dos leads:**
```
leads/{ID_LEAD}  →  rootPath: "ID_COORD/ID_LIDER/ID_ATIVISTA"
```

---

## Pré-requisitos

- Node.js ≥ 18
- npm ≥ 9
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`
- Android Studio (para build Android) ou Xcode (para build iOS)
- Conta no [Firebase Console](https://console.firebase.google.com)

---

## Setup Inicial

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar o Firebase

#### 2.1 Criar projeto no Firebase Console

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Crie um novo projeto (ex: `moises-app`)
3. Ative os serviços:
   - **Authentication** → Método: Email/Senha
   - **Firestore Database** → Modo produção
   - **Storage** → Modo produção

#### 2.2 Configurar Android

1. Registre o app Android com o pacote: `com.moises.app`
2. Baixe o arquivo `google-services.json`
3. Substitua o arquivo `google-services.json` na raiz do projeto

#### 2.3 Configurar iOS

1. Registre o app iOS com o Bundle ID: `com.moises.app`
2. Baixe o arquivo `GoogleService-Info.plist`
3. Substitua o arquivo `GoogleService-Info.plist` na raiz do projeto

### 3. Configurar Firestore Security Rules

```bash
# Instale o Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicialize (selecione seu projeto)
firebase use --add

# Faça deploy das rules
firebase deploy --only firestore:rules,firestore:indexes,storage
```

### 4. Criar o usuário ADMIN inicial

```bash
# Instale o firebase-admin
npm install firebase-admin --save-dev

# Baixe a chave de serviço:
# Firebase Console > Configurações do Projeto > Contas de serviço > Gerar nova chave privada
# Salve como: scripts/serviceAccountKey.json

# Edite o e-mail e senha em scripts/seed-admin.js
# Execute o seed
node scripts/seed-admin.js
```

---

## Build e Execução

### Desenvolvimento (necessita build nativo — @react-native-firebase não funciona no Expo Go)

```bash
# Cria o build de desenvolvimento
eas build --profile development --platform android
# ou
eas build --profile development --platform ios

# Após instalar o dev client no dispositivo, inicie o servidor
npx expo start --dev-client
```

### Build local (requer Android Studio / Xcode)

```bash
# Android
npx expo run:android

# iOS
npx expo run:ios
```

### Build de produção via EAS

```bash
# Android (AAB para Play Store)
eas build --profile production --platform android

# iOS (para App Store)
eas build --profile production --platform ios
```

---

## Estrutura do Projeto

```
moises-app/
├── app/                        # Expo Router — rotas file-based
│   ├── _layout.tsx             # Root layout (AuthProvider, providers)
│   ├── index.tsx               # Rota raiz (redirect por role)
│   ├── +not-found.tsx          # 404
│   ├── (auth)/
│   │   ├── _layout.tsx
│   │   └── login.tsx           # Tela de login
│   ├── (admin)/                # Dashboard do Admin
│   ├── (coord)/                # Dashboard do Coordenador
│   ├── (lider)/                # Dashboard do Líder
│   └── (ativista)/             # Escritório do Ativista
│
├── src/
│   ├── types/index.ts          # Tipos TypeScript globais
│   ├── constants/
│   │   ├── roles.ts            # Metadados de roles
│   │   └── colors.ts           # Paleta de cores
│   ├── services/firebase/
│   │   ├── config.ts           # Instâncias Firebase
│   │   ├── auth.service.ts     # Funções de autenticação
│   │   └── users.service.ts    # CRUD de usuários
│   ├── contexts/
│   │   └── AuthContext.tsx     # Context + Provider de autenticação
│   ├── hooks/
│   │   └── useAuth.ts          # Hook principal de auth
│   └── components/
│       ├── ui/                 # Button, Input, LoadingScreen, etc.
│       └── layout/             # RoleGuard
│
├── firebase/
│   ├── firestore.rules         # Security Rules do Firestore
│   ├── firestore.indexes.json  # Índices compostos do Firestore
│   └── storage.rules           # Security Rules do Storage
│
├── scripts/
│   └── seed-admin.js           # Script para criar usuário admin
│
├── app.json                    # Configuração do Expo
├── eas.json                    # Configuração do EAS Build
├── tailwind.config.js          # NativeWind / Tailwind
├── babel.config.js
├── metro.config.js
├── tsconfig.json
├── global.css                  # Entry point do NativeWind
├── google-services.json        # ⚠️ Substituir pelo arquivo real (Android)
└── GoogleService-Info.plist    # ⚠️ Substituir pelo arquivo real (iOS)
```

---

## Modelo de Dados — Firestore

### Coleção `users`

```typescript
{
  uid:          string,       // mesmo ID do Firebase Auth
  email:        string,
  displayName:  string,
  photoURL?:    string,
  role:         'ADMIN' | 'COORD' | 'LIDER' | 'ATIVISTA',
  rootPath?:    string,       // "ID_COORD" (LIDER) | "ID_COORD/ID_LIDER" (ATIVISTA)
  coordId?:     string,       // ID do coordenador (LIDER e ATIVISTA)
  liderId?:     string,       // ID do líder (ATIVISTA)
  maxMembers?:  number,       // 20 para COORD, 7 para LIDER
  isActive:     boolean,
  createdAt:    Timestamp,
  updatedAt:    Timestamp,
}
```

### Coleção `leads`

```typescript
{
  id:                 string,
  nome:               string,
  telefone:           string,
  email?:             string,
  bairro?:            string,
  dataNascimento?:    Timestamp,
  rootPath:           string,   // "ID_COORD/ID_LIDER/ID_ATIVISTA"
  coordId:            string,
  liderId:            string,
  ativistaId:         string,
  status:             'NOVO' | 'APROVADO' | 'INVALIDADO' | 'PENDENTE',
  motivoInvalidacao?: string,
  deletedAt?:         Timestamp, // soft delete
  createdAt:          Timestamp,
  updatedAt:          Timestamp,
}
```

---

## Roadmap de Sprints

| Sprint | Descrição | Status |
|--------|-----------|--------|
| **1** | Setup, Firebase, Auth com roles, Roteamento hierárquico | ✅ **Concluída** |
| 2 | CRUDs de Coordenadores e Líderes | ⏳ Pendente |
| 3 | Link de convite, Cadastro público de Ativistas | ⏳ Pendente |
| 4 | Escritório do Ativista (WhatsApp, lista de indicados) | ⏳ Pendente |
| 5 | Call Center (validação de leads) | ⏳ Pendente |
| 6 | Auditoria e Soft Delete | ⏳ Pendente |
| 7 | Dashboards com gráficos | ⏳ Pendente |
| 8 | Mapa territorial | ⏳ Pendente |
| 9 | Gamificação e Rankings | ⏳ Pendente |
| 10 | Relatórios e Exportação Excel | ⏳ Pendente |
| 10.5 | Security Rules completas + EAS Deploy | ⏳ Pendente |

---

## Arquivos Importantes

| Arquivo | Descrição |
|---------|-----------|
| `google-services.json` | Config Firebase Android — **substituir pelo real** |
| `GoogleService-Info.plist` | Config Firebase iOS — **substituir pelo real** |
| `scripts/serviceAccountKey.json` | Chave de serviço — **nunca commitar** |
| `firebase/firestore.rules` | Security Rules — fazer deploy antes de ir para produção |
