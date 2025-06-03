# Hoku

Universal clipboard sync app – cross-platform clipboard manager with real-time sync between your devices.

---

## 🧱 Monorepo structure

This repo uses **Turborepo** + **pnpm workspaces** to manage multiple apps and packages:

```
apps/
  desktop/      # Electron app (menu bar)
  mobile/       # React Native app (coming soon)
  api/          # WebSocket and REST server (Hono) – coming soon

packages/
  core/         # Shared types, logic, utils, validation schemas
  config/       # Shared configs (eslint, tsconfig, etc.)
  ui/           # Reusable UI components (optional, may differ by platform)
```

---

## ⚙️ Development

### Prerequisites

- Node.js >= 18
- pnpm >= 8
- Turbo >= 1.10.0

### Install dependencies

```bash
pnpm install
```

### Run Electron app

```bash
cd apps/desktop
pnpm dev
```

> This uses Electron Forge with Vite for renderer + hot reload.

---

## 📦 Packages

### `core`

Shared logic between Electron and mobile:

- Clipboard types
- Device metadata
- Utility functions
- Custom React hooks

### `config`

Base configuration for ESLint, TS, etc.

### `ui`

Reusable UI components (web/native-specific). Used optionally to share design elements across platforms. Currently focused on Electron.

---

## 📌 Roadmap

- [x] Monorepo setup with pnpm & Turbo
- [x] Electron Forge + Vite starter
- [ ] API server (`apps/api`) with Hono + WebSocket
- [ ] Supabase integration (Auth + DB)
- [ ] Mobile app (React Native)
- [ ] Device sync over WebSocket
- [ ] Encrypted cloud storage
- [ ] Extract shared UI components to `packages/ui`

---

## 🧠 Inspiration

- Paste
- Raycast Clipboard History
- OpenApp
