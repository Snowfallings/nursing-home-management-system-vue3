<script setup>
import { ref, computed, onMounted } from "vue";
import { Upload, Download, Delete, Refresh,View} from "@element-plus/icons-vue";
import {ElMessage,ElMessageBox} from "element-plus";
import { UpFile, all,DeleteFile,download,Viewfile} from "../../http/File.js";

// 状态管理
const uploadFiles = ref([]); // 上传组件的临时文件列表
const mongoFiles = ref([]); // 后端返回的文件列表
const currentFile = ref(null);
const showSuccess = ref(false);
const showError = ref(false);
const successText = ref('');
const errorText = ref('');
const loading = ref(false);
const showTitle = ref(true);
const title = ref("已上传文件列表");
const previewVisible = ref(false); // 预览弹窗是否可见
const previewContent = ref(null); // 预览内容
const previewTitle = ref(''); // 预览标题
const previewLoading = ref(false); // 预览加载状态

// 计算属性：是否有选中文件
const hasFile = computed(() => uploadFiles.value.length > 0);

// 组件挂载时获取文件列表
onMounted(() => {
  fetchFileList();
});

// 获取文件列表
const fetchFileList = async () => {
  try {
    loading.value = true;
    const response = await all();
    mongoFiles.value = response.data;
  } catch (error) {
    errorText.value = `获取文件列表失败：${error.message || '未知错误'}`;
    showError.value = true;
  } finally {
    loading.value = false;
  }
};

// 文件选择变化时触发
const handleFileChange = (file, files) => {
  uploadFiles.value = files;
  currentFile.value = file.raw;
};

// 上传前验证
const beforeUpload = (file) => {
  const fileSizeLimit = 10 * 1024 * 1024; // 10MB
  if (file.size > fileSizeLimit) {
    errorText.value = '文件大小不能超过10MB';
    showError.value = true;
    return false;
  }
  return true;
};

// 提交上传
const submitUpload = async () => {
  if (!currentFile.value) {
    errorText.value = '请先选择文件';
    showError.value = true;
    return;
  }

  try {
    loading.value = true;
    const formData = new FormData();
    formData.append('file', currentFile.value);

    await UpFile(formData);
    ElMessage.success({
      message: `上传成功`,
      duration: 3000, // 可选：自动关闭时长（毫秒）
    });

    // 重置并刷新列表
    uploadFiles.value = [];
    currentFile.value = null;
    fetchFileList();
  } catch (error) {
    errorText.value = `上传失败：${error.message || '未知错误'}`;
    showError.value = true;
  } finally {
    loading.value = false;
  }
};
// 预览文件
const previewFile = async (fileId, fileName) => {
  try {
    previewLoading.value = true;
    previewTitle.value = fileName;

    // 调用后端预览接口
    const response = await Viewfile(fileId)

    // Axios 响应数据在 response.data 中，已为 blob 类型

    const blob = await response.data;

    // 3. 获取Content-Type：Axios headers是对象，直接通过属性访问（兼容大小写）
    const contentType = response.headers['content-type'] ||
        response.headers['Content-Type'] ||
        'application/octet-stream';

    // 4. 按文件类型处理预览内容
    if (contentType.startsWith('image/')) {
      // 图片预览（JPG/PNG等）
      previewContent.value = {
        type: 'image',
        url: URL.createObjectURL(blob)
      };
    } else if (contentType === 'application/pdf') {
      // PDF预览（依赖浏览器支持）
      previewContent.value = {
        type: 'pdf',
        url: URL.createObjectURL(blob)
      };
    } else if (contentType.startsWith('text/')) {
      // 文本预览（TXT/JSON等）
      const text = await new Response(blob).text(); // ✅ 用Response转换文本
      previewContent.value = {
        type: 'text',
        content: text
      };
    } else {
      // 其他类型：提供下载
      previewContent.value = {
        type: 'other',
        url: URL.createObjectURL(blob),
        contentType: contentType
      };
    }

    // 显示预览弹窗
    previewVisible.value = true;
  } catch (error) {
    errorText.value = `预览失败：${error.message || '未知错误'}`;
    showError.value = true;
  } finally {
    previewLoading.value = false;
  }
};
// 下载文件
const downloadFile = async (fileId, fileName) => {
  try {
    loading.value = true;
    const response = await download(fileId);

    // 创建下载链接
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    successText.value = `文件 "${fileName}" 下载成功`;
    showSuccess.value = true;
  } catch (error) {
    errorText.value = `下载失败：${error.message || '未知错误'}`;
    showError.value = true;
  } finally {
    loading.value = false;
  }
};
// 预览弹窗中下载其他类型文件
const downloadPreviewFile = () => {
  if (!previewContent.value || !previewContent.value.url) {
    errorText.value = '下载链接无效，请重试';
    showError.value = true;
    return;
  }
  try {
    // 正常访问全局 document 对象
    const link = document.createElement('a');
    link.href = previewContent.value.url;
    link.download = previewTitle.value; // 使用预览弹窗的标题作为文件名
    document.body.appendChild(link);
    link.click(); // 触发下载
    document.body.removeChild(link); // 清理 DOM
  } catch (error) {
    errorText.value = `下载失败：${error.message || '未知错误'}`;
    showError.value = true;
  }
};
// 关闭预览弹窗
const closePreview = () => {
  previewVisible.value = false;
  // 释放URL对象
  if (previewContent.value && previewContent.value.url) {
    URL.revokeObjectURL(previewContent.value.url);
  }
  previewContent.value = null;
};
// 删除文件
const deleteFile = async (fileId, fileName) => {
  try {
    // 显示确认对话框并等待用户操作
    await ElMessageBox.confirm(
        `确定要删除文件 "${fileName}" 吗？`,
        '删除确认',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          closeOnClickModal: false
        }
    );

    // 如果用户点击了确定，才执行删除操作
    try {
      loading.value = true;
      await DeleteFile(fileId);
      ElMessage.success(`文件 "${fileName}" 已删除`);
      fetchFileList();
    } catch (error) {
      errorText.value = `删除失败：${error.message || '未知错误'}`;
      showError.value = true;
    } finally {
      loading.value = false;
    }
  } catch (error) {
    // 用户取消操作时会进入这里
    if (error.type === 'cancel') {
      ElMessage.info('已取消删除操作');
    }
  }
};

