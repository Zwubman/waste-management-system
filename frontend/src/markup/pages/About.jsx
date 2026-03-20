

import React from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  Recycle, 
  Users, 
  Building2, 
  MapPin, 
  TrendingUp, 
  Shield, 
  Clock, 
  Leaf,
  Award,
  Target,
  Globe
} from 'lucide-react';

const About = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const stakeholders = [
    {
      icon: Users,
      title: "Citizens",
      description: "Submit waste collection requests, track service status, and receive timely notifications",
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      icon: Building2,
      title: "City Administrators",
      description: "Monitor city-wide waste management, allocate resources, and analyze operational data",
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      icon: MapPin,
      title: "Sub-City Administrators",
      description: "Manage kebele-level operations, coordinate associations, and handle local requests",
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      icon: Users,
      title: "Association Leaders",
      description: "Assign collection tasks, manage teams, and optimize daily operations",
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const features = [
    {
      icon: Target,
      title: "Smart Prioritization",
      description: "AI-powered algorithms prioritize requests based on urgency, location, and capacity"
    },
    {
      icon: Clock,
      title: "Real-time Tracking",
      description: "Monitor collection status from request to completion with live updates"
    },
    {
      icon: TrendingUp,
      title: "Analytics Dashboard",
      description: "Comprehensive insights for data-driven decision making and planning"
    },
    {
      icon: Shield,
      title: "Secure Access",
      description: "Role-based authentication ensuring data privacy and system integrity"
    },
    {
      icon: Leaf,
      title: "Environmental Impact",
      description: "Track carbon footprint reduction and recycling metrics"
    },
    {
      icon: Globe,
      title: "Scalable Architecture",
      description: "Built to grow with your city from single kebeles to metropolitan areas"
    }
  ];

  const stats = [
    { number: "50%", label: "Reduction in Collection Time", icon: Clock },
    { number: "95%", label: "Citizen Satisfaction", icon: Users },
    { number: "30%", label: "Cost Savings", icon: TrendingUp },
    { number: "80%", label: "Recycling Rate Increase", icon: Recycle }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section-about text-white py-5" 
        style={{ 
          background: 'linear-gradient(135deg, #2d6a4f 0%, #1b5e3f 100%)',
          minHeight: '60vh'
        }}>
        <Container fluid className="px-4 px-lg-5">
          <motion.div {...fadeInUp}>
            <Row className="align-items-center min-h-[50vh]">
              <Col lg={10} xl={11}>
                <h1 className="display-4 fw-bold mb-4">
                  Transforming Urban Waste Management
                  <span className="text-success-light"> Through Digital Innovation</span>
                </h1>
                <p className="lead mb-4">
                  A comprehensive digital ecosystem connecting citizens, administrators, and waste collection associations 
                  to create cleaner, smarter, and more sustainable cities.
                </p>
                <Row className="g-3">
                  <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                      <Card.Body className="p-4">
                        <div className="d-flex align-items-center mb-2">
                          <Target className="w-5 h-5 me-2 text-success" />
                          <h5 className="fw-bold mb-0">Mission</h5>
                        </div>
                        <ul className="mb-0 text-muted text-start" style={{ listStyleType: 'disc', paddingLeft: '1.25rem' }}>
                          <li>Connect citizens, kebeles, sub-cities, and city offices in one system.</li>
                          <li>Reduce collection delays through clear prioritization and coordination.</li>
                          <li>Support cleaner, healthier, and more sustainable urban environments.</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                      <Card.Body className="p-4">
                        <div className="d-flex align-items-center mb-2">
                          <Award className="w-5 h-5 me-2 text-primary" />
                          <h5 className="fw-bold mb-0">Value</h5>
                        </div>
                        <ul className="mb-0 text-muted text-start" style={{ listStyleType: 'disc', paddingLeft: '1.25rem' }}>
                          <li>Single source of truth for requests, status updates, and assignments.</li>
                          <li>Role-based access for secure, organized workflows and accountability.</li>
                          <li>Data insights for better planning, budgeting, and resource allocation.</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4}>
                    <Card className="border-0 shadow-sm h-100">
                      <Card.Body className="p-4">
                        <div className="d-flex align-items-center mb-2">
                          <TrendingUp className="w-5 h-5 me-2 text-warning" />
                          <h5 className="fw-bold mb-0">Advantage</h5>
                        </div>
                        <ul className="mb-0 text-muted text-start" style={{ listStyleType: 'disc', paddingLeft: '1.25rem' }}>
                          <li>Faster response time and improved service reliability for citizens.</li>
                          <li>Real-time visibility into progress from request to completion.</li>
                          <li>Reduced operational costs by optimizing routes and task assignment.</li>
                        </ul>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-light">
        <Container>
          <motion.div {...staggerContainer} initial="initial" animate="animate">
            <Row className="g-4">
              {stats.map((stat, index) => (
                <Col md={6} lg={3} key={index}>
                  <motion.div {...fadeInUp}>
                    <Card className="border-0 shadow-sm h-100 text-center p-4">
                      <div className={`${stat.color} mb-3`}>
                        <stat.icon className="w-8 h-8 mx-auto" />
                      </div>
                      <h2 className="fw-bold display-6">{stat.number}</h2>
                      <p className="text-muted">{stat.label}</p>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Stakeholders Section */}
      <section className="py-5">
        <Container>
          <motion.div {...fadeInUp}>
            <div className="text-center mb-5">
              <Badge bg="success" className="mb-3">Stakeholders</Badge>
              <h2 className="fw-bold display-5 mb-3">Connected Ecosystem</h2>
              <p className="lead text-muted">
                Bringing together all key players for seamless waste management coordination
              </p>
            </div>
          </motion.div>

          <motion.div {...staggerContainer} initial="initial" animate="animate">
            <Row className="g-4">
              {stakeholders.map((stakeholder, index) => (
                <Col lg={6} key={index}>
                  <motion.div {...fadeInUp}>
                    <Card className="border-0 shadow-sm h-100 p-4">
                      <Row className="align-items-center">
                        <Col md={3} className="text-center mb-3 mb-md-0">
                          <div className={`${stakeholder.bgColor} rounded-circle p-3 d-inline-block`}>
                            <stakeholder.icon className={`w-8 h-8 ${stakeholder.color}`} />
                          </div>
                        </Col>
                        <Col md={9}>
                          <h4 className="fw-bold mb-2">{stakeholder.title}</h4>
                          <p className="text-muted mb-0">{stakeholder.description}</p>
                        </Col>
                      </Row>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5 bg-light">
        <Container>
          <motion.div {...fadeInUp}>
            <div className="text-center mb-5">
              <Badge bg="primary" className="mb-3">Features</Badge>
              <h2 className="fw-bold display-5 mb-3">Powerful Capabilities</h2>
              <p className="lead text-muted">
                Advanced features designed to optimize every aspect of waste management
              </p>
            </div>
          </motion.div>

          <motion.div {...staggerContainer} initial="initial" animate="animate">
            <Row className="g-4">
              {features.map((feature, index) => (
                <Col md={6} lg={4} key={index}>
                  <motion.div {...fadeInUp}>
                    <Card className="border-0 shadow-sm h-100 p-4 text-center">
                      <div className="text-primary mb-3">
                        <feature.icon className="w-10 h-10 mx-auto" />
                      </div>
                      <h5 className="fw-bold mb-3">{feature.title}</h5>
                      <p className="text-muted small">{feature.description}</p>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="py-5">
        <Container>
          <motion.div {...fadeInUp}>
            <Row className="align-items-center">
              <Col lg={6}>
                <Badge bg="success" className="mb-3">Our Mission</Badge>
                <h2 className="fw-bold display-5 mb-4">
                  Building Sustainable Cities
                  <span className="text-success"> Through Technology</span>
                </h2>
                <div className="space-y-4">
                  <p className="lead">
                    We envision cities where waste management is efficient, transparent, and environmentally conscious. 
                    Our digital platform bridges the gap between citizens' needs and municipal services.
                  </p>
                  <p>
                    By leveraging data analytics, real-time tracking, and smart prioritization, we empower cities to 
                    make informed decisions that improve service delivery while reducing environmental impact.
                  </p>
                  <div className="d-flex gap-3 mt-4">
                    <div className="d-flex align-items-center">
                      <Recycle className="w-5 h-5 text-success me-2" />
                      <span>Eco-Friendly</span>
                    </div>
                    <div className="d-flex align-items-center">
                      <Shield className="w-5 h-5 text-primary me-2" />
                      <span>Secure & Reliable</span>
                    </div>
                  </div>
                </div>
              </Col>
              <Col lg={6} className="text-center">
                <div className="bg-gradient rounded-4 p-5">
                  <Leaf className="w-20 h-20 text-white mb-3" />
                  <h4 className="text-white fw-bold">Join the Movement</h4>
                  <p className="text-white mb-4">
                    Be part of the solution for cleaner, smarter cities
                  </p>
                  <Button variant="light" size="lg">
                    Get Started Today
                  </Button>
                </div>
              </Col>
            </Row>
          </motion.div>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 text-center text-white"
        style={{ 
          background: 'linear-gradient(135deg, #1b5e3f 0%, #2d6a4f 100%)'
        }}>
        <Container>
          <motion.div {...fadeInUp}>
            <h2 className="fw-bold display-5 mb-4">
              Ready to Transform Your City's Waste Management?
            </h2>
            <p className="lead mb-4">
              Join municipalities worldwide in creating cleaner, more efficient urban environments
            </p>
            <div className="d-flex gap-3 justify-content-center flex-wrap">
              <Button variant="light" size="lg" className="px-5">
                Request Demo
              </Button>
              <Button variant="outline-light" size="lg" className="px-5">
                Contact Us
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  );
};

export default About;

