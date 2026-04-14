const express = require("express");
const router = express.Router();
const kebeleController = require("../controllers/kebele.controller");

// ለ Register page drop-down የሚያገለግል (GET /api/kebeles)
router.get("/", kebeleController.getAllKebeles); 

// አዲስ ለመጨመር (POST /api/kebeles/add)
router.post("/add", kebeleController.addKebele);

// በ sub-city ለመፈለግ (GET /api/kebeles/subcity/:sub_city_id)
router.get("/subcity/:sub_city_id", kebeleController.getSubCityKebeles);

module.exports = router;