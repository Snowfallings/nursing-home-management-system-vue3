import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      // 匹配所有以 /api 开头的请求（和 Axios 的 baseURL 对应）
      '/api': {
        target: 'http://localhost:8080', // 后端真实地址（硬编码，无需环境变量）
        changeOrigin: true, // 跨域时修改 Origin，关键！
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
