# Fastify API Test

API de pruebas construida con Fastify y TypeScript.

## Requisitos

- Node.js 18+
- pnpm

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

## Endpoints

### GET /health

Verifica que el servidor esté funcionando.

**Respuesta:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Desarrollo

```bash
pnpm dev
```

El servidor estará disponible en `http://localhost:3000`