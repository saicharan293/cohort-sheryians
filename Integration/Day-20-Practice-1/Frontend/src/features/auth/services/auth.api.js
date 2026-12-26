import axios from 'axios';

const api = new axios.create({
    withCredentials: true,
    baseURL: "http://localhost:3000/api"
});

api.interceptors.response.use(
    (response) => { 
        return response;
    },

    (error) => {
        if(error?.response?.status === 401){
            window.location.href = '/auth/login';
        }

        return Promise.reject(error);
    }
)

export const loginApi = async(username, password) => {
    try {
        const res = await api.post("/auth/login",{
            username, password
        });
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const registerApi = async(username, email, password) => {
    try {
        const res = await api.post("/auth/register", {
            username, email, password
        });
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const getAllFollowersApi = async() => {
    try {
        const res = await api.get("/auth/allfollowers");
        return res.data;
        console.log(res)
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const getOthersApi = async() => {
    try {
        const res = await api.get("/users/getOthers");
        // console.log(res);
        return res.data;
    } catch (error) {
        console.error(error);
    }
}

export const followApi = async(toWhoId) =>{
    try {
        const res = await api.post("/users/follow/"+toWhoId);
        // console.log(res);
        return res.data;
    } catch (error) {
        console.error(error);
    }
}

export const followingApi = async() => {
    try {
        const res = await api.get("/users/following");
        return res.data;
    } catch (error) {
        console.error(error)
    }
}