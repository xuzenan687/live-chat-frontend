<template>
  <div class="registration-container">
    <div class="left-section">
      <h1 class="app-title">ChatApp</h1>
      <p class="app-tagline">连接世界，沟通无限</p>
      <ul class="feature-list">
        <li>1200+ 活跃用户</li>
        <li>实时聊天</li>
        <li>安全加密</li>
      </ul>
    </div>
    <div class="right-section">
      <el-card class="registration-card">
        <template #header>
          <div class="card-header">
            <h2 class="section-title">注册新账号</h2>
          </div>
        </template>
        <el-form
          ref="formRef"
          :model="formData"
          :rules="rules"
          class="registration-form"
          label-width="100px"
          @submit.prevent="handleSubmit"
        >
          <el-form-item label="姓名" prop="name">
            <el-input
              v-model="formData.name"
              placeholder="请输入姓名"
              prefix-icon="el-icon-user"
            />
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input
              v-model="formData.password"
              placeholder="请输入密码"
              prefix-icon="el-icon-lock"
              type="password"
            />
          </el-form-item>
          <el-form-item label="头像" prop="avatar">
            <el-upload
              class="avatar-uploader"
              action="#"
              :auto-upload="false"
              :on-change="handleAvatarChange"
              :limit="1"
              :file-list="fileList"
              list-type="picture-card"
            >
              <i class="el-icon-plus avatar-uploader-icon"></i>
            </el-upload>
          </el-form-item>
          <el-form-item label="昵称" prop="nickname">
            <el-input
              v-model="formData.nickname"
              placeholder="请输入昵称"
              prefix-icon="el-icon-user"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" native-type="submit" class="register-button">
              注册
            </el-button>
            <el-button class="back-to-login" @click="goToLogin">返回登录</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { ElMessage } from 'element-plus';

const formRef = ref(null);
const fileList = ref([]);
const selectedAvatar = ref('');

const formData = reactive({
  name: '',
  password: '',
  nickname: ''
});

const rules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度至少为 6 位', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' }
  ]
};

const handleAvatarChange = (uploadFile) => {
  const file = uploadFile.raw;
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      selectedAvatar.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

const handleSubmit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      console.log('表单数据:', formData);
      console.log('选中的头像:', selectedAvatar.value);
      ElMessage.success('注册成功');
      // 这里可以添加实际的注册逻辑
    } else {
      ElMessage.error('表单验证失败，请检查输入');
      return false;
    }
  });
};

const goToLogin = () => {
  // 这里可以添加返回登录页面的逻辑
  ElMessage.info('返回登录页面');
};
</script>

<style scoped>
.registration-container {
  display: flex;
  min-height: 100vh;
}

.left-section {
  flex: 1;
  background: linear-gradient(135deg, #409eff, #1890ff);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px;
}

.app-title {
  font-size: 36px;
  margin-bottom: 10px;
}

.app-tagline {
  font-size: 18px;
  margin-bottom: 40px;
}

.feature-list {
  list-style: none;
  padding: 0;
}

.feature-list li {
  margin-bottom: 15px;
  font-size: 16px;
}

.right-section {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
}

.registration-card {
  width: 450px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: center;
}

.section-title {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

.registration-form {
  padding: 20px 40px 40px 40px;
}

.avatar-uploader .el-upload {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color 0.3s;
}

.avatar-uploader .el-upload:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.register-button {
  width: 100%;
}

.back-to-login {
  margin-left: 10px;
}
</style>