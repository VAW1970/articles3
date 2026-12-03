import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 1. Load env variables from local .env files (useful for local dev)
  // The third argument '' tells Vite to load all variables, not just VITE_*
  const env = loadEnv(mode, process.cwd(), '');

  // 2. Resolve the API Key looking in all possible places.
  // Priority: 
  // - process.env (Vercel System Env) is checked first.
  // - env (Local .env file) is checked second.
  // - We check both API_KEY and VITE_API_KEY names to be foolproof.
  const apiKey = process.env.API_KEY || process.env.VITE_API_KEY || env.API_KEY || env.VITE_API_KEY;

  if (!apiKey) {
    console.warn("⚠️ WARNING: API_KEY not found in environment variables during build!");
  } else {
    console.log("✅ API_KEY found and injected.");
  }

  return {
    base: '/articles3/',
    plugins: [react()],
    define: {
      // 3. Inject the resolved key into the client-side code.
      // This replaces instances of `process.env.API_KEY` in App.tsx with the actual string value.
      'process.env.API_KEY': JSON.stringify(apiKey),
    },
  }
})