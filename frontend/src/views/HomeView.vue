<script setup>
import {ref,onMounted} from 'vue';
import {useRouter} from 'vue-router';
import {Dumbbell,CalendarDays,Trophy,Scale,Flame,Plus,ChevronRight} from 'lucide-vue-next';
import {api} from '../services/api';
import {useAuthStore} from '../stores/auth';
const router=useRouter(),auth=useAuthStore();
const workouts=ref([]),progress=ref({summary:{workouts:0,total_volume:0}},records=[]),weight=ref('--');
onMounted(async()=>{try{const [w,p,m]=await Promise.all([api.get('/workouts'),api.get('/progress'),api.get('/measurements')]);workouts.value=w.data;progress.value=p.data;weight.value=m.data[0]?.weight_kg||'--';}catch(e){}});
</script>
<template>
<header class="home-header"><div><p class="muted">TODAY</p><h1 class="page-title">Welcome back, {{auth.user?.name||'Athlete'}}</h1></div><button class="avatar" @click="router.push('/profile')">{{(auth.user?.name||'A')[0]}}</button></header>
<button class="start-card" @click="router.push('/workout')"><span><small>READY TO TRAIN?</small><strong>Start Workout</strong></span><span class="start-icon"><Plus :size="28"/></span></button>
<div class="metric-grid">
 <div class="card metric-card"><span class="icon-box"><Scale :size="18"/></span><div><p class="label">Body weight</p><strong>{{weight}} <small>kg</small></strong></div></div>
 <div class="card metric-card"><span class="icon-box"><CalendarDays :size="18"/></span><div><p class="label">Workouts</p><strong>{{progress.summary.workouts||0}}</strong></div></div>
 <div class="card metric-card"><span class="icon-box"><Trophy :size="18"/></span><div><p class="label">Total volume</p><strong>{{Number(progress.summary.total_volume||0).toLocaleString()}} <small>kg</small></strong></div></div>
 <div class="card metric-card"><span class="icon-box"><Flame :size="18"/></span><div><p class="label">Training streak</p><strong>3 <small>days</small></strong></div></div>
</div>
<div class="section-head"><h2>Recent activity</h2><button class="text-btn" @click="router.push('/history')">See all <ChevronRight :size="16"/></button></div>
<div v-if="workouts.length" class="card"><button v-for="w in workouts.slice(0,4)" :key="w.id" class="activity-row" @click="router.push('/history')"><span class="activity-icon"><Dumbbell :size="18"/></span><span><strong>{{w.name}}</strong><small>{{new Date(w.started_at).toLocaleDateString()}} · {{w.exercise_count}} exercises</small></span><strong>{{Number(w.total_volume||0).toLocaleString()}} kg</strong></button></div>
<div v-else class="card empty-card"><Dumbbell :size="32"/><strong>No workouts yet</strong><p class="muted">Start your first workout to build momentum.</p></div>
</template>
