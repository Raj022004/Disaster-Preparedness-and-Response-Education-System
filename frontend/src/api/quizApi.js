import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Get module with quiz
export const getModuleById = async (id) => {
  try {
    const res = await API.get(`/modules/${id}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching module:", err);
    return null;
  }
};

// Save quiz result
export const submitQuizResult = async (data) => {
  try {
    return await API.post("/quiz/submit", data);
  } catch (err) {
    console.error("Error submitting quiz:", err);
  }
};
