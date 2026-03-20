import React, { useState } from "react";
import "./sub-cityAdminLayout.css";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../../../components/sub-city-adminComponents/adminSidebar/adminSidebar";
import { Button } from "react-bootstrap";
import { FaBars } from "react-icons/fa";
import PublicHeader from "../../../components/header/PublichHeader";

const SubCityAdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="admin-layout">
      <PublicHeader />
      {/* Mobile top bar */}
      <div className="mobile-topbar d-md-none">
        <Button variant="primary" onClick={() => setSidebarOpen(true)}>
          <FaBars />
        </Button>
        <span className="ms-3 fw-semibold">Sub-City Admin</span>
      </div>
      <div className="d-flex admin-layout" style={{ paddingTop: '70px' }}>
        {/* Sidebar */}
        <AdminSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          className="sidebar"
        />

        {/* Main content */}
        <main className="content p-4 bg-light mb-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default SubCityAdminLayout;
