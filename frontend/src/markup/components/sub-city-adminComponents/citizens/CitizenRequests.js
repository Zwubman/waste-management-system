import React, { useState, useEffect } from "react";
import { Table, Card, Container, Spinner, Alert } from "react-bootstrap";
import requestService from "../../../../services/taskCollection.service";
import { FaClipboardList } from "react-icons/fa";

const CitizenRequests = ({ subCityId }) => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await requestService.fetchSubCityRequests(subCityId || 1);
        setRequests(data);
      } catch (err) {
        console.log(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [subCityId]);

  if (loading)
    return <Spinner animation="border" className="d-block mx-auto mt-5" />;

  return (
    <Container className="mt-4">
      <Card className="shadow-sm border-0">
        <Card.Header className="bg-primary text-white py-3">
          <h5 className="mb-0">
            <FaClipboardList className="me-2" /> Active Citizen Requests
          </h5>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}

          <Table responsive striped bordered hover>
            <thead className="table-light">
              <tr>
                <th>Kebele</th>
                <th>Citizen Name</th>
                <th>Request / Feedback</th>
                <th>Date Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.length > 0 ? (
                requests.map((req) => (
                  <tr key={req.request_id}>
                    <td>{req.kebele_name}</td>
                    <td>
                      {req.first_name} {req.last_name}
                    </td>
                    <td>{req.request}</td>
                    <td>{new Date(req.created_at).toLocaleString()}</td>
                    <td>
                      <span className="badge bg-success">{req.status}</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No active requests to display.
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default CitizenRequests;
