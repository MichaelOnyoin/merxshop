//import "./index.css";
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import { seedProducts } from './lib/seed.ts';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase.ts';

// Seed initial data when admin logs in
// onAuthStateChanged(auth, (user) => {
//   if (user?.email === 'moonyoin@gmail.com') {
//     //seedProducts(user.email);
//   }
// });

// Seed initial data if needed
seedProducts();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
