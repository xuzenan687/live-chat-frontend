import request from "@/utils/request";

export const queryAll = () => request.get("/messages/history");

