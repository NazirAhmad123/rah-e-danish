# Rah-e-Danesh | راه دانش

A Course Aggregator Portal for the Afghanistan market. Discover courses in Tech, Business, Arts, and Kankor Prep from Coursera, Udemy, and local Afghan universities.

## Tech Stack

- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS, Lucide-React, TanStack Query
- **Backend:** Next.js API Routes (Node.js)
- **Database:** MongoDB with Mongoose ODM

## Project Structure

```
Rahi-e-danish/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── courses/
│   │   │       └── route.ts       # GET /api/courses
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx               # Homepage
│   ├── components/
│   │   ├── CourseGrid.tsx         # Responsive grid of course cards
│   │   ├── FilterSidebar.tsx      # Filters: language, price, subject, provider
│   │   ├── Navbar.tsx             # Navbar with language toggle (EN/FA/PS)
│   │   └── Providers.tsx          # TanStack Query provider
│   ├── lib/
│   │   └── mongodb.ts             # MongoDB connection
│   ├── models/
│   │   └── Course.ts              # Mongoose Course schema
│   └── types/
│       └── course.ts
├── scripts/
│   └── seed.ts                    # Seed 5 sample courses
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Setup

1. Clone and install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local`:
   ```bash
   cp .env.example .env.local
   # Edit MONGODB_URI if needed
   ```

3. Seed the database:
   ```bash
   npm run seed
   ```

4. Run the dev server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Features

- **Search & Filter:** By language (Dari, Pashto, English), price (Free/Paid), subject (Tech, Business, Arts, Kankor Prep), provider (Coursera, Udemy, local universities)
- **RTL Support:** Switch to Dari or Pashto for Right-to-Left UI
- **Mobile Optimized:** Lightweight components for low-bandwidth areas
- **Course Cards:** Title, provider, rating, "Go to Course" external link

## Course Sources

Courses are fetched from multiple sources across the web:

1. **MongoDB** – Your seeded/curated courses (optional; app works without MongoDB)
2. **Udemy Downloader RSS** – Free Udemy courses from udemy-downloader.com (no API key needed)
3. **RapidAPI Udemy** – Additional courses when `RAPIDAPI_KEY` is set in `.env.local`

### Optional: RapidAPI

For more courses, sign up at [RapidAPI](https://rapidapi.com/auth/sign-up) and add to `.env.local`:

```
RAPIDAPI_KEY=your_key
RAPIDAPI_UDEMY_HOST=udemy-coupons-courses-instructors-data-api.p.rapidapi.com
```

## API

### GET /api/courses

Query parameters:

| Param    | Description                    |
|----------|--------------------------------|
| `q`      | Search text (title, description) |
| `language` | dari, pashto, english         |
| `price`  | free, paid                     |
| `subject`| tech, business, arts, kankor prep |
| `provider` | Coursera, Udemy, Kabul University, Balkh University |

## License

Private / Educational.
