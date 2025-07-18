<template>
  <div class="contact-page">
    <!-- 顶部搜索区（优化为圆角矩形） -->
    <div class="top-container">
      <div class="top-bar">
        <h2 class="page-title">联系人</h2>
        <div class="search-container">
          <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 21L16.65 16.65" stroke="#999" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="搜索联系人或备注" 
            class="search-input"
          >
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <el-button type="primary" size="small" @click="showAddDialog = true" class="add-btn">
          <el-icon><Plus /></el-icon> 添加联系人
        </el-button>
      </div>
    </div>

    <!-- 联系人分组 -->
    <div class="contact-groups">
      <!-- 在线联系人 -->
      <div class="group-section">
        <div class="group-header">
          <span class="group-name">在线联系人</span>
          <span class="group-count">{{ onlineContacts.length }}</span>
        </div>
        <ul class="contact-list">
          <li 
            v-for="contact in onlineContacts" 
            :key="contact.id"
            class="contact-item"
            @click="selectContact(contact)"
            :class="{ 'selected': selectedContact?.id === contact.id }"
          >
            <div class="avatar-wrapper">
              <img :src="`https://picsum.photos/seed/${contact.id}/50/50`" alt="头像" class="avatar">
              <span class="online-indicator"></span>
            </div>
            <div class="contact-info">
              <div class="contact-name">
                {{ contact.remark || contact.name }} <!-- 优先显示备注 -->
                <template v-if="contact.remark">
                  <span class="original-name">({{ contact.name }})</span>
                </template>
              </div>
              <div class="contact-meta">{{ contact.lastActive }}</div>
            </div>
            <div class="contact-actions">
              <el-tooltip effect="dark" content="编辑备注">
                <el-icon 
                  class="action-icon edit-icon" 
                  @click.stop="showRemarkDialog(contact)"
                >
                  <Edit />
                </el-icon>
              </el-tooltip>
              <el-tooltip effect="dark" content="删除联系人">
                <el-icon 
                  class="action-icon delete-icon" 
                  @click.stop="showDeleteConfirm(contact.id)"
                >
                  <Delete />
                </el-icon>
              </el-tooltip>
            </div>
          </li>
        </ul>
      </div>

      <!-- 离线联系人 -->
      <div class="group-section">
        <div class="group-header">
          <span class="group-name">离线联系人</span>
          <span class="group-count">{{ offlineContacts.length }}</span>
        </div>
        <ul class="contact-list">
          <li 
            v-for="contact in offlineContacts" 
            :key="contact.id"
            class="contact-item"
            @click="selectContact(contact)"
            :class="{ 'selected': selectedContact?.id === contact.id }"
          >
            <div class="avatar-wrapper">
              <img :src="`https://picsum.photos/seed/${contact.id}/50/50`" alt="头像" class="avatar offline-avatar">
            </div>
            <div class="contact-info">
              <div class="contact-name">
                {{ contact.remark || contact.name }} <!-- 优先显示备注 -->
                <template v-if="contact.remark">
                  <span class="original-name">({{ contact.name }})</span>
                </template>
              </div>
              <div class="contact-meta">{{ contact.lastActive }}</div>
            </div>
            <div class="contact-actions">
              <el-tooltip effect="dark" content="编辑备注">
                <el-icon 
                  class="action-icon edit-icon" 
                  @click.stop="showRemarkDialog(contact)"
                >
                  <Edit />
                </el-icon>
              </el-tooltip>
              <el-tooltip effect="dark" content="删除联系人">
                <el-icon 
                  class="action-icon delete-icon" 
                  @click.stop="showDeleteConfirm(contact.id)"
                >
                  <Delete />
                </el-icon>
              </el-tooltip>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- 添加联系人弹窗 -->
    <el-dialog v-model="showAddDialog" title="添加联系人" width="350px" class="custom-dialog">
      <el-form :model="newContact" ref="addFormRef" label-width="80px" class="add-form">
        <el-form-item label="姓名" prop="name" :rules="[{ required: true, message: '请输入姓名', trigger: 'blur' }]">
          <el-input v-model="newContact.name" placeholder="请输入联系人姓名"></el-input>
        </el-form-item>
        <el-form-item label="状态" class="status-item">
          <el-radio-group v-model="newContact.online" class="status-radio">
            <el-radio :label="true" class="radio-option">在线</el-radio>
            <el-radio :label="false" class="radio-option">离线</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false" class="cancel-btn">取消</el-button>
        <el-button type="primary" @click="addContact" class="confirm-btn">确定</el-button>
      </template>
    </el-dialog>

    <!-- 备注弹窗 -->
    <el-dialog v-model="showRemarkDialogVisible" title="设置备注" width="350px" class="custom-dialog">
      <el-form :model="currentRemark" ref="remarkFormRef" label-width="80px" class="remark-form">
        <el-form-item label="备注名" prop="remark">
          <el-input v-model="currentRemark.remark" placeholder="请输入备注名（选填）"></el-input>
          <div class="remark-hint">提示：不填则显示原姓名</div>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showRemarkDialogVisible = false" class="cancel-btn">取消</el-button>
        <el-button type="primary" @click="saveRemark" class="confirm-btn">确定</el-button>
      </template>
    </el-dialog>

    <!-- 删除确认弹窗 -->
    <el-dialog 
      v-model="showDeleteDialog" 
      title="删除联系人" 
      width="350px" 
      class="delete-dialog"
    >
      <div class="delete-content">
        <el-icon class="warning-icon"><Warning /></el-icon>
        <p>确定要删除该联系人吗？此操作不可撤销。</p>
      </div>
      <template #footer>
        <el-button @click="showDeleteDialog = false" class="cancel-btn">取消</el-button>
        <el-button type="danger" @click="confirmDelete" class="delete-btn">删除</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus, Edit, Delete, Warning } from '@element-plus/icons-vue'
