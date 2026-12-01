<template>
  <ion-page>
    <ion-content class="ion-padding">
      <p class="sub" style="margin-bottom: 2px">Bonjour Aina 👋</p>
      <h1>Que souhaitez-vous offrir&nbsp;?</h1>

      <ion-button expand="block" size="large" class="find" @click="start">
        <ion-icon slot="start" :icon="search" /> Find gift
      </ion-button>

      <h2>Catégories</h2>
      <div class="hs">
        <div v-for="c in CATEGORIES" :key="c[1]" class="cat"><b>{{ c[0] }}</b>{{ c[1] }}</div>
      </div>

      <h2>Mes favoris</h2>
      <div class="hs" v-if="favs.length">
        <GiftCard v-for="i in favs" :key="i" :gift="GIFTS[i]" mini />
      </div>
      <div v-else class="empty">Touchez ♥ sur un cadeau pour le retrouver ici.</div>

      <h2>Historique</h2>
      <ion-list inset v-if="history.length">
        <ion-item v-for="(h, i) in history.slice(0, 2)" :key="i">
          <ion-label>{{ h.q }}<p>{{ h.n }} cadeaux proposés</p></ion-label>
        </ion-item>
      </ion-list>
      <ion-button expand="block" fill="outline" color="dark" router-link="/tabs/history">Voir tout l’historique</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel } from '@ionic/vue';
import { search } from 'ionicons/icons';
import { useRouter } from 'vue-router';
import GiftCard from '@/components/GiftCard.vue';
import { GIFTS, CATEGORIES } from '@/data/gifts';
import { favs, history, resetSearch } from '@/stores/search';

const router = useRouter();
const start = () => { resetSearch(); router.push('/who'); };
</script>

<style scoped>
.find { --border-radius: 20px; margin-top: 18px; font-size: 20px; height: 64px; }
.cat { flex: 0 0 84px; padding: 14px 6px; border-radius: 16px; background: var(--ion-card-background, #fff); text-align: center; font-size: 13px; font-weight: 600; }
.cat b { display: block; font-size: 28px; }
</style>
