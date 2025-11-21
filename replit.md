# Classroom Translation App

## Overview

A multilingual translation tool designed specifically for classroom projection and teaching environments. The application allows teachers to input text in one language and instantly display translations in multiple target languages simultaneously. Built with a projection-first design philosophy, emphasizing readability from 20+ feet away and minimal cognitive load.

The app features a React-based frontend with shadcn/ui components, an Express backend, and integrates with LibreTranslate API for translation services. It supports 20+ languages and allows teachers to customize which languages are displayed via a settings modal.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and API caching

**UI Component System**
- shadcn/ui (New York style) component library built on Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Material Design principles adapted for educational projection settings
- Custom CSS variables for theming (light/dark mode support)

**Design Philosophy**
- Projection-First: All typography scaled for visibility from 20+ feet (text-3xl to text-4xl for content)
- Maximum width container (max-w-7xl) for optimal projection display
- Consistent spacing using Tailwind units (4, 6, 8, 12, 16)
- Responsive grid layout (2-3 columns) for translation cards

**State Management**
- React hooks for local UI state
- LocalStorage for persisting user language preferences
- TanStack Query for API response caching with infinite stale time

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- Dual-mode server setup:
  - Development: Vite dev server middleware with HMR
  - Production: Static file serving from dist/public

**API Design**
- RESTful endpoint: POST `/api/translate`
- Request validation using Zod schemas
- Batch translation support (multiple target languages in single request)
- Error handling with graceful fallbacks for individual translation failures

**Data Flow**
1. Client sends text + source language + array of target languages
2. Server validates request against Zod schema
3. Parallel translation requests to LibreTranslate API using Promise.all
4. Individual translation errors caught and marked as "[Translation unavailable]"
5. Aggregated response returned to client

### Data Storage Solutions

**Current Implementation**
- In-memory storage (MemStorage class) for user data
- LocalStorage (client-side) for user preferences (target languages)
- No persistent database currently configured

**Database Configuration**
- Drizzle ORM configured for PostgreSQL (schema: shared/schema.ts)
- Migration system ready (drizzle-kit)
- Neon serverless PostgreSQL adapter included
- Database URL expected via environment variable
- Session storage ready via connect-pg-simple (PostgreSQL session store)

**User Schema**
- Basic User and InsertUser types defined
- Storage interface (IStorage) defines CRUD contracts:
  - getUser(id)
  - getUserByUsername(username)
  - createUser(user)

### External Dependencies

**Translation Service**
- LibreTranslate API (https://libretranslate.com/translate)
- 10-second timeout per translation request
- Supports 20+ languages including: English, Spanish, French, German, Italian, Portuguese, Russian, Japanese, Chinese, Arabic, Hindi, Korean, Turkish, Polish, Ukrainian, Vietnamese, Dutch, Swedish, Czech, Romanian, Greek, Hungarian
- Free public API (no authentication required)
- Error resilience: individual language failures don't block other translations

**UI Component Libraries**
- Radix UI primitives for accessible, unstyled components
- Extensive component coverage: dialogs, dropdowns, selects, checkboxes, cards, toasts, etc.
- React Hook Form with Zod resolvers for form validation
- Lucide React for icons

**Development Tools**
- Replit-specific plugins:
  - vite-plugin-runtime-error-modal for dev error overlay
  - vite-plugin-cartographer for code mapping
  - vite-plugin-dev-banner for development indicators
- ESBuild for production server bundling
- PostCSS with Tailwind and Autoprefixer

**Fonts**
- Google Fonts: Inter (primary), Architects Daughter, DM Sans, Fira Code, Geist Mono
- Loaded via CDN with preconnect optimization

### Key Architectural Decisions

**Translation Handling**
- Client-side batch requests reduce network overhead
- Parallel processing of multiple languages improves performance
- Graceful degradation: failed translations show error badge but don't break UX
- No caching of translations (always fresh results)

**Projection Optimization**
- Typography scale dramatically increased (36px input, 30px translations)
- High contrast design with clear visual hierarchy
- Responsive but desktop-first (optimal for projectors)
- Minimal animation and distraction

**Type Safety**
- Shared schema types between client and server (shared/schema.ts)
- Zod for runtime validation matching TypeScript types
- Strict TypeScript configuration with path aliases

**Monorepo Structure**
- Client code: client/src/
- Server code: server/
- Shared types: shared/
- Single build process outputs to dist/