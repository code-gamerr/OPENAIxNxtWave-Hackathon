# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Security Audit Status

### Latest Audit Results (Nov 30, 2026)

**Frontend:** ✅ 0 vulnerabilities
- All critical, high, and moderate vulnerabilities have been addressed
- Dependencies upgraded to latest secure versions

**Backend:** ✅ 0 vulnerabilities  
- All critical, high, and moderate vulnerabilities have been addressed
- Dependencies upgraded to latest secure versions

### Major Dependency Upgrades

The following packages were upgraded to address security vulnerabilities:

#### Frontend
- `react-router-dom`: v6 → v7 (addressed XSS and open redirect vulnerabilities)
- `vite`: v5 → v8 (addressed high-severity security issues)
- `vitest`: v4 → v5.1.2 (addressed critical path traversal and code injection)
- `maplibre-gl`: upgraded to v6.5+ (addressed XSS sanitizer bypass)
- `@typescript-eslint/*`: upgraded to v8+ (addressed ReDoS vulnerabilities)
- `minimatch`: upgraded to v11+ (addressed ReDoS vulnerabilities)

#### Backend
- `express`: v4 → v5 (addressed denial of service vulnerabilities)
- `mongoose`: v8.19 → v9+ (addressed critical vulnerabilities)
- `openai`: upgraded to latest (addressed security issues)
- `zod`: upgraded to latest (addressed security issues)
- `express-rate-limit`: v8.5 → v8.6+ (addressed IPv6 bypass)
- `uuid`: v9 → v14 (addressed buffer bounds check vulnerability)
- `form-data`: upgraded to v5+ (addressed CRLF injection)
- `source-map-js`: upgraded to v1.3+ (addressed denial of service)

## Known Security Considerations

### API Keys in Git History

**⚠️ IMPORTANT:** The following API keys exist in the git commit history and must be rotated:

1. **MapTiler API Key** (`VITE_MAPTILER_API_KEY`)
   - Location: Originally in `.env` file (now untracked)
   - Action Required: Generate a new API key at https://cloud.maptiler.com/
   - Risk: Medium (allows unauthorized map tile requests)

2. **Supabase Anonymous Key** (`VITE_SUPABASE_ANON_KEY`)
   - Location: Originally hardcoded in `src/lib/supabase.ts` (now in env vars)
   - **Note:** This key is public by design and safe to expose in client-side code
   - **Critical:** Row Level Security (RLS) MUST be enabled on all Supabase tables
   - Action Required: Verify RLS is enabled for all tables in Supabase dashboard
   - Risk: High if RLS is not properly configured

The commit history was **not rewritten** to preserve git integrity. These keys remain visible in the repository history at:
- Commit: Initial project setup and earlier commits
- Files: `.env`, `src/lib/supabase.ts`

### Row Level Security (RLS) Requirements

**Supabase RLS MUST be enabled** on all database tables to prevent unauthorized data access:

1. **Enable RLS:**
   ```sql
   ALTER TABLE shops ENABLE ROW LEVEL SECURITY;
   ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   -- Repeat for all tables
   ```

2. **Create Policies:**
   - Authenticated users can read their own data
   - Users can only modify their own records
   - Shop owners can manage their shop data
   - See `DEPLOYMENT.md` for policy examples

3. **Verification:**
   - Go to Supabase Dashboard → Authentication → Policies
   - Confirm RLS is enabled (shield icon)
   - Test with unauthenticated requests to verify blocking

## Security Best Practices

### In Production

1. **Environment Variables:**
   - Never commit `.env` files
   - Use secrets management (GitHub Secrets, Vercel Environment Variables, Render Environment Variables)
   - Rotate API keys regularly

2. **Authentication:**
   - All routes use Supabase authentication
   - RLS policies enforce data access control
   - Session tokens stored securely via Supabase client

3. **API Security:**
   - Rate limiting: 100 requests/15min (general), 30 requests/15min (AI endpoints)
   - CORS configured to allow only frontend domain
   - Input validation using Zod schemas
   - Request body size limits (10MB max)

4. **Database:**
   - MongoDB authentication required
   - Connection string in environment variables only
   - Network access restricted via MongoDB Atlas IP allowlist

### For Developers

1. **Local Development:**
   - Copy `.env.example` to `.env`
   - Never commit `.env` or `.env.local`
   - Use test/development API keys

2. **Dependencies:**
   - Run `npm audit` regularly
   - Keep dependencies up to date
   - Review security advisories

3. **Code Review:**
   - Check for hardcoded secrets before committing
   - Verify RLS policies in migrations
   - Test authentication flows

## Reporting a Vulnerability

If you discover a security vulnerability, please report it by:

1. **DO NOT** open a public issue
2. Email the maintainers directly (contact info in README)
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

We will respond within 48 hours and work with you to address the issue.

## Security Scanning

This project uses:

- **npm audit**: Automated dependency vulnerability scanning
- **Gitleaks**: Secret scanning in commits
- **GitHub Actions**: Automated security checks on every PR
- **Manual Review**: Code review process for all changes

## Security Updates

Security updates are released as soon as possible after vulnerabilities are identified. Users should:

- Watch the repository for security updates
- Keep dependencies up to date
- Monitor security advisories
- Follow the upgrade guide when updating

## Acknowledgments

We follow responsible disclosure practices and credit security researchers who report vulnerabilities responsibly.
