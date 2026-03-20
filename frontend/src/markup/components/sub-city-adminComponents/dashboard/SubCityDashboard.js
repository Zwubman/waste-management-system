import React, { useState, useEffect } from "react";

import {

  Table,

  ProgressBar,

  Badge,

  Card,

  Row,

  Col,

  Spinner,

} from "react-bootstrap";

import { FaBuilding, FaStar, FaTruck, FaUsers } from "react-icons/fa";

import Statcard from "./Statcard";

import "./dashboard.css";

import kebeleService from "../../../../services/kebele.service";

import associationService from "../../../../services/association.service";



const SubCityDashboard = () => {

  const [kebeles, setKebeles] = useState([]);

  const [associations, setAssociations] = useState([]);

  const [loading, setLoading] = useState(true);

  const subCityId = 1;

  useEffect(() => {

    const loadData = async () => {

      setLoading(true);

      try {

        const [kebeleData, assocData] = await Promise.all([

          kebeleService.fetchKebelesBySubCity(subCityId),

          associationService.fetchAssociations(subCityId),

        ]);

        setKebeles(kebeleData);

        setAssociations(assocData);

      } catch (error) {

        console.error("Dashboard Load Error:", error);

      } finally {

        setLoading(false);

      }

    };

    loadData();

  }, [subCityId]);



  if (loading)

    return (

      <div className="text-center p-5">

        <Spinner animation="border" />

      </div>

    );

  return (

    <>

      <h4 className="mb-4">Sub-City Admin Dashboard</h4>



      <Row className="g-3 mb-4">

        <Col md={3}>

          <Statcard

            title="Total Kebeles"

            value="12"

            subtitle="Kebeles Managed"

            icon={<FaBuilding />}

            bg="bg-success"

            link="/subcity/admin/kebeles"

          />

        </Col>



        <Col md={3}>

          <Statcard

            title="Priority Kebeles"

            value="4"

            subtitle="Scheduled Today"

            icon={<FaStar />}

            bg="bg-warning"

            link="/subcity/admin/priority-kebeles"

          />

        </Col>



        <Col md={3}>

          <Statcard

            title="Active Associations"

            value="3"

            subtitle="Associations"

            icon={<FaTruck />}

            bg="bg-primary"

            link="/subcity/admin/associations"

          />

        </Col>



        <Col md={3}>

          <Statcard

            title="Citizen Requests"

            value="8"

            subtitle="New Requests"

            icon={<FaUsers />}

            bg="bg-info"

            link="/subcity/admin/collection-requests"

          />

        </Col>

      </Row>



      {/* Other dashboard tables here (NO MAP) */}

      <Row className="g-4 mb-4">

        {/* LEFT: KEBELE STATUS TABLE */}

        <Col md={7}>

          <Card className="shadow-sm border-0 h-100">

            <Card.Header className="bg-white py-3 border-0">

              <h6 className="mb-0 fw-bold text-dark">Kebele Status</h6>

            </Card.Header>

            <Card.Body>

              <Table hover responsive size="sm" className="align-middle">

                <thead className="text-muted small border-bottom">

                  <tr>

                    <th className="fw-normal pb-2">Kebele</th>

                    <th className="fw-normal pb-2">Type</th>

                    <th className="fw-normal pb-2">Population</th>

                    {/* <th className="fw-normal pb-2">Status</th> */}

                  </tr>

                </thead>

                <tbody>

                  {kebeles.map((k) => (

                    <tr key={k.kebele_id} className="border-bottom-0">

                      <td className="py-3 small">{k.name}</td>

                      <td className="small">{k.kebele_type}</td>

                      <td className="small">

                        {k.population?.toLocaleString()}

                      </td>

                      {/* <td>

                        <Badge

                          bg={

                            k.fillLevel > 80

                              ? "danger"

                              : k.fillLevel > 50

                                ? "warning"

                                : "success"

                          }

                          className="rounded-1 fw-normal px-2"

                          style={{ fontSize: "0.7rem" }}

                        >

                          {k.fillLevel > 80

                            ? "Full"

                            : k.fillLevel > 50

                              ? "Warning"

                              : "Normal"}

                        </Badge>

                      </td> */}

                    </tr>

                  ))}

                </tbody>

              </Table>

            </Card.Body>

          </Card>

        </Col>



        {/* RIGHT: ASSOCIATION PERFORMANCE LIST */}

        <Col md={5}>

          <Card className="shadow-sm border-0 h-100">

            <Card.Header className="bg-white py-3 border-0">

              <h6 className="mb-0 fw-bold text-dark">

                Association Performance

              </h6>

            </Card.Header>

            <Card.Body>

              {associations.map((assoc) => (

                <div key={assoc.association_id} className="mb-4">

                  <div className="d-flex justify-content-between mb-1">

                    <span className="small fw-bold">

                      {assoc.association_name}

                    </span>

                    <span className="text-muted small">

                      {assoc.truck_count} Trucks, {assoc.worker_count} Workers

                    </span>

                  </div>

                  {/* Performance score represented as a progress bar as per design */}

                  <ProgressBar

                    now={assoc.truck_count && assoc.worker_count ? 75 : 40}

                    variant="info"

                    style={{ height: "6px" }}

                    className="rounded-pill"

                  />

                </div>

              ))}

            </Card.Body>

          </Card>

        </Col>

      </Row>

    </>

  );

};



export default SubCityDashboard;

