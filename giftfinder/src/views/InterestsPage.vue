<template>
  <ion-page>
    <StepHeader :step="4" />
    <ion-content class="ion-padding">
      <h1>Qu’aime cette personne&nbsp;?</h1>
      <p class="sub">Étape 4 sur 4 · plusieurs choix possibles</p>

      <div class="chips">
        <ion-chip v-for="i in INTERESTS" :key="i" :color="search.int.includes(i) ? 'primary' : undefined" :outline="!search.int.includes(i)" @click="toggle(i)">
          {{ i }}
        </ion-chip>
      </div>

      <ion-button expand="block" size="large" class="next" @click="seek">Voir les cadeaux</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton, IonChip } from '@ionic/vue';
import { useRouter } from 'vue-router';
import StepHeader from '@/components/StepHeader.vue';
import { INTERESTS } from '@/data/gifts';
import { search, runSearch } from '@/stores/search';

const router = useRouter();
const toggle = (i: string) => {
  search.int = search.int.includes(i) ? search.int.filter((x) => x !== i) : [...search.int, i];
};
const seek = () => { runSearch(); router.push('/results'); };
</script>

<style scoped>
.chips { display: flex; flex-wrap: wrap; }
.next { margin-top: 26px; }
</style>
