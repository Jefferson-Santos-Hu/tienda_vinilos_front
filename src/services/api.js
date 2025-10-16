import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_BASE ?? '';

const api = axios.create({ baseURL: API_BASE });

export async function postFormData(path, formData) {
  const headers = { 'Content-Type': 'multipart/form-data' };
  const resp = await api.post(path, formData, { headers });
  return resp.data;
}

export async function patchFormData(path, formData) {
  const headers = { 'Content-Type': 'multipart/form-data' };
  const resp = await api.patch(path, formData, { headers });
  return resp.data;
}

export default api;
