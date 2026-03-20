// import the service functions needed to get the active requests for a specific sub-city
const requestService = require("../services/taskCollection.service");
// controller function to get all active requests for a specific sub-city
const getSubCityRequests = async (req, res) => {
  try {
    const { sub_city_id } = req.params;
    const requests = await requestService.getSubCityRequests(sub_city_id);

    res.status(200).json({
      status: "success",
      data: requests,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Error fetching active requests",
    });
  }
};

// the controller function to assign a collection task to an association for a specific kebele

const assignTaskToAssociation = async (req, res) => {
  try {
    const taskId = await requestService.assignTaskToAssociation(req.body);

    return res.status(201).json({
      success: true,
      message: "Task assigned successfully",
      taskId: taskId,
    });
  } catch (error) {
    console.error("Controller Error:", error);
    return res.status(500).json({
      success: false,
      error: "Could not complete the assignment",
    });
  }
};

// the controller function to fetch all currently assigned,accepted and in-progress tasks for a sub-city
const getActiveTasks = async (req, res) => {
  try {
    const { subCityId } = req.params;
    const tasks = await requestService.getActiveTasksBySubCity(subCityId);
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Error in getActiveTasks controller:", error);
    res.status(500).json({ error: "Failed to fetch active tasks" });
  }
};

// the controller function to fetch the current task for an association
const fetchCurrentTask = async (req, res) => {
  try {
    const task = await requestService.getTaskByAssociation(
      req.params.associationId,
    );
    return res.status(200).json(task || { message: "No active tasks" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
// the controller function to update status and handle business logic( like clearing waste)
const updateStatus = async (req, res) => {
  const { taskId, status } = req.body;
  try {
    const result = await requestService.updateStatus(taskId, status);
    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
// the controller function to broadcast notification to residents of a kebele
// const broadcastToResidents = async (req, res) => {
//   const { kebeleId, message } = req.body;
//   try {
//     const result = await associationTaskService.createBroadcast(kebeleId, message);
//     res.status(200).json(result);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };
module.exports = {
  getSubCityRequests,
  assignTaskToAssociation,
  getActiveTasks,
  fetchCurrentTask,
  updateStatus,
};
