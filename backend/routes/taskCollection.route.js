const express = require("express");
const router = express.Router();
const requestController = require("../controllers/taskCollection.controller");

// Route to get all requests for a sub-city with their priority scores
router.get("/subcity/:sub_city_id", requestController.getSubCityRequests);
// Route to assign a task to an association
router.post("/assign", requestController.assignTaskToAssociation);
// Route to get all active tasks for a sub-city
router.get("/active/:subCityId", requestController.getActiveTasks);
// Route to get the active tasks assigned to the association
router.get("/current/:associationId", requestController.fetchCurrentTask);
// Route to update the status of the spacific task
router.patch("/status", requestController.updateStatus);
// Route to brodcase the message to the citizens of the specific kebele that assigned for the task collection
// router.post("/notify", associationTaskController.broadcastToResidents);

module.exports = router;
