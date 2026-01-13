<template>
  <div class="health-record-container">
    <h2>健康记录管理</h2>
    <el-card class="health-record-card">
      <template #header>
        <div class="card-header">
          <span>健康记录功能</span>
        </div>
      </template>
      <div class="card-body">
        <el-form :model="form" label-width="120px" class="health-record-form">
          <el-form-item label="老人姓名">
            <el-input v-model="form.elderlyName" placeholder="请输入老人姓名"></el-input>
          </el-form-item>
          <el-form-item label="血压">
            <el-input v-model="form.bloodPressure" type="number" placeholder="请输入血压"></el-input>
          </el-form-item>
          <el-form-item label="血糖">
            <el-input v-model="form.bloodSugar" type="number" placeholder="请输入血糖"></el-input>
          </el-form-item>
          <el-form-item label="心率">
            <el-input v-model="form.heartRate" type="number" placeholder="请输入心率"></el-input>
          </el-form-item>
          <el-form-item label="体温">
            <el-input v-model="form.temperature" type="number" placeholder="请输入体温"></el-input>
          </el-form-item>
          <el-form-item label="体重">
            <el-input v-model="form.weight" type="number" placeholder="请输入体重"></el-input>
          </el-form-item>
          <el-form-item label="睡眠质量">
            <el-select v-model="form.sleepQuality" placeholder="请选择睡眠质量">
              <el-option label="好" value="好"></el-option>
              <el-option label="一般" value="一般"></el-option>
              <el-option label="差" value="差"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="活动水平">
            <el-select v-model="form.activityLevel" placeholder="请选择活动水平">
              <el-option label="高" value="高"></el-option>
              <el-option label="中等" value="中等"></el-option>
              <el-option label="低" value="低"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="饮食情况">
            <el-select v-model="form.dietSituation" placeholder="请选择饮食情况">
              <el-option label="良好" value="良好"></el-option>
              <el-option label="一般" value="一般"></el-option>
              <el-option label="较差" value="较差"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="备注">
            <el-input v-model="form.note" type="textarea" placeholder="请输入备注"></el-input>
          </el-form-item>
          <el-form-item label="护理员姓名">
            <el-input v-model="form.staffName" placeholder="请输入护理员姓名"></el-input>
          </el-form-item>
          <el-form-item label="记录类型">
            <el-input v-model="form.recordeType" placeholder="请输入记录类型"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="addHealthRecord">添加健康记录</el-button>
            <el-button type="success" @click="updateHealthRecord">更新健康记录</el-button>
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
  name: 'HealthRecord',
  setup() {
    const form = ref({
      elderlyName: '',
      bloodPressure: '',
      bloodSugar: '',
      heartRate: '',
      temperature: '',
      weight: '',
      sleepQuality: '',
      activityLevel: '',
      dietSituation: '',
      note: '',
      staffName: '',
      recordeType: ''
    });

    const addHealthRecord = async () => {
      try {
        const response = await NurseApi.addHealthRecord(form.value);
        if (response.data.state) {
          ElMessage.success('健康记录添加成功');
        } else {
          ElMessage.error(response.data.message || '健康记录添加失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const updateHealthRecord = async () => {
      try {
        const response = await NurseApi.updateHealthRecord(form.value);
        if (response.data.state) {
          ElMessage.success('健康记录更新成功');
        } else {
          ElMessage.error(response.data.message || '健康记录更新失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    return {
      form,
      addHealthRecord,
      updateHealthRecord
    };
  }
};
</script>

<style scoped>
.health-record-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.health-record-card {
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

.health-record-form {
  max-width: 600px;
  margin: 0 auto;
}
</style>