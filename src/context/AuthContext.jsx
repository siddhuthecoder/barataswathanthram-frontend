import { createContext, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { loginAdmin } from '../services/authService'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('bs_user')
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(false)

  const login = async (credentials) => {
    setLoading(true)
    try {
      const data = await loginAdmin(credentials)
      localStorage.setItem('bs_token', data.token)
      localStorage.setItem('bs_user', JSON.stringify(data.user))
      setUser(data.user)
      toast.success('Logged in successfully')
      return data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('bs_token')
    localStorage.removeItem('bs_user')
    setUser(null)
    toast.success('Logged out')
  }

  const value = useMemo(
    () => ({ user, loading, login, logout, isAuthenticated: Boolean(user) }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
