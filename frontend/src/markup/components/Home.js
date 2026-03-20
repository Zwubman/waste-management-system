// import React from "react";
// import { Container, Row, Col, Button, Card, Navbar, Nav } from "react-bootstrap";

// export default function Home() {
//   return (
//     <div>
//       {/* the first */}
//      <div>
//       {/* NAVBAR */}
//       {/* <Navbar bg="light" expand="lg" fixed="top" className="shadow-sm">
//         <Container>
//           <Navbar.Brand className="fw-bold text-success">
//             Digital Waste Management
//           </Navbar.Brand>
//           <Navbar.Toggle />
//           <Navbar.Collapse>
//             <Nav className="ms-auto">
//               <Nav.Link href="#features">Features</Nav.Link>
//               <Nav.Link href="#how">How It Works</Nav.Link>
//               <Nav.Link href="#contact">Contact</Nav.Link>
//               <Button variant="success" className="ms-lg-3">
//                 Get Started
//               </Button>
//             </Nav>
//           </Navbar.Collapse>
//         </Container>
//       </Navbar> */}

//       {/* HERO SECTION */}
//       <section className="bg-success text-white py-5" style={{ marginTop: "56px" }}>
//         <Container>
//           <Row className="align-items-center">
//             <Col md={6}>
//               <h1 className="fw-bold display-5">
//                 Smarter Cities Through
//                 <br />
//                 Digital Waste Management
//               </h1>
//               <p className="mt-3">
//                 A modern system to manage waste collection, prioritization,
//                 associations, and resources efficiently across kebeles and
//                 sub-cities.
//               </p>
//               <div className="mt-4">
//                 <Button variant="light" className="me-3 fw-semibold">
//                   Request Service
//                 </Button>
//                 <Button variant="outline-light" className="fw-semibold">
//                   Admin Login
//                 </Button>
//               </div>
//             </Col>
//             <Col md={6} className="text-center mt-4 mt-md-0">
//               <img
//                 src="https://cdn-icons-png.flaticon.com/512/2917/2917995.png"
//                 alt="Waste Management"
//                 style={{ maxWidth: "80%" }}
//               />
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="py-5">
//         <Container>
//           <h2 className="text-center fw-bold mb-5">
//             Core System Features
//           </h2>
//           <Row className="g-4">
//             {["Kebele Management", "Priority Scheduling", "Associations", "Resource Tracking"].map(
//               (feature, index) => (
//                 <Col md={6} lg={3} key={index}>
//                   <Card className="h-100 shadow-sm border-0">
//                     <Card.Body className="text-center">
//                       <div className="fs-1 mb-3">♻️</div>
//                       <Card.Title className="fw-bold">
//                         {feature}
//                       </Card.Title>
//                       <Card.Text className="text-muted mt-2">
//                         Digitally manage and monitor {feature.toLowerCase()} with
//                         transparency and efficiency.
//                       </Card.Text>
//                     </Card.Body>
//                   </Card>
//                 </Col>
//               )
//             )}
//           </Row>
//         </Container>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how" className="bg-light py-5">
//         <Container>
//           <Row className="align-items-center">
//             <Col md={6}>
//               <h2 className="fw-bold">How the System Works</h2>
//               <ul className="mt-3">
//                 <li>Citizens submit waste collection requests</li>
//                 <li>Requests are prioritized by kebele & urgency</li>
//                 <li>Associations are assigned automatically</li>
//                 <li>Resources and progress are tracked digitally</li>
//               </ul>
//             </Col>
//             <Col md={6} className="text-center">
//               <img
//                 src="https://cdn-icons-png.flaticon.com/512/4341/4341139.png"
//                 alt="Workflow"
//                 style={{ maxWidth: "75%" }}
//               />
//             </Col>
//           </Row>
//         </Container>
//       </section>

