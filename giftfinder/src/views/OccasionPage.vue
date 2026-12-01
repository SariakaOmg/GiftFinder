<template>
  <ion-page>
    <StepHeader :step="2" />
    <ion-content class="ion-padding">
      <h1>Pour quelle occasion&nbsp;?</h1>
      <p class="sub">Étape 2 sur 4</p>
      <OptionGrid :options="OCCASIONS" v-model="search.occ" />
      <ion-button expand="block" size="large" class="next" router-link="/budget">Continuer</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton } from '@ionic/vue';
import StepHeader from '@/components/StepHeader.vue';
import OptionGrid from '@/components/OptionGrid.vue';
import { OCCASIONS } from '@/data/gifts';
import { search } from '@/stores/search';
</script>

<style scoped>.next { margin-top: 22px; }</style>
