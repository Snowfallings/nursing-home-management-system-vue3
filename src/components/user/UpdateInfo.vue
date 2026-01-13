<template>
  <div class="update-info-container">
    <h2>完善个人信息</h2>
    <el-form :model="form" label-width="80px" class="update-info-form">
      <el-form-item label="用户名">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="真实姓名">
        <el-input v-model="form.realName" placeholder="请输入真实姓名"></el-input>
      </el-form-item>
      <el-form-item label="手机号">
        <el-input v-model="form.phone" placeholder="请输入手机号"></el-input>
      </el-form-item>
      <el-form-item label="邮箱">
        <el-input v-model="form.email" placeholder="请输入邮箱"></el-input>
      </el-form-item>
      <el-form-item label="身份证号">
        <el-input v-model="form.idCard" placeholder="请输入身份证号"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="updateInfo">提交</el-button>
        <el-button @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import { ref } from 'vue';
import { UserApi } from '../../http/api.js';
import { ElMessage } from 'element-plus';

export default {
  name: 'UpdateInfo',
  setup() {
    const form = ref({
      username: '',
      realName: '',
      phone: '',
      email: '',
      idCard: ''
    });

    const updateInfo = async () => {
      try {
        const response = await UserApi.updateInfo(form.value);
        if (response.data.state) {
          ElMessage.success('信息更新成功');
        } else {
          ElMessage.error(response.data.message || '信息更新失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const reset = () => {
      form.value = {
        username: '',
        realName: '',
        phone: '',
        email: '',
        idCard: ''
      };
    };

    return {
      form,
      updateInfo,
      reset
    };
  }
};
</script>

<style scoped>
.update-info-container {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  margin: 20px;
}

.update-info-form {
  max-width: 500px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>