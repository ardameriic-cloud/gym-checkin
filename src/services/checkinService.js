import {
  collection,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import { DEMO_FRIENDS } from '../constants/gym';

const PROFILE_STORAGE_KEY = 'gym_checkin_profile_v1';
const DEMO_STORAGE_PREFIX = 'gym_checkin_demo_v1_';

const demoListeners = new Map();

function generateUserId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `user-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function getStoredProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.name) return null;
    return {
      userId: parsed.userId || generateUserId(),
      name: parsed.name,
      emoji: parsed.emoji || '💪',
    };
  } catch {
    return null;
  }
}

export function saveStoredProfile({ userId, name, emoji }) {
  const profile = {
    userId: userId || generateUserId(),
    name: name.trim(),
    emoji: emoji || '💪',
  };
  localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  return profile;
}

function getDemoStorageKey(dateKey) {
  return `${DEMO_STORAGE_PREFIX}${dateKey}`;
}

function readDemoCheckins(dateKey) {
  const key = getDemoStorageKey(dateKey);
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
    // İlk açılışta örnek arkadaş verilerini yükle
    localStorage.setItem(key, JSON.stringify(DEMO_FRIENDS));
    return DEMO_FRIENDS;
  } catch {
    return DEMO_FRIENDS;
  }
}

function notifyDemoListeners(dateKey) {
  const items = readDemoCheckins(dateKey);
  const listeners = demoListeners.get(dateKey);
  if (listeners) {
    listeners.forEach((cb) => cb(items));
  }
}

/**
 * Bugünün check-in listesini gerçek zamanlı dinler.
 * Firebase yapılandırılmışsa Firestore onSnapshot, aksi halde localStorage (Demo Modu) kullanır.
 */
export function subscribeTodayCheckins(dateKey, onUpdate, onError) {
  if (isFirebaseConfigured && db) {
    const usersRef = collection(db, 'checkins', dateKey, 'users');
    return onSnapshot(
      usersRef,
      (snapshot) => {
        const list = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            userId: docSnap.id,
            name: data.name || 'İsimsiz',
            emoji: data.emoji || '💪',
            status: data.status,
            time: data.time || '',
            muscles: Array.isArray(data.muscles) ? data.muscles : [],
            note: data.note || '',
            updatedAt: data.updatedAt?.toMillis?.() || Date.now(),
          };
        });
        onUpdate(list);
      },
      (error) => {
        console.error('Firestore dinleme hatası:', error);
        if (onError) onError(error);
      }
    );
  }

  // Demo Modu
  if (!demoListeners.has(dateKey)) {
    demoListeners.set(dateKey, new Set());
  }
  const listeners = demoListeners.get(dateKey);
  listeners.add(onUpdate);

  // Başlangıç verisini hemen gönder
  onUpdate(readDemoCheckins(dateKey));

  const handleStorage = (event) => {
    if (event.key === getDemoStorageKey(dateKey)) {
      onUpdate(readDemoCheckins(dateKey));
    }
  };
  window.addEventListener('storage', handleStorage);

  return () => {
    listeners.delete(onUpdate);
    window.removeEventListener('storage', handleStorage);
  };
}

/**
 * Kullanıcının bugünkü check-in durumunu kaydeder veya günceller.
 */
export async function saveUserCheckin(dateKey, profile, checkinData) {
  const payload = {
    userId: profile.userId,
    name: profile.name,
    emoji: profile.emoji,
    status: checkinData.status,
    time: checkinData.time || '',
    muscles: Array.isArray(checkinData.muscles) ? checkinData.muscles : [],
    note: (checkinData.note || '').slice(0, 40),
  };

  if (isFirebaseConfigured && db) {
    const userDocRef = doc(db, 'checkins', dateKey, 'users', profile.userId);
    await setDoc(
      userDocRef,
      {
        ...payload,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return;
  }

  // Demo Modu
  const current = readDemoCheckins(dateKey);
  const nextEntry = {
    ...payload,
    updatedAt: Date.now(),
  };
  const existingIndex = current.findIndex((item) => item.userId === profile.userId);
  const updated =
    existingIndex >= 0
      ? current.map((item, idx) => (idx === existingIndex ? nextEntry : item))
      : [nextEntry, ...current];

  localStorage.setItem(getDemoStorageKey(dateKey), JSON.stringify(updated));
  notifyDemoListeners(dateKey);
}
