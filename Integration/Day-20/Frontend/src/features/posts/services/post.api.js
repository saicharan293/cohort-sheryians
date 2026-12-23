import axios from 'axios';

const api = new axios.create({
    baseURL: "http://localhost:3000/api/posts",
    withCredentials: true
});

export async function getFeed(){
    const response = await api.get("/feed");
    return response.data;
};

export async function createPostApi(imageFile, caption){

    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('caption', caption);
    const response = await api.post('/', formData);

    return response.data;
}

export async function likePostApi(postId){
    const response = await api.post(`/like/${postId}`);
    return response.data;
}

export async function unLikePostApi(postId){
    const response = await api.post(`/unlike/${postId}`);
    return response.data;
}