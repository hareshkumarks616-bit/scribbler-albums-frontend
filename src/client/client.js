import axios from 'axios';

// Base API URL (falls back to '/api/v1' locally via package.json proxy)
const API_BASE = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '');
const API_VERSION = `${API_BASE}/api/v1`;

// Create axios instance
const apiClient = axios.create({
  baseURL: API_VERSION,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==============================
// Request Interceptor (Attach Token)
// ==============================
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==============================
// Response Interceptor (Handle 401)
// ==============================
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized! Token expired.');
      // Optional: automatically handle logout/redirect here if needed
      // window.location.href = '/login'; 
    }

    return Promise.reject(error);
  }
);

// ==============================
// GET JSON
// ==============================
export const fetchGetData = async (uri) => {
  const res = await apiClient.get(uri);
  return res.data;
};

// ==============================
// GET (Auth JSON)
// ==============================
export const fetchDataWithAuth = async (uri) => {
  const res = await apiClient.get(uri);
  return res.data;
};

// ==============================
// GET ArrayBuffer (for images)
// ==============================
export const fetchDataWithAuthArrayBuffer = async (uri) => {
  const res = await apiClient.get(uri, {
    responseType: 'arraybuffer',
  });
  return res.data;
};

// ==============================
// POST
// ==============================
export const fetchPostData = async (uri, payload) => {
  const res = await apiClient.post(uri, payload);
  return res.data;
};

// ==============================
// PUT
// ==============================
export const fetchPutData = async (uri, payload) => {
  const res = await apiClient.put(uri, payload);
  return res.data;
};

// ==============================
// DELETE
// ==============================
export const fetchDeleteData = async (uri) => {
  const res = await apiClient.delete(uri);
  return res.data;
};

// ==============================
// FILE UPLOAD
// ==============================
export const fetchPostBufferData = async (uri, formData) => {
  const res = await apiClient.post(uri, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
};

export default apiClient;