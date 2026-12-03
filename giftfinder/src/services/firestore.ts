import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  addDoc,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { auth, db } from '@/firebase';
import { GIFTS, CATEGORIES, RECIPIENTS, OCCASIONS, BUDGETS, INTERESTS } from '@/data/gifts';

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
  rating: number;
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
  const writes = GIFTS.map((gift) => setDoc(doc(db, 'gifts', String(gift.id)), {
    ...gift,
    createdAt: serverTimestamp(),
  }, { merge: true }));

  writes.push(...CATEGORIES.map(([emoji, name], id) => setDoc(doc(db, 'categories', String(id)), { id, name, emoji }, { merge: true })));
  writes.push(...RECIPIENTS.map(([emoji, name], id) => setDoc(doc(db, 'recipients', String(id)), { id, name, emoji }, { merge: true })));
  writes.push(...OCCASIONS.map(([emoji, name], id) => setDoc(doc(db, 'occasions', String(id)), { id, name, emoji }, { merge: true })));
  writes.push(...BUDGETS.map(([label, max], id) => setDoc(doc(db, 'budgets', String(id)), { id, label, max }, { merge: true })));
  writes.push(...INTERESTS.map((name, id) => setDoc(doc(db, 'interests', String(id)), { id, name }, { merge: true })));

  await Promise.all(writes);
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

  const commentsQuery = query(collection(db, 'comments'), where('giftId', '==', giftId));
  const snapshot = await getDocs(commentsQuery);
  await Promise.all(snapshot.docs
    .filter((item) => item.data().userId === auth.currentUser?.uid)
    .map((item) => updateDoc(item.ref, { rating })));
}

export async function getGiftRating(giftId: number) {
  if (!auth.currentUser) return 0;
  const snapshot = await getDoc(doc(db, 'ratings', `${auth.currentUser.uid}_${giftId}`));
  return snapshot.exists() ? Number(snapshot.data().rating) : 0;
}

export async function addComment(giftId: number, text: string, rating: number) {
  if (!auth.currentUser) throw new Error('Vous devez être connecté.');
  await addDoc(collection(db, 'comments'), {
    giftId,
    text,
    userId: auth.currentUser.uid,
    userName: auth.currentUser.displayName || 'Utilisateur',
    rating,
    createdAt: serverTimestamp(),
  });
}

export async function getComments(giftId: number) {
  const q = query(collection(db, 'comments'), where('giftId', '==', giftId));
  const snapshot = await getDocs(q);
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() } as CommentRecord))
    .sort((a, b) => {
      const aTime = a.createdAt?.toMillis?.() || 0;
      const bTime = b.createdAt?.toMillis?.() || 0;
      return bTime - aTime;
    });
}

export async function getGiftAverageRating(giftId: number) {
  const q = query(collection(db, 'ratings'), where('giftId', '==', giftId));
  const snapshot = await getDocs(q);
  if (!snapshot.docs.length) return { average: 0, count: 0 };
  const total = snapshot.docs.reduce((sum, item) => sum + Number(item.data().rating || 0), 0);
  return { average: total / snapshot.docs.length, count: snapshot.docs.length };
}
