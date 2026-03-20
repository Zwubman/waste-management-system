const kebeleService = require("../services/kebele.service");

// Get all kebeles
async function getAllKebeles(req, res) {
  try {
    const data = await kebeleService.getAllKebeles();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// the controller function to get all kebele types
async function getAllTypes(req, res) {
  try {
    const types = await kebeleService.getKebeleTypes();
    res.status(200).json(types);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching types", error: err.message });
  }
}
// the controller function to add a new kebele of the sub-city
async function addKebele(req, res) {
  console.log(req.body);
  try {
    const result = await kebeleService.createKebele(req.body);
    res
      .status(201)
      .json({ message: "Kebele added successfully", id: result.insertId });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error adding kebele", error: err.message });
    console.log(err);
  }
}
// the controller function to get the kebeles of a given sub-city
async function getSubCityKebeles(req, res) {
  try {
    const { sub_city_id } = req.params;
    const kebeles = await kebeleService.getKebelesBySubCity(sub_city_id);
    res.status(200).json(kebeles);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching kebeles", error: err.message });
  }
}
module.exports = { getAllKebeles, getAllTypes, addKebele, getSubCityKebeles };
