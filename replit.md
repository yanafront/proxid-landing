# ProxiD - Talent Exchange Platform

## Overview

ProxiD is a modern talent exchange platform designed to connect startups, interns, freelancers, and HR professionals through an innovative Tinder-style matching system. The platform features video resumes, AI-powered matching with 89% accuracy, and facilitates talent exchange between companies. Built as a full-stack application with a bold, startup-driven design aesthetic, ProxiD aims to revolutionize the hiring process by making it faster, more cost-effective, and more engaging for all parties involved.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client is built using **React 18** with **TypeScript** and follows a component-based architecture. The application uses **Vite** as the build tool and development server, providing fast hot-reload capabilities. The UI is constructed using **shadcn/ui** components built on top of **Radix UI** primitives, ensuring accessibility and consistency. **TanStack Query** handles server state management and data fetching, while **Wouter** provides lightweight client-side routing.

The design system emphasizes a bold, edgy aesthetic with:
- Dark theme with electric blue accents (`--electric-blue: hsl(206, 100%, 50%)`)
- Glass morphism effects for modern visual appeal
- Custom animations including particle backgrounds and counter animations
- Responsive design using **Tailwind CSS**

### Backend Architecture
The server is built with **Express.js** and **TypeScript**, using ESM modules for modern JavaScript support. The architecture follows RESTful API principles with route handlers separated into dedicated modules. The server implements middleware for request logging, JSON parsing, and error handling.

Key backend features:
- Modular route registration system
- Custom logging middleware for API requests
- Development and production environment configurations
- Static file serving through Vite integration

### Data Storage Solutions
The application uses **PostgreSQL** as the primary database with **Drizzle ORM** for type-safe database operations. The schema defines three main entities:
- **Users**: Stores user credentials and profile information with support for different user types (founder, intern, hr, freelancer)
- **Counters**: Tracks real-time platform statistics (job seekers, talent hunters)
- **Contact Forms**: Manages user inquiries and feedback

For development, an in-memory storage implementation provides rapid prototyping capabilities before database deployment.

### Authentication and Authorization
The current implementation includes basic user registration endpoints with schema validation using **Zod**. The system is prepared for session-based authentication using **connect-pg-simple** for PostgreSQL session storage, though full authentication flows are not yet implemented.

### External Dependencies
- **Neon Database**: Serverless PostgreSQL hosting solution for production data storage
- **Replit Integration**: Development environment optimization with cartographer plugin and runtime error overlay
- **Unsplash**: External image service for high-quality placeholder images in the demo sections
- **Google Fonts**: Typography resources including Inter, DM Sans, and Geist Mono fonts

The application is structured for deployment on Replit with specific optimizations for the platform's development workflow, including automatic banner injection and development mode detection.