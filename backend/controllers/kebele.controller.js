const kebeleService = require("../services/kebele.service");

// ሁሉንም ቀበሌዎች ለማምጣት
async function getAllKebeles(req, res) {
  try {
    const kebeles = await kebeleService.getAllKebeles();
    console.log("Found kebeles:", kebeles); 
    res.status(200).json({ 
      success: true, 
      data: kebeles 
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// አዲስ ቀበሌ ለመጨመር
async function addKebele(req, res) {
  try {
    const result = await kebeleService.createKebele(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// በ Sub-city ለመፈለግ
async function getSubCityKebeles(req, res) {
  try {
    const kebeles = await kebeleService.getKebelesBySubCity(req.params.sub_city_id);
    res.status(200).json({ success: true, data: kebeles });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// ማሳሰቢያ፡ እዚህ ጋር ሁሉንም Export ማድረግህን እርግጠኛ ሁን
module.exports = { 
  getAllKebeles, 
  addKebele, 
  getSubCityKebeles 
};