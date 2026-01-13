<template>
  <div class="navigation">
    <el-menu :default-active="activeIndex" class="el-menu-demo" mode="horizontal" router>
      <el-menu-item index="/">登录</el-menu-item>
      <el-menu-item index="/register">注册</el-menu-item>
      <el-menu-item index="/forgot_password">忘记密码</el-menu-item>
      
      <!-- 用户相关菜单 -->
      <el-sub-menu v-if="hasUserAccess" index="/user">
        <template #title>用户中心</template>
        <el-menu-item index="/user/home">用户主页</el-menu-item>
        <el-menu-item index="/user/updateInfo">完善个人信息</el-menu-item>
        <el-menu-item index="/user/addElderly">添加老人信息</el-menu-item>
        <el-menu-item index="/user/payment">支付管理</el-menu-item>
      </el-sub-menu>
      
      <!-- 护理员相关菜单 -->
      <el-sub-menu v-if="hasNurseAccess" index="/nurse">
        <template #title>护理员中心</template>
        <el-menu-item index="/nurse/home">护理员主页</el-menu-item>
        <el-menu-item index="/nurse/healthRecord">健康记录管理</el-menu-item>
        <el-menu-item index="/nurse/serviceSchedule">服务安排管理</el-menu-item>
        <el-menu-item index="/nurse/elderlyManagement">老人管理</el-menu-item>
      </el-sub-menu>
      
      <!-- 管理员相关菜单 -->
      <el-sub-menu v-if="hasAdminAccess" index="/admin">
        <template #title>管理员中心</template>
        <el-menu-item index="/admin/home">管理员主页</el-menu-item>
        <el-menu-item index="/admin/userManagement">用户管理</el-menu-item>
        <el-menu-item index="/admin/nurseManagement">护理员管理</el-menu-item>
        <el-menu-item index="/admin/elderlyManagement">老人管理</el-menu-item>
        <el-menu-item index="/admin/systemSettings">系统设置</el-menu-item>
      </el-sub-menu>
      
      <!-- 登出按钮 -->
      <el-menu-item v-if="isLoggedIn" @click="logout">登出</el-menu-item>
    </el-menu>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';

export default {
  name: 'Navigation',
  setup() {
    const route = useRoute();
    
    const activeIndex = computed(() => {
      return route.path;
    });
    
    // 检查是否登录
    const isLoggedIn = computed(() => {
      return !!localStorage.getItem('token');
    });
    
    // 获取用户角色
    const userRole = computed(() => {
      return localStorage.getItem('role');
    });
    
    // 检查是否有用户访问权限
    const hasUserAccess = computed(() => {
      return isLoggedIn.value && (userRole.value === 'user' || userRole.value === 'admin');
    });
    
    // 检查是否有护理员访问权限
    const hasNurseAccess = computed(() => {
      return isLoggedIn.value && (userRole.value === 'nurse' || userRole.value === 'admin');
    });
    
    // 检查是否有管理员访问权限
    const hasAdminAccess = computed(() => {
      return isLoggedIn.value && userRole.value === 'admin';
    });
    
    // 登出功能
    const logout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('role');
      ElMessage.success('登出成功');
      // 跳转到登录页
      window.location.href = '/';
    };
    
    return {
      activeIndex,
      isLoggedIn,
      hasUserAccess,
      hasNurseAccess,
      hasAdminAccess,
      logout
    };
  }
};
</script>

<style scoped>
.navigation {
  margin-bottom: 20px;
}
</style>