// 格式化文件大小（从metadata中获取）
const formatFileSize = (metadata) => {
  if (!metadata || !metadata.fileSize) return '未知大小';
  const bytes = metadata.fileSize;
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// 提取纯文件名（去除路径）
const getPureFileName = (fullPath) => {
  return fullPath.replace(/^.*[\\/]/, '');
};
</script>

<template>
  <div class="file-manager-container">
    <!-- 上传区域 -->
    <el-text>请上传企业经营许可证</el-text>
    <div class="upload-container">
      <el-upload
          class="upload-btn"
          :on-change="handleFileChange"
          :before-upload="beforeUpload"
          :file-list="uploadFiles"
          :auto-upload="false"
          :limit="1"
      >
        <el-button type="primary" :icon="Upload">选择文件</el-button>
        <template #tip>
          <div class="el-upload__tip">支持单文件上传，大小不超过10MB</div>
        </template>
      </el-upload>

      <el-button
          type="success"
          @click="submitUpload"
          :disabled="!hasFile || loading"
          style="margin-left: 10px"
      >
        上传文件
      </el-button>
    </div>

    <!-- 文件列表区域（添加滑动条） -->
    <div class="file-list-container">
      <div v-if="showTitle" class="file-list-header">
        <h3>{{ title }}</h3>
        <el-button
            type="info"
            @click="fetchFileList"
            :icon="Refresh"
            :loading="loading"
            size="small"
        >
          刷新
        </el-button>
      </div>

      <!-- 带滑动条的表格容器 -->
      <div class="table-scroll-container">
        <el-table
            :data="mongoFiles"
            border
            stripe
            :loading="loading"
            empty-text="暂无文件"
            class="file-table"
        >
          <el-table-column
              prop="_id"
              label="文件编号"
              width="220"
          ></el-table-column>
          <el-table-column
              prop="author"
              label="上传者"
              width="86"
          >
          </el-table-column>
          <el-table-column
              label="文件名"
              width="200"
          >
            <template #default="scope">
              {{ getPureFileName(scope.row.filename) }}
            </template>
          </el-table-column>
          <el-table-column
              label="文件类型"
              width="200"
          >
            <template #default="scope">
              {{ scope.row.contentType || '未知类型' }}
            </template>
          </el-table-column>
          <el-table-column
              label="文件大小"
              width="100"
          >
            <template #default="scope">
              {{ formatFileSize(scope.row.metadata) }}
            </template>
          </el-table-column>
          <el-table-column
              prop="uploadData"
              label="上传时间"
              width="200"
              :formatter="(row) => row.uploadData ? new Date(row.uploadData).toLocaleString() : ''"
          ></el-table-column>
          <el-table-column
              label="操作"
              width="240"
          >
            <template #default="scope">
              <el-button
                  type="primary"
                  size="small"
                  :icon="View"
                  @click="previewFile(scope.row._id, getPureFileName(scope.row.filename))"
                  :disabled="loading"
              >
                预览
              </el-button>
              <el-button
                  type="primary"
                  size="small"
                  :icon="Download"
                  @click="downloadFile(scope.row._id, getPureFileName(scope.row.filename))"
                  :disabled="loading"
              >
                下载
              </el-button>
              <el-button
                  type="danger"
                  size="small"
                  :icon="Delete"
                  @click="deleteFile(scope.row._id, getPureFileName(scope.row.filename))"
                  style="margin-left: 5px"
                  :disabled="loading"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 预览弹窗 -->
      <el-dialog
          v-model="previewVisible"
          :title="previewTitle"
          :width="previewContent?.type === 'text' ? '80%' : '90%'"
          :fullscreen="previewContent?.type === 'image'"
          @close="closePreview"
      >
       <div v-if="previewLoading" class="preview-loading">
          <el-loading></el-loading>
          <p>加载中...</p>
        </div>

        <div v-else-if="previewContent">
          <!-- 图片预览 -->
          <div v-if="previewContent.type === 'image'" class="image-preview">
            <img
                :src="previewContent.url"
                alt="文件预览"
                class="preview-image"
                @load="previewLoading = false"
            >
          </div>

          <!-- PDF预览 -->
          <div v-if="previewContent.type === 'pdf'" class="pdf-preview">
            <embed
                :src="previewContent.url"
                type="application/pdf"
                class="preview-pdf"
                @load="previewLoading = false"
            >
            <p class="pdf-note">提示：如果无法预览，请下载文件查看</p>
          </div>

          <!-- 文本预览 -->
          <div v-if="previewContent.type === 'text'" class="text-preview">
           <pre class="preview-text">{{ previewContent.content }}</pre>
          </div>

          <!-- 其他类型文件 -->
          <div v-if="previewContent.type === 'other'" class="other-preview">
            <p class="other-info">
              无法直接预览此类型文件 ({{ previewContent.contentType }})
            </p>
            <el-button
                type="primary"
                :icon="Download"
                class="download-btn"
                @click="downloadPreviewFile"
                :disabled="!previewContent.url"
            >
              下载文件
            </el-button>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<style scoped>
/*.file-manager-container {
  padding: 20px;
}*/

.upload-container {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 10px 0;
  gap: 10px;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.upload-btn {
  margin: 0;
}

.file-list-container {
  width: 100%;
  margin-top: 20px;
}

.file-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

h3 {
  margin: 0;
  color: #333;
  font-size: 16px;
}

/* 带滑动条的表格容器 */
.table-scroll-container {
  max-height: 400px; /* 设置最大高度，超出则显示滚动条 */
  overflow-y: auto; /* 垂直方向超出时显示滚动条 */
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

/* 自定义滚动条样式 */
.table-scroll-container::-webkit-scrollbar {
  width: 8px; /* 滚动条宽度 */
  height: 8px; /* 滚动条高度 */
}

.table-scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1; /* 滚动条轨道颜色 */
  border-radius: 4px;
}

.table-scroll-container::-webkit-scrollbar-thumb {
  background: #c1c1c1; /* 滚动条滑块颜色 */
  border-radius: 4px;
}

.table-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8; /* 滚动条滑块hover颜色 */
}

.file-table {
  width: 100%;
  margin-bottom: 0; /* 去除表格默认margin，避免滚动条遮挡 */
}
/* 预览弹窗样式 */
.preview-loading {
  text-align: center;
  padding: 50px 0;
}

.image-preview {
  text-align: center;
  padding: 10px;
}

.preview-image {
  max-width: 100%;
  max-height: 70vh;

}

.pdf-preview {
  width: 100%;
  height: 70vh;
  position: relative;
}

.preview-pdf {
  width: 100%;
  height: 100%;
  border: none;
}

.pdf-note {
  text-align: center;
  color: #666;
  margin-top: 10px;
  font-size: 12px;
}

.text-preview {
  max-height: 70vh;
  overflow: auto;
}

.preview-text {
  white-space: pre-wrap;
  word-wrap: break-word;
  font-family: monospace;
  padding: 10px;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.other-preview {
  text-align: center;
  padding: 50px 20px;
}

.other-info {
  margin-bottom: 20px;
  color: #666;
}

.download-btn {
  margin-top: 10px;
}
</style>