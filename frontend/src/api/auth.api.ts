import api from "./axios";

export const loginApi = (email: string, password: string) =>
  api.post("/api/auth/login", { email, password });

export const registerApi = (
  username: string,
  email: string,
  password: string
) =>
  api.post("/api/auth/register", {
    username,
    email,
    password,
  });
