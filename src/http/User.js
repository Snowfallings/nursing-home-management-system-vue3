import axios from "./axios.js";

const verifyUser=(data)=>{
    return axios.request({
        url:'/USER/verify',
        method:'POST',
        data
    });
};
const registerUser=(data)=>{
    return axios.request({
        url:'/public/userRegister',
        method:'POST',
        data:data
    });
};
const loginUser=(data)=>{
    return axios.request({
        url:'/public/login',
        method:'POST',
        data
    })
}
export {
    registerUser,
    verifyUser,
    loginUser
}