# Overview

This is a full-stack recipe management application built with Node.js/Express backend and React frontend. The application provides a searchable database of recipes with features for browsing, filtering, and viewing detailed recipe information. It supports pagination, advanced search filters, and displays comprehensive recipe data including nutritional information, cooking times, and ratings.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system variables
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with structured JSON responses
- **Database Layer**: Drizzle ORM for type-safe database operations
- **Validation**: Zod schemas for request validation
- **Error Handling**: Centralized error handling middleware

## Data Storage
- **Database**: PostgreSQL via Neon serverless
- **ORM**: Drizzle ORM with code-first schema definition
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Connection pooling with @neondatabase/serverless

## API Design
- **Recipe Endpoints**:
  - `GET /api/recipes` - Paginated recipe listing with rating-based sorting
  - `GET /api/recipes/search` - Advanced filtering by title, cuisine, calories, rating, and cooking time
- **Response Format**: Standardized pagination with `{page, limit, total, data}` structure
- **Query Parameters**: Type-safe validation with configurable limits (15-50 items per page)

## Key Features
- **Search & Filtering**: Multi-criteria search supporting partial text matching and numeric range filters
- **Pagination**: Server-side pagination with configurable page sizes
- **Recipe Details**: Comprehensive recipe information including nutritional data stored as JSONB
- **Responsive Design**: Mobile-first design with adaptive layouts
- **Data Import**: JSON parsing service for bulk recipe imports with data cleaning

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection**: WebSocket-based connection via @neondatabase/serverless

## UI Libraries
- **Radix UI**: Comprehensive set of low-level UI primitives for accessibility
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework

## Development Tools
- **Vite**: Fast build tool with HMR support
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment optimizations

## Runtime Libraries
- **TanStack Query**: Data fetching and caching library
- **Drizzle ORM**: Type-safe database toolkit
- **Zod**: Schema validation library
- **React Hook Form**: Form state management
- **Date-fns**: Date manipulation utilities