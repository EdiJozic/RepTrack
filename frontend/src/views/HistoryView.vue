<script setup>
import {ref,onMounted} from 'vue';
import {Search,Dumbbell,Trash2} from 'lucide-vue-next';
import {api} from '../services/api';
const workouts=ref([]),search=ref('');
onMounted(async()=>{const {data}=await api.get('/workouts');workouts.value=data});
async function remove(w){if(confirm('Delete this workout?')){await api.delete(`/workouts/${w.id}`);workouts.value=workouts.value.filter(x=>x.id!==w.id)}}
</script>
<template>
<h1 class="page-title">History</h1>
<div class="search-box"><Search :size="18"/><input v-model="search" placeholder="Search workouts"/></div>
<div v-for="w in workouts.filter(x=>x.name.toLowerCase().includes(search.toLowerCase()))" :key="w.id" class="card history-card">
 <div class="history-top"><span class="activity-icon"><Dumbbell :size="18"/></span><div><h3>{{w.name}}</h3><p class="muted">{{new Date(w.started_at).toLocaleDateString()}} · {{Math.floor(w.duration_seconds/60)}} min</p></div><button class="icon-btn" @click="remove(w)"><Trash2 :size="17"/></button></div>
 <div class="history-stats"><span><strong>{{w.exercise_count}}</strong><small>Exercises</small></span><span><strong>{{w.set_count}}</strong><small>Sets</small></span><span><strong>{{Number(w.total_volume||0).toLocaleString()}}</strong><small>kg volume</small></span></div>
</div>
<div v-if="!workouts.length" class="card empty-card"><Dumbbell :size="32"/><strong>No workout history</strong></div>
</template>
