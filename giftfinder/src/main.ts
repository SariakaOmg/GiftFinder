import { createApp } from 'vue';
import { IonicVue } from '@ionic/vue';
import App from './App.vue';
import router from './router';

import '@ionic/vue/css/core.css';
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/palettes/dark.system.css';
import './theme/variables.css';

const app = createApp(App).use(IonicVue).use(router);

if (localStorage.getItem('giftfinder-theme') === 'dark') {
  document.body.classList.add('dark');
}

router.isReady().then(() => app.mount('#app'));
