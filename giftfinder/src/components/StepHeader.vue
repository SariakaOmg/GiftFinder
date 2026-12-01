<template>
  <ion-header class="ion-no-border">
    <ion-toolbar>
      <ion-buttons slot="start"><ion-back-button default-href="/tabs/home" /></ion-buttons>
      <ion-progress-bar :value="step / 4" />
    </ion-toolbar>
  </ion-header>
</template>

<script setup lang="ts">
import { IonHeader, IonToolbar, IonButtons, IonBackButton, IonProgressBar } from '@ionic/vue';
defineProps<{ step: number }>();
</script>
