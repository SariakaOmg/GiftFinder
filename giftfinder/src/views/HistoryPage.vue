<template>
  <ion-page>
    <ion-content class="ion-padding">
      <h1>Historique</h1>
      <p class="sub">Vos dernières recherches</p>
      <ion-list inset>
        <ion-item v-for="(h, i) in history" :key="i" button detail router-link="/results">
          <ion-icon slot="start" :icon="time" />
          <ion-label>{{ h.q }}<p>{{ h.n }} cadeaux proposés</p></ion-label>
        </ion-item>
      </ion-list>
      <div v-if="!history.length" class="empty">Aucune recherche pour le moment.</div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonList, IonItem, IonIcon, IonLabel } from '@ionic/vue';
import { time } from 'ionicons/icons';
import { history } from '@/stores/search';
</script>
