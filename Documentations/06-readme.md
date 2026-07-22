# physiq-ai

A hyper-local, dataset-driven digital personal trainer built for the Indian market. Understands regional home-cooked Indian cuisine and provides automated coaching at ₹199/month.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Project Structure](#project-structure)
- [Development](#development)
- [Deployment](#deployment)
- [Database](#database)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Free Tier
- Email/password authentication
- Onboarding quiz (age, weight, height, goal, activity level)
- Food logging with 300+ Indian foods
- Calorie tracking (daily total + remaining)
- Static 4-week beginner workout plan
- Water intake tracking
- Weight logging
- Streak tracking
- Push notifications (meal, water, workout reminders)

### Pro Tier (₹199/month or ₹1,499/year)
- Everything in Free, plus:
- Full macro breakdown (protein, carbs, fat)
- Personalized adaptive workout plans
- Progress charts (weight, calories, strength)
- Weekly check-in feedback
- Smart water target (weight + activity based)
- Data export (CSV)
- Priority support

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, Tailwind CSS |
| Mobile | Capacitor 5 (wraps web app as native) |
| Backend | Next.js API routes |
| Database | Supabase (PostgreSQL) |
| ORM | Drizzle ORM |
| Authentication | Supabase Auth |
| Payments | Razorpay |
| Push Notifications | OneSignal |
| Hosting | Vercel |
| Monitoring | Vercel Analytics, Sentry |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git
- A Supabase account (free tier)
- A Vercel account (free tier)
- A Razorpay account (for payments)
- A OneSignal account (for push notifications)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/physiq-ai.git
cd physiq-ai
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env.local
```

Fill in the values in `.env.local` (see [Environment Variables](#environment-variables))

4. **Set up the database**

```bash
# Run database migrations
npm run db:generate
npm run db:push

# (Optional) Seed the database with sample data
npm run db:seed
```

5. **Run the development server**

```bash
npm run dev
```

6. **Open [http://localhost:3000](http://localhost:3000)**

---

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# ===========================================
# Supabase (Database + Auth)
# ===========================================
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_JWT_SECRET=your-jwt-secret

# ===========================================
# Razorpay (Payments)
# ===========================================
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your-key-secret
RAZORPAY_WEBHOOK_SECRET=your-webhook-secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxx

# ===========================================
# OneSignal (Push Notifications)
# ===========================================
ONESIGNAL_APP_ID=your-app-id
ONESIGNAL_REST_API_KEY=your-rest-api-key
ONESIGNAL_VAPID_PUBLIC_KEY=your-vapid-public-key
ONESIGNAL_VAPID_PRIVATE_KEY=your-vapid-private-key

# ===========================================
# Sentry (Error Tracking)
# ===========================================
SENTRY_DSN=https://your-sentry-dsn
SENTRY_AUTH_TOKEN=your-sentry-token

# ===========================================
# App Config
# ===========================================
NEXT_PUBLIC_APP_NAME=physiq-ai
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### How to Get Each Variable

| Variable | Where to Get |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Dashboard → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase Dashboard → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Project Settings → API (keep secret!) |
| `RAZORPAY_KEY_ID` | Razorpay Dashboard → API Keys |
| `RAZORPAY_KEY_SECRET` | Razorbank Dashboard → API Keys |
| `ONESIGNAL_APP_ID` | OneSignal Dashboard → Your App |
| `ONESIGNAL_REST_API_KEY` | OneSignal Dashboard → API Keys |

---

## Project Structure

```
physiq-ai/
├── apps/
│   ├── web/                    # Next.js web app
│   │   ├── app/                # App router pages
│   │   │   ├── (auth)/         # Auth pages (login, signup)
│   │   │   ├── (dashboard)/    # Dashboard pages
│   │   │   └── api/            # API routes
│   │   ├── components/         # React components
│   │   │   ├── ui/             # shadcn/ui components
│   │   │   ├── layout/         # Layout components
│   │   │   └── dashboard/      # Dashboard-specific components
│   │   ├── lib/                # Utilities and configurations
│   │   │   ├── supabase/       # Supabase client
│   │   │   ├── utils/          # Helper functions
│   │   │   └── constants/      # App constants
│   │   ├── public/             # Static assets
│   │   └── styles/             # Global styles
│   │
│   └── mobile/                 # Capacitor native config
│       ├── android/            # Android project
│       ├── ios/                # iOS project
│       └── capacitor.config.ts # Capacitor configuration
│
├── packages/
│   ├── shared-types/           # Shared TypeScript types
│   ├── database/               # Drizzle schema + migrations
│   └── constants/              # Bundled datasets
│
├── .env.example                # Environment variable template
├── next.config.js              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── drizzle.config.ts           # Drizzle ORM configuration
├── package.json
└── turbo.json                  # Turborepo configuration
```

---

## Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linter
npm run lint

# Run type checking
npm run type-check

# Generate database migrations
npm run db:generate

# Push migrations to database
npm run db:push

# Seed database with sample data
npm run db:seed

# Open Drizzle Studio (database GUI)
npm run db:studio

# Build mobile app (Android)
npm run mobile:android

# Build mobile app (iOS)
npm run mobile:ios

# Sync web to mobile
npm run mobile:sync
```

### Code Style

- **TypeScript** for type safety
- **ESLint** for linting
- **Prettier** for formatting
- **Conventional Commits** for commit messages

### Branch Strategy

- `main` — Production-ready code
- `develop` — Integration branch
- `feature/*` — New features
- `fix/*` — Bug fixes
- `release/*` — Release preparation

---

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

```bash
# Or deploy via CLI
npx vercel --prod
```

### Deploy Mobile Apps

#### Android (Google Play Store)

```bash
# Build the web app
npm run build

# Sync to Capacitor
npm run mobile:sync

# Open in Android Studio
npx cap open android

# Build APK/AAB in Android Studio
```

#### iOS (App Store)

```bash
# Build the web app
npm run build

# Sync to Capacitor
npm run mobile:sync

# Open in Xcode
npx cap open ios

# Build and archive in Xcode
```

---

## Database

### Migrations

We use Drizzle ORM for database migrations:

```bash
# Generate migration from schema changes
npm run db:generate

# Apply migrations to database
npm run db:push

# View database in browser
npm run db:studio
```

### Schema

See [Database Schema](05-database-schema.md) for full documentation.

### Supabase Setup

1. Create a new Supabase project
2. Copy the project URL and anon key to `.env.local`
3. Run `npm run db:push` to create tables
4. Enable Row-Level Security (RLS) on all tables

---

## Testing

### Test Structure

```
tests/
├── unit/                       # Unit tests
│   ├── utils/
│   └── services/
├── integration/                # Integration tests
│   ├── api/
│   └── database/
└── e2e/                        # End-to-end tests
    ├── auth/
    ├── meals/
    └── workouts/
```

### Running Tests

```bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

---

## API Documentation

See [API Specification](04-api-specification.md) for full API documentation.

---

## Architecture

See [System Architecture](03-system-architecture-design.md) for full architecture documentation.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## Support

- **Email:** support@physiq-ai.com
- **Twitter:** [@physiq_ai](https://twitter.com/physiq_ai)
- **Discord:** [Join our community](https://discord.gg/physiq-ai)

---

## Acknowledgments

- [Supabase](https://supabase.com) for database and auth
- [Vercel](https://vercel.com) for hosting
- [Razorpay](https://razorpay.com) for payments
- [shadcn/ui](https://ui.shadcn.com) for UI components
- [Drizzle ORM](https://orm.drizzle.team) for database ORM

---

Built with love for the Indian fitness community.
