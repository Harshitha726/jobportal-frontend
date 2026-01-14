import axios from "axios";

const API_BASE_URL = "http://localhost:8080";

export const registerUser = (user) => {
  return axios.post(`${API_BASE_URL}/users/register`, user);
};

export const getJobs = () => {
  return axios.get(`${API_BASE_URL}/jobs`);
};

export const applyJob = (application) => {
  return axios.post(`${API_BASE_URL}/applications/apply`, application);
};
