# U-Craft Authentication & Authorization Guide

## Architecture Overview

U-Craft uses a **custom JWT-based authentication** system with **Express backend** and **React Context** for client-side state management. Sessions are stored in **HTTP-only cookies** for security.

### Key Components

1. **Backend**: Express.js with JWT middleware
2. **Frontend**: React Context API for auth state
3. **Storage**: HTTP-only cookies (secure, not accessible to JS)
4. **Roles**: Customer, Artisan, Admin

## File Structure

```
server/
├── middleware/auth.ts          # JWT verification & role-based middleware
├── routes/auth.ts             # Auth endpoints (signup, login, logout, etc)
├── utils/userStore.ts         # User data store (replace with Prisma/DB)

client/
├── contexts/AuthContext.tsx    # Auth state management
├── components/ProtectedRoute.tsx  # Protected route wrapper
├── pages/Login.tsx             # Login page
├── pages/Signup.tsx            # Signup page
├── pages/ArtisanOnboarding.tsx # Artisan profile completion
```

## API Endpoints

### Public Endpoints

#### `POST /api/auth/signup`

Register a new user

**Request:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe",
  "role": "customer" | "artisan"
}
```

**Response (201):**

```json
{
  "user": {
    "id": "user_1",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "customer",
    "profileComplete": true,
    "createdAt": "2024-01-15T10:00:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### `POST /api/auth/login`

Login with email and password

**Request:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
Same as signup response

#### `POST /api/auth/logout`

Logout and clear session

**Response (200):**

```json
{
  "message": "Logged out successfully"
}
```

### Protected Endpoints

All protected endpoints require a valid JWT token in the `token` cookie.

#### `GET /api/auth/verify`

Verify current user session

**Response (200):**

```json
{
  "user": {
    /* user object */
  }
}
```

#### `POST /api/auth/artisan/onboarding`

Complete artisan profile (requires `artisan` role)

**Request:**

```json
{
  "craft": "Ceramic Art",
  "bio": "I've been making ceramics for 10 years...",
  "region": "Gujarat",
  "yearsExperience": 10,
  "image": "https://example.com/image.jpg" // optional
}
```

**Response (201):**

```json
{
  "profile": {
    "id": "artisan_1",
    "userId": "user_1",
    "craft": "Ceramic Art",
    "bio": "...",
    "region": "Gujarat",
    "yearsExperience": 10,
    "verified": false,
    "createdAt": "2024-01-15T10:05:00Z"
  }
}
```

#### `GET /api/auth/artisan/profile`

Get current artisan's profile (requires `artisan` role)

**Response (200):**

```json
{
  "profile": {
    /* artisan profile object */
  }
}
```

## Frontend Usage

### Using Auth in Components

```tsx
import { useAuth } from "@/contexts/AuthContext";

export default function MyComponent() {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      {isAuthenticated ? (
        <>
          <p>Welcome, {user?.name}!</p>
          <button onClick={() => logout()}>Logout</button>
        </>
      ) : (
        <p>
          Please <a href="/login">login</a>
        </p>
      )}
    </div>
  );
}
```

### Protecting Routes

```tsx
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Dashboard from './pages/Dashboard';

// Require authentication
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>

// Require specific role
<ProtectedRoute requiredRole="artisan">
  <ArtisanDashboard />
</ProtectedRoute>

// Require one of multiple roles
<ProtectedRoute requiredRole={["artisan", "admin"]}>
  <AdminPanel />
</ProtectedRoute>
```

### Login Example

```tsx
import { useAuth } from "@/contexts/AuthContext";
import { useState } from "react";

export default function LoginForm() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      // Automatically redirects after successful login
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
      />
      {error && <p>{error}</p>}
      <button type="submit">Login</button>
    </form>
  );
}
```

## Middleware & Authorization

### Backend Route Protection

```tsx
// Public route - no auth required
app.post("/api/auth/login", login);

// Protected route - requires valid token
app.get("/api/auth/verify", authMiddleware, verify);

// Role-based route - requires artisan role
app.post(
  "/api/auth/artisan/onboarding",
  authMiddleware,
  roleBasedAccess(["artisan"]),
  artisanOnboarding,
);
```

### Custom Middleware

```tsx
import { authMiddleware, roleBasedAccess } from "server/middleware/auth";

// Verify token and attach user to request
app.use(authMiddleware);

// Check if user has specific role
app.post("/api/admin/users", roleBasedAccess(["admin"]), adminHandler);
```

## User Roles & Permissions

### Customer

- Browse products and artisans
- Make purchases
- Leave reviews
- View order history

### Artisan

- Complete profile during onboarding
- Upload and manage products
- View earnings and analytics
- Respond to customer inquiries

### Admin

- Manage all users
- Verify artisans
- Handle disputes
- View platform analytics

## Security Best Practices

1. **HTTP-Only Cookies**: Tokens are stored in HTTP-only cookies, preventing XSS attacks
2. **CSRF Protection**: Cookies use `sameSite: 'lax'` and `secure` flags
3. **Password Hashing**: Passwords are hashed with bcryptjs (salt rounds: 10)
4. **Token Expiration**: JWT tokens expire after 7 days
5. **Environment Variables**: Store `JWT_SECRET` in `.env` (never in code)

## Environment Variables

```env
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=production
```

⚠️ **IMPORTANT**: Change `JWT_SECRET` to a strong random string in production!

```bash
# Generate a secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Migrating to Production Database

Currently, user data is stored in-memory. To migrate to PostgreSQL + Prisma:

1. **Install Prisma**:

   ```bash
   pnpm add -D prisma @prisma/client
   pnpm prisma init
   ```

2. **Create Schema** (`prisma/schema.prisma`):

   ```prisma
   model User {
     id String @id @default(cuid())
     email String @unique
     password String
     name String
     role String @default("customer")
     profileComplete Boolean @default(false)
     createdAt DateTime @default(now())
   }

   model ArtisanProfile {
     id String @id @default(cuid())
     userId String @unique
     craft String
     bio String
     region String
     yearsExperience Int
     image String?
     verified Boolean @default(false)
     createdAt DateTime @default(now())
   }
   ```

3. **Replace `userStore.ts`** with Prisma client calls

4. **Update routes** to use Prisma instead of in-memory store

## Troubleshooting

### "Unauthorized - no token"

- Make sure `credentials: 'include'` is set in fetch requests
- Check that cookies are being sent in browser DevTools

### "Invalid token"

- Token may have expired (7 day limit)
- User needs to login again
- Check JWT_SECRET is consistent between server restarts

### "Forbidden - insufficient permissions"

- User role doesn't match required role
- Ensure user completed onboarding (for artisans)
- Check `req.user.role` in middleware

## Next Steps

1. **Connect to Database**: Migrate from in-memory store to Prisma + PostgreSQL
2. **Email Verification**: Add email verification on signup
3. **Social Login**: Add OAuth (Google, GitHub, etc)
4. **Two-Factor Auth**: Implement 2FA for security
5. **Refresh Tokens**: Use refresh token rotation for better security
