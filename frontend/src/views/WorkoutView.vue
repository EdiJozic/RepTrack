<script setup>
import {ref,onMounted,onUnmounted,computed} from 'vue';
import {Play,Plus,Check,Pause,ChevronLeft,Dumbbell} from 'lucide-vue-next';
import {api} from '../services/api';
const exercises=ref([]),active=ref(false),name=ref('Empty Workout'),selected=ref([]),duration=ref(0),timerPreset=ref(90),seconds=ref(90),timerRunning=ref(false);
let durationInterval,timerInterval;
onMounted(async()=>{try{const {data}=await api.get('/exercises');exercises.value=data;}catch(e){}});
onUnmounted(()=>{clearInterval(durationInterval);clearInterval(timerInterval)});
function start(){active.value=true;duration.value=0;durationInterval=setInterval(()=>duration.value++,1000);}
function addExercise(ex){selected.value.push({exercise_id:ex.id,exercise_name:ex.name,notes:'',sets:[{set_number:1,weight_kg:'',reps:'',completed:false}]});}
function addSet(e){e.sets.push({set_number:e.sets.length+1,weight_kg:'',reps:'',completed:false});}
async function finish(){if(!selected.value.length)return;await api.post('/workouts',{name:name.value,started_at:new Date(Date.now()-duration.value*1000),finished_at:new Date(),duration_seconds:duration.value,exercises:selected.value});active.value=false;selected.value=[];clearInterval(durationInterval);}
function toggleSet(s){s.completed=!s.completed;if(s.completed) startTimer();}
function startTimer(){seconds.value=timerPreset.value;timerRunning.value=true;clearInterval(timerInterval);timerInterval=setInterval(()=>{if(seconds.value>0)seconds.value--;else{timerRunning.value=false;clearInterval(timerInterval);}},1000);}
const formatted=computed(()=>`${String(Math.floor(duration.value/60)).padStart(2,'0')}:${String(duration.value%60).padStart(2,'0')}`);
</script>
<template>
<div v-if="!active">
 <h1 class="page-title">Workout</h1>
 <button class="start-card" @click="start"><span><small>TRAINING</small><strong>Start empty workout</strong></span><span class="start-icon"><Play :size="25"/></span></button>
 <div class="section-head"><h2>Workout routines</h2></div>
 <div class="card empty-card"><Dumbbell :size="32"/><strong>No routines yet</strong><p class="muted">Create routines from the exercise library.</p></div>
</div>
<div v-else class="active-workout">
 <header class="active-head"><button class="icon-btn" @click="active=false"><ChevronLeft :size="22"/></button><div><small>ACTIVE WORKOUT</small><strong>{{formatted}}</strong></div><button class="btn btn-primary" @click="finish">Finish</button></header>
 <div class="rest-card card"><div><small>REST TIMER</small><strong>{{String(Math.floor(seconds/60)).padStart(2,'0')}}:{{String(seconds%60).padStart(2,'0')}}</strong></div><div class="rest-controls"><button v-for="t in [60,90,120,180]" :key="t" :class="{selected:timerPreset===t}" @click="timerPreset=t">{{t/60*60>=60?Math.round(t/60)+'m':t+'s'}}</button></div><button class="timer-main" @click="timerRunning?timerRunning=false:startTimer()"><Pause v-if="timerRunning" :size="18"/><Play v-else :size="18"/></button></div>
 <article v-for="(exercise,ei) in selected" :key="ei" class="exercise-card card"><div class="exercise-title"><div><small>EXERCISE {{ei+1}}</small><h3>{{exercise.exercise_name}}</h3></div><button class="icon-btn" @click="selected.splice(ei,1)">×</button></div><div class="set-row set-label"><span>Set</span><span>kg</span><span>Reps</span><span></span></div><div v-for="(set,si) in exercise.sets" :key="si" class="set-row"><span>{{si+1}}</span><input v-model="set.weight_kg" type="number" class="set-input"/><input v-model="set.reps" type="number" class="set-input"/><button class="check" :class="{done:set.completed}" @click="toggleSet(set)"><Check :size="16"/></button></div><button class="add-set" @click="addSet(exercise)"><Plus :size="16"/> Add set</button></article>
 <button class="btn btn-secondary add-exercise" @click="addExercise(exercises.find(e=>e) || {id:null,name:'Bench Press'})"><Plus :size="18"/> Add exercise</button>
</div>
</template>
