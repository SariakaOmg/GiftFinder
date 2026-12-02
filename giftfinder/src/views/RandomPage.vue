<template>
  <ion-page>
    <ion-content class="ion-padding">
      <h1>Cadeau au hasard</h1>
      <p class="sub">Pas d’idée&nbsp;? Laissez le hasard choisir.</p>

      <div class="dice">{{ face }}</div>
      <GiftCard v-if="picked" :gift="picked" />

      <ion-button expand="block" size="large" class="roll" :disabled="rolling" @click="roll">
        {{ picked ? 'Un autre cadeau' : 'Surprenez-moi' }}
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonContent, IonButton } from '@ionic/vue';
import GiftCard from '@/components/GiftCard.vue';
import { GIFTS, Gift } from '@/data/gifts';
import { addHistory } from '@/services/firestore';

const face = ref('🎲');
const picked = ref<Gift | null>(null);
const rolling = ref(false);
const rand = () => GIFTS[Math.floor(Math.random() * GIFTS.length)];

const roll = () => {
  rolling.value = true;
  let n = 0;
  const iv = setInterval(() => {
    face.value = rand().emoji;
    if (++n > 8) {
      clearInterval(iv);
      picked.value = rand();
      face.value = picked.value.emoji;
      void addHistory('Cadeau aléatoire', 1, { type: 'random', giftId: picked.value.id });
      rolling.value = false;
    }
  }, 90);
};
</script>

<style scoped>
.dice { font-size: 96px; text-align: center; margin: 20px 0; }
.roll { --border-radius: 20px; margin-top: 16px; height: 64px; font-size: 20px; }
</style>
