const express = require("express");
const cityController = require("../controllers/city.controller");
const customerController = require("../controllers/customer.controller");
const authenticate = require("../Middleware/authMiddleware");
const authorize = require("../Middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.getDashboard);
router.get("/subcities", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.getSubCities);
router.get("/subcities-with-admins", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.getSubCitiesWithAdmins);
router.get("/subcity/:id/summary", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.getSubCitySummary);
router.get("/resource-requests", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.getResourceRequests);
router.patch("/resource-requests/:id", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.updateResourceRequest);
router.get("/policies", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.getPolicies);
router.post("/policies", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.createPolicy);
router.patch("/policies/:id", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.updatePolicy);
router.delete("/policies/:id", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.deletePolicy);
router.get("/customer-requests", authenticate, authorize("CITY_ADMIN", "ADMIN"), customerController.getWasteRequests);

// Subcity management routes for city admin
router.post("/subcities", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.createSubcity);
router.post("/subcity-admins", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.createSubcityAdmin);
router.delete("/subcities/:id", authenticate, authorize("CITY_ADMIN", "ADMIN"), cityController.deleteSubcity);

module.exports = router;