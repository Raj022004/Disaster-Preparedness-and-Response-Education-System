export const getModules=()=>fetch("http://localhost:5000/api/modules").then(r=>r.json());
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/modules"
});

export const getModuleById = async (id) => {
  const res = await API.get(`/${id}`);
  return res.data;
};
