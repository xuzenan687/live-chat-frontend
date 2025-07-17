import request from "@/utils/request";

export const loginApi = (data) => request.post("/users/login",data);