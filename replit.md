# GINFRA CRM - Real Estate Operations Platform

## Overview

A mobile CRM app and backend API for GINFRA, a real estate operations company. The platform supports managing leads, site visits, expenses, attendance, inventory, and client relationships.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Backend database target**: MySQL via `mysql2`
- **Authentication**: JWT with bcrypt-compatible password hashing
- **Validation**: express-validator
- **Mobile**: Expo (React Native) with expo-router
- **Mobile state**: React Context + AsyncStorage for local persistence
- **Logging**: pino + pino-http
- **Build**: esbuild

## App Structure

### Mobile App (`artifacts/mobile`)
- **Dashboard** - Stats cards, pipeline overview, quick actions, activity timeline
- **Leads** - Lead management with search, stage filters, add new lead
- **Site Visits** - Schedule and track property visits
- **Expenses** - Submit and track expense claims with approval status
- **More** - Attendance tracking, Inventory, CRM/Clients, Reports, Settings

### Backend API (`artifacts/api-server`)
Modular backend structure:
- `src/config` - environment and MySQL pool configuration
- `src/controllers` - request handlers
- `src/routes` - REST endpoint routing and validation
- `src/services` - database access and business logic
- `src/models` - shared domain types
- `src/middlewares` - JWT auth, role authorization, validation, error handling
- `src/utils` - response formatter, pagination, async wrapper, API errors
- `sql/schema.sql` - relational MySQL schema with PKs, FKs, indexes
- `sql/seed.sql` - seed SQL data
- `scripts/seed.mjs` - schema + data seeder script

### Backend Endpoints
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/users`
- `GET /api/users/:id`
- `GET /api/leads`
- `POST /api/leads`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`
- `GET /api/site-visits`
- `POST /api/site-visits`
- `GET /api/expenses`
- `POST /api/expenses`
- `PUT /api/expenses/:id`
- `POST /api/attendance/check-in`
- `POST /api/attendance/check-out`
- `GET /api/attendance`
- `GET /api/inventory`
- `POST /api/inventory`
- `GET /api/clients`
- `POST /api/clients`

### Design Tokens
- Primary: `#2563EB` (blue)
- Secondary: `#10B981` (green)
- Accent: `#F59E0B` (amber)
- Dark mode support via `constants/colors.ts`

## Key Commands

- `pnpm --filter @workspace/mobile run dev` — run mobile app locally
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/api-server run db:seed` — create MySQL schema and seed demo data
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)

## Backend Environment

Copy `artifacts/api-server/.env.example` values into environment secrets/configuration before using MySQL-backed routes:
- `JWT_SECRET`
- `MYSQL_HOST`
- `MYSQL_PORT`
- `MYSQL_USER`
- `MYSQL_PASSWORD`
- `MYSQL_DATABASE`
- `MYSQL_CONNECTION_LIMIT`

The health endpoint runs without database configuration. Protected CRM endpoints require a configured MySQL database.
