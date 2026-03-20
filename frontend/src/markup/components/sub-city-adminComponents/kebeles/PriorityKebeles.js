import React, { useState, useEffect } from "react";
import {
  Table,
  ProgressBar,
  Badge,
  Button,
  Card,
  Spinner,
  Modal,
  Form,
} from "react-bootstrap";
import priorityService from "../../../../services/priority.service";
import associationService from "../../../../services/association.service";
import taskService from "../../../../services/taskCollection.service";

const PriorityKebeles = () => {
  const [list, setList] = useState([]);
  const [activeTasks, setActiveTasks] = useState([]); // New state for monitoring
  const [loading, setLoading] = useState(true);

  const [associations, setAssociations] = useState([]);
  const [loadingAssocs, setLoadingAssocs] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [selectedKebele, setSelectedKebele] = useState(null);
  const [selectedAssocId, setSelectedAssocId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const subCityId = 1;

  // Flow 1: Priority Calculation Workflow
  const getPriorities = async () => {
    setLoading(true);
    const data = await priorityService.fetchPriorityList(subCityId);
    setList(data || []);
    setLoading(false);
  };

  // Flow 2: Collection Task Management Workflow
  const getActiveTasks = async () => {
    try {
      const data = await taskService.fetchActiveTasks(subCityId);
      setActiveTasks(data || []);
    } catch (err) {
      console.error("Task service failed", err);
    }
  };

  // Call them independently on mount
  useEffect(() => {
    if (subCityId) {
      getPriorities(); // Priority Microservice
      getActiveTasks(); // Collection Task Microservice
    }
  }, [subCityId]);

  const handleStartAssignment = async (kebele) => {
    setSelectedKebele(kebele);
    setShowModal(true);
    setLoadingAssocs(true);

    try {
      const data = await associationService.fetchAssociations(
        kebele.sub_city_id,
      );
      setAssociations(data);
    } catch (error) {
      console.error("Failed to fetch associations");
    } finally {
      setLoadingAssocs(false);
    }
  };

  const handleConfirmAssignment = async () => {
    if (!selectedAssocId) return alert("Please select an association");

    setSubmitting(true);
    try {
      const result = await taskService.assignTask({
        kebele_id: selectedKebele.kebele_id,
        association_id: selectedAssocId,
        sub_city_id: subCityId,
        priority_score: selectedKebele.priorityScore,
      });
      if (result.success) {
        alert("Task assigned successfully.");
      }
      setShowModal(false);
      setSelectedAssocId("");
      getPriorities(); // Update Priority List View
      getActiveTasks(); // Update Active Tasks View
    } catch (error) {
      alert("Failed to assign task.");
    } finally {
      setSubmitting(false);
    }
  };

  const urgentItems = list?.filter((item) => item.needsCollection);
  const monitoredItems = list?.filter((item) => !item.needsCollection);

  if (loading)
    return (
      <div className="text-center p-5">
        <Spinner animation="border" />
        <p>Calculating Priorities...</p>
      </div>
    );

  return (
    <div className="p-3">
      {/* SECTION 1: URGENT ACTION */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Header className="bg-dark text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Priority Collection Schedule</h5>
          <Badge bg="danger">{urgentItems.length} Areas Above Threshold</Badge>
        </Card.Header>
        <Card.Body>
          <Table hover responsive className="align-middle">
            <thead className="table-light">
              <tr>
                <th>Kebele</th>
                <th>Last Collection</th>
                <th>Waste Fill Level</th>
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
                  <td>
                    <ProgressBar
                      now={item.fillLevel}
                      variant="danger"
                      label={`${item.fillLevel}%`}
                    />
                  </td>
                  <td>
                    {/* START ASSIGNMENT FLOW ON CLICK */}
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleStartAssignment(item)}
                    >
                      Assign Association
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
      {/* SECTION 2: ACTIVE DISPATCH MONITOR (THE NEW PART) */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Header className="bg-success text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Active Dispatch Monitor</h5>
          <Badge bg="light" text="dark">
            {activeTasks.length} In Progress
          </Badge>
        </Card.Header>
        <Card.Body>
          {activeTasks.length === 0 ? (
            <p className="text-center text-muted py-3">
              No active collections assigned yet.
            </p>
          ) : (
            <Table hover responsive className="align-middle">
              <thead className="table-secondary">
                <tr>
                  <th>Kebele</th>
                  <th>Assigned Group</th>
                  <th>Status</th>
                  <th>Assigned At</th>
                </tr>
              </thead>
              <tbody>
                {activeTasks.map((task) => (
                  <tr key={task.task_id}>
                    <td>
                      <strong>{task.kebele_name}</strong>
                    </td>
                    <td>{task.association_name}</td>
                    <td>
                      <Badge
                        bg={task.status === "ASSIGNED" ? "info" : "warning"}
                      >
                        {task.status}
                      </Badge>
                    </td>
                    <td>{new Date(task.created_at).toLocaleTimeString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
      {/* SECTION 3: MONITORING */}
      <Card className="shadow-sm border-info my-4">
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
      {/* SECTION 4: ASSIGNMENT MODAL for the priority kebele */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Assign Association: {selectedKebele?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loadingAssocs ? (
            <div className="text-center">
              <Spinner animation="border" size="sm" /> Loading Associations...
            </div>
          ) : (
            <Form.Group>
              <Form.Label>Select available group for dispatch:</Form.Label>
              <Form.Select
                value={selectedAssocId}
                onChange={(e) => setSelectedAssocId(e.target.value)}
              >
                <option value="">-- Choose Association --</option>
                {associations.map((assoc) => (
                  <option
                    key={assoc.association_id}
                    value={assoc.association_id}
                  >
                    {assoc.association_name} ({assoc.truck_count} Trucks)
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="success"
            onClick={handleConfirmAssignment}
            disabled={submitting || !selectedAssocId}
          >
            {submitting ? "Assigning..." : "Confirm Assignment"}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default PriorityKebeles;
