const API_URL = "http://localhost:4000";
// the frontend service function to send the new association data to the backend to add it to the database
const AddAssociation = async (data) => {
  const response = await fetch(`${API_URL}/api/association/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return await response.json();
};
// the frontend service function to fetch associations of a given sub-city
export const fetchAssociations = async (subCityId) => {
  try {
    const response = await fetch(
      `${API_URL}/api/association/subcity/${subCityId}`,
    );
    if (!response.ok) throw new Error("Failed to fetch associations");
    return await response.json();
  } catch (error) {
    console.error("Service Error:", error);
    return [];
  }
};
// the frontend service function that retrive the current task assigned to this association

const getAssignedTask = async (associationId) => {
  const response = await fetch(
    `${API_URL}/api/task-collection/current/${associationId}`,
  );
  if (!response.ok) throw new Error("Failed to fetch task");
  return await response.json();
};

//  the frontend function that used to update the status of the assigned task to the specific association Update status (ASSIGNED -> ACCEPTED -> IN_PROGRESS -> COMPLETED)
const updateStatus = async (taskId, newStatus) => {
  const response = await fetch(`${API_URL}/api/task-collection/update-status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ taskId, status: newStatus }),
  });
  return await response.json();
};

// the frontend service function to send request to perform a Side Action: Notify residents (Does not change task status)
const notifyResidents = async (kebeleId, message) => {
  const response = await fetch(
    `${API_URL}/api/task-collection/notify-residents`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kebeleId, message }),
    },
  );
  return await response.json();
};

// export all the association service functions
const associationService = {
  AddAssociation,
  fetchAssociations,
  getAssignedTask,
  updateStatus,
  notifyResidents,
};
export default associationService;
