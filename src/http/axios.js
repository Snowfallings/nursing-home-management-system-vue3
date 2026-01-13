import axios  from "axios";
import {ref} from "vue";
import router from "../router/index.js";
import {ElMessage} from "element-plus";


const token = ref(localStorage.getItem("token") || null)
const instance = axios.create({
    baseURL: '/api',
    timeout: 60000,
})

// 请求拦截器
instance.interceptors.request.use((config) => {
    if (token.value !== null) {
        config.headers.Token = token.value;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});
// 响应拦截器
instance.interceptors.response.use((response) => {
    const { code, message, data } = response.data;

    switch(code) {
        case 401:
            ElMessage.error("权限失效，请重新登录");
            localStorage.removeItem("token");
            localStorage.removeItem("role");
            token.value = null;
            return Promise.resolve(router.push("/"));
        default:
            return response;
    }
}, (error) => {
    ElMessage.error("请求失败: " + (error.message || "网络错误"));
    return Promise.reject(error);
});
export default instance;