<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/tabs/home" /></ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h1>Nos recommandations</h1>
      <p class="sub">{{ filteredResults.length }} idées correspondant à votre recherche.</p>

      <div class="filters">
        <ion-chip v-for="filter in priceFilters" :key="filter.value" :color="selectedPrice === filter.value ? 'primary' : undefined" :outline="selectedPrice !== filter.value" @click="selectedPrice = filter.value">{{ filter.label }}</ion-chip>
      </div>

      <GiftCard v-for="g in filteredResults" :key="g.id" :gift="g" :match="g.match" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent, IonChip } from '@ionic/vue';
import GiftCard from '@/components/GiftCard.vue';
import { results } from '@/stores/search';

const selectedPrice = ref('all');
const priceFilters = [
  { label: 'Tous les prix', value: 'all' },
  { label: 'Moins de 50k', value: '50' },
  { label: '50k–100k', value: '100' },
  { label: 'Plus de 100k', value: 'plus' },
];
const filteredResults = computed(() => results.value.filter((gift) => {
  if (selectedPrice.value === '50') return gift.price < 50000;
  if (selectedPrice.value === '100') return gift.price >= 50000 && gift.price <= 100000;
  if (selectedPrice.value === 'plus') return gift.price > 100000;
  return true;
}));
</script>

<style scoped>
.filters { display: flex; gap: 6px; overflow-x: auto; margin-bottom: 12px; }
</style>
