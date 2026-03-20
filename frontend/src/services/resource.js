const API_URL = "http://localhost:4000";

const addResourceRequest = async (requestData) => {
  try {
    const response = await fetch(`${API_URL}/api/resource/add-request`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestData),
    });
    return await response.json();
  } catch (error) {
    // Throw the error so the component can catch it and show a message
    throw error.response ? error.response.data : new Error("Network Error");
  }
};

export default addResourceRequest;
