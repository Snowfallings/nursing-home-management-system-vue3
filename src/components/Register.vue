<template>
  <div class="register-container">
    <h2>注册</h2>
    <el-form :model="form" label-width="80px" class="register-form">
      <el-form-item label="用户名">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="form.password" type="password" placeholder="请输入密码"></el-input>
      </el-form-item>
      <el-form-item label="注册类型">
        <el-radio-group v-model="registerType">
          <el-radio label="user">普通用户</el-radio>
          <el-radio label="nurse">护理员</el-radio>
          <el-radio label="admin">管理员</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="register">注册</el-button>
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

export default {
  name: 'Register',
  setup() {
    const router = useRouter();
    const form = ref({
      username: '',
      password: ''
    });
    const registerType = ref('user');

    const register = async () => {
      try {
        let response;
        switch (registerType.value) {
          case 'user':
            response = await PublicApi.userRegister(form.value);
            break;
          case 'nurse':
            response = await PublicApi.nurseRegister(form.value);
            break;
          case 'admin':
            response = await PublicApi.adminRegister(form.value);
            break;
          default:
            ElMessage.error('请选择注册类型');
            return;
        }
        
        if (response.data.state) {
          ElMessage.success('注册成功');
          router.push('/');
        } else {
          ElMessage.error(response.data.message || '注册失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const reset = () => {
      form.value = {
        username: '',
        password: ''
      };
    };

    return {
      form,
      registerType,
      register,
      reset
    };
  }
};
</script>

<style scoped>
.register-container {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  margin: 20px;
}

.register-form {
  max-width: 400px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>