import axios from 'axios';
import { useAuthStore } from '../stores/auth';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export const api=axios.create({baseURL:API_URL});
api.interceptors.request.use((config)=>{const auth=useAuthStore();if(auth.token)config.headers.Authorization=`Bearer ${auth.token}`;return config;});
api.interceptors.response.use(r=>r,error=>{if(error.response?.status===401){const auth=useAuthStore();auth.logout();window.location.href='/auth';}return Promise.reject(error);});
