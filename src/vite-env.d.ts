/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly API_URL: string;
  readonly GEMINI_API_KEY: string;
  readonly STRIPE_SECRET_KEY: string;
  readonly VITE_STRIPE_PUBLISHABLE_KEY: string;
  readonly VITE_PAYPAL_CLIENT_ID: string;
  readonly BACKEND_URL: string;
  readonly VITE_PRIVATE_KEY: string;
  readonly NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: string;
  


}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}