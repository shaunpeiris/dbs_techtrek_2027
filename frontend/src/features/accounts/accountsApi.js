import { httpClient } from "../../api/httpClient";

export const fetchAccounts = () => httpClient.get("/accounts");
export const createAccount = (account) => httpClient.post("/accounts", account);
export const updateAccount = (id, account) => httpClient.put(`/accounts/${id}`, account);
export const deleteAccount = (id) => httpClient.delete(`/accounts/${id}`);
