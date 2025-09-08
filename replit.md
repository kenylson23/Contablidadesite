# Overview

This is a professional accounting services website for "Ganhos e Perdas" (Gains and Losses), an Angolan accounting firm. The application is a full-stack web platform built with React frontend and Express backend, designed to showcase services, collect client inquiries, and provide information about the company's accounting and financial consulting services.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React 18** with **TypeScript**, implementing a modern component-based architecture:

- **Styling**: Utilizes **Tailwind CSS** with **shadcn/ui** component library for consistent, professional design
- **Navigation**: Uses **Wouter** for lightweight client-side routing
- **State Management**: **TanStack React Query** for server state management and caching
- **Forms**: **React Hook Form** with **Zod** validation for type-safe form handling
- **Animations**: **Framer Motion** for smooth transitions and scroll-based animations
- **Build Tool**: **Vite** for fast development and optimized builds

The frontend follows a section-based layout pattern with reusable components and implements responsive design principles for mobile and desktop compatibility.

## Backend Architecture
The backend uses **Express.js** with **TypeScript** in a RESTful API design:

- **Server Framework**: Express.js with middleware for JSON parsing, logging, and error handling
- **Storage Interface**: Abstracted storage layer with in-memory implementation (designed for easy database integration)
- **Validation**: Shared validation schemas using **Zod** between frontend and backend
- **Development Setup**: Custom Vite integration for seamless development experience

The backend implements a clean separation of concerns with dedicated modules for routing, storage, and server configuration.

## Data Storage Solutions
Currently implements an **in-memory storage** system with plans for PostgreSQL integration:

- **Schema Design**: Uses **Drizzle ORM** with PostgreSQL dialect for future database operations
- **Data Models**: Supports user management and contact form submissions
- **Validation**: Shared TypeScript types and Zod schemas ensure type safety across the stack

The storage layer is designed with an interface pattern, making it easy to swap the in-memory implementation with a real database.

## Authentication and Authorization
The current implementation includes basic user schema preparation but doesn't implement active authentication. The architecture is prepared for future authentication integration with session-based or token-based approaches.

# External Dependencies

## Database and ORM
- **Drizzle ORM**: Type-safe database operations with PostgreSQL support
- **Neon Database**: Cloud PostgreSQL database service (configured but not actively used)
- **connect-pg-simple**: PostgreSQL session store for future session management

## UI and Design
- **shadcn/ui**: Modern React component library built on Radix UI primitives
- **Radix UI**: Accessible, unstyled UI components for consistent behavior
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Icon library for consistent iconography

## Development and Build Tools
- **Vite**: Fast build tool with hot module replacement
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration

## Third-Party Services
- **Google Fonts**: Custom font integration (Inter, DM Sans, Fira Code, Geist Mono)
- **Unsplash**: Stock photography for professional imagery
- **React Icons**: Additional icon libraries (Font Awesome integration)

The application is designed as a professional marketing website with contact form functionality, ready for deployment with minimal configuration changes.