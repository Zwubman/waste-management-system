const customerService = require("../services/customer.service");

// Get customer profile
async function getProfile(req, res) {
  try {
    const userId = req.user.id;
    const data = await customerService.getProfile(userId);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Send customer request
async function sendRequest(req, res) {
  try {
    const userId = req.user.id;
    const result = await customerService.sendRequest(userId, req.body);

    res.status(201).json({
      success: true,
      message: "Request submitted successfully",
      data: result,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Get customer waste requests
async function getWasteRequests(req, res) {
  try {
    const user = req.user;
    const data = await customerService.getWasteRequests(user);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Edit customer profile
async function editProfile(req, res) {
  try {
    const userId = req.user.id;
    await customerService.editProfile(userId, req.body);

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

module.exports = {
  getProfile,
  sendRequest,
  getWasteRequests,
  editProfile,
};
