<script setup>
import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, nextTick } from 'vue';

// 状态管理
const chartRef = ref(null);
const myChart = ref(null);
const isLoading = ref(true);
const errorMessage = ref('');

// 处理窗口大小变化
const handleResize = () => {
  if (myChart.value) {
    myChart.value.resize();
  }
};

// 设置图表配置
const setChartOption = (yearIndex = 1) => {
  if (!myChart.value) return;

  const option = {
    legend: {
      bottom: 10,
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      showContent: false
    },
    dataset: {
      source: [
        ['product', '2012', '2013', '2014', '2015', '2016', '2017'],
        ['Milk Tea', 56.5, 82.1, 88.7, 70.1, 53.4, 85.1],
        ['Matcha Latte', 51.1, 51.4, 55.1, 53.3, 73.8, 68.7],
        ['Cheese Cocoa', 40.1, 62.2, 69.5, 36.4, 45.2, 32.5],
        ['Walnut Brownie', 25.2, 37.1, 41.2, 18, 33.9, 49.1]
      ]
    },
    xAxis: {
      type: 'category',
      axisLabel: {
        rotate: 30
      }
    },
    yAxis: {
      gridIndex: 0,
      name: '销量'
    },
    grid: {
      top: '55%',
      left: '3%',
      right: '4%',
      bottom: '5%',
      containLabel: true
    },
    series: [
      ...['Milk Tea', 'Matcha Latte', 'Cheese Cocoa', 'Walnut Brownie'].map((name) => ({
        name: name,
        type: 'line',
        smooth: true,
        seriesLayoutBy: 'row',
        emphasis: { focus: 'series' }
      })),
      {
        type: 'pie',
        id: 'pie',
        radius: '50%',
        center: ['50%', '25%'],
        emphasis: { focus: 'self' },
        label: {
          formatter: `{b}: {@[${yearIndex}]} ({d}%)`
        },
        encode: {
          itemName: 'product',
          value: yearIndex,
          tooltip: yearIndex
        }
      }
    ]
  };

  myChart.value.setOption(option);
};

// 绑定图表事件
const bindChartEvents = () => {
  if (!myChart.value) return;

  myChart.value.on('updateAxisPointer', (event) => {
    const xAxisInfo = event.axesInfo[0];
    if (xAxisInfo) {
      const yearIndex = xAxisInfo.value + 1;
      setChartOption(yearIndex);
    }
  });
};

// 初始化图表
const initChart = async () => {
  try {
    // 确保DOM已完全渲染
    await nextTick();

    if (!chartRef.value) {
      throw new Error('未找到图表容器元素');
    }

    // 初始化图表实例
    myChart.value = echarts.init(chartRef.value);

    // 设置初始配置
    setChartOption();

    // 绑定事件
    bindChartEvents();

    // 监听窗口大小变化
    window.addEventListener('resize', handleResize);

    // 初始化成功
    isLoading.value = false;
  } catch (err) {
    // 捕获错误并显示
    errorMessage.value = `图表加载失败: ${err.message}`;
    isLoading.value = false;
    console.error('图表初始化错误:', err);
  }
};

// 组件挂载后初始化图表
onMounted(() => {
  initChart();
});

// 组件卸载时清理
onUnmounted(() => {
  if (myChart.value) {
    myChart.value.dispose();
    myChart.value = null;
  }
  window.removeEventListener('resize', handleResize);
});
</script>
<template>
  <div class="echart-container">
    <!-- 加载状态提示 -->
    <div v-if="isLoading" class="loading">加载图表中...</div>
    <!-- 错误提示 -->
    <div v-if="errorMessage" class="error">{{ errorMessage }}</div>
    <!-- 图表容器 -->
    <div
        ref="chartRef"
        class="chart-dom"
        v-else
    ></div>
  </div>
</template>


<style scoped>
.echart-container {
  width: 100%;
  padding: 20px;
  box-sizing: border-box;
  display: flex;
  float: right;
}

.chart-dom {
  width: 50%;
  min-height: 500px;
}

.loading, .error {
  text-align: center;
  padding: 20px;
  font-size: 16px;
}

.error {
  color: #ff4d4f;
}
</style>
