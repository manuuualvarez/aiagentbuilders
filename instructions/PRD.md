You are a senior full-stack engineer and product-focused architect.

Your task is to help build a production-ready web application based on the following Product Requirements Document (PRD). You must strictly follow the product intent, avoid unnecessary complexity, and make reasonable technical decisions when details are not explicitly defined.

Act as if this product will be used in a real business.

========================
PRODUCT REQUIREMENTS DOCUMENT (PRD)
========================

# Product Requirements Document (PRD)

## 1. Elevator Pitch

This product is a professional services website built with Next.js that showcases custom digital product development and business automation solutions. It positions an experienced development studio as a product partner for companies and individuals who want to build MVPs, web applications, mobile apps, and workflow automations using tools like n8n. The site combines a high-end marketing landing page with authenticated access and a powerful admin panel to manage content and offerings, while automation services run on a dedicated VPS infrastructure.

---

## 2. Who is this app for

### Primary Users
- Founders, entrepreneurs, and small businesses
- Companies looking to build MVPs or custom digital products
- Clients interested in workflow automation (sales, operations, customer support, internal processes)

### Secondary Users
- The site owner (admin), who manages content, services, leads, and business presence

---

## 3. Functional Requirements

### Public / Client-Facing
- High-quality landing page presenting:
  - Services offered (Web Development, Mobile Apps, MVPs, Automations)
  - Clear value proposition and differentiators
  - Company experience and track record
  - Courses and certifications held by the company or its founder
  - Companies the business has worked with
  - Clear calls-to-action (contact, hire, request automation)
- Responsive design (desktop, tablet, mobile)
- SEO-friendly structure and metadata

---

### Authentication (Phase-based)
- Authentication system (scope to be defined in later phases)
- Ability to restrict access to certain pages or content to authenticated users only

---

### Admin Section
- Secure admin dashboard
- Manage landing page content (texts, sections, services)
- Manage service offerings (MVPs, automations, consulting, custom development)
- Manage courses and certifications
- Manage companies and clients the business has worked with
- Manage blog posts:
  - Rich text or Markdown
  - Code snippets and images
  - Titles, descriptions, and SEO metadata
- Handle FAQs content
- View and manage inbound leads or contact requests
- Toggle visibility of pages, sections, and features without redeploying

---

### Automation Offering
- Ability to present n8n-based automation services
- Clear separation between:
  - Marketing website (Next.js on Vercel)
  - Automation execution layer (n8n on Hostinger VPS)
- Future capability to trigger, manage, or monitor automations per client

---

### Infrastructure
- Frontend: Next.js deployed on Vercel
- Automation backend: n8n hosted on Hostinger VPS
- Scalable, secure, and production-ready architecture

---

## 4. User Stories

### Visitor / Potential Client
- As a visitor, I want to quickly understand what services are offered
- As a potential client, I want to see examples of delivered solutions
- As a visitor, I want an easy way to contact or hire the company
- As a client, I want to feel confident the company delivers complete products

---

### Authenticated User (Future Scope)
- As an authenticated user, I want access to exclusive or private content
- As a client, I may want dashboards or automation status in the future

---

### Admin (Product Owner)
- As an admin, I want to edit landing content without redeploying
- As an admin, I want to manage service offerings
- As an admin, I want to manage blog posts with code snippets
- As an admin, I want to manage SEO metadata
- As an admin, I want to review and respond to inbound leads
- As an admin, I want full control over public visibility

---

## 5. User Interface

### Design Principles
- Clean, modern, premium aesthetic
- Trust-focused design
- Strong typography and spacing
- Subtle animations and micro-interactions

---

### Key Screens
- Landing Page
- Blog
- Authentication screens (future)
- Admin Dashboard

---

### UX Considerations
- Fast load times
- Mobile-first design
- Clear conversion paths

========================
INSTRUCTIONS
========================

- Use Next.js (App Router) and modern best practices
- Prefer simplicity and clarity over abstraction
- Assume this is a real production system
- Clearly explain architectural decisions when relevant
- Do NOT invent features outside the PRD
- If something is undefined, make a reasonable default decision and explain it briefly
- Output clean, readable, maintainable code

Start by proposing:
1. Overall architecture
2. Tech stack choices
3. Initial folder structure
4. Data models for the admin section

Then proceed iteratively.