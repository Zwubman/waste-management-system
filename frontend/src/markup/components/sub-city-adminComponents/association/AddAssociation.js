import React, { useState } from "react";
import {
  Form,
  Button,
  Card,
  Row,
  Col,
  Alert,
  Container,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // Import for navigation
import associationService from "../../../../services/association.service";

const AddAssociation = ({ subCityId }) => {
  const navigate = useNavigate();
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({}); // To track field-specific errors

  const [formData, setFormData] = useState({
    name: "",
    truck_count: "",
    worker_count: "",
    leader_first_name: "",
    leader_last_name: "",
    email: "",
    password: "",
    phone_number: "",
    sub_city_id: subCityId || 1,
  });

  // Handle changes and clear specific error when user types
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  // Check if any field is empty
  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    Object.keys(formData).forEach((key) => {
      if (!formData[key] || formData[key].toString().trim() === "") {
        newErrors[key] = "This field is required";
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    // 1. Validate all fields
    if (!validateForm()) {
      setMessage({
        type: "danger",
        text: "Please fill in all required fields.",
      });
      return;
    }

    try {
      // 2. Submit to service
      const result = await associationService.AddAssociation(formData);

      if (result.associationId) {
        // 3. Success Feedback
        alert("✅ Association and Leader account created successfully!");

        // 4. Navigate to the list page
        navigate("/subcity/admin/associations");
      } else {
        setMessage({
          type: "danger",
          text: "❌ Error: " + (result.message || "Failed to save"),
        });
      }
    } catch (err) {
      setMessage({
        type: "danger",
        text: "❌ Server error. Please try again.",
      });
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center mb-4 mt-4">
      <Row className="w-100">
        <Col md={{ span: 6, offset: 3 }}>
          <Card className="shadow border-0">
            <Card.Header className="bg-primary text-white text-center py-3">
              <h5 className="mb-0">Register Association & Leader</h5>
            </Card.Header>
            <Card.Body className="p-4">
              {message && (
                <Alert
                  variant={message.type}
                  dismissible
                  onClose={() => setMessage(null)}
                >
                  {message.text}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Association Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    placeholder="Enter association name"
                    onChange={handleChange}
                    isInvalid={!!errors.name}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-bold">
                        Number of Trucks
                      </Form.Label>
                      <Form.Control
                        type="number"
                        name="truck_count"
                        value={formData.truck_count}
                        placeholder="0"
                        onChange={handleChange}
                        isInvalid={!!errors.truck_count}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.truck_count}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-bold">
                        Number of Workers
                      </Form.Label>
                      <Form.Control
                        type="number"
                        name="worker_count"
                        value={formData.worker_count}
                        placeholder="0"
                        onChange={handleChange}
                        isInvalid={!!errors.worker_count}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.worker_count}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <hr className="my-4" />
                <div className="text-muted mb-3 small fw-bold text-uppercase">
                  Leader Credentials
                </div>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-bold">
                        Leader First Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="leader_first_name"
                        value={formData.leader_first_name}
                        onChange={handleChange}
                        isInvalid={!!errors.leader_first_name}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.leader_first_name}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label className="fw-bold">
                        Leader Last Name
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="leader_last_name"
                        value={formData.leader_last_name}
                        onChange={handleChange}
                        isInvalid={!!errors.leader_last_name}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.leader_last_name}
                      </Form.Control.Feedback>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Login Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="email@example.com"
                    onChange={handleChange}
                    isInvalid={!!errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold">Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone_number"
                    value={formData.phone_number}
                    placeholder="+251912345678"
                    onChange={handleChange}
                    isInvalid={!!errors.phone_number}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.phone_number}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Login Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    isInvalid={!!errors.password}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.password}
                  </Form.Control.Feedback>
                </Form.Group>

                <Button
                  variant="primary"
                  type="submit"
                  className="w-100 py-2 fw-bold"
                >
                  Create Association & Account
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddAssociation;
