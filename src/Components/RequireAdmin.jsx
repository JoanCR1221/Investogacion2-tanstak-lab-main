import { useContext } from 'react'
import { Navigate } from '@tanstack/react-router'
import { AuthContext } from '../Context/AuthContext'

function getRole(user) {
  if (!user) return null
  const role = user.role ?? user.claims?.role
  return Array.isArray(role) ? role[0] : role
}

export default function RequireAdmin({ children }) {
  const { user } = useContext(AuthContext)

  if (!user) return <Navigate to="/login" />

  if (getRole(user) !== 'admin') return <Navigate to="/login" />

  return children
}

