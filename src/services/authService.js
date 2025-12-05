// src/services/authService.js
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import { BASE_DB_URL } from '../config/firebaseConfig';

// configure GoogleSignin once (call from app startup)
export function configureGoogleSignIn(webClientId) {
  GoogleSignin.configure({
    webClientId, // from Firebase console (web client)
    offlineAccess: true,
  });
}

// helper: upsert user into Realtime DB (so your app's /users stays populated)
async function upsertUserInRealtimeDB(userObj) {
  // userObj: { uid, name, email, photoURL, createdAt, provider }
  const res = await fetch(`${BASE_DB_URL}/users/${userObj.uid}.json`, {
    method: 'PATCH', // create or update
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userObj),
  });
  return res.json();
}

// main: sign in with Google, then sign into Firebase using the id token
export async function signInWithGoogle(webClientId) {
  try {
    // ensure config (can be called in App init)
    GoogleSignin.configure({ webClientId, offlineAccess: true });

    // prompt user
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const { idToken, user } = await GoogleSignin.signIn(); // user contains name/email/photo
    // create a firebase credential with the token
    const googleCredential = auth.GoogleAuthProvider.credential(idToken);
    // sign in with credential
    const firebaseUserCredential = await auth().signInWithCredential(googleCredential);

    // firebaseUserCredential.user contains uid, email, displayName, photoURL
    const u = firebaseUserCredential.user;
    const userForDb = {
      uid: u.uid,
      name: u.displayName || user.name || '',
      email: u.email,
      photoURL: u.photoURL || user.photo,
      provider: 'google',
      createdAt: Date.now(),
    };

    // upsert in Realtime DB
    await upsertUserInRealtimeDB(userForDb);

    return firebaseUserCredential;
  } catch (err) {
    console.error('Google sign in error', err);
    throw err;
  }
}

// sign out both firebase and Google
export async function signOutGoogle() {
  try {
    await GoogleSignin.signOut();
  } catch (e) { /* ignore */ }
  try {
    await auth().signOut();
  } catch (e) { /* ignore */ }
}
