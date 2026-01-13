<template>
  <div class="login-container">
    <h2>登录</h2>
    <el-form :model="form" label-width="80px" class="login-form">
      <el-form-item label="用户名">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="form.password" type="password" placeholder="请输入密码"></el-input>
      </el-form-item>
      <el-form-item label="角色">
        <el-radio-group v-model="form.role">
          <el-radio label="user">用户</el-radio>
          <el-radio label="nurse">护理员</el-radio>
          <el-radio label="admin">管理员</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="login">登录</el-button>
        <el-button @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ref } from 'vue';
import { PublicApi } from '../http/api.js';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';

// 角色常量
const RoleConstant = {
  ADMIN: 'admin',
  NURSE: 'nurse',
  RELATIVE: 'user',
  RELATIVE_ENCODED: '5a625bGe' // 家属角色的编码
};

export default {
  name: 'Login',
  setup() {
    const router = useRouter();
    const form = ref({
      username: '',
      password: '',
      role: 'user' // 默认选择用户角色
    });

    const login = async () => {
      try {
        console.log('登录表单数据:', form.value);
        const response = await PublicApi.login(form.value);
        console.log('登录响应:', response);
        if (response.data.state) {
          const token = response.data.data.token;
          console.log('获取到的token:', token);
          localStorage.setItem('token', token);

          // 使用用户选择的角色
          const role = form.value.role;
          console.log('用户选择的角色:', role);
          localStorage.setItem('role', role);

          ElMessage.success('登录成功');

          // 根据角色跳转到对应页面
          console.log('根据角色跳转到对应页面');
          let targetPath = '/user/home'; // 默认跳转到用户页面
          
          switch (role) {
            case RoleConstant.ADMIN:
              targetPath = '/admin/home';
              break;
            case RoleConstant.NURSE:
              targetPath = '/nurse/home';
              break;
            case RoleConstant.RELATIVE:
            case 'user':
              targetPath = '/user/home';
              break;
            default:
              targetPath = '/user/home';
          }
          
          console.log('准备跳转到:', targetPath);
          
          // 使用router.push进行跳转
          console.log('使用router.push跳转到:', targetPath);
          router.push(targetPath).then(() => {
            console.log('跳转成功');
          }).catch(err => {
            console.error('跳转失败:', err);
            // 如果router.push失败，尝试使用window.location.href
            console.log('尝试使用window.location.href跳转');
            window.location.href = targetPath;
          });
        } else {
          ElMessage.error(response.data.message || '登录失败');
        }
      } catch (error) {
        console.error('登录请求失败:', error);
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const reset = () => {
      form.value = {
        username: '',
        password: '',
        role: 'user'
      };
    };

    return {
      form,
      login,
      reset
    };
  }
};
</script>

<style scoped>
.login-container {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  margin: 20px;
}

.login-form {
  max-width: 400px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>