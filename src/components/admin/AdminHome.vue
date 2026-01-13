<template>
  <div class="admin-home-container">
    <h2>管理员中心</h2>
    
    <!-- 欢迎信息 -->
    <el-card class="welcome-card">
      <template #header>
        <div class="card-header">
          <span>欢迎使用</span>
        </div>
      </template>
      <div class="welcome-content">
        <p>您好，欢迎登录养老院管理系统！</p>
        <p>作为管理员，您可以：</p>
        <ul>
          <li>管理所有用户账户</li>
          <li>管理所有护理员账户</li>
          <li>管理所有老人信息</li>
          <li>配置系统设置</li>
        </ul>
      </div>
    </el-card>
    
    <!-- 功能按钮 -->
    <el-card class="function-card">
      <template #header>
        <div class="card-header">
          <span>管理员功能</span>
        </div>
      </template>
      <div class="function-buttons">
        <el-button type="primary" @click="navigateToUserManagement">
          <el-icon><UserFilled /></el-icon>
          用户管理
        </el-button>
        <el-button type="success" @click="navigateToNurseManagement">
          <el-icon><User /></el-icon>
          护理员管理
        </el-button>
        <el-button type="warning" @click="navigateToElderlyManagement">
          <el-icon><Avatar /></el-icon>
          老人管理
        </el-button>
        <el-button type="danger" @click="navigateToSystemSettings">
          <el-icon><Setting /></el-icon>
          系统设置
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
import { UserFilled, User, Avatar, Setting, SwitchButton } from '@element-plus/icons-vue';

export default {
  name: 'AdminHome',
  setup() {
    const router = useRouter();

    const navigateToUserManagement = () => {
      router.push('/admin/userManagement');
    };

    const navigateToNurseManagement = () => {
      router.push('/admin/nurseManagement');
    };

    const navigateToElderlyManagement = () => {
      router.push('/admin/elderlyManagement');
    };

    const navigateToSystemSettings = () => {
      router.push('/admin/systemSettings');
    };

    const logout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      ElMessage.success('退出登录成功');
      window.location.href = '/';
    };

    return {
      navigateToUserManagement,
      navigateToNurseManagement,
      navigateToElderlyManagement,
      navigateToSystemSettings,
      logout
    };
  }
};
</script>

<style scoped>
.admin-home-container {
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
  flex-wrap: wrap;
}

.function-buttons .el-button {
  flex: 1;
  min-width: 150px;
  justify-content: center;
}

.quick-actions {
  padding: 20px;
  text-align: right;
}
</style>