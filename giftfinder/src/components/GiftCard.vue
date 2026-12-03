<template>
  <div class="gc" :class="{ mini }" @click="router.push(`/gift/${gift.id}`)">
    <div class="th" :style="gift.photo ? { backgroundImage: `url(${gift.photo})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { background: `linear-gradient(145deg, ${gift.color}33, ${gift.color}99)` }">
      <span v-if="!gift.photo">{{ gift.emoji }}</span>
    </div>
    <div class="info">
      <b>{{ gift.name }}</b>
      <div class="star">{{ stars(averageRating) }}</div>
      <ion-badge v-if="match" color="primary">{{ match }}% de correspondance</ion-badge>
    </div>
    <span class="price">{{ fmt(gift.price) }}</span>
  </div>
</template>

<script setup lang="ts">
import { IonBadge } from '@ionic/vue';
import { useRouter } from 'vue-router';
import { Gift, fmt, stars } from '@/data/gifts';
import { ref, onMounted } from 'vue';
import { getGiftAverageRating } from '@/services/firestore';

const props = defineProps<{ gift: Gift; match?: number; mini?: boolean }>();
const router = useRouter();
const averageRating = ref(props.gift.rating);

onMounted(async () => {
  try {
    const result = await getGiftAverageRating(props.gift.id);
    if (result.count) averageRating.value = result.average;
  } catch {
    averageRating.value = props.gift.rating;
  }
});
</script>

<style scoped>
.gc { display: flex; gap: 14px; align-items: center; padding: 12px; border-radius: 18px; background: var(--ion-card-background, #fff); margin-bottom: 10px; cursor: pointer; }
.gc.mini { flex: 0 0 150px; flex-direction: column; align-items: flex-start; margin: 0; }
.th { width: 70px; height: 70px; border-radius: 14px; display: grid; place-items: center; font-size: 36px; flex: none; }
.mini .th { width: 100%; height: 90px; }
.price { margin-left: auto; font-weight: 800; color: var(--ion-color-primary); font-size: 14px; white-space: nowrap; }
.mini .price { margin-left: 0; }
</style>
