import { Card } from "react-bootstrap";

import { Link } from "react-router-dom";

import { Row, Col } from "react-bootstrap";



const Statcard = ({ title, value, subtitle, icon, bg, link }) => {

  return (

    <Link to={link} style={{ textDecoration: "none" }}>

      <Card

        className={`text-white ${bg} shadow-sm h-100 stat-card stat-card:hover`}

      >

        <Card.Body className="d-flex justify-content-between align-items-center">

          <div>

            <Row>

              <Col md={3}>

                <div className="fs-1 opacity-75">{icon}</div>

              </Col>

              <Col md={9}>

                <Card.Title className="mb-1">{title}</Card.Title>

                <div className="d-flex justify-content-between align-items-center">

                  <h4 className="mb-0">{value}</h4>

                  <small>{subtitle}</small>

                </div>

              </Col>

            </Row>

          </div>

        </Card.Body>

      </Card>

    </Link>

  );

};



export default Statcard;

