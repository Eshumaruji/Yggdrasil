/**
 * Firebase WEB config + app settings.
 *
 * Firebase Console > Project settings > General > "Your apps" > Web app > SDK config.
 * NOTE: this is NOT serviceAccountKey.json. That file is a private admin key
 * and must never be shipped to a browser.
 *
 * Also enable the sign-in methods in Console > Authentication > Sign-in method:
 * Email/Password and Google. Add your domain under Authentication > Settings >
 * Authorised domains (localhost is allowed by default).
 */


export const firebaseConfig = {
  apiKey: "AIzaSyARfXJ2JL7LP0eHA1ekXL1F3IOcRKyfaL8",
  authDomain: "yggdrasil-4c4bf.firebaseapp.com",
  projectId: "yggdrasil-4c4bf",
  storageBucket: "yggdrasil-4c4bf.firebasestorage.app",
  messagingSenderId: "903694396820",
  appId: "1:903694396820:web:be65dfc6e1dbe599e9b381",
  // Optional: only needed if you wire Firebase Cloud Messaging (FCM) web push.
  measurementId: "G-L5DDXHS5JD",
};

/** Deployment base URL (Vercel / optional backend). */
export const API_BASE = "https://yggdrasil-six-sepia.vercel.app";

/**
 * Public endpoint for the landing-page map. Expected response:
 *   { blood_banks: [{ id, name, address, phone, lat, lng, distance_km, ... }] }
 * Until it exists the page shows clearly-labelled demo data.
 */
export const NEARBY_ENDPOINT = "/blood-banks/nearby";
export const SEARCH_RADIUS_KM = 25; // matches NEARBY_RADIUS_KM in portals
export const DONATION_COOLDOWN_DAYS = 90;
export const VOLUNTEER_POINTS_PER_HOUR = 5;
export const CAMP_DONOR_BASE_POINTS = 100;
export const RARE_SHINY_MULTIPLIER = 5;

/** Shared Firestore subcollection & schema keys across donor, bank, and requestor portals. */
export const FIRESTORE_PATHS = {
  camps: "camps",
  campAnnouncements: "announcements",
  campVolunteers: "volunteers",
  campRegistrations: "registrations",
  notifications: "notifications",
  bloodBags: "blood_bags",
  donors: "donors",
  bloodBanks: "blood_banks",
  requestors: "requestors",
  emergencyQuests: "emergency_quests",
  hospitalRequests: "hospital_requests",
};

/** Where each role goes after sign-in. */
export const ROLE_ROUTES = {
  donor: "donor.html",
  blood_bank: "blood-bank.html",
  requestor: "requestor.html",
};
export const ROLE_LABELS = { donor: "Donor", blood_bank: "Blood bank", requestor: "Requestor" };