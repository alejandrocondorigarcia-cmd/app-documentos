<script setup>

import { ref, computed, onMounted } from "vue"
import { obtenerDocumentos, crearDocumento, eliminarDocumento } from "../services/documentosService"

import { signOut } from "firebase/auth"
import { auth } from "../services/firebase"
import { useRouter } from "vue-router"

const router = useRouter()

const logout = async () => {

  await signOut(auth)

  router.push("/")

}

const documentos = ref([])
const busqueda = ref("")

const mostrarAgregar = ref(false)
const mostrarTabla = ref(false)

const nuevo = ref({
  titulo:"",
  autor:"",
  fecha:"",
  categoria:"",
  descripcion:""
})

const abrirAgregar = () => {
  mostrarAgregar.value = !mostrarAgregar.value
}

const toggleTabla = () => {
  mostrarTabla.value = !mostrarTabla.value
}

const cargarDocumentos = async () => {
  const res = await obtenerDocumentos()
  documentos.value = res.data
}

onMounted(()=>{
  cargarDocumentos()
})

const agregarDocumento = async () => {

  await crearDocumento(nuevo.value)

  cargarDocumentos()

  nuevo.value = {
    titulo:"",
    autor:"",
    fecha:"",
    categoria:"",
    descripcion:""
  }

}

const borrar = async(id)=>{

  await eliminarDocumento(id)

  cargarDocumentos()

}

const documentosFiltrados = computed(()=>{

  if(!busqueda.value) return documentos.value

  return documentos.value.filter(doc=>
    doc.id.toString().includes(busqueda.value) ||
    doc.autor.toLowerCase().includes(busqueda.value.toLowerCase())
  )

})

</script>

<template>

<div class="panel">

<!-- MENU LATERAL -->

<div class="menu">

<button @click="abrirAgregar">
Agregar documento
</button>

<button @click="toggleTabla">
Mostrar / Ocultar tabla
</button>

<button @click="logout">
Cerrar sesión
</button>

</div>

<!-- CONTENIDO -->

<div class="contenido">

<h1>Documentos</h1>

<input
v-model="busqueda"
placeholder="Buscar por ID o autor"
/>

<!-- FORMULARIO AGREGAR -->

<div v-if="mostrarAgregar" class="formulario">

<h2>Agregar documento</h2>

<label>Titulo</label>
<input v-model="nuevo.titulo">

<label>Autor</label>
<input v-model="nuevo.autor">

<label>Fecha</label>
<input v-model="nuevo.fecha">

<label>Categoria</label>
<input v-model="nuevo.categoria">

<label>Descripcion</label>
<input v-model="nuevo.descripcion">

<button @click="agregarDocumento">
Guardar documento
</button>

</div>

<!-- TABLA -->

<table v-if="mostrarTabla" border="1">

<tr>
<th>ID</th>
<th>Titulo</th>
<th>Autor</th>
<th>Fecha</th>
<th>Categoria</th>
<th>Descripcion</th>
<th>Acciones</th>
</tr>

<tr v-for="doc in documentosFiltrados" :key="doc.id">

<td>{{doc.id}}</td>
<td>{{doc.titulo}}</td>
<td>{{doc.autor}}</td>
<td>{{doc.fecha}}</td>
<td>{{doc.categoria}}</td>
<td>{{doc.descripcion}}</td>

<td>
<button @click="borrar(doc.id)">
Eliminar
</button>
</td>

</tr>

</table>

</div>

</div>

</template>

<style>

.panel{
display:flex;
gap:40px;
padding:20px;
}

.menu{
display:flex;
flex-direction:column;
gap:10px;
}

.menu button{
padding:10px;
cursor:pointer;
}

.contenido{
flex:1;
}

.formulario{
display:flex;
flex-direction:column;
width:300px;
gap:8px;
margin-top:20px;
}

input{
padding:6px;
}

button{
margin-top:10px;
padding:8px;
cursor:pointer;
}

table{
margin-top:20px;
border-collapse:collapse;
}

th,td{
padding:6px;
}

</style>