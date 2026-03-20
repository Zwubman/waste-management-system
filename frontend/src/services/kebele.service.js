const API_URL = "http://localhost:4000";
// the frontend service function to fetch all the kebele types
const fetchKebeleTypes = async () => {
  try {
    const response = await fetch(`http://localhost:4000/api/kebele/types`);
    console.log(response);
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
};
// the frontend service function to send the new kebele data to the backend to add it to the database
const addKebele = async (formData) => {
  const response = await fetch(`${API_URL}/api/kebele/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });
  return await response.json();
};
// the frontend service function to fetch kebeles of a given sub-city
const fetchKebelesBySubCity = async (subCityId) => {
  console.log("subCityId:", subCityId);
  try {
    const response = await fetch(`${API_URL}/api/kebele/subcity/${subCityId}`);
    console.log("response:", response);
    const data = await response.json();
    console.log("data:", data);
    return data;
  } catch (err) {
    console.error("Fetch error:", err);
    return []; // optional: prevent frontend crash
  }
};

// export all the kebele service functions
const kebeleService = { fetchKebeleTypes, addKebele, fetchKebelesBySubCity };
export default kebeleService;
