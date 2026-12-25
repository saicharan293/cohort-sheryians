
import React, { useContext } from 'react'
import { AuthContext } from '../auth.context'
import { loginApi, registerApi } from '../services/auth.api';

const useAuth = () => {
    const context = useContext(AuthContext);

    const {user, setUser, loading, setLoading } = context;

    const handleLogin = async(username, password) => {
        try {
            setLoading(true);
            const res = await loginApi(username, password);
            setUser(res.data);
            return res.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
        finally{
            setLoading(false);
        }
    }

    const handleRegister = async(username, email, password) => {
        try {
            setLoading(true);
            const res = await registerApi(username, email, password);
            setUser(res.data);
            return res.data
        } catch (error) {
            console.error(error);
            throw error;
        } finally{
            setLoading(false);
        }
    }

    return { user, loading, handleLogin, handleRegister, setUser, setLoading }
}

export default useAuth;