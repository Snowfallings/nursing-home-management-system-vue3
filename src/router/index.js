import {createRouter,createWebHashHistory} from "vue-router";
import Login from "../components/Login.vue";
import Register from "../components/Register.vue";
import Forgot_password from "../components/Forgot_password.vue";

// 用户相关页面
import UserHome from "../components/user/UserHome.vue";
import UpdateInfo from "../components/user/UpdateInfo.vue";
import AddElderly from "../components/user/AddElderly.vue";
import Payment from "../components/user/Payment.vue";

// 护理员相关页面
import NurseHome from "../components/nurse/NurseHome.vue";
import HealthRecord from "../components/nurse/HealthRecord.vue";
import ServiceSchedule from "../components/nurse/ServiceSchedule.vue";
import NurseElderlyManagement from "../components/nurse/ElderlyManagement.vue";

// 管理员相关页面
import AdminHome from "../components/admin/AdminHome.vue";
import UserManagement from "../components/admin/UserManagement.vue";
import NurseManagement from "../components/admin/NurseManagement.vue";
import AdminElderlyManagement from "../components/admin/ElderlyManagement.vue";
import SystemSettings from "../components/admin/SystemSettings.vue";

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'login',
            component: Login,
            meta: {
                requiresAuth: false,
                title: '登录'
            }
        },
        {
            path: '/register',
            name: 'register',
            component: Register,
            meta: {
                requiresAuth: false,
                title: '注册'
            }
        },
        {
            path: '/forgot_password',
            name: 'forgot_password',
            component: Forgot_password,
            meta: {
                requiresAuth: false,
                title: '忘记密码'
            }
        },

        // 用户相关路由
        {
            path: '/user',
            redirect: '/user/home',
            meta: {
                requiresAuth: true,
                role: 'user'
            },
            children: [
                {
                    path: 'home',
                    name: 'userHome',
                    component: UserHome,
                    meta: {
                        requiresAuth: true,
                        role: 'user',
                        title: '用户中心'
                    }
                },
                {
                    path: 'updateInfo',
                    name: 'updateInfo',
                    component: UpdateInfo,
                    meta: {
                        requiresAuth: true,
                        role: 'user',
                        title: '完善个人信息'
                    }
                },
                {
                    path: 'addElderly',
                    name: 'addElderly',
                    component: AddElderly,
                    meta: {
                        requiresAuth: true,
                        role: 'user',
                        title: '添加老人信息'
                    }
                },
                {
                    path: 'payment',
                    name: 'payment',
                    component: Payment,
                    meta: {
                        requiresAuth: true,
                        role: 'user',
                        title: '支付管理'
                    }
                }
            ]
        },

        // 护理员相关路由
        {
            path: '/nurse',
            redirect: '/nurse/home',
            meta: {
                requiresAuth: true,
                role: 'nurse'
            },
            children: [
                {
                    path: 'home',
                    name: 'nurseHome',
                    component: NurseHome,
                    meta: {
                        requiresAuth: true,
                        role: 'nurse',
                        title: '护理员中心'
                    }
                },
                {
                    path: 'healthRecord',
                    name: 'healthRecord',
                    component: HealthRecord,
                    meta: {
                        requiresAuth: true,
                        role: 'nurse',
                        title: '健康记录管理'
                    }
                },
                {
                    path: 'serviceSchedule',
                    name: 'serviceSchedule',
                    component: ServiceSchedule,
                    meta: {
                        requiresAuth: true,
                        role: 'nurse',
                        title: '服务安排管理'
                    }
                },
                {
                    path: 'elderlyManagement',
                    name: 'nurseElderlyManagement',
                    component: NurseElderlyManagement,
                    meta: {
                        requiresAuth: true,
                        role: 'nurse',
                        title: '老人管理'
                    }
                }
            ]
        },

        // 管理员相关路由
        {
            path: '/admin',
            redirect: '/admin/home',
            meta: {
                requiresAuth: true,
                role: 'admin'
            },
            children: [
                {
                    path: 'home',
                    name: 'adminHome',
                    component: AdminHome,
                    meta: {
                        requiresAuth: true,
                        role: 'admin',
                        title: '管理员中心'
                    }
                },
                {
                    path: 'userManagement',
                    name: 'userManagement',
                    component: UserManagement,
                    meta: {
                        requiresAuth: true,
                        role: 'admin',
                        title: '用户管理'
                    }
                },
                {
                    path: 'nurseManagement',
                    name: 'nurseManagement',
                    component: NurseManagement,
                    meta: {
                        requiresAuth: true,
                        role: 'admin',
                        title: '护理员管理'
                    }
                },
                {
                    path: 'elderlyManagement',
                    name: 'adminElderlyManagement',
                    component: AdminElderlyManagement,
                    meta: {
                        requiresAuth: true,
                        role: 'admin',
                        title: '老人管理'
                    }
                },
                {
                    path: 'systemSettings',
                    name: 'systemSettings',
                    component: SystemSettings,
                    meta: {
                        requiresAuth: true,
                        role: 'admin',
                        title: '系统设置'
                    }
                }
            ]
        }
    ]
});

// 解析Token获取角色信息
const parseToken = (token) => {
    try {
        if (!token) return null;
        const payload = token.split('.')[1];
        const decodedPayload = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
        return decodedPayload;
    } catch (error) {
        console.error('Token解析失败:', error);
        return null;
    }
};

// 角色常量
const RoleConstant = {
    ADMIN: 'admin',
    NURSE: 'nurse',
    RELATIVE: 'user',
    RELATIVE_ENCODED: '5a625bGe' // 家属角色的编码
};

// 路由守卫
router.beforeEach((to, from, next) => {
    console.log('路由守卫触发，目标路径:', to.path);
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');
    
    console.log('路由守卫 - requiresAuth:', requiresAuth, 'token:', !!token, 'userRole:', userRole);
    
    // 公共页面不需要认证
    if (!requiresAuth) {
        console.log('公共页面，允许访问');
        next();
        return;
    }
    
    // 需要认证的页面
    if (!token) {
        console.log('需要认证但没有token，跳转到登录页');
        next('/');
        return;
    }
    
    // 检查角色权限
    // 查找最深层的路由记录，获取其meta.role
    let requiredRole = null;
    for (let i = to.matched.length - 1; i >= 0; i--) {
        if (to.matched[i].meta.role) {
            requiredRole = to.matched[i].meta.role;
            break;
        }
    }
    console.log('页面要求的角色:', requiredRole, '用户角色:', userRole);
    
    if (requiredRole && userRole !== requiredRole) {
        console.log('角色权限不足，跳转到对应角色的首页');
        // 根据用户角色跳转到对应首页
        switch (userRole) {
            case RoleConstant.ADMIN:
                next('/admin/home');
                break;
            case RoleConstant.NURSE:
                next('/nurse/home');
                break;
            case RoleConstant.RELATIVE:
            case 'user':
                next('/user/home');
                break;
            default:
                next('/');
        }
        return;
    }
    
    console.log('角色权限验证通过，允许访问');
    next();
});

export default router;