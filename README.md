# KiranaConnect

**AI-powered local commerce platform connecting customers with neighborhood kirana stores**

KiranaConnect modernizes traditional kirana (neighborhood grocery) stores by providing an intelligent platform for order management, voice-based ordering in multiple languages, and real-time inventory tracking.

## Features

### For Customers
- 🗣️ **Voice Ordering**: Place orders using natural language in English or Hindi
- 📸 **Visual Product Recognition**: Upload product images for instant identification
- 🗺️ **Store Discovery**: Find nearby kirana stores on an interactive map
- 🛒 **Smart Cart**: AI-powered product substitution suggestions
- 🌐 **Multi-language Support**: Interface available in English and Hindi
- 📦 **Order Tracking**: Real-time order status updates

### For Merchants
- 📊 **Dashboard**: Comprehensive analytics and order management
- 📦 **Inventory Management**: Track stock levels and product availability
- 💰 **Order Management**: Process and fulfill customer orders efficiently
- 📈 **Analytics**: View sales trends and customer insights
- 👥 **Customer Management**: Build relationships with local customers

### Technology Highlights
- **AI-Powered**: OpenAI integration for natural language processing and image recognition
- **Bilingual**: Full support for English and Hindi
- **Real-time**: Live order updates and notifications
- **Responsive**: Works seamlessly on mobile and desktop

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and builds
- **React Router** for navigation
- **TailwindCSS** for styling
- **MapLibre GL** for interactive maps
- **Supabase** for authentication and real-time features

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **MongoDB** for data storage
- **OpenAI API** for AI features
- **Rate limiting** and security middleware

### DevOps & Testing
- **Vitest** for testing
- **GitHub Actions** for CI/CD
- **Gitleaks** for secret scanning
- **ESLint** for code quality

## Getting Started

### Prerequisites

- Node.js 20+ and npm
- MongoDB (local or Atlas)
- Supabase account
- MapTiler API key
- OpenAI API key (optional, can use mock AI)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kiranaconnect
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Configure environment variables**

   Create `.env` in the root directory:
   ```bash
   cp .env.example .env
   ```

   Update with your credentials:
   ```env
   VITE_MAPTILER_API_KEY=your_maptiler_api_key
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   Create `server/.env`:
   ```bash
   cd server
   cp .env.example .env
   ```

   Update with your credentials:
   ```env
   PORT=3001
   NODE_ENV=development
   OPENAI_API_KEY=your_openai_api_key
   USE_MOCK_AI=true
   CLIENT_URL=http://localhost:5173
   ```

5. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

### Development

Run frontend and backend concurrently:

**Terminal 1 - Frontend:**
```bash
npm run dev
```
Frontend will be available at `http://localhost:5173`

**Terminal 2 - Backend:**
```bash
cd server
npm run dev
```
Backend API will be available at `http://localhost:3001`

### Testing

**Run all tests:**
```bash
npm run test:run           # Frontend tests
cd server && npm run test:run  # Backend tests
```

**Run tests in watch mode:**
```bash
npm test                   # Frontend
cd server && npm test      # Backend
```

**Run tests with UI:**
```bash
npm run test:ui            # Frontend
cd server && npm run test:ui   # Backend
```

### Building

**Frontend:**
```bash
npm run build
npm run preview  # Preview production build
```

**Backend:**
```bash
cd server
npm run build
npm start
```

## Project Structure

```
kiranaconnect/
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions CI workflow
├── public/                     # Static assets
├── server/                     # Backend application
│   ├── src/
│   │   ├── controllers/        # Request handlers
│   │   ├── middleware/         # Express middleware
│   │   ├── models/            # MongoDB models
│   │   ├── routes/            # API routes
│   │   ├── services/          # Business logic
│   │   ├── tests/             # Backend tests
│   │   ├── types/             # TypeScript types
│   │   ├── utils/             # Utilities
│   │   ├── validation/        # Request validation schemas
│   │   ├── app.ts             # Express app setup
│   │   └── server.ts          # Server entry point
│   ├── .env.example           # Backend environment template
│   ├── package.json
│   └── render.yaml            # Render deployment config
├── src/
│   ├── components/            # React components
│   ├── contexts/              # React contexts
│   ├── i18n/                  # Internationalization
│   ├── lib/                   # Library configurations
│   ├── pages/                 # Page components
│   ├── services/              # API and service clients
│   ├── tests/                 # Frontend tests
│   └── types/                 # TypeScript types
├── .env.example               # Frontend environment template
├── .gitignore
├── DEPLOYMENT.md              # Deployment guide
├── package.json
├── README.md
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                # Vercel deployment config
└── vite.config.ts
```

## API Documentation

### Base URL
- Development: `http://localhost:3001`
- Production: Your Render deployment URL

