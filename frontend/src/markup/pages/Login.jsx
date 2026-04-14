import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    // ዳታውን እንደ አንድ object መላክ (ኢሜይል ትሪም ስህተትን ይፈታል)
    const result = await login({ 
      email: formData.email, 
      password: formData.password 
    });
    
    if (result.success) {
      toast.success('Login successful!')
      const user = result.user
      
      // እንደ ሮልሽ ወደ ተለያዩ ገጾች መላክ
      switch (user.role) {
        case 'CITIZEN': navigate('/customer/dashboard'); break;
        case 'ASSOCIATION_LEADER': navigate('/association/profile'); break;
        case 'CITY_ADMIN': navigate('/city/dashboard'); break;
        case 'SUB_CITY_ADMIN': navigate('/subcity/dashboard'); break;
        default: navigate('/');
      }
    } else {
      toast.error(result.error)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow border border-gray-200">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Email Address</label>
            <input
              type="email"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Password</label>
            <input
              type="password"
              className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded font-semibold text-white transition-colors ${
              loading ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="mt-4 text-center space-y-2">
          <p className="text-sm text-gray-600">
            Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Sign up</Link>
          </p>
          <p className="text-sm text-gray-600">
            <Link to="/forgot-password" name="forgot" className="text-blue-600 hover:underline">Forgot password?</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login;