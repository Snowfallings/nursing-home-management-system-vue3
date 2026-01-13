import request from './axios.js';

// 用户相关接口
export const UserApi = {
    // 完善用户信息
    updateInfo: (userInfo) => {
        return request({
            url: '/user/updateInfo',
            method: 'POST',
            data: userInfo
        });
    },

    // 支付
    pay: (elderlyName) => {
        return request({
            url: '/user/pay',
            method: 'POST',
            params: { elderlyName }
        });
    },

    // 退款
    refund: (bill_no) => {
        return request({
            url: '/user/pay/refund',
            method: 'POST',
            params: { bill_no }
        });
    },

    // PayPal支付回调
    payCallback: (paymentId, PayerID, billNo) => {
        return request({
            url: '/user/pay/callback',
            method: 'POST',
            params: { paymentId, PayerID, billNo }
        });
    },

    // 获取支付信息
    getPay: (bill_no) => {
        return request({
            url: '/user/getPay',
            method: 'POST',
            params: { bill_no }
        });
    },

    // 添加老人
    addElderly: (addElderly) => {
        return request({
            url: '/user/addElderly',
            method: 'POST',
            data: addElderly
        });
    }
};

// 公共接口
export const PublicApi = {
    // 用户注册
    userRegister: (registerDto) => {
        return request({
            url: '/public/userRegister',
            method: 'POST',
            data: registerDto
        });
    },

    // 护理员注册
    nurseRegister: (registerDto) => {
        return request({
            url: '/public/nurseRegister',
            method: 'POST',
            data: registerDto
        });
    },

    // 管理员注册
    adminRegister: (registerDto) => {
        return request({
            url: '/public/adminRegister',
            method: 'POST',
            data: registerDto
        });
    },

    // 登录
    login: (registerDto) => {
        return request({
            url: '/public/login',
            method: 'POST',
            data: registerDto
        });
    }
};

// 护理员接口
export const NurseApi = {
    // 执行服务安排
    updateStatus: (status, ID, elderlyName, serviceName, staffName, reason) => {
        return request({
            url: '/nurse/updateStatus',
            method: 'POST',
            params: { status, ID, elderlyName, serviceName, staffName, reason }
        });
    },

    // 更新健康记录
    updateHealthRecord: (addHealthRecord) => {
        return request({
            url: '/nurse/updateHealthRecord',
            method: 'POST',
            data: addHealthRecord
        });
    },

    // 上传护理员头像
    upAvatar: (username, file) => {
        const formData = new FormData();
        formData.append('username', username);
        formData.append('file', file);
        return request({
            url: '/nurse/upAvatar',
            method: 'POST',
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    },

    // 出院
    checkOut: (elderlyLivingStatus) => {
        return request({
            url: '/nurse/checkOut',
            method: 'POST',
            data: elderlyLivingStatus
        });
    },

    // 入院
    checkIn: (elderlyLivingStatus) => {
        return request({
            url: '/nurse/checkIn',
            method: 'POST',
            data: elderlyLivingStatus
        });
    },

    // 分配房间号
    addRoomId: (assignRoomNumbersToTheElderly) => {
        return request({
            url: '/nurse/addRoomId',
            method: 'POST',
            data: assignRoomNumbersToTheElderly
        });
    },

    // 添加健康记录
    addHealthRecord: (addHealthRecord) => {
        return request({
            url: '/nurse/addHealthRecord',
            method: 'POST',
            data: addHealthRecord
        });
    }
};
