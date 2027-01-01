import { initializeApp, getApps, getApp, FirebaseOptions } from 'firebase/app';
import { getAuth, GoogleAuthProvider, Auth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer, Firestore } from 'firebase/firestore';

type AppletFirebaseConfig = FirebaseOptions & {
  firestoreDatabaseId?: string;
};

const trimConfigValue = (value: string | undefined) => value?.trim() || undefined;

const normalizeConfig = (config: AppletFirebaseConfig): AppletFirebaseConfig => ({
  ...config,
  apiKey: trimConfigValue(config.apiKey),
  authDomain: trimConfigValue(config.authDomain),
  databaseURL: trimConfigValue(config.databaseURL),
  projectId: trimConfigValue(config.projectId),
  storageBucket: trimConfigValue(config.storageBucket),
  messagingSenderId: trimConfigValue(config.messagingSenderId),
  appId: trimConfigValue(config.appId),
  measurementId: trimConfigValue(config.measurementId),
  firestoreDatabaseId: trimConfigValue(config.firestoreDatabaseId),
});

// Load local firebase-applet-config.json when present (e.g., AI Studio / local dev)
// without failing CI builds (e.g., GitHub Pages) when the file is gitignored.
const localConfigModules = import.meta.glob<AppletFirebaseConfig>(
  '../../firebase-applet-config.json',
  { eager: true, import: 'default' }
);
const rawLocalConfig = Object.values(localConfigModules)[0];
const localConfig = rawLocalConfig ? normalizeConfig(rawLocalConfig) : undefined;

const envConfig = normalizeConfig({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  firestoreDatabaseId: import.meta.env.VITE_FIREBASE_DATABASE_ID,
});

const firebaseConfig: AppletFirebaseConfig | null =
  localConfig?.projectId && localConfig?.apiKey
    ? localConfig
    : envConfig.projectId && envConfig.apiKey
      ? envConfig
      : null;

const app = firebaseConfig
  ? getApps().length > 0
    ? getApp()
    : initializeApp(firebaseConfig)
  : null;

// Initialize Firebase Auth & Google Sign-In provider
export const auth: Auth | null = app ? getAuth(app) : null;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Initialize Firestore (using databaseId if specified)
export const db: Firestore | null = app
  ? firebaseConfig?.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
    ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
    : getFirestore(app)
  : null;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function buildFirestoreErrorInfo(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  return {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid ?? null,
      email: auth?.currentUser?.email ?? null,
      emailVerified: auth?.currentUser?.emailVerified ?? null,
      isAnonymous: auth?.currentUser?.isAnonymous ?? null,
      tenantId: auth?.currentUser?.tenantId ?? null,
      providerInfo:
        auth?.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = buildFirestoreErrorInfo(error, operationType, path);
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Connection test
async function testConnection() {
  if (!db) return;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase client is currently offline or unreachable.');
    }
  }
}

testConnection();

export default app;
