<template>
  <div class="elderly-management-container">
    <h2>老人管理</h2>
    <el-card class="elderly-management-card">
      <template #header>
        <div class="card-header">
          <span>老人管理功能</span>
        </div>
      </template>
      <div class="card-body">
        <el-tabs>
          <el-tab-pane label="入院管理">
            <el-form :model="checkInForm" label-width="120px" class="check-in-form">
              <el-form-item label="老人姓名">
                <el-input v-model="checkInForm.elderlyName" placeholder="请输入老人姓名"></el-input>
              </el-form-item>
              <el-form-item label="居住状态">
                <el-input v-model="checkInForm.livingStatus" placeholder="请输入居住状态"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="checkIn">办理入院</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
          
          <el-tab-pane label="出院管理">
            <el-form :model="checkOutForm" label-width="120px" class="check-out-form">
              <el-form-item label="老人姓名">
                <el-input v-model="checkOutForm.elderlyName" placeholder="请输入老人姓名"></el-input>
              </el-form-item>
              <el-form-item label="居住状态">
                <el-input v-model="checkOutForm.livingStatus" placeholder="请输入居住状态"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="checkOut">办理出院</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
          
          <el-tab-pane label="房间分配">
            <el-form :model="roomForm" label-width="120px" class="room-form">
              <el-form-item label="老人姓名">
                <el-input v-model="roomForm.elderlyName" placeholder="请输入老人姓名"></el-input>
              </el-form-item>
              <el-form-item label="房间号">
                <el-input v-model="roomForm.roomId" type="number" placeholder="请输入房间号"></el-input>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="addRoomId">分配房间</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
          
          <el-tab-pane label="头像上传">
            <el-form :model="avatarForm" label-width="120px" class="avatar-form">
              <el-form-item label="用户名">
                <el-input v-model="avatarForm.username" placeholder="请输入用户名"></el-input>
              </el-form-item>
              <el-form-item label="头像">
                <el-upload
                  class="avatar-uploader"
                  action=""
                  :auto-upload="false"
                  :on-change="handleFileChange"
                  :show-file-list="false"
                >
                  <img v-if="imageUrl" :src="imageUrl" class="avatar">
                  <i v-else class="el-icon-plus avatar-uploader-icon"></i>
                </el-upload>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="upAvatar">上传头像</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </div>
    </el-card>
  </div>
</template>

<script>
import { ref } from 'vue';
import { NurseApi } from '../../http/api.js';
import { ElMessage } from 'element-plus';

export default {
  name: 'ElderlyManagement',
  setup() {
    const checkInForm = ref({
      elderlyName: '',
      livingStatus: ''
    });
    
    const checkOutForm = ref({
      elderlyName: '',
      livingStatus: ''
    });
    
    const roomForm = ref({
      elderlyName: '',
      roomId: ''
    });
    
    const avatarForm = ref({
      username: ''
    });
    
    const imageUrl = ref('');
    const file = ref(null);

    const checkIn = async () => {
      try {
        const response = await NurseApi.checkIn(checkInForm.value);
        if (response.data.state) {
          ElMessage.success('入院办理成功');
        } else {
          ElMessage.error(response.data.message || '入院办理失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const checkOut = async () => {
      try {
        const response = await NurseApi.checkOut(checkOutForm.value);
        if (response.data.state) {
          ElMessage.success('出院办理成功');
        } else {
          ElMessage.error(response.data.message || '出院办理失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const addRoomId = async () => {
      try {
        const response = await NurseApi.addRoomId(roomForm.value);
        if (response.data.state) {
          ElMessage.success('房间分配成功');
        } else {
          ElMessage.error(response.data.message || '房间分配失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    const handleFileChange = (file) => {
      imageUrl.value = URL.createObjectURL(file.raw);
      file.value = file.raw;
    };

    const upAvatar = async () => {
      if (!file.value) {
        ElMessage.error('请选择头像文件');
        return;
      }
      
      try {
        const response = await NurseApi.upAvatar(avatarForm.value.username, file.value);
        if (response.data.state) {
          ElMessage.success('头像上传成功');
        } else {
          ElMessage.error(response.data.message || '头像上传失败');
        }
      } catch (error) {
        ElMessage.error('请求失败，请稍后重试');
      }
    };

    return {
      checkInForm,
      checkOutForm,
      roomForm,
      avatarForm,
      imageUrl,
      checkIn,
      checkOut,
      addRoomId,
      handleFileChange,
      upAvatar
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

.check-in-form,
.check-out-form,
.room-form,
.avatar-form {
  margin-top: 20px;
}

.avatar-uploader {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: border-color .3s;
}

.avatar-uploader:hover {
  border-color: #409EFF;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  line-height: 178px;
  text-align: center;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}
</style>