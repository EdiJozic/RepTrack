import {defineStore} from 'pinia';
import {ref} from 'vue';
export const useAuthStore=defineStore('auth',()=>{
 const token=ref(localStorage.getItem('reptrack_token')||'');
 const user=ref(JSON.parse(localStorage.getItem('reptrack_user')||'null'));
 function setSession(session){token.value=session.token;user.value=session.user;localStorage.setItem('reptrack_token',session.token);localStorage.setItem('reptrack_user',JSON.stringify(session.user));}
 function logout(){token.value='';user.value=null;localStorage.removeItem('reptrack_token');localStorage.removeItem('reptrack_user');}
 return {token,user,setSession,logout};
});
