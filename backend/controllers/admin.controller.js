const adminService = require("../services/admin.service");

// Get pending Association leaders
async function getPendingAssociationLeaders(req, res) {
  try {
    const result = await adminService.getPendingAssociationLeaders();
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

// Approve Association leader
async function approveAssociationLeader(req, res) {
  try {
    const result = await adminService.approveAssociationLeader(req.body);
    res.status(200).json({
      success: true,
      message: "Association leader approved successfully",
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

// Reject Association leader
async function rejectAssociationLeader(req, res) {
  try {
    await adminService.rejectAssociationLeader(req.body);
    res.status(200).json({
      success: true,
      message: "Association leader approval revoked",
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
}

// Get all Association leaders
async function getAllAssociationLeaders(req, res) {
  try {
    const { status } = req.query;
    const result = await adminService.getAllAssociationLeaders(status);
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

module.exports = {
  getPendingAssociationLeaders,
  approveAssociationLeader,
  rejectAssociationLeader,
  getAllAssociationLeaders,
};
