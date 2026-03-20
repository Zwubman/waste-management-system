import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Card,
  Badge,
  Spinner,
  Row,
  Col,
  Container,
} from "react-bootstrap";
import { fetchAssociations } from "../../../../services/association.service";
// The Associations component to display collection associations
const Associations = () => {
  const [associations, setAssociations] = useState([]);
  const [loading, setLoading] = useState(true);
  const subCityId = 1; // Hardcoded for now, or get from user context

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchAssociations(subCityId);
      setAssociations(data);
      setLoading(false);
    };
    if (subCityId) loadData();
  }, [subCityId]);

  if (loading)
    return <Spinner animation="border" className="d-block mx-auto mt-5" />;

  return (
    <Container fluid className="p-4">
      <h4 className="mb-4 text-primary">Collection Associations</h4>

      {/* --- DESKTOP VIEW: Visible only on Medium screens and up (d-none d-md-block) --- */}
      <div className="d-none d-md-block">
        <Card className="shadow-sm border-0">
          <Card.Body>
            <Table hover responsive>
              <thead>
                <tr>
                  <th>Association</th>
                  <th>Leader</th>
                  <th>Trucks Number</th>
                  <th>Total Workers</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {associations.map((assoc) => (
                  <tr key={assoc.association_id}>
                    <td>
                      <strong>{assoc.association_name}</strong>
                    </td>
                    <td>
                      {assoc.leader_first_name} {assoc.leader_last_name}
                    </td>
                    <td>
                      <Badge bg="info" className="me-1">
                        {assoc.truck_count} Trucks
                      </Badge>
                    </td>
                    <td>
                      <Badge bg="dark">{assoc.worker_count} Workers</Badge>
                    </td>
                    <td>
                      <Button variant="link" className="p-0 me-3">
                        Edit
                      </Button>
                      <Button variant="link" className="p-0 text-danger">
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      </div>

      {/* --- MOBILE VIEW: Visible only on Small screens (d-block d-md-none) --- */}
      <div className="d-block d-md-none">
        <Row>
          {associations.map((assoc) => (
            <Col xs={12} key={assoc.association_id} className="mb-3">
              <Card className="shadow-sm border-0 border-start border-primary border-4">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6 className="fw-bold mb-0">{assoc.association_name}</h6>
                    <Badge bg="primary">#{assoc.association_id}</Badge>
                  </div>

                  <p className="small mb-1 text-muted">
                    <strong>Leader:</strong> {assoc.leader_first_name}{" "}
                    {assoc.leader_last_name}
                  </p>
                  <p className="small mb-3 text-muted">
                    <strong>Contact:</strong> {assoc.leader_email}
                  </p>

                  <div className="d-flex gap-2 mb-3">
                    <div className="bg-light p-2 rounded text-center flex-fill">
                      <div className="small fw-bold">{assoc.truck_count}</div>
                      <div
                        className="text-uppercase"
                        style={{ fontSize: "10px" }}
                      >
                        Trucks
                      </div>
                    </div>
                    <div className="bg-light p-2 rounded text-center flex-fill">
                      <div className="small fw-bold">{assoc.worker_count}</div>
                      <div
                        className="text-uppercase"
                        style={{ fontSize: "10px" }}
                      >
                        Workers
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="flex-fill"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="flex-fill"
                    >
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {associations.length === 0 && (
        <div className="text-center mt-5 text-muted">
          No associations found.
        </div>
      )}
    </Container>
  );
};

export default Associations;
