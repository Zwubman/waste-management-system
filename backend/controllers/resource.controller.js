const resourceService = require("../services/resource.service");

// Handle the creation of a new resource request
const createResourceRequest = async (req, res) => {
  try {
    // Destructuring the data sent from the Sub-City Admin
    const {
      sub_city_id,
      category,
      item_name,
      quantity,
      urgency_level,
      reason,
    } = req.body;

    // Basic validation to ensure critical fields aren't empty
    if (!sub_city_id || !category || !item_name || !quantity) {
      return res.status(400).json({
        status: "fail",
        message:
          "Please provide all required fields: sub_city_id, category, item_name, and quantity.",
      });
    }

    // Call the service to save to the database
    const requestId = await resourceService.createResourceRequest({
      sub_city_id,
      category,
      item_name,
      quantity,
      urgency_level,
      reason,
    });

    return res.status(201).json({
      status: "success",
      message: "Resource request submitted successfully.",
      data: {
        request_id: requestId,
      },
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: "error",
      message:
        "Something went wrong while submitting the request. Please try again later.",
    });
  }
};
// export the resource controller functions
module.exports = {
  createResourceRequest,
};
