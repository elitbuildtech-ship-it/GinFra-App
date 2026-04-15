# GINFRA CRM - Real Estate Operations Platform

## Overview

A mobile CRM app for GINFRA, a real estate operations company. Built with Expo (React Native) for managing leads, site visits, expenses, attendance, inventory, and client relationships.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Mobile**: Expo (React Native) with expo-router
- **State**: React Context + AsyncStorage for local persistence
- **Database**: PostgreSQL + Drizzle ORM (API server)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## App Structure

### Mobile App (`artifacts/mobile`)
- **Dashboard** - Stats cards, pipeline overview, quick actions, activity timeline
- **Leads** - Lead management with search, stage filters, add new lead
- **Site Visits** - Schedule and track property visits
- **Expenses** - Submit and track expense claims with approval status
- **More** - Attendance tracking, Inventory, CRM/Clients, Reports, Settings

### Navigation
- Tab navigation: Dashboard, Leads, Visits, Expenses, More
- Stack screens: Inventory, Clients, Reports, Settings (from More tab)

### Key Components
- `StatCard` - Dashboard metric cards with trend indicators
- `LeadCard` - Lead display with stage badge and details
- `ActivityItem` - Timeline activity entries
- `QuickAction` - Quick action buttons
- `FormModal` - Reusable modal form for adding records
- `StatusBadge` - Color-coded status indicators
- `EmptyState` - Empty state with icon and text
- `SectionHeader` - Section header with optional action

### Data Management
- `context/AppContext.tsx` - Central state management with AsyncStorage persistence
- Mock data for leads, site visits, expenses, attendance, inventory, clients, activities

### Design Tokens
- Primary: `#2563EB` (blue)
- Secondary: `#10B981` (green)
- Accent: `#F59E0B` (amber)
- Dark mode support via `constants/colors.ts`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
