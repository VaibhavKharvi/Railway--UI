import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { FIREBASE_CONFIG } from './constants';

// NOTE: firebase/auth is not supported in Expo Go.
// Use AsyncStorage-based auth (see UserContext.js) instead.
const app = initializeApp(FIREBASE_CONFIG);
export const db = getFirestore(app);
export default app;
