const associationService = require("../services/association.service");

// the controller function to add a new association along with its leader
async function addAssociation(req, res) {
  try {
    const result = await associationService.createAssociationWithLeader(
      req.body,
    );
    console.log(result);
    res.status(201).json({
      message: "Association created successfully",
      associationId: result.associationId,
      userId: result.userId,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res
      .status(500)
      .json({ message: "Error creating association", error: err.message });
  }
}
// the controller function to get the list of associations in a given sub-city
async function getAssociations(req, res) {
  try {
    const { sub_city_id } = req.params;
    const list = await associationService.getAssociationsList(sub_city_id);
    res.status(200).json(list);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching associations", error: err.message });
  }
}

// Get association profile
async function getProfile(req, res) {
  try {
    const userId = req.user.id;
    const result = await associationService.getProfile(userId);

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

// Send notification
async function sendNotification(req, res) {
  try {
    const userId = req.user.id;
    const result = await associationService.sendNotification(
      userId,
      req.body,
    );

    res.status(201).json({
      success: true,
      message: "Notification sent successfully",
      data: result,
    });
  } catch (err) {
    console.error("Controller Error:", err.message);
    res.status(err.statusCode || 500).json({
      success: false,
      error: err.message,
    });
  }
}

module.exports = {
  addAssociation,
  getAssociations,
  getProfile,
  sendNotification,
};
