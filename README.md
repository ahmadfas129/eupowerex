# EUPOWEREX - European Power Trading Exchange Platform

A professional **European power trading exchange platform** built with Next.js 14+, TypeScript, Prisma, and Stripe.

## 🚀 Features

- **Full-Stack Next.js Application** with App Router
- **Authentication System** with NextAuth.js and bcrypt password hashing
- **SQLite Database** with Prisma ORM
- **Stripe Payment Integration** for subscription management
- **Admin Dashboard** with user management, analytics, and activity logs
- **User Dashboard** with subscription and billing management
- **Multiple Power Market Pages**:
  - Day-Ahead Market
  - Intraday Market
  - Energy Auctions
- **Market Data & Analytics** pages
- **Responsive Design** with TailwindCSS
- **Professional UI** with Energy Trading theme

## 🛠️ Technology Stack

### Frontend
- Next.js 14+ (App Router)
- React
- TypeScript
- TailwindCSS
- Lucide React Icons

### Backend
- Next.js API Routes
- Server Actions
- NextAuth.js for authentication

### Database
- SQLite
- Prisma ORM

### Payments
- Stripe Checkout
- Stripe Webhooks

## 📦 Installation

1. **Clone or navigate to the project directory**:
```bash
cd eupowerex
```

2. **Install dependencies**:
```bash
npm install
```

3. **Set up environment variables**:
The `.env` file is already configured with:
- Database URL
- NextAuth configuration
- Stripe keys (test mode)

4. **Initialize the database**:
```bash
npx prisma migrate dev
```

5. **Seed the database** (creates admin user):
```bash
npm run seed
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 👤 Default Admin Credentials

```
Email: admin@eupowerex.com
Password: @Abc123456
```

## 📁 Project Structure

```
eupowerex/
├── app/
│   ├── (pages)/
│   │   ├── about/
│   │   ├── admin/dashboard/
│   │   ├── analytics/
│   │   ├── contact/
│   │   ├── dashboard/
│   │   ├── insights/
│   │   ├── login/
│   │   ├── market-data/
│   │   ├── power-markets/
│   │   │   ├── auctions/
│   │   │   ├── day-ahead/
│   │   │   └── intraday/
│   │   ├── pricing/
│   │   └── signup/
│   ├── api/
│   │   ├── admin/
│   │   │   ├── analytics/
│   │   │   └── users/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/
│   │   │   └── signup/
│   │   └── stripe/
│   │       ├── checkout/
│   │       └── webhook/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   ├── LogoutButton.tsx
│   ├── Navbar.tsx
│   └── SessionProvider.tsx
├── lib/
│   ├── auth.ts
│   ├── auth-options.ts
│   └── prisma.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── public/
```

## 💳 Pricing Plans

### Starter Plan - $19/month
- Basic energy market data
- Limited analytics
- Email support

### Professional Plan - $49/month (Most Popular)
- Real-time electricity trading data
- Advanced analytics
- Priority support
- API access

### Enterprise Plan - $99/month
- Full energy market access
- Institutional analytics tools
- 24/7 Priority support
- Custom integrations

## 🔐 Security Features

- bcrypt password hashing
- JWT-based authentication with NextAuth.js
- Role-based access control (user/admin)
- Protected API routes
- Stripe webhook validation
- Secure database queries with Prisma

## 🗄️ Database Schema

### Users
- User accounts with authentication
- Role-based permissions

### Subscriptions
- Active subscription tracking
- Stripe subscription integration

### Payments
- Payment history and records
- Stripe payment tracking

### AdminLogs
- Activity logging for admin actions
- Audit trail

## 📊 Key Pages

### Public Pages
- **Homepage**: Hero section with features and market overview
- **Power Markets**: Day-ahead, Intraday, and Auctions
- **Market Data**: Real-time and historical electricity prices
- **Analytics**: Advanced analytics tools
- **Insights**: Market reports and forecasts
- **Pricing**: Subscription plans with Stripe checkout
- **About**: Company information
- **Contact**: Contact form and details

### Protected Pages
- **User Dashboard**: Account overview, subscription status, billing history
- **Admin Dashboard**: User management, analytics, payment tracking, activity logs

## 🎨 Design System

### Color Scheme
- Primary: #0057B8 (Energy Market Blue)
- Secondary: #003366 (Deep Exchange Blue)
- Accent: #22C55E (Electric Green)
- Highlight: #06B6D4 (Energy Cyan)

### UI Components
- Responsive navigation with mobile menu
- Professional card layouts
- Data tables with sorting
- Form validation
- Loading states
- Error handling

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth.js handlers

### Admin (Protected)
- `GET /api/admin/users` - List all users
- `DELETE /api/admin/users` - Delete user
- `GET /api/admin/analytics` - Platform analytics

### Stripe
- `POST /api/stripe/checkout` - Create checkout session
- `POST /api/stripe/webhook` - Handle Stripe webhooks

## 🌐 Multi-Language Support (Planned)

The platform is designed to support 20 languages:
- English, Spanish, French, German, Italian, Portuguese, Dutch, Russian
- Chinese, Japanese, Korean, Arabic, Hindi, Urdu, Turkish
- Indonesian, Thai, Vietnamese, Polish, Swedish

## 📝 Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run database migrations
npx prisma migrate dev

# Seed database
npm run seed

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

## 🐛 Troubleshooting

### Database Issues
```bash
# Reset database
npx prisma migrate reset

# Regenerate Prisma client
npx prisma generate
```

### Stripe Webhooks
For local testing, use Stripe CLI:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## 📄 License

This project is private and proprietary.

## 👥 Support

For support, email support@eupowerex.com or visit the contact page.

---

Built with ⚡ by EUPOWEREX Team
