# Pixel Art Converter

Convert images to pixel art.

## Features

- Image to pixel art conversion
- Customizable pixel size
- Download results
- User accounts with gallery

## Tech Stack

- Next.js 14, React, Tailwind CSS
- Next.js API Routes
- PostgreSQL with Drizzle ORM
- JWT authentication

## Getting Started

### Prerequisites

- Node.js 18+
- Docker (for PostgreSQL)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Setup environment:
   ```bash
   cp .env.example .env
   ```

4. Start PostgreSQL:
   ```bash
   docker compose up -d
   ```

5. Run migrations:
   ```bash
   npm run db:push
   ```

6. Start development server:
   ```bash
   npm run dev
   ```

7. Open http://localhost:3000

## Project Structure

```
src/
├── app/              # Next.js pages & API
├── db/               # Database schema & client
├── lib/              # Utilities
├── features/         # Feature modules
├── shared/           # Shared components
└── widgets/          # Header, Footer
```

## Usage

1. Go to `/convert` to upload an image
2. Adjust pixel size slider
3. Click "Convert to Pixel Art"
4. Download your creation

## License

MIT
