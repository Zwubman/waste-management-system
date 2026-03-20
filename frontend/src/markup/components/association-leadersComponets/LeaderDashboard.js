import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Form, Badge, Alert } from "react-bootstrap";
import associationService from "../../../services/association.service";
import PublicHeader from "../header/PublichHeader";
import { useAuth } from "../../../contexts/AuthContext";

const LeaderDashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("We are arriving in 20 minutes. Please prepare your waste!");

  const associationId = user?.association_id;

  const loadTask = async () => {
    try {
      if (!associationId) {
        setTask(null);
        return;
      }
      const data = await associationService.getAssignedTask(associationId);
      setTask(data.task_id ? data : null);
    } catch (err) {
      console.error("Error loading task:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    setLoading(true);
    loadTask();
  }, [authLoading, associationId]);

  const handleStatusChange = async (newStatus) => {
    try {
      await associationService.updateStatus(task.task_id, newStatus);
      loadTask(); // Refresh UI
    } catch (err) {
      alert("Status update failed");
    }
  };

  if (authLoading || loading) return <div className="p-5 text-center">Loading Dashboard...</div>;

  if (!associationId) {
    return (
      <>
        <PublicHeader />
        <Container fluid className="p-4 bg-light min-vh-100" style={{ paddingTop: '70px' }}>
          <Alert variant="warning">Association is not linked to your account yet.</Alert>
        </Container>
      </>
    );
  }

  return (
    <>
      <PublicHeader />
      <Container fluid className="p-4 bg-light min-vh-100" style={{ paddingTop: '70px' }}>
        <h3 className="mb-4 fw-bold">Association Dispatch Panel</h3>
      
        <Row>
          {/* LEFT: MISSION CONTROL (70%) */}
          <Col lg={8}>
            <Card className="shadow-sm border-0 mb-4 p-3">
              <Card.Body>
                {!task ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No active tasks assigned yet.</p>
                  </div>
                ) : (
                  <>
                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div>
                        <h2 className="fw-bold">{task.kebele_name}</h2>
                        <p className="text-muted mb-0">Task ID: #{task.task_id}</p>
                      </div>
                      <Badge bg={task.status === 'ASSIGNED' ? 'secondary' : 'primary'} className="p-2 fs-6">
                        {task.status}
                      </Badge>
                    </div>

                    {/* STEP 1: ASSIGNED STATE */}
                    {task.status === 'ASSIGNED' && (
                      <div className="text-center p-4 bg-light rounded">
                        <h5>New Task Received!</h5>
                        <Button variant="primary" size="lg" className="mt-3 px-5" onClick={() => handleStatusChange('ACCEPTED')}>
                          Accept Task
                        </Button>
                      </div>
                    )}

                    {/* STEP 2: ACCEPTED STATE */}
                    {task.status === 'ACCEPTED' && (
                      <div>
                        <Alert variant="info" className="mb-4">
                          <strong>Step 1:</strong> Notify the residents before moving to the location.
                        </Alert>
                        <Form.Group className="mb-3">
                          <Form.Label className="fw-bold">Resident Broadcast Message</Form.Label>
                          <Form.Control as="textarea" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
                        </Form.Group>
                        {/* <Button variant="info" className="text-white mb-4" onClick={handleNotify}>
                          📢 Send Notification
                        </Button> */}
                        <hr />
                        <div className="text-end">
                          <Button variant="success" size="lg" onClick={() => handleStatusChange('IN_PROGRESS')}>
                            Start Collection Trip →
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: IN PROGRESS STATE */}
                    {task.status === 'IN_PROGRESS' && (
                      <div className="text-center p-5">
                        <div className="spinner-grow text-success mb-3" role="status"></div>
                        <h4>Collection in Progress...</h4>
                        <p className="text-muted">Mark this task as finished once the area is clean.</p>
                        <Button variant="dark" size="lg" className="mt-3 px-5" onClick={() => handleStatusChange('COMPLETED')}>
                          Mark as Completed
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>

          {/* RIGHT: ASSOCIATION INFO (30%) */}
          <Col lg={4}>
            <Card className="shadow-sm border-0">
              <Card.Header className="bg-white fw-bold py-3">Association Information</Card.Header>
              <Card.Body>
                <p><strong>Name:</strong> {task?.association_name || "Assigned Association"}</p>
                <p><strong>Sub-City:</strong> Arada</p>
                <hr />
                <div className="small text-muted">
                  <p>Ensure all safety protocols are followed during collection.</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default LeaderDashboard;