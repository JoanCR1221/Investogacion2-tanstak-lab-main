import { useContext } from 'react'
import { Navigate } from '@tanstack/react-router'
import Login from '../Components/Login'
import { AuthContext } from '../Context/AuthContext'

const LoginPage = () => {
  const { user } = useContext(AuthContext)

  if (user) {
    return <Navigate to="/" />
  }

  return <Login />
}

export default LoginPage
