import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Container, Row, Col, Card, Table, Button, Badge, Spinner, Alert } from 'react-bootstrap'
import { ArrowLeft, Building, User, Mail, Phone, MapPin, Plus, Eye, Edit, Trash2 } from 'lucide-react'
import CityLayout from '../../components/CityLayout'
import api from '../../../services/api'
import toast from 'react-hot-toast'

const SubcityList = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [subcities, setSubcities] = useState([])

  const fetchSubcities = async () => {
    try {
      setLoading(true)
      const response = await api.get('/city/subcities-with-admins')
      
      if (response.data.success) {
        setSubcities(response.data.data)
      } else {
        throw new Error(response.data.error || 'Failed to fetch subcities')
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.message || 'Failed to fetch subcities'
      setError(errorMessage)
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchSubcities()
  }, [])

  const handleViewDetails = (subcityId) => {
    navigate(`/city/subcity/${subcityId}/details`)
  }

  const handleEditSubcity = (subcityId) => {
    navigate(`/city/subcity/${subcityId}/edit`)
  }

  const handleDeleteSubcity = async (subcityId) => {
    if (window.confirm('Are you sure you want to delete this subcity? This action cannot be undone.')) {
      try {
        const response = await api.delete(`/city/subcities/${subcityId}`)
        
        if (response.data.success) {
          toast.success('Subcity deleted successfully')
          fetchSubcities() // Refresh the list
        } else {
          throw new Error(response.data.error || 'Failed to delete subcity')
        }
      } catch (err) {
        const errorMessage = err.response?.data?.error || err.message || 'Failed to delete subcity'
        toast.error(errorMessage)
      }
    }
  }

  if (loading) {
    return (
      <CityLayout title="Subcities" subtitle="Manage subcities and their administrators">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <Spinner animation="border" variant="primary" />
        </div>
      </CityLayout>
    )
  }

  return (
    <CityLayout title="Subcities" subtitle="Manage subcities and their administrators">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        {error && (
          <Alert variant="danger" className="mb-4">
            {error}
          </Alert>
        )}

        <Card className="border-0 shadow-sm">
          <Card.Body className="p-0">
            {subcities.length === 0 ? (
              <div className="text-center py-5">
                <Building className="w-16 h-16 text-muted mb-3" />
                <h4 className="text-muted">No Subcities Found</h4>
                <p className="text-muted">Get started by creating your first subcity</p>
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/city/add-subcity')}
                  className="mt-3"
                  style={{ backgroundColor: 'green', borderColor: 'green' }}
                >
                  <Plus className="w-4 h-4 me-2" />
                  Create First Subcity
                </Button>
              </div>
            ) : (
              <div className="table-responsive">
                <Table hover className="mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Subcity</th>
                      <th>Administrator</th>
                      <th>Contact Information</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subcities.map((subcity, index) => (
                      <motion.tr
                        key={subcity.sub_city_id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <td>
                          <div className="d-flex align-items-center">
                            <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-3">
                              <Building className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <h6 className="mb-0 fw-bold">{subcity.name}</h6>
                              <small className="text-muted">ID: {subcity.sub_city_id}</small>
                            </div>
                          </div>
                        </td>
                        <td>
                          {subcity.admin ? (
                            <div className="d-flex align-items-center">
                              <div className="bg-success bg-opacity-10 rounded-circle p-2 me-3">
                                <User className="w-5 h-5 text-success" />
                              </div>
                              <div>
                                <h6 className="mb-0">
                                  {subcity.admin.first_name} {subcity.admin.last_name}
                                </h6>
                                <small className="text-muted">
                                  {subcity.admin.user?.email}
                                </small>
                              </div>
                            </div>
                          ) : (
                            <div className="d-flex align-items-center">
                              <div className="bg-warning bg-opacity-10 rounded-circle p-2 me-3">
                                <User className="w-5 h-5 text-warning" />
                              </div>
                              <div>
                                <h6 className="mb-0 text-warning">No Admin Assigned</h6>
                                <small className="text-muted">
                                  <Button 
                                    variant="link" 
                                    size="sm" 
                                    className="p-0 text-decoration-none"
                                    onClick={() => navigate(`/city/add-subcity-admin/${subcity.sub_city_id}`)}
                                  >
                                    Assign Admin
                                  </Button>
                                </small>
                              </div>
                            </div>
                          )}
                        </td>
                        <td>
                          {subcity.admin?.user?.phone_number && (
                            <div className="d-flex align-items-center text-muted small">
                              <Phone className="w-4 h-4 me-1" />
                              {subcity.admin.user.phone_number}
                            </div>
                          )}
                        </td>
                        <td>
                          <Badge 
                            bg={subcity.admin ? 'success' : 'warning'} 
                            className="rounded-pill"
                          >
                            {subcity.admin ? 'Active' : 'No Admin'}
                          </Badge>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => handleViewDetails(subcity.sub_city_id)}
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline-secondary"
                              size="sm"
                              onClick={() => handleEditSubcity(subcity.sub_city_id)}
                              title="Edit Subcity"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteSubcity(subcity.sub_city_id)}
                              title="Delete Subcity"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
          </Card.Body>
        </Card>
      </motion.div>
    </CityLayout>
  )
}

export default SubcityList
