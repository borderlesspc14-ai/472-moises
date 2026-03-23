# Dia 05 — Mock Mode, Preview no Expo Go e Documentação

Foram criados o sistema completo de mock do Firebase, o modo de preview para Expo Go, o banner de credenciais de teste e toda a documentação do projeto.

---

### Store em memória `src/mocks/firebase/store.js`

🔹 4 usuários de teste pré-configurados: `admin@moises.app`, `coord@moises.app`, `lider@moises.app`, `ativista@moises.app`.
🔹 Senha `123456` para todos os usuários de teste, facilitando o acesso rápido.
🔹 Documentos Firestore completos para cada usuário com `role`, `rootPath`, `coordId` e `liderId`.
🔹 `rootPath` correto para Líder (`uid-coord-001`) e Ativista (`uid-coord-001/uid-lider-001`).
🔹 Separação entre `MOCK_USERS_AUTH` (dados do Auth) e `MOCK_FIRESTORE` (dados do Firestore).
🔹 Timestamps como `new Date()` para simular os `Timestamp` do Firestore real.
🔹 Estrutura exportável para reuso em todos os módulos de mock.

✔️ **Benefícios**
Todos os 4 roles testáveis sem necessidade de build nativo ou conta Firebase real.
Dados hierárquicos consistentes: o ativista pertence ao líder, que pertence ao coordenador.
Store compartilhado evita dados duplicados entre os mocks de Auth e Firestore.

---

### Mock do Firebase Auth em `src/mocks/firebase/auth.js`

🔹 `onAuthStateChanged` dispara callback imediatamente com o estado atual via `setTimeout`.
🔹 `signInWithEmailAndPassword` busca usuário no store e lança erros com os mesmos códigos do Firebase real.
🔹 `signOut` limpa `_currentUser` e notifica todos os listeners registrados.
🔹 Múltiplos listeners suportados com array `_authListeners` e notificação em loop.
🔹 Unsubscribe funcional: retorna função que remove o callback do array.
🔹 `currentUser` exposto como getter para acesso síncrono ao estado atual.
🔹 Exportado com `module.exports.default = authModule` replicando a API exata do `@react-native-firebase/auth`.

✔️ **Benefícios**
Mesmo fluxo do Firebase real: login → onAuthStateChanged dispara → AuthContext reage.
Erros traduzidos pelo `auth.service.ts` também funcionam no mock, testando o fluxo completo.
Swap transparente: nenhum código da aplicação sabe se está usando o real ou o mock.

---

### Mock do Firestore em `src/mocks/firebase/firestore.js`

🔹 Store em memória (`_store`) inicializado com os dados do `store.js`.
🔹 `collection().doc().get()` retornando snapshot com `exists`, `id` e `data()`.
🔹 `collection().doc().onSnapshot()` disparando callback imediatamente e ao receber updates.
🔹 `collection().doc().set()` com suporte à opção `{ merge: true }` replicando o Firestore.
🔹 `collection().doc().update()` atualizando apenas os campos passados.
🔹 `FieldValue.serverTimestamp()` retornando `new Date()` para compatibilidade.
🔹 Listeners por path (`_snapshotListeners`) notificados automaticamente após set/update.

✔️ **Benefícios**
Subscrição em tempo real do `AuthContext` funciona no mock exatamente como no Firestore real.
Dados persistem durante a sessão do app — logout e login novamente funcionam sem resetar.
API encadeável `collection().doc().onSnapshot()` compatível com o código de produção.

---

### Redirecionamento de módulos no `metro.config.js`

🔹 Variável `isMockMode` lida de `process.env.EXPO_PUBLIC_MOCK_MODE` no processo do Metro.
🔹 Mapa `FIREBASE_MOCKS` com paths absolutos para cada módulo mock correspondente.
🔹 `config.resolver.resolveRequest` interceptando imports de `@react-native-firebase/*`.
🔹 Redirecionamento retornando `{ filePath, type: 'sourceFile' }` para o Metro.
🔹 Módulos não-Firebase passados adiante com `context.resolveRequest` sem alteração.
🔹 Log `🟡 MOCK MODE ATIVO` exibido no console ao iniciar o bundler em modo mock.
🔹 Redirecionamento acontece em tempo de bundle — os módulos nativos nunca chegam a ser carregados.

✔️ **Benefícios**
`@react-native-firebase` nunca é importado no Expo Go — zero erros de módulo nativo.
Modo ativado por variável de ambiente sem tocar em nenhum arquivo de código.
Metro processa as substituições antes de criar o bundle, sem overhead em runtime.

---

### Variáveis de ambiente e scripts de inicialização

🔹 `.env` com `EXPO_PUBLIC_MOCK_MODE=true` para desenvolvimento imediato no Expo Go.
🔹 `.env.production` com `EXPO_PUBLIC_MOCK_MODE=false` para builds de produção.
🔹 `npm start` e `npm run start:mock` iniciando sempre em modo preview.
🔹 `npm run start:real` iniciando com `--dev-client` para testes com Firebase real.
🔹 `npm run android` e `npm run ios` com mock desativado para builds nativos.
🔹 `cross-env` garantindo que `EXPO_PUBLIC_MOCK_MODE=true` funcione no PowerShell do Windows.
🔹 Adição de `react-native-worklets@0.5.1` como peer dependency do Reanimated v4.

✔️ **Benefícios**
`npm start` funciona direto sem nenhuma configuração adicional.
Ambiente de desenvolvimento e produção completamente separados por variável.
Zero erros de compatibilidade com Windows PowerShell nos scripts do projeto.

---

### Banner de credenciais de teste na tela de login

🔹 Banner amarelo exibido apenas quando `EXPO_PUBLIC_MOCK_MODE === 'true'`.
🔹 4 botões de atalho: ADMIN, COORD, LIDER, ATIVISTA — cada um com cor da sua role.
🔹 Toque em qualquer botão preenche automaticamente o campo de e-mail correspondente.
🔹 Senha `123456` preenchida automaticamente junto com o e-mail.
🔹 Texto informativo "Senha de todos: 123456" exibido abaixo dos botões.
🔹 Banner invisível em produção (`EXPO_PUBLIC_MOCK_MODE=false`) — zero impacto para o usuário real.
🔹 Cores dos botões usando `style` inline com as mesmas cores do `ROLE_COLORS` do design system.

✔️ **Benefícios**
Testar todos os 4 roles em menos de 10 segundos sem digitar nada.
Zero risco de o banner aparecer para usuários reais em produção.
Fluxo completo testável: toque no role → login → redirect → dashboard correto.

---

### Documentação em `README.md` e `diario-dev/`

🔹 README com pré-requisitos, passo a passo completo de setup do Firebase (Android e iOS).
🔹 Instruções de deploy das Security Rules via Firebase CLI.
🔹 Tabela da estrutura de pastas do projeto com descrição de cada diretório.
🔹 Modelo de dados dos documentos `users` e `leads` com todos os campos tipados.
🔹 Tabela do roadmap de sprints com status (✅ Concluída / ⏳ Pendente).
🔹 Templates `google-services.json` e `GoogleService-Info.plist` com instruções de substituição.
🔹 5 arquivos de diário de desenvolvimento (`dia-01.md` a `dia-05.md`) documentando cada entrega.

✔️ **Benefícios**
Qualquer desenvolvedor novo consegue rodar o projeto em menos de 15 minutos seguindo o README.
Histórico de entregas documentado por "dia" facilita revisão de código e onboarding.
Templates de config do Firebase evitam erros de estrutura ao adicionar as credenciais reais.
