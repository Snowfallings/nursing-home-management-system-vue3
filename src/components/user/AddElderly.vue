<template>
  <div class="add-elderly-container">
    <h2>添加老人信息</h2>
    <el-form :model="form" label-width="100px" class="add-elderly-form">
      <el-form-item label="老人姓名">
        <el-input v-model="form.elderlyName" placeholder="请输入老人姓名"></el-input>
      </el-form-item>
      <el-form-item label="性别">
        <el-radio-group v-model="form.gender">
          <el-radio label="男">男</el-radio>
          <el-radio label="女">女</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="出生日期">
        <el-date-picker v-model="form.birthDate" type="date" placeholder="请选择出生日期"></el-date-picker>
      </el-form-item>
      <el-form-item label="年龄">
        <el-input v-model="form.age" type="number" placeholder="请输入年龄"></el-input>
      </el-form-item>
      <el-form-item label="身份证号">
        <el-input v-model="form.idCard" placeholder="请输入身份证号"></el-input>
      </el-form-item>
      <el-form-item label="地址">
        <el-input v-model="form.address" placeholder="请输入地址"></el-input>
      </el-form-item>
      <el-form-item label="手机号">
        <el-input v-model="form.phone" placeholder="请输入手机号"></el-input>
      </el-form-item>
      <el-form-item label="紧急联系人">
        <el-input v-model="form.emergencyContact" placeholder="请输入紧急联系人"></el-input>
      </el-form-item>
      <el-form-item label="紧急联系电话">
        <el-input v-model="form.emergencyPhone" placeholder="请输入紧急联系电话"></el-input>
      </el-form-item>
      <el-form-item label="健康状况">
        <el-input v-model="form.healthCondition" placeholder="请输入健康状况"></el-input>
      </el-form-item>
      <el-form-item label="过敏史">
        <el-input v-model="form.allergies" placeholder="请输入过敏史"></el-input>
      </el-form-item>
      <el-form-item label="备注">
        <el-input v-model="form.remark" type="textarea" placeholder="请输入备注"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="addElderly">提交</el-button>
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
  name: 'AddElderly',
  setup() {
    const form = ref({
      elderlyName: '',
      gender: '',
      birthDate: '',
      age: '',
      idCard: '',
      address: '',
      phone: '',
      emergencyContact: '',
      emergencyPhone: '',
      healthCondition: '',
      allergies: '',
      remark: ''
    });

    const addElderly = async () => {
      try {
        const response = await UserApi.addElderly(form.value);
        if (response.data.state) {
          ElMessage.success('老人信息添加成功');
          form.value = {
            elderlyName: '',
            gender: '',
            birthDate: '',
            age: '',
            idCard: '',
            address: '',
            phone: '',
            emergencyContact: '',
            emergencyPhone: '',
            healthCondition: '',
            allergies: '',
            remark: ''
          };
        } else {
          ElMessage.error(response.data.message || '老人信息添加失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const reset = () => {
      form.value = {
        elderlyName: '',
        gender: '',
        birthDate: '',
        age: '',
        idCard: '',
        address: '',
        phone: '',
        emergencyContact: '',
        emergencyPhone: '',
        healthCondition: '',
        allergies: '',
        remark: ''
      };
    };

    return {
      form,
      addElderly,
      reset
    };
  }
};
</script>

<style scoped>
.add-elderly-container {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  margin: 20px;
}

.add-elderly-form {
  max-width: 600px;
  margin: 0 auto;
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>