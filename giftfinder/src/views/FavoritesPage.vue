<template>
  <ion-page>
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start"><ion-back-button default-href="/tabs/home" /></ion-buttons>
        <ion-title>Mes favoris</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <GiftCard v-for="id in favs" :key="id" :gift="GIFTS[id]" />
      <div v-if="!favs.length" class="empty">Touchez le cœur d’un cadeau pour l’ajouter ici.</div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonButtons, IonBackButton, IonTitle, IonContent } from '@ionic/vue';
import GiftCard from '@/components/GiftCard.vue';
import { GIFTS } from '@/data/gifts';
import { favs } from '@/stores/search';
</script>
