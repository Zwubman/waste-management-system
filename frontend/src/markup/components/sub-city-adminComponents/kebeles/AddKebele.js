import React, { useState, useEffect } from "react";
import { Form, Button, Card, Alert, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // For navigation
import kebeleService from "../../../../services/kebele.service";
import {
  FaCity,
  FaUsers,
  FaTrashAlt,
  FaCalendarAlt,
  FaWeightHanging,
} from "react-icons/fa";

const AddKebele = () => {
  const navigate = useNavigate();
  const [types, setTypes] = useState([]);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({}); // Track field-specific errors

  const [formData, setFormData] = useState({
    name: "",
    rule_id: "",
    population: "",
    waste_rate_per_person: "",
    max_capacity_kg: "",
    last_collection_date: "",
    sub_city_id: 1,
  });

  useEffect(() => {
    kebeleService.fetchKebeleTypes().then((data) => setTypes(data));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for this field as the user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    // Check every field in formData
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

    // 1. Check all fields
    if (!validateForm()) {
      setMessage({ type: "danger", text: "Please fix the errors below." });
      return;
    }

    try {
      // 2. Send to backend
      const result = await kebeleService.addKebele(formData);

      if (result.id) {
        // 3. Success Alert & Navigation
        alert("Kebele added successfully!");
        navigate("/subcity/admin/kebeles"); // Adjust path to your kebele list route
      } else {
        setMessage({
          type: "danger",
          text: result.message || "Failed to add Kebele",
        });
      }
    } catch (err) {
      setMessage({ type: "danger", text: "Server error occurred." });
    }
  };

  return (
    <Card
      className="shadow-sm border-0 mt-4 mx-auto"
      style={{ maxWidth: "800px" }}
    >
      <Card.Header className="bg-success text-white py-3">
        <h4 className="mb-0">
          <FaCity className="me-2" /> Add New Kebele
        </h4>
      </Card.Header>
      <Card.Body className="p-4">
        {message && <Alert variant={message.type}>{message.text}</Alert>}

        <Form onSubmit={handleSubmit}>
          {/* Kebele Name */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Kebele Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              placeholder="e.g. Kebele 01"
              value={formData.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Kebele Type */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Kebele Type</Form.Label>
            <Form.Select
              name="rule_id"
              value={formData.rule_id}
              onChange={handleChange}
              isInvalid={!!errors.rule_id}
            >
              <option value="">Select Type</option>
              {types.map((t) => (
                <option key={t.rule_id} value={t.rule_id}>
                  {t.kebele_type}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.rule_id}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Population */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Number of households</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text>
                <FaUsers />
              </InputGroup.Text>
              <Form.Control
                type="number"
                name="population"
                placeholder="Total residents"
                value={formData.population}
                onChange={handleChange}
                isInvalid={!!errors.population}
              />
              <Form.Control.Feedback type="invalid">
                {errors.population}
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* Waste Rate */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">
              Waste Rate (kg/person/day)
            </Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text>
                <FaTrashAlt />
              </InputGroup.Text>
              <Form.Control
                type="number"
                step="0.01"
                name="waste_rate_per_person"
                placeholder="e.g. 0.45"
                value={formData.waste_rate_per_person}
                onChange={handleChange}
                isInvalid={!!errors.waste_rate_per_person}
              />
              <Form.Control.Feedback type="invalid">
                {errors.waste_rate_per_person}
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* Max Capacity */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Max Bin Capacity (kg)</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text>
                <FaWeightHanging />
              </InputGroup.Text>
              <Form.Control
                type="number"
                name="max_capacity_kg"
                placeholder="Storage limit"
                value={formData.max_capacity_kg}
                onChange={handleChange}
                isInvalid={!!errors.max_capacity_kg}
              />
              <Form.Control.Feedback type="invalid">
                {errors.max_capacity_kg}
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* Collection Date */}
          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Last Collection Date</Form.Label>
            <InputGroup hasValidation>
              <InputGroup.Text>
                <FaCalendarAlt />
              </InputGroup.Text>
              <Form.Control
                type="date"
                name="last_collection_date"
                value={formData.last_collection_date}
                onChange={handleChange}
                isInvalid={!!errors.last_collection_date}
              />
              <Form.Control.Feedback type="invalid">
                {errors.last_collection_date}
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          <div className="d-grid gap-2 mt-4">
            <Button variant="success" size="lg" type="submit">
              Save Kebele Record
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default AddKebele;
