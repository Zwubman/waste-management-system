const express = require("express");
const router = express.Router();
const authenticate = require("../Middleware/authMiddleware");
const authorize = require("../Middleware/roleMiddleware");
const adminController = require("../controllers/admin.controller");


router.get(
  "/dashboard",
  authenticate,
  authorize("Admin", "CITY_ADMIN"),
  (req, res) => {
    res.json({ message: "Welcome Admin" });
  }
);

router.get(
  "/association-leaders/pending",
  authenticate,
  authorize("Admin", "CITY_ADMIN"),
  adminController.getPendingAssociationLeaders
);

router.get(
  "/association-leaders",
  authenticate,
  authorize("Admin", "CITY_ADMIN"),
  adminController.getAllAssociationLeaders
);

router.post(
  "/association-leaders/approve",
  authenticate,
  authorize("Admin", "CITY_ADMIN"),
  adminController.approveAssociationLeader
);

router.post(
  "/association-leaders/reject",
  authenticate,
  authorize("Admin", "CITY_ADMIN"),
  adminController.rejectAssociationLeader
);

module.exports = router;
