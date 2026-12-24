import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const [email, role] = process.argv.slice(2);
const allowedRoles = new Set(['Learner', 'Advisor', 'Admin']);

if (!email || !role || !allowedRoles.has(role)) {
  console.error('Usage: npm run set-role -- <email> <Learner|Advisor|Admin>');
  process.exit(1);
}

if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  console.error('Set GOOGLE_APPLICATION_CREDENTIALS to a Firebase service-account JSON file path.');
  process.exit(1);
}

initializeApp({ credential: applicationDefault() });

try {
  const auth = getAuth();
  const user = await auth.getUserByEmail(email);
  const existingClaims = user.customClaims ?? {};
  const customClaims = {
    ...existingClaims,
    role,
    admin: role === 'Admin'
  };

  await auth.setCustomUserClaims(user.uid, customClaims);
  console.log(`Updated ${email} (${user.uid}) to role ${role}.`);
  console.log('The user must sign out and sign in again before the updated role appears in the app.');
} catch (error) {
  console.error('Could not update the Firebase user role:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
