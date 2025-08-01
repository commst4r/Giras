# Team Management App

## Overview

This is a sports team management application built with a full-stack architecture using React, Express.js, and PostgreSQL. The app provides team management features including player profiles, todo lists for teams, team rankings, and a comprehensive schedules system with full CRUD capabilities. The application is designed as a mobile-first experience with Arabic language support (RTL layout).

## Recent Changes (August 1, 2025)

- **Schedules Feature**: Created a separate schedules page with full editing capabilities
- **Event Types**: Updated to use Arabic event types: "مباراة" (match), "فعالية" (event), "اجتماع" (meeting)  
- **Navigation**: Updated bottom navigation to route to schedules page instead of scrolling
- **Database**: Added events table with full CRUD API endpoints
- **Teammates Feature**: Added clickable team name that shows teammates list with WhatsApp and phone call integration
- **Communication**: Chat icon opens WhatsApp, phone icon opens phone dialer app
- **Database Schema**: Added phone numbers to players table

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Build Tool**: Vite for fast development and optimized builds
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints with JSON responses
- **Database Layer**: Drizzle ORM for type-safe database operations
- **Storage**: PostgreSQL database with Drizzle ORM for persistent data storage
- **Validation**: Zod schemas for request/response validation

### Database Design
- **Database**: PostgreSQL (configured via Drizzle)
- **Schema**: Three main entities - players, teams, and todos
- **Relationships**: Players belong to teams, todos belong to teams
- **Migration**: Drizzle Kit for schema migrations

### Development Setup
- **Monorepo Structure**: Shared types and schemas between client and server
- **Development Server**: Concurrent client and server development with Vite middleware
- **Build Process**: Separate builds for client (Vite) and server (esbuild)
- **Type Safety**: Shared TypeScript configuration across the entire project

### UI/UX Design Patterns
- **Design System**: Consistent component library with shadcn/ui
- **Responsive Design**: Mobile-first approach with max-width container
- **Internationalization**: Arabic language support with RTL layout
- **Loading States**: Skeleton components and loading indicators
- **Error Handling**: Toast notifications for user feedback

## External Dependencies

### Database
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL
- **Connection**: Environment variable `DATABASE_URL` for database connection

### UI Components
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework

### Development Tools
- **Replit Integration**: Special development plugins for Replit environment
- **ESBuild**: Fast JavaScript bundler for server-side code
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Utility Libraries
- **clsx/tailwind-merge**: Conditional CSS class handling
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **zod**: Runtime type validation and schema parsing

### Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **express-session**: Session middleware for user state management