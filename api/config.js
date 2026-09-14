export default function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
  res.status(200).json({
    apiKey: process.env.FIREBASE_API_KEY || "AIzaSyCEyYWfOIWH_7Y3lOGE_jM9dYiM3Ctr6Hc",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "gen-lang-client-0444919395.firebaseapp.com",
    databaseURL: process.env.FIREBASE_DATABASE_URL || "https://gen-lang-client-0444919395-default-rtdb.firebaseio.com",
    projectId: process.env.FIREBASE_PROJECT_ID || "gen-lang-client-0444919395",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "gen-lang-client-0444919395.firebasestorage.app",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "298029099413",
    appId: process.env.FIREBASE_APP_ID || "1:298029099413:web:1cbbaf948d5858429cee9c"
  });
}
