import axios from "./axios.js"
const UpFile=(data)=>{
    return axios.request({
        url:'/MongoDB/upload',
        method:'POST',
        data
    })
}
const all=()=>{
    return axios.request({
        url:'/MongoDB/all',
        method:'GET',
    })
}
const DeleteFile=(fileId)=>{
    return axios.request({
        url:'/MongoDB/deleteFile',
        method:'DELETE',
        params:{
            fileId:fileId
        }
    })
}
const download=(fileId)=>{
    return axios.request({
        url:'/MongoDB/download',
        method:'POST',
        params:{
            fileId:fileId
        }
    })
}
const Viewfile=(fileId)=>{
    return axios.request({
        url:'/MongoDB/preview',
        method:'GET',
        params: {
            fileId: fileId
        },
        responseType:'blob'
    })
}
export {
    UpFile,
    all,
    DeleteFile,
    download,
    Viewfile
}