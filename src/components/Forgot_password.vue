<script setup>
import router from "../router/index.js";
import {ref, reactive, onMounted} from "vue";
import {ElMessage, ElForm} from "element-plus";
import {User, Lock, Message, ChromeFilled} from "@element-plus/icons-vue";

// 修正表单引用命名，避免与函数名冲突
const forgot_passwordForm = ref(null);
const forgot_password = reactive({
  new_password:"",
  confirm_new_Password: "",
  email:"",
  code:""
});
// 验证码状态管理
const codeState = reactive({
  countdown: 0,
  isSending: false
});
const rules = reactive({
  code:[
    {required:true,message:'请输入验证码',trigger:'blur'},
      //添加验证码验证
    {
      validator: (rule, value, callback) => {
        if (value !== "123abc") {
          callback(new Error('验证码错误'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ],
  new_password:[
  {required: true, message: '请输入新密码', trigger: 'blur'},
  {min: 3, max: 8, message: '密码长度在3~8个字符之间', trigger: 'blur'}
  ],
  email: [
    {required: true, message: '请输入邮箱', trigger: 'blur'},
    {type: 'email', message: '请输入正确的邮箱格式', trigger: ['blur', 'change']}
  ],
  confirm_new_Password: [
    {required: true, message: '请确认新密码', trigger: 'blur'},
    // 添加密码一致性验证
    {
      validator: (rule, value, callback) => {
        if (value !== forgot_password.new_password) {
          callback(new Error('与新密码不一致'));
        } else {
          callback();
        }
      },
      trigger: 'blur'
    }
  ]
});

const loading = ref(false);

// 忘记密码方法，修正命名冲突并添加表单验证
const handleRegister = async () => {
  // 验证表单
  forgot_passwordForm.value.validate((valid) => {
    if (!valid) {
      ElMessage.error('表单填写有误，请检查');
      return false;
    }

    loading.value = true;

    // 模拟忘记密码请求
    setTimeout(() => {
      ElMessage.success('修改成功！');
      loading.value = false;
      router.push('/')
    }, 6000);
  });
};
//获取验证码
const have_code = async () => {
  // 验证邮箱是否填写
  if (!forgot_password.email) {
    ElMessage.warning('请先输入邮箱');
    return;
  }

  // 防止重复发送
  if (codeState.isSending || codeState.countdown > 0) return;

  // 标记发送状态
  codeState.isSending = true;
  ElMessage.info('正在发送验证码...');

  // 模拟接口请求
  setTimeout(() => {
    ElMessage.success(`验证码已发送至 ${forgot_password.email}`);

    // 开始倒计时
    codeState.countdown = 60;
    const timer = setInterval(() => {
      codeState.countdown--;
      if (codeState.countdown <= 0) {
        clearInterval(timer);
        codeState.isSending = false;
      }
    }, 1000);
  }, 1500);
};

const goLogin = () => {
  router.push('/'); // 返回登录页
};

onMounted(() => {
  const loginCard = document.querySelector('.auth-card');
  if (loginCard) {
    loginCard.style.opacity = '0';
    loginCard.style.transform = 'translateY(20px)';
    setTimeout(() => {
      loginCard.style.opacity = '1';
      loginCard.style.transform = 'translateY(0)';
      loginCard.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    }, 100);
  }
});
</script>

<template>
  <div class="auth-container">
    <div class="auth-wrapper">
      <div class="auth-logo">
        <img class="logo-icon"
             src="https://ts2.tc.mm.bing.net/th/id/OIP-C.GUh4_2KUPP3O5zjTiuhk7gAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
             alt="系统Logo"/>
        <h3 class="logo-text">忘记密码</h3> <!-- 修正标题为注册 -->
      </div>

      <el-card class="auth-card">
        <el-form
            class="auth-form"
            :rules="rules"
            :model="forgot_password"
            ref="forgot_passwordForm"
            label-width="0px"
        >
          <!-- 输入新密码，添加prop绑定 -->
          <el-form-item prop="new_password">
            <el-input
                v-model="forgot_password.new_password"
                :prefix-icon="Lock"
                placeholder="请输入新密码"
                show-password
                clearable
            />
          </el-form-item>

          <!-- 确认新密码输入项，添加prop绑定 -->
          <el-form-item prop="confirm_new_Password">
            <el-input
                v-model="forgot_password.confirm_new_Password"
                :prefix-icon="Lock"
                placeholder="请确认新密码"
                show-password
                clearable
            />
          </el-form-item>

          <!-- 邮箱输入项，添加prop绑定 -->
          <el-form-item prop="email">
            <el-input
                v-model="forgot_password.email"
                :prefix-icon="Message"
                type="text"
                placeholder="请输入电子邮箱"
                clearable
            />
          </el-form-item>

          <!-- 验证码输入项，修正类型并添加prop绑定 -->
          <el-form-item prop="code">
            <el-input
                v-model="forgot_password.code"
                :prefix-icon="ChromeFilled"
                type="code"
                placeholder="请输入验证码"
            />
          </el-form-item>

          <el-form-item>
            <el-button
                :loading="loading"
                type="primary"
                class="auth-btn"
                @click="handleRegister"
                :disabled="loading"
            >
              修改密码
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-button
                :loading="loading"
                type="primary"
                class="auth-btn"
                @click="have_code"
                :disabled="codeState.isSending || codeState.countdown > 0"
            >
              {{ codeState.countdown > 0 ? `${codeState.countdown}s后重发` : '获取验证码' }}
            </el-button>
          </el-form-item>
          <el-form-item>
            <el-button
                :loading="loading"
                type="primary"
                class="auth-btn"
                @click="goLogin"
                :disabled="loading"
            >
              返回登录
            </el-button>
          </el-form-item>
        </el-form>


      </el-card>

      <div class="auth-copyright">
        © 2023 系统注册界面 | 版权所有
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 样式保持不变，已兼容修改后的结构 */
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  padding: 20px;
  box-sizing: border-box;
  overflow: hidden;
}

.auth-wrapper {
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 0 10px;
  box-sizing: border-box;
  max-height: 100vh;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
}

.auth-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: white;
}

.logo-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #2575fc;
  font-size: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  object-fit: cover; /* 确保图片适应容器 */
}

.logo-text {
  font-size: 24px;
  font-weight: 600;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.auth-card {
  width: 100%;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.auth-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
}

.auth-form {
  padding: 20px 30px;
}

.auth-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  border-radius: 6px;
  background: linear-gradient(135deg, #2575fc 0%, #6a11cb 100%);
  border: none;
  transition: all 0.3s ease;
}

.auth-btn:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.auth-btn:active {
  transform: translateY(0);
}


.auth-copyright {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  margin-top: 10px;
}

@media (max-width: 480px) {
  .auth-wrapper {
    max-width: 320px;
  }

  .logo-text {
    font-size: 20px;
  }

  .auth-form {
    padding: 15px 20px;
  }


}
</style>