//       {/* CALL TO ACTION
//       <section className="py-5 text-center">
//         <Container>
//           <h2 className="fw-bold">Build a Cleaner, Smarter City</h2>
//           <p className="text-muted mt-2">
//             Empower municipalities with data-driven waste management solutions.
//           </p>
//           <Button variant="success" size="lg" className="mt-3">
//             Launch the System
//           </Button>
//         </Container>
//       </section> */}

//       {/* FOOTER */}
//       <footer className="bg-dark text-light py-4">
//         <Container className="text-center">
//           <p className="mb-1">© 2026 Digital Waste Management System</p>
//           <small className="text-muted">
//             Designed for smart cities & sustainable environments
//           </small>
//         </Container>
//       </footer>
//      </div>
//      {/* the second */}
//     </div>
//   );
// }

import React from 'react';
import { Container, Row, Col, Button, Card, Navbar, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import heroBg from '../../assets/images/banner.png';
import footerBg from '../../assets/images/leafe.png';
 // Custom styles for gradients and backgrounds

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <header className="hero-section text-white d-flex align-items-center"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${heroBg})` }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">
                Smart Digital <span className="text-success-light">Waste Management</span> System
              </h1>
              <p className="lead">
                Efficient, Sustainable, and Intelligent Waste Management for Your City.
              </p>
              <div className="mt-4">
                <Button variant="success" size="lg" className="me-3 px-4" onClick={() => navigate('/register')}>Get Started</Button>
                <Button variant="outline-light" size="lg" className="px-4" onClick={() => navigate('/about')}>Learn More</Button>
              </div>
            </Col>
            <Col md={6} className="text-center d-none d-md-block">
              {/* Add your waste collector image here */}
              {/* <img src="path-to-your-collector-image.png" alt="Waste Management" className="img-fluid hero-img" /> */}
            </Col>
          </Row>
        </Container>
      </header>

      {/* Features Section */}
      <section className="features-section py-5 bg-light">
        <Container className="text-center">
          <h2 className="fw-bold mb-2">Key Features</h2>
          <p className="text-muted mb-5">Transforming Waste Management In Your Community</p>
          
          <Row g={4}>
            {[
              { title: "Kebele Management", text: "Track and manage waste collection by Kebele and Sub-City.", icon: "📍" },
              { title: "Smart Priority Areas", text: "Identify and focus on high-priority waste zones.", icon: "🎯" },
              { title: "Stakeholder Access", text: "Access for Administrators, Collectors & Associations.", icon: "👥" },
              { title: "Sustainability & Recycling", text: "Promote eco-friendly practices and recycling.", icon: "♻️" }
            ].map((feature, idx) => (
              <Col md={6} lg={6} key={idx} className="mb-4">
                <Card className="h-100 border-0 shadow-sm p-4 text-start">
                  <Row className="align-items-center">
                    <Col xs={3} className="text-center fs-1 text-success">
                       {feature.icon}
                    </Col>
                    <Col xs={9}>
                      <Card.Title className="fw-bold">{feature.title}</Card.Title>
                      <Card.Text className="text-muted small">{feature.text}</Card.Text>
                    </Col>
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 text-center text-white"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${footerBg})` }}>
        <Container>
          <h2 className="fw-bold">Build a Cleaner & Smarter City</h2>
          <p className="mb-4">Join us in creating a sustainable future today.</p>
          <Button variant="warning" size="lg" className="px-5 py-3 text-white fw-bold shadow">
            Request a Demo
          </Button>
        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-3">
        <Container className="d-flex justify-content-between align-items-center">
          <small>© 2024 Digital Waste Management System. All rights reserved.</small>
          <div className="footer-links">
            <a href="#about" className="text-white text-decoration-none mx-2 small">About</a>
            <a href="#services" className="text-white text-decoration-none mx-2 small">Services</a>
            <a href="#contact" className="text-white text-decoration-none mx-2 small">Contact</a>
          </div>
        </Container>
      </footer>
    </div>
  );
};

export default Home;