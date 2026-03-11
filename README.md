# API Playground

A simple tool for testing API endpoints with visual feedback for request lifecycle stages, timeouts, and error states.

## Tech Stack

- React 18
- TypeScript
- Vite 5

## Getting Started

### Prerequisites

- Node.js >= 20 ([nvm](https://github.com/nvm-sh/nvm) recommended: `nvm use`)

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
npm run preview
```

## Features

- **Request Composer** — URL, HTTP method (GET, POST, PUT, DELETE), request body (POST/PUT only), timeout
- **URL validation** — Required field, valid format, inline error display
- **Pipeline visualization** — Idle → Sending → Waiting → Success/Error with visual indicators
- **Configurable timeout** — 1–120 seconds, live countdown during request
- **Request cancellation** — Cancel button + Escape key shortcut
- **Response display** — Status code, response time, formatted JSON body

## Scripts

| Command       | Description          |
| ------------- | -------------------- |
| `npm run dev` | Start dev server     |
| `npm run build` | Production build   |
| `npm run preview` | Preview build    |
| `npm run lint` | Run ESLint        |
| `npm run format` | Format with Prettier |
