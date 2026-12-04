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

      <ion-text v-if="error" color="danger"><p>{{ error }}</p></ion-text>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { IonPage, IonContent, IonSegment, IonSegmentButton, IonLabel, IonInput, IonInputPasswordToggle, IonButton, IonIcon, IonText, alertController } from '@ionic/vue';
import { logoGoogle } from 'ionicons/icons';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  updateProfile,
} from 'firebase/auth';
import { Capacitor } from '@capacitor/core';
import { t } from '@/i18n';
import { auth, googleProvider } from '@/firebase';
import { createUserDocument, seedGiftCollections } from '@/services/firestore';

const router = useRouter();
const mode = ref<'in' | 'up'>('in');
const name = ref('');
const email = ref('');
const password = ref('');
const error = ref('');

const firebaseErrorMessage = (e: unknown) => {
  const code = e instanceof Error && 'code' in e ? String((e as Error & { code: string }).code) : '';
  if (code.includes('network-request-failed')) return t('networkError');
  if (code.includes('email-already-in-use')) return 'Cette adresse email est déjà utilisée.';
  if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('invalid-login')) return 'Email ou mot de passe incorrect.';
  if (code.includes('weak-password')) return 'Le mot de passe doit contenir au moins 6 caractères.';
  if (code.includes('invalid-email')) return 'Adresse email invalide.';
  if (code.includes('popup-blocked') || code.includes('popup-closed')) return 'La fenêtre Google a été fermée. Réessayez.';
  if (code.includes('unauthorized-domain')) return 'Ce domaine n’est pas autorisé dans Firebase.';
  return t('loginError');
};

const submit = async () => {
  error.value = '';
  if (!email.value || !password.value || (mode.value === 'up' && !name.value.trim())) {
    error.value = 'Veuillez remplir tous les champs.';
    return;
  }

  try {
    if (mode.value === 'up') {
      const credential = await createUserWithEmailAndPassword(auth, email.value.trim(), password.value);
      await updateProfile(credential.user, { displayName: name.value.trim() });
      void createUserDocument(credential.user, name.value.trim()).catch((firestoreError) => {
        console.warn('Utilisateur créé, mais Firestore est indisponible :', firestoreError);
      });
      void seedGiftCollections().catch((firestoreError) => {
        console.warn('Utilisateur créé, mais les cadeaux Firestore sont indisponibles :', firestoreError);
      });
    } else {
      const credential = await signInWithEmailAndPassword(auth, email.value.trim(), password.value);
      void createUserDocument(credential.user).catch((firestoreError) => {
        console.warn('Connexion réussie, mais Firestore est indisponible :', firestoreError);
      });
      void seedGiftCollections().catch((firestoreError) => {
        console.warn('Connexion réussie, mais les cadeaux Firestore sont indisponibles :', firestoreError);
      });
    }
    await router.replace('/tabs/home');
  } catch (e) {
    error.value = firebaseErrorMessage(e);
  }
};

const finishGoogleLogin = async (credential: Awaited<ReturnType<typeof signInWithPopup>>) => {
  let googleName = credential.user.displayName || '';
  if (!googleName) googleName = 'Utilisateur';
  await updateProfile(credential.user, { displayName: googleName });
  void createUserDocument(credential.user, googleName).catch((firestoreError) => {
    console.warn('Connexion Google réussie, mais Firestore est indisponible :', firestoreError);
  });
  void seedGiftCollections().catch((firestoreError) => {
    console.warn('Connexion Google réussie, mais les cadeaux Firestore sont indisponibles :', firestoreError);
  });
  await router.replace('/tabs/home');
};

const google = async () => {
  error.value = '';
  try {
    if (Capacitor.isNativePlatform()) {
      await signInWithRedirect(auth, googleProvider);
      return;
    }
    const credential = await signInWithPopup(auth, googleProvider);
    await finishGoogleLogin(credential);
  } catch (e) {
    error.value = firebaseErrorMessage(e);
  }
};

void getRedirectResult(auth).then((credential) => {
  if (credential) void finishGoogleLogin(credential);
}).catch((e) => {
  error.value = firebaseErrorMessage(e);
});
</script>

<style scoped>
.logo { font-size: 54px; margin-top: 20px; }
.form { display: flex; flex-direction: column; gap: 14px; margin: 22px 0; }
.sep { display: flex; align-items: center; gap: 12px; color: var(--ion-color-medium); margin: 18px 0; font-size: 14px; }
.sep::before, .sep::after { content: ''; flex: 1; height: 1px; background: var(--ion-color-light-shade, #ddd); }
</style>
