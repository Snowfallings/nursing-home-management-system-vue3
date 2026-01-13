<template>
  <div class="system-settings-container">
    <h2>系统设置</h2>
    <el-card class="system-settings-card">
      <template #header>
        <div class="card-header">
          <span>系统设置功能</span>
        </div>
      </template>
      <div class="card-body">
        <el-tabs>
          <el-tab-pane label="基本设置">
            <el-form :model="basicForm" label-width="120px" class="basic-form">
              <el-form-item label="系统名称">
                <el-input v-model="basicForm.systemName" placeholder="请输入系统名称"></el-input>
              </el-form-item>
              <el-form-item label="系统版本">
                <el-input v-model="basicForm.systemVersion" placeholder="请输入系统版本"></el-input>
              </el-form-item>
              <el-form-item label="系统描述">
                <el-input v-model="basicForm.systemDescription" type="textarea" placeholder="请输入系统描述"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveBasicSettings">保存设置</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
          
          <el-tab-pane label="安全设置">
            <el-form :model="securityForm" label-width="120px" class="security-form">
              <el-form-item label="密码长度">
                <el-input v-model="securityForm.passwordLength" type="number" placeholder="请输入密码长度"></el-input>
              </el-form-item>
              <el-form-item label="密码复杂度">
                <el-select v-model="securityForm.passwordComplexity" placeholder="请选择密码复杂度">
                  <el-option label="低" value="低"></el-option>
                  <el-option label="中" value="中"></el-option>
                  <el-option label="高" value="高"></el-option>
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="saveSecuritySettings">保存设置</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
          
          <el-tab-pane label="日志管理">
            <el-button type="primary" @click="clearLogs">清除日志</el-button>
            <el-button type="success" @click="exportLogs">导出日志</el-button>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { ElMessage } from 'element-plus';

export default {
  name: 'SystemSettings',
  setup() {
    const basicForm = ref({
      systemName: '养老院管理系统',
      systemVersion: '1.0.0',
      systemDescription: '养老院管理系统是一个综合性的养老服务管理平台'
    });
    
    const securityForm = ref({
      passwordLength: 6,
      passwordComplexity: '中'
    });

    const saveBasicSettings = () => {
      ElMessage.success('基本设置保存成功');
    };

    const saveSecuritySettings = () => {
      ElMessage.success('安全设置保存成功');
    };

    const clearLogs = () => {
      ElMessage.success('日志清除成功');
    };

    const exportLogs = () => {
      ElMessage.success('日志导出成功');
    };

    return {
      basicForm,
      securityForm,
      saveBasicSettings,
      saveSecuritySettings,
      clearLogs,
      exportLogs
    };
  }
};
</script>

<style scoped>
.system-settings-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.system-settings-card {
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

.basic-form,
.security-form {
  margin-top: 20px;
}
</style>