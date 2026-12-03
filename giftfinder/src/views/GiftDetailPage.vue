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
      <div class="hero" :style="bg" :class="`a${angle}`">
        <img v-if="gift.photos?.[angle] || gift.photo" :src="gift.photos?.[angle] || gift.photo" :alt="gift.name" />
        <span v-else>{{ gift.emoji }}</span>
      </div>

      <div class="angles">
        <button v-for="(n, k) in ['Face', 'Côté', 'Détail']" :key="k" :aria-label="n" :class="{ on: angle === k }" :style="bg" @click="angle = k">
          {{ gift.emoji }}
        </button>
      </div>

      <h1>{{ gift.name }}</h1>
      <div class="meta">
        <span class="price">{{ fmt(gift.price) }}</span>
        <span class="star">{{ stars(averageRating) }}</span>
        <small>{{ averageRating.toFixed(1) }}/5 ({{ ratingCount }} avis)</small>
      </div>
      <p class="sub">{{ gift.description }}</p>

      <h2>Votre note</h2>
      <div class="rate">
        <ion-icon v-for="n in 5" :key="n" :icon="n <= (ratings[gift.id] || 0) ? star : starOutline" class="star" @click="rate(n)" />
      </div>

      <h2>Commentaires</h2>
      <div v-for="comment in comments" :key="comment.id || comment.text" class="cm">
        <div class="comment-head">
          <b>{{ comment.userName }}</b>
          <span v-if="comment.rating" class="comment-rating">{{ stars(comment.rating) }}</span>
        </div>
        <p>{{ comment.text }}</p>
      </div>
      <div v-if="!comments.length" class="empty">Soyez le premier à donner votre avis.</div>
      <ion-text v-if="commentError" color="danger"><p>{{ commentError }}</p></ion-text>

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
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonButton, IonIcon, IonContent, IonInput, IonText } from '@ionic/vue';
import { heart, heartOutline, star, starOutline } from 'ionicons/icons';
import { GIFTS, fmt, stars } from '@/data/gifts';
import { favs, ratings, toggleFav } from '@/stores/search';
import { addComment, getComments, getGiftRating, getGiftAverageRating, setGiftRating } from '@/services/firestore';

const route = useRoute();
const gift = computed(() => GIFTS[Number(route.params.id)]);
const isFav = computed(() => favs.value.includes(gift.value.id));
const bg = computed(() => ({ background: `linear-gradient(145deg, ${gift.value.color}33, ${gift.value.color}99)` }));
const angle = ref(0);
const draft = ref('');
const commentError = ref('');

const comments = ref<{ id?: string; text: string; userName: string; rating?: number }[]>([]);
const averageRating = ref(gift.value?.rating || 0);
const ratingCount = ref(0);

const loadGiftData = async () => {
  if (!gift.value) return;
  try {
    commentError.value = '';
    comments.value = await getComments(gift.value.id);
    ratings[gift.value.id] = await getGiftRating(gift.value.id);
    const ratingResult = await getGiftAverageRating(gift.value.id);
    averageRating.value = ratingResult.count ? ratingResult.average : gift.value.rating;
    ratingCount.value = ratingResult.count;
  } catch (e) {
    commentError.value = `Erreur lors du chargement : ${e instanceof Error ? e.message : 'Firebase a refusé la requête.'}`;
  }
};

watch(() => route.params.id, loadGiftData);
onMounted(loadGiftData);

const rate = async (value: number) => {
  ratings[gift.value.id] = value;
  try {
    await setGiftRating(gift.value.id, value);
    await loadGiftData();
  } catch (e) {
    commentError.value = `Erreur lors de l'ajout de la note : ${e instanceof Error ? e.message : 'Firebase a refusé la requête.'}`;
  }
};

const send = async () => {
  const text = draft.value.trim();
  if (!text) return;
  try {
    commentError.value = '';
    await addComment(gift.value.id, text, ratings[gift.value.id] || 0);
    draft.value = '';
    await loadGiftData();
  } catch (e) {
    commentError.value = `Erreur lors de l'ajout du commentaire : ${e instanceof Error ? e.message : 'Firebase a refusé la requête.'}`;
  }
};
</script>

<style scoped>
.hero { height: 240px; border-radius: 24px; display: grid; place-items: center; font-size: 110px; transition: transform .3s; }
.hero img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }
.hero.a1 { transform: rotate(-8deg) scale(.95); }
.hero.a2 { transform: scale(1.25); }
.angles { display: flex; gap: 8px; margin: 10px 0 18px; }
.angles button { flex: 1; height: 64px; border-radius: 12px; font-size: 28px; border: 2px solid transparent; }
.angles .on { border-color: var(--ion-color-primary); }
.meta { display: flex; gap: 10px; align-items: center; }
.price { font-weight: 800; font-size: 22px; color: var(--ion-color-primary); }
.rate ion-icon { font-size: 32px; }
.cm { padding: 12px; background: var(--ion-card-background, #fff); border-radius: 14px; margin-bottom: 8px; }
.comment-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.comment-rating { color: var(--ion-color-warning, #ffb800); }
.row { display: flex; gap: 8px; align-items: center; margin-top: 10px; }
@media (prefers-reduced-motion: reduce) { .hero { transition: none; } }
</style>
