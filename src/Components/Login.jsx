import { useContext, useRef, useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { AuthContext } from '../Context/AuthContext'

export default function Login() {
  const { login, loginLoading } = useContext(AuthContext)
  const navigate = useNavigate()

  const emailRef = useRef()
  const passwordRef = useRef()
  const [localError, setLocalError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLocalError('')

    const email = emailRef.current.value.trim()
    const password = passwordRef.current.value.trim()

    try {
      await login(email, password)
      navigate({ to: '/' })
    } catch {
      setLocalError('Credenciales incorrectas')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm mx-auto mt-10 p-6 bg-gray-50 rounded-lg shadow"
    >
      <input
        type="text"
        placeholder="Usuario"
        ref={emailRef}
        autoComplete="username"
        className="w-full px-3 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <input
        type="password"
        placeholder="Contraseña"
        ref={passwordRef}
        autoComplete="current-password"
        className="w-full px-3 py-2 mb-4 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        disabled={loginLoading}
        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:opacity-50"
      >
        {loginLoading ? 'Ingresando…' : 'Ingresar'}
      </button>
      {localError && (
        <p className="mt-2 text-sm text-red-600">{localError}</p>
      )}
    </form>
  )
}
