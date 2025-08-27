# Overview

This is a full-stack compliance management system built with React frontend and Express backend. The application helps organizations track and manage compliance obligations such as regulatory filings, permits, and statutory requirements. It provides dashboard views with multiple visualization options (list, calendar, card views) to monitor compliance tasks, their statuses, due dates, and progress tracking.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints for CRUD operations on compliance obligations
- **Data Validation**: Zod schemas for request/response validation
- **Storage**: Abstract storage interface with in-memory implementation for development
- **Development**: Hot reload with Vite integration for seamless development experience

## Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: PostgreSQL (configured but using in-memory storage for development)
- **Schema**: Type-safe database schema with user and compliance obligation entities
- **Migrations**: Drizzle Kit for database migrations

## Authentication and Authorization
- **Current State**: Basic user seeding with hardcoded credentials
- **Session Management**: Configured for PostgreSQL session storage with connect-pg-simple
- **Future Ready**: Infrastructure prepared for proper authentication implementation

## External Dependencies
- **Database**: Neon Database (PostgreSQL) - configured via DATABASE_URL environment variable
- **UI Components**: Radix UI primitives for accessible component foundations
- **Icons**: Lucide React for consistent iconography
- **Development**: Replit-specific plugins for development environment integration
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)

The architecture follows a clear separation of concerns with shared TypeScript types between frontend and backend, ensuring type safety across the full stack. The modular component structure and abstract storage interface make the system easily extensible for production deployment.