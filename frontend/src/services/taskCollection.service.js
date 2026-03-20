const API_URL = "http://localhost:4000";
//  the frontend service function to assign to a collection task to a a collection association or worker
const assignTask = async (assignmentData) => {
  const response = await fetch(`${API_URL}/api/task-collection/assign`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(assignmentData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Assignment failed");
  }

  return await response.json();
};

const fetchActiveTasks = async (subCityId) => {
  try {
    const response = await fetch(`
      ${API_URL}/api/task-collection/active/${subCityId}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("FetchActiveTasks failed:", error);
    return []; // Return empty list so the UI doesn't crash
  }
};


// the frontend service function to fetch all active requests for a specific sub-city
const fetchSubCityRequests = async (subCityId) => {
  const response = await fetch(
    `${API_URL}/api/task-collection/subcity/${subCityId}`
  );
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch data");
  }
  return result.data;
};
const requestService = { assignTask, fetchSubCityRequests, fetchActiveTasks };

export default requestService;
