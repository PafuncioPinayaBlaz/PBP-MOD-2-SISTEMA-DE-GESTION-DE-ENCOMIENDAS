# Sistema de Gestión de Encomiendas
**Grupo 5** | NestJS + PostgreSQL + TypeORM

## Integrantes
- Pafuncio Pinaya Blaz

## Descripción
Sistema backend para la gestión integral de una empresa de transporte de encomiendas. Permite administrar clientes, sucursales, envíos, seguimiento, pagos y facturación.

## Tecnologías Utilizadas
- **NestJS 10** — Framework principal
- **TypeORM 0.3** — ORM para PostgreSQL
- **PostgreSQL** — Base de datos relacional
- **Swagger** — Documentación de API
- **class-validator** — Validaciones de DTOs
- **Jest** — Pruebas unitarias

## Instalación

```bash
npm install
```

## Configuración de Base de Datos

Edita el archivo `.env` en la raíz del proyecto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=g5e1
DB_PASSWORD=123
DB_NAME=sisencbd5
PORT=3000
```

Luego ejecuta el script SQL proporcionado por el docente en la base de datos `sisencbd5`:


## Ejecución del Proyecto

```bash
# Desarrollo con hot-reload
npm run start:dev

# Producción
npm run build
npm run start:prod
```

### Requisitos previos
- Node.js 18+
- PostgreSQL 14+
- Base de datos `sisencbd5` 

