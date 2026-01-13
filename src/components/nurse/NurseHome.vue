<template>
  <div class="nurse-home-container">
    <h2>护理员中心</h2>
    
    <!-- 欢迎信息 -->
    <el-card class="welcome-card">
      <template #header>
        <div class="card-header">
          <span>欢迎使用</span>
        </div>
      </template>
      <div class="welcome-content">
        <p>您好，欢迎登录养老院管理系统！</p>
        <p>作为护理员，您可以：</p>
        <ul>
          <li>记录和管理老人健康信息</li>
          <li>安排和管理服务计划</li>
          <li>查看和管理老人基本信息</li>
        </ul>
      </div>
    </el-card>
    
    <!-- 功能按钮 -->
    <el-card class="function-card">
      <template #header>
        <div class="card-header">
          <span>护理员功能</span>
        </div>
      </template>
      <div class="function-buttons">
        <el-button type="primary" @click="navigateToHealthRecord">
          <el-icon><Monitor /></el-icon>
          健康记录管理
        </el-button>
        <el-button type="success" @click="navigateToServiceSchedule">
          <el-icon><Calendar /></el-icon>
          服务安排管理
        </el-button>
        <el-button type="warning" @click="navigateToElderlyManagement">
          <el-icon><Avatar /></el-icon>
          老人管理
        </el-button>
      </div>
    </el-card>
    
    <!-- 快速操作 -->
    <el-card class="quick-actions-card">
      <template #header>
        <div class="card-header">
          <span>快速操作</span>
        </div>
      </template>
      <div class="quick-actions">
        <el-button @click="logout">
          <el-icon><SwitchButton /></el-icon>
          退出登录
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { Monitor, Calendar, Avatar, SwitchButton } from '@element-plus/icons-vue';

export default {
  name: 'NurseHome',
  setup() {
    const router = useRouter();

    const navigateToHealthRecord = () => {
      router.push('/nurse/healthRecord');
    };

    const navigateToServiceSchedule = () => {
      router.push('/nurse/serviceSchedule');
    };

    const navigateToElderlyManagement = () => {
      router.push('/nurse/elderlyManagement');
    };

    const logout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      ElMessage.success('退出登录成功');
      window.location.href = '/';
    };

    return {
      navigateToHealthRecord,
      navigateToServiceSchedule,
      navigateToElderlyManagement,
      logout
    };
  }
};
</script>

<style scoped>
.nurse-home-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.welcome-card,
.function-card,
.quick-actions-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.welcome-content {
  padding: 20px;
  line-height: 1.8;
}

.welcome-content ul {
  margin-top: 10px;
  padding-left: 20px;
}

.function-buttons {
  display: flex;
  gap: 15px;
  padding: 20px;
}

.function-buttons .el-button {
  flex: 1;
  justify-content: center;
}

.quick-actions {
  padding: 20px;
  text-align: right;
}
</style>