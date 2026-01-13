<template>
  <div class="elderly-management-container">
    <h2>老人管理</h2>
    <el-card class="elderly-management-card">
      <template #header>
        <div class="card-header">
          <span>老人管理功能</span>
          <el-button type="primary" @click="reloadElderly">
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
              v-else-if="elderlyList.length === 0"
              description="暂无老人数据"
            />
            <el-table
              v-else
              :data="elderlyList"
              style="width: 100%"
              stripe
              border
            >
              <el-table-column prop="id" label="ID" width="80"></el-table-column>
              <el-table-column prop="elderlyName" label="姓名"></el-table-column>
              <el-table-column prop="gender" label="性别" width="80"></el-table-column>
              <el-table-column prop="age" label="年龄" width="80"></el-table-column>
              <el-table-column prop="roomId" label="房间号" width="80"></el-table-column>
              <el-table-column prop="livingStatus" label="居住状态"></el-table-column>
              <el-table-column label="操作" width="150">
                <template #default="scope">
                  <el-button size="small" @click="editElderly(scope.row)">
                    <el-icon><Edit /></el-icon>
                    编辑
                  </el-button>
                  <el-button size="small" type="danger" @click="deleteElderly(scope.row.id)">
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
  name: 'AdminElderlyManagement',
  setup() {
    const elderlyList = ref([]);
    const loading = ref(false);
    const error = ref('');

    // 加载老人数据
    const loadElderly = async () => {
      loading.value = true;
      error.value = '';
      
      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 模拟数据
        elderlyList.value = [
          { id: 1, elderlyName: '老人1', gender: '男', age: 80, roomId: 101, livingStatus: '在院' },
          { id: 2, elderlyName: '老人2', gender: '女', age: 75, roomId: 102, livingStatus: '在院' },
          { id: 3, elderlyName: '老人3', gender: '男', age: 85, roomId: 103, livingStatus: '出院' },
          { id: 4, elderlyName: '老人4', gender: '女', age: 78, roomId: 104, livingStatus: '在院' },
          { id: 5, elderlyName: '老人5', gender: '男', age: 82, roomId: 105, livingStatus: '在院' }
        ];
        
        ElMessage.success('老人数据加载成功');
      } catch (err) {
        error.value = '加载老人数据失败，请稍后重试';
        ElMessage.error(error.value);
      } finally {
        loading.value = false;
      }
    };

    // 刷新老人数据
    const reloadElderly = () => {
      loadElderly();
    };

    const editElderly = (elderly) => {
      ElMessage.info('编辑老人: ' + elderly.elderlyName);
    };

    const deleteElderly = (id) => {
      ElMessage.info('删除老人ID: ' + id);
    };

    // 组件挂载时自动加载数据
    onMounted(() => {
      loadElderly();
    });

    return {
      elderlyList,
      loading,
      error,
      editElderly,
      deleteElderly,
      reloadElderly
    };
  }
};
</script>

<style scoped>
.elderly-management-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.elderly-management-card {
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