// ===== STEP 2: PASTE YOUR FIREBASE SETTINGS HERE =====
// Firebase console > Project settings (gear icon) > Your apps > Web app > SDK setup and configuration > Config
// Replace the six "PASTE_HERE" values with your own. Keep the word "export".
// (These settings are not secret. Your security rules protect the data.)

export const firebaseConfig = {
  apiKey: "AIzaSyCQwvJPPf4jXMDB0Wj1mPlbzhvcg_fw3vk",
  authDomain: "lost-and-found-app-73010.firebaseapp.com",
  projectId: "lost-and-found-app-73010",
  storageBucket: "lost-and-found-app-73010.firebasestorage.app",
  messagingSenderId: "575599957786",
  appId: "1:575599957786:web:ee049bbfd5750441707ea3",
  measurementId: "G-MDYZRM8F14"
};

// ===== STEP 6 (EXTRA): SWITCH ON AI PHOTO MATCHING =====
// Change false to true AFTER you add GEMINI_API_KEY in Vercel and redeploy.
export const AI_MATCHING = false;
