import axios from 'axios'
import { jwtDecode } from 'jwt-decode'

const baseURL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? 'http://localhost:5219'

export const client = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function login({ email, password }) {
  const res = await client.post('/login', {
    email: email?.trim(),
    password: password?.trim(),
  })
  return res.data.token
}

export function decodeToken(token) {
  return jwtDecode(token)
}

