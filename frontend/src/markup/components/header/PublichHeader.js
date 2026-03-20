import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../../../contexts/AuthContext";
import "./publicHeader.css";

const PublicHeader = () => {
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <Navbar
      bg="success"
      variant="dark"
      expand="md"
      fixed="top"
      className="public-navbar"
    >
      <Container>
        {/* Brand */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <span className="logo-icon">🗑️</span>
          <span className="ms-2 fw-semibold">
            Digital Waste Management System
          </span>
        </Navbar.Brand>

        {/* Hamburger */}
        <Navbar.Toggle aria-controls="public-navbar-nav" />

        {/* Collapsible Menu */}
        <Navbar.Collapse id="public-navbar-nav">
          <Nav className="ms-auto text-center">
            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>
            <Nav.Link as={Link} to="/contact">
              Contact
            </Nav.Link>

            {/* Show Login/Register only when not authenticated */}
            {!isAuthenticated && (
              <>
                <Nav.Link as={Link} to="/login" className="login-link">
                  Login
                </Nav.Link>

                <Nav.Link as={Link} to="/register" className="register-link">
                  Register
                </Nav.Link>
              </>
            )}

            {/* Show user info and logout when authenticated */}
            {isAuthenticated && (
              <>
                <Nav.Link onClick={handleLogout} className="logout-link ms-5">
                  <span style={{ fontSize: '1.2em', marginRight: '5px' }}>→</span>
                  Logout
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default PublicHeader;
