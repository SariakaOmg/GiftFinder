<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/tabs/home" /></ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <h1>Nos recommandations</h1>
      <p class="sub">{{ results.length }} idées, de la plus proche de votre recherche à la moins proche.</p>
      <GiftCard v-for="g in results" :key="g.id" :gift="g" :match="g.match" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonContent } from '@ionic/vue';
import GiftCard from '@/components/GiftCard.vue';
import { results } from '@/stores/search';
</script>
