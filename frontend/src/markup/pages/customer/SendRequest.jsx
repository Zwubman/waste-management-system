import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../../components/Footer'
import api from '../../../services/api'
import toast from 'react-hot-toast'

const SendRequest = () => {
  const [formData, setFormData] = useState({
    request_type: 'OVERFLOW',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await api.post('/customer/requests', formData)
      console.log('Request response:', response.data)
      toast.success('Request submitted successfully!')
      // Clear form after successful submission
      setFormData({
        request_type: 'OVERFLOW',
        message: ''
      })
    } catch (error) {
      console.error('Request error:', error)
      const errorMessage = error.response?.data?.error || 'Failed to submit request'
      toast.error(errorMessage)
      
      // Only redirect to login if it's an authentication error
      if (error.response?.status === 401 || errorMessage.includes('log in again')) {
        setTimeout(() => {
          navigate('/login')
        }, 2000)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <main className="flex-grow py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Send Request</h1>
          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Request Type</label>
                <select
                  className="input-field"
                  value={formData.request_type}
                  onChange={(e) => setFormData({ ...formData, request_type: e.target.value })}
                  required
                >
                  <option value="OVERFLOW">Overflow</option>
                  <option value="MISSING_COLLECTION">Missing Collection</option>
                  <option value="URGENT">Urgent</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  className="input-field"
                  rows="5"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your request..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default SendRequest

