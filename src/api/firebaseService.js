import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  doc, 
  updateDoc 
} from 'firebase/firestore';
import { db } from '../utils/firebaseConfig';

export const firebaseService = {
  // Auth
  async login(email, password) {
    // In a real app, use signInWithEmailAndPassword(auth, email, password)
    return { user: { email, uid: '123' } };
  },

  // Firestore: Saved Trains
  async saveTrain(userId, trainData) {
    try {
      const docRef = await addDoc(collection(db, 'users', userId, 'savedTrains'), trainData);
      return docRef.id;
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  },

  async getSavedTrains(userId) {
    try {
      const q = query(collection(db, 'users', userId, 'savedTrains'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (e) {
      console.error("Error getting documents: ", e);
      return [];
    }
  },

  // FCM: Push Notifications (Managed by Firebase)
  async registerForPushNotifications(userId, token) {
     const userRef = doc(db, 'users', userId);
     await updateDoc(userRef, { fcmToken: token });
  }
};

export default firebaseService;
