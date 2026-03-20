const authService = require("../services/auth.service");

// Register
async function register(req, res) {
  try {
    const result = await authService.register(req.body);
    res.status(201).json(result);
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
}

// Login
async function login(req, res) {
  try {
    const result = await authService.login(req.body);
    res.status(200).json(result);
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
}

// Forgot password
async function forgotPassword(req, res) {
  try {
    const result = await authService.forgotPassword(req.body);
    res.status(200).json(result);
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
}

// Reset password
async function resetPassword(req, res) {
  try {
    const result = await authService.resetPassword({
      ...req.body,
      ...req.query,
    });
    res.status(200).json(result);
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({ error: err.message });
  }
}

// Ping
function ping(req, res) {
  res.json({ message: "Swagger is working 🎉" });
}

module.exports = {
  register,
  login,
  forgotPassword,
  resetPassword,
  ping,
};
