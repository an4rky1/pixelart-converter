# 🎨 Pixel Art Converter

Convert your images to retro pixel art instantly!

## ✨ Features

- 🚀 Fast image conversion
- 🎨 Customizable pixel size
- 💾 Save and share creations
- 👤 User accounts with gallery

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL with Drizzle ORM
- **Auth:** JWT with HTTP-only cookies

## 🚀 Getting Started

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
   # Edit .env with your values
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

## 📁 Project Structure

```
src/
├── app/              # Next.js pages & API
├── db/               # Database schema & client
├── lib/              # Utilities
├── features/         # Feature modules
├── shared/           # Shared components
└── entities/         # Domain entities
```

## 🎮 Usage

1. Visit `/convert` to upload an image
2. Adjust pixel size slider
3. Click "Convert to Pixel Art"
4. Download your creation!

## 📝 License

MIT
