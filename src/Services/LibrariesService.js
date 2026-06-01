import { client } from './AuthService'

export async function fetchLibraries() {
  const res = await client.get('/api/libraries')
  return res.data
}

export async function createLibrary(library) {
  const res = await client.post('/api/libraries', library)
  return res.data
}

export async function updateLibrary(id, library) {
  await client.put(`/api/libraries/${id}`, { ...library, id })
}

export async function deleteLibrary(id) {
  await client.delete(`/api/libraries/${id}`)
}
