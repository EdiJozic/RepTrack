import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';
const router=createRouter({
 history:createWebHistory(),
 routes:[
  {path:'/auth',name:'Auth',component:()=>import('../views/AuthView.vue')},
  {path:'/',name:'Home',component:()=>import('../views/HomeView.vue'),meta:{auth:true}},
  {path:'/workout',name:'Workout',component:()=>import('../views/WorkoutView.vue'),meta:{auth:true}},
  {path:'/history',name:'History',component:()=>import('../views/HistoryView.vue'),meta:{auth:true}},
  {path:'/progress',name:'Progress',component:()=>import('../views/ProgressView.vue'),meta:{auth:true}},
  {path:'/profile',name:'Profile',component:()=>import('../views/ProfileView.vue'),meta:{auth:true}}
 ]
});
router.beforeEach((to)=>{const auth=useAuthStore();if(to.meta.auth&&!auth.token)return '/auth';if(to.path==='/'&&to.meta.auth&&!auth.token)return '/auth';if(to.path==='/.')return '/';if(to.path==='/'&&auth.token)return true;if(to.path=== '/auth'&&auth.token)return '/';});
export default router;
