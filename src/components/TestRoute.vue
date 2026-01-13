<template>
  <div class="test-container">
    <h2>路由测试页面</h2>
    <el-button @click="testUserRoute">测试用户页面</el-button>
    <el-button @click="testNurseRoute">测试护理员页面</el-button>
    <el-button @click="testAdminRoute">测试管理员页面</el-button>
    <el-button @click="clearStorage">清除存储</el-button>
  </div>
</template>

<script>
import { useRouter } from 'vue-router';

export default {
  name: 'TestRoute',
  setup() {
    const router = useRouter();

    const testUserRoute = () => {
      console.log('测试用户页面访问');
      localStorage.setItem('token', 'test-token');
      localStorage.setItem('role', 'user');
      router.push('/user/home').then(() => {
        console.log('用户页面跳转成功');
      }).catch(err => {
        console.error('用户页面跳转失败:', err);
      });
    };

    const testNurseRoute = () => {
      console.log('测试护理员页面访问');
      localStorage.setItem('token', 'test-token');
      localStorage.setItem('role', 'nurse');
      router.push('/nurse/home').then(() => {
        console.log('护理员页面跳转成功');
      }).catch(err => {
        console.error('护理员页面跳转失败:', err);
      });
    };

    const testAdminRoute = () => {
      console.log('测试管理员页面访问');
      localStorage.setItem('token', 'test-token');
      localStorage.setItem('role', 'admin');
      router.push('/admin/home').then(() => {
        console.log('管理员页面跳转成功');
      }).catch(err => {
        console.error('管理员页面跳转失败:', err);
      });
    };

    const clearStorage = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      console.log('存储已清除');
    };

    return {
      testUserRoute,
      testNurseRoute,
      testAdminRoute,
      clearStorage
    };
  }
};
</script>

<style scoped>
.test-container {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  margin: 20px;
}
</style>