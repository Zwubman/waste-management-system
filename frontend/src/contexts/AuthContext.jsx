import { createContext, useContext, useState, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [token, setToken] = useState(localStorage.getItem('token'))

  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // Decode token to get user info (simple JWT decode)
      try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        // Prepare user object with conditional sub_city_id
        const userData = { 
          id: payload.id, 
          role: payload.role 
        }
        
        // Add sub_city_id if it exists in token (for sub-city admins)
        if (payload.sub_city_id) {
          userData.sub_city_id = payload.sub_city_id
        }

        // Add association_id if it exists in token (for association leaders)
        if (payload.association_id) {
          userData.association_id = payload.association_id
        }
        
        setUser(userData)
      } catch (error) {
        console.error('Error decoding token:', error)
        logout()
      }
    }
    setLoading(false)
  }, [token])

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      const { token: newToken, user } = response.data
      setToken(newToken)
      localStorage.setItem('token', newToken)
      api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
      
      // Prepare user object with conditional sub_city_id
      const userData = { 
        id: user.id, 
        role: user.role, 
        name: user.name, 
        email: user.email 
      }
      
      // Add sub_city_id if it exists (for sub-city admins)
      if (user.sub_city_id) {
        userData.sub_city_id = user.sub_city_id
      }

      // Add association_id if it exists (for association leaders)
      if (user.association_id) {
        userData.association_id = user.association_id
      }
      
      setUser(userData)
      
      return { success: true, user: userData }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Login failed'
      }
    }
  }

  const forgotPassword = async (email) => {
    try {
      await api.post('/auth/forgot-password', { email })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to request password reset'
      }
    }
  }

  const resetPassword = async (email, token, newPassword) => {
    try {
      await api.post('/auth/reset-password', { email, token, newPassword })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to reset password'
      }
    }
  }

  const register = async (first_name, last_name, email, password, role, phone_number, kebele_id) => {
    try {
      await api.post('/auth/register', { first_name, last_name, email, password, role, phone_number, kebele_id })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Registration failed'
      }
    }
  }

  const verifyOTP = async (email, otp) => {
    try {
      await api.post('/auth/verify-otp', { email, otp })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'OTP verification failed'
      }
    }
  }

  const resendOTP = async (email) => {
    try {
      await api.post('/auth/resend-otp', { email })
      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Failed to resend OTP'
      }
    }
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
  }

  const value = {
    user,
    token,
    loading,
    login,
    register,
    forgotPassword,
    resetPassword,
    logout,
    isAuthenticated: !!token
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

