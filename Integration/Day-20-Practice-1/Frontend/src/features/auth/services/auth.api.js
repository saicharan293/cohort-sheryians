import axios from 'axios';

const api = new axios.create({
    withCredentials: true,
    baseURL: "http://localhost:3000/api/auth"
});

export const loginApi = async(username, password) => {
    try {
        const res = await api.post("/login",{
            username, password
        });
        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}