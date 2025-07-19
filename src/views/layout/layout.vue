<script setup>
import { useRouter } from 'vue-router'
import { useChatStore } from '@/stores/chat';
import { useWebSocketStore } from '@/utils/websocket.js'
import { onMounted } from 'vue';

const websocket = useWebSocketStore();
const chatStore = useChatStore();
const router = useRouter();
const returnMain = () => router.push({path:'/index'})

//退出登录
function logout(){
  localStorage.removeItem('user');
  websocket.closeWebSocket();
  router.push({path:'/login'});
}
onMounted(() => {
  console.log(chatStore.currentUser);
  if(chatStore.currentUser.id === null){
    router.push({path:'/login'});
  }
  console.log("获取好友列表");
  chatStore.getFriends();
  console.log("初始化websocket");
  websocket.initWebSocket(chatStore.currentUser.id);
})
</script>
<template>
  <div class="chat-app-container">
    <!-- 顶部导航栏 -->
    <el-header height="60px" class="app-header">
      <div class="app-logo">ChatApp</div>
      <el-menu
        mode="horizontal"
        background-color="transparent"
        text-color="#fff"
        active-text-color="#fff"
        :ellipsis="false"
        router
      >
        <el-menu-item index="/index"><el-icon><House /></el-icon> 首页</el-menu-item>
        <el-menu-item index="/contact"><el-icon><Phone /></el-icon> 联系人</el-menu-item>
        <el-menu-item ><el-icon><Edit /></el-icon> 修改密码</el-menu-item>
        <el-menu-item @click="logout"><el-icon><SwitchButton /></el-icon> 退出登录</el-menu-item>
      </el-menu>
    </el-header>

    <!-- 主体布局：侧边栏 + 聊天区 + 信息栏 -->
    <el-container class="main-container">

      <!-- 左侧侧边栏 -->
      <el-aside width="240px" class="sidebar">
        <!-- 搜索框 -->
        <el-input
          placeholder="搜索聊天或联系人"
          prefix-icon="Search"
          class="search-input"
        />

        <!-- 会话列表 -->
        <div class="session-list">
          <div class="session-group">
            <div class="group-title">活跃</div>
            <div class="session-item active">
              <div class="contact-avatar">
                <img src="https://picsum.photos/id/64/200/200" alt="技术讨论群头像" class="el-avatar el-avatar--circle">
              </div>
              <div class="session-info">
                <div class="session-name">技术讨论群</div>
                <div class="session-last-msg">最新消息预览</div>
              </div>
              <div class="unread-count">3</div>
            </div>
          </div>
          <div class="session-group">
            <div class="group-title">最近</div>
            <div class="session-item">
              <div class="contact-avatar">
                <img src="https://picsum.photos/id/65/200/200" alt="王五头像" class="el-avatar el-avatar--circle">
              </div>
              <div class="session-info">
                <div class="session-name">王五</div>
                <div class="session-last-msg">消息预览</div>
              </div>
              <div class="unread-count">1</div>
            </div>
            <div class="session-item">
              <div class="contact-avatar">
                <img src="https://picsum.photos/id/66/200/200" alt="赵六头像" class="el-avatar el-avatar--circle">
              </div>
              <div class="session-info">
                <div class="session-name">赵六</div>
                <div class="session-last-msg">项目进度如何？</div>
              </div>
            </div>
          </div>
        </div>
      </el-aside>

      <!-- 中间聊天区域 -->
      <el-main>
        <router-view></router-view>
      </el-main>

      <!-- 右侧信息栏 -->
      <el-aside width="280px" class="info-aside">
        <div class="group-info">
          <div class="group-avatar">技</div>
          <div class="group-name">
            技术讨论群
            <div class="group-desc">用于技术交流和问题讨论</div>
          </div>
        </div>
        <div class="group-meta">
          <div class="meta-item">
            <span>创建者</span>
            <span>管理员</span>
          </div>
          <div class="meta-item">
            <span>创建时间</span>
            <span>2025-07-15</span>
          </div>
          <div class="meta-item">
            <span>成员数量</span>
            <span>50人</span>
          </div>
          <div class="meta-item">
            <span>在线成员</span>
            <span>{{websocket.onlineUserList.length}}人</span>
          </div>
        </div>
        <el-button type="primary" class="group-detail-btn" @click="returnMain">
          返回群组
        </el-button>
        <div class="member-list-title">在线成员</div>

          <div class="member-list" v-for="(user, index) in websocket.onlineUserList" :key="user.id || index">
            <span class="group-number">
                <div class="contact-avatar">
                  <img :src="user.avatar" class="el-avatar el-avatar--circle">
                </div>
                <div class="session-info">
                  <div class="session-name">{{ user.nickname }}</div>
                </div>
            </span>
          </div>
      </el-aside>
    </el-container>
  </div>
