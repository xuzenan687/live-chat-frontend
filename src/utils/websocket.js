import { ref } from 'vue';
import { useChatStore } from '@/stores/chat';
export const onlineUserList = ref([]); // 在线用户列表
let websocket = null;
const chatStore = useChatStore();
//初始化
export function initWebSocket() {
  //判断当前浏览器是否支持WebSocket
  if('WebSocket' in window && chatStore.currentUser.id != null){
      //连接WebSocket节点
      websocket = new WebSocket("ws://localhost:8080/ws/"+chatStore.currentUser.id);
  }
  else{
      console.log("当前浏览器不支持WebSocket或用户未登录");
  }
    //连接成功建立的回调方法
    websocket.onopen = function(){
      console.log("连接成功");
    }
    //接收到消息的回调方法
    websocket.onmessage = function(event){
      const data = JSON.parse(event.data);
      if(data.type === "group"){
        const newMsg = data.content;
        console.log("newMsg"+newMsg);
        chatStore.history.push(newMsg);
      }else if(data.type === "onlineUsers"){
        const onlineUsers = data.content;
        console.log("onlineUsers",onlineUsers);
        onlineUserList.value = onlineUsers;
        console.log("onlineUserList",onlineUserList.value);
      }else if(data.type === "frineds"){
        const newMsg = data.content;
        console.log("newMsg"+newMsg);
        chatStore.history.push(newMsg);
      }
    }
    //连接发生错误的回调方法
    websocket.onerror = function(){
      console.log("error");
    }
    //连接关闭的回调方法
    websocket.onclose = function(){
        console.log("close");
    }
}
 // 发送消息
export const seedMessage = (message) => {
  if (websocket && websocket.readyState === WebSocket.OPEN) {
    const data={
      type: "group",
      content: message
    }
    websocket.send(JSON.stringify(data)); // 确保连接处于打开状态
  } else {
    console.warn('WebSocket 未连接，无法发送消息');
  }
}
// 关闭连接
export const closeWebSocket = () => {
  if (websocket) {
    websocket.close();
    websocket = null;
  }
}


// //监听窗口关闭事件，当窗口关闭时，主动去关闭websocket连接，防止连接还没断开就关闭窗口，server端会抛异常。
// window.onbeforeunload = function(){
//     websocket?.close();
// }
// //将消息显示在网页上
// function setMessageInnerHTML(innerHTML){
//     document.getElementById('message').innerHTML += innerHTML + '<br/>';
// }
// //发送消息
// function send(data){
//     websocket?.send(data);
// }
// //关闭连接
// function close() {
//     websocket?.close();
// }