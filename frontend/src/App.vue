<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { Home, Dumbbell, History, ChartNoAxesCombined, UserRound } from 'lucide-vue-next';
const route = useRoute();
const hideShell = computed(() => route.name === 'Auth');
const nav = [
  { name:'Home', label:'Home', icon:Home, path:'/' },
  { name:'Workout', label:'Workout', icon:Dumbbell, path:'/workout' },
  { name:'History', label:'History', icon:History, path:'/history' },
  { name:'Progress', label:'Progress', icon:ChartNoAxesCombined, path:'/progress' },
  { name:'Profile', label:'Profile', icon:UserRound, path:'/profile' }
];
</script>

<template>
  <div v-if="hideShell" class="auth-shell"><RouterView /></div>
  <div v-else class="app-shell">
    <aside class="sidebar">
      <RouterLink to="/" class="brand"><span class="brand-mark"><Dumbbell :size="22" /></span><span>REPTRACK</span></RouterLink>
      <nav><RouterLink v-for="item in nav" :key="item.name" :to="item.path" :class="{active:route.name===item.name}">
        <component :is="item.icon" :size="20" /><span>{{item.label}}</span>
      </RouterLink></nav>
    </aside>
    <main class="main-content"><RouterView /></main>
    <nav class="bottom-nav"><RouterLink v-for="item in nav" :key="item.name" :to="item.path" :class="{active:route.name===item.name}">
      <component :is="item.icon" :size="21" /><span>{{item.label}}</span>
    </RouterLink></nav>
  </div>
</template>
