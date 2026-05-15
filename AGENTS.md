# Fastify API Test – Agent Guide

## Quick Start

- **Package manager**: pnpm (required, see `packageManager` in package.json)
- **Node version**: 18+
- **Runtime**: TypeScript via tsx (development) / compiled JS (production)

## Development Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Run server with tsx (watches TypeScript, live reload) |
| `pnpm build` | Compile TypeScript → `dist/` |
| `pnpm start` | Run compiled server (`node dist/server.js`) |
| `pnpm db:generate` | Generate Prisma Client |
| `pnpm db:migrate` | Run database migrations |
| `pnpm db:studio` | Open Prisma Studio (database GUI) |

## Project Structure

```
src/
├── server.ts                      # Main entry point
├── common/                        # Shared functionality
│   ├── config/
│   │   ├── env.ts                 # Environment variables (zod + dotenv)
│   │   └── database.ts            # PrismaClient singleton (with pg adapter)
│   ├── utils/
│   │   └── response.ts            # HTTP response helpers
│   └── types/
│       └── index.ts               # Common interfaces
│
└── modules/                       # Feature modules (extractable)
    ├── health/                    # Health check endpoint
    ├── books/                     # Books CRUD (service + repository)
    ├── students/                 # Students CRUD
    └── loans/                    # Loan management
```

## Key Technical Details

- **Framework**: Fastify 5.8.5
- **Language**: TypeScript 6.0.3 (strict mode)
- **ORM**: Prisma 7.8.0 with PostgreSQL adapter
- **Port**: 3000 (from `env.PORT`)
- **Database**: PostgreSQL (configured in `.env`)
- **Module system**: ESM (NodeNext resolution)

## Database

- Prisma 7.x requires `@prisma/adapter-pg` + `pg` for PostgreSQL
- Connection string in `DATABASE_URL` (`.env`)
- Prisma config in `prisma.config.ts` (not in schema.prisma anymore)

## Architecture Pattern

Each module follows: Routes → Controller → Service → Repository
- Easy to extract to microservice
- Clear separation of concerns
- Shared utilities in `common/`

## Important Notes

- **NEVER create commits automatically** - Only create commits when user explicitly asks
- Server listens on **port 3000** by default
- Logger enabled in development
- `.gitignore` excludes: `node_modules/`, `dist/`, `.env`
- Use `env.example` as template for new variables
- Test with: `timeout 8s pnpm dev` (server auto-shutdown after 8s for testing)