<template>
  <div class="service-schedule-container">
    <h2>服务安排管理</h2>
    <el-card class="service-schedule-card">
      <template #header>
        <div class="card-header">
          <span>服务安排功能</span>
        </div>
      </template>
      <div class="card-body">
        <el-form :model="form" label-width="120px" class="service-schedule-form">
          <el-form-item label="状态">
            <el-select v-model="form.status" placeholder="请选择状态">
              <el-option label="已完成" value="已完成"></el-option>
              <el-option label="进行中" value="进行中"></el-option>
              <el-option label="未开始" value="未开始"></el-option>
              <el-option label="已取消" value="已取消"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="ID">
            <el-input v-model="form.ID" type="number" placeholder="请输入ID"></el-input>
          </el-form-item>
          <el-form-item label="老人姓名">
            <el-input v-model="form.elderlyName" placeholder="请输入老人姓名"></el-input>
          </el-form-item>
          <el-form-item label="服务名称">
            <el-input v-model="form.serviceName" placeholder="请输入服务名称"></el-input>
          </el-form-item>
          <el-form-item label="护理员姓名">
            <el-input v-model="form.staffName" placeholder="请输入护理员姓名"></el-input>
          </el-form-item>
          <el-form-item label="备注">
            <el-input v-model="form.reason" placeholder="请输入备注"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="updateStatus">更新服务状态</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { NurseApi } from '../../http/api.js';
import { ElMessage } from 'element-plus';

export default {
  name: 'ServiceSchedule',
  setup() {
    const form = ref({
      status: '',
      ID: '',
      elderlyName: '',
      serviceName: '',
      staffName: '',
      reason: ''
    });

    const updateStatus = async () => {
      try {
        const response = await NurseApi.updateStatus(
          form.value.status,
          form.value.ID,
          form.value.elderlyName,
          form.value.serviceName,
          form.value.staffName,
          form.value.reason
        );
        if (response.data.state) {
          ElMessage.success('服务状态更新成功');
        } else {
          ElMessage.error(response.data.message || '服务状态更新失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    return {
      form,
      updateStatus
    };
  }
};
</script>

<style scoped>
.service-schedule-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.service-schedule-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-body {
  padding: 20px;
}

.service-schedule-form {
  max-width: 600px;
  margin: 0 auto;
}
</style>