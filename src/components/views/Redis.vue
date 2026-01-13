<script setup>

import {View} from "@element-plus/icons-vue";
</script>

<template>
  <div class="table-scroll-container">
  <el-table
      empty-text="暂无内容"
  >
    <el-table-column
        label="订单编号"
    ></el-table-column>
    <el-table-column
        label="商品名称"
    ></el-table-column>
    <el-table-column
        label="购买数量"
    ></el-table-column>
    <el-table-column
        label="单价"
    ></el-table-column>
    <el-table-column
        label="总金额"
    ></el-table-column>
    <el-table-column
        label="操作"
    >
      <template #default="scop">
        <el-button>购买</el-button>
        <el-button>退款</el-button>
      </template>
    </el-table-column>
  </el-table>
  </div>
</template>

<style scoped>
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
  background: #ffffff; /* 滚动条轨道颜色 */
  border-radius: 4px;
}

.table-scroll-container::-webkit-scrollbar-thumb {
  background: #c1c1c1; /* 滚动条滑块颜色 */
  border-radius: 4px;
}

.table-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8; /* 滚动条滑块hover颜色 */
}
</style>
