# Frontend Web Cần Thơ

> Next.js web application with Vietnamese and English language support

## Features

- 🌍 Internationalization (Vietnamese/English)
- ⚡ Next.js 16 with App Router
- 🎨 Tailwind CSS 4
- 📝 TypeScript

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available URLs

- Vietnamese: `http://localhost:3000/vi`
- English: `http://localhost:3000/en`

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## i18n

Translation files are located in `messages/`:
- `messages/vi.json` - Vietnamese
- `messages/en.json` - English

For detailed implementation guide, see [i18n Flow Documentation](docs/i18n-flow.md)

## Tech Stack

- Next.js 16.1.3
- next-intl 4.7.0
- React 19.2.3
- TypeScript 5
- Tailwind CSS 4

## Project Structure

```
app/[locale]/          # Locale-based routing
components/            # Reusable components
messages/             # Translation files
i18n/                 # i18n configuration
docs/                 # Documentation
```

---

Made with ❤️ in Vietnam
