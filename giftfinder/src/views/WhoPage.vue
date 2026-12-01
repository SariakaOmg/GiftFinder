<template>
  <ion-page>
    <StepHeader :step="1" />
    <ion-content class="ion-padding">
      <h1>Pour qui est ce cadeau&nbsp;?</h1>
      <p class="sub">Étape 1 sur 4</p>
      <OptionGrid :options="RECIPIENTS" v-model="search.who" />
      <ion-button expand="block" size="large" class="next" router-link="/occasion">Continuer</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton } from '@ionic/vue';
import StepHeader from '@/components/StepHeader.vue';
import OptionGrid from '@/components/OptionGrid.vue';
import { RECIPIENTS } from '@/data/gifts';
import { search } from '@/stores/search';
</script>

<style scoped>.next { margin-top: 22px; }</style>
