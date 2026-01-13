<template>
  <div class="nurse-management-container">
    <h2>护理员管理</h2>
    <el-card class="nurse-management-card">
      <template #header>
        <div class="card-header">
          <span>护理员管理功能</span>
          <el-button type="primary" @click="reloadNurses">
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
              v-else-if="nurses.length === 0"
              description="暂无护理员数据"
            />
            <el-table
              v-else
              :data="nurses"
              style="width: 100%"
              stripe
              border
            >
              <el-table-column prop="id" label="ID" width="80"></el-table-column>
              <el-table-column prop="username" label="用户名"></el-table-column>
              <el-table-column prop="name" label="姓名"></el-table-column>
              <el-table-column prop="status" label="状态"></el-table-column>
              <el-table-column label="操作" width="150">
                <template #default="scope">
                  <el-button size="small" @click="editNurse(scope.row)">
                    <el-icon><Edit /></el-icon>
                    编辑
                  </el-button>
                  <el-button size="small" type="danger" @click="deleteNurse(scope.row.id)">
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
  name: 'NurseManagement',
  setup() {
    const nurses = ref([]);
    const loading = ref(false);
    const error = ref('');

    // 加载护理员数据
    const loadNurses = async () => {
      loading.value = true;
      error.value = '';
      
      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟数据
        nurses.value = [
          { id: 1, username: 'nurse1', name: '护理员1', status: '正常' },
          { id: 2, username: 'nurse2', name: '护理员2', status: '正常' },
          { id: 3, username: 'nurse3', name: '护理员3', status: '禁用' },
          { id: 4, username: 'nurse4', name: '护理员4', status: '正常' },
          { id: 5, username: 'nurse5', name: '护理员5', status: '正常' }
        ];
        
        ElMessage.success('护理员数据加载成功');
      } catch (err) {
        error.value = '加载护理员数据失败，请稍后重试';
        ElMessage.error(error.value);
      } finally {
        loading.value = false;
      }
    };

    // 刷新护理员数据
    const reloadNurses = () => {
      loadNurses();
    };

    const editNurse = (nurse) => {
      ElMessage.info('编辑护理员: ' + nurse.name);
    };

    const deleteNurse = (id) => {
      ElMessage.info('删除护理员ID: ' + id);
    };

    // 组件挂载时自动加载数据
    onMounted(() => {
      loadNurses();
    });

    return {
      nurses,
      loading,
      error,
      editNurse,
      deleteNurse,
      reloadNurses
    };
  }
};
</script>

<style scoped>
.nurse-management-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.nurse-management-card {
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