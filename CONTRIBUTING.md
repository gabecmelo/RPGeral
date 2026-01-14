# Contributing to RPGERAL

First off, **thank you** for considering contributing to **RPGERAL**! 🎉

We aim to build the most versatile, community-driven platform for RPG players worldwide, starting with systems like *Ordem Paranormal*. Whether you're adding a new RPG system, improving the UI, translating content, or fixing bugs, your contributions help thousands of players enjoy better gaming sessions.

This guide will help you understand how to contribute effectively to the project.

---

## ⚖️ Legal Agreement (Contribution License)

**IMPORTANT:** Because RPGERAL is a **Source Available** project and not a traditional Open Source project (like MIT or Apache), we must be clear about code ownership.

By submitting a Pull Request (PR) to this repository, you agree to the following:

1. **Grant of Rights:** You grant the maintainers of RPGERAL a non-exclusive, perpetual, irrevocable, royalty-free, and worldwide license to use, modify, distribute, and display your contribution as part of the RPGERAL platform.
2. **Ownership:** You retain the copyright to your individual contribution, but you acknowledge that the overall project and its distribution remain under the exclusive control and ownership of the RPGERAL project lead.
3. **No Redistribution:** You acknowledge that you may not host, redistribute, or sell the source code of RPGERAL (including your contributions once merged) as a separate service or product without explicit written permission.

---

## 🛠️ How Can I Contribute?

### 1. 🎮 Adding New RPG Systems

**What we need:** Support for D&D 5E, Tormenta20, Call of Cthulhu, Cyberpunk RED, and more!

**How to contribute:**
- **System Data Schemas:** Define attributes, skills, and progression mechanics in JSON format
- **Translation Keys:** Add system-specific text to `src/i18n/locales/en/translation.json`, `src/i18n/locales/pt-BR/translation.json` or others.
- **Visual Themes:** Create color schemes and styling that match the system's aesthetic (e.g., blue/crimson for Ordem Paranormal, medieval tones for D&D)
- **Character Sheet Logic:** Implement automated calculations (e.g., HP, DP, Sanity, damage resistance)

**Example:** See how Ordem Paranormal is implemented in:
- `src/i18n/locales/en/translation.json` → `systems.ordem`
- `src/components/SystemSelector.tsx` → Ordem Paranormal card styling

### 2. 🎨 UI/UX Improvements

**Technologies:** React 19, Tailwind CSS v4, Lucide React

**Areas to improve:**
- **Sheet Manager:** Character card layouts, filtering, search UX
- **Dark Mode:** Optimize contrast and readability for dark theme users
- **Mobile Responsiveness:** Ensure all pages work flawlessly on phones and tablets (many players use devices at the table!)
- **Accessibility:** Add ARIA labels, keyboard navigation, screen reader support
- **Animations:** Smooth transitions, loading states, modal effects

**Current components to enhance:**
- `src/pages/SheetManager.tsx` - Character dashboard
- `src/components/SystemSelector.tsx` - System selection modal
- `src/components/ThemeToggle.tsx` - Theme switcher
- `src/components/LanguageSwitcher.tsx` - Language dropdown

### 3. 🌍 Internationalization (i18n)

**Current languages:** English (en), Brazilian Portuguese (pt-BR)

**Help us add:**
- Spanish (es)
- French (fr)
- German (de)
- Italian (it)
- Japanese (ja)

**How to contribute:**
1. Copy `src/i18n/locales/en/translation.json` to `src/i18n/locales/<lang-code>/translation.json`
2. Translate all keys (keep the structure intact)
3. Update `src/i18n/config.ts` to import your new language
4. Update `src/components/LanguageSwitcher.tsx` to add your language to the dropdown
5. Test the entire application in your language

**See the full guide:** `src/i18n/README.md`

### 4. 🐛 Bug Fixes

Found a bug? Great! Help us fix it:

1. **Check existing issues** to avoid duplicates
2. **Create a bug report** using our [Bug Report Template](.github/ISSUE_TEMPLATE/bug_report.md)
3. **Submit a PR** with the fix (reference the issue number)

**Common bug areas:**
- Authentication flow (login/register)
- Dark mode styling inconsistencies
- Mobile layout issues
- Translation missing keys

### 5. 📖 Documentation

Help new contributors get started faster:
- Improve this CONTRIBUTING.md guide
- Add code comments to complex logic
- Write tutorials for adding new systems
- Create video guides or screenshots

### 6. 🚀 Future Features (Roadmap)

**Help us build these upcoming features:**

**Real-Time Combat System**
- Live dice rolling with shared results
- Initiative tracker
- HP/Sanity monitoring dashboard for GMs
- Status effects and condition tracking

**Asset & Handout Manager**
- GM image uploads (maps, clues, NPCs)
- Reveal/hide mechanics for player handouts
- Image optimization and storage (Supabase)

