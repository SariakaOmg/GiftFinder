import { reactive, ref } from 'vue';
import { GIFTS, Gift, fmt } from '@/data/gifts';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/firebase';
import { addHistory, getHistory, getWishlist, toggleWishlist } from '@/services/firestore';

export type Scored = Gift & { match: number };

export const search = reactive<{ who: string; occ: string; bud: number | null; int: string[] }>({
  who: '', occ: '', bud: null, int: [],
});
export const favs = ref<number[]>([]);
export const history = ref<{ q: string; n: number }[]>([]);
export const results = ref<Scored[]>([]);
export const ratings = reactive<Record<number, number>>({});

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    favs.value = [];
    history.value = [];
    return;
  }
  favs.value = await getWishlist();
  const records = await getHistory();
  history.value = records.map((record) => ({ q: record.q, n: record.n }));
});

export function toggleFav(id: number) {
  const isFavorite = favs.value.includes(id);
  favs.value = isFavorite ? favs.value.filter((x) => x !== id) : [...favs.value, id];
  void toggleWishlist(id).catch(() => {
    favs.value = isFavorite ? [...favs.value, id] : favs.value.filter((x) => x !== id);
  });
}

export function resetSearch() {
  Object.assign(search, { who: '', occ: '', bud: null, int: [] });
}

export function runSearch() {
  results.value = GIFTS.map((g) => {
    let s = 45 + g.tags.filter((t) => search.int.includes(t)).length * 18;
    s += !search.bud || g.price <= search.bud ? 20 : -20;
    return { ...g, match: Math.max(10, Math.min(98, s)) };
  }).sort((a, b) => b.match - a.match);

  const budget = search.bud && search.bud < 1e9 ? '< ' + fmt(search.bud) : 'Budget libre';
  const record = { q: `${search.who || 'Proche'} · ${search.occ || 'Occasion'} · ${budget}`, n: results.value.length };
  history.value.unshift(record);
  void addHistory(record.q, record.n, { who: search.who, occasion: search.occ, budget: search.bud, interests: [...search.int] });
}