import { ElMessage, ElDialog, ElForm, ElFormItem, ElInput, ElRadioGroup, ElRadio, ElButton, ElIcon, ElTooltip } from 'element-plus'

// 原始联系人数据（新增remark字段存储备注）
const contacts = ref([
  { id: 1, name: '张三', online: true, lastActive: '刚刚在线', remark: '' },
  { id: 2, name: '李四', online: false, lastActive: '3小时前', remark: '隔壁工位' },
  { id: 3, name: '王五', online: true, lastActive: '正在输入...', remark: '' },
  { id: 4, name: '赵六', online: false, lastActive: '昨天', remark: '' },
  { id: 5, name: '孙七', online: true, lastActive: '10分钟前', remark: '客户A' },
  { id: 6, name: '周八', online: false, lastActive: '上周', remark: '' }
])

// 搜索关键词
const searchQuery = ref('')

// 选中的联系人
const selectedContact = ref(null)

// 添加联系人相关
const showAddDialog = ref(false)
const newContact = ref({ name: '', online: true })
const addFormRef = ref(null)

// 备注相关
const showRemarkDialogVisible = ref(false)
const currentRemark = ref({ remark: '' })
const currentContactId = ref(null) // 记录当前操作的联系人ID

// 删除相关
const showDeleteDialog = ref(false)
const deleteId = ref(null) // 待删除的联系人ID

// 过滤后的联系人（按搜索词）
const filteredContacts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query) return contacts.value
  return contacts.value.filter(contact => 
    // 搜索匹配姓名或备注
    contact.name.toLowerCase().includes(query) || 
    (contact.remark && contact.remark.toLowerCase().includes(query))
  )
})

// 在线联系人（已过滤）
const onlineContacts = computed(() => {
  return filteredContacts.value.filter(contact => contact.online)
})

