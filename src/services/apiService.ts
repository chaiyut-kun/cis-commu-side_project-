import type { UserLogin, UserResponse } from "../types/user";
import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL_DEV;

const api = axios.create({
  baseURL: apiUrl,
  headers: {
    authorization: `${localStorage.getItem("token")}`,
  },
});

export const login = async ({ email, password }: UserLogin) => {
  const { data, status }: UserResponse = await axios.post(`${apiUrl}/signin`, {
    email,
    password,
  });

  return { data: data.data, status };
};

export const LikePost = async (statusId: string) => {
  // const statusId = "6910543329a5a124b1b4d195";
  const { data, status }: UserResponse = await api.post(`/like`, {
    statusId,
  });

  return { data: data.data, status };
};

export const getStatus = async () => {
  const { data, status }: UserResponse = await api.get(`/status`, );
  
  return { data: data.data, status };
}

export const getStatusById = async (statusId: string) => {
  // My post
  // const statusId = "6910543329a5a124b1b4d195";
  const { data, status }: UserResponse = await api.get(`/status/${statusId}`, );
  
  return { data: data.data, status };

}
