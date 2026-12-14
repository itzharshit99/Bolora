# Web app

React + TypeScript + Vite.

```bash
npm install
npm run dev      # http://localhost:5173, /api proxied to the backend on :8080
npm run build
```

## Structure

| Folder | Holds |
| --- | --- |
| `src/app` | App shell: routing, layout, providers |
| `src/features/*` | One folder per product area (dashboard, customers, invoices, reconciliation, collections, settings) |
| `src/components` | Shared UI components |
| `src/api` | API client generated from the backend OpenAPI spec |
| `src/lib` | Utilities (money formatting in Indian style, dates) |