// 离线联系人（已过滤）
const offlineContacts = computed(() => {
  return filteredContacts.value.filter(contact => !contact.online)
})

// 选择联系人
const selectContact = (contact) => {
  selectedContact.value = contact
  console.log('选中联系人：', contact.name)
}

// 添加联系人
const addContact = () => {
  addFormRef.value.validate((valid) => {
    if (valid) {
      // 生成唯一ID（实际项目中可由后端生成）
      const newId = Math.max(...contacts.value.map(c => c.id), 0) + 1
      // 构建新联系人对象
      const contact = {
        id: newId,
        name: newContact.name,
        online: newContact.online,
        lastActive: newContact.online ? '刚刚在线' : '未知',
        remark: ''
      }
      // 添加到列表
      contacts.value.push(contact)
      // 重置表单
      newContact.value = { name: '', online: true }
      showAddDialog.value = false
      ElMessage.success('添加成功')
    }
  })
}

// 显示删除确认
const showDeleteConfirm = (id) => {
  deleteId.value = id
  showDeleteDialog.value = true
}

// 确认删除
const confirmDelete = () => {
  const index = contacts.value.findIndex(c => c.id === deleteId.value)
  if (index !== -1) {
    const deletedName = contacts.value[index].remark || contacts.value[index].name
    contacts.value.splice(index, 1)
    // 如果删除的是选中的联系人，清空选中状态
    if (selectedContact.value?.id === deleteId.value) {
      selectedContact.value = null
    }
    showDeleteDialog.value = false
    ElMessage.success(`已删除 ${deletedName}`)
  }
}

// 显示备注弹窗
const showRemarkDialog = (contact) => {
  currentContactId.value = contact.id
  currentRemark.value = { remark: contact.remark || '' }
  showRemarkDialogVisible.value = true
}

// 保存备注
const saveRemark = () => {
  const index = contacts.value.findIndex(c => c.id === currentContactId.value)
  if (index !== -1) {
    const oldRemark = contacts.value[index].remark
    contacts.value[index].remark = currentRemark.value.remark
    showRemarkDialogVisible.value = false
    ElMessage.success(oldRemark ? '备注已更新' : '备注已保存')
  }
}
</script>

<style scoped>
.contact-page {
  background-color: #f7f7f7;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* 顶部区域美化 */
.top-container {
  background-color: white;
  border-radius: 0 0 12px 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  margin-bottom: 15px;
}

.top-bar {
  background-color: #0084ffd6;
  padding: 20px 20px 15px;
  border-radius: 0 0 12px 12px;
  position: relative;
  overflow: hidden;
}

/* 顶部装饰 */
.top-bar::before {
  content: '';
  position: absolute;
  top: 0;
  right: 20px;
  width: 120px;
  height: 120px;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  transform: translateY(-60%);
}

.page-title {
  margin: 0 0 15px 0;
  font-size: 20px;
  font-weight: 600;
  color: white;
  position: relative;
  z-index: 1;
}

.search-container {
  position: relative;
  background-color: rgba(255, 255, 255, 0.25);
  border-radius: 24px;
  padding: 10px 15px;
  display: flex;
  align-items: center;
  backdrop-filter: blur(5px);
  position: relative;
  z-index: 1;
}

.search-icon {
  margin-right: 10px;
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.8);
}

.search-input {
  background: transparent;
  border: none;
  color: white;
  width: 100%;
  outline: none;
  font-size: 14px;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

/* 操作按钮 */
.action-buttons {
  padding: 12px 20px;
  background-color: white;
  border-bottom: 1px solid #f0f0f0;
}

.add-btn {
  border-radius: 20px;
  padding: 6px 16px;
  font-size: 13px;
  background: #0084ffd7;
  border: none;
  transition: all 0.2s;
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 132, 255, 0.3);
}

/* 联系人分组样式 */
.contact-groups {
  flex: 1;
  overflow-y: auto;
  padding: 15px 20px;
}

