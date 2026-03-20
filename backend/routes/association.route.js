// import express module
const express = require("express");
// call the router method from express to create the router
const router = express.Router();
// import the association controller
const associationController = require("../controllers/association.controller");
// create a route to handle the post request to add a new association along with its leader
router.post("/add", associationController.addAssociation);
// create a route to handle the get request to fetch the list of associations in a given sub-city
router.get("/subcity/:sub_city_id", associationController.getAssociations);

module.exports = router;
