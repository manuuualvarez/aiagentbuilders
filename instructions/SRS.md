# Software Requirements Specification (SRS)

---

## System Design

- Production-ready, scalable web platform for a high-ticket product studio
- Public-facing marketing website with premium UX
- Internal admin panel for full content and business management
- Backend logic embedded in Next.js with a shared database accessible by n8n automations
- Clear separation between:
  - Marketing & Admin UI (Vercel)
  - Automation execution layer (n8n on VPS)
- Designed to support future expansion (auth-restricted areas, client dashboards, automation monitoring)

---

## Architecture Pattern

- **Frontend + Backend Monorepo**
- **Modular layered architecture**
  - Presentation layer: Next.js App Router
  - Application layer: Server Actions & Route Handlers
  - Data access layer: Supabase client
- **Backend-for-Frontend (BFF)** pattern using Next.js
- External automation system (n8n) consuming the same database as a first-class integration
- No unnecessary microservices at this stage

---

## State Management

- **Server-first approach**
- Server Components for data fetching and rendering
- Client-side state limited to:
  - UI state (forms, modals, animations)
  - Temporary interaction state
- No global client-side state library unless strictly necessary
- Data persistence handled exclusively via Supabase

---

## Data Flow

- User interacts with UI (Server or Client Components)
- Requests handled via:
  - Server Actions (preferred)
  - Route Handlers (when API-style access is required)
- Data read/write operations executed through Supabase
- n8n workflows:
  - Read/write directly from the same Supabase database
  - Use database records as context and tools for automation agents
- No direct coupling between frontend UI and n8n execution logic

---

## Technical Stack

### Frontend
- Next.js (App Router)
- TypeScript
- React Server Components
- Tailwind CSS
- Framer Motion (scroll-based and UI animations)
- Optional Three.js for subtle 3D effects

### Backend
- Next.js Server Actions
- Next.js Route Handlers
- Supabase SDK

### Database
- Supabase Postgres
- Chosen for:
  - Easy integration with n8n
  - Free tier sufficient for early-stage usage
  - SQL flexibility for automation logic
  - Future extensibility

### Automation
- n8n self-hosted on VPS (Hostinger)
- Direct Supabase integration as data source and tool provider

### Deployment
- Vercel (frontend + backend)
- VPS (n8n execution environment)

---

## Authentication Process

- Authentication handled by **Clerk**
- Clerk integrated with Next.js App Router
- Authentication flow:
  - Public routes accessible without auth
  - Admin routes protected via Clerk middleware
- User identity mapped internally to admin role (single admin initially)
- Future extension possible for:
  - Client roles
  - Auth-restricted content

---

## Route Design

### Public Routes
- `/` – Landing page
- `/services`
- `/blog`
- `/blog/[slug]`
- `/contact`

### Auth Routes
- `/sign-in`
- `/sign-up` (future)
- `/account` (future)

### Admin Routes (Protected)
- `/admin`
- `/admin/pages`
- `/admin/services`
- `/admin/blog`
- `/admin/faqs`
- `/admin/companies`
- `/admin/leads`

---

## API Design

- Prefer **Server Actions** for internal data mutations
- Use **Route Handlers** for:
  - External access
  - Webhooks
  - n8n-triggered operations if needed
- REST-style endpoints where applicable
- No public API exposed initially
- Clear separation between read and write operations

---

## Database Design ERD

### Core Entities

- **AdminUser**
  - id
  - clerk_user_id
  - role

- **Page**
  - id
  - slug
  - title
  - content
  - seo_metadata
  - is_published

- **Service**
  - id
  - name
  - description
  - is_active

- **BlogPost**
  - id
  - slug
  - title
  - content
  - seo_metadata
  - published_at
  - is_published

- **Company**
  - id
  - name
  - logo_url
  - description

- **Certification**
  - id
  - title
  - provider
  - credential_url

- **FAQ**
  - id
  - question
  - answer
  - order

- **Lead**
  - id
  - name
  - email
  - message
  - status
  - created_at

### Notes
- All entities stored in Supabase Postgres
- Schema designed to be easily consumed by n8n workflows
- Leads and content entities can be used as automation triggers or agent context

---