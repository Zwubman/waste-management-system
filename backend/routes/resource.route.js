const express = require("express");
const router = express.Router();
const resourceController = require("../controllers/resource.controller");

// Route to submit a new resource request from Sub-City to Municipality
router.post("/add-request", resourceController.createResourceRequest);

module.exports = router;
