import React, { useState, useEffect } from "react";
import { Table, Button, Card, Badge, InputGroup, Form } from "react-bootstrap";
import kebeleService from "../../../../services/kebele.service";

const Kebeles = () => {
  const [kebeles, setKebeles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const subCityId = 1; // Hardcoded for now, or get from user context

  useEffect(() => {
    loadKebeles();
  }, [subCityId]);

  const loadKebeles = async () => {
    const data = await kebeleService.fetchKebelesBySubCity(subCityId);
    if (Array.isArray(data)) setKebeles(data);
  };

  const filteredKebeles = kebeles.filter((k) =>
    k.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="m-4 shadow-sm">
      <Card.Header className="bg-light d-flex justify-content-between align-items-center">
        <h5 className="mb-0 text-dark">Managed Kebeles</h5>
        <InputGroup style={{ width: "300px" }}>
          <Form.Control
            placeholder="Search Kebele..."
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </InputGroup>
      </Card.Header>
      <Card.Body>
        <Table hover responsive className="align-middle">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Type</th>
              <th>Population</th>
              <th>Daily Waste</th>
              <th>Max Capacity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredKebeles.map((k) => (
              <tr key={k.kebele_id}>
                <td>{k.kebele_id}</td>
                <td>
                  <strong>{k.name}</strong>
                </td>
                <td>
                  <Badge bg="secondary">{k.kebele_type}</Badge>
                </td>
                <td>{k.population.toLocaleString()}</td>
                <td>{k.waste_rate_per_person} kg/day</td>
                <td>{k.max_capacity_kg} kg</td>
                <td>
                  <Button variant="outline-primary" size="sm" className="me-2">
                    Edit
                  </Button>
                  <Button variant="outline-danger" size="sm">
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default Kebeles;
