const authService = require("../services/auth.service");

async function register(req, res) {
    try {
        const result = await authService.register(req.body);
        res.status(201).json(result);
    } catch (err) {
        res.status(err.statusCode || 500).json({ error: err.message });
    }
}

async function login(req, res) {
    try {
        const result = await authService.login(req.body);
        res.status(200).json(result);
    } catch (err) {
        res.status(err.statusCode || 500).json({ error: err.message });
    }
}

async function forgotPassword(req, res) {
    try {
        const result = await authService.forgotPassword(req.body);
        res.status(200).json(result);
    } catch (err) {
        res.status(err.statusCode || 500).json({ error: err.message });
    }
}

async function resetPassword(req, res) {
    try {
        const result = await authService.resetPassword({ ...req.body, ...req.query });
        res.status(200).json(result);
    } catch (err) {
        res.status(err.statusCode || 500).json({ error: err.message });
    }
}

function ping(req, res) {
    res.json({ message: "Server is online 🎉" });
}

module.exports = { register, login, forgotPassword, resetPassword, ping };