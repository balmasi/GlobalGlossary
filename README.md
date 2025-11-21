# Global Glossary

A modern, projection-optimized multilingual translation tool designed for classroom environments. Teachers can instantly translate words and phrases into multiple languages simultaneously, with results displayed on large screens for whole-class learning.

## Features

- **Parallel Multi-Language Translation**: Translate to multiple languages at once using Google Translate API
- **Projection-Optimized Design**: Large, readable text (text-2xl to text-4xl) optimized for visibility from 20+ feet away
- **Language Persistence**: Selected target languages are saved to localStorage and restored on reload
- **Responsive Layout**: Adapts seamlessly from mobile devices to large projector displays
- **Modern UI**: Clean, contemporary design with smooth animations, subtle shadows, and polished interactions
- **Error Resilience**: Graceful handling of translation failures with clear feedback

## Tech Stack

### Frontend
- **React 18+** with TypeScript for type safety
- **Vite** as build tool and dev server
- **TanStack Query (React Query)** for server state management and API caching
- **Wouter** for lightweight client-side routing
- **Tailwind CSS** for utility-first styling with custom design tokens
- **shadcn/ui** component library (Radix UI primitives + Tailwind)
- **Framer Motion** for smooth animations
- **React Hook Form** with Zod for form validation

### Backend
- **Express.js** with TypeScript for REST API
- **Drizzle ORM** with PostgreSQL adapter for database operations
- **Zod** for runtime schema validation
- **Axios** for HTTP requests to Google Translate API

### DevTools & Build
- **TypeScript** for type safety across the stack
- **PostCSS** with Tailwind and Autoprefixer
- **ESBuild** for production server bundling

## Environment Variables

Create a `.env` or `.env.local` file in the root directory with the following:

```
# Required: Google Translate API Key
# Obtain from: https://cloud.google.com/translate/docs
GOOGLE_TRANSLATE_API_KEY=your_google_translate_api_key_here

# Optional: Session secret for Express session middleware
SESSION_SECRET=your_secure_random_string_here
```

### Getting a Google Translate API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the "Cloud Translation API"
4. Go to "Credentials" and create a Service Account
5. Create a JSON key and extract the API key
6. Set `GOOGLE_TRANSLATE_API_KEY` to your key

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server (runs on port 5000)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The app runs on `http://localhost:5000` with:
- React frontend with hot module reloading
- Express backend API at `/api/*`

## Usage

1. Enter a word or phrase in the text input
2. Select the source language from the dropdown
3. Click the "Translate" button
4. Results appear instantly in a grid of translation cards
5. Click the settings icon (⚙️) to customize target languages
6. Selected languages are automatically saved to your browser

## Project Structure

```
├── client/                 # React frontend
│   └── src/
│       ├── pages/         # Page components
│       ├── components/    # Reusable UI components
│       ├── lib/           # Utilities (API client, React Query setup)
│       └── index.css      # Global styles with custom animations
├── server/                # Express backend
│   ├── routes.ts          # API endpoint definitions
│   ├── storage.ts         # Data persistence interface
│   └── index.ts           # Server entry point
├── shared/                # Shared types
│   └── schema.ts          # Zod schemas and TypeScript types
└── design_guidelines.md   # Design system documentation
```

## Design Philosophy

- **Projection-First**: Optimized for visibility from across a classroom
- **Minimal Distraction**: Clean, focused interface minimizing cognitive load
- **Modern & Polished**: Subtle animations, smooth transitions, contemporary aesthetics
- **Accessible**: Semantic HTML, keyboard navigation, high contrast ratios

## Future Enhancements

- Translation history to review previous lookups during class
- Audio pronunciation using text-to-speech
- Pronunciation guides and phonetic transcriptions
- Export functionality to save translations as PDF/handouts
- Favorites/bookmarks for frequently translated classroom vocabulary

## License

MIT
