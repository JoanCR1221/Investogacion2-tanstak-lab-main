import { createContext, useEffect, useMemo, useState } from 'react'
import { useLogin } from '../Hooks/useLogin'
import { decodeToken, client as axiosClient } from '../Services/AuthService'

export const AuthContext = createContext()

function pickClaim(decoded, keys) {
  for (const k of keys) {
    if (decoded?.[k]) return decoded[k]
  }
  return undefined
}

export function userFromToken(token) {
  const decoded = decodeToken(token)
  const email = pickClaim(decoded, [
    'email',
    'unique_name',
    'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress',
  ])
  const role = pickClaim(decoded, [
    'role',
    'http://schemas.microsoft.com/ws/2008/06/identity/claims/role',
  ])
  return { email, role, claims: decoded }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState(false)

  const { mutateAsync: loginMutation, reset: resetLoginMutation } = useLogin()

  useEffect(() => {
    const stored = localStorage.getItem('authToken')
    if (!stored) return

    try {
      setToken(stored)
      axiosClient.defaults.headers.common.Authorization = `Bearer ${stored}`
      setUser(userFromToken(stored))
    } catch {
      localStorage.removeItem('authToken')
    }
  }, [])

  const login = async (email, password) => {
    setLoginLoading(true)
    setLoginError(false)
    resetLoginMutation()

    try {
      const newToken = await loginMutation({ email, password })
      localStorage.setItem('authToken', newToken)
      axiosClient.defaults.headers.common.Authorization = `Bearer ${newToken}`
      setToken(newToken)
      const profile = userFromToken(newToken)
      setUser(profile)
      return profile
    } catch (err) {
      setLoginError(true)
      throw err
    } finally {
      setLoginLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    delete axiosClient.defaults.headers.common.Authorization
    setToken(null)
    setUser(null)
    setLoginError(false)
    resetLoginMutation()
  }

  const value = useMemo(
    () => ({
      user,
      token,
      login,
      logout,
      loginLoading,
      loginError,
    }),
    [user, token, loginLoading, loginError],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
