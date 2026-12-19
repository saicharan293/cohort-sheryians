import axios from 'axios';

const api = new axios.create({
    baseURL: "http://localhost:3000/api/posts",
    withCredentials: true
});

export async function getFeed(){
    const response = await api.get("/feed");
    return response.data;
}