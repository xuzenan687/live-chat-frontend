import request from "@/utils/request";

export function addFriends(addFriendDTO) {
  return request.post("/friends/add", addFriendDTO);
}
export function Friendslist(id) {
  return request.get(`/friends/list/${id}`);
}
export function lookNewFriend(id) {
  return request.get(`/friends/require/${id}`);
}
export function newFriends(id) {
  return request.post("/friends/approve", id);
}
export function removeFriends(id) {
  return request.post("/friends/reject", id);
}