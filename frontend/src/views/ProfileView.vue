<script setup>
import {ref,onMounted} from 'vue';
import {useRouter} from 'vue-router';
import {LogOut,Settings,UserRound} from 'lucide-vue-next';
import {api} from '../services/api';
import {useAuthStore} from '../stores/auth';
const auth=useAuthStore(),router=useRouter(),profile=ref({name:'',email:'',username:'',height_cm:'',current_weight_kg:'',preferred_unit:'kg',fitness_goal:'',training_experience:''}),editing=ref(false);
onMounted(async()=>{try{const {data}=await api.get('/users/profile');profile.value=data;}catch(e){}});
async function save(){await api.put('/users/profile',profile.value);editing.value=false;}
function logout(){auth.logout();router.push('/auth');}
</script>
<template>
<h1 class="page-title">Profile</h1>
<div class="profile-head card"><div class="profile-avatar"><UserRound :size="34"/></div><div><h2>{{profile.name||auth.user?.name}}</h2><p class="muted">@{{profile.username||'athlete'}} · {{profile.training_experience||'Training'}}</p></div><button class="icon-btn" @click="editing=!editing"><Settings :size="19"/></button></div>
<div v-if="editing" class="card profile-form"><label>Name<input v-model="profile.name" class="field"/></label><label>Username<input v-model="profile.username" class="field"/></label><div class="form-grid"><label>Height (cm)<input v-model="profile.height_cm" type="number" class="field"/></label><label>Weight (kg)<input v-model="profile.current_weight_kg" type="number" class="field"/></label></div><label>Fitness goal<select v-model="profile.fitness_goal" class="field"><option value="">Select goal</option><option>Gain muscle</option><option>Lose fat</option><option>Maintain weight</option><option>Improve strength</option></select></label><label>Experience<select v-model="profile.training_experience" class="field"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label><button class="btn btn-primary" @click="save">Save changes</button></div>
<div v-else class="card profile-details"><div><small class="muted">Height</small><strong>{{profile.height_cm||'—'}} cm</strong></div><div><small class="muted">Weight</small><strong>{{profile.current_weight_kg||'—'}} kg</strong></div><div><small class="muted">Goal</small><strong>{{profile.fitness_goal||'Not set'}}</strong></div></div>
<button class="btn logout-btn" @click="logout"><LogOut :size="18"/>Log out</button>
</template>
