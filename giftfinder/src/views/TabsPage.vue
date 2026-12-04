<template>
  <ion-app>
    <ion-menu side="start" menu-id="main-menu" content-id="main-content">
      <ion-header>
        <ion-toolbar><ion-title>Mon compte</ion-title></ion-toolbar>
      </ion-header>
      <ion-content>
        <ion-list>
          <ion-item button @click="openProfile">
            <ion-avatar slot="start"><ion-icon :icon="personCircle" /></ion-avatar>
            <ion-label><h2>{{ displayName }}</h2><p>{{ email }}</p></ion-label>
          </ion-item>
          <ion-item button router-link="/tabs/history"><ion-icon slot="start" :icon="time" /><ion-label>Mes historiques</ion-label></ion-item>
          <ion-item button router-link="/favorites"><ion-icon slot="start" :icon="heart" /><ion-label>Mes favoris</ion-label></ion-item>
          <ion-item>
            <ion-icon slot="start" :icon="languageIcon" /><ion-label>Langue</ion-label>
            <ion-select slot="end" v-model="language" interface="popover" aria-label="Langue">
              <ion-select-option value="fr">Français</ion-select-option>
              <ion-select-option value="mg">Malagasy</ion-select-option>
              <ion-select-option value="en">English</ion-select-option>
            </ion-select>
          </ion-item>
          <ion-item><ion-icon slot="start" :icon="moon" /><ion-label>Mode sombre</ion-label><ion-toggle slot="end" :checked="darkMode" @ionChange="toggleTheme" /></ion-item>
          <ion-item button @click="openSettings"><ion-icon slot="start" :icon="settings" /><ion-label>Paramètres</ion-label></ion-item>
          <ion-item button color="danger" @click="logout"><ion-icon slot="start" :icon="logOut" /><ion-label>Déconnexion</ion-label></ion-item>
        </ion-list>
      </ion-content>
    </ion-menu>

    <ion-page id="main-content">
      <ion-tabs>
        <ion-router-outlet />
        <ion-tab-bar slot="bottom">
          <ion-tab-button tab="home" href="/tabs/home"><ion-icon :icon="home" /><ion-label>Accueil</ion-label></ion-tab-button>
          <ion-tab-button tab="random" href="/tabs/random"><ion-icon :icon="dice" /><ion-label>Hasard</ion-label></ion-tab-button>
          <ion-tab-button tab="history" href="/tabs/history"><ion-icon :icon="time" /><ion-label>Historique</ion-label></ion-tab-button>
        </ion-tab-bar>
      </ion-tabs>
    </ion-page>
  </ion-app>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { IonApp, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonAvatar, IonIcon, IonLabel, IonSelect, IonSelectOption, IonToggle, IonPage, IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, alertController } from '@ionic/vue';
import { personCircle, time, heart, language as languageIcon, moon, settings, logOut, home, dice } from 'ionicons/icons';
import { onAuthStateChanged, signOut, updateProfile } from 'firebase/auth';
import { auth } from '@/firebase';
import { getLanguage, setLanguage } from '@/i18n';

const router = useRouter();
const displayName = ref('Utilisateur');
const email = ref('');
const language = ref(getLanguage());
const darkMode = ref(document.body.classList.contains('dark'));

onAuthStateChanged(auth, (user) => {
  displayName.value = user?.displayName || 'Utilisateur';
  email.value = user?.email || '';
});

watch(language, (newLanguage) => {
  setLanguage(newLanguage);
});

const toggleTheme = (event: CustomEvent) => {
  darkMode.value = event.detail.checked;
  document.body.classList.toggle('dark', darkMode.value);
  localStorage.setItem('giftfinder-theme', darkMode.value ? 'dark' : 'light');
};

const openProfile = async () => {
  const alert = await alertController.create({
    header: 'Modifier le profil',
    inputs: [{ name: 'name', type: 'text', value: displayName.value, placeholder: 'Votre nom' }],
    buttons: [{ text: 'Annuler', role: 'cancel' }, { text: 'Enregistrer', handler: async (data: Record<string, unknown>) => {
      const name = String(data.name || '').trim();
      if (name && auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName: name });
        displayName.value = name;
      }
    } }],
  });
  await alert.present();
};

const openSettings = async () => {
  const alert = await alertController.create({ header: 'Paramètres', message: 'Mode sombre et langue disponibles dans le menu.', buttons: ['OK'] });
  await alert.present();
};

const logout = async () => {
  await signOut(auth);
  await router.replace('/login');
};
</script>

<style>
/* Ajoutez ici vos styles globaux */
</style>
