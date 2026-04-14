import axios from 'axios';

// ባክኤንድሽ የሚሰራበት አድራሻ
const API_URL = 'http://localhost:5000/api/kebeles';

const fetchAllKebeles = async () => {
  try {
    const response = await axios.get(API_URL);
    // ባክኤንድሽ የሚልከው { success: true, data: [...] } ስለሆነ response.data እንመልሳለን
    return response.data; 
  } catch (error) {
    console.error("Axios Error Details:", error);
    throw error;
  }
};

const kebeleService = { fetchAllKebeles };
export default kebeleService;