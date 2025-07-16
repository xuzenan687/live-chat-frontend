<script setup>
import { ref, onMounted ,nextTick } from 'vue'
import { queryAll } from '@/api/index.js'
import { initWebSocket,seedMessage } from '@/utils/websocket.js'


const history = ref([])
const message = ref('')
const currentUser = ref({
  id: 1,
  useename: 'zhangsan',
  password: 123456,
  avatar: 'https://web-framework.oss-cn-hangzhou.aliyuncs.com/2023/1.jpg',
  nickname: '张三',
  status: 1
})

onMounted(() => {
  search();
  initWebSocket(currentUser,history);
});

function scrollToBottom() {
  // 获取聊天容器
  const container = document.querySelector('.chat-messages');
  if (container) {
    // 强制滚动到最底部（scrollHeight 是内容总高度）
    container.scrollTop = container.scrollHeight;
  }
}
// 在消息更新后调用（必须用 nextTick 等待 DOM 更新）
function onMessageUpdate() {
  nextTick(() => {
    scrollToBottom();
  });
}
async function search() {
  try {
    const result = await queryAll();
    if (result.code === 200) {
      history.value = result.data;
      onMessageUpdate();
    } else {
      console.error('获取消息失败:', result.message);
    }
  } catch (error) {
    console.error('网络错误:', error);
  }
}

function formatTime(timeStr) {
  return new Date(timeStr).toLocaleString();
}

async function handleSeed() {
  if(message.value.trim() === ''){  return; }
  seedMessage({
    senderId: currentUser.value.id,
    receiverId: 0,
    content: message.value
  })
  //清空输入框
  message.value = '';
}


function insertLink(){
  alert('插入链接')
}
</script>
<template>
  <!-- 顶部导航栏（固定不动） -->
  <div class="chat-header">
    <div class="chat-title">
      技术讨论群
      <span class="online-info">12名成员，8名在线</span>
    </div>
  </div>

  <!-- 中间聊天区域（唯一可滚动区域） -->
  <div class="chat-messages">
    {{ history }}
    <div v-for="(msg, index) in history" :key="index">
      <div class="message-wrapper" :class="{ 'own-message': msg.senderId === currentUser.id }">
        <div class="avatar">
          <img :src="msg.avatar">
        </div>
        <div class="message-content">
          <div class="nickname">{{ msg.nickname }}</div>
          <div class="content" :class="{ 'own-bubble': msg.senderId === currentUser.id }">
            <div>{{ msg.content }}</div>
            <div class="time">{{ formatTime(msg.sendTime) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- 底部输入框（固定不动） -->
  <div class="chat-input-area">
    <el-input placeholder="输入消息..." class="message-input" v-model="message" @keyup.enter="handleSeed">
      <template #suffix>
        <div class="input-tools" @click="insertLink">
         <el-icon ><Link /></el-icon>
        </div>
      </template>
    </el-input>
    <el-button type="primary" class="send-btn" @click="handleSeed">
      发送
    </el-button>
  </div>
</template>



<style scoped>
/* 顶部导航：固定高度，不滚动 */
.chat-header {
  top: 60px;
  height: 56px;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  position: fixed;
  width: 57%;
  z-index: 100;
}

.chat-title {
  font-size: 16px;
  font-weight: 600;
}

.online-info {
  font-size: 12px;
  color: #888;
  margin-left: 8px;
}
/* 底部输入框：固定在底部，不滚动 */
.chat-input-area {
  height: 60px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #fff;
  border-top: 1px solid #eee;
  flex-shrink: 0;
  bottom: 0;
  position: fixed;
  width: 57%;
  z-index: 100;
}

.message-input {
  flex: 1;
  border-radius: 20px;
  height: 40px;
}
.input-tools {
  display: flex;
  width: 100%;
  color: #666;
  cursor: pointer;
}
.send-btn {
  border-radius: 20px;
  padding: 6px 20px;
}



/* 中间聊天区域：唯一可滚动区域 */
.chat-messages {
  height: calc(100vh); /* 固定高度（必填） */
  position: relative;
  padding: 16px;
  background-color: #f5f7fa;
  /* 不添加 overflow-y: auto，内容会溢出容器 */
  /* 可选：隐藏滚动条（如果内容溢出时出现默认滚动条） */
  scrollbar-width: none;
  overflow-y: auto;

}

.message-wrapper {
  display: flex;
  margin-bottom: 16px;
  align-items: flex-start;
}

.own-message {
  flex-direction: row-reverse;
  justify-content: flex-start;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid #ccc;
  background-color: #f0f0f0; /* 加载前的背景 */
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}
.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* 关键属性：覆盖容器 */
  transition: opacity 0.3s;
}
.message-content {
  display: flex;
  flex-direction: column;
  max-width: 80%;
}

.nickname {
  font-size: 12px;
  color: #888;
  margin-bottom: 4px;
  padding-left: 4px;
}

.own-message .nickname {
  text-align: right;
  display: flex;
  flex-direction: column;
  max-width: 93%;
}

.content {
  position: relative;
  padding: 8px 12px;
  border-radius: 18px;
  font-size: 14px;
  word-wrap: break-word;
  background-color: #fff;
  border: 1px solid #eee;
}

.own-bubble {
  background-color: #2B79F5;
  color: white;
  border-radius:18px;
}

.message-wrapper:not(.own-message) .content::before {
  left: -12px;
  border-right: 12px solid #fff;
}

.message-wrapper:not(.own-message) .content::after {
  content: '';
  position: absolute;
  top: 10px;
  left: -13px;
  width: 0;
  height: 0;
  border-top: 6px solid transparent;
  border-bottom: 6px solid transparent;
  border-right: 12px solid #eee;
  z-index: -1;
}


/* 消息时间样式 */
.time {
  font-size: 10px;
  color: #aaa;
  margin-top: 4px;
  display: block;
}

/* 自己的消息时间靠右 */
.own-bubble .time {
  text-align: right;
  color: #e0e0e0;
}

/* 他人的消息时间靠左 */
.content:not(.own-bubble) .time {
  text-align: left;
}
</style>    