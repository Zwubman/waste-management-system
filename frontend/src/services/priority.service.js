const API_URL = "http://localhost:4000";
// the frontend service function to fetch the priority list of kebeles in a given sub-city
const fetchPriorityList = async (subCityId) => {
  try {
    const response = await fetch(
      `${API_URL}/api/priority/subcity/${subCityId}`
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching priority list:", error);
    return []; // Return empty array to prevent UI crashes
  }
};
// export the priority related service functions
const priorityService = { fetchPriorityList };
export default priorityService;

