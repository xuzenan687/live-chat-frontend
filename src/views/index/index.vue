<script setup>
import { ref } from 'vue'
//import { queryAll } from '@/api/index.js'

const messages = ref([
  {
    id: 1,
    avatar: 'https://picsum.photos/id/1/40/40',
    nickname: '用户1',
    content: '你好',
    sendTime: '10:00'
  },
  {
    id: 2,
    avatar: 'https://picsum.photos/id/2/40/40',
    nickname: '用户2',
    content: '你好',
    sendTime: '10:00'
  }
])


//onMounted(() => {
 // search();
//})
//历史消息
// const search = async () =>{
//   const result = await queryAll();
//   if(result.code == 200){
//     messages.value = result.data;
//   }
// }

// 发送消息并自动滚动到底部
      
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
    <div>
      <el-scrollbar height="400px">
        {{messages}}
      </el-scrollbar>
    </div>

    <!-- 底部输入框（固定不动） -->
    <div class="chat-input-area">
      <el-input
        placeholder="输入消息..."
        class="message-input"
        v-model="message"
      >
        <template #prefix>
          <el-icon><SmileMenu /></el-icon>
        </template>
        <template #suffix>
          <div class="input-tools">
            <el-icon><Picture /></el-icon>
            <el-icon><CameraSolid /></el-icon>
          </div>
        </template>
      </el-input>
      <el-button type="primary" class="send-btn" @click="sendMessage">
        发送
      </el-button>
    </div>
</template>


<style scoped>

/* 顶部导航：固定高度，不滚动 */
.chat-header {
  top: 65px;
  height: 56px;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fff;
  border-bottom: 1px solid #eee;
  position: fixed;
  width: 57%;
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
.scrollbar-demo-item {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  margin: 10px;
  text-align: center;
  border-radius: 4px;
  background: var(--el-color-primary-light-9);
  color: var(--el-color-primary);
}
.chat-messages {
  width: 100%;
  max-width: 800px; /* 限制消息最大宽度，类似QQ */
  margin: 0 auto; /* 居中显示 */
}
/* 消息样式 */
.message-item {
  display: flex;
  margin-bottom: 16px;
  align-items: flex-start;
}
/* 他人消息：头像左，内容左 */
.message-item .avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  overflow: hidden;
  margin-right: 10px;
  flex-shrink: 0; /* 头像尺寸固定 */
}
.message-item .message-content {
  max-width: 60%; /* 限制消息宽度 */
}

.message-item .sender {
  font-size: 12px;
  color: #888;
  margin-bottom: 4px;
}
.message-item .text {
  background-color: #fff;
  padding: 8px 12px;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
  word-wrap: break-word; /* 自动换行 */
}

/* 自己的消息：头像右，内容右 */
.message-item.self {
  flex-direction: row-reverse; /* 反向布局 */
}

.message-item.self .avatar {
  margin-right: 0;
  margin-left: 10px;
}

.message-item.self .message-content {
  text-align: right; /* 文字靠右 */
}

.message-item.self .text {
  background-color: #40a0fff0; 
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
  flex-shrink: 0; /* 固定高度，不被压缩 */
  bottom: 0;
  position: fixed;
  width: 57%;
}

.message-input {
  flex: 1;
  border-radius: 20px;
  height: 40px;
}

.input-tools {
  display: flex;
  gap: 12px;
  color: #666;
}

.send-btn {
  border-radius: 20px;
  padding: 6px 20px;
}
</style>