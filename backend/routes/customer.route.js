const express = require("express");
const customerController = require("../controllers/customer.controller");
const authenticate = require("../Middleware/authMiddleware");
const authorize = require("../Middleware/roleMiddleware");

const router = express.Router();


router.get("/profile", authenticate, authorize("CITIZEN"), customerController.getProfile);
router.post("/requests", authenticate, authorize("CITIZEN"), customerController.sendRequest);
router.get("/requests", authenticate, authorize("CITIZEN", "CITY_ADMIN"), customerController.getWasteRequests);
router.put("/profile", authenticate, authorize("CITIZEN"), customerController.editProfile);

module.exports = router;