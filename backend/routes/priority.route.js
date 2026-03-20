// import the express module and create a router
const express = require("express");
// call the router method from express to create the router
const router = express.Router();
// import the priority controller
const priorityController = require("../controllers/priority.controller");
// create a route to handle the get request to calculate the priorities of kebeles in a given sub-city
router.get("/subcity/:sub_city_id", priorityController.calculatePriorities);

module.exports = router;
