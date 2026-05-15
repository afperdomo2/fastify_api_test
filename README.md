# Fastify API Test

API de pruebas construida con Fastify, TypeScript y Prisma ORM.

## Requisitos

- Node.js 18+
- pnpm
- PostgreSQL (configurado en `.env`)

## Instalación

```bash
pnpm install
```

## Scripts

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Ejecuta el servidor en modo desarrollo |
| `pnpm build` | Compila el código TypeScript |
| `pnpm start` | Ejecuta el servidor en producción |
| `pnpm db:generate` | Genera el cliente Prisma |
| `pnpm db:migrate` | Ejecuta migraciones de base de datos |
| `pnpm db:studio` | Abre Prisma Studio (GUI de BD) |
| `pnpm db:push` | Sincroniza el schema con la BD |

## Estructura del Proyecto

```
src/
├── server.ts                      # Entry point principal
│
├── common/                        # Funcionalidades compartidas
│   ├── config/
│   │   ├── env.ts                 # Carga de variables de entorno
│   │   └── database.ts            # Instancia singleton de PrismaClient
│   ├── utils/
│   │   └── response.ts            # Utilidades de respuesta HTTP
│   └── types/
│       └── index.ts               # Tipos/Interfaces comunes
│
└── modules/                       # Módulos (extrables a microservicios)
    ├── health/
    │   ├── health.routes.ts
    │   └── health.controller.ts
    │
    ├── books/
    │   ├── books.routes.ts
    │   ├── books.controller.ts
    │   ├── books.service.ts
    │   └── books.repository.ts
    │
    ├── students/
    │   ├── students.routes.ts
    │   ├── students.controller.ts
    │   ├── students.service.ts
    │   └── students.repository.ts
    │
    └── loans/
        ├── loans.routes.ts
        ├── loans.controller.ts
        ├── loans.service.ts
        └── loans.repository.ts

prisma/
├── schema.prisma                  # Modelos de Base de Datos
└── migrations/                   # Migraciones aplicadas
```

### Arquitectura de Módulos

Cada módulo sigue una arquitectura en capas:
- **Routes**: Definición de endpoints Fastify
- **Controller**: Manejo de requests/responses
- **Service**: Lógica de negocio
- **Repository**: Acceso a datos (Prisma)

Esta estructura permite extraer un módulo completo a un microservicio independiente si es necesario.

## Endpoints

### Health
- `GET /health` - Verifica estado del servidor

### Books (Libros)
- `GET /api/books` - Listar todos (con paginación)
- `GET /api/books/:id` - Obtener uno
- `POST /api/books` - Crear
- `PUT /api/books/:id` - Actualizar
- `DELETE /api/books/:id` - Eliminar

### Students (Estudiantes)
- `GET /api/students` - Listar todos (con paginación)
- `GET /api/students/:id` - Obtener uno
- `POST /api/students` - Crear
- `PUT /api/students/:id` - Actualizar
- `DELETE /api/students/:id` - Eliminar

### Loans (Préstamos)
- `GET /api/loans` - Listar todos (con paginación)
- `GET /api/loans/:id` - Obtener uno
- `POST /api/loans` - Crear préstamo
- `POST /api/loans/:id/return` - Devolver libro
- `GET /api/loans/active` - Préstamos activos
- `GET /api/loans/overdue` - Préstamos vencidos
- `GET /api/loans/stats` - Estadísticas

## Desarrollo

```bash
# Iniciar servidor
pnpm dev
```

El servidor estará disponible en `http://localhost:3000`

## Base de Datos

La configuración de la base de datos está en `.env`:

```
DATABASE_URL=postgresql://devuser:devpassword123@localhost:5432/fastify_api
```

Ver `env.example` para el template de variables de entorno.