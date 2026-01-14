# RPGERAL - Copilot Instructions

## Project Overview

RPGERAL is a universal RPG character sheet manager and session tool, initially focused on **Ordem Paranormal** with plans to expand to other systems. The architecture aims to be a "VTT-lite" experience—bridging static PDFs and complex VTTs with automated calculations, real-time combat tracking, and GM tools.

**Key Vision:** Multi-system support through JSON-based system definitions, not hardcoded logic. Future features include real-time combat, shared dice rolling, asset management, and room-based multiplayer sessions.

## Tech Stack & Configuration

- **Framework:** React 19 + TypeScript, bundled with Vite 7 + SWC plugin
- **Backend:** Supabase (database, auth, storage, real-time) - installed but not yet configured
- **Routing:** React Router v7
- **Styling:** Tailwind CSS v4 (installed but not configured yet)
- **State Management:** React Context API for auth, Zustand planned for game state
- **Linting:** ESLint 9 with TypeScript, React Hooks, and React Refresh plugins

## Development Workflow

### Essential Commands
```bash
npm run dev      # Start dev server with auto-open browser
npm run build    # TypeScript check + production build
npm run lint     # Run ESLint on all files
npm run preview  # Preview production build locally
```

### Configuration Files
- **Vite:** [vite.config.ts](vite.config.ts) - SWC plugin configured, minimal setup
- **TypeScript:** Solution-style config with [tsconfig.json](tsconfig.json) referencing [tsconfig.app.json](tsconfig.app.json) (strict mode enabled)
- **ESLint:** Flat config format in [eslint.config.js](eslint.config.js) using ES modules

## Current State (Early Development)

The project is in **bootstrap phase** with:
- Vite + React boilerplate intact ([src/App.tsx](src/App.tsx) is the default counter example)
- Supabase client installed but no connection logic implemented
- Tailwind CSS installed but **no config files generated** - needs `tailwind.config.js` and `postcss.config.js` setup
- No routing, auth, or domain logic implemented yet

## Code Conventions

### TypeScript Patterns
- **Strict mode enabled:** All compiler strict flags active in [tsconfig.app.json](tsconfig.app.json)
- Use `verbatimModuleSyntax: true` - prefer `import type` for type-only imports
- Target ES2022 with DOM types for modern browser features
- No unused locals/parameters allowed

### React Patterns
- Use function components with hooks (React 19)
- StrictMode enabled in [src/main.tsx](src/main.tsx)
- Fast Refresh configured via SWC plugin

### File Organization (Planned)
- `/src/components` - Reusable UI components
- `/src/pages` - Route-based page components
- `/src/contexts` - React Context providers (auth, etc.)
- `/src/stores` - Zustand stores for game state
- `/src/lib` - Utility functions and Supabase client
- `/src/systems` - JSON-based RPG system definitions

## Architecture Principles

### Multi-System Design
- **System-agnostic core:** Character sheet logic should work from JSON schemas defining attributes, skills, and formulas
- **Dynamic UI theming:** Each RPG system should have its own visual theme (fonts, colors, layouts)
- **Export flexibility:** Support both print PDFs and interactive digital sheets

### Future Real-Time Features
- Supabase Realtime for live combat tracking and shared dice rolls
- Room-based sessions where players link sheets to GM dashboard
- GM handout system for revealing images/documents during play

## Integration Points

### Supabase Setup (Not Yet Implemented)
When implementing Supabase integration:
1. Create `src/lib/supabase.ts` with `createClient()` using environment variables
2. Use `VITE_` prefix for env vars (Vite convention)
3. Implement auth context in `src/contexts/AuthContext.tsx`
4. Database schema should support multi-tenancy (user → characters → sessions)

### Tailwind Integration (Pending)
Tailwind is installed but needs configuration:
1. Run `npx tailwindcss init -p` to generate config files
2. Add Tailwind directives to [src/index.css](src/index.css) (`@tailwind base/components/utilities`)
3. Configure content paths in `tailwind.config.js` to include `./src/**/*.{ts,tsx}`
4. Remove or integrate existing vanilla CSS in [src/App.css](src/App.css) and [src/index.css](src/index.css)

## Known Issues & Next Steps

1. **Tailwind not configured** - terminal shows failed `npx tailwindcss init -p` execution
2. **No routing structure** - React Router is installed but not implemented
3. **Supabase unconfigured** - Client installed but no connection or auth logic
4. **Default boilerplate** - [src/App.tsx](src/App.tsx) still contains Vite starter code

## Contributing Notes

When adding new features:
- Prioritize extensibility for multi-system support
- Keep system-specific logic in JSON configs, not components
- Consider mobile-first responsive design (Tailwind utility-first)
- Write components that adapt to different RPG system themes dynamically
