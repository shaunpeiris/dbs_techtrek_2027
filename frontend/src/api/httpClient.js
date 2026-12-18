import axios from "axios";

import { appConfig } from "../config/appConfig";

let authToken = null;
let handleUnauthorized = () => {};

export function setAuthToken(token) {
  authToken = token;
}

export function setUnauthorizedHandler(handler) {
  handleUnauthorized = handler;
}

export const httpClient = axios.create({ baseURL: appConfig.apiBaseUrl });

httpClient.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

// Pages get the data directly, or an error with a message that is ready to show
httpClient.interceptors.response.use(
  (response) => response.data.data,
  (failure) => {
    if (failure.response?.status === 401) {
      handleUnauthorized();
    }

    const apiError = failure.response?.data?.error;
    const error = new Error(apiError?.message ?? "Cannot reach the server. Please try again.");
    error.fieldErrors = Object.fromEntries(
      (apiError?.details ?? []).map(({ field, message }) => [field, message]),
    );
    throw error;
  },
);
