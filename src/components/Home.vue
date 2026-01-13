<script  setup>
import {Histogram, Menu, SwitchButton, TrendCharts, User, VideoPause, VideoPlay,} from "@element-plus/icons-vue";
import router from "../router/index.js";
import {onMounted, ref} from "vue";
import {ElMessage} from "element-plus";
const playlist=ref([
  {
    title: "one",
    src:'src/assets/任贤齐 - 诛仙我回来.ncm'
  },
])
const index = () => {
  router.push("/chart")
}
const redis=()=>{
  router.push("/Redis")
}
const MangDB=()=>{
  router.push("/MangDb")
}
const exit=()=>{
  router.push('/')
  ElMessage.success("用户已退出")
}
// 音乐播放器的引用
const audioRef = ref(null);
// 播放状态
const isPlaying = ref(false);

// 播放音乐
const playMusic = () => {
  audioRef.value.play();
  isPlaying.value = true;
};

// 暂停音乐
const pauseMusic = () => {
  audioRef.value.pause();
  isPlaying.value = false;
};
//自动加载chart组件
onMounted(()=>{
  router.push('/chart')
})
</script>

<template>
  <div class="common-layout">
    <el-container>
      <el-header class="el-header">
        <el-row :gutter="20">
          <el-col :span="1">
            <div class="header-auth-logo">
              <el-image class="header-logo-icon" src="https://ts2.tc.mm.bing.net/th/id/OIP-C.GUh4_2KUPP3O5zjTiuhk7gAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"/>
            </div>
          </el-col>
          <el-col :span="1">
            <audio ref="audioRef" src="src/assets/多多poi,宴宁%20-%20我的天命.mp3"></audio>
            <el-button
                style="background-color: #0c559f"
                @click="isPlaying ? pauseMusic() : playMusic()"
            >
              <template #icon>
                <VideoPlay style="color: #00c2fd;font-size: 20px;"/>
              </template>
            </el-button>
          </el-col>
        </el-row>
      </el-header>
      <el-container>
        <el-aside class="el-aside">
          <el-menu>
            <el-sub-menu index="1" >
              <template #title>
                <el-icon><Histogram /></el-icon>
                <span>分析</span>
              </template>
                <el-menu-item index="1-1" @click="index">图表服务</el-menu-item>
                <el-menu-item index="1-2" @click="redis">缓存服务</el-menu-item>
              <el-menu-item index="1-3" @click="MangDB">文件存储服务</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="2">
              <template #title>
                <el-icon><Menu/></el-icon>
                <span>SQL区</span>
              </template>
              <el-menu-item index="2-1">SQL添加区</el-menu-item>
              <el-menu-item index="2-2">SQL执行区</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="3">
              <template #title>
                <el-icon><TrendCharts /></el-icon>
                <span>其他</span>
              </template>
              <el-menu-item index="3-1">功能区</el-menu-item>
              <el-menu-item index="3-2">数据区</el-menu-item>
            </el-sub-menu>
            <el-menu-item @click="exit">
                <el-icon><SwitchButton /></el-icon>
                退出
            </el-menu-item>
          </el-menu>
        </el-aside>
        <el-container>
          <el-main><router-view/></el-main>
          <el-footer class="el-footer"></el-footer>
        </el-container>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped>
.common-layout{
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
}
.el-header{
  text-align: center;
  background-color: #0c559f;

}
.el-row{
  margin: 10px;
}
.el-aside{
  width: 200px;
  background-color: #6287f5;
}
.el-footer{
  background-color: #7fceff;
}
.header-auth-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: white;
}
.header-logo-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  float: right;
  justify-content: center;
  align-items: center;
  color: #2575fc;
  font-size: 24px;
}
button {
  padding: 20px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}

button:hover {
  background-color: #0056b3;
}
</style>
