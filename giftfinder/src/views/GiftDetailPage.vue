<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/tabs/home" /></ion-buttons>
        <ion-buttons slot="end">
          <ion-button @click="toggleFav(gift.id)">
            <ion-icon slot="icon-only" :icon="isFav ? heart : heartOutline" color="primary" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="hero" :style="bg" :class="`a${angle}`">{{ gift.emoji }}</div>

      <div class="angles">
        <button v-for="(n, k) in ['Face', 'Côté', 'Détail']" :key="k" :aria-label="n" :class="{ on: angle === k }" :style="bg" @click="angle = k">
          {{ gift.emoji }}
        </button>
      </div>

      <h1>{{ gift.name }}</h1>
      <div class="meta">
        <span class="price">{{ fmt(gift.price) }}</span>
        <span class="star">{{ stars(gift.rating) }}</span>
        <small>{{ gift.rating }}/5</small>
      </div>
      <p class="sub">{{ gift.description }}</p>

      <h2>Votre note</h2>
      <div class="rate">
        <ion-icon v-for="n in 5" :key="n" :icon="n <= (ratings[gift.id] || 0) ? star : starOutline" class="star" @click="rate(n)" />
      </div>

      <h2>Commentaires</h2>
      <div v-for="comment in comments" :key="comment.id || comment.text" class="cm">
        <b>{{ comment.userName }}</b>
        <p>{{ comment.text }}</p>
      </div>
      <div v-if="!comments.length" class="empty">Soyez le premier à donner votre avis.</div>

      <div class="row">
        <ion-input v-model="draft" fill="outline" placeholder="Écrire un commentaire" />
        <ion-button @click="send">Publier</ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonButton, IonIcon, IonContent, IonInput } from '@ionic/vue';
import { heart, heartOutline, star, starOutline } from 'ionicons/icons';
import { GIFTS, fmt, stars } from '@/data/gifts';
import { favs, ratings, toggleFav } from '@/stores/search';
import { addComment, getComments, getGiftRating, setGiftRating } from '@/services/firestore';

const route = useRoute();
const gift = computed(() => GIFTS[Number(route.params.id)]);
const isFav = computed(() => favs.value.includes(gift.value.id));
const bg = computed(() => ({ background: `linear-gradient(145deg, ${gift.value.color}33, ${gift.value.color}99)` }));
const angle = ref(0);
const draft = ref('');

const comments = ref<{ id?: string; text: string; userName: string }[]>([]);

const loadGiftData = async () => {
  if (!gift.value) return;
  comments.value = await getComments(gift.value.id);
  ratings[gift.value.id] = await getGiftRating(gift.value.id);
};

watch(() => route.params.id, loadGiftData);
onMounted(loadGiftData);

const rate = (value: number) => {
  ratings[gift.value.id] = value;
  void setGiftRating(gift.value.id, value);
};

const send = async () => {
  const text = draft.value.trim();
  if (!text) return;
  await addComment(gift.value.id, text);
  draft.value = '';
  await loadGiftData();
};
</script>

<style scoped>
.hero { height: 240px; border-radius: 24px; display: grid; place-items: center; font-size: 110px; transition: transform .3s; }
.hero.a1 { transform: rotate(-8deg) scale(.95); }
.hero.a2 { transform: scale(1.25); }
.angles { display: flex; gap: 8px; margin: 10px 0 18px; }
.angles button { flex: 1; height: 64px; border-radius: 12px; font-size: 28px; border: 2px solid transparent; }
.angles .on { border-color: var(--ion-color-primary); }
.meta { display: flex; gap: 10px; align-items: center; }
.price { font-weight: 800; font-size: 22px; color: var(--ion-color-primary); }
.rate ion-icon { font-size: 32px; }
.cm { padding: 12px; background: var(--ion-card-background, #fff); border-radius: 14px; margin-bottom: 8px; }
.row { display: flex; gap: 8px; align-items: center; margin-top: 10px; }
@media (prefers-reduced-motion: reduce) { .hero { transition: none; } }
</style>
