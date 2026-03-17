# Environment Configuration

## Development Environment

Create a `.env.local` file in the root of the project with the following variables:

```env
# Backend API URL
VITE_API_URL=http://localhost:3000

# Add other environment variables as needed
```

## Production Environment

For production, create a `.env.production` file:

```env
# Backend API URL (Production)
VITE_API_URL=https://api.nuzul.com

# Other production variables
```

## How to Use Environment Variables

In your code, access environment variables like this:

```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Available Environment Variables

- `VITE_API_URL` - The backend API URL (used by axios client)

## Notes

- Environment variables must start with `VITE_` to be exposed to the client
- These variables are statically substituted during build time
- Never commit `.env.local` to version control
- Use `.env.example` as a template for other developers
