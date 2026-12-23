import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

let accessToken = null;
let refreshPromise = null;

// Called by AppContext after login, registration, or session restoration.
export const setAccessToken = token => {
  accessToken = token;
};

const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach the access token to outgoing requests.
axiosInstance.interceptors.request.use(
  config => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  error => Promise.reject(error)
);

// Refresh an expired access token and retry the original request once.
axiosInstance.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      !accessToken
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Share one refresh request if multiple requests fail together.
      if (!refreshPromise) {
        refreshPromise = axios.post(
          `${API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
      }

      const response = await refreshPromise;
      const newAccessToken = response.data.data.accessToken;

      setAccessToken(newAccessToken);

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      setAccessToken(null);
      return Promise.reject(refreshError);
    } finally {
      refreshPromise = null;
    }
  }
);

export default axiosInstance;
