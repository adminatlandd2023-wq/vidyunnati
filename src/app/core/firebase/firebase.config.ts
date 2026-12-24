import type { FirebaseOptions } from 'firebase/app';

/**
 * Web app configuration for Firebase project `vidyunnati`.
 * Firebase client configuration is public by design. Do not place service-account
 * credentials, private keys, or other server secrets in this file.
 */
export const firebaseConfig: FirebaseOptions = {
  apiKey: 'AIzaSyBCvoQhg-k_dk51cgbCMM62U_jmZ5cwsNA',
  authDomain: 'vidyunnati.firebaseapp.com',
  projectId: 'vidyunnati',
  storageBucket: 'vidyunnati.firebasestorage.app',
  messagingSenderId: '820805355364',
  appId: '1:820805355364:web:cc77f3b9b936a07e0f9c71',
  measurementId: 'G-SX62RWV4VV'
};

const requiredConfigValues: Array<keyof FirebaseOptions> = [
  'apiKey',
  'authDomain',
  'projectId',
  'appId'
];

export function isFirebaseConfigured(): boolean {
  return requiredConfigValues.every((key) => {
    const value = firebaseConfig[key];
    return typeof value === 'string' && value.trim().length > 0 && !value.startsWith('YOUR_');
  });
}
