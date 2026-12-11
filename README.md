# NestJS e-commerce backend starter

This repository is a NestJS starter for an e-commerce backend. It is a skeleton, and this file describes only what the code in it does today.

## What runs today

One route, nothing else:

- `GET /health` returns `{"status":"ok","service":"nestjs-ecommerce-backend"}`

Live: https://nestjs-ecommerce-backend-rho.vercel.app/health

`src/main.ts` boots Nest with a global `ValidationPipe` (`transform`, `whitelist`, `forbidNonWhitelisted`), optional CORS from `CORS_ORIGIN`, and a port. `src/app.module.ts` registers one controller, `src/app.controller.ts`, whose only route is the health check. `api/index.js` is a dependency-free Vercel handler that serves the same `/health` response so the deployed demo works without a build.

There is no authentication, no user, seller or category module, no dashboard, and no database model or migration in this tree.

## Planned, not built

The dependency list was chosen for the plan this starter came from. None of the following exists in the code yet:

- JWT authentication and role guards
- user, seller and category management
- an admin dashboard
- MongoDB or PostgreSQL models and migrations
- image upload

The packages for these (`@nestjs/jwt`, `passport-jwt`, `@nestjs/mongoose`, `typeorm`, `pg`, `cloudinary`) are installed but not wired into any module.

## Running it

```bash
npm install
npm run start        # nest start
npm run start:dev    # watch mode
npm run build        # nest build
```

No environment variables are required for the health route. `.env` support exists through `@nestjs/config` but nothing reads a key yet.

## Project structure (actual)

```
src/
├── app.controller.ts        # GET /health only
├── app.controller.spec.ts   # one unit test for that route
├── app.module.ts            # registers AppController
└── main.ts                  # ValidationPipe, CORS, port
api/index.js                 # Vercel handler serving /health
```

## Testing

```bash
npm run test
```

One spec file, `src/app.controller.spec.ts`, asserting the health payload. There are no end-to-end tests in the tree.

## API documentation

There is none. The `/api` docs page mentioned in earlier versions of this file was never built.