</template>

<style scoped>
#changePassword{
  color: #333;
}
#logout{
  color: #333;
}
.member-info {
  margin: 15px;
}

.contact-avatar {
  margin-right: 12px;
}

.chat-app-container {
  height: 100vh;
  background-color: #f5f7fa;
}

.app-header {
  background-color: #409eff;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.app-logo {
  font-size: 20px;
  font-weight: bold;
}

.main-container {
  display: flex;
  height: calc(100% - 60px);
}

.sidebar {
  background-color: #fff;
  border-right: 1px solid #e6e6e6;
}

.search-input {
  margin: 5px;
  width: 230px;
}

.sidebar-menu {
  border-right: none;
}

.session-group {
  margin: 10px;
}

.group-title {
  font-weight: bold;
  margin-bottom: 5px;
}

.session-item {
  display: flex;
  align-items: center;
  padding: 5px;
  cursor: pointer;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.session-item:hover {
  background-color: #f8f9fa;
}

.session-item.active {
  background-color: #e6f3ff;
}

.session-info {
  flex: 1;
}

.session-name {
  font-weight: bold;
  margin-bottom: 2px;
}

.session-last-msg {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.unread-count {
  background-color: #f56c6c;
  color: #fff;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 12px;
  min-width: 20px;
  text-align: center;
}

.chat-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20px;
  background-color: #fff;
  border-right: 1px solid #e6e6e6;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
}

.chat-title {
  font-size: 18px;
  font-weight: bold;
}

.online-info {
  font-size: 12px;
  color: #999;
  margin-left: 10px;
}

.chat-actions {
  display: flex;
}

.chat-actions i {
  margin-left: 15px;
  cursor: pointer;
  font-size: 18px;
  color: #999;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  margin-bottom: 20px;
  padding-right: 10px;
}

.message-item {
  display: flex;
  margin-bottom: 15px;
}

.message-item.mine {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #666;
  margin: 0 10px;
}

.message-content {
  display: flex;
  flex-direction: column;
  max-width: 70%;
}

.message-sender {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.message-text {
  padding: 8px 12px;
  border-radius: 18px;
  color: #333;
  word-wrap: break-word;
  background-color: #e4e7ed;
}

.message-item.mine .message-text {
  background-color: #409eff;
  color: #fff;
}

.message-time {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
  align-self: flex-end;
}

.message-input-area {
  display: flex;
  align-items: center;
}

.message-input {
  flex: 1;
  border-radius: 20px;
}

.input-actions {
  display: flex;
  gap: 10px;
  margin-right: 10px;
}

.send-btn {
  margin-left: 10px;
}

.info-aside {
  background-color: #fff;
  padding: 20px;
  border-left: 1px solid #e6e6e6;
}

.group-info {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.group-avatar {
  width: 48px;
  height: 48px;
  background-color: #f5f7fa;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #666;
  margin-right: 10px;
}

.group-name {
  font-size: 16px;
  font-weight: bold;
}

.group-desc {
  font-size: 12px;
  color: #999;
}

.group-meta {
  margin-bottom: 15px;
}

.meta-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
  color: #666;
}

.group-detail-btn {
  width: 100%;
  margin-bottom: 15px;
}

.member-list-title {
  font-weight: bold;
  margin-bottom: 10px;
}

.group-number {
  display: flex;
  align-items: center;
  padding: 5px;
  border-radius: 4px;
  overflow: auto;
}
.member-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #666;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>