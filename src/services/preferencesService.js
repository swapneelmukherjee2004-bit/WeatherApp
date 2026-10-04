import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

// Default preferences for new users
const DEFAULTS = {
    savedLocations: [],
    units: { temperature: 'celsius', wind: 'kmh' },
};

// Read preferences from Firestore for a given user
export const getPreferences = async (uid) => {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return DEFAULTS;
    const data = snap.data();
    return {
        savedLocations: data.savedLocations ?? DEFAULTS.savedLocations,
        units: data.units ?? DEFAULTS.units,
    };
};

// Write preferences to Firestore (merge: true keeps other fields safe)
export const savePreferences = async (uid, { savedLocations, units }) => {
    await setDoc(
        doc(db, 'users', uid),
        { savedLocations, units, updatedAt: serverTimestamp() },
        { merge: true }
    );
};
