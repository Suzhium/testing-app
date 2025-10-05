# Zora Health Monorepo

This repository contains the source code for Zora Health's web applications, including both the Client-Side Rendered (CSR) and Server-Side Rendered (SSR) apps. The CSR app is built with React and Vite, while the SSR app uses Next.js. The monorepo is managed with [pnpm](https://pnpm.io/) workspaces.

## Tech Stack

- **Frontend (CSR):** React, Vite, Jotai, SCSS, TypeScript
- **Frontend (SSR):** Next.js, React, TypeScript, Tailwind CSS
- **State Management:** Jotai
- **API:** RESTful, React Query
- **Tooling:** pnpm, ESLint, PostCSS, Docker

## Prerequisites

- [Node.js](https://nodejs.org/) (v20 recommended)
- [pnpm](https://pnpm.io/) (v8+ recommended)

## Getting Started

### 1. Install Dependencies

Install all dependencies for both CSR and SSR apps using pnpm:

```sh
pnpm install
```

### 2. Install App-Specific Dependencies

If you want to install dependencies for each app individually:

```sh
cd apps/csr
pnpm install

cd ../ssr
pnpm install
```

### 3. Running Development Servers

#### CSR App (Vite + React)

```sh
cd apps/csr
pnpm dev
```

The CSR app will be available at [http://localhost:8080](http://localhost:8080) by default.

#### SSR App (Next.js)

```sh
cd apps/ssr
pnpm dev
```

The SSR app will be available at [http://localhost:3000](http://localhost:3000) by default.
