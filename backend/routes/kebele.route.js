// import the express module
const express = require("express");
// call the router method from express to create the router
const router = express.Router();
// import the kebele controller
const kebeleController = require("../controllers/kebele.controller");
// create a route to handle the get request to fetch all kebele types
router.get("/types", kebeleController.getAllTypes);
// create a route to handle the post request to add a new kebele
router.post("/add", kebeleController.addKebele);
// create a route to handle the get request to fetch kebeles of a given sub-city
router.get("/subcity/:sub_city_id", async (req, res, next) => {
  try {
    await kebeleController.getSubCityKebeles(req, res);
  } catch (err) {
    next(err); // prevents silent crash
  }
});
module.exports = router;
