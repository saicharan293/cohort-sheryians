import axios from 'axios';

const api = new axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true
});

export const login = async(username, password) => {
    try {
        const res = await api.post("/login", {
            username, password
        });

        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const register = async(username, email, password) => {
    try {
        const res = await api.post("/register", {
            username, email, password
        });

        return res.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export const getMe = async() => {
    const res = await api.get('/get-me');
    return res.data;
}