import { defineStore } from 'pinia';
import { queryAll } from '@/api/index';
import { ref } from 'vue';

export const useChatStore = defineStore('chat', () => {
  // 状态定义
  const history = ref([]);
  const currentUser = ref(JSON.parse(localStorage.getItem('user')) || {});
  const errorMessage = ref(''); // 新增：错误信息
  // 异步搜索方法
  const search = async () => {
    errorMessage.value = ''; //清空错误信息
    try {
      const res = await queryAll();
      if (res.code === 200) {
        console.log('请求成功:', res.data);
        history.value = res.data;
      } else {
        errorMessage.value = res.message || '请求失败';
        console.error('API错误:', errorMessage.value);
      }
    } catch (error) {
      errorMessage.value = error.message || '网络错误';
      console.error('网络错误:', errorMessage.value);
    }
  }

  return {
    history,
    currentUser,
    search,
    errorMessage
  };
});