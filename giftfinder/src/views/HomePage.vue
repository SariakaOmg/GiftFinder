<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start"><ion-menu-button menu="main-menu" /></ion-buttons>
        <ion-title>GiftFinder</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <p class="sub" style="margin-bottom: 2px">{{ greeting }} {{ displayName }} 👋</p>
      <h1>{{ labels.welcome }}</h1>

      <ion-button expand="block" size="large" class="find" @click="start"><ion-icon slot="start" :icon="search" /> {{ labels.findGift }}</ion-button>

      <h2>{{ labels.categories }}</h2>
      <div class="hs">
        <div v-for="c in CATEGORIES" :key="c[1]" class="cat" :class="{ active: category === c[1] }" @click="category = category === c[1] ? '' : c[1]"><b>{{ c[0] }}</b>{{ c[1] }}</div>
      </div>

      <h2>{{ category ? `${labels.gifts} — ${category}` : labels.allGifts }}</h2>
      <GiftCard v-for="gift in filteredGifts" :key="gift.id" :gift="gift" />

      <h2>{{ labels.favorites }}</h2>
      <div class="hs" v-if="favs.length">
        <GiftCard v-for="i in favs" :key="i" :gift="GIFTS[i]" mini />
      </div>
      <div v-else class="empty">Touchez ♥ sur un cadeau pour le retrouver ici.</div>

      <h2>{{ labels.history }}</h2>
      <ion-list inset v-if="history.length">
        <ion-item v-for="(h, i) in history.slice(0, 2)" :key="i"><ion-label>{{ h.q }}<p>{{ h.n }} cadeaux proposés</p></ion-label></ion-item>
      </ion-list>
      <ion-button expand="block" fill="outline" color="dark" router-link="/tabs/history">Voir tout l’historique</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonButton, IonIcon, IonList, IonItem, IonLabel } from '@ionic/vue';
import { search } from 'ionicons/icons';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/firebase';
import { useRouter } from 'vue-router';
import GiftCard from '@/components/GiftCard.vue';
import { GIFTS, CATEGORIES } from '@/data/gifts';
import { favs, history, resetSearch } from '@/stores/search';
import { getLanguage, messages, type Language } from '@/i18n';

const router = useRouter();
const displayName = ref('Utilisateur');
const category = ref('');
const filteredGifts = computed(() => category.value ? GIFTS.filter((gift) => gift.category === category.value) : GIFTS);
const language = ref<Language>(getLanguage());
const labels = computed(() => messages[language.value]);
const greeting = computed(() => language.value === 'mg' ? 'Tongasoa' : language.value === 'en' ? 'Hello' : 'Bonjour');

onAuthStateChanged(auth, (user) => { displayName.value = user?.displayName || 'Utilisateur'; });
const start = () => { resetSearch(); router.push('/who'); };

window.addEventListener('giftfinder-language-change', (event) => {
  language.value = (event as CustomEvent<Language>).detail;
});
</script>

<style scoped>
.find { --border-radius: 20px; margin-top: 18px; font-size: 20px; height: 64px; }
.cat { flex: 0 0 84px; padding: 14px 6px; border-radius: 16px; background: var(--ion-card-background, #fff); text-align: center; font-size: 13px; font-weight: 600; cursor: pointer; }
.cat b { display: block; font-size: 28px; }
.cat.active { outline: 2px solid var(--ion-color-primary); background: var(--soft); }
</style>
