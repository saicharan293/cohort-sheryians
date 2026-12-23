import axios from "axios";


const api = new axios.create({
    baseURL: "http://localhost:3000/api/posts",
    withCredentials: true
});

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