import axios from "axios";
import { getAllFollowersApi } from "../../auth/services/auth.api";


const api = new axios.create({
    baseURL: "http://localhost:3000/api/posts",
    withCredentials: true
});

api.interceptors.response.use(
    (response) => { 
        return response;
    },

    (error) => {
        if(error?.response?.status === 401){
            window.location.href = '/login';
        }

        return Promise.reject(error);
    }
)

export const getFeedApi = async() => {
    try {
        const res = await api.get("/feed");
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const likeApi = async(postId) => {
    try{
        const res = await api.post(`/like/${postId}`);
        return res.data
    } catch (error){
        console.error(error);
        throw error;
    }
}

export const unlikeApi = async(postId) => {
    try {
        const res = await api.post('/unlike/'+postId);
        return res.data
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const createPostApi = async(caption, imageFile) => {
    try {
        const formData = new FormData();
        formData.append('image', imageFile);
        formData.append('caption', caption);
        const res = await api.post('/', formData);
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}