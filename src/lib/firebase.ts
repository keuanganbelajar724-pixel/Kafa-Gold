import { initializeApp } from 'firebase/app';
import { getFirestore, doc, onSnapshot, setDoc } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { EmasKafaData } from '../types';
import { initialEmasKafaData } from '../data/initialData';

const app = initializeApp(firebaseConfig);
const databaseId = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId.trim() !== ''
  ? firebaseConfig.firestoreDatabaseId
  : '(default)';

export const db = getFirestore(app, databaseId);

const DATA_DOC_PATH = doc(db, 'store_data', 'current');

export function subscribeToStoreData(onUpdate: (data: EmasKafaData) => void, onError?: (err: Error) => void) {
  return onSnapshot(
    DATA_DOC_PATH,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data() as EmasKafaData;
        onUpdate(data);
      } else {
        // Document doesn't exist yet, seed initial data
        setDoc(DATA_DOC_PATH, initialEmasKafaData)
          .then(() => onUpdate(initialEmasKafaData))
          .catch((err) => {
            console.error('Failed to seed initial Firestore data:', err);
            if (onError) onError(err);
          });
      }
    },
    (err) => {
      console.error('Firestore subscription error:', err);
      if (onError) onError(err);
    }
  );
}

export async function saveStoreDataToFirebase(data: EmasKafaData): Promise<void> {
  await setDoc(DATA_DOC_PATH, data);
}
