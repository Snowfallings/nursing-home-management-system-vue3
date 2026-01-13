<template>
  <div class="user-management-container">
    <h2>用户管理</h2>
    <el-card class="user-management-card">
      <template #header>
        <div class="card-header">
          <span>用户管理功能</span>
          <el-button type="primary" @click="reloadUsers">
            <el-icon><Refresh /></el-icon>
            刷新数据
          </el-button>
        </div>
      </template>
      <div class="card-body">
        <el-skeleton :loading="loading" animated style="width: 100%">
          <template #template>
            <el-skeleton-item variant="p" style="width: 100%" />
            <el-skeleton-item variant="p" style="width: 100%" />
            <el-skeleton-item variant="p" style="width: 100%" />
            <el-skeleton-item variant="p" style="width: 100%" />
          </template>
          <template #default>
            <el-alert
              v-if="error"
              type="error"
              :title="error"
              show-icon
              :closable="false"
            />
            <el-empty
              v-else-if="users.length === 0"
              description="暂无用户数据"
            />
            <el-table
              v-else
              :data="users"
              style="width: 100%"
              stripe
              border
            >
              <el-table-column prop="id" label="ID" width="80"></el-table-column>
              <el-table-column prop="username" label="用户名"></el-table-column>
              <el-table-column prop="role" label="角色"></el-table-column>
              <el-table-column prop="status" label="状态"></el-table-column>
              <el-table-column label="操作" width="150">
                <template #default="scope">
                  <el-button size="small" @click="editUser(scope.row)">
                    <el-icon><Edit /></el-icon>
                    编辑
                  </el-button>
                  <el-button size="small" type="danger" @click="deleteUser(scope.row.id)">
                    <el-icon><Delete /></el-icon>
                    删除
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </template>
        </el-skeleton>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { Refresh, Edit, Delete } from '@element-plus/icons-vue';

export default {
  name: 'UserManagement',
  setup() {
    const users = ref([]);
    const loading = ref(false);
    const error = ref('');

    // 加载用户数据
    const loadUsers = async () => {
      loading.value = true;
      error.value = '';
      
      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟数据
        users.value = [
          { id: 1, username: 'user1', role: 'user', status: '正常' },
          { id: 2, username: 'user2', role: 'user', status: '正常' },
          { id: 3, username: 'user3', role: 'user', status: '禁用' },
          { id: 4, username: 'user4', role: 'user', status: '正常' },
          { id: 5, username: 'user5', role: 'user', status: '正常' }
        ];
        
        ElMessage.success('用户数据加载成功');
      } catch (err) {
        error.value = '加载用户数据失败，请稍后重试';
        ElMessage.error(error.value);
      } finally {
        loading.value = false;
      }
    };

    // 刷新用户数据
    const reloadUsers = () => {
      loadUsers();
    };

    const editUser = (user) => {
      ElMessage.info('编辑用户: ' + user.username);
    };

    const deleteUser = (id) => {
      ElMessage.info('删除用户ID: ' + id);
    };

    // 组件挂载时自动加载数据
    onMounted(() => {
      loadUsers();
    });

    return {
      users,
      loading,
      error,
      editUser,
      deleteUser,
      reloadUsers
    };
  }
};
</script>

<style scoped>
.user-management-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.user-management-card {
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
</style>