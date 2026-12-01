<template>
  <ion-page>
    <StepHeader :step="3" />
    <ion-content class="ion-padding">
      <h1>Quel est votre budget&nbsp;?</h1>
      <p class="sub">Étape 3 sur 4</p>

      <ion-input v-model="custom" type="number" inputmode="numeric" label="Montant maximum (Ar)" label-placement="floating" fill="outline" placeholder="Ex. 50000" @ionInput="onCustom" />

      <div class="sep">ou choisir un intervalle</div>

      <div class="chips">
        <ion-chip v-for="b in BUDGETS" :key="b[1]" :color="search.bud === b[1] ? 'primary' : undefined" :outline="search.bud !== b[1]" @click="pick(b[1])">
          {{ b[0] }}
        </ion-chip>
      </div>

      <ion-button expand="block" size="large" class="next" router-link="/interests">Continuer</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { IonPage, IonContent, IonButton, IonInput, IonChip } from '@ionic/vue';
import StepHeader from '@/components/StepHeader.vue';
import { BUDGETS } from '@/data/gifts';
import { search } from '@/stores/search';

const custom = ref('');
const pick = (v: number) => { search.bud = v; custom.value = ''; };
const onCustom = () => { search.bud = Number(custom.value) || null; };
</script>

<style scoped>
.sep { color: var(--ion-color-medium); margin: 18px 0; font-size: 14px; text-align: center; }
.chips { display: flex; flex-wrap: wrap; }
.next { margin-top: 26px; }
</style>
