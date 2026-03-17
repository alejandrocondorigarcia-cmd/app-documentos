import axios from "axios"

const API = "http://localhost:3000/documentos"

export const obtenerDocumentos = () => {
  return axios.get(API)
}

export const crearDocumento = (doc) => {
  return axios.post(API, doc)
}

export const actualizarDocumento = (id, doc) => {
  return axios.put(`${API}/${id}`, doc)
}

export const eliminarDocumento = (id) => {
  return axios.delete(`${API}/${id}`)
}