import React, { useState, useEffect } from "react";
import {
  Table,
  ProgressBar,
  Badge,
  Button,
  Card,
  Spinner,
} from "react-bootstrap";
import priorityService from "../../../../services/priority.service";

const PriorityKebeles = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const subCityId = 1; // Hardcoded for now, or get from user context

  useEffect(() => {
    const getPriorities = async () => {
      setLoading(true);
      const data = await priorityService.fetchPriorityList(subCityId);
      setList(data);
      setLoading(false);
    };

    if (subCityId) {
      getPriorities();
    }
  }, [subCityId]);
  // Separate the data into two groups
  const urgentItems = list?.filter((item) => item.needsCollection);
  const monitoredItems = list?.filter((item) => !item.needsCollection);

  if (loading) {
    return (
      <div className="text-center p-5">
        <Spinner animation="border" variant="primary" />
        <p>Calculating Priorities...</p>
      </div>
    );
  }

  return (
    <div className="p-3">
      {/* SECTION 1: URGENT ACTION */}
      <Card className="shadow-sm border-0">
        <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Priority Collection Schedule</h5>
          <Badge bg="danger">{urgentItems.length} Areas Above Threshold</Badge>
        </Card.Header>
        <Card.Body>
          {urgentItems.length === 0 ? (
            <p className="text-center text-muted">
              No areas currently require urgent collection.
            </p>
          ) : (
            <Table hover responsive className="align-middle">
              <thead className="table-light">
                <tr>
                  <th>Kebele</th>
                  <th>Last Collection</th>
                  <th>Waste Fill Level</th>
                  <th>Citizen Requests</th>
                  <th>Priority Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {urgentItems.map((item) => (
                  <tr key={item.kebele_id}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td>
                      {new Date(item.last_collection_date).toLocaleDateString()}
                    </td>
                    <td style={{ width: "250px" }}>
                      <div className="small mb-1">{item.fillLevel}% Full</div>
                      <ProgressBar
                        now={item.fillLevel}
                        variant={item.fillLevel > 85 ? "danger" : "warning"}
                        style={{ height: "8px" }}
                      />
                    </td>
                    <td>
                      <Badge
                        pill
                        bg={item.request_count > 5 ? "danger" : "info"}
                      >
                        {item.request_count} Active
                      </Badge>
                    </td>
                    <td>
                      <span className="fs-5 fw-bold text-primary">
                        {item.priorityScore}
                      </span>
                    </td>
                    <td>
                      <Button variant="primary" size="sm">
                        Assign Association
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
      {/* SECTION 2: MONITORING */}
      <Card className="shadow-sm border-info mt-4">
        <Card.Header className="bg-info text-white text-opacity-75">
          <h5 className="mb-0">🔍 Monitoring (Below Threshold)</h5>
        </Card.Header>
        <Card.Body>
          <Table hover responsive size="sm" className="text-muted">
            <thead className="table-light">
              <tr>
                <th>Kebele</th>
                <th>Last Collection</th>
                <th>Waste Fill Level</th>
                <th>Status</th>
                <th>Priority Score</th>
                <th>Threshold Level</th>
              </tr>
            </thead>
            <tbody>
              {monitoredItems.map((item) => (
                <tr key={item.kebele_id}>
                  <td>{item.name}</td>
                  <td>
                    {new Date(item.last_collection_date).toLocaleDateString()}
                  </td>
                  <td style={{ width: "200px" }}>
                    <div className="small mb-1">{item.fillLevel}% Full</div>
                    <ProgressBar
                      now={item.fillLevel}
                      variant="info"
                      style={{ height: "5px" }}
                    />
                  </td>
                  <td>
                    <Badge bg="secondary">Stable</Badge>
                  </td>
                  <td>{item.priorityScore}</td>
                  <td>
                    <span className="small">
                      Threshold: {item.threshold_percent}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </div>
  );
};

export default PriorityKebeles;
