<template>
  <div class="payment-container">
    <h2>支付管理</h2>
    <el-card class="payment-card">
      <template #header>
        <div class="card-header">
          <span>支付功能</span>
        </div>
      </template>
      <div class="card-body">
        <el-form :model="form" label-width="100px" class="payment-form">
          <el-form-item label="老人姓名">
            <el-input v-model="form.elderlyName" placeholder="请输入老人姓名"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="pay">立即支付</el-button>
          </el-form-item>
        </el-form>
        
        <el-divider>退款管理</el-divider>
        
        <el-form :model="refundForm" label-width="100px" class="refund-form">
          <el-form-item label="账单号">
            <el-input v-model="refundForm.billNo" placeholder="请输入账单号"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="refund">申请退款</el-button>
          </el-form-item>
        </el-form>
        
        <el-divider>支付查询</el-divider>
        
        <el-form :model="queryForm" label-width="100px" class="query-form">
          <el-form-item label="账单号">
            <el-input v-model="queryForm.billNo" placeholder="请输入账单号"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="getPayInfo">查询支付信息</el-button>
          </el-form-item>
        </el-form>
        
        <div v-if="payInfo" class="pay-info">
          <h3>支付信息</h3>
          <el-table :data="payInfo" style="width: 100%">
            <el-table-column prop="key" label="项目"></el-table-column>
            <el-table-column prop="value" label="值"></el-table-column>
          </el-table>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { UserApi } from '../../http/api.js';
import { ElMessage } from 'element-plus';

export default {
  name: 'Payment',
  setup() {
    const form = ref({
      elderlyName: ''
    });
    
    const refundForm = ref({
      billNo: ''
    });
    
    const queryForm = ref({
      billNo: ''
    });
    
    const payInfo = ref(null);

    const pay = async () => {
      try {
        const response = await UserApi.pay(form.value.elderlyName);
        if (response.data.state) {
          ElMessage.success('支付请求成功');
          // 这里可以跳转到支付页面或处理支付回调
        } else {
          ElMessage.error(response.data.message || '支付请求失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const refund = async () => {
      try {
        const response = await UserApi.refund(refundForm.value.billNo);
        if (response.data.state) {
          ElMessage.success('退款申请成功');
        } else {
          ElMessage.error(response.data.message || '退款申请失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const getPayInfo = async () => {
      try {
        const response = await UserApi.getPay(queryForm.value.billNo);
        if (response.data.state) {
          ElMessage.success('查询成功');
          // 处理支付信息，转换为表格数据
          const info = response.data.data;
          payInfo.value = Object.entries(info).map(([key, value]) => ({
            key,
            value
          }));
        } else {
          ElMessage.error(response.data.message || '查询失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    return {
      form,
      refundForm,
      queryForm,
      payInfo,
      pay,
      refund,
      getPayInfo
    };
  }
};
</script>

<style scoped>
.payment-container {
  padding: 20px;
  background-color: #f5f7fa;
  min-height: 80vh;
}

.payment-card {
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

.payment-form,
.refund-form,
.query-form {
  margin-bottom: 20px;
}

.pay-info {
  margin-top: 20px;
}
</style>