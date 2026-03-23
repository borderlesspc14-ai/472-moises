# Roadmap do Projeto — Plano de Desenvolvimento Completo

> **Plataforma:** Mobile (Android/iOS) — Expo SDK 54
> **Total estimado:** 147h | 10,5 Sprints | 4 Fases

---

## 🟢 FASE 1: O ALICERCE
**Sprints 1–3 | 42h**

---

### Sprint 1: Setup & Arquitetura Hierárquica
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 4h | Setup do ambiente: **Expo SDK 54** + React Native + TypeScript + NativeWind (Tailwind para RN) + Gluestack UI (componentes) |
| 4h – 10h | Configuração do Firebase (Auth, Firestore, Storage) com `@react-native-firebase`. Modelagem da coleção `users` com os níveis: `ADMIN`, `COORD`, `LIDER`, `ATIVISTA` |
| 10h – 14h | Sistema de Login com redirecionamento por `role` via **Expo Router** (ativista é direcionado ao seu escritório) |

---

### Sprint 2: Gestão de Liderança (CRUDs)
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 7h | Tela do Admin: Criar e Editar Coordenadores |
| 7h – 14h | Tela do Coordenador: Criar e Editar seus 20 Líderes (com vinculação automática) |

> **Regra de negócio:** Ao criar um Líder, o documento salva o campo `rootPath: "ID_COORD/ID_LIDER"`.

---

### Sprint 3: O Link de Ouro & Cadastro Público
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 6h | Tela do Líder: Criar e Editar seus 7 Ativistas. Geração do `inviteLink` único via **Expo Linking** + **Dynamic Links** |
| 6h – 14h | Tela de Cadastro Público (acessível pelo link): o indicado preenche seus dados no app. O sistema salva o documento na coleção `leads` com o path completo: `"ID_COORD/ID_LIDER/ID_ATIVISTA"` |

---

## 🟡 FASE 2: OPERAÇÃO E FLUXO
**Sprints 4–6 | 42h**

---

### Sprint 4: Escritório do Ativista & Mobile First
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 8h | Dashboard nativo: botão "Compartilhar no WhatsApp" via `expo-sharing` + `Linking.openURL`, total de cadastros e status geral |
| 8h – 14h | Lista de indicados do ativista com filtros de status (`Pendente`, `Aprovado`, etc.) usando `FlatList` otimizada |

---

### Sprint 5: Central de Validação (Call Center)
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 7h | Tela de Call Center: lista global de leads com status `NOVO` |
| 7h – 14h | Modal de Ação: botão flutuante de WhatsApp + alteração de status para `APROVADO` ou `INVALIDADO` (com campo de motivo) |

---

### Sprint 6: Auditoria & Exclusão Inteligente
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 8h | Tela de Fiscalização: busca por duplicados (mesmo telefone) e alertas de "volume suspeito" |
| 8h – 14h | Implementação de **Soft Delete**: o registro não é removido, apenas recebe o campo `deletedAt` e é excluído das contagens oficiais |

---

## 🔵 FASE 3: DASHBOARDS E MAPAS
**Sprints 7–9 | 42h**

---

### Sprint 7: Inteligência de Dados (Stats)
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 9h | Implementação de Cloud Functions (ou transações no Front) para atualizar contadores automáticos em `users/totals` |
| 9h – 14h | Dashboard do Coordenador: gráficos de barra por Líder e gráfico de pizza por Bairro (usando dados agregados) |

---

### Sprint 8: Mapa Territorial (Geolocalização)
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 8h | Integração com **`react-native-maps`**: plotagem de marcadores baseada no campo `bairro` ou coordenadas via `expo-location` |
| 8h – 14h | Filtros de visualização no mapa (ex: "Ver apenas aprovados da zona norte") |

---

### Sprint 9: Gamificação & Rankings
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 8h | Lógica de pontuação: **10 pts** por aprovado, **1 pt** por cadastro na rede |
| 8h – 14h | Tela de Ranking (Top 10) e exibição de Medalhas/Selos de desempenho nos escritórios |

---

## 🔴 FASE 4: ENTREGA FINAL
**Sprints 10–10.5 | 21h**

---

### Sprint 10: Relatórios, Aniversários e Exportação
**Duração: 14h**

| Horário | Tarefa |
|---------|--------|
| 0h – 5h | Widget de "Aniversariantes do Dia" filtrado pela rede do usuário logado |
| 5h – 14h | Exportação para Excel via `xlsx` + `expo-file-system` + `expo-sharing` dos relatórios de produtividade |

---

### Sprint 10.5: Segurança e Deploy
**Duração: 7h**

| Horário | Tarefa |
|---------|--------|
| 0h – 4h | Configuração das **Firestore Security Rules** (impedir que um Líder acesse dados de outro Coordenador) |
| 4h – 7h | Build de produção com **EAS Build** (Expo Application Services) + teste final do fluxo completo no dispositivo físico (do link do ativista até o lead aprovado no painel do admin) |

---

## Resumo Geral

| Fase | Sprints | Horas |
|------|---------|-------|
| 🟢 Fase 1 — O Alicerce | 1, 2, 3 | 42h |
| 🟡 Fase 2 — Operação e Fluxo | 4, 5, 6 | 42h |
| 🔵 Fase 3 — Dashboards e Mapas | 7, 8, 9 | 42h |
| 🔴 Fase 4 — Entrega Final | 10, 10.5 | 21h |
| **Total** | **10,5 sprints** | **147h** |

---

## Stack Tecnológica

| Camada | Tecnologia |
|--------|------------|
| Plataforma Mobile | **Expo SDK 54** (Android & iOS) |
| Linguagem | React Native + TypeScript |
| Navegação | Expo Router v3 (file-based routing) |
| Estilização | NativeWind v4 (Tailwind para RN) + Gluestack UI |
| Backend / BaaS | Firebase (`@react-native-firebase`) — Auth, Firestore, Storage |
| Cloud Functions | Firebase Functions |
| Links Dinâmicos | Expo Linking + Dynamic Links |
| Mapas | `react-native-maps` + `expo-location` |
| Compartilhamento | `expo-sharing` + `expo-file-system` |
| Exportação | `xlsx` + `expo-file-system` |
| Build & Deploy | EAS Build (Expo Application Services) |

---

## Dependências Principais (Expo SDK 54)

```bash
npx create-expo-app@latest --template blank-typescript

# Navegação
npx expo install expo-router

# Firebase
npm install @react-native-firebase/app @react-native-firebase/auth @react-native-firebase/firestore @react-native-firebase/storage

# Estilização
npm install nativewind
npm install --save-dev tailwindcss

# UI Components
npm install @gluestack-ui/themed @gluestack-style/react

# Mapas e Localização
npx expo install react-native-maps expo-location

# Compartilhamento e Arquivos
npx expo install expo-sharing expo-file-system

# Exportação Excel
npm install xlsx

# Links
npx expo install expo-linking
```

---

## Hierarquia de Usuários

```
ADMIN
  └── COORDENADOR (n coordenadores)
        └── LÍDER (até 20 por coordenador)
              └── ATIVISTA (até 7 por líder)
                    └── LEADS (cadastros públicos via inviteLink)
```

### Path de rastreabilidade

Cada lead gerado é rastreado com o path completo:

```
leads/{ID_COORD}/{ID_LIDER}/{ID_ATIVISTA}/{ID_LEAD}
```