### Endpoints

#### Health Check
```
GET /health
```

#### AI Services
```
POST /api/ai/parse-order       # Parse natural language orders
POST /api/ai/vision-parse      # Analyze product images
GET  /api/ai/substitutes/:id   # Get product substitutes
POST /api/ai/translate         # Translate text
```

#### Shops
```
GET    /api/shops              # List all shops
GET    /api/shops/:id          # Get shop details
POST   /api/shops              # Create new shop
PUT    /api/shops/:id          # Update shop
DELETE /api/shops/:id          # Delete shop
GET    /api/shops/nearby       # Find nearby shops
```

#### Orders
```
GET    /api/orders             # List orders
GET    /api/orders/:id         # Get order details
POST   /api/orders             # Create new order
PUT    /api/orders/:id         # Update order status
DELETE /api/orders/:id         # Cancel order
```

See API route files in `server/src/routes/` for detailed request/response schemas.

## Environment Variables

### Frontend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_MAPTILER_API_KEY` | MapTiler API key for maps | Yes |
| `VITE_SUPABASE_URL` | Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |

### Backend (server/.env)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | 3001 | No |
| `NODE_ENV` | Environment | development | No |
| `OPENAI_API_KEY` | OpenAI API key | - | No* |
| `USE_MOCK_AI` | Use mock AI responses | true | No |
| `CLIENT_URL` | Frontend URL for CORS | http://localhost:5173 | Yes |

*Required only if `USE_MOCK_AI=false`

## Security

### Implemented Measures

- ✅ Environment variables for all secrets
- ✅ Row Level Security (RLS) on Supabase tables
- ✅ Rate limiting on API endpoints (100 requests/15min general, 30 requests/15min for AI)
- ✅ CORS configuration
- ✅ Request validation with Zod
- ✅ Gitleaks scanning for secrets
- ✅ `.env` files excluded from git
- ✅ Input sanitization
- ✅ Authentication via Supabase
- ✅ All dependencies upgraded (0 critical/high vulnerabilities)

### ⚠️ Security Advisory: Keys in Git History

**Important:** The following API keys exist in git commit history and **must be rotated**:

1. **MapTiler API Key** - Was committed in `.env` file (now untracked)
   - **Action Required:** Generate new key at https://cloud.maptiler.com/
   - Risk: Allows unauthorized map tile requests

2. **Supabase Anonymous Key** - Was hardcoded in `src/lib/supabase.ts` (now in env vars)
   - **Note:** This key is public by design and safe to expose in client code
   - **Critical:** Row Level Security (RLS) MUST be enabled on all Supabase tables
   - **Action Required:** Verify RLS is enabled in Supabase dashboard

The git history was not rewritten (no force-push) to preserve repository integrity. See `SECURITY.md` for complete details.

### Important Notes

1. **Never commit `.env` files** - They are gitignored
2. **Rotate API keys regularly** - Especially after team changes
3. **Enable RLS on all Supabase tables** - Prevents unauthorized access (CRITICAL for Supabase anon key)
4. **Use environment variables** - In production deployments
5. **Monitor rate limits** - Adjust based on your traffic
6. **Review SECURITY.md** - For detailed security information

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)
- Supabase (Authentication)

## Testing

The project includes comprehensive test coverage:

- **Frontend**: 15 tests covering components and services
- **Backend**: 13 tests covering API endpoints (AI tests)
- **Note**: MongoDB-dependent tests are skipped when database is unavailable

### Test Commands

```bash
# Run all tests
npm run test:run           # Frontend
cd server && npm run test:run  # Backend

# Run with coverage
npm run test:run -- --coverage

# Run specific test file
npm run test:run -- src/tests/Cart.test.tsx
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow TypeScript best practices
- Use ESLint for code quality
- Write tests for new features
- Keep commits atomic and well-described

## Troubleshooting

### Common Issues

**Frontend won't start:**
- Check if port 5173 is available
- Verify all dependencies are installed (`npm install`)
- Check `.env` file exists with correct values

**Backend won't start:**
- Verify MongoDB is running
- Check port 3001 is available
- Verify `server/.env` exists with correct values

**Tests failing:**
- Ensure MongoDB is running for database tests
- Check environment variables are set
- Try `npm ci` for clean dependency install

**Build fails:**
- Check TypeScript errors: `npx tsc --noEmit`
- Verify all environment variables are set
- Clear cache: `rm -rf node_modules dist && npm install`

## License

MIT

## Acknowledgments

- OpenAI for AI capabilities
- Supabase for authentication and real-time features
- MapTiler for map services
- The React and Node.js communities

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing issues for solutions
- Review documentation in this README and DEPLOYMENT.md

---

**Built with ❤️ for local kirana stores**
