<script setup>
import {ref} from 'vue';
import {useRouter} from 'vue-router';
import {Dumbbell,ArrowRight} from 'lucide-vue-next';
import {api} from '../services/api';
import {useAuthStore} from '../stores/auth';
const router=useRouter(),auth=useAuthStore();
const register=ref(false),name=ref(''),email=ref(''),password=ref(''),error=ref('');
async function submit(){error.value='';try{const path=register.value?'/auth/register':'/auth/login';const payload=register.value?{name:name.value,email:email.value,password:password.value}:{email:email.value,password:password.value};const {data}=await api.post(path,payload);auth.setSession(data);router.push('/');}catch(e){error.value=e.response?.data?.message||'Unable to continue';}}
</script>
<template>
<div class="auth-page">
 <div class="auth-brand"><span class="brand-mark"><Dumbbell :size="26"/></span><strong>REPTRACK</strong></div>
 <div class="auth-card card">
  <div class="auth-heading"><p class="lime">{{register?'CREATE ACCOUNT':'WELCOME BACK'}}</p><h1>{{register?'Start your next chapter':'Log in to RepTrack'}}</h1></div>
  <label v-if="register">Full name<input v-model="name" class="field" placeholder="Alex Morgan"/></label>
  <label>Email<input v-model="email" class="field" type="email" placeholder="you@example.com"/></label>
  <label>Password<input v-model="password" class="field" type="password" placeholder="At least 8 characters"/></label>
  <p v-if="error" class="error">{{error}}</p>
  <button class="btn btn-primary auth-submit" @click="submit">{{register?'Create account':'Log in'}}<ArrowRight :size="18"/></button>
  <button class="switch" @click="register=!register">{{register?'Already have an account? Log in':'New to RepTrack? Create account'}}</button>
 </div>
</div>
</template>
