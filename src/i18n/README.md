# Internationalization (i18n) System

## Overview

RPGERAL uses **i18next** for internationalization, making it easy for contributors to add new languages without modifying core logic.

## Supported Languages

- **English (en)** - Default/Fallback
- **Brazilian Portuguese (pt-BR)**

## File Structure

```
src/
└── i18n/
    ├── config.ts                    # i18next configuration
    └── locales/
        ├── en/
        │   └── translation.json     # English translations
        └── pt-BR/
            └── translation.json     # Portuguese translations
        ...
```

## Adding a New Language

### 1. Create Translation File

Create a new folder under `src/i18n/locales/` with your language code (e.g., `es` for Spanish, `fr` for French):

```
src/i18n/locales/es/translation.json
```

### 2. Copy Translation Structure

Copy the content from `en/translation.json` and translate all values:

```json
{
  "welcome": "¡Bienvenido, {{name}}!",
  "login": {
    "title": "Bienvenido de Vuelta, Aventurero",
    "email": "Correo Electrónico",
    ...
  }
}
```

### 3. Register in Config

Update `src/i18n/config.ts` to include your new language:

```typescript
import esTranslation from './locales/es/translation.json'

// Add to resources:
resources: {
  en: { translation: enTranslation },
  'pt-BR': { translation: ptBRTranslation },
  es: { translation: esTranslation },  // New language
}
```

## Usage in Components

### Basic Translation

```tsx
import { useTranslation } from 'react-i18next'

function MyComponent() {
  const { t } = useTranslation()
  
  return <h1>{t('common.app_name')}</h1>
}
```

### With Interpolation

```tsx
// Translation: "welcome": "Welcome, {{name}}!"
<p>{t('welcome', { name: user.username })}</p>
```

## Translation Keys Structure

### Common
- `common.app_name` - Application name
- `common.tagline` - Main tagline
- `common.loading` - Loading message

### Login
- `login.title` - Login page title
- `login.email` - Email label
- `login.password` - Password label
- `login.button` - Submit button text
- `login.error.*` - Validation errors

### Register
- `register.title` - Registration page title
- `register.username` - Username label
- `register.error.*` - Validation errors
- `register.placeholder.*` - Input placeholders

### Home
- `home.welcome` - Welcome message with username
- `home.characters.title` - Characters section title
- `home.sessions.title` - Sessions section title
- `home.dice.title` - Dice roller section title

### Systems
- `systems.ordem` - Ordem Paranormal system name

## Language Detection

The system automatically detects the user's preferred language from:

1. Browser language settings
2. Falls back to English (`en`) if language is not supported

## Best Practices

1. **Never hardcode text** - Always use translation keys
2. **Use nested keys** - Group related translations (e.g., `login.error.email_required`)
3. **Keep keys descriptive** - Use clear, semantic key names
4. **Add placeholders** - Use interpolation for dynamic content
5. **Test all languages** - Verify translations display correctly

## Components

### LanguageSwitcher

A reusable component that toggles between languages:

```tsx
import { LanguageSwitcher } from '../components/LanguageSwitcher'

// In your component:
<LanguageSwitcher />
```

Shows current language (EN/PT) and switches on click.

## Contributing Translations

1. Fork the repository
2. Create your translation file in `src/i18n/locales/{lang}/translation.json`
3. Update `src/i18n/config.ts` to import and register your language
4. Test thoroughly
5. Submit a Pull Request

## Resources

- [i18next Documentation](https://www.i18next.com/)
- [react-i18next Documentation](https://react.i18next.com/)
- [Language Codes](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)
