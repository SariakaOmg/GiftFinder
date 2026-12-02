import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  addDoc,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { auth, db } from '@/firebase';
import { GIFTS } from '@/data/gifts';

export interface HistoryRecord {
  id?: string;
  q: string;
  n: number;
  criteria: Record<string, unknown>;
  createdAt?: Timestamp;
}

export interface CommentRecord {
  id?: string;
  giftId: number;
  text: string;
  userId: string;
  userName: string;
  createdAt?: Timestamp;
}

export async function createUserDocument(user: User, displayName?: string) {
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    name: displayName || user.displayName || 'Utilisateur',
    email: user.email || '',
    photoURL: user.photoURL || '',
    updatedAt: serverTimestamp(),
  }, { merge: true });
}

export async function seedGiftCollections() {
  await Promise.all(GIFTS.map((gift) => setDoc(doc(db, 'gifts', String(gift.id)), {
    ...gift,
    createdAt: serverTimestamp(),
  }, { merge: true })));
}

export async function toggleWishlist(giftId: number) {
  if (!auth.currentUser) throw new Error('Vous devez être connecté.');
  const uid = auth.currentUser.uid;
  const ref = doc(db, 'wishList', `${uid}_${giftId}`);
  const favorites = await getWishlist();
  if (favorites.includes(giftId)) {
    await deleteDoc(ref);
  } else {
    await setDoc(ref, {
      userId: uid,
      giftId,
      createdAt: serverTimestamp(),
    });
  }
  return !favorites.includes(giftId);
}

export async function getWishlist() {
  if (!auth.currentUser) return [];
  const q = query(collection(db, 'wishList'), where('userId', '==', auth.currentUser.uid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => Number(item.data().giftId));
}

export async function addHistory(q: string, n: number, criteria: Record<string, unknown>) {
  if (!auth.currentUser) return;
  await addDoc(collection(db, 'histories'), {
    userId: auth.currentUser.uid,
    q,
    n,
    criteria,
    createdAt: serverTimestamp(),
  });
}

export async function getHistory() {
  if (!auth.currentUser) return [];
  const q = query(
    collection(db, 'histories'),
    where('userId', '==', auth.currentUser.uid),
    orderBy('createdAt', 'desc'),
    limit(50),
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() } as HistoryRecord));
}

export async function setGiftRating(giftId: number, rating: number) {
  if (!auth.currentUser) throw new Error('Vous devez être connecté.');
  await setDoc(doc(db, 'ratings', `${auth.currentUser.uid}_${giftId}`), {
    userId: auth.currentUser.uid,
    giftId,
    rating,
    updatedAt: serverTimestamp(),
  });
}

export async function getGiftRating(giftId: number) {
  if (!auth.currentUser) return 0;
  const snapshot = await getDoc(doc(db, 'ratings', `${auth.currentUser.uid}_${giftId}`));
  return snapshot.exists() ? Number(snapshot.data().rating) : 0;
}

export async function addComment(giftId: number, text: string) {
  if (!auth.currentUser) throw new Error('Vous devez être connecté.');
  await addDoc(collection(db, 'comments'), {
    giftId,
    text,
    userId: auth.currentUser.uid,
    userName: auth.currentUser.displayName || 'Utilisateur',
    createdAt: serverTimestamp(),
  });
}

export async function getComments(giftId: number) {
  const q = query(collection(db, 'comments'), where('giftId', '==', giftId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() } as CommentRecord));
}
