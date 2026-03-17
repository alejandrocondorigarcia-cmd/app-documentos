<script setup>

import { ref, onMounted } from "vue"

import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth"

import { auth } from "../services/firebase"
import { useRouter } from "vue-router"

const email = ref("")
const password = ref("")
const router = useRouter()

// LOGIN
const login = async () => {

  try {

    await signInWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    // limpiar campos después de iniciar sesión
    email.value = ""
    password.value = ""

    router.push("/home")

  } catch (error) {

    alert("Error: " + error.message)

  }

}


// REGISTRO
const registrar = async () => {

  try {

    await createUserWithEmailAndPassword(
      auth,
      email.value,
      password.value
    )

    alert("Usuario registrado correctamente")

    email.value = ""
    password.value = ""

  } catch (error) {

    if(error.code === "auth/email-already-in-use"){
      alert("Este correo ya está registrado")
    }else{
      alert("Error: " + error.message)
    }

  }

}

</script>

<template>

<div class="container">

<div class="right">

<h2>Iniciar Sesión</h2>

<input 
v-model="email"
type="email"
placeholder="Correo"
class="input"
/>

<input 
v-model="password"
type="password"
placeholder="Contraseña"
class="input"
/>

<button @click="login" class="btn">
Iniciar Sesión
</button>

<button @click="registrar" class="btn">
Registrarse
</button>

</div>

</div>

</template>

<style scoped>

.container{
display:flex;
justify-content:center;
align-items:center;
height:100vh;
background:#020817;
}

.right{
width:320px;
padding:40px;
border-radius:8px;
background:#0f172a;
box-shadow:0 10px 30px rgba(0,0,0,0.4);
}

h2{
text-align:center;
color:white;
margin-bottom:20px;
}

.input{
width:100%;
padding:10px;
margin:10px 0;
border:none;
border-radius:4px;
background:#e5e5e5;
}

.btn{
width:100%;
padding:10px;
margin-top:10px;
background:#1677ff;
color:white;
border:none;
border-radius:4px;
cursor:pointer;
}

.btn:hover{
background:#0056b3;
}

</style>