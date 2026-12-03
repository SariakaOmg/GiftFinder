import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import TabsPage from '@/views/TabsPage.vue';

const routes: Array<RouteRecordRaw> = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: () => import('@/views/LoginPage.vue') },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      { path: '', redirect: '/tabs/home' },
      { path: 'home', component: () => import('@/views/HomePage.vue') },
      { path: 'random', component: () => import('@/views/RandomPage.vue') },
      { path: 'history', component: () => import('@/views/HistoryPage.vue') },
    ],
  },
  { path: '/who', component: () => import('@/views/WhoPage.vue') },
  { path: '/occasion', component: () => import('@/views/OccasionPage.vue') },
  { path: '/budget', component: () => import('@/views/BudgetPage.vue') },
  { path: '/interests', component: () => import('@/views/InterestsPage.vue') },
  { path: '/results', component: () => import('@/views/ResultsPage.vue') },
  { path: '/gift/:id', component: () => import('@/views/GiftDetailPage.vue') },
  { path: '/favorites', component: () => import('@/views/FavoritesPage.vue') },
];

const router = createRouter({ history: createWebHistory(import.meta.env.BASE_URL), routes });

router.beforeEach(async (to) => {
  if (to.path === '/login') return true;
  const { auth } = await import('@/firebase');
  const { onAuthStateChanged } = await import('firebase/auth');
  const user = await new Promise((resolve) => {
    let unsubscribe = () => {};
    unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      unsubscribe();
      resolve(currentUser);
    });
  });
  if (!user) return '/login';
  return true;
});

export default router;
