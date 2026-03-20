import React, { useState } from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaMapMarkerAlt,
  FaUsers,
  FaTruck,
  FaBell,
  FaChartBar,
  FaCog,
  FaBars,
  FaChevronDown,
} from "react-icons/fa";
import "./adminSidebar.css";

const AdminSidebar = ({ isOpen, onClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <div
        className={`admin-sidebar ${collapsed ? "collapsed" : ""} ${
          isOpen ? "mobile-open" : ""
        }`}
      >
        {/* Close button (mobile only) */}
        <div className="sidebar-close d-md-none" onClick={onClose}>
          ✖
        </div>
        {/* Icon Rail */}
        <div className="icon-rail">
          <FaBars
            className="rail-icon toggle-btn"
            onClick={() => setCollapsed(!collapsed)}
          />
          <FaHome className="rail-icon" />
          <FaMapMarkerAlt className="rail-icon" />
          <FaTruck className="rail-icon" />
          <FaUsers className="rail-icon" />
          <FaBell className="rail-icon" />
          <FaChartBar className="rail-icon" />
        </div>

        {/* Main Sidebar */}
        <div className="sidebar-content">
          <h6 className="sidebar-title">SUB-CITY ADMIN</h6>

          <Nav className="flex-column">
            {/* Dashboard */}
            <Nav.Link as={Link} to="/subcity/admin/dashboard">
              <FaHome className="menu-icon" />
              Dashboard
            </Nav.Link>

            {/* Manage Kebeles */}
            <div className="submenu">
              <Nav.Link onClick={() => toggleMenu("kebele")}>
                <FaMapMarkerAlt className="menu-icon" />
                Manage Kebeles
                <FaChevronDown className="submenu-arrow" />
              </Nav.Link>

              {openMenu === "kebele" && (
                <div className="submenu-items">
                  <Nav.Link as={Link} to="/subcity/admin/add-kebele">
                    Add Kebele
                  </Nav.Link>
                  <Nav.Link as={Link} to="/subcity/admin/kebeles">
                    Kebele List
                  </Nav.Link>
                  <Nav.Link as={Link} to="/subcity/admin/priority-kebeles">
                    Priority Kebeles
                  </Nav.Link>
                </div>
              )}
            </div>

            {/* Manage Associations */}
            <div className="submenu">
              <Nav.Link onClick={() => toggleMenu("association")}>
                <FaTruck className="menu-icon" />
                Manage Associations
                <FaChevronDown className="submenu-arrow" />
              </Nav.Link>

              {openMenu === "association" && (
                <div className="submenu-items">
                  <Nav.Link as={Link} to="/subcity/admin/add-association">
                    Add Association
                  </Nav.Link>
                  <Nav.Link as={Link} to="/subcity/admin/associations">
                    Associations List
                  </Nav.Link>
                </div>
              )}
            </div>

            {/* Manage Citizens */}
            <div className="submenu">
              <Nav.Link onClick={() => toggleMenu("citizen")}>
                <FaUsers className="menu-icon" />
                Manage Citizens
                <FaChevronDown className="submenu-arrow" />
              </Nav.Link>

              {openMenu === "citizen" && (
                <div className="submenu-items">
                  <Nav.Link as={Link} to="/subcity/admin/add-citizen">
                    Add Citizen
                  </Nav.Link>
                  <Nav.Link as={Link} to="/subcity/citizens">
                    Citizens List
                  </Nav.Link>
                  <Nav.Link as={Link} to="/subcity/admin/collection-requests">
                    Collection Requests
                  </Nav.Link>
                </div>
              )}
            </div>
            {/* Request */}
            <Nav.Link as={Link} to="/subcity/admin/requests">
              <FaBell className="menu-icon" />
              Requests
            </Nav.Link>

            {/* Reports */}
            <Nav.Link as={Link} to="/subcity/admin/reports">
              <FaChartBar className="menu-icon" />
              Reports
            </Nav.Link>

            {/* Settings */}
            <Nav.Link as={Link} to="/subcity/settings">
              <FaCog className="menu-icon" />
              Settings
            </Nav.Link>
          </Nav>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;
