import { reactive, ref } from 'vue';
import { GIFTS, Gift, fmt } from '@/data/gifts';

export type Scored = Gift & { match: number };

export const search = reactive<{ who: string; occ: string; bud: number | null; int: string[] }>({
  who: '', occ: '', bud: null, int: [],
});
export const favs = ref<number[]>([1, 6]);
export const history = ref<{ q: string; n: number }[]>([{ q: 'Maman · Anniversaire · < 50 000 Ar', n: 3 }]);
export const results = ref<Scored[]>([]);
export const ratings = reactive<Record<number, number>>({});

export function toggleFav(id: number) {
  favs.value = favs.value.includes(id) ? favs.value.filter((x) => x !== id) : [...favs.value, id];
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
  history.value.unshift({ q: `${search.who || 'Proche'} · ${search.occ || 'Occasion'} · ${budget}`, n: results.value.length });
}
