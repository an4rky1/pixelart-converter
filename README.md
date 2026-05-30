# Pixel Art Converter

![License](https://img.shields.io/badge/license-MIT-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## Overview

Image-to-pixel-art converter with customizable settings and user gallery. Features JWT authentication, PostgreSQL database with Drizzle ORM, and Sharp for high-performance image processing.

## Features

- **Pixel Art Conversion** — Transform any image into pixel art with adjustable pixel size
- **User Gallery** — Save and browse converted artworks
- **Authentication** — JWT-based auth with HTTP-only cookies
- **Download** — Export results in multiple formats
- **Responsive Design** — Mobile-friendly UI with Tailwind CSS

## Tech Stack

| Category    | Technology           |
|-------------|---------------------|
| Framework   | Next.js 14          |
| Language    | TypeScript          |
| Styling     | Tailwind CSS 3      |
| Database    | PostgreSQL          |
| ORM         | Drizzle ORM         |
| Image Proc  | Sharp               |
| Auth        | JWT (jose)          |

## Project Structure

```
src/
├── app/                  # Next.js App Router (pages, layout)
│   ├── api/              # API routes
│   ├── convert/
│   ├── gallery/
│   ├── login/
│   ├── profile/
│   ├── register/
│   └── page.tsx
├── db/                   # Database schema (Drizzle ORM)
├── entities/             # Business entities
│   ├── image/            # Image entity
│   └── user/             # User entity
├── features/             # User-facing features
│   ├── auth/             # Authentication
│   ├── gallery/          # Gallery
│   ├── pixel-converter/  # Pixel conversion
│   ├── preview/          # Preview panel
│   ├── result/           # Result view
│   └── upload/           # Image upload
├── lib/                  # Core utilities
├── shared/               # Shared code
│   ├── lib/              # Shared utilities
│   ├── types/            # Shared types
│   └── ui/               # UI primitives
└── widgets/              # Complex components
    ├── footer/
    ├── header/
    └── theme-toggle/
```

## Getting Started

```bash
npm install
docker-compose up -d
npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/pixel_art
JWT_SECRET=your_secret_key
```

## License

MIT
