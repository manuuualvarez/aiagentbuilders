# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Professional services website for a product development studio. Combines a marketing landing page with an admin panel for content management. Automation services run separately on n8n (VPS).

## Tech Stack

- **Framework**: Next.js (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (scroll-based and UI animations)
- **Database**: Supabase Postgres
- **Authentication**: Clerk (integrated with Next.js middleware)
- **Deployment**: Vercel (frontend/backend), Hostinger VPS (n8n)

## Architecture

- **Monorepo**: Frontend + backend in single Next.js application
- **Server-first**: Prefer React Server Components for data fetching
- **Data mutations**: Use Server Actions (preferred) or Route Handlers for external/webhook access
- **State**: No global client-side state library; client state limited to UI interactions
- **BFF pattern**: Next.js serves as backend-for-frontend

## Route Structure

### Public
- `/` - Landing page
- `/services`
- `/blog`, `/blog/[slug]`
- `/contact`

### Auth
- `/sign-in`, `/sign-up` (future), `/account` (future)

### Admin (Protected via Clerk middleware)
- `/admin` - Dashboard
- `/admin/pages`, `/admin/services`, `/admin/blog`, `/admin/faqs`, `/admin/companies`, `/admin/leads`

## Database Entities

AdminUser, Page, Service, BlogPost, Company, Certification, FAQ, Lead

All stored in Supabase Postgres. Schema designed for n8n workflow consumption.

## Design Principles

- Premium, high-ticket aesthetic (Apple/Linear/Stripe inspiration)
- Mobile-first, 12-column grid on desktop
- Single accent color used sparingly for CTAs
- Motion respects `prefers-reduced-motion`
- WCAG AA contrast minimum

## Key Constraints

- Do not invent features outside the PRD (`instructions/PRD.md`)
- Admin panel: functional SaaS-style, no decorative animations
- Keep n8n execution logic decoupled from frontend UI
- n8n reads/writes directly to Supabase database
