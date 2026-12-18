import { httpClient } from "../../api/httpClient";

export const registerUser = (details) => httpClient.post("/auth/register", details);
export const loginUser = (credentials) => httpClient.post("/auth/login", credentials);
export const fetchCurrentUser = () => httpClient.get("/auth/me");
