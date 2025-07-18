import request from "@/utils/request";

export function addFriends(addFriendDTO) {
  return request.post("/friends/add", addFriendDTO);
}
export function Friendslist(id) {
  return request.get(`/friends/list/${id}`);
}
