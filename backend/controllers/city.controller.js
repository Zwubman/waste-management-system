const cityAdminService = require("../services/city.service");

// Resource Requests
async function getResourceRequests(req, res) {
  try {
    const result = await cityAdminService.getResourceRequests(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

async function updateResourceRequest(req, res) {
  try {
    const result = await cityAdminService.updateResourceRequest(
      req.params.id,
      req.body
    );
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Policies
async function getPolicies(req, res) {
  try {
    const result = await cityAdminService.getPolicies(req.query);
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

async function createPolicy(req, res) {
  try {
    const result = await cityAdminService.createPolicy(
      req.user.id,
      req.body
    );
    res.status(201).json({ success: true, ...result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

async function updatePolicy(req, res) {
  try {
    const result = await cityAdminService.updatePolicy(
      req.params.id,
      req.body
    );
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

async function deletePolicy(req, res) {
  try {
    const result = await cityAdminService.deletePolicy(req.params.id);
    res.json({ success: true, ...result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Dashboard & Analytics
async function getDashboard(req, res) {
  try {
    const result = await cityAdminService.getDashboard();
    res.json({ success: true, data: result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

async function getSubCities(req, res) {
  try {
    const result = await cityAdminService.getSubCities();
    res.json({ success: true, data: result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

async function getSubCitySummary(req, res) {
  try {
    const result = await cityAdminService.getSubCitySummary(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Create subcity
async function createSubcity(req, res) {
  try {
    const { name } = req.body;
    
    if (!name) {
      return res.status(400).json({
        success: false,
        error: "Subcity name is required"
      });
    }

    const result = await cityAdminService.createSubcity({ name });
    res.status(201).json({
      success: true,
      message: "Subcity created successfully",
      data: result,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

// Create subcity admin
async function createSubcityAdmin(req, res) {
  try {
    const { sub_city_id, first_name, last_name, email, password, phone_number } = req.body;
    
    if (!sub_city_id || !first_name || !last_name) {
      return res.status(400).json({
        success: false,
        error: "sub_city_id, first_name, and last_name are required"
      });
    }

    // For subcity admin creation, we need email and password to create the user
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "email and password are required to create subcity admin user account"
      });
    }

    const result = await cityAdminService.createSubcityAdmin({
      sub_city_id,
      first_name,
      last_name,
      email,
      password,
      phone_number
      // user_id is not provided - will be created in the service
    });
    
    res.status(201).json({
      success: true,
      message: "Subcity admin created successfully",
      data: result,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

// Get subcities with their admin details
async function getSubCitiesWithAdmins(req, res) {
  try {
    const result = await cityAdminService.getSubCitiesWithAdmins();
    res.status(200).json({
      success: true,
      data: result,
      count: result.length,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

// Delete subcity
async function deleteSubcity(req, res) {
  try {
    const { id } = req.params;
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Subcity ID is required"
      });
    }

    const result = await cityAdminService.deleteSubcity(id);
    res.status(200).json({
      success: true,
      message: "Subcity deleted successfully",
      data: result,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

module.exports = {
  getDashboard,
  getSubCities,
  getSubCitiesWithAdmins,
  getSubCitySummary,
  getResourceRequests,
  updateResourceRequest,
  getPolicies,
  createPolicy,
  updatePolicy,
  deletePolicy,
  createSubcity,
  createSubcityAdmin,
  deleteSubcity,
};