**Room Management & Multiplayer**
- Private session rooms with invite codes
- Real-time character sheet sync between players and GM
- Voice/video integration (future consideration)

**Character Sheet Features**
- Inventory management with drag-and-drop
- Skill check automation
- Level-up wizards
- PDF export with custom styling

**Interested in any of these?** Open a [Feature Request](.github/ISSUE_TEMPLATE/feature_request.md) and let us know!

---

## 🚀 The Contribution Process

### Step 1: Find or Create an Issue

Before starting work, check if an issue exists for what you want to do:

- **Browse open issues:** [GitHub Issues](https://github.com/YOUR_USERNAME/RPGeral/issues)
- **No existing issue?** Create one using our templates:
  - [🐛 Bug Report](.github/ISSUE_TEMPLATE/bug_report.md)
  - [🚀 Feature Request](.github/ISSUE_TEMPLATE/feature_request.md)

This prevents duplicate work and helps maintainers provide guidance early.

### Step 2: Fork & Clone

1. **Fork** this repository to your GitHub account
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/RPGeral.git
   cd RPGeral
   ```
3. **Add upstream** remote to sync with the main repo:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/RPGeral.git
   ```

### Step 3: Create a Branch

Use a descriptive branch name following this convention:

- `feat/add-tormenta20-system` - New features
- `fix/mobile-header-overflow` - Bug fixes
- `docs/update-readme` - Documentation changes
- `i18n/add-spanish-translations` - Translation work
- `refactor/optimize-character-grid` - Code improvements

```bash
git checkout -b feat/your-feature-name
```

### Step 4: Set Up Development Environment

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Add your Supabase credentials (ask maintainers for test credentials if needed)

3. **Start dev server:**
   ```bash
   npm run dev
   ```

4. **Run linter:**
   ```bash
   npm run lint
   ```

### Step 5: Make Your Changes

- **Write clean code** following our style guide (see below)
- **Test thoroughly** in both light and dark modes
- **Test on mobile** (use Chrome DevTools device emulation)
- **Check all languages** if you modified UI text
- **Run linter** before committing: `npm run lint`

### Step 6: Commit Your Changes

Use clear, descriptive commit messages following [Conventional Commits](https://www.conventionalcommits.org/):

```bash
git add .
git commit -m "feat: add Tormenta20 system selector card"
```

**Commit types:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code formatting (no logic changes)
- `refactor:` Code restructuring
- `test:` Adding tests
- `chore:` Build process, dependencies
- `i18n:` Translation work 

### Step 7: Push & Create Pull Request

1. **Push to your fork:**
   ```bash
   git push origin feat/your-feature-name
   ```

2. **Open a Pull Request** on GitHub with:
   - **Title:** Clear description (e.g., "Add Tormenta20 system support")
   - **Description:** Explain what you changed and why
   - **Screenshots:** If UI changes, show before/after
   - **Related Issue:** Link to the issue (e.g., "Closes #42")
   - **Checklist:** Confirm you followed the guidelines

3. **Wait for review:** Maintainers will review your PR and may request changes

### Step 8: Address Review Feedback

If maintainers request changes:

1. Make the updates in your branch
2. Commit and push again
3. The PR will automatically update

### Step 9: Celebrate! 🎉

Once merged, your contribution will be part of RPGERAL and help thousands of players!

---


### File Organization

```
src/
├── components/        # Reusable UI components
│   ├── SystemSelector.tsx
│   ├── ThemeToggle.tsx
│   └── LanguageSwitcher.tsx
├── pages/            # Route-based page components
│   ├── LoginPage.tsx
│   ├── SheetManager.tsx
│   └── HomePage.tsx
├── contexts/         # React Context providers
│   ├── AuthContext.tsx
│   └── ThemeContext.tsx
├── i18n/             # Translation files
│   ├── config.ts
│   └── locales/
│       ├── en/
│       └── pt-BR/
└── lib/              # Utilities (e.g., Supabase client)
```

### Icons

Use **Lucide React** for all icons:

```tsx
import { User, Settings, LogOut } from 'lucide-react'

<User className="w-5 h-5 text-slate-600 dark:text-slate-400" />
```

### Accessibility

- ✅ Add `aria-label` to icon-only buttons
- ✅ Use semantic HTML (`<button>`, `<nav>`, `<main>`)
- ✅ Ensure keyboard navigation works
- ✅ Test with screen readers when possible

## 🤝 Community & Support

- **Questions?** Open a [Discussion](https://github.com/gabecmelo/RPGERAL/discussions)
- **Found a bug?** Use our [Bug Report Template](.github/ISSUE_TEMPLATE/bug_report.md)
- **Have an idea?** Use our [Feature Request Template](.github/ISSUE_TEMPLATE/feature_request.md)

## Thank you for making RPGERAL better for everyone! 🎲✨
