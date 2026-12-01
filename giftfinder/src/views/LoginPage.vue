<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div class="logo">🎁</div>
      <h1>Trouvez le cadeau parfait</h1>
      <p class="sub">Connectez-vous pour enregistrer vos favoris et votre historique.</p>

      <ion-segment v-model="mode">
        <ion-segment-button value="in"><ion-label>Connexion</ion-label></ion-segment-button>
        <ion-segment-button value="up"><ion-label>Inscription</ion-label></ion-segment-button>
      </ion-segment>

      <div class="form">
        <ion-input v-if="mode === 'up'" v-model="name" label="Nom" label-placement="floating" fill="outline" autocomplete="name" />
        <ion-input v-model="email" type="email" label="Email" label-placement="floating" fill="outline" autocomplete="email" />
        <ion-input v-model="password" type="password" label="Mot de passe" label-placement="floating" fill="outline">
          <ion-input-password-toggle slot="end" />
        </ion-input>
      </div>

      <ion-button expand="block" size="large" @click="submit">
        {{ mode === 'up' ? 'Créer mon compte' : 'Se connecter' }}
      </ion-button>

      <div class="sep">ou</div>

      <ion-button expand="block" size="large" fill="outline" color="dark" @click="google">
        <ion-icon slot="start" :icon="logoGoogle" /> Continuer avec Google
      </ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonSegment, IonSegmentButton, IonLabel, IonInput, IonInputPasswordToggle, IonButton, IonIcon } from '@ionic/vue';
import { logoGoogle } from 'ionicons/icons';

const router = useRouter();
const mode = ref<'in' | 'up'>('in');
const name = ref('');
const email = ref('');
const password = ref('');

// TODO Firebase : signInWithEmailAndPassword / createUserWithEmailAndPassword (auth, email, password)
const submit = () => router.replace('/tabs/home');
// TODO Firebase : signInWithPopup(auth, googleProvider)
const google = () => router.replace('/tabs/home');
</script>

<style scoped>
.logo { font-size: 54px; margin-top: 20px; }
.form { display: flex; flex-direction: column; gap: 14px; margin: 22px 0; }
.sep { display: flex; align-items: center; gap: 12px; color: var(--ion-color-medium); margin: 18px 0; font-size: 14px; }
.sep::before, .sep::after { content: ''; flex: 1; height: 1px; background: var(--ion-color-light-shade, #ddd); }
</style>