.group-section {
  margin-bottom: 30px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.group-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  font-size: 13px;
  color: #666;
  background-color: #fafafa;
  border-bottom: 1px solid #f0f0f0;
}

.group-count {
  background-color: #e8f3ff;
  color: #0084ffda;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

/* 联系人列表样式 */
.contact-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.contact-item {
  display: flex;
  align-items: center;
  padding: 14px 20px;
  background-color: white;
  border-bottom: 1px solid #f7f7f7;
  cursor: pointer;
  transition: background-color 0.2s;
  position: relative;
}

.contact-item:last-child {
  border-bottom: none;
}

.contact-item:hover {
  background-color: #f9f9f9;
}

.contact-item.selected {
  background-color: #f0f7ff;
}

.contact-item.selected::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 3px;
  background-color: #0084ff;
}

/* 头像样式 */
.avatar-wrapper {
  position: relative;
  margin-right: 15px;
  flex-shrink: 0;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #f0f0f0;
}

.offline-avatar {
  filter: grayscale(70%);
}

.online-indicator {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 14px;
  height: 14px;
  background-color: #00c853;
  border: 2px solid white;
  border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(0, 200, 83, 0.3);
}

/* 联系人信息样式 */
.contact-info {
  flex: 1;
  overflow: hidden;
}

.contact-name {
  font-size: 16px;
  color: #333;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: flex;
  align-items: center;
  gap: 6px;
}

.original-name {
  font-size: 12px;
  color: #999;
  font-weight: normal;
}

.contact-meta {
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 操作图标 */
.contact-actions {
  display: flex;
  gap: 15px;
  opacity: 0;
  transition: opacity 0.2s;
  margin-left: 10px;
}

.contact-item:hover .contact-actions {
  opacity: 1;
}

.action-icon {
  width: 20px;
  height: 20px;
  cursor: pointer;
  transition: transform 0.2s;
}

.action-icon:hover {
  transform: scale(1.15);
}

.edit-icon {
  color: #0084ff;
}

.delete-icon {
  color: #ff4d4f;
}

/* 弹窗样式 */
.custom-dialog {
  border-radius: 12px;
  overflow: hidden;
}

.custom-dialog .el-dialog__header {
  background-color: #f7f9fc;
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.custom-dialog .el-dialog__title {
  font-size: 16px;
  color: #333;
  font-weight: 500;
}

.custom-dialog .el-dialog__body {
  padding: 24px 20px;
}

.add-form, .remark-form {
  margin-top: 10px;
}

.status-item {
  margin-bottom: 10px;
}

.status-radio {
  display: flex;
  gap: 20px;
  margin-top: 5px;
}

.radio-option {
  padding: 4px 12px;
  border-radius: 4px;
  transition: all 0.2s;
}

.radio-option.is-checked {
  background-color: #f0f7ff;
  color: #0084ffb7;
}

.remark-hint {
  margin-top: 6px;
  font-size: 12px;
  color: #999;
}

.delete-dialog .el-dialog__body {
  padding: 30px 20px;
}

.delete-content {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #666;
  font-size: 14px;
}

.warning-icon {
  color: #faad14;
  font-size: 20px;
}

/* 按钮样式 */
.cancel-btn, .confirm-btn {
  border-radius: 6px;
  padding: 6px 16px;
  font-size: 14px;
}

.cancel-btn {
  background-color: #f5f5f5;
  color: #666;
  border: none;
}

.cancel-btn:hover {
  background-color: #eeeeee;
  color: #333;
}

.confirm-btn {
  background-color: #0084ffe0;
  border: none;
}

.confirm-btn:hover {
  background-color: #0073e6c0;
}

.delete-dialog .confirm-btn {
  background-color: #ff4d4f;
}

.delete-dialog .confirm-btn:hover {
  background-color: #f5222d;
}

/* 提示样式 */
.el-tooltip__popper {
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 12px;
}
</style>