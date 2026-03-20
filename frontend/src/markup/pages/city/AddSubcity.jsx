import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Row, Col, Card, Form, Button, Alert, Spinner, Badge } from 'react-bootstrap'
import { Building, User, Mail, Phone, Lock, MapPin } from 'lucide-react'
import CityLayout from '../../components/CityLayout'
import api from '../../../services/api'
import toast from 'react-hot-toast'

const AddSubcity = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const [formData, setFormData] = useState({
    // Subcity data
    subcityName: '',
    
    // User data
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phoneNumber: '',
    
    // Role is fixed to SUB_CITY_ADMIN
    role: 'SUB_CITY_ADMIN'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // Step 1: Create subcity first
      const subcityResponse = await api.post('/city/subcities', {
        name: formData.subcityName
      })

      console.log('Subcity response:', subcityResponse.data)

      if (!subcityResponse.data.success) {
        throw new Error(subcityResponse.data.error || 'Failed to create subcity')
      }

      // Handle different response formats
      let subcityId
      if (subcityResponse.data.data && subcityResponse.data.data.sub_city_id) {
        subcityId = subcityResponse.data.data.sub_city_id
      } else if (subcityResponse.data.data && subcityResponse.data.data.id) {
        subcityId = subcityResponse.data.data.id
      } else {
        throw new Error('Invalid subcity response format')
      }

      // Step 2: Create subcity admin with user in single request
      const adminResponse = await api.post('/city/subcity-admins', {
        sub_city_id: subcityId,
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        password: formData.password,
        phone_number: formData.phoneNumber
      })

      console.log('Admin response:', adminResponse.data)

      if (!adminResponse.data.success) {
        throw new Error(adminResponse.data.error || 'Failed to create subcity admin')
      }

      toast.success('Subcity and admin created successfully!')
      navigate('/city/subcity-list')

    } catch (err) {
      console.error('Full error:', err)
      const errorMessage = err.response?.data?.error || err.message || 'An error occurred'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const validateForm = () => {
    return (
      formData.subcityName.trim() &&
      formData.firstName.trim() &&
      formData.lastName.trim() &&
      formData.email.trim() &&
      formData.password.trim() &&
      formData.phoneNumber.trim()
    )
  }

  return (
    <CityLayout
      title="Add Subcity"
      subtitle="Create a new subcity with administrator"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Row>
          <Col lg={8} className="mx-auto">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-3 d-inline-block mb-3">
                    <Building className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="fw-bold">Create New Subcity</h3>
                  <p className="text-muted">Fill in the details to create a new subcity with its administrator</p>
                </div>

                {error && (
                  <Alert variant="danger" className="mb-4">
                    {error}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  {/* Subcity Information */}
                  <Card className="border-0 bg-light bg-opacity-50 mb-4">
                    <Card.Body className="p-4">
                      <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                        <h5 className="fw-bold mb-0 d-flex align-items-center">
                          <MapPin className="w-5 h-5 me-2" />
                          Subcity Information
                        </h5>
                      </div>

                      <Form.Group className="mb-0">
                        <Form.Label className="w-100 text-start">Subcity Name*</Form.Label>
                        <div className="input-group">
                          <span className="input-group-text">
                            <Building className="w-4 h-4" />
                          </span>
                          <Form.Control
                            type="text"
                            name="subcityName"
                            value={formData.subcityName}
                            onChange={handleChange}
                            placeholder="Enter subcity name"
                            required
                          />
                        </div>
                      </Form.Group>
                    </Card.Body>
                  </Card>

                  {/* Administrator Information */}
                  <Card className="border-0 bg-light bg-opacity-50 mb-4">
                    <Card.Body className="p-4">
                      <h5 className="fw-bold mb-3 d-flex align-items-center">
                        <User className="w-5 h-5 me-2" />
                        Administrator Information
                      </h5>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="w-100 text-start">First Name*</Form.Label>
                            <Form.Control
                              type="text"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleChange}
                              placeholder="Enter first name"
                              required
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="w-100 text-start">Last Name*</Form.Label>
                            <Form.Control
                              type="text"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleChange}
                              placeholder="Enter last name"
                              required
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label className="w-100 text-start">Email Address*</Form.Label>
                        <div className="input-group">
                          <span className="input-group-text">
                            <Mail className="w-4 h-4" />
                          </span>
                          <Form.Control
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="admin@subcity.com"
                            required
                          />
                        </div>
                      </Form.Group>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="w-100 text-start">Password*</Form.Label>
                            <div className="input-group">
                              <span className="input-group-text">
                                <Lock className="w-4 h-4" />
                              </span>
                              <Form.Control
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter secure password"
                                required
                                minLength={6}
                              />
                            </div>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-0">
                            <Form.Label className="w-100 text-start">Phone Number*</Form.Label>
                            <div className="input-group">
                              <span className="input-group-text">
                                <Phone className="w-4 h-4" />
                              </span>
                              <Form.Control
                                type="tel"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                placeholder="09X XXX XXXX"
                                required
                              />
                            </div>
                          </Form.Group>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>

                  <div className="d-grid gap-2">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      style={{ backgroundColor: '#10b981', borderColor: '#10b981' }}
                      className="d-flex align-items-center justify-content-center"
                      disabled={!validateForm() || loading}
                    >
                      {loading ? (
                        <>
                          <Spinner as="span" animation="border" size="sm" className="me-2" />
                          Creating Subcity...
                        </>
                      ) : (
                        <>
                          <Building className="w-5 h-5 me-2" />
                          Create Subcity & Admin
                        </>
                      )}
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </motion.div>
    </CityLayout>
  )
}

export default AddSubcity
