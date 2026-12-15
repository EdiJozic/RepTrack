<script setup>
import {ref,onMounted} from 'vue';
import Chart from 'chart.js/auto';
import {api} from '../services/api';
const records=ref([]),summary=ref({});
onMounted(async()=>{try{const [p,v]=await Promise.all([api.get('/progress'),api.get('/progress/volume')]);summary.value=p.data.summary;records.value=p.data.records||[];const ctx=document.getElementById('volumeChart');if(ctx&&v.data.length)new Chart(ctx,{type:'line',data:{labels:v.data.map(x=>new Date(x.date).toLocaleDateString()),datasets:[{data:v.data.map(x=>Number(x.volume)),borderColor:'#c5f467',backgroundColor:'rgba(197,244,103,.12)',fill:true,tension:.35,borderWidth:3,pointRadius:3}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false},ticks:{color:'#7d857f'}},y:{grid:{color:'#242824'},ticks:{color:'#7d857f'}}}}});}catch(e){}})
</script>
<template>
<h1 class="page-title">Progress</h1>
<div class="card chart-card"><div class="chart-title"><div><small class="muted">TRAINING VOLUME</small><h2>{{Number(summary.total_volume||0).toLocaleString()}} kg</h2></div><span class="lime">All time</span></div><div class="chart-wrap"><canvas id="volumeChart"></canvas></div></div>
<div class="section-head"><h2>Personal records</h2></div>
<div v-if="records.length" class="card records-list"><div v-for="r in records" :key="r.exercise_name" class="record-row"><span><strong>{{r.exercise_name}}</strong><small class="muted">Heaviest set</small></span><strong class="lime">{{r.max_weight}} kg × {{r.max_reps}}</strong></div></div>
<div v-else class="card empty-card"><strong>No records yet</strong><p class="muted">Complete a workout to calculate records.</p></div>
</template>
