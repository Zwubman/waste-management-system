import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import kebeleService from '../../services/kebele.service'
import toast from 'react-hot-toast'

const Register = () => {
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', password: '', phone_number: '', kebele_id: ''
  })
  const [kebeles, setKebeles] = useState([])
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchKebeles = async () => {
      try {
        const response = await kebeleService.fetchAllKebeles();
        if (response && response.success) setKebeles(response.data);
      } catch (err) { toast.error('Failed to load kebeles'); }
    };
    fetchKebeles();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.kebele_id) return toast.error("Please select your Kebele");

    setLoading(true);
    const result = await register(formData); // ሙሉውን formData object ይልካል
    
    if (result.success) {
      toast.success('Success! Please login.');
      navigate('/login');
    } else {
      toast.error(result.error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow border">
        <h1 className="text-2xl font-bold text-center mb-6">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <input type="text" name="first_name" placeholder="First Name" className="p-2 border rounded" onChange={handleChange} required />
            <input type="text" name="last_name" placeholder="Last Name" className="p-2 border rounded" onChange={handleChange} required />
          </div>
          <input type="email" name="email" placeholder="Email" className="w-full p-2 border rounded" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" className="w-full p-2 border rounded" onChange={handleChange} required />
          <select name="kebele_id" className="w-full p-2 border rounded" onChange={handleChange} required>
            <option value="">-- Select Kebele --</option>
            {kebeles.map(k => <option key={k._id} value={k._id}>{k.name}</option>)}
          </select>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;